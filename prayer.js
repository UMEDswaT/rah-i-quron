/* Вақти намоз: ҷадвали расмии Маркази исломии Ҷумҳурии Тоҷикистон.
   Ҷадвали захиравӣ барои декабри 2026; барнома аввал кӯшиш мекунад ҷадвали зиндаро аз сомонаи расмӣ хонад. */
(function(){
"use strict";
const SOURCE="https://shuroiulamo.tj/tj/namaz";
const rows=[
["2026-12-01","05:51","07:21","12:40","15:21","17:16","18:46"],
["2026-12-02","05:52","07:22","12:40","15:20","17:15","18:45"],
["2026-12-03","05:52","07:23","12:40","15:20","17:15","18:45"],
["2026-12-04","05:53","07:24","12:40","15:19","17:15","18:45"],
["2026-12-05","05:53","07:25","12:40","15:19","17:15","18:45"],
["2026-12-06","05:54","07:26","12:40","15:18","17:15","18:45"],
["2026-12-07","05:54","07:27","12:40","15:18","17:15","18:45"],
["2026-12-08","05:55","07:27","12:40","15:17","17:15","18:45"],
["2026-12-09","05:55","07:28","12:40","15:17","17:15","18:45"],
["2026-12-10","05:56","07:29","12:40","15:17","17:14","18:44"],
["2026-12-11","05:56","07:30","12:40","15:17","17:14","18:44"],
["2026-12-12","05:57","07:31","12:40","15:17","17:15","18:45"],
["2026-12-13","05:57","07:31","12:40","15:18","17:15","18:45"],
["2026-12-14","05:58","07:32","12:40","15:18","17:15","18:45"],
["2026-12-15","05:58","07:33","12:40","15:18","17:15","18:45"],
["2026-12-16","05:59","07:34","12:40","15:18","17:15","18:45"],
["2026-12-17","05:59","07:34","12:40","15:18","17:15","18:45"],
["2026-12-18","06:00","07:35","12:40","15:18","17:15","18:45"],
["2026-12-19","06:00","07:35","12:40","15:18","17:16","18:46"],
["2026-12-20","06:01","07:36","12:40","15:18","17:16","18:46"],
["2026-12-21","06:01","07:37","12:40","15:18","17:16","18:46"],
["2026-12-22","06:02","07:37","12:40","15:19","17:17","18:47"],
["2026-12-23","06:02","07:38","12:40","15:19","17:17","18:47"],
["2026-12-24","06:03","07:38","12:40","15:19","17:17","18:47"],
["2026-12-25","06:03","07:38","12:40","15:20","17:18","18:48"],
["2026-12-26","06:04","07:39","12:40","15:20","17:18","18:48"],
["2026-12-27","06:04","07:39","12:40","15:21","17:19","18:49"],
["2026-12-28","06:05","07:39","12:40","15:21","17:19","18:49"],
["2026-12-29","06:05","07:40","12:40","15:22","17:20","18:50"],
["2026-12-30","06:06","07:40","12:40","15:23","17:20","18:50"],
["2026-12-31","06:06","07:40","12:40","15:24","17:21","18:51"]
].map(r=>({date:r[0],fajr:r[1],sunrise:r[2],dhuhr:r[3],asr:r[4],maghrib:r[5],isha:r[6]}));
const names=[["fajr","Бомдод"],["dhuhr","Пешин"],["asr","Аср"],["maghrib","Шом"],["isha","Хуфтан"]];
const toMinutes=t=>{const m=/^(\d{2}):(\d{2})$/.exec(t||"");return m?Number(m[1])*60+Number(m[2]):NaN;};
const dateParts=()=>Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dushanbe",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()).filter(x=>x.type!=="literal").map(x=>[x.type,x.value]));
const today=()=>{const p=dateParts();return p.year+"-"+p.month+"-"+p.day;};
const dushanbeMinutes=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dushanbe",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).filter(x=>x.type!=="literal").map(x=>[x.type,x.value]));return Number(p.hour)*60+Number(p.minute);};
const nextDateISO=date=>{const d=new Date(date+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+1);return d.toISOString().slice(0,10);};
function parseOfficial(html){
 const doc=new DOMParser().parseFromString(html,"text/html");const parsed=[];
 doc.querySelectorAll("tr").forEach(tr=>{
  const cells=[...tr.querySelectorAll("th,td")].map(td=>td.textContent.trim().replace(/\s+/g," "));
  const date=cells.find(x=>/^\d{2}\.\d{2}\.\d{4}$/.test(x));if(!date)return;
  const idx=cells.indexOf(date),dateISO=date.slice(6)+"-"+date.slice(3,5)+"-"+date.slice(0,2);
  const getStart=i=>{const m=(cells[idx+i]||"").match(/\b(\d{2}:\d{2})\b/);return m?m[1]:null;};
  const item={date:dateISO,fajr:getStart(2),sunrise:(cells[idx+2]||"").match(/\d{2}:\d{2}\s*-\s*(\d{2}:\d{2})/)?.[1],dhuhr:getStart(3),asr:getStart(4),maghrib:getStart(6),isha:getStart(7)};
  if([item.fajr,item.dhuhr,item.asr,item.maghrib,item.isha].every(x=>x&&Number.isFinite(toMinutes(x))))parsed.push(item);
 });
 if(parsed.length<20)throw new Error("Ҷадвали расмӣ пурра хонда нашуд.");
 return parsed;
}
async function getRows(){
 const validate=parsed=>Array.isArray(parsed)&&parsed.length>=20&&parsed.every(r=>/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&[r.fajr,r.dhuhr,r.asr,r.maghrib,r.isha].every(t=>/^\d{2}:\d{2}$/.test(t)));
 try{
  const remote=await (window.RQNetwork?window.RQNetwork.fetchResponse("https://raw.githubusercontent.com/UMEDswaT/rah-i-quron/main/prayer-times.json",{cache:"no-store",timeout:12000,retries:1}):fetch("https://raw.githubusercontent.com/UMEDswaT/rah-i-quron/main/prayer-times.json",{cache:"no-store"}));
  if(!remote.ok)throw new Error("Prayer cache HTTP "+remote.status);
  const payload=await remote.json(),parsed=payload&&payload.data;
  if(payload.source!==SOURCE||payload.city!=="Душанбе"||payload.timezone!=="Asia/Dushanbe"||!validate(parsed))throw new Error("Remote timetable validation failed.");
  try{localStorage.setItem("rqOfficialPrayerRows",JSON.stringify(parsed));localStorage.setItem("rqOfficialPrayerFetched",new Date().toISOString());}catch(_){}
  return {data:parsed,source:"live"};
 }catch(remoteError){
  try{
   const res=await (window.RQNetwork?window.RQNetwork.fetchResponse(SOURCE,{cache:"no-store",headers:{Accept:"text/html"},timeout:12000,retries:0}):fetch(SOURCE,{cache:"no-store",headers:{Accept:"text/html"}}));
   if(!res.ok)throw new Error("HTTP "+res.status);
   const parsed=parseOfficial(await res.text());
   try{localStorage.setItem("rqOfficialPrayerRows",JSON.stringify(parsed));localStorage.setItem("rqOfficialPrayerFetched",new Date().toISOString());}catch(_){}
   return {data:parsed,source:"official"};
  }catch(officialError){
   try{const bundled=await (window.RQNetwork?window.RQNetwork.fetchResponse("./prayer-times.json",{cache:"no-store",timeout:6000,retries:0}):fetch("./prayer-times.json",{cache:"no-store"}));if(bundled.ok){const payload=await bundled.json();if(payload.source===SOURCE&&payload.city==="Душанбе"&&payload.timezone==="Asia/Dushanbe"&&validate(payload.data))return {data:payload.data,source:"bundled"};}}catch(_){}
   try{const cached=JSON.parse(localStorage.getItem("rqOfficialPrayerRows")||"[]");if(validate(cached))return {data:cached,source:"cached"};}catch(_){}
   return {data:rows,source:"december"};
  }
 }
}
function fmtDate(d){return new Intl.DateTimeFormat("tg-TJ",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Dushanbe"}).format(d);}
function clock(){
 const now=new Date();const el=document.getElementById("localClock");if(el)el.textContent=new Intl.DateTimeFormat("tg-TJ",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false,timeZone:"Asia/Dushanbe"}).format(now);
 const header=document.getElementById("topClock");if(header)header.textContent=new Intl.DateTimeFormat("tg-TJ",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:"Asia/Dushanbe"}).format(now);const date=document.getElementById("localDate");if(date)date.textContent=fmtDate(now);const countdown=document.getElementById("prayerCountdown");if(countdown&&window.__rqNextPrayer){const ms=window.__rqNextPrayer.at-Date.now();if(ms>0){const sec=Math.floor(ms/1000),hh=String(Math.floor(sec/3600)).padStart(2,"0"),mm=String(Math.floor(sec%3600/60)).padStart(2,"0"),ss=String(sec%60).padStart(2,"0");countdown.textContent="То "+window.__rqNextPrayer.name+": "+hh+":"+mm+":"+ss;}else countdown.textContent="Вақти "+window.__rqNextPrayer.name+" расид."; }
}
function renderPrayer(){
 const main=document.getElementById("main");if(!main)return;
 main.innerHTML='<article class="content-panel prayer-page"><div class="eyebrow">ДУШАНБЕ · UTC+5</div><h1>Вақтҳои панҷвақтаи намоз</h1><div class="prayer-clock"><div><small>Соати маҳаллӣ</small><strong id="localClock">--:--:--</strong><span id="localDate"></span></div><div class="hijri-note">Ҷадвали расмии Шӯрои уламои Тоҷикистон</div></div><div id="prayerStatus" class="notice">Ҷадвал санҷида мешавад…</div><div id="prayerToday"></div><h2>Ҷадвали рӯзҳои моҳ</h2><div class="table-wrap"><table class="forms-table prayer-table"><thead><tr><th>Сана</th><th>Бомдод</th><th>Пешин</th><th>Аср</th><th>Шом</th><th>Хуфтан</th></tr></thead><tbody id="prayerRows"></tbody></table></div><button class="bookmark" id="refreshPrayer">Навсозӣ аз сомонаи расмӣ</button><p class="source-credit">Манбаи асосӣ: <a href="'+SOURCE+'" target="_blank" rel="noopener">Маркази исломии Ҷумҳурии Тоҷикистон — ҷадвали вақти намоз дар Душанбе</a>. Дар ҷадвали расмӣ оғози вақтҳо аз сутуни якуми фосилаи ҳар намоз гирифта мешавад. Вақти ҷамоат метавонад аз вақти оғоз фарқ кунад.</p><p class="notice">Агар интернет дастрас набошад, ҷадвали захиравии декабри 2026 нишон дода мешавад. Барои моҳҳои дигар танҳо ҷадвали навшудаи расмӣ истифода мешавад; вақти тахминӣ сохта намешавад.</p></article>';
 clock();if(window.__rqClock)clearInterval(window.__rqClock);window.__rqClock=setInterval(clock,1000);
 getRows().then(({data,source})=>{
  const date=today(),row=data.find(x=>x.date===date);
  const status=document.getElementById("prayerStatus");if(!status)return;
  status.textContent=source==="live"?"Ҷадвали расмии навшуда тавассути нусхаи санҷидашуда гирифта шуд.":source==="official"?"Ҷадвали зинда аз сомонаи расмӣ гирифта шуд.":source==="bundled"?"Ҷадвали расмии дохили барнома истифода мешавад.":source==="cached"?"Ин ҷадвали расмии қаблан боршуда аст.":"Ҷадвали захиравии расмӣ барои декабри 2026.";
  const tbody=document.getElementById("prayerRows");tbody.innerHTML="";
  data.forEach(r=>{const tr=document.createElement("tr");const vals=[r.date,...names.map(n=>r[n[0]])];vals.forEach((v,i)=>{const td=document.createElement("td");td.textContent=i===0?v.slice(8,10)+"."+v.slice(5,7):v;tr.appendChild(td);});if(r.date===date)tr.className="today-prayer-row";tbody.appendChild(tr);});
  const todayBox=document.getElementById("prayerToday");
  if(!row){todayBox.innerHTML='<div class="notice">Барои санаи имрӯза ҷадвали расмӣ ҳоло дастрас нест. Аз сомонаи Маркази исломӣ санҷед.</div>';return;}
  const now=new Date();const nowMin=dushanbeMinutes();
  let next=names.map(n=>({key:n[0],name:n[1],time:row[n[0]],min:toMinutes(row[n[0]])})).find(x=>x.min>nowMin);let nextDate=date;if(!next){nextDate=nextDateISO(date);const nextRow=data.find(x=>x.date===nextDate);if(nextRow)next={key:"fajr",name:"Бомдод",time:nextRow.fajr,min:toMinutes(nextRow.fajr)};}window.__rqNextPrayer=next?{name:next.name,at:new Date(nextDate+"T"+next.time+":00+05:00").getTime()}:null;
  const cards=names.map(n=>'<div class="prayer-time-card"><span>'+n[1]+'</span><b>'+row[n[0]]+'</b></div>').join("");
  let nextText=next?("Намози навбатӣ: "+next.name+" · "+next.time):"Намози навбатӣ: Бомдод — ҷадвали рӯзи ояндаро аз манбаи расмӣ санҷед.";
  todayBox.innerHTML='<div class="prayer-date">'+fmtDate(now)+'</div><div class="prayer-time-grid">'+cards+'</div><div class="next-prayer">'+nextText+'<div id="prayerCountdown" class="prayer-countdown">Ҳисоб карда мешавад…</div></div><div class="source-credit">Тулӯи офтоб: '+(row.sunrise||"дар ҷадвали дастрас нест")+'</div>';
 }).catch(()=>{const s=document.getElementById("prayerStatus");if(s)s.textContent="Маълумоти ҷадвал ҳоло бор нашуд. Манбаи расмиро кушоед.";});
}
function qiblaBearing(lat,lon){const p=Math.PI/180,la1=lat*p,la2=21.4225*p,dl=(39.8262-lon)*p;const y=Math.sin(dl),x=Math.cos(la1)*Math.tan(la2)-Math.sin(la1)*Math.cos(dl);return (Math.atan2(y,x)/p+360)%360;}
function renderQibla(){
 const main=document.getElementById("main");if(!main)return;const bearing=qiblaBearing(38.5598,68.7870);
 main.innerHTML='<article class="content-panel qibla-page"><div class="eyebrow">ҚИБЛА · ДУШАНБЕ</div><h1>Самти қибла</h1><p>Самти Каъба аз Душанбе тақрибан '+Math.round(bearing)+'° аз шимоли ҳақиқӣ аст.</p><div class="qibla-compass"><div class="compass-n">Ш</div><div class="compass-e">ШВ</div><div class="compass-s">Ҷ</div><div class="compass-w">Ғ</div><div class="compass-dial"><div id="qiblaArrow" class="qibla-arrow" style="transform:rotate('+bearing+'deg)"><span>▲</span></div><div class="kaaba-dot">کعبة</div></div></div><p id="compassStatus" class="notice">Барои истифодаи қутбнамо телефонро ҳамвор нигоҳ доред ва калибр кунед. Агар сенсор дастрас набошад, аз кунҷи '+Math.round(bearing)+'° истифода баред.</p><button id="enableCompass" class="primary">Фаъол кардани қутбнамо</button><p class="source-credit">Самт аз координатаҳои марказии Душанбе ва Каъба ҳисоб шудааст. Барои муайян кардани самти дақиқ, компаси телефонро дар муҳити бе металл ва магнит санҷед.</p></article>';
 const button=document.getElementById("enableCompass");button.addEventListener("click",async()=>{
  const status=document.getElementById("compassStatus");
  try{
   if(typeof DeviceOrientationEvent==="undefined")throw new Error("Сенсори самт дар ин дастгоҳ дастрас нест.");
   if(typeof DeviceOrientationEvent.requestPermission==="function"){const permission=await DeviceOrientationEvent.requestPermission();if(permission!=="granted")throw new Error("Иҷозати сенсори самт дода нашуд.");}
   const handler=e=>{let heading=typeof e.webkitCompassHeading==="number"?e.webkitCompassHeading:(typeof e.alpha==="number"?360-e.alpha:null);if(heading===null)return;const arrow=document.getElementById("qiblaArrow");if(arrow)arrow.style.transform="rotate("+(bearing-heading)+"deg)";if(status)status.textContent="Қутбнамо фаъол аст. Телефонро оҳиста гардонед ва самти тирро ба Каъба рост кунед.";};
   window.addEventListener("deviceorientation",handler);status.textContent="Сенсори самт фаъол карда шуд.";
  }catch(err){status.textContent=err.message||"Сенсор дастрас нест.";}
 });
}


function renderNamaz(){
 const main=document.getElementById("main");if(!main)return;
 const steps=[
  ["Омодагӣ ба намоз","Аввал таҳорат кунед, либос ва ҷойи намозро пок нигоҳ доред, авратро пӯшонед ва рӯ ба қибла истед. Вақти намоз бояд дохил шуда бошад.","Ниятро дар дил кунед. Барои намози фарз муайян кунед, ки кадом намозро мехонед.","<svg viewBox='0 0 120 90' role='img' aria-label='Омодагӣ ва рӯ ба қибла'><path d='M22 70h76M60 12v45m-12-12 12 12 12-12' stroke='#075b46' stroke-width='4' fill='none' stroke-linecap='round' stroke-linejoin='round'/><path d='M38 70V50h44v20' fill='#d9e9df' stroke='#075b46' stroke-width='3'/></svg>"],
  ["Такбири таҳрима","Дастҳоро боло бардошта, «Аллоҳу акбар» гӯед ва дастҳоро бибандед. Дар қиёми намоз ба ҷойи саҷда нигоҳ кунед.","Бо ин такбир намоз оғоз мешавад. Баъд аз он сухани оддӣ гуфтан намозро мешиканад.","<svg viewBox='0 0 120 90' role='img' aria-label='Такбири оғоз'><circle cx='60' cy='20' r='9' fill='#e8c8ae' stroke='#075b46' stroke-width='2'/><path d='M60 30v35M60 39 35 15M60 39 85 15M44 65h32' stroke='#075b46' stroke-width='5' stroke-linecap='round' fill='none'/></svg>"],
  ["Қиём: хондани қироат","Дар ҳолати истода аввал сано, баъд «Аъузу биллоҳ» ва «Бисмиллоҳ», сипас сураи Фотиҳа хонда мешавад. Баъди Фотиҳа дар ду ракъати аввал ва дар намозҳои суннату нафл сура ё чанд оят хонед.","Дар ракъатҳои сеюм ва чоруми намози фарз, одатан танҳо Фотиҳа хонда мешавад. Қироатро бо тартиби дуруст омӯзед.","<svg viewBox='0 0 120 90' role='img' aria-label='Қиём ва қироат'><circle cx='60' cy='17' r='9' fill='#e8c8ae' stroke='#075b46' stroke-width='2'/><path d='M60 27v40M60 36 46 48M60 36 74 48M60 67 47 82M60 67 73 82' stroke='#075b46' stroke-width='5' stroke-linecap='round' fill='none'/><path d='M42 39h36' stroke='#c9a34e' stroke-width='4'/></svg>"],
  ["Рукуъ","«Аллоҳу акбар» гуфта ба рукуъ равед. Пуштро рост нигоҳ доред, дастҳоро ба зону гузоред ва ором шавед. Се бор «Субҳона раббиял-азим» гӯед.","Дар рукуъ шитоб накунед; бадан бояд ором гирад.","<svg viewBox='0 0 120 90' role='img' aria-label='Ҳолати рукуъ'><circle cx='85' cy='30' r='8' fill='#e8c8ae' stroke='#075b46' stroke-width='2'/><path d='M78 38 48 48 25 49M48 48 43 69M48 48 67 70M25 49 16 61M67 70 79 82' stroke='#075b46' stroke-width='5' fill='none' stroke-linecap='round'/></svg>"],
  ["Қавма: рост истодан","Аз рукуъ бархезед ва «Самиъаллоҳу лиман ҳамидаҳ» гӯед. Ҳангоми рост шудан «Раббано лакал ҳамд» гӯед.","Пеш аз саҷда пурра рост шуда, каме ором истед.","<svg viewBox='0 0 120 90' role='img' aria-label='Рост шудан аз рукуъ'><circle cx='60' cy='17' r='9' fill='#e8c8ae' stroke='#075b46' stroke-width='2'/><path d='M60 27v40M60 38 44 50M60 38 76 50M60 67 47 82M60 67 73 82' stroke='#075b46' stroke-width='5' stroke-linecap='round' fill='none'/></svg>"],
  ["Саҷдаи аввал","«Аллоҳу акбар» гуфта ба саҷда равед. Пешонӣ ва бинӣ, ду кафи даст, ду зону ва ангуштони пой ба замин бошанд. Се бор «Субҳона раббиял-аъло» гӯед.","Саҷда бояд бо оромӣ анҷом шавад. Ангуштони пой ба тарафи қибла гарданд.","<svg viewBox='0 0 120 90' role='img' aria-label='Ҳолати саҷда'><circle cx='23' cy='54' r='7' fill='#e8c8ae' stroke='#075b46' stroke-width='2'/><path d='M30 57 57 61 78 62 95 72M57 61 67 77M78 62 83 79M30 57 16 72M95 72 104 72' stroke='#075b46' stroke-width='5' stroke-linecap='round' fill='none'/><path d='M10 82h100' stroke='#c9a34e' stroke-width='3'/></svg>"],
  ["Ҷалса: байни ду саҷда","«Аллоҳу акбар» гуфта аз саҷда бархоста, байни ду саҷда ором нишинед. Каме таваққуф кунед.","Пас аз нишастан бо «Аллоҳу акбар» саҷдаи дуюмро анҷом диҳед.","<svg viewBox='0 0 120 90' role='img' aria-label='Нишастан байни саҷдаҳо'><circle cx='65' cy='20' r='8' fill='#e8c8ae' stroke='#075b46' stroke-width='2'/><path d='M65 29 60 52 36 61 19 61M60 52 82 62 98 62M60 52 51 75' stroke='#075b46' stroke-width='5' fill='none' stroke-linecap='round'/></svg>"],
  ["Саҷдаи дуюм","Боз саҷда кунед ва се бор «Субҳона раббиял-аъло» гӯед. Бо ин як ракъат анҷом меёбад.","Барои ракъати дуюм бархезед ва қироатро такрор кунед.","<svg viewBox='0 0 120 90' role='img' aria-label='Саҷдаи дуюм'><circle cx='23' cy='54' r='7' fill='#e8c8ae' stroke='#075b46' stroke-width='2'/><path d='M30 57 57 61 78 62 95 72M57 61 67 77M78 62 83 79M30 57 16 72' stroke='#075b46' stroke-width='5' stroke-linecap='round' fill='none'/><path d='M10 82h100' stroke='#c9a34e' stroke-width='3'/></svg>"],
  ["Қаъдаи охир ва салом","Дар ракъати охир нишаста «Аттаҳиёт», салавот ва дуои маъсурро хонед. Сипас ба рост ва чап рӯ гардонда «Ассалому алайкум ва раҳматуллоҳ» гӯед.","Дар намози ду ракъат қаъда баъди ракъати дуюм аст. Дар намози се ё чор ракъат баъди ракъати дуюм низ нишасти аввал мешавад.","<svg viewBox='0 0 120 90' role='img' aria-label='Нишастани охири намоз'><circle cx='60' cy='18' r='8' fill='#e8c8ae' stroke='#075b46' stroke-width='2'/><path d='M60 27 60 52 39 65 21 65M60 52 82 65 99 65M60 52 48 77' stroke='#075b46' stroke-width='5' fill='none' stroke-linecap='round'/><path d='M17 82h86' stroke='#c9a34e' stroke-width='3'/></svg>"]
 ];
 main.innerHTML='<article class="content-panel namaz-page"><div class="eyebrow">ОМӮЗИШИ ИБОДАТ · МАЗҲАБИ ҲАНАФӢ</div><h1>Тарзи хондани намоз</h1><p class="namaz-intro">Ин дастур тартиби умумии намози ду ракъатро нишон медиҳад. Ҳар ҳаракатро бо оромӣ иҷро кунед ва талаффузи матнҳои арабиро аз қории соҳибихтисос омӯзед.</p><div class="namaz-warning"><b>Пеш аз намоз:</b> покии бадан, либос ва ҷой; таҳорат; пӯшидани аврат; дохил шудани вақт; рӯ ба қибла будан ва ният.</div><h2>Қадам ба қадам</h2><div class="namaz-steps">'+steps.map((s,i)=>'<section class="namaz-step"><div class="namaz-picture">'+s[3]+'</div><div><span class="wudu-number">ҚАДАМИ '+(i+1)+'</span><h3>'+s[0]+'</h3><p>'+s[1]+'</p><small>'+s[2]+'</small></div></section>').join("")+'</div><section class="namaz-rakats"><h2>Тартиби ракъатҳо</h2><ul><li><b>Намози 2 ракъат:</b> ҳар ду ракъат бо Фотиҳа ва сура; баъди ракъати дуюм қаъдаи охир ва салом.</li><li><b>Намози 3 ракъат (фарзи шом):</b> ду ракъати аввал бо Фотиҳа ва сура; баъди ракъати дуюм қаъдаи аввал; ракъати сеюм бо Фотиҳа; баъд қаъдаи охир ва салом.</li><li><b>Намози 4 ракъат (фарз):</b> ду ракъати аввал бо Фотиҳа ва сура; қаъдаи аввал; ракъати сеюм ва чорум бо Фотиҳа; қаъдаи охир ва салом.</li><li><b>Суннат ва нафл:</b> дар ҳар ракъат Фотиҳа ва сура хонда мешавад.</li><li><b>Витри ҳанафӣ:</b> се ракъат аст; дар ракъати сеюм баъди Фотиҳа ва сура такбири қунут гуфта, дуои қунут пеш аз рукуъ хонда мешавад.</li></ul></section><section class="namaz-rakats"><h2>Ракъатҳои панҷ намоз (мазҳаби ҳанафӣ)</h2><div class="namaz-table-wrap"><table class="forms-table"><thead><tr><th>Намоз</th><th>Суннати пеш</th><th>Фарз</th><th>Суннати баъд / Витр</th></tr></thead><tbody><tr><td>Бомдод</td><td>2</td><td>2</td><td>—</td></tr><tr><td>Пешин</td><td>4</td><td>4</td><td>2 суннат</td></tr><tr><td>Аср</td><td>4 (ғайри муаккада)</td><td>4</td><td>—</td></tr><tr><td>Шом</td><td>—</td><td>3</td><td>2 суннат</td></tr><tr><td>Хуфтан</td><td>4 (ғайри муаккада)</td><td>4</td><td>2 суннат + 3 витр воҷиб</td></tr></tbody></table></div><p class="notice">Ин ҷадвал ракъатҳои маъмули суннат ва фарзро ҷамъбаст мекунад; ҷузъиёти намозҳои нафл ва тартиби қироатро бо устод омӯзед.</p></section><section class="namaz-arabic"><h2>Зикрҳои асосӣ</h2><p><b>Такбир:</b></p><p class="wudu-arabic" lang="ar" dir="rtl">اللّٰهُ أَكْبَرُ</p><p><b>Зикри рукуъ:</b></p><p class="wudu-arabic" lang="ar" dir="rtl">سُبْحَانَ رَبِّيَ الْعَظِيمِ</p><p><b>Зикри саҷда:</b></p><p class="wudu-arabic" lang="ar" dir="rtl">سُبْحَانَ رَبِّيَ الْأَعْلَى</p><p class="notice">Ин зикрҳо барои шиносоӣ оварда шудаанд. Қироати пурраи Фотиҳа, Аттаҳиёт, салавот ва дуои қунутро аз матни санҷидашуда ва омӯзгори таҷрибадор омӯзед.</p></section><p class="source-credit">Дастури умумии таълимӣ мувофиқи тартиби маъмули мазҳаби ҳанафӣ. Дар масъалаҳои ҷузъӣ ва ҳолатҳои махсус ба имоми маҳаллӣ ё омӯзгори соҳибихтисос муроҷиат кунед.</p><button type="button" class="bookmark" data-go="prayer">Дидани вақтҳои намоз →</button></article>';
}

function renderWudu(){
 const main=document.getElementById("main");if(!main)return;
 const steps=[
  ["Ният кардан","Дар дил ният кунед, ки барои покӣ таҳорат мегиред. Ниятро бо забон гуфтан шарт нест.","Ният дар дил аст; бо калимаҳои махсус гуфтан воҷиб нест.","<svg viewBox='0 0 120 90' role='img' aria-label='Нишонаи ният'><circle cx='60' cy='38' r='25' fill='#e6efe8' stroke='#075b46' stroke-width='3'/><path d='M48 38l8 8 17-19' fill='none' stroke='#075b46' stroke-width='5' stroke-linecap='round' stroke-linejoin='round'/><path d='M25 78h70' stroke='#c9a34e' stroke-width='4' stroke-linecap='round'/></svg>"],
  ["Бо «Бисмиллоҳ» оғоз кардан","Пеш аз шустани дастҳо «Бисмиллоҳ» гӯед. Ин аз суннатҳои таҳорат аст.","Агар фаромӯш кардед, таҳоратро идома диҳед; аз нав сар кардан шарт нест.","<svg viewBox='0 0 120 90' role='img' aria-label='Оғоз бо Бисмиллоҳ'><circle cx='60' cy='43' r='31' fill='#f7f1df' stroke='#c9a34e' stroke-width='3'/><text x='60' y='52' text-anchor='middle' font-size='22' fill='#075b46'>﷽</text></svg>"],
  ["Дастҳоро шустан","Ҳар ду дастро то банди даст се бор бишӯед. Аввал дасти рост, баъд чап.","Обро байни ангуштон гузаронед.","<svg viewBox='0 0 120 90' role='img' aria-label='Шустани дастҳо'><path d='M40 73V38q0-7 6-7t6 7V18q0-7 6-7t6 7v20-17q0-7 6-7t6 7v20-12q0-7 6-7t6 7v29q0 18-17 18H54q-14 0-14-10Z' fill='#d9e9df' stroke='#075b46' stroke-width='3' stroke-linejoin='round'/><path d='M18 28q-7 10 0 18M28 20q-7 10 0 18' fill='none' stroke='#4a9cc0' stroke-width='3' stroke-linecap='round'/></svg>"],
  ["Даҳонро чайқондан","Бо дасти рост об гирифта, даҳонро се бор чайқонед ва обро берун кунед.","Обро аз ҳад зиёд ба гулӯ нарасонед, махсусан ҳангоми рӯза.","<svg viewBox='0 0 120 90' role='img' aria-label='Чайқондани даҳон'><path d='M24 42q36-34 72 0v18q-36 25-72 0Z' fill='#f3e3d8' stroke='#075b46' stroke-width='3'/><path d='M40 51q20 12 40 0' fill='none' stroke='#b56b5d' stroke-width='4' stroke-linecap='round'/><path d='M60 8v15m-7-8 7 8 7-8' fill='none' stroke='#4a9cc0' stroke-width='3' stroke-linecap='round'/></svg>"],
  ["Биниро шустан","Бо дасти рост каме обро ба бинӣ кашед ва бо дасти чап тоза кунед. Се бор такрор кунед.","Обро ба дарун аз ҳад зиёд накашед.","<svg viewBox='0 0 120 90' role='img' aria-label='Шустани бинӣ'><path d='M60 12q-18 13-17 39l-8 12q-3 8 8 10h25q12-2 8-10l-8-12q-1-26-8-39Z' fill='#f1dfd4' stroke='#075b46' stroke-width='3'/><path d='M60 39v15q-5 5-10 4' fill='none' stroke='#b56b5d' stroke-width='3' stroke-linecap='round'/><path d='M91 25q-8 8 0 15' fill='none' stroke='#4a9cc0' stroke-width='3'/></svg>"],
  ["Рӯйро шустан","Аз баромади мӯй то зери манаҳ ва аз гӯш то гӯш тамоми рӯйро се бор бишӯед.","Ин шустан аз фарзҳои таҳорат аст. Об бояд ба тамоми ҳудуди рӯй расад.","<svg viewBox='0 0 120 90' role='img' aria-label='Шустани рӯй'><ellipse cx='60' cy='43' rx='27' ry='34' fill='#f1dfd4' stroke='#075b46' stroke-width='3'/><path d='M48 40h5m14 0h5M54 58q6 5 12 0' stroke='#075b46' stroke-width='3' stroke-linecap='round' fill='none'/><path d='M20 23q-8 10 0 20m80-20q8 10 0 20' stroke='#4a9cc0' stroke-width='3' fill='none'/></svg>"],
  ["Дастҳоро то оринҷ шустан","Аввал дасти ростро аз нӯги ангуштон то оринҷ се бор бишӯед, баъд дасти чапро.","Оринҷҳо ҳам бояд пурра шуста шаванд. Ин фарз аст.","<svg viewBox='0 0 120 90' role='img' aria-label='Шустани даст то оринҷ'><path d='M26 70q-3-10 5-17l22-18 9-22q3-7 9-4t3 10l-6 20 20 13q8 6 2 14l-9 12H37Z' fill='#d9e9df' stroke='#075b46' stroke-width='3' stroke-linejoin='round'/><path d='M20 17q-7 9 0 17m11-22q-7 9 0 17' stroke='#4a9cc0' stroke-width='3' fill='none'/></svg>"],
  ["Масҳи сар ва гӯшҳо","Дастҳоро тар карда, бо онҳо қисми фарзии сарро масҳ кунед. Сипас даруни гӯшҳоро бо ангуштони ишоратӣ ва пушти гӯшҳоро бо ангуштони калон масҳ кунед.","Дар мазҳаби ҳанафӣ масҳи чоряки сар фарз аст; масҳи тамоми сар суннат мебошад.","<svg viewBox='0 0 120 90' role='img' aria-label='Масҳи сар'><path d='M26 55q0-34 34-34t34 34v17H26Z' fill='#d9e9df' stroke='#075b46' stroke-width='3'/><path d='M35 40q25-20 50 0' fill='none' stroke='#4a9cc0' stroke-width='4' stroke-linecap='round'/><path d='M22 48q-9 0-8 12t12 8m72-20q9 0 8 12t-12 8' fill='#f1dfd4' stroke='#075b46' stroke-width='3'/></svg>"],
  ["Пойҳоро то буҷулак шустан","Аввал пои рост, баъд пои чапро се бор бишӯед. Ангуштон ва байни онҳоро низ бишӯед.","Буҷулакҳо бояд пурра шуста шаванд. Ин фарз аст.","<svg viewBox='0 0 120 90' role='img' aria-label='Шустани пойҳо'><path d='M43 12h25v35q0 8 13 12l16 8q8 5 2 12H35q-9-4-3-13l11-18Z' fill='#d9e9df' stroke='#075b46' stroke-width='3' stroke-linejoin='round'/><path d='M18 27q-8 10 0 18m10-24q-8 10 0 18' stroke='#4a9cc0' stroke-width='3' fill='none'/></svg>"]
 ];
 main.innerHTML='<article class="content-panel wudu-page"><div class="eyebrow">ОМӮЗИШИ ИБОДАТ · МАЗҲАБИ ҲАНАФӢ</div><h1>Тарзи дуруст гирифтани таҳорат</h1><p class="wudu-intro">Таҳоратро бо тартиби зерин иҷро кунед. Ҳар қадамро хонда, амалро оромона анҷом диҳед.</p><div class="wudu-warning"><b>Чор фарзи таҳорат:</b> 1) шустани рӯй; 2) шустани ду даст то оринҷ; 3) масҳи чоряки сар; 4) шустани ду пой то буҷулак. Агар яке аз ин фарзҳо иҷро нашавад, таҳорат дуруст намешавад.</div><h2>Қадам ба қадам</h2><div class="wudu-steps">'+steps.map((s,i)=>'<section class="wudu-step"><div class="wudu-picture">'+s[3]+'</div><div class="wudu-step-copy"><span class="wudu-number">ҚАДАМИ '+(i+1)+'</span><h3>'+s[0]+'</h3><p>'+s[1]+'</p><small>'+s[2]+'</small></div></section>').join("")+'</div><section class="wudu-sunnah"><h2>Суннатҳои муҳим</h2><ul><li>Бо «Бисмиллоҳ» оғоз кардан.</li><li>Мисвок ё тоза кардани дандонҳо, агар имкон бошад.</li><li>Аъзоро се бор шустан; масҳи сар як бор аст.</li><li>Аз дасти рост ва пои рост оғоз кардан.</li><li>Байни ангуштони дасту пойро хуб шустан.</li></ul></section><section class="wudu-after"><h2>Пас аз таҳорат</h2><p>Шаҳодатайнро хондан мустаҳаб аст:</p><p class="wudu-arabic" lang="ar" dir="rtl">أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ</p><p>Маъно: «Гувоҳӣ медиҳам, ки маъбуди барҳақ ҷуз Аллоҳ нест ва гувоҳӣ медиҳам, ки Муҳаммад банда ва фиристодаи Ӯст».</p></section><section class="wudu-invalid"><h2>Чӣ чиз таҳоратро мешиканад?</h2><ul><li>Баромадани пешоб, наҷосат ё бод.</li><li>Ҷорӣ шудани хун ё чирк аз ҷойи захм (мувофиқи шарти мазҳаби ҳанафӣ).</li><li>Қай кардани даҳонпур.</li><li>Хоби сахте, ки идрок аз байн меравад.</li><li>Беҳушӣ ё мастӣ.</li></ul><p class="notice">Масъалаҳои ҷузъӣ метавонанд шарт дошта бошанд. Барои ҳолатҳои махсус аз олими боэътимоди ҳанафӣ пурсед.</p></section><p class="source-credit">Ин дастури омӯзишӣ мувофиқи тартиби маъмули мазҳаби ҳанафӣ таҳия шудааст. Барои санҷиши амалии шустан ва масҳ аз омӯзгори соҳибихтисос истифода баред.</p><button type="button" class="bookmark" data-go="namaz">Гузаштан ба вақтҳои намоз →</button></article>';
}

const originalRender=render;
render=function(key){
 if(key==="wudu"){renderWudu();document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page==="wudu"));document.getElementById("sidebar")?.classList.remove("open");}
 else if(key==="namaz"){renderNamaz();document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page==="namaz"));document.getElementById("sidebar")?.classList.remove("open");}
 else if(key==="qibla"){renderQibla();document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page==="qibla"));document.getElementById("sidebar")?.classList.remove("open");}
 else if(key==="duas"){originalRender("adhkar");document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page==="duas"));document.getElementById("sidebar")?.classList.remove("open");}
 else if(key==="more"){document.getElementById("main").innerHTML='<article class="content-panel"><div class="eyebrow">ИМКОНИЯТҲО</div><h1>Бахшҳои иловагӣ</h1><div class="more-grid"><button class="lesson-card" data-page="qibla">Самти қибла</button><button class="lesson-card" data-page="tasbih">Тасбеҳ</button><button class="lesson-card" data-page="daily">Ояти рӯз</button><button class="lesson-card" data-page="adhkar">Дуо ва зикр</button><button class="lesson-card" data-page="progress">Пешрафти омӯзиш</button><button class="lesson-card" data-page="changes">Навгониҳои барнома</button><button class="lesson-card" data-page="about">Дар бораи барнома</button></div></article>';document.getElementById("sidebar")?.classList.remove("open");}
 else if(key==="changes"){document.getElementById("main").innerHTML='<article class="content-panel"><div class="eyebrow">ТАЪРИХИ НАВСОЗӢ</div><h1>Навгониҳо ва ислоҳи хатогиҳо</h1><h2>Нусхаи васеъшуда</h2><ul><li>Логотипи нави Қуръон ва Каъба.</li><li>Матни 114 сура ва 6 236 оят.</li><li>Тарҷумаи тоҷикӣ аз QuranEnc бо манбаъ.</li><li>Қироати аудиоии сураҳо.</li><li>Ояти рӯз, ҷустуҷӯи оят ва тасбеҳи электронӣ.</li><li>Дуо ва зикрҳо аз маҷмӯаи Ҳиснул-муслим тавассути OpenDua.</li><li>Соати маҳаллӣ ва ҷадвали панҷвақтаи намоз аз Маркази исломии Тоҷикистон.</li><li>Самти қибла ва қутбнамои сенсорӣ.</li><li>Навсозии захираи офлайн ва санҷиши автоматии маълумот.</li></ul><p class="notice">Ҳар навсозӣ пеш аз нашр санҷиши техникӣ ва санҷиши манбаи мазмуни динӣ талаб мекунад.</p></article>';document.getElementById("sidebar")?.classList.remove("open");}
 else originalRender(key);
 const active=key==="surahs"?"surahs":key==="prayer"||key==="namaz"?"prayer":key==="home"?"home":key==="lessons"||key==="start"?"lessons":(key==="adhkar"||key==="duas")?"duas":key;
 document.querySelectorAll(".bottom-tab").forEach(b=>b.classList.toggle("active",b.dataset.bottomPage===active));
};
const nav=document.getElementById("nav");
if(nav&&!nav.querySelector('[data-page="qibla"]')){const b=document.createElement("button");b.className="nav-link";b.dataset.page="qibla";b.innerHTML="⌖ <span>Самти қибла</span>";nav.appendChild(b);}
if(nav&&!nav.querySelector('[data-page="changes"]')){const b=document.createElement("button");b.className="nav-link";b.dataset.page="changes";b.innerHTML="↻ <span>Навгониҳо</span>";nav.appendChild(b);}
const bottom=document.createElement("nav");bottom.className="bottom-nav";bottom.setAttribute("aria-label","Менюи асосӣ");
[["home","⌂","Асосӣ"],["lessons","▤","Дарсҳо"],["surahs","۞","Сураҳо"],["duas","♡","Дуоҳо"],["prayer","◷","Намозҳо"]].forEach(([page,icon,label])=>{const b=document.createElement("button");b.className=page==="home"?"bottom-tab active":"bottom-tab";b.dataset.bottomPage=page;b.innerHTML='<span class="bottom-icon">'+icon+'</span><small>'+label+'</small>';bottom.appendChild(b);});
document.body.appendChild(bottom);
document.addEventListener("click",e=>{const tab=e.target.closest(".bottom-tab");if(tab)render(tab.dataset.bottomPage);const refresh=e.target.closest("#refreshPrayer");if(refresh){const status=document.getElementById("prayerStatus");if(status)status.textContent="Ҷадвали расмӣ аз нав гирифта мешавад…";render("namaz");}});
if(window.__rqClock)clearInterval(window.__rqClock);clock();window.__rqClock=setInterval(clock,1000);
})();
