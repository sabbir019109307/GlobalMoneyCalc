/* Owner-only visitor statistics; anonymous visitors are counted without seeing totals. */
(() => {
  "use strict";
  const config = window.GMC_SUPABASE_CONFIG || {};
  if (!config.url || !config.publishableKey || !window.supabase?.createClient) return;

  const OWNER_EMAIL = "wwwsabbir401@gmail.com";
  const key = "gmc_visitor_id_v1";
  let visitorId;
  try {
    visitorId = localStorage.getItem(key);
    if (!visitorId) {
      visitorId = (window.crypto && crypto.randomUUID)
        ? crypto.randomUUID()
        : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
            const r = Math.random() * 16 | 0;
            return (c === "x" ? r : (r & 3 | 8)).toString(16);
          });
      localStorage.setItem(key, visitorId);
    }
  } catch (_) { return; }

  const client = window.supabase.createClient(config.url, config.publishableKey);
  const endpoint = config.url.replace(/\\/$/, "") + "/rest/v1/rpc/";
  const words = {
    en: {title:"Private visitor statistics",total:"Total visitors",today:"Today",online:"Online now",week:"Last 7 days",note:"Only the signed-in site owner can see these statistics.",countriesTitle:"Historical countries (GA4, Nov 24–Dec 6)"},
    bn: {title:"ব্যক্তিগত ভিজিটর পরিসংখ্যান",total:"মোট ভিজিটর",today:"আজকের ভিজিটর",online:"এখন অনলাইনে",week:"গত ৭ দিন",note:"শুধু ওয়েবসাইটের মালিক লগইন করলে এই পরিসংখ্যান দেখতে পারবেন।",countriesTitle:"আগের দেশভিত্তিক তথ্য (GA4, ২৪ নভেম্বর–৬ ডিসেম্বর)"}
  };
  const card = document.createElement("section");
  card.className = "gmc-visitor-card";
  card.hidden = true;
  card.setAttribute("aria-live", "polite");
  card.innerHTML = '<div class="gmc-visitor-heading"></div><div class="gmc-visitor-grid"><div><strong data-stat="total">—</strong><span data-label="total"></span></div><div><strong data-stat="today">—</strong><span data-label="today"></span></div><div><strong data-stat="online">—</strong><span data-label="online"></span></div><div><strong data-stat="last7">—</strong><span data-label="week"></span></div></div><div class="gmc-visitor-countries"></div><p class="gmc-visitor-note"></p>';
  const style = document.createElement("style");
  style.textContent = '.gmc-visitor-card{box-sizing:border-box;width:calc(100% - 28px);max-width:1100px;margin:14px auto 22px;padding:18px;background:#fff;border:1px solid #e5e9f2;border-radius:17px;box-shadow:0 8px 25px rgba(26,35,72,.06);color:#172039}.gmc-visitor-card[hidden]{display:none!important}.gmc-visitor-heading{font-weight:800;font-size:16px;margin-bottom:12px}.gmc-visitor-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.gmc-visitor-grid>div{background:#f4f6fb;border-radius:12px;padding:12px;min-width:0}.gmc-visitor-grid strong{display:block;font-size:24px;line-height:1.3;font-variant-numeric:tabular-nums}.gmc-visitor-grid span{display:block;font-size:12px;color:#65708a;margin-top:3px}.gmc-visitor-countries{margin-top:12px;padding:11px 12px;background:#f4f6fb;border-radius:12px;font-size:12px;color:#53607a}.gmc-visitor-countries strong{display:block;margin-bottom:4px;color:#172039}.gmc-visitor-note{font-size:11px;color:#65708a;margin:12px 0 0}@media(max-width:560px){.gmc-visitor-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}';
  document.head.appendChild(style);

  function updateLanguage() {
    const lang = (document.documentElement.lang || "en").toLowerCase().split("-")[0];
    const w = words[lang] || words.en;
    card.querySelector(".gmc-visitor-heading").textContent = w.title;
    card.querySelector(".gmc-visitor-note").textContent = w.note;
    card.querySelector(".gmc-visitor-countries").dataset.title = w.countriesTitle;
    card.querySelectorAll("[data-label]").forEach(node => node.textContent = w[node.dataset.label]);
  }
  const mount = () => {
    const proofs = document.querySelector(".proofs");
    const main = document.querySelector("main#main-content");
    if (!card.isConnected) {
      if (proofs) proofs.insertAdjacentElement("afterend", card);
      else if (main) main.insertAdjacentElement("beforebegin", card);
    }
    updateLanguage();
  };
  async function rpc(name, body, token) {
    const headers = {"apikey": config.publishableKey, "Content-Type":"application/json"};
    if (token) headers.Authorization = "Bearer " + token;
    const response = await fetch(endpoint + name, {
      method: "POST", headers, body: JSON.stringify(body || {})
    });
    if (!response.ok) throw new Error("Visitor statistics unavailable");
    if (response.status === 204) return null;
    return response.json();
  }
  async function refresh() {
    try {
      await rpc("gmc_record_visitor", {p_visitor_id: visitorId});
      const {data} = await client.auth.getSession();
      const user = data?.session?.user;
      const isOwner = (user?.email || "").toLowerCase() === OWNER_EMAIL;
      if (!isOwner) {
        card.hidden = true;
        return;
      }
      mount();
      const {data:statsData,error:statsError} = await client.rpc("gmc_get_visitor_stats");
      if (statsError) throw statsError;
      const stats = statsData;
      const countries = stats.historicalCountries || {};
      const countryNames = Object.keys(countries);
      card.querySelector(".gmc-visitor-countries").innerHTML = countryNames.length
        ? "<strong>" + card.querySelector(".gmc-visitor-countries").dataset.title + "</strong>" +
          countryNames.map(name => name + ": " + new Intl.NumberFormat().format(Number(countries[name] || 0))).join(" · ")
        : "";
      Object.entries({total:stats.total,today:stats.today,online:stats.online,last7:stats.last7}).forEach(([name,value]) => {
        const node = card.querySelector('[data-stat="' + name + '"]');
        if (node && Number.isFinite(Number(value))) node.textContent = new Intl.NumberFormat().format(Number(value));
      });
      card.hidden = false;
    } catch (_) {
      card.hidden = true;
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, {once:true});
  client.auth.onAuthStateChange(() => { refresh(); });
  refresh();
  window.setInterval(refresh, 60000);
  new MutationObserver(updateLanguage).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
