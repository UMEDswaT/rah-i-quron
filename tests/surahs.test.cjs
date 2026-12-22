"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const sandbox = { window: {} };
vm.runInNewContext(
  fs.readFileSync("surahs-data.js", "utf8"),
  sandbox,
  { filename: "surahs-data.js" }
);

const surahs = sandbox.window.QURAN_SHORT_SURAHS;
assert.ok(Array.isArray(surahs), "Quran data must be an array");
assert.equal(surahs.length, 114, "There must be exactly 114 surahs");
assert.deepEqual(
  Array.from(surahs, surah => surah.id),
  Array.from({ length: 114 }, (_, index) => index + 1),
  "Surah IDs must be continuous and ordered from 1 to 114"
);
assert.equal(
  surahs.reduce((total, surah) => total + surah.ayahs.length, 0),
  6236,
  "The Quran data must contain exactly 6,236 ayahs"
);

const names = new Set();
for (const surah of surahs) {
  assert.ok(typeof surah.tg === "string" && surah.tg.trim(), `Surah ${surah.id} needs a Tajik name`);
  assert.ok(typeof surah.name === "string" && surah.name.trim(), `Surah ${surah.id} needs an Arabic/transliterated name`);
  assert.ok(typeof surah.arabic === "string" && surah.arabic.trim(), `Surah ${surah.id} needs its Arabic heading`);
  assert.ok(Array.isArray(surah.ayahs) && surah.ayahs.length > 0, `Surah ${surah.id} must contain ayahs`);
  assert.ok(!names.has(surah.tg), `Tajik surah name must be unique: ${surah.tg}`);
  names.add(surah.tg);
  for (const [index, ayah] of surah.ayahs.entries()) {
    assert.ok(typeof ayah === "string" && ayah.trim(), `Surah ${surah.id}, ayah ${index + 1} must not be empty`);
    assert.match(ayah, /[\u0600-\u06FF]/, `Surah ${surah.id}, ayah ${index + 1} must contain Arabic text`);
  }
}

const app = fs.readFileSync("app.js", "utf8");
const audio = fs.readFileSync("audio.js", "utf8");
assert.match(app, /function drawSurahList\(query=""/, "Surah list and search must be implemented");
assert.match(app, /function openSurah\(id\)/, "Opening a surah must be implemented");
assert.match(app, /data-surah-open/, "Surah list items must have an open action");
assert.match(app, /data-save-surah/, "Surah bookmarking must be implemented");
assert.match(app, /data-mark-surah-read/, "Surah reading progress must be implemented");
assert.match(app, /translation:\"\+surahId/, "Translation cache must be keyed by surah");
assert.match(app, /verses\.length!==surah\.ayahs\.length/, "Translation must be checked against the Arabic ayah count");
assert.match(audio, /audio-surah\/128\/ar\.alafasy\//, "Full-surah recitation source must be configured");
assert.match(audio, /api\.alquran\.cloud\/v1\/surah\//, "Ayah-by-ayah audio fallback must be configured");

console.log("Surah tests passed: 114 ordered surahs, 6,236 non-empty Arabic ayahs, search, bookmarks, progress, translation safeguards, and audio fallback wiring.");
