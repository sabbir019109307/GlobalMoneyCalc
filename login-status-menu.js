/* Homepage account menu: public navigation and owner-only statistics. */
(() => {
  "use strict";
  const button=document.getElementById("gmcAccountMenuButton");
  const panel=document.getElementById("gmcAccountMenu");
  const status=document.getElementById("gmcLoginStatus");
  const statsLink=document.getElementById("gmcVisitorStatsLink");
  const signOutButton=document.getElementById("gmcSignOutButton");
  const ownerHeading=panel?.querySelector(".gmc-owner-menu-heading");
  const ownerGroup=panel?.querySelector(".gmc-owner-menu-group");
  if(!button||!panel||!status)return;
  const OWNER_EMAIL="wwwsabbir401@gmail.com";
  const lang=()=> (document.documentElement.lang||"en").toLowerCase().split("-")[0];
  const labels={
    bn:{groups:["হিসাব-নিকাশ","মুদ্রার রেট","নিয়ম-কানুন ও গাইড","ওয়েবসাইট সম্পর্কে","নীতিমালা","ব্যক্তিগত অ্যাকাউন্ট","শুধু মালিকের জন্য"],checking:"লগইন অবস্থা দেখা হচ্ছে…",signed:"আপনি লগইন আছেন",out:"আপনি লগইন করেননি",home:"হোম",currency:"কারেন্সি কনভার্টার",salary:"বেতন ক্যালকুলেটর",budget:"মাসিক বাজেট",savings:"সঞ্চয় ক্যালকুলেটর",rates:"বিনিময় হার",guides:"অর্থ বিষয়ক গাইড",about:"আমাদের সম্পর্কে",contact:"যোগাযোগ",advertise:"বিজ্ঞাপন ও স্পনসর",privacy:"গোপনীয়তা নীতি",terms:"ব্যবহারের শর্ত",stats:"ভিজিটর পরিসংখ্যান",account:"আমার অ্যাকাউন্ট",signOut:"লগআউট"},
    en:{groups:["Calculators","Exchange Rates","Rules & Guides","About the Website","Policies","Personal Account","Owner Only"],checking:"Checking login status…",signed:"You are logged in",out:"You are not logged in",home:"Home",currency:"Currency Converter",salary:"Salary Calculator",budget:"Monthly Budget",savings:"Savings Calculator",rates:"Exchange Rates",guides:"Money Guides",about:"About Us",contact:"Contact Us",advertise:"Advertise & Sponsor",privacy:"Privacy Policy",terms:"Terms of Use",stats:"Visitor Statistics",account:"My Money Account",signOut:"Sign out"}
  };
  const ids={gmcHomeLink:"home",gmcCurrencyLink:"currency",gmcSalaryLink:"salary",gmcBudgetLink:"budget",gmcSavingsLink:"savings",gmcRatesLink:"rates",gmcGuidesLink:"guides",gmcAboutLink:"about",gmcContactLink:"contact",gmcAdvertiseLink:"advertise",gmcPrivacyLink:"privacy",gmcTermsLink:"terms",gmcAccountLink:"account",gmcVisitorStatsLink:"stats",gmcSignOutButton:"signOut"};
  let currentSession=null;
  function showStatus(){
    const w=labels[lang()]||labels.en;
    const user=currentSession?.user;
    status.textContent=user?w.signed+(user.email?" · "+user.email:""):w.out;
    Object.entries(ids).forEach(([id,key])=>{const el=document.getElementById(id);if(el)el.textContent=w[key];});
    const isOwner=(user?.email||"").toLowerCase()===OWNER_EMAIL;
    if(statsLink)statsLink.hidden=!isOwner;
    if(ownerGroup)ownerGroup.hidden=!isOwner;
    panel.querySelectorAll(".gmc-menu-heading:not(.gmc-owner-menu-heading)").forEach((heading,index)=>{if(w.groups?.[index]&&heading.firstChild)heading.firstChild.nodeValue=w.groups[index]+" ";});
    if(ownerHeading&&w.groups?.[6]&&ownerHeading.firstChild)ownerHeading.firstChild.nodeValue=w.groups[6]+" ";
    if(signOutButton)signOutButton.hidden=!user;
  }
  panel.querySelectorAll(".gmc-menu-heading").forEach(heading=>heading.addEventListener("click",()=>{
    const target=document.getElementById(heading.getAttribute("aria-controls"));
    if(!target)return;
    const willOpen=target.hidden;
    panel.querySelectorAll(".gmc-menu-items").forEach(items=>{items.hidden=true;});
    panel.querySelectorAll(".gmc-menu-heading").forEach(item=>{item.setAttribute("aria-expanded","false");const icon=item.querySelector("span");if(icon)icon.textContent="＋";});
    if(willOpen){target.hidden=false;heading.setAttribute("aria-expanded","true");const icon=heading.querySelector("span");if(icon)icon.textContent="−";}
  }));
  button.addEventListener("click",()=>{panel.hidden=!panel.hidden;button.setAttribute("aria-expanded",String(!panel.hidden));});
  document.addEventListener("click",event=>{if(!event.target.closest(".gmc-account-menu")){panel.hidden=true;button.setAttribute("aria-expanded","false");}});
  panel.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener("click",()=>{panel.hidden=true;button.setAttribute("aria-expanded","false");}));
  const config=window.GMC_SUPABASE_CONFIG||{};
  if(!config.url||!config.publishableKey||!window.supabase?.createClient){status.textContent=labels[lang()]?.checking||labels.en.checking;return;}
  const client=window.supabase.createClient(config.url,config.publishableKey,{auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true}});
  client.auth.getSession().then(({data,error})=>{if(error)throw error;currentSession=data.session;showStatus();}).catch(()=>{status.textContent=labels[lang()]?.checking||labels.en.checking;});
  client.auth.onAuthStateChange((_event,session)=>{currentSession=session;showStatus();});
  if(signOutButton)signOutButton.addEventListener("click",async()=>{
    signOutButton.disabled=true;
    const {error}=await client.auth.signOut();
    signOutButton.disabled=false;
    if(!error){currentSession=null;showStatus();panel.hidden=true;button.setAttribute("aria-expanded","false");}
    else status.textContent=error.message||"Sign out failed";
  });
  new MutationObserver(showStatus).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
