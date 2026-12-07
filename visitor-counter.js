/* Records anonymous visits for the private owner dashboard. Never displays statistics on public pages. */
(() => {
  "use strict";
  const config = window.GMC_SUPABASE_CONFIG || {};
  if (!config.url || !config.publishableKey || !window.supabase?.createClient) return;

  const storageKey = "gmc_visitor_id_v1";
  let visitorId;
  try {
    visitorId = localStorage.getItem(storageKey);
    if (!visitorId) {
      visitorId = window.crypto?.randomUUID
        ? window.crypto.randomUUID()
        : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
            const r = Math.random() * 16 | 0;
            return (c === "x" ? r : (r & 3 | 8)).toString(16);
          });
      localStorage.setItem(storageKey, visitorId);
    }
  } catch (_) {
    return;
  }

  const client = window.supabase.createClient(config.url, config.publishableKey);
  async function recordVisit() {
    try {
      const { error } = await client.rpc("gmc_record_visitor", {
        p_visitor_id: visitorId
      });
      if (error) console.warn("Visitor tracking unavailable:", error.message);
    } catch (error) {
      console.warn("Visitor tracking unavailable:", error);
    }
  }

  recordVisit();
  window.setInterval(recordVisit, 60000);
})();
