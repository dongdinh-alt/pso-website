/* AI Transformation - key-visual scenes in three.js (user, 2026-12-25)
   Source of Dao-tao-ngan-han/assets/aitl/scene.js. Rebuild: see _build/aitl/README.md
   canvas[data-scene]: hero (particle wave + dust + the AI / ML brain inside its panel) · ring (90 days) · brain (skills) · wave (registration)
   Every scene starts just before it is seen, stops when it is off screen, and draws one still frame under reduced motion. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, BoxGeometry,
  ShaderMaterial, Points, LineSegments, Mesh, Group, AdditiveBlending, NormalBlending, Color, Vector2, Vector3
} from 'three';
import { BRAIN, BRAIN_N } from './brain-data.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const C = h => new Color().setHex(h, 'srgb-linear');   // shaders write sRGB straight out, so keep the raw values
/* KV colours, sampled from the logo star + the banner */
const CYAN = C(0x72e0ff), BLUE = C(0x2f6bff), VIOLET = C(0x9965fc), PINK = C(0xff3d9e), RED = C(0xff1f4b);

/* pointer, -1…1 over the window */
const ptr = { x: 0, y: 0, cx: -9999, cy: -9999 };
addEventListener('pointermove', e => { ptr.cx = e.clientX; ptr.cy = e.clientY; ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

const DISC = 'float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,d);a*=a;';
const STAR = 'vec2 q=abs(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,pow(pow(q.x,.55)+pow(q.y,.55),1.82));a+=.5*smoothstep(.5,.0,length(q));';

/* ---------- particle wave ---------- */
function makeWave(nx, nz, w, d) {
  const n = nx * nz, p = new Float32Array(n * 3), r = new Float32Array(n);
  for (let i = 0, k = 0; k < nz; k++) for (let j = 0; j < nx; j++, i++) {
    p[i * 3] = (j / (nx - 1) - .5) * w; p[i * 3 + 2] = (k / (nz - 1) - .5) * d; r[i] = Math.random();
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('rnd', new BufferAttribute(r, 1));
  const m = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { t: { value: 0 }, px: { value: 1 }, m: { value: new Vector2(99, 99) }, w: { value: w }, A: { value: BLUE }, B: { value: VIOLET }, D: { value: PINK }, o: { value: 1 } },
    vertexShader: `uniform float t,px,w;uniform vec2 m;uniform vec3 A,B,D;attribute float rnd;varying vec3 c;varying float al;
      void main(){vec3 p=position;float u=p.x/w+.5;
        float h=sin(p.x*.62+t*.42)*.42+sin(p.x*.31-p.z*.75+t*.3)*.5+sin(p.z*1.2+t*.55+p.x*.2)*.16;
        float edge=smoothstep(.0,1.,abs(u-.42)*1.9);p.y+=h*(.45+edge*.9);
        float r=length(p.xz-m);float rip=exp(-r*r*.42);p.y+=rip*(.42+.18*sin(r*4.-t*4.));
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
        float crest=smoothstep(-.4,1.1,h);
        c=mix(mix(D,B,smoothstep(.0,.35,u)),mix(A,D,smoothstep(.62,1.,u+rnd*.12)),smoothstep(.3,.62,u));
        c=mix(c,vec3(1.),rip*.45);
        al=(.5+.9*crest+rip*.6)*smoothstep(-11.,-5.,mv.z)*(.6+.4*sin(t*1.4+rnd*40.));
        gl_PointSize=px*(1.+crest*.8+rip)*27./-mv.z;}`,
    fragmentShader: `uniform float o;varying vec3 c;varying float al;void main(){${DISC}gl_FragColor=vec4(c,a*al*o);}`
  });
  const pts = new Points(g, m); pts.frustumCulled = false; return pts;
}

/* ---------- dust: pink / violet sparks, a few of them are the logo star ---------- */
function makeDust(n, box, star, size) {
  const p = new Float32Array(n * 3), s = new Float32Array(n * 2), c = new Float32Array(n * 3), pal = [PINK, RED, VIOLET, CYAN];
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 3; k++) p[i * 3 + k] = (Math.random() - .5) * box[k];
    s[i * 2] = Math.pow(Math.random(), 3) * .9 + .25; s[i * 2 + 1] = Math.random() * 6.28;
    const q = pal[Math.random() < .5 ? 0 : Math.floor(Math.random() * 4)]; c[i * 3] = q.r; c[i * 3 + 1] = q.g; c[i * 3 + 2] = q.b;
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('s', new BufferAttribute(s, 2)); g.setAttribute('col', new BufferAttribute(c, 3));
  const m = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { t: { value: 0 }, px: { value: 1 }, z: { value: size } },
    vertexShader: `uniform float t,px,z;attribute vec2 s;attribute vec3 col;varying vec3 c;varying float al;
      void main(){vec3 p=position;p.y+=sin(t*.25+s.y)*.22;p.x+=cos(t*.18+s.y*2.)*.2;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
      c=col;al=.35+.65*pow(.5+.5*sin(t*1.1+s.y*3.),2.);gl_PointSize=px*z*s.x*6./-mv.z;}`,
    fragmentShader: `varying vec3 c;varying float al;void main(){${star ? STAR : DISC}gl_FragColor=vec4(mix(c,vec3(1.),a*a*.4),a*al);}`
  });
  const pts = new Points(g, m); pts.frustumCulled = false; return pts;
}

