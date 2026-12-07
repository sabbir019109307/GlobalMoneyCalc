/* Homepage account menu: login state, private statistics, and sign-out. */
(() => {
  "use strict";
  const button = document.getElementById("gmcAccountMenuButton");
  const panel = document.getElementById("gmcAccountMenu");
  const status = document.getElementById("gmcLoginStatus");
  const statsLink = document.getElementById("gmcVisitorStatsLink");
  const signOutButton = document.getElementById("gmcSignOutButton");
  const accountLink = document.getElementById("gmcAccountLink");
  if (!button || !panel || !status) return;

  const OWNER_EMAIL = "wwwsabbir401@gmail.com";
  const lang = () => (document.documentElement.lang || "en").toLowerCase().split("-")[0];
  const labels = {
    bn: {checking:"লগইন অবস্থা দেখা হচ্ছে…", signed:"আপনি লগইন আছেন", out:"আপনি লগইন করেননি", account:"আমার অ্যাকাউন্ট", stats:"ভিজিটর পরিসংখ্যান", signOut:"লগআউট"},
    en: {checking:"Checking login status…", signed:"You are logged in", out:"You are not logged in", account:"My Money Account", stats:"Visitor Statistics", signOut:"Sign out"}
  };
  let currentSession = null;
  const showStatus = () => {
    const words = labels[lang()] || labels.en;
    const user = currentSession?.user;
    status.textContent = user ? words.signed + (user.email ? " · " + user.email : "") : words.out;
    if (accountLink) accountLink.textContent = words.account;
    if (statsLink) {
      statsLink.textContent = words.stats;
      statsLink.hidden = (user?.email || "").toLowerCase() !== OWNER_EMAIL;
    }
    if (signOutButton) signOutButton.hidden = !user;
  };
  button.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded", String(!panel.hidden));
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".gmc-account-menu")) {
      panel.hidden = true;
      button.setAttribute("aria-expanded", "false");
    }
  });
  const config = window.GMC_SUPABASE_CONFIG || {};
  if (!config.url || !config.publishableKey || !window.supabase?.createClient) {
    status.textContent = labels[lang()]?.checking || labels.en.checking;
    return;
  }
  const client = window.supabase.createClient(config.url, config.publishableKey, {
    auth: {autoRefreshToken:true, persistSession:true, detectSessionInUrl:true}
  });
  client.auth.getSession().then(({data,error}) => {
    if (error) throw error;
    currentSession = data.session;
    showStatus();
  }).catch(() => {
    status.textContent = labels[lang()]?.checking || labels.en.checking;
  });
  client.auth.onAuthStateChange((_event, session) => {
    currentSession = session;
    showStatus();
  });
  if (signOutButton) signOutButton.addEventListener("click", async () => {
    signOutButton.disabled = true;
    const {error} = await client.auth.signOut();
    signOutButton.disabled = false;
    if (!error) {
      currentSession = null;
      showStatus();
      panel.hidden = true;
      button.setAttribute("aria-expanded", "false");
    } else {
      status.textContent = error.message || "Sign out failed";
    }
  });
  new MutationObserver(showStatus).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
})();
