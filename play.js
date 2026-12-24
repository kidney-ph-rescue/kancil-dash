// Shared parts of the arcade games: stage, crowd, actors and their moves, touch pads, light trail, confetti, signs.
import { T, Kit, bend, rim, curved, LIT, GLOW, box, rbox, cyl, ball, cone, ring } from './kit.js';
import { character, pose, SKINS } from './models.js';
export { T, Kit, box, rbox, cyl, ball, cone, ring, SKINS };
const PI = Math.PI; export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);

/* ---------- stage ---------- */
export function stage(o = {}) {
  const s = new T.Scene(); bend.value.set(0, 0); rim.value.set(o.rim || '#ffffff');
  const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), q = g.createLinearGradient(0, 0, 0, 256); (o.sky || ['#4aa8e8', '#d9f2ff']).forEach((k, i, a) => q.addColorStop(i / (a.length - 1), k)); g.fillStyle = q; g.fillRect(0, 0, 4, 256); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; s.background = t;
  if (o.fog) s.fog = new T.Fog(o.fog[0], o.fog[1], o.fog[2]);
  const h = new T.HemisphereLight(o.hemi || '#ffffff', o.under || '#b9a58a', o.hi || 2), d = new T.DirectionalLight(o.sun || '#fff3d6', o.si || 2.4), p = o.at || [8, 18, 6], R = o.area || 14; d.position.set(...p); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); Object.assign(d.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: 70 }); d.shadow.bias = -.0008; d.shadow.normalBias = .04; d.shadow.radius = 3; s.add(h, d, d.target); s.userData = { sun: d, hemi: h }; return s;
}
export const plain = o => curved(new T.MeshLambertMaterial(o)), flat = o => curved(new T.MeshBasicMaterial(o));
export function tex(w, h, paint, rx = 1, ry = 1) { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
export function floor(w, l, mat, x = 0, y = 0, z = 0) { const m = new T.Mesh(new T.PlaneGeometry(w, l).rotateX(-PI / 2), mat); m.position.set(x, y, z); m.receiveShadow = true; return m; }
export const disposeScene = s => { s.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m && ![LIT, GLOW].includes(m)) for (const q of [].concat(m)) if (q.map) q.map.dispose(); }); if (s.background && s.background.dispose) s.background.dispose(); };
// made-up sponsors only
export const ADS = [['KANCIL', '#0f6b52', '#ffffff'], ['TEH AIS', '#c8452c', '#fff1d0'], ['WAU AIR', '#1c4fa8', '#ffffff'], ['DURIAN+', '#3c7a1f', '#f4ff9a'], ['KOPI O', '#2a1a14', '#ffcf6a'], ['BUAYA', '#12384a', '#7bf0c0'], ['ROTI 99', '#ffb52e', '#3a1a14'], ['TIMUN', '#ffffff', '#2f8a3a']];
export function sign(text, bg, fg, w, h, size = .62, glow) { const W = Math.min(1024, Math.round(w / h * 128)), t = tex(W, 128, (g, a, b) => { g.fillStyle = bg; g.fillRect(0, 0, a, b); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; let f = b * size; do { g.font = '400 ' + f + 'px Bagel,system-ui,sans-serif'; f -= 3; } while (g.measureText(text).width > a * .9 && f > 12); g.fillText(text, a / 2, b * .53); }); return new T.Mesh(new T.PlaneGeometry(w, h), glow ? flat({ map: t }) : plain({ map: t })); }

