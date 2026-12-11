// Service worker do Jarvis: deixa o site abrir sem internet e guarda as bibliotecas das CDNs.
// O próprio Jarvis vem sempre da rede primeiro (para as atualizações chegarem) e do cache quando não há internet.
const CACHE = "jarvis-v1";
const CACHE_CDN = "jarvis-cdn-v1";
const ARQUIVOS = ["./", "./index.html", "./manifest.webmanifest", "./icone-192.png", "./icone-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((chaves) => Promise.all(chaves.filter((k) => k !== CACHE && k !== CACHE_CDN).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(e.request)
        .then((r) => { const copia = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); return r; })
        .catch(() => caches.match(e.request).then((r) => r || caches.match("./index.html")))
    );
    return;
  }
  // arquivos com versão fixa nas CDNs (Three.js, motor da voz): do cache quando já baixados
  if ((url.hostname === "cdn.jsdelivr.net" || url.hostname === "cdnjs.cloudflare.com") && !url.search) {
    e.respondWith(caches.open(CACHE_CDN).then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((res) => { if (res.ok) c.put(e.request, res.clone()); return res; }))));
  }
});
