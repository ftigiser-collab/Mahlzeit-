// GEWIMMEL – Kamera-Nachbearbeitung: Leuchten, Makro-Unschärfe an den Rändern, Lichtbahnen, Farbstimmung
import { T, KOPF } from './formen.js?v31';
const VS = `${KOPF} varying vec2 u; void main(){ u=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
const mat = (fs, un) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: `${KOPF} varying vec2 u; ${fs}`, uniforms: un, depthTest: false, depthWrite: false });
export class Optik {
  constructor(r) {
    this.r = r; const gl = r.getContext(); this.geht = !!(gl.getExtension('EXT_color_buffer_half_float') || gl.getExtension('EXT_color_buffer_float'));
    this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); this.q = new T.Mesh(g); this.q.frustumCulled = false; this.s = new T.Scene(); this.s.add(this.q); this.an = false; this.b = [];
    this.klein = mat(`uniform sampler2D a; uniform vec2 px; uniform float ab; void main(){ vec3 c=texture2D(a,u+px*vec2(-1.,-1.)).rgb+texture2D(a,u+px*vec2(1.,-1.)).rgb+texture2D(a,u+px*vec2(-1.,1.)).rgb+texture2D(a,u+px*vec2(1.,1.)).rgb; c=min(c*.25,vec3(6.)); if(ab>0.){ float h=max(c.r,max(c.g,c.b)); c*=smoothstep(ab,ab+.7,h); } gl_FragColor=vec4(c,1.); }`, { a: { value: null }, px: { value: new T.Vector2() }, ab: { value: 0 } });
    this.weich = mat(`uniform sampler2D a; uniform vec2 px; void main(){ vec3 c=texture2D(a,u).rgb*.227; c+=(texture2D(a,u+px*1.385).rgb+texture2D(a,u-px*1.385).rgb)*.316; c+=(texture2D(a,u+px*3.231).rgb+texture2D(a,u-px*3.231).rgb)*.0703; gl_FragColor=vec4(c,1.); }`, { a: { value: null }, px: { value: new T.Vector2() } });
    this.ende = mat(`uniform sampler2D a,b1,b2,mk; uniform float zeit,strahl,bl,hf,schock,satt; uniform vec3 licht,ton; uniform vec2 schieb;
