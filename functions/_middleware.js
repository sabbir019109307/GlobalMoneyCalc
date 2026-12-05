const LANGUAGES = new Set(["en","bn","ar","zh","hi","es","fr","pt","ru","ur","id","de","ja","ko","tr","vi","fa","sw","th","it"]);
const RTL = new Set(["ar","ur","fa"]);
const PAGE_INDEX = {
  "/":0,
  "/currency-rates":1,
  "/currency-converter-guide":2,
  "/salary-calculator-guide":3,
  "/monthly-budget-guide":4,
  "/savings-calculator-guide":5,
  "/guides":6,
  "/kwd-to-bdt":7,
  "/rates":8
};
const PAGE_LABELS = {"en":["Currency & Money Calculators","Currency Exchange Rates","Currency Converter Guide","Take-Home Pay Calculator","Monthly Budget Calculator","Savings Calculator","Money Calculator Guides","KWD to BDT Currency Converter","Exchange-rate Method"],"bn":["মুদ্রা ও অর্থের ক্যালকুলেটর","মুদ্রার বিনিময় হার","মুদ্রা রূপান্তর নির্দেশিকা","নিট বেতন ক্যালকুলেটর","মাসিক বাজেট ক্যালকুলেটর","সঞ্চয় ক্যালকুলেটর","অর্থ ক্যালকুলেটরের নির্দেশিকা","KWD থেকে BDT কনভার্টার","বিনিময় হারের পদ্ধতি"],"ar":["حاسبات العملات والمال","أسعار صرف العملات","دليل تحويل العملات","حاسبة صافي الراتب","حاسبة الميزانية الشهرية","حاسبة الادخار","أدلة الحاسبات المالية","محول من KWD إلى BDT","منهجية أسعار الصرف"],"zh":["货币与财务计算器","货币汇率","货币转换指南","实得工资计算器","月度预算计算器","储蓄计算器","财务计算器指南","KWD 兑 BDT 货币转换器","汇率计算方法"],"hi":["मुद्रा और धन कैलकुलेटर","मुद्रा विनिमय दरें","मुद्रा रूपांतरण गाइड","हाथ में मिलने वाला वेतन कैलकुलेटर","मासिक बजट कैलकुलेटर","बचत कैलकुलेटर","मनी कैलकुलेटर गाइड","KWD से BDT मुद्रा कनवर्टर","विनिमय दर की विधि"],"es":["Calculadoras de dinero y divisas","Tipos de cambio","Guía de conversión de divisas","Calculadora de salario neto","Calculadora de presupuesto mensual","Calculadora de ahorros","Guías de calculadoras financieras","Convertidor de KWD a BDT","Método de tipos de cambio"],"fr":["Calculateurs de devises et d’argent","Taux de change","Guide de conversion des devises","Calculateur de salaire net","Calculateur de budget mensuel","Calculateur d’épargne","Guides des calculateurs financiers","Convertisseur KWD vers BDT","Méthode des taux de change"],"pt":["Calculadoras de dinheiro e moedas","Taxas de câmbio","Guia de conversão de moedas","Calculadora de salário líquido","Calculadora de orçamento mensal","Calculadora de poupança","Guias de calculadoras financeiras","Conversor de KWD para BDT","Método das taxas de câmbio"],"ru":["Калькуляторы валют и финансов","Курсы валют","Руководство по конвертации валют","Калькулятор зарплаты на руки","Калькулятор месячного бюджета","Калькулятор сбережений","Руководства по финансовым калькуляторам","Конвертер KWD в BDT","Метод расчёта курсов"],"ur":["کرنسی اور مالی کیلکولیٹر","کرنسی کے تبادلے کی شرحیں","کرنسی تبدیل کرنے کی رہنمائی","خالص تنخواہ کیلکولیٹر","ماہانہ بجٹ کیلکولیٹر","بچت کیلکولیٹر","مالی کیلکولیٹر کی رہنمائی","KWD سے BDT کرنسی کنورٹر","شرح تبادلہ کا طریقہ"],"id":["Kalkulator Uang dan Mata Uang","Kurs Mata Uang","Panduan Konversi Mata Uang","Kalkulator Gaji Bersih","Kalkulator Anggaran Bulanan","Kalkulator Tabungan","Panduan Kalkulator Keuangan","Konverter Mata Uang KWD ke BDT","Metode Nilai Tukar"],"de":["Währungs- und Finanzrechner","Wechselkurse","Leitfaden zur Währungsumrechnung","Nettogehalt-Rechner","Monatsbudget-Rechner","Sparrechner","Leitfäden zu Finanzrechnern","Währungsrechner KWD zu BDT","Wechselkursmethode"],"ja":["通貨・お金の計算ツール","為替レート","通貨換算ガイド","手取り給与計算","月間予算計算","貯蓄計算","金融計算ツールガイド","KWD から BDT への通貨換算","為替レートの算出方法"],"ko":["통화 및 금융 계산기","환율","통화 변환 가이드","실수령 급여 계산기","월간 예산 계산기","저축 계산기","금융 계산기 가이드","KWD에서 BDT 통화 변환기","환율 계산 방식"],"tr":["Döviz ve Para Hesaplayıcıları","Döviz Kurları","Döviz Çevirme Rehberi","Net Maaş Hesaplayıcı","Aylık Bütçe Hesaplayıcı","Birikim Hesaplayıcı","Finans Hesaplayıcı Rehberleri","KWD - BDT Döviz Çevirici","Kur Hesaplama Yöntemi"],"vi":["Công cụ tính tiền và tiền tệ","Tỷ giá tiền tệ","Hướng dẫn chuyển đổi tiền tệ","Công cụ tính lương thực nhận","Công cụ tính ngân sách tháng","Công cụ tính tiết kiệm","Hướng dẫn công cụ tính tài chính","Bộ chuyển đổi KWD sang BDT","Phương pháp tính tỷ giá"],"fa":["ماشین‌حساب ارز و امور مالی","نرخ تبدیل ارز","راهنمای تبدیل ارز","ماشین‌حساب حقوق دریافتی","ماشین‌حساب بودجه ماهانه","ماشین‌حساب پس‌انداز","راهنمای ماشین‌حساب‌های مالی","مبدل دینار کویت به تاکای بنگلادش","روش محاسبه نرخ ارز"],"sw":["Vikokotoo vya Fedha na Sarafu","Viwango vya Kubadilisha Sarafu","Mwongozo wa Kubadilisha Sarafu","Kikokotoo cha Mshahara Halisi","Kikokotoo cha Bajeti ya Kila Mwezi","Kikokotoo cha Akiba","Miongozo ya Vikokotoo vya Fedha","Kigeuzi cha KWD kwenda BDT","Mbinu ya Viwango vya Kubadilisha Sarafu"],"th":["เครื่องคำนวณเงินและสกุลเงิน","อัตราแลกเปลี่ยน","คู่มือแปลงสกุลเงิน","เครื่องคำนวณเงินเดือนสุทธิ","เครื่องคำนวณงบประมาณรายเดือน","เครื่องคำนวณเงินออม","คู่มือเครื่องคำนวณการเงิน","ตัวแปลง KWD เป็น BDT","วิธีคำนวณอัตราแลกเปลี่ยน"],"it":["Calcolatori di denaro e valute","Tassi di cambio","Guida alla conversione di valuta","Calcolatore dello stipendio netto","Calcolatore del budget mensile","Calcolatore dei risparmi","Guide ai calcolatori finanziari","Convertitore da KWD a BDT","Metodo dei tassi di cambio"]};
const DESCRIPTIONS = {"en":"Free online tools to convert currencies, estimate take-home pay, plan monthly budgets and project savings. Compare indicative rates and provider fees.","bn":"মুদ্রা রূপান্তর, হাতে পাওয়া বেতনের হিসাব, মাসিক বাজেট এবং সঞ্চয়ের পরিকল্পনার জন্য বিনামূল্যের অনলাইন টুল। নির্দেশক রেট ও প্রতিষ্ঠানের ফি তুলনা করুন।","ar":"أدوات مجانية لتحويل العملات وتقدير صافي الراتب وتخطيط الميزانية الشهرية وحساب الادخار. قارن الأسعار الاسترشادية ورسوم مقدمي الخدمة.","zh":"使用免费的在线工具进行货币换算、实得工资估算、月度预算规划和储蓄预测，并比较参考汇率与服务费用。","hi":"मुद्रा बदलने, हाथ में मिलने वाले वेतन का अनुमान लगाने, मासिक बजट बनाने और बचत की योजना के लिए मुफ़्त ऑनलाइन टूल। अनुमानित दरों और सेवा शुल्क की तुलना करें।","es":"Herramientas gratuitas para convertir divisas, estimar el salario neto, planificar presupuestos mensuales y proyectar ahorros. Compara tipos orientativos y comisiones.","fr":"Des outils gratuits pour convertir des devises, estimer le salaire net, planifier un budget mensuel et projeter l’épargne. Comparez les taux indicatifs et les frais.","pt":"Ferramentas gratuitas para converter moedas, estimar o salário líquido, planejar o orçamento mensal e projetar economias. Compare taxas indicativas e tarifas.","ru":"Бесплатные инструменты для конвертации валют, расчёта зарплаты на руки, планирования бюджета и оценки сбережений. Сравнивайте ориентировочные курсы и комиссии.","ur":"کرنسی تبدیل کرنے، خالص تنخواہ کا اندازہ لگانے، ماہانہ بجٹ بنانے اور بچت کی منصوبہ بندی کے مفت آن لائن ٹولز۔ شرح اور فیس کا موازنہ کریں۔","id":"Alat online gratis untuk konversi mata uang, memperkirakan gaji bersih, merencanakan anggaran bulanan, dan memproyeksikan tabungan. Bandingkan kurs indikatif dan biaya layanan.","de":"Kostenlose Online-Tools zur Währungsumrechnung, Schätzung des Nettogehalts, Monatsbudgetplanung und Sparprognose. Vergleichen Sie Richtkurse und Anbietergebühren.","ja":"通貨換算、手取り給与の見積もり、月間予算の計画、貯蓄予測に使える無料オンラインツール。参考為替レートと各社の手数料を比較できます。","ko":"통화 변환, 실수령 급여 추정, 월간 예산 계획 및 저축 예측을 위한 무료 온라인 도구입니다. 참고 환율과 업체 수수료를 비교하세요.","tr":"Döviz dönüştürme, net maaş tahmini, aylık bütçe planlama ve birikim projeksiyonu için ücretsiz çevrimiçi araçlar. Gösterge kurları ve sağlayıcı ücretlerini karşılaştırın.","vi":"Công cụ trực tuyến miễn phí để đổi tiền, ước tính lương thực nhận, lập ngân sách tháng và dự tính tiết kiệm. So sánh tỷ giá tham khảo và phí dịch vụ.","fa":"ابزارهای رایگان آنلاین برای تبدیل ارز، برآورد حقوق دریافتی، برنامه‌ریزی بودجه ماهانه و پیش‌بینی پس‌انداز. نرخ‌های راهنما و کارمزد ارائه‌دهندگان را مقایسه کنید.","sw":"Zana za bure za mtandaoni za kubadilisha sarafu, kukadiria mshahara halisi, kupanga bajeti ya mwezi na kukadiria akiba. Linganisha viwango elekezi na ada.","th":"เครื่องมือออนไลน์ฟรีสำหรับแปลงสกุลเงิน ประมาณเงินเดือนสุทธิ วางแผนงบประมาณรายเดือน และคาดการณ์เงินออม เปรียบเทียบอัตราอ้างอิงและค่าธรรมเนียมผู้ให้บริการ","it":"Strumenti online gratuiti per convertire valute, stimare lo stipendio netto, pianificare il budget mensile e proiettare i risparmi. Confronta tassi indicativi e commissioni."};

