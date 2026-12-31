// GEWIMMEL – Spielregeln eines Tages, ohne Grafik. Läuft auch in Node (test/).
import { TIERE, LASTEN, FUNDE, REVIERE, RADIUS, ZEIT, KASTE, TEILE, SCHUEBE, SCHUB_ZIEL } from './daten.js';
export const zufall = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const PI2 = Math.PI * 2, H = Math.hypot, cl = (v, a, b) => v < a ? a : v > b ? b : v;
export const wdiff = (a, b) => { let d = (b - a) % PI2; if (d > Math.PI) d -= PI2; if (d < -Math.PI) d += PI2; return d; };
const pol = (d, a) => [Math.sin(a * Math.PI / 180) * d, -Math.cos(a * Math.PI / 180) * d];

// Karte eines Reviers: jeden Tag dieselbe, damit man sie kennenlernt
const GROSS = { beet: [['stein', 9, 2, 4.2], ['topf', 1, 6.5, 6.5], ['stiel', 14, 0.9, 1.4], ['kanne', 1, 7.5, 7.5]], terrasse: [['dose', 1, 5, 5], ['teller', 1, 7, 7], ['korken', 5, 1.8, 2.2], ['tasse', 1, 5, 5], ['bein', 4, 2.2, 2.2], ['laterne', 1, 4.2, 4.2]], totholz: [['stumpf', 3, 4, 6], ['stein', 7, 2, 3.6], ['pilz', 12, 0.9, 1.8], ['ast', 6, 1.6, 2.2]], grotte: [['fels', 11, 2.2, 5], ['koralle', 12, 1.2, 2.4], ['schwamm', 6, 1.4, 2.2]], walfall: [['rippe', 14, 1.1, 1.4], ['wirbel', 7, 2.2, 3.2], ['schaedel', 1, 8, 8], ['fels', 6, 2, 4]], raucher: [['schlot', 8, 2.4, 4.4], ['fels', 8, 2, 4], ['rohrwald', 7, 1.8, 2.6]] };
export function karte(r) {
  const R = REVIERE[r], z = zufall(4711 + r * 97), O = [], frei = [[0, 0, 9]]; const [bx, bz] = pol(R.bossD, R.bossA); frei.push([bx, bz, 12]);
  const funde = FUNDE[R.id].map(f => { const [x, y] = pol(f.d, f.a); frei.push([x, y, 5]); return { ...f, x, z: y }; });
  const passt = (x, y, q, l = 2.6) => H(x, y) + q < RADIUS - 1 && frei.every(f => H(x - f[0], y - f[1]) > f[2] + q) && O.every(o => H(x - o.x, y - o.z) > o.r + q + l);
  if (R.id === 'walfall') { for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const x = -22 + i * 7.2, y = s * (13 - Math.abs(i - 3) * 1.1) - 4; if (passt(x, y, 1.2, 0)) O.push({ typ: 'rippe', x, z: y, r: 1.2, rot: s > 0 ? Math.PI : 0, s: 1 - Math.abs(i - 3) * 0.08 }); } }
  for (const [typ, n, a, b] of GROSS[R.id]) { if (typ === 'rippe') continue; for (let i = 0, v = 0; i < n && v < 200; v++) { const w = z() * PI2, d = Math.sqrt(z()) * (RADIUS - 3), q = a + z() * (b - a), x = Math.sin(w) * d, y = Math.cos(w) * d; if (!passt(x, y, q)) continue; O.push({ typ, x, z: y, r: q, rot: z() * PI2, s: q }); i++; } }
  const luft = []; if (R.welt === 'see') for (let i = 0, v = 0; i < 6 && v < 300; v++) { const w = (i + z() * 0.7) / 6 * PI2, d = 16 + z() * 28, x = Math.sin(w) * d, y = Math.cos(w) * d; if (passt(x, y, 2.4, 1) && luft.every(l => H(l.x - x, l.z - y) > 12)) { luft.push({ x, z: y }); i++; } }
  const strom = []; if (R.welt === 'see') for (let i = 0; i < 3; i++) { const w = i / 3 * PI2 + z(), d = 27 + z() * 8; strom.push({ x: Math.sin(w) * d, z: Math.cos(w) * d, r: 8, w: w + Math.PI / 2 }); }
  // Heimweg-Feld
  const Z = 1.5, N = Math.ceil(RADIUS * 2 / Z) + 2, off = -N * Z / 2, K = new Float32Array(N * N).fill(1e9), zu = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = off + (i + 0.5) * Z, y = off + (j + 0.5) * Z; if (H(x, y) > RADIUS || O.some(o => H(x - o.x, y - o.z) < o.r + 1.1)) zu[j * N + i] = 1; }
  const s0 = Math.floor(-off / Z) * N + Math.floor(-off / Z), q = [s0]; K[s0] = 0; for (let h = 0; h < q.length; h++) { const c = q[h], ci = c % N, cj = c / N | 0; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const i = ci + di, j = cj + dj; if (!di && !dj || i < 0 || j < 0 || i >= N || j >= N) continue; const k = j * N + i; if (zu[k]) continue; const v = K[c] + H(di, dj); if (v < K[k] - 1e-3) { K[k] = v; q.push(k); } } }
  const heim = (x, y) => { const i = cl(Math.floor((x - off) / Z), 1, N - 2), j = cl(Math.floor((y - off) / Z), 1, N - 2); let gx = 0, gz = 0, m = K[j * N + i], w = 0; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const k = K[(j + dj) * N + i + di]; if (k < m) { const g = (m - k) / H(di, dj); if (g > w - 0.05) { gx += di / H(di, dj) * g * g; gz += dj / H(di, dj) * g * g; w = Math.max(w, g); } } } const d = H(gx, gz); if (d < 1e-6) { const e = H(x, y) || 1; return [-x / e, -y / e]; } return [gx / d, gz / d]; };
  return { R, O, funde, boss: [bx, bz], luft, strom, heim };
}

