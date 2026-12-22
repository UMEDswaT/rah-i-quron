/* Роҳи Қуръон — бахшҳои иловагӣ. Матни оятҳо аз Tanzil тағйир дода намешавад. */
(function(){
"use strict";
const nav=document.getElementById("nav");
const main=document.getElementById("main");
const quran=()=>Array.isArray(window.QURAN_SHORT_SURAHS)?window.QURAN_SHORT_SURAHS:[];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const addNav=(id,label,icon)=>{if(nav&&!nav.querySelector('[data-page="'+id+'"]')){const b=document.createElement("button");b.className="nav-link";b.dataset.page=id;b.innerHTML=icon+' <span>'+label+'</span>';nav.appendChild(b);}};
addNav("daily","Ояти рӯз","۞");
addNav("adhkar","Дуо ва зикр","☪");
addNav("tasbih","Тасбеҳ","●");
addNav("qsearch","Ҷустуҷӯи оят","⌕");
const attribution="OpenDua dataset v0.0.5 (https://opendua.org), by Ihsan Labs at the Human Development Fund. Based on Hisn al-Muslim by Sa'id ibn Ali ibn Wahf al-Qahtani. OpenDua editorial text, dataset structure and the recitation by Muhammad Jumah are licensed CC BY 4.0. OpenDua makes no ownership claim over the underlying religious texts.";
function shell(title,sub,body){return '<article class="content-panel feature-panel"><span class="eyebrow">РОҲИ ҚУРЪОН</span><h1>'+title+'</h1><p>'+sub+'</p>'+body+'</article>';}
function renderFeature(key){
 const views={
 daily:()=>{const all=quran();if(!all.length)return shell("Ояти рӯз","Маълумоти сураҳо ҳоло бор нашудааст.","");const day=Math.floor(Date.now()/86400000);const s=all[(day*17)%all.length];const n=(day*31)%s.ayahs.length;return shell("Ояти рӯз","Ҳар рӯз як оят барои мутолиа ва тадаббур.",'<div class="daily-verse"><p class="quran-arabic" dir="rtl" lang="ar">'+esc(s.ayahs[n])+'</p><p class="notice">'+esc(s.tg)+' · сураи '+s.id+' · ояти '+(n+1)+'</p><button class="primary" data-open-daily="'+s.id+'" data-ayah="'+(n+1)+'">Кушодани сура</button></div><p class="source-credit">Матни арабӣ: Tanzil Project, Uthmani 1.1.</p>');},
 tasbih:()=>shell("Тасбеҳи электронӣ","Шумораи зикр дар ҳамин телефон нигоҳ дошта мешавад.",'<div class="tasbih-box"><div id="tasbihCount" class="tasbih-count">0</div><button id="tasbihTap" class="primary tasbih-tap">Зикр кардам</button><div class="surah-controls"><button id="tasbihMinus">− 1</button><button id="tasbihReset">Аз нав</button><button id="tasbih33">Ҳадаф 33</button><button id="tasbih99">Ҳадаф 99</button></div><p id="tasbihGoal" class="notice">Ҳадаф интихоб нашудааст.</p><p id="tasbihStatus" class="source-credit" role="status" aria-live="polite">Шумора дар ҳамин телефон нигоҳ дошта мешавад.</p></div>'),
 qibla:()=>shell("Самти қибла","Самт аз ҷойгиршавии ҳозира ва қутбнамои дастгоҳ ҳисоб карда мешавад.",'<div class="qibla-box"><div class="qibla-compass" aria-label="Нишондиҳандаи самти қибла"><div class="qibla-compass-ring"><span class="qibla-north">Ш</span><span class="qibla-south">Ҷ</span><span class="qibla-east">Шр</span><span class="qibla-west">Ғр</span><div id="qiblaNeedle" class="qibla-needle"><span>▲</span></div><div class="qibla-center">К</div></div></div><p id="qiblaBearing" class="qibla-bearing">Самт ҳанӯз муайян нашудааст.</p><button id="qiblaStart" class="primary">Муайян кардани қибла</button><p id="qiblaStatus" class="notice" role="status" aria-live="polite">Барои ҳисоб ҷойгиршавӣ ва барои гардиши қутбнамо иҷозати дастгоҳ лозим аст. Саҳифаро тавассути HTTPS кушоед.</p><p class="source-credit">Ҳисоб аз координатаҳои Каъба анҷом дода мешавад. Қутбнамои телефон метавонад аз таъсири оҳан ва магнитҳо хато кунад; пеш аз намоз самтро бо нишонаи боэътимоди маҳаллӣ муқоиса кунед.</p></div>'),
 progress:()=>renderProgress(),
 qsearch:()=>shell("Ҷустуҷӯи оятҳо","Ҷустуҷӯ дар матни арабии ҳамаи 114 сура. Барои ҷустуҷӯи маънои тоҷикӣ тарҷумаи сураро кушоед.",'<input id="quranSearchInput" class="search" type="search" placeholder="Калимаи арабиро ворид кунед…"><p id="quranSearchCount" class="notice">Калимаи арабиро ҷустуҷӯ кунед.</p><div id="quranSearchResults" class="surah-list"></div>'),
 adhkar:()=>shell("Дуо ва зикрҳои рӯзмарра","Маҷмӯаи Ҳиснул-муслим. Матни арабӣ ва истиноди манбаъ аз OpenDua бор карда мешаванд.",'<div class="surah-controls"><button class="bookmark" data-adhkar-load>Бор кардани рӯйхати зикрҳо</button></div><div id="adhkarStatus" class="notice">Барои гирифтани рӯйхати пурра интернет лозим аст. Матнҳои тасдиқнашуда илова карда намешаванд.</div><div id="adhkarList" class="surah-list"></div><div id="adhkarDetail"></div><p class="source-credit">'+esc(attribution)+' <a href="https://opendua.org/licence/data" target="_blank" rel="noopener">Иҷозатнома</a>.</p>')
 };
 main.innerHTML=views[key]();
 if(key==="tasbih"){const count=document.getElementById("tasbihCount");if(count)count.textContent=String(getCount());updateGoal();}
 document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===key));
 document.getElementById("sidebar")?.classList.remove("open");
}

