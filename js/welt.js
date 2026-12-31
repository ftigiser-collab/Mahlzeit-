// MAHLZEIT – Welten: Boden, Schnittkante, Himmel, Kulissen, Wetter
import * as T from '../lib/three.module.min.js';
import { bau } from './modelle.js';

const C = h => new T.Color(h);
export const STIL = {
  glut: { himmel: ['#2b1a4d', '#c2503f', '#ffc77d'], sonne: ['#fff0c0', 0.30, 0.10, 0.075], licht: '#ffe0b0', lichtS: 2.5, hemi: ['#ff9f7a', '#7a3b52', 1.35], lichtR: [-0.5, 0.75, 0.42],
    boden: ['#f0a75c', '#b4583c'], wand: ['#c8713c', '#7a3430', '#2a1023'], kante: '#ffd999', nebel: '#f2a873', kulisse: ['#e8925f', '#b9604f', '#7f3d4b'], bernstein: '#ffbe3a', staub: '#f3b06a', wolken: 0.35, sterne: 0.25, mond: 1 },
  oed: { himmel: ['#26332f', '#7d8650', '#f0dc93'], sonne: ['#fbffc0', 0.66, 0.16, 0.05], licht: '#fff0c0', lichtS: 2.2, hemi: ['#d9dc8f', '#4a4a30', 1.3], lichtR: [-0.4, 0.8, 0.45],
    boden: ['#a8925a', '#5f5235'], wand: ['#77643e', '#3f3a28', '#12170f'], kante: '#e2d08a', nebel: '#cdbf78', kulisse: ['#b3a869', '#7f7d4c', '#4c5236'], bernstein: '#b6ff4a', staub: '#b8a468', wolken: 0.75, sterne: 0, mond: 0 },
  eis: { himmel: ['#07142e', '#1f5478', '#c4ecec'], sonne: ['#ffffff', 0.7, 0.09, 0.04], licht: '#dff3ff', lichtS: 2.3, hemi: ['#a9dcf2', '#4a6f96', 1.35], lichtR: [-0.45, 0.72, 0.5],
    boden: ['#f2fbff', '#86b7d2'], wand: ['#2f93ae', '#0f4668', '#03101f'], kante: '#ffffff', nebel: '#b4dde4', kulisse: ['#9fcfdc', '#6da4bd', '#3f7596'], bernstein: '#ffb85a', staub: '#ffffff', wolken: 0.25, sterne: 0.8, mond: 0, aurora: 1 },
  neon: { himmel: ['#05041a', '#2c0d52', '#ff4d92'], sonne: ['#ff7ab8', 0.5, 0.0, 0.0], licht: '#b9c4ff', lichtS: 1.9, hemi: ['#a46bff', '#2a2250', 1.6], lichtR: [-0.4, 0.75, 0.55],
    boden: ['#3a3d5e', '#1b1c33'], wand: ['#34365a', '#1b1b38', '#06060f'], kante: '#35e8ff', nebel: '#7a2a78', kulisse: ['#7b2f86', '#4a2170', '#2a1650'], bernstein: '#39f0ff', staub: '#8e93b8', wolken: 0.5, sterne: 0, mond: 0, fenster: ['#ffd27a', '#3fe9ff'] },
  schmiede: { himmel: ['#120607', '#5b1b12', '#ff8a34'], sonne: ['#ffd08a', 0.34, 0.05, 0.05], licht: '#ffc490', lichtS: 2.1, hemi: ['#ff8a5a', '#3a1c1c', 1.35], lichtR: [-0.5, 0.7, 0.5],
    boden: ['#6d4d44', '#2f2023'], wand: ['#5a342b', '#2c1517', '#120607'], kante: '#ff9a4a', nebel: '#a1482a', kulisse: ['#a04a2c', '#6b2c22', '#3a1819'], bernstein: '#ffd75a', staub: '#8a6a5c', wolken: 0.8, sterne: 0, mond: 0, fenster: ['#ffb14a', '#ff6a1f'] },
};
const MEDIUM = { sand: 0, fels: 1, wasser: 2, beton: 3, schlacke: 4 };

