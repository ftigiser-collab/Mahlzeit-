// GEWIMMEL 2 – Spielstand, Preise, Lager, Ziele
import { HALLE_IDS, HALLEN, KAMMERN, THRON, GRUNDLAGER, PLAETZE, PLATZAB, FUNDE, FUND_IDS, KASTEN, KASTE_IDS, ROH, LINIEN, LINIE_IDS, LINIENPREIS, STATUR, STATURPREIS, VOELKER, REKRUTEN, REKRUTPLATZ, STERNPREIS, POSTENPREIS, TIERE, ERSATZTEILE, STUNDE } from './daten.js?v2';
export const KEY = 'gewimmel2-stand';
export const leer = () => ({
  v: 2, neustart: 0, uhr: Date.now(), gespielt: 0, zeit: 8, jahr: 1, intro: 0, fertig: 0, res: { h: 26, f: 6, g: 0, b: 0 }, volk: { arb: 12, sol: 0, sae: 0, maj: 0 }, wund: [],
  plaetze: PLAETZE.map(() => null), thron: { st: 0, soll: 0, arb: 0, hp: 100, ei: 0 }, stufeEier: 'arb', tiere: [], naechste: 1,
  linien: {}, an: {}, statur: 0, hallen: Object.fromEntries(HALLE_IDS.map(h => [h, { besucht: h === 'garten' ? 1 : 0, regler: 0, herr: 0, volk: 0, teil: 0, posten: 0, puppen: 0, volkTag: -99, herrHp: 1 }])),
  funde: {}, karte: '', kills: {}, tot: {}, wuchs: {}, quellen: {}, ziel: 0, zielZahl: 0, horde: { x: 0, z: 9 }, stat: { tote: 0, geschluepft: 0, getragen: 0, gemolken: 0, geerntet: 0, abgewehrt: 0, erlegt: 0 }, einbruch: { naechster: 40, zahl: 0 }, gelesen: {}, gesehen: {}, robo: 0,
  ton: 0.8, musik: 0.6, grafik: 0, wackeln: 1, ruettel: 1,
});
export const angleichen = q => { const l = leer(), a = { ...l, ...q }; for (const k of ['res', 'volk', 'thron', 'stat', 'einbruch', 'horde']) a[k] = { ...l[k], ...(q[k] || {}) }; a.hallen = {}; for (const h of HALLE_IDS) a.hallen[h] = { ...l.hallen[h], ...(q.hallen?.[h] || {}) }; while (a.plaetze.length < PLAETZE.length) a.plaetze.push(null); return a; };
export function laden() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 2) return angleichen(s); } catch (e) {} return leer(); }
export function sichern(s) { s.uhr = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

// ---------- Rechnen ----------
export const boni = s => { const b = {}; if (!s.plaetze.some(p => p?.k === 'schatz' && p.fertig)) return b; for (const f in s.funde) if (FUNDE[f]) b[FUNDE[f].b[0]] = (b[FUNDE[f].b[0]] || 0) + FUNDE[f].b[1]; return b; };
export const tag = s => Math.floor(s.zeit / 24) + 1, stunde = s => s.zeit % 24;
export const kammern = (s, k) => s.plaetze.filter(p => p && p.k === k && p.fertig);
export const passt = (p, i) => !!p && KAMMERN[p.k].will === PLAETZE[i].hat;
export const lager = s => { let n = GRUNDLAGER; s.plaetze.forEach((p, i) => { if (p?.k === 'speicher' && p.fertig) n += KAMMERN.speicher.platz[p.st - 1] * (passt(p, i) ? 1.3 : 1); }); return Math.round(n * (1 + (boni(s).lager || 0) / 100)); };
export const kopfzahl = s => KASTE_IDS.reduce((a, c) => a + s.volk[c] * KASTEN[c].platz, 0) + s.wund.reduce((a, w) => a + KASTEN[w.c].platz, 0);
export const eierplatz = s => s.plaetze.reduce((a, p) => a + (p?.brut ? p.brut.reduce((b, e) => b + (e && e.p !== undefined ? KASTEN[e.c].platz : 0), 0) : 0), 0);
export const volkMax = s => THRON.cap[s.thron.st] + (boni(s).volk || 0) + (s.linien.vielkoenigin ? 40 : 0) + (s.jahr - 1) * 10;
export const kann = (s, k) => Object.entries(k).every(([r, n]) => s.res[r] >= n);
// Kassenbuch: welcher Rohstoff ging in den letzten acht Minuten (ein Spieltag) woher und wohin. Ein Fach je Minute.
export const buche = (s, r, n, grund) => {
  if (!n || !grund) return; const B = s.buch ||= { t: -1, m: [] }, t = Math.floor(s.gespielt / 60);
  if (t !== B.t) { for (let i = B.t < 0 ? 1 : Math.min(8, Math.max(1, t - B.t)); i > 0; i--) B.m.push({}); B.m = B.m.slice(-8); B.t = t; }
  const q = B.m[B.m.length - 1][r] ||= {}; q[grund] = (q[grund] || 0) + n;
};
export const kasse = (s, r) => { const a = { min: s.buch?.m.length || 0, rein: [], raus: [], plus: 0, minus: 0, voll: 0 }, z = {}; for (const m of s.buch?.m || []) for (const g in m[r] || {}) z[g] = (z[g] || 0) + m[r][g]; for (const g in z) { if (g === 'voll') a.voll = z[g]; else if (z[g] > 0) { a.rein.push([g, z[g]]); a.plus += z[g]; } else { a.raus.push([g, -z[g]]); a.minus -= z[g]; } } a.rein.sort((x, y) => y[1] - x[1]); a.raus.sort((x, y) => y[1] - x[1]); return a; };
export const zahle = (s, k, grund) => { if (!kann(s, k)) return false; for (const r in k) { s.res[r] -= k[r]; buche(s, r, -k[r], grund); } return true; };
export const gib = (s, r, n, grund) => { const m = lager(s), v = s.res[r]; s.res[r] = Math.min(Math.max(m, v), v + n); const da = s.res[r] - v; buche(s, r, da, grund); if (grund && n - da > 0.01) buche(s, r, n - da, 'voll'); return da; };
export const linie = (s, teil) => { const l = s.an[teil]; return l && s.linien[l] ? { id: l, st: s.linien[l], w: LINIEN[l].w[s.linien[l] - 1] } : null; };
export const wert = (s, id) => { const L = LINIEN[id], a = s.an[L.teil]; return a === id && s.linien[id] ? L.w[s.linien[id] - 1] : 0; };
export const hatKaste = (s, c) => c === 'arb' || c === 'sol' ? true : c === 'sae' ? !!s.linien.saeure : kammern(s, 'brut').some(p => p.st >= KASTEN.maj.brut);
export const hpMax = (s, c) => KASTEN[c].hp * STATUR[s.statur] * (1 + ((boni(s).leben || 0) + wert(s, 'dorn') + (wert(s, 'frost') ? 20 : 0)) / 100);
export const bissBonus = s => STATUR[s.statur] * (1 + ((boni(s).biss || 0) + wert(s, 'saege') + wert(s, 'dolch')) / 100);
export const tempo = s => 1 + ((boni(s).tempo || 0) + wert(s, 'lang') + (wert(s, 'silber') ? 8 : 0)) / 100;
export const heilquote = s => { const k = kammern(s, 'kranken')[0]; return (k ? [0.42, 0.57, 0.72][k.st - 1] : 0.2) + (boni(s).glueck || 0) / 100; };

// ---------- Bau ----------
export const frei = (s, i) => s.thron.st >= PLATZAB[i];
export const anzahl = (s, k) => s.plaetze.filter(p => p?.k === k).length;
export const baubar = (s, k) => anzahl(s, k) < KAMMERN[k].mehr;
export const preis = (s, k, st) => { const K = KAMMERN[k].kosten[st], n = anzahl(s, k); if (!K) return null; if (st > 0 || n === 0) return K; return Object.fromEntries(Object.entries(K).map(([r, v]) => [r, v * (1 + 3 * n)])); };
export function neueKammer(s, i, k) {
  if (s.plaetze[i] || !frei(s, i) || !baubar(s, k) || !zahle(s, preis(s, k, 0), 'bau')) return false; const p = { k, st: 1, fertig: 0, bau: 0, soll: 0, arb: 0 }; if (k === 'brut') p.brut = Array(KAMMERN.brut.platz[0]).fill(0).map(() => ({ c: 'arb' })); if (k === 'weide') p.vieh = []; if (k === 'pilz') p.beet = Array(KAMMERN.pilz.platz[0]).fill(0).map(() => ({ p: -1 })); s.plaetze[i] = p; return true;
}
export function ausbauen(s, i) {
  const p = s.plaetze[i]; if (!p || !p.fertig || p.st >= KAMMERN[p.k].max) return false; if (!zahle(s, preis(s, p.k, p.st), 'bau')) return false; p.st++; p.bau = 0; if (p.k === 'brut') while (p.brut.length < KAMMERN.brut.platz[p.st - 1]) p.brut.push({ c: p.brut[0]?.c || 'arb' }); if (p.k === 'pilz') while (p.beet.length < KAMMERN.pilz.platz[p.st - 1]) p.beet.push({ p: -1 }); return true;
}
export const bauzeit = p => [9, 26, 55, 100, 150][p.st - 1];
export function koeniginFuettern(s) { const k = THRON.kosten[s.thron.st]; if (!k || !zahle(s, k, 'koenigin')) return false; s.thron.st++; return true; }
export const arbMax = (s, i) => i === 't' ? THRON.arb[s.thron.st] : KAMMERN[s.plaetze[i].k].arb[s.plaetze[i].st - 1];
// ---------- Zucht ----------
export const zucht = s => kammern(s, 'zucht')[0]?.st || 0;
export const linieOffen = (s, id) => { const L = LINIEN[id]; if (L.von) return HALLE_IDS.some(h => HALLEN[h].volk === L.von && s.hallen[h].volk > 0); return zucht(s) >= L.zucht; };
export function linieStatus(s, id) { const st = s.linien[id] || 0; if (st >= 3) return { st, fertig: 1 }; const p = LINIENPREIS[st], offen = linieOffen(s, id); return { st, preis: p, offen, zu: zucht(s) < Math.max(1, st + (st > 0 ? 1 : 0)) ? Math.max(1, st + 1) : 0, frei: offen && zucht(s) >= (st === 0 ? 1 : st + 1) && kann(s, p) }; }
export function zuechte(s, id) { const q = linieStatus(s, id); if (q.fertig || !q.frei || !zahle(s, q.preis, 'zucht')) return false; s.linien[id] = q.st + 1; if (!q.st || !s.an[LINIEN[id].teil]) s.an[LINIEN[id].teil] = id; return true; }
export function traege(s, id) { const t = LINIEN[id].teil; if (!s.linien[id]) return false; s.an[t] = s.an[t] === id ? null : id; return true; }
export const staturMax = s => [0, 1, 3, 4, 5][zucht(s)];
export function staturHoch(s) { if (s.statur >= staturMax(s) || !zahle(s, STATURPREIS[s.statur], 'zucht')) return false; s.statur++; return true; }
// ---------- Stall ----------
export const stallPlatz = s => { const p = kammern(s, 'stall')[0]; return p ? REKRUTPLATZ[p.st] : 0; };
export const inHorde = s => s.tiere.filter(t => t.da === 'horde').length;
export const rekrutKraft = (s, t) => REKRUTEN[t.k].kraft * (1 + 0.42 * (t.st - 1)) * (1 + (boni(s).tier || 0) / 100);
export const rekrutHp = (s, t) => (TIERE[t.k].hp * (t.gr || 1) ** 2) * REKRUTEN[t.k].hp * (1 + 0.45 * (t.st - 1)) * (1 + (boni(s).tier || 0) / 100);
export const sternKosten = t => { const b = Math.max(0.5, Math.sqrt(TIERE[t.k].hp / 900)), k = STERNPREIS(t.st - 1); return { f: Math.round(k.f * b), h: Math.round(k.h * b) }; };
export function stern(s, t) { if (t.st >= 5 || !zahle(s, sternKosten(t), 'tier')) return false; const v = t.hp / rekrutHp(s, t); t.st++; t.hp = rekrutHp(s, t) * Math.min(1, v + 0.3); return true; }

// ---------- Außenposten ----------
export const postenPreis = s => POSTENPREIS[Math.min(4, HALLE_IDS.filter(h => s.hallen[h].posten).length)];

// ---------- Vorräte in der Abwesenheit ----------
export function abwesend(s) {
  const m = Math.min(480, (Date.now() - s.uhr) / 60000); if (m < 3) return null; const vor = { ...s.res }; const n = m * 60;
  s.plaetze.forEach((p, i) => { if (!p?.fertig) return; if (p.k === 'weide' && p.arb) { const lau = p.vieh.reduce((a, v) => a + (TIERE[v.k].tau), 0); gib(s, 'h', Math.min(lau / 26, p.arb * 0.8) * n * 0.3, 'weg'); } if (p.k === 'pilz' && p.arb) { const w = Math.min(p.beet.length / 70, p.arb * 0.03) * n * 0.3, g = Math.min(w, s.res.g / 8); s.res.g -= g * 8; buche(s, 'g', -g * 8, 'beet'); gib(s, 'f', g * 16, 'weg'); gib(s, 'h', g * 5, 'weg'); } });
  for (const w of s.wund) w.t = 0; return { h: Math.floor(s.res.h - vor.h), f: Math.floor(s.res.f - vor.f), g: Math.floor(s.res.g - vor.g), min: m };
}

// ---------- Ziele: der rote Faden ----------
const O = (h, p) => s => [HALLEN[h].m[0] + p[0], HALLEN[h].m[1] + p[1]];
const reglerZiel = h => ({ text: s => s.hallen[h].regler ? KTEXT[h] : `${ERSATZTEILE[HALLEN[h].teil].name} zum ${HALLEN[h].reglerName} tragen`, tipp: KTIPP[h], da: s => s.hallen[h].regler, ort: s => s.hallen[h].teilOrt || O(h, HALLEN[h].lager)(s), lohn: { h: 60 * (1 + HALLE_IDS.indexOf(h)), b: 60 * (1 + HALLE_IDS.indexOf(h)) } });
const KTEXT = { garten: 'Sicherung eingesetzt', tropen: 'Ventil geöffnet', moor: 'Pumpe abgedichtet', wueste: 'Uhrwerk repariert', kaelte: 'Riemen aufgelegt' }, KTIPP = { garten: 'Die Sicherung liegt im Revier der Gottesanbeterin. Sie jagt nur bei Tag. Nachts schläft sie.', tropen: 'Der Griff liegt vor der Höhle der Vogelspinne. Tagsüber schläft sie.', moor: 'Der Dichtungsring liegt neben der Kröte. Sie schläft am Tag.', wueste: 'Das Zahnrad bewacht der Kaiserskorpion. Er schläft in der Hitze.', kaelte: 'Der Keilriemen ist im Nest der Spitzmaus. Sie schläft von 11 bis 15 Uhr.' };
export const ZIELE = [
  { text: 'Futter heimtragen', tipp: 'Tippe auf einen Krümel. Die Horde geht hin und trägt ihn heim.', da: s => s.stat.getragen >= 14, zahl: s => [s.stat.getragen, 14], ort: 'quelle:h', lohn: { b: 12 } },
  { text: 'Brutkammer graben', tipp: 'Wechsle in den Bau und tippe auf eine gestrichelte Stelle.', da: s => anzahl(s, 'brut') > 0, bau: 1, lohn: { h: 20 } },
  { text: 'Baustoff sammeln', tipp: 'Kieshaufen und Harz sind Baustoff.', da: s => s.res.b >= 24 || anzahl(s, 'weide') > 0, zahl: s => [Math.floor(s.res.b), 24], ort: 'quelle:b', lohn: { h: 15 } },
  { text: 'Blattlausweide anlegen', tipp: 'Neben einer Wurzel trinken Läuse gratis.', da: s => anzahl(s, 'weide') > 0, bau: 1, lohn: { h: 15 } },
  { text: '3 Blattläuse einfangen', tipp: 'Tippe draußen auf eine Blattlaus. Eure Arbeiterinnen tragen sie heim.', da: s => vieh(s) >= 3, zahl: s => [vieh(s), 3], ort: 'vieh', lohn: { h: 20 } },
  { text: '5-mal melken', tipp: 'Pralle Läuse im Bau antippen. Oder Melkerinnen zuteilen.', da: s => s.stat.gemolken >= 5, zahl: s => [s.stat.gemolken, 5], bau: 1, lohn: { f: 14 } },
  { text: '3 Soldatinnen aufziehen', tipp: 'Tippe in der Brutkammer auf ein Ei, bis es rot markiert ist.', da: s => s.volk.sol >= 3, zahl: s => [s.volk.sol, 3], bau: 1, lohn: { b: 25 } },
  { text: 'Speicher graben', tipp: 'Ohne Speicher ist bei 120 Schluss.', da: s => anzahl(s, 'speicher') > 0, bau: 1, lohn: { h: 30 } },
  { text: 'Eine Raupe erlegen', tipp: 'Tippe auf eine Raupe. Rot am Boden heißt: gleich trifft es dort.', da: s => (s.kills.raupe || 0) >= 1, ort: 'tier:raupe', lohn: { h: 25, b: 20 } },
  { text: 'Königin füttern', tipp: 'Sie wird größer, und der Staat darf wachsen.', da: s => s.thron.st >= 1, bau: 1, lohn: { b: 30 } },
  { text: 'Stall graben', tipp: 'Tiere werden schwächer, wenn ihr sie bekämpft. Kurz vor Schluss könnt ihr sie aufnehmen.', da: s => anzahl(s, 'stall') > 0, bau: 1, lohn: { h: 40 } },
  { text: 'Ein Tier aufnehmen', tipp: 'Kellerasseln sind ein guter Anfang. Erst zwicken, dann antippen.', da: s => s.tiere.length > 0, ort: 'tier:assel', lohn: { f: 40 } },
  { text: 'Zuchtkammer graben', tipp: 'Dort verändert ihr, was eine Ameise ist.', da: s => anzahl(s, 'zucht') > 0, bau: 1, lohn: { h: 60, f: 40 } },
  { text: 'Rote Waldameisen überfallen', tipp: 'Erst die Wachen, dann das Nest antippen und die Puppen heimtragen. Danach habt ihr Säure.', da: s => s.hallen.garten.volk > 0, ort: O('garten', HALLEN.garten.nest), lohn: { h: 80, f: 80 } },
  { text: 'Königin auf Stufe 4', da: s => s.thron.st >= 3, zahl: s => [s.thron.st + 1, 4], bau: 1, lohn: { b: 80 } },
  { text: 'Fundkammer graben', tipp: 'Fundstücke der Großen helfen allen, sobald sie dort liegen.', da: s => anzahl(s, 'schatz') > 0, bau: 1, lohn: { h: 60 } },
  { text: 'Ein Fundstück heimtragen', tipp: 'Fundstücke funkeln golden. Der Knopf liegt gleich um die Ecke.', da: s => Object.keys(s.funde).length > 0, ort: O('garten', FUNDE.knopf.p), lohn: { h: 60, b: 60 } },
  { ...reglerZiel('garten') },
  { text: 'Tropenhaus betreten', da: s => s.hallen.tropen.besucht, ort: O('garten', [0, 60]), lohn: { h: 80 } },
  { text: 'Außenposten im Tropenhaus', tipp: 'Kurze Wege, sichere Vorräte und ein Tunnel nach Hause.', da: s => s.hallen.tropen.posten, ort: O('tropen', HALLEN.tropen.posten), lohn: { g: 80 } },
  { text: 'Pilzgarten graben', tipp: 'Große Blätter liefern Grünschnitt. Der Pilz macht Eiweiß daraus.', da: s => anzahl(s, 'pilz') > 0, bau: 1, lohn: { g: 60 } },
  { text: '6 Beete ernten', da: s => s.stat.geerntet >= 6, zahl: s => [s.stat.geerntet, 6], bau: 1, lohn: { h: 120 } },
  { text: 'Blattschneiderinnen überfallen', da: s => s.hallen.tropen.volk > 0, ort: O('tropen', HALLEN.tropen.nest), lohn: { h: 160, f: 160 } },
  { text: 'Volk auf 60 bringen', da: s => kopfzahl(s) >= 60, zahl: s => [kopfzahl(s), 60], bau: 1, lohn: { b: 200 } },
  { text: 'Statur: Stattlich', tipp: 'In der Zuchtkammer unter Statur. Alle werden größer, zäher und bissiger.', da: s => s.statur >= 2, zahl: s => [s.statur, 2], bau: 1, lohn: { f: 300, h: 200 } },
  { text: 'Duftküche graben', tipp: 'Danach habt ihr Raserei, später auch Köder, mit denen ihr Jäger aufeinander hetzt.', da: s => anzahl(s, 'duft') > 0, bau: 1, lohn: { h: 250 } },
  { text: 'Ein zweites Tier aufnehmen', tipp: 'Dafür braucht der Stall Stufe 2. Stärkere Tiere leben im Tropenhaus.', da: s => s.tiere.length >= 2, zahl: s => [s.tiere.length, 2], ort: 'tier:springspinne', lohn: { f: 350, b: 150 } },
  { text: 'Den Kompass heimtragen', tipp: 'Mit ihm laufen alle schneller, sobald er in der Fundkammer liegt.', da: s => s.funde.kompass, ort: O('tropen', FUNDE.kompass.p), lohn: { b: 350 } },
  { ...reglerZiel('tropen') },
  { text: 'Moorhaus betreten', da: s => s.hallen.moor.besucht, ort: O('garten', [-60, 0]), lohn: { h: 200 } },
  { text: 'Außenposten im Moor', da: s => s.hallen.moor.posten, ort: O('moor', HALLEN.moor.posten), lohn: { h: 200 } },
  { text: 'Feuerameisen überfallen', tipp: 'Danach könnt ihr Floßbeine züchten und über Wasser gehen.', da: s => s.hallen.moor.volk > 0, ort: O('moor', HALLEN.moor.nest), lohn: { h: 300, f: 300 } },
  { text: 'Königin auf Stufe 6', da: s => s.thron.st >= 5, zahl: s => [s.thron.st + 1, 6], bau: 1, lohn: { f: 500, b: 400 } },
  { text: 'Zuchtkammer auf Stufe 3', tipp: 'Damit gehen Linien bis Stufe 3 und die Statur bis Gewaltig.', da: s => zucht(s) >= 3, bau: 1, lohn: { h: 700, f: 700 } },
  { text: 'Statur: Mächtig', da: s => s.statur >= 3, zahl: s => [s.statur, 3], bau: 1, lohn: { b: 500 } },
  { ...reglerZiel('moor') },
  { text: 'Wüstenhaus betreten', tipp: 'Zwischen 10 und 17 Uhr verbrennt ihr dort. Schatten hilft, die Nacht auch.', da: s => s.hallen.wueste.besucht, ort: O('garten', [60, 0]), lohn: { h: 300 } },
  { text: 'Silberameisen überfallen', tipp: 'Ihr Silberhaar hält die Hitze ab.', da: s => s.hallen.wueste.volk > 0, ort: O('wueste', HALLEN.wueste.nest), lohn: { h: 500, f: 500 } },
  { text: 'Volk auf 110 bringen', da: s => kopfzahl(s) >= 110, zahl: s => [kopfzahl(s), 110], bau: 1, lohn: { b: 600 } },
  { text: 'Eine Linie auf Stufe 3', da: s => Object.values(s.linien).some(n => n >= 3), bau: 1, lohn: { h: 800, f: 800 } },
  { ...reglerZiel('wueste') },
  { text: 'Kältekammer betreten', tipp: 'Kälte macht langsam, dann tot. Warme Inseln liegen an Lampe, Rohr und Thermoskanne.', da: s => s.hallen.kaelte.besucht, ort: O('garten', [0, -60]), lohn: { h: 600 } },
  { text: 'Winterameisen überfallen', tipp: 'Ihr Frostschutz ist Gold wert.', da: s => s.hallen.kaelte.volk > 0, ort: O('kaelte', HALLEN.kaelte.nest), lohn: { h: 900, f: 900 } },
  { ...reglerZiel('kaelte') },
  { text: 'Klimazentrale betreten', da: s => s.hallen.zentrale.besucht, ort: O('kaelte', [60, 0]), lohn: { h: 1000 } },
  { text: 'Den Putzroboter kapern', tipp: 'Zwischen 8 Uhr und 4 Uhr steht er an der Ladestation. Bringt Dolche oder Säure mit.', da: s => s.hallen.zentrale.herr, ort: O('zentrale', HALLEN.zentrale.lager), lohn: { h: 2000, f: 2000 } },
  { text: 'Hauptschalter umlegen', tipp: 'Dafür müssen alle mit anfassen.', da: s => s.hallen.zentrale.regler, ort: O('zentrale', HALLEN.zentrale.regler), lohn: {} },
];
export const vieh = s => s.plaetze.reduce((a, p) => a + (p?.vieh?.length || 0), 0);
export const zielJetzt = s => ZIELE[s.ziel] || null;
export function fortschritt(s) { let a = 0; for (const h of HALLE_IDS) { const q = s.hallen[h]; a += (q.regler ? 7 : 0) + (q.herr ? 3 : 0) + (q.volk > 0 ? 2.5 : 0) + (h === 'garten' || q.posten ? 1 : 0); } a += Object.keys(s.funde).length / FUND_IDS.length * 8 + s.thron.st / 8 * 5 + LINIE_IDS.reduce((x, l) => x + (s.linien[l] || 0), 0) / (LINIE_IDS.length * 3) * 6; return Math.min(100, Math.round(a / 100 * 100)); }
