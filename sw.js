// Bei jeder Änderung VERSION hochzählen
const VERSION = 'mahlzeit-v2';
const DATEIEN = ["./", "stil.css", "schrift.css", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512-maskable.png", "icons/icon-512.png", "js/akten.js", "js/ansicht.js", "js/daten.js", "js/geschichte.js", "js/haupt.js", "js/mini.js", "js/modelle.js", "js/nest.js", "js/partikel.js", "js/sim.js", "js/stand.js", "js/ton.js", "js/welt.js", "js/wurm.js", "lib/three.module.min.js", "ton/bau.mp3", "ton/eisa.mp3", "ton/eisb.mp3", "ton/eisc.mp3", "ton/gesang.mp3", "ton/gluta.mp3", "ton/glutb.mp3", "ton/glutc.mp3", "ton/klaenge.json", "ton/klaenge.mp3", "ton/neona.mp3", "ton/neonb.mp3", "ton/neonc.mp3", "ton/oeda.mp3", "ton/oedb.mp3", "ton/oedc.mp3", "ton/schmiedea.mp3", "ton/schmiedeb.mp3", "ton/schmiedec.mp3"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('mahlzeit-') && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(VERSION).then(c => c.put('./', k)); return r; }).catch(() => caches.match('./')));
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
