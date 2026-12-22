const CACHE = "rahi-quron-v54";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./memorization-data.js",
  "./memorization.js",
  "./curriculum.js",
  "./network.js",
  "./features.js",
  "./prayer.js",
  "./audio.js",
  "./navigation.js",
  "./hadiths.js",
  "./prayer-times.json",
  "./logo.svg",
  "./icon.svg",
  "./surahs-data.js",
  "./manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("rahi-quron-") && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // API calls, Quran audio and other external services must go directly to the network.
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.match("./index.html")));
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => caches.match(request));
    })
  );
});
