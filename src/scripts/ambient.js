// Un solo ambiente WebGL2 dietro a tutte le pagine: quieto, i trattini non viaggiano dietro ai testi.
// Ogni sezione dichiara una scena (data-scene); lo scorrimento le fonde una nell'altra.

import mappa from '../data/mappa.json';

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const C = { abete: '#085141', fondo: '#173c32', carta: '#f7fcfa', argus: '#eff6f3', avorio: '#f6f5ee', salvia: '#368e75', menta: '#6febbd' };

const FORM = { mappa: 0, frammenti: 1, righe: 2, classifica: 3, orbita: 4, reticolo: 5 };
// off: [x, y, scala] · moff, malpha: lo stesso su schermi stretti, dove i disegni non passano sotto ai testi
// spot: su schermi stretti il disegno sta nel riquadro [data-spot] della sezione e scorre con lei
const S = (o) => ({ form: 0, off: [0, 0, 1], alpha: 1, ...o, bg: hex(o.bg), dull: hex(o.dull), bright: hex(o.bright) });
export const SCENES = {
  hero: S({ form: 0, off: [3.05, 0.3, 0.92], moff: [0.15, 1.95, 0.5], bg: C.abete, dull: '#2c7c66', bright: C.menta, alpha: 0.85 }),
  frammenti: S({ form: 0, off: [0.2, 0, 1.35], moff: [0.15, 0.4, 0.95], bg: C.abete, dull: '#1b6351', bright: '#1f6d59', alpha: 0.55 }),
  righe: S({ form: 2, malpha: 0, bg: C.carta, dull: '#e9f3ee', bright: '#cdebdf', alpha: 0.85 }),
  argus: S({ form: 3, malpha: 0, off: [1.05, 0.9, 1], moff: [-1.2, 3.4, 0.5], bg: C.argus, dull: '#bcdacf', bright: '#047c63', alpha: 0.9 }),
  argusQuiet: S({ form: 3, malpha: 0, off: [3.2, 0, 1.1], bg: C.argus, dull: '#d9e9e2', bright: '#b4dccd', alpha: 0.7 }),
  argusHero: S({ form: 3, malpha: 0, off: [1.75, -0.55, 0.92], moff: [-1.7, 1.12, 0.55], bg: C.argus, dull: '#bcdacf', bright: '#047c63', alpha: 1 }),
  lynxHero: S({ form: 4, off: [2.9, 0.1, 1.12], moff: [0, 1.7, 0.6], spot: [7.5, 3.5], bg: C.avorio, dull: '#d6d0bb', bright: '#0a6b55', alpha: 1 }),
  lynxQuiet: S({ form: 4, malpha: 0.25, off: [0, -4.6, 2.1], bg: C.avorio, dull: '#e6e2d4', bright: '#cfdccb', alpha: 0.55 }),
  carta: S({ form: 2, malpha: 0, bg: C.carta, dull: '#e6f2ed', bright: '#cdebe0', alpha: 0.45 }),
  nudo: S({ form: 2, bg: C.carta, dull: '#eff6f3', bright: '#e2f2eb', alpha: 0 }),
  reticolo: S({ form: 5, malpha: 0.5, bg: C.abete, dull: '#2f8069', bright: C.menta, alpha: 0.85 }),
  lab: S({ form: 5, malpha: 0.3, off: [0, -1.5, 1], bg: C.abete, dull: '#2a7560', bright: '#4fc7a0', alpha: 0.5 }),
  finale: S({ form: 0, off: [0, 1.25, 0.74], moff: [0.1, 1.7, 0.5], bg: C.abete, dull: '#2c7c66', bright: C.menta, alpha: 0.8 }),
  contatti: S({ form: 0, off: [0.2, 0, 1.35], bg: C.abete, dull: '#1b6351', bright: '#1b6351', alpha: 0 }),
  divein: S({ form: 5, off: [0, -0.8, 1], bg: '#0b4a3c', dull: '#2a705d', bright: '#4fc7a0', alpha: 0.55 }),
  fondo: S({ form: 5, off: [0, -1.4, 1], bg: C.fondo, dull: '#2b5d4e', bright: '#4a9c82', alpha: 0.55 }),
};

