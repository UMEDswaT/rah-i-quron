(function(){
"use strict";
const lessons=[
{t:"Аввалин қадам: алифбо",g:"Оғоз",p:"Арабӣ аз рост ба чап хонда мешавад. Аввал номи ҳарфро бишносед, баъд овозашро бишнавед ва такрор кунед.",a:"ا  ب  ت  ث  ج  ح  خ",tip:"Ҳар ҳарфро 3 бор бишнавед ва бо овози худ такрор кунед.",letters:[["ا","أَلِف"],["ب","بَاء"],["ت","تَاء"],["ث","ثَاء"],["ج","جِيم"],["ح","حَاء"],["خ","خَاء"]],q:"Матни арабӣ аз кадом тараф хонда мешавад?",o:["Аз чап ба рост","Аз рост ба чап","Аз боло ба поён"],c:1,ref:[1,1,1,"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ","Фотиҳа"]},
{t:"Ҳарфҳои ҳамшакл",g:"Алифбо",p:"Ин ҳарфҳоро муқоиса кунед: د ва ذ, س ва ش, инчунин ص. Ба нуқтаҳо ва ғафсии овоз диққат диҳед.",a:"د  ذ  ر  ز  س  ش  ص",tip:"Аввал нуқтаҳоро бинед, баъд ҳарфро бо овоз хонед.",letters:[["د","دَال"],["ذ","ذَال"],["ر","رَاء"],["ز","زَاي"],["س","سِين"],["ش","شِين"],["ص","صَاد"]],q:"Кадом ҳарф се нуқта дорад?",o:["ش","س","ص"],c:0,ref:[1,2,2,"الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ","Фотиҳа"]},
{t:"Ҳарфҳои боқимонда",g:"Алифбо",p:"Ҳарфҳои боқимондаро омӯзед. Баъзе овозҳо мисли ع، ح، خ ва ق аз тоҷикӣ фарқ мекунанд; онҳоро аз қории дуруст бишнавед.",a:"ض  ط  ظ  ع  غ  ف  ق  ك  ل  م  ن  ه  و  ي",tip:"Ҳарфҳои душворро ҷудогона бишнавед; ба овози монанд иваз накунед.",letters:[["ض","ضَاد"],["ط","طَاء"],["ظ","ظَاء"],["ع","عَيْن"],["غ","غَيْن"],["ف","فَاء"],["ق","قَاف"],["ك","كَاف"],["ل","لَام"],["م","مِيم"],["ن","نُون"],["ه","هَاء"],["و","وَاو"],["ي","يَاء"]],q:"Кадом ҳарф «мим» аст?",o:["ن","م","ل"],c:1,ref:[1,3,3,"الرَّحْمَٰنِ الرَّحِيمِ","Фотиҳа"]},
{t:"Шаклҳои ҳарф",g:"Алифбо",p:"Ҳарф дар аввали калима, миёна ва охир метавонад шаклашро дигар кунад. Номи ҳарф тағйир намеёбад.",a:"بـ  ـبـ  ـب  ب",tip:"Шаклҳоро муқоиса кунед ва ҳар бор бигӯед: ин ҳамон ҳарфи ب аст.",q:"Оё номи ҳарф бо тағйири ҷойгоҳ дигар мешавад?",o:["Бале","Не"],c:1,ref:[1,4,4,"مَالِكِ يَوْمِ الدِّينِ","Фотиҳа"]},
{t:"Пайвастани ҳарфҳо",g:"Алифбо",p:"Аксари ҳарфҳо ба ҳам мепайванданд. Ин шаш ҳарф ба ҳарфи баъдӣ намепайванданд: ا د ذ ر ز و.",a:"بَابٌ  ·  كِتَابٌ",tip:"Калимаро аз рост ба чап хонед ва ҷойи ҷудошавиро бинед.",q:"Кадом ҳарф ба ҳарфи баъдӣ намепайвандад?",o:["ب","م","د"],c:2,ref:[1,5,5,"إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ","Фотиҳа"]},
{t:"Забар, зер ва пеш",g:"Ҳаракатҳо",p:"Забар садои кӯтоҳи а, зер садои кӯтоҳи и, пеш садои кӯтоҳи у медиҳад.",a:"بَ  بِ  بُ",tip:"Ҳар се мисолро пайи ҳам хонед: ба, би, бу. Садоро дароз накунед.",q:"Кадом ҳаракат зери ҳарф меояд?",o:["Забар","Зер","Пеш"],c:1,ref:[1,6,6,"اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ","Фотиҳа"]},
{t:"Сукун ва ташдид",g:"Ҳаракатҳо",p:"Сукун нишон медиҳад, ки ҳарф ҳаракати кӯтоҳ надорад. Ташдид ҳарфро пурқувваттар ва дуқисмӣ мехонад.",a:"بْ  بَّ  رَبِّ",tip:"Дар ташдид ҳарфро равшан хонед, вале байни ду қисм садои изофӣ нагузоред.",q:"Кадом аломат сукун аст?",o:["ْ","ّ","َ"],c:0,ref:[112,1,6222,"قُلْ هُوَ اللَّهُ أَحَدٌ","Ихлос"]},
{t:"Танвин",g:"Ҳаракатҳо",p:"Танвин се намуд дорад: ً  ٍ  ٌ. Он дар охири калима мисли нун сокин хонда мешавад. Ҳукми талаффуз аз ҳарфи баъдӣ вобаста аст: изҳор, идғом, иқлоб ё ихфо.",a:"بً  بٍ  بٌ",tip:"Дар ояти намунавӣ «غَاسِقٍ إِذَا» танвин пеш аз ҳамза омадааст, бинобар ин изҳор мешавад. Танвинро танҳо аз рӯйи аломат не, аз ҳарфи баъдӣ муайян кунед.",q:"Танвин чанд шакли асосӣ дорад?",o:["Ду","Се","Чор"],c:1,ref:[113,3,6228,"وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ","Фалақ"]},
{t:"Мадди табиӣ",g:"Қоидаҳои хондан",p:"Мадди табиӣ садоро ду ҳаракат мекашад. Алиф баъди фатҳа, вов баъди замма ва ё баъди касра меояд.",a:"قَالَ  يَقُولُ  قِيلَ",tip:"Кашишро баробар нигоҳ доред; онро хеле кӯтоҳ ё аз ҳад дароз нахонед.",q:"Мадди табиӣ одатан чанд ҳаракат аст?",o:["Як","Ду","Шаш"],c:1,ref:[112,3,6224,"لَمْ يَلِدْ وَلَمْ يُولَدْ","Ихлос"]},
{t:"Нун сокин: изҳор",g:"Таҷвид",p:"Изҳор — нун сокин ё танвинро равшан, бе ғуннаи изофӣ хондан аст, вақте баъди он яке аз шаш ҳарфи ҳалқӣ меояд.",a:"ء  ه  ع  ح  غ  خ",tip:"Шаш ҳарфи изҳорро аз ёд кунед. Нунро равшан талаффуз кунед; овозро пинҳон ё ба ҳарфи баъдӣ ҳамроҳ накунед.",q:"Изҳор бо кадом ҳарфҳо меояд?",o:["Ҳарфҳои ҳалқӣ","Ҳарфҳои лабӣ","Ҳарфҳои мадд"],c:0,ref:[112,4,6225,"وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ","Ихлос"]},
{t:"Нун сокин: идғом",g:"Таҷвид",p:"Идғом — дохил шудани нун сокин ё танвин ба ҳарфи баъдӣ аст. Шаш ҳарфи он: ي ر م ل و ن. Бо ي ن م و идғом бо ғунна мешавад; бо ل ر бе ғунна.",a:"ي  ر  م  ل  و  ن  ·  يَنْمُو  ·  ل ر",tip:"Ҳарфҳои идғомро аз рӯйи ду гурӯҳ омӯзед: ي ن م و — бо ғунна; ل ر — бе ғунна. Намунаи «مَن يَقُولُ» идғом бо ғунна аст.",q:"Кадом гурӯҳ ҳарфҳои идғом аст?",o:["ي ر م ل و ن","ء ه ع ح","ق ط ب ج د"],c:0,ref:[2,8,15,"وَمِنَ النَّاسِ مَن يَقُولُ آمَنَّا بِاللَّهِ وَبِالْيَوْمِ الْآخِرِ وَمَا هُم بِمُؤْمِنِينَ","Бақара"]},
{t:"Иқлоб ва ихфо",g:"Таҷвид",p:"Иқлоб вақте мешавад, ки нун сокин ё танвин пеш аз ب ояд: садои нун ба мими махфӣ табдил ёфта, бо ғунна хонда мешавад. Ихфои ҳақиқӣ пеш аз 15 ҳарф меояд: ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك; нун ё танвин бо ғунна хонда мешавад, на пурра равшан ва на пурра ҳамроҳ.",a:"إِقْلَابٌ: مِن بَعْدِ  ·  إِخْفَاءٌ: مِن شَرِّ",tip:"«مِن بَعْدِ» — намунаи иқлоб; «مِن شَرِّ» — намунаи ихфо. Ҳар дуро аз қории устод гӯш кунед ва ғуннаро ду ҳаракат нигоҳ доред.",q:"Иқлоб пеш аз кадом ҳарф меояд?",o:["م","ب","ل"],c:1,ref:[2,27,34,"الَّذِينَ يَنقُضُونَ عَهْدَ اللَّهِ مِن بَعْدِ مِيثَاقِهِ وَيَقْطَعُونَ مَا أَمَرَ اللَّهُ بِهِ أَن يُوصَلَ وَيُفْسِدُونَ فِي الْأَرْضِ أُولَٰئِكَ هُمُ الْخَاسِرُونَ","Бақара"]},
{t:"Мими сокин",g:"Таҷвид",p:"Мими сокин се ҳукм дорад: пеш аз ب — ихфои шафавӣ бо ғунна; пеш аз م — идғоми шафавӣ, яъне як шудани ду мим бо ғунна; пеш аз 26 ҳарфи дигар — изҳори шафавӣ, яъне мим равшан хонда мешавад.",a:"مْ + ب  ·  مْ + م  ·  مْ + дигар ҳарфҳо",tip:"Дар изҳори шафавӣ махсусан пеш аз و ва ف мимро равшан нигоҳ доред. Намунаи идғом: «لَكُم مَّا».",q:"Мими сокин пеш аз م чӣ ҳукм дорад?",o:["Идғоми шафавӣ","Иқлоб","Изҳори ҳалқӣ"],c:0,ref:[2,29,36,"هُوَ الَّذِي خَلَقَ لَكُم مَّا فِي الْأَرْضِ جَمِيعًا","Бақара"]},
{t:"Қалқала ва ғунна",g:"Таҷвид",p:"Ҳарфҳои қалқала панҷтоянд: ق ط ب ج د. Вақте яке аз онҳо сокин шавад, садои таконноки кӯтоҳ медиҳад, вале баъди он садои изофии «а» илова намешавад. Ғунна садои бинӣ аст; дар نّ ва مّ одатан ду ҳаракат нигоҳ дошта мешавад.",a:"ق  ط  ب  ج  د  ·  نّ  مّ",tip:"Дар охири ояти «أَحَدٌ» агар истед, танвин хонда намешавад ва د сокин шуда, қалқала мегирад. Қалқаларо бо садои изофии «а» нахонед.",q:"Ҳарфҳои қалқала чандтоянд?",o:["Чор","Панҷ","Шаш"],c:1,ref:[112,1,6222,"قُلْ هُوَ اللَّهُ أَحَدٌ","Ихлос"]},
{t:"Ҳарфҳои шамсӣ ва қамарӣ",g:"Хониши калима",p:"Ҳарфҳои шамсӣ 14-тоянд: ت ث د ذ ر ز س ش ص ض ط ظ ل ن. Баъди ال лом дар талаффуз дохил шуда, ҳарфи баъдӣ бо ташдид хонда мешавад. Ҳарфҳои қамарӣ низ 14-тоянд: ا ب ج ح خ ع غ ف ق ك م ه و ي. Пеш аз онҳо лом равшан талаффуз мешавад.",a:"الشَّمْسُ  ·  الْقَمَرُ  ·  الرَّحْمَٰنِ  ·  الْحَمْدُ",tip:"الرَّحْمَٰنِ — намунаи ҳарфи шамсӣ; الْحَمْدُ — намунаи ҳарфи қамарӣ. Дар якум лом дохил мешавад, дар дуюм равшан хонда мешавад.",q:"Пеш аз ҳарфи шамсӣ бо лом чӣ мешавад?",o:["Равшан хонда мешавад","Дар талаффуз дохил мешавад","Аз навишта нест мешавад"],c:1,ref:[1,3,3,"الرَّحْمَٰنِ الرَّحِيمِ","Фотиҳа"]},
{t:"Таваққуф ва идома",g:"Хониши сура",p:"Ҳангоми истодан аломатҳои таваққуфи мусҳафро риоя кунед. Ҷойи нодуруст истодан метавонад маъноро халалдор кунад.",a:"ۚ  ۖ  ۛ  ۗ  ۘ  ۙ",tip:"Дар намунаи оят аломати ۛ-ро бинед; таваққуф ва идомаро бо қории намунавӣ такрор кунед.",q:"Ҳангоми таваққуф чӣ бояд кард?",o:["Аломатҳои мусҳафро риоя кард","Ҳар ҷо хоҳем истод","Ҳама оятро як нафас хонд"],c:0,ref:[2,2,9,"ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ هُدًى لِّلْمُتَّقِينَ","Бақара"]},
{t:"Машқи сураи кӯтоҳ",g:"Такрори амалӣ",p:"Акнун сураи кӯтоҳи Носро оят ба оят гӯш кунед. Аввал гӯш кунед, баъд аз қории намунавӣ пайравӣ намоед.",a:"مَلِكِ النَّاسِ",tip:"Сураи Носро оят ба оят гӯш кунед, ҳар оятро се бор такрор намоед ва баъд бе аудио бихонед.",q:"Барои беҳтар хондан кадом роҳ муфид аст?",o:["Танҳо тез хондан","Гӯш кардан ва такрор кардан","Аз болои ҳарфҳо гузаштан"],c:1,ref:[114,2,6232,"مَلِكِ النَّاسِ","Нос"]},
{t:"Санҷиши ниҳоӣ",g:"Ҷамъбаст",p:"Шумо ҳарфҳо, ҳаракатҳо ва қоидаҳои асосиро омӯхтед. Ҳар рӯз 10–15 дақиқа машқ кунед ва талаффузро назди омӯзгори таҷвид санҷонед.",a:"ا  بَ  بِ  بُ  ·  قُلْ هُوَ اللَّهُ أَحَدٌ",tip:"Сураи Ихлосро гӯш кунед, оят ба оят такрор намоед ва баъд мустақилона бихонед.",q:"Роҳи дурусти омӯзиш кадом аст?",o:["Шунидан, такрор ва ислоҳи хатогӣ","Танҳо аз ёд кардан","Ҳамеша тез хондан"],c:0,ref:[112,1,6222,"قُلْ هُوَ اللَّهُ أَحَدٌ","Ихлос"]}
];
const alphabet=[["ا","أَلِف"],["ب","بَاء"],["ت","تَاء"],["ث","ثَاء"],["ج","جِيم"],["ح","حَاء"],["خ","خَاء"],["د","دَال"],["ذ","ذَال"],["ر","رَاء"],["ز","زَاي"],["س","سِين"],["ش","شِين"],["ص","صَاد"],["ض","ضَاد"],["ط","طَاء"],["ظ","ظَاء"],["ع","عَيْن"],["غ","غَيْن"],["ف","فَاء"],["ق","قَاف"],["ك","كَاف"],["ل","لَام"],["م","مِيم"],["ن","نُون"],["ه","هَاء"],["و","وَاو"],["ي","يَاء"]];
const KEY="rqCourseCompleted";
function read(){try{return [...new Set(JSON.parse(localStorage.getItem(KEY)||"[]").filter(n=>Number.isInteger(n)&&n>=0&&n<lessons.length))]}catch(_){return[]}}
function save(a){try{localStorage.setItem(KEY,JSON.stringify([...new Set(a)]));return true}catch(_){return false}}
function nextUnlocked(done=read()){for(let i=0;i<lessons.length;i++){if(!done.includes(i))return i;}return lessons.length;}
const letterAudio={
 "ا":"https://www.imamfaisal.com/wp-content/uploads/tajwid_jawf2.mp3",
 "ب":"https://www.imamfaisal.com/wp-content/uploads/tajwid_baa.mp3",
 "ت":"https://www.imamfaisal.com/wp-content/uploads/tajwid_taa.mp3",
 "ث":"https://www.imamfaisal.com/wp-content/uploads/tajwid_thaa.mp3",
 "ج":"https://www.imamfaisal.com/wp-content/uploads/tajwid_jeem1.mp3",
 "خ":"https://www.imamfaisal.com/wp-content/uploads/tajwid_khaa.mp3",
 "د":"https://www.imamfaisal.com/wp-content/uploads/tajwid_daal.mp3",
 "ر":"https://www.imamfaisal.com/wp-content/uploads/tajwid_raa.mp3",
 "ز":"https://www.imamfaisal.com/wp-content/uploads/tajwid_zaa.mp3",
 "س":"https://www.imamfaisal.com/wp-content/uploads/tajwid_seen.mp3",
 "ش":"https://www.imamfaisal.com/wp-content/uploads/tajwid_sheenlesson.mp3",
 "ص":"https://www.imamfaisal.com/wp-content/uploads/tajwid_saad.mp3",
 "ض":"https://www.imamfaisal.com/wp-content/uploads/tajwid_dhaadnew.mp3",
 "ط":"https://www.imamfaisal.com/wp-content/uploads/tajwid_taw.mp3",
 "ظ":"https://www.imamfaisal.com/wp-content/uploads/tajwid_dhaw.mp3",
 "غ":"https://www.imamfaisal.com/wp-content/uploads/letter_ghayn.mp3",
 "ف":"https://www.imamfaisal.com/wp-content/uploads/tajwid_faa.mp3",
 "ق":"https://www.imamfaisal.com/wp-content/uploads/tajwid_qaaf.mp3",
 "ك":"https://www.imamfaisal.com/wp-content/uploads/tajwid_kaaf.mp3",
 "ل":"https://www.imamfaisal.com/wp-content/uploads/tajwid_laam.mp3",
 "م":"https://www.imamfaisal.com/wp-content/uploads/tajwid_meem.mp3",
 "ن":"https://www.imamfaisal.com/wp-content/uploads/tajwid_noon.mp3",
 "و":"https://www.imamfaisal.com/wp-content/uploads/tajwid_waaw.mp3",
 "ي":"https://www.imamfaisal.com/wp-content/uploads/tajwid_yaa1.mp3"
};
let activeLetterAudio=null;
const letterResources={
 "ه":"https://www.quranmyway.com/makharij-al-huruf-%D8%B9-%D8%AD-%D8%AE/",
 "ح":"https://www.quranmyway.com/makharij-al-huruf-%D8%B9-%D8%AD-%D8%AE/",
 "ع":"https://www.quranmyway.com/makharij-al-huruf-%D8%B9-%D8%AD-%D8%AE/",
 "ذ":"https://imamfaisal.com/articulation/"
};
function openLetterResource(letter){
 const resource=letterResources[letter]||"https://imamfaisal.com/articulation/";
 window.open(resource,"_blank","noopener,noreferrer");
}
function playLetter(letter,name,button){
 if(button.dataset.openResource==="true"){openLetterResource(letter);return;}
 if(activeLetterAudio){activeLetterAudio.pause();activeLetterAudio=null;}
 const label=button.querySelector("small");
 const url=letterAudio[letter];
 if(url){
  const audio=new Audio(url);activeLetterAudio=audio;
  label.textContent="Бор мешавад…";
  audio.addEventListener("playing",()=>label.textContent="Қироат мешавад…",{once:true});
  audio.addEventListener("ended",()=>{label.textContent="Такрор кун";activeLetterAudio=null;});
  const unavailable=()=>{label.textContent="Дарси махраҷро кушо";button.dataset.openResource="true";activeLetterAudio=null;};
  audio.addEventListener("error",unavailable,{once:true});
  audio.play().catch(unavailable);
 }else{
  label.textContent="Дарси махраҷро кушо";
  button.dataset.openResource="true";
  openLetterResource(letter);
 }
}
function addCourse(){
 const panel=document.querySelector(".content-panel");if(!panel||document.getElementById("rqCourse"))return;
 const section=document.createElement("section");section.id="rqCourse";section.className="course-panel";
 section.innerHTML='<h2>Дарсҳои осон — 18 қадам</h2><p class="course-intro">Роҳи зуд: 3 бор гӯш кун, 3 бор ҳамроҳи аудио бихон, 1 бор бе аудио такрор кун. Ҳар рӯз 10–15 дақиқа машқ кун ва пеш аз дарси нав дарси гузаштаро кӯтоҳ такрор намо.</p><div id="rqCourseProgress" class="notice"></div><div id="rqCourseBody"></div><div class="course-controls"><button type="button" id="rqPrev">← Қаблӣ</button><button type="button" id="rqNext">Оянда →</button></div><div class="course-index-title">Интихоби дарс</div><div class="course-index"></div>';
 panel.appendChild(section);
 let current=0;
 const body=section.querySelector("#rqCourseBody");
 function draw(){
  const done=read(),item=lessons[current];section.querySelector("#rqCourseProgress").textContent="Пешрафт: "+done.length+" аз "+lessons.length+" дарс · Дарси "+(current+1);
  body.replaceChildren();
  const title=document.createElement("h3");title.textContent=(current+1)+". "+item.t;
  const group=document.createElement("small");group.className="course-group";group.textContent=item.g;
  const p=document.createElement("p");p.className="course-explain";p.textContent=item.p;
  const sample=document.createElement("p");sample.className="arabic-line";sample.dir="rtl";sample.lang="ar";sample.textContent=item.a;
  const tip=document.createElement("div");tip.className="notice";tip.textContent="Машқ: "+item.tip;
  body.append(title,group,p,sample,tip);
  if(item.letters&&item.letters.length){
   const soundTitle=document.createElement("h4");soundTitle.textContent="Талаффуз ва махраҷи ҳарфҳоро бишнав";
   const grid=document.createElement("div");grid.className="letter-sound-grid";
   item.letters.forEach(([letter,name])=>{const b=document.createElement("button");b.type="button";b.className="letter-sound";b.innerHTML='<span lang="ar" dir="rtl"></span><small>Гӯш кун</small>';b.querySelector("span").textContent=letter;b.setAttribute("aria-label","Овози номи ҳарфи "+letter);b.addEventListener("click",()=>playLetter(letter,name,b));grid.appendChild(b);});
   body.append(soundTitle,grid);
   const voiceNote=document.createElement("p");voiceNote.className="audio-note";voiceNote.textContent="24 ҳарф сабти аудио доранд. Барои ا сабти алифи маддӣ аст, на ҳамзаи ҷудогона. Барои 4 ҳарфи бе сабти мустақим манбаи дарси махраҷ кушода мешавад; овози сунъии телефон ҳамчун талаффузи дуруст истифода намешавад.";body.appendChild(voiceNote);const soundLink=document.createElement("a");soundLink.href="https://imamfaisal.com/articulation/";soundLink.target="_blank";soundLink.rel="noopener noreferrer";soundLink.className="letter-audio-source";soundLink.textContent="Манбаи сабтҳои омӯзгории махраҷи ҳарфҳо";body.appendChild(soundLink);
  }
  const [surah,ayah,global,text, surahName]=item.ref;
  const practice=document.createElement("section");practice.className="lesson-audio";
  const audioTitle=document.createElement("h4");audioTitle.textContent="Гӯш кун ва аз рӯйи сура бихон";
  const surahLabel=document.createElement("p");surahLabel.textContent="Сураи "+surahName+" · ояти "+ayah;
  const verse=document.createElement("p");verse.className="arabic-line lesson-verse";verse.dir="rtl";verse.lang="ar";verse.textContent=text;
  const audio=document.createElement("audio");audio.controls=true;audio.preload="none";audio.playsInline=true;audio.src="https://cdn.islamic.network/quran/audio/128/ar.alafasy/"+global+".mp3";audio.setAttribute("aria-label","Қироати ояти "+ayah+" аз сураи "+surahName);const verseSpeed=document.createElement("div");verseSpeed.className="audio-speed";verseSpeed.setAttribute("aria-label","Суръати қироати оят");[["Оҳиста 0.75×",0.75],["Оддӣ 1×",1]].forEach(([label,rate])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.addEventListener("click",()=>{audio.playbackRate=rate;fullAudio.playbackRate=rate;verseSpeed.querySelectorAll("button").forEach(x=>x.classList.toggle("selected",x===b));});verseSpeed.appendChild(b);});verseSpeed.querySelector("button").classList.add("selected");const verseStatus=document.createElement("p");verseStatus.className="audio-note";verseStatus.setAttribute("aria-live","polite");verseStatus.textContent="Барои шунидан интернет лозим аст.";audio.addEventListener("playing",()=>verseStatus.textContent="Оят садо медиҳад. Гӯш кунед ва такрор намоед.");audio.addEventListener("error",()=>verseStatus.textContent="Аудиои оят дастрас нашуд. Интернетро санҷед ва дубора кӯшиш кунед.");
  const repeat=document.createElement("button");repeat.type="button";repeat.className="repeat-audio";repeat.textContent="Такрори аудио 3 бор";
  let repeatLeft=0;audio.addEventListener("ended",()=>{if(repeatLeft>1){repeatLeft--;audio.currentTime=0;audio.play().catch(()=>{repeatLeft=0;});}else repeatLeft=0;});
  repeat.addEventListener("click",()=>{repeatLeft=3;audio.currentTime=0;audio.play().catch(()=>{repeatLeft=0;});});
  const source=document.createElement("small");source.className="audio-note";source.textContent="Қорӣ: Мишорӣ Рошид Ал-Афосӣ · барои аудио интернет лозим аст.";
  const fullTitle=document.createElement("h4");fullTitle.textContent="Ё тамоми сураро гӯш кун";const fullAudio=document.createElement("audio");fullAudio.controls=true;fullAudio.preload="none";fullAudio.playsInline=true;fullAudio.src="https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/"+surah+".mp3";fullAudio.setAttribute("aria-label","Қироати пурраи сураи "+surahName);practice.append(audioTitle,surahLabel,verse,audio,verseSpeed,verseStatus,repeat,source,fullTitle,fullAudio);const fullStatus=document.createElement("p");fullStatus.className="audio-note";fullStatus.setAttribute("aria-live","polite");fullStatus.textContent="Қироати пурраи сура низ онлайн аст.";fullAudio.addEventListener("error",()=>fullStatus.textContent="Аудиои пурраи сура ҳоло дастрас нест.");practice.appendChild(fullStatus);body.appendChild(practice);
  const q=document.createElement("h4");q.textContent=item.q;const options=document.createElement("div");options.className="course-options";const feedback=document.createElement("p");feedback.setAttribute("aria-live","polite");
  let quizPassed=false;
  const complete=document.createElement("button");complete.type="button";complete.className="primary";complete.textContent=done.includes(current)?"✓ Дарс анҷом ёфтааст":"Аввал ба савол ҷавоб диҳед";complete.disabled=done.includes(current)||!quizPassed;
  item.o.forEach((v,i)=>{const b=document.createElement("button");b.type="button";b.textContent=v;b.addEventListener("click",()=>{if(i===item.c){quizPassed=true;feedback.textContent="Дуруст. Акнун дарсро анҷом диҳед.";feedback.className="correct";complete.textContent="Дарсро анҷом додам";complete.disabled=false;options.querySelectorAll("button").forEach(x=>x.disabled=true);}else{feedback.textContent="Ҷавоб нодуруст аст. Боз кӯшиш кунед.";feedback.className="incorrect";b.disabled=true;}});options.appendChild(b);});
  complete.addEventListener("click",()=>{if(!quizPassed||done.includes(current))return;const d=read();d.push(current);if(!save(d)){feedback.textContent="Пешрафт сабт нашуд. Хотираи дастгоҳро санҷед.";feedback.className="incorrect";return;}draw();});
  body.append(q,options,feedback,complete);
  section.querySelector("#rqPrev").disabled=current===0;
  section.querySelector("#rqNext").disabled=current===lessons.length-1||!done.includes(current);
  section.querySelector("#rqNext").title=done.includes(current)?"":"Аввал саволро дуруст ҷавоб диҳед ва дарсро анҷом диҳед.";
  section.querySelector(".course-index").querySelectorAll("button").forEach((b,i)=>{const unlocked=nextUnlocked(done);b.disabled=i>unlocked;b.classList.toggle("is-current",i===current);b.classList.toggle("is-done",done.includes(i));b.title=b.disabled?"Аввал дарси пешинаро анҷом диҳед.":"";});
 }
 section.querySelector("#rqPrev").addEventListener("click",()=>{current=Math.max(0,current-1);draw();});
 section.querySelector("#rqNext").addEventListener("click",()=>{if(read().includes(current)){current=Math.min(lessons.length-1,current+1);draw();}});
 const index=section.querySelector(".course-index");
 lessons.forEach((item,i)=>{const b=document.createElement("button");b.type="button";b.textContent=(i+1)+". "+item.t;b.addEventListener("click",()=>{const completed=read();const unlocked=nextUnlocked(completed);if(i<=unlocked){current=i;draw();}});index.appendChild(b);});
 draw();
}
const baseRender=window.render;
if(typeof baseRender==="function"){window.render=function(key){baseRender(key);if(key==="start")addCourse();};}
document.addEventListener("click",e=>{const b=e.target.closest('[data-page="start"],[data-go="start"]');if(b)setTimeout(addCourse,0);});
if(document.querySelector(".content-panel"))addCourse();
})();