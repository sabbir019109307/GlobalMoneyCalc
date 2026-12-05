const SUPPORTED = new Set(["en","bn","ar","zh","hi","es","fr","pt","ru","ur","id","de","ja","ko","tr","vi","fa","sw","th","it"]);

function sourcePath(parts) {
  const value = Array.isArray(parts) ? parts.join("/") : (parts || "");
  if (!value || value === "index.html" || value === "index") return "/";
  let path = "/" + value.replace(/^\/+/, "");
  if (path.endsWith("/index.html")) path = path.slice(0, -11) || "/";
  if (path.endsWith(".html")) path = path.slice(0, -5);
  return path || "/";
}

export async function onRequest(context) {
  const language = context.params.lang;
  if (!SUPPORTED.has(language)) {
    if (!context.env || !context.env.ASSETS || typeof context.env.ASSETS.fetch !== "function") {
      return new Response("The static asset binding is not available.", { status: 503 });
    }
    return context.env.ASSETS.fetch(context.request);
  }
  const requestUrl = new URL(context.request.url);
  const path = sourcePath(context.params.path);
  if (language === "en") {
    return Response.redirect(new URL(path, requestUrl.origin), 308);
  }
  if (!context.env || !context.env.ASSETS || typeof context.env.ASSETS.fetch !== "function") {
    return new Response("The static asset binding is not available.", { status: 503 });
  }
  const assetUrl = new URL(requestUrl);
  assetUrl.pathname = path;
  return context.env.ASSETS.fetch(new Request(assetUrl.toString(), context.request));
}
