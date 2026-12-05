const SUPPORTED = new Set(["en","bn","ar","zh","hi","es","fr","pt","ru","ur","id","de","ja","ko","tr","vi","fa","sw","th","it"]);

export async function onRequest(context) {
  const language = context.params.lang;
  if (!SUPPORTED.has(language)) {
    if (!context.env || !context.env.ASSETS || typeof context.env.ASSETS.fetch !== "function") {
      return new Response("The static asset binding is not available.", { status: 503 });
    }
    return context.env.ASSETS.fetch(context.request);
  }
  const requestUrl = new URL(context.request.url);
  if (language === "en") {
    return Response.redirect(new URL("/", requestUrl), 308);
  }
  if (requestUrl.pathname === "/" + language) {
    return Response.redirect(new URL("/" + language + "/", requestUrl), 308);
  }
  if (!context.env || !context.env.ASSETS || typeof context.env.ASSETS.fetch !== "function") {
    return new Response("The static asset binding is not available.", { status: 503 });
  }
  const assetUrl = new URL(requestUrl);
  assetUrl.pathname = "/";
  return context.env.ASSETS.fetch(new Request(assetUrl.toString(), context.request));
}
