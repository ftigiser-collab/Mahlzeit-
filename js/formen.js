// GEWIMMEL – Formenbaukasten und Licht. Jede Ecke trägt Farbe, Glanz, Glut und ihr eigenes Gelenk.
import * as T from '../lib/three.module.min.js';
const V = (x, y, z) => new T.Vector3(x, y, z), C = new T.Color(), C2 = new T.Color(), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), N3 = new T.Matrix3();
const kugeln = {}; const kugel = (a, b) => kugeln[a + '_' + b] ||= new T.SphereGeometry(1, a, b).toNonIndexed();
// Gelenkarten: 1 Bein, 2 Flügel, 3 Kiefer, 4 Fühler/Tentakel (wogt), 5 Schlagarm, 6 Glocke (pulsiert), 7 Schlangenkörper, 8 Wind
export class Form {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = []; this.g = []; this.b = []; this.gel = [0, 0, 0, 0]; this.geb = [0, 0]; this.gl = 0.5; this.glut = 0; }
  gelenk(art, x = 0, y = 0, z = 0, phase = 0, amp = 1) { this.gel = [x, y, z, art]; this.geb = [phase, amp]; return this; }
  fest() { this.gel = [0, 0, 0, 0]; this.geb = [0, 0]; return this; }
  stoff(glanz = 0.5, glut = 0) { this.gl = glanz; this.glut = glut; return this; }
  roh(P, N, f, f2, fn) { C.set(f); C2.set(f2 || f); for (let i = 0; i < P.length; i += 3) { this.p.push(P[i], P[i + 1], P[i + 2]); this.n.push(N[i], N[i + 1], N[i + 2]); let k = f2 ? Math.max(0, Math.min(1, 0.5 - N[i + 1] * 0.75)) : 0; let r = C.r + (C2.r - C.r) * k, g = C.g + (C2.g - C.g) * k, b = C.b + (C2.b - C.b) * k; if (fn) { const q = fn(P[i], P[i + 1], P[i + 2]); r *= q; g *= q; b *= q; } this.c.push(r, g, b); this.m.push(this.gl, this.glut); this.g.push(...this.gel); this.b.push(...this.geb); } return this; }
  geo(geo, f, x = 0, y = 0, z = 0, o = {}) { let g = geo.index ? geo.toNonIndexed() : geo; const s = o.s || [1, 1, 1], r = o.r || [0, 0, 0]; M.compose(V(x, y, z), Q.setFromEuler(E.set(...r)), V(...s)); N3.getNormalMatrix(M); const A = g.attributes.position.array, B = g.attributes.normal.array, P = new Float32Array(A.length), N = new Float32Array(A.length), v = V(); for (let i = 0; i < A.length; i += 3) { v.set(A[i], A[i + 1], A[i + 2]); if (o.biege) o.biege(v); v.applyMatrix4(M); P[i] = v.x; P[i + 1] = v.y; P[i + 2] = v.z; v.set(B[i], B[i + 1], B[i + 2]).applyMatrix3(N3).normalize(); N[i] = v.x; N[i + 1] = v.y; N[i + 2] = v.z; } if (o.biege) { const S = new Map(), key = i => Math.round(P[i] * 400) + '_' + Math.round(P[i + 1] * 400) + '_' + Math.round(P[i + 2] * 400), a = V(), b = V(); for (let i = 0; i < P.length; i += 9) { a.set(P[i + 3] - P[i], P[i + 4] - P[i + 1], P[i + 5] - P[i + 2]); b.set(P[i + 6] - P[i], P[i + 7] - P[i + 1], P[i + 8] - P[i + 2]); a.cross(b); for (let k = 0; k < 9; k += 3) { const h = key(i + k), q = S.get(h); if (q) { q[0] += a.x; q[1] += a.y; q[2] += a.z; } else S.set(h, [a.x, a.y, a.z]); } } for (let i = 0; i < P.length; i += 3) { const q = S.get(key(i)), l = Math.hypot(...q) || 1; N[i] = q[0] / l; N[i + 1] = q[1] / l; N[i + 2] = q[2] / l; } }
    if (o.kantig) for (let i = 0; i < P.length; i += 9) { const a = V(P[i + 3] - P[i], P[i + 4] - P[i + 1], P[i + 5] - P[i + 2]).cross(V(P[i + 6] - P[i], P[i + 7] - P[i + 1], P[i + 8] - P[i + 2])).normalize(); for (let k = 0; k < 9; k += 3) { N[i + k] = a.x; N[i + k + 1] = a.y; N[i + k + 2] = a.z; } } return this.roh(P, N, f, o.f2, o.fn); }
  ell(rx, ry, rz, f, x, y, z, o = {}) { return this.geo(kugel(o.n || 12, o.m || 8), f, x, y, z, { ...o, s: [rx, ry, rz] }); }
  // verjüngtes Rohr zwischen zwei Punkten
  rohr(a, b, r0, r1, f, o = {}) { const n = o.n || 6, d = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = d.length() || 1e-3; d.normalize(); const u = Math.abs(d.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0), s = V().crossVectors(d, u).normalize(), t = V().crossVectors(d, s), P = [], N = []; const pt = (i, e) => { const w = i / n * 6.28318, c = Math.cos(w), q = Math.sin(w), r = e ? r1 : r0, B = e ? b : a; return [[B[0] + (s.x * c + t.x * q) * r, B[1] + (s.y * c + t.y * q) * r, B[2] + (s.z * c + t.z * q) * r], [s.x * c + t.x * q, s.y * c + t.y * q, s.z * c + t.z * q]]; }; for (let i = 0; i < n; i++) { const A = pt(i, 0), B = pt(i + 1, 0), C = pt(i + 1, 1), D = pt(i, 1); for (const q of [A, B, C, A, C, D]) { P.push(...q[0]); N.push(...q[1]); } if (r1 > 0.02 && !o.offen) { P.push(...D[0], ...C[0], b[0] + d.x * r1 * 0.6, b[1] + d.y * r1 * 0.6, b[2] + d.z * r1 * 0.6); N.push(...D[1], ...C[1], d.x, d.y, d.z); } } return this.roh(P, N, f, o.f2, o.fn); }
  kette(pts, r0, r1, f, o = {}) { const n = pts.length - 1; for (let i = 0; i < n; i++) this.rohr(pts[i], pts[i + 1], r0 + (r1 - r0) * i / n, r0 + (r1 - r0) * (i + 1) / n, f, o); return this; }
  // Blatt/Flügel/Halm: Streifen aus Mittellinie und Breite, zweiseitig
  blatt(pts, br, f, o = {}) {
    const u = o.quer || [1, 0, 0], k = o.falte || 0; let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]); const fein = o.fein ?? (len > 2.6 ? 3 : len > 0.8 ? 2 : 1), n = (pts.length - 1) * fein, M2 = [], W = [];
    const P0 = i => pts[Math.max(0, Math.min(pts.length - 1, i))]; for (let i = 0; i <= n; i++) { const t = i / fein, a = Math.min(pts.length - 2, t | 0), q = t - a, A = P0(a - 1), B = P0(a), C2 = P0(a + 1), D = P0(a + 2); M2.push([0, 1, 2].map(e => 0.5 * (2 * B[e] + (C2[e] - A[e]) * q + (2 * A[e] - 5 * B[e] + 4 * C2[e] - D[e]) * q * q + (3 * B[e] - A[e] - 3 * C2[e] + D[e]) * q * q * q))); W.push(typeof br === 'function' ? Math.max(0, br(i / n)) : br); }
    const P = [], N = [], K = [], U = V(...u).normalize(), Nn = M2.map((m, i) => { const a = M2[Math.max(0, i - 1)], b = M2[Math.min(n, i + 1)], v = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(U).normalize(); if (v.y < 0) v.negate(); return v; }), ecke = (i, s) => [M2[i][0] + u[0] * W[i] * s, M2[i][1] + u[1] * W[i] * s + k * W[i] * Math.abs(s), M2[i][2] + u[2] * W[i] * s], x = V(), y = V();
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const Q4 = [[i, 0], [i, s], [i + 1, s], [i + 1, 0]], E = Q4.map(q => ecke(...q)), nn = Q4.map(q => { const v = Nn[q[0]].clone().addScaledVector(U, -s * k * (q[1] ? 1 : 0.45)); return v.normalize(); }); x.set(E[2][0] - E[0][0], E[2][1] - E[0][1], E[2][2] - E[0][2]); y.set(E[3][0] - E[1][0], E[3][1] - E[1][1], E[3][2] - E[1][2]); const r = x.cross(y).dot(nn[0]) > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]; for (const q of r) { P.push(...E[q]); N.push(nn[q].x, nn[q].y, nn[q].z); K.push(Q4[q][1] ? 0.94 : 1.12); } }
    const c0 = this.c.length; this.roh(P, N, f, null, o.fn); for (let i = 0; i < K.length; i++) for (let e = 0; e < 3; e++) this.c[c0 + i * 3 + e] *= K[i]; return this;
  }
  // Beinpaare mit Dreifußgang
  beine(zs, o) { const { x = 0.5, y = 0.8, l = 1.6, h = 0.9, d = 0.1, f, f2 = f, k = 1, amp = 0.45, vor = 0.5 } = o; zs.forEach((z, i) => { for (const s of [-1, 1]) { const sp = (i - (zs.length - 1) / 2) * -vor, a = [s * x, y, z], b = [s * (x + l * 0.45), y + h * 0.55, z + sp * 0.35], c = [s * (x + l * 0.85), y * 0.35, z + sp * 0.8], e = [s * (x + l), 0.02, z + sp]; this.gelenk(1, a[0], a[1], a[2], (i + (s > 0 ? 1 : 0)) % 2 * Math.PI, s * amp * k); this.rohr(a, b, d * 1.25, d, f).rohr(b, c, d, d * 0.7, f2).rohr(c, e, d * 0.7, d * 0.35, f2); } }); return this.fest(); }
  fertig() { const g = new T.BufferGeometry(), S = (n, a, k) => g.setAttribute(n, new T.Float32BufferAttribute(a, k)); S('position', this.p, 3); S('normal', this.n, 3); S('farbe', this.c, 3); S('stoff', this.m, 2); S('gelenk', this.g, 4); S('gebaerde', this.b, 2); g.computeBoundingSphere(); g.boundingSphere.radius *= 1.6; return g; }
}
export const form = () => new Form();

