/* One site-wide language preference shared by every GlobalMoneyCalc page. */
(() => {
  "use strict";
  const STORAGE_KEY = "gmc_language";
  const OPTIONS = [{"value":"en","label":"English"},{"value":"bn","label":"বাংলা"},{"value":"ar","label":"العربية"},{"value":"zh","label":"中文"},{"value":"hi","label":"हिन्दी"},{"value":"es","label":"Español"},{"value":"fr","label":"Français"},{"value":"pt","label":"Português"},{"value":"ru","label":"Русский"},{"value":"ur","label":"اردو"},{"value":"id","label":"Bahasa Indonesia"},{"value":"de","label":"Deutsch"},{"value":"ja","label":"日本語"},{"value":"ko","label":"한국어"},{"value":"tr","label":"Türkçe"},{"value":"vi","label":"Tiếng Việt"},{"value":"fa","label":"فارسی"},{"value":"sw","label":"Kiswahili"},{"value":"th","label":"ไทย"},{"value":"it","label":"Italiano"}];
  const LANGUAGES = new Set(OPTIONS.map(item => item.value));
  const RTL = new Set(["ar","ur","fa"]);
  const localeMap = {en:"en-US",bn:"bn-BD",ar:"ar",zh:"zh-CN",hi:"hi-IN",es:"es-ES",fr:"fr-FR",pt:"pt-BR",ru:"ru-RU",ur:"ur-PK",id:"id-ID",de:"de-DE",ja:"ja-JP",ko:"ko-KR",tr:"tr-TR",vi:"vi-VN",fa:"fa-IR",sw:"sw-KE",th:"th-TH",it:"it-IT"};
  window.GMC_LOCALES = { ...(window.GMC_LOCALES || {}), ...localeMap };
  window.GMC_LANGUAGE_LABELS = { ...(window.GMC_LANGUAGE_LABELS || {}) };

  const LANGUAGE_LABELS = {
    en:"Choose language",bn:"ভাষা নির্বাচন করুন",ar:"اختر اللغة",zh:"选择语言",hi:"भाषा चुनें",
    es:"Elegir idioma",fr:"Choisir la langue",pt:"Escolher idioma",ru:"Выбрать язык",ur:"زبان منتخب کریں",
    id:"Pilih bahasa",de:"Sprache wählen",ja:"言語を選択",ko:"언어 선택",tr:"Dil seçin",
    vi:"Chọn ngôn ngữ",fa:"انتخاب زبان",sw:"Chagua lugha",th:"เลือกภาษา",it:"Scegli la lingua"
  };
  const TIME_LABELS = {
    en:{time:"Your local date & time",zone:"Time zone: "},
    bn:{time:"আপনার স্থানীয় তারিখ ও সময়",zone:"সময় অঞ্চল: "},
    ar:{time:"التاريخ والوقت المحليان",zone:"المنطقة الزمنية: "},
    zh:{time:"您的当地日期和时间",zone:"时区："},
    hi:{time:"आपकी स्थानीय तारीख और समय",zone:"समय क्षेत्र: "},
    es:{time:"Fecha y hora locales",zone:"Zona horaria: "},
    fr:{time:"Date et heure locales",zone:"Fuseau horaire : "},
    pt:{time:"Data e hora locais",zone:"Fuso horário: "},
    ru:{time:"Местные дата и время",zone:"Часовой пояс: "},
    ur:{time:"آپ کی مقامی تاریخ اور وقت",zone:"ٹائم زون: "},
    id:{time:"Tanggal dan waktu lokal Anda",zone:"Zona waktu: "},
    de:{time:"Ihre lokale Uhrzeit und das Datum",zone:"Zeitzone: "},
    ja:{time:"現地の日付と時刻",zone:"タイムゾーン："},
    ko:{time:"현지 날짜 및 시간",zone:"시간대: "},
    tr:{time:"Yerel tarih ve saat",zone:"Saat dilimi: "},
    vi:{time:"Ngày và giờ địa phương",zone:"Múi giờ: "},
    fa:{time:"تاریخ و ساعت محلی شما",zone:"منطقه زمانی: "},
    sw:{time:"Tarehe na saa za eneo lako",zone:"Saa za eneo: "},
    th:{time:"วันที่และเวลาท้องถิ่นของคุณ",zone:"เขตเวลา: "},
    it:{time:"Data e ora locali",zone:"Fuso orario: "}
  };
  OPTIONS.forEach(item => {
    if (!window.GMC_LANGUAGE_LABELS[item.value]) {
      window.GMC_LANGUAGE_LABELS[item.value] = { name: item.label, time: "Your local date & time", zone: "Time zone: " };
    } else {
      window.GMC_LANGUAGE_LABELS[item.value].name = item.label;
    }
    window.GMC_LANGUAGE_LABELS[item.value].time = TIME_LABELS[item.value].time;
    window.GMC_LANGUAGE_LABELS[item.value].zone = TIME_LABELS[item.value].zone;
  });

  const isLanguage = value => typeof value === "string" && LANGUAGES.has(value);
  const readLanguage = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isLanguage(saved)) return saved;
    } catch (_) {}
    const htmlLanguage = (document.documentElement.lang || "").toLowerCase();
    if (isLanguage(htmlLanguage)) return htmlLanguage;
    const selector = document.getElementById("languageSelect");
    return selector && isLanguage(selector.value) ? selector.value : "en";
  };

  function populateSelector(selector, language) {
    const current = isLanguage(language) ? language : (isLanguage(selector.value) ? selector.value : "en");
    const fragment = document.createDocumentFragment();
    OPTIONS.forEach(item => fragment.appendChild(new Option(item.label, item.value)));
    selector.replaceChildren(fragment);
    selector.value = isLanguage(current) ? current : language;
    selector.setAttribute("aria-label", LANGUAGE_LABELS[selector.value] || LANGUAGE_LABELS.en);
  }

  function persistLanguage(language) {
    try {
      if (localStorage.getItem(STORAGE_KEY) !== language) localStorage.setItem(STORAGE_KEY, language);
    } catch (_) {}
  }

  function announceWillChange(language, source) {
    window.dispatchEvent(new CustomEvent("gmc:languagewillchange", { detail: { language, source } }));
  }

  function applyPageLanguage(language) {
    if (!isLanguage(language)) return false;
    let applied = false;
    try {
      if (typeof window.gmcSetLanguage === "function") applied = window.gmcSetLanguage(language) !== false || applied;
    } catch (error) { console.error("GlobalMoneyCalc calculator translation failed:", error); }
    try {
      if (typeof window.GMCApplyHomepageLanguage === "function") applied = window.GMCApplyHomepageLanguage(language) !== false || applied;
    } catch (error) { console.error("GlobalMoneyCalc shared page translation failed:", error); }
    return applied;
  }

  function applyDocumentLanguage(language) {
    if (!isLanguage(language)) return false;
    document.documentElement.lang = language;
    document.documentElement.dir = RTL.has(language) ? "rtl" : "ltr";
    document.querySelectorAll("#languageSelect").forEach(selector => populateSelector(selector, language));
    return true;
  }

  document.addEventListener("change", event => {
    const selector = event.target;
    if (!selector || selector.id !== "languageSelect" || !isLanguage(selector.value)) return;
    const language = selector.value;
    announceWillChange(language, "language-selector");
    persistLanguage(language);
    applyDocumentLanguage(language);
    applyPageLanguage(language);
    window.dispatchEvent(new CustomEvent("gmc:languagechange", {
      detail: { language, source: "language-selector" }
    }));
  }, true);

  window.addEventListener("storage", event => {
    if (event.key !== STORAGE_KEY || !isLanguage(event.newValue)) return;
    announceWillChange(event.newValue, "storage");
    applyDocumentLanguage(event.newValue);
    applyPageLanguage(event.newValue);
    window.dispatchEvent(new CustomEvent("gmc:languagechange", {
      detail: { language: event.newValue, source: "storage" }
    }));
  });

  window.addEventListener("gmc:languagechange", event => {
    const language = event.detail && event.detail.language;
    if (!isLanguage(language)) return;
    if (event.detail.source === "account") announceWillChange(language, "account");
    persistLanguage(language);
    applyDocumentLanguage(language);
    applyPageLanguage(language);
  });

  window.GMCSetLanguage = language => {
    if (!isLanguage(language)) return false;
    announceWillChange(language, "global-language-control");
    persistLanguage(language);
    applyDocumentLanguage(language);
    applyPageLanguage(language);
    window.dispatchEvent(new CustomEvent("gmc:languagechange", {
      detail: { language, source: "global-language-control" }
    }));
    return true;
  };

  const initialLanguage = readLanguage();
  persistLanguage(initialLanguage);
  applyDocumentLanguage(initialLanguage);
  window.addEventListener("load", () => {
    const language = readLanguage();
    applyDocumentLanguage(language);
    applyPageLanguage(language);
  });
})();
