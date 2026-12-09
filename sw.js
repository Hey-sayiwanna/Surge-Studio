const CACHE_NAME = "surge-studio-v10";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json?v=10",
  "./favicon.ico?v=10",
  "./apple-touch-icon.png?v=10",
  "./apple-touch-icon-180x180.png?v=10",
  "./apple-touch-icon-precomposed.png?v=10",
  "./icon-192.png?v=10",
  "./icon-512.png?v=10",
  "./icon-maskable-512.png?v=10",
  "./og-cover-v10.png?v=10",
  "./icons/surge.png",
  "./icons/apple.png",
  "./icons/instagram.png",
  "./icons/claude.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req.url, { cache: "no-cache" })
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const net = fetch(req).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
  }
});