export class Tag {
  // P: { volk, kaste, teile:{slot:{id,st}}, herzen, zeit, boni:{}, bossRest, gefunden:{}, hatTeil:{}, marken }
  constructor(r, P, seed = 1) {
    this.r = r; this.P = P; this.K = karte(r); this.rev = this.K.R; this.see = this.rev.welt === 'see'; this.rnd = zufall(seed); this.t = 0; this.B = P.boni || {}; this.rang = r % 3;
    this.zeit = (P.zeit || ZEIT) + (this.B.zeit || 0); this.rest = this.zeit; this.ende = false; this.aus = 0; this.ev = []; this.tele = []; this.pf = []; this.ringe = []; this.blasen = []; this.schuesse = [];
    this.nahrung = 0; this.mutagen = 0; this.schub = 0; this.schubNr = 0; this.schuebe = {}; this.wahl = null; this.tote = 0; this.kills = {}; this.funde = []; this.neueTeile = []; this.brut = 0; this.geliefert = {}; this.bossTot = false; this.maxVolk = P.volk;
    this.teil = {}; for (const s in P.teile || {}) { const q = P.teile[s]; if (q) this.teil[q.id] = TEILE[q.id].w[q.st - 1]; }
    this.kaste = KASTE[P.kaste || 0]; const h = (P.herzen || 4) + (this.B.herz || 0);
    this.h = { x: 0, z: 1.5, vx: 0, vz: 0, yaw: 0, hp: h, max: h, inv: 1.5, sprung: 0, cd: 0, dx: 0, dz: 0, biss: 0, y: 0, schild: this.teil.panzer || 0, schildT: 0, bissN: 0, ruf: 0, T: {} };
    this.a = []; for (let i = 0; i < P.volk; i++) this.neu(i * 0.045 + 0.2);
    this.tiere = []; this.last = []; this.nekt = []; this.mut = []; this.luft = this.K.luft.map(l => ({ ...l, rest: 12 }));
    const platz = (a, b, q) => { for (let v = 0; v < 60; v++) { const w = this.rnd() * PI2, d = Math.sqrt(a * a + this.rnd() * (b * b - a * a)), x = Math.sin(w) * d, z = Math.cos(w) * d; if (this.K.O.every(o => H(x - o.x, z - o.z) > o.r + q + 0.6) && H(x - this.K.boss[0], z - this.K.boss[1]) > 11 + q) return [x, z]; } return null; };
    for (const [k, n, a, b] of this.rev.essen) for (let i = 0; i < n; i++) { const p = platz(a, b, LASTEN[k].r); if (p) this.lastNeu(k, p[0], p[1]); }
    for (const [k, n, a, b] of this.rev.tiere) for (let i = 0; i < n; i++) { const p = platz(a, b, TIERE[k].r + 0.5); if (p) this.tierNeu(k, p[0], p[1]); }
    this.boss = this.tierNeu(this.rev.boss, this.K.boss[0], this.K.boss[1]); if (P.bossRest) this.boss.hp = this.boss.max * P.bossRest;
    for (const f of this.K.funde) if (!P.gefunden?.[f.id]) this.last.push({ k: f.id, fund: f, x: f.x, z: f.z, r: 1.3 + f.last * 0.02, last: f.last, n: 0, da: 0, fr: 0, tr: [], v: 0, yaw: this.rnd() * 6, y: 0 });
    this.assignT = 0;
  }
  e(t, o = {}) { this.ev.push({ t, ...o }); }
  neu(warte = 0, x = 0, z = 0) { const a = { x, z, y: 0, vx: 0, vz: 0, yaw: this.rnd() * PI2, st: 5, w: warte, ziel: null, k: this.a.length, b: this.rnd(), g: 1, bt: this.rnd() * 0.5 }; this.a.push(a); return a; }
  tierNeu(k, x, z) { const D = TIERE[k], wild = 1 + this.rnd() * 0; const T = { k, D, x, z, hx: x, hz: z, vx: 0, vz: 0, yaw: this.rnd() * PI2, hp: D.hp * wild, max: D.hp, r: D.r, st: 'ruhe', t: this.rnd() * 3, cd: 1 + this.rnd(), haengt: [], platz: Math.ceil(D.r * D.r * 3.4 + 4), y: D.flug ? 1.6 : 0, netz: 0, taub: 0, brand: 0, muede: 0, wach: 0, treffer: 0, wx: x, wz: z, id: this.tid = (this.tid || 0) + 1 }; this.tiere.push(T); return T; }
  lastNeu(k, x, z, o = {}) { const D = LASTEN[k] || {}; const L = { k, x, z, r: D.r || 1, last: D.last || 1, fr: D.fr || 0, n: 0, da: 0, tr: [], v: 0, yaw: this.rnd() * PI2, y: 0, ...o }; this.last.push(L); return L; }
  get frei() { let n = 0; for (const a of this.a) if (a.st === 0) n++; return n; }
  get kraft() { let n = 0; for (const a of this.a) if (a.st !== 5) n += a.g > 1 ? 4 : 1; return n; }
  schubN(k) { return this.schuebe[k] || 0; }
  ueber() { return 1 + 0.35 * this.schubN('ueber'); }

  step(dt, ein = { x: 0, z: 0, sprung: false }) {
    if (this.wahl || this.ende) return; this.t += dt; const h = this.h;
    if (this.aus > 0) { this.aus -= dt; if (this.aus <= 0) this.schluss(); ein = { x: 0, z: 0 }; }
    else { this.rest -= dt; if (this.rest <= 0) { this.rest = 0; this.feierabend('abend'); } }
    if (!this.aus && this.a.length < this.maxVolk) { this.nachT = (this.nachT ?? 5) - dt; if (this.nachT <= 0) { const q = this.a.length / this.maxVolk; this.nachT = (q < 0.4 ? 1.6 : q < 0.7 ? 3 : 5) * Math.min(1, 18 / this.maxVolk + 0.2); this.neu(0.1); } }
    this.heldin(dt, ein); this.organe(dt); this.assignT -= dt; if (this.assignT <= 0) { this.assignT = 0.12; this.verteile(); }
    this.ameisen(dt); for (const T of this.tiere) this.tier(T, dt); this.telegramme(dt); this.lasten(dt); this.kleinkram(dt);
    if (this.tiere.some(T => T.weg)) this.tiere = this.tiere.filter(T => !T.weg); if (this.a.some(a => a.tot)) this.a = this.a.filter(a => !a.tot); if (this.last.some(l => l.weg)) this.last = this.last.filter(l => !l.weg);
  }
  feierabend(grund) { if (this.aus > 0 || this.ende) return; this.grund = grund; this.aus = grund === 'heim' ? 0.7 : 2.4; this.e('feierabend', { grund }); for (const T of this.tele) T.weg = 1; }
  schluss() { for (const l of this.last) if (l.v > 0 || l.da >= this.brauch(l)) this.abgeben(l, true); this.ende = true; this.e('ende'); }

