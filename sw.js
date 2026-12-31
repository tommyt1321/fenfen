// 分分 offline copy. Written by scripts/postbuild.mjs, do not edit.
const VERSION = 'c8ad14ad9e', SHELL = 'fenfen-app-' + VERSION, FILES = ["./","./icon-180.png","./icon-192.png","./index-Tiwu6t2J.css","./index-a7U9GWbJ.js","./manifest.webmanifest","./num-400.woff2","./num-700.woff2","./worker-C65wVdcy.js"];
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const got = await Promise.all(FILES.map((f) => fetch(new Request(f, { cache: 'reload' })))); if (got.some((r) => !r.ok)) throw new Error('not all files are there yet');
    // Right after an update a web host can still hand out the previous page for a moment. Mixing it with new files would
    // open to nothing, so the copy on the phone stays as it is until page and files belong together; the next visit tries again.
    const page = await got[0].clone().text(); if (!FILES.filter((f) => /^\.\/index-/.test(f)).every((f) => page.includes(f.slice(2)))) throw new Error('page and files do not match yet');
    const c = await caches.open(SHELL); await Promise.all(FILES.map((f, i) => c.put(f, got[i])));
  })());
});
self.addEventListener('activate', (e) => { e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('fenfen-app-') && k !== SHELL) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener('message', (e) => { if (e.data === 'go') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  // The app itself always opens from the phone; a new version is fetched in the background and offered.
  if (r.mode === 'navigate') { e.respondWith(caches.open(SHELL).then((c) => c.match('./')).then((hit) => hit || fetch(r))); return; }
  e.respondWith(caches.open(SHELL).then((c) => c.match(r, { ignoreSearch: true })).then((hit) => hit || fetch(r)));
});