// ---------- gemeinsames Licht ----------
export const L = { uZeit: { value: 0 }, uSonne: { value: V(0.5, 0.8, 0.35).normalize() }, uSonneF: { value: new T.Color('#fff') }, uHimmel: { value: new T.Color('#9fc4e8') }, uBoden: { value: new T.Color('#5a4630') }, uNebel: { value: new T.Color('#000') }, uNebelD: { value: new T.Vector2(40, 90) }, uHeld: { value: V(0, 0, 0) }, uDunkel: { value: 0 }, uSicht: { value: new T.Vector2(9, 30) }, uLP: { value: Array.from({ length: 6 }, () => new T.Vector4(0, -99, 0, 1)) }, uLF: { value: Array.from({ length: 6 }, () => new T.Color(0, 0, 0)) }, uKaustik: { value: 0 }, uLN: { value: 6 }, uWind: { value: 1 }, uLaub: { value: 0 }, uOffen: { value: 0 }, uFenster: { value: 0 }, uDach: { value: 13 } };
export const KOPF = `precision highp float;`;
const BEWEG = `
attribute vec3 farbe; attribute vec2 stoff; attribute vec4 gelenk; attribute vec2 gebaerde;
uniform float uZeit,uWind;
vec3 dreh(vec3 p, vec3 a, float w){ float c=cos(w), s=sin(w); return p*c+cross(a,p)*s+a*dot(a,p)*(1.-c); }
void bewege(inout vec3 p, inout vec3 n, float lauf, float gang, float biss, float arm, float flug){
  float k=gelenk.w; if(k<.5) return; vec3 o=gelenk.xyz; float ph=gebaerde.x, am=gebaerde.y;
  if(k<1.5){ float s=sin(lauf+ph)*gang, h=max(0.,cos(lauf+ph))*gang; vec3 q=dreh(p-o,vec3(0.,1.,0.),s*am); q=dreh(q,vec3(0.,0.,1.),h*am*.7); p=q+o; n=dreh(n,vec3(0.,1.,0.),s*am); }
  else if(k<2.5){ float w=(sin(uZeit*flug+ph)*.75+.2)*am; p=dreh(p-o,vec3(0.,0.,1.),w)+o; n=dreh(n,vec3(0.,0.,1.),w); }
  else if(k<3.5){ float w=am*(biss+.12*sin(uZeit*3.+ph)); p=dreh(p-o,vec3(0.,1.,0.),w)+o; n=dreh(n,vec3(0.,1.,0.),w); }
  else if(k<4.5){ float d=length(p-o); float w=sin(uZeit*2.2+ph+d*.9)*am*d*.16; p.x+=w; p.y+=cos(uZeit*1.7+ph+d*.8)*am*d*.09; p.z+=cos(uZeit*1.9+ph)*am*d*.07; }
  else if(k<5.5){ float w=-arm*am; p=dreh(p-o,vec3(1.,0.,0.),w)+o; n=dreh(n,vec3(1.,0.,0.),w); }
  else if(k<6.5){ float d=max(0.,o.y-p.y); float s=1.+sin(uZeit*2.4+ph)*am*(.35+d*.12); p.xz=o.xz+(p.xz-o.xz)*s; p.x+=sin(uZeit*1.6+d*.8+p.z)*.10*d*am*3.; }
  else if(k<7.5){ p.x+=sin(p.z*ph-lauf*.6)*am*(gang*.7+.3); }
  else { float d=max(0.,p.y-o.y); vec2 w=vec2(sin(uZeit*1.1+o.x*.35+o.z*.2),cos(uZeit*.9+o.z*.33))*am*uWind*d*d*.006; p.x+=w.x; p.z+=w.y; }
}`;
const STUECK = `
uniform vec3 uSonne,uSonneF,uHimmel,uBoden,uNebel,uHeld; uniform vec2 uNebelD,uSicht; uniform float uZeit,uDunkel,uKaustik,uLaub; uniform vec4 uLP[6]; uniform vec3 uLF[6]; uniform int uLN;
float kaustik(vec2 p){ float t=uZeit*.6; vec2 q=p*.42; float a=sin(q.x+t+sin(q.y*1.7+t*.7)*1.3)+sin(q.y*1.3-t*.8+sin(q.x*1.4-t)*1.2); return pow(max(0.,1.-abs(a)*.62),3.); }
vec3 lichter(vec3 w, vec3 n, vec3 c){ vec3 s=vec3(0.); for(int i=0;i<6;i++){ if(i>=uLN) break; vec3 d=uLP[i].xyz-w; float e=length(d); float f=max(0.,1.-e/uLP[i].w); s+=uLF[i]*f*f*(.45+.55*max(0.,dot(n,d/max(e,.01)))); } return s*c; }
vec3 beleuchte(vec3 c, vec3 w, vec3 n, vec3 v, float gl, float glut, float ao){
  float sch=1.; if(uLaub>.01){ vec2 q=(w.xz-uSonne.xz/max(.35,uSonne.y)*w.y)*.17; q+=vec2(sin(uZeit*.31+q.y*.7),cos(uZeit*.27+q.x*.6))*.16; float a=sin(q.x*1.9+sin(q.y*1.3)*1.7)+sin(q.y*2.3+sin(q.x*1.7+2.)*1.5)+.55*sin(q.x*5.1+q.y*3.7+sin(q.y*4.3)*1.4)+.4*sin(q.y*7.7-q.x*4.9); sch=1.-uLaub*smoothstep(.15,.75,a); }
  float d=dot(n,uSonne), h=n.y*.5+.5; vec3 li=mix(uBoden,uHimmel,h)*ao+uSonneF*smoothstep(-.15,1.,d)*sch;
  if(uKaustik>.01) li+=uSonneF*kaustik(w.xz+w.y)*uKaustik*max(0.,n.y*.6+.4);
  vec3 o=c*li+lichter(w,n,c+.04); vec3 hv=normalize(uSonne+v); float s=pow(max(0.,dot(n,hv)),mix(8.,70.,gl)); o+=uSonneF*s*gl*.75*sch; float r=pow(1.-max(0.,dot(n,v)),3.); o+=uHimmel*r*(.18+gl*.45);
  return mix(o,c*1.6+.08,glut); }
vec3 nebel(vec3 o, vec3 w, float glut){ float e=distance(w.xz,uHeld.xz); float f=smoothstep(uNebelD.x,uNebelD.y,e); if(uDunkel>.01){ float k=smoothstep(uSicht.x,uSicht.y,e)*uDunkel; o=mix(o,uNebel+o*.10,k*(1.-glut*.6)); } return mix(o,uNebel,f); }`;
// Oberflächen: feines Muster im eigenen Raum des Körpers, schillernder Panzer, durchscheinende Blätter, Zeichen der Mutierten
const HAUT = `
uniform vec4 uMut; varying vec3 vL; varying float vT;
float muster(vec3 p){ return sin(p.x*5.1+1.7*sin(p.z*3.3))*sin(p.y*6.3+1.3*sin(p.x*4.1))*sin(p.z*5.7+1.5*sin(p.y*3.7)); }
void haut(inout vec3 c, inout vec3 n, float gl, float glut){ float a=muster(vL), b=muster(vL*3.7+1.3); c*=1.+(a*.13+b*.09)*(1.-glut); n=normalize(n+vec3(b,a*.5,muster(vL.zxy*3.1))*.11*(1.-gl*.45)); }
vec3 glanzhaut(vec3 o, vec3 c, vec3 n, vec3 v, float gl, float glut){ float nv=max(0.,dot(n,v)), r=1.-nv; vec3 ir=.5+.5*cos(6.283*(nv*1.15+vec3(0.,.33,.67))+vL.z*.7+vL.x*.4); o+=ir*(uSonneF+uHimmel)*r*sqrt(r)*smoothstep(.72,1.,gl)*.17*(1.-glut); o+=c*uSonneF*vT*(.09+.42*max(0.,.35-dot(n,uSonne)))*(1.-glut);
  if(uMut.a>.001){ float q=muster(vL*1.25+vec3(0.,uZeit*.35,0.)), pu=.72+.28*sin(uZeit*4.5+vL.z); o=mix(o,uMut.rgb*(.35+dot(o,vec3(.5))),smoothstep(.06,.22,q)*.62*uMut.a); o+=uMut.rgb*(r*r*1.25+smoothstep(.05,.0,abs(q-.06))*.55)*pu*uMut.a; } return o; }`;
