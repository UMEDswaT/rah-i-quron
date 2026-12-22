const main=document.getElementById("main");
function readLocalArray(key){try{const value=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(value)?value.filter(x=>typeof x==="string"):[]}catch(_){return []}}
function writeLocalArray(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(_){return false}}
const letters=[["ا","алиф"],["ب","бо"],["ت","то"],["ث","со"],["ج","ҷим"],["ح","ҳо"],["خ","хо"],["د","дол"],["ذ","зол"],["ر","ро"],["ز","зо"],["س","син"],["ش","шин"],["ص","сод"],["ض","зод"],["ط","то"],["ظ","зо"],["ع","айн"],["غ","ғайн"],["ف","фо"],["ق","қоф"],["ك","коф"],["ل","лом"],["م","мим"],["ن","нун"],["ه","ҳо"],["و","вов"],["ي","йо"]];
const homeMarkup="<section class=\"welcome-row\"><div><span class=\"eyebrow\">РОҲИ ҚУРЪОН</span><h1>Ассалому алайкум!</h1><p>Хуш омадед. Имрӯз як қадам ба сӯи омӯзиши Қуръон гузоред.</p></div><img src=\"icon.svg\" alt=\"Нишони Роҳи Қуръон\"></section><label class=\"home-search-wrap\"><span>⌕</span><input id=\"homeSearch\" type=\"search\" placeholder=\"Ҷустуҷӯи сура, ҳарф ё дарс…\"><button type=\"button\" id=\"homeSearchBtn\" aria-label=\"Ҷустуҷӯ\">⚲</button></label><section class=\"home-hero\"><div class=\"home-hero-copy\"><span>ҚАДАМ БА ҚАДАМ</span><h2>Хониши Қуръон</h2><p>Аз алифбо то қироати сураҳо</p><button class=\"primary\" data-go=\"start\">Шурӯъ кунед →</button></div><div class=\"home-hero-art\" aria-hidden=\"true\"><img src=\"icon.svg\" alt=\"\"></div></section><section class=\"home-section\"><div class=\"home-section-head\"><h2>Бахшҳо</h2><button type=\"button\" data-go=\"start\">Ҳама →</button></div><div class=\"home-tiles\"><button class=\"home-tile tile-green\" data-go=\"letters\"><span class=\"tile-symbol\">ا ب ت</span><b>Алифбо</b><small>Ҳарфҳои арабӣ</small></button><button class=\"home-tile\" data-go=\"surahs\"><span class=\"tile-symbol\">۞</span><b>Сураҳо</b><small>114 сура</small></button><button class=\"home-tile\" data-go=\"start\"><span class=\"tile-symbol\">▣</span><b>Дарсҳо</b><small>Қадам ба қадам</small></button><button class=\"home-tile tile-gold\" data-go=\"duas\"><span class=\"tile-symbol\">۩</span><b>Дуоҳо</b><small>Дуоҳои рӯзмарра</small></button></div></section><section class=\"continue-card\"><div class=\"continue-art\"><img src=\"icon.svg\" alt=\"\"></div><div><small>ИДОМАИ ОМӮЗИШ</small><h3>Хониши ҳарфҳои алифбо</h3><p>Дарси пайдарпай · 18 дарс</p><button type=\"button\" data-go=\"start\">Идома додани дарс →</button></div></section><section class=\"daily-card\"><span>ОЯТИ РӮЗ</span><p class=\"daily-arabic\" dir=\"rtl\">خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ</p><p>«Беҳтарини шумо касест, ки Қуръонро омӯзад ва ба дигарон омӯзонад.»</p><small>Ҳадис · Саҳеҳи Бухорӣ</small></section><section class=\"home-stats\"><div><b>114</b><small>Сура</small></div><div><b>18</b><small>Дарси омӯзишӣ</small></div><div><b>28</b><small>Ҳарфи арабӣ</small></div></section>";
const pages={
home:homeMarkup,
start:'<article class="content-panel"><span class="eyebrow">ДАРСИ 01</span><h1>Оғоз аз ният ва омодагӣ</h1><p>Омӯзиши Қуръонро бо нияти нек, сабр ва пайвастагӣ оғоз кунед. Ҳар рӯз 15–20 дақиқа машқ кардан аз омӯзиши номуназзам беҳтар аст.</p><h2>Тартиби омӯзиш</h2><ol><li>Аввал ҳарфҳои арабиро бишиносед.</li><li>Сипас ҳаракатҳо ва пайвастани ҳарфҳоро омӯзед.</li><li>Баъд қоидаҳои таҷвидро бо шунидан ва такрор кардан аз устод омӯзед.</li><li>Ҳар дарсро чанд бор такрор кунед.</li></ol><div class="notice">Навишти тоҷикӣ танҳо ёрии ибтидоӣ аст. Барои талаффузи дуруст ва махраҷи ҳарфҳо қироати устоди соҳибихтисос зарур аст.</div><button class="primary" data-go="letters">Ба дарси ҳарфҳо →</button></article>',
letters:'<article class="content-panel"><span class="eyebrow">ҚАДАМИ 01</span><h1>Алифбои арабӣ</h1><p>Дар алифбои арабӣ 28 ҳарфи асосӣ мавҷуд аст. Шакли баъзе ҳарфҳо вобаста ба ҷойгоҳашон дар калима тағйир меёбад.</p><div class="letter-grid" id="lettersGrid"></div><div class="notice">Номи тоҷикӣ барои шиносоӣ оварда шудааст. Овози ҳарфҳоро аз қироати устод бишнавед; баъзе овозҳои арабӣ ҳамтои дақиқи тоҷикӣ надоранд.</div><h2>Машқи аввал</h2><p class="arabic-line">ا ب ت ث ج ح خ</p><p>Ҳарфҳоро аз рост ба чап хонед ва ҳар кадомро чанд бор такрор кунед.</article>',
harakat:'<article class="content-panel"><span class="eyebrow">ҚАДАМИ 02</span><h1>Ҳаракатҳои кӯтоҳ</h1><h2>Забар (фатҳа)</h2><p class="arabic-line">بَ تَ جَ</p><p>Нишонаи َ болои ҳарф меояд ва садои кӯтоҳи «а»-ро нишон медиҳад.</p><h2>Зер (касра)</h2><p class="arabic-line">بِ تِ جِ</p><p>Нишонаи ِ зери ҳарф меояд ва садои кӯтоҳи «и»-ро нишон медиҳад.</p><h2>Пеш (замма)</h2><p class="arabic-line">بُ تُ جُ</p><p>Нишонаи ُ болои ҳарф меояд ва садои кӯтоҳи «у»-ро нишон медиҳад.</p><h2>Сукун ва ташдид</h2><p class="arabic-line">بْ بّ</p><p>Сукун набудани ҳаракатро нишон медиҳад. Ташдид ҳарфро бо шиддат ва такрори овоз талаффуз карданро мефаҳмонад.</article>',
tajwid:'<article class="content-panel"><span class="eyebrow">ҚАДАМИ 03</span><h1>Таҷвид ва махраҷи ҳарфҳо</h1><p>Таҷвид — қироати Қуръон бо риояи қоидаҳои талаффуз ва хусусиятҳои ҳарфҳо мебошад.</p><h2>Махраҷ чист?</h2><p>Махраҷ ҷойи баромадани овоз аст. Махраҷҳои умумӣ панҷ гурӯҳ доранд: фазои даҳон ва гулӯ, гулӯ, забон, лабҳо ва бинӣ.</p><h2>Қоидаҳое, ки тадриҷан меомӯзем</h2><ul><li>Изҳор, идғом, иқлоб ва ихфо</li><li>Мадд ва миқдори кашиш</li><li>Ғунна ва ташдид</li><li>Қалқала ва таваққуф</li></ul><div class="notice">Ин саҳифа нақшаи дарс аст. Барои талаффузи дуруст қироатро бо устод машқ кунед.</div></article>',
prayer:'<article class="content-panel"><span class="eyebrow">ИБОДАТ</span><h1>Таҳорат ва намоз</h1><p>Ин бахш мувофиқи мазҳаби ҳанафӣ тартиб дода мешавад. Матнҳои фиқҳӣ бояд бо манбаи боэътимод ва назари олими ҳанафӣ санҷида шаванд.</p><h2>Мавзӯъҳои бахш</h2><ul><li>Шартҳо ва фарзҳои таҳорат</li><li>Ғусл ва ҳолатҳои воҷиб шудани он</li><li>Азон ва иқомат</li><li>Вақтҳо, шартҳо ва рукнҳои намоз</li><li>Тартиби намозҳои панҷвақта</li><li>Витр, суннат, нафл ва намози ҷаноза</li></ul><div class="notice">Ин рӯйхат мундариҷаи нақшавӣ мебошад, на дастури пурраи фиқҳӣ.</div></article>',
duas:'<article class="content-panel"><span class="eyebrow">ЗИКР ВА ДУО</span><h1>Дуоҳои рӯзмарра</h1><p>Дуоҳо бо матни аслии арабӣ, маънои тоҷикӣ ва истиноди манбаъ пешниҳод мешаванд. Матни арабӣ пеш аз нашр бояд бо манбаи ҳадисӣ муқоиса гардад.</p><h2>Бахшҳои пешбинишуда</h2><ul><li>Дуои бедоршавӣ ва хоб</li><li>Дуои пеш аз хӯрок ва баъди он</li><li>Дуои хона ва сафар</li><li>Дуо барои падару модар ва фарзандон</li><li>Дуои беморӣ, шифо ва мағфират</li><li>Зикрҳои субҳу шом</li></ul><div class="notice">Дуои бе санади равшан ҳамчун ҳадиси саҳеҳ муаррифӣ намешавад.</div></article>',
surahs:'<article class="content-panel"><span class="eyebrow">ҚУРЪОНИ КАРИМ</span><h1>Ҳамаи 114 сура</h1><p>Матни арабии ҳамаи 114 сура бо 6 236 оят ворид шудааст. Сураро аз рӯйхат интихоб кунед ё бо ном ҷустуҷӯ намоед.</p><div class="notice">Матни арабӣ аз Tanzil Uthmani 1.1 айнан гирифта шудааст. Тарҷума ва шарҳи тоҷикӣ баъд аз санҷиши алоҳида илова мешаванд.</div><input id="surahSearch" class="search" type="search" placeholder="Ҷустуҷӯи сура…"><div id="surahList" class="surah-list"></div><div id="surahContent"></div><p class="source-credit">Манбаъ: <a href="https://tanzil.net" target="_blank" rel="noopener">Tanzil Project</a> · <a href="QURAN_TEXT_NOTICE.md" target="_blank">Иҷозатнома ва огоҳиномаи ҳуқуқӣ</a></p></article>',
saved:'<article class="content-panel"><h1>Дарсҳои нигоҳдошта</h1><p id="savedList"></p></article>',
about:'<article class="content-panel"><h1>Дар бораи «Роҳи Қуръон»</h1><p>Лоиҳаи омӯзишии тоҷикӣ барои шурӯъкунандагон. Мазҳаб: ҳанафӣ. Рангҳо: сабзи зумуррадӣ, тиллоӣ ва сафеди гарм.</p><h2>Қоидаи эътимоднокӣ</h2><ul><li>Матни Қуръон бетағйир ва бо нишон додани манбаъ истифода мешавад.</li><li>Тарҷума ва шарҳ аз матни аслӣ ҷудо нишон дода мешаванд.</li><li>Ҳадис бо манбаъ ва дараҷаи санҷидашуда оварда мешавад.</li><li>Масъалаҳои фиқҳӣ бо манбаъҳои ҳанафӣ санҷида мешаванд.</li></ul><p>Матни арабӣ аз Tanzil Project (Uthmani 1.1) гирифта шудааст. Иҷозатнома: CC BY 3.0; матн бетағйир нигоҳ дошта мешавад.</p></article>'
};
function render(key){main.innerHTML=pages[key]||pages.home;document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===key));document.getElementById("sidebar").classList.remove("open");if(key==="letters"){document.getElementById("lettersGrid").innerHTML=letters.map(x=>'<div class="letter"><strong>'+x[0]+'</strong><small>'+x[1]+'</small></div>').join("")}if(key==="saved"){let s=readLocalArray("rqSaved");document.getElementById("savedList").textContent=s.length?s.join(" · "):"Ҳоло ягон дарс нигоҳ дошта нашудааст."}}
document.addEventListener("click",e=>{let g=e.target.closest("[data-go]");if(g)render(g.dataset.go);let n=e.target.closest("[data-page]");if(n)render(n.dataset.page)});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));