function normalizePagePath(pathname) {
  let value = pathname || "/";
  if (!value.startsWith("/")) value = "/" + value;
  value = value.replace(/\/+$/, "") || "/";
  if (value === "/index.html" || value === "/index") return "/";
  if (value.endsWith("/index.html")) value = value.slice(0, -11) || "/";
  if (value.endsWith(".html")) value = value.slice(0, -5);
  return value || "/";
}

function localeUrl(origin, pagePath, language) {
  const suffix = pagePath === "/" ? "/" : pagePath;
  return origin + (language === "en" ? suffix : "/" + language + suffix);
}

function localizedHref(href, requestUrl, language) {
  const raw = (href || "").trim();
  if (!raw || raw.startsWith("#") || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw)) return null;
  let target;
  try { target = new URL(raw, requestUrl); } catch (_) { return null; }
  const current = new URL(requestUrl);
  if (target.origin !== current.origin) return null;
  if (target.pathname.startsWith("/api/") || target.pathname.startsWith("/.well-known/")) return null;
  const pieces = target.pathname.split("/").filter(Boolean);
  if (pieces.length && LANGUAGES.has(pieces[0])) pieces.shift();
  let pagePath = normalizePagePath("/" + pieces.join("/"));
  const result = new URL(localeUrl(current.origin, pagePath, language));
  result.search = target.search;
  result.hash = target.hash;
  return result.pathname + result.search + result.hash;
}

