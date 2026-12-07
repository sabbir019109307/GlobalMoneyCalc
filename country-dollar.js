(function(){
  const select=document.getElementById("countryCurrency");
  const result=document.getElementById("countryDollarResult");
  const status=document.getElementById("countryDollarStatus");
  if(!select||!result||!status)return;
  const countryCurrency={KW:"KWD",BD:"BDT",SA:"SAR",AE:"AED",IN:"INR",PK:"PKR",PH:"PHP",GB:"GBP",US:"USD",CA:"CAD",AU:"AUD",JP:"JPY",CN:"CNY",MY:"MYR",SG:"SGD",QA:"QAR",OM:"OMR",BH:"BHD",TR:"TRY",ZA:"ZAR",NG:"NGN",KE:"KES",VN:"VND",TH:"THB",ID:"IDR",CH:"CHF",NZ:"NZD",LK:"LKR",NP:"NPR",DE:"EUR",FR:"EUR",IT:"EUR",ES:"EUR",NL:"EUR",BE:"EUR",PT:"EUR",IE:"EUR",AT:"EUR",FI:"EUR",GR:"EUR"};
  let rates=null,updated=null,history=[],rangeDays=7,historyCurrency="",requestId=0;
  const labels={KWD:"Kuwaiti dinar",BDT:"Bangladeshi taka",SAR:"Saudi riyal",AED:"UAE dirham",INR:"Indian rupee",PKR:"Pakistani rupee",PHP:"Philippine peso",EUR:"Euro",GBP:"Pound sterling",USD:"US dollar",CAD:"Canadian dollar",AUD:"Australian dollar",JPY:"Japanese yen",CNY:"Chinese yuan",MYR:"Malaysian ringgit",SGD:"Singapore dollar",QAR:"Qatari riyal",OMR:"Omani rial",BHD:"Bahraini dinar",TRY:"Turkish lira",ZAR:"South African rand",NGN:"Nigerian naira",KES:"Kenyan shilling",VND:"Vietnamese dong",THB:"Thai baht",IDR:"Indonesian rupiah",CHF:"Swiss franc",NZD:"New Zealand dollar",LKR:"Sri Lankan rupee",NPR:"Nepalese rupee"};
  const t=(en,bn)=>((document.documentElement.lang||"en").toLowerCase()==="bn"?bn:en);
  function fmt(n,code){return new Intl.NumberFormat(document.documentElement.lang||"en",{maximumFractionDigits:code==="IDR"||code==="VND"?0:5}).format(n);}
  function ensureChart(){
    let box=document.getElementById("countryDollarChart");
    if(box)return box;
    box=document.createElement("div");box.id="countryDollarChart";box.className="gmc-dollar-chart";
    box.innerHTML='<div class="gmc-chart-head"><strong>'+t("Rate movement","রেটের ওঠানামা")+'</strong><div class="gmc-range"><button type="button" data-days="7" class="active">7D</button><button type="button" data-days="30">30D</button></div></div><div id="gmcTrend" class="gmc-trend"></div><div id="gmcChartStats" class="gmc-chart-stats"></div><svg id="gmcDollarSvg" viewBox="0 0 600 190" role="img" aria-label="Interactive historical exchange rate chart" preserveAspectRatio="none"><defs><linearGradient id="gmcChartFade" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#16a085" stop-opacity=".22"/><stop offset="100%" stop-color="#16a085" stop-opacity="0"/></linearGradient></defs><g stroke="#e9edf4" stroke-width="1"><line x1="54" y1="18" x2="588" y2="18"/><line x1="54" y1="60" x2="588" y2="60"/><line x1="54" y1="103" x2="588" y2="103"/><line x1="54" y1="146" x2="588" y2="146"/></g><path id="gmcDollarArea" d="" fill="#16a085" opacity=".13"></path><path id="gmcDollarPath" d="" fill="none" stroke="#16a085" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"></path></svg><div class="gmc-chart-dates"><span id="gmcChartStart"></span><span id="gmcChartEnd"></span></div><small id="gmcChartNote"></small>';
    const style=document.createElement("style");style.textContent='.gmc-dollar-chart{margin-top:14px;padding:14px;border:1px solid #e8eaf2;border-radius:14px;background:#fff}.gmc-chart-head{display:flex;align-items:center;justify-content:space-between;gap:8px}.gmc-chart-head strong{font-size:14px}.gmc-range{display:flex;gap:5px}.gmc-range button{border:1px solid #dce2ee;background:#fff;color:#53607a;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:800;cursor:pointer}.gmc-range button.active{background:#eeeaff;border-color:#a99cff;color:#5742cf}.gmc-trend{font-size:13px;font-weight:800;margin:9px 0 0}.gmc-chart-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0 2px}.gmc-chart-stats>div{background:#f6f8fc;border:1px solid #edf0f6;border-radius:10px;padding:8px;min-width:0}.gmc-chart-stats small{display:block;color:#778198;font-size:9px;font-weight:800;letter-spacing:.4px}.gmc-chart-stats strong{display:block;color:#26334b;font-size:12px;margin-top:4px;overflow-wrap:anywhere}.gmc-dollar-chart svg{touch-action:pan-y}.gmc-dollar-chart svg circle:hover{r:6}.gmc-dollar-chart svg{display:block;width:100%;height:155px;margin-top:7px;overflow:visible}.gmc-chart-dates{display:flex;justify-content:space-between;color:#758099;font-size:10px}.gmc-dollar-chart>small{display:block;color:#758099;font-size:10px;margin-top:8px;line-height:1.5}';
    document.head.appendChild(style);result.insertAdjacentElement("afterend",box);
    box.querySelectorAll("[data-days]").forEach(btn=>btn.addEventListener("click",()=>{rangeDays=Number(btn.dataset.days);box.querySelectorAll("[data-days]").forEach(b=>b.classList.toggle("active",b===btn));drawHistory();}));
    return box;
  }
  function drawHistory(){
    const box=ensureChart(),code=select.value,points=history.slice(-rangeDays);
    const path=document.getElementById("gmcDollarPath"),area=document.getElementById("gmcDollarArea"),trend=document.getElementById("gmcTrend");
    const note=document.getElementById("gmcChartNote");
    if(!points.length){
      path.setAttribute("d","");area.setAttribute("d","");
      const stats=document.getElementById("gmcChartStats");if(stats)stats.innerHTML="";
      trend.textContent=t("Historical chart is unavailable right now.","ঐতিহাসিক চার্টের তথ্য এখন পাওয়া যাচ্ছে না।");
      return;
    }
    const vals=points.map(p=>p.value),min=Math.min(...vals),max=Math.max(...vals),first=vals[0],last=vals[vals.length-1];
    const span=max-min||Math.max(Math.abs(max)*.001,1e-8),left=54,right=588,top=18,bottom=146;
    const coords=vals.map((v,i)=>[left+i*((right-left)/Math.max(1,vals.length-1)),bottom-((v-min)/span)*(bottom-top)]);
    const smooth=coords.map((p,i)=>{if(!i)return "M"+p[0].toFixed(1)+" "+p[1].toFixed(1);const prev=coords[i-1],cx=(prev[0]+p[0])/2;return " C"+cx.toFixed(1)+" "+prev[1].toFixed(1)+", "+cx.toFixed(1)+" "+p[1].toFixed(1)+", "+p[0].toFixed(1)+" "+p[1].toFixed(1);}).join("");
    const rising=last>=first,color=rising?"#e05260":"#12a879";
    path.setAttribute("d",smooth);path.setAttribute("stroke",color);
    area.setAttribute("d",smooth+" L "+right+" "+bottom+" L "+left+" "+bottom+" Z");area.setAttribute("fill",color);
    area.setAttribute("opacity",".13");
    const change=(last/first-1)*100;
    trend.style.color=color;
    trend.textContent=(rising?"▲ ":"▼ ")+Math.abs(change).toFixed(3)+"% "+(rising?t("up from start","শুরুর তুলনায় বেড়েছে"):t("down from start","শুরুর তুলনায় কমেছে"));
    const stats=document.getElementById("gmcChartStats");
    if(stats)stats.innerHTML='<div><small>'+t("CURRENT","বর্তমান")+'</small><strong>'+fmt(last,code)+' '+code+'</strong></div><div><small>'+t("HIGH","সর্বোচ্চ")+'</small><strong>'+fmt(max,code)+'</strong></div><div><small>'+t("LOW","সর্বনিম্ন")+'</small><strong>'+fmt(min,code)+'</strong></div>';
    document.getElementById("gmcChartStart").textContent=points[0].date;
    document.getElementById("gmcChartEnd").textContent=points[points.length-1].date;
    const svg=document.getElementById("gmcDollarSvg");
    let layer=svg.querySelector("#gmcPointLayer");if(!layer){layer=document.createElementNS("http://www.w3.org/2000/svg","g");layer.id="gmcPointLayer";svg.appendChild(layer);}
    layer.innerHTML="";
    coords.forEach((p,i)=>{
      const c=document.createElementNS("http://www.w3.org/2000/svg","circle");
      c.setAttribute("cx",p[0]);c.setAttribute("cy",p[1]);c.setAttribute("r",points.length>15?"3.2":"4.3");
      c.setAttribute("fill",color);c.setAttribute("stroke","#fff");c.setAttribute("stroke-width","2");
      c.style.cursor="pointer";
      const title=document.createElementNS("http://www.w3.org/2000/svg","title");
      title.textContent=points[i].date+" · "+fmt(points[i].value,code)+" "+code;c.appendChild(title);
      c.addEventListener("click",()=>{trend.textContent=points[i].date+" · "+fmt(points[i].value,code)+" "+code;});
      layer.appendChild(c);
    });
    note.textContent=t("Tap any dot to see that day's rate. Daily reference observations, not live trading prices.","যেকোনো বিন্দুতে চাপ দিলে সেই দিনের রেট দেখাবে। এটি দৈনিক রেফারেন্স রেট, লাইভ ট্রেডিং মূল্য নয়।");
  }
  function show(){
    const code=select.value,rate=rates&&Number(rates[code]);
    if(!Number.isFinite(rate)||rate<=0){result.innerHTML="<small>Rate unavailable for "+code+". Choose another currency.</small>";return;}
    result.innerHTML="<small>1 USD =</small><strong>"+fmt(rate,code)+" "+code+"</strong><small>1 "+code+" = "+fmt(1/rate,code)+" USD</small><small>"+(labels[code]||code)+" · Reference rate updated "+new Date(updated).toLocaleString()+"</small>";
    ensureChart();drawHistory();
  }
  async function getJson(url){
    const res=await fetch(url,{cache:"no-store"});
    if(!res.ok)throw Error("Rate service returned "+res.status);
    const data=await res.json();if(data.result!=="success")throw Error(data.message||data.code||"Invalid rate data");return data;
  }
  function normalizeHistory(data,code){
    let rows=Array.isArray(data.data)?data.data:Array.isArray(data.rates)?data.rates:[];
    return rows.map(row=>({date:row.date||row.timestamp||row.effective_at,value:Number((row.rates&&row.rates[code])??row[code]??row.rate)})).filter(p=>p.date&&Number.isFinite(p.value)&&p.value>0).sort((a,b)=>String(a.date).localeCompare(String(b.date)));
  }
  async function loadHistory(code,id){
    history=[];historyCurrency=code;drawHistory();
    const end=new Date(),start=new Date(end);start.setUTCDate(start.getUTCDate()-29);
    const iso=d=>d.toISOString().slice(0,10);
    const url="https://api.exchangerate.dev/v1/range?base=USD&symbols="+encodeURIComponent(code)+"&start_date="+iso(start)+"&end_date="+iso(end);
    try{
      const data=await getJson(url);if(id!==requestId)return;
      history=normalizeHistory(data,code);
      if(!history.length)throw Error("No daily history returned");
      drawHistory();
    }catch(error){
      if(id!==requestId)return;
      history=[];drawHistory();
      document.getElementById("gmcChartNote").textContent=t("The free history feed may not provide this currency or range. Try again later.","ফ্রি ঐতিহাসিক ফিডে এই মুদ্রার তথ্য নাও থাকতে পারে। পরে আবার চেষ্টা করুন।");
    }
  }
  select.addEventListener("change",()=>{show();const id=++requestId;loadHistory(select.value,id);});
  async function init(){
    const id=++requestId;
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
      const data=await getJson("https://api.exchangerate.dev/v1/latest/USD");
      if(id!==requestId)return;
      rates=data.rates;updated=data.data_updated_at||data.timestamp||Date.now();show();
      status.textContent="Reference rates · Updated "+new Date(updated).toLocaleString()+". Rates may differ from banks and exchange offices.";
      await loadHistory(select.value,id);
    }catch(e){result.innerHTML="<small>Exchange rates are temporarily unavailable. Please try again later.</small>";status.textContent="Unable to load reference rates right now.";}
  }
  init();
})();