  // ---------- Heldin ----------
  heldin(dt, ein) {
    const h = this.h, l = this.teil.laeufer ? 1 + this.teil.laeufer / 100 * this.ueber() : 1; let mx = ein.x || 0, mz = ein.z || 0; const m = H(mx, mz); if (m > 1) { mx /= m; mz /= m; }
    h.cd = Math.max(0, h.cd - dt); h.inv = Math.max(0, h.inv - dt); h.ruf = Math.max(0, h.ruf - dt);
    const flug = this.teil.fluegel ? 1 + this.teil.fluegel / 100 : 1;
    if (ein.sprung && h.cd <= 0 && !this.aus) { const w = ein.sx !== undefined ? Math.atan2(ein.sx, ein.sz) : m > 0.15 ? Math.atan2(mx, mz) : h.yaw; h.dx = Math.sin(w); h.dz = Math.cos(w); h.yaw = w; h.sprung = h.sprungD = 0.25 * (flug > 1 ? flug * 0.92 : 1) * (this.see ? 1.2 : 1); h.cd = h.cdMax = 1.9 * 0.7 ** this.schubN('sprung') * (flug > 1 ? 0.75 : 1); h.inv = Math.max(h.inv, h.sprung + 0.12); h.ruf = 0.85; h.gerollt = new Set(); this.e('sprung', { x: h.x, z: h.z }); for (const a of this.a) if (a.st === 1 || a.st === 2 && (!a.ziel || a.ziel.v === 0)) this.loese(a); }
    if (h.sprung > 0) {
      h.sprung -= dt; h.vx = h.dx * 25; h.vz = h.dz * 25; const p = 1 - Math.max(0, h.sprung) / h.sprungD; h.y = Math.sin(p * Math.PI) * (flug > 1 ? 2.6 : 1.5);
      if (this.teil.rolle) for (const T of this.tiere) if (!h.gerollt.has(T.id) && H(T.x - h.x, T.z - h.z) < T.r + 1.6) { h.gerollt.add(T.id); this.schade(T, this.teil.rolle * this.ueber(), 'rolle'); }
      if (h.sprung <= 0) { h.y = 0; h.vx *= 0.35; h.vz *= 0.35; this.e('landung', { x: h.x, z: h.z }); const n = this.schubN('sprung'); if (n) { this.e('welle', { x: h.x, z: h.z, r: 4 + n }); for (const T of this.tiere) if (H(T.x - h.x, T.z - h.z) < 4 + n + T.r) { this.schade(T, 18 * n * (1 + this.rang), 'welle'); } } }
    } else { const v = 8.8 * l, k = 1 - Math.exp(-dt * (this.see ? 9 : 17)); h.vx += (mx * v - h.vx) * k; h.vz += (mz * v - h.vz) * k; if (this.see) for (const s of this.K.strom) { const d = H(h.x - s.x, h.z - s.z); if (d < s.r) { h.x += Math.sin(s.w) * 4.2 * dt; h.z += Math.cos(s.w) * 4.2 * dt; } } if (m > 0.08) { const w = Math.atan2(mx, mz); h.yaw += wdiff(h.yaw, w) * (1 - Math.exp(-dt * 16)); } }
    let br = 1; for (const p of this.pf) if (p.wer !== 'wir' && H(h.x - p.x, h.z - p.z) < p.r) br = 0.55; for (const T of this.tiere) if (T.D.schleim && H(h.x - T.x, h.z - T.z) < T.r + 2.5) br = Math.min(br, 0.7);
    if (h.sprung > 0) br = 1; h.x += h.vx * dt * br; h.z += h.vz * dt * br;
    if (!(h.sprung > 0 && flug > 1)) for (const o of this.K.O) { const dx = h.x - o.x, dz = h.z - o.z, d = H(dx, dz), q = o.r + 0.75; if (d < q && d > 0) { h.x = o.x + dx / d * q; h.z = o.z + dz / d * q; } }
    if (!(h.sprung > 0)) for (const T of this.tiere) if (!T.D.flug) { const dx = h.x - T.x, dz = h.z - T.z, d = H(dx, dz), q = T.r + 0.7; if (d < q && d > 0) { h.x = T.x + dx / d * q; h.z = T.z + dz / d * q; } }
    const d = H(h.x, h.z), G = RADIUS - 0.8; if (d > G) { h.x *= G / d; h.z *= G / d; }
    for (const p of this.pf) if (p.wer === 'saeure' && !h.sprung && H(h.x - p.x, h.z - p.z) < p.r) { p.heiz = (p.heiz || 0) + dt; if (p.heiz > 0.7) { p.heiz = 0; this.triff(1, 'saeure'); } }
  }
  triff(n, art) { const h = this.h; if (h.inv > 0 || this.aus || this.ende) return; if (h.schild > 0) { h.schild--; h.schildT = 10; h.inv = 0.8; this.e('schild', { x: h.x, z: h.z }); return; } h.hp -= n; h.inv = 1.25; this.e('aua', { x: h.x, z: h.z, art }); if (h.hp <= 0) { h.hp = 0; this.feierabend('getragen'); } }
  nah(max, filter) { let b = null, bd = max; const h = this.h; for (const T of this.tiere) { if (T.tot || filter && !filter(T)) continue; const d = H(T.x - h.x, T.z - h.z) - T.r; if (d < bd) { bd = d; b = T; } } return b; }
  organe(dt) {
    const h = this.h, T = h.T, U = this.ueber(), P = this.teil, tick = (k, z) => { T[k] = (T[k] ?? z * 0.5) - dt; if (T[k] <= 0) { T[k] = z; return true; } return false; }, zurueck = (k, z) => { T[k] = Math.min(z, 0.12); }; if (this.aus) return;
    h.biss -= dt; if (h.biss <= 0) { const b = this.nah(1.9); if (b) { h.biss = 0.42; h.bissN++; h.beisst = 0.2; this.schade(b, (P.zangen ? P.zangen * U : 4), 'biss'); if (P.zangen && h.bissN % 3 === 0) this.betaeube(b, 0.6); if (H(h.vx, h.vz) < 2) h.yaw += wdiff(h.yaw, Math.atan2(b.x - h.x, b.z - h.z)) * 0.7; this.e('biss', { x: (b.x + h.x) / 2, z: (b.z + h.z) / 2, stark: !!P.zangen }); } } h.beisst = Math.max(0, (h.beisst || 0) - dt);
    if (P.panzer) { const mx = Math.round(P.panzer); if (h.schild < mx) { h.schildT -= dt; if (h.schildT <= 0) { h.schild++; h.schildT = 10; this.e('schildAuf', { x: h.x, z: h.z }); } } }
    const kegel = (r, a, f) => { let n = 0; for (const t of this.tiere) { const dx = t.x - h.x, dz = t.z - h.z, d = H(dx, dz) - t.r; if (d < r && (d < 0.8 || Math.abs(wdiff(h.yaw, Math.atan2(dx, dz))) < a)) { f(t); n++; } } return n; };
    if (P.sicheln && tick('sicheln', 1)) { if (this.nah(4.2)) { const b = this.nah(4.2); if (H(h.vx, h.vz) < 3) h.yaw = Math.atan2(b.x - h.x, b.z - h.z); kegel(4.6, 1.25, t => this.schade(t, P.sicheln * U, 'schnitt')); this.e('sichel', { x: h.x, z: h.z, yaw: h.yaw }); } else zurueck('sicheln', 1); }
    if (P.scheren && tick('scheren', 1.5)) { const b = this.nah(2.6); if (b) { this.schade(b, P.scheren * 3 * U, 'schere'); this.e('schere', { x: b.x, z: b.z }); } else zurueck('scheren', 1.5); }
    if (P.keulen && tick('keulen', 2)) { if (this.nah(3.6)) { this.e('welle', { x: h.x, z: h.z, r: 5.2, art: 'keule' }); for (const t of this.tiere) if (H(t.x - h.x, t.z - h.z) - t.r < 5) { this.schade(t, P.keulen * U, 'keule'); this.betaeube(t, 0.7, true); } } else zurueck('keulen', 2); }
    if (P.spinne && tick('spinne', 4)) { const b = this.nah(10, t => !t.D.zahm && t.netz <= 0); if (b) { b.netz = P.spinne * U * (b.D.boss ? 0.5 : 1); this.brich(b); this.e('netz', { x: b.x, z: b.z, r: b.r, von: [h.x, h.z] }); } else zurueck('spinne', 4); }
    if (P.saeure && tick('saeure', 0.9)) { const b = this.nah(10, t => !t.D.zahm || H(t.x - h.x, t.z - h.z) < 6); if (b) { this.schuesse.push({ x: h.x, z: h.z, y: 1, ziel: b, v: 24, d: P.saeure * U, art: 'saeure' }); this.e('spucke', { x: h.x, z: h.z }); } else zurueck('saeure', 0.9); }
    if (P.gift && tick('gift', 4)) { const b = this.nah(12, t => !t.D.zahm); if (b) this.blasen.push({ x: h.x, z: h.z, zx: b.x, zz: b.z, t: 0, d: P.gift * U }); else zurueck('gift', 4); }
    if (P.nesseln) for (const t of this.tiere) if (H(t.x - h.x, t.z - h.z) - t.r < 4.4) this.schade(t, P.nesseln * U * dt, 'nessel');
    if (P.blitz && tick('blitz', 2.5)) { let b = this.nah(9, t => !t.D.zahm || t.hp > 20); if (b) { const kette = [[h.x, h.z]], war = new Set(); let x = h.x, z = h.z; for (let i = 0; i < 5 && b; i++) { war.add(b.id); kette.push([b.x, b.z]); this.schade(b, P.blitz * U * 0.88 ** i, 'blitz'); x = b.x; z = b.z; let n = null, nd = 9; for (const t of this.tiere) if (!war.has(t.id) && !t.tot) { const d = H(t.x - x, t.z - z); if (d < nd) { nd = d; n = t; } } b = n; } this.e('blitz', { kette }); } else zurueck('blitz', 2.5); }
    if (P.saug) for (const t of this.tiere) { const dx = h.x - t.x, dz = h.z - t.z, d = H(dx, dz); t.saug = d < 8 + t.r ? P.saug / 100 : 0; if (t.saug && !t.D.boss && d > t.r + 1.6) { t.x += dx / d * 2.2 * dt; t.z += dz / d * 2.2 * dt; } }
  }
  betaeube(T, s, brechen = true) { if (T.D.boss) s *= 0.5; T.taub = Math.max(T.taub, s); if (brechen) this.brich(T); }
  brich(T) { if (T.st === 'hol' && (!T.D.boss || this.rnd() < 0.6)) { for (const q of this.tele) if (q.T === T) q.weg = 1; T.st = 'jagd'; T.cd = 1.1; } }