// Қисми иловагӣ: шаклҳои пайвасти ҳарфҳо, машқҳо ва нишонагузорӣ.
const letterForms=[
["ا","алиф","ا","ـا","ـا","ا","Аз тарафи чап ба ҳарфи баъдӣ намепайвандад."],
["ب","бо","بـ","ـبـ","ـب","ب"],
["ت","то","تـ","ـتـ","ـت","ت"],
["ث","со","ثـ","ـثـ","ـث","ث"],
["ج","ҷим","جـ","ـجـ","ـج","ج"],
["ح","ҳо","حـ","ـحـ","ـح","ح"],
["خ","хо","خـ","ـخـ","ـخ","خ"],
["د","дол","د","ـد","ـد","د","Ба ҳарфи баъдӣ аз тарафи чап намепайвандад."],
["ذ","зол","ذ","ـذ","ـذ","ذ","Ба ҳарфи баъдӣ аз тарафи чап намепайвандад."],
["ر","ро","ر","ـر","ـر","ر","Ба ҳарфи баъдӣ аз тарафи чап намепайвандад."],
["ز","зо","ز","ـز","ـز","ز","Ба ҳарфи баъдӣ аз тарафи чап намепайвандад."],
["س","син","سـ","ـسـ","ـس","س"],
["ش","шин","شـ","ـشـ","ـش","ش"],
["ص","сод","صـ","ـصـ","ـص","ص"],
["ض","зод","ضـ","ـضـ","ـض","ض"],
["ط","то","طـ","ـطـ","ـط","ط"],
["ظ","зо","ظـ","ـظـ","ـظ","ظ"],
["ع","айн","عـ","ـعـ","ـع","ع"],
["غ","ғайн","غـ","ـغـ","ـغ","غ"],
["ف","фо","فـ","ـفـ","ـف","ف"],
["ق","қоф","قـ","ـقـ","ـق","ق"],
["ك","коф","كـ","ـكـ","ـك","ك"],
["ل","лом","لـ","ـلـ","ـل","ل"],
["م","мим","مـ","ـمـ","ـم","م"],
["ن","нун","نـ","ـنـ","ـن","ن"],
["ه","ҳо","هـ","ـهـ","ـه","ه"],
["و","вов","و","ـو","ـو","و","Ба ҳарфи баъдӣ аз тарафи чап намепайвандад."],
["ي","йо","يـ","ـيـ","ـي","ي"]
];
function addBookmarkButton(key){
 const panel=document.querySelector(".content-panel"); if(!panel||panel.querySelector("[data-bookmark]"))return;
 const b=document.createElement("button");b.className="bookmark";b.dataset.bookmark=key;b.textContent="☆ Нигоҳ доштани ин дарс";
 panel.insertBefore(b,panel.firstChild.nextSibling);
}
function addLetterLesson(){
 const grid=document.getElementById("lettersGrid"); if(!grid)return;
 grid.innerHTML=letterForms.map(x=>'<div class="letter"><strong>'+x[0]+'</strong><small>'+x[1]+'</small></div>').join("");
 if(!document.getElementById("letterFormsTable")){
  const section=document.createElement("section");section.id="letterFormsTable";
  section.innerHTML='<h2>Шаклҳои пайвасти ҳарфҳо</h2><p>Бисёр ҳарфҳо вобаста ба ҷойгоҳ дар калима шакл мегиранд. Ҳарфҳои алиф, дол, зол, ро, зо ва вов ба ҳарфи баъдӣ намепайванданд.</p><div class="table-wrap"><table class="forms-table"><thead><tr><th>Ҳарф</th><th>Аввал</th><th>Миёна</th><th>Охир</th><th>Ҷудо</th></tr></thead><tbody>'+letterForms.map(x=>'<tr><td>'+x[1]+'</td><td class="ar">'+x[2]+'</td><td class="ar">'+x[3]+'</td><td class="ar">'+x[4]+'</td><td class="ar">'+x[5]+'</td></tr>').join("")+'</tbody></table></div><div class="notice">Намуди пайвастшавӣ дар хатти арабӣ аз ҷойгоҳи ҳарф вобаста аст. Ин ҷадвал барои шиносоӣ мебошад; хондани калимаҳои пайвастаро бо устод машқ кунед.</div>';
  grid.parentElement.appendChild(section);
 }
 if(!document.getElementById("letterQuiz")){
  const q=document.createElement("section");q.id="letterQuiz";q.className="quiz";q.innerHTML='<h2>Санҷиши дарс</h2><p>Кадом ҳарф «бо» ном дорад?</p><button data-answer="wrong">ت</button><button data-answer="correct">ب</button><button data-answer="wrong">ث</button><p id="quizFeedback" aria-live="polite"></p>';
  document.getElementById("letterFormsTable").after(q);
 }
}
function addHarakatPractice(){
 const panel=document.querySelector(".content-panel");if(!panel||document.getElementById("harakatExtra"))return;
 const extra=document.createElement("section");extra.id="harakatExtra";
 extra.innerHTML='<h2>Танвин</h2><p>Танвин нишонаи садои «н»-и кӯтоҳ дар охири исм мебошад. Се шакли он чунинанд:</p><p class="arabic-line">بً  بٍ  بٌ</p><ul><li>Фатҳатайн: ـً</li><li>Касратайн: ـٍ</li><li>Замматайн: ـٌ</li></ul><h2>Машқи фарқ кардани ҳаракатҳо</h2><p class="arabic-line">بَ  بِ  بُ  بْ  بّ</p><p>Бо диққат фарқ кунед: ҳаракати кӯтоҳ, сукун ва ташдид як чиз нестанд.</p><div class="quiz"><p>Кадом нишона сукун аст?</p><button data-harakat="wrong">َ</button><button data-harakat="correct">ْ</button><button data-harakat="wrong">ّ</button><p id="harakatFeedback" aria-live="polite"></p></div>';
 panel.appendChild(extra);
}
function enhanceCurrentPage(key){
 if(["start","letters","harakat","tajwid","prayer","duas","surahs"].includes(key))addBookmarkButton(key);
 if(key==="letters")addLetterLesson();
 if(key==="harakat")addHarakatPractice();
}
document.addEventListener("click",e=>{
 const nav=e.target.closest("[data-page]"); if(nav)enhanceCurrentPage(nav.dataset.page);
 const go=e.target.closest("[data-go]"); if(go)enhanceCurrentPage(go.dataset.go);
 const bm=e.target.closest("[data-bookmark]");
 if(bm){const key=bm.dataset.bookmark;const saved=readLocalArray("rqSaved");if(!saved.includes(key))saved.push(key);bm.textContent=writeLocalArray("rqSaved",saved)?"✓ Дарс нигоҳ дошта шуд":"Нигоҳдорӣ дар ин браузер дастрас нест";}
 const ans=e.target.closest("[data-answer]");
 if(ans){const out=document.getElementById("quizFeedback");if(out)out.textContent=ans.dataset.answer==="correct"?"Дуруст. Ҳарфи «бо» — ب аст.":"Ин ҷавоб дуруст нест. Боз кӯшиш кунед.";}
 const har=e.target.closest("[data-harakat]");
 if(har){const out=document.getElementById("harakatFeedback");if(out)out.textContent=har.dataset.harakat==="correct"?"Дуруст. Сукун — ْ аст.":"Ин аломати дигар аст. Боз кӯшиш кунед.";}
});


