#!/usr/bin/env python3
"""Setzt die Fassung in allen Adressen und schreibt sw.js neu. Aufruf: python3 packe.py 2"""
import re, sys, glob, hashlib, os
os.chdir(os.path.dirname(os.path.abspath(__file__))); n = sys.argv[1]; q = f'?v{n}'
for p in glob.glob('js/*.js'):
    s = open(p).read(); t = re.sub(r"(from '\./[a-z]+\.js)(\?v\d+)?'", rf"\1{q}'", s); t = re.sub(r"(ton/klaenge\.(?:mp3|json))(\?v\d+)?'", rf"\1{q}'", t)
    if t != s: open(p, 'w').write(t)
s = open('index.html').read(); s = re.sub(r'data-v="[^"]*"', f'data-v="2-v{n}"', s); s = re.sub(r'(stil\.css|js/haupt\.js)(\?v\d+)?"', rf'\1{q}"', s); open('index.html', 'w').write(s)
leicht = ['./', 'stil.css' + q, 'manifest.webmanifest'] + [p + q for p in sorted(glob.glob('js/*.js'))] + ['ton/klaenge.mp3' + q, 'ton/klaenge.json' + q]
schwer = ['lib/three.module.min.js', 'schrift.css'] + sorted(glob.glob('icons/*.png')) + sorted(p for p in glob.glob('ton/*.mp3') if 'klaenge' not in p)
h = hashlib.sha1(b''.join(open(p, 'rb').read() for p in schwer)).hexdigest()[:8]; j = lambda L: '[' + ', '.join(f'"{x}"' for x in L) + ']'
open('sw.js', 'w').write(f"""// Wird von packe.py geschrieben
const VERSION = 'gewimmel-2-v{n}', FEST = 'gewimmel-2-fest-{h}';
const DATEIEN = {j(leicht)};
// Musik, Bibliothek, Bilder: werden nur neu geladen, wenn sich davon etwas ändert
const SCHWER = {j(schwer)};
const neu = u => new Request(u, {{ cache: 'reload' }});
self.addEventListener('install', e => e.waitUntil((async () => {{
  const c = await caches.open(VERSION); await c.addAll(DATEIEN.map(neu)); await self.skipWaiting();
  const f = await caches.open(FEST); for (const u of SCHWER) if (!await f.match(u)) {{ try {{ const r = await fetch(neu(u)); if (r.ok) await f.put(u, r); }} catch (x) {{}} }}
}})()));
// Teil 1 liegt unter teil1/ und hat eigene Speicher mit dem Anfang g1-
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => /^(gewimmel|mahlzeit)-/.test(n) && n !== VERSION && n !== FEST).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {{
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/teil1/')) return;
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request, {{ cache: 'no-cache' }}).catch(() => caches.open(VERSION).then(c => c.match('./'))));
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(a => {{ if (a.status === 200 && SCHWER.some(q => u.pathname.endsWith('/' + q))) {{ const k = a.clone(); caches.open(FEST).then(c => c.put(e.request, k)); }} return a; }})));
}});
""")
print('Fassung', n, len(leicht), 'leicht', len(schwer), 'schwer')
