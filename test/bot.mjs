// Testspieler: plant ein paar Zehntelsekunden voraus. koennen 0..1
import { bewege, hoehe } from '../js/sim.js';
export class Bot {
  constructor(k, rnd) { this.k = k; this.r = rnd; this.t = 0; this.h = false; this.plan = []; }
  denke(s, dt) {
    this.t -= dt; if (this.plan.length) { this.plan[0][1] -= dt; if (this.plan[0][1] <= 0) this.plan.shift(); }
    if (this.t > 0) { s.halten = this.plan.length ? this.plan[0][0] : this.h; return; }
    this.t = 0.12 + (1 - this.k) * 0.55 * (0.5 + this.r());
    const ziele = []; const V = 40;
    for (const d of s.beute) { if (d.zu === 'weg' || d.x < s.z.x - 1 || d.x > s.z.x + V) continue; if (this.r() > 0.25 + this.k * 0.75) continue;
      const g = d.typ === 'bernstein' ? 0.35 : d.typ === 'mine' ? (s.o.maul >= 4 ? .3 : -2.5) : d.typ === 'fels' ? (s.o.maul >= 4 ? .3 : -1.6) : (s.haerte(d) <= s.o.maul ? d.B.masse + d.B.bio * 0.06 : (d.B.hart - s.o.maul <= 1 ? 0.1 : -1.2)); ziele.push([d, g]); }
    if (s.boss && !s.boss.tot) for (const Z of s.bossZiele()) ziele.push([{ x: Z.x, y: Z.y, r: Z.r + .5, vx: Z.vx, vy: 0, typ: 'boss' }, 6]);
    let best = null, bw = -1e9;
    for (let n = 0; n < 3 + this.k * 28; n++) {
      const a = this.r() * 1.3, b = this.r() * 1.3, c0 = this.r() < 0.5, pl = [[c0, a], [!c0, b], [c0, 0.4 + this.r() * 0.8]];
      const z = { ...s.z }; let w = 0, t = 0, i = 0, rest = pl[0][1]; const dran = new Set();
      while (t < 2.4) { rest -= 0.05; if (rest <= 0 && i < 2) rest = pl[++i][1]; const e = bewege(z, pl[i][0], 0.05, s.c); t += 0.05; if (e === 'eis') w -= 0.5;
        if (e === 'rein') { const be = Math.atan2(-z.vy, z.vx); if (be < 0.5) w -= 2; else if (be > 0.98) w += 0.5 * this.k; }
        for (const [d, g] of ziele) if (!dran.has(d)) { const dx = d.x + d.vx * t - z.x, dy = d.y - z.y; if (dx * dx + dy * dy < (d.r * .85 + s.biss) ** 2) { dran.add(d); w += g * (1 - t * 0.18); } }
        for (const q of s.schuesse) { const dx = q.x + q.vx * t - z.x, dy = q.y + q.vy * t - z.y; if (dx * dx + dy * dy < 3) w -= 0.5 * this.k; } }
      if (s.boss?.laser && z.luft) w -= 2; if (s.seil) w += (hoehe(s.rev, s.K, z.x) - z.y) * 0.2;
      if (w > bw) { bw = w; best = pl; } }
    // Ungeschick
    const f = (1 - this.k) * 0.32; this.plan = best.map(([h, t]) => [h, Math.max(0.03, t + (this.r() - 0.5) * f)]); s.halten = this.plan[0][0]; this.h = this.plan[this.plan.length - 1][0];
    if (s.z.luft && s.ruck && s.o.muskel >= 3 && !s.ende && this.r() < 0.25 + this.k * 0.5) { const nah = s.boss && !s.boss.tot ? s.bossZiele().some(Z => Math.hypot(Z.x - s.z.x, Z.y - s.z.y) < 17 && Z.x > s.z.x - 2) : s.beute.some(d => d.B && d.zu !== 'weg' && d.y > s.z.y - 6 && Math.hypot(d.x - s.z.x, d.y - s.z.y) < 14 && d.x > s.z.x && s.haerte(d) <= s.o.maul); if (nah) { s.luftruck(); this.plan = []; this.h = false; s.halten = false; this.t = 0.3; } }
    if (s.ladung >= 1 && s.o.druese > 1 && (ziele.length > 5 || s.boss) && this.r() < 0.5) s.knopf();
  }
}
export function lauf(J, bot, max = 400) { let t = 0; while (t < max && J.ende !== 'fertig' && J.ende !== 'tot') { bot.denke(J, 1 / 60); J.step(1 / 60); J.ev.length = 0; t += 1 / 60; } return J.ergebnis(); }
