// GEWIMMEL 2 – Zeichen auf dem Boden und Teilchen (aus Teil 1 übernommen)
import { T, L, KOPF } from './formen.js?v2';
const PI2 = Math.PI * 2, R = Math.random;
// ---------- Zeichen auf dem Boden ----------
export class Zeichen {
  constructor(max) { const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, 0, -1, -1, 0, 1, 1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0, -1], 3)); this.p = new Float32Array(max * 4); this.q = new Float32Array(max * 4); this.f = new Float32Array(max * 4); this.y = new Float32Array(max); const A = (n, a, k) => { const b = new T.InstancedBufferAttribute(a, k); b.setUsage(T.DynamicDrawUsage); g.setAttribute(n, b); return b; }; this.att = [A('iP', this.p, 4), A('iQ', this.q, 4), A('iF', this.f, 4), A('iY', this.y, 1)]; this.g = g; this.max = max; this.n = 0;
    const m = new T.ShaderMaterial({ uniforms: { uZeit: L.uZeit }, vertexShader: `${KOPF} attribute vec4 iP,iQ,iF; attribute float iY; varying vec2 u; varying vec4 vQ,vF; void main(){ u=position.xz; vQ=iQ; vF=iF; float c=cos(iP.z),s=sin(iP.z); vec2 p=position.xz*iP.w*1.06; u*=1.06; vec3 w=vec3(p.x*c+p.y*s+iP.x,iY,-p.x*s+p.y*c+iP.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
      fragmentShader: `${KOPF} uniform float uZeit; varying vec2 u; varying vec4 vQ,vF; float ha(float x){return fract(sin(x*127.1)*43758.5);} void main(){ float d=length(u), t=vQ.x, p=vQ.y, a=0.; float str=.5+.5*sin((u.x+u.y)*22.-uZeit*7.); vec3 c=vF.rgb;
 float ka=0.; if(t<.5){ float r=step(d,1.); a=r*(.26+.10*str); a+=r*step(d,p)*.34; ka=smoothstep(.05,.0,abs(d-.965)); a+=ka*.95; a+=smoothstep(.05,0.,abs(d-p))*.7*r; }
 else if(t<1.5){ float w=abs(atan(u.x,u.y)); float r=step(d,1.)*step(w,vQ.z); a=r*(.20+.10*str)+r*step(d,p)*.32; float e=min(1.-d,(vQ.z-w)*d); ka=r*smoothstep(.05,0.,e); a+=ka*.9+r*.06; }
 else if(t<2.5){ float r=step(abs(u.x),vQ.z)*step(abs(u.y),1.); float z=u.y*.5+.5; a=r*(.18+.12*step(.5,fract(z*7.-uZeit*2.-abs(u.x)*.9/vQ.z*.35)))+r*step(z,p)*.30; ka=r*max(smoothstep(.05*vQ.z+.012,0.,vQ.z-abs(u.x)),smoothstep(.03,0.,1.-abs(u.y))); a+=ka*.9+r*.08; }
 else if(t<3.5){ float w=vQ.z; a=smoothstep(w,0.,abs(d-p*(1.-w)))*vQ.w; }
 else if(t<4.5){ float w=atan(u.x,u.y); float k=6.2831/9.; float s=abs(fract(w/k+.5)-.5)*k*d; float rr=d*(1.+.12*cos((fract(w/k)-.5)*k*2.)); float ri=abs(fract(rr*5.)-.5)/5.; a=(smoothstep(.03,.0,s)+smoothstep(.028,.0,ri))*step(d,1.)*vQ.w; }
 else if(t<5.5){ float w=atan(u.x,u.y); float q=mix(-1.5,1.5,p); float r=smoothstep(.0,1.1,w-q+1.4)*step(w,q)*smoothstep(1.,.93,d)*smoothstep(.35,.9,d); a=r*vQ.w; }
 else if(t<6.5){ float w=atan(u.x,u.y); float e=.78+.10*sin(w*3.+vQ.z)+.07*sin(w*7.+vQ.z*2.); a=smoothstep(e,e-.12,d)*vQ.w; c*=.75+.5*smoothstep(e-.25,e-.05,d); c+=.25*smoothstep(.16,.0,distance(u,vec2(-.2,-.25)+.05*sin(uZeit*2.+vQ.z))); }
 else if(t<7.5){ float w=atan(u.x,u.y)+uZeit*.7; a=smoothstep(.10,.0,abs(d-.9))*step(.35,fract(w/6.2831*vQ.z))*vQ.w; }
 else if(t<8.5){ float w=atan(u.x,u.y); float s=fract(d*4.5+w/6.2831*3.+uZeit*.9); a=((1.-d*.75)*.95+.22*smoothstep(.5,.6,s)*smoothstep(1.,.9,s))*smoothstep(1.,.9,d)*vQ.w; c*=mix(.12,1.,d*d); c+=.12*smoothstep(.06,0.,abs(d-.93)); }
 else if(t<9.5){ float w=abs(atan(u.x,u.y)); a=(smoothstep(vQ.z,vQ.z*.5,w)*(1.-d*.55)*.55+smoothstep(.035,0.,abs(w-vQ.z))*.5)*smoothstep(1.,.9,d)*step(w,vQ.z+.03)*vQ.w; }
 else if(t<10.5){ float y=u.y+.004*sin(u.x*70.+uZeit*4.)+.006*sin(u.x*23.-uZeit*2.); a=smoothstep(-vQ.z*3.,0.,y)*step(y,0.)*.45+smoothstep(vQ.z*.45,0.,abs(y))*.95; a*=vQ.w; }
 else if(t<11.5){ float q=fract(u.y*5.+abs(u.x)*5.-uZeit*1.8); a=smoothstep(.0,.08,q)*smoothstep(.42,.34,q)*smoothstep(1.,.5,d)*vQ.w; }
 else { a=smoothstep(1.,.25,d)*vQ.w; }
 c=mix(c,vec3(1.,.86,.80),ka*.75*step(.9,vF.a)); a*=vF.a; if(a<.01) discard; gl_FragColor=vec4(c,min(a,.95)); 
#include <colorspace_fragment>
}`, transparent: true, depthWrite: false }); this.m = new T.Mesh(g, m); this.m.frustumCulled = false; this.m.renderOrder = 2; }
  start() { this.n = 0; } setz(art, x, z, yaw, r, f, a = 1, p = 0, p1 = 0, p2 = 1, y = 0.08) { if (this.n >= this.max) return; const i = this.n++ * 4; this.p[i] = x; this.p[i + 1] = z; this.p[i + 2] = yaw; this.p[i + 3] = r; this.q[i] = art; this.q[i + 1] = p; this.q[i + 2] = p1; this.q[i + 3] = p2; this.f[i] = f.r; this.f[i + 1] = f.g; this.f[i + 2] = f.b; this.f[i + 3] = a; this.y[i / 4] = y; }
  ende() { this.g.instanceCount = this.n; for (const a of this.att) a.needsUpdate = true; }
}
// ---------- Teilchen ----------
// Arten: 0 weich, 1 Blase, 2 Funke, 3 Rauch, 4 Brocken. leucht 1 = addiert
export class Teilchen {
  constructor(max) { const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); this.a = new Float32Array(max * 4); this.b = new Float32Array(max * 4); this.c = new Float32Array(max * 4); const A = (n, a, k) => { const b = new T.InstancedBufferAttribute(a, k); b.setUsage(T.DynamicDrawUsage); g.setAttribute(n, b); return b; }; this.att = [A('iA', this.a, 4), A('iB', this.b, 4), A('iC', this.c, 4)]; this.g = g; this.max = max; this.n = 0; this.l = [];
    const m = new T.ShaderMaterial({ uniforms: {}, vertexShader: `${KOPF} attribute vec4 iA,iB,iC; varying vec2 u; varying vec4 vC; varying vec2 vB; void main(){ u=position.xy; vC=iC; vB=iB.xy; float c=cos(iB.z),s=sin(iB.z); vec2 q=vec2(u.x*c-u.y*s,(u.x*s+u.y*c)*(1.+iB.w)); vec4 p=viewMatrix*vec4(iA.xyz,1.); p.xy+=q*iA.w; gl_Position=projectionMatrix*p; }`,
      fragmentShader: `${KOPF} varying vec2 u; varying vec4 vC; varying vec2 vB; void main(){ float d=length(u), a=0.; vec3 c=vC.rgb; float t=vB.x; if(t<.5) a=pow(max(0.,1.-d),1.7); else if(t<1.5){ a=smoothstep(1.,.92,d)*(smoothstep(.6,1.,d)*.75+.10); a+=smoothstep(.22,.05,distance(u,vec2(-.38,.42))); c+=.2; } else if(t<2.5){ a=max(0.,1.-abs(u.x)*7.)*max(0.,1.-abs(u.y))+max(0.,1.-abs(u.y)*7.)*max(0.,1.-abs(u.x)); a+=pow(max(0.,1.-d),3.); } else if(t<3.5){ a=smoothstep(1.,.15,d+.16*sin(u.x*5.+vC.a*9.)*sin(u.y*6.+2.))*.7; } else { a=step(max(abs(u.x),abs(u.y)),.72); c*=.7+.5*step(0.,u.y+u.x*.4); }
 a*=vC.a; if(a<.004) discard; gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
 gl_FragColor=vec4(gl_FragColor.rgb*a,a*(1.-vB.y)); }`, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendEquation: T.AddEquation }); this.m = new T.Mesh(g, m); this.m.frustumCulled = false; this.m.renderOrder = 5; }
  tupf(art, x, y, z, r, f, a = 1, l = 0, rot = 0, st = 0) { if (this.n >= this.max) return; const i = this.n++ * 4; this.a[i] = x; this.a[i + 1] = y; this.a[i + 2] = z; this.a[i + 3] = r; this.b[i] = art; this.b[i + 1] = l; this.b[i + 2] = rot; this.b[i + 3] = st; this.c[i] = f.r; this.c[i + 1] = f.g; this.c[i + 2] = f.b; this.c[i + 3] = a; }
  neu(o) { if (this.l.length > this.max * 0.8) this.l.shift(); o.t = 0; o.d ??= 0.6; o.vx ??= 0; o.vy ??= 0; o.vz ??= 0; o.g ??= 0; o.w ??= 0; o.a ??= 1; o.l ??= 0; o.rot ??= R() * 6; o.vr ??= 0; this.l.push(o); }
  spritz(n, x, y, z, f, o = {}) { const L2 = Array.isArray(f) ? f : [f]; for (let i = 0; i < n; i++) { const w = R() * PI2, v = (o.v ?? 6) * (0.4 + R() * 0.8); this.neu({ art: o.art ?? 4, x: x + (R() - 0.5) * (o.q ?? 0.6), y: y + R() * (o.h ?? 0.4), z: z + (R() - 0.5) * (o.q ?? 0.6), vx: Math.cos(w) * v, vz: Math.sin(w) * v, vy: (o.auf ?? 6) * (0.4 + R() * 0.8), g: o.g ?? 20, r: (o.r ?? 0.16) * (0.6 + R() * 0.8), w: o.w ?? -0.1, d: (o.d ?? 0.6) * (0.7 + R() * 0.6), f: L2[R() * L2.length | 0], a: o.a ?? 1, l: o.l ?? 0, vr: (R() - 0.5) * 10, wid: o.wid ?? 0 }); } }
  bild(dt) { this.n = 0; for (const p of this.l) { p.t += dt; if (p.t >= p.d) { p.weg = 1; continue; } const k = p.t / p.d; p.vy -= p.g * dt; if (p.wid) { const q = Math.exp(-dt * p.wid); p.vx *= q; p.vy *= q; p.vz *= q; } p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < 0.06 && p.g > 0) { p.y = 0.06; p.vy *= -0.3; p.vx *= 0.6; p.vz *= 0.6; } p.rot += p.vr * dt; this.tupf(p.art, p.x, p.y, p.z, Math.max(0.01, p.r + p.w * k), p.f, p.a * (k < 0.12 && p.art !== 4 ? k / 0.12 : 1) * (1 - k * k), p.l, p.rot, p.st || 0); } this.l = this.l.filter(p => !p.weg); }
  ende() { this.g.instanceCount = this.n; for (const a of this.att) a.needsUpdate = true; }
}
