# GlobalMoneyCalc — Launch Checklist (বাংলা)

এই নথিতে সম্পন্ন কাজ, ফোনে হাতে-কলমে পরীক্ষা এবং যে কাজের জন্য অ্যাকাউন্ট বা মালিকের সিদ্ধান্ত প্রয়োজন—সেগুলো আলাদা রাখা হয়েছে।

## 1. রিপোজিটরিতে সম্পন্ন

- [x] ২০টি ভাষার selector; English প্রথমে, বাংলা দ্বিতীয়তে; Arabic, Urdu ও Persian-এ RTL layout
- [x] AI-ভিত্তিক অনুবাদে সর্বোচ্চ ৩টি batch একসঙ্গে চলে; ভাষা বদলালে আগের অনুরোধ বাতিল হয় এবং browser cache পুনরায় ব্যবহৃত হয়
- [x] সব ১৬টি HTML পেজে একই নতুন translation script cache version v15 ব্যবহার করা হয়
- [x] ১৬টি public/account পেজে একই ভাষা পছন্দ সংরক্ষণ ও selector sync
- [x] Supabase `profiles.preferred_language`-এর check constraint ২০টি ভাষা গ্রহণ করে; পুরোনো ভাষার মান অক্ষত রাখা হয়েছে
- [x] নতুন ১০টি ভাষার জন্য Cloudflare Workers AI on-demand translation code, browser cache, privacy exclusions ও full-page English fallback যুক্ত
- [x] Cloudflare Pages Production environment-এ Workers AI binding `AI` যুক্ত; translation endpoint আগে `aiBindingReady:true` দিয়ে binding নিশ্চিত করেছে। অতিরিক্ত ১০টি ভাষার AI অনুবাদ কোড আছে; ২০টি ভাষা হাতে পরীক্ষা বাকি। সর্বশেষ GitHub checks/build সফল, তবে GitHub Pages job Cloudflare Pages-এর Production deployment নয়—সর্বশেষ `pages.dev` release Cloudflare Dashboard-এ আলাদা করে নিশ্চিত করতে হবে।
- [x] মুদ্রা কনভার্টার, বেতন, বাজেট ও সঞ্চয় ক্যালকুলেটর
- [x] হোমপেজ কনভার্টারে ৫৮টি বাছাই করা মুদ্রা
- [x] ExchangeRate.dev-এর USD-ভিত্তিক ইন্ডিকেটিভ রেট; ফ্রি/keyless feed ১৫ মিনিট বিলম্বিত
- [x] নিজের bank/exchange rate লিখে হিসাব করার বিকল্প
- [x] browser cache, stale-rate warning এবং manual fallback
- [x] ছবির আদলে রঙিন বার-চার্ট ও লাল তীরসহ currency-rates.html
- [x] API-তে পাওয়া মুদ্রা থেকে base currency নির্বাচন, প্রথম ৮টি বার এবং সব রেটের searchable table
- [x] একবার USD-ভিত্তিক ডেটা এনে browser-এ সব currency pair হিসাব; base বদলালে নতুন API request লাগে না
- [x] হোমপেজ ও চার্ট খোলা থাকলে প্রতি ১৫ মিনিট পর নতুন রেট আনার চেষ্টা করে
- [x] হোমপেজ ও চার্ট একই browser cache ভাগ করে, তাই পেজ বদলালে অপ্রয়োজনীয় duplicate API call কমে
- [x] রেট পর্যবেক্ষণের সময়, market session এবং provider attribution link
- [x] Rate methodology, Guides, Privacy Policy, Terms, Advertise এবং ১০ ভাষার 404 পেজ
- [x] পাঁচটি প্রধান guide article-এ মৌলিক ব্যবহারিক নির্দেশনা, worked example, limitations ও FAQ; Article structured data-তে dateModified এবং sitemap lastmod ৫ ডিসেম্বর ২০২৬
- [x] সব public page-এ ২০ ভাষার selector, পছন্দ সংরক্ষণ ও RTL support
- [x] account.html-এ Supabase email Auth এবং cloud personal finance dashboard
- [x] প্রতিটি পেজের একেবারে উপরে চলমান স্থানীয় তারিখ/সময়; নিচে SABBIR AHMED TAHIR credit
- [x] robots.txt, sitemap.xml (currency-rates page-সহ), favicon
- [x] GA4 Measurement ID সেট করা আছে; visitor অনুমতি দিলে তবেই Analytics লোড হয়
- [x] GA4 চালু হলে Allow/Reject consent banner; Reject করলে Google tag লোড হয় না
- [x] Analytics consent, Reject ও preference text ২০টি ভাষায়; সব ১৬টি HTML পেজে `analytics.js?v=3` ব্যবহার এবং CI regression check আছে
- [x] Privacy Policy পেজে analytics preference পরিবর্তনের ব্যবস্থা
- [x] GitHub Actions-এ প্রয়োজনীয় পেজ, local links, metadata, JavaScript syntax ও sitemap validation
- [x] CI-তে currency conversion, salary, monthly budget ও savings-এর নমুনা অঙ্কের smoke test এবং input validation guard পরীক্ষা
- [x] নতুন account signup ও password reset-এ কমপক্ষে ১২ অক্ষর, বড়/ছোট হাতের অক্ষর, সংখ্যা ও allowed symbol বাধ্যতামূলক; পুরোনো account login নিয়ম অপরিবর্তিত
- [x] এই strong-password guidance ২০টি ভাষায় অনুবাদ ও CI দিয়ে যাচাই