/* ---------- crowd: three swaying groups ---------- */
const FANS = ['#e8505b', '#ffcf3a', '#3f8fe0', '#ffffff', '#43b581', '#ff8a3c', '#b07ae0', '#26324a', '#f7a8c4'];
export class Crowd {
  constructor(scene, spots) {
    const one = (() => { const k = new Kit(); k.add(cyl(.17, .24, .62, 7), '#ffffff', 0, .32, 0); for (const x of [-1, 1]) k.add(cyl(.05, .05, .42, 4), '#ffffff', x * .24, .5, -.06, { r: [.5, 0, x * .3] }); return Kit.geo(k.l); })(), hd = (() => { const k = new Kit(); k.add(ball(.17, 8), '#d9a074', 0, .8, 0); k.add(ball(.18, 8), '#2a1c18', 0, .85, .035, { s: [1, .9, 1] }); return Kit.geo(k.l); })(), o = new T.Object3D(), c = new T.Color(); this.g = [];
    for (let k = 0; k < 3; k++) { const list = spots.filter((_, i) => i % 3 === k), a = new T.InstancedMesh(one, LIT, list.length), b = new T.InstancedMesh(hd, LIT, list.length), g = new T.Group(); list.forEach(([x, y, z, r], i) => { o.position.set(x, y, z); o.rotation.set(0, r || 0, 0); o.scale.setScalar(.95 + (i * 7 % 5) * .04); o.updateMatrix(); a.setMatrixAt(i, o.matrix); b.setMatrixAt(i, o.matrix); a.setColorAt(i, c.set(FANS[(i * 5 + k * 2) % FANS.length])); b.setColorAt(i, c.set(['#ffffff', '#e8c0a0', '#b98a6a'][i % 3])); }); a.frustumCulled = b.frustumCulled = false; g.add(a, b); scene.add(g); this.g.push(g); } this.e = 0;
  }
  cheer(v = 1) { this.e = Math.max(this.e, v); }
  tick(t, dt) { this.e = Math.max(0, this.e - dt * .35); this.g.forEach((g, i) => g.position.y = Math.abs(Math.sin(t * (3 + this.e * 7) + i * 1.1)) * (.03 + this.e * .24)); }
}