const RAUSCH = `
float hash(vec2 p){ p=fract(p*vec2(.1031,.11369)); p+=dot(p,p.yx+19.19); return fract((p.x+p.y)*p.x*7.31+p.y*3.7); }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15; }`;
const BODEN = `
uniform vec3 uW[3]; uniform vec4 uD[3]; uniform vec2 uB[8]; uniform vec3 uL[4]; uniform float uFlach;
float h0(float x){ return uW[0].x*sin(x*uW[0].y+uW[0].z)+uW[1].x*sin(x*uW[1].y+uW[1].z)+uW[2].x*sin(x*uW[2].y+uW[2].z); }
float buckel(float x,float z){ float h=0.; for(int i=0;i<8;i++){ float dx=x-uB[i].x; h+=uB[i].y*exp(-dx*dx*.16-z*z*.13); } 
  for(int i=0;i<4;i++){ float r=length(vec2(x-uL[i].x,z*1.05)); h+=uL[i].y*(exp(-(r-uL[i].z)*(r-uL[i].z)*1.1)-1.1*exp(-r*r*.5)); } return h; }
float hh(float x,float z){ float s=smoothstep(-3.,-26.,z); float d=0.; for(int i=0;i<3;i++) d+=uD[i].x*sin(x*uD[i].y+z*uD[i].z+uD[i].w); return h0(x)*(1.-s*.7)+d*s*uFlach+buckel(x,z); }`;

