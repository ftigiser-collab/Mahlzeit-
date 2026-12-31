// GEWIMMEL – Spielstand, Käufe, Produktion, Abrechnung
import { KAMMERN, KAMMER_IDS, VOLK, PILZ, LEUCHT, LAGER, TEILE, TEIL_IDS, TEILPREIS, SLOTS, REVIERE, FUNDE, TIERE, FREI_AB, LAUNEN, AUFTRAEGE, FUSIONEN, FUSION_IDS, FLUT, ENDGLANZ, SCHUEBE } from './daten.js?v31';
const KEY = 'gewimmel.v1';
export const leer = () => ({ v: 1, neustart: 0, nahrung: 0, mutagen: 0, gesamt: 0, kammern: Object.fromEntries(KAMMER_IDS.map(k => [k, 0])), teile: {}, an: {}, funde: {}, boss: [0, 0, 0, 0, 0, 0], bossRest: [1, 1, 1, 1, 1, 1], marken: [0, 0, 0, 0, 0, 0], best: [0, 0, 0, 0, 0, 0], tage: [0, 0, 0, 0, 0, 0], kills: {}, tag: 0, uhr: Date.now(), vorrat: 0, leucht: 0, revier: 0, gelesen: {}, zeitung: [], trupps: ['arbeiterin', 'arbeiterin', 'arbeiterin', 'arbeiterin', 'arbeiterin'], flut: [0, 0, 0, 0, 0, 0], flutMax: [0, 0, 0, 0, 0, 0], fusionen: {}, mutanten: {}, ereignisse: {}, auftraege: 0, glanz: 0, erbgut: {}, mit: null, erbe: null, naechte: 0, naechteGut: 0, verwandelt: 0, intro: 0, ende: 0, neu: {}, tipp: {}, ton: 0.9, musik: 0.8, grafik: 0, wackeln: 1, ruettel: 1, zahlen: { tote: 0, zeit: 0, schuebe: 0, getragen: 0, mutiert: 0, gesprengt: 0 } });
export const angleichen = q => { const l = leer(), a = { ...l, ...q }; for (const k in l) if (l[k] && typeof l[k] === 'object' && !Array.isArray(l[k])) a[k] = { ...l[k], ...q[k] }; return a; };
export function laden() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return angleichen(s); } catch (e) {} return leer(); }
export function sichern(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} wolkeSchreiben(s); }
let wolke = null, wT = 0; const weiter = (a, b) => (a.neustart || 0) !== (b.neustart || 0) ? (a.neustart || 0) > (b.neustart || 0) && (a.gesamt > 0 || b.gesamt === 0) : (a.gesamt || 0) > (b.gesamt || 0) + 0.5;
export async function wolkeStart(s, uebernimm) {
  try { const c = window.claude; if (!c?.use) return; const [db, user] = await Promise.all([c.use('db'), c.use('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return; const doc = db.doc('data/users/' + id + '/stand'), snap = await doc.get(); if (snap.exists) { const q = JSON.parse(snap.data().stand); if (q && q.v === 1 && (s.tag === 0 ? q.tag > 0 : weiter(q, s))) uebernimm(q); } else if (snap.metadata?.fromCache) return; wolke = doc; wolkeSchreiben(s); } catch (e) {}
}
function wolkeSchreiben(s) { if (!wolke) return; clearTimeout(wT); wT = setTimeout(() => { wolke.set({ stand: JSON.stringify(s), zeit: Date.now() }).catch(() => {}); }, 2500); }

// ---------- Werte ----------
export const boni = s => { const b = {}; for (const r in FUNDE) for (const f of FUNDE[r]) if (s.funde[f.id]) b[f.b[0]] = (b[f.b[0]] || 0) + f.b[1]; return b; };
export const volk = s => VOLK[s.kammern.brut] + (boni(s).volk || 0);
export const plaetze = s => [0, 1, 2, 3, 4, 5][s.kammern.mutation], maxStufe = s => [0, 1, 1, 2, 3, 3][s.kammern.mutation];
export const offen = (s, r) => r === 0 ? true : r < 3 ? s.boss[r - 1] > 0 : r === 3 ? s.kammern.schleuse > 0 : s.boss[r - 1] > 0 && s.kammern.schleuse > 0;
export const offenText = (s, r) => r < 3 ? `Erst ${TIERE[REVIERE[r - 1].boss].name} besiegen` : !s.kammern.schleuse ? 'Erst die Tiefenschleuse graben' : `Erst ${TIERE[REVIERE[r - 1].boss].name} besiegen`;
export const EMPFOHLEN = [[10, 28], [30, 50], [48, 80], [14, 30], [34, 56], [56, 95]];
// Endformen: die erste nach vier Endgegnern, alle weiteren nach dem Kraken
export const endformen = s => TEIL_IDS.filter(t => s.teile[t] > 3); export const endOffen = s => s.boss[5] > 0 ? 99 : s.boss.filter(b => b > 0).length >= 4 ? 1 : 0;
export const verwandelbar = s => SLOTS.every(k => s.an[k] && s.teile[s.an[k]] > 3); export const erbOffen = s => s.boss.filter(b => b > 0).length - Object.values(s.erbgut).reduce((a, b) => a + b, 0);
export function setzeErbe(s, id) { if (id && !(s.teile[id] > 3)) return false; s.erbe = id; sichern(s); return true; }
export function nimmMit(s, k) { s.mit = k; sichern(s); } export function insErbgut(s, k) { if (erbOffen(s) < 1 || !SCHUEBE[k]) return false; s.erbgut[k] = (s.erbgut[k] || 0) + 1; sichern(s); return true; }
export const angebaut = s => Object.fromEntries(SLOTS.filter(k => s.an[k]).map(k => [k, { id: s.an[k], st: s.teile[s.an[k]] || 1 }]));
// Launen und Aufträge stehen für jeden Tag und jedes Revier fest, damit man vor dem Losgehen wählen kann
const wuerfel = (a, b, c) => { let t = Math.imul(a * 73856093 ^ b * 19349663 ^ c * 83492791, 2654435761) >>> 0; t ^= t >>> 15; t = Math.imul(t, 2246822519) >>> 0; t ^= t >>> 13; return (t >>> 0) / 4294967296; };
export function laune(s, r) { if (s.tag < 2) return 'normal'; if (wuerfel(s.tag, r, 1) < 0.38) return 'normal'; const w = r < 3 ? 'land' : 'see', L = Object.keys(LAUNEN).filter(k => k !== 'normal' && (!LAUNEN[k].welt || LAUNEN[k].welt === w) && (s.tag >= 5 || !['mutanten', 'riesen'].includes(k))); return L[wuerfel(s.tag, r, 2) * L.length | 0]; }
export function auftrag(s, r) { if (s.tag < 1) return null; const L = AUFTRAEGE.filter(a => a.id !== 'mutant' || s.tag >= 5), a = L[wuerfel(s.tag, r, 3) * L.length | 0], f = FLUT(s.flut[r]); return { id: a.id, n: a.n[r % 3], text: a.text(a.n[r % 3]), nahrung: Math.round([20, 60, 130][r % 3] * f.lohn), mutagen: Math.round([12, 32, 80][r % 3] * f.lohn) }; }
export const freieEinheiten = s => FREI_AB.slice(0, (s.kammern.puppen || 0) + 1);
export function setzeTrupp(s, i, u) { if (!freieEinheiten(s).includes(u)) return false; s.trupps[i] = u; sichern(s); return true; }
export const fusionen = s => FUSION_IDS.filter(f => FUSIONEN[f].teile.every(t => s.an[TEILE[t].slot] === t));
export const setzeFlut = (s, r, n) => { s.flut[r] = Math.max(0, Math.min(s.flutMax[r], n)); sichern(s); };
export const paket = (s, r) => ({ trupps: s.trupps, laune: laune(s, r), auftrag: auftrag(s, r), flut: s.flut[r], keinEreignis: s.tag < 2, nacht: s.tag >= 1, ersteNacht: !s.naechte, erbgut: s.erbgut, mit: s.mit, erbe: s.erbe && s.teile[s.erbe] > 3 ? s.erbe : null, verwandlung: verwandelbar(s), volk: volk(s), kaste: s.kammern.kaste, teile: angebaut(s), herzen: 4, zeit: 150 + (r > 2 ? Math.max(0, s.kammern.schleuse - 1) * 15 : 0), boni: boni(s), bossRest: s.boss[r] ? 1 : s.bossRest[r], gefunden: s.funde, hatTeil: s.teile, sanft: s.tag < 3 });
// ---------- Käufe ----------
export function kammerStatus(s, id) { const K = KAMMERN[id], st = s.kammern[id] || 0; if (st >= K.preis.length) return { id, st, fertig: true }; const zu = K.ab && !s.kammern[K.ab]; return { id, st, preis: K.preis[st], zu: zu ? K.ab : null, frei: !zu && s.nahrung >= K.preis[st] }; }
export function graben(s, id) { const k = kammerStatus(s, id); if (!k.frei) return false; ernte(s); s.nahrung -= k.preis; s.kammern[id]++; if (id === 'puppen') { const u = FREI_AB[s.kammern.puppen], i = s.trupps.lastIndexOf('arbeiterin'); if (u && i >= 0 && !(i === 0)) s.trupps[i] = u; } sichern(s); return true; }
export function teilStatus(s, id) { const st = s.teile[id] || 0; if (!st) return { id, st, fehlt: true }; if (st > 3) return { id, st, fertig: true, ende: true }; if (st === 3) { const o = endOffen(s), n = endformen(s).length, zu = n >= o; return { id, st, end: true, preis: TEILPREIS[3], glanz: ENDGLANZ, zu, frei: !zu && s.mutagen >= TEILPREIS[3] && s.glanz >= ENDGLANZ }; } const zu = st + 1 > maxStufe(s); return { id, st, preis: TEILPREIS[st], zu, frei: !zu && s.mutagen >= TEILPREIS[st] }; }
export function staerke(s, id) { const k = teilStatus(s, id); if (!k.frei) return false; s.mutagen -= k.preis; if (k.end) s.glanz -= k.glanz; s.teile[id]++; sichern(s); return true; }
export function baueAn(s, id) { const T = TEILE[id]; if (!s.teile[id]) return false; if (s.an[T.slot] === id) { delete s.an[T.slot]; sichern(s); return true; } if (!s.an[T.slot] && Object.keys(s.an).length >= plaetze(s)) return false; s.an[T.slot] = id; sichern(s); return true; }
// ---------- Produktion ----------
export const retter = s => s.boss.filter(b => b > 0).length, jeMin = s => PILZ[s.kammern.pilz] * (1 + 0.35 * retter(s)) * (1 + (boni(s).nahrung || 0) / 100), jeMinL = s => LEUCHT[s.kammern.leucht] * (1 + 0.35 * retter(s)), fasst = s => LAGER[s.kammern.lager], fasstL = s => Math.round(LAGER[s.kammern.lager] / 8);
export function ernte(s, jetzt = Date.now()) { const m = Math.max(0, Math.min(60 * 24 * 7, (jetzt - s.uhr) / 60000)); s.uhr = jetzt; s.vorrat = Math.max(Math.min(s.vorrat, fasst(s)), Math.min(fasst(s), s.vorrat + m * jeMin(s))); s.leucht = Math.max(Math.min(s.leucht, fasstL(s)), Math.min(fasstL(s), s.leucht + m * jeMinL(s))); }
export function einsammeln(s) { ernte(s); const n = Math.floor(s.vorrat), m = Math.floor(s.leucht); s.vorrat -= n; s.leucht -= m; s.nahrung += n; s.mutagen += m; s.gesamt += n + m; sichern(s); return [n, m]; }
// ---------- Tagesabschluss ----------
export function verbuche(s, e) {
  const r = e.r, R = REVIERE[r], aus = { posten: [], funde: [], teile: [], marken: [] }; aus.laune = e.laune; s.mit = null; if (e.nacht) { s.naechte++; if (e.nacht.ueberlebt) s.naechteGut++; } s.glanz += e.glanz || 0; s.verwandelt += e.verwandelt || 0; aus.nacht = e.nacht; aus.glanz = e.glanz || 0; aus.heute = Object.keys(e.heute || {}); const auftragVon = () => ({ ...auftrag({ ...s, tag: s.tag - 1 }, r) }); s.tag++; s.tage[r]++; ernte(s);
  let n = e.nahrung, m = e.mutagen; s.zahlen.tote += e.tote; s.zahlen.zeit += e.zeit; s.zahlen.mutiert += e.mutiert || 0; s.zahlen.gesprengt += e.gesprengt || 0; if (e.auftrag?.fertig) { const A = auftragVon(s, r); if (A) { n += A.nahrung; m += A.mutagen; s.auftraege++; aus.auftrag = A; } } for (const k in e.kills) { if (!s.kills[k]) (aus.neueTiere ||= []).push(k); s.kills[k] = (s.kills[k] || 0) + e.kills[k]; } for (const k in e.geliefert) s.zahlen.getragen += e.geliefert[k];
  aus.rekord = e.nahrung > s.best[r] && s.best[r] > 0; s.best[r] = Math.max(s.best[r], e.nahrung); R.marken.forEach((z, i) => { if (e.nahrung >= z && s.marken[r] <= i) { s.marken[r] = i + 1; m += R.lohn[i]; aus.marken.push([z, R.lohn[i]]); } });
  for (const id of e.funde) if (!s.funde[id]) { s.funde[id] = 1; aus.funde.push(id); } for (const id of e.teile) if (!s.teile[id]) { s.teile[id] = 1; s.neu[id] = 1; aus.teile.push(id); }
  if (e.bossTot) { if (!s.boss[r]) { aus.boss = R.boss; const t = TIERE[R.boss].teil; if (!s.teile[t]) { s.teile[t] = 1; s.neu[t] = 1; aus.teile.push(t); } if (r % 3 < 2) aus.revier = r + 1; } s.boss[r]++; s.bossRest[r] = 1; if ((e.flut || 0) >= s.flutMax[r]) { s.flutMax[r]++; aus.flut = s.flutMax[r]; } } else if (!s.boss[r]) s.bossRest[r] = Math.min(1, e.bossRest + (1 - e.bossRest) * 0.35);
  s.nahrung += n; s.mutagen += m; s.gesamt += n + m; aus.nahrung = n; aus.mutagen = m; sichern(s); return aus;
}
// ---------- Was als Nächstes? ----------
export function ziel(s) {
  const K = KAMMER_IDS.map(id => kammerStatus(s, id)).filter(k => !k.fertig && !k.zu).sort((a, b) => a.preis - b.preis); const frei = Object.keys(s.teile).filter(id => s.an[TEILE[id].slot] !== id && !s.an[TEILE[id].slot]);
  if (frei.length && Object.keys(s.an).length < plaetze(s)) return { art: 'anbauen', id: frei[0], text: `${TEILE[frei[0]].name} anbauen` };
  for (const k in s.an) { const q = teilStatus(s, s.an[k]); if (q.end && q.frei) return { art: 'anbauen', id: s.an[k], text: `Endform: ${TEILE[s.an[k]].end.name}` }; }
  if (frei.length && !s.kammern.mutation) { const k = kammerStatus(s, 'mutation'); return { art: 'kammer', id: 'mutation', preis: k.preis, frei: k.frei, text: 'Mutationskammer graben' }; }
  const wunsch = !s.kammern.puppen && s.tag >= 1 && s.kammern.mutation ? K.find(k => k.id === 'puppen') : !s.kammern.schleuse && s.tag >= 3 ? K.find(k => k.id === 'schleuse') : null, k = wunsch || K[0]; return k ? { art: 'kammer', id: k.id, preis: k.preis, frei: k.frei, text: `${KAMMERN[k.id].name}${k.st ? ` Stufe ${k.st + 1}` : ' graben'}` } : null;
}
export function fortschritt(s) { let a = 0, g = 0; const z = (v, m, w) => { a += v / m * w; g += w; }; z(s.boss.filter(b => b).length, 6, 30); z(Object.keys(s.teile).length, TEIL_IDS.length, 15); z(Object.values(s.teile).reduce((n, v) => n + Math.min(v, 3) - 1, 0), 30, 10); z(Object.keys(s.funde).length, 18, 20); z(KAMMER_IDS.reduce((n, k) => n + s.kammern[k], 0), KAMMER_IDS.reduce((n, k) => n + KAMMERN[k].preis.length, 0), 15); z(s.marken.reduce((n, v) => n + v, 0), 18, 10); return Math.floor(a / g * 100 + 1e-6); }
