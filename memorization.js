(function(){
"use strict";
const main=document.getElementById("main");
const names={1:"Фотиҳа",105:"Фил",106:"Қурайш",107:"Моъун",108:"Кавсар",109:"Кофирун",110:"Наср",112:"Ихлос",113:"Фалақ",114:"Нос"};
const key="rqMemorizedSurahs";
function saved(){try{const a=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(a)?a.filter(x=>Number.isInteger(x)):[]}catch(_){return[]}}
function mark(id){const a=saved(),next=a.includes(id)?a.filter(x=>x!==id):[...a,id];try{localStorage.setItem(key,JSON.stringify(next));return next.includes(id)}catch(_){return null}}
function renderPage(){
 const rows=window.QURAN_MEMORIZATION||[],quran=window.QURAN_SHORT_SURAHS||[];
 main.innerHTML='<article class="content-panel memorization-panel"><span class="eyebrow">ЁДГИРИИ ҚУРЪОН</span><h1>Сураҳоро аз ёд кунед</h1><p>Сураро интихоб кунед. Матни арабӣ ва навишти ёрирасони тоҷикӣ оят ба оят нишон дода мешаванд.</p><div class="notice">Навишти тоҷикӣ танҳо барои ёрии аввалия аст: баъзе овозҳои арабӣ дар тоҷикӣ ҳамтои дақиқ надоранд. Барои дурустии махраҷ ва таҷвид аз матни арабӣ, қироати устод ва аудио истифода баред. Ин навишт тарҷума нест.</div><div class="memorize-list" id="memorizeList"></div><section id="memorizeDetail" aria-live="polite"></section><p class="source-credit">Навишти ёрирасон бо муқоисаи манбаъҳои транскрипсия таҳия шудааст: <a href="https://quran.com/al-fil" target="_blank" rel="noopener">Фил</a> · <a href="https://quran.com/quraysh" target="_blank" rel="noopener">Қурайш</a> · <a href="https://quran.com/al-maun" target="_blank" rel="noopener">Моъун</a> · <a href="https://quran.com/al-kafirun" target="_blank" rel="noopener">Кофирун</a> · <a href="https://quran.com/an-nasr" target="_blank" rel="noopener">Наср</a> · <a href="https://quran-sunna.ru/korotkie-sury-iz-korana-transkripciya/" target="_blank" rel="noopener">Quran-Sunna</a>. Матни арабӣ: <a href="https://tanzil.net" target="_blank" rel="noopener">Tanzil</a>.</p></article>';
 const list=document.getElementById("memorizeList");
 rows.forEach(item=>{
  const s=quran.find(x=>x.id===item.id);if(!s||s.ayahs.length!==item.ayahs.length)return;
  const b=document.createElement("button");b.type="button";b.className="surah-card memorize-card";b.dataset.memorizeOpen=String(item.id);
  const title=document.createElement("strong");title.textContent=item.id+". "+(s.tg||names[item.id]);
  const count=document.createElement("small");count.textContent=item.ayahs.length+" оят"+(saved().includes(item.id)?" · ✓ Азёд шудааст":"");
  const arabic=document.createElement("span");arabic.className="surah-card-arabic";arabic.textContent=s.arabic;
  b.append(title,count,arabic);list.appendChild(b);
 });
}
function open(id){
 const item=(window.QURAN_MEMORIZATION||[]).find(x=>x.id===Number(id));
 const s=(window.QURAN_SHORT_SURAHS||[]).find(x=>x.id===Number(id));
 const detail=document.getElementById("memorizeDetail");if(!item||!s||!detail||item.ayahs.length!==s.ayahs.length)return;
 detail.innerHTML="";
 const h=document.createElement("h2");h.textContent=(s.tg||names[id])+" — машқи азёдкунӣ";detail.appendChild(h);
 const audio=document.createElement("audio");audio.controls=true;audio.preload="none";audio.className="memorize-audio";audio.src="https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/"+id+".mp3";audio.setAttribute("aria-label","Қироати сураи "+(s.tg||names[id]));detail.appendChild(audio);
 const audioStatus=document.createElement("p");audioStatus.className="notice";audioStatus.setAttribute("role","status");audioStatus.textContent="Барои шунидани қироат интернет лозим аст.";detail.appendChild(audioStatus);
 let fallback=false,fallbackLoading=false,playlist=[],current=0;
 audio.addEventListener("playing",()=>{audioStatus.textContent=fallback?"Қироати оят "+(current+1)+" аз "+playlist.length:"Қироати сура идома дорад.";});
 audio.addEventListener("ended",()=>{if(!fallback||current>=playlist.length-1)return;current++;audio.src=playlist[current];audio.load();audio.play().catch(()=>{audioStatus.textContent="Ояти навбатӣ омода аст. Барои идома Play-ро пахш кунед.";});});
 audio.addEventListener("error",async()=>{if(fallback){audioStatus.textContent="Аудио дастрас нашуд. Интернетро санҷед ё баъдтар такрор кунед.";return;}if(fallbackLoading)return;fallbackLoading=true;audioStatus.textContent="Аудиои пурра дастрас нест; манбаи эҳтиётӣ санҷида мешавад…";try{const response=await (window.RQNetwork?window.RQNetwork.fetchResponse("https://api.alquran.cloud/v1/surah/"+id+"/ar.alafasy",{headers:{Accept:"application/json"},timeout:14000,retries:1}):fetch("https://api.alquran.cloud/v1/surah/"+id+"/ar.alafasy",{headers:{Accept:"application/json"}}));if(!response.ok)throw new Error("HTTP "+response.status);const payload=await response.json(),ayahs=payload&&payload.data&&payload.data.ayahs;if(!Array.isArray(ayahs)||!ayahs.length||ayahs.some(x=>typeof x.audio!=="string"||!x.audio.startsWith("https://")))throw new Error("Audio list incomplete");playlist=ayahs.map(x=>x.audio);fallback=true;fallbackLoading=false;current=0;audio.src=playlist[0];audio.load();audioStatus.textContent="Манбаи эҳтиётии оят-ба-оят омода мешавад. Play-ро пахш кунед.";}catch(_){fallbackLoading=false;audioStatus.textContent="Қироат бор нашуд. Пайвасти интернет ё сервери аудиоро санҷед.";}});
 const toggle=document.createElement("button");toggle.type="button";toggle.className="bookmark";toggle.textContent="Пинҳон кардани навишти тоҷикӣ";toggle.dataset.toggleTranscription="true";detail.appendChild(toggle);
 const verses=document.createElement("div");verses.className="quran-verses";
 item.ayahs.forEach((line,index)=>{
  const row=document.createElement("div");row.className="quran-ayah memorize-ayah";
  const num=document.createElement("span");num.className="ayah-number";num.textContent=String(index+1);
  const ar=document.createElement("p");ar.className="quran-arabic";ar.dir="rtl";ar.lang="ar";ar.textContent=s.ayahs[index];
  const tg=document.createElement("p");tg.className="memorize-tajik";tg.textContent=line;tg.dataset.transcription="true";
  row.append(num,ar,tg);verses.appendChild(row);
 });
 detail.appendChild(verses);
 const done=document.createElement("button");done.type="button";done.className="bookmark";done.dataset.memorizeDone=String(id);done.textContent=saved().includes(Number(id))?"✓ Азёд кардам — бекор кардан":"□ Ин сураро азёд кардам";detail.appendChild(done);
 const note=document.createElement("p");note.className="notice";note.textContent="Тарзи машқ: аввал аудиоро гӯш кунед, баъд оятро такрор намоед. Навишти тоҷикиро пинҳон карда, аз хотира бихонед.";detail.appendChild(note);
}
document.addEventListener("click",e=>{
 const openButton=e.target.closest("[data-memorize-open]");
 if(openButton)open(openButton.dataset.memorizeOpen);
 const toggle=e.target.closest("[data-toggle-transcription]");
 if(toggle){const hidden=toggle.dataset.hidden==="true";document.querySelectorAll("[data-transcription]").forEach(x=>x.hidden=!hidden);toggle.dataset.hidden=String(!hidden);toggle.textContent=hidden?"Пинҳон кардани навишти тоҷикӣ":"Нишон додани навишти тоҷикӣ";}
 const done=e.target.closest("[data-memorize-done]");
 if(done){const id=Number(done.dataset.memorizeDone),isDone=mark(id);if(isDone===null){done.textContent="Захира нашуд — хотираи дастгоҳро санҷед";done.setAttribute("aria-label","Пешрафт захира нашуд");return;}done.textContent=isDone?"✓ Азёд кардам — бекор кардан":"□ Ин сураро азёд кардам";const card=document.querySelector('[data-memorize-open="'+id+'"] small');if(card)card.textContent=(window.QURAN_MEMORIZATION.find(x=>x.id===id).ayahs.length)+" оят"+(isDone?" · ✓ Азёд шудааст":"");}
});
const oldRender=window.render;
window.render=function(key){if(key==="memorize"){renderPage();return;}return oldRender(key);};
})();