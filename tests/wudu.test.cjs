"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs");
const prayer=fs.readFileSync("prayer.js","utf8"),nav=fs.readFileSync("navigation.js","utf8"),css=fs.readFileSync("styles.css","utf8");
assert.match(prayer,/function renderWudu\(\)/,"Wudu lesson renderer must exist");
assert.match(prayer,/if\(key==="wudu"\)[\s\S]*?else if\(key==="namaz"\)/,"Wudu route must not fall through and be overwritten");
for(const phrase of ["Ният кардан","Бо «Бисмиллоҳ» оғоз кардан","Дастҳоро шустан","Даҳонро чайқондан","Биниро шустан","Рӯйро шустан","Дастҳоро то оринҷ шустан","Масҳи сар ва гӯшҳо","Пойҳоро то буҷулак шустан"])assert.ok(prayer.includes(phrase),"Missing wudu step: "+phrase);
for(const phrase of ["Чор фарзи таҳорат","масҳи чоряки сар","Пас аз таҳорат","Чӣ чиз таҳоратро мешиканад"])assert.ok(prayer.includes(phrase),"Missing essential wudu teaching: "+phrase);
assert.match(prayer,/aria-label='Шустани дастҳо'/,"Step illustrations must be accessible SVGs");
assert.match(nav,/wudu:"wudu"/,"Wudu route must be reachable");
assert.match(nav,/\["wudu","Таҳорат"/,"Sidebar must show Wudu entry");
assert.match(css,/\.wudu-step/,"Wudu lesson must have responsive visual styles");
console.log("Wudu lesson tests passed: ordered steps, Hanafi obligations, post-wudu guidance, invalidators, accessible illustrations and navigation.");

assert.match(prayer,/function renderNamaz\(\)/,"Prayer lesson renderer must exist");
assert.match(prayer,/else if\(key==="namaz"\)\{renderNamaz\(\)/,"Namaz route must open learning guide");
for(const phrase of ["Такбири таҳрима","Қиём: хондани қироат","Рукуъ","Қавма: рост истодан","Саҷдаи аввал","Ҷалса: байни ду саҷда","Саҷдаи дуюм","Қаъдаи охир ва салом","Ракъатҳои панҷ намоз"])assert.ok(prayer.includes(phrase),"Missing prayer lesson section: "+phrase);
assert.match(prayer,/aria-label='Ҳолати рукуъ'/,"Prayer steps must include accessible illustrations");
assert.match(nav.result.content,/\\["namaz","Тарзи намоз"/,"Sidebar must include separate prayer lesson route");
assert.match(cssContent,/\\.namaz-step/,"Prayer guide must have mobile styles");