// Пайгирии пешрафти омӯзиш — маълумот танҳо дар ҳамин дастгоҳ нигоҳ дошта мешавад.
const lessonNames={start:"Оғози омӯзиш",letters:"Ҳарфҳои арабӣ",harakat:"Ҳаракатҳо ва аломатҳо",tajwid:"Таҷвид ва махраҷ",prayer:"Таҳорат ва намоз",duas:"Дуоҳои рӯзмарра",surahs:"Сураҳои Қуръон"};
function getCompleted(){return readLocalArray("rqCompleted")}
function setCompleted(items){return writeLocalArray("rqCompleted",[...new Set(items)])}
pages.progress='<article class="content-panel"><span class="eyebrow">ПЕШРАФТИ ШАХСӢ</span><h1>Пешрафти омӯзиш</h1><div id="progressSummary"></div><div id="progressLessons"></div><p class="notice">Пешрафт дар ҳамин браузер ва дастгоҳ нигоҳ дошта мешавад. Бо пок кардани маълумоти браузер он метавонад аз байн равад.</p></article>';
const renderBase=render;
render=function(key){renderBase(key);if(key==="progress")drawProgress();if(key==="home")drawHomeProgress();};
function drawHomeProgress(){
 const hero=document.querySelector("#main .hero");if(!hero||document.getElementById("homeProgress"))return;
 const done=getCompleted();const el=document.createElement("section");el.id="homeProgress";el.className="progress-strip";
 el.innerHTML='<b>Пешрафти шумо</b><span>'+done.length+' аз '+Object.keys(lessonNames).length+' бахш анҷом ёфтааст</span><button class="text-button" data-go="progress">Дидани пешрафт →</button>';hero.after(el);
}
function drawProgress(){
 const done=getCompleted();const total=Object.keys(lessonNames).length;const pct=Math.round(done.length/total*100);
 const summary=document.getElementById("progressSummary");
 if(!summary)return;
 summary.innerHTML='<p><strong>'+done.length+' / '+total+'</strong> бахш анҷом ёфтааст ('+pct+'%)</p><div class="progress-track"><span style="width:'+pct+'%"></span></div>';
 document.getElementById("progressLessons").innerHTML=Object.entries(lessonNames).map(([k,n])=>'<div class="progress-row"><span>'+n+'</span><span>'+(done.includes(k)?"✓ Анҷом ёфт":"Дар пеш")+'</span><button data-open-lesson="'+k+'">Кушодан</button></div>').join("");
}
function addCompletionControl(key){
 const panel=document.querySelector(".content-panel");if(!panel||!lessonNames[key]||panel.querySelector("[data-complete]"))return;
 const done=getCompleted();const b=document.createElement("button");b.className="bookmark";b.dataset.complete=key;b.textContent=done.includes(key)?"✓ Ин бахш анҷом ёфтааст":"□ Бахшро анҷомёфта қайд кардан";
 panel.appendChild(b);
}
document.addEventListener("click",e=>{
 const complete=e.target.closest("[data-complete]");
 if(complete){const key=complete.dataset.complete;const done=getCompleted();setCompleted(done.includes(key)?done.filter(x=>x!==key):[...done,key]);addCompletionRefresh(key);}
 const open=e.target.closest("[data-open-lesson]");
 if(open){render(open.dataset.openLesson);enhanceCurrentPage(open.dataset.openLesson);addCompletionControl(open.dataset.openLesson);}
});
function addCompletionRefresh(key){
 const b=document.querySelector('[data-complete="'+key+'"]');if(b){const done=getCompleted();b.textContent=done.includes(key)?"✓ Ин бахш анҷом ёфтааст":"□ Бахшро анҷомёфта қайд кардан";}
 drawProgress();drawHomeProgress();
}
const enhanceBase=enhanceCurrentPage;
enhanceCurrentPage=function(key){enhanceBase(key);addCompletionControl(key);};
drawHomeProgress();