/* ---------- the brain ---------- */
let brainAttrs = null;
function brainData() {
  if (brainAttrs) return brainAttrs;
  const b = atob(BRAIN), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  const dv = new DataView(u.buffer), p = new Float32Array(BRAIN_N * 3), n = new Float32Array(BRAIN_N * 3), k = new Float32Array(BRAIN_N * 2);
  for (let i = 0; i < BRAIN_N; i++) {
    const o = i * 10;
    for (let j = 0; j < 3; j++) { p[i * 3 + j] = dv.getInt16(o + j * 2, true) / 32767 * 1.4; n[i * 3 + j] = dv.getInt8(o + 6 + j) / 127; }
    k[i * 2] = dv.getUint8(o + 9); k[i * 2 + 1] = Math.random();
  }
  return (brainAttrs = { p, n, k });
}
class Brain {
  constructor(size, step) {
    const D = brainData(), g = new BufferGeometry();
    let { p, n, k } = D;
    if (step > 1) {   // the small one inside the hero panel needs fewer points
      const N = Math.floor(BRAIN_N / step), a = new Float32Array(N * 3), b = new Float32Array(N * 3), c = new Float32Array(N * 2);
      for (let i = 0; i < N; i++) { const s = i * step; for (let j = 0; j < 3; j++) { a[i * 3 + j] = p[s * 3 + j]; b[i * 3 + j] = n[s * 3 + j]; } c[i * 2] = k[s * 2]; c[i * 2 + 1] = k[s * 2 + 1]; }
      p = a; n = b; k = c;
    }
    g.setAttribute('position', new BufferAttribute(p, 3)); g.setAttribute('normal', new BufferAttribute(n, 3)); g.setAttribute('k', new BufferAttribute(k, 2));
    this.u = { t: { value: 0 }, px: { value: 1 }, z: { value: size }, r: { value: reduce ? 1 : 0 }, f: { value: new Vector3() }, fa: { value: 0 }, A: { value: BLUE }, L: { value: CYAN }, B: { value: VIOLET }, D: { value: PINK } };
    this.mat = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: this.u,
      vertexShader: `uniform float t,px,z,r,fa;uniform vec3 f,A,L,B,D;attribute vec2 k;varying vec3 c;varying float al;
        void main(){vec3 p=position;float q=clamp(r*1.6-k.y*.6,0.,1.);q=1.-pow(1.-q,3.);
          p+=normal*(1.-q)*(1.2+k.y*2.2);p=mix(p,p*vec3(1.)+vec3(sin(k.y*50.),cos(k.y*70.),sin(k.y*90.))*(1.-q),1.);
          vec3 df=position-f;float fo=exp(-dot(df,df)/.13)*fa;p+=normal*fo*.05*(1.+sin(t*3.+k.y*9.)*.5);
          vec4 mv=modelViewMatrix*vec4(p,1.);vec3 n=normalize(normalMatrix*normal),v=normalize(-mv.xyz);float nv=dot(n,v);
          float front=smoothstep(-.12,.3,nv),rim=pow(1.-abs(nv),2.2)*step(-.1,nv);
          float w=sin(position.x*3.2+position.y*2.4+position.z*1.5-t*1.7+k.y*.5),pu=smoothstep(.88,1.,w);
          float x=position.x+position.y*.12;
          c=mix(mix(A,L,.42+.32*sin(position.y*4.+position.x*3.)),B,smoothstep(-.12,.16,x));c=mix(c,D,smoothstep(.12,.46,x));
          c=mix(c,vec3(1.),pu*.35+fo*.4);
          al=((k.x>.5?.7:.16)*front+rim*.22+.04+pu*.4*front+fo*.55)*q;
          gl_Position=projectionMatrix*mv;gl_PointSize=px*z*(k.x>.5?1.:.8)*(1.+pu*.7+fo*1.1)*3.4/-mv.z;}`,
      fragmentShader: `varying vec3 c;varying float al;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.25,d);gl_FragColor=vec4(c,a*al);}`
    });
    this.group = new Group(); this.pts = new Points(g, this.mat); this.pts.frustumCulled = false; this.group.add(this.pts);
    this.net();
  }
  /* the KV constellation: nodes round the brain, thin links to it and to each other */
  net() {
    const { p, k } = brainData(), N = 24, nodes = [], L = [], LC = [];
    const col = x => (x < -.05 ? CYAN : x < .3 ? VIOLET : PINK);
    for (let i = 0; i < N; i++) { const a = i / N * 6.283 + Math.random() * .2, r = 1.18 + Math.random() * .42; nodes.push([Math.cos(a) * r * 1.08, .02 + Math.sin(a) * r * .84, (Math.random() - .5) * .9]); }
    const push = (a, b) => { L.push(...a, ...b); const c = col(a[0]), d = col(b[0]); LC.push(c.r, c.g, c.b, d.r, d.g, d.b); };
    nodes.forEach((n, i) => {
      let best = 9, bj = 0; for (let j = 0; j < BRAIN_N; j += 9) { const d = Math.hypot(n[0] - p[j * 3], n[1] - p[j * 3 + 1], n[2] - p[j * 3 + 2]); if (d < best) { best = d; bj = j; } }
      if (i % 3 !== 2) push(n, [p[bj * 3], p[bj * 3 + 1], p[bj * 3 + 2]]);
      if (i % 2) push(n, nodes[(i + 1) % N]);
    });
    const lg = new BufferGeometry(); lg.setAttribute('position', new BufferAttribute(new Float32Array(L), 3)); lg.setAttribute('col', new BufferAttribute(new Float32Array(LC), 3));
    const lm = new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: this.u,
      vertexShader: 'attribute vec3 col;varying vec3 c;void main(){c=col;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform float r;varying vec3 c;void main(){gl_FragColor=vec4(c,.42*smoothstep(.6,1.,r));}' });
    this.group.add(new LineSegments(lg, lm));
    const np = new Float32Array(nodes.flat()), nc = new Float32Array(nodes.flatMap(n => { const c = col(n[0]); return [c.r, c.g, c.b]; }));
    const ng = new BufferGeometry(); ng.setAttribute('position', new BufferAttribute(np, 3)); ng.setAttribute('col', new BufferAttribute(nc, 3));
    const nm = new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: this.u,
      vertexShader: 'uniform float t,px,z;attribute vec3 col;varying vec3 c;varying float al;void main(){c=col;vec4 mv=modelViewMatrix*vec4(position,1.);al=.7+.3*sin(t*2.+position.x*9.);gl_Position=projectionMatrix*mv;gl_PointSize=px*z*7./-mv.z;}',
      fragmentShader: `uniform float r;varying vec3 c;varying float al;void main(){${DISC}float core=smoothstep(.34,.2,d);gl_FragColor=vec4(mix(c,vec3(1.),core*.6),(a*.55+core)*al*smoothstep(.5,1.,r));}` });
    const pt = new Points(ng, nm); pt.frustumCulled = false; this.group.add(pt);
  }
}

