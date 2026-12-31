// GEWIMMEL 2 – was im Bau geschieht: Brut, Läuse, Pilz, Stall, Krankenlager, Eindringlinge
import { KAMMERN, KASTEN, PLAETZE, THRONPLATZ, TIERE, EINDRINGLINGE, STATUR } from './daten.js?v1';
import * as St from './stand.js?v1';
const R = Math.random, H = Math.hypot;
export const schacht = y => Math.sin(y * 0.52) * 0.5;
export const MUND = i => { const p = i === 't' ? THRONPLATZ : PLAETZE[i]; return p; };
export function wegZu(i) { const p = MUND(i), W = [[0.05, 0.7]]; for (let y = -0.6; y > p.y + 0.9; y -= 1.1) W.push([schacht(y), y]); W.push([schacht(p.y + 0.35), p.y + 0.35]); if (Math.abs(p.x) > 0.5) W.push([p.x + Math.sign(-p.x) * p.rx * 0.85, p.y - 0.05]); W.push([p.x, p.y - p.ry * 0.45]); return W; }

export class BauRegeln {
  constructor(s, W) { this.s = s; this.W = W; this.ein = []; this.ev = []; this.zt = 0; this.wegC = {}; this.sam = 0; }
  weg(i) { return this.wegC[i] ||= wegZu(i); }
  schritt(dt) {
    const s = this.s, B = St.boni(s), hunger = s.res.h <= 0.01; s.hunger = hunger ? 1 : 0; s.res.h = Math.max(0, s.res.h - St.kopfzahl(s) * 0.0045 * dt);
    // Graben
    s.plaetze.forEach((p, i) => { if (!p || p.bau >= 1) return; const nah = this.W.hordeNah ? 1.6 : 1; p.bau = Math.min(1, p.bau + dt / St.bauzeit(p) * (p.fertig ? 4 : nah)); if (p.bau >= 1) { const neu = !p.fertig; p.fertig = 1; this.ev.push({ t: 'fertig', i, k: p.k, st: p.st, neu }); if (neu) p.soll = Math.min(KAMMERN[p.k].soldat ? 0 : 1, KAMMERN[p.k].arb[0]); } });
    // Königin legt
    const T = s.thron; T.ei += dt * (1 + 0.35 * T.arb) * (hunger ? 0.2 : 1); const takt = Math.max(2, 7.5 - T.st * 0.65) * (s.linien.vielkoenigin ? 0.5 : 1);
    if (T.ei >= takt) { T.ei = takt; const voll = St.kopfzahl(s) + St.eierplatz(s); aussen: for (let i = 0; i < s.plaetze.length; i++) { const p = s.plaetze[i]; if (!p?.fertig || p.k !== 'brut') continue; for (let j = 0; j < p.brut.length; j++) { const e = p.brut[j]; if (e.p !== undefined || e.zu) continue; if (!St.hatKaste(s, e.c)) e.c = 'arb'; if (voll + KASTEN[e.c].platz > St.volkMax(s) || !St.zahle(s, KASTEN[e.c].kosten)) continue; e.p = 0; e.w = R(); T.ei = 0; this.ev.push({ t: 'ei', i, j }); break aussen; } } }
    s.plaetze.forEach((p, i) => { if (!p?.fertig) return; const pa = St.passt(p, i);
      if (p.k === 'brut') { const f = (0.55 + 0.3 * p.arb) * (pa ? 1.3 : 1) * (1 + (B.brut || 0) / 100) * (hunger ? 0.4 : 1); p.brut.forEach((e, j) => { if (e.p === undefined) return; e.satt = Math.max(0, (e.satt || 0) - dt); e.p += dt * f / KASTEN[e.c].zeit; if (e.p >= 1) { delete e.p; s.stat.geschluepft++; s.volk[e.c]++; this.ev.push({ t: 'schlupf', i, j, c: e.c }); this.W.schlupf(e.c); } }); }
      if (p.k === 'weide') this.weide(p, i, pa, B, dt); if (p.k === 'pilz') this.pilz(p, i, pa, B, dt);
      if (p.k === 'stall') for (const t of s.tiere) if (t.da === 'stall') { const m = St.rekrutHp(s, t); if (t.hp < m) { t.hp = Math.min(m, t.hp + m / 70 * dt * (1 + 0.5 * p.arb) * (pa ? 2 : 1)); if (t.hp >= m && t.krank) { t.krank = 0; this.ev.push({ t: 'gesund', tier: t }); } } }
    });
    // Verletzte
    { const k = St.kammern(s, 'kranken')[0], ki = s.plaetze.indexOf(k), n = k ? KAMMERN.kranken.platz[k.st - 1] : 3, f = k ? (1 + 0.45 * k.arb) * (St.passt(k, ki) ? 1.5 : 1) : 0.4; for (let j = 0; j < Math.min(n, s.wund.length); j++) s.wund[j].t -= dt * f; for (const w of s.wund.filter(w => w.t <= 0)) { s.volk[w.c]++; this.W.schlupf(w.c); this.ev.push({ t: 'geheilt', c: w.c }); } s.wund = s.wund.filter(w => w.t > 0); }
    this.zt -= dt; if (this.zt <= 0) { this.zt = 0.5; this.zuteilen(); }
    this.einbruch(dt);
  }
  weide(p, i, pa, B, dt) {
    const s = this.s, futter = pa || s.res.g > 0.5; p.hungrig = !futter; for (const v of p.vieh) v.f = Math.min(1, v.f + dt / 26 * (futter ? 1 : 0.35));
    p.mt = (p.mt || 0) + dt * p.arb; if (p.mt >= 2.6) { const v = p.vieh.findIndex(q => q.f >= 0.98); if (v >= 0) { p.mt = 0; this.melke(i, v, true); } else p.mt = 2.6; }
    if (p.vieh.length >= 2 && p.vieh.length < KAMMERN.weide.platz[p.st - 1] && futter) { p.nach = (p.nach || 0) + dt / 140; if (p.nach >= 1) { p.nach = 0; p.vieh.push({ k: p.vieh[R() * p.vieh.length | 0].k, f: 0, jung: 1 }); this.ev.push({ t: 'lausneu', i }); } }
    for (const v of p.vieh) if (v.jung) v.jung = Math.max(0, v.jung - dt / 40);
  }
  melke(i, j, auto) { const s = this.s, p = s.plaetze[i], v = p?.vieh?.[j]; if (!v || v.f < 0.3) return 0; const D = TIERE[v.k], n = D.tau * v.f * (1 + (St.boni(s).tau || 0) / 100) * (auto ? 1 : 1.25); v.f = 0; if (!St.passt(p, i)) s.res.g = Math.max(0, s.res.g - 0.4); St.gib(s, 'h', n); if (D.wachs) St.gib(s, 'b', 1); s.stat.gemolken++; this.ev.push({ t: 'melk', i, j, n: Math.round(n), auto }); return n; }
  pilz(p, i, pa, B, dt) {
    p.beet.forEach((b, j) => { if (b.p < 0) return; if (b.p < 1) { b.p = Math.min(1, b.p + dt / 55 * (pa ? 1.3 : 1)); if (b.s === undefined && R() < 0.0045 * dt) { b.s = 0; this.ev.push({ t: 'schimmel', i, j }); } } else { b.reif = (b.reif || 0) + dt; if (b.reif > 110 && b.s === undefined) b.s = 0; } if (b.s !== undefined) { b.s += dt / 24; if (b.s >= 1) { p.beet[j] = { p: -1 }; this.ev.push({ t: 'verschimmelt', i, j }); } } });
    p.mt = (p.mt || 0) + dt * p.arb; if (p.mt >= 3.4) { let j = p.beet.findIndex(b => b.s !== undefined); if (j < 0) j = p.beet.findIndex(b => b.p >= 1); if (j < 0 && this.s.res.g >= 8) j = p.beet.findIndex(b => b.p < 0); if (j >= 0) { p.mt = 0; this.beet(i, j, true); } else p.mt = 3.4; }
  }
  beet(i, j, auto) { const s = this.s, p = s.plaetze[i], b = p?.beet?.[j]; if (!b) return null; if (b.s !== undefined) { delete b.s; this.ev.push({ t: 'jaeten', i, j, auto }); return 'jaeten'; } if (b.p >= 1) { const q = 1 + (St.boni(s).pilz || 0) / 100; p.beet[j] = { p: -1 }; St.gib(s, 'f', 16 * q * (auto ? 1 : 1.2)); St.gib(s, 'h', 5 * q); s.stat.geerntet++; this.ev.push({ t: 'ernte', i, j, auto, n: Math.round(16 * q * (auto ? 1 : 1.2)) }); return 'ernte'; } if (b.p < 0) { if (s.res.g < 8) return 'leer'; s.res.g -= 8; p.beet[j] = { p: 0 }; this.ev.push({ t: 'pflanz', i, j, auto }); return 'pflanz'; } return 'waechst'; }
  ei(i, j) { const s = this.s, e = s.plaetze[i]?.brut?.[j]; if (!e) return null; if (e.p === undefined || e.p < 0.3) { const L = ['arb', 'sol', 'sae', 'maj'].filter(c => St.hatKaste(s, c)); const alt = e.c, neu = L[(L.indexOf(e.c) + 1) % L.length]; if (e.p !== undefined) { const d = {}; for (const r in KASTEN[neu].kosten) { const x = KASTEN[neu].kosten[r] - (KASTEN[alt].kosten[r] || 0); if (x > 0) d[r] = x; } const voll = St.kopfzahl(s) + St.eierplatz(s) + KASTEN[neu].platz - KASTEN[alt].platz > St.volkMax(s); if (neu !== 'arb' && (voll || !St.zahle(s, d))) { if (voll && L.length > 2) return 'voll'; return 'teuer'; } if (neu === 'arb') for (const r in KASTEN[alt].kosten) { const x = KASTEN[alt].kosten[r] - (KASTEN.arb.kosten[r] || 0); if (x > 0) St.gib(s, r, x); } } e.c = neu; this.ev.push({ t: 'kaste', i, j, c: neu }); return neu; }
    if (e.p < 0.75) { if (e.satt > 0) return 'satt'; if (s.res.f < 3) return 'teuer'; s.res.f -= 3; e.p = Math.min(0.75, e.p + 0.12); e.satt = 3; this.ev.push({ t: 'fuettern', i, j }); return 'fuettern'; } return 'puppe'; }
  neueLaus(k) { const s = this.s; for (const p of s.plaetze) if (p?.fertig && p.k === 'weide' && p.vieh.length < KAMMERN.weide.platz[p.st - 1]) { p.vieh.push({ k, f: 0.2 }); this.ev.push({ t: 'lausneu', i: s.plaetze.indexOf(p) }); return true; } return false; }
  lausPlatz() { return this.s.plaetze.some(p => p?.fertig && p.k === 'weide' && p.vieh.length < KAMMERN.weide.platz[p.st - 1]); }
  // Zuteilung: Soll gegen Ist, die Horde stellt die Leute
  zuteilen() {
    const s = this.s, W = this.W; if (St.kopfzahl(s) < 9) { // Notbrut: Die Königin zieht die Ersten allein groß
      this.notT = (this.notT || 0) + 0.5; if (this.notT > 7) { this.notT = 0; s.volk.arb++; s.stat.geschluepft++; W.schlupf('arb'); this.ev.push({ t: 'notbrut' }); } if (W.a.length < 3) { s.thron.soll = 0; for (const p of s.plaetze) if (p && p.k !== 'wache') p.soll = 0; } } const eins = (p, i, c) => { const un = W.unterwegs(i), m = St.arbMax(s, i); p.soll = Math.min(p.soll, m); if (p.arb + un < p.soll) W.schickeRein(c, i, p.soll - p.arb - un); while (p.arb > p.soll) { p.arb--; W.schlupf(c, true); } }; eins(s.thron, 't', 'arb'); s.plaetze.forEach((p, i) => { if (p?.fertig && KAMMERN[p.k].arb[0] > 0) eins(p, i, KAMMERN[p.k].soldat ? 'sol' : 'arb'); });
  }
  // ---------- Eindringlinge ----------
  einbruch(dt) {
    const s = this.s, E = s.einbruch; if (s.zeit > E.naechster && !this.ein.length) { const L = Object.keys(EINDRINGLINGE).filter(k => { const Q = EINDRINGLINGE[k]; return s.thron.st >= Q.ab && s.plaetze.some(p => p?.fertig && p.k === Q.will && (Q.will !== 'weide' || p.vieh.length) && (Q.will !== 'brut' || p.brut.some(e => e.p !== undefined))); }); E.naechster = s.zeit + 13 + R() * 14; if (L.length && s.ziel > 7) { const k = L[Math.min(L.length - 1, R() * L.length | 0)], Q = EINDRINGLINGE[k], f = (1 + s.thron.st * 0.45) * (1 + (s.jahr - 1) * 0.4), n = Math.round(Q.n * (Q.n > 1 ? 1 + s.thron.st * 0.22 : 1)); const Z = s.plaetze.map((p, i) => p?.fertig && p.k === Q.will ? i : -1).filter(i => i >= 0), z = Z[R() * Z.length | 0]; for (let j = 0; j < n; j++) this.ein.push({ k, Q, hp: Q.hp * f, max: Q.hp * f, s: Q.s * f, ziel: z, d: -j * 0.75, st: 'rein', cd: 1.5 + R(), id: Math.random(), wank: R() }); E.zahl++; this.ev.push({ t: 'einbruch', k, n }); } }
    if (!this.ein.length) return; const wache = s.plaetze.find(p => p?.k === 'wache' && p.fertig), wn = wache?.arb || 0, bis = 6.4 * St.bissBonus(s), daheim = this.W.hordeNah ? Math.min(12, this.W.a.length * 0.25) : 0; let arb = s.thron.arb; for (const p of s.plaetze) if (p && p.k !== 'wache') arb += p.arb || 0;
    const vorn = this.ein.filter(e => e.d > 0.6).sort((a, b) => b.d - a.d)[0]; if (vorn) { const d = (wn * bis * 0.8 + daheim * bis * 0.6 + arb * 0.35 * STATUR[s.statur]) * dt; vorn.hp -= d; vorn.kampf = wn > 0 || daheim > 0 ? 0.4 : 0; if (wn && R() < vorn.s * 0.02 * dt * 1.2 / St.hpMax(s, 'sol') * 30) { wache.arb--; s.volk.sol--; if (R() < St.heilquote(s)) s.wund.push({ c: 'sol', t: 70 }); else s.stat.tote++; this.ev.push({ t: 'wachtot', i: s.plaetze.indexOf(wache) }); } }
    for (const e of this.ein) { const W = this.weg(e.ziel); if (e.L === undefined) { e.L = 0; for (let i = 1; i < W.length; i++) e.L += H(W[i][0] - W[i - 1][0], W[i][1] - W[i - 1][1]); } const br = e.kampf > 0 ? 0.35 : 1; e.kampf = Math.max(0, (e.kampf || 0) - dt); e.zuckt = Math.max(0, (e.zuckt || 0) - dt * 4);
      if (e.st === 'rein') { e.d += dt * 1.15 * br; if (e.d >= e.L) { e.d = e.L; e.st = 'frisst'; } } else if (e.st === 'frisst') { e.cd -= dt; if (e.cd <= 0) { e.cd = 2.2; this.schaden(e); } } else { e.d -= dt * 1.5 * br; if (e.d <= 0) { e.weg = 1; this.ev.push({ t: 'entkommen', k: e.k }); } }
      if (e.hp <= 0) { e.weg = 1; s.stat.abgewehrt++; const f = Math.round(4 + e.max * 0.12); St.gib(s, 'f', f); this.ev.push({ t: 'erlegt', e, n: f }); } }
    const war = this.ein.length; this.ein = this.ein.filter(e => !e.weg); if (war && !this.ein.length) this.ev.push({ t: 'ruhe' });
  }
  schaden(e) { const s = this.s, p = s.plaetze[e.ziel]; if (!p) { e.st = 'raus'; return; } if (e.k === 'milbe') { const L = p.brut.filter(q => q.p !== undefined); if (L.length) { delete L[R() * L.length | 0].p; this.ev.push({ t: 'verlust', was: 'ei', i: e.ziel }); } } if (e.k === 'larve') { if (p.vieh.length) { p.vieh.splice(R() * p.vieh.length | 0, 1); this.ev.push({ t: 'verlust', was: 'laus', i: e.ziel }); } else e.st = 'raus'; } if (e.k === 'raeuber') { for (const r of ['h', 'f']) { const n = Math.min(s.res[r], 6 + s.res[r] * 0.05); s.res[r] -= n; } e.beute = 1; e.st = 'raus'; this.ev.push({ t: 'verlust', was: 'vorrat', i: e.ziel }); } if (e.k === 'grille') { const j = p.beet.findIndex(b => b.p >= 0); if (j >= 0) p.beet[j] = { p: -1 }; else if (p.arb > 0) { p.arb--; s.volk.arb--; s.stat.tote++; } this.ev.push({ t: 'verlust', was: 'beet', i: e.ziel }); } }
  beisse(e) { const s = this.s; let arb = s.thron.arb; for (const p of s.plaetze) if (p) arb += p.arb || 0; const d = (3 + arb * 0.8) * STATUR[s.statur]; e.hp -= d; e.zuckt = 1; e.kampf = 0.5; this.ev.push({ t: 'hau', e, d: Math.round(d) }); return d; }
}
