// Bei jeder Änderung VERSION hochzählen
const VERSION = 'mahlzeit-v1';
const DATEIEN = ["./", "stil.css", "schrift.css", "manifest.webmanifest", "lib/three.module.min.js", "js/akten.js", "js/ansicht.js", "js/daten.js", "js/geschichte.js", "js/haupt.js", "js/mini.js", "js/modelle.js", "js/nest.js", "js/partikel.js", "js/sim.js", "js/stand.js", "js/ton.js", "js/welt.js", "js/wurm.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512-maskable.png", "icons/icon-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('mahlzeit-') && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(VERSION).then(c => c.put('./', k)); return r; }).catch(() => caches.match('./')));
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