/* ---------- actors ---------- */
export function actor(skin, racket) {
  const g = character(SKINS[skin] ? skin : 0), u = g.userData; g.remove(u.board); u.act = null; u.at = 0; for (const s of u.shoes) s.visible = false;
  if (racket) { const k = new Kit(), c = racket; k.add(cyl(.022, .026, .26, 8), '#2a2430', 0, -.1, 0); k.add(cyl(.011, .011, .36, 6), '#dfe5ee', 0, -.4, 0); k.add(ring(.15, .014, PI * 2, 24), c, 0, -.72, 0, { s: [.86, 1.12, 1] }); for (let i = -4; i <= 4; i++) { const h = Math.sqrt(Math.max(0, 1 - (i / 5) ** 2)); k.add(box(.004, .32 * h, .004), '#ffffff', i * .026, -.72, 0); k.add(box(.25 * h, .004, .004), '#ffffff', 0, -.72 + i * .033, 0); } const m = k.mesh(); m.scale.setScalar(1.25); u.racket = m; if (u.arms) { m.position.set(0, u.bird ? -.4 : -.5, -.03); m.rotation.x = .5; u.arms[1].add(m); } else if (u.head) { m.position.set(.12, .1, -.42); m.rotation.set(-.5, 0, 1.9); u.head.add(m); } else { m.position.set(.5, .8, -.1); m.rotation.z = 2.4; u.body.add(m); } }
  return g;
}
export const LEN = { smash: .5, over: .5, under: .46, serve: .55, bump: .5, set: .5, spike: .62, block: .7, dive: .75, toss: .5 };
export const start = (g, a) => { g.userData.act = a; g.userData.at = 0; };
// st: { run: 0..1 speed, face: radians, air: height off the floor, ready: 1, win, lose }
export function animate(g, t, st, dt) {
  const u = g.userData, B = u.body, run = st.run || 0; pose(g, t, run > .08 ? { rate: 6 + run * 11, lean: 0, air: st.air > .15 } : st.air > .15 ? { air: 1, rate: .01 } : { idle: 1 }, dt); if (run <= .08 && u.kind !== 'human') B.scale.set(1, 1, 1);
  if (st.face !== undefined) { let d = st.face - g.rotation.y; while (d > PI) d -= PI * 2; while (d < -PI) d += PI * 2; g.rotation.y += d * Math.min(1, dt * 14); }
  g.rotation.x = 0; g.rotation.z = 0; let p = 1, a = u.act; if (a) { u.at += dt; p = u.at / (LEN[a] || .5); if (p >= 1) { u.act = a = null; } }
  const A = u.arms, two = (x, z) => { A[0].rotation.set(x, 0, z); A[1].rotation.set(x, 0, -z); }, hit = Math.max(0, Math.sin(Math.min(1, p) * PI));
  if (st.win) { const j = Math.abs(Math.sin(t * 6 + (u.phase || 0))); g.position.y = (st.base || 0) + j * .45; if (A) { A[0].rotation.set(0, 0, -2.7 + Math.sin(t * 12) * .2); A[1].rotation.set(0, 0, 2.7 - Math.sin(t * 12) * .2); } else if (u.head) u.head.rotation.x = -.4; return; }
  if (st.lose) { if (u.head) u.head.rotation.set(-.5 + Math.sin(t * 2) * .04, Math.sin(t * 1.3) * .2, 0); if (A) two(-.05, .06); return; }
  if (A) {
    if (!a) { if (st.ready) { if (u.racket) { A[1].rotation.set(1.35, 0, -.1); A[0].rotation.set(.75, 0, .25); } else if (st.up) two(2.9, .12); else two(.75, .22); } }
    else if (a === 'smash' || a === 'over' || a === 'spike') { const x = p < .3 ? mix(1.6, 3.9, ease(p / .3)) : p < .55 ? mix(3.9, .5, ease((p - .3) / .25)) : mix(.5, 1.3, (p - .55) / .45); A[1].rotation.set(x, 0, -.12); A[0].rotation.set(p < .4 ? 2.6 : mix(2.6, .4, Math.min(1, (p - .4) / .3)), 0, .2); B.rotation.x = p < .3 ? .22 * p / .3 : mix(.22, -.32, Math.min(1, (p - .3) / .25)) * (p > .7 ? (1 - p) / .3 : 1); }
    else if (a === 'under' || a === 'serve') { const x = p < .3 ? mix(.6, -1, ease(p / .3)) : p < .65 ? mix(-1, 2.3, ease((p - .3) / .35)) : mix(2.3, 1.35, (p - .65) / .35); A[1].rotation.set(x, 0, -.15); A[0].rotation.set(1, 0, .3); B.rotation.x = -.18 * hit; }
    else if (a === 'bump') { two(mix(.95, 1.55, hit), .33); B.position.y -= .16 * hit; B.rotation.x = -.2; u.legs.forEach((l, i) => l.rotation.z = (i ? 1 : -1) * .3); }
    else if (a === 'set' || a === 'toss') { two(2.45 + hit * .5, .28 - hit * .16); B.position.y -= .1 * (1 - hit); }
    else if (a === 'block') two(3.05, -.06);
    else if (a === 'dive') { const q = p < .25 ? p / .25 : p > .75 ? (1 - p) / .25 : 1; B.rotation.x = -1.25 * q; B.position.y = mix(B.position.y, -.42, q); B.position.z = .3 * q; two(2.8, .2); u.legs.forEach(l => l.rotation.x = -.2 * q); if (u.head) u.head.rotation.x = .8 * q; }
  } else if (a && u.head) { u.head.rotation.x = a === 'under' || a === 'bump' ? .5 * hit : p < .3 ? .5 * p / .3 : mix(.5, -.7, Math.min(1, (p - .3) / .25)) * (p > .7 ? (1 - p) / .3 : 1); if (a !== 'bump') { B.rotation.x = .5 * hit; u.legs[0].rotation.x = u.legs[1].rotation.x = 1.1 * hit; } if (a === 'dive') B.position.z = -.4 * hit; }
  else if (a) { B.scale.y = 1 + .25 * hit; B.rotation.x = -.4 * hit; }
}

