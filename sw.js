// Wird von packe.py geschrieben
const VERSION = 'gewimmel-2-v2', FEST = 'gewimmel-2-fest-f4c6b7b5';
const DATEIEN = ["./", "stil.css?v2", "manifest.webmanifest", "js/altbestand.js?v2", "js/bau.js?v2", "js/bauregeln.js?v2", "js/daten.js?v2", "js/effekte.js?v2", "js/feld.js?v2", "js/formen.js?v2", "js/hallen.js?v2", "js/haupt.js?v2", "js/karte.js?v2", "js/kontext.js?v2", "js/landschaft.js?v2", "js/optik.js?v2", "js/regeln.js?v2", "js/stand.js?v2", "js/texte.js?v2", "js/tiere.js?v2", "js/ton.js?v2", "js/zeichen.js?v2", "ton/klaenge.mp3?v2", "ton/klaenge.json?v2"];
// Musik, Bibliothek, Bilder: werden nur neu geladen, wenn sich davon etwas ändert
const SCHWER = ["lib/three.module.min.js", "schrift.css", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512-maskable.png", "icons/icon-512.png", "ton/eisa.mp3", "ton/eisb.mp3", "ton/eisc.mp3", "ton/gartena.mp3", "ton/gartenb.mp3", "ton/gartenc.mp3", "ton/nachta.mp3", "ton/nachtb.mp3", "ton/nachtc.mp3", "ton/schlota.mp3", "ton/schlotb.mp3", "ton/schlotc.mp3", "ton/stube.mp3", "ton/tropena.mp3", "ton/tropenb.mp3", "ton/tropenc.mp3", "ton/wuestena.mp3", "ton/wuestenb.mp3", "ton/wuestenc.mp3"];
const neu = u => new Request(u, { cache: 'reload' });
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VERSION); await c.addAll(DATEIEN.map(neu)); await self.skipWaiting();
  const f = await caches.open(FEST); for (const u of SCHWER) if (!await f.match(u)) { try { const r = await fetch(neu(u)); if (r.ok) await f.put(u, r); } catch (x) {} }
})()));
// Teil 1 liegt unter teil1/ und hat eigene Speicher mit dem Anfang g1-
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => /^(gewimmel|mahlzeit)-/.test(n) && n !== VERSION && n !== FEST).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/teil1/')) return;
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => caches.open(VERSION).then(c => c.match('./'))));
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(a => { if (a.status === 200 && SCHWER.some(q => u.pathname.endsWith('/' + q))) { const k = a.clone(); caches.open(FEST).then(c => c.put(e.request, k)); } return a; })));
});