  // ---------- Schwarm ----------
  loese(a) { if (a.st === 1 && a.ziel) { const i = a.ziel.haengt.indexOf(a); if (i >= 0) a.ziel.haengt.splice(i, 1); } if (a.st === 2 && a.ziel) { const i = a.ziel.tr.indexOf(a); if (i >= 0) a.ziel.tr.splice(i, 1); } a.ziel = null; a.fest = false; a.y = 0; if (a.st !== 4 && a.st !== 5) a.st = 0; }
  brauch(l) { return l.last; }
  verteile() {
    const h = this.h; if (this.aus) return; const R = 8.2, frei = this.a.filter(a => a.st === 0 && H(a.x - h.x, a.z - h.z) < 15); this.freiNah = frei.length;
    // Rückruf durch Entfernung
    for (const a of this.a) if (a.st === 1 && a.ziel && H(a.ziel.x - h.x, a.ziel.z - h.z) > R + 5.5 + a.ziel.r) this.loese(a); else if (a.st === 2 && a.ziel && a.ziel.v === 0 && H(a.ziel.x - h.x, a.ziel.z - h.z) > R + 4) this.loese(a);
    if (h.ruf > 0 || !frei.length) return; const nimm = (n, x, z, f) => { if (n <= 0) return; frei.sort((a, b) => H(b.x - x, b.z - z) - H(a.x - x, a.z - z)); while (n > 0 && frei.length) { const a = frei.pop(); f(a); n -= a.g > 1 ? 4 : 1; } };
    const T = this.tiere.filter(t => !t.tot && H(t.x - h.x, t.z - h.z) - t.r < R).sort((a, b) => (a.D.zahm || 0) - (b.D.zahm || 0) || H(a.x - h.x, a.z - h.z) - H(b.x - h.x, b.z - h.z));
    for (const t of T) { if (!frei.length) return; const n = Math.min(t.platz - t.haengt.length, t.D.zahm && t.max < 60 ? Math.max(1, Math.ceil(t.max / 12)) - t.haengt.length : 99); nimm(n, t.x, t.z, a => { a.st = 1; a.ziel = t; a.fest = false; t.haengt.push(a); this.sitz(a, t); }); }
    const L = this.last.filter(l => H(l.x - h.x, l.z - h.z) - l.r < R && !l.weg).sort((a, b) => H(a.x - h.x, a.z - h.z) - H(b.x - h.x, b.z - h.z));
    let kr = frei.reduce((n, a) => n + (a.g > 1 ? 4 : 1), 0);
    for (const l of L) { const s = l.tr.reduce((n, a) => n + (a.g > 1 ? 4 : 1), 0), m = this.mit(l), b = this.brauch(l); if (s + m >= b + Math.ceil(b * 0.5)) continue; if (s < b && s + kr + m < b) continue; if (b <= 2 && kr <= this.kraft * 0.35) continue; const n = s + m < b ? b - s - m : l.v > 0 ? 0 : Math.min(Math.ceil(b * 0.4), kr); if (n <= 0) continue; nimm(n, l.x, l.z, a => { a.st = 2; a.ziel = l; a.fest = false; l.tr.push(a); }); kr = frei.reduce((q, a) => q + (a.g > 1 ? 4 : 1), 0); this.ordne(l); if (!frei.length) return; }
  }
  mit(l) { return this.teil.scheren && H(l.x - this.h.x, l.z - this.h.z) < l.r + 4 ? Math.round(this.teil.scheren * this.ueber()) : 0; }
  sitz(a, t) { const w = this.rnd() * PI2, o = this.rnd(); a.sa = w; a.sr = o < 0.45 ? 1.02 + 0.35 / t.r : 0.35 + this.rnd() * 0.5; a.sy = o < 0.45 ? 0 : t.r * (1.1 - a.sr * 0.55); if (t.D.lang) a.sl = (this.rnd() - 0.2) * 4.5; }
  ordne(l) { l.tr.forEach((a, i) => { a.sa = i / l.tr.length * PI2; }); }
  ameisen(dt) {
    const h = this.h, L = this.teil.laeufer ? 1 + this.teil.laeufer / 100 * this.ueber() : 1, zk = 1 + 0.3 * this.schubN('zucker'), v0 = 11 * L * zk, n = this.a.length; const biss = this.kaste.biss * 0.5 * (1 + 0.4 * this.schubN('biss')) * (1 + (this.B.biss || 0) / 100);
    const Z = 1.1, gr = this.gr ||= new Map(); gr.clear(); for (const a of this.a) if (a.st === 0 || a.st === 3) { const k = (Math.floor(a.x / Z) + 500) * 1000 + Math.floor(a.z / Z) + 500; const q = gr.get(k); if (q) q.push(a); else gr.set(k, [a]); }
    let f = 0; const hv = H(h.vx, h.vz), hx = h.x - Math.sin(h.yaw) * (hv > 2 ? 1.6 : 0.6), hz = h.z - Math.cos(h.yaw) * (hv > 2 ? 1.6 : 0.6);
    for (const a of this.a) {
      if (a.st === 5) { a.w -= dt; if (a.w <= 0) { a.st = 0; a.x = (this.rnd() - 0.5) * 1.5; a.z = (this.rnd() - 0.5) * 1.5; this.e('schlupf', { x: a.x, z: a.z }); } continue; }
      if (a.st === 4) { a.w -= dt; a.x += a.vx * dt; a.z += a.vz * dt; a.y = Math.max(0, a.y + a.vy * dt); a.vy -= (this.see ? 14 : 32) * dt; if (a.y <= 0) { a.vx *= 0.8; a.vz *= 0.8; } if (a.w <= 0) { a.st = 0; a.y = 0; } continue; }
      let zx, zz, v = v0, halt = 0.35;
      if (a.st === 1) {
        const t = a.ziel; if (!t || t.tot) { this.loese(a); continue; } const w = t.yaw + a.sa, sl = a.sl || 0, sx = t.x + Math.sin(w) * a.sr * t.r + Math.sin(t.yaw) * sl * -1, sz = t.z + Math.cos(w) * a.sr * t.r + Math.cos(t.yaw) * sl * -1;
        if (a.fest) { a.x = sx; a.z = sz; a.y += (a.sy + t.y - a.y) * Math.min(1, dt * 12); a.yaw = w + Math.PI; a.bt -= dt; if (a.bt <= 0) { a.bt = 0.5; this.schade(t, biss * (a.g > 1 ? 4 : 1) * this.licht(a), 'ameise'); const s = this.schubN('saft'); if (s) t.brand = Math.min(4, t.brand + 0.5), t.brandS = s; } a.lauf = 0.3; continue; }
        zx = sx; zz = sz; v = v0 * 1.15; if (H(zx - a.x, zz - a.z) < 0.55 + t.y * 0.2) { a.fest = true; continue; }
      } else if (a.st === 2) {
        const l = a.ziel; if (!l || l.weg) { this.loese(a); continue; } const w = l.yaw + a.sa, q = l.r + 0.25; zx = l.x + Math.sin(w) * q; zz = l.z + Math.cos(w) * q; halt = 0.1;
        if (a.fest) { a.x = zx; a.z = zz; a.y = 0; a.yaw = l.v > 0 ? l.kurs : w + Math.PI; a.lauf = l.v > 0 ? 0.8 : 0; continue; } if (H(zx - a.x, zz - a.z) < 0.5) { a.fest = true; continue; }
      } else {
        const d = H(a.x - h.x, a.z - h.z); if (a.st === 3 && d < 9) a.st = 0; const i = f++, q = 0.62 * Math.sqrt(i + 1.2) + 0.55, w = i * 2.39996; zx = hx + Math.sin(w) * q; zz = hz + Math.cos(w) * q; if (h.ruf > 0) v *= 1.75; else if (d > 14) v *= 1.35; halt = 0.5; if (hv < 1) { zx += Math.sin(this.t * 0.7 + a.b * 40) * 0.5; zz += Math.cos(this.t * 0.6 + a.b * 50) * 0.5; }
      }
      let dx = zx - a.x, dz = zz - a.z; const d = H(dx, dz); let wx = 0, wz = 0; if (d > halt) { const q = Math.min(1, d / 1.6) * v / d; wx = dx * q; wz = dz * q; }
      if (a.st === 0 || a.st === 3) { const ci = Math.floor(a.x / Z) + 500, cj = Math.floor(a.z / Z) + 500; let m = 0; for (let j = -1; j <= 1 && m < 6; j++) for (let i = -1; i <= 1 && m < 6; i++) { const q = gr.get((ci + i) * 1000 + cj + j); if (q) for (const b of q) if (b !== a) { const ex = a.x - b.x, ez = a.z - b.z, e = ex * ex + ez * ez; if (e < 0.8 && e > 1e-6) { const s = (0.9 - Math.sqrt(e)) * 9 / Math.sqrt(e); wx += ex * s; wz += ez * s; m++; } } } }
      const k = 1 - Math.exp(-dt * 11); a.vx += (wx - a.vx) * k; a.vz += (wz - a.vz) * k; a.x += a.vx * dt; a.z += a.vz * dt; a.y *= 0.8; const s = H(a.vx, a.vz); a.lauf = Math.min(1, s / 9); if (s > 0.8) a.yaw += wdiff(a.yaw, Math.atan2(a.vx, a.vz)) * Math.min(1, dt * 14);
      if (a.st === 3) { a.weg3 = (a.weg3 || 0) + dt; if (a.weg3 > 9) continue; } else a.weg3 = 0;
      for (const o of this.K.O) { const ex = a.x - o.x, ez = a.z - o.z, e = ex * ex + ez * ez, q = o.r + 0.3; if (e < q * q && e > 0) { const g = Math.sqrt(e); a.x = o.x + ex / g * q; a.z = o.z + ez / g * q; const t = (-ez * dx + ex * dz) >= 0 ? 1 : -1; a.x += -ez / g * t * v * 0.75 * dt; a.z += ex / g * t * v * 0.75 * dt; } }
    }
  }
  licht(a) { return this.teil.angel && H(a.x - this.h.x, a.z - this.h.z) < 11 ? 1 + this.teil.angel / 100 * this.ueber() : 1; }
  falle(a, x, z, stark = 1) { if (a.st === 4 || a.st === 5) return false; const h = this.h; if (this.teil.rolle && h.inv > 0 && h.sprung > 0 && H(a.x - h.x, a.z - h.z) < 4) return false; const ueber = this.rnd() < this.kaste.zaeh || a.g > 1 && this.rnd() < 0.7 || stark <= 0; const lx = a.x, lz = a.z; this.loese(a); if (ueber) { this.wirf(a, x, z); return false; } a.tot = 1; this.tote++; this.e('ameiseTot', { x: lx, z: lz }); const n = this.schubN('platz'); if (n) { this.e('welle', { x: lx, z: lz, r: 2.6, art: 'platz' }); for (const T of this.tiere) if (H(T.x - lx, T.z - lz) < 2.6 + T.r) this.schade(T, 14 * n * (1 + this.rang), 'platz'); } return true; }
  wirf(a, x, z, k = 1) { const dx = a.x - x, dz = a.z - z, d = H(dx, dz) || 1, v = (5 + this.rnd() * 5) * k; a.st = 4; a.w = 0.75 + this.rnd() * 0.35; a.vx = dx / d * v; a.vz = dz / d * v; a.vy = 7 + this.rnd() * 5; a.y = Math.max(a.y, 0.1); }
  // Schlag in eine Fläche: pro Schlag stirbt nie mehr als ein Teil des Schwarms
  schlag(drin, x, z, o = {}) { let n = 0; const max = 2 + Math.ceil(this.a.length * 0.16); for (const a of this.a.slice()) { if (a.tot || a.st === 4 || a.st === 5 || !drin(a.x, a.z, a)) continue; if (this.falle(a, x, z, n < (o.max ?? max) ? 1 : 0)) n++; } if (this.h.y < 1 && drin(this.h.x, this.h.z, null)) this.triff(1, o.art); return n; }

