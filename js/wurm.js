// MAHLZEIT – der Wurm. Jedes Organ und jede Form verändert das Modell sichtbar.
import * as T from '../lib/three.module.min.js';
import { bau } from './modelle.js';

export const HAUT = [ // Rücken, Seite, Bauch, Band, Glut, Glanz
  { r: '#e39a7c', s: '#f3c3a4', b: '#ffe9d6', d: '#c97a62', g: '#ff8a6a', sp: 14, spC: '#8a5a4a', horn: '#f6e6cf', platte: '#b8674e' },
  { r: '#b8742f', s: '#d99a48', b: '#f5dca6', d: '#8a4f22', g: '#ffb03a', sp: 22, spC: '#b88a50', horn: '#fff0cf', platte: '#7d4420' },
  { r: '#5a4a4c', s: '#84695a', b: '#d9b98c', d: '#3b2f36', g: '#ff9a3a', sp: 48, spC: '#ffd8b0', horn: '#f4e2be', platte: '#3a2f3c' },
  { r: '#2f2a35', s: '#46393f', b: '#8f6a58', d: '#1d1a24', g: '#ff5a1f', sp: 60, spC: '#ffb890', horn: '#e9d5b8', platte: '#26222e', risse: 1 },
  { r: '#15161f', s: '#22222f', b: '#5a4a38', d: '#0b0c12', g: '#ffc93a', sp: 90, spC: '#fff0c0', horn: '#ffe9b0', platte: '#14141c', risse: 1.3 },
  { r: '#120a2c', s: '#1f1248', b: '#5a3f96', d: '#080418', g: '#9a7bff', sp: 90, spC: '#d8c8ff', horn: '#efe6ff', platte: '#1a0f3c', risse: 0.8, sterne: 1 },
];
const N = 60, H = Math.PI / 2;
const V = (x, y, z) => new T.Vector3(x, y, z);

