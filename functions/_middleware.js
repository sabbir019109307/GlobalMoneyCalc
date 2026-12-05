import { HOME_WORDS } from "./seo-translations.js";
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
const AUXILIARY_TITLES = {
  "/about": ["About Us","আমাদের সম্পর্কে","معلومات عنا","关于我们","हमारे बारे में","Acerca de nosotros","À propos","Sobre nós","О нас","ہمارے بارے میں","Tentang Kami","Über uns","私たちについて","소개","Hakkımızda","Về chúng tôi","درباره ما","Kuhusu sisi","เกี่ยวกับเรา","Chi siamo"],
  "/contact": ["Contact Us","যোগাযোগ","اتصل بنا","联系我们","संपर्क करें","Contacto","Contact","Contato","Контакты","رابطہ کریں","Kontak","Kontakt","お問い合わせ","문의하기","İletişim","Liên hệ","تماس با ما","Wasiliana nasi","ติดต่อเรา","Contatti"],
  "/privacy": ["Privacy Policy","গোপনীয়তা নীতি","سياسة الخصوصية","隐私政策","गोपनीयता नीति","Política de privacidad","Politique de confidentialité","Política de Privacidade","Политика конфиденциальности","رازداری کی پالیسی","Kebijakan Privasi","Datenschutzerklärung","プライバシーポリシー","개인정보 처리방침","Gizlilik Politikası","Chính sách quyền riêng tư","سیاست حفظ حریم خصوصی","Sera ya Faragha","นโยบายความเป็นส่วนตัว","Informativa sulla privacy"],
  "/terms": ["Terms of Use","ব্যবহারের শর্ত","شروط الاستخدام","使用条款","उपयोग की शर्तें","Términos de uso","Conditions d’utilisation","Termos de Uso","Условия использования","استعمال کی شرائط","Ketentuan Penggunaan","Nutzungsbedingungen","利用規約","이용 약관","Kullanım Koşulları","Điều khoản sử dụng","شرایط استفاده","Masharti ya Matumizi","ข้อกำหนดการใช้งาน","Termini di utilizzo"],
  "/advertise": ["Advertise & Sponsor","বিজ্ঞাপন ও স্পনসরশিপ","الإعلان والرعاية","广告与赞助","विज्ञापन और प्रायोजन","Publicidad y patrocinio","Publicité et sponsoring","Publicidade e patrocínio","Реклама и спонсорство","اشتہار اور اسپانسرشپ","Iklan & Sponsor","Werbung & Sponsoring","広告・スポンサー","광고 및 후원","Reklam ve Sponsorluk","Quảng cáo & Tài trợ","تبلیغات و حمایت مالی","Matangazo na Udhamini","โฆษณาและผู้สนับสนุน","Pubblicità e sponsorizzazioni"]
};
const PAGE_DESCRIPTIONS_EN = {
  "/about":"Learn about GlobalMoneyCalc, its free currency, salary, budget and savings tools, and how the estimates are calculated.",
  "/contact":"Contact GlobalMoneyCalc with calculator questions, corrections, privacy requests or advertising and sponsorship inquiries.",
  "/privacy":"Read the GlobalMoneyCalc privacy policy, including how calculator entries, saved account records and analytics are handled.",
  "/terms":"Review GlobalMoneyCalc terms of use, calculator assumptions, indicative exchange-rate limits and user responsibilities.",
  "/advertise":"Explore display advertising, calculator sponsorship and educational partnerships with GlobalMoneyCalc.",
  "/guides":"Browse practical guides to currency conversion, take-home pay, KWD to BDT transfers, monthly budgets and savings.",
  "/rates":"Learn which exchange-rate providers GlobalMoneyCalc uses, how rates are compared and why provider quotes may differ.",
  "/currency-rates":"Compare supported currency rates, search currencies and learn how to interpret indicative exchange-rate values.",
  "/salary-calculator-guide":"Learn how to estimate take-home pay, deductions, daily wages and hourly earnings from your work schedule.",
  "/currency-converter-guide":"Understand exchange rates, conversion formulas, provider spreads and fees before converting money.",
  "/kwd-to-bdt":"Estimate Kuwaiti dinar to Bangladeshi taka and compare the final payout and fees from transfer providers.",
  "/monthly-budget-guide":"Learn how to organize monthly income, housing, food, transport and other expenses in a simple budget.",
  "/savings-calculator-guide":"Understand monthly deposits, compound growth assumptions, fees and limits in a savings projection."
};
const PAGE_DESCRIPTIONS_BN = {
  "/about":"GlobalMoneyCalc সম্পর্কে জানুন। মুদ্রা রূপান্তর, বেতন, মাসিক বাজেট ও সঞ্চয়ের বিনামূল্যের টুল কীভাবে কাজ করে তা পড়ুন।",
  "/contact":"ক্যালকুলেটর, ভুল সংশোধন, গোপনীয়তা অথবা বিজ্ঞাপন ও স্পনসরশিপ বিষয়ে GlobalMoneyCalc-এ যোগাযোগ করুন।",
  "/privacy":"ক্যালকুলেটরের অঙ্ক, সংরক্ষিত অ্যাকাউন্ট রেকর্ড ও অ্যানালিটিক্সের তথ্য কীভাবে ব্যবহৃত হয়, গোপনীয়তা নীতিতে জানুন।",
  "/terms":"GlobalMoneyCalc-এর ব্যবহারের শর্ত, ক্যালকুলেটরের অনুমান, ইন্ডিকেটিভ রেটের সীমাবদ্ধতা ও ব্যবহারকারীর দায়িত্ব পড়ুন।",
  "/advertise":"GlobalMoneyCalc-এ ডিসপ্লে বিজ্ঞাপন, ক্যালকুলেটর স্পনসরশিপ ও শিক্ষামূলক সহযোগিতার সুযোগ জানুন।",
  "/guides":"মুদ্রা রূপান্তর, হাতে পাওয়া বেতন, KWD থেকে BDT, মাসিক বাজেট ও সঞ্চয়ের ব্যবহারিক নির্দেশিকা পড়ুন।",
  "/rates":"GlobalMoneyCalc-এর বিনিময় হারের উৎস, হিসাবের পদ্ধতি এবং ব্যাংক বা এক্সচেঞ্জের রেট কেন আলাদা হতে পারে জানুন।",
  "/currency-rates":"সমর্থিত মুদ্রার রেট তুলনা করুন, মুদ্রা খুঁজুন এবং ইন্ডিকেটিভ রেট কীভাবে বুঝবেন তা জানুন।",
  "/salary-calculator-guide":"কাজের দিন, ঘণ্টা ও কর্তনের হার দিয়ে হাতে পাওয়া বেতন, দৈনিক ও ঘণ্টাপ্রতি আয়ের হিসাব শিখুন।",
  "/currency-converter-guide":"টাকা বদলানোর আগে বিনিময় হার, রূপান্তরের সূত্র, রেটের ব্যবধান ও প্রতিষ্ঠানের ফি বুঝুন।",
  "/kwd-to-bdt":"কুয়েতি দিনার থেকে বাংলাদেশি টাকার হিসাব করুন এবং টাকা পাঠানোর চূড়ান্ত পরিমাণ ও ফি তুলনা করুন।",
  "/monthly-budget-guide":"মাসিক আয়, বাসা, খাবার, যাতায়াত ও অন্যান্য খরচ সাজিয়ে বাজেট করার নিয়ম জানুন।",
  "/savings-calculator-guide":"মাসিক জমা, চক্রবৃদ্ধি বৃদ্ধির অনুমান, ফি ও সঞ্চয়ের হিসাবের সীমাবদ্ধতা বুঝুন।"
};
const AUXILIARY_DESCRIPTIONS = {
  "/about": [
    "Learn about GlobalMoneyCalc and its free currency, salary, budget and savings tools for everyday money planning.",
    "GlobalMoneyCalc এবং দৈনন্দিন অর্থের পরিকল্পনায় মুদ্রা, বেতন, বাজেট ও সঞ্চয়ের বিনামূল্যের টুল সম্পর্কে জানুন।",
    "تعرّف على GlobalMoneyCalc وأدواته المجانية للعملات والرواتب والميزانية والادخار للتخطيط المالي اليومي.",
    "了解 GlobalMoneyCalc 提供的免费货币、工资、预算和储蓄工具，帮助您安排日常财务计划、查看使用说明并理解估算结果。您也可以浏览常见问题。",
    "GlobalMoneyCalc के बारे में जानें और रोज़मर्रा की वित्तीय योजना के लिए इसके मुफ्त मुद्रा, वेतन, बजट और बचत टूल समझें।",
    "Conoce GlobalMoneyCalc y sus herramientas gratuitas de divisas, salario, presupuesto y ahorro para planificar tus finanzas diarias.",
    "Découvrez GlobalMoneyCalc et ses outils gratuits de devises, salaire, budget et épargne pour organiser vos finances au quotidien.",
    "Conheça o GlobalMoneyCalc e as ferramentas gratuitas de câmbio, salário, orçamento e poupança para o planeamento financeiro diário.",
    "Узнайте о GlobalMoneyCalc и его бесплатных инструментах для валют, зарплаты, бюджета и накоплений для повседневного планирования.",
    "GlobalMoneyCalc اور روزمرہ مالی منصوبہ بندی کے لیے اس کے مفت کرنسی، تنخواہ، بجٹ اور بچت کے ٹولز کے بارے میں جانیں۔",
    "Kenali GlobalMoneyCalc dan alat gratis untuk mata uang, gaji, anggaran, serta tabungan guna membantu perencanaan keuangan harian.",
    "Erfahren Sie mehr über GlobalMoneyCalc und kostenlose Rechner für Währungen, Gehalt, Budget und Sparziele im Alltag.",
    "GlobalMoneyCalcの無料通貨・給与・予算・貯蓄ツールが、日々のお金の計画にどう役立つかをご紹介します。各ツールの使い方と計算の前提も確認できます。",
    "GlobalMoneyCalc의 무료 환율, 급여, 예산 및 저축 도구가 일상적인 자금 계획에 어떻게 도움이 되는지 알아보세요.",
    "GlobalMoneyCalc'in ücretsiz döviz, maaş, bütçe ve tasarruf araçlarının günlük para planlamasına nasıl yardımcı olduğunu öğrenin.",
    "Tìm hiểu GlobalMoneyCalc và các công cụ miễn phí về tiền tệ, lương, ngân sách, tiết kiệm cho kế hoạch tài chính hằng ngày.",
    "با GlobalMoneyCalc و ابزارهای رایگان ارز، حقوق، بودجه و پس‌انداز آن برای برنامه‌ریزی مالی روزمره آشنا شوید.",
    "Fahamu GlobalMoneyCalc na zana zake za bure za sarafu, mshahara, bajeti na akiba kwa mipango ya fedha ya kila siku.",
    "รู้จัก GlobalMoneyCalc และเครื่องมือฟรีด้านสกุลเงิน เงินเดือน งบประมาณ และเงินออม สำหรับการวางแผนการเงินประจำวัน",
    "Scopri GlobalMoneyCalc e gli strumenti gratuiti per valute, stipendio, budget e risparmio nella pianificazione quotidiana."
  ],
  "/contact": [
    "Contact GlobalMoneyCalc with calculator questions, error reports, privacy requests or advertising and sponsorship proposals.",
    "ক্যালকুলেটর বিষয়ে প্রশ্ন, ভুলের প্রতিবেদন, গোপনীয়তার অনুরোধ অথবা বিজ্ঞাপন ও স্পনসরশিপের প্রস্তাব পাঠাতে যোগাযোগ করুন।",
    "تواصل مع GlobalMoneyCalc لطرح أسئلة عن الحاسبات أو الإبلاغ عن الأخطاء أو طلبات الخصوصية أو مقترحات الإعلان والرعاية.",
    "如有计算器问题、错误反馈、隐私请求或广告与赞助合作建议，请联系 GlobalMoneyCalc。请提供相关页面信息，我们会查看您的需求并回复。",
    "कैलकुलेटर संबंधी प्रश्नों, त्रुटि रिपोर्ट, गोपनीयता अनुरोध या विज्ञापन और प्रायोजन प्रस्तावों के लिए GlobalMoneyCalc से संपर्क करें।",
    "Contacta con GlobalMoneyCalc para dudas sobre calculadoras, errores, privacidad o propuestas de publicidad y patrocinio.",
    "Contactez GlobalMoneyCalc pour toute question sur les calculateurs, un signalement d’erreur, une demande de confidentialité ou un partenariat.",
    "Contacte o GlobalMoneyCalc para dúvidas sobre calculadoras, erros, privacidade ou propostas de publicidade e patrocínio.",
    "Свяжитесь с GlobalMoneyCalc по вопросам калькуляторов, сообщениям об ошибках, конфиденциальности, рекламе или спонсорству.",
    "کیلکولیٹر کے سوالات، غلطیوں کی اطلاع، رازداری کی درخواستوں یا اشتہارات اور اسپانسرشپ کی تجاویز کے لیے GlobalMoneyCalc سے رابطہ کریں۔",
    "Hubungi GlobalMoneyCalc untuk pertanyaan kalkulator, laporan kesalahan, permintaan privasi, atau usulan iklan dan sponsor.",
    "Kontaktieren Sie GlobalMoneyCalc bei Fragen zu Rechnern, Fehlermeldungen, Datenschutzanfragen sowie Werbe- und Sponsoringvorschlägen.",
    "計算ツールへの質問、エラー報告、プライバシーに関する依頼、広告やスポンサーの提案はGlobalMoneyCalcへご連絡ください。お問い合わせ内容を具体的にお知らせください。",
    "계산기 문의, 오류 신고, 개인정보 요청 또는 광고 및 후원 제안은 GlobalMoneyCalc에 문의하세요. 문의 내용을 자세히 보내주시면 확인에 도움이 됩니다.",
    "Hesaplayıcı soruları, hata bildirimleri, gizlilik talepleri veya reklam ve sponsorluk önerileri için GlobalMoneyCalc ile iletişime geçin.",
    "Contactez GlobalMoneyCalc pour vos questions sur les outils, les erreurs, la confidentialité ou les propositions publicitaires et de sponsoring.",
    "برای پرسش درباره ماشین‌حساب‌ها، گزارش خطا، درخواست‌های حریم خصوصی یا پیشنهاد تبلیغات و حمایت مالی با GlobalMoneyCalc تماس بگیرید.",
    "Wasiliana na GlobalMoneyCalc kuhusu maswali ya vikokotoo, taarifa za hitilafu, faragha au mapendekezo ya matangazo na udhamini.",
    "ติดต่อ GlobalMoneyCalc หากมีคำถามเกี่ยวกับเครื่องคำนวณ แจ้งข้อผิดพลาด ขอข้อมูลความเป็นส่วนตัว หรือเสนอความร่วมมือด้านโฆษณาและผู้สนับสนุน",
    "Contatta GlobalMoneyCalc per domande sui calcolatori, segnalazioni di errori, richieste sulla privacy o proposte pubblicitarie e di sponsorizzazione."
  ]
};
function titleForPage(pagePath, language, labelIndex) {
  if (labelIndex !== undefined) return (PAGE_LABELS[language] || PAGE_LABELS.en)[labelIndex];
  const titles = AUXILIARY_TITLES[pagePath];
  return titles ? (titles[Array.from(LANGUAGES).indexOf(language)] || titles[0]) : null;
}
function descriptionForPage(pagePath, language) {
  if (pagePath === "/") return DESCRIPTIONS[language] || DESCRIPTIONS.en;
  const localized = AUXILIARY_DESCRIPTIONS[pagePath];
  if (localized) return localized[Array.from(LANGUAGES).indexOf(language)] || localized[0];
  if (language === "bn" && PAGE_DESCRIPTIONS_BN[pagePath]) return PAGE_DESCRIPTIONS_BN[pagePath];
  return PAGE_DESCRIPTIONS_EN[pagePath] || DESCRIPTIONS[language] || DESCRIPTIONS.en;
}
const DESCRIPTIONS = {"en":"Free online tools to convert currencies, estimate take-home pay, plan monthly budgets and project savings. Compare indicative rates and provider fees.","bn":"মুদ্রা রূপান্তর, হাতে পাওয়া বেতনের হিসাব, মাসিক বাজেট এবং সঞ্চয়ের পরিকল্পনার জন্য বিনামূল্যের অনলাইন টুল। নির্দেশক রেট ও প্রতিষ্ঠানের ফি তুলনা করুন।","ar":"أدوات مجانية لتحويل العملات وتقدير صافي الراتب وتخطيط الميزانية الشهرية وحساب الادخار. قارن الأسعار الاسترشادية ورسوم مقدمي الخدمة.","zh":"使用免费的在线工具换算货币、估算实得工资、规划月度预算与储蓄，并比较参考汇率和服务费用。阅读计算说明与常见问题，了解汇率延迟、扣款与储蓄估算的限制。","hi":"मुद्रा बदलने, हाथ में मिलने वाले वेतन का अनुमान लगाने, मासिक बजट बनाने और बचत की योजना के लिए मुफ़्त ऑनलाइन टूल। अनुमानित दरों और सेवा शुल्क की तुलना करें।","es":"Herramientas gratis para convertir divisas, calcular el salario neto, organizar presupuestos y estimar ahorros. Compara tipos indicativos y comisiones.","fr":"Outils gratuits pour convertir des devises, estimer le salaire net, planifier un budget et prévoir l’épargne. Comparez les taux indicatifs et les frais.","pt":"Ferramentas gratuitas para converter moedas, estimar o salário líquido, planejar o orçamento mensal e projetar economias. Compare taxas indicativas e tarifas.","ru":"Бесплатные инструменты для конвертации валют, расчёта зарплаты на руки, планирования бюджета и оценки сбережений. Сравнивайте ориентировочные курсы и комиссии.","ur":"کرنسی تبدیل کرنے، خالص تنخواہ کا اندازہ لگانے، ماہانہ بجٹ بنانے اور بچت کی منصوبہ بندی کے مفت آن لائن ٹولز۔ شرح اور فیس کا موازنہ کریں۔","id":"Alat gratis untuk konversi mata uang, menghitung gaji bersih, menyusun anggaran bulanan, dan memperkirakan tabungan. Bandingkan kurs dan biaya layanan.","de":"Kostenlose Rechner für Währungen, Nettogehalt, Monatsbudget und Sparziele. Vergleichen Sie Richtkurse und Gebühren von Anbietern.","ja":"無料のオンラインツールで通貨換算、手取り給与の見積もり、月間予算の作成、貯蓄の予測ができます。参考為替レートや手数料、計算の前提も確認できます。","ko":"통화 변환, 실수령 급여 추정, 월간 예산 계획 및 저축 예측을 위한 무료 온라인 도구입니다. 참고 환율과 업체 수수료를 비교하세요.","tr":"Döviz dönüştürme, net maaş, aylık bütçe ve birikim için ücretsiz araçlar. Gösterge kurları ve sağlayıcı ücretlerini karşılaştırın.","vi":"Công cụ trực tuyến miễn phí để đổi tiền, ước tính lương thực nhận, lập ngân sách tháng và dự tính tiết kiệm. So sánh tỷ giá tham khảo và phí dịch vụ.","fa":"ابزارهای رایگان آنلاین برای تبدیل ارز، برآورد حقوق دریافتی، برنامه‌ریزی بودجه ماهانه و پیش‌بینی پس‌انداز. نرخ‌های راهنما و کارمزد ارائه‌دهندگان را مقایسه کنید.","sw":"Zana za bure za mtandaoni za kubadilisha sarafu, kukadiria mshahara halisi, kupanga bajeti ya mwezi na kukadiria akiba. Linganisha viwango elekezi na ada.","th":"เครื่องมือออนไลน์ฟรีสำหรับแปลงสกุลเงิน ประมาณเงินเดือนสุทธิ วางแผนงบประมาณรายเดือน และคาดการณ์เงินออม เปรียบเทียบอัตราอ้างอิงและค่าธรรมเนียมผู้ให้บริการ","it":"Strumenti gratuiti per convertire valute, stimare lo stipendio netto, pianificare il budget e calcolare i risparmi. Confronta tassi e costi."};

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
  const pageTitle = titleForPage(pagePath, language, labelIndex);
  const description = descriptionForPage(pagePath, language);
  const contentLanguage = Object.prototype.hasOwnProperty.call(HOME_WORDS, language) ? language : "en";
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
    .on("[data-i18n]", {
      element(element) {
        const key = element.getAttribute("data-i18n");
        const value = (HOME_WORDS[contentLanguage] && HOME_WORDS[contentLanguage][key]) || HOME_WORDS.en[key];
        if (value !== undefined) element.setInnerContent(value, { html: true });
      }
    })
    .on("[data-i18n-placeholder]", {
      element(element) {
        const key = element.getAttribute("data-i18n-placeholder");
        const value = (HOME_WORDS[contentLanguage] && HOME_WORDS[contentLanguage][key]) || HOME_WORDS.en[key];
        if (value !== undefined) element.setAttribute("placeholder", value);
      }
    })
    .on("[data-lang-content]", {
      element(element) {
        if (element.getAttribute("data-lang-content") !== contentLanguage) element.remove();
        else element.removeAttribute("hidden");
      }
    })
    .on("[data-lang-section]", {
      element(element) {
        if (element.getAttribute("data-lang-section") !== contentLanguage) element.remove();
        else element.removeAttribute("hidden");
      }
    })
    .on("[data-rate-content]", {
      element(element) {
        if (element.getAttribute("data-rate-content") !== contentLanguage) element.remove();
        else element.removeAttribute("hidden");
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
