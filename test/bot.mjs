// Testspieler: k = Können 0..1 (Ausweichen, Zielwahl)
import { wdiff } from '../js/sim.js';
const H = Math.hypot;
export class Bot {
  constructor(k, rnd) { this.k = k; this.rnd = rnd; this.ziel = null; this.t = 0; this.seen = new Map(); }
  gefahr(S, x, z) { for (const q of S.tele) { let s = this.seen.get(q); if (s === undefined) { s = this.rnd() < 0.25 + this.k * 0.75 ? 0.45 - this.k * 0.3 : 9; this.seen.set(q, s); } if (q.t < s) continue; const dx = x - q.x, dz = z - q.z, d = H(dx, dz); if ((q.art === 'kreis' || q.art === 'sprung') && d < q.r + 0.9) return q; if (q.art === 'kegel' && d < q.r + 0.8 && Math.abs(wdiff(q.yaw, Math.atan2(dx, dz))) < q.a + 0.15) return q; if (q.art === 'linie' || q.art === 'zunge') { const s = Math.sin(q.yaw), c = Math.cos(q.yaw), l = dx * s + dz * c, b = Math.abs(dx * c - dz * s); if (l > -1 && l < q.l && b < q.b / 2 + 1.4) return q; } } for (const w of S.wellen) if (w.t > 0) { const s = Math.sin(w.w), c = Math.cos(w.w), l = x * s + z * c; if (l > w.p && l < w.p + 5) return { art: 'ring', x: x - s, z: z - c }; } for (const k of S.kugeln) { const dx = x - k.x, dz = z - k.z, s = Math.sin(k.w), c = Math.cos(k.w), l = dx * s + dz * c; if (l > 0 && l < 9 && Math.abs(dx * c - dz * s) < k.r + 1.2) return { art: 'linie', x: k.x, z: k.z, yaw: k.w, wind: 9, t: 0 }; } for (const r of S.ringe) { const d = H(x - r.x, z - r.z); if (d > r.r && d < r.r + 3) return { art: 'ring', x: r.x, z: r.z }; } return null; }
  waehle(S) { return S.wahl[this.rnd() * S.wahl.length | 0]; }
  denke(S, dt) {
    if (S.frage) S.antwort(this.nacht === 0 ? false : S.h.hp >= 2); if (S.verw > 0 && !S.aus && (S.boss && !S.boss.tot && S.boss.wach > 0 && H(S.boss.x - S.h.x, S.boss.z - S.h.z) < 14 || S.nacht && S.rest < 40)) S.verwandle();
    const h = S.h, g = this.gefahr(S, h.x, h.z); this.t -= dt;
    if (g) { let dx = h.x - g.x, dz = h.z - g.z; if (g.art === 'linie' || g.art === 'zunge' || g.art === 'kegel') { const s = Math.sin(g.yaw), c = Math.cos(g.yaw), b = dx * c - dz * s; const v = b >= 0 ? 1 : -1; dx = c * v; dz = -s * v; } const d = H(dx, dz) || 1; return { x: dx / d, z: dz / d, sprung: (g.art === 'ring' || g.wind - g.t < 0.35) && this.rnd() < 0.05 + this.k * 0.5 }; }
    if (this.t <= 0 || !this.ziel || this.ziel.weg) { this.t = 1.2; const kr = S.kraft, dps = kr * S.kaste.biss * (1 + 0.4 * S.schubN('biss')) * 0.75 + 12 + Object.values(S.teil).reduce((a, b) => a + Math.min(40, b) * 0.5, 0); let best = null, bs = -1e9;
      for (const l of S.last) { if (l.v > 0 || l.tr.length >= l.last || l.dieb) continue; if (l.last > S.freiNah + S.mit(l) + 1 && l.last > kr * 0.9) continue; const d = H(l.x - h.x, l.z - h.z), w = l.glanz ? 30 + l.glanz * 6 : l.teil ? 60 : l.fund ? 45 : l.fr / Math.max(1, l.last) * 1.5 + Math.min(l.fr, 30); const s = w - d * 1.1; if (s > bs) { bs = s; best = l; } }
      for (const T of S.tiere) { if (T.unsicht > 0 || T.unten > 0) continue; const d = H(T.x - h.x, T.z - h.z), z = T.hp / dps; if (T.D.boss ? z > 40 || S.rest < z + d / 8 || S.t < 25 : z > 16) continue; const w = T.D.boss ? 90 : T.D.mut * 2 + T.D.fr * 0.5 + (T.D.teil && !S.P.hatTeil?.[T.D.teil] ? 25 : 0); const s = w - d * 1.1 - z * 1.2; if (s > bs) { bs = s; best = T; } }
      this.ziel = best; }
    const z = this.ziel; if (!z) return { x: -h.x / 20, z: -h.z / 20 }; const dx = z.x - h.x, dz = z.z - h.z, d = H(dx, dz), nah = z.D ? z.r + 1.6 : z.r + 1.2; if (d < nah) return { x: 0, z: 0 }; return { x: dx / d, z: dz / d };
  }
}