const baseOpenSurah=openSurah;
openSurah=function(id){
 baseOpenSurah(id);
 const detail=document.getElementById("surahContent");
 if(!detail||detail.querySelector("[data-surah-audio]"))return;
 const player=document.createElement("section");player.className="audio-panel";player.dataset.surahAudio="true";
 const h=document.createElement("h3");h.textContent="Қироати сура";
 const p=document.createElement("p");p.className="source-credit";p.textContent="Қироати шайх Мишорӣ Рошид Ал-Афосӣ · пахши онлайн.";
 const audio=document.createElement("audio");audio.controls=true;audio.preload="none";audio.style.width="100%";
 audio.src="https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/"+Number(id)+".mp3";
 player.append(h,p,audio);const verses=detail.querySelector(".quran-verses");if(verses)verses.before(player);else detail.appendChild(player);
};

const previousRender=window.render;
if(typeof previousRender==="function"){
 window.render=function(key){if(["daily","adhkar","tasbih","qsearch","qibla"].includes(key))renderFeature(key);else previousRender(key);};
}
// render() in the original classic script is a global lexical binding; replace it directly.
try{const original=render;render=function(key){if(["daily","adhkar","tasbih","qsearch"].includes(key))renderFeature(key);else original(key);};}catch(_){}
function readProgressArray(key){
 try{const a=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(a)?a:[]}catch(_){return []}
}
function renderProgress(){
 const course=readProgressArray("rqCourseCompleted").filter(n=>Number.isInteger(n)&&n>=0&&n<18);
 const memorized=readProgressArray("rqMemorizedSurahs").filter(n=>[1,105,106,107,108,109,110,112,113,114].includes(n));
 const saved=readProgressArray("rqSaved");
 const pct=Math.round(course.length/18*100);
 return shell("Пешрафти омӯзиш","Натиҷаи дарсҳо ва сураҳои азёдшударо дар ҳамин телефон бинед.",'<div class="progress-dashboard"><div class="progress-stat-grid"><div class="progress-stat"><strong>'+course.length+'/18</strong><span>Дарсҳои анҷомёфта</span></div><div class="progress-stat"><strong>'+memorized.length+'/10</strong><span>Сураҳои азёдшуда</span></div><div class="progress-stat"><strong>'+saved.length+'</strong><span>Дарсҳои нигоҳдошта</span></div></div><h2>Курси омӯзишӣ</h2><div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="18" aria-valuenow="'+course.length+'"><span style="width:'+pct+'%"></span></div><p class="notice">'+pct+'% · '+course.length+' аз 18 дарс анҷом ёфтааст.</p><button class="primary" data-go="start">Идома додани дарсҳо →</button><h2>Сураҳои азёдшуда</h2><p class="notice">'+memorized.length+' аз 10 сура қайд шудааст. Барои тағйир додан ба бахши азёдкунӣ гузаред.</p><button class="bookmark" data-go="memorize">Кушодани сураҳои азёдкунӣ →</button><p class="source-credit">Маълумот танҳо дар хотираи ҳамин браузер/телефон нигоҳ дошта мешавад. Ҳангоми пок кардани маълумоти браузер пешрафт метавонад нест шавад.</p></div>');
}
function normalizeArabic(value){
 return String(value||"").normalize("NFC")
  .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,"")
  .replace(/[\u0640\s]/g,"")
  .replace(/[أإآٱ]/g,"ا")
  .replace(/ى/g,"ي");
}
function openSurahAtAyah(surahId,ayahNumber){
 render("surahs");
 openSurah(Number(surahId));
 const rows=document.querySelectorAll("#surahContent .quran-ayah");
 const target=rows[Number(ayahNumber)-1];
 if(target){
  target.classList.add("ayah-focus");
  target.scrollIntoView({behavior:"smooth",block:"center"});
  window.setTimeout(()=>target.classList.remove("ayah-focus"),2400);
 }
}
function searchQuran(value){
 const term=normalizeArabic(value.trim());const out=document.getElementById("quranSearchResults"),count=document.getElementById("quranSearchCount");if(!out||!count)return;
 out.replaceChildren();if(!term){count.textContent="Калимаи арабиро ҷустуҷӯ кунед.";return;}
 let found=0;for(const s of quran()){for(let i=0;i<s.ayahs.length;i++){if(normalizeArabic(s.ayahs[i]).includes(term)){found++;if(found<=100){const b=document.createElement("button");b.className="surah-card";b.innerHTML="<strong>"+esc(s.tg)+" · ояти "+(i+1)+"</strong><span class='surah-card-arabic' dir='rtl'>"+esc(s.ayahs[i])+"</span>";b.addEventListener("click",()=>openSurahAtAyah(s.id,i+1));out.appendChild(b);}}}}
 count.textContent="Ёфт шуд: "+found+" оят"+(found>100?" · 100 натиҷаи аввал нишон дода шуд":"");
}
function getCount(){try{return Math.max(0,Number(localStorage.getItem("rqTasbih")||0)||0)}catch(_){return 0}}
function getGoal(){try{const n=Number(localStorage.getItem("rqTasbihGoal")||0);return n===33||n===99?n:0}catch(_){return 0}}
function setCount(n){
 const value=Math.max(0,Math.floor(Number(n)||0));let saved=true;
 try{localStorage.setItem("rqTasbih",String(value))}catch(_){saved=false}
 const el=document.getElementById("tasbihCount");if(el)el.textContent=String(value);
 updateGoal(value);const status=document.getElementById("tasbihStatus");
 if(status)status.textContent=saved?"Шумора дар ҳамин телефон нигоҳ дошта мешавад.":"Нигоҳдорӣ нашуд — хотираи дастгоҳро санҷед.";
 return saved;
}
function updateGoal(count=getCount()){
 const g=document.getElementById("tasbihGoal");if(g)g.textContent=goal?"Ҳадаф: "+goal+" · боқимонда: "+Math.max(0,goal-count)+(count>=goal?" · ҳадаф иҷро шуд.":""):"Ҳадаф интихоб нашудааст.";
}
let goal=getGoal();
document.addEventListener("click",async e=>{
 if(e.target.closest("#tasbihTap"))setCount(getCount()+1);
 if(e.target.closest("#tasbihMinus"))setCount(getCount()-1);
 if(e.target.closest("#tasbihReset"))setCount(0);
 if(e.target.closest("#tasbih33")||e.target.closest("#tasbih99")){
  goal=e.target.closest("#tasbih33")?33:99;let saved=true;
  try{localStorage.setItem("rqTasbihGoal",String(goal))}catch(_){saved=false}
  updateGoal();const status=document.getElementById("tasbihStatus");
  if(status)status.textContent=saved?"Ҳадаф нигоҳ дошта шуд.":"Ҳадаф нигоҳ дошта нашуд — хотираи дастгоҳро санҷед.";
 }
 if(e.target.closest("#qiblaStart"))startQibla();
 if(e.target.closest("[data-open-daily]")){const b=e.target.closest("[data-open-daily]");openSurahAtAyah(Number(b.dataset.openDaily),Number(b.dataset.ayah||1));}
 if(e.target.closest("[data-adhkar-load]"))loadAdhkar();
});
document.addEventListener("input",e=>{if(e.target.id==="quranSearchInput")searchQuran(e.target.value);});
let qiblaBearingValue=null,qiblaOrientationHandler=null;
function bearingToKaaba(lat,lon){
 const rad=Math.PI/180,phi1=lat*rad,phi2=21.4225*rad,dl=(39.8262-lon)*rad;
 const y=Math.sin(dl),x=Math.cos(phi1)*Math.tan(phi2)-Math.sin(phi1)*Math.cos(dl);
 return (Math.atan2(y,x)/rad+360)%360;
}
function startQibla(){
 const status=document.getElementById("qiblaStatus"),bearing=document.getElementById("qiblaBearing");
 if(!status||!bearing)return;
 if(!window.isSecureContext){status.textContent="Қутбнамо ва ҷойгиршавӣ танҳо дар пайвасти бехатари HTTPS кор мекунанд.";return;}
 if(!navigator.geolocation){status.textContent="Ҷойгиршавии дастгоҳ дастгирӣ намешавад.";return;}
 status.textContent="Ҷойгиршавии дастгоҳ муайян мешавад…";
 let sensorPermission=Promise.resolve("granted");
 if(typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function"){
  try{sensorPermission=DeviceOrientationEvent.requestPermission().catch(()=> "denied");}catch(_){sensorPermission=Promise.resolve("denied");}
 }
 navigator.geolocation.getCurrentPosition(pos=>{
  qiblaBearingValue=bearingToKaaba(pos.coords.latitude,pos.coords.longitude);
  bearing.textContent="Самти қибла нисбат ба шимоли ҳақиқӣ: "+Math.round(qiblaBearingValue)+"°";
  status.textContent="Самти ҳисобшуда омода аст. Қутбнаморо фаъол кунед ва телефонро ҳамвор нигоҳ доред.";
  const needle=document.getElementById("qiblaNeedle");if(needle)needle.style.transform="rotate("+qiblaBearingValue+"deg)";
  enableQiblaCompass(status,sensorPermission);
 },err=>{
  status.textContent=err.code===1?"Иҷозати ҷойгиршавӣ дода нашуд. Аз танзимоти браузер иҷозат диҳед.":err.code===2?"Ҷойгиршавӣ муайян нашуд. GPS ё интернетро фаъол кунед.":"Муайян кардани ҷойгиршавӣ вақтро гузашт; бори дигар кӯшиш кунед.";
 },{enableHighAccuracy:true,timeout:15000,maximumAge:60000});
}
async function enableQiblaCompass(status,sensorPermission){
 try{
  if(typeof DeviceOrientationEvent==="undefined"){status.textContent+=" Қутбнамои рақамӣ дар ин дастгоҳ дастгирӣ намешавад; дараҷаи ҳисобшударо истифода баред.";return;}
  const permission=await sensorPermission;
  if(permission!=="granted"){status.textContent+=" Иҷозати қутбнамо дода нашуд.";return;}
  if(qiblaOrientationHandler){window.removeEventListener("deviceorientationabsolute",qiblaOrientationHandler,true);window.removeEventListener("deviceorientation",qiblaOrientationHandler,true);}
  qiblaOrientationHandler=e=>{
   let heading=Number.isFinite(e.webkitCompassHeading)?e.webkitCompassHeading:(Number.isFinite(e.alpha)?(360-e.alpha)%360:null);
   if(heading===null)return;
   const needle=document.getElementById("qiblaNeedle");if(needle)needle.style.transform="rotate("+((qiblaBearingValue-heading+360)%360)+"deg)";
   status.textContent="Қутбнамо фаъол аст. Телефонро ҳамвор нигоҳ доред ва аз ашёи оҳанӣ дур кунед.";
  };
  window.addEventListener("deviceorientationabsolute",qiblaOrientationHandler,true);
  window.addEventListener("deviceorientation",qiblaOrientationHandler,true);
 }catch(_){status.textContent+=" Иҷозати қутбнамо дастрас нашуд. Дараҷаи ҳисобшуда нишон дода шудааст.";}
}
async function getOpenDuaData(cacheKey,url){
 const cached=window.RQNetwork?.getPersistent?await window.RQNetwork.getPersistent(cacheKey):window.RQNetwork?.cacheGet(cacheKey);
 if(window.RQNetwork&&!window.RQNetwork.online()){
  if(cached)return {data:cached,cached:true};
  throw new Error("Интернет нест ва ин маълумот ҳанӯз дар телефон нигоҳ дошта нашудааст.");
 }
 try{
  const response=await (window.RQNetwork?window.RQNetwork.fetchResponse(url,{headers:{Accept:"application/json"},timeout:14000,retries:1}):fetch(url,{headers:{Accept:"application/json"}}));
  if(!response.ok)throw new Error("Ҷавоби сервер: "+response.status);
  const data=await response.json();if(window.RQNetwork?.setPersistent)await window.RQNetwork.setPersistent(cacheKey,data);else window.RQNetwork?.cacheSet(cacheKey,data);
  return {data,cached:false};
 }catch(error){if(cached)return {data:cached,cached:true};throw error;}
}
async function loadAdhkar(){
 const status=document.getElementById("adhkarStatus"),list=document.getElementById("adhkarList");if(!status||!list)return;
 status.textContent="Рӯйхати зикрҳо бор мешавад…";list.replaceChildren();
 try{
  const result=await getOpenDuaData("adhkar:chapters","https://api.opendua.org/v2/collections/hisn-al-muslim/chapters");
  const payload=result.data,chapters=Array.isArray(payload)?payload:(payload.chapters||payload.data?.chapters||payload.data||[]);
  if(!Array.isArray(chapters)||!chapters.length)throw new Error("Шакли маълумоти бобҳои OpenDua тасдиқ нашуд.");
  chapters.forEach(ch=>{const b=document.createElement("button");b.className="surah-card";b.textContent=ch.title||ch.name||("Боби "+(ch.number||""));b.addEventListener("click",()=>loadChapter(ch));list.appendChild(b);});
  status.textContent="Бобҳо: "+chapters.length+". "+(result.cached?"Нусхаи нигоҳдошташуда истифода шуд.":"Аз OpenDua нав шуд.")+" Барои дидани матн бобро интихоб кунед.";
 }catch(err){status.textContent=(err.message||"Хато ҳангоми боркунӣ.")+" Пайвасти интернетро санҷед. Матни тахминӣ нишон дода намешавад.";}
}
async function loadChapter(ch){
 const detail=document.getElementById("adhkarDetail");if(!detail)return;detail.textContent="Матни боб бор мешавад…";
 try{
  if(!ch||!ch.id)throw new Error("Рақами боби OpenDua ёфт нашуд.");
  const result=await getOpenDuaData("adhkar:chapter:"+ch.id,"https://api.opendua.org/v2/collections/hisn-al-muslim/chapters/"+encodeURIComponent(ch.id)+"/entries");
  const payload=result.data,entries=Array.isArray(payload)?payload:(payload.entries||payload.data?.entries||payload.data||payload.result||[]);
  detail.replaceChildren();const h=document.createElement("h2");h.textContent=ch.title||"Зикрҳо";detail.appendChild(h);
  if(!Array.isArray(entries)||!entries.length){detail.textContent="Дар ҷавоби сервер матни сабтҳо нест.";return;}
  if(result.cached){const note=document.createElement("p");note.className="notice";note.textContent="Нусхаи қаблан нигоҳдошташуда нишон дода мешавад.";detail.appendChild(note);}
  entries.forEach(entry=>{const b=document.createElement("button");b.className="surah-card";b.textContent=entry.title||entry.id||"Дуо";b.addEventListener("click",()=>loadEntry(entry));detail.appendChild(b);});
 }catch(err){detail.textContent="Матни боб дастрас нашуд: "+(err.message||"хатои номаълум");}
}
async function loadEntry(entry){
 const detail=document.getElementById("adhkarDetail");if(!detail||!entry.id)return;
 detail.textContent="Дуо бор мешавад…";
 try{
  const result=await getOpenDuaData("adhkar:entry:"+entry.id,"https://api.opendua.org/v2/entries/"+encodeURIComponent(entry.id));
  const data=result.data,root=data.entry||data.data||data;
  const blocks=[],recordings=[];
  function walk(x){
   if(!x||typeof x!=="object")return;
   if(Array.isArray(x)){x.forEach(walk);return;}
   if(x.dua&&x.dua.arabic)blocks.push(x.dua);
   if(Array.isArray(x.recordings))recordings.push(...x.recordings);
   for(const [k,v] of Object.entries(x))if(k!=="dua"&&k!=="recordings")walk(v);
  }
  walk(root);detail.replaceChildren();const h=document.createElement("h2");h.textContent=root.title||entry.title||"Дуо";detail.appendChild(h);
  if(result.cached){const note=document.createElement("p");note.className="notice";note.textContent="Нусхаи нигоҳдошташуда аз хотираи телефон.";detail.appendChild(note);}
  if(!blocks.length){detail.textContent="Матни арабии ин сабт аз API гирифта нашуд; барои пешгирии хато намоиш дода нашуд.";return;}
  blocks.forEach(d=>{
   const p=document.createElement("p");p.className="quran-arabic";p.dir="rtl";p.lang="ar";p.textContent=d.arabic;detail.appendChild(p);
   if(d.transliteration){const t=document.createElement("p");t.textContent="Талаффуз: "+d.transliteration;detail.appendChild(t);}
   if(d.translation){const tr=document.createElement("p");tr.textContent="Маъно (англисӣ; тарҷумаи тоҷикӣ ҳоло дастрас нест): "+d.translation;detail.appendChild(tr);}
   (d.references||[]).forEach(ref=>{const r=document.createElement("p");r.className="source-credit";r.textContent=ref.source||ref.text||JSON.stringify(ref);detail.appendChild(r);});
  });
  if(root.sourceReference){const sourceRef=document.createElement("p");sourceRef.className="source-credit";sourceRef.textContent="Ҳиснул-муслим · рақами сабт: "+root.sourceReference;detail.appendChild(sourceRef);}
  recordings.forEach(rec=>{if(rec.url&&rec.url.startsWith("https://")){const label=document.createElement("p");label.textContent="Қироати аудио";const audio=document.createElement("audio");audio.controls=true;audio.preload="none";audio.src=rec.url;audio.style.width="100%";detail.append(label,audio);}});
  const ref=document.createElement("p");ref.className="source-credit";ref.textContent="Манбаъ: Ҳиснул-муслим · OpenDua.";detail.appendChild(ref);
 }catch(err){detail.textContent="Дуо дастрас нашуд: "+(err.message||"хатои номаълум");}
}
})();
