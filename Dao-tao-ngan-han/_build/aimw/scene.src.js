/* AI Mastery for Work - key-visual scenes in three.js (user, 2026-12-25)
   Source of Dao-tao-ngan-han/assets/aimw/scene.js. Rebuild: see _build/aimw/README.md
   canvas[data-scene]: hero (the KV's AI chip, the 11 real tools circling it, circuit traces) · layers (the same chip taken apart: one layer per skill) · board (the hero's traces behind the registration block, running out of the form)
   Every scene starts just before it is seen, stops when it is off screen, and draws one still frame under reduced motion. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, BufferAttribute, Shape, Path, ExtrudeGeometry, PlaneGeometry, BoxGeometry, InstancedMesh, Matrix4,
  MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, Mesh, Group, LineSegments, Points, Color, Vector2, Vector3, Raycaster,
  CanvasTexture, SRGBColorSpace, PMREMGenerator, AmbientLight, DirectionalLight, BackSide, CustomBlending, OneFactor, SphereGeometry, Quaternion, Euler
} from 'three';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const ROYAL = new Color('#4E2A84'), ROSE = new Color('#B8285F'), RED = new Color('#F7323F'), WHITE = new Color('#FFFFFF');
const ptr = { x: 0, y: 0 };
addEventListener('pointermove', e => { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

/* ---------- shapes ---------- */
function rrect(w, h, r, S = Shape) {
  const s = new S(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s;
}
const poly = (p, S = Shape) => { const s = new S(); p.forEach((q, i) => i ? s.lineTo(q[0], q[1]) : s.moveTo(q[0], q[1])); s.closePath(); return s; };
const extrude = (s, d, b = .03, seg = 3) => new ExtrudeGeometry(s, { depth: d, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: seg, curveSegments: 10 });

/* soft studio for the reflections: white above, periwinkle below, one warm strip */
function studio(gl) {
  const s = new Scene();
  s.add(new Mesh(new SphereGeometry(10, 32, 24), new ShaderMaterial({ side: BackSide,
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;void main(){vec3 c=mix(vec3(.42,.38,.95),vec3(.98,.97,1.),smoothstep(-.5,.55,p.y));
      c+=vec3(1.6)*smoothstep(.93,.985,dot(p,normalize(vec3(-.5,.7,.6))));c+=vec3(1.1,1.05,1.3)*smoothstep(.06,.0,abs(p.x-.62))*step(-.2,p.y);
      c=mix(c,vec3(1.,.42,.55),.55*smoothstep(.75,1.,dot(p,normalize(vec3(.9,-.35,.3)))));gl_FragColor=vec4(c,1.);}` })));
  const g = new PMREMGenerator(gl), t = g.fromScene(s, .03).texture; g.dispose(); return t;
}

/* ---------- the letters: royal → red, like the course headline ---------- */
function letters(depth) {
  const A = poly([[-.98, 0], [-.6, 1], [-.32, 1], [.06, 0], [-.17, 0], [-.255, .24], [-.665, .24], [-.75, 0]]);
  A.holes.push(poly([[-.595, .43], [-.46, .8], [-.325, .43]], Path));
  const I = poly([[.2, 0], [.2, .17], [.38, .17], [.38, .83], [.2, .83], [.2, 1], [.78, 1], [.78, .83], [.6, .83], [.6, .17], [.78, .17], [.78, 0]]);
  const g = extrude([A, I], depth, .018, 2); g.translate(.1, -.5, 0);
  const p = g.attributes.position, c = new Float32Array(p.count * 3), q = new Color();
  for (let i = 0; i < p.count; i++) { const u = clamp((p.getX(i) + .88) / 1.76, 0, 1); u < .55 ? q.copy(ROYAL).lerp(ROSE, u / .55) : q.copy(ROSE).lerp(RED, (u - .55) / .45); q.toArray(c, i * 3); }
  g.setAttribute('color', new BufferAttribute(c, 3)); return g;
}
/* plate print: the fine grid + tracks of the KV chip */
function print(size, draw) {
  const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t;
}
function gridPrint() {
  return print(512, (x, s) => {
    const g = x.createLinearGradient(0, 0, s, s); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#DAD6FF'); x.fillStyle = g; x.fillRect(0, 0, s, s);
    x.strokeStyle = 'rgba(110,96,220,.2)'; x.lineWidth = 3; for (let i = 32; i < s; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, s); x.moveTo(0, i); x.lineTo(s, i); x.stroke(); }
  });
}

/* ---------- the AI chip of the key visual ---------- */
function makeChip(env) {
  const g = new Group(), lav = new MeshPhysicalMaterial({ color: '#8F88EE', roughness: .26, metalness: .12, clearcoat: 1, clearcoatRoughness: .16, envMap: env, envMapIntensity: .95 });
  const pale = new MeshPhysicalMaterial({ color: '#C9C5FF', roughness: .2, clearcoat: 1, clearcoatRoughness: .1, envMap: env, envMapIntensity: 1 });
  const add = (geo, m, z, p = g) => { const q = new Mesh(geo, m); q.position.z = z; p.add(q); return q; };
  // body, with the corner steps of the original
  const n = .3, w = 1.32, b = [[-w + n, -w], [-.62, -w], [-.52, -w + .1], [.52, -w + .1], [.62, -w], [w - n, -w], [w, -w + n], [w, -.62], [w - .1, -.52], [w - .1, .52], [w, .62], [w, w - n], [w - n, w], [.62, w], [.52, w - .1], [-.52, w - .1], [-.62, w], [-w + n, w], [-w, w - n], [-w, .62], [-w + .1, .52], [-w + .1, -.52], [-w, -.62], [-w, -w + n]];
  add(extrude(poly(b), .3, .05), lav, -.2);
  // rim round the plate
  const rim = rrect(2.16, 2.16, .3); rim.holes.push(rrect(1.86, 1.86, .22, Path)); add(extrude(rim, .1, .035), pale, .12);
  // plate: top at .18, clear of the body's top at .15 (they shared one height and flickered), with the grid printed on the plate itself (user, 2026-12-25)
  const gm = gridPrint(), pg = extrude(rrect(1.9, 1.9, .22), .04, .01), pu = pg.attributes.uv, pp = pg.attributes.position; for (let i = 0; i < pu.count; i++) pu.setXY(i, pp.getX(i) / 1.9 + .5, pp.getY(i) / 1.9 + .5);
  add(pg, new MeshPhysicalMaterial({ map: gm, emissive: '#fff', emissiveMap: gm, emissiveIntensity: .1, roughness: .45, clearcoat: .4, envMap: env, envMapIntensity: .42 }), .13);
  // connectors left + right, as in the KV
  for (const s of [-1, 1]) for (const y of [-.29, .29]) { const m = add(extrude(rrect(.16, .44, .04), .2, .03), pale, -.12); m.position.x = s * 1.33; m.position.y = y; }
  // pins on the four sides
  const pin = new InstancedMesh(new BoxGeometry(.075, .3, .06), new MeshStandardMaterial({ color: '#B9B4F2', roughness: .22, metalness: .85, envMap: env, envMapIntensity: 1.2 }), 32), M = new Matrix4(), Q = new Quaternion(), E = new Euler(), O = new Vector3(1, 1, 1);
  for (let i = 0; i < 32; i++) { const side = i >> 3, k = (i & 7) - 3.5, a = side * Math.PI / 2, v = new Vector3(k * .235, 1.4, -.06).applyEuler(E.set(0, 0, a)); M.compose(v, Q.setFromEuler(E), O); pin.setMatrixAt(i, M); }
  g.add(pin);
  const L = add(letters(.1), new MeshPhysicalMaterial({ vertexColors: true, roughness: .3, clearcoat: 1, clearcoatRoughness: .15, envMap: env, envMapIntensity: .55 }), .205); L.scale.set(.82, .82, 1);
  g.userData.letters = L; return g;
}

/* ---------- views ---------- */
class View {
  constructor(cv) { this.cv = cv; this.t = 0; this.on = false; this.mx = 0; this.my = 0; }
  boot() {
    this.gl = new WebGLRenderer({ canvas: this.cv, alpha: true, antialias: true, powerPreference: 'high-performance' });
    this.gl.setClearColor(0, 0); this.scene = new Scene(); this.cam = new PerspectiveCamera(26, 1, .1, 200); this.env = studio(this.gl);
    this.scene.add(new AmbientLight('#E9E6FF', .9)); const d = new DirectionalLight('#FFFFFF', 1.9); d.position.set(-3, 5, 7); this.scene.add(d);
    const e = new DirectionalLight('#FF7D9A', .7); e.position.set(6, -3, 3); this.scene.add(e);
    this.build(); this.size(); new ResizeObserver(() => { this.size(); if (reduce || !this.on) this.draw(0); }).observe(this.cv);
    this.cv.classList.add('on');
  }
  size() {
    this.w = this.cv.clientWidth || 1; this.h = this.cv.clientHeight || 1; this.dpr = Math.min(devicePixelRatio || 1, 1.75);
    this.gl.setPixelRatio(this.dpr); this.gl.setSize(this.w, this.h, false); this.cam.aspect = this.w / this.h; this.fit();
    this.cam.near = Math.max(this.cam.position.z - 7, .1); this.cam.far = this.cam.position.z + 9; this.cam.updateProjectionMatrix();   // tight range = enough depth precision for thin parts
  }
  fit() {}
  tick(dt) { this.t += dt; this.mx = damp(this.mx, ptr.x, 3, dt); this.my = damp(this.my, ptr.y, 3, dt); this.draw(dt); }
}

/* logo files carry width="1em": give them real pixels, then draw them on a white tile */
async function logoTile(url) {
  let src = url, blob = null;
  if (/\.svg$/.test(url)) { let s = await (await fetch(url)).text(); s = s.replace(/<svg([^>]*)>/, (m, a) => '<svg' + a.replace(/\s(width|height)="[^"]*"/g, '') + ' width="256" height="256" color="#251237">'); blob = src = URL.createObjectURL(new Blob([s], { type: 'image/svg+xml' })); }
  const im = new Image(); im.src = src; await im.decode();
  const t = print(256, (x, s) => { x.fillStyle = '#fff'; x.fillRect(0, 0, s, s); const k = Math.min(1, im.naturalWidth / im.naturalHeight), h = 148, w = h * k; x.drawImage(im, (s - w) / 2, (s - h) / 2, w, h); });
  if (blob) URL.revokeObjectURL(blob); return t;
}

/* ---------- circuit traces: d = distance along the line, k = its own phase ---------- */
const traceU = (a, b, base, len) => ({ t: { value: 0 }, px: { value: 1 }, r: { value: reduce ? 99 : 0 }, A: { value: new Color(a) }, B: { value: new Color(b) }, base: { value: base }, len: { value: len }, m: { value: new Vector2(99, 99) }, glow: { value: 0 } });
const UNDER = { blending: CustomBlending, blendSrcAlpha: OneFactor, depthTest: false, depthWrite: false };   // drawn first (renderOrder -1, not in the transparent pass), so no line ever crosses a tile or the chip
const traceMat = u => new ShaderMaterial({ ...UNDER, uniforms: u,
  vertexShader: 'attribute float d,k;varying float vd,vk;varying vec2 w;void main(){vd=d;vk=k;w=(modelMatrix*vec4(position,1.)).xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform float t,r,base,len,glow;uniform vec2 m;uniform vec3 A,B;varying float vd,vk;varying vec2 w;void main(){float s=fract(vd*.16+t*.22+vk);float p=smoothstep(.86,1.,s);float n=glow*exp(-dot(w-m,w-m)*.9);float o=step(vd,r)*smoothstep(len,.6,vd);gl_FragColor=vec4(pow(mix(A,B,p*step(.55,vk)),vec3(.4545)),min(o*(base+p*(1.-base))+n*step(vd,r),1.));}' });
const dotMat = u => new ShaderMaterial({ ...UNDER, uniforms: u,
  vertexShader: 'uniform float px;attribute float a;varying float va;void main(){va=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=px*6.;}',
  fragmentShader: 'uniform float r;varying float va;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.56,.52,.94,smoothstep(1.,.7,d)*va*step(3.,r));}' });

class Hero extends View {
  build() {
    this.slot = document.querySelector('[data-orbit]'); this.stage = document.querySelector('.m-stage'); this.tip = document.querySelector('.m-tip');
    this.root = new Group(); this.scene.add(this.root);
    this.chip = makeChip(this.env); this.root.add(this.chip);
    this.traces(); this.tiles = [];
    const tools = JSON.parse(this.slot.dataset.orbit), geo = extrude(rrect(.92, .92, .2), .1, .03, 3), face = rrect(.86, .86, .17);
    const fg = new ExtrudeGeometry(face, { depth: .002, bevelEnabled: false, curveSegments: 10 }), uv = fg.attributes.uv, p = fg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / .86 + .5, p.getY(i) / .86 + .5);
    const side = new MeshPhysicalMaterial({ color: '#B3ACFB', roughness: .25, clearcoat: 1, envMap: this.env, envMapIntensity: 1 });
    tools.forEach(([name, url], i) => {
      const g = new Group(), b = new Mesh(geo, side), fm = new MeshPhysicalMaterial({ color: '#fff', roughness: .5, clearcoat: .5, clearcoatRoughness: .3, envMap: this.env, envMapIntensity: .5, emissive: '#fff', emissiveIntensity: .32 });
      const f = new Mesh(fg, fm); f.position.z = .136; g.add(b, f); g.userData = { name, i, k: 0, h: 0 }; this.root.add(g); this.tiles.push(g);
      logoTile(url).then(t => { fm.map = fm.emissiveMap = t; fm.needsUpdate = true; if (reduce) this.draw(0); }, () => {});
    });
    this.ray = new Raycaster(); this.m = new Vector2(9, 9); this.spin = 0; this.v = 0; this.over = null; let x0 = null; const s = this.slot;
    s.addEventListener('pointermove', e => { const r = this.cv.getBoundingClientRect(); this.m.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height * 2 - 1)); if (x0 !== null) { this.v = (e.clientX - x0) * .006; this.spin += this.v; x0 = e.clientX; } });
    s.addEventListener('pointerleave', () => { this.m.set(9, 9); });
    s.addEventListener('pointerdown', e => { x0 = e.clientX; try { s.setPointerCapture(e.pointerId); } catch (_) {} s.classList.add('grab'); });
    const up = e => { x0 = null; s.classList.remove('grab'); if (e.pointerType !== 'mouse') this.m.set(9, 9); }; s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up); this.held = () => x0 !== null;
  }
  /* circuit traces run out of the chip; light travels back into it */
  traces() {
    const P = [], D = [], K = [], dots = [], dk = [];
    for (let i = 0; i < 40; i++) {
      const side = i % 4, k = ((i >> 2) - 4.5) * .23, a = side * Math.PI / 2, l1 = .35 + Math.random() * .7, turn = (k >= 0 ? 1 : -1) * (.25 + Math.random() * .9), l2 = .5 + Math.random() * 1.9, r = Math.random();
      const pts = [[k, 1.5], [k, 1.5 + l1], [k + turn, 1.5 + l1 + Math.abs(turn)], [k + turn, 1.5 + l1 + Math.abs(turn) + l2]].map(([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]);
      let d = 0; for (let j = 0; j < 3; j++) { const A = pts[j], B = pts[j + 1], l = Math.hypot(A[0] - B[0], A[1] - B[1]); P.push(A[0], A[1], 0, B[0], B[1], 0); D.push(d, d + l); K.push(r, r); d += l; }
      dots.push(pts[3][0], pts[3][1], 0); dk.push(r);
    }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('d', new BufferAttribute(new Float32Array(D), 1)); g.setAttribute('k', new BufferAttribute(new Float32Array(K), 1));
    this.tu = traceU(0x6f66e0, 0xf7323f, .24, 5.2);
    const m = traceMat(this.tu);
    const dg = new BufferGeometry(); dg.setAttribute('position', new BufferAttribute(new Float32Array(dots), 3)); dg.setAttribute('a', new BufferAttribute(new Float32Array(dk).fill(.5), 1));
    const dm = dotMat(this.tu);
    this.back = new Group(); this.back.add(new LineSegments(g, m), new Points(dg, dm)); this.back.children.forEach(o => { o.renderOrder = -1; }); this.back.position.z = -.5; this.root.add(this.back);
  }
  /* 100 px = 1 unit at z 0, so the scene can sit exactly on its DOM slot */
  fit() { this.cam.position.set(0, 0, this.h / 200 / Math.tan(this.cam.fov * Math.PI / 360)); }
  draw(dt) {
    const d = dt || .016, a = this.cv.getBoundingClientRect(), b = this.slot.getBoundingClientRect(), s = b.width / 100 / 6.9; if (!b.width) return;
    this.root.position.set((b.left + b.width / 2 - a.left - a.width / 2) / 100, -(b.top + b.height / 2 - a.top - a.height / 2) / 100, 0); this.root.scale.setScalar(s);
    const q = reduce ? 1 : clamp((this.t - .3) / 1.6, 0, 1), e = 1 - Math.pow(1 - q, 4);
    this.chip.rotation.set(-.18 + this.my * .32 + Math.sin(this.t * .6) * .04, .34 + this.mx * .5 + Math.sin(this.t * .45) * .1 + (1 - e) * 2.4, 0); this.chip.position.y = Math.sin(this.t * .9) * .06; this.chip.scale.setScalar(.92 * Math.max(e, .001));
    this.back.rotation.set(this.my * .1, .1 + this.mx * .16, 0); this.tu.t.value = this.t; this.tu.px.value = this.dpr * b.width / 460; if (!reduce) this.tu.r.value = clamp((this.t - .9) * 3, 0, 9);
    if (!this.held()) { this.spin += this.v + d * .13 * (reduce || this.over ? 0 : 1); this.v *= Math.exp(-3 * d); }
    /* which tile is under the pointer */
    let hit = null; if (this.m.x < 5 && !this.held()) { this.ray.setFromCamera(this.m, this.cam); const r = this.ray.intersectObjects(this.tiles, true)[0]; hit = r ? r.object.parent : null; } this.over = hit;
    const N = this.tiles.length;
    this.tiles.forEach((g, i) => {
      const u = g.userData, inA = reduce ? 1 : clamp((this.t - .8 - i * .09) / 1.1, 0, 1), k = 1 - Math.pow(1 - inA, 3); u.h = damp(u.h, hit === g ? 1 : 0, 8, d);
      const o = i / N * 6.2832 + this.spin + (1 - k) * 1.6, R = 2.72 + (i % 2 ? .22 : -.18), y = Math.sin(o) * R * .92 + Math.sin(this.t * .8 + i) * .05, x = Math.cos(o) * R, z = Math.sin(o * 1 + .9) * 1.05;
      g.position.set(x * (k * .7 + .3), y * (k * .7 + .3), z + u.h * 1.1); g.rotation.set(-y * .1 * (1 - u.h) + this.my * .2, (x * .2 + Math.sin(this.t * .5 + i * 1.7) * .22) * (1 - u.h) + this.mx * .2, Math.sin(i * 2.3) * .14 * (1 - u.h)); g.scale.setScalar(Math.max(k, .001) * (1 + u.h * .22));
    });
    if (this.tip) { if (hit) { const v = hit.getWorldPosition(new Vector3()).project(this.cam); this.tip.textContent = hit.userData.name; this.tip.style.left = (v.x * .5 + .5) * this.w + 'px'; this.tip.style.top = (.5 - v.y * .5) * this.h + 'px'; this.tip.style.setProperty('--o', b.width / 6.9 * .72 + 'px'); } this.tip.classList.toggle('on', !!hit); }
    if (this.stage && !reduce) { this.stage.style.setProperty('--px', this.mx.toFixed(4)); this.stage.style.setProperty('--py', this.my.toFixed(4)); }
    this.gl.render(this.scene, this.cam);
  }
}

/* ---------- skills: the chip taken apart, one layer per skill ---------- */
class Layers extends View {
  build() {
    this.cards = [].slice.call(document.querySelectorAll('.m-skill')); this.cur = 0; this.g = new Group(); this.scene.add(this.g); this.pl = [];
    const geo = extrude(rrect(2.5, 2.5, .34), .1, .035, 3), off = new Color('#A8A0F0'), blank = new Color('#6D62C9');
    this.colOff = off; this.icOff = blank;
    for (let i = 0; i < 6; i++) {
      const m = new MeshPhysicalMaterial({ color: off, roughness: .16, clearcoat: 1, clearcoatRoughness: .08, envMap: this.env, envMapIntensity: .95, transparent: true, opacity: .8 }), p = new Mesh(geo, m), g = new Group();
      const top = new MeshBasicMaterial({ map: this.icon(i), transparent: true, depthWrite: false, color: blank }), q = new Mesh(new PlaneGeometry(2.2, 2.2), top); q.position.z = .14;
      g.add(p, q); g.userData = { i, k: 0, z: 0 }; p.renderOrder = q.renderOrder = 10 - i; this.g.add(g); this.pl.push(g);
    }
    this.lid = makeChip(this.env); this.lid.scale.setScalar(.82); this.g.add(this.lid); this.lid.traverse(o => { o.renderOrder = 12; });
    this.sh = new Mesh(new PlaneGeometry(5.4, 5.4), new MeshBasicMaterial({ transparent: true, depthWrite: false, map: print(256, (x, s) => { const g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); g.addColorStop(0, 'rgba(78,42,132,.42)'); g.addColorStop(.5, 'rgba(110,96,220,.16)'); g.addColorStop(1, 'rgba(110,96,220,0)'); x.fillStyle = g; x.fillRect(0, 0, s, s); }) })); this.sh.renderOrder = 0; this.g.add(this.sh);
    this.open = reduce ? 1 : 0; this.ry = 0; this.drag = 0; this.v = 0; this.ray = new Raycaster(); this.m = new Vector2(9, 9); let x0 = null, mv = 0; const cv = this.cv;
    cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); this.m.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height * 2 - 1)); if (x0 !== null) { this.v = (e.clientX - x0) * .008; mv += Math.abs(e.clientX - x0); this.drag += this.v; x0 = e.clientX; } });
    cv.addEventListener('pointerdown', e => { x0 = e.clientX; mv = 0; try { cv.setPointerCapture(e.pointerId); } catch (_) {} cv.classList.add('grab'); });
    const up = e => { x0 = null; cv.classList.remove('grab'); if (mv < 5 && e.type === 'pointerup') { this.ray.setFromCamera(this.m, this.cam); const r = this.ray.intersectObjects(this.pl, true)[0]; if (r) dispatchEvent(new CustomEvent('aimw:pick', { detail: r.object.parent.userData.i })); } };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); this.held = () => x0 !== null;
    this.cur = Math.max(this.cards.findIndex(c => c.classList.contains('on')), 0); addEventListener('aimw:skill', e => { this.cur = e.detail; if (reduce) { for (let i = 0; i < 80; i++) this.draw(.05); } });
    if (reduce) for (let i = 0; i < 80; i++) this.step(.05);
  }
  icon(i) {   // the card's own icon, printed on its layer with a few tracks round it
    const t = print(512, (x, s) => {
      x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 4; x.lineCap = 'round'; const c = s / 2;
      for (let k = 0; k < 4; k++) { x.save(); x.translate(c, c); x.rotate(k * Math.PI / 2); for (const o of [-54, -18, 18, 54]) { const y = -128 - ((o + i * 23) % 3 ? 26 : 0); x.beginPath(); x.moveTo(o, -118); x.lineTo(o, y - 34); x.lineTo(o + Math.sign(o) * 26, y - 60); x.stroke(); x.beginPath(); x.arc(o + Math.sign(o) * 26, y - 66, 6, 0, 7); x.stroke(); } x.restore(); }
    }), svg = this.cards[i] && this.cards[i].querySelector('svg');
    if (svg) { const im = new Image(); im.onload = () => { const x = t.image.getContext('2d'); x.save(); x.translate(256, 256); x.rotate(Math.PI / 4); x.drawImage(im, -95, -95, 190, 190); x.restore(); t.needsUpdate = true; if (reduce) this.draw(0); }; im.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="180" height="180" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + svg.innerHTML + '</svg>'); }
    return t;
  }
  fit() { this.cam.fov = 24; this.cam.position.set(0, 0, 15.2 * Math.max(1, .86 / this.cam.aspect)); }
  step(dt) {
    if (!reduce) this.open = clamp(this.open + dt / 1.8, 0, 1); const e = 1 - Math.pow(1 - this.open, 3), gap = .16 + .3 * e; let z = -1.75;
    for (let i = 5; i >= 0; i--) { const g = this.pl[i], u = g.userData; u.k = damp(u.k, i === this.cur && this.open > .6 ? 1 : 0, 5, dt); z += u.k * .1; u.z = z; g.position.set(u.k * .62, -u.k * .62, z); z += gap + u.k * .72;
      const m = g.children[0].material, q = g.children[1].material; m.color.copy(this.colOff).lerp(WHITE, u.k); m.opacity = .8 + .2 * u.k; m.envMapIntensity = .75 - .15 * u.k; q.color.copy(this.icOff).lerp(ROYAL, u.k);   // active layer = white with a royal icon (user, 2026-12-25)
      q.opacity = .35 + .65 * u.k; }
    this.lid.position.z = z + .22 + .16 * e + Math.sin(this.t * 1.1) * .03; this.sh.position.z = -2.05;
  }
  draw(dt) {
    const d = dt || .016; this.step(reduce ? d : dt);
    if (!this.held()) { this.drag += this.v; this.v *= Math.exp(-4 * d); this.drag = damp(this.drag, Math.round(this.drag / 6.2832) * 6.2832, .8, d); }
    this.g.rotation.set(0, 0, 0); this.g.rotateX(-1.02 - this.my * .1); this.g.rotateZ(.785 + this.mx * .16 + this.drag + (reduce ? 0 : Math.sin(this.t * .4) * .05)); this.g.position.y = -.35;
    this.gl.render(this.scene, this.cam);
  }
}

/* ---------- registration: the hero's traces run out of the form panel, light travels into it (user, 2026-12-25) ---------- */
class Board extends View {
  build() {
    this.box = this.cv.parentElement; this.form = this.box.querySelector('.lp-form'); this.tu = traceU(0xa9a2ff, 0xf7323f, .3, 9);
    this.lines = new LineSegments(new BufferGeometry(), traceMat(this.tu)); this.dots = new Points(new BufferGeometry(), dotMat(this.tu)); this.lines.frustumCulled = this.dots.frustumCulled = false; this.scene.add(this.lines, this.dots);
    this.hov = 0; this.box.addEventListener('pointermove', e => { const r = this.cv.getBoundingClientRect(); this.tu.m.value.set((e.clientX - r.left - r.width / 2) / 100, -(e.clientY - r.top - r.height / 2) / 100); this.hov = this.form.contains(e.target) ? 0 : 1; });
    this.box.addEventListener('pointerleave', () => { this.hov = 0; });
  }
  fit() {
    this.cam.position.set(0, 0, this.h / 200 / Math.tan(this.cam.fov * Math.PI / 360)); this.tu.px.value = this.dpr;
    const a = this.cv.getBoundingClientRect(), f = this.form.getBoundingClientRect(), side = f.left - a.left > a.width * .25;   // form on the right: lines run left; form underneath: lines run up
    const from = side ? f.left - a.left : f.top - a.top, span = side ? f.height : f.width, o = side ? f.top - a.top : f.left - a.left, n = Math.floor((span - 40) / 24), key = [from, span, o].map(Math.round).join();
    if (key === this.key) return; this.key = key;
    let q = 7; const rnd = () => { q = (q * 16807) % 2147483647; return q / 2147483647; }, P = [], D = [], K = [], dots = [], dk = [], put = (u, v) => side ? [(u - this.w / 2) / 100, (this.h / 2 - v) / 100] : [(v - this.w / 2) / 100, (this.h / 2 - u) / 100];
    for (let i = 0; i <= n; i++) {
      const v = o + 20 + i * (span - 40) / n, s = i < n / 2 ? -1 : 1, l1 = 20 + rnd() * 60, turn = s * (12 + rnd() * 60), l2 = 24 + rnd() * from * .24, r = rnd();
      const pts = [[from, v], [from - l1, v], [from - l1 - Math.abs(turn), v + turn], [from - l1 - Math.abs(turn) - l2, v + turn]]; let d = 0;
      for (let j = 0; j < 3; j++) { const A = pts[j], B = pts[j + 1], l = Math.hypot(A[0] - B[0], A[1] - B[1]) / 52, a = put(...A), b = put(...B); P.push(...a, 0, ...b, 0); D.push(d, d + l); K.push(r, r); d += l; }
      dots.push(...put(...pts[3]), 0); dk.push(.75 * clamp(1 - d / 8, .15, 1));
    }
    const set = (g, o) => { for (const [k, v, s] of o) g.setAttribute(k, new BufferAttribute(new Float32Array(v), s)); };
    this.lines.geometry.dispose(); this.dots.geometry.dispose(); set(this.lines.geometry = new BufferGeometry(), [['position', P, 3], ['d', D, 1], ['k', K, 1]]); set(this.dots.geometry = new BufferGeometry(), [['position', dots, 3], ['a', dk, 1]]);
  }
  draw(dt) { this.tu.t.value = this.t; if (!reduce) this.tu.r.value = Math.max(this.t - .4, 0) * 6; this.tu.glow.value = damp(this.tu.glow.value, this.hov * .5, 5, dt || .016); this.gl.render(this.scene, this.cam); }
}

/* ---------- run ---------- */
const views = [];
const io = new IntersectionObserver(es => es.forEach(e => {
  const v = views.find(q => q.cv === e.target); if (!v || v.dead) return;
  if (e.isIntersecting && !v.gl) { try { v.boot(); } catch (err) { v.dead = true; v.cv.classList.add('off'); return; } if (reduce) { v.t = 4; v.draw(0); } }
  v.on = e.isIntersecting; start();
}), { rootMargin: '120px 0px' });
document.querySelectorAll('canvas[data-scene]').forEach(cv => { const v = new ({ layers: Layers, board: Board }[cv.dataset.scene] || Hero)(cv); cv._view = v; views.push(v); io.observe(cv); });
let raf = 0, last = 0;
function loop(now) { const dt = Math.min((now - last) / 1000 || .016, .05); last = now; let any = false; for (const v of views) if (v.on && v.gl) { v.tick(dt); any = true; } raf = any && !document.hidden ? requestAnimationFrame(loop) : 0; }
function start() { if (!raf && !reduce && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } }
document.addEventListener('visibilitychange', start);
