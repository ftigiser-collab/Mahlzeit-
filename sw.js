// Bei jeder Änderung VERSION hochzählen
const VERSION = 'gewimmel-v3';
const DATEIEN = ["./", "stil.css", "schrift.css", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512-maskable.png", "icons/icon-512.png", "js/bau.js", "js/daten.js", "js/feld.js", "js/formen.js", "js/geschichte.js", "js/haupt.js", "js/optik.js", "js/sim.js", "js/stand.js", "js/tiere.js", "js/ton.js", "js/welt.js", "js/zeichen.js", "lib/three.module.min.js", "ton/gartena.mp3", "ton/gartenb.mp3", "ton/gartenc.mp3", "ton/klaenge.json", "ton/klaenge.mp3", "ton/mondfluta.mp3", "ton/mondflutb.mp3", "ton/mondflutc.mp3", "ton/nachta.mp3", "ton/nachtb.mp3", "ton/nachtc.mp3", "ton/schlota.mp3", "ton/schlotb.mp3", "ton/schlotc.mp3", "ton/stube.mp3", "ton/tiefa.mp3", "ton/tiefb.mp3", "ton/tiefc.mp3"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => /^(gewimmel|mahlzeit)-/.test(n) && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(VERSION).then(c => c.put('./', k)); return r; }).catch(() => caches.match('./')));
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
