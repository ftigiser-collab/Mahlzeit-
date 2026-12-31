// MAHLZEIT – Simulation. Kennt keine Grafik, läuft auch in Node (Tests, Balance).
import { FORMEN, REVIERE, BOSSE } from './daten.js';

export const G = 16, GLIED = 1.12, TIEFE = 24, MAGMA = 17;
export const HUNGER = [0.6, 0.72, -0.3];
const klemm = (v, a, b) => v < a ? a : v > b ? b : v;

export function zufall(seed) { // mulberry32
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export function hoehe(rev, K, x) { let y = 0; for (const [A, f, p] of rev.wellen) y += A * Math.sin(x * K * f + p); return y / K; }
export function steigung(rev, K, x) { let y = 0; for (const [A, f, p] of rev.wellen) y += A * f * Math.cos(x * K * f + p); return y; }

// Reine Bewegung des Kopfes. z = {x,y,a,v,vx,vy,luft,drueckt}. Auch der Testspieler plant damit.
export function bewege(z, halten, dt, c) {
  const h = hoehe(c.rev, c.K, z.x);
  z.drueckt = halten ? z.drueckt + dt : 0;
  if (!z.luft) {
    const wasser = c.rev.medium === 'wasser', tief = h - z.y;
    let ziel = halten ? -1.2 : 0.96;
    const boden = klemm((TIEFE - tief) / 5, 0, 1);         // unten sanft abfangen
    if (ziel < 0) ziel *= boden;
    const w = wasser ? 2.25 : 2.9;
    z.a += klemm(ziel - z.a, -w * dt, w * dt);
    let vz = c.v0 + Math.min(tief * (wasser ? 0.95 : 0.78), 13) * c.sprung + c.schub;
    if (c.rev.medium === 'schlacke' && tief > MAGMA) vz += 9;
    z.v += (vz - z.v) * (vz > z.v ? 1.9 : (wasser ? 0.35 : 0.5)) * dt;
    z.v = Math.min(z.v, 33);
    z.vx = Math.cos(z.a) * z.v; z.vy = Math.sin(z.a) * z.v;
    z.x += z.vx * dt; z.y += z.vy * dt;
    const h2 = hoehe(c.rev, c.K, z.x);
    if (z.y < h2 - TIEFE) z.y = h2 - TIEFE;
    if (z.y > h2 && z.vy > 0) {
      if (wasser && z.v < c.kruste) { z.a = -0.5; z.v *= 0.8; z.y = h2 - 0.3; return 'eis'; }
      z.luft = true; z.vy *= c.absprung; z.v = Math.hypot(z.vx, z.vy); return 'raus';
    }
  } else {
    let g = G;
    if (halten && z.drueckt > 0.12) g *= 2.3;
    else if (c.gleiten && z.vy < 1) g *= 0.3;
    z.vy -= g * dt;
    if (c.gleiten && !halten && z.vy < -4.5) z.vy = -4.5;
    z.x += z.vx * dt; z.y += z.vy * dt;
    z.v = Math.hypot(z.vx, z.vy); z.a = Math.atan2(z.vy, z.vx);
    if (z.y < hoehe(c.rev, c.K, z.x)) { z.luft = false; return 'rein'; }
  }
  return null;
}

let ID = 1;
export class Jagd {
  constructor({ revier = 0, form = 0, organe = {}, endlos = false, seed = 1, neu = false, kammern = {}, start = 0, wunden = [] }) {
    this.rev = REVIERE[revier]; this.revier = revier; this.form = form; this.endlos = endlos;
    this.o = Object.assign({ maul: 1, muskel: 1, panzer: 1, schwanz: 1, druese: 1, sinn: 1 }, organe);
    this.K = klemm(1 + 0.42 * (form - revier), 1, 2.1);
    this.rnd = zufall(seed); this.neu = neu;
    const F = FORMEN[form];
    const ka = this.ka = { naehr: 0, schwarm: 0, gaer: 0, ...kammern }; this.max = F.max; this.masse = Math.min(F.max, F.start * (1 + 0.2 * Math.min(2, ka.naehr))); this.reserve = ka.naehr >= 3; this.wf = this.rev.wf * (this.K > 1 ? 0.92 : 1);
    this.biss = [1.35, 1.8, 2.0, 2.4][this.o.maul - 1];
    this.c = { rev: this.rev, K: this.K, v0: 13.5, schub: 0, kruste: 16.2,
      sprung: [1, 1.08, 1.1, 1.12][this.o.muskel - 1], absprung: [1, 1.17, 1.19, 1.2][this.o.muskel - 1], gleiten: this.o.muskel >= 4 };
    const x0 = start / this.K; this.start = start; this.wunden = wunden; this.z = { x: x0, y: hoehe(this.rev, this.K, x0) - 5, a: 0.4, v: 14, vx: 13, vy: 4, luft: false, drueckt: 0 };
    this.halten = false; this.vorher = false; this.t = 0; this.tempo = 1;
    this.spur = []; for (let i = 0; i < 90; i++) this.spur.push([this.z.x - i * 0.7, this.z.y - i * 0.28]);
    this.glieder = []; this.beute = []; this.schuesse = []; this.saeure = []; this.ev = [];
    this.naechst = x0 + 26; this.muster = 0; this.gesehen = {};
    this.kette = 0; this.ketteT = 0; this.ketteMax = 0; this.sprung = 0; this.sprungMax = 0; this.spruenge = 0; this.hoechst = 0;
    this.bio = 0; this.gefressen = {}; this.gerissen = 0; this.kapselLuft = 0; this.sauber = 0; this.schadenN = 0;
    this.unverw = 0; this.rausch = 0; this.rauschZiel = 10; this.strahlung = 0; this.ladung = 0; this.strahl = 0; this.ruck = this.o.muskel >= 3; this.ruckT = 0;
    this.lupe = 0; this.lupeRest = 0; this.seil = null; this.boss = null; this.bossTot = 0; this.bossN = 0; this.marke = 0;
    this.ende = null; this.grund = null; this.sprungHoehe = 0; this.ankuend = [];
    this.legeGlieder(); this.bernsteinN = 0; this.vorfallN = 0; this.vorfallBei = neu ? 9e9 : start + (this.rev.boss - start) * (0.32 + this.rnd() * 0.4); this.vorfallArt = null; this.beuteKopf = 0;
    for (const f of [0.27, 0.52, 0.8]) if (start >= this.rev.boss * f - 1) this.marke++;
    if (ka.gaer >= 1) { this.kette = 5; this.ketteT = 6; this.ladung = 1; } if (ka.gaer >= 2) this.rausch = 6;
    this.brut = Array.from({ length: ka.schwarm }, (_, i) => ({ i, x: x0 - 6 - i * 5, y: this.z.y, a: 0, ph: i * 2.1, k: 0, d: null, pause: 1 + i, spur: Array.from({ length: 40 }, () => [x0 - 6 - i * 5, this.z.y]) }));
  }
  get dist() { return this.z.x * this.K; }
  h(x) { return hoehe(this.rev, this.K, x); }
  e(t, o = {}) { this.ev.push({ t, ...o }); }
  zahl(...a) { return a.reduce((s, k) => s + (this.gefressen[k] || 0), 0); }

  legeGlieder() {
    const n = Math.max(3, Math.round(this.masse)), g = this.glieder, s = this.spur;
    g.length = n; let i = 0, rest = 0;
    for (let k = 0; k < n; k++) {
      let ziel = k * GLIED - rest;
      while (i < s.length - 1) {
        const dx = s[i][0] - s[i + 1][0], dy = s[i][1] - s[i + 1][1], d = Math.hypot(dx, dy);
        if (rest + d >= k * GLIED || i === s.length - 2) { ziel = (k * GLIED - rest) / (d || 1); break; }
        rest += d; i++;
      }
      const a = s[i], b = s[Math.min(i + 1, s.length - 1)];
      const p = g[k] || (g[k] = { x: 0, y: 0, a: 0 });
      p.x = a[0] + (b[0] - a[0]) * ziel; p.y = a[1] + (b[1] - a[1]) * ziel; p.a = Math.atan2(a[1] - b[1], a[0] - b[0]);
    }
  }

  // ---------- Erzeugen ----------
  neuBeute(typ, x, o = {}) {
    const B = this.rev.beute[typ]; if (!B) return null;
    const K = this.K, d = { id: ID++, typ, B, art: B.art, x, y: 0, vx: 0, vy: 0, r: B.r / K, hart: B.hart, hp: 0, zu: 'normal', t: 0, ph: this.rnd() * 6.28, takt: 1 + this.rnd() * (B.takt || 1), rot: 0, ...o };
    if (this.o.sinn >= 4 && this.rnd() < 0.09 && !o.keinGold) d.gold = true;
    if (B.h) d.hoch = (B.h[0] + this.rnd() * (B.h[1] - B.h[0])) / K;
    if (B.art === 'fuss') d.vx = 0.6 * (this.rnd() - 0.3);
    if (B.art === 'leicht') d.vx = (B.tempo || 5.5) * (0.85 + this.rnd() * 0.3);
    if (B.art === 'schwer') d.vx = 2.2;
    if (B.art === 'flug' || B.art === 'schild') d.vx = 4.5 + this.rnd() * 2;
    if (B.art === 'jaeger') { d.vx = 7; d.x += 6; }
    if (B.art === 'bahn') { d.vx = 9; }
    if (B.art === 'kapsel') { d.y = 42; d.vy = -13; d.zu = 'fall'; }
    d.y = d.y || this.bodenY(d);
    this.beute.push(d); if (!this.gesehen[typ]) { this.gesehen[typ] = 1; }
    return d;
  }
  bodenY(d) {
    const h = this.h(d.x);
    if (d.hoch) return h + d.hoch + Math.sin(this.t * 1.7 + d.ph) * 0.5 / this.K;
    if (d.art === 'bunker') return h - d.tief;
    if (d.art === 'bahn') return h - 8;
    if (d.art === 'turm') return h + d.r * 0.8;
    return h + d.r * 0.75;
  }
  bernstein(x0, y0, x1, y1, n, bauch = 0) {
    for (let i = 0; i < n; i++) { const k = i / Math.max(1, n - 1), x = x0 + (x1 - x0) * k; this.beute.push({ id: ID++, typ: 'bernstein', art: 'bernstein', x, y: this.h(x) + y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * bauch, r: 0.75, hart: 0, zu: 'fest', ph: i * 0.5, vx: 0, vy: 0, t: 0 }); }
  }
  fels(x, tief, r) { this.beute.push({ id: ID++, typ: 'fels', art: 'fels', x, y: this.h(x) - tief, r, hart: 4, hp: 3, zu: 'fest', ph: this.rnd() * 6, vx: 0, vy: 0, t: 0 }); }
  mine(x) { this.beute.push({ id: ID++, typ: 'mine', art: 'mine', x, y: this.h(x) + 0.1, r: 0.75, hart: 4, zu: 'fest', ph: 0, vx: 0, vy: 0, t: 0 }); }

  erzeuge() {
    const vorn = 62;
    while (this.naechst < this.z.x + vorn) {
      const x = this.naechst, p = klemm((this.dist + 60) / this.rev.boss, 0, this.endlos ? 3 : 1.1), R = this.rnd, B = this.rev.beute;
      let weite = 20;
      if (this.neu && this.muster < 4) { // die allerersten Meter sind gebaut, nicht gewürfelt
        const m = this.muster;
        if (m === 0) { this.bernstein(x, -4, x + 20, -4, 9, -6.5); weite = 26; }
        if (m === 1) { for (let i = 0; i < 6; i++) this.neuBeute('fuss', x + i * 1.6); weite = 24; }
        if (m === 2) { this.bernstein(x, -4, x + 20, -4, 9, -8); this.neuBeute('leicht', x + 22, { vx: 3 }); weite = 34; }
        if (m === 3) { for (let i = 0; i < 5; i++) this.neuBeute('fuss', x + i * 1.6); this.neuBeute('flug', x + 14); weite = 28; }
      } else if (!(this.boss && !this.boss.tot) && x * this.K >= this.vorfallBei) {
        weite = this.vorfall(x);
      } else if (this.boss && !this.boss.tot) {
        if (R() < 0.6) this.bernstein(x, -5, x + 14, -5, 6, -5);
        weite = 26;
      } else {
        const wahl = [];
        const w = (g, f) => { if (g > 0) wahl.push([g, f]); };
        w(3 - p, () => { const n = 4 + (R() * 4 | 0); for (let i = 0; i < n; i++) this.neuBeute('fuss', x + i * 1.4 + R()); return 15; });
        w(2.6, () => { const n = 2 + (R() * 2.4 | 0); for (let i = 0; i < n; i++) this.neuBeute('leicht', x + i * 4.2); return 19; });
        w(1.9, () => { const t = 7 + R() * 8; this.bernstein(x, -3, x + 22, -3, 10, -t); if (R() < 0.5 + p * 0.3) this.neuBeute('flug', x + 30); return 25; });
        w(1.5 + p, () => { const n = 1 + (R() * (1.4 + p) | 0); for (let i = 0; i < n; i++) this.neuBeute('flug', x + i * 6); if (R() < 0.6) for (let i = 0; i < 3; i++) this.neuBeute('fuss', x + 3 + i * 1.5); return 18; });
        w(p > 0.1 ? 0.7 + p * 1.1 : 0, () => { this.neuBeute('schwer', x + 4); for (let i = 0; i < 3; i++) this.neuBeute('fuss', x + 8 + i * 1.5); return 19; });
        w(p > 0.27 ? 0.6 + p : 0, () => { this.neuBeute('jaeger', x + 6); if (R() < 0.5) this.neuBeute('leicht', x + 4); return 19; });
        w(p > 0.52 ? 0.5 + p * 0.7 : 0, () => { this.neuBeute('turm', x + 6); if (R() < 0.6) { this.mine(x - 1); } for (let i = 0; i < 2; i++) this.neuBeute('fuss', x + 10 + i * 1.5); return 21; });
        w((this.rev.id === 'oed' ? 1.5 : 0.8) * (p > 0.12 ? 1 : 0), () => {
          const n = 1 + (R() * (this.rev.id === 'oed' ? 3 : 2) | 0);
          for (let i = 0; i < n; i++) { const r = 1.4 + R() * 1.6; this.fels(x + 4 + i * 8, r + 1.5 + R() * 13, r); }
          this.bernstein(x + 2, -7 - R() * 6, x + 18, -7 - R() * 6, 6); return 22; });
        w(p > 0.2 ? 0.55 : 0, () => { const n = 1 + (R() * (1 + p) | 0); for (let i = 0; i < n; i++) this.mine(x + i * 6); for (let i = 0; i < 3; i++) this.neuBeute('fuss', x + 2.5 + i * 1.3); return 16; });
        const ex = B.extra?.art;
        w(p > 0.08 && ex ? (ex === 'kapsel' ? (p > 0.25 ? 1.5 : 0) : ex === 'schild' ? (p > 0.27 ? 0.95 : 0) : 0.75) : 0, () => {
          if (ex === 'schild') { this.neuBeute('extra', x + 6); this.neuBeute('leicht', x + 3); this.neuBeute('leicht', x + 8); this.neuBeute('flug', x + 10); return 22; }
          if (ex === 'kapsel') { this.neuBeute('extra', x - 4); if (R() < p * 0.6) this.neuBeute('extra', x + 6, { y: 52 }); return 17; }
          this.neuBeute('extra', x + 3); if (ex === 'fass') { this.neuBeute('extra', x + 6); } return 14; });
        if (B.tief?.art === 'bunker') w(p > 0.5 ? 0.9 : 0, () => { this.neuBeute('tief', x + 8, { tief: 8 + R() * 7, keinGold: true }); return 20; });
        if (B.tief?.art === 'bahn') w(p > 0.05 ? 1.1 : 0, () => { for (let i = 0; i < 5; i++) this.neuBeute('tief', x + i * 3.5, { zug: i, keinGold: true }); return 20; });
        let s = 0; for (const [g] of wahl) s += g; let k = R() * s;
        for (const [g, f] of wahl) { k -= g; if (k <= 0) { weite = f(); break; } }
        weite *= (1.12 - 0.22 * Math.min(p, 1.5));
      }
      this.muster++; this.naechst = x + weite / Math.pow(this.K, 0.75);
    }
  }

  // Einmal je Jagd passiert etwas Besonderes (endlos: immer wieder)
  vorfall(x) {
    const R = this.rnd, L = ['karawane', 'schwarm', 'stampede', 'ader', 'kopfgeld'].filter(a => a !== this.vorfallArt && (a !== 'kopfgeld' || this.o.muskel >= 2 || this.revier > 0)), a = L[R() * L.length | 0]; this.vorfallArt = a; this.vorfallN++; this.vorfallBei = this.endlos ? x * this.K + 420 + R() * 260 : 9e9; this.e('vorfall', { art: a }); let w = 40;
    if (a === 'karawane') { for (let i = 0; i < 13; i++) this.neuBeute(i === 12 ? 'schwer' : 'leicht', x + 10 + i * 3.6, { vx: 4.2 }); w = 58; }
    if (a === 'schwarm') { for (let i = 0; i < 16; i++) { const d = this.neuBeute('flug', x + 12 + i * 2.7, { vx: 3.2, still: true }); d.hoch = (4.5 + 5.5 * (0.5 + 0.5 * Math.sin(i * 0.62))) / this.K; } w = 60; }
    if (a === 'stampede') { for (let i = 0; i < 30; i++) this.neuBeute('fuss', x + 10 + i * 1.25 + R(), { herde: true, vx: -2 }); w = 54; }
    if (a === 'ader') { for (let k = 0; k < 3; k++) this.bernstein(x + 8 + k * 16, -4, x + 22 + k * 16, -4, 13, -6 - k * 3.5); w = 62; }
    if (a === 'kopfgeld') { const d = this.neuBeute('jaeger', x + 14, { kopfgeld: true, keinGold: true }); d.gold = false; d.r *= 1.35; d.leben = 3; d.hoch = 12 / this.K; this.jaegerT = 0; w = 30; }
    return w;
  }
  // ---------- Fressen, Schaden ----------
  mult() { const k = this.kette; return (k >= 90 ? 5 : k >= 50 ? 4 : k >= 25 ? 3 : k >= 10 ? 2 : 1); }
  friss(d, art = 'biss') {
    d.zu = 'weg';
    const bern = d.typ === 'bernstein', B = d.B;
    let bio = bern ? 1 : d.typ === 'fels' ? 6 : d.typ === 'mine' ? 5 : B.bio;
    let ms = bern ? 0.24 : d.typ === 'fels' || d.typ === 'mine' ? 0.4 : B.masse;
    if (bern && this.o.sinn >= 2) { bio *= 2; ms *= 1.5; }
    if (d.gold) bio *= 5; if (d.kopfgeld) { bio *= 9; this.beuteKopf++; this.rausch = Math.max(this.rausch, 4); this.e('kopfgeld', { x: d.x, y: d.y }); }
    if (d.art === 'kapsel' && d.fallend) { bio *= 3; this.kapselLuft++; }
    if (art === 'brut') { bio *= 0.7; ms *= 0.7; }
    if (art === 'spiess') { bio *= 0.6; ms *= 0.6; }
    if (this.strahlung > 0) bio *= 2;
    if (bern) this.bernsteinN++;
    if (!bern) {
      this.kette++; this.ketteT = this.ketteDauer();
      if (d.art === 'stampfer') this.kette += 3;
      this.ketteMax = Math.max(this.ketteMax, this.kette);
      if (this.z.luft) { this.sprung++; this.sprungMax = Math.max(this.sprungMax, this.sprung); if (this.o.muskel >= 4) this.ruck = true; }
      const a = d.art; this.gefressen[a] = (this.gefressen[a] || 0) + 1; this.gefressen['_' + d.typ] = (this.gefressen['_' + d.typ] || 0) + 1;
      this.ladung = Math.min(1, this.ladung + 0.07 + B?.masse * 0.02 || this.ladung + 0.07);
      if (this.kette >= this.rauschZiel && this.t > (this.rauschAb || 0)) { this.rausch = 5.5; this.rauschAb = this.t + 17; this.rauschZiel = this.kette + 20; this.e('rausch'); }
      if (d.art === 'fass') { this.strahlung = 5; this.e('strahlung'); }
    }
    const m = bern ? 1 : this.mult(), wert = bio * m * this.rev.bioF * (this.endlos ? 1.15 : 1) / Math.pow(this.K, 1.6);
    this.bio += wert; this.masse = Math.min(this.max, this.masse + ms * this.wf / Math.pow(this.K, 0.8));
    this.e('friss', { x: d.x, y: d.y, r: d.r, art: d.art, typ: d.typ, gold: d.gold, wert, m, k: this.kette, wie: art, luft: this.z.luft, vx: d.vx });
  }
  ketteDauer() { return (this.o.sinn >= 4 ? 5.6 : 2.8); }
  schaden(n, grund, x, y) {
    if (this.unverw > 0 || this.rausch > 0 || this.ende) return false;
    n *= this.wf * (this.o.panzer >= 2 ? 0.5 : 1);
    this.masse -= n; this.unverw = 0.55; this.schadenN++; this.letzterGrund = grund;
    this.e('schaden', { n, x: x ?? this.z.x, y: y ?? this.z.y, grund });
    if (this.masse <= 1.5) this.stirb(grund);
    return true;
  }
  stirb(g) { if (this.ende) return; if (this.reserve) { this.reserve = false; this.masse = this.max * 0.4; this.unverw = 1.5; this.e('reserve'); return; } this.ende = 'tot'; this.grund = g; this.masse = Math.max(this.masse, 2); this.e('tot', { grund: g }); }
  haerte(d) { if (d.kopfgeld && d.leben > 1) return 9; return d.hart + (d.schutz ? 2 : 0) - (d.weich > 0 ? 2 : 0) - (this.rausch > 0 ? 9 : 0) - (d.zu === 'stumm' ? 1 : 0); }

  beissen(d) {
    if (d.typ === 'mine') { if (this.o.maul >= 4 || this.rausch > 0) return this.friss(d); d.zu = 'weg'; this.e('knall', { x: d.x, y: d.y, g: 1.4 }); return this.schaden(2.4, 'mine', d.x, d.y); }
    const h = this.haerte(d);
    if (d.kopfgeld && d.leben > 1) { d.leben -= this.z.v > 22 || this.o.maul > d.hart ? 1.5 : 1; d.sperre = 0.9; this.kette++; this.ketteT = this.ketteDauer(); this.e('teil', { x: d.x, y: d.y, r: d.r, hp: d.leben, n: 'Kopfgeldjäger' }); if (d.leben > 0.4) return; }
    if (h <= this.o.maul || d.kopfgeld) return this.friss(d);
    const wucht = 1 + (this.z.v > 21.5 ? 1 : 0) + (this.z.v > 27 ? 1 : 0);
    d.riss = (d.riss || 0) + wucht;
    if (d.riss >= h - this.o.maul + 1) { this.e('knack', { x: d.x, y: d.y, r: d.r }); return this.friss(d); }
    d.sperre = 0.5;
    if (d.art === 'fels') { this.z.v *= 0.6; this.z.a = this.z.y > d.y ? 0.7 : -0.7; this.schaden(1.1, 'fels', d.x, d.y); }
    else { this.z.v *= 0.75; if (this.z.luft) { this.z.vy = -3; this.z.vx *= 0.8; } this.schaden(0.8, 'hart', d.x, d.y); }
    this.e('hart', { x: d.x, y: d.y, r: d.r, art: d.art });
  }

  welle(x, r, kraft, bis, laut = true) { // wirft Beute in die Luft
    let n = 0;
    for (const d of this.beute) {
      if (d.zu !== 'normal' || d.hoch || d.art === 'bunker' || d.art === 'bahn' || d.art === 'turm' || d.hart > bis) continue;
      const a = Math.abs(d.x - x); if (a > r) continue;
      d.zu = 'wurf'; d.vy = kraft * (1 - 0.45 * a / r) * (d.art === 'schwer' ? 0.75 : 1); d.vx = d.vx * 0.4 + (d.x - x) * 0.25 + this.z.vx * 0.42; d.y += 0.3; d.dreh = (this.rnd() - 0.5) * 7; n++;
    }
    if (laut) this.e('welle', { x, r, n });
    return n;
  }
  knopf() {
    const s = this.o.druese; if (s < 2 || this.ladung < 1 || this.ende) return false;
    this.ladung = 0; const z = this.z;
    if (s === 2) { for (let i = 0; i < 7; i++) { const a = klemm(z.a * 0.4, -0.2, 0.7) + 0.62 - i * 0.13, v = 25 + i * 1.6; this.saeure.push({ x: z.x + 1, y: Math.max(z.y, this.h(z.x) + 0.6), vx: Math.cos(a) * v + z.vx * 0.3, vy: Math.sin(a) * v, t: 0 }); } this.e('saeure', { x: z.x, y: z.y }); }
    if (s === 3) {
      for (const d of this.beute) { if (d.zu === 'fest' || d.zu === 'weg' || Math.abs(d.x - z.x) > 48) continue; d.weich = 6; if (d.hoch || d.zu === 'fall') { d.zu = 'wurf'; d.vy = 2; d.vx = z.vx * 0.55; d.dreh = (this.rnd() - 0.5) * 6; d.gestuerzt = true; d.hochAlt = d.hoch; } else if (d.zu === 'normal') { d.zu = 'stumm'; d.t = 3.5; } }
      this.schuesse.length = 0; if (this.boss) { this.boss.takt = Math.max(this.boss.takt, 3.5); this.boss.schild = 0; }
      this.e('schrei', { x: z.x, y: z.y });
    }
    if (s === 4) { this.strahl = 2.2; this.e('strahl', { x: z.x, y: z.y }); }
    return true;
  }

  schuss(art, x, y, vx, vy, o = {}) { this.schuesse.push({ art, x, y, vx, vy, t: 0, r: art === 'kugel' ? 0.3 : 0.55, ...o }); }
  feuere(d) {
    const z = this.z, B = d.B, sicht = z.luft || this.h(z.x) - z.y < 1.5, wf = 1;
    if (B.feuer === 'bombe') { if (Math.abs(d.x - z.x) < 9 && d.x > z.x - 3) { this.schuss('bombe', d.x, d.y - d.r, d.vx * 0.9, -2, { zuender: 5 + this.rnd() * 7 }); return true; } return false; }
    if (!sicht) return false;
    const dx = z.x - d.x, dy = z.y - d.y, e = Math.hypot(dx, dy); if (e > 27 || e < 3) return false;
    if (B.feuer === 'kugel') { const v = 15, t = e / v, ax = dx + z.vx * t * 0.7, ay = dy + z.vy * t * 0.35, l = Math.hypot(ax, ay) || 1; this.schuss('kugel', d.x, d.y + d.r * 0.4, ax / l * v, ay / l * v, { von: d.id }); return true; }
    if (B.feuer === 'rakete') { this.schuss('rakete', d.x, d.y, -4, -2, { von: d.id, a: Math.atan2(dy, dx) }); return true; }
    if (B.feuer === 'harpune' && !this.seil) { const v = 23, l = e / v, ax = dx + z.vx * l * 0.8, ay = dy + 2, q = Math.hypot(ax, ay) || 1; this.schuss('harpune', d.x, d.y + d.r * 0.5, ax / q * v, ay / q * v, { von: d.id }); return true; }
    return false;
  }

  // ---------- Schritt ----------
  step(dt) {
    if (this.ende === 'fertig') return;
    const z = this.z, c = this.c;
    this.t += dt;
    if (this.halten && !this.vorher) { this.tippT = this.t; this.tippLuft = z.luft; } const getippt = !this.halten && this.vorher && this.tippLuft && this.t - this.tippT < 0.24; this.vorher = this.halten;
    if (this.ende === 'tot') { this.nachT = (this.nachT || 0) + dt; this.halten = true; }
    c.schub = (this.rausch > 0 ? 4 : 0) - (this.seil ? 5 : 0);
    if (getippt && z.luft && this.ruck && this.o.muskel >= 3 && !this.ende) this.luftruck();
    const hv = this.h(z.x), ev = bewege(z, this.halten && !(this.ruckT > 0), dt, c);
    this.ruckT = Math.max(0, this.ruckT - dt);
    if (z.luft) { const hh = z.y - this.h(z.x); this.sprungHoehe = Math.max(this.sprungHoehe, hh); this.hoechst = Math.max(this.hoechst, hh); }
    if (ev === 'raus') this.tauchAuf();
    if (ev === 'rein') this.tauchEin();
    if (ev === 'eis') { this.e('eis', { x: z.x, y: z.y }); }
    // Spur
    const s0 = this.spur[0]; if (Math.hypot(z.x - s0[0], z.y - s0[1]) > 0.35) { this.spur.unshift([z.x, z.y]); if (this.spur.length > 260) this.spur.pop(); } else { this.spur[0] = this.spur[0]; }
    this.spur.unshift([z.x, z.y]); this.legeGlieder(); this.spur.shift();
    if (this.ende === 'tot') { this.bewegeAlles(dt); return; }
    // Hunger
    const p = Math.min(this.dist / this.rev.boss, this.endlos ? 4 : 1.15);
    let hunger = (HUNGER[0] + HUNGER[1] * p * (this.K > 1 ? 1 : this.rev.hunger) + (this.boss && !this.boss.tot ? HUNGER[2] : 0) + (this.endlos ? Math.max(0, this.t - 110) * 0.006 : 0)) * this.wf;
    if (this.strahlung > 0) hunger *= 2; if (this.seil) hunger += 0.9 * this.wf; if (this.rausch > 0) hunger *= 0.3;
    if (this.neu && this.dist < 90) hunger *= 0.4;
    if (this.boss?.tot) hunger = 0;
    this.masse -= hunger * dt; if (this.masse <= 1.6) this.stirb('hunger');
    if (this.rev.medium === 'schlacke' && this.h(z.x) - z.y > MAGMA) { this.brand = (this.brand || 0) + dt; if (this.brand > 0.5) { this.brand = 0; this.schaden(0.5, 'magma'); } }
    this.unverw = Math.max(0, this.unverw - dt); this.rausch = Math.max(0, this.rausch - dt); this.strahlung = Math.max(0, this.strahlung - dt);
    if (this.o.druese >= 2) this.ladung = Math.min(1, this.ladung + dt * 0.035);
    if (this.kette > 0) { this.ketteT -= dt * (this.rausch > 0 ? 0.4 : 1); if (this.ketteT <= 0) this.ketteEnde(); }
    if (this.strahl > 0) this.glut(dt);
    // Harpunenseil
    if (this.seil) {
      const q = this.seil.d; this.seil.t += dt;
      if (!q || q.zu === 'weg' || q.x < z.x - 40) this.seil = null;
      else if (this.h(z.x) - z.y > 9) { this.seil = null; this.gerissen++; q.weich = 9; q.zu = 'wurf'; q.vy = 9; q.vx = z.vx * 0.8; q.dreh = 4; q.x = Math.max(q.x, z.x + 7); this.e('riss', { x: q.x, y: q.y }); }
    }
    this.erzeuge(); this.bewegeAlles(dt); this.brutSchritt(dt); this.kollision(dt); this.zeitlupe(dt); this.bossSchritt(dt);
    // Marken
    const f = this.dist / this.rev.boss; if (this.marke < 3 && f >= [0.27, 0.52, 0.8][this.marke] && !this.endlos) { this.e('marke', { n: this.marke }); this.marke++; }
    if (!this.boss && !this.bossTot && !this.endlos && f >= 1) this.starteBoss();
    if (this.endlos && !this.boss && this.dist > this.rev.boss * (1.2 + this.bossN * 1.3)) this.starteBoss();
  }
  luftruck() {
    const z = this.z; let ziel = null, best = 17;
    for (const d of this.beute) { if (d.zu === 'fest' || d.zu === 'weg' || d.typ === 'bernstein') continue; const dx = d.x - z.x, dy = d.y - z.y, e = Math.hypot(dx, dy); if (dx > -1 && e < best && this.haerte(d) <= this.o.maul && d.y > this.h(d.x) - 1) { best = e; ziel = d; } }
    if (this.boss && !this.boss.tot) { let bb = 19; for (const T of this.bossZiele()) { const e = Math.hypot(T.x - z.x, T.y - z.y); if (T.x > z.x - 3 && e < bb && !(T.T?.sperre > 0)) { bb = best = e; ziel = T; } } }
    let a = 0.55; if (ziel) a = klemm(Math.atan2(ziel.y + (ziel.vy || 0) * 0.15 - z.y, ziel.x + (ziel.vx || 0) * best / 27 - z.x), -1.2, 1.25);
    const v = Math.max(26, z.v); z.vx = Math.cos(a) * v; z.vy = Math.sin(a) * v; z.v = v; z.a = a; this.ruck = false; this.ruckT = 0.22; z.drueckt = 0; this.e('ruck', { x: z.x, y: z.y, a });
  }
  tauchAuf() {
    const z = this.z; this.spruenge++; this.sprung = 0; this.sprungHoehe = 0; this.ruck = this.o.muskel >= 3;
    const n = z.v > 16.5 ? this.welle(z.x + 1.5, (3.2 + (z.v - 16) * 0.28), 9 + (z.v - 16) * 0.5, 1 + (z.v > 24 ? 1 : 0), false) : 0;
    this.e('auf', { x: z.x, y: z.y, v: z.v, n });
  }
  tauchEin() {
    const z = this.z, m = Math.atan(steigung(this.rev, this.K, z.x)), beta = m - Math.atan2(z.vy, z.vx), vn = z.v; let guete;
    if (beta > 0.98) { guete = 2; z.v = Math.min(z.v, 29) + 1.5; this.sauber++; if (this.kette) this.ketteT = Math.max(this.ketteT, this.ketteDauer()); }
    else if (beta < 0.5) { guete = 0; z.v *= 0.6; this.ketteEnde(); }
    else { guete = 1; z.v *= 0.9; }
    z.v = klemm(z.v, 9, 31); z.a = klemm(z.a, -1.25, -0.15);
    const s = this.o.schwanz; let n = 0;
    if (s >= 2 && this.sprungHoehe > 1.5) n = this.welle(z.x + 3, 11, 12.5, 2);
    if (s >= 3 && this.sprungHoehe > 1.5) { let k = 0; for (const d of this.beute) if (d.zu !== 'weg' && d.B && d.y > this.h(d.x) + 3 && Math.abs(d.x - z.x) < 15 && d.y - this.h(d.x) < this.sprungHoehe + 6 && this.haerte(d) <= this.o.maul + 1 && k < 4) { k++; this.friss(d, 'sichel'); } this.e('sichel', { x: z.x - 2, y: this.h(z.x), h: this.sprungHoehe, k }); }
    if (s >= 4 && this.sprungHoehe > 1.5) this.blitz();
    this.e('ein', { x: z.x, y: z.y, guete, v: vn, hoch: this.sprungHoehe, n, sprung: this.sprung }); this.sprung = 0;
  }
  blitz() {
    let x = this.z.x, y = this.h(x), pfad = [[x, y]], n = 0; const dran = new Set();
    while (n < 6) { let b = null, be = 15; for (const d of this.beute) { if (d.zu === 'weg' || dran.has(d.id) || !d.B || d.art === 'bahn' || d.art === 'bunker') continue; const e = Math.hypot(d.x - x, d.y - y); if (e < be) { be = e; b = d; } } if (!b) break; dran.add(b.id); x = b.x; y = b.y; pfad.push([x, y]); n++; if (this.haerte(b) <= this.o.maul) this.friss(b, 'blitz'); else { b.weich = 5; b.zu = b.zu === 'normal' ? 'stumm' : b.zu; b.t = 3; } }
    if (this.boss && !this.boss.tot) { const T = this.bossZiele()[0]; if (T && Math.abs(T.x - this.z.x) < 18) { pfad.push([T.x, T.y]); this.teilTreffer(T, 1); } }
    if (pfad.length > 1) this.e('blitz', { pfad });
  }
  glut(dt) {
    this.strahl -= dt; const z = this.z, ca = Math.cos(z.a), sa = Math.sin(z.a);
    const trifft = (x, y, r) => { const dx = x - z.x, dy = y - z.y, l = dx * ca + dy * sa, q = Math.abs(-dx * sa + dy * ca); return l > -1 && l < 34 && q < r + 1.6; };
    for (const d of this.beute) if (d.zu !== 'weg' && d.typ !== 'bernstein' && trifft(d.x, d.y, d.r)) { d.glut = (d.glut || 0) + dt; if (d.glut > 0.06) this.friss(d, 'glut'); }
    this.schuesse = this.schuesse.filter(s => !trifft(s.x, s.y, 1));
    if (this.boss && !this.boss.tot) { this.boss.brenn = (this.boss.brenn || 0) + dt; if (this.boss.brenn > 0.4) for (const T of this.bossZiele()) if (trifft(T.x, T.y, T.r)) { this.boss.brenn = 0; this.teilTreffer(T, 1); break; } }
  }
  ketteEnde() { if (this.kette >= 4) this.e('ketteEnde', { k: this.kette }); this.kette = 0; this.rauschZiel = 10; }

  bewegeAlles(dt) {
    const z = this.z, B = this.beute; let schilde = null;
    for (const d of B) if (d.art === 'schild' && d.zu === 'normal') (schilde ||= []).push(d);
    const flach = !z.luft && this.h(z.x) - z.y < 7;
    for (const d of B) {
      if (d.zu === 'weg' || d.zu === 'fest') continue;
      d.sperre = Math.max(0, (d.sperre || 0) - dt); if (d.weich > 0) d.weich -= dt;
      d.schutz = false; if (schilde && d.art !== 'schild') for (const s of schilde) if (Math.abs(s.x - d.x) < 9 && Math.abs(s.y - d.y) < 14) { d.schutz = true; break; }
      if (d.zu === 'normal') {
        if (d.art === 'fuss') { const dx = d.x - z.x; const angst = !d.herde && Math.abs(dx) < 15 && (flach || z.luft); if (d.herde) d.vxr = -3.2; const v = angst ? (dx > 0 ? 3.6 : -3.4) : d.vxr || (d.vxr = 0.7 * Math.sin(d.ph)); d.vx += (v - d.vx) * 4 * dt; d.angst = angst; }
        if (d.art === 'jaeger') { d.t += dt; const zx = d.t < (d.kopfgeld ? 26 : 9) ? z.x + 9 + 5 * Math.sin(d.t * 0.8 + d.ph) : z.x + 90; d.vx += (klemm((zx - d.x) * 0.8, -4, 17) - d.vx) * 1.4 * dt; }
        d.x += d.vx * dt; const y = this.bodenY(d); d.y = d.hoch ? d.y + (y - d.y) * Math.min(1, 3 * dt) : y; d.rot = 0;
        if (d.B.feuer && !this.ende && !d.still) { d.takt -= dt; if (d.takt <= 0) { if (this.feuere(d)) { d.takt = d.B.takt * (0.8 + this.rnd() * 0.5); this.e('feuer', { x: d.x, y: d.y, art: d.B.feuer }); } else d.takt = 0.25; } }
      } else if (d.zu === 'wurf') {
        d.vy -= G * 0.82 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.rot += (d.dreh || 0) * dt; const h = this.h(d.x) + d.r * 0.75;
        if (d.y < h && d.vy < 0) { d.y = h; d.zu = 'stumm'; d.t = 1.3; d.rot = 0; if (d.gestuerzt) { d.liegt = true; d.t = 30; d.vx = 0; d.hoch = 0; this.e('absturz', { x: d.x, y: d.y, r: d.r }); } else this.e('staub', { x: d.x, y: d.y, r: d.r }); if (d.art === 'leicht' && !d.liegt) d.vx = 4.5; }
      } else if (d.zu === 'stumm') { d.t -= dt; if (d.hoch) { d.y -= 0; } if (d.t <= 0) d.zu = 'normal'; }
      else if (d.zu === 'fall') { // Kapsel
        if (d.vxz === undefined) { d.vxz = 1; d.zielX = d.x; }
        const nah = d.x - z.x < 26; if (nah || d.los) { d.los = true; d.fallend = true; d.y += d.vy * dt; if (d.y < this.h(d.x) + d.r * 0.6) { d.fallend = false; d.zu = 'normal'; d.y = this.h(d.x) + d.r * 0.7; this.e('knall', { x: d.x, y: d.y, g: 1.6 }); if (Math.hypot(z.x - d.x, z.y - d.y) < 4.5) this.schaden(1.8, 'kapsel', d.x, d.y); for (let i = 0; i < 3; i++) this.neuBeute('fuss', d.x + 1.5 + i, { keinGold: true }); } }
      }
    }
    // aufräumen
    const weg = z.x - 34; let j = 0; for (let i = 0; i < B.length; i++) { const d = B[i]; if (d.zu !== 'weg' && d.x > weg && d.x < z.x + 95) B[j++] = d; } B.length = j;
    this.bewegeSchuesse(dt);
  }
  bewegeSchuesse(dt) {
    const S = this.schuesse, z = this.z; let j = 0;
    for (let i = 0; i < S.length; i++) {
      const s = S[i]; s.t += dt; let weg = s.t > 7;
      if (s.art === 'rakete') { const zi = Math.atan2(z.y - s.y, z.x - s.x), d = Math.atan2(Math.sin(zi - s.a), Math.cos(zi - s.a)); s.a += klemm(d, -1.9 * dt, 1.9 * dt); const v = Math.min(19, 8 + s.t * 7); s.vx = Math.cos(s.a) * v; s.vy = Math.sin(s.a) * v; if (s.t > 3.6) { weg = true; this.e('knall', { x: s.x, y: s.y, g: 0.8 }); } }
      if (s.art === 'bombe' || s.art === 'moerser') s.vy -= (s.unten ? 0 : 11) * dt;
      s.x += s.vx * dt; s.y += s.vy * dt; const h = this.h(s.x);
      if (s.y < h) {
        if (s.art === 'bombe') { if (!s.unten) { s.unten = true; s.vx *= 0.2; s.vy = -9; this.e('staub', { x: s.x, y: h, r: 1 }); } if (h - s.y > s.zuender) { weg = true; this.knallt(s, 4.2, 1.9, 'bombe'); } }
        else if (s.art === 'moerser') { weg = true; this.knallt(s, 3.4, 1.7, 'bombe'); }
        else if (s.art === 'rakete') { if (h - s.y > 2.5) { weg = true; this.knallt(s, 2.6, 1.4, 'rakete'); } }
        else if (h - s.y > 1.2) weg = true;
      }
      if (!weg && !this.ende) {
        const R = s.r; let hit = Math.hypot(s.x - z.x, s.y - z.y) < R + 1.05;
        if (!hit && !s.zurueck) for (let k = 2; k < this.glieder.length; k += 2) { const g = this.glieder[k]; if (Math.abs(g.x - s.x) < 1.2 && Math.abs(g.y - s.y) < 1.2) { hit = true; break; } }
        if (hit && !s.zurueck) {
          if (s.art === 'bombe' || s.art === 'moerser') { weg = true; this.knallt(s, 4, 1.9, 'bombe'); }
          else if (this.o.panzer >= 4 && s.art !== 'harpune') { s.zurueck = true; const q = this.beute.find(b => b.id === s.von), a = q ? Math.atan2(q.y - s.y, q.x - s.x) : Math.atan2(-s.vy, -s.vx); s.vx = Math.cos(a) * 26; s.vy = Math.sin(a) * 26; s.art = 'kugel'; s.t = 0; this.e('prall', { x: s.x, y: s.y }); }
          else if (s.art === 'harpune') { weg = true; const q = this.beute.find(b => b.id === s.von); if (q && !this.rausch && this.schaden(0.5, 'harpune', s.x, s.y)) { this.seil = { d: q, t: 0 }; this.e('seil', { x: s.x, y: s.y }); } else if (s.boss) this.schaden(1.0, 'harpune', s.x, s.y); }
          else { weg = true; this.schaden(s.art === 'rakete' ? 1.5 : 0.75, s.art, s.x, s.y); if (s.art === 'rakete') this.e('knall', { x: s.x, y: s.y, g: 0.8 }); }
        }
        if (s.zurueck) for (const d of this.beute) if (d.B && d.zu !== 'weg' && Math.hypot(d.x - s.x, d.y - s.y) < d.r + 0.6) { weg = true; d.weich = 5; d.riss = 9; this.e('knall', { x: s.x, y: s.y, g: 0.7 }); if (d.hoch) { d.zu = 'wurf'; d.vy = 3; d.dreh = 4; d.gestuerzt = true; } break; }
      }
      if (!weg && s.x > z.x - 45 && s.x < z.x + 80 && s.y > -40) S[j++] = s;
    }
    S.length = j;
    const A = this.saeure; j = 0;
    for (const s of A) { s.t += dt; s.vy -= 20 * dt; s.x += s.vx * dt; s.y += s.vy * dt; let weg = s.t > 3;
      for (const d of this.beute) if (d.B && d.zu !== 'weg' && Math.hypot(d.x - s.x, d.y - s.y) < d.r + 1.7) { if (this.haerte(d) - 0 <= 1) this.friss(d, 'saeure'); else { d.weich = 8; d.riss = (d.riss || 0) + 1; } }
      if (this.boss && !this.boss.tot) for (const T of this.bossZiele()) if (Math.hypot(T.x - s.x, T.y - s.y) < T.r + 1) { this.teilTreffer(T, 0.5); weg = true; break; }
      if (s.y < this.h(s.x)) { weg = true; this.e('platsch', { x: s.x, y: s.y }); }
      if (!weg) A[j++] = s; }
    A.length = j;
  }
  knallt(s, r, n, g) { this.e('knall', { x: s.x, y: s.y, g: r / 3 }); const z = this.z; if (Math.hypot(z.x - s.x, z.y - s.y) < r) return this.schaden(n, g, s.x, s.y); for (let k = 3; k < this.glieder.length; k += 3) { const q = this.glieder[k]; if (Math.hypot(q.x - s.x, q.y - s.y) < r * 0.75) return this.schaden(n * 0.7, g, s.x, s.y); } }

  kollision(dt) {
    const z = this.z, sog = this.rausch > 0 ? 9 : this.o.maul >= 3 ? 7.5 : 0, R = this.biss;
    for (const d of this.beute) {
      if (d.zu === 'weg' || d.sperre > 0) continue;
      const dx = d.x - z.x, dy = d.y - z.y; if (dx > 14 || dx < -50) continue;
      const e = Math.hypot(dx, dy);
      if (sog && e < sog && dx > -1.5 && d.typ !== 'fels' && d.typ !== 'mine' && d.art !== 'bunker' && this.haerte(d) <= this.o.maul) { const k = (1 - e / sog) * 20 * dt; d.x -= dx / e * k; d.y -= dy / e * k; if (d.zu === 'normal' && !d.hoch) { d.zu = 'wurf'; d.vy = 3; d.vx = z.vx * 0.8; d.dreh = 5; } d.sog = 1; }
      else if (d.typ === 'bernstein' && e < 3.4) { d.x -= dx / e * 14 * dt; d.y -= dy / e * 14 * dt; }
      const rr = d.typ === 'fels' ? d.r + 0.75 : d.typ === 'mine' ? d.r + 0.95 : d.typ === 'bernstein' ? 1.7 : d.r * 0.85 + R;
      if (e < rr) { this.beissen(d); if (this.ende) return; continue; }
      if (this.o.panzer >= 3 && d.B && this.haerte(d) <= Math.min(2, this.o.maul)) for (let k = 2; k < this.glieder.length; k++) { const g = this.glieder[k]; if (Math.abs(g.x - d.x) < d.r + 1.3 && Math.abs(g.y - d.y) < d.r + 1.3) { this.friss(d, 'spiess'); break; } }
    }
  }
  // Jungtiere schwimmen neben dir her und schnappen sich weiche Beute selbst
  brutSchritt(dt) {
    const z = this.z, lim = this.ka.schwarm >= 3 ? 2 : 1;
    for (const b of this.brut) {
      b.pause -= dt; const lag = 1.8 + b.i * 3; let r = lag, i = 0; const s = this.spur; while (i < s.length - 2) { const e = Math.hypot(s[i][0] - s[i + 1][0], s[i][1] - s[i + 1][1]); if (r < e) break; r -= e; i++; }
      const p = s[i], q = s[i + 1], l = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1, nx = -(p[1] - q[1]) / l, ny = (p[0] - q[0]) / l, w = Math.sin(this.t * 2.2 + b.ph) * 1.1 + (b.i % 2 ? 2.9 : -2.9), hx = p[0] + nx * w, hy = p[1] + ny * w;
      if (!b.d && b.pause <= 0) { let be = 11; for (const d of this.beute) { if (!d.B || d.zu === 'weg' || d.jagd || this.haerte(d) > lim || d.x < z.x - 16) continue; const e = Math.hypot(d.x - b.x, d.y - b.y); if (e < be) { be = e; b.d = d; } } if (b.d) b.d.jagd = 1; }
      let zx = hx, zy = hy, v = 14; if (b.d) { if (b.d.zu === 'weg' || Math.abs(b.d.x - b.x) > 26) { b.d = null; b.pause = 0.4; } else { zx = b.d.x + b.d.vx * 0.05; zy = b.d.y; v = 34; if (Math.hypot(zx - b.x, zy - b.y) < b.d.r + 1.1) { this.friss(b.d, 'brut'); b.d = null; b.pause = 1.1 + this.rnd() * 0.8; } } }
      const dx = zx - b.x, dy = zy - b.y, e = Math.hypot(dx, dy), m = Math.min(e, (v + e * 2.2) * dt); if (e > 0.01) { b.x += dx / e * m; b.y += dy / e * m; } const s0 = b.spur[0]; if (Math.hypot(b.x - s0[0], b.y - s0[1]) > 0.16) { b.spur.unshift([b.x, b.y]); b.spur.length = 40; }
    }
  }
  zeitlupe(dt) {
    let ziel = 1; const z = this.z;
    if (this.o.sinn >= 3 && z.luft && this.rausch <= 0) {
      if (this.lupeRest > 0) for (const d of this.beute) if (d.B && d.zu !== 'weg' && d.y > this.h(d.x) + 2) { const dx = d.x - z.x, dy = d.y - z.y, e = Math.hypot(dx, dy); if (e < 8.5 && dx > -0.5 && (dx * z.vx + dy * z.vy) / (e * z.v + 0.01) > 0.45) { ziel = 0.42; this.lupeRest -= dt; break; } }
    } else this.lupeRest = 0.5;
    this.tempo += (ziel - this.tempo) * Math.min(1, dt * 14);
  }

  // ---------- Boss ----------
  starteBoss() {
    const D = BOSSE[this.rev.gegner], K = this.K; this.bossN++;
    this.boss = { D, name: this.rev.bossName, x: this.z.x + 46, y: 0, t: 0, takt: 4, mi: 0, k: 1 / Math.sqrt(K), schild: 0, kern: false, tot: false,
      teile: D.teile.map((T, i) => ({ ...T, i, hp: T.hp * (1 + (this.endlos ? this.bossN * 0.25 : 0)), hp0: T.hp, sperre: 0 })) };
    if (!this.endlos) { this.wunden.forEach((v, i) => { const q = this.boss.teile[i]; if (q) q.hp = Math.min(q.hp, q.hp0 * v); }); if (this.boss.teile.every(q => q.hp <= 0)) this.boss.kern = true; }
    this.bossT0 = this.t; this.masse = Math.min(this.max, this.masse + this.max * 0.35); this.e('boss', { name: this.rev.bossName }); if (this.ka.gaer >= 3) { this.rausch = 6; this.e('rausch'); }
  }
  bossY(b) { return this.h(b.x) + (b.D.art === 'luft' ? Math.sin(b.t * 0.6) * 0.7 : 0); }
  bossZiele() {
    const b = this.boss, a = []; if (!b || b.tot) return a; const y0 = b.y;
    if (b.kern) a.push({ kern: true, x: b.x + b.D.kern.dx * b.k, y: y0 + b.D.kern.y * b.k, r: b.D.kern.r * b.k, vx: b.vx, vy: 0 });
    else for (const T of b.teile) if (T.hp > 0) a.push({ T, x: b.x + T.dx * b.k, y: y0 + T.y * b.k, r: T.r * Math.max(b.k, 0.8), vx: b.vx, vy: 0 });
    return a;
  }
  teilTreffer(Z, n) {
    const b = this.boss; if (Z.kern) return this.bossEnde();
    const T = Z.T; if (T.sperre > 0) return; if (b.schild > 0) { T.sperre = 0.6; this.e('schildPrall', { x: Z.x, y: Z.y }); return; }
    T.hp -= n; T.sperre = 0.55; this.kette++; this.ketteT = this.ketteDauer(); this.ketteMax = Math.max(this.ketteMax, this.kette); this.ladung = Math.min(1, this.ladung + 0.12);
    this.masse = Math.min(this.max, this.masse + 0.7 * this.wf);
    this.e('teil', { x: Z.x, y: Z.y, r: Z.r, hp: T.hp, i: T.i, n: T.n });
    if (T.hp <= 0) { this.masse = Math.min(this.max, this.masse + b.D.masse * this.wf); this.bio += 30 * this.rev.bioF / this.K; this.e('teilWeg', { x: Z.x, y: Z.y, i: T.i, n: T.n }); if (b.teile.every(q => q.hp <= 0)) { b.kern = true; this.e('kern', { x: b.x, y: b.y }); } }
  }
  bossEnde() {
    const b = this.boss; b.tot = true; b.todT = 0; this.bossTot++; this.schuesse.length = 0; this.bio += 160 * this.rev.bioF / this.K; this.kette += 5; this.ketteMax = Math.max(this.ketteMax, this.kette);
    this.masse = Math.min(this.max, this.masse + 8); this.bossZeit = this.t - this.bossT0; this.e('bossTot', { x: b.x, y: b.y + b.D.kern.y * b.k, name: b.name });
  }
  bossSchritt(dt) {
    const b = this.boss; if (!b) return; const z = this.z; b.t += dt;
    if (b.tot) { b.todT += dt; b.x += (b.vx || 0) * dt * Math.max(0, 1 - b.todT); if (b.todT > 3.4 && !b.weg) { b.weg = true; if (this.endlos) { this.boss = null; } else { this.ende = 'fertig'; this.e('fertig'); } } return; }
    // schwebt vor dem Wurm hin und her, bleibt fangbar
    this.vm = (this.vm || 11) + (z.vx - (this.vm || 11)) * dt * 0.9;
    const leb = b.teile.filter(q => q.hp > 0), dz = (leb.length ? leb[Math.floor(b.t / 6.5) % leb.length].dx : b.D.kern.dx) * b.k; b.dz = (b.dz || 0) + (dz - (b.dz || 0)) * dt * 0.8;
    const soll = z.x + 9 + 10 * Math.sin(b.t * 0.55 + 1.2) - b.dz, weit = Math.abs(soll - b.x) > 14 ? 1.8 : 1, v = klemm(this.vm + (soll - b.x) * 0.5 * weit, 1, this.vm + 11 * weit); b.vx = (b.vx || 8) + (v - (b.vx || 8)) * dt * 2.6; b.x += b.vx * dt; b.y = this.bossY(b);
    b.schild = Math.max(0, b.schild - dt); for (const T of b.teile) T.sperre = Math.max(0, T.sperre - dt);
    for (const Z of this.bossZiele()) if (Math.hypot(Z.x - z.x, Z.y - z.y) < Z.r + this.biss * 0.8) { this.teilTreffer(Z, 1 + (this.o.maul - 1) * 0.6 + (z.v > 22 ? 1 : 0) + (this.rausch > 0 ? 1 : 0)); if (b.tot) return; }
    // Angriffe
    if (b.laser) { b.laser.t += dt; const L = b.laser; if (L.t > 1.5 && L.t < 2.7 && (z.luft || this.h(z.x) - z.y < 1.6) && Math.abs(z.x - b.x) < 36) this.schaden(1.6, 'laser'); if (L.t > 1.5 && !L.an) { L.an = true; this.e('laserAn'); } if (L.t > 2.7) b.laser = null; }
    b.takt -= dt; if (b.takt > 0 || b.kern) return;
    const m = b.D.muster[b.mi++ % b.D.muster.length], y1 = b.y + b.D.h * b.k * 0.7; b.takt = b.D.takt * (0.85 + this.rnd() * 0.3); this.e('bossFeuer', { m, x: b.x, y: y1 });
    if (b.D.schild && b.mi % 4 === 0) { b.schild = 3.2; this.e('schildAn'); }
    if (m === 'salve') for (let i = 0; i < 6; i++) { const a = Math.atan2(z.y - y1, z.x - b.x) + (i - 2.5) * 0.2; this.schuss('kugel', b.x, y1, Math.cos(a) * 12 + this.vm * 0.6, Math.sin(a) * 12); }
    if (m === 'moerser') for (let i = 0; i < 4; i++) { const x = z.x + 9 + i * 6, t = 1.9, dx = x - b.x; this.schuss('moerser', b.x, y1, dx / t, (this.h(x) - y1 + 0.5 * 11 * t * t) / t, { zielX: x }); }
    if (m === 'bomben') for (let i = 0; i < 4; i++) this.schuss('bombe', b.x - 9 + i * 6, y1 - 3, b.vx * 0.9, -1 - i, { zuender: 3 + i * 3.5 });
    if (m === 'raketen') for (let i = 0; i < 3; i++) this.schuss('rakete', b.x + (i - 1) * 4, y1, 0, 5, { a: 1.2 + i * 0.35 });
    if (m === 'harpune') for (let i = 0; i < 3; i++) { const a = Math.atan2(z.y - y1, z.x - b.x) + (i - 1) * 0.22; this.schuss('harpune', b.x, y1 - 4, Math.cos(a) * 20 + 6, Math.sin(a) * 20, { boss: true }); }
    if (m === 'laser') { b.laser = { t: 0 }; this.e('laser'); }
    if (m === 'truppen') { for (let i = 0; i < 4; i++) this.neuBeute('fuss', b.x + 6 + i * 1.7, { keinGold: true }); this.neuBeute(this.rnd() < 0.5 ? 'leicht' : 'flug', b.x + 15); }
  }

  ergebnis() {
    return { revier: this.revier, form: this.form, endlos: this.endlos, dist: Math.floor(this.dist), bio: Math.round(this.bio + (this.dist - this.start) * 0.1 * this.rev.bioF), zeit: this.t, gefressen: { ...this.gefressen }, ketteMax: this.ketteMax, sprungMax: this.sprungMax, hoechst: this.hoechst, spruenge: this.spruenge,
      bossTot: this.bossTot, bossN: this.bossN, bossZeit: this.bossZeit, gerissen: this.gerissen, kopf: this.beuteKopf, kapselLuft: this.kapselLuft, grund: this.grund, bernstein: this.bernsteinN, wunden: this.boss && !this.endlos ? this.boss.teile.map(q => q.hp <= 0 ? 0 : 1) : null, start: this.start, schadenN: this.schadenN, zahl: (...a) => this.zahl(...a) };
  }
}
