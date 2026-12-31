import { Jagd, zufall } from '../js/sim.js'; import { Bot, lauf } from './bot.mjs';
import { leer, verbuche, kaufStatus, kaufe, naechstesZiel } from '../js/stand.js'; import { KAMMER_IDS, ORGAN_IDS, REVIERE } from '../js/daten.js';
const ks = (process.argv[2] || '0.3,0.6,0.95').split(',').map(Number), laut = process.argv[3] === 'v';
for (const k of ks) {
  const s = leer(), R = zufall(7 + k * 100 | 0); let zeit = 0, n = 0, idle = 0; const bosse = [], log = [];
  while (n < 160 && s.boss[4] === 0) {
    const J = new Jagd({ revier: s.revier, form: s.form, organe: s.organe, seed: R() * 1e9, neu: n === 0, kammern: s.kammern, wunden: s.wunden[s.revier], start: [0, .27, .52, .8][Math.min(s.kammern.horch, s.marken[s.revier], s.rekord[s.revier] >= REVIERE[s.revier].boss ? 2 : 0)] * REVIERE[s.revier].boss }); const l = lauf(J, new Bot(k, R)); n++; zeit += l.zeit + 12;
    const a = verbuche(s, l); s.uhr = Date.now() - (l.zeit + 15) * 1000; let n0 = 0; { const u = Date.now(); s.lager = Math.min(9e9, s.lager); n0 = 0; } const { einsammeln } = await import('../js/stand.js'); idle += einsammeln(s); const kauf = [];
    for (;;) { const z = naechstesZiel(s); if (!z || !z.frei) break; const w = [...ORGAN_IDS, ...KAMMER_IDS].filter(i => kaufStatus(s, i).frei); const i = w[R() * w.length | 0]; kaufe(s, i); kauf.push(i + (s.organe[i] || s.kammern[i])); }
    if (l.bossTot) bosse.push(`R${l.revier + 1}@Lauf${n}/${(zeit / 60).toFixed(0)}min(Boss ${l.bossZeit.toFixed(0)}s)`);
    if (laut) console.log(`${n} R${l.revier + 1} ${l.dist}m ${l.zeit.toFixed(0)}s bio${a.summe} K${l.ketteMax} Spr${l.sprungMax} ${l.grund || 'SIEG'} ${kauf.join(' ')}`);
  }
  console.log(`Können ${k}: ${n} Läufe, ${(zeit / 60).toFixed(0)} min, Organe ${ORGAN_IDS.map(i => s.organe[i]).join('')} Kammern ${KAMMER_IDS.map(i => s.kammern[i]).join('')} Bernstein ${s.bernstein} Brut-Ertrag ${idle|0} von ${s.gesamt|0}, Rekorde ${s.rekord}\n   ${bosse.join('  ')}`);
}
