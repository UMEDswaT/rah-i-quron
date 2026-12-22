/* Қироати устувори сураҳо: ҷараёни пурраи сура ва эҳтиётӣ оят-ба-оят. */
(function(){
  "use strict";
  const previousOpenSurah = openSurah;
  openSurah = function(id){
    previousOpenSurah(id);
    const detail = document.getElementById("surahContent");
    if(!detail) return;
    detail.querySelector("[data-surah-audio]")?.remove();

    const surahId = Number(id);
    if(!Number.isInteger(surahId) || surahId < 1 || surahId > 114) return;

    const section = document.createElement("section");
    section.className = "audio-panel";
    section.dataset.surahAudio = "true";
    const heading = document.createElement("h3");
    heading.textContent = "Қироати сура";
    const note = document.createElement("p");
    note.className = "source-credit";
    note.textContent = "Қироати шайх Мишорӣ Рошид Ал-Афосӣ. Барои шунидан интернет лозим аст.";
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "metadata";
    audio.playsInline = true;
    audio.setAttribute("aria-label", "Қироати сура");
    audio.style.width = "100%";
    const status = document.createElement("p");
    status.className = "audio-status notice";
    status.setAttribute("role", "status");
    status.textContent = "Пайвасти аудио санҷида мешавад…";

    let fallback = false;
    let playlist = [];
    let current = 0;
    const primaryUrl = "https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/" + surahId + ".mp3";
    audio.src = primaryUrl;

    audio.addEventListener("canplay", function(){
      status.textContent = fallback
        ? "Пахши эҳтиётии оят-ба-оят омода аст."
        : "Аудиои пурраи сура омода аст. Барои оғоз Play-ро пахш кунед.";
    });
    audio.addEventListener("playing", function(){
      status.textContent = fallback
        ? "Қироат идома дорад · ояти " + (current + 1) + " аз " + playlist.length
        : "Қироати сура идома дорад.";
    });
    audio.addEventListener("ended", function(){
      if(!fallback || current >= playlist.length - 1) return;
      current += 1;
      audio.src = playlist[current];
      audio.load();
      audio.play().catch(function(){
        status.textContent = "Ояти навбатӣ омода аст. Барои идома Play-ро пахш кунед.";
      });
    });
    audio.addEventListener("error", async function(){
      if(fallback){
        status.textContent = "Аудио аз сервер дастрас нашуд. Интернетро санҷед ё баъдтар такрор кунед.";
        return;
      }
      status.textContent = "Ҷараёни пурра дастрас нест; манбаи эҳтиётӣ санҷида мешавад…";
      try{
        const response = await (window.RQNetwork ? window.RQNetwork.fetchResponse("https://api.alquran.cloud/v1/surah/" + surahId + "/ar.alafasy", {
          headers: { "Accept": "application/json" },
          cache: "no-store", timeout: 14000, retries: 1
        }) : fetch("https://api.alquran.cloud/v1/surah/" + surahId + "/ar.alafasy", { headers: { "Accept": "application/json" }, cache: "no-store" }));
        if(!response.ok) throw new Error("HTTP " + response.status);
        const payload = await response.json();
        const ayahs = payload && payload.data && payload.data.ayahs;
        if(!Array.isArray(ayahs) || !ayahs.length || ayahs.some(x => typeof x.audio !== "string" || !x.audio.startsWith("https://"))) {
          throw new Error("Audio list is incomplete");
        }
        playlist = ayahs.map(x => x.audio);
        fallback = true;
        current = 0;
        audio.src = playlist[0];
        audio.load();
        status.textContent = "Пахши эҳтиётии оят-ба-оят омода мешавад. Play-ро пахш кунед.";
      }catch(error){
        status.textContent = "Қироат бор нашуд. Пайвасти интернет ё дастрасии сервери аудиоро санҷед.";
      }
    });

    const verses = detail.querySelector(".quran-verses");
    if(verses) verses.before(section);
    else detail.appendChild(section);
    section.append(heading, note, audio, status);
  };
})();