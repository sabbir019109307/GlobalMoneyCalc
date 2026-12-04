/* GlobalMoneyCalc saved calculations v4 */
(() => {
  "use strict";
  const KEY = "gmc_saved_calculations_v1";
  const OWNER_KEY = "gmc_saved_calculations_owner_v1";
  const USER_CACHE_PREFIX = "gmc_saved_calculations_user_v1_";
  const tools = [
    {type:"currency",result:"currencyResult",inputs:["amount","fromCurrency","toCurrency","rate"]},
    {type:"salary",result:"salaryResult",inputs:["salaryAmount","salaryCurrency","days","hours","deduction"]},
    {type:"budget",result:"budgetResult",inputs:["income","budgetCurrency","housing","food","transport","other"]},
    {type:"savings",result:"savingsResult",inputs:["monthlySave","savingsCurrency","months","interest"]}
  ];
  const $ = id => document.getElementById(id);
  let cloudClient = null;
  let cloudUserId = null;
  let cloudSyncBusy = false;
  const currentLanguage = () => (document.documentElement.lang || "en").toLowerCase().split("-")[0];
  const LOCALES = {
    en:"en-US",bn:"bn-BD",ar:"ar",zh:"zh-CN",hi:"hi-IN",es:"es-ES",fr:"fr-FR",pt:"pt-BR",
    ru:"ru-RU",ur:"ur-PK",id:"id-ID",de:"de-DE",ja:"ja-JP",ko:"ko-KR",tr:"tr-TR",
    vi:"vi-VN",fa:"fa-IR",sw:"sw-KE",th:"th-TH",it:"it-IT"
  };
  const COPY_KEYS = [
    "Save this calculation","Saved calculations","Download all saved as PDF","No saved calculations yet.",
    "Currency conversion","Salary calculation","Monthly budget","Savings calculation","Delete",
    "Date not recorded","Calculate first, then save.","Saved on this device.",
    "Saving failed. Your browser may be blocking local storage.",
    "Sign in to sync saved calculations across devices.","✓ Saved to your account.",
    "✓ Your saved calculations are synced to your account.","Cloud sync failed:",
    "There are no saved calculations to export.",
    "Allow pop-ups for this site, then try again.","Could not delete this record.","Cloud save failed."
  ];
  const COPY = {
    en:["Save this calculation","Saved calculations","Download all saved as PDF","No saved calculations yet.","Currency conversion","Salary calculation","Monthly budget","Savings calculation","Delete","Date not recorded","Calculate first, then save.","Saved on this device.","Saving failed. Your browser may be blocking local storage.","Sign in to sync saved calculations across devices.","✓ Saved to your account.","✓ Your saved calculations are synced to your account.","Cloud sync failed:","There are no saved calculations to export.","Allow pop-ups for this site, then try again.","Could not delete this record.","Cloud save failed."],
    bn:["এই হিসাব সংরক্ষণ করুন","সংরক্ষিত হিসাব","সব সংরক্ষিত হিসাব PDF ডাউনলোড","এখনো কোনো হিসাব সংরক্ষণ করা হয়নি।","মুদ্রা রূপান্তর","বেতনের হিসাব","মাসিক বাজেট","সঞ্চয়ের হিসাব","মুছুন","তারিখ সংরক্ষিত ছিল না","আগে হিসাব করুন, তারপর সংরক্ষণ করুন।","এই ডিভাইসে হিসাব সংরক্ষিত হয়েছে।","হিসাব সংরক্ষণ হয়নি। ব্রাউজারের স্টোরেজ অনুমতি পরীক্ষা করুন।","বিভিন্ন ডিভাইসে হিসাব সিঙ্ক করতে লগইন করুন।","✓ আপনার অ্যাকাউন্টে সংরক্ষিত হয়েছে।","✓ আপনার সংরক্ষিত হিসাব অ্যাকাউন্টে সিঙ্ক হয়েছে।","ক্লাউড সিঙ্ক হয়নি:","PDF করার মতো কোনো সংরক্ষিত হিসাব নেই।","এই সাইটের Pop-ups অনুমতি দিয়ে আবার চেষ্টা করুন।","হিসাবটি মুছতে পারিনি।","ক্লাউডে সংরক্ষণ হয়নি।"],
    ar:["احفظ هذه العملية الحسابية","العمليات الحسابية المحفوظة","تنزيل جميع العمليات المحفوظة بصيغة PDF","لا توجد عمليات حسابية محفوظة بعد.","تحويل العملات","حساب الراتب","الميزانية الشهرية","حساب المدخرات","حذف","لم يتم تسجيل التاريخ","أجرِ الحساب أولاً ثم احفظه.","تم الحفظ على هذا الجهاز.","تعذر الحفظ. تحقق من سماح المتصفح باستخدام التخزين المحلي.","سجّل الدخول لمزامنة العمليات الحسابية بين أجهزتك.","✓ تم الحفظ في حسابك.","✓ تمت مزامنة عملياتك الحسابية المحفوظة مع حسابك.","فشلت المزامنة السحابية:","لا توجد عمليات محفوظة لتصديرها.","اسمح بالنوافذ المنبثقة لهذا الموقع ثم حاول مرة أخرى.","تعذر حذف هذا السجل.","تعذر الحفظ في السحابة."],
    zh:["保存此计算","已保存的计算","将所有已保存的计算下载为 PDF","尚未保存任何计算。","货币换算","工资计算","月度预算","储蓄计算","删除","未记录日期","请先计算，然后保存。","已保存在此设备上。","保存失败。浏览器可能阻止了本地存储。","登录以在不同设备间同步已保存的计算。","✓ 已保存到您的账户。","✓ 已将您保存的计算同步到您的账户。","云同步失败：","没有可导出的已保存计算。","请允许此网站打开弹出窗口，然后重试。","无法删除此记录。","云端保存失败。"],
    hi:["इस गणना को सहेजें","सहेजी गई गणनाएँ","सभी सहेजी गई गणनाओं को PDF में डाउनलोड करें","अभी तक कोई गणना सहेजी नहीं गई है।","मुद्रा रूपांतरण","वेतन की गणना","मासिक बजट","बचत की गणना","हटाएँ","तारीख दर्ज नहीं है","पहले गणना करें, फिर सहेजें।","इस डिवाइस पर सहेजा गया।","सहेजना विफल रहा। आपका ब्राउज़र लोकल स्टोरेज को रोक सकता है।","अलग-अलग डिवाइस पर गणनाएँ सिंक करने के लिए साइन इन करें।","✓ आपके खाते में सहेजा गया।","✓ आपकी सहेजी गई गणनाएँ आपके खाते से सिंक हो गई हैं।","क्लाउड सिंक विफल:","निर्यात करने के लिए कोई सहेजी गई गणना नहीं है।","इस साइट के लिए पॉप-अप की अनुमति दें और फिर प्रयास करें।","यह रिकॉर्ड हटाया नहीं जा सका।","क्लाउड में सहेजना विफल रहा।"],
    es:["Guardar este cálculo","Cálculos guardados","Descargar todos los cálculos guardados en PDF","Todavía no hay cálculos guardados.","Conversión de divisas","Cálculo del salario","Presupuesto mensual","Cálculo de ahorros","Eliminar","Fecha no registrada","Primero realiza el cálculo y después guárdalo.","Guardado en este dispositivo.","No se pudo guardar. Es posible que el navegador esté bloqueando el almacenamiento local.","Inicia sesión para sincronizar los cálculos entre dispositivos.","✓ Guardado en tu cuenta.","✓ Tus cálculos guardados se han sincronizado con tu cuenta.","Error al sincronizar con la nube:","No hay cálculos guardados para exportar.","Permite las ventanas emergentes de este sitio e inténtalo de nuevo.","No se pudo eliminar este registro.","No se pudo guardar en la nube."],
    fr:["Enregistrer ce calcul","Calculs enregistrés","Télécharger tous les calculs enregistrés en PDF","Aucun calcul n’a encore été enregistré.","Conversion de devises","Calcul du salaire","Budget mensuel","Calcul de l’épargne","Supprimer","Date non enregistrée","Effectuez d’abord le calcul, puis enregistrez-le.","Enregistré sur cet appareil.","Échec de l’enregistrement. Votre navigateur bloque peut-être le stockage local.","Connectez-vous pour synchroniser les calculs entre vos appareils.","✓ Enregistré dans votre compte.","✓ Vos calculs enregistrés sont synchronisés avec votre compte.","Échec de la synchronisation cloud :","Aucun calcul enregistré à exporter.","Autorisez les fenêtres pop-up pour ce site, puis réessayez.","Impossible de supprimer cet enregistrement.","Échec de l’enregistrement dans le cloud."],
    pt:["Salvar este cálculo","Cálculos salvos","Baixar todos os cálculos salvos em PDF","Ainda não há cálculos salvos.","Conversão de moedas","Cálculo de salário","Orçamento mensal","Cálculo de poupança","Excluir","Data não registrada","Faça o cálculo primeiro e depois salve.","Salvo neste dispositivo.","Falha ao salvar. Seu navegador pode estar bloqueando o armazenamento local.","Entre para sincronizar os cálculos entre dispositivos.","✓ Salvo na sua conta.","✓ Seus cálculos salvos foram sincronizados com sua conta.","Falha na sincronização com a nuvem:","Não há cálculos salvos para exportar.","Permita pop-ups para este site e tente novamente.","Não foi possível excluir este registro.","Falha ao salvar na nuvem."],
    ru:["Сохранить этот расчёт","Сохранённые расчёты","Скачать все сохранённые расчёты в PDF","Сохранённых расчётов пока нет.","Конвертация валют","Расчёт зарплаты","Месячный бюджет","Расчёт сбережений","Удалить","Дата не записана","Сначала выполните расчёт, затем сохраните его.","Сохранено на этом устройстве.","Не удалось сохранить. Возможно, браузер блокирует локальное хранилище.","Войдите, чтобы синхронизировать расчёты между устройствами.","✓ Сохранено в вашем аккаунте.","✓ Ваши сохранённые расчёты синхронизированы с аккаунтом.","Ошибка облачной синхронизации:","Нет сохранённых расчётов для экспорта.","Разрешите всплывающие окна для этого сайта и повторите попытку.","Не удалось удалить эту запись.","Не удалось сохранить в облаке."],
    ur:["یہ حساب محفوظ کریں","محفوظ شدہ حسابات","تمام محفوظ شدہ حسابات PDF میں ڈاؤن لوڈ کریں","ابھی تک کوئی حساب محفوظ نہیں کیا گیا۔","کرنسی کی تبدیلی","تنخواہ کا حساب","ماہانہ بجٹ","بچت کا حساب","حذف کریں","تاریخ درج نہیں","پہلے حساب کریں، پھر محفوظ کریں۔","اس آلے پر محفوظ ہو گیا۔","محفوظ نہیں ہو سکا۔ ممکن ہے آپ کا براؤزر لوکل اسٹوریج کو روک رہا ہو۔","مختلف آلات پر حسابات ہم آہنگ کرنے کے لیے سائن اِن کریں۔","✓ آپ کے اکاؤنٹ میں محفوظ ہو گیا۔","✓ آپ کے محفوظ شدہ حسابات اکاؤنٹ کے ساتھ ہم آہنگ ہو گئے۔","کلاؤڈ سنک ناکام:","برآمد کرنے کے لیے کوئی محفوظ شدہ حساب موجود نہیں۔","اس سائٹ کے لیے پاپ اَپس کی اجازت دیں اور دوبارہ کوشش کریں۔","یہ ریکارڈ حذف نہیں ہو سکا۔","کلاؤڈ میں محفوظ نہیں ہو سکا۔"],
    id:["Simpan perhitungan ini","Perhitungan tersimpan","Unduh semua perhitungan tersimpan sebagai PDF","Belum ada perhitungan yang disimpan.","Konversi mata uang","Perhitungan gaji","Anggaran bulanan","Perhitungan tabungan","Hapus","Tanggal tidak tercatat","Hitung terlebih dahulu, lalu simpan.","Tersimpan di perangkat ini.","Penyimpanan gagal. Browser Anda mungkin memblokir penyimpanan lokal.","Masuk untuk menyinkronkan perhitungan di berbagai perangkat.","✓ Tersimpan di akun Anda.","✓ Perhitungan tersimpan telah disinkronkan ke akun Anda.","Sinkronisasi cloud gagal:","Tidak ada perhitungan tersimpan untuk diekspor.","Izinkan pop-up untuk situs ini, lalu coba lagi.","Catatan ini tidak dapat dihapus.","Gagal menyimpan ke cloud."],
    de:["Diese Berechnung speichern","Gespeicherte Berechnungen","Alle gespeicherten Berechnungen als PDF herunterladen","Es wurden noch keine Berechnungen gespeichert.","Währungsumrechnung","Gehaltsberechnung","Monatsbudget","Sparberechnung","Löschen","Datum nicht erfasst","Berechnen Sie zuerst und speichern Sie anschließend.","Auf diesem Gerät gespeichert.","Speichern fehlgeschlagen. Möglicherweise blockiert Ihr Browser den lokalen Speicher.","Melden Sie sich an, um Berechnungen auf mehreren Geräten zu synchronisieren.","✓ In Ihrem Konto gespeichert.","✓ Ihre gespeicherten Berechnungen wurden mit Ihrem Konto synchronisiert.","Cloud-Synchronisierung fehlgeschlagen:","Es gibt keine gespeicherten Berechnungen zum Exportieren.","Erlauben Sie Pop-ups für diese Website und versuchen Sie es erneut.","Dieser Eintrag konnte nicht gelöscht werden.","Speichern in der Cloud fehlgeschlagen."],
    ja:["この計算を保存","保存した計算","保存したすべての計算をPDFでダウンロード","保存された計算はまだありません。","通貨換算","給与計算","月間予算","貯蓄計算","削除","日付は記録されていません","先に計算してから保存してください。","この端末に保存しました。","保存できませんでした。ブラウザーがローカルストレージをブロックしている可能性があります。","複数の端末で計算を同期するにはログインしてください。","✓ アカウントに保存しました。","✓ 保存した計算をアカウントに同期しました。","クラウド同期に失敗しました：","エクスポートできる保存済み計算はありません。","このサイトのポップアップを許可して、もう一度お試しください。","この記録を削除できませんでした。","クラウドへの保存に失敗しました。"],
    ko:["이 계산 저장","저장된 계산","저장된 모든 계산을 PDF로 다운로드","아직 저장된 계산이 없습니다.","통화 변환","급여 계산","월간 예산","저축 계산","삭제","날짜가 기록되지 않았습니다","먼저 계산한 다음 저장하세요.","이 기기에 저장되었습니다.","저장하지 못했습니다. 브라우저가 로컬 저장소를 차단하고 있을 수 있습니다.","여러 기기에서 계산을 동기화하려면 로그인하세요.","✓ 계정에 저장되었습니다.","✓ 저장된 계산이 계정과 동기화되었습니다.","클라우드 동기화 실패:","내보낼 저장된 계산이 없습니다.","이 사이트의 팝업을 허용한 후 다시 시도하세요.","이 기록을 삭제할 수 없습니다.","클라우드 저장에 실패했습니다."],
    tr:["Bu hesaplamayı kaydet","Kaydedilen hesaplamalar","Kaydedilen tüm hesaplamaları PDF olarak indir","Henüz kaydedilmiş hesaplama yok.","Döviz dönüşümü","Maaş hesaplama","Aylık bütçe","Birikim hesaplama","Sil","Tarih kaydedilmedi","Önce hesaplama yapın, ardından kaydedin.","Bu cihaza kaydedildi.","Kaydedilemedi. Tarayıcınız yerel depolamayı engelliyor olabilir.","Hesaplamaları cihazlar arasında eşitlemek için giriş yapın.","✓ Hesabınıza kaydedildi.","✓ Kaydedilen hesaplamalar hesabınızla eşitlendi.","Bulut eşitlemesi başarısız:","Dışa aktarılacak kayıtlı hesaplama yok.","Bu site için açılır pencerelere izin verip yeniden deneyin.","Bu kayıt silinemedi.","Buluta kaydedilemedi."],
    vi:["Lưu phép tính này","Các phép tính đã lưu","Tải tất cả phép tính đã lưu dưới dạng PDF","Chưa có phép tính nào được lưu.","Chuyển đổi tiền tệ","Tính lương","Ngân sách hằng tháng","Tính tiền tiết kiệm","Xóa","Chưa ghi nhận ngày","Vui lòng tính toán trước rồi mới lưu.","Đã lưu trên thiết bị này.","Không thể lưu. Trình duyệt có thể đang chặn bộ nhớ cục bộ.","Đăng nhập để đồng bộ phép tính trên nhiều thiết bị.","✓ Đã lưu vào tài khoản của bạn.","✓ Các phép tính đã lưu được đồng bộ với tài khoản của bạn.","Đồng bộ đám mây thất bại:","Không có phép tính đã lưu để xuất.","Hãy cho phép cửa sổ bật lên của trang web này rồi thử lại.","Không thể xóa bản ghi này.","Không thể lưu lên đám mây."],
    fa:["ذخیره این محاسبه","محاسبات ذخیره‌شده","دانلود همه محاسبات ذخیره‌شده به صورت PDF","هنوز محاسبه‌ای ذخیره نشده است.","تبدیل ارز","محاسبه حقوق","بودجه ماهانه","محاسبه پس‌انداز","حذف","تاریخ ثبت نشده است","ابتدا محاسبه کنید و سپس ذخیره کنید.","در این دستگاه ذخیره شد.","ذخیره انجام نشد. ممکن است مرورگر شما فضای ذخیره‌سازی محلی را مسدود کرده باشد.","برای همگام‌سازی محاسبات بین دستگاه‌ها وارد شوید.","✓ در حساب شما ذخیره شد.","✓ محاسبات ذخیره‌شده با حساب شما همگام شدند.","همگام‌سازی ابری ناموفق بود:","محاسبه ذخیره‌شده‌ای برای خروجی گرفتن وجود ندارد.","پنجره‌های بازشو را برای این سایت مجاز کنید و دوباره تلاش کنید.","این رکورد حذف نشد.","ذخیره در فضای ابری ناموفق بود."],
    sw:["Hifadhi hesabu hii","Hesabu zilizohifadhiwa","Pakua hesabu zote zilizohifadhiwa kama PDF","Bado hakuna hesabu zilizohifadhiwa.","Ubadilishaji wa sarafu","Hesabu ya mshahara","Bajeti ya mwezi","Hesabu ya akiba","Futa","Tarehe haikurekodiwa","Fanya hesabu kwanza, kisha uhifadhi.","Imehifadhiwa kwenye kifaa hiki.","Kuhifadhi kumeshindwa. Huenda kivinjari chako kinazuia hifadhi ya ndani.","Ingia ili kusawazisha hesabu kwenye vifaa tofauti.","✓ Imehifadhiwa kwenye akaunti yako.","✓ Hesabu zako zilizohifadhiwa zimesawazishwa na akaunti yako.","Usawazishaji wa wingu umeshindwa:","Hakuna hesabu zilizohifadhiwa za kuhamisha.","Ruhusu madirisha ibukizi kwa tovuti hii kisha ujaribu tena.","Rekodi hii haikuweza kufutwa.","Kuhifadhi kwenye wingu kumeshindwa."],
    th:["บันทึกการคำนวณนี้","รายการคำนวณที่บันทึกไว้","ดาวน์โหลดรายการคำนวณที่บันทึกไว้ทั้งหมดเป็น PDF","ยังไม่มีรายการคำนวณที่บันทึกไว้","การแปลงสกุลเงิน","การคำนวณเงินเดือน","งบประมาณรายเดือน","การคำนวณเงินออม","ลบ","ไม่ได้บันทึกวันที่","โปรดคำนวณก่อนแล้วจึงบันทึก","บันทึกไว้ในอุปกรณ์นี้แล้ว","บันทึกไม่สำเร็จ เบราว์เซอร์อาจบล็อกพื้นที่จัดเก็บข้อมูลในเครื่อง","เข้าสู่ระบบเพื่อซิงค์รายการคำนวณระหว่างอุปกรณ์","✓ บันทึกไว้ในบัญชีของคุณแล้ว","✓ ซิงค์รายการคำนวณที่บันทึกไว้กับบัญชีของคุณแล้ว","ซิงค์กับคลาวด์ไม่สำเร็จ:","ไม่มีรายการคำนวณที่บันทึกไว้สำหรับส่งออก","โปรดอนุญาตป๊อปอัปสำหรับเว็บไซต์นี้แล้วลองอีกครั้ง","ไม่สามารถลบรายการนี้ได้","บันทึกลงคลาวด์ไม่สำเร็จ"],
    it:["Salva questo calcolo","Calcoli salvati","Scarica tutti i calcoli salvati in PDF","Non è ancora stato salvato alcun calcolo.","Conversione di valuta","Calcolo dello stipendio","Budget mensile","Calcolo dei risparmi","Elimina","Data non registrata","Esegui prima il calcolo, poi salvalo.","Salvato su questo dispositivo.","Salvataggio non riuscito. Il browser potrebbe bloccare l'archiviazione locale.","Accedi per sincronizzare i calcoli tra più dispositivi.","✓ Salvato nel tuo account.","✓ I tuoi calcoli salvati sono stati sincronizzati con il tuo account.","Sincronizzazione cloud non riuscita:","Non ci sono calcoli salvati da esportare.","Consenti i popup per questo sito e riprova.","Impossibile eliminare questo elemento.","Salvataggio nel cloud non riuscito."]
  };
  const say = (en,bnText) => {
    const code=currentLanguage(), index=COPY_KEYS.indexOf(String(en).trim());
    return index>=0 && COPY[code] && COPY[code][index] ? COPY[code][index] : (code==="bn" ? bnText : en);
  };
  function localDate(value) {
    const date=value instanceof Date?value:new Date(value);
    return new Intl.DateTimeFormat(LOCALES[currentLanguage()]||"en-US",{dateStyle:"medium",timeStyle:"short"}).format(date);
  }
  function resultSnapshot(result,type) {
    const values=Array.from(result.querySelectorAll("[data-no-translate]")).map(node=>(node.textContent||"").trim());
    const required={currency:3,salary:4,budget:3,savings:4};
    if(!required[type]||values.length<required[type])return null;
    return {type,values:values.slice(0,required[type]),daily:type==="currency"?!!$("dailyMode")&&$("dailyMode").classList.contains("active"):undefined};
  }
  function appendResultLabel(node,value) { node.appendChild(document.createTextNode(value)); }
  function appendResultValue(node,value) {
    const span=document.createElement("span");
    span.setAttribute("data-no-translate","");
    span.textContent=String(value==null?"":value);
    node.appendChild(span);
  }
  function appendResultBreak(node) { node.appendChild(document.createElement("br")); }
  function buildResultNode(item) {
    const node=document.createElement("p");
    node.style.whiteSpace="pre-line";
    const parts=item.resultParts;
    if(!parts||!Array.isArray(parts.values)){node.textContent=item.result||"";return node;}
    const v=parts.values;
    if(parts.type==="currency"){
      appendResultLabel(node,"Converted amount");appendResultBreak(node);appendResultValue(node,v[0]);appendResultBreak(node);
      appendResultValue(node,v[1]);appendResultLabel(node," · ");
      appendResultLabel(node,parts.daily?"Calculated using indicative rates observed ":"Rate used ");appendResultValue(node,v[2]);
    }else if(parts.type==="salary"){
      appendResultLabel(node,"Net monthly salary");appendResultBreak(node);appendResultValue(node,v[0]);appendResultBreak(node);
      appendResultLabel(node,"Daily estimate: ");appendResultValue(node,v[1]);appendResultLabel(node," · Hourly estimate: ");appendResultValue(node,v[2]);appendResultBreak(node);
      appendResultLabel(node,"Deductions: ");appendResultValue(node,v[3]);
    }else if(parts.type==="budget"){
      appendResultLabel(node,"Remaining");appendResultBreak(node);appendResultValue(node,v[0]);appendResultBreak(node);
      appendResultLabel(node,"Total expenses: ");appendResultValue(node,v[1]);appendResultLabel(node," · ");appendResultValue(node,v[2]);appendResultLabel(node,"% of income spent");
    }else if(parts.type==="savings"){
      appendResultLabel(node,"Estimated savings total");appendResultBreak(node);appendResultValue(node,v[0]);appendResultBreak(node);
      appendResultLabel(node,"Total amount saved: ");appendResultValue(node,v[1]);appendResultLabel(node," · Estimated growth: ");appendResultValue(node,v[2]);appendResultLabel(node," · ");appendResultValue(node,v[3]);appendResultLabel(node," months");
    }
    return node;
  }
  function read() {
    try { const v=JSON.parse(localStorage.getItem(KEY)||"[]"); return Array.isArray(v)?v:[]; }
    catch (_) { return []; }
  }
  function readUserCache(userId) {
    try { const value=JSON.parse(localStorage.getItem(USER_CACHE_PREFIX+userId)||"[]"); return Array.isArray(value)?value:[]; }
    catch (_) { return []; }
  }
  function writeUserCache(userId,items) {
    try { localStorage.setItem(USER_CACHE_PREFIX+userId,JSON.stringify(items.slice(0,100))); }
    catch (_) { /* The main local save remains available if quota is reached. */ }
  }
  function cloudMessage(message, ok=true) {
    const section=$("gmc-save-section"); if(!section)return;
    let node=$("gmc-cloud-status");
    if(!node){node=document.createElement("p");node.id="gmc-cloud-status";node.setAttribute("role","status");node.setAttribute("aria-live","polite");node.style.cssText="font-size:13px;margin:8px 0;color:#17643a";section.insertBefore(node,section.firstChild.nextSibling);}
    node.textContent=message;node.style.color=ok?"#17643a":"#9a2d20";
  }
  function cloudRow(item) {
    const inputValues=item.values&&typeof item.values==="object"?{...item.values}:{};
    if(item.resultParts)inputValues.__gmcResultParts=item.resultParts;
    return {user_id:cloudUserId,local_id:String(item.id),calculation_type:item.type,result:String(item.result||""),input_values:inputValues,saved_at:savedDate(item)?.toISOString()||new Date().toISOString()};
  }
  async function saveCloudRecord(item) {
    if(!cloudClient||!cloudUserId)return;
    const {error}=await cloudClient.from("saved_calculations").upsert(cloudRow(item),{onConflict:"user_id,local_id"});
    if(error)throw error;
  }
  async function syncCloud() {
    if(!cloudClient||!cloudUserId||cloudSyncBusy)return;
    cloudSyncBusy=true;
    try {
      const owner=localStorage.getItem(OWNER_KEY);
      const currentLocal=read();
      let local=currentLocal;
      if(owner && owner!==cloudUserId) {
        writeUserCache(owner,currentLocal);
        local=readUserCache(cloudUserId);
      }
      if(local.length){const {error}=await cloudClient.from("saved_calculations").upsert(local.map(cloudRow),{onConflict:"user_id,local_id"});if(error)throw error;}
      const {data,error}=await cloudClient.from("saved_calculations").select("local_id,calculation_type,result,input_values,saved_at").order("saved_at",{ascending:false});
      if(error)throw error;
      const merged=new Map();
      local.forEach(item=>merged.set(String(item.id),item));
      (data||[]).forEach(row=>{
        if(!merged.has(String(row.local_id))){
          const values={...(row.input_values||{})};
          const resultParts=values.__gmcResultParts||null;
          delete values.__gmcResultParts;
          merged.set(String(row.local_id),{id:String(row.local_id),type:row.calculation_type,result:row.result,resultParts,values,date:row.saved_at});
        }
      });
      const all=Array.from(merged.values()).sort((a,b)=>(savedDate(b)?.getTime()||0)-(savedDate(a)?.getTime()||0)).slice(0,100);
      localStorage.setItem(KEY,JSON.stringify(all));
      localStorage.setItem(OWNER_KEY,cloudUserId);
      writeUserCache(cloudUserId,all);
      render();
      cloudMessage(say("✓ Your saved calculations are synced to your account.","✓ তোমার সংরক্ষিত হিসাব অ্যাকাউন্টে সিঙ্ক হয়েছে।"),true);
    } catch(error) {
      cloudMessage(say("Cloud sync failed: ","ক্লাউড সিঙ্ক হয়নি: ")+(error.message||"Please try again."),false);
    } finally {cloudSyncBusy=false;}
  }
  async function initCloud() {
    if(!window.supabase?.createClient||!window.GMC_SUPABASE_CONFIG?.url||!window.GMC_SUPABASE_CONFIG?.publishableKey)return;
    cloudClient=window.supabase.createClient(window.GMC_SUPABASE_CONFIG.url,window.GMC_SUPABASE_CONFIG.publishableKey,{auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true}});
    cloudClient.auth.onAuthStateChange((event,session)=>{
      cloudUserId=session?.user?.id||null;
      if(cloudUserId)setTimeout(syncCloud,0);
      else cloudMessage(say("Sign in to sync saved calculations across devices.","বিভিন্ন ডিভাইসে হিসাব পেতে লগইন করো।"),true);
    });
    const {data,error}=await cloudClient.auth.getSession();
    if(error){cloudMessage(error.message,false);return;}
    cloudUserId=data.session?.user?.id||null;
    if(cloudUserId)await syncCloud();
    else cloudMessage(say("Sign in to sync saved calculations across devices.","বিভিন্ন ডিভাইসে হিসাব পেতে লগইন করো।"),true);
  }
  function savedDate(item) {
    if (!item || typeof item !== "object") return null;
    const candidates = [item.date, item.createdAt, item.savedAt, item.timestamp];
    for (const value of candidates) {
      if (value === undefined || value === null || value === "") continue;
      const parsed = typeof value === "number"
        ? new Date(value < 100000000000 ? value * 1000 : value)
        : new Date(value);
      if (Number.isFinite(parsed.getTime())) return parsed;
    }
    const idMatch = String(item.id || "").match(/^(\d{13})(?:-|$)/);
    if (idMatch) {
      const parsed = new Date(Number(idMatch[1]));
      if (Number.isFinite(parsed.getTime())) return parsed;
    }
    return null;
  }
  function status(message, ok, button) {
    const type=button ? button.getAttribute("data-gmc-save") : "global";
    const id="gmc-save-status-"+type;
    let node=$(id);
    if(!node) {
      node=document.createElement("p"); node.id=id;
      node.setAttribute("role","status"); node.setAttribute("aria-live","polite");
      node.style.cssText="display:block;min-height:22px;margin:7px 0 0;padding:8px 10px;border-radius:9px;font-size:13px;font-weight:700";
      if(button) button.insertAdjacentElement("afterend",node);
      else { const section=$("gmc-save-section"); if(section) section.append(node); else document.body.append(node); }
    }
    node.textContent=message;
    node.style.background=ok?"#e8f8ef":"#fff0ed";
    node.style.color=ok?"#17643a":"#9a2d20";
  }
  function render() {
    const list=$("gmc-saved-list"); if(!list) return;
    list.replaceChildren();
    const items=read();
    if(!items.length) {
      const p=document.createElement("p");
      p.textContent=say("No saved calculations yet.","এখনো কোনো হিসাব সংরক্ষণ করা হয়নি।");
      list.append(p); return;
    }
    items.forEach(item=>{
      const card=document.createElement("article");
      card.style.cssText="padding:12px;margin:10px 0;border:1px solid #ddd;border-radius:10px";
      const title=document.createElement("strong");
      title.textContent=say(({currency:"Currency conversion",salary:"Salary calculation",budget:"Monthly budget",savings:"Savings calculation"}[item.type]||"Saved calculations"),({currency:"মুদ্রা রূপান্তর",salary:"বেতনের হিসাব",budget:"মাসিক বাজেট",savings:"সঞ্চয়ের হিসাব"}[item.type]||"সংরক্ষিত হিসাব"));
      const result=buildResultNode(item);
      const date=document.createElement("small");
      const parsedDate=savedDate(item);
      date.textContent=parsedDate?localDate(parsedDate):say("Date not recorded","তারিখ সংরক্ষিত ছিল না");
      const del=document.createElement("button"); del.type="button";
      del.textContent=say("Delete","মুছুন");
      del.addEventListener("click",()=>{
        try { const remaining=read().filter(x=>x.id!==item.id); localStorage.setItem(KEY,JSON.stringify(remaining)); if(cloudUserId)writeUserCache(cloudUserId,remaining); render(); if(cloudClient&&cloudUserId) cloudClient.from("saved_calculations").delete().eq("local_id",String(item.id)).then(({error})=>{if(error)cloudMessage(error.message,false);}); }
        catch (_) { status(say("Could not delete this record.","হিসাবটি মুছতে পারিনি।"),false); }
      });
      card.append(title,result,date,del); list.append(card);
    });
  }
  function exportSavedPdf() {
    const items=read();
    if(!items.length) {
      status(say("There are no saved calculations to export.","PDF করার মতো কোনো সংরক্ষিত হিসাব নেই।"),false);
      return;
    }
    const lang=(document.documentElement.lang||"en").toLowerCase().split("-")[0];
    const rtl=["ar","ur","fa"].includes(lang);
    const labels={
      title:"All Saved Calculations",created:"Exported",type:"Calculation type",
      result:"Result",details:"Input details",date:"Date unavailable",
      note:"This PDF was generated from calculations saved on this device.",
      print:"Save as PDF / Print"
    };
    const esc=value=>String(value==null?"":value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
    const typeNames={currency:"Currency conversion",salary:"Salary calculation",budget:"Monthly budget",savings:"Savings calculation"};
    const fieldNames={
      amount:"Amount",fromCurrency:"Source currency",toCurrency:"Target currency",rate:"Exchange rate",
      salaryAmount:"Monthly salary",salaryCurrency:"Salary currency",days:"Working days per month",
      hours:"Working hours per day",deduction:"Deductions (%)",income:"Monthly income",
      budgetCurrency:"Budget currency",housing:"Housing",food:"Food",transport:"Transport",
      other:"Other expenses",monthlySave:"Monthly savings amount",savingsCurrency:"Savings currency",
      months:"Number of months",interest:"Annual interest / return (%)"
    };
    const sections=items.map((item,index)=>{
      const d=savedDate(item);
      const date=d?localDate(d):labels.date;
      const values=item.values&&typeof item.values==="object"?Object.entries(item.values):[];
      const rows=values.map(([key,value])=>"<tr><th>"+esc(fieldNames[key]||key)+"</th><td><span data-no-translate>"+esc(value)+"</span></td></tr>").join("");
      const resultMarkup=buildResultNode(item).innerHTML;
      return "<section class='record'><h2>"+(index+1)+". "+esc(typeNames[item.type]||item.type||labels.type)+"</h2><p class='date'>"+esc(date)+"</p><h3>"+esc(labels.result)+"</h3><p class='result'>"+resultMarkup+"</p>"+(rows?"<h3>"+esc(labels.details)+"</h3><table>"+rows+"</table>":"")+"</section>";
    }).join("");
    const now=localDate(new Date());
    const html='<!doctype html><html lang="'+esc(lang)+'" dir="'+(rtl?"rtl":"ltr")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script src="/sitewide-translation.js?v=14" defer></script><title>'+esc(labels.title)+'</title><style>body{font-family:system-ui,-apple-system,"Noto Sans Bengali","Segoe UI",sans-serif;color:#172039;line-height:1.55;margin:0;padding:24px}main{max-width:800px;margin:auto}.brand{font-weight:800;color:#6652d9}.date,.note{color:#68738a;font-size:12px}h1{font-size:25px;margin:8px 0}h2{font-size:19px;margin:0 0 4px}h3{font-size:14px;margin:14px 0 5px}.record{padding:18px 0;border-bottom:2px solid #e5e9f2;break-inside:avoid}.result{white-space:pre-wrap;background:#f5f6fb;border:1px solid #e2e6ef;padding:12px;border-radius:9px}table{width:100%;border-collapse:collapse}th,td{text-align:start;padding:7px;border-bottom:1px solid #e5e9f2}th{width:45%;color:#58647b}.actions{margin:18px 0}.actions button{background:#6652d9;color:white;border:0;border-radius:8px;padding:11px 16px;font-weight:700}@media print{body{padding:0}.actions{display:none}}@page{margin:15mm}</style></head><body><main><div class="brand">GlobalMoneyCalc</div><h1>'+esc(labels.title)+'</h1><p class="date">'+esc(labels.created)+': '+esc(now)+' · '+items.length+'</p>'+sections+'<p class="note">'+esc(labels.note)+'</p><div class="actions"><button onclick="window.print()">'+esc(labels.print)+'</button></div></main><script>window.addEventListener("load",function(){var done=false;function printNow(){if(done)return;done=true;setTimeout(function(){window.focus();window.print()},350)}if(document.documentElement.lang==="en"){printNow();return}window.addEventListener("gmc:translationcomplete",function(event){if(event.detail&&event.detail.language===document.documentElement.lang)printNow()},{once:true});setTimeout(printNow,12000)})<\\/script></body></html>';
    const popup=window.open("","_blank");
    if(!popup) {
      status(say("Allow pop-ups for this site, then try again.","এই সাইটের Pop-ups অনুমতি দিয়ে আবার চেষ্টা করুন।"),false);
      return;
    }
    popup.document.open(); popup.document.write(html); popup.document.close();
  }
  function init() {
    tools.forEach(tool=>{
      const result=$(tool.result);
      if(!result) return;
      let button=$("gmc-save-"+tool.type);
      if(!button) {
        button=document.createElement("button");
        button.id="gmc-save-"+tool.type; button.type="button";
        button.className="btn primary";
        button.style.cssText="display:block;width:100%;margin-top:10px;padding:12px;cursor:pointer";
        result.insertAdjacentElement("afterend",button);
      }
      button.textContent=say("Save this calculation","এই হিসাব সংরক্ষণ করুন");
      button.setAttribute("data-gmc-save",tool.type);
      const statusId="gmc-save-status-"+tool.type;
      if(!$(statusId)) {
        const note=document.createElement("p"); note.id=statusId;
        note.setAttribute("role","status"); note.setAttribute("aria-live","polite");
        note.style.cssText="display:block;min-height:22px;margin:7px 0 0;padding:0;font-size:13px;font-weight:700";
        button.insertAdjacentElement("afterend",note);
      }
    });
    let section=$("gmc-save-section");
    if(!section) {
      section=document.createElement("section"); section.id="gmc-save-section";
      section.style.cssText="margin:28px 0;padding:18px;background:#fff;border:1px solid #ddd;border-radius:14px";
      const h=document.createElement("h2"); h.textContent=say("Saved calculations","সংরক্ষিত হিসাব");
      const exportButton=document.createElement("button");
      exportButton.id="gmc-export-saved-pdf"; exportButton.type="button";
      exportButton.className="btn primary";
      exportButton.style.cssText="display:block;width:100%;margin:12px 0;padding:12px;cursor:pointer";
      exportButton.textContent=say("Download all saved as PDF","সব সংরক্ষিত হিসাব PDF ডাউনলোড");
      exportButton.addEventListener("click",exportSavedPdf);
      const list=document.createElement("div"); list.id="gmc-saved-list";
      section.append(h,exportButton,list);
      const anchor=$("tools");
      if(anchor) anchor.insertAdjacentElement("afterend",section); else document.body.append(section);
    }
    const heading=section.querySelector("h2");
    if(heading)heading.textContent=say("Saved calculations","সংরক্ষিত হিসাব");
    const exportButton=$("gmc-export-saved-pdf");
    if(exportButton)exportButton.textContent=say("Download all saved as PDF","সব সংরক্ষিত হিসাব PDF ডাউনলোড");
    tools.forEach(tool=>{
      const button=$("gmc-save-"+tool.type);
      if(button)button.textContent=say("Save this calculation","এই হিসাব সংরক্ষণ করুন");
    });
    render();
  }
  document.addEventListener("click",event=>{
    const button=event.target && event.target.closest ? event.target.closest("[data-gmc-save]") : null;
    if(!button) return;
    event.preventDefault();
    const tool=tools.find(x=>x.type===button.getAttribute("data-gmc-save"));
    if(!tool) return;
    const result=$(tool.result);
    const output=result ? (result.innerText||result.textContent||"").trim() : "";
    if(!result || !output || result.classList.contains("empty")) {
      status(say("Calculate first, then save.","আগে হিসাব করুন, তারপর সংরক্ষণ করুন।"),false,button); return;
    }
    try {
      const values={};
      tool.inputs.forEach(id=>{const field=$(id); if(field) values[id]=field.value;});
      const items=read();
      const resultParts=resultSnapshot(result,tool.type);
      items.unshift({id:String(Date.now())+"-"+Math.random().toString(36).slice(2),type:tool.type,result:output,resultParts,values,date:new Date().toISOString()});
      const savedItem=items[0];
      localStorage.setItem(KEY,JSON.stringify(items.slice(0,100)));
      if(cloudUserId)writeUserCache(cloudUserId,items.slice(0,100));
      render();
      status(say("Saved on this device.","✓ এই ডিভাইসে হিসাব সংরক্ষিত হয়েছে।"),true,button);
      if(cloudClient&&cloudUserId) saveCloudRecord(savedItem).then(()=>cloudMessage(say("✓ Saved to your account.","✓ তোমার অ্যাকাউন্টেও সংরক্ষিত হয়েছে।"),true)).catch(error=>cloudMessage(error.message||say("Cloud save failed.","ক্লাউডে সংরক্ষণ হয়নি।"),false));
      else cloudMessage(say("Sign in to sync this calculation across devices.","অন্য ডিভাইসে পেতে অ্যাকাউন্টে লগইন করো।"),true);
    } catch (_) {
      status(say("Saving failed. Your browser may be blocking local storage.","✗ সংরক্ষণ হয়নি। ব্রাউজারের স্টোরেজ অনুমতি পরীক্ষা করুন।"),false,button);
    }
  },true);
  window.addEventListener("gmc:languagechange",()=>{
    document.querySelectorAll('[id^="gmc-save-status-"]').forEach(node=>{node.textContent="";});
    const cloudStatus=$("gmc-cloud-status");
    if(cloudStatus)cloudStatus.textContent="";
    init();
  });
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
  initCloud();
})();