## 2. প্রকাশনা

মূল ওয়েবসাইট:
https://globalmoneycalc.pages.dev/

মুদ্রার চার্ট:
https://globalmoneycalc.pages.dev/currency-rates.html

ব্যক্তিগত অ্যাকাউন্ট:
https://globalmoneycalc.pages.dev/account.html

GitHub Actions-এর Site quality checks সর্বশেষ commit-এ সফল হয়েছে। তবে GitHub Pages-এর build এবং Cloudflare Pages production deployment আলাদা বিষয়। `pages.dev` ঠিকানায় পরিবর্তন live হয়েছে কি না Cloudflare Pages Dashboard-এ Production deployment দেখে নিশ্চিত করুন:
https://github.com/sabbir019109307/GlobalMoneyCalc/actions

ফোনে পেজ পুরোনো দেখালে Chrome Incognito tab খুলুন অথবা সাইটের cache/site data পরিষ্কার করে reload করুন।

## 3. মুদ্রার রেটের নিয়ম

- Free/keyless feed ১৫ মিনিট বিলম্বিত; এটি প্রতি সেকেন্ডের live bank FX quote নয়।
- ExchangeRate.dev API ১৪৪টি মুদ্রা সমর্থন করে; API-তে না থাকা মুদ্রা চার্টে দেখানো যাবে না।
- Free plan: ৫,০০০ request/মাস ও ১০ request/মিনিট। Keyless caller: প্রতি IP-তে ১০ request/মিনিট এবং ১০০ request/ঘণ্টা।
- Free-plan data দেখানো প্রতিটি পেজ/স্ক্রিনে দৃশ্যমান Rates by Exchangerate.dev link থাকতে হবে।
- Raw বা derived rate data অন্য API, SDK, feed, file export বা dataset হিসেবে পুনর্বিতরণ করা যাবে না। এই সাইটে rate-data download নেই।
- রেট indicative; ব্যাংক, cash exchange, card বা remittance provider-এর buy/sell rate ও fee আলাদা হতে পারে।

Provider-এর বর্তমান নির্দেশিকা:
- API docs: https://exchangerate.dev/docs
- Latest endpoint: https://exchangerate.dev/docs/endpoints/latest
- Free limits: https://exchangerate.dev/free-plan-limits
- Pricing: https://exchangerate.dev/pricing
- Terms: https://exchangerate.dev/terms

## 4. ফোনে end-to-end পরীক্ষা বাকি

Production Workers AI binding `AI` ইতিমধ্যে যুক্ত এবং সর্বশেষ Production deployment সফল। Preview environment-এ আলাদা test চালালে সেখানেও `AI` binding যোগ করতে হবে। সেটআপের বিস্তারিত: [Cloudflare AI অনুবাদ সেটআপ গাইড](CLOUDFLARE-AI-TRANSLATION-SETUP-BN.md)।


