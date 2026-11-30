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
  const STORAGE_KEY = "gmc_ai_translation_cache_v2";
  const LABELS = Object.fromEntries(Object.entries(LANGUAGES).map(([code, value]) => [code, value.label]));
  const UI_GLOSSARY = {
    ur: {
      "Currency converter":"کرنسی کنورٹر","Salary calculator":"تنخواہ کیلکولیٹر","Monthly budget":"ماہانہ بجٹ","Savings calculator":"بچت کیلکولیٹر",
      "Amount":"رقم","From":"سے","To":"تک","Currency":"کرنسی","Mobile friendly":"موبائل کے لیے موزوں","No account needed":"اکاؤنٹ کی ضرورت نہیں",
      "Login to save your records":"اپنے ریکارڈ محفوظ کرنے کے لیے لاگ اِن کریں","Free calculators":"مفت کیلکولیٹر","Money tools":"مالی ٹولز",
      "Your money overview":"آپ کا مالی جائزہ","Plan with confidence":"اعتماد کے ساتھ منصوبہ بنائیں","Small steps. Clearer decisions.":"چھوٹے قدم، واضح فیصلے۔",
      "Save this calculation":"یہ حساب محفوظ کریں","Download PDF":"PDF ڈاؤن لوڈ کریں","Loading exchange rates…":"شرح تبادلہ لوڈ ہو رہی ہے…",
      "Convert amount":"رقم تبدیل کریں","Enter your provider's exchange rate, then convert.":"اپنے فراہم کنندہ کی شرح درج کریں، پھر تبدیل کریں۔"
    },
    de: {
      "Currency converter":"Währungsumrechner","Salary calculator":"Gehaltsrechner","Monthly budget":"Monatsbudget","Savings calculator":"Sparrechner",
      "Amount":"Betrag","From":"Von","To":"Nach","Currency":"Währung","Mobile friendly":"Für Mobilgeräte geeignet","No account needed":"Kein Konto erforderlich",
      "Login to save your records":"Melden Sie sich an, um Ihre Einträge zu speichern","Free calculators":"Kostenlose Rechner","Money tools":"Finanztools",
      "Your money overview":"Ihr Finanzüberblick","Plan with confidence":"Mit Zuversicht planen","Small steps. Clearer decisions.":"Kleine Schritte. Klarere Entscheidungen.",
      "Save this calculation":"Diese Berechnung speichern","Download PDF":"PDF herunterladen","Loading exchange rates…":"Wechselkurse werden geladen …",
      "Convert amount":"Betrag umrechnen","Enter your provider's exchange rate, then convert.":"Geben Sie den Wechselkurs Ihres Anbieters ein und starten Sie die Umrechnung."
    },
    ja: {
      "Currency converter":"通貨換算","Salary calculator":"給与計算","Monthly budget":"月間予算","Savings calculator":"貯蓄計算",
      "Amount":"金額","From":"換算元","To":"換算先","Currency":"通貨","Mobile friendly":"モバイル対応","No account needed":"アカウント不要",
      "Login to save your records":"記録を保存するにはログインしてください","Free calculators":"無料計算ツール","Money tools":"お金の計算ツール",
      "Your money overview":"お金の概要","Plan with confidence":"安心して計画","Small steps. Clearer decisions.":"小さな一歩で、より明確な判断を。",
      "Save this calculation":"この計算を保存","Download PDF":"PDFをダウンロード","Loading exchange rates…":"為替レートを読み込み中…",
      "Convert amount":"金額を換算","Enter your provider's exchange rate, then convert.":"利用する銀行や両替業者の為替レートを入力して換算してください。"
    },
    ko: {
      "Currency converter":"환율 계산기","Salary calculator":"급여 계산기","Monthly budget":"월간 예산","Savings calculator":"저축 계산기",
      "Amount":"금액","From":"보내는 통화","To":"받는 통화","Currency":"통화","Mobile friendly":"모바일에 최적화","No account needed":"계정이 필요하지 않습니다",
      "Login to save your records":"기록을 저장하려면 로그인하세요","Free calculators":"무료 계산기","Money tools":"금융 도구",
      "Your money overview":"내 금융 요약","Plan with confidence":"자신 있게 계획하세요","Small steps. Clearer decisions.":"작은 실천으로 더 명확한 결정을 하세요.",
      "Save this calculation":"이 계산 저장","Download PDF":"PDF 다운로드","Loading exchange rates…":"환율을 불러오는 중…",
      "Convert amount":"금액 변환","Enter your provider's exchange rate, then convert.":"은행 또는 환전 업체의 환율을 입력한 다음 변환하세요."
    },
    tr: {
      "Currency converter":"Döviz çevirici","Salary calculator":"Maaş hesaplayıcı","Monthly budget":"Aylık bütçe","Savings calculator":"Birikim hesaplayıcı",
      "Amount":"Tutar","From":"Kaynak","To":"Hedef","Currency":"Para birimi","Mobile friendly":"Mobil cihazlarla uyumlu","No account needed":"Hesap gerekmez",
      "Login to save your records":"Kayıtlarınızı kaydetmek için giriş yapın","Free calculators":"Ücretsiz hesaplayıcılar","Money tools":"Para araçları",
      "Your money overview":"Finansal özetiniz","Plan with confidence":"Güvenle plan yapın","Small steps. Clearer decisions.":"Küçük adımlar, daha net kararlar.",
      "Save this calculation":"Bu hesaplamayı kaydet","Download PDF":"PDF indir","Loading exchange rates…":"Döviz kurları yükleniyor…",
      "Convert amount":"Tutarı dönüştür","Enter your provider's exchange rate, then convert.":"Bankanızın veya döviz sağlayıcınızın kurunu girip dönüştürün."
    },
    vi: {
      "Currency converter":"Công cụ chuyển đổi tiền tệ","Salary calculator":"Công cụ tính lương","Monthly budget":"Ngân sách hằng tháng","Savings calculator":"Công cụ tính tiết kiệm",
      "Amount":"Số tiền","From":"Từ","To":"Đến","Currency":"Tiền tệ","Mobile friendly":"Thân thiện với thiết bị di động","No account needed":"Không cần tài khoản",
      "Login to save your records":"Đăng nhập để lưu các bản ghi","Free calculators":"Công cụ tính miễn phí","Money tools":"Công cụ tài chính",
      "Your money overview":"Tổng quan tài chính của bạn","Plan with confidence":"Lập kế hoạch tự tin","Small steps. Clearer decisions.":"Bước nhỏ, quyết định rõ ràng hơn.",
      "Save this calculation":"Lưu phép tính này","Download PDF":"Tải PDF","Loading exchange rates…":"Đang tải tỷ giá…",
      "Convert amount":"Chuyển đổi số tiền","Enter your provider's exchange rate, then convert.":"Nhập tỷ giá của ngân hàng hoặc nhà cung cấp rồi thực hiện chuyển đổi."
    },
    fa: {
      "Currency converter":"مبدل ارز","Salary calculator":"ماشین‌حساب حقوق","Monthly budget":"بودجه ماهانه","Savings calculator":"ماشین‌حساب پس‌انداز",
      "Amount":"مبلغ","From":"از","To":"به","Currency":"واحد پول","Mobile friendly":"مناسب برای تلفن همراه","No account needed":"نیازی به حساب کاربری نیست",
      "Login to save your records":"برای ذخیره سوابق وارد شوید","Free calculators":"ماشین‌حساب‌های رایگان","Money tools":"ابزارهای مالی",
      "Your money overview":"نمای کلی امور مالی شما","Plan with confidence":"با اطمینان برنامه‌ریزی کنید","Small steps. Clearer decisions.":"گام‌های کوچک، تصمیم‌های روشن‌تر.",
      "Save this calculation":"ذخیره این محاسبه","Download PDF":"دریافت PDF","Loading exchange rates…":"در حال بارگذاری نرخ ارز…",
      "Convert amount":"تبدیل مبلغ","Enter your provider's exchange rate, then convert.":"نرخ ارائه‌شده از سوی بانک یا صرافی خود را وارد کنید و سپس تبدیل کنید."
    },
    sw: {
      "Currency converter":"Kibadilisha sarafu","Salary calculator":"Kikokotoo cha mshahara","Monthly budget":"Bajeti ya mwezi","Savings calculator":"Kikokotoo cha akiba",
      "Amount":"Kiasi","From":"Kutoka","To":"Kwenda","Currency":"Sarafu","Mobile friendly":"Rahisi kutumia kwenye simu","No account needed":"Hakuna akaunti inayohitajika",
      "Login to save your records":"Ingia ili kuhifadhi rekodi zako","Free calculators":"Vikokotoo vya bure","Money tools":"Zana za fedha",
      "Your money overview":"Muhtasari wa fedha zako","Plan with confidence":"Panga kwa uhakika","Small steps. Clearer decisions.":"Hatua ndogo, maamuzi yaliyo wazi zaidi.",
      "Save this calculation":"Hifadhi hesabu hii","Download PDF":"Pakua PDF","Loading exchange rates…":"Inapakia viwango vya ubadilishaji…",
      "Convert amount":"Badilisha kiasi","Enter your provider's exchange rate, then convert.":"Weka kiwango cha ubadilishaji cha benki au mtoa huduma wako, kisha ubadilishe."
    },
    th: {
      "Currency converter":"เครื่องมือแปลงสกุลเงิน","Salary calculator":"เครื่องคำนวณเงินเดือน","Monthly budget":"งบประมาณรายเดือน","Savings calculator":"เครื่องคำนวณเงินออม",
      "Amount":"จำนวนเงิน","From":"จาก","To":"เป็น","Currency":"สกุลเงิน","Mobile friendly":"ใช้งานสะดวกบนมือถือ","No account needed":"ไม่ต้องมีบัญชี",
      "Login to save your records":"เข้าสู่ระบบเพื่อบันทึกข้อมูล","Free calculators":"เครื่องคำนวณฟรี","Money tools":"เครื่องมือการเงิน",
      "Your money overview":"ภาพรวมการเงินของคุณ","Plan with confidence":"วางแผนอย่างมั่นใจ","Small steps. Clearer decisions.":"ก้าวเล็ก ๆ เพื่อการตัดสินใจที่ชัดเจนขึ้น",
      "Save this calculation":"บันทึกการคำนวณนี้","Download PDF":"ดาวน์โหลด PDF","Loading exchange rates…":"กำลังโหลดอัตราแลกเปลี่ยน…",
      "Convert amount":"แปลงจำนวนเงิน","Enter your provider's exchange rate, then convert.":"กรอกอัตราแลกเปลี่ยนจากธนาคารหรือผู้ให้บริการของคุณ แล้วจึงแปลงค่า"
    },
    it: {
      "Currency converter":"Convertitore di valuta","Salary calculator":"Calcolatore dello stipendio","Monthly budget":"Budget mensile","Savings calculator":"Calcolatore dei risparmi",
      "Amount":"Importo","From":"Da","To":"A","Currency":"Valuta","Mobile friendly":"Ottimizzato per dispositivi mobili","No account needed":"Non è necessario un account",
      "Login to save your records":"Accedi per salvare i tuoi dati","Free calculators":"Calcolatori gratuiti","Money tools":"Strumenti finanziari",
      "Your money overview":"Panoramica delle tue finanze","Plan with confidence":"Pianifica con sicurezza","Small steps. Clearer decisions.":"Piccoli passi, decisioni più chiare.",
      "Save this calculation":"Salva questo calcolo","Download PDF":"Scarica PDF","Loading exchange rates…":"Caricamento dei tassi di cambio…",
      "Convert amount":"Converti importo","Enter your provider's exchange rate, then convert.":"Inserisci il tasso di cambio della tua banca o del tuo fornitore, quindi converti."
    }
  };
  const TRANSLATION_NOTICES = {
    ur:"یہ سہولت کے لیے خودکار ترجمہ ہے۔ اہم مالی یا قانونی معاملات کے لیے انگریزی ورژن دیکھیں۔",
    de:"Automatisch übersetzt. Prüfen Sie bei wichtigen finanziellen oder rechtlichen Fragen bitte die englische Version.",
    ja:"利便性のための機械翻訳です。重要な金融・法律上の事項については英語版をご確認ください。",
    ko:"편의를 위한 자동 번역입니다. 중요한 금융 또는 법률 문제는 영어 버전을 확인하세요.",
    tr:"Bu metin kolaylık sağlamak için otomatik çevrilmiştir. Önemli mali veya hukuki konularda İngilizce sürümü kontrol edin.",
    vi:"Nội dung được dịch tự động để thuận tiện. Với vấn đề tài chính hoặc pháp lý quan trọng, hãy xem bản tiếng Anh.",
    fa:"این متن برای سهولت به‌صورت خودکار ترجمه شده است. برای مسائل مهم مالی یا حقوقی، نسخه انگلیسی را بررسی کنید.",
    sw:"Hii ni tafsiri ya mashine kwa urahisi. Kwa masuala muhimu ya kifedha au kisheria, angalia toleo la Kiingereza.",
    th:"ข้อความนี้แปลด้วยระบบอัตโนมัติเพื่อความสะดวก สำหรับเรื่องการเงินหรือกฎหมายที่สำคัญ โปรดตรวจสอบฉบับภาษาอังกฤษ",
    it:"Traduzione automatica per comodità. Per questioni finanziarie o legali importanti, consulta la versione inglese."
  };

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
      if (window.getComputedStyle) {
        const style = window.getComputedStyle(node);
        if (style.display === "none" || style.visibility === "hidden" || style.contentVisibility === "hidden") return false;
      }
    }
    return true;
  };
  const excluded = element => {
    if (!element || !isVisible(element)) return true;
    return !!element.closest("script,style,noscript,template,code,pre,textarea,input[type='password'],input[type='email'],select#languageSelect,select#profileLanguage,#signedInAs,[data-no-translate],[contenteditable='true']");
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
    note.textContent = TRANSLATION_NOTICES[activeLanguage] || "Machine-translated for convenience. For important financial or legal matters, check the English version.";
    note.hidden = false;
  }

  async function requestTranslations(language, items) {
    const body = JSON.stringify({ target: language, texts: items.map(item => item.value) });
    let lastError;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const response = await fetch("/api/translate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body
        });
        const payload = await response.json().catch(() => ({}));
        if (response.ok && Array.isArray(payload.translations)) return payload.translations;
        const error = new Error(payload.error || "Translation service unavailable.");
        error.status = response.status;
        if (![429, 500, 502, 503, 504].includes(response.status) || attempt === 2) throw error;
        lastError = error;
      } catch (error) {
        lastError = error;
        if ((error.status && ![429, 500, 502, 503, 504].includes(error.status)) || attempt === 2) break;
      }
      await new Promise(resolve => setTimeout(resolve, 700 * (attempt + 1)));
    }
    throw lastError || new Error("Translation service unavailable.");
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
        const preferred = UI_GLOSSARY[language] && UI_GLOSSARY[language][parts.core];
        if (preferred) {
          cache[key] = preferred;
          translated.set(node, parts.leading + preferred + parts.trailing);
        } else if (cache[key]) {
          translated.set(node, parts.leading + cache[key] + parts.trailing);
        } else {
          items.push({ type: "text", node, source: parts.core, leading: parts.leading, trailing: parts.trailing, value: parts.core, key });
        }
      });

      attributes.forEach((record, element) => {
        Object.entries(record).forEach(([name, item]) => {
          const parts = trimParts(item.original);
          const key = cacheKey(language, parts.core);
          const preferred = UI_GLOSSARY[language] && UI_GLOSSARY[language][parts.core];
          if (preferred) {
            cache[key] = preferred;
            item.translated = parts.leading + preferred + parts.trailing;
            element.setAttribute(name, item.translated);
          } else if (cache[key]) {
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
      // Keep successfully translated batches and the selected language. Only
      // the failed batch remains in English; do not reset the entire page.
      failedLanguage = language;
      saveCache();
      console.warn("GlobalMoneyCalc automatic translation was incomplete:", error);
      let note = document.getElementById("gmc-auto-translation-note");
      if (!note) {
        note = document.createElement("p");
        note.id = "gmc-auto-translation-note";
        note.setAttribute("role", "status");
        note.style.cssText = "margin:8px auto;padding:6px 10px;max-width:1100px;text-align:center;font-size:12px;line-height:1.5;color:inherit;opacity:.76";
        (document.querySelector("main") || document.body).prepend(note);
      }
      const partialNotices = {
        ur:"کچھ متن کا ترجمہ نہیں ہو سکا؛ ناکام حصے انگریزی میں رہ سکتے ہیں۔ دوبارہ کوشش کرنے کے لیے زبان بدل کر واپس منتخب کریں۔",
        de:"Ein Teil des Textes konnte nicht übersetzt werden; diese Stellen bleiben auf Englisch. Wählen Sie die Sprache erneut aus, um es noch einmal zu versuchen.",
        ja:"一部のテキストを翻訳できませんでした。該当箇所は英語のままです。言語を切り替えて再選択すると再試行できます。",
        ko:"일부 텍스트를 번역하지 못했습니다. 해당 부분은 영어로 표시됩니다. 언어를 변경한 뒤 다시 선택하면 재시도할 수 있습니다.",
        tr:"Bazı metinler çevrilemedi; bu bölümler İngilizce kalabilir. Yeniden denemek için dili değiştirip tekrar seçin.",
        vi:"Một số nội dung chưa được dịch và có thể vẫn hiển thị bằng tiếng Anh. Hãy đổi ngôn ngữ rồi chọn lại để thử lại.",
        fa:"ترجمه برخی متن‌ها انجام نشد و آن بخش‌ها ممکن است انگلیسی بمانند. برای تلاش دوباره، زبان را تغییر دهید و دوباره انتخاب کنید.",
        sw:"Baadhi ya maandishi hayakutafsiriwa na yanaweza kubaki kwa Kiingereza. Badilisha lugha kisha uichague tena ili ujaribu upya.",
        th:"ไม่สามารถแปลข้อความบางส่วนได้ ส่วนดังกล่าวอาจยังเป็นภาษาอังกฤษ เปลี่ยนภาษาแล้วเลือกอีกครั้งเพื่อลองใหม่",
        it:"Alcuni testi non sono stati tradotti e potrebbero restare in inglese. Cambia lingua e selezionala di nuovo per riprovare."
      };
      note.textContent = partialNotices[language] || "Some text could not be translated and remains in English. Change the language and select it again to retry.";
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
