/* GlobalMoneyCalc: one persistent, site-wide language switcher.
   Google Translate renders the whole document, including content without custom translation keys.
   Legacy hand-written dictionaries remain in English so they cannot create mixed-language pages. */
(() => {
  "use strict";
  const STORAGE = "gmc_global_language";
  const LEGACY_STORAGE = "gmc_language";
  const LANGUAGES = [
    ["en","English"],["af","Afrikaans"],["sq","Shqip"],["am","አማርኛ"],["ar","العربية"],
    ["hy","Հայերեն"],["az","Azərbaycanca"],["eu","Euskara"],["be","Беларуская"],["bn","বাংলা"],
    ["bs","Bosanski"],["bg","Български"],["ca","Català"],["ceb","Cebuano"],["zh-CN","简体中文"],
    ["zh-TW","繁體中文"],["co","Corsu"],["hr","Hrvatski"],["cs","Čeština"],["da","Dansk"],
    ["nl","Nederlands"],["eo","Esperanto"],["et","Eesti"],["tl","Filipino"],["fi","Suomi"],
    ["fr","Français"],["fy","Frysk"],["gl","Galego"],["ka","ქართული"],["de","Deutsch"],
    ["el","Ελληνικά"],["gu","ગુજરાતી"],["ht","Kreyòl ayisyen"],["ha","Hausa"],["haw","ʻŌlelo Hawaiʻi"],
    ["he","עברית"],["hi","हिन्दी"],["hmn","Hmong"],["hu","Magyar"],["is","Íslenska"],
    ["ig","Igbo"],["id","Bahasa Indonesia"],["ga","Gaeilge"],["it","Italiano"],["ja","日本語"],
    ["jv","Basa Jawa"],["kn","ಕನ್ನಡ"],["kk","Қазақша"],["km","ខ្មែរ"],["rw","Ikinyarwanda"],
    ["ko","한국어"],["ku","Kurdî"],["ky","Кыргызча"],["lo","ລາວ"],["la","Latina"],
    ["lv","Latviešu"],["lt","Lietuvių"],["lb","Lëtzebuergesch"],["mk","Македонски"],["mg","Malagasy"],
    ["ms","Bahasa Melayu"],["ml","മലയാളം"],["mt","Malti"],["mi","Māori"],["mr","मराठी"],
    ["mn","Монгол"],["my","မြန်မာ"],["ne","नेपाली"],["no","Norsk"],["ny","Chichewa"],
    ["or","ଓଡ଼ିଆ"],["ps","پښتو"],["fa","فارسی"],["pl","Polski"],["pt","Português"],
    ["pa","ਪੰਜਾਬੀ"],["ro","Română"],["ru","Русский"],["sm","Gagana Samoa"],["gd","Gàidhlig"],
    ["sr","Српски"],["st","Sesotho"],["sn","chiShona"],["sd","سنڌي"],["si","සිංහල"],
    ["sk","Slovenčina"],["sl","Slovenščina"],["so","Soomaali"],["es","Español"],["su","Basa Sunda"],
    ["sw","Kiswahili"],["sv","Svenska"],["tg","Тоҷикӣ"],["ta","தமிழ்"],["tt","Татарча"],
    ["te","తెలుగు"],["th","ไทย"],["tr","Türkçe"],["tk","Türkmençe"],["uk","Українська"],
    ["ur","اردو"],["ug","ئۇيغۇرچە"],["uz","O‘zbekcha"],["vi","Tiếng Việt"],["cy","Cymraeg"],
    ["xh","isiXhosa"],["yi","ייִדיש"],["yo","Yorùbá"],["zu","isiZulu"]
  ];
  const RTL = new Set(["ar","he","fa","ps","ur","ug","sd","yi"]);
  const valid = new Set(LANGUAGES.map(x => x[0]));
  const getSaved = () => {
    try { const v = localStorage.getItem(STORAGE); return valid.has(v) ? v : "en"; }
    catch (_) { return "en"; }
  };
  let selected = getSaved();

  // Prevent legacy page dictionaries from translating only selected fragments.
  try { localStorage.setItem(LEGACY_STORAGE, "en"); } catch (_) {}
  document.documentElement.lang = "en";
  document.documentElement.dir = "ltr";

  function setCookie(code) {
    const expires = new Date(Date.now() + 365 * 864e5).toUTCString();
    if (code === "en") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" + location.hostname;
    } else {
      document.cookie = "googtrans=/en/" + code + "; expires=" + expires + "; path=/; SameSite=Lax";
    }
  }

  function addStyle() {
    if (document.getElementById("gmc-translate-style")) return;
    const style = document.createElement("style");
    style.id = "gmc-translate-style";
    style.textContent = ".goog-te-banner-frame.skiptranslate{display:none!important}body{top:0!important}html{margin-top:0!important}.goog-tooltip,.goog-te-balloon-frame{display:none!important}.goog-text-highlight{background:transparent!important;box-shadow:none!important}";
    document.head.appendChild(style);
  }

  function populateSelectors() {
    document.querySelectorAll("#languageSelect").forEach(select => {
      const fragment = document.createDocumentFragment();
      LANGUAGES.forEach(([code,label]) => {
        const option = document.createElement("option");
        option.value = code;
        option.textContent = label;
        fragment.appendChild(option);
      });
      select.replaceChildren(fragment);
      select.value = selected;
      select.setAttribute("aria-label", "Choose website language");
      select.title = "Translate the entire website";
    });
  }

  function applySelectionToUi() {
    document.querySelectorAll("#languageSelect").forEach(select => { select.value = selected; });
    document.documentElement.dir = RTL.has(selected) ? "rtl" : "ltr";
  }

  // Intercept every site's older select handlers and use one consistent translation path.
  document.addEventListener("change", event => {
    const select = event.target;
    if (!select || select.id !== "languageSelect") return;
    const code = select.value;
    if (!valid.has(code)) return;
    event.stopImmediatePropagation();
    event.preventDefault();
    if (code === selected) return;
    selected = code;
    try {
      localStorage.setItem(STORAGE, code);
      localStorage.setItem(LEGACY_STORAGE, "en");
    } catch (_) {}
    setCookie(code);
    // Reloading applies the translation from the start, so newly loaded page sections
    // and navigation targets use the same language instead of leaving mixed fragments.
    location.reload();
  }, true);

  window.googleTranslateElementInit = function () {
    if (!window.google || !google.translate || !google.translate.TranslateElement) return;
    new google.translate.TranslateElement({
      pageLanguage: "en",
      includedLanguages: LANGUAGES.map(x => x[0]).filter(x => x !== "en").join(","),
      autoDisplay: false
    }, "gmc-google-translate");
    applySelectionToUi();
  };

  function boot() {
    addStyle();
    populateSelectors();
    const holder = document.createElement("div");
    holder.id = "gmc-google-translate";
    holder.setAttribute("aria-hidden", "true");
    holder.style.cssText = "position:fixed;left:-10000px;top:0;width:1px;height:1px;overflow:hidden";
    document.body.appendChild(holder);
    applySelectionToUi();
    setCookie(selected);
    const script = document.createElement("script");
    script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    script.onerror = () => console.warn("GlobalMoneyCalc: automatic translation service could not be loaded.");
    document.head.appendChild(script);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
  window.addEventListener("load", () => setTimeout(applySelectionToUi, 300));
  window.GMCSetLanguage = code => {
    if (!valid.has(code)) return false;
    selected = code;
    try { localStorage.setItem(STORAGE, code); localStorage.setItem(LEGACY_STORAGE, "en"); } catch (_) {}
    setCookie(code);
    location.reload();
    return true;
  };
})();
