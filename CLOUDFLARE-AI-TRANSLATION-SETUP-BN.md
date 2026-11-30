# GlobalMoneyCalc: Cloudflare AI Translation Setup

GlobalMoneyCalc now has a 20-language selector. The existing reviewed dictionaries cover English, Bengali, Arabic, Chinese, Hindi, Spanish, French, Portuguese, Russian and Indonesian. Urdu, German, Japanese, Korean, Turkish, Vietnamese, Persian, Swahili, Thai and Italian use Meta's M2M100 translation model through a Cloudflare Pages Function.

## One-time Cloudflare setup

The code is already in the GitHub repository. Cloudflare must be given the Workers AI binding before the extra ten languages can translate.

1. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Open **Workers & Pages** and select the **globalmoneycalc** Pages project.
3. Open **Settings** for the project.
4. Select the **Production** environment.
5. Open **Bindings** → **Add** → **Workers AI**.
6. Set the **Variable name** to exactly **AI**.
7. Save, then redeploy the Pages project. You may add the same binding to **Preview** separately if you also test preview deployments.

Cloudflare's official setup instructions: https://developers.cloudflare.com/pages/functions/bindings/
Workers AI model details: https://developers.cloudflare.com/workers-ai/models/m2m100-1.2b/

## Languages

English, Bengali, Arabic, Chinese, Hindi, Spanish, French, Portuguese, Russian, Urdu, Indonesian, German, Japanese, Korean, Turkish, Vietnamese, Persian, Swahili, Thai, and Italian.

The order in the language menu begins with English, then Bengali.

## Free-use limit and translation note

Cloudflare Workers AI includes 10,000 Neurons per day on the Free plan. The daily allowance resets at 00:00 UTC. When the free limit is exceeded, further translation requests can fail until the allowance resets. This project does not add a paid API key or billing secret.

Pricing details: https://developers.cloudflare.com/workers-ai/platform/pricing/

The ten AI languages (Urdu, German, Japanese, Korean, Turkish, Vietnamese, Persian, Swahili, Thai and Italian) are machine-translated on demand and cached in each visitor's browser. This is not a substitute for professional review. The page displays an English-version notice for those languages, especially for financial, privacy, and legal information. If a translation request fails, the translator restores the whole page to English rather than leaving a half-translated page.

## Endpoint

The Pages Function is at `functions/api/translate.js` and is called at `/api/translate`. The browser integration is `sitewide-translation.js`.