float ra(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
void main(){ vec2 q=u-.5; vec3 c=texture2D(a,u).rgb; if(schock>.01){ vec2 d=q*schock*.018; c.r=texture2D(a,u+d).r; c.b=texture2D(a,u-d).b; }
  float un=max(smoothstep(.20,.0,u.y)*.9,smoothstep(.80,1.,u.y)); un*=hf; vec3 m=texture2D(mk,u).rgb; c=mix(c,m,clamp(un,0.,.8));
  c+=(texture2D(b1,u).rgb*.55+texture2D(b2,u).rgb*.75)*bl;
  if(strahl>.001){ float x=u.x*1.6+u.y*.55+schieb.x; float s=sin(x*9.+zeit*.23)*sin(x*17.-zeit*.31+1.)+.55*sin(x*31.+zeit*.17); s=smoothstep(.25,1.35,s); c+=licht*s*strahl*smoothstep(.05,1.,u.y); }
  float v=1.-dot(q,q)*.62; c*=v; float g=dot(c,vec3(.25,.62,.13)); c=mix(vec3(g),c,satt); c=mix(c,c*ton,.6); c=pow(max(c,0.)*1.06,vec3(1.10)); c=c*(1.+c*.10)/(1.+c*.16);
  gl_FragColor=vec4(max(c,0.),1.);
#include <colorspace_fragment>
  gl_FragColor.rgb+=(ra(gl_FragCoord.xy+fract(zeit)*61.)-.5)*.014; }`, { a: { value: null }, b1: { value: null }, b2: { value: null }, mk: { value: null }, zeit: { value: 0 }, strahl: { value: 0 }, bl: { value: 0.5 }, hf: { value: 1 }, satt: { value: 1.1 }, schock: { value: 0 }, licht: { value: new T.Color('#fff') }, ton: { value: new T.Color('#fff') }, schieb: { value: new T.Vector2() } });
  }
  // Einmal ausprobieren, ob das Gerät den Weg über den Zwischenspeicher wirklich beherrscht. Sonst zeichnet das Spiel direkt.
  probe() {
    if (this.geprobt || !this.geht) return; this.geprobt = 1; const r = this.r, cc = r.getClearColor(new T.Color()), ca = r.getClearAlpha(), o = { minFilter: T.LinearFilter, magFilter: T.LinearFilter }; const a = new T.WebGLRenderTarget(16, 16, { ...o, type: T.HalfFloatType, samples: 4, depthBuffer: true, stencilBuffer: true }), b = new T.WebGLRenderTarget(16, 16, { ...o, depthBuffer: false });
    try { r.setClearColor(new T.Color(0.5, 0.25, 0.75), 1); r.setRenderTarget(a); r.clear(); r.render(new T.Scene(), this.cam); const K = this.klein.uniforms; K.a.value = a.texture; K.px.value.set(0.03, 0.03); K.ab.value = 0; this.zug(this.klein, b); const D = new Uint8Array(4); r.readRenderTargetPixels(b, 8, 8, 1, 1, D); if (!(Math.abs(D[0] - 128) < 14 && Math.abs(D[1] - 64) < 14 && Math.abs(D[2] - 191) < 14)) this.geht = false; this.wert = [...D]; } catch (e) { this.geht = false; }
    r.setRenderTarget(null); r.setClearColor(cc, ca); a.dispose(); b.dispose();
  }
  groesse(w, h, dpr, stufe) { // stufe 0 schön … 3 aus
    this.probe(); this.stufe = stufe; const an = this.geht && stufe < 3; for (const b of this.b) b.dispose(); this.b = []; this.an = an; if (!an) return; const W = Math.max(8, Math.round(w * dpr)), H = Math.max(8, Math.round(h * dpr)), o = { type: T.HalfFloatType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, stencilBuffer: false }; const n = (k, z = {}) => { const t = new T.WebGLRenderTarget(Math.max(4, W / k | 0), Math.max(4, H / k | 0), { ...o, ...z }); this.b.push(t); return t; };
    this.voll = n(1, { depthBuffer: true, stencilBuffer: true, samples: stufe < 2 ? 4 : 0 }); this.h1 = n(2); this.m1 = n(4); this.m2 = n(4); this.l1 = n(4); this.l1b = n(4); this.l2 = n(12); this.l2b = n(12);
  }
  zug(m, ziel) { this.q.material = m; this.r.setRenderTarget(ziel); this.r.render(this.s, this.cam); }
  bild(szene, cam, o = {}) {
    const r = this.r; if (!this.an) { r.setRenderTarget(null); r.render(szene, cam); return; }
    r.setRenderTarget(this.voll); r.render(szene, cam); const ak = r.autoClear; r.autoClear = false; const K = this.klein.uniforms, B = this.weich.uniforms; const kl = (von, nach, ab = 0) => { K.a.value = von.texture; K.px.value.set(0.5 / nach.width, 0.5 / nach.height); K.ab.value = ab; this.zug(this.klein, nach); }, we = (x, y, q = 1) => { B.a.value = x.texture; B.px.value.set(q / x.width, 0); this.zug(this.weich, y); B.a.value = y.texture; B.px.value.set(0, q / x.height); this.zug(this.weich, x); };
    kl(this.voll, this.h1); kl(this.h1, this.m1); we(this.m1, this.m2, 0.8); kl(this.h1, this.l1, 0.82); we(this.l1, this.l1b); kl(this.l1, this.l2); we(this.l2, this.l2b, 1.2);
    const E = this.ende.uniforms; E.a.value = this.voll.texture; E.b1.value = this.l1.texture; E.b2.value = this.l2.texture; E.mk.value = this.m1.texture; E.zeit.value = o.zeit || 0; E.strahl.value = o.strahl || 0; E.bl.value = o.bl ?? 0.6; E.hf.value = o.makro ?? 1; E.schock.value = o.schock || 0; E.satt.value = o.satt ?? 1.1; if (o.licht) E.licht.value.copy(o.licht); if (o.ton) E.ton.value.copy(o.ton); if (o.schieb) E.schieb.value.set(...o.schieb); this.zug(this.ende, null); r.autoClear = ak;
  }
}
