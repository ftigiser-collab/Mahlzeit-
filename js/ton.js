// MAHLZEIT – Klang. Aufgenommene Geräusche und Musik aus ton/ (CC0, siehe QUELLEN.md).
// Bis alles geladen ist oder falls das Laden scheitert, springt eine kleine Synthese ein.
const STUECK = { glut: 36.9231, oed: 41.7391, eis: 39.1304, neon: 34.2857, schmiede: 34.2857, bau: 45 };
const REV = ['glut', 'oed', 'eis', 'neon', 'schmiede'], RAND = 0.15;
const BODEN = { sand: ['sandauf', 'sandein'], fels: ['stein', 'sandein'], wasser: ['wasser', 'wasser'], beton: ['stein', 'stein'], schlacke: ['stein', 'sandein'] };
const STREU = { glut: [], oed: ['kraehe'], eis: ['moewe', 'moewe', 'wolf'], neon: ['hupe', 'hupe2', 'hupe'], schmiede: ['glocke'] };
const BOSSRUF = ['pfeife', 'sirene', 'horn', 'alarm', 'glocke'];
const laut = v => v === true ? 1 : v === false || v == null ? 0 : v;

export class Ton {
  constructor(st) { this.st = st; this.zuletzt = {}; this.stimmen = 0; this.puffer = {}; this.musik = {}; this.k = 0; this.b = 0; this.streuT = 6; this.herzT = 0; this.schleifen = {};
    try { this.roh = fetch('ton/klaenge.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).catch(() => null); this.plan = fetch('ton/klaenge.json').then(r => r.json()).catch(() => null); } catch (e) { this.roh = this.plan = Promise.resolve(null); } }
  start() {
    if (this.x) { if (this.x.state !== 'running') this.x.resume?.().catch(() => {}); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { this.x = new A({ latencyHint: 'interactive' }); } catch (e) { return; }
    const x = this.x, c = x.createDynamicsCompressor(); c.threshold.value = -12; c.ratio.value = 4; c.attack.value = 0.004; c.release.value = 0.18; const gr = x.createDynamicsCompressor(); gr.threshold.value = -4; gr.knee.value = 0; gr.ratio.value = 20; gr.attack.value = 0.001; gr.release.value = 0.08; c.connect(gr); const ab = x.createGain(); ab.gain.value = 0.78; gr.connect(ab); ab.connect(x.destination);
    this.aus = x.createGain(); this.aus.gain.value = 0.95; this.aus.connect(c); this.fx = x.createGain(); this.fx.connect(this.aus); this.duck = x.createGain(); this.duck.connect(this.aus); this.mus = x.createGain(); this.mus.connect(this.duck); this.pegel(); x.resume?.().catch(() => {});
    const n = this.rau = x.createBuffer(1, x.sampleRate, x.sampleRate), d = n.getChannelData(0); let s = 1; for (let i = 0; i < d.length; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741824 - 1; }
    Promise.all([this.roh, this.plan]).then(async ([r, p]) => { if (!r || !p) return; const b = await x.decodeAudioData(r), q = b.getChannelData(0); let i = 0; while (i < q.length && Math.abs(q[i]) < 0.3) i++; this.versatz = i / b.sampleRate - 0.3; if (Math.abs(this.versatz) > 0.2) this.versatz = 0; this.sprite = b; this.idx = p; this.zahl = {}; for (const k in p) { const m = k.match(/^(.*?)(\d)$/); if (m && p[m[1] + '0']) this.zahl[m[1]] = Math.max(this.zahl[m[1]] || 0, +m[2] + 1); } }).catch(() => {});
    if (this.wunsch) this.stueck(this.wunsch);
  }
  pegel() { if (!this.x) return; this.fx.gain.value = laut(this.st.ton) * 0.86; this.mus.gain.value = laut(this.st.musik) * 1.05; }
  // ---------- Aufnahmen ----------
  sp(n, o = {}) {
    if (!this.x || !laut(this.st.ton)) return false; if (!this.sprite) return false; const t = this.x.currentTime; if (t - (this.zuletzt[n] ?? -9) < (o.min ?? 0.035) || this.stimmen > 26) return true; this.zuletzt[n] = t;
    let k = n; if (this.zahl[n]) { let i = Math.random() * this.zahl[n] | 0; if (this.zahl[n] > 1 && i === this['v_' + n]) i = (i + 1) % this.zahl[n]; this['v_' + n] = i; k = n + i; } const e = this.idx[k]; if (!e) return false;
    const x = this.x, q = x.createBufferSource(), g = x.createGain(); q.buffer = this.sprite; q.playbackRate.value = (o.r || 1) * (1 + (Math.random() - 0.5) * (o.streu ?? 0.09)); g.gain.value = o.g ?? 1; let aus = g; if (o.pan && x.createStereoPanner) { const p = x.createStereoPanner(); p.pan.value = Math.max(-0.8, Math.min(0.8, o.pan)); g.connect(p); aus = p; } q.connect(g); aus.connect(this.fx); this.stimmen++; q.onended = () => { this.stimmen--; }; q.start(t + (o.t || 0), e[0] + this.versatz, e[1]); return true;
  }
  schleife(n, g, r = 1) { // Rotor, Flügelschlag: läuft, solange jemand Lautstärke schickt
    if (!this.sprite || !laut(this.st.ton)) return; let s = this.schleifen[n]; const x = this.x; if (!s) { if (g < 0.02) return; const e = this.idx[n], q = x.createBufferSource(), a = x.createGain(); q.buffer = this.sprite; q.loop = true; q.loopStart = e[0] + this.versatz + 0.12; q.loopEnd = e[0] + this.versatz + e[1] - 0.32; a.gain.value = 0; q.connect(a); a.connect(this.fx); q.start(0, q.loopStart); s = this.schleifen[n] = { q, a }; } s.a.gain.setTargetAtTime(g, x.currentTime, 0.12); s.q.playbackRate.setTargetAtTime(r, x.currentTime, 0.2); if (g < 0.02) { s.leer = (s.leer || 0) + 1; if (s.leer > 120) { s.q.stop(); delete this.schleifen[n]; } } else s.leer = 0;
  }
  still() { for (const n in this.schleifen) { this.schleifen[n].a.gain.setTargetAtTime(0, this.x.currentTime, 0.1); const q = this.schleifen[n].q; setTimeout(() => { try { q.stop(); } catch (e) {} }, 500); } this.schleifen = {}; }
  ducke(tiefe = 0.4, dauer = 1.2) { if (!this.x) return; const g = this.duck.gain, t = this.x.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(tiefe, t, 0.03); g.setTargetAtTime(1, t + dauer, 0.5); }
  // ---------- Musik: je Revier drei Spuren im Gleichlauf (Ruhe, Trieb, Endgegner) ----------
  stueck(n) {
    this.wunsch = n; if (!this.x || this.jetzt === n) return; const x = this.x, alt = this.musik[this.jetzt]; if (alt) { for (const s of alt.sp) { s.g.gain.cancelScheduledValues(x.currentTime); s.g.gain.setTargetAtTime(0, x.currentTime, 0.45); } const a = alt; setTimeout(() => a.sp.forEach(s => { try { s.q.stop(); } catch (e) {} }), 2600); delete this.musik[this.jetzt]; } this.jetzt = n; if (!n) return;
    const namen = n === 'bau' ? ['bau'] : ['a', 'b', 'c'].map(k => n + k); Promise.all(namen.map(k => this.hole(k))).then(bs => { if (this.jetzt !== n || bs.some(b => !b) || this.musik[n]) return; const t = x.currentTime + 0.06, L = STUECK[n]; this.musik[n] = { sp: bs.map(b => { const q = x.createBufferSource(), g = x.createGain(); q.buffer = b; q.loop = true; q.loopStart = RAND; q.loopEnd = RAND + L; g.gain.value = 0; q.connect(g); g.connect(this.mus); q.start(t, RAND); return { q, g }; }) }; this.mische(1); });
  }
  hole(k) { return this.puffer[k] ||= fetch('ton/' + k + '.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(a => this.x.decodeAudioData(a)).catch(() => { delete this.puffer[k]; return null; }); }
  vergiss(n) { for (const k in this.puffer) if (k !== 'bau' && k !== 'gesang' && !k.startsWith(n)) delete this.puffer[k]; }
  mische(schnell) { const m = this.musik[this.jetzt]; if (!m || !this.x) return; const t = this.x.currentTime, z = schnell ? 0.5 : 0.7, k = this.k, b = this.b, w = m.sp.length === 1 ? [1.25] : [1 - 0.35 * Math.max(k, b), Math.min(1, Math.max(0, (k - 0.12) * 1.5)) * (1 - 0.25 * b), b]; m.sp.forEach((s, i) => s.g.gain.setTargetAtTime(w[i], t, z)); }
  lage(w, k = 0, boss = 0) { const n = w < 0 ? 'bau' : REV[w]; if (n !== this.jetzt) { this.k = k; this.b = boss; if (w >= 0) this.vergiss(n); this.stueck(n); } if (Math.abs(k - this.k) > 0.04 || boss !== this.b) { this.k = k; this.b = boss; this.mische(); } }
  gesang() { this.hole('gesang').then(b => { if (!b || !this.x || !laut(this.st.musik)) return; const q = this.x.createBufferSource(); q.buffer = b; q.connect(this.mus); this.ducke(1, 0); const m = this.musik[this.jetzt]; m?.sp.forEach(s => { s.g.gain.setTargetAtTime(0.0, this.x.currentTime, 0.4); s.g.gain.setTargetAtTime(1, this.x.currentTime + 17, 1.5); }); q.start(); this.ges = q; }); }
  gesangAus() { try { this.ges?.stop(); } catch (e) {} this.ges = null; this.mische(); }
  // ---------- Synthese (Ersatz und kleine Töne) ----------
  o(typ, f0, f1, d, g, t = 0) { if (!this.x || !laut(this.st.ton)) return; const x = this.x, T = x.currentTime + t, o = x.createOscillator(), a = x.createGain(); o.type = typ; o.frequency.setValueAtTime(Math.max(20, f0), T); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), T + d); a.gain.setValueAtTime(0.0001, T); a.gain.exponentialRampToValueAtTime(g, T + 0.008); a.gain.exponentialRampToValueAtTime(0.0001, T + d); o.connect(a); a.connect(this.fx); o.start(T); o.stop(T + d + 0.02); }
  r(f0, f1, q, d, g, t = 0) { if (!this.x || !laut(this.st.ton)) return; const x = this.x, T = x.currentTime + t, b = x.createBufferSource(), f = x.createBiquadFilter(), a = x.createGain(); b.buffer = this.rau; b.loop = true; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, T); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), T + d); a.gain.setValueAtTime(0.0001, T); a.gain.exponentialRampToValueAtTime(g, T + 0.01); a.gain.exponentialRampToValueAtTime(0.0001, T + d); b.connect(f); f.connect(a); a.connect(this.fx); b.start(T, Math.random() * 0.5); b.stop(T + d + 0.02); }
  klick() { this.sp('klick', { g: 0.9 }) || this.o('triangle', 420, 300, 0.07, 0.2); } nein() { this.sp('nein') || this.o('square', 150, 110, 0.13, 0.1); }
  kauf() { this.sp('wachsen') || [220, 330, 440].forEach((f, i) => this.o('triangle', f, f, 0.35, 0.2, i * 0.07)); } graben() { this.sp('graben') || this.kauf(); } ernte() { this.sp('ernte') || this.kauf(); }
  papier() { this.sp(Math.random() < 0.5 ? 'papier' : 'papier2'); } stempel() { this.sp('stempel') || this.o('sine', 120, 50, 0.16, 0.5); } tippen() { this.sp('tippen'); } zweimal() { this.sp('zweimal', { streu: 0 }); }
  zaehl(i) { this.o('triangle', 500 + i * 22, 520 + i * 22, 0.05, 0.07); }
  bern() { const J = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22], n = performance.now(); this.bn = n - (this.bt || 0) < 600 ? Math.min(J.length - 1, (this.bn ?? -1) + 1) : 0; this.bt = n; const r = 2 ** ((J[this.bn] - 5) / 12); this.sp('glas', { r, streu: 0, g: 0.8, min: 0.02 }) || this.o('sine', 587 * r, 587 * r, 0.16, 0.12); }
  ev(e, J) {
    if (!this.x || !laut(this.st.ton)) return; const pan = e.x !== undefined && J?.z ? (e.x - J.z.x) / 26 : 0, S = (n, o = {}) => this.sp(n, { pan, ...o }), med = J?.rev?.medium || 'sand', k = J?.kette || 0;
    if (!this.sprite) { if (e.t === 'friss') this.o('triangle', 180, 90, 0.12, 0.2); if (e.t === 'knall' || e.t === 'teil' || e.t === 'bossTot') this.r(700, 60, 0.7, 0.5, 0.5); if (e.t === 'auf' || e.t === 'ein') this.r(500, 200, 0.9, 0.3, 0.25); if (e.t === 'schaden') this.o('sawtooth', 220, 60, 0.3, 0.3); return; }
    switch (e.t) {
      case 'friss': if (e.typ === 'bernstein') return this.bern(); if (e.art === 'fuss') S('happs', { g: 0.85, r: 1 + Math.min(k, 30) * 0.006 }); else { S('biss', { g: 0.9, r: 1.08 - Math.min(0.25, e.r * 0.08) }); if (['jaeger', 'flug', 'turm', 'kapsel', 'schild'].includes(e.art)) S('knall', { g: 0.4 }); if (e.art === 'fass') S('platsch'); if (e.art === 'stampfer') S('glocke', { g: 0.3, r: 1.8 }); } if (e.gold) S('gold'); break;
      case 'auf': S(BODEN[med][0], { g: Math.min(1, 0.35 + (e.v - 12) * 0.05), r: 1.05 }); if (med === 'wasser') S('eis', { g: 0.5 }); break;
      case 'ein': S(BODEN[med][1], { g: Math.min(1, 0.3 + e.hoch * 0.05), r: 0.95 }); if (J.o.schwanz >= 2 && e.hoch > 1.5) S('keule', { g: 0.75 }); if (e.guete === 0) S('schaden', { g: 0.35, r: 1.3 }); if (e.guete === 2 && e.hoch > 5) this.sp('glas', { r: 1.5, g: 0.6, streu: 0, min: 0 }); break;
      case 'eis': S('eis'); break; case 'schaden': S('schaden'); break; case 'hart': S('hart'); break; case 'knack': S('biss', { r: 0.8 }); S('hart', { g: 0.6, r: 0.8 }); break; case 'knall': S(e.g > 1.5 ? 'grossknall' : 'knall', { g: Math.min(1, 0.45 + e.g * 0.35) }); break; case 'absturz': S('knall', { g: 0.8, r: 0.85 }); break;
      case 'teil': S('hart', { r: 0.75 }); S('knall', { g: 0.6 }); break; case 'teilWeg': S('grossknall'); S('biss', { r: 0.7 }); this.ducke(0.5, 0.7); break; case 'bossTot': S('bosstod', { streu: 0 }); this.ducke(0.15, 2.6); this.sp('ruelps', { t: 2.7, r: 0.7 }); break; case 'boss': this.sp(BOSSRUF[J.revier], { streu: 0 }); this.ducke(0.5, 1.6); break;
      case 'rausch': S('rausch'); break; case 'marke': this.zweimal(); break; case 'schrei': S('schrei'); this.ducke(0.3, 1.4); break; case 'saeure': S('saeure'); break; case 'platsch': S('platsch', { g: 0.8, min: 0.09 }); break; case 'strahl': S('strahl', { streu: 0 }); break; case 'blitz': S('blitz'); break; case 'ruck': S('ruck'); break; case 'sichel': S('sichel'); break; case 'prall': S('schildprall', { g: 0.6, r: 1.5, min: 0.08 }); break;
      case 'laser': S('laserlad', { streu: 0 }); break; case 'laserAn': S('laser', { streu: 0 }); break; case 'seil': S('seil'); break; case 'riss': S('riss'); break; case 'feuer': if (e.art === 'bombe') S('bombe', { min: 0.15 }); else S('schuss', { g: 0.9, r: e.art === 'harpune' ? 0.6 : 1, min: 0.08 }); break; case 'bossFeuer': if (e.m === 'salve') S('mg', { r: 0.8, g: 1.4 }); else if (e.m !== 'laser' && e.m !== 'truppen') S('bombe', { g: 1.4 }); break;
      case 'tot': S('tod', { streu: 0 }); this.ducke(0.2, 2); break; case 'schildAn': S('schild'); break; case 'schildPrall': S('schildprall'); break; case 'ketteEnde': if (e.k >= 15) this.sp('ruelps', { r: Math.max(0.6, 1.1 - e.k * 0.006), g: 0.8, min: 3 }); break; case 'reserve': S('rausch', { r: 0.8 }); break; case 'vorfall': this.sp('zweimal', { streu: 0, r: 0.75 }); break;
    }
  }
  // je Bild während der Jagd: Rotoren, Herzschlag, seltene Stimmen der Gegend
  umgebung(J, dt) {
    if (!this.sprite || !this.x) return; const z = J.z; let r = 0, f = 0; for (const d of J.beute) { if (d.zu === 'weg' || !(d.art === 'jaeger' || d.art === 'flug')) continue; const e = Math.hypot(d.x - z.x, d.y - z.y), g = Math.max(0, 1 - e / 30) ** 2; if (J.revier === 0) f = Math.max(f, g * (d.art === 'jaeger' ? 1 : 0.6)); else if (d.art === 'jaeger' || J.revier === 1) r = Math.max(r, g * (J.revier === 3 || J.revier === 1 ? 1 : 0.5)); } this.schleife('fluegel', f * 0.9, 1.7); this.schleife('rotor', r * 0.8, J.revier === 3 ? 1.05 : 0.85);
    if (J.masse / J.max < 0.24 && !J.ende) { this.herzT -= dt; if (this.herzT <= 0) { this.herzT = 0.85; this.sp('herz', { streu: 0 }); } } this.streuT -= dt; if (this.streuT <= 0) { this.streuT = 9 + Math.random() * 14; const L = STREU[J.rev.id]; if (L.length && !J.boss) this.sp(L[Math.random() * L.length | 0], { g: 0.7, pan: Math.random() * 1.6 - 0.8, r: J.rev.id === 'schmiede' ? 0.7 : 1 }); }
  }
  nest(dt) { this.nT = (this.nT ?? 1.5) - dt; if (this.nT <= 0) { this.nT = 6.5 + Math.random() * 3; this.sp('schnarch', { g: 0.8, streu: 0.05 }); } }
}