/* ---------- light trail behind a ball ---------- */
export class Trail {
  constructor(scene, n = 18) { this.n = n; this.p = []; const g = this.g = new T.BufferGeometry(); this.a = new Float32Array(n * 6); this.c = new Float32Array(n * 6); g.setAttribute('position', new T.BufferAttribute(this.a, 3)); g.setAttribute('color', new T.BufferAttribute(this.c, 3)); const I = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(I); this.m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .75, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); this.m.frustumCulled = false; scene.add(this.m); this.col = new T.Color('#5fd0ff'); this.w = .12; }
  clear() { this.p.length = 0; }
  tick(x, y, z, cam, on) {
    if (on) { this.p.unshift([x, y, z]); if (this.p.length > this.n) this.p.pop(); } else if (this.p.length) this.p.pop(); this.m.visible = this.p.length > 2; if (!this.m.visible) return; const v = new T.Vector3(), d = new T.Vector3(), s = new T.Vector3();
    for (let i = 0; i < this.n; i++) { const k = Math.min(i, this.p.length - 1), a = this.p[k], b = this.p[Math.min(k + 1, this.p.length - 1)], e = this.p[Math.max(0, k - 1)]; d.set(e[0] - b[0], e[1] - b[1], e[2] - b[2]); v.set(...a).sub(cam.position); s.crossVectors(d, v).normalize().multiplyScalar(this.w * (1 - i / this.n * .75)); const f = Math.max(0, 1 - i / (this.p.length - 1)) ** 1.4; for (const [j, q] of [[0, 1], [1, -1]]) { const o = (i * 2 + j) * 3; this.a[o] = a[0] + s.x * q; this.a[o + 1] = a[1] + s.y * q; this.a[o + 2] = a[2] + s.z * q; this.c[o] = this.col.r * f; this.c[o + 1] = this.col.g * f; this.c[o + 2] = this.col.b * f; } } this.g.attributes.position.needsUpdate = this.g.attributes.color.needsUpdate = true;
  }
}
/* ---------- little cubes: dust, sand, confetti ---------- */
export class Bits {
  constructor(scene, n = 160) { const k = new Kit(); k.add(box(.08, .08, .08), '#ffffff', 0, 0, 0, { glow: 1 }); this.m = new T.InstancedMesh(Kit.geo(k.g), GLOW, n); this.m.frustumCulled = false; this.n = n; this.p = []; for (let i = 0; i < n; i++) this.m.setColorAt(i, new T.Color('#fff')); this.m.count = 0; scene.add(this.m); this.o = new T.Object3D(); }
  burst(x, y, z, cols, n, pow = 3, up = 1, life = .7, g = 11) { for (let i = 0; i < n && this.p.length < this.n; i++) this.p.push({ x, y, z, a: (Math.random() - .5) * pow * 2, b: (Math.random() * pow + .6) * up, c: (Math.random() - .5) * pow * 2, t: life * (.6 + Math.random() * .7), g, k: new T.Color(cols[i % cols.length]) }); }
  confetti(w, h, l) { for (let i = 0; i < 4 && this.p.length < this.n; i++) this.p.push({ x: (Math.random() - .5) * w, y: h, z: (Math.random() - .5) * l, a: (Math.random() - .5), b: -1, c: (Math.random() - .5), t: 4, g: .5, k: new T.Color(['#ffcf3a', '#ff5fa2', '#5fd0f0', '#7be07a', '#ffffff'][Math.random() * 5 | 0]) }); }
  tick(dt) { const o = this.o; this.p = this.p.filter(p => (p.t -= dt) > 0 && p.y > -.2); this.p.forEach((p, i) => { p.b -= p.g * dt; p.x += p.a * dt; p.y += p.b * dt; p.z += p.c * dt; o.position.set(p.x, p.y, p.z); o.rotation.set(p.t * 8, p.t * 6, 0); o.scale.setScalar(Math.min(1.3, p.t * 2.6)); o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); this.m.setColorAt(i, p.k); }); this.m.count = this.p.length; this.m.instanceMatrix.needsUpdate = this.m.instanceColor.needsUpdate = true; }
}

