/* Site-wide on-demand translation for the additional ten languages.
   Existing reviewed dictionaries remain in use for the first ten languages. */
(() => {
  "use strict";

  const LANGUAGES = {
    en: { label: "English", dir: "ltr" },
    bn: { label: "বাংলা", dir: "ltr" },
    ar: { label: "العربية", dir: "rtl" },
    zh: { label: "中文", dir: "ltr" },
    hi: { label: "हिन्दी", dir: "ltr" },
    es: { label: "Español", dir: "ltr" },
    fr: { label: "Français", dir: "ltr" },
    pt: { label: "Português", dir: "ltr" },
    ru: { label: "Русский", dir: "ltr" },
    ur: { label: "اردو", dir: "rtl" },
    id: { label: "Bahasa Indonesia", dir: "ltr" },
    de: { label: "Deutsch", dir: "ltr" },
    ja: { label: "日本語", dir: "ltr" },
    ko: { label: "한국어", dir: "ltr" },
    tr: { label: "Türkçe", dir: "ltr" },
    vi: { label: "Tiếng Việt", dir: "ltr" },
    fa: { label: "فارسی", dir: "rtl" },
    sw: { label: "Kiswahili", dir: "ltr" },
    th: { label: "ไทย", dir: "ltr" },
    it: { label: "Italiano", dir: "ltr" }
  };
  const LOCAL_LANGUAGES = new Set(["en", "bn", "ar", "zh", "hi", "es", "fr", "pt", "ru", "id"]);
  const STORAGE_KEY = "gmc_ai_translation_cache_v1";
  const LABELS = Object.fromEntries(Object.entries(LANGUAGES).map(([code, value]) => [code, value.label]));
  const originals = new Map();
  const translated = new Map();
  let activeLanguage = "en";
  let translating = false;
  let failedLanguage = null;
  let pendingTimer = null;
  let pendingMutation = false;
  let cache = {};

  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (stored && typeof stored === "object" && !Array.isArray(stored)) cache = stored;
  } catch (_) {}

  const cacheKey = (language, value) => language + "::" + value;
  const trimParts = value => {
    const match = value.match(/^(\s*)([\s\S]*?)(\s*)$/);
    return match ? { leading: match[1], core: match[2], trailing: match[3] } : { leading: "", core: value, trailing: "" };
  };
  const isVisible = element => {
    for (let node = element; node && node.nodeType === 1; node = node.parentElement) {
      if (node.hidden || node.getAttribute("aria-hidden") === "true") return false;
    }
    return true;
  };
  const excluded = element => {
    if (!element || !isVisible(element)) return true;
    return !!element.closest("script,style,noscript,template,code,pre,textarea,input[type='password'],input[type='email'],select#languageSelect,select#profileLanguage,[data-no-translate],[contenteditable='true']");
  };
  const isUsefulText = value => {
    const text = value.trim();
    if (text.length < 2) return false;
    if (/^([\d\s.,:%+−–—/\\()]+|[A-Z]{2,5})$/.test(text)) return false;
    if (/^[^\p{L}\p{N}]+$/u.test(text)) return false;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return false;
    return true;
  };

  function saveCache() {
    try {
      const entries = Object.entries(cache);
      if (entries.length > 1600) cache = Object.fromEntries(entries.slice(-1200));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
    } catch (_) {}
  }

  function addTextNodes(root, nodes) {
    if (!root) return;
    const start = root.nodeType === 3 ? root.parentElement : root;
    if (!start || excluded(start)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (excluded(node.parentElement) || !isUsefulText(node.nodeValue || "")) continue;
      if (translated.get(node) === node.nodeValue) continue;
      if (translated.has(node) && translated.get(node) !== node.nodeValue) {
        // A page script replaced the text while it was translated (for example,
        // a fresh rate status). Treat the new value as the English source.
        originals.set(node, node.nodeValue);
        translated.delete(node);
      } else if (!originals.has(node)) {
        originals.set(node, node.nodeValue);
      }
      nodes.add(node);
    }
  }

  function collectAttributes(root, attributes) {
    if (!root || root.nodeType !== 1) return;
    const selector = "[placeholder],[title],[aria-label],[alt],meta[name='description'],meta[property='og:description'],meta[property='og:title'],meta[name='twitter:description'],meta[name='twitter:title']";
    const elements = [];
    if (root.matches && root.matches(selector)) elements.push(root);
    if (root.querySelectorAll) root.querySelectorAll(selector).forEach(el => elements.push(el));
    elements.forEach(element => {
      if (excluded(element)) return;
      const names = element.tagName === "META" ? ["content"] : ["placeholder", "title", "aria-label", "alt"];
      names.forEach(name => {
        const value = element.getAttribute(name);
        if (!value || !isUsefulText(value)) return;
        const key = name;
        let record = attributeRecords.get(element);
        if (!record) { record = {}; attributeRecords.set(element, record); }
        attributes.set(element, record);
        if (record[key] && record[key].translated === value) return;
        if (record[key] && record[key].translated !== value) { record[key].original = value; record[key].translated = null; }
        if (!record[key]) record[key] = { original: value, translated: null };
      });
    });
  }

  function restoreOriginals() {
    originals.forEach((original, node) => {
      if (node.isConnected && translated.has(node) && node.nodeValue === translated.get(node)) {
        node.nodeValue = original;
      }
    });
    attributeRecords.forEach((record, element) => {
      if (!element.isConnected) return;
      Object.entries(record).forEach(([name, item]) => {
        if (item.translated && element.getAttribute(name) === item.translated) {
          element.setAttribute(name, item.original);
        }
        item.translated = null;
      });
    });
    translated.clear();
    activeLanguage = "en";
  }

  const attributeRecords = new Map();

  function selectEnglishSource() {
    document.querySelectorAll("[data-lang-content]").forEach(node => {
      node.hidden = node.getAttribute("data-lang-content") !== "en";
    });
    document.querySelectorAll("[data-lang-section]").forEach(node => {
      node.hidden = node.getAttribute("data-lang-section") !== "en";
    });
  }

  function showNotice() {
    let note = document.getElementById("gmc-auto-translation-note");
    if (!note) {
      note = document.createElement("p");
      note.id = "gmc-auto-translation-note";
      note.setAttribute("role", "note");
      note.style.cssText = "margin:8px auto;padding:6px 10px;max-width:1100px;text-align:center;font-size:12px;line-height:1.5;color:inherit;opacity:.76";
      const main = document.querySelector("main") || document.body;
      main.prepend(note);
    }
    note.textContent = "Machine-translated for convenience. For important financial or legal matters, check the English version.";
    note.hidden = false;
  }

  async function requestTranslations(language, items) {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ target: language, texts: items.map(item => item.value) })
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || !Array.isArray(payload.translations)) {
      throw new Error(payload.error || "Translation service unavailable.");
    }
    return payload.translations;
  }

  async function translateNodes(language, root) {
    if (translating || LOCAL_LANGUAGES.has(language) || failedLanguage === language) return;
    translating = true;
    try {
      const nodes = new Set();
      addTextNodes(root || document.documentElement, nodes);
      const attributes = new Map();
      collectAttributes(root || document.documentElement, attributes);
      const items = [];

      nodes.forEach(node => {
        const source = originals.get(node);
        if (!source) return;
        const parts = trimParts(source);
        const key = cacheKey(language, parts.core);
        if (cache[key]) {
          translated.set(node, parts.leading + cache[key] + parts.trailing);
        } else {
          items.push({ type: "text", node, source: parts.core, leading: parts.leading, trailing: parts.trailing, value: parts.core, key });
        }
      });

      attributes.forEach((record, element) => {
        Object.entries(record).forEach(([name, item]) => {
          const parts = trimParts(item.original);
          const key = cacheKey(language, parts.core);
          if (cache[key]) {
            item.translated = parts.leading + cache[key] + parts.trailing;
            element.setAttribute(name, item.translated);
          } else {
            items.push({ type: "attribute", element, name, item, leading: parts.leading, trailing: parts.trailing, value: parts.core, key });
          }
        });
      });

      // Apply cached text after collection so it is not re-translated.
      translated.forEach((value, node) => {
        if (node.isConnected && originals.has(node) && node.nodeValue !== value) node.nodeValue = value;
      });

      const batches = [];
      let currentBatch = [], currentSize = 0;
      items.forEach(item => {
        const length = item.value.length;
        if (currentBatch.length >= 20 || (currentBatch.length && currentSize + length > 1800)) {
          batches.push(currentBatch);
          currentBatch = [];
          currentSize = 0;
        }
        currentBatch.push(item);
        currentSize += length;
      });
      if (currentBatch.length) batches.push(currentBatch);

      for (const batch of batches) {
        if (activeLanguage !== language) break;
        const results = await requestTranslations(language, batch);
        if (activeLanguage !== language) break;
        if (results.length !== batch.length) throw new Error("Incomplete translation response.");
        batch.forEach((item, index) => {
          const value = item.leading + String(results[index] || item.value).trim() + item.trailing;
          cache[item.key] = String(results[index] || item.value).trim();
          if (item.type === "text") {
            if (item.node.isConnected) {
              item.node.nodeValue = value;
              translated.set(item.node, value);
            }
          } else {
            item.item.translated = value;
            if (item.element.isConnected) item.element.setAttribute(item.name, value);
          }
        });
      }
      failedLanguage = null;
      saveCache();
      const note = document.getElementById("gmc-auto-translation-note");
      if (note) note.hidden = false;
    } catch (error) {
      restoreOriginals();
      failedLanguage = language;
      try { localStorage.setItem("gmc_language", "en"); } catch (_) {}
      window.dispatchEvent(new CustomEvent("gmc:languagechange", {
        detail: { language: "en", source: "translation-fallback" }
      }));
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
      document.querySelectorAll("#languageSelect").forEach(select => { select.value = "en"; });
      console.warn("GlobalMoneyCalc automatic translation:", error);
      let note = document.getElementById("gmc-auto-translation-note");
      if (!note) {
        note = document.createElement("p");
        note.id = "gmc-auto-translation-note";
        note.setAttribute("role", "status");
        note.style.cssText = "margin:8px auto;padding:6px 10px;max-width:1100px;text-align:center;font-size:12px;line-height:1.5;color:inherit;opacity:.76";
        (document.querySelector("main") || document.body).prepend(note);
      }
      note.textContent = "Automatic translation is temporarily unavailable. This page is shown in English; please try again later.";
      note.hidden = false;
    } finally {
      translating = false;
      if (pendingMutation && !LOCAL_LANGUAGES.has(activeLanguage) && failedLanguage !== activeLanguage) {
        pendingMutation = false;
        clearTimeout(pendingTimer);
        pendingTimer = setTimeout(() => translateNodes(activeLanguage, document.documentElement), 80);
      } else if (activeLanguage !== language && !LOCAL_LANGUAGES.has(activeLanguage) && failedLanguage !== activeLanguage) {
        setTimeout(() => translateNodes(activeLanguage, document.documentElement), 50);
      }
    }
  }

  function applyLanguage(language) {
    if (!Object.prototype.hasOwnProperty.call(LANGUAGES, language)) return;

    // The reviewed dictionaries may have rendered Bengali, Arabic, etc.
    // Reset those page translators to their English source before sending text
    // to the English-source M2M100 model.
    if (LOCAL_LANGUAGES.has(activeLanguage) && !LOCAL_LANGUAGES.has(language)) {
      window.dispatchEvent(new CustomEvent("gmc:languagechange", {
        detail: { language: "en", source: "ai-translation-source-reset" }
      }));
      try { localStorage.setItem("gmc_language", language); } catch (_) {}
      document.documentElement.lang = language;
      document.documentElement.dir = LANGUAGES[language].dir;
      document.querySelectorAll("#languageSelect").forEach(select => { select.value = language; });
    }

    if (activeLanguage !== language && !LOCAL_LANGUAGES.has(activeLanguage) && activeLanguage !== "en") {
      restoreOriginals();
    }
    activeLanguage = language;
    document.documentElement.lang = language;
    document.documentElement.dir = LANGUAGES[language].dir;
    document.querySelectorAll("#languageSelect").forEach(select => {
      if (select.value !== language) select.value = language;
    });
    const note = document.getElementById("gmc-auto-translation-note");
    if (LOCAL_LANGUAGES.has(language)) {
      if (note) note.hidden = true;
      return;
    }
    selectEnglishSource();
    showNotice();
    translateNodes(language, document.documentElement);
  }

  window.addEventListener("gmc:languagewillchange", () => {
    failedLanguage = null;
    if (!LOCAL_LANGUAGES.has(activeLanguage)) restoreOriginals();
  });

  window.addEventListener("gmc:languagechange", event => {
    const language = event.detail && event.detail.language;
    if (Object.prototype.hasOwnProperty.call(LANGUAGES, language)) applyLanguage(language);
  });

  document.addEventListener("change", event => {
    const select = event.target;
    if (!select || select.id !== "languageSelect" || LOCAL_LANGUAGES.has(select.value)) return;
    // Older page-level handlers only know the first ten languages.
    event.stopImmediatePropagation();
    applyLanguage(select.value);
  }, true);

  window.addEventListener("storage", event => {
    if (event.key === "gmc_language" && Object.prototype.hasOwnProperty.call(LANGUAGES, event.newValue)) {
      applyLanguage(event.newValue);
    }
  });

  window.addEventListener("load", () => {
    if (!LOCAL_LANGUAGES.has(activeLanguage) && Object.prototype.hasOwnProperty.call(LANGUAGES, activeLanguage)) {
      document.documentElement.lang = activeLanguage;
      document.documentElement.dir = LANGUAGES[activeLanguage].dir;
      document.querySelectorAll("#languageSelect").forEach(select => { select.value = activeLanguage; });
    }
  });

  function start() {
    let language = "en";
    try {
      const saved = localStorage.getItem("gmc_language");
      if (Object.prototype.hasOwnProperty.call(LANGUAGES, saved)) language = saved;
    } catch (_) {}
    applyLanguage(language);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();

  let observer;
  function observe() {
    if (!window.MutationObserver || !document.body) return;
    observer = new MutationObserver(records => {
      if (LOCAL_LANGUAGES.has(activeLanguage)) return;
      if (translating) {
        pendingMutation = true;
        return;
      }
      let needsWork = false;
      records.forEach(record => {
        if (record.type === "characterData") needsWork = true;
        else if (record.addedNodes && record.addedNodes.length) needsWork = true;
        else if (record.type === "attributes") needsWork = true;
      });
      if (!needsWork) return;
      clearTimeout(pendingTimer);
      pendingTimer = setTimeout(() => {
        if (!LOCAL_LANGUAGES.has(activeLanguage)) translateNodes(activeLanguage, document.documentElement);
      }, 250);
    });
    observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "title", "aria-label", "alt", "content"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", observe, { once: true });
  else observe();
})();