const VS = `#version 300 es
precision highp float;precision highp sampler2D;
in vec2 aQuad;in vec4 aSeed;
uniform sampler2D uTex;uniform float uTime,uMix,uAspect,uAlpha;uniform int uFrom,uTo;
uniform vec3 uOffA,uOffB;uniform vec3 uPtr;uniform vec2 uCam;
out vec2 vUv;out float vTint;out float vA;out float vRatio;
struct D{vec3 p;vec3 u;float len;float th;float tint;float a;};
vec4 fetch(int f,int k){int i=gl_InstanceID+(f*2+k)*__N__;return texelFetch(uTex,ivec2(i%256,i/256),0);}
D form(int f,vec3 off){
  int k0=f==0?5:f-1;D d;vec4 a=fetch(k0,0),b=fetch(k0,1);
  d.p=a.xyz;d.len=a.w;d.tint=b.y;d.a=b.z;d.th=b.w;float r=b.x;
  if(f==0){float o=smoothstep(.1,.95,sin(uTime*.42+b.x*6.2832)*.5+.5);d.tint=b.y*o;d.a*=mix(1.,1.+.6*o,b.y);d.len*=1.+b.y*.35*o;d.th*=1.+b.y*o;r=0.;}
  if(f==1){d.p.xy+=vec2(sin(uTime*.1+aSeed.x*30.),cos(uTime*.13+aSeed.y*30.))*.18;r+=sin(uTime*.08+aSeed.z*9.)*.3;}
  if(f==4){float an=a.x+uTime*a.z;float R=a.y;float k=.46;d.p=vec3(cos(an)*R,sin(an)*R*k,sin(an)*R*-.55);r=atan(k*cos(an),-sin(an));}
  if(f==5){d.p.y+=sin(a.x*.55+uTime*.35)*.22+cos(a.z*.8-uTime*.28)*.26;}
  d.p=d.p*off.z+vec3(off.xy,0.);d.len*=off.z;d.th*=off.z;
  d.u=vec3(cos(r),sin(r),0.);
  return d;
}
void main(){
  D A=form(uFrom,uOffA),B=form(uTo,uOffB);
  float st=aSeed.w*.45;float m=smoothstep(st,st+.55,uMix);
  vec3 p=mix(A.p,B.p,m);
  float arc=sin(m*3.14159);p.z+=arc*(aSeed.x-.3)*2.2;p.y+=arc*(aSeed.y-.5)*1.1;
  vec3 u=normalize(mix(A.u,B.u,m)+vec3(1e-4));
  float len=mix(A.len,B.len,m),th=mix(A.th,B.th,m);
  float tint=mix(A.tint,B.tint,m);float al=mix(A.a,B.a,m);
  float lens=(1.-smoothstep(.35,1.5,distance(p.xy,uPtr.xy)))*uPtr.z;
  u=normalize(mix(u,vec3(1.,0.,0.),lens*.85));tint=max(tint,lens*.9);al=min(1.,al*(1.+lens*.6));
  vec3 v=normalize(cross(vec3(0.,0.,1.),u)+vec3(0.,1e-4,0.));
  vec3 w=p+u*aQuad.x*len*.5+v*aQuad.y*th*.5;
  w.xy+=uCam*(1.+w.z*.09);
  float zc=w.z-12.;float f=3.1716;
  gl_Position=vec4(w.x*f/uAspect,w.y*f,(-zc-1.)*.98,-zc);
  vUv=aQuad;vRatio=len/max(th,1e-3);vTint=tint;
  vA=al*uAlpha*smoothstep(-15.,-3.,w.z)*(1.-smoothstep(5.,8.5,w.z));
}`;
const FS = `#version 300 es
precision highp float;in vec2 vUv;in float vTint,vA,vRatio;uniform vec3 uDull,uBright;out vec4 o;
void main(){vec2 q=vec2(vUv.x*vRatio,vUv.y);float d=length(vec2(max(abs(q.x)-vRatio+1.,0.),q.y));
float w=fwidth(d);float a=(1.-smoothstep(1.-w,1.,d))*vA;vec3 c=mix(uDull,uBright,vTint);o=vec4(c*a,a);}`;