/* ---------- touch pad: a stick on the left, shot buttons on the right. rot = the player sits opposite ---------- */
export class Pad {
  constructor(root, o) {
    this.v = { x: 0, y: 0 }; this.arm = null; this.rot = !!o.rot; this.keys = {}; this.o = o; const e = this.el = document.createElement('div'); e.className = 'pad' + (o.rot ? ' rot' : '') + (o.cls ? ' ' + o.cls : ''); if (o.rect) Object.assign(e.style, o.rect);
    e.innerHTML = '<div class="stz"><div class="stk"><i></i></div></div><div class="bts">' + o.buttons.map(b => '<button class="bt b' + b.at + '" data-b="' + b.id + '"><svg viewBox="0 0 24 24">' + (b.ic || '') + '</svg><span>' + b.label + '</span></button>').join('') + '</div>'; root.append(e);
    const z = e.querySelector('.stz'), st = e.querySelector('.stk'), kn = st.firstChild; let id = null, ox = 0, oy = 0; const sg = () => this.rot ? -1 : 1;
    const mv = ev => { let x = (ev.clientX - ox) * sg(), y = (ev.clientY - oy) * sg(); const l = Math.hypot(x, y), m = 46; if (l > m) { x *= m / l; y *= m / l; } kn.style.transform = 'translate(' + x + 'px,' + y + 'px)'; const q = Math.hypot(x, y) / m; this.v = q < .18 ? { x: 0, y: 0 } : { x: x / m, y: y / m }; };
    z.onpointerdown = ev => { if (id !== null) return; ev.preventDefault(); id = ev.pointerId; try { z.setPointerCapture(id); } catch (e) {} const r = st.getBoundingClientRect(); ox = r.left + r.width / 2; oy = r.top + r.height / 2; if (Math.hypot(ev.clientX - ox, ev.clientY - oy) > 80) { ox = ev.clientX; oy = ev.clientY; } st.classList.add('on'); mv(ev); };
    z.onpointermove = ev => { if (ev.pointerId === id) mv(ev); }; z.onpointerup = z.onpointercancel = z.onlostpointercapture = ev => { if (ev.pointerId !== id) return; id = null; this.v = { x: 0, y: 0 }; kn.style.transform = ''; st.classList.remove('on'); };
    for (const b of e.querySelectorAll('.bt')) { let pid = null, bx = 0, by = 0; b.onpointerdown = ev => { ev.preventDefault(); if (pid !== null) return; pid = ev.pointerId; try { b.setPointerCapture(pid); } catch (e) {} bx = ev.clientX; by = ev.clientY; this.press(b.dataset.b); b.classList.add('on'); }; b.onpointermove = ev => { if (ev.pointerId !== pid || !this.arm) return; const x = (ev.clientX - bx) * sg() / 55, y = (ev.clientY - by) * sg() / 55; if (Math.hypot(x, y) > .25) { this.arm.ax = clamp(x, -1, 1); this.arm.ay = clamp(y, -1, 1); } }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = ev => { if (ev.pointerId !== pid) return; pid = null; b.classList.remove('on'); this.release(b.dataset.b); }; }
    const K = o.keys; this.kd = ev => { if (!K || ev.target.tagName === 'INPUT') return; if (K.btn[ev.code]) { ev.preventDefault(); if (!ev.repeat) this.press(K.btn[ev.code]); } else if (K.dir[ev.code]) { ev.preventDefault(); this.keys[ev.code] = 1; this.kv(); } }; this.ku = ev => { if (!K) return; if (K.btn[ev.code]) this.release(K.btn[ev.code]); else if (K.dir[ev.code]) { delete this.keys[ev.code]; this.kv(); } }; addEventListener('keydown', this.kd); addEventListener('keyup', this.ku);
  }
  kv() { let x = 0, y = 0; for (const k in this.keys) { x += this.o.keys.dir[k][0]; y += this.o.keys.dir[k][1]; } const l = Math.hypot(x, y) || 1; this.v = { x: x / l, y: y / l }; }
  press(id) { this.arm = { id, t: performance.now(), held: true }; if (this.o.onPress) this.o.onPress(id); }
  release(id) { if (this.arm && this.arm.id === id && this.arm.held) { this.arm.held = false; this.arm.end = performance.now() + 340; } }
  // the shot the player is asking for right now
  want() { const a = this.arm; if (!a) return null; const n = performance.now(); if (!a.held && n > a.end) { this.arm = null; return null; } return { id: a.id, age: (n - a.t) / 1000, ax: a.ax ?? this.v.x, ay: a.ay ?? this.v.y }; }
  clear() { this.arm = null; }
  glow(id) { if (this.gl === id) return; this.gl = id; for (const b of this.el.querySelectorAll('.bt')) b.classList.toggle('gl', b.dataset.b === id); }
  off() { removeEventListener('keydown', this.kd); removeEventListener('keyup', this.ku); this.el.remove(); }
}
export const KEY1 = b => ({ dir: { KeyA: [-1, 0], KeyD: [1, 0], KeyW: [0, -1], KeyS: [0, 1], ...(b.solo ? { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } : {}) }, btn: b.a }), KEY2 = b => ({ dir: { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }, btn: b });