export class Welt {
  constructor(szene) { this.sz = szene; this.g = new T.Group(); szene.add(this.g); this.id = null; }
  leeren() { this.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && !o.material.bleibt) o.material.dispose(); }); this.g.clear(); this.kul = []; this.deko = []; }
  baue(rev, K) {
    this.leeren(); this.rev = rev; this.K = K; const S = this.S = STIL[rev.id], M = MEDIUM[rev.medium];
    this.u = { uW: { value: rev.wellen.map(() => new T.Vector3()) }, uD: { value: [new T.Vector4(), new T.Vector4(), new T.Vector4()] }, uB: { value: Array.from({ length: 8 }, () => new T.Vector2(-999, 0)) }, uL: { value: Array.from({ length: 4 }, () => new T.Vector3(-999, 0, 2)) }, uFlach: { value: rev.medium === 'beton' ? 0 : rev.medium === 'wasser' ? 0.4 : 1 },
      uOx: { value: 0 }, uZeit: { value: 0 }, uKopf: { value: new T.Vector3(0, 0, 0) }, uGlut: { value: new T.Color('#ffffff') }, uGlutS: { value: 0.4 } };
    this.sz.fog = new T.Fog(S.nebel, 90, 230);
    this.hemi = new T.HemisphereLight(S.hemi[0], S.hemi[1], S.hemi[2]); this.g.add(this.hemi);
    this.sonne = new T.DirectionalLight(S.licht, S.lichtS); this.sonne.castShadow = true; const sh = this.sonne.shadow; sh.mapSize.set(1024, 1024); sh.camera.left = -34; sh.camera.right = 40; sh.camera.top = 34; sh.camera.bottom = -30; sh.camera.near = 1; sh.camera.far = 140; sh.bias = -0.002; sh.normalBias = 0.05; this.g.add(this.sonne, this.sonne.target);
    this.himmel(S); this.boden(S, M); this.wand(S, M); this.kulissen(S, rev.id); this.dekor(rev.id); this.wetter(rev.id, S);
  }
  himmel(S) {
    const m = new T.ShaderMaterial({ depthTest: false, depthWrite: false, fog: false, uniforms: { a: { value: C(S.himmel[0]) }, b: { value: C(S.himmel[1]) }, c: { value: C(S.himmel[2]) }, s: { value: C(S.sonne[0]) }, sp: { value: new T.Vector3(S.sonne[1], S.sonne[2], S.sonne[3]) }, asp: { value: 1 }, hor: { value: 0.4 }, zeit: this.u.uZeit, ox: this.u.uOx, w: { value: S.wolken }, st: { value: S.sterne }, mo: { value: S.mond }, au: { value: S.aurora || 0 } },
      vertexShader: 'varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.9999,1.); }',
      fragmentShader: `precision highp float; varying vec2 vU; uniform vec3 a,b,c,s,sp; uniform float asp,hor,zeit,ox,w,st,mo,au; ${RAUSCH}
      void main(){ float y=clamp((vU.y-hor)/(1.-hor),0.,1.); vec3 k=mix(c,b,smoothstep(0.,.42,y)); k=mix(k,a,smoothstep(.3,1.,y));
        vec2 p=vec2(vU.x*asp,vU.y); vec2 q=p-vec2(sp.x*asp,hor+sp.y); float d=length(q);
        if(sp.z>0.){ k+=s*(exp(-d*5.5)*.42+exp(-d*18.)*.35); k=mix(k,s,smoothstep(sp.z+.003,sp.z-.003,d)); }
        if(mo>.5){ vec2 m=p-vec2(.74*asp,hor+.40); float r=length(m); float sch=smoothstep(.0,.045,length(m-vec2(-.02,.014))-.012); k=mix(k,mix(k,vec3(1.,.86,.78),.62*sch+.1),smoothstep(.052,.050,r)); vec2 n=p-vec2(.60*asp,hor+.47); k=mix(k,vec3(.95,.72,.66),.55*smoothstep(.016,.0145,length(n))); }
        if(st>0.){ vec2 g=floor(p*90.); float h=hash(g); float f=step(.985,h)*smoothstep(.5,.0,length(fract(p*90.)-.5)); k+=f*st*smoothstep(.3,.9,y)*(.6+.4*sin(zeit*2.+h*90.)); }
        if(au>0.){ float n=fbm(vec2(p.x*3.+zeit*.03,1.)); float bnd=y-.42-.18*sin(p.x*4.+n*4.+zeit*.08); float cur=exp(-bnd*bnd*26.)*(.45+.55*ns(vec2(p.x*46.+n*8.,zeit*.25))); k+=mix(vec3(.12,.95,.62),vec3(.35,.35,1.),clamp(bnd*3.+.4,0.,1.))*cur*.55; }
        float wo=fbm(vec2(p.x*2.6+ox*.0016+zeit*.004,p.y*13.)); k=mix(k,mix(b,c,.55),w*smoothstep(.5,.8,wo)*smoothstep(0.,.12,y)*(1.-y*.7));
        gl_FragColor=vec4(clamp(k,0.,1.),1.);\n#include <colorspace_fragment>
      }` });
    const q = new T.Mesh(new T.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = -100; this.g.add(q); this.hm = m;
  }
  boden(S, M) {
    const zs = [1.6, 0.8, 0, -0.8, -1.8, -3, -4.5, -6.5, -9, -12, -16, -21, -27, -34, -43, -54, -68, -86, -115], nx = 170, x0 = -62, dx = 1.25; this.raster = dx;
    const pos = [], idx = []; for (const z of zs) for (let i = 0; i <= nx; i++) pos.push(x0 + i * dx, 0, z);
    for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(pos.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(idx);
    const m = new T.MeshLambertMaterial({ color: 0xffffff });
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, this.u, { cH: { value: C(S.boden[0]) }, cD: { value: C(S.boden[1]) }, cK: { value: C(S.kante) } });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + BODEN + '\nvarying vec3 vP; varying float vN;')
        .replace('#include <beginnormal_vertex>', 'float e=.35; float H=hh(position.x,position.z); vec3 objectNormal=normalize(vec3(H-hh(position.x+e,position.z),e,H-hh(position.x,position.z+e)));')
        .replace('#include <begin_vertex>', 'vec3 transformed=vec3(position.x,H,position.z); vP=transformed; vN=objectNormal.x;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform vec3 cH,cD,cK; uniform float uOx,uZeit; uniform vec3 uL[4]; varying vec3 vP; varying float vN; ${RAUSCH}`)
        .replace('#include <color_fragment>', `vec2 q=vec2(vP.x+uOx,vP.z); float n=fbm(q*.16); vec3 k=mix(cH,cD,clamp(n*.75-.12+vN*.9,0.,1.));
          float nah=smoothstep(-40.,-4.,vP.z);
          ${M === 0 ? 'float ri=sin(q.x*3.1+sin(q.y*.7+n*6.)*1.6+q.y*1.1); k*=1.+.07*ri*nah;' : ''}
          ${M === 1 ? 'vec2 rz=q*.55; vec2 gz=abs(fract(rz+ns(q*.8)*.5)-.5); float ri=smoothstep(.05,.0,min(gz.x,gz.y)); k*=1.-.34*ri*nah; k=mix(k,vec3(.42,.62,.12),smoothstep(.66,.8,fbm(q*.09+40.))*.5);' : ''}
          ${M === 2 ? 'float ri=smoothstep(.035,.0,abs(ns(q*.22)-.5))*nah; k=mix(k,vec3(.35,.7,.86),ri*.75); k=mix(k,vec3(.55,.8,.92),smoothstep(.58,.75,n)*.5);' : ''}
          ${M === 3 ? 'k=mix(cD,cH,.35+.3*n); float bz=-vP.z; k=mix(k,vec3(1.,.82,.35),step(abs(bz-3.2),.09)*step(.45,fract(q.x*.16))); k=mix(k,vec3(.2,.95,1.),step(abs(bz-6.6),.07)); k=mix(k,vec3(1.,.25,.6),step(abs(bz-7.2),.05)); float pf=smoothstep(.55,.72,ns(q*vec2(.12,.5))); k=mix(k,mix(vec3(.5,.12,.5),vec3(.1,.5,.7),ns(q*.07)),pf*.5);' : ''}
          ${M === 4 ? 'vec2 pl=q/vec2(5.,3.2); vec2 fp=abs(fract(pl)-.5); float fu=smoothstep(.47,.5,max(fp.x,fp.y)); k*=1.-.45*fu*nah; k*=.85+.3*hash(floor(pl)); float gl=smoothstep(.62,.7,ns(q*.21)); k=mix(k,vec3(1.,.38,.06)*1.3,gl*fu);' : ''}
          for(int i=0;i<4;i++){ float r=length(vec2(vP.x-uL[i].x,vP.z)); k*=1.-.5*clamp(uL[i].y,0.,1.)*exp(-r*r*.35); }
          k=mix(k,cK,smoothstep(1.15,1.6,vP.z)*.55); diffuseColor.rgb=k;`);
    };
    this.bodenM = new T.Mesh(g, m); this.bodenM.receiveShadow = true; this.bodenM.frustumCulled = false; this.bodenM.renderOrder = -12; this.g.add(this.bodenM);
  }
  wand(S, M) {
    const nx = 220, x0 = -62, dx = 1, pos = [], idx = []; for (let i = 0; i <= nx; i++) { const x = x0 + i * dx; pos.push(x, 1, 1.6, x, 0, 1.6); if (i < nx) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    const m = new T.ShaderMaterial({ depthWrite: false, side: T.DoubleSide, uniforms: { ...this.u, a: { value: C(S.wand[0]) }, b: { value: C(S.wand[1]) }, c: { value: C(S.wand[2]) }, k: { value: C(S.kante) } },
      vertexShader: `${BODEN} varying vec2 vP; varying float vT,vE; void main(){ float H=hh(position.x,1.6); float y=mix(-70.,H,position.y); vP=vec2(position.x,y); vE=H-y; vT=h0(position.x)-y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,y,1.6,1.); }`,
      fragmentShader: `precision highp float; varying vec2 vP; varying float vT,vE; uniform vec3 a,b,c,k,uKopf; uniform vec3 uGlut; uniform float uOx,uZeit,uGlutS; ${RAUSCH}
      void main(){ vec2 q=vec2(vP.x+uOx,vP.y); float t=max(vT,0.); vec3 f=mix(a,b,smoothstep(0.,10.,t)); f=mix(f,c,smoothstep(8.,27.,t));
        ${M === 0 ? `float s=t+ns(vec2(q.x*.12,t*.3))*3.; float bnd=ns(vec2(q.x*.02,s*1.1)); f*=.84+.34*bnd; float l=smoothstep(.06,.0,abs(fract(s*.21)-.5)); f=mix(f,f*1.32,l*.6); f*=.95+.1*ns(q*3.1); vec2 sc=floor(q/vec2(3.4,2.6)); float hs=hash(sc+3.); vec2 sp=fract(q/vec2(3.4,2.6))-.5; sp+=vec2(hs-.5,fract(hs*7.)-.5)*.4; float st=smoothstep(.17,.13,length(sp*vec2(1.,1.3+hs))); f=mix(f,mix(f*.62,f*1.5,smoothstep(-.12,.16,sp.y)),st*step(.72,hs));` : ''}
        ${M === 1 ? `float s=t+ns(vec2(q.x*.2,t*.4))*2.4; f*=.78+.42*ns(vec2(q.x*.05,s*1.5)); vec2 sc=floor(q/2.3); float hs=hash(sc+9.); vec2 sp=fract(q/2.3)-.5+vec2(hs-.5,fract(hs*9.)-.5)*.35; float st=smoothstep(.02,-.02,max(abs(sp.x)*(.8+hs),abs(sp.y))-.2); f=mix(f,mix(f*.55,f*1.45,smoothstep(-.15,.15,sp.y)),st*step(.8,hs)); vec2 dc=floor(q/vec2(9.,6.)); float hd=hash(dc+21.); vec2 dp=fract(q/vec2(9.,6.))-.5; float fa=smoothstep(.03,.0,length(max(abs(dp*vec2(9.,6.))-vec2(.5,.8),0.))-.12); if(hd>.8&&t>2.5) f=mix(f,vec3(.45,.72,.12)*(.6+.4*step(.0,sin(dp.y*40.))),fa*.8); float ad=smoothstep(.03,.0,abs(ns(q*vec2(.16,.3)+3.)-.5))*smoothstep(4.,9.,t); f+=vec3(.25,.5,.05)*ad*.55;` : ''}
        ${M === 2 ? `float eis=smoothstep(1.7,1.4,vE+ns(q*.8)*.5); float ca=ns(vec2(q.x*.35-t*.22+uZeit*.12,uZeit*.18)); f+=vec3(.25,.55,.6)*ca*ca*exp(-t*.13)*.55; float wl=smoothstep(.1,.0,abs(fract(ns(q*.25+uZeit*.05)*3.)-.5)); f+=vec3(.1,.25,.3)*wl*exp(-t*.18)*.5; f=mix(f,vec3(.86,.96,1.)*(.8+.25*ns(q*1.6)),eis); vec2 bc=floor(q*vec2(1.,1.)+vec2(0.,-uZeit*.9)); float hb=hash(bc); vec2 bp=fract(q+vec2(0.,-uZeit*.9))-.5; f+=step(.965,hb)*smoothstep(.12,.08,length(bp))*.22;` : ''}
        ${M === 3 ? `vec2 pl=q/vec2(6.,2.4); pl.x+=.5*mod(floor(pl.y),2.); vec2 fp=abs(fract(pl)-.5); f*=.88+.2*hash(floor(pl)); f*=1.-.35*smoothstep(.46,.5,max(fp.x*1.02,fp.y)); float ka=smoothstep(.1,.04,abs(t-3.6-.3*sin(q.x*.4))); f=mix(f,vec3(.1,.9,1.),ka*(.5+.5*step(.3,fract(q.x*.11-uZeit*1.2)))); ka=smoothstep(.09,.04,abs(t-13.5-.4*sin(q.x*.3+1.))); f=mix(f,vec3(1.,.2,.6),ka*(.4+.6*step(.5,fract(q.x*.09+uZeit*.9)))); float tu=smoothstep(2.35,2.2,abs(t-8.)); vec3 tf=mix(vec3(.05,.05,.1),vec3(.16,.14,.26),smoothstep(1.,-2.2,t-8.)); tf+=vec3(1.,.8,.45)*exp(-abs(fract(q.x/9.)-.5)*22.)*smoothstep(-1.2,-2.2,t-8.)*1.2; tf=mix(tf,vec3(.35,.36,.5),step(1.75,t-8.)*step(.35,fract(q.x*.9))); f=mix(f,tf,tu); f=mix(f,vec3(.5,.5,.7),smoothstep(.14,.06,abs(abs(t-8.)-2.3)));` : ''}
        ${M === 4 ? `vec2 pl=q/vec2(4.6,3.1); vec2 fp=abs(fract(pl)-.5); float hp=hash(floor(pl)); f*=.8+.4*hp; f*=1.-.4*smoothstep(.45,.5,max(fp.x,fp.y)); float ro=smoothstep(.3,.24,length((fract(pl)-.5)*vec2(4.6,3.1))/3.); if(hp>.86) f=mix(f,vec3(.75,.42,.2)*(.7+.3*sin(atan(fract(pl.y)-.5,fract(pl.x)-.5)*9.+uZeit)),ro*.55); float ma=smoothstep(15.5,18.,t+ns(vec2(q.x*.3+uZeit*.2,uZeit*.15))*1.6); float fl=fbm(vec2(q.x*.18+uZeit*.12,q.y*.3-uZeit*.05)); f=mix(f,mix(vec3(.42,.05,.02),vec3(1.,.5,.1),smoothstep(.42,.8,fl)),ma); f+=vec3(1.,.35,.08)*exp(-abs(t-17.)*.32)*.42;` : ''}
        vec2 d=(vP-uKopf.xy); float li=exp(-dot(d,d)*.013); f*=.74+.62*li; f+=uGlut*exp(-dot(d,d)*.05)*uGlutS*uKopf.z;
        f=mix(f,k,smoothstep(.34,.0,vE)*.9);
        gl_FragColor=vec4(clamp(f,0.,1.),1.);\n#include <colorspace_fragment>
      }` });
    this.wandM = new T.Mesh(g, m); this.wandM.frustumCulled = false; this.wandM.renderOrder = -5; this.g.add(this.wandM);
  }
  kulissen(S, id) {
    const R = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77);
    const lagen = [[-125, 260, 0], [-190, 340, 1], [-290, 460, 2]]; // nah..fern
    lagen.forEach(([z, W, li], i) => {
      const P = [], win = []; const quad = (x, y, w, h, f = 0) => { P.push([x, y, w, h, f]); };
      const pos = [], fl = []; const tri = (a, b, c, f = 0) => { pos.push(...a, 0, ...b, 0, ...c, 0); fl.push(f, f, f); };
      const kasten = (x, y, w, h, f = 0) => { tri([x, y], [x + w, y], [x + w, y + h], f); tri([x, y], [x + w, y + h], [x, y + h], f); };
      const s = 1 + i * 0.55, N = 46, prof = []; const ph = R() * 9;
      const form = { glut: k => 5 + 6 * Math.sin(k * 6.283 * 2 + ph) + 3 * Math.sin(k * 6.283 * 5 + ph * 2) + (i > 0 ? 7 * Math.max(0, Math.sin(k * 6.283 * 3 + ph * 3)) ** 3 : 0), oed: k => 4 + 3 * Math.sin(k * 6.283 * 3 + ph) + 2 * Math.sin(k * 6.283 * 7), eis: k => 4 + 13 * Math.abs(Math.sin(k * 6.283 * 2 + ph)) * Math.abs(Math.sin(k * 6.283 * 4.5 + ph * 2)) + (i > 1 ? 9 : 0), neon: () => 3, schmiede: k => 5 + 3 * Math.sin(k * 6.283 * 3 + ph) }[id];
      for (let j = 0; j <= N; j++) { const k = j / N; prof.push([k * W, form(k) * s * (id === 'eis' ? 1 + 0.35 * (R() - 0.5) : 1)]); } prof[N][1] = prof[0][1];
      for (let j = 0; j < N; j++) { const a = prof[j], b = prof[j + 1]; tri([a[0], -40], [b[0], -40], b); tri([a[0], -40], b, a); }
      if (id === 'glut') for (let j = 0; j < 7; j++) { const x = R() * W, h = (9 + R() * 16) * s, w = (7 + R() * 13) * s; tri([x - w * 0.62, -5], [x - w * 0.4, h * 0.9], [x + w * 0.45, h]); tri([x - w * 0.62, -5], [x + w * 0.45, h], [x + w * 0.7, -5]); if (R() < 0.4) kasten(x + w * 0.1, h * 0.9, 0.7 * s, h * 0.35); }
      if (id === 'oed') for (let j = 0; j < 17; j++) { const x = R() * W, h = (12 + R() * 26) * s, w = (5 + R() * 7) * s; let y = -4; for (let e = 0; e < 3; e++) { const he = h / 3 * (0.7 + R() * 0.5); kasten(x + (R() - 0.5), y, w * (1 - e * 0.12), he); y += he; } tri([x, y], [x + w * 0.35, y + R() * 7 * s], [x + w * 0.5, y]); tri([x + w * 0.5, y], [x + w * 0.8, y + R() * 5 * s], [x + w * 0.85, y]); if (R() < 0.3) kasten(x + w * 0.4, y, 0.35 * s, 7 * s); }
      if (id === 'eis' && i < 2) for (let j = 0; j < 4; j++) { const x = R() * W, h = 13 * s; kasten(x, 0, 2 * s, h); tri([x - s, h], [x + 3 * s, h], [x + s, h + 3 * s]); kasten(x + 3 * s, 0, 9 * s, 5 * s); kasten(x + 5 * s, 0, 0.9 * s, 11 * s); kasten(x + 9 * s, 0, 0.9 * s, 9 * s); }
      if (id === 'neon') for (let j = 0; j < 26 + i * 6; j++) { const x = R() * W, h = (18 + R() ** 2 * (62 + i * 18)) * s * 0.9, w = (7 + R() * 9) * s * 0.8; kasten(x, -6, w, h, 1); if (R() < 0.5) kasten(x + w * 0.2, h - 6, w * 0.55, h * 0.16, 1); if (R() < 0.4) kasten(x + w * 0.45, h - 6, 0.4 * s, h * 0.3); }
      if (id === 'schmiede') for (let j = 0; j < 15; j++) { const x = R() * W, h = (16 + R() * 34) * s, w = (5 + R() * 6) * s; if (R() < 0.55) { kasten(x, -5, w, h, 1); tri([x - w * 0.1, h - 5], [x + w * 1.1, h - 5], [x + w / 2, h + h * 0.42]); kasten(x - w * 0.5, -5, w * 0.5, h * 0.6, 1); tri([x - w * 0.55, h * 0.6 - 5], [x, h * 0.6 - 5], [x - w * 0.27, h * 0.95]); } else { tri([x, -5], [x + w * 0.5, -5], [x + w * 0.42, h]); tri([x, -5], [x + w * 0.42, h], [x + w * 0.08, h]); kasten(x + w * 0.02, h, w * 0.46, 1.2 * s); } }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('fl', new T.Float32BufferAttribute(fl, 1));
      const m = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { f: { value: C(S.kulisse[2 - i]) }, n: { value: C(S.nebel) }, w1: { value: C(S.fenster?.[0] || '#000') }, w2: { value: C(S.fenster?.[1] || '#000') }, an: { value: S.fenster ? 1 - i * 0.24 : 0 }, sk: { value: s } },
        vertexShader: 'attribute float fl; varying float vF; varying vec2 vP; void main(){ vF=fl; vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: `precision highp float; varying float vF; varying vec2 vP; uniform vec3 f,n,w1,w2; uniform float an,sk; ${RAUSCH}
          void main(){ vec3 k=mix(n,f,clamp(.25+vP.y/(26.*sk),0.,1.)); if(an>0.&&vF>.5){ vec2 g=vP/(vec2(1.5,1.9)*sk); vec2 i=floor(g),q=fract(g); float h=hash(i); float o=step(.2,q.x)*step(q.x,.8)*step(.3,q.y)*step(q.y,.75); k=mix(k,mix(w1,w2,step(.62,hash(floor(i*.25)))),o*step(.68,h)*an*(.5+.5*h)); } gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>
          }` });
      for (let c = 0; c < 3; c++) { const q = new T.Mesh(g, m); q.position.z = z; q.position.y = -3 + (i === 2 ? -4 : 0); q.frustumCulled = false; q.renderOrder = -50 + (2 - i); this.g.add(q); this.kul.push({ q, W, c }); }
    });
  }
  dekor(id) {
    const plan = bau.dekor(id); this.dk = null; const p = new T.Object3D();
    this.deko = plan.map(d => { const m = new T.InstancedMesh(d.geo, bau.mat, 46); m.castShadow = d.schatten !== false; m.receiveShadow = true; m.frustumCulled = false; m.renderOrder = -10; m.count = 0; this.g.add(m); return { ...d, m }; }); this.tmp = p;
  }
  stelleDekor(cx) {
    const c0 = Math.floor((cx - 60) / 16), c1 = c0 + 13; if (this.dk === c0) return; this.dk = c0;
    this.deko.forEach((d, di) => { let n = 0; for (let c = c0; c <= c1; c++) { let s = ((c * 73856093) ^ (di * 19349663 + 77)) >>> 0; const r = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; r(); r();
        const an = Math.floor(d.dichte + r()); for (let i = 0; i < an && n < 46; i++) { const x = c * 16 + r() * 16, z = d.z[0] + (d.z[1] - d.z[0]) * r(), sk = d.s[0] + (d.s[1] - d.s[0]) * r(); this.tmp.position.set(x, this.hoeheZ(x, z) - (d.tief || 0.2) * sk, z); this.tmp.rotation.set(0, d.dreh === 0 ? (r() - 0.5) * 0.15 : r() * 6.28, d.kipp ? (r() - 0.5) * d.kipp : 0); this.tmp.scale.set(sk, sk * (d.hs ? d.hs[0] + (d.hs[1] - d.hs[0]) * r() : 1), sk); this.tmp.updateMatrix(); d.m.setMatrixAt(n++, this.tmp.matrix); } }
      d.m.count = n; d.m.instanceMatrix.needsUpdate = true; });
  }
  hoeheZ(x, z) { const K = this.K; let y = 0; for (const [A, f, p] of this.rev.wellen) y += A / K * Math.sin(x * K * f + p); let s = Math.min(1, Math.max(0, (-3 - z) / 23)); s = s * s * (3 - 2 * s); let d = 0; for (const [A, fx, fz, p] of DUENEN) d += A * Math.sin(x * fx + z * fz + p); return y * (1 - s * 0.7) + d * s * this.u.uFlach.value; }
  wetter(id, S) {
    const n = { glut: 90, oed: 90, eis: 320, neon: 380, schmiede: 200 }[id], p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { p[i * 3] = Math.random() * 90; p[i * 3 + 1] = Math.random() * 60; p[i * 3 + 2] = -28 + Math.random() * 34; s[i] = Math.random(); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('s', new T.BufferAttribute(s, 1));
    const A = { glut: [2, 0.25, 0.5], oed: [3, 0.3, 0.45], eis: [-2.5, -4.5, 0.85], neon: [-5, -44, 0.35], schmiede: [1.5, 3.2, 0.95] }[id];
    const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: id === 'schmiede' ? T.AdditiveBlending : T.NormalBlending, uniforms: { zeit: this.u.uZeit, mx: { value: 0 }, my: { value: 0 }, v: { value: new T.Vector2(A[0], A[1]) }, al: { value: A[2] }, f: { value: C(id === 'schmiede' ? '#ff9a3a' : id === 'neon' ? '#bcd0ff' : S.staub) }, px: { value: 8 } },
      vertexShader: `attribute float s; uniform float zeit,mx,my,px; uniform vec2 v; varying float vS; void main(){ vS=s; vec3 p=position; p.x=mod(p.x+v.x*zeit*(.6+s)-mx,90.)-38.; p.y=mod(p.y+v.y*zeit*(.7+s*.6)+sin(zeit*(.5+s)+s*40.)*.8-my,60.)-26.;${id === 'neon' || id === 'glut' || id === 'oed' ? ' if(p.y+my<.4) p.z=9999.;' : ''} vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=px*(.5+s)*60./max(1.,-q.z); }`,
      fragmentShader: `precision mediump float; varying float vS; uniform vec3 f; uniform float al; void main(){ vec2 p=gl_PointCoord-.5; ${id === 'neon' ? 'float a=smoothstep(.06,.0,abs(p.x+p.y*.06))*smoothstep(.5,.2,abs(p.y));' : 'float a=smoothstep(.5,.1,length(p));'} gl_FragColor=vec4(f,a*al*(.35+.65*vS));\n#include <colorspace_fragment>
      }` });
    this.wM = m; this.wP = new T.Points(g, m); this.wP.frustumCulled = false; this.wP.renderOrder = 20; this.g.add(this.wP); m.uniforms.px.value = { glut: 3, oed: 3, eis: 6, neon: 34, schmiede: 5 }[id]; this.wetterId = id;
  }
  // je Bild
  folge(cx, cy, J, zeit, kam) {
    const K = this.K, r = this.raster, ox = Math.round(cx / r) * r, u = this.u, W = this.rev.wellen; u.uOx.value = ox; u.uZeit.value = zeit; const P = 6.283185307;
    W.forEach(([A, f, p], i) => u.uW.value[i].set(A / K, f * K, (ox * K * f + p) % P)); DUENEN.forEach(([A, fx, fz, p], i) => u.uD.value[i].set(A, fx, fz, (ox * fx + p) % P));
    this.bodenM.position.x = ox; this.wandM.position.x = ox;
    if (J) {
      const z = J.z; for (let i = 0; i < 8; i++) { const g = J.glieder[i * 2]; if (g) { const t = J.h(g.x) - g.y, a = t > 0 ? Math.max(0, 1 - Math.max(0, t - 1) / 6) * (1 - i * 0.1) : 0; u.uB.value[i].set(g.x - ox, a * (J.rev.medium === 'beton' ? 0.5 : 0.95)); } else u.uB.value[i].set(-999, 0); }
      u.uKopf.value.set(z.x - ox, z.y, z.y < J.h(z.x) ? 1 : 0.25);
    }
    for (const k of this.kul) { const b = Math.floor((cx - k.W * 0.6 + k.q.position.z * 0.6) / k.W); k.q.position.x = (b + k.c) * k.W; }
    this.stelleDekor(cx); this.sonne.target.position.set(cx + 4, cy * 0.3, 0); const L = this.S.lichtR; this.sonne.position.set(cx + 4 + L[0] * 60, cy * 0.3 + L[1] * 60, L[2] * 60);
    this.wP.position.set(cx, cy * 0.5, 0); this.wM.uniforms.mx.value = cx % 9000; this.wM.uniforms.my.value = cy * 0.5;
  }
  loch(x, amp) { this.li = ((this.li || 0) + 1) % 4; this.loecher ||= []; this.loecher[this.li] = { x, a: amp }; }
  loecherSchritt(dt) { if (this.loecher) for (let i = 0; i < 4; i++) { const l = this.loecher[i]; if (!l) continue; l.a *= Math.exp(-dt * 0.55); this.u.uL.value[i].set(l.x - this.u.uOx.value, l.a, 2.1); } }
  reset() { this.loecher = []; for (const l of this.u.uL.value) l.set(-999, 0, 2); }
}
const DUENEN = [[1.9, 0.045, 0.07, 0.4], [1.1, 0.09, -0.12, 2.1], [0.5, 0.21, 0.17, 1.2]];
