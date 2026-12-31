// GEWIMMEL 2 – Grundriss des Klimahauses: Hindernisse, Wasser, Schatten, Verstecke, Wärme, Wegfindung
import { HALLEN, HALLE_IDS, TUEREN, TUERBREIT, FUNDE, HALB } from './daten.js?v1';
const H = Math.hypot, PI = Math.PI;
export const zufall = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// Grundflächen als Kreise [x, z, r] im eigenen Raum des Gegenstands (vorn +z). v = Versteck, s = Schatten
const reihe = (l, r, n, x = 0) => Array.from({ length: n }, (_, i) => [x, (i / (n - 1) - 0.5) * (l - 2 * r), r]);
const quer = (b, r, n, z = 0) => Array.from({ length: n }, (_, i) => [(i / (n - 1) - 0.5) * (b - 2 * r), z, r]);
export const DINGE = {
  stiefel: { k: [...reihe(20, 4.4, 4).map(c => [c[0], c[1] - 5, c[2]]), [2.5, 9, 4.2], [6.5, 9.5, 3.8], [10, 9.5, 3.2]], v: [0, -19.5, 4.6] },
  handy: { k: [...reihe(19, 3, 5, -2.2), ...reihe(19, 3, 5, 2.2)], v: null },
  tasse: { k: [[-5.6, 0, 1.6], [5.6, 0, 1.6], [-5.6, 5, 1.6], [5.6, 5, 1.6], [0, 8.5, 5], [-5.6, -4.6, 1.5], [5.6, -4.6, 1.5]], v: [0, 0.4, 4.2] },
  kanne: { k: [[0, 0, 8]] }, topf: { k: [[0, 0, 6.6]] },
  kopfhoerer: { k: [[-7.5, 5, 3.8], [7.5, 5, 3.8], [-8, 0, 1.5], [-7, -4, 1.5], [-4.6, -7.4, 1.5], [-1.6, -9, 1.5], [1.6, -9, 1.5], [4.6, -7.4, 1.5], [7, -4, 1.5], [8, 0, 1.5]], v: [0, -1.5, 4.6] },
  stift: { k: reihe(27, 1.1, 13) }, murmel: { k: [[0, 0, 2.7]] },
  lego: { k: quer(7, 1.9, 3) }, batterie: { k: reihe(11, 2.2, 4) },
  becher: { k: [[0, 0, 5]] }, kamera: { k: [...quer(15, 3.4, 4), [0, 5, 4]] },
  klemmbrett: { k: [...quer(17, 1.5, 7, 10.5), ...quer(17, 1.2, 7, -11)], v: [0, 0, 6.6], dach: 1 },
  taschenlampe: { k: reihe(20, 2.5, 7) }, flasche: { k: [[0, 0, 4.6]] }, schild: { k: [[0, 0, 1]] },
  schluessel: { k: [...reihe(18, 1.5, 7), [-1.6, 9.5, 1.7], [1.6, 9.5, 1.7]] },
  creme: { k: [...reihe(15, 3, 4)], v: null }, sonnenbrille: { k: [[-8.6, 1, 1.2], [8.6, 1, 1.2], [0, 1.6, 1.2]], v: [0, -2.5, 6.4], dach: 1 },
  faeustling: { k: [...reihe(17, 4.2, 4), [6.4, 1.5, 2.4]], v: [0, -10.6, 4.2] },
  kugel: { k: [[0, 0, 6]] }, wuerfel: { k: [[0, 0, 2.5]] }, heizlampe: { k: [[0, -6, 3.2]], warm: [0, 3, 9.5] }, kabeltrommel: { k: [[0, 0, 7]] },
  schrank: { k: [...quer(20, 4, 4), ...quer(20, 4, 4, 4)] }, luefter: { k: [[-6, 0, 2.6], [-2, 0, 2.6], [2, 0, 2.6], [6, 0, 2.6]] }, eimer: { k: [[0, 0, 7]] }, dreher: { k: reihe(24, 1.3, 11) },
  thermos: { k: [...reihe(22, 4, 5)], warm: [0, -14, 8.5] }, abluft: { k: [[0, 0, 4.2]], warm: [0, 7, 9.5] }, ast: { k: reihe(16, 1.3, 7) },
  // Natur
  stein: { k: [[0, 0, 3]], s: 1 }, stiel: { k: [[0, 0, 1.1]] }, stamm: { k: [[0, 0, 4.4]] }, brettwurzel: { k: [[0, 0, 5.4], [6, 1, 1.4], [-5, 4, 1.4], [-3.4, -6, 1.4]] },
  monstera: { k: [[0, 0, 1.6]], s: 1 }, stumpf: { k: [[0, 0, 5]] }, kaktus: { k: [[0, 0, 2.4]], s: 1 }, kugelkaktus: { k: [[0, 0, 3.2]], s: 1 }, fels: { k: [[0, 0, 4.4]], s: 1 },
  eis: { k: [[0, 0, 3.6]] }, wehe: { k: [[0, 0, 4]] }, rohr: { k: reihe(24, 2, 9) }, kiste: { k: [[-2, -2, 3], [2, -2, 3], [-2, 2, 3], [2, 2, 3]] }, pilz: { k: [[0, 0, 1.6]], s: 1 },
};
// Gesetzt: [Art, x, z, Drehung, Maß]
const GESETZT = {
  garten: [['stiefel', 26, -22, 0.7], ['handy', -26, 14, 0.5], ['tasse', 14, 40, 2.5], ['kanne', -44, 44, 2.4], ['topf', 48, -14, 0], ['kopfhoerer', -8, -34, 0.3], ['stift', -20, 34, 1.9], ['murmel', 12, 20, 0], ['murmel', 17, 22.5, 0, 0.8], ['schild', 9, -14, 0], ['lego', -14, 48, 0.4], ['lego', 30, 8, 1.2], ['topf', -50, -12, 0, 1.05], ['stein', 24, 48, 0, 1.3], ['stein', -48, -52, 0, 1.4], ['schluessel', 50, 12, 0.3], ['klemmbrett', -22, -50, 0.15]],
  tropen: [['becher', -16, -33, 0], ['stamm', -46, -8, 0, 1.2], ['brettwurzel', 14, -2, 0.4], ['brettwurzel', -18, 16, 2, 0.9], ['stamm', 50, 24, 0], ['kamera', 22, 24, 0.6], ['klemmbrett', 26, -40, 2.2], ['flasche', -34, -46, 0], ['monstera', 6, 26, 0], ['monstera', -28, -10, 0], ['monstera', 40, -36, 0], ['monstera', -8, 48, 0], ['stamm', 24, 54, 0, 0.9], ['stift', 2, -30, 1.1], ['tasse', -50, 12, 1.2], ['monstera', 28, 6, 0], ['schild', 9, -48, 0]],
  moor: [['stiefel', 42, 34, 0.31], ['stumpf', 30, -26, 0], ['stumpf', -52, -20, 1, 1.1], ['stumpf', -8, 28, 2, 0.8], ['ast', 14, -6, 1.3], ['ast', 44, -10, 0.4], ['eimer', -50, 48, 0], ['pilz', 24, 6, 0], ['pilz', -26, -34, 0, 1.3], ['pilz', 6, 52, 0, 1.2], ['flasche', 22, 48, 0], ['stumpf', 52, 50, 0, 0.9], ['brettwurzel', -30, -8, 1], ['pilz', 48, -36, 0], ['schild', 48, 10, 0], ['klemmbrett', -26, 50, 1.8]],
  wueste: [['creme', -44, 23, 1.6], ['kaktus', -26, -22, 0, 1.2], ['kaktus', 16, 14, 0], ['kugelkaktus', -10, 24, 0], ['kugelkaktus', 22, -14, 0, 1.2], ['fels', 0, -14, 0], ['fels', -44, 46, 0, 1.4], ['fels', 50, 20, 0, 1.2], ['sonnenbrille', 14, -36, 2.8], ['kaktus', 24, 50, 0, 1.3], ['fels', 26, 12, 0, 0.9], ['taschenlampe', -16, 46, 1.2], ['kaktus', -50, -8, 0], ['tasse', -18, 6, 2.2], ['klemmbrett', 38, -24, 0.5], ['kugelkaktus', 6, 34, 0], ['fels', -36, -52, 0, 1.3], ['schild', -48, -9, 0], ['batterie', 40, 4, 1]],
  kaelte: [['heizlampe', 4, 36, 0.3], ['abluft', -22, 6, 0.2], ['thermos', 34, 6, 2.6], ['faeustling', 26, 43, 0.19], ['kugel', -6, -14, 0], ['eis', 14, 16, 0, 1.2], ['eis', -44, 0, 0, 1.4], ['wehe', 20, -20, 0, 1.3], ['wehe', -24, -30, 0, 1.5], ['eis', 50, 24, 0, 1.3], ['wuerfel', -8, 24, 0.4], ['wuerfel', -4, 27, 1.2, 0.8], ['wehe', -52, 50, 0, 1.4], ['eis', 10, -40, 0, 1.1], ['stift', 28, -52, 1.3], ['schild', 9, 50, 0], ['wehe', 48, -14, 0], ['tasse', -40, -28, 0.8], ['eis', -20, 46, 0]],
  zentrale: [['schrank', -8, -53, 0], ['schrank', 24, -53, 0], ['kabeltrommel', -44, 6, 0.4], ['luefter', 20, 10, 0.5], ['kiste', -14, 14, 0.3], ['kiste', 40, 46, 0.1, 1.2], ['dreher', -20, -16, 1.0], ['eimer', 30, -18, 0], ['rohr', 0, 36, 1.57], ['rohr', 50, 6, 0], ['batterie', 12, 24, 0.7], ['batterie', 16, 26, 1.9], ['lego', -30, 44, 0.3], ['klemmbrett', -44, 34, 0.4], ['handy', 24, 40, 1.2], ['schluessel', -4, -10, 2.2], ['schild', -48, 9, 0]],
};
const FUELL = { garten: [['stiel', 12], ['stein', 6, 0.7]], tropen: [['stiel', 8], ['monstera', 4], ['stein', 3, 0.7]], moor: [['pilz', 6, 0.8], ['stein', 4, 0.8]], wueste: [['fels', 5, 0.6], ['kaktus', 5, 0.8]], kaelte: [['eis', 6, 0.7], ['wehe', 4, 0.8]], zentrale: [['wuerfel', 0], ['kiste', 3, 0.6], ['lego', 4]] };
// Teiche: x, z, r. Nach der Pumpe schrumpfen sie
const TEICHE = { moor: [[14, -20, 9], [6, 12, 12], [-16, -20, 11], [-14, 8, 10], [-30, 6, 9], [26, 36, 0], [-2, -4, 8], [22, 24, 7], [-6, 40, 9], [-22, 24, 8]], tropen: [[34, 34, 0]], wueste: [[-4, 4, 0]] };
export const OASE = [-4, 6, 6];
const WARM2 = { kaelte: [[-38, -16, 9], [8, -30, 8], [44, -24, 8], [-14, -44, 8]] };
export const INSELN = WARM2.kaelte;

