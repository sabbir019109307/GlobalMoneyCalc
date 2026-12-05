/* Page-keyed guide translations with the site-wide translation fallback. */
(() => {
 "use strict";
 const data={...(window.GMC_GUIDE_BASE_WORDS||{})};
 Object.entries((window.GMC_PAGE_WORDS||{}).guides||{}).forEach(([code,words])=>{
  data[code]={...(data[code]||{}),...words};
 });
 const select=document.getElementById("languageSelect");
 const supported=["en","bn","ar","zh","hi","es","fr","pt","ru","ur","id","de","ja","ko","tr","vi","fa","sw","th","it"];
 let lang=(()=>{try{const saved=localStorage.getItem("gmc_language");return supported.includes(saved)?saved:"en";}catch{return "en";}})();
 function apply(next,save=true){
  if(supported.includes(next))lang=next;
  const words=data[lang]||data.en||{};
  document.documentElement.lang=lang;
  document.documentElement.dir=["ar","ur","fa"].includes(lang)?"rtl":"ltr";
  document.querySelectorAll("[data-guide-word]").forEach(node=>{
   const key=node.getAttribute("data-guide-word");
   if(words[key]!==undefined)node.innerHTML=words[key];
  });
  if(select){select.value=lang;select.setAttribute("aria-label",({en:"English",bn:"বাংলা",ar:"العربية",zh:"中文",hi:"हिन्दी",es:"Español",fr:"Français",pt:"Português",ru:"Русский",ur:"اردو",id:"Bahasa Indonesia",de:"Deutsch",ja:"日本語",ko:"한국어",tr:"Türkçe",vi:"Tiếng Việt",fa:"فارسی",sw:"Kiswahili",th:"ไทย",it:"Italiano"})[lang]||"Choose language");}
  const titleKey=document.body.getAttribute("data-guide-title-key");
  if(titleKey&&words[titleKey]&&!window.GMC_ROUTE_PAGE_TITLE)document.title=words[titleKey]+" | GlobalMoneyCalc";
  if(save){try{localStorage.setItem("gmc_language",lang);}catch{}}
 }
 if(select)select.addEventListener("change",()=>apply(select.value));
 window.addEventListener("gmc:languagechange",event=>{
  const code=event.detail&&event.detail.language;
  if(supported.includes(code))apply(code,true);
 });
 apply(lang,false);
})();
