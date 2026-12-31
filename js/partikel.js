// MAHLZEIT – Partikel: ein Topf für Staub, einer für Licht
import * as T from '../lib/three.module.min.js';
export class Topf {
  constructor(sz, n, licht) {
    this.n = n; this.i = 0; this.P = Array.from({ length: n }, () => ({ l: 0 })); const g = this.geo = new T.BufferGeometry();
    this.a = { position: new Float32Array(n * 3), farbe: new Float32Array(n * 4), form: new Float32Array(n * 3) };
    g.setAttribute('position', new T.BufferAttribute(this.a.position, 3).setUsage(T.DynamicDrawUsage)); g.setAttribute('farbe', new T.BufferAttribute(this.a.farbe, 4).setUsage(T.DynamicDrawUsage)); g.setAttribute('form', new T.BufferAttribute(this.a.form, 3).setUsage(T.DynamicDrawUsage));
    this.m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: licht ? T.AdditiveBlending : T.NormalBlending, uniforms: { px: { value: 400 } },
      vertexShader: 'attribute vec4 farbe; attribute vec3 form; uniform float px; varying vec4 vF; varying vec2 vS; void main(){ vF=farbe; vS=form.yz; vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; gl_PointSize=min(form.x*px/max(1.,-q.z),260.); }',
      fragmentShader: `precision mediump float; varying vec4 vF; varying vec2 vS; void main(){ vec2 p=gl_PointCoord-.5; float a; vec3 k=vF.rgb;
        if(vS.x<.5){ float d=length(p); a=smoothstep(.5,.05,d); } else if(vS.x<1.5){ float c=cos(vS.y),s=sin(vS.y); vec2 q=mat2(c,-s,s,c)*p; a=step(max(abs(q.x)*1.1,abs(q.y)*1.5),.34); k*=.82+.5*step(q.y,-.02); } else if(vS.x<2.5){ float d=length(p); a=smoothstep(.5,.46,d)*smoothstep(.34,.44,d); } else { float d=length(p); a=smoothstep(.5,.0,d); a=a*a+smoothstep(.13,.05,d); }
        a*=vF.a; if(a<.01) discard; gl_FragColor=vec4(k,min(a,1.));\n#include <colorspace_fragment>
      }` });
    this.pts = new T.Points(g, this.m); this.pts.frustumCulled = false; this.pts.renderOrder = licht ? 12 : 10; sz.add(this.pts); this.c = new T.Color(); this.farben = {};
  }
  f(h) { return this.farben[h] ||= new T.Color(h); }
  // art: 0 weich, 1 Brocken, 2 Ring, 3 Funke
  neu(x, y, z, vx, vy, vz, o) { const p = this.P[this.i = (this.i + 1) % this.n]; p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.l = p.l0 = o.l || 1; p.g = o.g ?? 0; p.r = o.r ?? 0.6; p.s0 = o.s; p.s1 = o.s1 ?? o.s; p.art = o.art || 0; p.c = this.f(o.f); p.c2 = o.f2 ? this.f(o.f2) : p.c; p.al = o.a ?? 1; p.w = Math.random() * 6; p.dw = (Math.random() - 0.5) * 12; p.boden = o.boden; }
  schritt(dt, hoehe) {
    const A = this.a; let j = 0;
    for (const p of this.P) { if (p.l <= 0) continue; p.l -= dt; if (p.l <= 0) continue; p.vy -= p.g * dt; const r = Math.exp(-p.r * dt); p.vx *= r; p.vy *= r; p.vz *= r; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.boden && p.vy < 0 && hoehe && p.y < hoehe(p.x)) { p.l = Math.min(p.l, 0.12); p.vx = p.vy = 0; p.g = 0; }
      const k = 1 - p.l / p.l0; A.position[j * 3] = p.x; A.position[j * 3 + 1] = p.y; A.position[j * 3 + 2] = p.z; const c = p.c, d = p.c2; A.farbe[j * 4] = c.r + (d.r - c.r) * k; A.farbe[j * 4 + 1] = c.g + (d.g - c.g) * k; A.farbe[j * 4 + 2] = c.b + (d.b - c.b) * k; A.farbe[j * 4 + 3] = p.al * Math.min(1, p.l / p.l0 * 2.2); A.form[j * 3] = p.s0 + (p.s1 - p.s0) * k; A.form[j * 3 + 1] = p.art; A.form[j * 3 + 2] = p.w + p.dw * k; j++; }
    this.geo.setDrawRange(0, j); for (const n in A) this.geo.attributes[n].needsUpdate = true;
  }
  leer() { for (const p of this.P) p.l = 0; }
}
