/* Keep the site credit and language-control accessibility text localized. */
(() => {
 "use strict";
 const words={
  en:"Created with ❤️ by",bn:"তৈরি করেছেন ❤️",ar:"تم الإنشاء بواسطة ❤️",zh:"由 ❤️ 制作",hi:"❤️ द्वारा बनाया गया",
  es:"Creado con ❤️ por",fr:"Créé avec ❤️ par",pt:"Criado com ❤️ por",ru:"Создано с ❤️",ur:"❤️ کے ساتھ بنایا گیا",
  id:"Dibuat dengan ❤️ oleh",de:"Mit ❤️ erstellt von",ja:"❤️ 制作",ko:"❤️로 제작",tr:"❤️ ile oluşturuldu",
  vi:"Được tạo bằng ❤️ bởi",fa:"ساخته‌شده با ❤️ توسط",sw:"Imetengenezwa kwa ❤️ na",th:"สร้างด้วย ❤️ โดย",it:"Creato con ❤️ da"
 };
 const labels={
  en:"Choose language",bn:"ভাষা নির্বাচন করুন",ar:"اختر اللغة",zh:"选择语言",hi:"भाषा चुनें",es:"Elegir idioma",
  fr:"Choisir la langue",pt:"Escolher idioma",ru:"Выбрать язык",ur:"زبان منتخب کریں",id:"Pilih bahasa",
  de:"Sprache wählen",ja:"言語を選択",ko:"언어 선택",tr:"Dil seçin",vi:"Chọn ngôn ngữ",
  fa:"انتخاب زبان",sw:"Chagua lugha",th:"เลือกภาษา",it:"Scegli la lingua"
 };
 function apply(){
  const select=document.getElementById("languageSelect");
  const lang=select&&labels[select.value]?select.value:(document.documentElement.lang||"en");
  document.querySelectorAll("[data-gmc-lang-en][data-gmc-lang-bn]").forEach(node=>{node.textContent=words[lang]||words.en;});
  if(select)select.setAttribute("aria-label",labels[lang]||labels.en);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});else apply();
 const select=document.getElementById("languageSelect");
 if(select)select.addEventListener("change",apply);
 window.addEventListener("gmc:languagechange",apply);
})();
