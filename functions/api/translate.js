const TARGETS = {
  bn: "bengali", ar: "arabic", zh: "chinese", hi: "hindi", es: "spanish",
  fr: "french", pt: "portuguese", ru: "russian", ur: "urdu", id: "indonesian",
  de: "german", ja: "japanese", ko: "korean", tr: "turkish", vi: "vietnamese",
  fa: "persian", sw: "swahili", th: "thai", it: "italian"
};
const MODEL = "@cf/meta/m2m100-1.2b";
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_IP = 30;
const requestsByIp = new Map();

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });
}

function rateLimited(ip) {
  const now = Date.now();
  if (requestsByIp.size > 2000) {
    for (const [key, value] of requestsByIp) {
      if (now - value.start >= WINDOW_MS) requestsByIp.delete(key);
    }
    while (requestsByIp.size > 5000) {
      const oldest = requestsByIp.keys().next().value;
      if (oldest === undefined) break;
      requestsByIp.delete(oldest);
    }
  }
  const current = requestsByIp.get(ip);
  if (!current || now - current.start >= WINDOW_MS) {
    requestsByIp.set(ip, { start: now, count: 1 });
    return false;
  }
  current.count += 1;
  return current.count > MAX_REQUESTS_PER_IP;
}

function translatedText(result) {
  if (typeof result === "string") return result;
  if (!result || typeof result !== "object") return "";
  return result.translated_text || result.translation || result.output_text || result.text || "";
}

export async function onRequestPost({ request, env }) {
  if (!env.AI || typeof env.AI.run !== "function") {
    return json({ error: "Translation service is not enabled. Add a Workers AI binding named AI to this Pages project." }, 503);
  }

  const declaredLength = Number(request.headers.get("Content-Length") || 0);
  if (declaredLength > 16_000) return json({ error: "Translation request is too large." }, 413);

  const requestOrigin = request.headers.get("Origin");
  const requestSite = request.headers.get("Sec-Fetch-Site");
  let sameOrigin = false;
  try { sameOrigin = !!requestOrigin && new URL(requestOrigin).origin === new URL(request.url).origin; }
  catch (_) {}
  if (!sameOrigin || requestSite === "cross-site") {
    return json({ error: "Translation requests must come from the GlobalMoneyCalc website." }, 403);
  }

  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  if (rateLimited(ip)) return json({ error: "Too many translation requests. Please try again shortly." }, 429);

  let body;
  try { body = await request.json(); }
  catch { return json({ error: "Invalid JSON request." }, 400); }

  const target = body && body.target;
  const texts = body && body.texts;
  if (!Object.prototype.hasOwnProperty.call(TARGETS, target)) {
    return json({ error: "Unsupported target language." }, 400);
  }
  if (!Array.isArray(texts) || texts.length < 1 || texts.length > 30) {
    return json({ error: "Send between 1 and 30 text items per request." }, 400);
  }
  if (texts.some(value => typeof value !== "string" || !value.trim() || value.length > 2000)) {
    return json({ error: "Each text item must be non-empty and no longer than 2000 characters." }, 400);
  }
  const totalChars = texts.reduce((sum, value) => sum + value.length, 0);
  if (totalChars > 2400) return json({ error: "Text batch is too large." }, 413);

  const separator = "\n⟪GMCSEG⟫\n";
  const markerTexts = texts.map((value, index) => "⟪GMC" + index + "⟫" + value);
  const combined = markerTexts.join(separator);

  try {
    const result = await env.AI.run(MODEL, {
      text: combined,
      source_lang: "english",
      target_lang: TARGETS[target]
    });
    const output = translatedText(result);
    if (!output) throw new Error("The translation model returned an empty result.");

    const markers = texts.map((_, index) => "⟪GMC" + index + "⟫");
    let parts = output.split(separator).map(part => part.trim());
    if (parts.length === texts.length && parts.every((part, index) => part.startsWith(markers[index]))) {
      parts = parts.map((part, index) => part.slice(markers[index].length).trim());
      if (parts.every(Boolean)) return json({ translations: parts });
    }

    // If the model changes the separators, translate each short item separately.
    const individual = await Promise.all(texts.map(async text => {
      const one = await env.AI.run(MODEL, {
        text,
        source_lang: "english",
        target_lang: TARGETS[target]
      });
      return translatedText(one);
    }));
    if (individual.some(value => typeof value !== "string" || !value.trim())) {
      throw new Error("The translation model could not translate every item.");
    }
    return json({ translations: individual.map(value => value.trim()) });
  } catch (error) {
    return json({ error: error && error.message ? error.message : "Translation failed." }, 502);
  }
}

export async function onRequestGet({ env }) {
  const bindingReady = !!(env && env.AI && typeof env.AI.run === "function");
  return json({
    service: "GlobalMoneyCalc translation",
    languages: Object.keys(TARGETS),
    aiBindingReady: bindingReady,
    status: bindingReady ? "Workers AI is connected." : "Add a Workers AI binding named AI in the Production environment."
  }, 200);
}