/* ---------- view base ---------- */
class View {
  constructor(cv) { this.cv = cv; this.t = 0; this.on = false; this.mx = 0; this.my = 0; }
  boot() {
    this.gl = new WebGLRenderer({ canvas: this.cv, alpha: true, antialias: true, powerPreference: 'high-performance' });
    this.gl.setClearColor(0, 0); this.scene = new Scene(); this.cam = new PerspectiveCamera(40, 1, .1, 60);
    this.build(); this.size(); new ResizeObserver(() => { this.size(); if (reduce || !this.on || this.done) this.draw(0); }).observe(this.cv);
    this.cv.classList.add('on');
  }
  size() {
    const w = this.cv.clientWidth || 1, h = this.cv.clientHeight || 1; this.w = w; this.h = h;
    this.dpr = Math.min(devicePixelRatio || 1, 1.75); this.gl.setPixelRatio(this.dpr); this.gl.setSize(w, h, false);
    this.cam.aspect = w / h; this.fit(); this.cam.updateProjectionMatrix();
  }
  fit() {}
  local() { const r = this.cv.getBoundingClientRect(); return { x: (ptr.cx - r.left) / r.width * 2 - 1, y: -((ptr.cy - r.top) / r.height * 2 - 1), in: ptr.cx > r.left && ptr.cx < r.right && ptr.cy > r.top && ptr.cy < r.bottom }; }
  tick(dt) { this.t += dt; this.mx = damp(this.mx, ptr.x, 3, dt); this.my = damp(this.my, ptr.y, 3, dt); this.draw(dt); }
}

