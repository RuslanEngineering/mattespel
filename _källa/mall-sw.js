// Offline-stöd: sparar spelen i telefonen så att de fungerar utan internet.
// Den här filen skapas av _källa/bygg.ps1 – ändra i _källa/mall-sw.js i stället.
const CACHE = "mattespel-@@VERSION@@";
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./ikoner/ikon-180.png",
  "./ikoner/ikon-192.png",
  "./ikoner/ikon-512.png",
@@FILER@@
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Nätet först (så att ändringar syns direkt), sparad kopia om man är offline.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