export const halleBei = (x, z) => { for (const id of HALLE_IDS) { const m = HALLEN[id].m; if (Math.abs(x - m[0]) <= 62 && Math.abs(z - m[1]) <= 62) return id; } return null; };
export const welt = (id, p) => [HALLEN[id].m[0] + p[0], HALLEN[id].m[1] + p[1]];

export function baueKarte() {
  const K = {};
  for (const id of HALLE_IDS) {
    const [mx, mz] = HALLEN[id].m, q = zufall(id.length * 977 + id.charCodeAt(0) * 31), O = [], V = [], S = [], WM = []; const Q = HALLEN[id];
    const setze = (typ, x, z, rot, ma = 1) => {
      const D = DINGE[typ], c = Math.cos(rot), s = Math.sin(rot), um = p => [mx + x + (p[0] * c + p[1] * s) * ma, mz + z + (-p[0] * s + p[1] * c) * ma, p[2] * ma];
      const o = { typ, x: mx + x, z: mz + z, rot, ma, k: D.k.map(um), r: Math.max(...D.k.map(k => H(k[0], k[1]) + k[2])) * ma }; O.push(o);
      if (D.v) { const v = um(D.v); V.push({ x: v[0], z: v[1], r: v[2] }); o.v = v; } if (D.warm) { const v = um(D.warm); WM.push({ x: v[0], z: v[1], r: v[2] }); }
      if (id === 'wueste') { if (D.v) { const v = um(D.v); S.push({ x: v[0], z: v[1], r: v[2] + 0.6 }); } const R = D.k.reduce((a, k) => Math.max(a, k[2]), 0) * ma; if (R > 1.2) S.push({ x: mx + x - 3 - R * 0.5, z: mz + z - 1.5, r: R * 1.35 + 1.6 }); }
      return o;
    };
    for (const g of GESETZT[id]) setze(...g);
    const frei = [[...Q.lager, 14], [...Q.nest, 9], [...Q.regler, 8], ...(Q.posten ? [[...Q.posten, 7.5]] : []), [0, 0, id === 'garten' ? 15 : 0], [0, -58, 13], [0, 58, 13], [-58, 0, 13], [58, 0, 13], ...Object.values(FUNDE).filter(f => f.halle === id).map(f => [...f.p, 5.5]), ...(TEICHE[id] || []).map(t => [t[0], t[1], t[2] + 3])];
    for (const [typ, n, ma = 1] of FUELL[id]) for (let i = 0, v = 0; i < n && v < 200; v++) { const x = (q() - 0.5) * 108, z = (q() - 0.5) * 108, R = (DINGE[typ].k[0][2] + 2) * ma; if (frei.some(f => H(f[0] - x, f[1] - z) < f[2] + R) || O.some(o => H(o.x - mx - x, o.z - mz - z) < o.r + R + 3)) continue; setze(typ, x, z, q() * 6.28, ma * (0.85 + q() * 0.35)); i++; }
    K[id] = { id, m: [mx, mz], O, V, S, WM, W: (TEICHE[id] || []).filter(t => t[2] > 0).map(t => ({ x: mx + t[0], z: mz + t[1], r: t[2] })) };
  }
  return K;
}