/* ---------- hero + registration wave ---------- */
class Hero extends View {
  constructor(cv, mini) { super(cv); this.mini = mini; this.slot = mini ? null : document.querySelector('[data-brain-slot]'); this.stage = document.querySelector('.k-stage'); this.hit = new Vector2(99, 99); }
  build() {
    const phone = this.cv.clientWidth < 768;
    this.wave = makeWave(phone ? 110 : 230, phone ? 44 : 64, 20, 9); this.wave.position.y = this.mini ? -2.3 : -1.75; if (this.mini) this.wave.material.uniforms.o.value = .6; this.scene.add(this.wave);
    this.dust = makeDust(this.mini ? 40 : phone ? 60 : 130, [15, 8, 5], false, 26); this.scene.add(this.dust);
    this.stars = makeDust(this.mini ? 4 : 12, [14, 6, 3], true, 62); this.scene.add(this.stars);
    if (this.slot) { this.bs = new Scene(); this.bc = new PerspectiveCamera(30, 1, .1, 20); this.bc.position.set(0, -.08, 5.6); this.brain = new Brain(phone ? 3.6 : 3.8, 1); this.bs.add(this.brain.group); }
  }
  fit() { this.cam.position.set(0, .9, this.cam.aspect < 1 ? 8.6 : 7); }
  draw(dt) {
    const L = this.local(), hx = L.in ? L.x * 5.2 * Math.min(this.cam.aspect / 1.6, 1.3) : 99, hz = L.in ? 1.6 - (L.y + 1) * 2.4 : 99;
    if (L.in && this.hit.x > 50) this.hit.set(hx, hz);
    this.hit.x = damp(this.hit.x, L.in ? hx : this.hit.x, 5, dt || .016); this.hit.y = damp(this.hit.y, L.in ? hz : this.hit.y, 5, dt || .016);
    this.amp = damp(this.amp || 0, L.in ? 1 : 0, 3, dt || .016);
    this.wave.material.uniforms.m.value.set(this.hit.x + (1 - this.amp) * 40, this.hit.y);
    this.cam.position.x = this.mx * .5; this.cam.position.y = .9 - this.my * .22; this.cam.lookAt(0, -.15, 0);
    for (const o of [this.wave, this.dust, this.stars]) { o.material.uniforms.t.value = this.t; o.material.uniforms.px.value = this.dpr; }
    const g = this.gl; g.setScissorTest(false); g.setViewport(0, 0, this.w, this.h); g.autoClear = true; g.render(this.scene, this.cam);
    if (this.brain && this.slot.offsetWidth) {
      const a = this.cv.getBoundingClientRect(), b = this.slot.getBoundingClientRect(), pad = b.width * .06, x = b.left - a.left - pad, y = a.bottom - b.bottom - pad, w = b.width + pad * 2, h = b.height + pad * 2;
      const B = this.brain; B.u.t.value = this.t; B.u.px.value = this.dpr * (h / 240); if (!reduce) B.u.r.value = clamp((this.t - .9) / 2, 0, 1);
      B.group.rotation.set(this.my * .18, Math.sin(this.t * .35) * .32 + this.mx * .5, 0);
      this.bc.aspect = w / h; this.bc.position.z = 5.6 * Math.max(1, 1.12 / this.bc.aspect); this.bc.updateProjectionMatrix();
      g.autoClear = false; g.setViewport(x, y, w, h); g.setScissor(x, y, w, h); g.setScissorTest(true); g.render(this.bs, this.bc);
    }
    if (!this.mini && this.stage && !reduce) { this.stage.style.setProperty('--px', this.mx.toFixed(4)); this.stage.style.setProperty('--py', this.my.toFixed(4)); }
  }
}

