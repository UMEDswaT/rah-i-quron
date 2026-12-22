(function(){
"use strict";
const main=document.getElementById("main"),original=window.render;
if(typeof original!=="function"||!main)return;
const aliases={memorize:"memorize",lessons:"start",letters:"start",harakat:"start",tajwid:"start",surahs:"surahs",duas:"adhkar",adhkar:"duas",prayer:"prayer",namaz:"namaz",wudu:"wudu"};
let current="home",stack=[];
function back(){if(current==="home")return;const bar=document.createElement("div");bar.className="page-backbar";const b=document.createElement("button");b.className="back-button";b.type="button";b.textContent="← Бозгашт";b.addEventListener("click",()=>go(stack.pop()||"home",false));bar.appendChild(b);main.prepend(bar);}
function schedule(){if(current!=="prayer")return;const p=main.querySelector(".content-panel");if(!p)return;const b=document.createElement("button");b.className="primary";b.dataset.go="namaz";b.textContent="Вақтҳои намозро бинед →";p.appendChild(b);}
function home(){original("home");if(!main.querySelector('[data-go="hadiths"]')){const s=document.createElement("section");s.className="home-section hadith-home";s.innerHTML='<div class="home-section-head"><h2>Ҳадисҳои саҳеҳ</h2><button type="button" data-go="hadiths">Ҳама →</button></div><button class="home-tile tile-green hadith-home-tile" type="button" data-go="hadiths"><span class="tile-symbol">ﷺ</span><b>Маҷмӯаи ҳадисҳо</b><small>Матни арабӣ, маънои тоҷикӣ ва манбаъ</small></button>';const stats=main.querySelector(".home-stats");if(stats)main.insertBefore(s,stats);else main.appendChild(s);}}
function go(key,remember=true){const route=key||"home";if(remember&&route!==current)stack.push(current);current=route;if(route==="home"){home();return;}if(route==="hadiths"&&window.renderHadiths){window.renderHadiths();back();return;}original(aliases[route]||route);if(["start","lessons","letters","harakat","tajwid"].includes(route))setTimeout(()=>{if(window.RQAddCourse)window.RQAddCourse();},0);back();schedule();}
window.render=go;
const nav=document.getElementById("nav");if(nav){nav.innerHTML="";[["lessons","Дарсҳо","▤"],["tasbih","Тасбеҳ","●"],["qibla","Қибла","◉"],["progress","Пешрафти омӯзиш","▥"],["surahs","Сураҳо","۞"],["memorize","Азёд кардани сураҳо","✎"],["duas","Дуоҳо","☪"],["prayer","Вақти намоз","◷"],["namaz","Тарзи намоз","☪"],["wudu","Таҳорат","◌"]].forEach(([id,label,ico])=>{const b=document.createElement("button");b.className="nav-link";b.dataset.page=id;b.innerHTML=ico+' <span>'+label+'</span>';nav.appendChild(b);});}
document.addEventListener("click",e=>{const b=e.target.closest("[data-go],[data-page]");if(!b)return;e.preventDefault();e.stopImmediatePropagation();go(b.dataset.go||b.dataset.page);},true);
home();
})();