- [ ] ২০টি ভাষার selector সব পেজে ব্যবহার করে দেখুন; Arabic, Urdu ও Persian-এ RTL layout যাচাই করুন। নতুন ১০টি ভাষার AI অনুবাদে গুরুত্বপূর্ণ page content পরীক্ষা করুন।
- [ ] KWD→BDT, USD→BDT, USD→EUR এবং USD→INR রূপান্তর পরীক্ষা করুন।
- [ ] Manual provider rate দিয়ে conversion পরীক্ষা করুন।
- [ ] চার্টে KWD, USD, EUR ও BDT base বেছে দেখুন; search-এ BDT, Euro, Rupee লিখে দেখুন।
- [ ] Salary, budget ও savings calculator-এ খালি, শূন্য ও অস্বাভাবিক input দিয়ে পরীক্ষা করুন।
- [ ] 360px-প্রস্থ ফোনে লেখা কাটা বা অপ্রয়োজনীয় horizontal scroll হচ্ছে কি না দেখুন।
- [ ] Privacy, Terms, Guides, Rates, Currency Rates, Advertise ও My Account পেজ খুলে দেখুন।
- [x] Supabase Auth Site URL এবং দুইটি Redirect URL (`account.html` ও `account.html?reset=1`) আগেই configured; এখন email confirmation ও password reset end-to-end test বাকি।
- [ ] নিজের একটি পরীক্ষামূলক ইমেইল দিয়ে account তৈরি করুন; confirmation email খুলে verify করে login করুন।
- [ ] Profile name, currency ও language পরিবর্তন করে Save করুন; refresh ও অন্য পেজে গিয়ে language পছন্দ থাকে কি না দেখুন।
- [ ] একটি income, একটি expense, একটি debt (partial payment-সহ) ও একটি monthly budget যোগ/সম্পাদনা/মুছে পরীক্ষা করুন।
- [ ] Forgot password দিয়ে reset email এবং নতুন password দিয়ে login পরীক্ষা করুন।

## 5. বিজ্ঞাপন ও sponsor — অ্যাকাউন্ট মালিকের কাজ বাকি

- [x] Google AdSense loader script publisher `pub-3067558202989023`-সহ সাইটের পেজে যুক্ত; `ads.txt` publisher record-ও আছে। কোড থাকা মানেই অনুমোদন বা বিজ্ঞাপন পরিবেশন শুরু নয়; বর্তমান status AdSense Dashboard-এ যাচাই করতে হবে।
- [x] AdSense আবেদন ২৯ নভেম্বর ২০২৬-এ review-তে জমা দেওয়া হয়েছিল; ৪ ডিসেম্বর ২০২৬-এ Google-এর “Action needed” ইমেইল এসেছে। ইমেইলে নির্দিষ্ট কারণ নেই—Dashboard-এর Review your application অংশে সুনির্দিষ্ট সংশোধন দেখতে হবে।
- [x] `globalmoneycalc.pages.dev`-এর AdSense URL eligibility যাচাই: Google সাধারণত host-partner subdomain ছাড়াও Public Suffix List-এ থাকা প্ল্যাটফর্ম suffix-এর subdomain গ্রহণ করে। `pages.dev` Public Suffix List-এ আছে, তাই শুধু `.com` ডোমেইন না থাকার কারণে এই সাইটকে অযোগ্য বলা যাবে না। Google-এর চূড়ান্ত site review ও approval এখনও প্রয়োজন। সূত্র: https://support.google.com/adsense/answer/2784438 এবং https://publicsuffix.org/list/
- [ ] AdSense Dashboard → Sites / Review your application-এ GlobalMoneyCalc-এর `Needs attention` নির্দেশনা খুলে সুনির্দিষ্ট সংশোধন সম্পন্ন করুন। `Ready` না হওয়া পর্যন্ত বিজ্ঞাপন চলছে ধরে নেবেন না: https://adsense.google.com/adsense/
- [ ] Google-এর review শেষ করে AdSense status `Ready` হওয়া বাকি; code বা `ads.txt` থাকা মানেই approval নয়: https://support.google.com/adsense/answer/12169212
- [x] About Us (`about.html`) ও Contact Us (`contact.html`) পেজ তৈরি এবং হোমপেজের footer-এ লিংক যোগ করা হয়েছে।
- [x] Sponsor যোগাযোগের জন্য `globalmoneycalc@gmail.com` এবং mailto inquiry form আছে; form ইমেইল অ্যাপ খোলে, visitor-কে Send চাপতে হয়; ওয়েবসাইটে বার্তা সংরক্ষণ হয় না।
- [x] প্রথম দফার publisher/partnership outreach ইমেইল পাঠানো হয়েছে; উত্তর, eligibility ও advertiser approval এখনো অপেক্ষমাণ।
- [ ] Awin জানিয়েছে Bangladesh/Kuwait-এর local programme নেই, তবে ROW (Rest of World) global advertiser programme-এ আবেদন করা যায়; Primary Region নিজের প্রধান audience/activity অনুযায়ী সঠিকভাবে বেছে নিতে হবে।
- [ ] TradeDoubler site verification এবং CJ publisher account/email confirmation-এর চূড়ান্ত অবস্থা নিজ নিজ dashboard-এ যাচাই করুন; স্বয়ংক্রিয় ইমেইল বা account-change notice approval-এর প্রমাণ নয়।
- [ ] বাস্তব analytics ছাড়া visitor, traffic বা earnings-এর সংখ্যা sponsor-কে জানাবেন না।