/* ---------- 90 days: one tick per day. Counts 0 → 90 once when it is in view, then stands still; no pointer effect (user, 2026-12-25) ---------- */
class Ring extends View {
  build() {
    const N = 90, R = 1.42, box = new BoxGeometry(.044, .34, .12), g = new InstancedBufferGeometry(); g.index = box.index; g.setAttribute('position', box.attributes.position); g.setAttribute('normal', box.attributes.normal);
    const id = new Float32Array(N); for (let i = 0; i < N; i++) id[i] = i; g.setAttribute('i', new InstancedBufferAttribute(id, 1)); g.instanceCount = N;
    this.u = { t: { value: 0 }, px: { value: 1 }, p: { value: 0 }, A: { value: CYAN }, B: { value: BLUE }, D: { value: VIOLET }, E: { value: PINK } };
    const head = `uniform float t,px,p;uniform vec3 A,B,D,E;attribute float i;varying vec3 c;varying float al;varying vec3 vn;
      vec3 grad(float q){return q<.33?mix(A,B,q*3.):q<.7?mix(B,D,(q-.33)/.37):mix(D,E,(q-.7)/.3);}`;
    const m = new ShaderMaterial({ transparent: true, uniforms: this.u,
      vertexShader: head + `void main(){float a=1.5708-(i+.5)/90.*6.28318;float on=smoothstep(i,i+1.,p);
        vec3 q=position;q.y+=${R}-(1.-on)*.05;q.z+=sin(t*1.3+i*.21)*.025;
        float s=sin(a-1.5708),k=cos(a-1.5708);q.xy=mat2(k,s,-s,k)*q.xy;vec3 nn=normal;nn.xy=mat2(k,s,-s,k)*nn.xy;
        vn=normalize(normalMatrix*nn);c=grad(i/90.);al=mix(.16,1.,on);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,
      fragmentShader: `varying vec3 c;varying float al;varying vec3 vn;void main(){float l=.55+.45*max(dot(normalize(vn),normalize(vec3(-.4,.7,.8))),0.);gl_FragColor=vec4(c*l+vec3(.12)*pow(1.-abs(vn.z),2.),al);}` });
    const mesh = new Mesh(g, m); mesh.frustumCulled = false;
    /* glow behind the lit ticks + the star that leads them */
    const pg = new BufferGeometry(); pg.setAttribute('position', new BufferAttribute(new Float32Array(N * 3), 3)); pg.setAttribute('i', new BufferAttribute(id.slice(), 1));
    const pm = new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, uniforms: this.u,
      vertexShader: head + `void main(){float a=1.5708-(i+.5)/90.*6.28318;vec3 q=vec3(cos(a),sin(a),0.)*${R};c=grad(i/90.);al=.13*smoothstep(i,i+1.,p);vec4 mv=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*mv;gl_PointSize=px*330./-mv.z;}`,
      fragmentShader: `varying vec3 c;varying float al;void main(){${DISC}gl_FragColor=vec4(c,a*al);}` });
    const glow = new Points(pg, pm); glow.frustumCulled = false;
    const sg = new BufferGeometry(); sg.setAttribute('position', new BufferAttribute(new Float32Array(3), 3));
    const sm = new ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending, uniforms: this.u,
      vertexShader: `uniform float p,px,t;void main(){float a=1.5708-p/90.*6.28318;vec4 mv=modelViewMatrix*vec4(vec3(cos(a),sin(a),.12)*vec3(${R},${R},1.),1.);gl_Position=projectionMatrix*mv;gl_PointSize=px*(420.+40.*sin(t*2.5))/-mv.z;}`,
      fragmentShader: `void main(){${STAR}vec2 u=gl_PointCoord;vec3 c=mix(vec3(1.,.12,.3),vec3(.45,.88,1.),smoothstep(.25,.75,u.x+.25-u.y*.5));gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.55,1.,a)),a);}` });
    const star = new Points(sg, sm); star.frustumCulled = false;
    this.dust = makeDust(46, [4.6, 4.2, 2], false, 13);
    this.g = new Group(); this.g.add(glow, mesh, star); this.scene.add(this.g, this.dust);
    this.num = document.querySelector('[data-ring-num]'); this.shown = 90; this.q = reduce ? 1 : 0;
  }
  fit() { this.cam.fov = 34; this.cam.position.set(0, 0, 6.3 * Math.max(1, 1 / this.cam.aspect)); }
  draw(dt) {
    if (!this.go) { const r = this.cv.getBoundingClientRect(), y = r.top + r.height * .5; this.go = y > 0 && y < innerHeight * .9; }   // the count waits until the middle of the ring is on screen
    if (this.go) this.q = clamp(this.q + dt / 2.8, 0, 1);
    const u = this.u, e = 1 - Math.pow(1 - this.q, 3), t = 4 + e * 3, n = Math.round(e * 90);   // every motion runs on the count, so all of it eases to a stop together
    u.p.value = e * 90; u.t.value = t; u.px.value = this.dpr * this.h / 560; this.dust.material.uniforms.t.value = t; this.dust.material.uniforms.px.value = this.dpr;
    this.g.rotation.set(-.12, .2, 0);
    if (this.num && n !== this.shown) { this.shown = n; this.num.textContent = n; }
    this.gl.render(this.scene, this.cam); this.done = this.q === 1;
  }
}

/* ---------- skills: the big brain, one lit region per skill ---------- */
const FOCUS = [[-.10, .78, .32], [-.86, -.02, .34], [-.74, .52, .34], [.42, .66, .34], [.90, .10, .30], [-.22, -.42, .60]];   // parietal · lower frontal · upper frontal · crown · occipital · temporal
const TURN = [.05, .42, .34, -.22, -.44, .08];
class Skills extends View {
  build() {
    this.brain = new Brain(4, 1); this.scene.add(this.brain.group); this.dust = makeDust(50, [5, 4, 2], false, 11); this.scene.add(this.dust);
    this.ry = 0; this.rx = 0; this.drag = 0; this.vy = 0; this.f = new Vector3(...FOCUS[0]); this.i = 0;
    const cv = this.cv; let x0 = null;
    cv.addEventListener('pointerdown', e => { x0 = e.clientX; try { cv.setPointerCapture(e.pointerId); } catch (_) {} cv.classList.add('grab'); });
    cv.addEventListener('pointermove', e => { if (x0 === null) return; this.vy = (e.clientX - x0) * .008; this.drag += this.vy; x0 = e.clientX; });
    const up = () => { x0 = null; cv.classList.remove('grab'); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); this.held = () => x0 !== null;
    addEventListener('aitl:skill', e => { this.i = e.detail; if (reduce) this.draw(0); });
  }
  fit() { this.cam.fov = 32; this.cam.position.set(0, -.04, 4.9 * Math.max(1, 1.14 / this.cam.aspect)); }
  draw(dt) {
    const B = this.brain, T = FOCUS[this.i], d = dt || 1;
    this.f.set(damp(this.f.x, T[0], 4, d), damp(this.f.y, T[1], 4, d), damp(this.f.z, T[2], 4, d)); B.u.f.value.copy(this.f);
    if (!reduce) B.u.r.value = clamp(B.u.r.value + dt / 2.2, 0, 1); B.u.fa.value = damp(B.u.fa.value, B.u.r.value > .85 ? 1 : 0, 3, d);
    if (!this.held()) { this.drag += this.vy; this.vy *= Math.exp(-4 * dt); this.drag = damp(this.drag, Math.round(this.drag / 6.28318) * 6.28318, .7, dt); }
    this.ry = damp(this.ry, TURN[this.i], 2.2, d); B.group.rotation.set(this.my * .16, this.ry + this.drag + this.mx * .22 + Math.sin(this.t * .4) * .06, 0);
    B.u.t.value = this.t; B.u.px.value = this.dpr * this.h / 520; this.dust.material.uniforms.t.value = this.t; this.dust.material.uniforms.px.value = this.dpr;
    this.gl.render(this.scene, this.cam);
  }
}

/* ---------- run ---------- */
const views = [];
const io = new IntersectionObserver(es => es.forEach(e => {
  const v = views.find(q => q.cv === e.target); if (!v || v.dead) return;
  if (e.isIntersecting && !v.gl) { try { v.boot(); } catch (err) { v.dead = true; v.cv.classList.add('off'); return; } if (reduce) { v.t = 4; v.draw(0); } }
  v.on = e.isIntersecting; start();
}), { rootMargin: '120px 0px' });
document.querySelectorAll('canvas[data-scene]').forEach(cv => {
  const k = cv.dataset.scene, v = k === 'ring' ? new Ring(cv) : k === 'brain' ? new Skills(cv) : new Hero(cv, k === 'wave');
  cv._view = v; views.push(v); io.observe(cv);
});
let raf = 0, last = 0;
function loop(now) { const dt = Math.min((now - last) / 1000 || .016, .05); last = now; let any = false; for (const v of views) if (v.on && v.gl && !v.done) { v.tick(dt); any = true; } raf = any && !document.hidden ? requestAnimationFrame(loop) : 0; }
function start() { if (!raf && !reduce && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } }
document.addEventListener('visibilitychange', start);