const renderWithSurahData=render;
render=function(key){renderWithSurahData(key);if(key==="surahs")drawSurahList();};
function drawSurahList(query=""){
 const list=document.getElementById("surahList"),detail=document.getElementById("surahContent");if(!list||!detail)return;
 detail.innerHTML="";list.hidden=false;const q=query.trim().toLocaleLowerCase();
 const matches=(window.QURAN_SHORT_SURAHS||[]).filter(s=>String(s.id).includes(q)||s.tg.toLocaleLowerCase().includes(q)||s.name.toLocaleLowerCase().includes(q)||s.arabic.includes(query.trim())).sort((a,b)=>a.id-b.id);
 list.innerHTML="";
 if(!matches.length){list.textContent="Сура ёфт нашуд.";return;}
 matches.forEach(s=>{const b=document.createElement("button");b.className="surah-card";b.dataset.surahOpen=String(s.id);const name=document.createElement("strong");name.textContent=s.tg+" · "+s.name;const meta=document.createElement("small");meta.textContent=s.ayahs.length+" оят";const arabic=document.createElement("span");arabic.className="surah-card-arabic";arabic.textContent=s.arabic;b.append(name,meta,arabic);list.appendChild(b);});
}
function openSurah(id){
 const s=(window.QURAN_SHORT_SURAHS||[]).find(x=>x.id===Number(id)),list=document.getElementById("surahList"),detail=document.getElementById("surahContent");if(!s||!detail)return;
 list.hidden=true;detail.innerHTML="";
 const back=document.createElement("button");back.className="text-button";back.textContent="← Бозгашт ба рӯйхат";back.addEventListener("click",()=>{list.hidden=false;detail.innerHTML="";});detail.appendChild(back);
 const heading=document.createElement("h2");heading.textContent=s.tg+" ("+s.name+")";detail.appendChild(heading);
 const count=document.createElement("p");count.className="notice";count.textContent="Сураи №"+s.id+" · "+s.ayahs.length+" оят";detail.appendChild(count);
 const verses=document.createElement("div");verses.className="quran-verses";
 s.ayahs.forEach((text,index)=>{const row=document.createElement("div");row.className="quran-ayah";const number=document.createElement("span");number.className="ayah-number";number.textContent=String(index+1);const arabic=document.createElement("p");arabic.className="quran-arabic";arabic.dir="rtl";arabic.lang="ar";arabic.textContent=text;row.append(number,arabic);verses.appendChild(row);});
 detail.appendChild(verses);const note=document.createElement("p");note.className="notice";note.textContent="Тарҷумаи маъноҳои тоҷикӣ дар бахши поён, аз манбаи QuranEnc дастрас мешавад.";detail.appendChild(note);
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-surah-open]");if(b)openSurah(b.dataset.surahOpen);});
document.addEventListener("input",e=>{if(e.target.id==="surahSearch")drawSurahList(e.target.value);});


