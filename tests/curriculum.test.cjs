"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const sandbox = {
  window: {},
  document: {
    querySelector: () => null,
    getElementById: () => null,
    addEventListener: () => {}
  },
  localStorage: { getItem: () => "[]", setItem: () => {} }
};

const root = process.cwd();
const quranSource = fs.readFileSync(root + "/surahs-data.js", "utf8");
vm.runInNewContext(quranSource, sandbox, { filename: "surahs-data.js" });

let curriculumSource = fs.readFileSync(root + "/curriculum.js", "utf8");
const marker = "function openLetterResource(letter){";
assert.ok(curriculumSource.includes(marker), "Curriculum test hook marker exists");
curriculumSource = curriculumSource.replace(
  marker,
  "globalThis.__RQ_TEST_DATA = { lessons, alphabet, letterAudio, letterResources };\n" + marker
);
vm.runInNewContext(curriculumSource, sandbox, { filename: "curriculum.js" });

const { lessons, alphabet, letterAudio, letterResources } = sandbox.__RQ_TEST_DATA;
const surahs = sandbox.window.QURAN_SHORT_SURAHS;

assert.equal(lessons.length, 18, "There must be 18 lessons");
assert.equal(surahs.length, 114, "Quran data must contain 114 surahs");
assert.equal(surahs.reduce((sum, s) => sum + s.ayahs.length, 0), 6236, "Quran data must contain 6,236 ayahs");

for (const [i, lesson] of lessons.entries()) {
  assert.ok(lesson.t && lesson.p && lesson.tip && lesson.q, `Lesson ${i + 1} has required text`);
  assert.ok(Array.isArray(lesson.o) && lesson.o.length >= 2, `Lesson ${i + 1} has answer options`);
  assert.ok(Number.isInteger(lesson.c) && lesson.c >= 0 && lesson.c < lesson.o.length, `Lesson ${i + 1} has a valid answer index`);
  assert.equal(new Set(lesson.o).size, lesson.o.length, `Lesson ${i + 1} has no duplicate options`);
  assert.ok(Array.isArray(lesson.ref) && lesson.ref.length === 5, `Lesson ${i + 1} has a complete Quran reference`);

  const [surahId, ayahId, globalId, sample] = lesson.ref;
  const surah = surahs[surahId - 1];
  assert.ok(surah && surah.id === surahId, `Lesson ${i + 1} references an existing surah`);
  assert.ok(Number.isInteger(ayahId) && ayahId >= 1 && ayahId <= surah.ayahs.length, `Lesson ${i + 1} references an existing ayah`);
  const expectedGlobal = surahs.slice(0, surahId - 1).reduce((sum, s) => sum + s.ayahs.length, 0) + ayahId;
  assert.equal(globalId, expectedGlobal, `Lesson ${i + 1} has the correct global audio index`);

  const normalize = value => value.replace(/ٰ/g, "ا").normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[ءٱأإآ]/g, "ا").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
    .replace(/ى/g, "ي")
    .replace(/[^ء-ي]/g, "");
  const normalizedAyah = normalize(surah.ayahs[ayahId - 1]);
  const sampleWords = sample.trim().split(/\s+/).map(normalize).filter(Boolean);
  assert.ok(sampleWords.length >= 2, `Lesson ${i + 1} sample has readable Arabic text`);
  assert.ok(normalizedAyah.includes(sampleWords[0]) && normalizedAyah.includes(sampleWords[sampleWords.length - 1]),
    `Lesson ${i + 1} sample opening and closing words belong to its cited Quran ayah`);
  if (i === 16) {
    assert.ok(normalizedAyah.includes(normalize(lesson.a)),
      "Short-surah practice text must match the ayah used by its audio");
  }
}

const letters = alphabet.map(([letter]) => letter);
assert.equal(letters.length, 28, "Alphabet must contain 28 letters");
assert.equal(new Set(letters).size, 28, "Alphabet must not contain duplicate letters");
const covered = new Set([...Object.keys(letterAudio), ...Object.keys(letterResources)]);
assert.deepEqual([...covered].sort(), [...letters].sort(), "Every alphabet letter must have audio or a makhraj resource");
assert.equal(Object.keys(letterAudio).length, 24, "24 letters must have direct audio mappings");
assert.equal(Object.keys(letterResources).length, 4, "Four letters must have fallback makhraj resources");
for (const [letter, url] of Object.entries(letterAudio)) {
  assert.ok(url.startsWith("https://"), `Audio for ${letter} must use HTTPS`);
}
for (const [letter, url] of Object.entries(letterResources)) {
  assert.ok(url.startsWith("https://"), `Resource for ${letter} must use HTTPS`);
}

console.log("Curriculum tests passed: 18 lessons, quizzes, Quran references, ayah text, and all 28 letters.");