function navigationScript(language, pageTitle) {
  const languages = JSON.stringify(Array.from(LANGUAGES));
  const lang = JSON.stringify(language);
  const title = JSON.stringify(pageTitle ? pageTitle + " | GlobalMoneyCalc" : "");
  return "<script>(function(){var supported=" + languages + ";var routeLanguage=" + lang + ";window.GMC_ROUTE_LANGUAGE=routeLanguage;window.GMC_ROUTE_PAGE_TITLE=" + title + ";" +
    "if(routeLanguage!==\"en\"){try{localStorage.setItem(\"gmc_language\",routeLanguage);}catch(_){}}" +
    "document.addEventListener(\"change\",function(event){var selector=event.target;if(!selector||selector.id!==\"languageSelect\")return;" +
    "var next=selector.value;if(supported.indexOf(next)<0)return;var parts=location.pathname.split(\"/\").filter(Boolean);" +
    "if(parts.length&&supported.indexOf(parts[0])>=0)parts.shift();var page=\"/\"+parts.join(\"/\");" +
    "page=page.replace(/\\/index\\.html$/,\"\").replace(/\\.html$/,\"\");if(page===\"/index\"||page===\"\")page=\"/\";" +
    "var target=next===\"en\"?page:\"/\"+next+(page===\"/\"?\"/\":page);" +
    "var current=location.pathname.replace(/\\/+$/,\"\")||\"/\";var normalized=target.replace(/\\/+$/,\"\")||\"/\";" +
    "if(current===normalized)return;event.preventDefault();event.stopImmediatePropagation();" +
    "try{localStorage.setItem(\"gmc_language\",next);}catch(_){}location.assign(target+location.search+location.hash);" +
    "},true);})();</script>";
}

