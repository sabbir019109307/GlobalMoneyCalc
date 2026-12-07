(function(){
  const select=document.getElementById("countryCurrency");
  const result=document.getElementById("countryDollarResult");
  const status=document.getElementById("countryDollarStatus");
  if(!select||!result||!status)return;
  const countryCurrency={KW:"KWD",BD:"BDT",SA:"SAR",AE:"AED",IN:"INR",PK:"PKR",PH:"PHP",GB:"GBP",US:"USD",CA:"CAD",AU:"AUD",JP:"JPY",CN:"CNY",MY:"MYR",SG:"SGD",QA:"QAR",OM:"OMR",BH:"BHD",TR:"TRY",ZA:"ZAR",NG:"NGN",KE:"KES",VN:"VND",TH:"THB",ID:"IDR",CH:"CHF",NZ:"NZD",LK:"LKR",NP:"NPR",DE:"EUR",FR:"EUR",IT:"EUR",ES:"EUR",NL:"EUR",BE:"EUR",PT:"EUR",IE:"EUR",AT:"EUR",FI:"EUR",GR:"EUR"};
  let rates=null,updated=null;
  const labels={KWD:"Kuwaiti dinar",BDT:"Bangladeshi taka",SAR:"Saudi riyal",AED:"UAE dirham",INR:"Indian rupee",PKR:"Pakistani rupee",PHP:"Philippine peso",EUR:"Euro",GBP:"Pound sterling",USD:"US dollar",CAD:"Canadian dollar",AUD:"Australian dollar",JPY:"Japanese yen",CNY:"Chinese yuan",MYR:"Malaysian ringgit",SGD:"Singapore dollar",QAR:"Qatari riyal",OMR:"Omani rial",BHD:"Bahraini dinar",TRY:"Turkish lira",ZAR:"South African rand",NGN:"Nigerian naira",KES:"Kenyan shilling",VND:"Vietnamese dong",THB:"Thai baht",IDR:"Indonesian rupiah",CHF:"Swiss franc",NZD:"New Zealand dollar",LKR:"Sri Lankan rupee",NPR:"Nepalese rupee"};
  function show(){
    const code=select.value,rate=rates&&Number(rates[code]);
    if(!Number.isFinite(rate)||rate<=0){result.innerHTML="<small>Rate unavailable for "+code+". Choose another currency.</small>";return;}
    const localPerDollar=rate,dollarPerLocal=1/rate;
    const fmt=(n)=>new Intl.NumberFormat(document.documentElement.lang||"en",{maximumFractionDigits:code==="IDR"||code==="VND"||code==="UGX"?0:4}).format(n);
    result.innerHTML="<small>1 USD =</small><strong>"+fmt(localPerDollar)+" "+code+"</strong><small>1 "+code+" = "+fmt(dollarPerLocal)+" USD</small><small>"+(labels[code]||code)+" · Reference rate updated "+new Date(updated).toLocaleString()+"</small>";
  }
  select.addEventListener("change",show);
  async function init(){
    try{
      const country=await fetch("https://ipapi.co/json/",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("Country lookup unavailable");return r.json();});
      const detected=countryCurrency[country.country_code];
      if(detected&&Array.from(select.options).some(o=>o.value===detected))select.value=detected;
      if(country.country_name)status.textContent="Detected location: "+country.country_name+". You can change the currency above.";
    }catch(e){
      const region=(navigator.language||"").split("-")[1];
      if(region&&countryCurrency[region]&&Array.from(select.options).some(o=>o.value===countryCurrency[region]))select.value=countryCurrency[region];
      status.textContent="Could not detect your country automatically. Please select your currency.";
    }
    try{
      const data=await fetch("https://open.er-api.com/v6/latest/USD",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("Rate service unavailable");return r.json();});
      if(data.result!=="success"||!data.rates)throw Error("Invalid rate data");
      rates=data.rates;updated=data.time_last_update_utc||Date.now();show();
      status.textContent="Daily reference rates · Updated "+new Date(updated).toLocaleString()+". Rates may differ from banks and exchange offices.";
    }catch(e){result.innerHTML="<small>Exchange rates are temporarily unavailable. Please try again later.</small>";status.textContent="Unable to load reference rates right now."}
  }
  init();
})();
