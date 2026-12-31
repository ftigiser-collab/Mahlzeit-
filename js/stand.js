// MAHLZEIT – Spielstand, Käufe, Belohnungen
import { KAMMERN, KAMMER_IDS, PLAETZE, FASST, JE_TIER, FORMEN, ORGANE, ORGAN_IDS, REVIERE, VERMERKE, MARKEN_LOHN, STUFE_AB } from './daten.js';
const KEY = 'mahlzeit.v1';
export const leer = () => ({ v: 1, bio: 0, gesamt: 0, form: 0, organe: { maul: 1, muskel: 1, panzer: 1, schwanz: 1, druese: 1, sinn: 1 }, kammern: { brut: 0, vorrat: 0, naehr: 0, schwarm: 0, horch: 0, gaer: 0 }, bernstein: 0, wunden: [[], [], [], [], []], lager: 0, uhr: Date.now(), gelesen: {}, intro: 0, abMarke: 0, rekord: [0, 0, 0, 0, 0], endlos: [0, 0, 0, 0, 0], boss: [0, 0, 0, 0, 0], marken: [0, 0, 0, 0, 0], vermerke: [0, 0, 0, 0, 0], karte: {}, laeufe: 0, akte: 40 + (Math.random() * 50 | 0), revier: 0, ziel: null, ton: 1, musik: 1, ruettel: 1, tipps: 0, ende: 0 });
export function laden() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) { const l = leer(); return { ...l, ...s, organe: { ...l.organe, ...s.organe }, kammern: { ...l.kammern, ...s.kammern } }; } } catch (e) {} return leer(); }
export function sichern(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

const istKammer = id => id in KAMMERN;
export function kaufStatus(s, id) {
  const K = istKammer(id), st = (K ? s.kammern[id] : s.organe[id]) + 1, L = K ? KAMMERN[id].stufen : ORGANE[id].stufen; if (st > L.length) return { id, fertig: true };
  const T = L[st - 1], ab = K ? T.ab : STUFE_AB[st - 1];
  return { id, kammer: K, stufe: st, preis: T.preis, name: K ? (st > 1 ? KAMMERN[id].name + ' ' + ['', '', 'II', 'III', 'IV', 'V'][st] : KAMMERN[id].name) : T.name, gesperrt: s.form < ab ? ab : null, geld: s.bio >= T.preis, frei: s.form >= ab && s.bio >= T.preis };
}
export function kaufe(s, id) { const k = kaufStatus(s, id); if (!k.frei) return false; if (k.kammer) { ernte(s); s.kammern[id]++; } else s.organe[id]++; s.bio -= k.preis; if (s.ziel === id) s.ziel = null; return true; }
// nächstes Ziel: selbst gewählt, sonst das günstigste erreichbare
export function naechstesZiel(s) {
  const alle = [...ORGAN_IDS, ...KAMMER_IDS].map(id => kaufStatus(s, id)).filter(k => !k.fertig && k.gesperrt === null);
  return alle.find(k => k.id === s.ziel) || alle.sort((a, b) => a.preis - b.preis)[0] || null;
}
// ---------- Bau: Brut jagt allein ----------
export const brutZahl = s => Math.min(PLAETZE[s.kammern.brut], s.bernstein), fasst = s => FASST[s.kammern.vorrat], retter = s => s.boss.filter(b => b > 0).length;
export const jeMinute = s => brutZahl(s) * JE_TIER * 1.5 ** retter(s);
export function ernte(s, jetzt = Date.now()) { const m = Math.max(0, Math.min(60 * 24 * 7, (jetzt - s.uhr) / 60000)); s.uhr = jetzt; s.lager = Math.max(Math.min(s.lager, fasst(s)), Math.min(fasst(s), s.lager + m * jeMinute(s))); return s.lager; }
export function einsammeln(s) { ernte(s); const n = Math.floor(s.lager); s.lager -= n; s.bio += n; s.gesamt += n; sichern(s); return n; }
export const startMarke = (s, r) => Math.min(s.abMarke, s.kammern.horch, s.marken[r]);
export const vermerkZahl = s => s.vermerke.reduce((n, b) => n + [0, 1, 2, 3].filter(i => b >> i & 1).length, 0);
export const markenLohn = (r, i) => Math.round(MARKEN_LOHN[r] * [1, 1.5, 2.2][i]);

export function verbuche(s, l) {
  const r = l.revier, aus = { bio: l.bio, posten: [], rekordAlt: l.endlos ? s.endlos[r] : s.rekord[r], neuKarte: [], haeutung: null, sieg: false };
  s.laeufe++; s.akte++; ernte(s); s.bernstein += l.bernstein || 0; aus.brut = brutZahl(s);
  const R = REVIERE[r];
  for (const k in R.beute) if (l.gefressen['_' + k]) { const id = R.id + '.' + k; if (!s.karte[id]) aus.neuKarte.push(R.beute[k].name); s.karte[id] = (s.karte[id] || 0) + l.gefressen['_' + k]; }
  if (l.endlos) { if (l.dist > s.endlos[r]) { s.endlos[r] = l.dist; aus.rekord = true; } }
  else {
    const d = Math.min(l.dist, R.boss); if (d > s.rekord[r]) { s.rekord[r] = d; aus.rekord = true; }
    [0.27, 0.52, 0.8].forEach((f, i) => { if (l.dist >= R.boss * f && s.marken[r] <= i) { s.marken[r] = i + 1; aus.schrift = r * 4 + i; aus.posten.push({ text: `Marke ${Math.round(R.boss * f)} m erreicht`, bio: markenLohn(r, i) }); } });
  }
  if (!l.endlos) s.wunden[r] = l.bossTot ? [] : l.wunden || s.wunden[r];
  VERMERKE[r].forEach((v, i) => { if (!(s.vermerke[r] >> i & 1) && v.wert(l) >= v.ziel) { s.vermerke[r] |= 1 << i; aus.posten.push({ text: v.text, bio: v.lohn, stern: true }); } });
  if (l.bossTot && !l.endlos) { s.boss[r]++; if (s.boss[r] === 1) { aus.schrift = r * 4 + 3; aus.geschwister = r; if (s.form < FORMEN.length - 1 && s.form === r) { aus.haeutung = [s.form, s.form + 1]; s.form++; } if (r === REVIERE.length - 1) { aus.sieg = true; } else s.revier = r + 1; } }
  const summe = l.bio + aus.posten.reduce((a, p) => a + p.bio, 0); aus.summe = summe; s.bio += summe; s.gesamt += summe; sichern(s); return aus;
}
export const offen = (s, r) => r === 0 || s.boss[r - 1] > 0;
