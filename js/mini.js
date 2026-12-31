// MAHLZEIT – Jungtiere: viele kleine Würmer mit wenigen Zeichenaufrufen
import * as T from '../lib/three.module.min.js';
import { bau, mat } from './modelle.js';
const S = 7;
export class Minis {
  constructor(eltern, n) {
    this.n = n; const b = bau.neu(); b.kug(0.5, '#ffffff', 0, 0, 0, { d: 1, s: [0.86, 1, 1] }); const k = bau.neu(); k.kug(0.58, '#ffffff', 0, 0, 0, { d: 1, s: [1.05, 1, 1] }).kug(0.13, '#1a0a14', 0.36, 0.22, 0.36, { d: 1 }).kug(0.13, '#1a0a14', 0.36, 0.22, -0.36, { d: 1 }).kug(0.05, '#ffffff', 0.46, 0.27, 0.42, { d: 0, g: 1 }).kon(0.09, 0.3, 4, '#fff6e0', 0.52, -0.14, 0.18, { r: [0, 0, -1.8] }).kon(0.09, 0.3, 4, '#fff6e0', 0.52, -0.14, -0.18, { r: [0, 0, -1.8] });
    this.leib = new T.InstancedMesh(b.geo(), mat, n * (S - 1)); this.kopf = new T.InstancedMesh(k.geo(), mat, n); for (const m of [this.leib, this.kopf]) { m.frustumCulled = false; m.count = 0; m.castShadow = true; m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(m.instanceMatrix.count * 3).fill(1), 3); eltern.add(m); } this.o = new T.Object3D(); this.c = new T.Color(); this.c2 = new T.Color();
  }
  beginn() { this.k = 0; this.l = 0; }
  // punkte: [[x,y,z],…] Kopf zuerst, mind. S Stück
  einer(p, g, farbe) {
    if (this.k >= this.n) return; const o = this.o, c = this.c.set(farbe), d = this.c2; const q = p[0], r = p[1] || q; o.position.set(q[0], q[1], q[2] || 0); o.rotation.set(0, 0, Math.atan2(q[1] - r[1], q[0] - r[0] || 1e-4)); o.scale.setScalar(g); if (Math.abs(o.rotation.z) > 1.6) { o.scale.y = -g; } o.updateMatrix(); this.kopf.setMatrixAt(this.k, o.matrix); this.kopf.setColorAt(this.k, c); this.k++;
    for (let i = 1; i < S; i++) { const a = p[Math.min(i, p.length - 1)], b = p[Math.min(i + 1, p.length - 1)]; o.position.set(a[0], a[1], a[2] || 0); o.rotation.set(0, 0, Math.atan2(a[1] - b[1], a[0] - b[0] || 1e-4)); o.scale.setScalar(g * (1 - i / S * 0.55)); o.updateMatrix(); this.leib.setMatrixAt(this.l, o.matrix); this.leib.setColorAt(this.l, d.copy(c).multiplyScalar(i % 2 ? 0.82 : 1)); this.l++; }
  }
  fertig() { this.kopf.count = this.k; this.leib.count = this.l; for (const m of [this.kopf, this.leib]) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } }
}
