// Ganze Kampagne mit Testspielern: node test/kampagne.mjs 0,0.4,0.8 [v]
import * as St from '../js/stand.js'; import { REVIERE, KAMMERN, TEILE, TIERE } from '../js/daten.js'; import { tag } from './tag.mjs';
globalThis.localStorage ??= { getItem: () => null, setItem() {} };
export function kampagne(k, seed = 1, v = 0, max = 140) {
  const s = St.leer(); let min = 0, uhr = s.uhr, n = 0; const mark = [];
  while (n++ < max && s.boss.some(b => !b)) {
    // Bau: kaufen, anbauen
    St.einsammeln(s); for (let i = 0; i < 40; i++) { const best = { sicheln: 3, keulen: 3, saeure: 2, gift: 3, blitz: 4, zangen: 2, angel: 3 }; for (const sl of ['arme', 'leib', 'kopf', 'ruecken', 'beine']) { const L = Object.keys(s.teile).filter(t => TEILE[t].slot === sl).sort((a, b) => (best[b] || 1) + s.teile[b] - (best[a] || 1) - s.teile[a]); if (L[0] && s.an[sl] !== L[0]) St.baueAn(s, L[0]); } for (const sl in s.an) if (St.teilStatus(s, s.an[sl]).frei) St.staerke(s, s.an[sl]); const z = Object.keys(KAMMERN).map(id => St.kammerStatus(s, id)).filter(q => !q.fertig && !q.zu).map(q => ({ ...q, w: q.preis / ({ brut: 2.2, mutation: 1.8, kaste: 1.8, pilz: 1.3, schleuse: 1.6, puppen: 2.0, lager: 0.8, leucht: 0.9 })[q.id] })).sort((a, b) => a.w - b.w)[0]; if (!z || !St.graben(s, z.id)) break; }
    { const F = St.freieEinheiten(s), w = ['soldatin', 'schuetzin', 'traegerin', 'tuerhueterin', 'sprengerin', 'fliegerin', 'arbeiterin'].filter(u => F.includes(u)); const n5 = ['soldatin', 'schuetzin', 'traegerin', 'soldatin', 'tuerhueterin'].map((u, i) => F.includes(u) ? u : w[i % w.length]); if (F.includes('sprengerin')) n5[3] = 'sprengerin'; s.trupps = F.length > 1 ? n5 : s.trupps; }
    // Revier: das stärkste passende ohne Bosssieg, sonst das letzte offene
    const V = St.volk(s), o = [0, 1, 2, 3, 4, 5].filter(r => St.offen(s, r)), of = o.filter(r => !s.boss[r]).sort((a, b) => St.EMPFOHLEN[a][0] - St.EMPFOHLEN[b][0]); const r = of.find(q => V >= St.EMPFOHLEN[q][0]) ?? of[0] ?? o[o.length - 1];
    const S = tag(r, St.paket(s, r), k, seed * 1000 + n), e = S.ergebnis(), a = St.verbuche(s, e); { const V2 = ['biss', 'platz', 'zucker', 'kette', 'nachschub', 'ueber', 'riesin'], L2 = a.heute, b = V2.find(q => L2.includes(q)) || L2[0]; while (St.erbOffen(s) > 0 && b) St.insErbgut(s, b); if (b) St.nimmMit(s, b); const E = St.endformen(s); if (E.length) St.setzeErbe(s, E[0]); } min += S.t / 60 + 0.7; s.uhr -= 0; uhr += (S.t + 40) * 1000; { const J = Date.now(); s.uhr = J - (S.t + 40) * 1000; }
    if (v) console.log(String(s.tag).padStart(3), min.toFixed(0).padStart(4) + 'min', REVIERE[r].id.padEnd(9), e.grund.padEnd(8), 'V' + V, 'K' + s.kammern.kaste, 'N' + e.nahrung, 'M' + e.mutagen, 't' + e.tote, e.nacht ? (e.nacht.ueberlebt ? 'Nacht+' : 'Nacht-') + e.nacht.nahrung + '/' + e.nacht.mutagen + '/' + e.nacht.glanz : '', 'G' + s.glanz, 'E' + St.endformen(s).length, 'S' + S.schubNr, 'B' + e.bossRest.toFixed(2), a.boss ? '*** ' + a.boss : '', a.funde.join(), a.teile.join());
    if (a.boss) mark.push(`${a.boss}@${s.tag}/${min.toFixed(0)}`);
  }
  return { tage: s.tag, min, mark, s };
}
if (process.argv[1].endsWith('kampagne.mjs')) for (const k of (process.argv[2] || '0.4').split(',').map(Number)) { const q = kampagne(k, 1, process.argv[3]); console.log(`k=${k}: ${q.tage} Tage, ${q.min.toFixed(0)} min, ${q.mark.join(' ')} · ${St.fortschritt(q.s)} %`); }