## 6. Privacy ও security

- [x] Cloudflare Pages `_headers`-এ clickjacking protection, HSTS, camera/microphone/geolocation/payment restriction; account page noindex/no-store
- [x] AdSense loader শুধু ৫টি বিস্তারিত সম্পাদকীয় গাইড পেজে রাখা হয়েছে; ক্যালকুলেটর-শুধু হোমপেজ, চার্ট, গাইড-সূচি, ব্যক্তিগত অ্যাকাউন্ট ও নীতিমালা পেজে নেই। Google অনুমোদন না দেওয়া পর্যন্ত বিজ্ঞাপন পরিবেশন নিশ্চিত নয়। GA4 consent flow শুধু Google Analytics নিয়ন্ত্রণ করে; এটি AdSense-এর জন্য Google-certified CMP নয়।
- [x] Public calculator input ও save করা calculation browser local storage-এ থাকে; exchange-rate API-তে টাকার পরিমাণ পাঠানো হয় না।
- [x] অ্যাকাউন্টে ব্যবহারকারী ইচ্ছাকৃতভাবে যে profile, income/expense, debt ও budget রেকর্ড save করেন তা Supabase-এ সংরক্ষিত হয়; Privacy Policy-তে জানানো হয়েছে।
- [x] পাঁচটি ব্যক্তিগত finance table-এই RLS চালু; প্রত্যেক authenticated user শুধু নিজের রেকর্ডে প্রবেশ করতে পারে।
- [x] anon role থেকে ব্যক্তিগত টেবিলের access revoke করা; authenticated role-এ প্রয়োজনীয় CRUD grant আছে।
- [x] `postgres` role থেকে ভবিষ্যতে `public` schema-তে তৈরি table/function/sequence-এর automatic API grants বন্ধ; নতুন migration-এ প্রয়োজনীয় GRANT ও RLS স্পষ্টভাবে দিতে হবে।
- [ ] `supabase_admin` creator role-এর default privilege আলাদা; এই সংযোগে role membership না থাকায় তা পরিবর্তন করা যায়নি। ওই role দিয়ে নতুন public object তৈরির আগে owner-level permission দিয়ে আলাদা যাচাই প্রয়োজন।
- [x] Supabase Auth password পরিচালনা করে; public source-এ service_role/secret key নেই।
- [x] API key বা private secret public JavaScript-এ রাখা হয়নি।
- [ ] Supabase Auth leaked-password protection বন্ধ। এই project Free plan-এ; Supabase-এর বর্তমান নিয়মে HaveIBeenPwned password checking শুধু Pro ও তার উপরের plan-এ পাওয়া যায়। তাই upgrade ছাড়া এই warning দূর করা যাবে না। Free plan-এ Auth → Sign In / Providers → Email থেকে server-side minimum password length কমপক্ষে 12 এবং uppercase, lowercase, digit ও allowed symbol requirement সেট করুন। ওয়েবসাইটের signup ও password-reset form-এও 12-character strong-password validation যুক্ত আছে; client-side validation একা server-side setting-এর বিকল্প নয়। Docs: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection
- [x] GA4 consent flow ও Privacy Policy disclosure প্রস্তুত; Measurement ID configured এবং visitor consent ছাড়া Analytics চালু হয় না।
- [x] Google Analytics Property/Web stream তৈরি এবং Measurement ID `G-EG7C8SGNNW` যুক্ত আছে; Realtime test বাকি।
- [x] Google Search Console ownership verified এবং `sitemap.xml` জমা দেওয়া হয়েছে; নতুন guide page indexing request বাকি।
- [x] Supabase Site URL এবং Redirect URL configuration করা আছে; email confirmation/password reset-এর বাস্তব পরীক্ষা এখনো বাকি।
- [ ] ভবিষ্যতে rate provider API key লাগলে browser JavaScript-এ নয়—server-side proxy/secret manager দরকার।