export { BEWEG, STUECK };
const VS = `${KOPF}
${BEWEG}
uniform float uLauf,uGang,uBiss,uArm,uFlug,uWeiss,uOffen; varying vec3 vF,vN,vW,vL; varying vec2 vS; varying float vA,vT;
void main(){ vec3 p=position,n=normal; vL=position; vT=step(7.5,gelenk.w); bewege(p,n,uLauf,uGang,uBiss,uArm,uFlug); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*n); vF=farbe; vS=stoff; vA=mix(.5,1.,max(uOffen,smoothstep(0.,1.4,w.y))); gl_Position=projectionMatrix*viewMatrix*w; }`;
const FS = `${KOPF}
${STUECK}
${HAUT}
uniform float uWeiss,uAuf; uniform vec3 uTon; uniform float uFenster,uDach; varying vec3 vF,vN,vW; varying vec2 vS; varying float vA;
void main(){ vec3 n=normalize(vN), v=normalize(cameraPosition-vW); if(!gl_FrontFacing) n=-n;
  if(uFenster>.5&&vW.y>uDach){ vec2 g=mod(gl_FragCoord.xy,4.); float m=mod(g.x*2.+g.y*3.,8.)/8.; if(m<smoothstep(uDach,uDach*1.55,vW.y)*1.05) discard; }
  if(uFenster>.5&&vW.y>1.2){ vec3 a=cameraPosition-uHeld; float t=clamp(dot(vW-uHeld,a)/dot(a,a),0.,1.); float d=distance(vW,uHeld+a*t); if(t>.02&&d<5.2+t*6.){ vec2 g=mod(gl_FragCoord.xy,4.); float m=mod(g.x*2.+g.y*3.,8.)/8.; if(m<smoothstep(5.2+t*6.,2.6,d)*.92) discard; } }
  vec3 c=vF*uTon; haut(c,n,vS.x,vS.y); vec3 o=beleuchte(c,vW,n,v,vS.x,vS.y,vA); o=glanzhaut(o,c,n,v,vS.x,vS.y); o=mix(o,vec3(1.,.93,.82),uWeiss); o=nebel(o,vW,vS.y); gl_FragColor=vec4(o,uAuf);
#include <colorspace_fragment>
}`;
const alle = new Set();
export function stoff(o = {}) { const m = new T.ShaderMaterial({ uniforms: { ...L, uFenster: { value: o.fenster ? 1 : 0 }, uLauf: { value: 0 }, uGang: { value: 0 }, uBiss: { value: 0 }, uArm: { value: 0 }, uFlug: { value: 55 }, uWeiss: { value: 0 }, uAuf: { value: 1 }, uMut: { value: new T.Vector4(0, 0, 0, 0) }, uTon: { value: new T.Color(1, 1, 1) } }, vertexShader: VS, fragmentShader: FS, side: o.zwei ? T.DoubleSide : T.FrontSide, transparent: !!o.durch, depthWrite: !o.durch }); return m; }
// Schatten: flach auf den Boden gelegt, Schablone verhindert doppeltes Abdunkeln
const SV = `${KOPF}
${BEWEG}
uniform float uLauf,uGang,uBiss,uArm,uFlug; uniform vec3 uSonne; varying float vH;
void main(){ vec3 p=position,n=normal; bewege(p,n,uLauf,uGang,uBiss,uArm,uFlug); vec4 w=modelMatrix*vec4(p,1.); float y=max(0.,w.y); vH=y; w.xz-=uSonne.xz/max(.35,uSonne.y)*y; w.y=.035; gl_Position=projectionMatrix*viewMatrix*w; }`;
const SF = `${KOPF}
uniform float uSchatten; varying float vH; void main(){ gl_FragColor=vec4(.02,.012,.03,uSchatten*(1.-smoothstep(5.,16.,vH))); }`;
export const SCHATTEN = { value: 0.42 };
export const schattenOpt = { transparent: true, depthWrite: false, stencilWrite: true, stencilFunc: T.NotEqualStencilFunc, stencilRef: 1, stencilZPass: T.ReplaceStencilOp };
export function schattenStoff(m) { return new T.ShaderMaterial({ uniforms: { ...m.uniforms, uSchatten: SCHATTEN }, vertexShader: SV, fragmentShader: SF, ...schattenOpt, side: T.DoubleSide }); }
export function figur(geo, o = {}) { const m = stoff(o), g = new T.Group(), k = new T.Mesh(geo, m); g.add(k); g.m = m; g.koerper = k; if (o.schatten !== false) { const s = new T.Mesh(geo, schattenStoff(m)); s.renderOrder = 1; s.frustumCulled = false; g.add(s); g.sch = s; } return g; }
// ---------- Schwarm: eine Zeichnung für alle Ameisen ----------
const IV = (sch) => `${KOPF}
${BEWEG}
attribute vec4 iA; attribute vec4 iB; uniform vec3 uSonne; uniform float uOffen; ${sch ? 'varying float vH;' : 'varying vec3 vF,vN,vW,vL; varying vec2 vS; varying float vA,vT;'}
void main(){ vec3 p=position,n=normal; bewege(p,n,iB.y,iB.z,sin(uZeit*14.+iB.y)*.3*iB.w,0.,50.); p*=iB.x; float c=cos(iA.w),s=sin(iA.w); p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)+iA.xyz; n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c); p=(modelMatrix*vec4(p,1.)).xyz; n=mat3(modelMatrix)*n;
${sch ? 'float y=max(0.,p.y); vH=y; p.xz-=uSonne.xz/max(.35,uSonne.y)*y; p.y=.035;' : 'vL=position*2.2; vT=0.; vW=p; vN=n; vF=farbe; vS=stoff; vA=mix(.6,1.,max(uOffen,smoothstep(0.,.6,p.y)));'} gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export function schwarm(geo, max) {
  const g = new T.InstancedBufferGeometry(); for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); const A = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4), B = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4); A.setUsage(T.DynamicDrawUsage); B.setUsage(T.DynamicDrawUsage); g.setAttribute('iA', A); g.setAttribute('iB', B); g.instanceCount = 0;
  const m = new T.ShaderMaterial({ uniforms: { ...L, uFenster: { value: 0 }, uWeiss: { value: 0 }, uAuf: { value: 1 }, uMut: { value: new T.Vector4(0, 0, 0, 0) }, uTon: { value: new T.Color(1, 1, 1) } }, vertexShader: IV(false), fragmentShader: FS }), s = new T.ShaderMaterial({ uniforms: { ...L, uSchatten: SCHATTEN }, vertexShader: IV(true), fragmentShader: SF, ...schattenOpt }); const k = new T.Mesh(g, m), sm = new T.Mesh(g, s); k.frustumCulled = sm.frustumCulled = false; sm.renderOrder = 1; const G = new T.Group(); G.add(k, sm); G.m = m;
  G.setze = (n) => { g.instanceCount = n; A.needsUpdate = B.needsUpdate = true; }; G.A = A.array; G.B = B.array; G.max = max; return G;
}
export { T, V };