// ---------- Raster und Wege ----------
export const ZE = 2, RAND = 188, N = RAND * 2 / ZE; // 188 x 188 Felder
export const feldI = (x, z) => { const i = (x + RAND) / ZE | 0, j = (z + RAND) / ZE | 0; return i < 0 || j < 0 || i >= N || j >= N ? -1 : j * N + i; };
export class Raster {
  constructor(K) { this.K = K; this.zu = new Uint8Array(N * N); this.nass = new Uint8Array(N * N); this.fassung = 0; this.cache = new Map(); }
  // offen: Tür-Kennungen, gepumpt: Teiche klein, schwimmt: Wasser begehbar
  baue(offen, gepumpt, schwimmt) {
    const z = this.zu, n = this.nass; z.fill(1); n.fill(0); this.schwimmt = schwimmt;
    for (const id of HALLE_IDS) { const [mx, mz] = HALLEN[id].m; for (let j = 0; j < N; j++) { const y = j * ZE - RAND + 1; if (Math.abs(y - mz) > HALB - 1.4) continue; for (let i = 0; i < N; i++) { const x = i * ZE - RAND + 1; if (Math.abs(x - mx) <= HALB - 1.4) z[j * N + i] = 0; } } }
    for (const t of TUEREN) { if (!offen(t)) continue; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i * ZE - RAND + 1 - t.x, y = j * ZE - RAND + 1 - t.z, a = t.quer === 'x' ? x : y, b = t.quer === 'x' ? y : x; if (Math.abs(a) < 5 && Math.abs(b) < TUERBREIT - 1) z[j * N + i] = 0; } }
    for (const id in this.K) { const H2 = this.K[id]; const kreis = (x, y, r, f) => { const a = Math.max(0, (x - r + RAND) / ZE | 0), b = Math.min(N - 1, (x + r + RAND) / ZE | 0), c = Math.max(0, (y - r + RAND) / ZE | 0), d = Math.min(N - 1, (y + r + RAND) / ZE | 0); for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) if (H(i * ZE - RAND + 1 - x, j * ZE - RAND + 1 - y) < r) f(j * N + i); };
      for (const o of H2.O) for (const k of o.k) kreis(k[0], k[1], k[2] + 0.75, i => { z[i] = 1; }); for (const w of H2.W) kreis(w.x, w.z, w.r * (gepumpt ? 0.5 : 1), i => { n[i] = 1; if (!schwimmt) z[i] = 1; }); }
    this.fassung++; this.cache.clear();
  }
  // Entfernungsfeld zum Ziel (Dial-Verfahren)
  weg(x, y) {
    let c = this.naechst(x, y); if (c < 0) return null; let F = this.cache.get(c); if (F) { this.cache.delete(c); this.cache.set(c, F); return F; }
    const D = new Uint16Array(N * N).fill(65535), Z = this.zu, E = Array.from({ length: 16 }, () => []); D[c] = 0; E[0].push(c); let d = 0, leer = 0, akt = 0;
    while (leer < 16) { const q = E[d & 15]; if (!q.length) { d++; leer++; continue; } leer = 0; while (q.length) { const i = q.pop(); if (D[i] !== d) continue; const cx = i % N, cy = i / N | 0; for (let k = 0; k < 8; k++) { const nx = cx + DX[k], ny = cy + DY[k]; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue; const j = ny * N + nx; if (Z[j]) continue; if (k > 3 && (Z[cy * N + nx] || Z[ny * N + cx])) continue; const e = d + (k > 3 ? 7 : 5) + (this.nass[j] ? 3 : 0); if (e < D[j]) { D[j] = e; E[e & 15].push(j); } } akt++; } d++; }
    F = { D, x: (c % N) * ZE - RAND + 1, z: (c / N | 0) * ZE - RAND + 1, c }; this.cache.set(c, F); if (this.cache.size > 26) this.cache.delete(this.cache.keys().next().value); return F;
  }
  naechst(x, y, weit = 12) { const c = feldI(x, y); if (c >= 0 && !this.zu[c]) return c; const cx = (x + RAND) / ZE | 0, cy = (y + RAND) / ZE | 0; let best = -1, bd = 1e9; for (let j = -weit; j <= weit; j++) for (let i = -weit; i <= weit; i++) { const a = cx + i, b = cy + j; if (a < 0 || b < 0 || a >= N || b >= N || this.zu[b * N + a]) continue; const e = i * i + j * j; if (e < bd) { bd = e; best = b * N + a; } } return best; }
  // Richtung von (x, y) entlang des Feldes, drei Schritte vorausgeschaut
  richtung(F, x, y, o, schau = 3) {
    let i = feldI(x, y); if (i < 0) return false; const D = F.D; if (D[i] === 65535) { i = this.naechst(x, y, 4); if (i < 0 || D[i] === 65535) return false; const tx = (i % N) * ZE - RAND + 1, ty = (i / N | 0) * ZE - RAND + 1, l = H(tx - x, ty - y) || 1; o.x = (tx - x) / l; o.z = (ty - y) / l; o.d = D[i]; return true; }
    let c = i; for (let s = 0; s < schau; s++) { let b = c, bd = D[c]; const cx = c % N, cy = c / N | 0; for (let k = 0; k < 8; k++) { const nx = cx + DX[k], ny = cy + DY[k]; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue; const j = ny * N + nx; if (D[j] < bd) { if (k > 3 && (this.zu[cy * N + nx] || this.zu[ny * N + cx])) continue; bd = D[j]; b = j; } } if (b === c) break; c = b; }
    const tx = (c % N) * ZE - RAND + 1, ty = (c / N | 0) * ZE - RAND + 1, l = H(tx - x, ty - y); if (l < 0.01) return false; o.x = (tx - x) / l; o.z = (ty - y) / l; o.d = D[i]; return true;
  }
  erreichbar(F, x, y) { const i = this.naechst(x, y, 4); return i >= 0 && F.D[i] < 65535; }
}
const DX = [1, -1, 0, 0, 1, 1, -1, -1], DY = [0, 0, 1, -1, 1, -1, 1, -1];
