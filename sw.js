// 分分 offline copy. Written by scripts/postbuild.mjs, do not edit.
const VERSION = '5b289df67e', SHELL = 'fenfen-app-' + VERSION, FILES = ["./","./icon-180.png","./icon-192.png","./index-DgmoM9fj.js","./index-yPIB-akO.css","./manifest.webmanifest","./num-400.woff2","./num-700.woff2","./worker-C65wVdcy.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', (e) => { e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('fenfen-app-') && k !== SHELL) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener('message', (e) => { if (e.data === 'go') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  // The app itself always opens from the phone; a new version is fetched in the background and offered.
  if (r.mode === 'navigate') { e.respondWith(caches.open(SHELL).then((c) => c.match('./')).then((hit) => hit || fetch(r))); return; }
  e.respondWith(caches.open(SHELL).then((c) => c.match(r, { ignoreSearch: true })).then((hit) => hit || fetch(r)));
});
