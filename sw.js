// 새 버전이 있으면 받고, 인터넷이 없으면 저장해둔 파일로 연다
const BOX = "hypervision98-16";
const FILES = ["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(BOX).then(c => c.addAll(FILES.map(f => new Request(f, {cache:"reload"})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("hypervision98-") && n !== BOX).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request, {cache:"no-cache"}).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(BOX).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch:true}).then(r => r || Response.error())));
});