  // ---------- Tiere ----------
  schade(T, d, art) {
    if (T.tot || T.weg) return; if (T.D.kugel && T.st === 'schlag') d *= 0.12; if (T.muede > 0) d *= 1.35; T.hp -= d; T.zuckt = 0.12; if (!T.wach && !T.D.zahm) this.e('wach', { T }); T.wach = Math.max(T.wach, 6); T.sum = (T.sum || 0) + d; T.sumT ??= 0.35; T.sumArt = art;
    if (T.D.boss && !T.halb && T.hp < T.max * 0.5) { T.halb = 1; this.nekt.push({ x: T.x + 3, z: T.z + 3, t: 0 }); this.e('wut', { T }); this.schuettel(T); }
    if (T.hp <= 0) this.stirb(T);
  }
  schuettel(T) { for (const a of T.haengt.slice()) if (a.fest) { this.loese(a); this.wirf(a, T.x, T.z, 0.8); } }
  stirb(T) {
    T.tot = 1; T.weg = 1; for (const a of T.haengt.slice()) this.loese(a); for (const q of this.tele) if (q.T === T) q.weg = 1; this.kills[T.k] = (this.kills[T.k] || 0) + 1; const D = T.D; this.e('tot', { T, x: T.x, z: T.z });
    const m = D.mut * (1 + (this.B.mut || 0) / 100), n = Math.min(12, Math.max(1, Math.round(m / 2))); for (let i = 0; i < n; i++) { const w = this.rnd() * PI2, v = 2 + this.rnd() * 5; this.mut.push({ x: T.x, z: T.z, y: 0.6, vx: Math.sin(w) * v, vz: Math.cos(w) * v, vy: 5 + this.rnd() * 4, n: m / n, t: 0 }); }
    const last = Math.max(1, Math.min(D.last, Math.ceil(this.maxVolk * 0.62))); this.lastNeu('leiche', T.x, T.z, { tier: T.k, last, fr: D.fr, r: D.boss ? D.r * 0.8 : D.r * 0.8, yaw: T.yaw });
    if (D.teil && !this.P.hatTeil?.[D.teil] && !this.neueTeile.includes(D.teil) && !this.last.some(l => l.teil === D.teil)) this.lastNeu('teil', T.x + 1.5, T.z + 1.5, { teil: D.teil, last: Math.max(2, Math.min(8, Math.ceil(this.maxVolk * 0.3))), fr: 0, r: 0.9 });
    if (D.boss) { this.bossTot = true; this.nekt.push({ x: T.x, z: T.z, t: 0 }); } else if (!D.zahm && this.rnd() < 0.16) this.nekt.push({ x: T.x, z: T.z, t: 0 });
    const k = this.schubN('kette'); if (k) { this.e('welle', { x: T.x, z: T.z, r: 4.5, art: 'kette' }); for (const t of this.tiere) if (!t.tot && H(t.x - T.x, t.z - T.z) < 4.5 + t.r) this.schade(t, 24 * k * (1 + this.rang), 'kette'); }
  }
  tier(T, dt) {
    if (T.tot) return; const h = this.h, D = T.D; T.t += dt; T.zuckt = Math.max(0, (T.zuckt || 0) - dt); if (T.sumT !== undefined) { T.sumT -= dt; if (T.sumT <= 0) { if (T.sum >= 1) this.e('zahl', { x: T.x, z: T.z, y: T.y + T.r, n: Math.round(T.sum), art: T.sumArt }); T.sum = 0; T.sumT = undefined; } }
    if (T.brand > 0) { T.brand -= dt; this.schade(T, 5 * (T.brandS || 1) * (1 + this.rang) * dt, 'saft'); if (T.tot) return; } T.netz = Math.max(0, T.netz - dt); T.taub = Math.max(0, T.taub - dt); T.muede = Math.max(0, T.muede - dt); T.wach = Math.max(0, T.wach - dt);
    const dh = H(h.x - T.x, h.z - T.z); if (T.flucht) { T.flucht -= dt; if (T.flucht <= 0) T.flucht = 0; }
    if (T.st === 'schlag') { T.sT -= dt; if (T.svx !== undefined) { T.x += T.svx * dt; T.z += T.svz * dt; const G = RADIUS - T.r, d = H(T.x, T.z); if (d > G) { T.x *= G / d; T.z *= G / d; } if (T.hoch) T.y = (D.flug ? 1.6 : 0) + Math.sin(cl(1 - T.sT / T.sD, 0, 1) * Math.PI) * T.hoch; if (T.k === 'hirschkaefer' && !T.gerammt) for (const o of this.K.O) if (H(T.x - o.x, T.z - o.z) < o.r + T.r * 0.8) { T.gerammt = 1; T.sT = 0; T.muede = 3.2; this.e('ramm', { x: T.x, z: T.z }); this.e('hinweis', { text: 'Umgekippt! Jetzt!' }); break; } } if (T.sT <= 0) { T.st = 'jagd'; T.svx = undefined; if (T.hoch) { T.y = D.flug ? 1.6 : 0; T.hoch = 0; } T.landen?.(); T.landen = null; if (!T.gerammt) T.muede = Math.max(T.muede, T.cur?.art === 'linie' ? 1.1 : 0.5); T.gerammt = 0; T.cd = (T.cur?.cd || 2) * (T.halb ? 0.8 : 1) * (0.9 + this.rnd() * 0.25); } return this.aussen(T); }
    if (T.st === 'hol') { if (T.cur && T.cur.art !== 'sprung' && T.cur.art !== 'tupf' && T.cur.art !== 'kreis' && T.cur.art !== 'ring') T.yaw += wdiff(T.yaw, T.zielYaw) * Math.min(1, dt * 12); return; }
    if (T.taub > 0 || T.muede > 0 || T.netz > 0) { T.vx = T.vz = 0; return; }
    let wx = 0, wz = 0, v = D.v; const last = T.haengt.length / T.platz; v *= 1 / (1 + last * 0.9) * (1 - (T.saug || 0)); if (dh < 9 + T.r) v *= 1 - 0.2 * Math.min(3, this.schubN('duft'));
    const lx = H(T.x - T.hx, T.z - T.hz);
    if (D.zahm) { if (T.haengt.length || dh < 4 && D.v > 2) { const d = dh || 1; wx = (T.x - h.x) / d; wz = (T.z - h.z) / d; } else { if (T.t > 3) { T.t = this.rnd(); T.wx = T.hx + (this.rnd() - 0.5) * 8; T.wz = T.hz + (this.rnd() - 0.5) * 8; } const d = H(T.wx - T.x, T.wz - T.z); if (d > 0.6) { wx = (T.wx - T.x) / d * 0.5; wz = (T.wz - T.z) / d * 0.5; } } }
    else if (!this.aus && (dh < D.aggro || T.wach > 0 && dh < D.aggro * 2) && H(h.x - T.hx, h.z - T.hz) < (D.boss ? 27 : 24)) {
      if (T.st !== 'jagd') { T.st = 'jagd'; T.cd = Math.max(T.cd, 0.5); this.e('jagd', { T }); } T.cd -= dt; const d = dh || 1, w = Math.atan2(h.x - T.x, h.z - T.z); T.yaw += wdiff(T.yaw, w) * Math.min(1, dt * (D.boss ? 3.2 : 5));
      const nah = T.r + 1.5; if (dh > nah) { wx = (h.x - T.x) / d; wz = (h.z - T.z) / d; } if (T.cd <= 0) this.angriff(T, dh); if (T.st === 'hol') return;
    } else { if (T.st === 'jagd') { T.st = 'heim'; } if (T.st === 'heim' && lx > 2) { wx = (T.hx - T.x) / lx; wz = (T.hz - T.z) / lx; } else { T.st = 'ruhe'; if (!T.wach) T.hp = Math.min(T.max, T.hp + T.max * (D.boss ? 0.004 : 0.06) * dt); if (!D.boss) { if (T.t > 4) { T.t = this.rnd() * 2; T.wx = T.hx + (this.rnd() - 0.5) * 9; T.wz = T.hz + (this.rnd() - 0.5) * 9; } const d = H(T.wx - T.x, T.wz - T.z); if (d > 0.8) { wx = (T.wx - T.x) / d * 0.35; wz = (T.wz - T.z) / d * 0.35; } } } }
    const k = 1 - Math.exp(-dt * 6); T.vx += (wx * v - T.vx) * k; T.vz += (wz * v - T.vz) * k; T.x += T.vx * dt; T.z += T.vz * dt; const s = H(T.vx, T.vz); T.lauf = s / Math.max(1, D.v); if (s > 0.4 && T.st !== 'jagd') T.yaw += wdiff(T.yaw, Math.atan2(T.vx, T.vz)) * Math.min(1, dt * 5); this.aussen(T);
  }
  aussen(T) { if (!T.D.flug || T.D.boss) for (const o of this.K.O) { const dx = T.x - o.x, dz = T.z - o.z, d = H(dx, dz), q = o.r + T.r * 0.75; if (d < q && d > 0) { T.x = o.x + dx / d * q; T.z = o.z + dz / d * q; } } for (const U of this.tiere) if (U !== T && !U.tot && !T.D.boss) { const dx = T.x - U.x, dz = T.z - U.z, d = H(dx, dz), q = (T.r + U.r) * 0.8; if (d < q && d > 0) { T.x += dx / d * (q - d) * 0.3; T.z += dz / d * (q - d) * 0.3; } } if (H(T.x, T.z) < 6 + T.r && T.D.boss) { const d = H(T.x, T.z) || 1; T.x = T.x / d * (6 + T.r); T.z = T.z / d * (6 + T.r); } }
  angriff(T, dh) {
    const h = this.h, passt = T.D.att.filter(A => (!A.wut || T.halb) && dh < ({ kegel: A.r * 0.85, kreis: A.r * 0.9, linie: A.l * 0.85, sprung: A.w, zunge: A.l * 0.9, ring: A.r, tupf: A.w + 4 })[A.art] + (A.art === 'kegel' || A.art === 'kreis' ? T.r * 0.4 : 0)); if (!passt.length) return; let A = passt[this.rnd() * passt.length | 0]; if (passt.length > 1 && A === T.cur) A = passt[(passt.indexOf(A) + 1) % passt.length];
    T.cur = A; T.st = 'hol'; T.vx = T.vz = 0; const w = Math.atan2(h.x - T.x, h.z - T.z), wind = A.wind * (T.halb ? 0.88 : 1) * (this.P.sanft ? 1.3 : 1), q = { T, A, art: A.art, t: 0, wind, x: T.x, z: T.z, yaw: w, r: A.r, a: A.a, l: A.l, b: A.b }; T.zielYaw = w; T.holT = 0; T.holD = wind;
    if (A.art === 'sprung') { const d = Math.min(dh, A.w), vor = 0.25; q.x = T.x + Math.sin(w) * d + h.vx * vor; q.z = T.z + Math.cos(w) * d + h.vz * vor; T.yaw = w; }
    if (A.art === 'tupf') { T.yaw = w; for (let i = 0; i < A.n; i++) { const e = this.rnd() * PI2, g = i ? 2 + this.rnd() * A.w * 0.75 : 0; this.tele.push({ ...q, art: 'kreis', x: h.x + Math.sin(e) * g, z: h.z + Math.cos(e) * g, wind: wind + i * 0.14, extra: i > 0, tupf: 1, letzt: i === A.n - 1 }); } this.e('hol', { T, A }); return; }
    this.tele.push(q); this.e('hol', { T, A });
  }
  telegramme(dt) {
    for (const q of this.tele) { if (q.weg) continue; q.t += dt; if (q.T.netz > 0 && !q.tupf) { q.weg = 1; if (q.T.st === 'hol') { q.T.st = 'jagd'; q.T.cd = 1; } continue; } if (q.t >= q.wind) { q.weg = 1; this.zuschlag(q); } } this.tele = this.tele.filter(q => !q.weg);
    for (const r of this.ringe) { const a = r.r; r.r += 15 * dt; for (const x of this.a) if (x.st !== 4 && x.st !== 5) { const d = H(x.x - r.x, x.z - r.z); if (d >= a && d < r.r) { if (this.rnd() < 0.12) this.falle(x, r.x, r.z); else if (this.rnd() < 0.5) { this.loese(x); this.wirf(x, r.x, r.z, 0.7); } } } const d = H(this.h.x - r.x, this.h.z - r.z); if (d >= a && d < r.r && !(this.h.sprung > 0)) this.triff(1, 'ring'); if (r.r >= r.max) r.weg = 1; } this.ringe = this.ringe.filter(r => !r.weg);
  }
  zuschlag(q) {
    const T = q.T, A = q.A, h = this.h; const fertig = (sek) => { if (T.st === 'hol') { T.st = 'schlag'; T.sT = T.sD = sek; } }; this.e('zuschlag', { art: q.art, x: q.x, z: q.z, T, r: q.r, yaw: q.yaw, l: q.l, tupf: q.tupf, a: q.a });
    if (q.tupf) { this.schlag((x, z) => H(x - q.x, z - q.z) < q.r, q.x, q.z, { max: 2 }); if (q.letzt) fertig(0.15); return; }
    if (q.art === 'kreis') { this.schlag((x, z, a) => H(x - T.x, z - T.z) < q.r + (a ? 0 : 0.2), T.x, T.z); fertig(0.25); }
    else if (q.art === 'kegel') { T.yaw = q.yaw; this.schlag((x, z) => { const dx = x - T.x, dz = z - T.z, d = H(dx, dz); return d < q.r && Math.abs(wdiff(q.yaw, Math.atan2(dx, dz))) < q.a; }, T.x, T.z); if (A.pfuetze) for (let i = 1; i <= 3; i++) this.pf.push({ x: T.x + Math.sin(q.yaw) * i * q.r * 0.3, z: T.z + Math.cos(q.yaw) * i * q.r * 0.3, r: 1 + i * 0.35, t: 3.5, wer: 'saeure' }); fertig(0.25); }
    else if (q.art === 'linie') { const s = Math.sin(q.yaw), c = Math.cos(q.yaw), x0 = T.x, z0 = T.z; this.schlag((x, z, a) => { if (a && a.fest && a.st === 1 && a.ziel === T && !A.still) return false; const dx = x - x0, dz = z - z0, l = dx * s + dz * c, b = Math.abs(dx * c - dz * s); return l > -0.5 && l < q.l && b < q.b * 0.5 + 0.55; }, x0, z0); if (A.pfuetze) for (let i = 1; i <= 4; i++) this.pf.push({ x: x0 + s * i * q.l / 4, z: z0 + c * i * q.l / 4, r: 1.8, t: 5, wer: 'schleim' }); if (A.still) return fertig(0.35); fertig(0.38); T.yaw = q.yaw; T.svx = s * q.l * 0.85 / 0.38; T.svz = c * q.l * 0.85 / 0.38; }
    else if (q.art === 'zunge') { const s = Math.sin(q.yaw), c = Math.cos(q.yaw); T.yaw = q.yaw; let n = 0; for (const a of this.a.slice()) { if (a.st === 4 || a.st === 5 || a.st === 1 && a.fest) continue; const dx = a.x - T.x, dz = a.z - T.z, l = dx * s + dz * c, b = Math.abs(dx * c - dz * s); if (l > 0 && l < q.l && b < q.b * 0.5 + 0.4 && n < 5) { if (this.falle(a, T.x, T.z)) n++; } } const dx = h.x - T.x, dz = h.z - T.z, l = dx * s + dz * c; if (l > 0 && l < q.l && Math.abs(dx * c - dz * s) < q.b * 0.5 + 0.55 && h.inv <= 0) { this.triff(1, 'zunge'); h.x = T.x + s * (T.r + 2); h.z = T.z + c * (T.r + 2); } fertig(0.4); }
    else if (q.art === 'ring') { this.ringe.push({ x: T.x, z: T.z, r: T.r, max: q.r }); fertig(0.35); }
    else if (q.art === 'sprung') { fertig(0.36); T.svx = (q.x - T.x) / 0.36; T.svz = (q.z - T.z) / 0.36; T.hoch = T.D.boss ? 5 : 3; T.landen = () => { this.e('aufprall', { x: T.x, z: T.z, r: q.r }); this.schlag((x, z, a) => !(a && a.fest && a.ziel === T) && H(x - T.x, z - T.z) < q.r, T.x, T.z); }; }
  }