export async function onRequest(context) {
  const response = await context.next();
  const contentType = response.headers.get("content-type") || "";
  if (response.status !== 200 || !contentType.toLowerCase().includes("text/html")) return response;

  const url = new URL(context.request.url);
  const segments = url.pathname.split("/").filter(Boolean);
  let language = "en";
  let localized = false;
  if (segments.length && LANGUAGES.has(segments[0]) && segments[0] !== "en") {
    language = segments.shift();
    localized = true;
  }
  const pagePath = normalizePagePath("/" + segments.join("/"));
  const privatePage = pagePath === "/account";
  const canonical = localeUrl(url.origin, pagePath, language);
  const labelIndex = PAGE_INDEX[pagePath];
  const pageTitle = labelIndex === undefined ? null : (PAGE_LABELS[language] || PAGE_LABELS.en)[labelIndex];
  const description = DESCRIPTIONS[language] || DESCRIPTIONS.en;
  const routeScript = navigationScript(language, pageTitle);
  const alternates = privatePage ? "" : Array.from(LANGUAGES).map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + localeUrl(url.origin, pagePath, code) + '">'
  ).join("") + '<link rel="alternate" hreflang="x-default" href="' + localeUrl(url.origin, pagePath, "en") + '">';

  return new HTMLRewriter()
    .on("html", {
      element(element) {
        element.setAttribute("lang", language);
        element.setAttribute("dir", RTL.has(language) ? "rtl" : "ltr");
        if (localized) element.setAttribute("data-gmc-locale-route", language);
      }
    })
    .on("head", {
      element(element) {
        element.prepend(routeScript, { html: true });
        element.append('<link rel="canonical" href="' + canonical + '">' + alternates, { html: true });
        if (labelIndex !== undefined) {
          element.append('<meta name="gmc-route-title" content="' + pageTitle.replace(/&/g, "&amp;").replace(/"/g, "&quot;") + '">', { html: true });
        }
      }
    })
    .on('link[rel="canonical"]', {
      element(element) { element.remove(); }
    })
    .on('link[rel="alternate"][hreflang]', {
      element(element) { element.remove(); }
    })
    .on('title', {
      element(element) { if (pageTitle) element.setInnerContent(pageTitle + " | GlobalMoneyCalc"); }
    })
    .on('meta[name="description"]', {
      element(element) { element.setAttribute("content", description); }
    })
    .on('meta[property="og:title"], meta[name="twitter:title"]', {
      element(element) { if (pageTitle) element.setAttribute("content", pageTitle + " | GlobalMoneyCalc"); }
    })
    .on('meta[property="og:description"], meta[name="twitter:description"]', {
      element(element) { element.setAttribute("content", description); }
    })
    .on('meta[property="og:url"]', {
      element(element) { element.setAttribute("content", canonical); }
    })
    .on("a[href]", {
      element(element) {
        const href = localizedHref(element.getAttribute("href"), context.request.url, language);
        if (href) element.setAttribute("href", href);
      }
    })
    .transform(response);
}
