/* Private owner-only visitor statistics page. The database function enforces owner access too. */
(() => {
  "use strict";
  const config = window.GMC_SUPABASE_CONFIG || {};
  const message = document.getElementById("accessMessage");
  const content = document.getElementById("statsContent");
  const loginActions = document.getElementById("loginActions");
  const OWNER_EMAIL = "wwwsabbir401@gmail.com";
  const words = {
    en:{title:"Visitor Statistics",subtitle:"Private dashboard — visible only to the website owner.",checking:"Checking your account…",login:"You are not signed in. Please sign in first.",denied:"This page is private. Your account does not have permission to view it.",loading:"Loading visitor statistics…",failed:"Could not load statistics. Your session may have expired; sign in again and retry.",total:"Total visitors",today:"Today",online:"Online now",week:"Last 7 days",countries:"Historical countries (GA4, Nov 24–Dec 6)",home:"Home",back:"Back to homepage",signin:"Sign in to your account",refresh:"Refresh",signout:"Sign out",empty:"No historical country data is available."},
    bn:{title:"ভিজিটর পরিসংখ্যান",subtitle:"ব্যক্তিগত পেজ — শুধু ওয়েবসাইটের মালিক দেখতে পারবেন।",checking:"আপনার অ্যাকাউন্ট যাচাই হচ্ছে…",login:"আপনি লগইন করেননি। আগে আপনার অ্যাকাউন্টে লগইন করুন।",denied:"এই পেজটি ব্যক্তিগত। আপনার অ্যাকাউন্টে দেখার অনুমতি নেই।",loading:"ভিজিটরের তথ্য আনা হচ্ছে…",failed:"তথ্য আনা যায়নি। সেশন শেষ হয়ে থাকতে পারে। আবার লগইন করে চেষ্টা করুন।",total:"মোট ভিজিটর",today:"আজকের ভিজিটর",online:"এখন অনলাইনে",week:"গত ৭ দিন",countries:"আগের দেশভিত্তিক তথ্য (GA4, ২৪ নভেম্বর–৬ ডিসেম্বর)",home:"হোম",back:"হোম পেজে ফিরে যান",signin:"অ্যাকাউন্টে লগইন করুন",refresh:"আবার দেখুন",signout:"লগআউট",empty:"আগের দেশের কোনো তথ্য পাওয়া যায়নি।"}
  };
  const language = () => (document.documentElement.lang || "en").toLowerCase().split("-")[0];
  let client = null;
  function setText(id,key,w){const el=document.getElementById(id);if(el)el.textContent=w[key];}
  function applyLanguage(){
    const w=words[language()]||words.en;
    setText("pageTitle","title",w);setText("pageSubtitle","subtitle",w);
    setText("totalLabel","total",w);setText("todayLabel","today",w);setText("onlineLabel","online",w);setText("weekLabel","week",w);
    setText("countriesTitle","countries",w);setText("homeLink","home",w);setText("homeAction","back",w);
    setText("refreshButton","refresh",w);setText("signOutButton","signout",w);setText("loginLink","signin",w);setText("backLink","back",w);
  }
  function showMessage(text,isError=false){message.textContent=text;message.classList.toggle("error",isError);message.hidden=false;}
  function format(n){return new Intl.NumberFormat(language()==="bn"?"bn-BD":"en-US").format(Number(n)||0);}
  async function loadStats(){
    showMessage((words[language()]||words.en).loading);
    const {data:{session},error:sessionError}=await client.auth.getSession();
    if(sessionError)throw sessionError;
    if(!session?.user){
      content.hidden=true;loginActions.hidden=false;showMessage((words[language()]||words.en).login,true);return;
    }
    if((session.user.email||"").toLowerCase()!==OWNER_EMAIL){
      content.hidden=true;loginActions.hidden=true;showMessage((words[language()]||words.en).denied,true);return;
    }
    const {data,error}=await client.rpc("gmc_get_visitor_stats");
    if(error)throw error;
    const stats=data||{};
    document.getElementById("totalValue").textContent=format(stats.total);
    document.getElementById("todayValue").textContent=format(stats.today);
    document.getElementById("onlineValue").textContent=format(stats.online);
    document.getElementById("weekValue").textContent=format(stats.last7);
    const countries=stats.historicalCountries||{};
    const lines=Object.entries(countries).map(([name,count])=>name+": "+format(count));
    document.getElementById("countriesValue").textContent=lines.length?lines.join(" · "):(words[language()]||words.en).empty;
    loginActions.hidden=true;content.hidden=false;message.hidden=true;
  }
  async function signOut(){
    const {error}=await client.auth.signOut();
    if(error){showMessage(error.message,true);return;}
    content.hidden=true;loginActions.hidden=false;showMessage((words[language()]||words.en).login,true);
  }
  applyLanguage();
  if(!config.url||!config.publishableKey||!window.supabase?.createClient){
    showMessage("The account service is unavailable. Please reload later.",true);return;
  }
  client=window.supabase.createClient(config.url,config.publishableKey,{auth:{autoRefreshToken:true,persistSession:true,detectSessionInUrl:true}});
  document.getElementById("refreshButton").addEventListener("click",()=>loadStats().catch(e=>showMessage(e.message||"Could not load statistics.",true)));
  document.getElementById("signOutButton").addEventListener("click",signOut);
  client.auth.onAuthStateChange(()=>{loadStats().catch(e=>showMessage(e.message||(words[language()]||words.en).failed,true));});
  loadStats().catch(e=>showMessage(e.message||(words[language()]||words.en).failed,true));
  new MutationObserver(applyLanguage).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