  // ---------- Lasten, Geschosse, Aufsammeln ----------
  lasten(dt) {
    const tb = 1 + 0.3 * this.schubN('zucker') + (this.B.trag || 0) / 100, L = this.teil.laeufer ? 1 + this.teil.laeufer / 200 : 1;
    for (const l of this.last) {
      l.da = 0; for (const a of l.tr) if (a.fest) l.da += a.g > 1 ? 4 : 1; l.mit = this.mit(l); const b = this.brauch(l), da = l.da + (l.da ? l.mit : 0);
      if (da >= b && l.tr.length) { const f = Math.min(1.5, 0.85 + 0.45 * (da / b - 1) + 0.15), v = 5.8 * f * tb * L; l.v += (v - l.v) * Math.min(1, dt * 4); const [gx, gz] = this.K.heim(l.x, l.z), w = Math.atan2(gx, gz); l.kurs = l.kurs === undefined ? w : l.kurs + wdiff(l.kurs, w) * Math.min(1, dt * 6); l.x += Math.sin(l.kurs) * l.v * dt; l.z += Math.cos(l.kurs) * l.v * dt; l.y += ((this.see ? 0.9 : 0.42) - l.y) * Math.min(1, dt * 6); if (!l.los) { l.los = 1; this.e('hoch', { l, x: l.x, z: l.z }); }
        for (const o of this.K.O) { const dx = l.x - o.x, dz = l.z - o.z, d = H(dx, dz), q = o.r + 0.6; if (d < q && d > 0) { l.x = o.x + dx / d * q; l.z = o.z + dz / d * q; } } if (H(l.x, l.z) < 2.6) this.abgeben(l); }
      else { l.v = 0; l.los = 0; l.y *= 0.85; }
    }
  }
  abgeben(l, still) {
    if (l.weg) return; l.weg = 1; const n = l.tr.length; for (const a of l.tr.slice()) { this.loese(a); a.st = 3; } const fr = l.fr * (1 + (this.B.nahrung || 0) / 100) + (l.fr ? n * this.schubN('spur') : 0);
    if (l.teil) { this.neueTeile.push(l.teil); this.e('teil', { id: l.teil }); } if (l.fund) { this.funde.push(l.k); this.e('fund', { id: l.k, f: l.fund }); }
    if (fr) { this.nahrung += fr; this.brut += fr; this.geliefert[l.tier || l.k] = (this.geliefert[l.tier || l.k] || 0) + 1; this.e('abgabe', { n: Math.round(fr), x: l.x, z: l.z, k: l.tier || l.k }); if (!still) this.schubPlus(fr * 0.22); const pr = 9 + 5 * this.rang; while (this.brut >= pr) { this.brut -= pr; if (!still && this.a.length < this.maxVolk) this.neu(0.1); } }
  }
  schubPlus(n) { this.schub += n; const z = this.schubZiel; if (this.schub >= z && !this.aus && !this.wahl) { this.schub -= z; this.schubNr++; this.wahl = this.ziehe(); this.e('schub', { wahl: this.wahl }); } }
  get schubZiel() { return Math.round(SCHUB_ZIEL(this.schubNr) * [1, 1.9, 3.4][this.rang] * (this.schubNr === 0 ? 1 - (this.B.start || 0) / 100 : 1)); }
  ziehe() { const L = Object.keys(SCHUEBE).filter(k => this.schubN(k) < SCHUEBE[k].max && (!SCHUEBE[k].teil || Object.keys(this.teil).length) && !(k === 'gelee' && this.h.max >= 9)), out = []; while (out.length < 3 && L.length) out.push(L.splice(this.rnd() * L.length | 0, 1)[0]); return out; }
  waehle(k) {
    if (!this.wahl || !this.wahl.includes(k)) return; this.wahl = null; this.schuebe[k] = this.schubN(k) + 1; const h = this.h; h.inv = Math.max(h.inv, 0.6); this.e('gewaehlt', { k });
    if (k === 'nachschub') { this.maxVolk += 8; for (let i = 0; i < 8; i++) { const a = this.neu(i * 0.06); a.quer = 1; } } if (k === 'gelee') { h.max++; h.hp = h.max; } if (k === 'riesin') { let n = 3; for (const a of this.a) if (a.g === 1 && a.st !== 5 && n-- > 0) a.g = 2.1; while (n-- > 0) this.neu(0.1).g = 2.1; }
  }
  kleinkram(dt) {
    const h = this.h; for (const m of this.mut) { m.t += dt; if (m.t < 0.45) { m.x += m.vx * dt; m.z += m.vz * dt; m.y = Math.max(0.3, m.y + m.vy * dt); m.vy -= 22 * dt; } else { const dx = h.x - m.x, dz = h.z - m.z, d = H(dx, dz) || 1, v = Math.min(30, 6 + (m.t - 0.45) * 34); m.x += dx / d * v * dt; m.z += dz / d * v * dt; m.y += (0.9 - m.y) * dt * 5; if (d < Math.max(0.9, v * dt * 1.2)) { m.weg = 1; this.mutagen += m.n; this.e('mut', { n: m.n }); this.schubPlus(m.n); } } } if (this.mut.length) this.mut = this.mut.filter(m => !m.weg);
    for (const n of this.nekt) { n.t += dt; if (H(n.x - h.x, n.z - h.z) < 1.8 && h.hp < h.max) { n.weg = 1; h.hp++; this.e('heil', { x: h.x, z: h.z }); } } if (this.nekt.length) this.nekt = this.nekt.filter(n => !n.weg && n.t < 40);
    for (const p of this.pf) p.t -= dt; if (this.pf.length) this.pf = this.pf.filter(p => p.t > 0);
    for (const s of this.schuesse) { const T = s.ziel, dx = T.x - s.x, dz = T.z - s.z, d = H(dx, dz) || 1; if (T.weg) { s.weg = 1; continue; } s.x += dx / d * s.v * dt; s.z += dz / d * s.v * dt; s.y += (T.y + T.r * 0.6 - s.y) * dt * 6; if (d < T.r * 0.7 + 0.6) { s.weg = 1; this.schade(T, s.d, 'saeure'); T.brand = Math.max(T.brand, 0.8); T.brandS ||= 1; this.e('klatsch', { x: s.x, z: s.z }); } } if (this.schuesse.length) this.schuesse = this.schuesse.filter(s => !s.weg);
    for (const b of this.blasen) { b.t += dt / 0.7; if (b.t >= 1) { b.weg = 1; this.e('welle', { x: b.zx, z: b.zz, r: 4.4, art: 'gift' }); for (const T of this.tiere) if (H(T.x - b.zx, T.z - b.zz) < 4.2 + T.r) this.schade(T, b.d, 'gift'); } } if (this.blasen.length) this.blasen = this.blasen.filter(b => !b.weg);
    if (this.see && !this.aus) for (const l of this.luft) { l.an = l.rest > 0 && H(l.x - h.x, l.z - h.z) < 2.8; if (l.an) { const n = Math.min(l.rest, dt * 6); l.rest -= n; this.rest = Math.min(this.zeit, this.rest + n); if (l.rest <= 0) this.e('luftLeer', { x: l.x, z: l.z }); } }
  }
  ergebnis() { return { r: this.r, nahrung: Math.round(this.nahrung), mutagen: Math.round(this.mutagen), tote: this.tote, kills: this.kills, funde: this.funde, teile: this.neueTeile, bossTot: this.bossTot, bossRest: this.bossTot ? 0 : cl(this.boss.hp / this.boss.max, 0.05, 1), grund: this.grund, zeit: this.t, geliefert: this.geliefert, schuebe: this.schuebe }; }
}