// Марҳилаи нав: барномаи муназзами дарсҳои таҷвид.
(function(){
 const baseEnhance=enhanceCurrentPage;
 const tajwidLessons=[
  ["Махраҷҳои ҳарфҳо","Махраҷ ҷойи баромадани овоз аст. Махраҷҳои умумӣ панҷ гурӯҳанд: фазои даҳон ва гулӯ (ал-ҷавф), гулӯ (ал-ҳалқ), забон (ал-лисон), ду лаб (аш-шафатайн) ва бинӣ (ал-хайшум).","Ҳарфҳои арабӣ аз ҷойҳои гуногун талаффуз мешаванд. Барои муайян кардани махраҷи дақиқи ҳар ҳарф шунидан ва машқ бо устод зарур аст."],
  ["Нун сокин ва танвин","Барои нун сокин ва танвин чор ҳукми асосӣ ҳаст: изҳор, идғом, иқлоб ва ихфо.","Изҳор — равшан хондан пеш аз ҳарфҳои ҳалқӣ; идғом — дохил кардани овоз ба ҳарфи баъдӣ; иқлоб — табдил ба мими махфӣ пеш аз «ب»; ихфо — хондани байни изҳор ва идғом бо ғунна."],
  ["Мим сокин","Мим сокин се ҳукми асосӣ дорад: ихфои шафавӣ, идғоми шафавӣ ва изҳори шафавӣ.","Пеш аз «ب» ихфои шафавӣ; пеш аз «م» идғоми шафавӣ; пеш аз дигар ҳарфҳо изҳори шафавӣ хонда мешавад."],
  ["Мадд","Мадд дароз кардани садо мебошад. Мадди табиӣ одатан ду ҳаракат аст. Баъзе намудҳои мадд бо сабаби ҳамза ё сукун бештар кашида мешаванд.","Миқдори кашиш ба навъи мадд ва қоидаи қироат вобаста аст. Онро аз рӯйи мисолҳои устод ва қироати дуруст омӯзед."],
  ["Ғунна","Ғунна садои бинӣ мебошад. Дар нун ва мими мушаддад ғунна ба таври равшан риоя мешавад.","Ғуннаро бо бинӣ эҳсос кардан мумкин аст; онро ба садои иловагии аз ҳад зиёд табдил надиҳед."],
  ["Қалқала","Ҳарфҳои қалқала панҷтоянд: «ق ط ب ج د». Ҳангоми сокин будани онҳо ларзиши кӯтоҳи овоз шунида мешавад.","Қалқала набояд бо илова кардани ҳаракати пурра ё садои зиёдатӣ омехта шавад."]
 ];
 function addTajwidCurriculum(){
  const panel=document.querySelector(".content-panel");
  if(!panel||document.getElementById("tajwidCurriculum"))return;
  const section=document.createElement("section");section.id="tajwidCurriculum";
  const heading=document.createElement("h2");heading.textContent="Барномаи дарсҳои таҷвид";section.appendChild(heading);
  const intro=document.createElement("p");intro.textContent="Мавзӯъҳоро бо навбат омӯзед. Ин шарҳҳо муқаддимаанд; талаффуз ва татбиқи қоидаҳоро бо омӯзгори соҳибихтисос санҷед.";section.appendChild(intro);
  tajwidLessons.forEach((lesson,index)=>{
   const card=document.createElement("article");card.className="lesson-card tajwid-lesson";
   const title=document.createElement("h3");title.textContent=(index+1)+". "+lesson[0];
   const body=document.createElement("p");body.textContent=lesson[1];
   const note=document.createElement("p");note.className="notice";note.textContent=lesson[2];
   card.append(title,body,note);section.appendChild(card);
  });
  const quiz=document.createElement("div");quiz.className="quiz";quiz.id="tajwidQuiz";
  const q=document.createElement("h3");q.textContent="Санҷиши кӯтоҳ";
  const prompt=document.createElement("p");prompt.textContent="Ҳукмҳои асосии нун сокин ва танвин чанданд?";
  quiz.append(q,prompt);
  [["3","wrong"],["4","correct"],["5","wrong"]].forEach(([label,value])=>{
   const button=document.createElement("button");button.type="button";button.dataset.tajwidAnswer=value;button.textContent=label;quiz.appendChild(button);
  });
  const feedback=document.createElement("p");feedback.id="tajwidFeedback";feedback.setAttribute("aria-live","polite");quiz.appendChild(feedback);
  section.appendChild(quiz);panel.appendChild(section);
 }
 enhanceCurrentPage=function(key){baseEnhance(key);if(key==="tajwid")addTajwidCurriculum();};
 document.addEventListener("click",function(event){
  const answer=event.target.closest("[data-tajwid-answer]");
  if(!answer)return;
  const feedback=document.getElementById("tajwidFeedback");
  if(feedback)feedback.textContent=answer.dataset.tajwidAnswer==="correct"?"Дуруст: чор ҳукм — изҳор, идғом, иқлоб ва ихфо.":"Ҷавоб дуруст нест. Чор ҳукмро аз нав хонед ва такрор кунед.";
 });
})();


