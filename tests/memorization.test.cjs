"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
const sandbox={window:{}};vm.runInNewContext(fs.readFileSync("surahs-data.js","utf8"),sandbox);
vm.runInNewContext(fs.readFileSync("memorization-data.js","utf8"),sandbox);
const data=sandbox.window.QURAN_MEMORIZATION,surahs=sandbox.window.QURAN_SHORT_SURAHS;
assert.equal(data.length,10,"Ten memorization surahs must be available");
assert.deepEqual(Array.from(data,x=>x.id),[1,105,106,107,108,109,110,112,113,114]);
for(const item of data){const s=surahs.find(x=>x.id===item.id);assert.ok(s);assert.equal(item.ayahs.length,s.ayahs.length,"Tajik transcription must match Arabic ayah count for surah "+item.id);for(const line of item.ayahs){assert.ok(typeof line==="string"&&line.trim());assert.match(line,/[А-Яа-яҒғӢӣҚқӮӯҲҳҶҷӢӣ]/,"Transcription must use Tajik Cyrillic");}}
const app=fs.readFileSync("memorization.js","utf8"),nav=fs.readFileSync("navigation.js","utf8");
assert.match(app,/data-memorize-open/);assert.match(app,/data-toggle-transcription/);assert.match(app,/data-memorize-done/);assert.match(app,/audio-surah\/128\/ar\.alafasy/);assert.match(app,/api\.alquran\.cloud\/v1\/surah\//,"Memorization audio must have an ayah-by-ayah fallback");assert.match(app,/audioStatus/,"Memorization audio must report playback status");assert.match(app,/catch\(_\)\{return null\}/,"Failed local progress storage must not be reported as saved");assert.match(app,/Захира нашуд/,"The user must be notified when progress cannot be saved");assert.match(nav,/"memorize"/);
assert.match(app,/quran\.com\/al-fil/,"Al-Fil source link must be available");assert.match(app,/quran\.com\/quraysh/,"Quraysh source link must be available");
assert.equal(data.find(x=>x.id===105).ayahs.length,5,"Surah Al-Fil must have five ayahs");assert.equal(data.find(x=>x.id===106).ayahs.length,4,"Surah Quraysh must have four ayahs");
assert.equal(data.find(x=>x.id===107).ayahs.length,7,"Surah Al-Maun must have seven ayahs");assert.equal(data.find(x=>x.id===109).ayahs.length,6,"Surah Al-Kafirun must have six ayahs");assert.equal(data.find(x=>x.id===110).ayahs.length,3,"Surah An-Nasr must have three ayahs");assert.match(data.find(x=>x.id===107).ayahs[0],/Бисмиллаҳир-раҳмонир-раҳим/);console.log("Memorization tests passed: ten surahs, Arabic/Tajik ayah counts, Tajik Cyrillic, audio, reveal/hide, and progress controls.");