## 7. মালিকের সিদ্ধান্ত ছাড়া করা হয়নি

- Custom domain কেনা বা DNS পরিবর্তন (মালিকের সিদ্ধান্ত)
- AdSense dashboard-এর ৪ ডিসেম্বরের action-needed নির্দেশনা সংশোধন এবং `Ready` approval-এর জন্য Google-এর সিদ্ধান্ত অপেক্ষা; own domain কেনা মালিকের সিদ্ধান্ত
- নিজের ইমেইলে end-to-end sign-up, confirmation, password reset এবং custom SMTP test
- Awin-এ ROW advertiser-এ আবেদন, TradeDoubler/CJ account status যাচাই, sponsor replies follow-up এবং কোনো rate/price বা contract গ্রহণের আগে নিজে অনুমোদন
- GA4 Realtime test করা এবং পাঁচটি আপডেট হওয়া guide page-এর indexing request করা

এসবের জন্য আপনার নিজের account, অনুমোদন বা সিদ্ধান্ত প্রয়োজন।



## 8. Analytics ও Search Console সেটআপ
বাংলা নির্দেশনা: [ANALYTICS-SETUP-BN.md](ANALYTICS-SETUP-BN.md)। GA4 Measurement ID যুক্ত এবং Search Console ownership verified; GA4 Realtime test visit ও নতুন guide পেজের indexing request বাকি।

## 9. Supabase Account — শেষ owner setup

কোড ও ডাটাবেসের সংযোগ তৈরি করা হয়েছে। Saved calculations cloud sync, account dashboard display এবং per-user RLS policy যোগ করা হয়েছে। Supabase Auth-এর Site URL ও Redirect URL ইতিমধ্যে configured; এখন custom SMTP এবং email confirmation/password recovery-এর end-to-end পরীক্ষা বাকি.

