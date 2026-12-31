// Die Fassung steht auch in den Adressen der Skripte (?v31); packe.py setzt beides
const VERSION = 'gewimmel-v31', FEST = 'gewimmel-fest-4c9603e9';
const DATEIEN = ["./", "stil.css?v31", "manifest.webmanifest", "js/bau.js?v31", "js/daten.js?v31", "js/feld.js?v31", "js/formen.js?v31", "js/geschichte.js?v31", "js/haupt.js?v31", "js/optik.js?v31", "js/sim.js?v31", "js/stand.js?v31", "js/tiere.js?v31", "js/ton.js?v31", "js/welt.js?v31", "js/zeichen.js?v31", "ton/klaenge.mp3?v31", "ton/klaenge.json?v31"];
// Musik, Bibliothek, Bilder: werden nur neu geladen, wenn sich davon etwas ändert
const SCHWER = ["lib/three.module.min.js", "ton/gartena.mp3", "ton/gartenb.mp3", "ton/gartenc.mp3", "ton/mondfluta.mp3", "ton/mondflutb.mp3", "ton/mondflutc.mp3", "ton/nachta.mp3", "ton/nachtb.mp3", "ton/nachtc.mp3", "ton/schlota.mp3", "ton/schlotb.mp3", "ton/schlotc.mp3", "ton/stube.mp3", "ton/tiefa.mp3", "ton/tiefb.mp3", "ton/tiefc.mp3", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512-maskable.png", "icons/icon-512.png", "schrift.css"];
const neu = u => new Request(u, { cache: 'reload' });
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VERSION); await c.addAll(DATEIEN.map(neu)); await self.skipWaiting();
  const f = await caches.open(FEST); for (const u of SCHWER) if (!await f.match(u)) { try { const r = await fetch(neu(u)); if (r.ok) await f.put(u, r); } catch (x) {} }
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => /^(gewimmel|mahlzeit)-/.test(n) && n !== VERSION && n !== FEST).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => caches.match('./')));
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(a => { const u = new URL(e.request.url).pathname; if (a.status === 200 && SCHWER.some(q => u.endsWith('/' + q))) { const k = a.clone(); caches.open(FEST).then(c => c.put(e.request, k)); } return a; })));
});