// Марҳилаи нав: нишонагузорӣ ва пайгирии мутолиаи сураҳо.
(function(){
 const readKey="rqReadSurahs", savedKey="rqSavedSurahs";
 const getIds=key=>readLocalArray(key).filter(x=>/^\d+$/.test(x));
 const isMarked=(key,id)=>getIds(key).includes(String(id));
 const toggleId=(key,id)=>{
  const values=getIds(key),value=String(id);
  const next=values.includes(value)?values.filter(x=>x!==value):[...values,value];
  writeLocalArray(key,next);
  return next.includes(value);
 };
 const baseDrawSurahList=drawSurahList;
 drawSurahList=function(query=""){
  baseDrawSurahList(query);
  const list=document.getElementById("surahList");
  if(!list)return;
  list.querySelectorAll("[data-surah-open]").forEach(button=>{
   const id=button.dataset.surahOpen;
   const status=document.createElement("small");
   status.className="surah-status";
   const read=isMarked(readKey,id),saved=isMarked(savedKey,id);
   status.textContent=(read?"✓ Мутолиа шуд":"")+(read&&saved?" · ":"")+(saved?"☆ Нигоҳ дошта шуд":"");
   if(status.textContent)button.appendChild(status);
  });
 };
 const baseOpenSurah=openSurah;
 openSurah=function(id){
  baseOpenSurah(id);
  const s=(window.QURAN_SHORT_SURAHS||[]).find(x=>x.id===Number(id));
  const detail=document.getElementById("surahContent");
  if(!s||!detail)return;
  const controls=document.createElement("div");
  controls.className="surah-controls";
  const read=document.createElement("button");
  read.type="button";read.className="bookmark";read.dataset.markSurahRead=String(id);
  const saved=document.createElement("button");
  saved.type="button";saved.className="bookmark";saved.dataset.saveSurah=String(id);
  function refresh(){
   read.textContent=isMarked(readKey,id)?"✓ Мутолиа шуд — бекор кардан":"□ Сураро мутолиашуда қайд кардан";
   saved.textContent=isMarked(savedKey,id)?"★ Аз нигоҳдоштаҳо хориҷ кардан":"☆ Сураро нигоҳ доштан";
  }
  refresh();controls.append(read,saved);
  const heading=detail.querySelector("h2");
  if(heading)heading.after(controls);else detail.prepend(controls);
 };
 const baseRender=render;
 render=function(key){
  baseRender(key);
  if(key==="saved")drawSavedSurahs();
  if(key==="progress")drawSurahReadingProgress();
 };
 function drawSavedSurahs(){
  const panel=document.querySelector(".content-panel");
  if(!panel)return;
  const ids=getIds(savedKey);
  const section=document.createElement("section");section.id="savedSurahList";
  const heading=document.createElement("h2");heading.textContent="Сураҳои нигоҳдошта";section.appendChild(heading);
  if(!ids.length){const empty=document.createElement("p");empty.textContent="Ҳоло сурае нигоҳ дошта нашудааст.";section.appendChild(empty);}
  ids.sort((a,b)=>Number(a)-Number(b)).forEach(id=>{
   const s=(window.QURAN_SHORT_SURAHS||[]).find(x=>x.id===Number(id));if(!s)return;
   const b=document.createElement("button");b.className="surah-card";b.dataset.savedSurahOpen=id;
   const name=document.createElement("strong");name.textContent=s.tg+" · "+s.name;
   const count=document.createElement("small");count.textContent=s.ayahs.length+" оят";
   b.append(name,count);section.appendChild(b);
  });
  panel.appendChild(section);
 }
 function drawSurahReadingProgress(){
  const panel=document.querySelector(".content-panel");if(!panel||document.getElementById("surahReadingProgress"))return;
  const read=getIds(readKey),total=(window.QURAN_SHORT_SURAHS||[]).length||114;
  const section=document.createElement("section");section.id="surahReadingProgress";
  const heading=document.createElement("h2");heading.textContent="Пешрафти мутолиаи Қуръон";
  const count=document.createElement("p");count.textContent=read.length+" аз "+total+" сура мутолиашуда";
  const track=document.createElement("div");track.className="progress-track";
  const fill=document.createElement("span");fill.style.width=Math.min(100,Math.round(read.length/total*100))+"%";track.appendChild(fill);
  section.append(heading,count,track);panel.appendChild(section);
 }
 document.addEventListener("click",event=>{
  const read=event.target.closest("[data-mark-surah-read]");
  if(read){const id=read.dataset.markSurahRead;toggleId(readKey,id);openSurah(id);}
  const save=event.target.closest("[data-save-surah]");
  if(save){const id=save.dataset.saveSurah;toggleId(savedKey,id);openSurah(id);}
  const saved=event.target.closest("[data-saved-surah-open]");
  if(saved){const id=saved.dataset.savedSurahOpen;render("surahs");openSurah(id);}
 });
})();