function rng(seed) { let a = seed; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function formations(N) {
  const r = rng(7), F = 6, H = Math.ceil((N * F * 2) / 256), data = new Float32Array(256 * H * 4);
  const put = (f, i, x, y, z, len, rot, tint, a, th) => { const o = (f * 2 * N + i) * 4, q = ((f * 2 + 1) * N + i) * 4; data.set([x, y, z, len], o); data.set([rot, tint, a, th], q); };
  // frammenti: ogni riga per conto suo
  for (let i = 0; i < N; i++) { const show = i < N * 0.34; put(0, i, (r() - 0.5) * 17, (r() - 0.5) * 9.5, -5 + r() * 7, 0.08 + r() * 0.34, (r() - 0.5) * 3, r() < 0.1 ? 1 : 0, show ? 0.35 + r() * 0.5 : 0, 0.022); }
  // righe: una pagina scritta fitta
  { let x = -8.4, y = 4.4, i = 0; const pts = []; while (y > -4.6) { const w = 0.12 + r() * 0.5; if (x + w > 8.4 - (r() < 0.12 ? 3 : 0)) { x = -8.4; y -= 0.34; continue; } pts.push([x + w / 2, y, w]); x += w + 0.13; } const hot = pts.map((_, k) => Math.sin(k * 0.21) > 0.93); for (; i < N; i++) { const k = i % pts.length, p = pts[k]; put(1, i, p[0], p[1], -0.5, p[2], 0, hot[k] ? 1 : 0, i < pts.length ? 1 : 0, 0.06); } }
  // classifica: barre ordinate, ognuna fatta di righe
  { const rows = 13; for (let i = 0; i < N; i++) { const k = i % rows, L = 7.4 * Math.pow(0.86, k), sub = Math.floor(r() * 6), x = r() * L; put(2, i, -0.6 + x, 2.9 - k * 0.47 + (sub - 2.5) * 0.052, 0, 0.1 + r() * 0.26, 0, k < 3 ? 1 : 0, (k < 3 ? 0.95 : 0.8) * (1 - Math.pow(x / L, 6) * 0.8), 0.026); } }
  // orbita: tutto gira attorno a una sola azienda
  { const rings = 17; for (let i = 0; i < N; i++) { const k = Math.floor(Math.pow(r(), 0.72) * rings), R = 0.7 + k * 0.235, a = r() * 6.2832; const arc = Math.sin(a * 1 + k * 1.9) > 0.55 && k % 3 === 0; put(3, i, a, R, (k % 2 ? 1 : -1) * (0.028 / (0.6 + k * 0.12)), 0.1 + r() * 0.2, 0, arc ? 1 : 0, 0.9, 0.024); } }
  // reticolo: superficie calma
  { const cols = 96; for (let i = 0; i < N; i++) { const c = i % cols, z = Math.floor(i / cols); const depth = (N / cols); put(4, i, (c / (cols - 1) - 0.5) * 24, -2.7, -8.5 + (z / depth) * 11.5, 0.15, 0, r() < 0.05 ? 1 : 0, 0.75, 0.022); } }
  // mappa: l'Europa ferma, con pochi punti che si accendono piano
  { const n = mappa.pts.length / 2, caldi = new Map(mappa.caldi.map((k, j) => [k, (j * 0.618) % 1])), fade = (v, a, b) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
    for (let i = 0; i < N; i++) { const k = i % n, x = mappa.pts[k * 2], y = mappa.pts[k * 2 + 1], on = i < n, h = caldi.has(k); put(5, i, x, y, 0, 0.066, h ? caldi.get(k) : 0, h ? 1 : 0, on ? (1 - fade(x, 2.6, 5)) * fade(y, -4.1, -2.4) * (1 - fade(y, 3, 4.6)) : 0, 0.03); } }
  return { data, H };
}

const lerp = (a, b, t) => a + (b - a) * t;
const mixArr = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => t * t * (3 - 2 * t);

export function startAmbient(canvas, ground) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  const small = Math.min(innerWidth, innerHeight) < 700;
  const N = small ? 3760 : 5200;
  let prog, vao, U = {};

  function build() {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const link = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); return p; };
    const buf = (p, name, arr, size, div = 0) => { const b = gl.createBuffer(), l = gl.getAttribLocation(p, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); if (div) gl.vertexAttribDivisor(l, div); };
    const locs = (p, names) => Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(p, n)]));
    prog = link(VS.replaceAll('__N__', String(N)), FS);
    U = locs(prog, ['uTex', 'uTime', 'uMix', 'uAspect', 'uAlpha', 'uFrom', 'uTo', 'uOffA', 'uOffB', 'uPtr', 'uCam', 'uDull', 'uBright']);
    vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    buf(prog, 'aQuad', new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 2);
    const r = rng(42); buf(prog, 'aSeed', Float32Array.from({ length: N * 4 }, () => r()), 4, 1);
    const f = formations(N); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 256, f.H, 0, gl.RGBA, gl.FLOAT, f.data);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  if (gl) build();
  canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
  canvas.addEventListener('webglcontextrestored', build);

  let W = 1, H = 1, stops = [], now = null, nav = null, last = 0, clock = 0, dirtyBg = '', pageBg = '', veil = null, shown = false, toneBg = '', lastBar = '';
  const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: 0, ton: 0 };
  const cam = [0, 0];

  const resize = () => { const dpr = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75); W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; const w = Math.round(W * dpr), h = Math.round(H * dpr); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } measure(); };
  const measure = () => { const y = scrollY; stops = [...document.querySelectorAll('[data-scene]')].map((el) => { const r = el.querySelector('[data-spot]')?.getBoundingClientRect(); return { el, name: el.dataset.scene, tone: el.dataset.tone, top: el.getBoundingClientRect().top + y, spot: r?.width ? { x: r.left + r.width / 2, y: r.top + y + r.height / 2, w: r.width, h: r.height } : null }; }).sort((a, b) => a.top - b.top); };
  const pick = (stop) => {
    const s = SCENES[stop.name] || SCENES.hero; if (W / H >= 0.85) return s;
    let off = s.moff || s.off; const p = stop.spot;
    if (s.spot && p) { const u = H / (2 * 12 / 3.1716), k = Math.min(p.w / s.spot[0], p.h / s.spot[1]) / u; off = [(p.x - W / 2) / u, (H / 2 - (p.y - scrollY)) / u, k]; }
    return { ...s, off, alpha: s.malpha ?? s.alpha };
  };

  function target() {
    if (!stops.length) measure();
    if (!stops.length) return null;
    const y = scrollY; let i = 0, t = 0;
    for (let k = 1; k < stops.length; k++) { const p = clamp((y + H * 0.68 - stops[k].top) / (H * 0.3)); if (p > 0) { i = k; t = p; } }
    const a = pick(stops[Math.max(0, i - 1)]), b = pick(stops[i]), m = i === 0 ? 1 : ease(t);
    const tone = i === 0 || t > 0.5 ? stops[i].tone : stops[i - 1].tone;
    return blend(i === 0 ? b : a, b, m, tone);
  }
  const blend = (a, b, m, tone) => ({ from: a.form, to: b.form, mix: m, offA: a.off, offB: b.off, bg: mixArr(a.bg, b.bg, m), dull: mixArr(a.dull, b.dull, m), bright: mixArr(a.bright, b.bright, m), alpha: lerp(a.alpha, b.alpha, m), tone });

  // Sul telefono, a pagina ferma, bastano 30 fotogrammi al secondo
  let moved = 0, odd = false; addEventListener('scroll', () => { moved = performance.now(); }, { passive: true });
  function frame(ms) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    if (small && !nav && ms - moved > 400 && (odd = !odd)) return;
    const dt = Math.min(0.05, (ms - last) / 1000 || 0); last = ms;
    if (!reduce.matches) clock += dt;
    let s = target(); if (!s) return;
    if (nav) { // passaggio fra due pagine: la forma di prima diventa quella nuova
      nav.t = Math.min(1, nav.t + dt / (reduce.matches ? 0.01 : 1.35)); const k = 1 - Math.pow(1 - nav.t, 3);
      const near = s.mix > 0.5 ? s.to : s.from, off = s.mix > 0.5 ? s.offB : s.offA, o = nav.s;
      s = { ...s, from: o.mix > 0.5 ? o.to : o.from, offA: o.mix > 0.5 ? o.offB : o.offA, to: near, offB: off, mix: k, bg: mixArr(o.bg, s.bg, k), dull: mixArr(o.dull, s.dull, k), bright: mixArr(o.bright, s.bright, k), alpha: lerp(o.alpha, s.alpha, k) };
      if (nav.t >= 1) nav = null;
    }
    now = s;
    const bg = `rgb(${s.bg.map((v) => Math.round(v * 255)).join(' ')})`;
    if (bg !== dirtyBg) { dirtyBg = bg; ground.style.backgroundColor = bg; veil ||= document.querySelector('[data-veil]'); if (veil) veil.style.color = bg; }
    // Il colore della pagina si vede solo oltre i bordi: si aggiorna a scorrimento finito
    if (bg !== pageBg && ms - moved > 120) { pageBg = bg; document.documentElement.style.backgroundColor = bg; }
    if (document.documentElement.dataset.tone !== s.tone) { document.documentElement.dataset.tone = s.tone; toneBg = s.tone; }
    if (toneBg !== lastBar && ms - moved > 120) { lastBar = toneBg; const c = '#' + s.bg.map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join(''); document.querySelector('meta[name=theme-color]')?.setAttribute('content', c); }
    if (!gl || gl.isContextLost()) return;
    const k = 1 - Math.exp(-dt * 7);
    ptr.x = lerp(ptr.x, ptr.tx, k); ptr.y = lerp(ptr.y, ptr.ty, k); ptr.on = lerp(ptr.on, reduce.matches ? 0 : ptr.ton, k);
    const asp = W / H, hw = 12 / 3.1716; cam[0] = -ptr.x * 0.05; cam[1] = -ptr.y * 0.03;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.depthMask(false); gl.useProgram(prog); gl.bindVertexArray(vao);
    gl.uniform1i(U.uTex, 0); gl.uniform1f(U.uTime, clock + 40); gl.uniform1f(U.uMix, s.mix); gl.uniform1f(U.uAspect, asp); gl.uniform1f(U.uAlpha, s.alpha);
    gl.uniform1i(U.uFrom, s.from); gl.uniform1i(U.uTo, s.to); gl.uniform3fv(U.uOffA, s.offA); gl.uniform3fv(U.uOffB, s.offB);
    gl.uniform3f(U.uPtr, ptr.x * hw * asp, ptr.y * hw, ptr.on); gl.uniform2fv(U.uCam, cam); gl.uniform3fv(U.uDull, s.dull); gl.uniform3fv(U.uBright, s.bright);
    if (s.alpha > 0.004) gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, N); gl.depthMask(true);
    if (!shown) { shown = true; canvas.style.opacity = 1; }
  }

  if (matchMedia('(hover: hover)').matches) {
    addEventListener('pointermove', (e) => { ptr.tx = (e.clientX / innerWidth) * 2 - 1; ptr.ty = 1 - (e.clientY / innerHeight) * 2; ptr.ton = 1; }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { ptr.ton = 0; });
  }
  // Sul telefono la barra degli indirizzi che va e viene non cambia le misure
  let lastW = innerWidth; addEventListener('resize', () => { if (matchMedia('(hover: none)').matches && innerWidth === lastW) return; lastW = innerWidth; resize(); });
  let ro = new ResizeObserver(() => measure()); ro.observe(document.body);
  resize(); requestAnimationFrame(frame);
  document.documentElement.classList.add('ambient-on');
  return {
    beforeSwap() { if (now) nav = { s: now, t: 0 }; },
    afterSwap() { dirtyBg = pageBg = ''; veil = null; document.documentElement.classList.add('ambient-on'); ro.disconnect(); ro = new ResizeObserver(() => measure()); ro.observe(document.body); resize(); },
    measure,
  };
}