export class Wurm {
  constructor(eltern) {
    this.g = new T.Group(); eltern.add(this.g); this.kopf = new T.Group(); this.ende = new T.Group(); this.g.add(this.kopf, this.ende);
    this.u = { uErde: { value: new T.Color('#7a3430') }, uGlut: { value: new T.Color() }, uRisse: { value: 0 }, uSterne: { value: 0 }, uRand: { value: new T.Color('#ffd0a0') }, uZeit: { value: 0 }, uBlitz: { value: 0 }, uRausch: { value: 0 }, uStrahl: { value: 0 } };
    this.info = new T.InstancedBufferAttribute(new Float32Array(N * 2), 2); this.info.setUsage(T.DynamicDrawUsage);
    this.baeuche = []; this.offen = 0; this.fl = 0; this.zeit = 0; this.lad = 0; this.schlag = 0;
    this.m = new T.Matrix4(); this.q = new T.Quaternion(); this.p = V(); this.s = V(); this.bx = V(); this.by = V(); this.bz = V(); this.m2 = new T.Matrix4(); this.e = new T.Euler(); this.q2 = new T.Quaternion();
  }
  stoff(inst, o = {}) {
    const m = new T.MeshPhongMaterial({ vertexColors: true, shininess: this.H.sp, specular: new T.Color(this.H.spC).multiplyScalar(o.spec ?? 0.42), flatShading: !!o.flach, side: o.doppelt ? T.DoubleSide : T.FrontSide });
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${inst ? 'attribute vec2 info;' : 'uniform vec2 uInfo;'} attribute float glut; varying float vG; varying vec2 vI; varying vec3 vO;`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvG=glut; vI=${inst ? 'info' : 'uInfo'}; vO=position+vec3(${inst ? 'info.x*61.' : '0.'},0.,0.);`);
      if (!inst) s.uniforms.uInfo = o.ende ? this.endInfo : this.kopfInfo;
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vG; varying vec2 vI; varying vec3 vO; uniform vec3 uErde,uGlut,uRand; uniform float uRisse,uSterne,uZeit,uBlitz,uRausch,uStrahl;
        float h3(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        float n3(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
        .replace('#include <opaque_fragment>', `
        vec3 nn=normalize(normal), vv=normalize(vViewPosition); float fr=pow(clamp(1.-abs(dot(nn,vv)),0.,1.),2.6);
        outgoingLight+=uRand*fr*(.55-.25*vI.y);
        ${o.haut ? `float mf=n3(vO*vec3(2.2,2.8,2.8)); outgoingLight*=.86+.26*mf; outgoingLight*=1.-.28*smoothstep(.62,.7,n3(vO*1.3+7.));
        if(uRisse>0.){ float r=abs(n3(vO*1.9)-.5); float puls=.65+.35*sin(uZeit*2.6-vI.x*22.); outgoingLight+=uGlut*smoothstep(.055,.0,r)*uRisse*puls; }
        if(uSterne>0.){ float st=step(.965,h3(floor(vO*7.)))*(.5+.5*sin(uZeit*3.+vO.x*9.)); outgoingLight+=vec3(.8,.75,1.)*st*1.2; outgoingLight+=vec3(.35,.12,.75)*smoothstep(.45,.8,n3(vO*.9+uZeit*.1))*.5; }` : ''}
        outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.2,vG*(${o.pulst ? '.55+.45*sin(uZeit*4.-vI.x*18.)' : '1.'}));
        outgoingLight=mix(outgoingLight,uErde*(.45+.9*dot(outgoingLight,vec3(.33))),vI.y*.42);
        outgoingLight+=uGlut*uRausch*(.16+.5*fr)+uStrahl*vec3(1.,.6,.25)*exp(-vI.x*12.)*.32;
        outgoingLight=mix(outgoingLight,vec3(1.,.25,.2),uBlitz*.75);
        outgoingLight=clamp(outgoingLight,0.,1.);
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'w' + inst + !!o.haut + !!o.pulst + !!o.flach + !!o.doppelt + !!o.ende; return m;
  }
  leeren() { for (const g of [this.kopf, this.ende]) { g.traverse(o => { o.geometry?.dispose(); if (o.material) o.material.dispose(); }); g.clear(); } for (const l of this.lagen || []) { this.g.remove(l.m); l.m.geometry.dispose(); l.m.material.dispose(); l.m.dispose(); } this.lagen = []; }
  lage(geo, wo, o = {}) { geo.setAttribute('info', this.info); const m = new T.InstancedMesh(geo, this.stoff(true, o), N); m.frustumCulled = false; m.castShadow = o.schatten !== false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); this.g.add(m); const l = { m, wo, ...o }; this.lagen.push(l); return l; }

  baue(form, o) {
    this.leeren(); this.form = form; this.o = { ...o }; const S = this.H = HAUT[form]; this.kopfInfo ||= { value: new T.Vector2(0, 0) }; this.endInfo ||= { value: new T.Vector2(1, 0) };
    this.u.uGlut.value.set(S.g); this.u.uRisse.value = S.risse || 0; this.u.uSterne.value = S.sterne || 0;
    const n = bau.neu;
    // Leibringe
    this.lage(this.ring(S, o.muskel), 'ring', { haut: true });
    if (o.muskel >= 2) { // Flossen
      const b = n(); for (const s of [-1, 1]) b.k(new T.ConeGeometry(0.34, 1.15, 4), S.d, -0.35, -0.42, s * 1.0, { r: [s * 2.0, 0, 0.75], s: [1, 1, 0.28] }).k(new T.ConeGeometry(0.2, 0.9, 4), S.g, -0.42, -0.44, s * 1.08, { r: [s * 2.0, 0, 0.75], s: [1, 1, 0.2], g: 0.35 }); this.lage(b.geo(), i => i > 1 && i % 2 === 0, { flach: true }); }
    if (o.muskel >= 3) { // Düsenkiemen
      const b = n(); for (const s of [-1, 1]) for (let k = 0; k < 2; k++) b.zyl(0.2, 0.3, 0.85, 8, '#3a2f3a', -0.2, 0.30 - k * 0.55, s * 0.98, { r: [0, 0, H + 0.12] }).zyl(0.2, 0.2, 0.1, 8, S.g, -0.66, 0.24 - k * 0.55, s * 0.98, { r: [0, 0, H + 0.12], g: 1 }); this.lage(b.geo(), i => i >= 2 && i <= 5, { flach: true, duese: true }); }
    if (o.panzer >= 2) this.lage(this.platte(S, o.panzer >= 4), 'ring', { flach: true, spec: o.panzer >= 4 ? 1.2 : 0.6 });
    if (o.panzer === 3) { const b = n(); for (const [a, l] of [[-0.95, 1.0], [-0.42, 1.35], [0, 1.6], [0.42, 1.35], [0.95, 1.0], [1.7, 0.8], [-1.7, 0.8]]) b.k(new T.ConeGeometry(0.15, l, 5), S.horn, -0.1 - l * 0.2, Math.cos(a) * (1 + l * 0.42), Math.sin(a) * (1 + l * 0.42), { r: [a, 0, 0.42] }); this.lage(b.geo(), i => i > 0, { flach: true }); }
    if (o.panzer >= 4) { const b = n(); [[0, 1.5, '#8af4ff'], [0.5, 1.15, '#c9a8ff'], [-0.5, 1.15, '#ff9ae0'], [1.05, 0.9, '#9affd8'], [-1.05, 0.9, '#8ac8ff'], [1.7, 0.6, '#c9a8ff'], [-1.7, 0.6, '#8af4ff']].forEach(([a, l, f]) => b.k(new T.OctahedronGeometry(0.3, 0), f, -0.15 - l * 0.2, Math.cos(a) * (0.95 + l * 0.4), Math.sin(a) * (0.95 + l * 0.4), { r: [a, 0.3, 0.5], s: [0.8, l * 2.1, 0.8], g: 0.42 })); this.lage(b.geo(), i => i > 0, { flach: true, spec: 1.6 }); }
    if (o.muskel >= 4) for (const s of [-1, 1]) this.lage(this.schwinge(S, s), i => i === 4 || i === 9 || i === 14, { doppelt: true, schwinge: s, flach: true });
    if (o.druese === 2) { const b = n(); for (const s of [-1, 1]) b.kug(0.46, '#8dff3a', 0, -0.25, s * 0.88, { d: 1, g: 0.75 }).kug(0.26, '#d8ff8a', 0.4, 0.2, s * 0.92, { d: 1, g: 0.9 }); this.lage(b.geo(), i => i >= 1 && i <= 4, { flach: true, pulst: true, sack: true }); }
    if (o.druese >= 4) { const b = n(); b.tor(1.05, 0.13, 16, '#fff0c0', -0.42, 0, 0, { r: [0, H, 0], g: 1 }); b.tor(1.05, 0.08, 16, '#ff8a2a', -0.2, 0, 0, { r: [0, H, 0], g: 1 }); this.lage(b.geo(), i => i >= 1 && i <= 11, { flach: true, pulst: true }); }
    this.kopfBau(S, o, form); this.endeBau(S, o); this.kopf.traverse(x => { if (x.isMesh) x.castShadow = true; }); this.ende.traverse(x => { if (x.isMesh) x.castShadow = true; });
  }
  ring(S, mu) {
    const prof = [[-0.86, 0.74], [-0.66, 0.92], [-0.35, 1.03], [0.05, 1.07], [0.4, 1.0], [0.62, 0.86], [0.78, 0.68]], R = 18, p = [], c = [], g = [], idx = []; const cr = new T.Color(S.r), cs = new T.Color(S.s), cb = new T.Color(S.b), cd = new T.Color(S.d), k = new T.Color();
    prof.forEach(([x, r], j) => { for (let i = 0; i <= R; i++) { const a = i / R * 6.28318, ca = Math.cos(a), w = mu >= 2 ? 1 + 0.045 * Math.cos(a * 6) * (j > 0 && j < 6 ? 1 : 0) : 1; p.push(x, r * ca * w * (ca < 0 ? 0.94 : 1), r * Math.sin(a) * w);
      if (ca > 0.25) k.copy(cs).lerp(cr, Math.min(1, (ca - 0.25) / 0.4)); else k.copy(cs).lerp(cb, Math.min(1, (0.25 - ca) / 0.7)); if (j < 2) k.lerp(cd, 0.75); if (j === 2) k.lerp(cd, 0.2); if (Math.abs(ca - 0.5) < 0.13 && j >= 3 && j <= 4) k.lerp(cd, 0.55); c.push(k.r, k.g, k.b); g.push(0); } });
    for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < R; i++) { const a = j * (R + 1) + i, b = a + R + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setAttribute('color', new T.Float32BufferAttribute(c, 3)); G.setAttribute('glut', new T.Float32BufferAttribute(g, 1)); G.setIndex(idx); G.computeVertexNormals(); return G;
  }
  platte(S, krist) { // Rückenschild je Ring
    const b = bau.neu(); const f = krist ? '#5a6ad8' : S.platte, f2 = krist ? '#9ad8ff' : S.d; for (const [a, w] of [[0, 0.72], [0.62, 0.62], [-0.62, 0.62], [1.2, 0.5], [-1.2, 0.5]]) { const r = 1.1; b.k(new T.BoxGeometry(1.35, 0.17, w), a === 0 ? f : (Math.abs(a) < 1 ? f : f2), -0.12, Math.cos(a) * r, Math.sin(a) * r, { r: [a, 0, 0.17], g: krist ? 0.16 : 0 }); b.k(new T.ConeGeometry(w * 0.42, 0.55, 4), krist ? '#c8f4ff' : S.horn, -0.86, Math.cos(a) * (r + 0.1), Math.sin(a) * (r + 0.1), { r: [a, 0, H + 0.2], s: [0.5, 1, 1], g: krist ? 0.4 : 0 }); } return b.geo();
  }
  schwinge(S, s) { // Hautflügel: dunkle Haut zwischen drei glühenden Fingern
    const b = bau.neu(), W = [0.5, 0, 0], F = [[0.75, 0.25, 5.8], [-1.0, 0.12, 5.2], [-2.5, 0.05, 3.9], [-3.1, 0, 1.8], [-1.6, 0, 0.1]], cd = new T.Color(S.d), cs = new T.Color(S.s), cg = new T.Color(S.g), p = [], c = [], g = [];
    const pk = (q, k, l) => { p.push(q[0], q[1], q[2] * s); c.push(k.r, k.g, k.b); g.push(l); }, mitte = (a, d, z) => [(a[0] + d[0]) / 2 * z + W[0] * (1 - z), (a[1] + d[1]) / 2 - 0.12, (a[2] + d[2]) / 2 * z];
    for (let i = 0; i < 4; i++) { const m = mitte(F[i], F[i + 1], 0.84); pk(W, cd, 0); pk(F[i], cs, 0.1); pk(m, cg, 0.35); pk(W, cd, 0); pk(m, cg, 0.35); pk(F[i + 1], cs, 0.1); }
    b.p.push(...p); b.c.push(...c); b.g.push(...g); b.n.push(...p.map(() => 0));
    for (let i = 0; i < 4; i++) { const [x, y, z] = F[i], l = Math.hypot(x - W[0], y, z), q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(x - W[0], y, z * s).normalize()), e = new T.Euler().setFromQuaternion(q); b.k(new T.ConeGeometry(i ? 0.07 : 0.13, l * 1.06, 5), i ? S.g : S.horn, W[0] + (x - W[0]) / 2, y / 2 + 0.03, z * s / 2, { r: [e.x, e.y, e.z], g: i ? 0.5 : 0.1 }); }
    const G = b.geo(); G.computeVertexNormals(); return G;
  }
  fest(b, eltern, o = {}) { const m = new T.Mesh(b.geo ? b.geo() : b, this.stoff(false, { flach: true, ende: eltern === this.ende, ...o })); (eltern || this.kopf).add(m); return m; }
  blatt(S, l, w, r0, zahn, nz, flach) { // ein Kieferblatt, Scharnier im Ursprung, zeigt nach +x
    const b = bau.neu(), p = [], c = [], g = [], nu = 7, nv = 6, cr = new T.Color(S.r), cs = new T.Color(S.s), ci = new T.Color('#a81f33'), ci2 = new T.Color('#5a0c22');
    const pt = (u, v, d) => { const br = w * Math.sqrt(Math.max(0, 1 - u ** 2.2)) , a = v * br, r = r0 * (1 - 0.86 * u ** 1.7) * (1 - d); return [u * l, r * Math.cos(a) * (flach ? 0.9 : 1) - r0, r * Math.sin(a)]; };
    for (const d of [0, 0.13]) for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const u0 = i / nu, u1 = (i + 1) / nu, v0 = j / nv * 2 - 1, v1 = (j + 1) / nv * 2 - 1, A = pt(u0, v0, d), B = pt(u1, v0, d), C = pt(u0, v1, d), D = pt(u1, v1, d); const tr = d ? [A, B, C, C, B, D] : [A, C, B, C, D, B]; for (const q of tr) { p.push(...q); const k = d ? ci.clone().lerp(ci2, 1 - u0) : cr.clone().lerp(cs, Math.abs(v0) * 0.8); c.push(k.r, k.g, k.b); g.push(0); } }
    b.p.push(...p); b.c.push(...c); b.g.push(...g); b.n.push(...p.map(() => 0));
    for (let i = 0; i < nz; i++) for (const s of [-1, 1]) { const u = 0.22 + i / nz * 0.72, q = pt(u, s * 0.96, 0.07); b.k(new T.ConeGeometry(zahn * 0.27, zahn * (1.15 - 0.4 * u), 5), S.horn, q[0], q[1] - zahn * 0.42, q[2], { r: [s * 0.2, 0, Math.PI - 0.12] }); }
    const q = pt(1, 0, 0); b.k(new T.ConeGeometry(zahn * 0.42, zahn * 1.7, 5), S.horn, q[0] + zahn * 0.25, q[1] - zahn * 0.35, 0, { r: [0, 0, -2.2] });
    const G = b.geo(); G.computeVertexNormals(); return G;
  }
  kopfBau(S, o, form) {
    const K = this.kopf, b = bau.neu(); this.kiefer = []; this.dreher = []; this.fuehler = [];
    // Schädel
    const sch = new T.LatheGeometry([[0.72, -0.9], [1.0, -0.6], [1.14, -0.15], [1.12, 0.3], [0.96, 0.62], [0.8, 0.7]].map(([r, x]) => new T.Vector2(r, x)), 20); sch.rotateZ(-H);
    const P = sch.attributes.position, c = [], g = [], cr = new T.Color(S.r), cs = new T.Color(S.s), cb = new T.Color(S.b), k = new T.Color(); for (let i = 0; i < P.count; i++) { const y = P.getY(i) / 1.1; if (y > 0.1) k.copy(cs).lerp(cr, Math.min(1, (y - 0.1) / 0.4)); else k.copy(cs).lerp(cb, Math.min(1, (0.1 - y) / 0.7)); c.push(k.r, k.g, k.b); g.push(0); }
    sch.setAttribute('color', new T.Float32BufferAttribute(c, 3)); sch.setAttribute('glut', new T.Float32BufferAttribute(g, 1)); this.fest(sch, K, { haut: true, flach: false });
    // Schlund
    b.k(new T.ConeGeometry(0.84, 1.1, 14, 1, true), '#5a0a1c', 0.1, 0, 0, { r: [0, 0, H] }).kug(0.36, o.druese >= 4 ? '#fff0c0' : o.druese === 3 ? '#5ad8ff' : o.druese === 2 ? '#9aff3a' : '#8a1a2a', 0.1, 0, 0, { g: o.druese > 1 ? 1 : 0.2 }); this.fest(b, K, { doppelt: true });
    const setze = (geo, a, r, v, z) => { const h = new T.Group(), q = new T.Group(); h.rotation.x = a; q.position.set(0.58, r, 0); q.userData = { v, z }; h.add(q); this.fest(geo, q, { doppelt: true }); K.add(h); this.kiefer.push(q); };
    if (o.maul === 1) { const z = bau.neu(); for (let i = 0; i < 1; i++) z.k(new T.ConeGeometry(0.2, 0.95, 6), S.horn, 0.42, -0.08, 0, { r: [0, 0, -H - 0.35] }).k(new T.SphereGeometry(0.22, 7, 5), S.d, 0, 0, 0); for (const a of [0.55, -0.55, Math.PI + 0.55, Math.PI - 0.55]) setze(z.geo(), a, 0.62, 0.5, 0.1); }
    if (o.maul === 2) { const G = this.blatt(S, 1.95, 0.98, 0.98, 0.36, 5); for (const a of [0, 2.094, 4.189]) setze(G, a, 0.98, 1.05, 0.05); }
    if (o.maul >= 3) { const G = this.blatt(S, o.maul >= 4 ? 1.7 : 1.9, 0.48, 1.0, 0.42, 4); for (let i = 0; i < 7; i++) setze(G, i / 7 * 6.283, 1.0, 1.15, 0.28);
      for (let r = 0; r < 3; r++) { const z = bau.neu(), R = 0.84 - r * 0.2, m = 14 - r * 3; for (let i = 0; i < m; i++) { const a = i / m * 6.283; z.k(new T.ConeGeometry(0.09, 0.36, 4), S.horn, 0, Math.cos(a) * (R - 0.14), Math.sin(a) * (R - 0.14), { r: [a + Math.PI, 0, -0.5] }); } const t = this.fest(z, K); t.position.x = 0.5 - r * 0.2; this.dreher.push([t, o.maul >= 4 ? (r % 2 ? -9 : 9) : (r % 2 ? -0.8 : 0.8)]); } }
    if (o.maul >= 4) for (let r = 0; r < 2; r++) { const z = bau.neu(), R = 1.42 - r * 0.12, m = 14; z.tor(R - 0.14, 0.13, 22, r ? '#6a5a4a' : '#8a7a68', 0, 0, 0, { r: [0, H, 0] }); for (let i = 0; i < m; i++) { const a = i / m * 6.283; z.k(new T.ConeGeometry(0.17, 0.5, 4), i % 2 ? '#fff2d0' : S.g, 0, Math.cos(a) * (R + 0.14), Math.sin(a) * (R + 0.14), { r: [a, 0, 0], g: i % 2 ? 0.1 : 0.7 }); } const t = this.fest(z, K, { spec: 1 }); t.position.x = 0.28 - r * 0.42; this.dreher.push([t, r ? -7 : 7, 1]); }
    if (o.panzer >= 2) { const kr = o.panzer >= 4, z = bau.neu(); for (const a of [0, 0.7, -0.7, 1.35, -1.35]) z.k(new T.BoxGeometry(1.5, 0.2, 0.68), kr ? '#5a6ad8' : S.platte, -0.12, Math.cos(a) * 1.16, Math.sin(a) * 1.16, { r: [a, 0, -0.06], g: kr ? 0.16 : 0 }).k(new T.ConeGeometry(0.2, 0.9, 4), kr ? '#9af4ff' : S.horn, -1.05, Math.cos(a) * 1.34, Math.sin(a) * 1.34, { r: [a, 0, H - 0.35], g: kr ? 0.45 : 0 }); this.fest(z, K, { spec: kr ? 1.4 : 0.6 }); }
    if (form >= 4) { const z = bau.neu(); for (const [a, l] of [[0, 2.2], [0.5, 1.7], [-0.5, 1.7], [1, 1.2], [-1, 1.2]]) z.k(new T.ConeGeometry(0.2, l, 5), S.g, -0.85 - l * 0.18, Math.cos(a) * (1.15 + l * 0.3), Math.sin(a) * (1.15 + l * 0.3), { r: [a, 0, 0.75], g: 0.55 }); this.fest(z, K); }
    if (o.druese === 3) { const z = bau.neu(); z.kug(0.8, '#3ab8ff', 0, 0, 0, { d: 2, g: 0.5, s: [1.15, 1, 1.1] }); for (let i = 0; i < 3; i++) z.tor(0.82, 0.05, 14, '#c8f0ff', (i - 1) * 0.4, 0, 0, { r: [0, H, 0], g: 0.8, s: [1, 1 - Math.abs(i - 1) * 0.12, 1] }); this.kehle = this.fest(z, K, { pulst: true }); this.kehle.position.set(-0.75, -1.05, 0); } else this.kehle = null;
    // Sinne
    if (o.sinn >= 2) for (const [s, y] of [[1, 0.65], [-1, 0.65], [1, 0.1], [-1, 0.1]]) { const f = new T.Group(); f.position.set(0.1, y, s * 0.92); const z = bau.neu(); let x = 0, yy = 0, a = 0.75 * (y > 0.4 ? 1 : 0.45); for (let i = 0; i < 6; i++) { const l = 0.42; z.k(new T.CylinderGeometry(0.075 - i * 0.008, 0.085 - i * 0.008, l * 1.1, 5), S.d, x + Math.cos(a) * l / 2, yy + Math.sin(a) * l / 2, s * i * 0.07, { r: [0, 0, a - H] }); x += Math.cos(a) * l; yy += Math.sin(a) * l; a -= 0.2; } z.kug(0.17, '#7affea', x, yy, s * 0.42, { g: 1 }); this.fest(z, f); K.add(f); this.fuehler.push(f); }
    if (o.sinn >= 3) { const z = bau.neu(); for (const s of [-1, 1]) for (const [x, y, r] of [[0.25, 0.42, 0.25], [-0.32, 0.55, 0.2]]) z.kug(r + 0.08, S.d, x, y, s * 0.98, { d: 1 }).kug(r, o.sinn >= 4 ? '#ffe27a' : '#ffb02a', x + 0.04, y + 0.02, s * 1.06, { d: 1, g: 1 }).box(0.07, r * 1.5, 0.1, '#1a0a10', x + 0.07, y + 0.02, s * (1.06 + r * 0.86)); this.fest(z, K); }
    if (o.sinn >= 4) { const z = bau.neu(); z.kug(0.62, S.d, 0, 0, 0, { d: 2, s: [1, 0.9, 1] }).kug(0.5, '#fff6d0', 0.12, 0.16, 0, { d: 2, g: 0.75 }).kug(0.28, '#ff3a6a', 0.3, 0.38, 0, { d: 1, g: 1 }).kug(0.13, '#1a0a10', 0.4, 0.52, 0, { d: 1 }); const m = this.fest(z, K); m.position.set(0.12, 1.12, 0); this.auge3 = m; }
  }
  endeBau(S, o) {
    const b = bau.neu(), E = this.ende, s = o.schwanz; b.k(new T.ConeGeometry(0.98, 2.3, 12), S.s, -0.75, 0, 0, { r: [0, 0, H], glatt: true }); this.arc = null;
    if (s === 2) { b.kug(1.25, S.horn, -2.3, 0, 0, { d: 1 }); for (let i = 0; i < 14; i++) { const a = i * 2.4, y = 1 - i / 7, r = Math.sqrt(Math.max(0, 1 - y * y)); b.k(new T.ConeGeometry(0.24, 0.7, 5), S.d, -2.3 + Math.cos(a) * r * 1.42, y * 1.42, Math.sin(a) * r * 1.42, { r: [Math.asin(Math.max(-1, Math.min(1, Math.sin(a) * r))) * 1.0, 0, Math.atan2(y, Math.cos(a) * r + 1e-4) - H] }); } }
    if (s === 3 || s === 4) { const sc = (dir, f, gl) => { const sh = new T.Shape(); sh.moveTo(0, 0); sh.quadraticCurveTo(-1.9, dir * 0.6, -3.6, dir * 3.3); sh.quadraticCurveTo(-1.5, dir * 2.2, 0.15, dir * 0.75); sh.closePath(); const g = new T.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.06, bevelSegments: 1, curveSegments: 7 }); b.k(g, f, -1.4, 0, -0.08, { g: gl }); }; sc(1, s === 4 ? '#3a4a7a' : S.horn, 0); sc(-1, s === 4 ? '#3a4a7a' : S.horn, 0); b.kug(0.5, s === 4 ? '#8ae8ff' : S.d, -1.5, 0, 0, { g: s === 4 ? 1 : 0 }); }
    if (s === 4) { for (const d of [-1, 1]) b.kug(0.32, '#c8f8ff', -4.95, d * 3.2, 0, { g: 1 }).k(new T.ConeGeometry(0.2, 1.5, 5), '#8ae8ff', -3.4, d * 1.15, 0, { r: [0, 0, H], g: 0.8 }); }
    this.fest(b, E, {});
    if (s === 4) { this.arc = new T.Line(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(new Float32Array(3 * 12), 3)), new T.LineBasicMaterial({ color: '#d8fbff' })); this.arc.frustumCulled = false; E.add(this.arc); this.arc2 = this.arc.clone(); this.arc2.geometry = this.arc.geometry.clone(); this.arc2.material = new T.LineBasicMaterial({ color: '#6ac8ff' }); E.add(this.arc2); }
  }

  schluck(k = 1) { if (this.baeuche.length < 8) this.baeuche.push({ s: 0, k: Math.min(1.3, k) }); }
  // pfad: Liste {x,y,z, tx,ty,tz, ux,uy,uz, unter}; vorne = Kopf
  setze(pfad, dt, o = {}) {
    this.zeit += dt; const n = Math.min(pfad.length, N), t = this.zeit, dick = o.dick || 1; this.u.uZeit.value = t; this.schlag += dt * (o.flug ? 9 : 2);
    for (const b of this.baeuche) b.s += dt * 17; this.baeuche = this.baeuche.filter(b => b.s < n + 2);
    const zF = o.flug ? 1 : 0; this.fl += (zF - this.fl) * Math.min(1, dt * 7);
    const inf = this.info.array, M = [];
    for (let i = 0; i < n; i++) {
      const p = pfad[i], k = i / Math.max(1, n - 1); this.bx.set(p.tx, p.ty, p.tz || 0); this.by.set(p.ux, p.uy, p.uz || 0); this.bz.crossVectors(this.bx, this.by);
      const rol = (o.rolle || 0) * Math.sin(k * 5 - t * 2.4); if (rol) { const c = Math.cos(rol), s = Math.sin(rol), y = this.by.clone(); this.by.multiplyScalar(c).addScaledVector(this.bz, s); this.bz.multiplyScalar(c).addScaledVector(y, -s); }
      let r = dick * (i === 0 ? 0.95 : k < 0.18 ? 0.95 + k * 0.55 : 1.05 - Math.pow((k - 0.18) / 0.82, 1.6) * 0.56); r *= 1 + 0.035 * Math.sin(i * 0.9 - t * 7);
      for (const b of this.baeuche) r *= 1 + 0.30 * b.k * Math.exp(-((i - b.s) ** 2) * 0.55);
      this.m.makeBasis(this.bx, this.by, this.bz); this.m.scale(this.s.set(o.laenge || 1.05, r, r)); this.m.setPosition(p.x, p.y, p.z || 0); M.push(this.m.clone()); inf[i * 2] = k; inf[i * 2 + 1] = p.unter || 0;
      if (i === 0) this.r0 = r; if (i === n - 1) this.rE = r;
    }
    this.info.needsUpdate = true;
    for (const l of this.lagen) { let j = 0; const im = l.m; for (let i = 0; i < N; i++) { if (i >= n) { break; } const an = l.wo === 'ring' ? (i > 0) : l.wo(i, n); if (!an) { this.m2.makeScale(0, 0, 0); im.setMatrixAt(i, this.m2); continue; }
        if (l.schwinge) { const s = l.schwinge, ph = this.schlag - i * 0.5, w = this.fl; this.e.set(s * (-(0.35 + 0.55 * w) - Math.sin(ph) * 0.42 * w + (1 - w) * 1.35), 0, 0); this.q2.setFromEuler(this.e); this.m2.compose(this.p.set(0, 0.55, s * 0.55), this.q2, this.s.set(1 + 0.2 * w, 1, (0.22 + 0.78 * w) * (i === 4 ? 1 : i === 9 ? 0.86 : 0.68))); this.m2.premultiply(M[i]); im.setMatrixAt(i, this.m2); }
        else if (l.sack) { const q = 1 + (o.ladung || 0) * 0.35; this.m2.makeScale(q, q, q).premultiply(M[i]); im.setMatrixAt(i, this.m2); }
        else im.setMatrixAt(i, M[i]); }
      im.count = n; im.instanceMatrix.needsUpdate = true; }
    // Kopf
    this.kopf.matrixAutoUpdate = false; this.m2.copy(M[0]); const sk = this.r0 * 1.26; const e = this.m2.elements; for (let c = 0; c < 3; c++) { const l = Math.hypot(e[c * 4], e[c * 4 + 1], e[c * 4 + 2]) || 1; for (let a = 0; a < 3; a++) e[c * 4 + a] *= sk / l; } this.kopf.matrix.copy(this.m2); this.kopf.matrixWorldNeedsUpdate = true; this.kopfInfo.value.set(0, pfad[0].unter || 0);
    this.offen += ((o.offen || 0) - this.offen) * Math.min(1, dt * ((o.offen || 0) > this.offen ? 14 : 24));
    for (const q of this.kiefer) q.rotation.z = q.userData.z + this.offen * q.userData.v + Math.sin(t * 3 + q.parent.rotation.x) * 0.04; for (const [d, v] of this.dreher) d.rotation.x += v * dt * (0.4 + this.offen);
    this.fuehler.forEach((f, i) => { f.rotation.z = Math.sin(t * 2.6 + i * 1.7) * 0.16 + (o.flug ? 0.3 : 0); f.rotation.x = Math.cos(t * 2.1 + i) * 0.1; });
    if (this.kehle) { const q = 0.62 + (o.ladung || 0) * 0.75 + 0.05 * Math.sin(t * 5); this.kehle.scale.setScalar(q); this.kehle.position.y = -0.78 - q * 0.3; }
    // Ende
    this.endInfo.value.set(1, pfad[n - 1].unter || 0); this.ende.matrixAutoUpdate = false; this.m2.copy(M[n - 1]); const e2 = this.m2.elements, se = this.rE * 1.02; for (let c = 0; c < 3; c++) { const l = Math.hypot(e2[c * 4], e2[c * 4 + 1], e2[c * 4 + 2]) || 1; for (let a = 0; a < 3; a++) e2[c * 4 + a] *= (this.o.schwanz > 1 ? Math.max(se, 0.7) : se) / l; } this.ende.matrix.copy(this.m2); this.ende.matrixWorldNeedsUpdate = true;
    if (this.arc) for (const A of [this.arc, this.arc2]) { const q = A.geometry.attributes.position.array; for (let i = 0; i < 12; i++) { const y = 3.2 - i / 11 * 6.4, j = i === 0 || i === 11 ? 0 : 1; q[i * 3] = -4.95 + 0.5 * (1 - (y / 3.2) ** 2) + (Math.random() - 0.5) * 0.7 * j; q[i * 3 + 1] = y; q[i * 3 + 2] = (Math.random() - 0.5) * 0.5 * j; } A.geometry.attributes.position.needsUpdate = true; }
    this.u.uBlitz.value *= Math.exp(-dt * 9);
  }
}
