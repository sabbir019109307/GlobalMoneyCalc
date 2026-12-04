/* Site-wide translation completion: preserve reviewed text and translate English gaps in all supported languages. */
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
  const DICTIONARY_LANGUAGES = new Set(["bn", "ar", "zh", "hi", "es", "fr", "pt", "ru", "id"]);
  const STORAGE_KEY = "gmc_ai_translation_cache_v3";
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
  const COMMON_GLOSSARY = {
  "ur": {
    "About": "تعارف",
    "Contact": "رابطہ",
    "Guides": "رہنما ہدایات",
    "Frequently asked questions": "اکثر پوچھے جانے والے سوالات",
    "Advertising space": "اشتہاری جگہ",
    "Quick and simple": "تیز اور آسان",
    "Made for everyone": "سب کے لیے",
    "No sign-up": "سائن اپ کی ضرورت نہیں",
    "Currency Converter Guide": "کرنسی کنورٹر گائیڈ",
    "Salary Calculator Guide": "تنخواہ کیلکولیٹر گائیڈ",
    "Monthly Budget Guide": "ماہانہ بجٹ گائیڈ",
    "Savings Calculator Guide": "بچت کیلکولیٹر گائیڈ",
    "Are exchange rates live?": "کیا شرح تبادلہ براہِ راست ہے؟",
    "How is a currency conversion calculated?": "کرنسی کی تبدیلی کا حساب کیسے لگایا جاتا ہے؟",
    "Are my calculator entries uploaded?": "کیا میری کیلکولیٹر کی درج کردہ معلومات اپ لوڈ ہوتی ہیں؟",
    "Can I use these results as financial advice?": "کیا میں ان نتائج کو مالی مشورہ سمجھ سکتا ہوں؟",
    "Monthly income": "ماہانہ آمدنی",
    "Housing": "رہائش",
    "Food": "خوراک",
    "Transport": "آمدورفت",
    "Other expenses": "دیگر اخراجات",
    "Working days / month": "ماہانہ کام کے دن",
    "Hours / day": "روزانہ کام کے گھنٹے",
    "Deductions (%)": "کٹوتیاں (%)",
    "Number of months": "مہینوں کی تعداد",
    "Annual interest / return (%)": "سالانہ سود / منافع (%)",
    "Calculate salary": "تنخواہ کا حساب لگائیں",
    "Calculate budget": "بجٹ کا حساب لگائیں",
    "Calculate savings": "بچت کا حساب لگائیں",
    "Save this calculation": "یہ حساب محفوظ کریں",
    "Download PDF": "PDF ڈاؤن لوڈ کریں"
  },
  "de": {
    "About": "Über uns",
    "Contact": "Kontakt",
    "Guides": "Ratgeber",
    "Frequently asked questions": "Häufig gestellte Fragen",
    "Advertising space": "Werbefläche",
    "Quick and simple": "Schnell und einfach",
    "Made for everyone": "Für alle gemacht",
    "No sign-up": "Keine Registrierung erforderlich",
    "Currency Converter Guide": "Leitfaden zum Währungsumrechner",
    "Salary Calculator Guide": "Leitfaden zum Gehaltsrechner",
    "Monthly Budget Guide": "Leitfaden zum Monatsbudget",
    "Savings Calculator Guide": "Leitfaden zum Sparrechner",
    "Are exchange rates live?": "Sind die Wechselkurse aktuell?",
    "How is a currency conversion calculated?": "Wie wird eine Währungsumrechnung berechnet?",
    "Are my calculator entries uploaded?": "Werden meine Rechner-Eingaben hochgeladen?",
    "Can I use these results as financial advice?": "Kann ich diese Ergebnisse als Finanzberatung verwenden?",
    "Monthly income": "Monatliches Einkommen",
    "Housing": "Wohnen",
    "Food": "Lebensmittel",
    "Transport": "Transport",
    "Other expenses": "Sonstige Ausgaben",
    "Working days / month": "Arbeitstage / Monat",
    "Hours / day": "Stunden / Tag",
    "Deductions (%)": "Abzüge (%)",
    "Number of months": "Anzahl der Monate",
    "Annual interest / return (%)": "Jährlicher Zinssatz / Ertrag (%)",
    "Calculate salary": "Gehalt berechnen",
    "Calculate budget": "Budget berechnen",
    "Calculate savings": "Ersparnisse berechnen",
    "Save this calculation": "Diese Berechnung speichern",
    "Download PDF": "PDF herunterladen"
  },
  "ja": {
    "About": "概要",
    "Contact": "お問い合わせ",
    "Guides": "ガイド",
    "Frequently asked questions": "よくある質問",
    "Advertising space": "広告スペース",
    "Quick and simple": "すばやく簡単",
    "Made for everyone": "すべての人のために",
    "No sign-up": "登録不要",
    "Currency Converter Guide": "通貨換算ガイド",
    "Salary Calculator Guide": "給与計算ガイド",
    "Monthly Budget Guide": "月間予算ガイド",
    "Savings Calculator Guide": "貯蓄計算ガイド",
    "Are exchange rates live?": "為替レートはリアルタイムですか？",
    "How is a currency conversion calculated?": "通貨換算はどのように計算されますか？",
    "Are my calculator entries uploaded?": "入力した計算データはアップロードされますか？",
    "Can I use these results as financial advice?": "この結果を金融アドバイスとして利用できますか？",
    "Monthly income": "月収",
    "Housing": "住居費",
    "Food": "食費",
    "Transport": "交通費",
    "Other expenses": "その他の支出",
    "Working days / month": "月間勤務日数",
    "Hours / day": "1日の勤務時間",
    "Deductions (%)": "控除率（%）",
    "Number of months": "月数",
    "Annual interest / return (%)": "年間利率・収益率（%）",
    "Calculate salary": "給与を計算",
    "Calculate budget": "予算を計算",
    "Calculate savings": "貯蓄を計算",
    "Save this calculation": "この計算を保存",
    "Download PDF": "PDFをダウンロード"
  },
  "ko": {
    "About": "소개",
    "Contact": "문의",
    "Guides": "가이드",
    "Frequently asked questions": "자주 묻는 질문",
    "Advertising space": "광고 공간",
    "Quick and simple": "빠르고 간편하게",
    "Made for everyone": "모두를 위한 서비스",
    "No sign-up": "가입 불필요",
    "Currency Converter Guide": "환율 계산기 안내",
    "Salary Calculator Guide": "급여 계산기 안내",
    "Monthly Budget Guide": "월간 예산 안내",
    "Savings Calculator Guide": "저축 계산기 안내",
    "Are exchange rates live?": "환율은 실시간인가요?",
    "How is a currency conversion calculated?": "환전 금액은 어떻게 계산하나요?",
    "Are my calculator entries uploaded?": "계산기에 입력한 정보가 업로드되나요?",
    "Can I use these results as financial advice?": "이 결과를 금융 조언으로 사용해도 되나요?",
    "Monthly income": "월 소득",
    "Housing": "주거비",
    "Food": "식비",
    "Transport": "교통비",
    "Other expenses": "기타 지출",
    "Working days / month": "월 근무일수",
    "Hours / day": "하루 근무 시간",
    "Deductions (%)": "공제율(%)",
    "Number of months": "개월 수",
    "Annual interest / return (%)": "연간 이자율 / 수익률(%)",
    "Calculate salary": "급여 계산",
    "Calculate budget": "예산 계산",
    "Calculate savings": "저축 계산",
    "Save this calculation": "이 계산 저장",
    "Download PDF": "PDF 다운로드"
  },
  "tr": {
    "About": "Hakkımızda",
    "Contact": "İletişim",
    "Guides": "Rehberler",
    "Frequently asked questions": "Sık sorulan sorular",
    "Advertising space": "Reklam alanı",
    "Quick and simple": "Hızlı ve kolay",
    "Made for everyone": "Herkes için",
    "No sign-up": "Kayıt gerekmez",
    "Currency Converter Guide": "Döviz dönüştürücü rehberi",
    "Salary Calculator Guide": "Maaş hesaplayıcı rehberi",
    "Monthly Budget Guide": "Aylık bütçe rehberi",
    "Savings Calculator Guide": "Birikim hesaplayıcı rehberi",
    "Are exchange rates live?": "Döviz kurları anlık mı?",
    "How is a currency conversion calculated?": "Döviz dönüşümü nasıl hesaplanır?",
    "Are my calculator entries uploaded?": "Hesaplayıcıya girdiğim bilgiler yükleniyor mu?",
    "Can I use these results as financial advice?": "Bu sonuçları finansal tavsiye olarak kullanabilir miyim?",
    "Monthly income": "Aylık gelir",
    "Housing": "Konut",
    "Food": "Yiyecek",
    "Transport": "Ulaşım",
    "Other expenses": "Diğer giderler",
    "Working days / month": "Aylık çalışma günü",
    "Hours / day": "Günlük çalışma saati",
    "Deductions (%)": "Kesintiler (%)",
    "Number of months": "Ay sayısı",
    "Annual interest / return (%)": "Yıllık faiz / getiri (%)",
    "Calculate salary": "Maaşı hesapla",
    "Calculate budget": "Bütçeyi hesapla",
    "Calculate savings": "Birikimi hesapla",
    "Save this calculation": "Bu hesaplamayı kaydet",
    "Download PDF": "PDF indir"
  },
  "vi": {
    "About": "Giới thiệu",
    "Contact": "Liên hệ",
    "Guides": "Hướng dẫn",
    "Frequently asked questions": "Câu hỏi thường gặp",
    "Advertising space": "Vị trí quảng cáo",
    "Quick and simple": "Nhanh chóng và đơn giản",
    "Made for everyone": "Dành cho mọi người",
    "No sign-up": "Không cần đăng ký",
    "Currency Converter Guide": "Hướng dẫn đổi tiền tệ",
    "Salary Calculator Guide": "Hướng dẫn tính lương",
    "Monthly Budget Guide": "Hướng dẫn lập ngân sách tháng",
    "Savings Calculator Guide": "Hướng dẫn tính tiết kiệm",
    "Are exchange rates live?": "Tỷ giá có phải theo thời gian thực không?",
    "How is a currency conversion calculated?": "Việc chuyển đổi tiền tệ được tính như thế nào?",
    "Are my calculator entries uploaded?": "Thông tin tôi nhập vào máy tính có được tải lên không?",
    "Can I use these results as financial advice?": "Tôi có thể xem kết quả này là lời khuyên tài chính không?",
    "Monthly income": "Thu nhập hằng tháng",
    "Housing": "Nhà ở",
    "Food": "Thực phẩm",
    "Transport": "Đi lại",
    "Other expenses": "Chi phí khác",
    "Working days / month": "Số ngày làm việc mỗi tháng",
    "Hours / day": "Số giờ mỗi ngày",
    "Deductions (%)": "Các khoản khấu trừ (%)",
    "Number of months": "Số tháng",
    "Annual interest / return (%)": "Lãi suất / lợi nhuận hằng năm (%)",
    "Calculate salary": "Tính lương",
    "Calculate budget": "Tính ngân sách",
    "Calculate savings": "Tính tiết kiệm",
    "Save this calculation": "Lưu phép tính này",
    "Download PDF": "Tải PDF"
  },
  "fa": {
    "About": "درباره ما",
    "Contact": "تماس با ما",
    "Guides": "راهنماها",
    "Frequently asked questions": "پرسش‌های متداول",
    "Advertising space": "فضای تبلیغاتی",
    "Quick and simple": "سریع و ساده",
    "Made for everyone": "برای همه",
    "No sign-up": "بدون نیاز به ثبت‌نام",
    "Currency Converter Guide": "راهنمای تبدیل ارز",
    "Salary Calculator Guide": "راهنمای محاسبه حقوق",
    "Monthly Budget Guide": "راهنمای بودجه ماهانه",
    "Savings Calculator Guide": "راهنمای محاسبه پس‌انداز",
    "Are exchange rates live?": "آیا نرخ ارز لحظه‌ای است؟",
    "How is a currency conversion calculated?": "تبدیل ارز چگونه محاسبه می‌شود؟",
    "Are my calculator entries uploaded?": "آیا اطلاعات واردشده در ماشین‌حساب بارگذاری می‌شود؟",
    "Can I use these results as financial advice?": "آیا می‌توانم از این نتایج به‌عنوان مشاوره مالی استفاده کنم؟",
    "Monthly income": "درآمد ماهانه",
    "Housing": "مسکن",
    "Food": "خوراک",
    "Transport": "حمل‌ونقل",
    "Other expenses": "سایر هزینه‌ها",
    "Working days / month": "روزهای کاری در ماه",
    "Hours / day": "ساعت در روز",
    "Deductions (%)": "کسورات (%)",
    "Number of months": "تعداد ماه‌ها",
    "Annual interest / return (%)": "نرخ سود / بازده سالانه (%)",
    "Calculate salary": "محاسبه حقوق",
    "Calculate budget": "محاسبه بودجه",
    "Calculate savings": "محاسبه پس‌انداز",
    "Save this calculation": "ذخیره این محاسبه",
    "Download PDF": "دریافت PDF"
  },
  "sw": {
    "About": "Kuhusu sisi",
    "Contact": "Wasiliana nasi",
    "Guides": "Miongozo",
    "Frequently asked questions": "Maswali yanayoulizwa mara kwa mara",
    "Advertising space": "Nafasi ya matangazo",
    "Quick and simple": "Haraka na rahisi",
    "Made for everyone": "Imetengenezwa kwa kila mtu",
    "No sign-up": "Hakuna usajili unaohitajika",
    "Currency Converter Guide": "Mwongozo wa kubadilisha sarafu",
    "Salary Calculator Guide": "Mwongozo wa kikokotoo cha mshahara",
    "Monthly Budget Guide": "Mwongozo wa bajeti ya mwezi",
    "Savings Calculator Guide": "Mwongozo wa kikokotoo cha akiba",
    "Are exchange rates live?": "Je, viwango vya ubadilishaji ni vya moja kwa moja?",
    "How is a currency conversion calculated?": "Ubadilishaji wa sarafu huhesabiwaje?",
    "Are my calculator entries uploaded?": "Je, taarifa ninazoingiza kwenye kikokotoo zinapakiwa?",
    "Can I use these results as financial advice?": "Je, ninaweza kutumia matokeo haya kama ushauri wa kifedha?",
    "Monthly income": "Mapato ya mwezi",
    "Housing": "Makazi",
    "Food": "Chakula",
    "Transport": "Usafiri",
    "Other expenses": "Matumizi mengine",
    "Working days / month": "Siku za kazi kwa mwezi",
    "Hours / day": "Saa kwa siku",
    "Deductions (%)": "Makato (%)",
    "Number of months": "Idadi ya miezi",
    "Annual interest / return (%)": "Riba / faida ya mwaka (%)",
    "Calculate salary": "Hesabu mshahara",
    "Calculate budget": "Hesabu bajeti",
    "Calculate savings": "Hesabu akiba",
    "Save this calculation": "Hifadhi hesabu hii",
    "Download PDF": "Pakua PDF"
  },
  "th": {
    "About": "เกี่ยวกับเรา",
    "Contact": "ติดต่อเรา",
    "Guides": "คู่มือ",
    "Frequently asked questions": "คำถามที่พบบ่อย",
    "Advertising space": "พื้นที่โฆษณา",
    "Quick and simple": "รวดเร็วและง่ายดาย",
    "Made for everyone": "สร้างมาเพื่อทุกคน",
    "No sign-up": "ไม่ต้องสมัครสมาชิก",
    "Currency Converter Guide": "คู่มือเครื่องมือแปลงสกุลเงิน",
    "Salary Calculator Guide": "คู่มือเครื่องคำนวณเงินเดือน",
    "Monthly Budget Guide": "คู่มือวางแผนงบประมาณรายเดือน",
    "Savings Calculator Guide": "คู่มือเครื่องคำนวณเงินออม",
    "Are exchange rates live?": "อัตราแลกเปลี่ยนเป็นข้อมูลเรียลไทม์หรือไม่?",
    "How is a currency conversion calculated?": "คำนวณการแปลงสกุลเงินอย่างไร?",
    "Are my calculator entries uploaded?": "ข้อมูลที่กรอกในเครื่องคำนวณถูกอัปโหลดหรือไม่?",
    "Can I use these results as financial advice?": "สามารถใช้ผลลัพธ์นี้เป็นคำแนะนำทางการเงินได้หรือไม่?",
    "Monthly income": "รายได้ต่อเดือน",
    "Housing": "ที่อยู่อาศัย",
    "Food": "อาหาร",
    "Transport": "การเดินทาง",
    "Other expenses": "ค่าใช้จ่ายอื่น ๆ",
    "Working days / month": "วันทำงานต่อเดือน",
    "Hours / day": "ชั่วโมงต่อวัน",
    "Deductions (%)": "รายการหัก (%)",
    "Number of months": "จำนวนเดือน",
    "Annual interest / return (%)": "ดอกเบี้ย / ผลตอบแทนต่อปี (%)",
    "Calculate salary": "คำนวณเงินเดือน",
    "Calculate budget": "คำนวณงบประมาณ",
    "Calculate savings": "คำนวณเงินออม",
    "Save this calculation": "บันทึกการคำนวณนี้",
    "Download PDF": "ดาวน์โหลด PDF"
  },
  "it": {
    "About": "Chi siamo",
    "Contact": "Contatti",
    "Guides": "Guide",
    "Frequently asked questions": "Domande frequenti",
    "Advertising space": "Spazio pubblicitario",
    "Quick and simple": "Veloce e semplice",
    "Made for everyone": "Pensato per tutti",
    "No sign-up": "Nessuna registrazione necessaria",
    "Currency Converter Guide": "Guida al convertitore di valuta",
    "Salary Calculator Guide": "Guida al calcolatore dello stipendio",
    "Monthly Budget Guide": "Guida al budget mensile",
    "Savings Calculator Guide": "Guida al calcolatore dei risparmi",
    "Are exchange rates live?": "I tassi di cambio sono in tempo reale?",
    "How is a currency conversion calculated?": "Come viene calcolata la conversione di valuta?",
    "Are my calculator entries uploaded?": "I dati inseriti nel calcolatore vengono caricati?",
    "Can I use these results as financial advice?": "Posso usare questi risultati come consulenza finanziaria?",
    "Monthly income": "Reddito mensile",
    "Housing": "Abitazione",
    "Food": "Alimentari",
    "Transport": "Trasporti",
    "Other expenses": "Altre spese",
    "Working days / month": "Giorni lavorativi al mese",
    "Hours / day": "Ore al giorno",
    "Deductions (%)": "Trattenute (%)",
    "Number of months": "Numero di mesi",
    "Annual interest / return (%)": "Interesse / rendimento annuo (%)",
    "Calculate salary": "Calcola lo stipendio",
    "Calculate budget": "Calcola il budget",
    "Calculate savings": "Calcola i risparmi",
    "Save this calculation": "Salva questo calcolo",
    "Download PDF": "Scarica PDF"
  }
};
  Object.entries(COMMON_GLOSSARY).forEach(([language, entries]) => {
    UI_GLOSSARY[language] = { ...(UI_GLOSSARY[language] || {}), ...entries };
  });

  const TRANSLATION_NOTICES = {
    bn:"কিছু লেখা সুবিধার জন্য স্বয়ংক্রিয়ভাবে অনুবাদ করা হয়েছে। গুরুত্বপূর্ণ আর্থিক বা আইনি বিষয়ে ইংরেজি সংস্করণ যাচাই করুন।",
    ar:"تُرجمت بعض النصوص آليًا لتسهيل الاستخدام. يُرجى مراجعة النسخة الإنجليزية في المسائل المالية أو القانونية المهمة.",
    zh:"部分内容为方便阅读而由机器翻译。涉及重要财务或法律事项时，请核对英文版本。",
    hi:"कुछ सामग्री सुविधा के लिए मशीन से अनुवादित है। महत्वपूर्ण वित्तीय या कानूनी मामलों में अंग्रेज़ी संस्करण जाँचें।",
    es:"Parte del contenido se traduce automáticamente. Para asuntos financieros o legales importantes, consulta la versión en inglés.",
    fr:"Certains textes sont traduits automatiquement. Pour les questions financières ou juridiques importantes, consultez la version anglaise.",
    pt:"Parte do conteúdo é traduzida automaticamente. Para assuntos financeiros ou jurídicos importantes, consulte a versão em inglês.",
    ru:"Часть текста переведена автоматически. По важным финансовым или юридическим вопросам сверяйтесь с английской версией.",
    ur:"کچھ متن سہولت کے لیے خودکار طور پر ترجمہ کیا گیا ہے۔ اہم مالی یا قانونی معاملات میں انگریزی ورژن دیکھیں۔",
    id:"Sebagian teks diterjemahkan otomatis. Untuk hal keuangan atau hukum yang penting, periksa versi bahasa Inggris.",
    de:"Einige Texte werden automatisch übersetzt. Prüfen Sie bei wichtigen finanziellen oder rechtlichen Fragen bitte die englische Version.",
    ja:"一部の文章は利便性のために自動翻訳されています。重要な金融・法律上の事項については英語版をご確認ください。",
    ko:"일부 문구는 편의를 위해 자동 번역됩니다. 중요한 금융 또는 법률 문제는 영어 버전을 확인하세요.",
    tr:"Bazı metinler kolaylık sağlamak için otomatik çevrilir. Önemli mali veya hukuki konularda İngilizce sürümü kontrol edin.",
    vi:"Một số nội dung được dịch tự động để thuận tiện. Với vấn đề tài chính hoặc pháp lý quan trọng, hãy xem bản tiếng Anh.",
    fa:"برخی متن‌ها برای سهولت به‌صورت خودکار ترجمه می‌شوند. برای مسائل مهم مالی یا حقوقی، نسخه انگلیسی را بررسی کنید.",
    sw:"Baadhi ya maandishi hutafsiriwa kiotomatiki kwa urahisi. Kwa masuala muhimu ya kifedha au kisheria, angalia toleo la Kiingereza.",
    th:"ข้อความบางส่วนแปลโดยอัตโนมัติเพื่อความสะดวก สำหรับเรื่องการเงินหรือกฎหมายที่สำคัญ โปรดตรวจสอบฉบับภาษาอังกฤษ",
    it:"Alcuni testi sono tradotti automaticamente. Per questioni finanziarie o legali importanti, consulta la versione inglese."
  };



  const originals = new Map();
  const translated = new Map();
  let activeLanguage = "en";
  let translating = false;
  let failedLanguage = null;
  let pendingTimer = null;
  let retryTimer = null;
  let retryAttempts = 0;
  let pendingMutation = false;
  let activeTranslationController = null;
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
    if (element.closest && element.closest("head")) return true;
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
  const excludedAttribute = element => {
    if (!element || !isVisible(element)) return true;
    return !!element.closest("script,style,noscript,template,code,pre,select#languageSelect,select#profileLanguage,#signedInAs,[data-no-translate],[contenteditable='true']");
  };
  const isUsefulText = value => {
    const text = value.trim();
    if (text.length < 2) return false;
    if (/^([\d\s.,:%+−–—/\\()]+|[A-Z]{2,5})$/.test(text)) return false;
    if (/^[^\p{L}\p{N}]+$/u.test(text)) return false;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return false;
    return true;
  };

  const ENGLISH_EXACT = new Set([
    "about", "about us", "contact", "contact us", "contact us page", "guides", "guide",
    "frequently asked questions", "privacy", "privacy policy", "terms", "terms of use",
    "terms of service", "advertise", "advertise and sponsor", "my account", "account",
    "home", "sign in", "sign up", "log in", "log out", "sign out", "settings",
    "profile settings", "choose language", "select language", "language", "amount",
    "from", "to", "currency", "currency converter", "salary calculator",
    "monthly budget", "savings calculator", "exchange rate", "exchange rates", "rate",
    "total", "income", "expenses", "housing", "food", "transport", "other expenses",
    "download", "download pdf", "submit", "back", "back home", "go back", "go to homepage",
    "email", "email address", "password", "confirm password", "full name", "new password",
    "update password", "forgot password?", "already registered? sign in",
    "new here? create an account", "create account", "create your account", "welcome back",
    "refresh data", "preferred language", "report month", "transaction type", "expense",
    "category", "date", "description / note", "cancel", "direction", "i owe someone",
    "someone owes me", "person's name", "due date (optional)", "note (optional)",
    "add debt record", "transaction history", "page not found", "this page could not be found.",
    "the address may be incorrect, or the page may have moved. use the home page to continue.",
    "skip to content", "calculators", "rates", "faq", "dashboard", "your money dashboard",
    "saved calculations", "saved calculator results", "loading saved calculations…",
    "search all currencies", "api documentation", "advertising space", "partnership options",
    "display sponsorship:", "calculator sponsorship:", "educational collaboration:",
    "mobile friendly", "available in twenty languages", "money tools", "quick and simple",
    "made for everyone", "no sign-up", "no account needed", "free calculators",
    "currency converter guide", "salary calculator guide", "monthly budget guide",
    "savings calculator guide", "are exchange rates live?",
    "how is a currency conversion calculated?", "are my calculator entries uploaded?",
    "can i use these results as financial advice?", "monthly income", "working days / month",
    "hours / day", "deductions (%)", "number of months", "annual interest / return (%)",
    "calculate salary", "calculate budget", "calculate savings", "save this calculation",
    "converted amount", "rate used", "net monthly salary", "daily estimate",
    "hourly estimate", "remaining", "total expenses", "estimated savings total",
    "total amount saved", "estimated growth", "of income spent", "read more", "learn more",
    "open menu", "close menu", "menu", "search", "clear", "update", "edit", "delete",
    "save", "save calculation", "refresh", "loading", "current", "estimated",
        "rates", "calculators", "housing", "food", "transport", "expense", "category",
    "date", "description", "direction", "cancel", "skip to content", "search all currencies",
    "api documentation", "estimates only", "calculator data", "hosting", "external links",
    "last updated", "number of months", "all rights reserved.", "type", "person",
    "no transactions recorded for this month.", "no debt records yet.",
    "no budgets saved for this month.", "please sign in to use your private money dashboard.",
    "sign in to view your saved calculations.", "no saved calculator results yet.",
    "loading your account…", "saved successfully.", "update payment progress",
    "amount already paid / received", "add income or expense", "transaction history",
    "debt and loan records", "monthly spending budgets", "save transaction",
    "save profile", "preferred currency", "budget category", "monthly budget limit",
    "save budget", "money owed to me", "i owe", "income this month", "expenses this month",
    "all saved calculations", "calculation type", "input details", "date unavailable",
    "save as pdf / print", "download all saved as pdf", "no saved calculations yet.",
    "calculate first, then save.", "saved on this device.", "allow pop-ups for this site, then try again.",
    "created with ❤️ by", "globalmoneycalc", "rates by exchangerate.dev",
    "small steps. clearer decisions.", "make more sense.", "quick and simple",
    "calculation summary", "salary estimate", "currency code", "currency name",
    "change password", "account email", "get in touch", "message us", "send us an email",
    "send message", "send", "email", "name", "company / brand", "website",
    "business inquiries", "advertising inquiries", "become a partner", "next",
    "previous", "reset", "print", "today", "show more", "show less", "status",
    "pending", "more info", "compare", "key assumptions", "step-by-step", "example",
    "note", "tips", "need help?", "kwd to bdt converter", "kwd to bdt converter:",
    "calculator data", "external links", "effective date", "privacy matters",
    "information we collect", "third-party services", "read the privacy policy",
    "read our terms", "contact us for help", "welcome to globalmoneycalc"
  ]);
  const ENGLISH_MARKERS = new Set([
    "the", "and", "or", "you", "your", "this", "that", "these", "those", "with", "for",
    "from", "enter", "select", "please", "calculate", "calculated", "converted", "currency",
    "exchange", "monthly", "salary", "budget", "savings", "expenses", "income", "remaining",
    "download", "about", "contact", "guides", "privacy", "terms", "advertise", "sponsor",
    "source", "formula", "how", "what", "where", "when", "read", "back", "home", "needed",
    "loading", "failed", "try", "again", "current", "estimated", "based", "our", "we",
    "is", "are", "was", "were", "can", "cannot", "will", "use", "used", "using",
    "provider", "account", "working", "days", "hours", "deductions", "interest", "return",
    "results", "important", "limitations", "method", "calculation", "click", "choose",
    "open", "close", "please", "your", "their", "there", "they", "them", "have", "has",
    "had", "been", "being", "more", "less", "each", "every", "all", "any", "only",
    "before", "after", "between", "through", "across", "into", "over", "under", "without",
    "including", "includes", "include", "allows", "allow", "helps", "help", "people",
    "money", "financial", "finance", "tool", "tools", "free", "simple", "easy", "quick",
    "start", "started", "get", "give", "view", "see", "find", "type", "name", "date",
    "month", "year", "day", "hour", "saved", "saving", "record", "records", "history",
    "expense", "spent", "paid", "received", "payment", "total", "person", "note",
    "description", "optional", "required", "address", "page", "website", "visit",
    "details", "information", "privacy", "policy", "support", "service", "services",
    "bank", "rate", "rates", "amount", "pair", "target", "source", "data", "market",
    "delayed", "live", "cash", "exchange", "quote", "browser", "device", "account",
    "sign", "login", "password", "email", "profile", "dashboard", "settings", "create",
    "update", "delete", "cancel", "submit", "refresh", "select", "choose", "language",
    "available", "international", "popular", "world", "everyday", "practical", "clear",
    "understand", "understanding", "compare", "comparison", "plan", "planning", "project",
    "projection", "estimate", "estimates", "estimated", "calculate", "calculator",
    "calculators", "convert", "converter", "conversion", "converted", "results",
    "information", "content", "published", "updated", "latest", "important", "read",
    "review", "reviewed", "check", "checking", "before", "transaction", "transactions",
    "tax", "taxes", "fee", "fees", "charges", "provider", "providers", "currency",
    "currencies", "salary", "salaries", "income", "incomes", "expense", "expenses",
    "budget", "budgets", "savings", "saving", "interest", "return", "returns", "growth",
    "monthly", "annual", "yearly", "daily", "hourly", "weekly", "working", "days",
    "hours", "deduction", "deductions", "remaining", "spent", "spending", "housing",
    "food", "transport", "other", "category", "categories", "loan", "loans", "debt",
    "debts", "owed", "outstanding", "settled", "settlement", "due", "person", "someone",
    "already", "registered", "welcome", "back", "here", "new", "full", "confirm",
    "forgot", "reset", "forgotten", "sign", "signing", "out", "in", "logged", "logging",
    "all", "rights", "reserved", "skip", "content", "search", "documentation", "guide",
    "guides", "frequently", "asked", "questions", "advertising", "space", "partnership",
    "options", "display", "sponsorship", "educational", "collaboration", "mobile",
    "friendly", "available", "languages", "money", "tools", "quick", "simple", "made",
    "everyone", "account", "needed", "homepage", "incorrect", "moved", "continue",
    "address", "page", "could", "not", "found", "may", "be", "an"
  ]);
  const KEEP_AS_IS = new Set([
    "english", "globalmoneycalc", "sabbir ahmed tahir", "exchangerate.dev",
    "rates by exchangerate.dev", "pdf", "api", "html", "css", "javascript",
    "kwd", "bdt", "usd", "eur", "sar", "aed", "gbp", "inr", "jpy", "pkr", "php",
    "cad", "aud", "chf", "cny", "sgd", "nzd", "myr", "qar", "bhd", "omr"
  ]);
  const NON_LATIN_TARGETS = new Set(["bn", "ar", "zh", "hi", "ru", "ur", "fa", "ja", "ko", "th"]);
  const STRONG_ENGLISH_MARKERS = new Set([
    "the", "and", "you", "your", "this", "that", "these", "those", "with", "from",
    "please", "your", "their", "there", "they", "them", "have", "has", "had", "been",
    "being", "before", "after", "between", "through", "across", "without", "including",
    "includes", "allows", "helps", "people", "everyday", "understand", "compare",
    "planning", "projection", "provider", "browser", "device", "working", "deductions",
    "outstanding", "registered", "welcome", "forgot", "confirm", "incorrect", "continue"
  ]);
  function isLikelyEnglish(value, language) {
    const normalized = String(value || "").trim().toLowerCase()
      .replace(/[’']/g, "'").replace(/\s+/g, " ");
    if (!normalized || KEEP_AS_IS.has(normalized)) return false;
    if (ENGLISH_EXACT.has(normalized)) return true;
    const words = normalized.match(/[a-z]+(?:'[a-z]+)?/g) || [];
    if (!words.length) return false;
    const letters = (normalized.match(/[a-z]/g) || []).length;
    const allLetters = (normalized.match(/\p{L}/gu) || []).length;
    if (!letters || letters / Math.max(1, allLetters) < 0.82) return false;
    if (NON_LATIN_TARGETS.has(language)) return true;
    const hits = words.filter(word => ENGLISH_MARKERS.has(word)).length;
    if (words.some(word => STRONG_ENGLISH_MARKERS.has(word))) return true;
    return hits >= 2;
  }


  function saveCache() {
    try {
      const entries = Object.entries(cache);
      if (entries.length > 1600) cache = Object.fromEntries(entries.slice(-1200));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
    } catch (_) {}
  }

  function addTextNodes(root, nodes, language) {
    if (!root) return;
    const start = root.nodeType === 3 ? root.parentElement : root;
    if (!start || excluded(start)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (excluded(node.parentElement) || !isUsefulText(node.nodeValue || "") || !isLikelyEnglish(node.nodeValue || "", language)) continue;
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

  function collectAttributes(root, attributes, language) {
    if (!root || root.nodeType !== 1) return;
    const selector = "[placeholder],[title],[aria-label],[alt],input[type='button'][value],input[type='submit'][value],input[type='reset'][value],meta[name='description'],meta[property='og:description'],meta[property='og:title'],meta[name='twitter:description'],meta[name='twitter:title']";
    const elements = [];
    if (root.matches && root.matches(selector)) elements.push(root);
    if (root.querySelectorAll) root.querySelectorAll(selector).forEach(el => elements.push(el));
    elements.forEach(element => {
      if (excludedAttribute(element)) return;
      const names = element.tagName === "META" ? ["content"] : (element.tagName === "INPUT" ? ["placeholder", "title", "aria-label", "alt", ...(["button", "submit", "reset"].includes((element.type || "").toLowerCase()) ? ["value"] : [])] : ["placeholder", "title", "aria-label", "alt"]);
      names.forEach(name => {
        const value = element.getAttribute(name);
        if (!value || !isUsefulText(value) || !isLikelyEnglish(value, language)) return;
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

  async function requestTranslations(language, items, signal) {
    const body = JSON.stringify({ target: language, texts: items.map(item => item.value) });
    let lastError;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      if (signal && signal.aborted) {
        const cancelled = new Error("Translation cancelled.");
        cancelled.name = "AbortError";
        throw cancelled;
      }
      try {
        const response = await fetch("/api/translate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body,
          signal
        });
        const payload = await response.json().catch(() => ({}));
        if (response.ok && Array.isArray(payload.translations)) return payload.translations;
        const error = new Error(payload.error || "Translation service unavailable.");
        error.status = response.status;
        if (![429, 500, 502, 503, 504].includes(response.status) || attempt === 2) throw error;
        lastError = error;
      } catch (error) {
        if ((signal && signal.aborted) || error.name === "AbortError") throw error;
        lastError = error;
        if ((error.status && ![429, 500, 502, 503, 504].includes(error.status)) || attempt === 2) break;
      }
      await new Promise(resolve => setTimeout(resolve, 700 * (attempt + 1)));
    }
    throw lastError || new Error("Translation service unavailable.");
  }

  async function translateNodes(language, root) {
    if (translating || language === "en" || failedLanguage === language) return;
    translating = true;
    const controller = new AbortController();
    activeTranslationController = controller;
    try {
      const nodes = new Set();
      addTextNodes(root || document.documentElement, nodes, language);
      const attributes = new Map();
      collectAttributes(root || document.documentElement, attributes, language);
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
        if (currentBatch.length >= 30 || (currentBatch.length && currentSize + length > 2400)) {
          batches.push(currentBatch);
          currentBatch = [];
          currentSize = 0;
        }
        currentBatch.push(item);
        currentSize += length;
      });
      if (currentBatch.length) batches.push(currentBatch);

      // Translate a few independent batches at once. This avoids making the
      // visitor wait for every AI request to finish one after another.
      const queue = batches.slice();
      const workerCount = Math.min(3, queue.length);
      const workers = Array.from({ length: workerCount }, async () => {
        while (queue.length && !controller.signal.aborted && activeLanguage === language) {
          const batch = queue.shift();
          const results = await requestTranslations(language, batch, controller.signal);
          if (controller.signal.aborted || activeLanguage !== language) return;
          if (results.length !== batch.length || !results.every(value => typeof value === "string" && value.trim())) {
            throw new Error("The translation service returned incomplete text.");
          }
          batch.forEach((item, index) => {
            const translatedText = String(results[index] || item.value).trim();
            const value = item.leading + translatedText + item.trailing;
            cache[item.key] = translatedText;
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
      });
      await Promise.all(workers);
      if (controller.signal.aborted || activeLanguage !== language) return;
      failedLanguage = null;
      retryAttempts = 0;
      if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
      saveCache();
      const note = document.getElementById("gmc-auto-translation-note");
      if (note) note.hidden = false;
      window.dispatchEvent(new CustomEvent("gmc:translationcomplete", {
        detail: { language, complete: true }
      }));
    } catch (error) {
      // A visitor changing languages cancels the old requests without showing
      // an error or scheduling a retry for the language they just left.
      if (controller.signal.aborted || error.name === "AbortError") return;
      // Stop sibling requests as soon as one batch fails; a fresh retry will
      // start with a new controller and only the still-missing text.
      controller.abort();
      // Keep successfully translated batches and the selected language. Only
      // the failed batch remains in English; do not reset the entire page.
      const retryable = !error.status || [429, 500, 502, 503, 504].includes(error.status);
      const retryDelays = [5000, 15000, 45000];
      failedLanguage = language;
      if (retryable && retryAttempts < retryDelays.length) {
        const delay = retryDelays[retryAttempts++];
        if (retryTimer) clearTimeout(retryTimer);
        retryTimer = setTimeout(() => {
          retryTimer = null;
          if (activeLanguage === language) {
            failedLanguage = null;
            translateNodes(language, document.documentElement);
          }
        }, delay);
      }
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
        bn:"কিছু লেখা অনুবাদ করা যায়নি; সেগুলো ইংরেজিতে থাকতে পারে। আবার চেষ্টা করতে ভাষা পরিবর্তন করে পুনরায় নির্বাচন করুন।",
        ar:"تعذرت ترجمة بعض النصوص وقد تبقى باللغة الإنجليزية. غيّر اللغة ثم اخترها مرة أخرى لإعادة المحاولة.",
        zh:"部分文字未能翻译，可能仍显示为英文。请切换语言后重新选择以重试。",
        hi:"कुछ पाठ का अनुवाद नहीं हो सका और वह अंग्रेज़ी में रह सकता है। फिर प्रयास करने के लिए भाषा बदलकर दोबारा चुनें।",
        es:"No se pudo traducir parte del texto y puede seguir en inglés. Cambia el idioma y selecciónalo de nuevo para intentarlo.",
        fr:"Certains textes n’ont pas pu être traduits et peuvent rester en anglais. Changez de langue puis sélectionnez-la à nouveau pour réessayer.",
        pt:"Não foi possível traduzir parte do texto, que pode continuar em inglês. Altere o idioma e selecione-o novamente para tentar outra vez.",
        ru:"Не удалось перевести часть текста, поэтому она может остаться на английском. Смените язык и выберите его снова, чтобы повторить попытку.",
        ur:"کچھ متن کا ترجمہ نہیں ہو سکا اور وہ انگریزی میں رہ سکتا ہے۔ دوبارہ کوشش کے لیے زبان بدل کر اسے دوبارہ منتخب کریں۔",
        id:"Sebagian teks tidak dapat diterjemahkan dan mungkin tetap dalam bahasa Inggris. Ganti bahasa lalu pilih kembali untuk mencoba lagi.",
        de:"Einige Texte konnten nicht übersetzt werden und bleiben möglicherweise auf Englisch. Wählen Sie die Sprache erneut aus, um es noch einmal zu versuchen.",
        ja:"一部のテキストを翻訳できず、英語のままの場合があります。言語を切り替えて再選択すると再試行できます。",
        ko:"일부 텍스트를 번역하지 못해 영어로 남을 수 있습니다. 언어를 변경한 뒤 다시 선택하면 재시도할 수 있습니다.",
        tr:"Bazı metinler çevrilemedi ve İngilizce kalabilir. Yeniden denemek için dili değiştirip tekrar seçin.",
        vi:"Một số nội dung chưa được dịch và có thể vẫn hiển thị bằng tiếng Anh. Hãy đổi ngôn ngữ rồi chọn lại để thử lại.",
        fa:"ترجمه برخی متن‌ها انجام نشد و ممکن است انگلیسی بمانند. برای تلاش دوباره، زبان را تغییر دهید و دوباره انتخاب کنید.",
        sw:"Baadhi ya maandishi hayakutafsiriwa na yanaweza kubaki kwa Kiingereza. Badilisha lugha kisha uichague tena ili ujaribu upya.",
        th:"ไม่สามารถแปลข้อความบางส่วนได้และอาจยังเป็นภาษาอังกฤษ เปลี่ยนภาษาแล้วเลือกอีกครั้งเพื่อลองใหม่",
        it:"Alcuni testi non sono stati tradotti e potrebbero restare in inglese. Cambia lingua e selezionala di nuovo per riprovare."
      };

      note.textContent = partialNotices[language] || "Some text could not be translated and remains in English. Change the language and select it again to retry.";
      note.hidden = false;
      if (!retryTimer) {
        window.dispatchEvent(new CustomEvent("gmc:translationcomplete", {
          detail: { language, complete: false }
        }));
      }
    } finally {
      if (activeTranslationController === controller) activeTranslationController = null;
      translating = false;
      if (pendingMutation && activeLanguage !== "en" && failedLanguage !== activeLanguage) {
        pendingMutation = false;
        clearTimeout(pendingTimer);
        pendingTimer = setTimeout(() => translateNodes(activeLanguage, document.documentElement), 80);
      } else if (activeLanguage !== language && activeLanguage !== "en" && failedLanguage !== activeLanguage) {
        setTimeout(() => translateNodes(activeLanguage, document.documentElement), 50);
      }
    }
  }

  function applyLanguage(language) {
    if (!Object.prototype.hasOwnProperty.call(LANGUAGES, language)) return;
    if (activeLanguage !== language) {
      if (activeTranslationController) activeTranslationController.abort();
      if (retryTimer) { clearTimeout(retryTimer); retryTimer = null; }
      retryAttempts = 0;
      failedLanguage = null;
      if (activeLanguage !== "en") restoreOriginals();
    }
    activeLanguage = language;
    document.documentElement.lang = language;
    document.documentElement.dir = LANGUAGES[language].dir;
    document.querySelectorAll("#languageSelect").forEach(select => {
      if (select.value !== language) select.value = language;
    });
    const note = document.getElementById("gmc-auto-translation-note");
    if (language === "en") {
      if (note) note.hidden = true;
      return;
    }
    if (!DICTIONARY_LANGUAGES.has(language)) selectEnglishSource();
    showNotice();
    translateNodes(language, document.documentElement);
  }

  window.addEventListener("gmc:languagewillchange", () => {
    if (activeTranslationController) activeTranslationController.abort();
    failedLanguage = null;
    if (activeLanguage !== "en") restoreOriginals();
  });

  window.addEventListener("gmc:languagechange", event => {
    const language = event.detail && event.detail.language;
    if (Object.prototype.hasOwnProperty.call(LANGUAGES, language)) applyLanguage(language);
  });

  document.addEventListener("change", event => {
    const select = event.target;
    if (!select || select.id !== "languageSelect" || select.value === "en" || DICTIONARY_LANGUAGES.has(select.value)) return;
    // Intercept only languages that do not have page-specific reviewed dictionaries.
    event.stopImmediatePropagation();
    applyLanguage(select.value);
  }, true);

  window.addEventListener("storage", event => {
    if (event.key === "gmc_language" && Object.prototype.hasOwnProperty.call(LANGUAGES, event.newValue)) {
      applyLanguage(event.newValue);
    }
  });

  window.addEventListener("load", () => {
    if (activeLanguage !== "en" && Object.prototype.hasOwnProperty.call(LANGUAGES, activeLanguage)) {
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
      if (activeLanguage === "en") return;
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
        if (activeLanguage !== "en") translateNodes(activeLanguage, document.documentElement);
      }, 250);
    });
    observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "title", "aria-label", "alt", "content"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", observe, { once: true });
  else observe();
})();
