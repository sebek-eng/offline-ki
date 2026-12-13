// Offline-Cache für die App-Dateien. Bei jedem App-Update VERSION erhöhen.
const VERSION = 'ki-chat-v6';
const DATEIEN = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png',
  'wllama/index.js', 'wllama/wllama.wasm', 'wllama/compat.wasm'];

self.addEventListener('install', e => {
  // cache:'reload' = am Browser-HTTP-Cache vorbei, sonst landet nach Updates die alte Version im Offline-Cache
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('ki-chat-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (new URL(e.request.url).origin !== location.origin) return; // Modell-Download (Hugging Face) läuft direkt
  e.respondWith((async () => {
    const r = await caches.match(e.request, { ignoreSearch: true }) || await fetch(e.request);
    if (!r.ok) return r;
    // COOP/COEP → crossOriginIsolated → mehrere CPU-Threads fürs Modell
    const h = new Headers(r.headers);
    h.set('Cross-Origin-Embedder-Policy', 'require-corp');
    h.set('Cross-Origin-Opener-Policy', 'same-origin');
    return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
  })());
});