// Тарҷумаи тоҷикӣ аз QuranEnc бо кэши офлайн ва навсозии бехатар.
(function(){
 "use strict";
 const API_ROOT="https://quranenc.com/api/v1";
 const TRANSLATION_KEY="tajik_arifi";
 const SOURCE_URL="https://quranenc.com/tg/browse/tajik_arifi";
 const net=window.RQNetwork;
 const DAY=24*60*60*1000;
 function findArray(payload){
  if(Array.isArray(payload))return payload;
  if(!payload||typeof payload!=="object")return null;
  for(const key of ["result","data","translations","verses","ayahs"]){
   const value=payload[key];
   if(Array.isArray(value))return value;
   if(value&&typeof value==="object")for(const nested of ["data","result","translations","verses"])if(Array.isArray(value[nested]))return value[nested];
  }
  return null;
 }
 function makeText(tag,className,value){const node=document.createElement(tag);if(className)node.className=className;node.textContent=value==null?"":String(value);return node;}
 function cacheGet(key,maxAge){return net?net.cacheGet(key,maxAge):null;}
 function cacheSet(key,data){return net?net.cacheSet(key,data):false;}
 async function requestJson(url){
  if(net)return net.fetchJson(url,{headers:{Accept:"application/json"},timeout:14000,retries:1});
  const response=await fetch(url,{headers:{Accept:"application/json"}});if(!response.ok)throw new Error("HTTP "+response.status);return response.json();
 }
 function renderCached(data,container,metadata,offline){
  container.replaceChildren();
  container.appendChild(makeText("p","translation-source","Тарҷумаи маъноҳо: "+(metadata.title||"Маркази тарҷумаи Руввод")+" · версияи "+metadata.version+". Манбаъ: QuranEnc.com."+ (offline?" · аз хотираи телефон":"")));
  data.forEach(item=>{
   const row=makeText("div","translation-ayah","");
   row.append(makeText("strong","translation-number","Ояти "+item.aya),makeText("p","translation-text",item.translation));
   if(typeof item.footnotes==="string"&&item.footnotes.trim())row.appendChild(makeText("p","translation-footnote","Эзоҳ: "+item.footnotes));
   container.appendChild(row);
  });
  const source=document.createElement("a");source.href=SOURCE_URL;source.target="_blank";source.rel="noopener noreferrer";source.textContent="Саҳифаи аслии тарҷума дар QuranEnc";container.appendChild(source);
 }
 async function loadTranslation(surahId,container,button){
  button.disabled=true;
  const cacheKey="translation:"+surahId;
  const cached=net?await net.getPersistent(cacheKey):cacheGet(cacheKey);
  const cachedMeta=net?await net.getPersistent("translation-meta",7*DAY):cacheGet("translation-meta",7*DAY);
  if(cached&&cached.verses&&cached.metadata){
   renderCached(cached.verses,container,cached.metadata,!net||!net.online());
   button.textContent="✓ Аз хотира нишон дода шуд";
  }else{
   container.textContent="Тарҷума аз QuranEnc бор мешавад…";
   button.textContent="Тарҷума бор мешавад…";
  }
  if(net&&!net.online()){
   if(!cached){container.textContent="Интернет нест ва тарҷумаи ин сура ҳанӯз дар телефон нигоҳ дошта нашудааст. Ҳангоми пайваст шудан дубора кӯшиш кунед.";}
   button.textContent=cached?"✓ Тарҷумаи офлайн":"Такроран бор кардан";
   button.disabled=false;return;
  }
  try{
   const metaPromise=cachedMeta?Promise.resolve(cachedMeta):requestJson(API_ROOT+"/translations/list/tg/?localization=tg");
   const surahPromise=requestJson(API_ROOT+"/translation/sura/"+TRANSLATION_KEY+"/"+surahId);
   const [metaPayload,surahPayload]=await Promise.all([metaPromise,surahPromise]);
   const metadataList=findArray(metaPayload);
   const metadata=cachedMeta||((metadataList||[]).find(item=>item&&item.key===TRANSLATION_KEY));
   if(!metadata||!metadata.version)throw new Error("Версияи тарҷума аз манбаи расмӣ тасдиқ нашуд.");
   const verses=findArray(surahPayload);
   const surah=(window.QURAN_SHORT_SURAHS||[]).find(item=>item.id===Number(surahId));
   if(!surah||!verses||verses.length!==surah.ayahs.length)throw new Error("Шумораи оятҳои тарҷума бо матни арабӣ мувофиқат накард; барои пешгирии иштибоҳ тарҷума нишон дода нашуд.");
   const normalized=verses.slice().sort((a,b)=>Number(a.aya)-Number(b.aya));
   for(let i=0;i<normalized.length;i++)if(Number(normalized[i].aya)!==i+1||typeof normalized[i].translation!=="string"||!normalized[i].translation.trim())throw new Error("Рақам ё матни яке аз оятҳои тарҷума нодуруст аст; тарҷума нишон дода нашуд.");
   const metaSaved=net?await net.setPersistent("translation-meta",metadata):cacheSet("translation-meta",metadata);
   const versesSaved=net?await net.setPersistent(cacheKey,{metadata,verses:normalized}):cacheSet(cacheKey,{metadata,verses:normalized});
   renderCached(normalized,container,metadata,false);
   button.textContent=versesSaved?"✓ Тарҷума бор ва нигоҳ дошта шуд":"Тарҷума бор шуд · нигоҳдорӣ муваффақ нашуд";
  }catch(error){
   if(cached){renderCached(cached.verses,container,cached.metadata,true);button.textContent="✓ Нусхаи нигоҳдошташуда · интернет хато дод";}
   else{container.textContent=(error&&error.message?error.message:"Хатои номаълум.")+" Матни арабӣ тағйир дода нашудааст. Саҳифаи аслӣ: "+SOURCE_URL;button.textContent="Такроран бор кардан";}
  }finally{button.disabled=false;}
 }
 const originalOpenSurah=openSurah;
 openSurah=function(id){
  originalOpenSurah(id);
  const detail=document.getElementById("surahContent");
  if(!detail||detail.querySelector("[data-tajik-translation]"))return;
  const section=document.createElement("section");section.className="translation-panel";section.dataset.tajikTranslation="true";
  section.appendChild(makeText("h3","","Тарҷумаи маъноҳо ба тоҷикӣ"));
  section.appendChild(makeText("p","notice","Тарҷума аз QuranEnc гирифта мешавад. Агар як бор бор шавад, дар телефон нигоҳ дошта мешавад ва баъд бе интернет низ кушода мешавад."));
  const button=document.createElement("button");button.type="button";button.className="bookmark";button.textContent="Намоиши тарҷумаи тоҷикӣ";
  const output=document.createElement("div");output.className="translation-output";
  button.addEventListener("click",()=>loadTranslation(Number(id),output,button));
  section.append(button,output);
  const verses=detail.querySelector(".quran-verses");if(verses)verses.after(section);else detail.appendChild(section);
 };
})();