Site URL হিসেবে `https://globalmoneycalc.pages.dev/` এবং Redirect URLs হিসেবে `https://globalmoneycalc.pages.dev/account.html` ও `https://globalmoneycalc.pages.dev/account.html?reset=1` আগেই যোগ করা হয়েছে। [Supabase URL Configuration খুলুন](https://supabase.com/dashboard/project/zppdlookfubyhezgwrjf/auth/url-configuration) — প্রয়োজন হলে বর্তমান মান দেখে নিন.

তারপর ওয়েবসাইটের **My account** পেজে গিয়ে নিজের ইমেইল দিয়ে account তৈরি করুন। Confirmation email এলে সেটি খুলে verify করুন, তারপর login করুন। প্রথমবার login হলে আপনার profile তৈরি হবে।

**সবার জন্য account registration চালু করার আগে Custom SMTP লাগবে।** Supabase-এর built-in hosted email service শুধু আপনার Supabase organization/project-এর team member email address-এ ইমেইল পাঠায়; বাইরের সাধারণ visitor-দের ঠিকানায় পাঠায় না। বর্তমান default sender পুরো project-এ ঘণ্টায় মাত্র ২টি email পাঠায়। Supabase Dashboard → **Authentication → SMTP Settings**-এ নিজের SMTP provider যুক্ত করুন: [SMTP সেটিংস খুলুন](https://supabase.com/dashboard/project/zppdlookfubyhezgwrjf/auth/smtp)। SMTP সেট না করা পর্যন্ত শুধু team member-এর email দিয়ে signup/confirmation test করা যাবে। Confirm email বন্ধ করে এই সীমা পাশ কাটাবেন না।

নিরাপত্তা পরীক্ষার জন্য আলাদা browser/incognito profile দিয়ে অন্য account তৈরি করে নিশ্চিত করুন যে এক account অন্য account-এর transaction/debt/budget দেখতে পারে না। কোনো service-role বা secret key ওয়েবসাইটে দেবেন না।

Supabase URL configuration guide: https://supabase.com/docs/guides/auth/redirect-urls
Supabase Custom SMTP guide: https://supabase.com/docs/guides/auth/auth-smtp

## 10. Supabase database migrations

Supabase-এ প্রয়োগ করা migration SQL GitHub-এও রাখা হয়েছে:
- `supabase/migrations/20261123123321_harden_future_public_default_privileges.sql`
- `supabase/migrations/20261123123354_fully_restrict_future_public_tables_and_sequences.sql`

এগুলো শুধু ভবিষ্যতে `postgres` role দ্বারা তৈরি `public` objects-এর default grants পরিবর্তন করে; বর্তমান পাঁচটি finance table-এর grants, RLS policy বা data পরিবর্তন করে না। অন্য creator role দিয়ে public table তৈরি হলে তার default privilege আলাদাভাবে যাচাই করতে হবে।

### সর্বশেষ Supabase security audit — ১২ ডিসেম্বর ২০২৬

- [x] সরাসরি SQL audit-এ public schema-র পাঁচটি টেবিল—`profiles`, `money_transactions`, `debts`, `monthly_budgets`, `saved_calculations`—সবগুলোতে RLS enabled এবং authenticated ownership policy পাওয়া গেছে।
- [x] ব্যক্তিগত টেবিলগুলোতে anonymous role-এর access নেই; authenticated policy-গুলো `auth.uid()` দিয়ে row ownership যাচাই করে।
- [x] Visitor counter-এর private schema-র `visitor_baseline` ও `visitor_sessions` টেবিলে RLS আছে এবং Data API-তে সরাসরি policy দেওয়া হয়নি; access প্রয়োজনীয় privileged RPC-এর মাধ্যমে।
- [x] `gmc_get_visitor_stats()`-এ owner email allowlist check আছে; এটি public visitor counter-এর data কেবল অনুমোদিত site owner-কে দেয়।
- [x] Security Advisor-এর SECURITY DEFINER সতর্কতাগুলো পর্যালোচনা করা হয়েছে। `gmc_record_visitor(uuid)` anonymous visitor heartbeat গ্রহণ করার জন্য SECURITY DEFINER এবং public RPC হিসেবে রাখা হয়েছে—এটি public site visitor counter-এর ইচ্ছাকৃত design; এটি ব্যক্তিগত finance table-এ access দেয় না। `gmc_get_visitor_stats()` authenticated role-এর জন্য owner-email check-সহ রাখা হয়েছে। এই function-গুলো সরিয়ে বা SECURITY INVOKER করলে visitor counter ভেঙে যেতে পারে; পরিবর্তনের আগে আলাদা staging test প্রয়োজন।
- [ ] Private visitor table-এ RLS enabled কিন্তু policy নেই—Advisor-এর info finding; এই design-এ সরাসরি client access অনুমোদিত নয়। এটি warning হিসেবে নথিভুক্ত, public finance data exposure নয়।
- [ ] Leaked-password protection warning বর্তমান Free plan-এ feature availability-র কারণে; Supabase docs অনুযায়ী Pro plan বা তার উপরে পাওয়া যায়। Server-side password length/character requirements Dashboard-এ মালিককে নিশ্চিত করতে হবে।

Supabase Advisor-এর বর্তমান ফলাফল: SECURITY DEFINER function-সংক্রান্ত ২ ধরনের warning এবং leaked-password protection warning; private visitor tables-এর RLS-no-policy info finding। Finance table ownership policies audit-এ সঠিক পাওয়া গেছে। Docs: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection

## 11. এখনো হাতে পরীক্ষা প্রয়োজন

- [ ] ইমেইল confirmation link account.html-এ ফেরে কি না
- [ ] Login, logout, password reset পরীক্ষা
- [ ] Income, expense, debt, partial payment এবং budget save/edit/delete পরীক্ষা
- [ ] একই account অন্য browser/device-এ login করলে একই data দেখা যায় কি না
- [ ] আলাদা account দিয়ে অন্যের তথ্য দেখা যায় না—RLS isolation পরীক্ষা
- [ ] ২০ ভাষায় account form ও password guidance পরীক্ষা করুন; Arabic, Urdu ও Persian RTL layout যাচাই করুন।
