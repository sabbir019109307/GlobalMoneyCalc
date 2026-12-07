(function(){
  const select=document.getElementById("countryCurrency");
  const result=document.getElementById("countryDollarResult");
  const status=document.getElementById("countryDollarStatus");
  if(!select||!result||!status)return;
  const countryCurrency={KW:"KWD",BD:"BDT",SA:"SAR",AE:"AED",IN:"INR",PK:"PKR",PH:"PHP",GB:"GBP",US:"USD",CA:"CAD",AU:"AUD",JP:"JPY",CN:"CNY",MY:"MYR",SG:"SGD",QA:"QAR",OM:"OMR",BH:"BHD",TR:"TRY",ZA:"ZAR",NG:"NGN",KE:"KES",VN:"VND",TH:"THB",ID:"IDR",CH:"CHF",NZ:"NZD",LK:"LKR",NP:"NPR",DE:"EUR",FR:"EUR",IT:"EUR",ES:"EUR",NL:"EUR",BE:"EUR",PT:"EUR",IE:"EUR",AT:"EUR",FI:"EUR",GR:"EUR"};
  let rates=null,updated=null,rateProvider="Exchangerate.dev",history=[],rangeDays=7,historyCurrency="",historyLoading=false,requestId=0;
  const labels={KWD:"Kuwaiti dinar",BDT:"Bangladeshi taka",SAR:"Saudi riyal",AED:"UAE dirham",INR:"Indian rupee",PKR:"Pakistani rupee",PHP:"Philippine peso",EUR:"Euro",GBP:"Pound sterling",USD:"US dollar",CAD:"Canadian dollar",AUD:"Australian dollar",JPY:"Japanese yen",CNY:"Chinese yuan",MYR:"Malaysian ringgit",SGD:"Singapore dollar",QAR:"Qatari riyal",OMR:"Omani rial",BHD:"Bahraini dinar",TRY:"Turkish lira",ZAR:"South African rand",NGN:"Nigerian naira",KES:"Kenyan shilling",VND:"Vietnamese dong",THB:"Thai baht",IDR:"Indonesian rupiah",CHF:"Swiss franc",NZD:"New Zealand dollar",LKR:"Sri Lankan rupee",NPR:"Nepalese rupee"};
  const t=(en,bn)=>((document.documentElement.lang||"en").toLowerCase()==="bn"?bn:en);
  function fmt(n,code){return new Intl.NumberFormat(document.documentElement.lang||"en",{maximumFractionDigits:code==="IDR"||code==="VND"?0:5}).format(n);}
  let activeChartData=[],activeChartCoords=[],activeChartCode="",activeChartColor="#12a879",activeChartIndex=0;
  function selectChartPoint(index,showGuide){
    if(!activeChartData.length||!activeChartCoords[index])return;
    activeChartIndex=index;const p=activeChartData[index],prev=activeChartData[Math.max(0,index-1)];
    const delta=p.value-prev.value,pct=prev.value?(delta/prev.value)*100:0;
    const dateEl=document.getElementById("gmcFocusDate"),rateEl=document.getElementById("gmcFocusRate"),deltaEl=document.getElementById("gmcFocusDelta");
    if(dateEl)dateEl.textContent=p.date;
    if(rateEl)rateEl.textContent=fmt(p.value,activeChartCode)+" "+activeChartCode;
    if(deltaEl){
      if(index===0)deltaEl.textContent=t("First available observation","প্রথম পাওয়া রেট");
      else deltaEl.textContent=(delta>=0?"▲ ":"▼ ")+fmt(Math.abs(delta),activeChartCode)+" ("+(delta>=0?"+":"")+pct.toFixed(3)+"%) "+t("vs previous observation","আগের রেটের তুলনায়");
      deltaEl.style.color=index===0?"#748096":(delta>=0?"#d94b55":"#12a879");
    }
    const guide=document.getElementById("gmcCrosshair"),dot=document.getElementById("gmcSelectedDot");
    if(guide&&dot){
      guide.setAttribute("x1",activeChartCoords[index][0]);guide.setAttribute("x2",activeChartCoords[index][0]);
      guide.setAttribute("y1","18");guide.setAttribute("y2","146");
      guide.style.display=showGuide?"block":"none";
      dot.setAttribute("cx",activeChartCoords[index][0]);dot.setAttribute("cy",activeChartCoords[index][1]);
      dot.style.display="block";
    }
  }
  function ensureChart(){
    let box=document.getElementById("countryDollarChart");
    if(box)return box;
    box=document.createElement("div");box.id="countryDollarChart";box.className="gmc-dollar-chart";
    box.innerHTML='<div class="gmc-chart-head"><strong>'+t("Rate movement","রেটের ওঠানামা")+'</strong><div class="gmc-range"><button type="button" data-days="7" class="active" aria-pressed="true">7D</button><button type="button" data-days="30" aria-pressed="false">30D</button></div></div><div id="gmcTrend" class="gmc-trend"></div><div id="gmcChartStats" class="gmc-chart-stats"><div><small>'+t("LATEST","সর্বশেষ")+'</small><strong id="gmcLatestStat">—</strong></div><div><small>'+t("AVERAGE","গড়")+'</small><strong id="gmcAverageStat">—</strong></div><div><small>'+t("HIGH","সর্বোচ্চ")+'</small><strong id="gmcHighStat">—</strong></div><div><small>'+t("LOW","সর্বনিম্ন")+'</small><strong id="gmcLowStat">—</strong></div></div><div class="gmc-focus-value" aria-live="polite"><div><small id="gmcFocusDate">'+t("Select a point on the chart","চার্টের একটি বিন্দু নির্বাচন করুন")+'</small><strong id="gmcFocusRate">—</strong></div><small id="gmcFocusDelta"></small></div><svg id="gmcDollarSvg" viewBox="0 0 600 190" role="img" tabindex="0" aria-label="Interactive historical exchange rate chart. Use left and right arrow keys to inspect dates." preserveAspectRatio="none"><g stroke="#e9edf4" stroke-width="1"><line x1="76" y1="18" x2="588" y2="18"/><line x1="76" y1="60" x2="588" y2="60"/><line x1="76" y1="103" x2="588" y2="103"/><line x1="76" y1="146" x2="588" y2="146"/></g><g id="gmcYAxis" fill="#8791a5" font-size="10" text-anchor="end"></g><path id="gmcDollarArea" d="" fill="#16a085" opacity=".13"></path><path id="gmcDollarPath" d="" fill="none" stroke="#16a085" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"></path><line id="gmcCrosshair" x1="0" x2="0" y1="18" y2="146" stroke="#8390a8" stroke-width="1.2" stroke-dasharray="4 4" style="display:none"/><circle id="gmcSelectedDot" cx="0" cy="0" r="6" fill="#16a085" stroke="#fff" stroke-width="2.5" style="display:none"/></svg><div class="gmc-chart-dates"><span id="gmcChartStart"></span><span id="gmcChartEnd"></span></div><small id="gmcChartNote"></small>';
    const style=document.createElement("style");
    style.textContent='.gmc-dollar-chart{margin-top:14px;padding:14px;border:1px solid #e8eaf2;border-radius:14px;background:#fff}.gmc-chart-head{display:flex;align-items:center;justify-content:space-between;gap:8px}.gmc-chart-head strong{font-size:14px}.gmc-range{display:flex;gap:5px}.gmc-range button{border:1px solid #dce2ee;background:#fff;color:#53607a;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:800;cursor:pointer}.gmc-range button.active{background:#eeeaff;border-color:#a99cff;color:#5742cf}.gmc-trend{font-size:13px;font-weight:800;margin:9px 0 0}.gmc-chart-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:12px 0 8px}.gmc-chart-stats>div{background:#f6f8fc;border:1px solid #edf0f6;border-radius:10px;padding:8px 7px;min-width:0}.gmc-chart-stats small{display:block;color:#778198;font-size:9px;font-weight:800;letter-spacing:.35px}.gmc-chart-stats strong{display:block;color:#26334b;font-size:11px;margin-top:4px;overflow-wrap:anywhere}.gmc-focus-value{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 10px;margin:8px 0 0;border-radius:10px;background:#f7f8fc;min-height:48px}.gmc-focus-value>div{min-width:0}.gmc-focus-value small{display:block;color:#78839a;font-size:10px;line-height:1.5}.gmc-focus-value strong{display:block;color:#26334b;font-size:14px;margin-top:2px}.gmc-focus-value>small{text-align:right;font-weight:700}.gmc-dollar-chart svg{display:block;width:100%;height:160px;margin-top:6px;overflow:visible;touch-action:pan-y}.gmc-dollar-chart svg circle[tabindex]{cursor:pointer}.gmc-dollar-chart svg:focus-visible{outline:3px solid #93b4ff;outline-offset:4px;border-radius:8px}.gmc-dollar-chart svg circle[tabindex]:focus{stroke:#172033;stroke-width:3}.gmc-chart-dates{display:flex;justify-content:space-between;color:#758099;font-size:10px}.gmc-dollar-chart>small{display:block;color:#758099;font-size:10px;margin-top:8px;line-height:1.5}@media(max-width:380px){.gmc-chart-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.gmc-chart-stats strong{font-size:12px}}';
    document.head.appendChild(style);result.insertAdjacentElement("afterend",box);
    box.querySelectorAll("[data-days]").forEach(btn=>btn.addEventListener("click",()=>{rangeDays=Number(btn.dataset.days);box.querySelectorAll("[data-days]").forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",String(b===btn));});drawHistory();}));
    const svg=document.getElementById("gmcDollarSvg");
    function pointAtEvent(event){
      if(!activeChartCoords.length)return;
      const rect=svg.getBoundingClientRect(),x=((event.clientX-rect.left)/Math.max(1,rect.width))*600;
      let nearest=0,distance=Infinity;
      activeChartCoords.forEach((p,i)=>{const d=Math.abs(p[0]-x);if(d<distance){distance=d;nearest=i;}});
      selectChartPoint(nearest,true);
    }
    svg.addEventListener("pointermove",pointAtEvent);
    svg.addEventListener("pointerdown",pointAtEvent);
    svg.addEventListener("pointerleave",()=>{const guide=document.getElementById("gmcCrosshair");if(guide)guide.style.display="none";});
    svg.addEventListener("keydown",event=>{
      if(!activeChartData.length)return;
      let next=activeChartIndex;
      if(event.key==="ArrowLeft")next=Math.max(0,activeChartIndex-1);
      else if(event.key==="ArrowRight")next=Math.min(activeChartData.length-1,activeChartIndex+1);
      else if(event.key==="Home")next=0;
      else if(event.key==="End")next=activeChartData.length-1;
      else return;
      event.preventDefault();selectChartPoint(next,true);
    });
    return box;
  }
  function drawHistory(){
    ensureChart();
    const code=select.value,latestDate=history.length?new Date(history[history.length-1].date+"T00:00:00Z"):new Date(),cutoff=new Date(latestDate);
    cutoff.setUTCDate(cutoff.getUTCDate()-(rangeDays-1));
    const points=history.filter(p=>{const date=new Date(p.date+"T00:00:00Z");return date>=cutoff&&date<=latestDate;});
    const path=document.getElementById("gmcDollarPath"),area=document.getElementById("gmcDollarArea"),trend=document.getElementById("gmcTrend");
    const note=document.getElementById("gmcChartNote"),svg=document.getElementById("gmcDollarSvg");
    if(!points.length){
      activeChartData=[];activeChartCoords=[];activeChartIndex=0;
      path.setAttribute("d","");area.setAttribute("d","");
      ["gmcLatestStat","gmcAverageStat","gmcHighStat","gmcLowStat"].forEach(id=>{const el=document.getElementById(id);if(el)el.textContent="—";});
      const layer=svg.querySelector("#gmcPointLayer");if(layer)layer.innerHTML="";
      ["gmcCrosshair","gmcSelectedDot"].forEach(id=>{const el=document.getElementById(id);if(el)el.style.display="none";});
      const focus=document.getElementById("gmcFocusRate");if(focus)focus.textContent="—";
      const focusDelta=document.getElementById("gmcFocusDelta");if(focusDelta)focusDelta.textContent="";
      trend.textContent=historyLoading?t("Loading daily reference history…","দৈনিক পুরোনো রেট লোড হচ্ছে…"):t("Historical chart is unavailable right now.","ঐতিহাসিক চার্টের তথ্য এখন পাওয়া যাচ্ছে না।");
      note.textContent=historyLoading?t("Loading published daily observations…","প্রকাশিত দৈনিক রেট লোড হচ্ছে…"):"";
      return;
    }
    const vals=points.map(p=>p.value),min=Math.min(...vals),max=Math.max(...vals),first=vals[0],last=vals[vals.length-1];
    const average=vals.reduce((sum,value)=>sum+value,0)/vals.length;
    const rawSpan=max-min,pad=rawSpan===0?Math.max(Math.abs(max)*.001,1e-8):rawSpan*.12,chartMin=min-pad,chartMax=max+pad,left=76,right=588,top=18,bottom=146;
    const coords=vals.map((v,i)=>[left+i*((right-left)/Math.max(1,vals.length-1)),bottom-((v-chartMin)/(chartMax-chartMin))*(bottom-top)]);
    activeChartData=points;activeChartCoords=coords;activeChartCode=code;
    const smooth=coords.length===1?"M76 "+coords[0][1].toFixed(1)+" L588 "+coords[0][1].toFixed(1):coords.map((p,i)=>{if(!i)return "M"+p[0].toFixed(1)+" "+p[1].toFixed(1);const prev=coords[i-1],cx=(prev[0]+p[0])/2;return " C"+cx.toFixed(1)+" "+prev[1].toFixed(1)+", "+cx.toFixed(1)+" "+p[1].toFixed(1)+", "+p[0].toFixed(1)+" "+p[1].toFixed(1);}).join("");
    const rising=last>=first,color=rising?"#e05260":"#12a879";activeChartColor=color;
    path.setAttribute("d",smooth);path.setAttribute("stroke",color);
    area.setAttribute("d",smooth+" L "+right+" "+bottom+" L "+left+" "+bottom+" Z");area.setAttribute("fill",color);
    const change=(last/first-1)*100;
    trend.style.color=color;
    trend.textContent=(change>=0?"▲ ":"▼ ")+Math.abs(change).toFixed(3)+"% "+(rising?t("higher over this period","এই সময়ে বেড়েছে"):t("lower over this period","এই সময়ে কমেছে"));
    document.getElementById("gmcLatestStat").textContent=fmt(last,code);
    document.getElementById("gmcAverageStat").textContent=fmt(average,code);
    document.getElementById("gmcHighStat").textContent=fmt(max,code);
    document.getElementById("gmcLowStat").textContent=fmt(min,code);
    document.getElementById("gmcChartStart").textContent=points[0].date;
    document.getElementById("gmcChartEnd").textContent=points[points.length-1].date;
    const yAxis=document.getElementById("gmcYAxis");yAxis.innerHTML="";
    [chartMax,(chartMax+chartMin)/2,chartMin].forEach((value,i)=>{const label=document.createElementNS("http://www.w3.org/2000/svg","text");label.setAttribute("x","68");label.setAttribute("y",String([22,82,149][i]));label.textContent=fmt(value,code);yAxis.appendChild(label);});
    let layer=svg.querySelector("#gmcPointLayer");if(!layer){layer=document.createElementNS("http://www.w3.org/2000/svg","g");layer.id="gmcPointLayer";svg.appendChild(layer);}
    layer.innerHTML="";
    coords.forEach((p,i)=>{
      const c=document.createElementNS("http://www.w3.org/2000/svg","circle");
      c.setAttribute("cx",p[0]);c.setAttribute("cy",p[1]);c.setAttribute("r",points.length>15?"3.4":"4.5");
      c.setAttribute("fill",color);c.setAttribute("stroke","#fff");c.setAttribute("stroke-width","2");c.setAttribute("tabindex","0");c.setAttribute("role","button");
      c.setAttribute("aria-label",points[i].date+" "+fmt(points[i].value,code)+" "+code);
      c.addEventListener("click",()=>selectChartPoint(i,true));
      c.addEventListener("focus",()=>selectChartPoint(i,true));
      c.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();selectChartPoint(i,true);}});
      layer.appendChild(c);
    });
    selectChartPoint(points.length-1,false);
    note.textContent=t("Daily blended reference history from Frankfurter, based on central-bank and other official sources; not live trading prices.","Frankfurter-এর কেন্দ্রীয় ব্যাংক ও অন্যান্য সরকারি উৎসভিত্তিক দৈনিক রেফারেন্স রেট; এটি লাইভ ট্রেডিং মূল্য নয়।");
  }
  function show(){
    const code=select.value,rate=rates&&Number(rates[code]);
    if(!Number.isFinite(rate)||rate<=0){result.innerHTML="<small>Rate unavailable for "+code+". Choose another currency.</small>";return;}
    result.innerHTML="<small>1 USD =</small><strong>"+fmt(rate,code)+" "+code+"</strong><small>1 "+code+" = "+fmt(1/rate,code)+" USD</small><small>"+(labels[code]||code)+" · "+rateProvider+" reference rate · "+new Date(updated).toLocaleString()+"</small>";
    ensureChart();drawHistory();
  }
  async function getJson(url){
    const res=await fetch(url,{cache:"no-store"});
    if(!res.ok)throw Error("Exchangerate.dev returned HTTP "+res.status);
    const data=await res.json();
    if(data.result!=="success"||!data.rates||typeof data.rates!=="object")throw Error(data.message||data.code||"Invalid Exchangerate.dev response");
    return data;
  }
  async function getFrankfurterLatest(){
    const response=await fetch("https://api.frankfurter.dev/v2/rates?base=USD",{cache:"no-store"});
    if(!response.ok)throw Error("Frankfurter returned HTTP "+response.status);
    const rows=await response.json();
    if(!Array.isArray(rows)||!rows.length)throw Error("Frankfurter returned no rates");
    const fallbackRates={};
    let latestDate="";
    rows.forEach(row=>{
      const quote=String(row.quote||"").toUpperCase(),value=Number(row.rate);
      if(quote&&Number.isFinite(value)&&value>0)fallbackRates[quote]=value;
      if(row.date&&String(row.date)>latestDate)latestDate=String(row.date);
    });
    if(!Object.keys(fallbackRates).length)throw Error("Frankfurter response did not contain usable rates");
    return {rates:fallbackRates,updated:latestDate?latestDate+"T12:00:00Z":Date.now()};
  }
  function normalizeHistory(data,code){
    const rows=Array.isArray(data)?data:Array.isArray(data.data)?data.data:[];
    return rows.map(row=>{
      const rawDate=row.date||row.timestamp||row.effective_at;
      const date=rawDate?String(rawDate).slice(0,10):"";
      const quote=row.quote?String(row.quote).toUpperCase():code;
      const value=quote===code?Number(row.rate??(row.rates&&row.rates[code])??row[code]):NaN;
      return {date,value};
    }).filter(p=>/^\d{4}-\d{2}-\d{2}$/.test(p.date)&&Number.isFinite(p.value)&&p.value>0).sort((a,b)=>a.date.localeCompare(b.date));
  }
  async function loadHistory(code,id){
    history=[];historyCurrency=code;historyLoading=true;drawHistory();
    const end=new Date(),start=new Date(end);start.setUTCDate(start.getUTCDate()-29);
    const iso=d=>d.toISOString().slice(0,10);
    const url="https://api.frankfurter.dev/v2/rates?base=USD&quotes="+encodeURIComponent(code)+"&from="+iso(start)+"&to="+iso(end);
    try{
      const response=await fetch(url,{cache:"default"});
      if(!response.ok)throw Error("Historical rate service returned "+response.status);
      const data=await response.json();if(id!==requestId)return;
      history=normalizeHistory(data,code);
      if(!history.length)throw Error("No daily history returned");
      historyLoading=false;drawHistory();
    }catch(error){
      if(id!==requestId)return;
      historyLoading=false;history=[];drawHistory();
      document.getElementById("gmcChartNote").textContent=t("Historical data is temporarily unavailable for this currency. Please try again later.","এই মুদ্রার পুরোনো রেট এখন পাওয়া যাচ্ছে না। অনুগ্রহ করে পরে আবার চেষ্টা করুন।");
    }
  }
  select.addEventListener("change",()=>{const id=++requestId;history=[];historyLoading=true;show();loadHistory(select.value,id);});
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
      try{
        const data=await getJson("https://api.exchangerate.dev/v1/latest/USD");
        if(id!==requestId)return;
        rates=data.rates;updated=data.data_updated_at||data.timestamp||Date.now();rateProvider="Exchangerate.dev";
      }catch(primaryError){
        const fallback=await getFrankfurterLatest();
        if(id!==requestId)return;
        rates=fallback.rates;updated=fallback.updated;rateProvider="Frankfurter";
      }
      historyLoading=true;show();
      status.textContent=rateProvider+" reference rates · Updated "+new Date(updated).toLocaleString()+". Indicative rates only; banks and exchange offices may differ.";
      await loadHistory(select.value,id);
    }catch(e){
      if(id!==requestId)return;
      result.innerHTML="<small>Both reference-rate services are temporarily unavailable. Please try again later.</small> <button type='button' id='gmcRetryRates'>Try again</button>";
      const retry=document.getElementById("gmcRetryRates");
      if(retry)retry.addEventListener("click",init);
      status.textContent="Could not load reference rates from either provider.";
    }
  }
  init();
})();