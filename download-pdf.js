/* GlobalMoneyCalc PDF export v1
   Uses the browser's native print-to-PDF flow so Bengali and other system fonts
   remain selectable and render correctly without a third-party PDF library. */
(() => {
  "use strict";
  const items = [
    {type:"currency", result:"currencyResult", save:"gmc-save-currency", fields:["amount","fromCurrency","toCurrency","rate"]},
    {type:"salary", result:"salaryResult", save:"gmc-save-salary", fields:["salaryAmount","salaryCurrency","days","hours","deduction"]},
    {type:"budget", result:"budgetResult", save:"gmc-save-budget", fields:["income","budgetCurrency","housing","food","transport","other"]},
    {type:"savings", result:"savingsResult", save:"gmc-save-savings", fields:["monthlySave","savingsCurrency","months","interest"]}
  ];
  const words = {
    en:{button:"Download PDF",date:"Created",inputs:"Calculation details",result:"Result",brand:"GlobalMoneyCalc",hint:"If the print window does not open automatically, tap Print / Save PDF.",print:"Print / Save PDF",rate:"Exchange rate used",mode:"Rate source",daily:"Indicative market rate",manual:"Your own rate",disclaimer:"For general educational and planning purposes only. Check important figures with the relevant provider."},
    bn:{button:"PDF ডাউনলোড",date:"তৈরির সময়",inputs:"হিসাবের বিবরণ",result:"ফলাফল",brand:"GlobalMoneyCalc",hint:"প্রিন্ট উইন্ডো নিজে থেকে না খুললে Print / Save PDF চাপুন।",print:"Print / Save PDF",rate:"ব্যবহৃত বিনিময় হার",mode:"হারের উৎস",daily:"ইঙ্গিতমূলক বাজারদর",manual:"আপনার দেওয়া হার",disclaimer:"শুধু সাধারণ তথ্য ও পরিকল্পনার জন্য। গুরুত্বপূর্ণ অঙ্ক সংশ্লিষ্ট প্রতিষ্ঠানের সঙ্গে যাচাই করুন।"},
    zh:{button:"下载 PDF",date:"创建时间",inputs:"计算详情",result:"结果",brand:"GlobalMoneyCalc",hint:"如果打印窗口未自动打开，请点击“打印 / 保存 PDF”。",print:"打印 / 保存 PDF",rate:"使用的汇率",mode:"汇率来源",daily:"参考市场汇率",manual:"自定义汇率",disclaimer:"仅供一般教育和规划使用。重要金额请向相关服务提供商核实。"},
    hi:{button:"PDF डाउनलोड करें",date:"बनाया गया",inputs:"गणना विवरण",result:"परिणाम",brand:"GlobalMoneyCalc",hint:"यदि प्रिंट विंडो अपने आप नहीं खुलती है, तो Print / Save PDF दबाएँ।",print:"Print / Save PDF",rate:"प्रयुक्त विनिमय दर",mode:"दर का स्रोत",daily:"संकेतात्मक बाजार दर",manual:"आपकी दर",disclaimer:"केवल सामान्य जानकारी और योजना के लिए। महत्वपूर्ण आंकड़ों की संबंधित प्रदाता से पुष्टि करें।"},
    es:{button:"Descargar PDF",date:"Creado",inputs:"Detalles del cálculo",result:"Resultado",brand:"GlobalMoneyCalc",hint:"Si la ventana de impresión no se abre, pulsa Imprimir / Guardar PDF.",print:"Imprimir / Guardar PDF",rate:"Tipo de cambio utilizado",mode:"Origen del tipo",daily:"Tipo de mercado indicativo",manual:"Tipo personalizado",disclaimer:"Solo para información y planificación general. Confirma las cifras importantes con el proveedor correspondiente."},
    ar:{button:"تنزيل PDF",date:"تاريخ الإنشاء",inputs:"تفاصيل الحساب",result:"النتيجة",brand:"GlobalMoneyCalc",hint:"إذا لم تفتح نافذة الطباعة تلقائياً، اضغط طباعة / حفظ PDF.",print:"طباعة / حفظ PDF",rate:"سعر الصرف المستخدم",mode:"مصدر السعر",daily:"سعر سوق استرشادي",manual:"سعرك الخاص",disclaimer:"للمعلومات والتخطيط العام فقط. تحقق من الأرقام المهمة لدى الجهة المعنية."},
    fr:{button:"Télécharger PDF",date:"Créé le",inputs:"Détails du calcul",result:"Résultat",brand:"GlobalMoneyCalc",hint:"Si la fenêtre d’impression ne s’ouvre pas, appuyez sur Imprimer / Enregistrer PDF.",print:"Imprimer / Enregistrer PDF",rate:"Taux de change utilisé",mode:"Source du taux",daily:"Taux indicatif du marché",manual:"Votre taux",disclaimer:"À titre informatif et pour la planification uniquement. Vérifiez les montants importants auprès du prestataire concerné."},
    pt:{button:"Baixar PDF",date:"Criado em",inputs:"Detalhes do cálculo",result:"Resultado",brand:"GlobalMoneyCalc",hint:"Se a janela de impressão não abrir, toque em Imprimir / Salvar PDF.",print:"Imprimir / Salvar PDF",rate:"Taxa de câmbio utilizada",mode:"Origem da taxa",daily:"Taxa indicativa de mercado",manual:"Sua taxa",disclaimer:"Apenas para informação e planejamento geral. Confirme valores importantes com o fornecedor relevante."},
    ru:{button:"Скачать PDF",date:"Создано",inputs:"Детали расчёта",result:"Результат",brand:"GlobalMoneyCalc",hint:"Если окно печати не открылось, нажмите «Печать / Сохранить PDF».",print:"Печать / Сохранить PDF",rate:"Использованный курс",mode:"Источник курса",daily:"Ориентировочный рыночный курс",manual:"Ваш курс",disclaimer:"Только для общей информации и планирования. Проверяйте важные суммы у соответствующего поставщика."},
    id:{button:"Unduh PDF",date:"Dibuat",inputs:"Detail perhitungan",result:"Hasil",brand:"GlobalMoneyCalc",hint:"Jika jendela cetak tidak terbuka otomatis, ketuk Cetak / Simpan PDF.",print:"Cetak / Simpan PDF",rate:"Kurs yang digunakan",mode:"Sumber kurs",daily:"Kurs pasar indikatif",manual:"Kurs Anda",disclaimer:"Hanya untuk informasi dan perencanaan umum. Periksa angka penting kepada penyedia terkait."},
    ur:{button:"PDF ڈاؤن لوڈ کریں",date:"تیار کیا گیا",inputs:"حساب کی تفصیلات",result:"نتیجہ",brand:"GlobalMoneyCalc",hint:"اگر پرنٹ ونڈو خود نہ کھلے تو پرنٹ / PDF محفوظ کریں پر ٹیپ کریں۔",print:"پرنٹ / PDF محفوظ کریں",rate:"استعمال شدہ شرح تبادلہ",mode:"شرح کا ذریعہ",daily:"اشاریاتی مارکیٹ ریٹ",manual:"آپ کی اپنی شرح",disclaimer:"صرف عمومی معلومات اور منصوبہ بندی کے لیے۔ اہم اعداد متعلقہ فراہم کنندہ سے تصدیق کریں۔"},
    de:{button:"PDF herunterladen",date:"Erstellt",inputs:"Berechnungsdetails",result:"Ergebnis",brand:"GlobalMoneyCalc",hint:"Wenn sich das Druckfenster nicht automatisch öffnet, tippen Sie auf Drucken / PDF speichern.",print:"Drucken / PDF speichern",rate:"Verwendeter Wechselkurs",mode:"Kursquelle",daily:"Indikativer Marktkurs",manual:"Eigener Wechselkurs",disclaimer:"Nur zu allgemeinen Informations- und Planungszwecken. Prüfen Sie wichtige Beträge beim zuständigen Anbieter."},
    ja:{button:"PDFをダウンロード",date:"作成日時",inputs:"計算の詳細",result:"結果",brand:"GlobalMoneyCalc",hint:"印刷画面が自動で開かない場合は、「印刷 / PDFとして保存」をタップしてください。",print:"印刷 / PDFとして保存",rate:"使用した為替レート",mode:"レートの情報源",daily:"参考市場レート",manual:"入力したレート",disclaimer:"一般的な情報提供および計画用です。重要な金額は各サービス提供者に確認してください。"},
    ko:{button:"PDF 다운로드",date:"생성일",inputs:"계산 세부정보",result:"결과",brand:"GlobalMoneyCalc",hint:"인쇄 창이 자동으로 열리지 않으면 인쇄 / PDF 저장을 누르세요.",print:"인쇄 / PDF 저장",rate:"사용한 환율",mode:"환율 출처",daily:"참고 시장 환율",manual:"직접 입력한 환율",disclaimer:"일반적인 정보와 계획 수립을 위한 용도입니다. 중요한 금액은 해당 제공업체에 확인하세요."},
    tr:{button:"PDF indir",date:"Oluşturulma tarihi",inputs:"Hesaplama ayrıntıları",result:"Sonuç",brand:"GlobalMoneyCalc",hint:"Yazdırma penceresi otomatik açılmazsa Yazdır / PDF olarak kaydet seçeneğine dokunun.",print:"Yazdır / PDF olarak kaydet",rate:"Kullanılan döviz kuru",mode:"Kur kaynağı",daily:"Gösterge niteliğinde piyasa kuru",manual:"Kendi kurunuz",disclaimer:"Yalnızca genel bilgilendirme ve planlama amaçlıdır. Önemli tutarları ilgili sağlayıcıyla doğrulayın."},
    vi:{button:"Tải PDF",date:"Ngày tạo",inputs:"Chi tiết phép tính",result:"Kết quả",brand:"GlobalMoneyCalc",hint:"Nếu cửa sổ in không tự mở, hãy nhấn In / Lưu PDF.",print:"In / Lưu PDF",rate:"Tỷ giá đã sử dụng",mode:"Nguồn tỷ giá",daily:"Tỷ giá thị trường tham khảo",manual:"Tỷ giá của bạn",disclaimer:"Chỉ nhằm mục đích cung cấp thông tin và lập kế hoạch chung. Hãy xác minh các số liệu quan trọng với nhà cung cấp liên quan."},
    fa:{button:"دانلود PDF",date:"زمان ایجاد",inputs:"جزئیات محاسبه",result:"نتیجه",brand:"GlobalMoneyCalc",hint:"اگر پنجره چاپ به‌طور خودکار باز نشد، روی چاپ / ذخیره PDF بزنید.",print:"چاپ / ذخیره PDF",rate:"نرخ ارز استفاده‌شده",mode:"منبع نرخ",daily:"نرخ تقریبی بازار",manual:"نرخ واردشده شما",disclaimer:"فقط برای اطلاعات عمومی و برنامه‌ریزی است. مبالغ مهم را با ارائه‌دهنده مربوطه بررسی کنید."},
    sw:{button:"Pakua PDF",date:"Tarehe ya kuundwa",inputs:"Maelezo ya hesabu",result:"Matokeo",brand:"GlobalMoneyCalc",hint:"Ikiwa dirisha la kuchapisha halifunguki lenyewe, gusa Chapisha / Hifadhi PDF.",print:"Chapisha / Hifadhi PDF",rate:"Kiwango cha ubadilishaji kilichotumika",mode:"Chanzo cha kiwango",daily:"Kiwango cha soko cha makadirio",manual:"Kiwango chako",disclaimer:"Kwa taarifa za jumla na kupanga pekee. Thibitisha kiasi muhimu kwa mtoa huduma husika."},
    th:{button:"ดาวน์โหลด PDF",date:"วันที่สร้าง",inputs:"รายละเอียดการคำนวณ",result:"ผลลัพธ์",brand:"GlobalMoneyCalc",hint:"หากหน้าต่างพิมพ์ไม่เปิดขึ้นโดยอัตโนมัติ ให้แตะ พิมพ์ / บันทึก PDF",print:"พิมพ์ / บันทึก PDF",rate:"อัตราแลกเปลี่ยนที่ใช้",mode:"แหล่งที่มาของอัตรา",daily:"อัตราตลาดอ้างอิง",manual:"อัตราที่คุณกำหนด",disclaimer:"จัดทำเพื่อข้อมูลและการวางแผนทั่วไปเท่านั้น โปรดยืนยันตัวเลขสำคัญกับผู้ให้บริการที่เกี่ยวข้อง"},
    it:{button:"Scarica PDF",date:"Creato il",inputs:"Dettagli del calcolo",result:"Risultato",brand:"GlobalMoneyCalc",hint:"Se la finestra di stampa non si apre automaticamente, tocca Stampa / Salva PDF.",print:"Stampa / Salva PDF",rate:"Tasso di cambio utilizzato",mode:"Fonte del tasso",daily:"Tasso di mercato indicativo",manual:"Tasso personalizzato",disclaimer:"Solo a scopo informativo e di pianificazione generale. Verifica gli importi importanti con il fornitore interessato."}
  };
  const ALERTS = {
    en:{noResult:"Calculate first, then download the PDF.",popupBlocked:"The report window was blocked. Allow pop-ups for this site and try again."},
    bn:{noResult:"আগে হিসাব করুন, তারপর PDF ডাউনলোড করুন।",popupBlocked:"পপ-আপ বন্ধ আছে। ব্রাউজারে এই সাইটের Pop-ups অনুমতি দিয়ে আবার চেষ্টা করুন।"},
    zh:{noResult:"请先进行计算，然后再下载 PDF。",popupBlocked:"报告窗口被阻止。请允许此网站打开弹出窗口，然后重试。"},
    hi:{noResult:"पहले गणना करें, फिर PDF डाउनलोड करें।",popupBlocked:"रिपोर्ट विंडो अवरुद्ध है। इस साइट के लिए पॉप-अप की अनुमति दें और फिर प्रयास करें।"},
    es:{noResult:"Primero realiza el cálculo y después descarga el PDF.",popupBlocked:"La ventana del informe se bloqueó. Permite las ventanas emergentes de este sitio e inténtalo de nuevo."},
    ar:{noResult:"أجرِ الحساب أولاً، ثم نزّل ملف PDF.",popupBlocked:"تم حظر نافذة التقرير. اسمح بالنوافذ المنبثقة لهذا الموقع ثم حاول مرة أخرى."},
    fr:{noResult:"Effectuez d’abord le calcul, puis téléchargez le PDF.",popupBlocked:"La fenêtre du rapport a été bloquée. Autorisez les fenêtres pop-up pour ce site, puis réessayez."},
    pt:{noResult:"Faça primeiro o cálculo e depois baixe o PDF.",popupBlocked:"A janela do relatório foi bloqueada. Permita pop-ups para este site e tente novamente."},
    ru:{noResult:"Сначала выполните расчёт, затем скачайте PDF.",popupBlocked:"Окно отчёта заблокировано. Разрешите всплывающие окна для этого сайта и повторите попытку."},
    id:{noResult:"Lakukan perhitungan terlebih dahulu, lalu unduh PDF.",popupBlocked:"Jendela laporan diblokir. Izinkan pop-up untuk situs ini, lalu coba lagi."},
    ur:{noResult:"پہلے حساب کریں، پھر PDF ڈاؤن لوڈ کریں۔",popupBlocked:"رپورٹ ونڈو مسدود ہو گئی۔ اس سائٹ کے لیے پاپ اَپس کی اجازت دیں اور دوبارہ کوشش کریں۔"},
    de:{noResult:"Führen Sie zuerst die Berechnung durch und laden Sie dann das PDF herunter.",popupBlocked:"Das Berichtsfenster wurde blockiert. Erlauben Sie Pop-ups für diese Website und versuchen Sie es erneut."},
    ja:{noResult:"先に計算してからPDFをダウンロードしてください。",popupBlocked:"レポートウィンドウがブロックされました。このサイトのポップアップを許可して、もう一度お試しください。"},
    ko:{noResult:"먼저 계산한 다음 PDF를 다운로드하세요.",popupBlocked:"보고서 창이 차단되었습니다. 이 사이트의 팝업을 허용한 후 다시 시도하세요."},
    tr:{noResult:"Önce hesaplama yapın, ardından PDF indirin.",popupBlocked:"Rapor penceresi engellendi. Bu site için açılır pencerelere izin verip yeniden deneyin."},
    vi:{noResult:"Vui lòng tính toán trước, sau đó tải PDF.",popupBlocked:"Cửa sổ báo cáo đã bị chặn. Hãy cho phép cửa sổ bật lên của trang web này rồi thử lại."},
    fa:{noResult:"ابتدا محاسبه را انجام دهید، سپس PDF را دانلود کنید.",popupBlocked:"پنجره گزارش مسدود شد. پنجره‌های بازشو را برای این سایت مجاز کنید و دوباره تلاش کنید."},
    sw:{noResult:"Fanya hesabu kwanza, kisha upakue PDF.",popupBlocked:"Dirisha la ripoti limezuiwa. Ruhusu madirisha ibukizi kwa tovuti hii kisha ujaribu tena."},
    th:{noResult:"โปรดคำนวณก่อน แล้วจึงดาวน์โหลด PDF",popupBlocked:"หน้าต่างรายงานถูกบล็อก โปรดอนุญาตป๊อปอัปสำหรับเว็บไซต์นี้แล้วลองอีกครั้ง"},
    it:{noResult:"Esegui prima il calcolo, poi scarica il PDF.",popupBlocked:"La finestra del report è stata bloccata. Consenti i popup per questo sito e riprova."}
  };
  const $ = id => document.getElementById(id);
  const lang = () => (document.documentElement.lang || "en").toLowerCase().split("-")[0];
  const tr = () => ({...(words[lang()] || words.en), ...(ALERTS[lang()] || ALERTS.en)});
  const esc = value => String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  function labelFor(id) {
    const label = document.querySelector('label[for="' + id + '"]');
    return label ? label.textContent.trim() : id;
  }
  function fieldValue(id) {
    const field = $(id);
    if (!field) return "";
    if (field.tagName === "SELECT") return field.value;
    return field.value.trim();
  }
  function makeReport(item) {
    const result = $(item.result);
    if (!result || result.classList.contains("empty") || !(result.innerText || result.textContent || "").trim()) {
      alert(tr().noResult);
      return;
    }
    const t = tr();
    const heading = document.querySelector("#" + item.result).closest(".tool").querySelector("h3");
    const title = heading ? heading.textContent.trim() : item.type;
    const rows = item.fields.map(id => {
      const value = fieldValue(id);
      if (!value) return "";
      return "<tr><th>" + esc(labelFor(id)) + "</th><td>" + esc(value) + "</td></tr>";
    }).filter(Boolean);
    if (item.type === "currency") {
      const daily = $("dailyMode") && $("dailyMode").classList.contains("active");
      const rate = daily && typeof window.getDailyPairRate === "function" ? window.getDailyPairRate() : fieldValue("rate");
      rows.push("<tr><th>" + esc(t.mode) + "</th><td>" + esc(daily ? t.daily : t.manual) + "</td></tr>");
      if (rate !== null && rate !== "" && Number.isFinite(Number(rate))) rows.push("<tr><th>" + esc(t.rate) + "</th><td>" + esc(rate) + "</td></tr>");
    }
    const output = (result.innerText || result.textContent || "").trim();
    const date = new Intl.DateTimeFormat((window.GMC_LOCALES || {})[lang()] || "en-US", {dateStyle:"medium",timeStyle:"short"}).format(new Date());
    const direction = document.documentElement.dir === "rtl" ? "rtl" : "auto";
    const html = '<!doctype html><html lang="' + esc(lang()) + '" dir="' + direction + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(title) + ' - GlobalMoneyCalc</title><style>body{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#172039;line-height:1.6;margin:0;padding:28px;background:#fff}main{max-width:760px;margin:auto}.brand{font-size:13px;font-weight:800;color:#6652d9;letter-spacing:.04em}.rule{height:4px;background:#7157f2;border-radius:5px;margin:14px 0 22px}h1{font-size:25px;margin:0 0 5px}h2{font-size:16px;margin:24px 0 8px}.date,.note{color:#65708a;font-size:12px}table{width:100%;border-collapse:collapse;margin-top:8px}th,td{text-align:start;padding:10px;border-bottom:1px solid #e5e9f2;vertical-align:top}th{width:48%;color:#53607a;font-weight:650}.result{white-space:pre-wrap;border:1px solid #e5e9f2;background:#f6f7fc;padding:14px;border-radius:12px;font-size:15px}.actions{display:flex;gap:10px;margin:18px 0}.actions button{border:0;border-radius:9px;padding:10px 15px;background:#7157f2;color:#fff;font-weight:700;font-size:14px}.note{margin-top:22px;border-top:1px solid #e5e9f2;padding-top:12px}@media print{body{padding:0}.actions{display:none}main{max-width:none}.result,table{break-inside:avoid}}@page{margin:16mm}</style></head><body><main><div class="brand">' + esc(t.brand) + '</div><div class="rule"></div><h1>' + esc(title) + '</h1><div class="date">' + esc(t.date) + ': ' + esc(date) + '</div><h2>' + esc(t.inputs) + '</h2><table>' + rows.join("") + '</table><h2>' + esc(t.result) + '</h2><div class="result">' + esc(output) + '</div><div class="note">' + esc(t.disclaimer) + '<br>' + esc(location.href) + '</div><div class="actions"><button onclick="window.print()">' + esc(t.print) + '</button></div><p class="note">' + esc(t.hint) + '</p></main><script>window.addEventListener("load",function(){setTimeout(function(){try{window.focus();window.print()}catch(e){}},350)})<\/script></body></html>';
    const popup = window.open("", "_blank");
    if (!popup) {
      alert(tr().popupBlocked);
      return;
    }
    popup.document.open();
    popup.document.write(html);
    popup.document.close();
  }
  function init() {
    items.forEach(item => {
      const save = $(item.save);
      const result = $(item.result);
      if (!save || !result || $("gmc-pdf-" + item.type)) return;
      const button = document.createElement("button");
      button.type = "button";
      button.id = "gmc-pdf-" + item.type;
      button.className = "btn primary";
      button.style.cssText = "display:block;width:100%;margin-top:8px;cursor:pointer";
      button.textContent = tr().button;
      button.addEventListener("click", () => makeReport(item));
      save.insertAdjacentElement("afterend", button);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
  const selector = $("languageSelect");
  if (selector) selector.addEventListener("change", () => {
    items.forEach(item => { const button = $("gmc-pdf-" + item.type); if (button) button.textContent = tr().button; });
  });
})();