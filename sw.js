// Selalu ambil halaman terbaru; salinan cache hanya dipakai saat offline
const CACHE = "report-card-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(e.request.url, { cache: "no-cache" });
      if (res.ok) await cache.put("./", res.clone());
      return res;
    } catch (err) {
      return (await cache.match("./")) || Response.error();
    }
  })());
});
