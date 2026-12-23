// Everything you can see: models, scenery, lighting, camera.
import * as T from './three.min.js';
import { LANE, ROOF, RAMP, VIEW, ZONE, rng } from './course.js';

const bend = { value: new T.Vector2(0, -0.0016) };
function curved(mat) {
  mat.onBeforeCompile = s => {
    s.uniforms.uBend = bend;
    s.vertexShader = 'uniform vec2 uBend;\n' + s.vertexShader.replace('#include <project_vertex>',
      '#include <project_vertex>\nfloat bz = min(0., mvPosition.z + 10.); mvPosition.xy += uBend * bz * bz; gl_Position = projectionMatrix * mvPosition;');
  };
  return mat;
}
const LIT = curved(new T.MeshLambertMaterial({ vertexColors: true }));
const GLOW = curved(new T.MeshBasicMaterial({ vertexColors: true }));
const GHOST = curved(new T.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: .62 }));

const box = (x, y, z) => new T.BoxGeometry(x, y, z);
const cyl = (a, b, h, n = 10) => new T.CylinderGeometry(a, b, h, n);
const ball = (r, n = 12) => new T.SphereGeometry(r, n, Math.max(6, n * .7 | 0));
const cone = (r, h, n = 10) => new T.ConeGeometry(r, h, n);

class Kit {
  constructor() { this.l = [[], [], []]; this.g = [[], [], []]; }
  add(geo, color, x = 0, y = 0, z = 0, o = {}) {
    const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(...(o.r || [0, 0, 0]))), new T.Vector3(...(o.s || [1, 1, 1])));
    const g = (geo.index ? geo.toNonIndexed() : geo).applyMatrix4(m), c = new T.Color(color), t = o.glow ? this.g : this.l;
    const p = g.attributes.position.array, n = g.attributes.normal.array;
    for (let i = 0; i < p.length; i++) { t[0].push(p[i]); t[1].push(n[i]); }
    for (let i = 0; i < p.length; i += 3) t[2].push(c.r, c.g, c.b);
    return this;
  }
  static geo(t) { const g = new T.BufferGeometry(); ['position', 'normal', 'color'].forEach((k, i) => g.setAttribute(k, new T.Float32BufferAttribute(t[i], 3))); return g; }
  build() { const o = []; if (this.l[0].length) o.push([Kit.geo(this.l), LIT]); if (this.g[0].length) o.push([Kit.geo(this.g), GLOW]); return o; }
  mesh(mat) { const g = new T.Group(); for (const [a, m] of this.build()) { const q = new T.Mesh(a, mat || m); q.frustumCulled = false; g.add(q); } return g; }
}
const inst = parts => { const g = new T.Group(); for (const [a, m] of parts) { const q = new T.Mesh(a, m); q.frustumCulled = false; g.add(q); } return g; };

/* ---------- Kancil ---------- */
export const SKINS = [
  { name: 'Kancil', cost: 0, coat: '#b9683a', dark: '#7d3f22', belly: '#ffe9cf', sash: '#f4b92e', trim: '#c8252c' },
  { name: 'Pandan', cost: 150, coat: '#6fae55', dark: '#3f7a35', belly: '#f0f8d8', sash: '#ffffff', trim: '#e8588a' },
  { name: 'Bunga Raya', cost: 300, coat: '#e2506a', dark: '#9c2440', belly: '#ffe3e6', sash: '#2c7d4f', trim: '#f7cf3d' },
  { name: 'Malam', cost: 500, coat: '#3a4a86', dark: '#212a57', belly: '#c9d6ff', sash: '#ff8a3c', trim: '#ffe27a' },
  { name: 'Emas', cost: 1000, coat: '#f0b522', dark: '#b87a08', belly: '#fff6cf', sash: '#8a1c3c', trim: '#ffffff' },
];
export function kancil(skin, ghost) {
  const s = SKINS[skin] || SKINS[0], M = ghost ? GHOST : null, root = new T.Group(), body = new T.Group(); root.add(body);
  const b = new Kit();
  b.add(ball(.5, 18), s.coat, 0, .92, .08, { s: [.72, .74, 1.12] });
  b.add(ball(.47, 16), s.belly, 0, .82, .06, { s: [.66, .68, 1.06] });
  b.add(cyl(.385, .385, .2, 20), s.sash, 0, .93, -.02, { r: [Math.PI / 2, 0, 0] });
  b.add(cyl(.392, .392, .05, 20), s.trim, 0, .93, -.02, { r: [Math.PI / 2, 0, 0] });
  for (const x of [-.14, .14]) for (const z of [.28, .46]) b.add(ball(.05, 6), s.belly, x * 1.2, 1.2 - (z - .28) * .5, z, { s: [1, .5, 1] });
  body.add(b.mesh(M));
  const head = new T.Group(); head.position.set(0, 1.18, -.42); body.add(head);
  const h = new Kit();
  h.add(cyl(.17, .23, .6, 14), s.coat, 0, .04, .06, { r: [-.42, 0, 0] }); h.add(ball(.235, 12), s.coat, 0, -.2, .16);
  h.add(ball(.31, 16), s.coat, 0, .36, -.14, { s: [.92, .92, 1] });
  h.add(ball(.19, 12), s.belly, 0, .27, -.4, { s: [.9, .72, 1.1] });
  h.add(ball(.07, 8), '#2a1712', 0, .32, -.6);
  for (const x of [-1, 1]) {
    h.add(ball(.1, 10), '#ffffff', x * .2, .42, -.33); h.add(ball(.075, 10), '#24130f', x * .225, .42, -.375); h.add(ball(.026, 6), '#ffffff', x * .235, .455, -.44);
  }
  head.add(h.mesh(M));
  const ears = [-1, 1].map(x => { const e = new T.Group(); e.position.set(x * .2, .58, -.06); const k = new Kit(); k.add(ball(.15, 10), s.coat, 0, .16, 0, { s: [.7, 1.45, .4] }); k.add(ball(.1, 8), '#f3a493', 0, .16, -.04, { s: [.65, 1.4, .3] }); e.add(k.mesh(M)); e.rotation.z = -x * .5; head.add(e); return e; });
  const tail = new T.Group(); tail.position.set(0, 1.08, .6); { const k = new Kit(); k.add(ball(.13, 8), s.dark, 0, .1, .03, { s: [.8, 1.5, .5] }); k.add(ball(.11, 8), '#fffaf0', 0, .09, .07, { s: [.8, 1.5, .5] }); tail.add(k.mesh(M)); } body.add(tail);
  const legs = [[-.2, -.3], [.2, -.3], [-.2, .42], [.2, .42]].map(([x, z]) => { const l = new T.Group(); l.position.set(x, .74, z); const k = new Kit(); k.add(cyl(.1, .055, .6, 8), s.coat, 0, -.28, 0); k.add(cyl(.065, .075, .15, 8), '#38201a', 0, -.665, 0); l.add(k.mesh(M)); body.add(l); return l; });
  root.userData = { body, head, ears, tail, legs };
  return root;
}
export function pose(k, t, st) {
  const u = k.userData, a = t * 15;
  if (st.idle) { u.body.position.y = Math.sin(t * 2.2) * .015; u.body.rotation.set(0, 0, 0); u.body.scale.setScalar(1); u.legs.forEach(l => l.rotation.x = 0); u.head.rotation.set(Math.sin(t * 1.1) * .06, Math.sin(t * .7) * .35, 0); u.ears.forEach((e, i) => e.rotation.x = Math.sin(t * 5 + i) > .93 ? .4 : 0); u.tail.rotation.x = Math.sin(t * 6) * .2; return; }
  const sl = st.slide ? 1 : 0; u.sl = (u.sl || 0) + (sl - (u.sl || 0)) * .35;
  const air = st.air ? 1 : 0;
  u.legs.forEach((l, i) => { const f = i < 2 ? 0 : Math.PI * .85; l.rotation.x = air ? (i < 2 ? 1.1 : -1.1) : Math.sin(a + f + (i % 2) * .5) * .95 * (1 - u.sl) + u.sl * (i < 2 ? 1.45 : -1.45); });
  u.body.position.y = air ? 0 : Math.abs(Math.sin(a)) * .11 * (1 - u.sl) - u.sl * .46;
  u.body.rotation.x = air ? .12 : Math.sin(a + .6) * .08 * (1 - u.sl); u.body.rotation.z = st.lean || 0; u.body.rotation.y = -(st.lean || 0) * .8;
  u.head.rotation.set(u.sl * .75 - Math.sin(a) * .06, 0, 0); u.head.position.y = 1.18 - u.sl * .12;
  u.ears.forEach((e, i) => e.rotation.x = .5 + Math.sin(a + i) * .22); u.tail.rotation.x = Math.sin(a) * .4;
}

/* ---------- Sang Buaya, the crocodile ---------- */
function buaya() {
  const g = new T.Group(), b = new Kit(), G1 = '#3f8f55', G2 = '#2b6b40', Y = '#e9e6a6';
  b.add(ball(.8, 14), G1, 0, .75, .9, { s: [.95, .7, 1.5] }); b.add(ball(.74, 12), Y, 0, .62, .82, { s: [.9, .62, 1.5] });
  for (let i = 0; i < 5; i++) b.add(cone(.16, .32, 4), G2, 0, 1.3 - Math.abs(i - 1.6) * .07, .1 + i * .4);
  b.add(cone(.42, 1.7, 8), G1, 0, .65, 2.6, { r: [Math.PI / 2, 0, 0] });
  const top = new T.Group(), k = new Kit(); top.position.set(0, .95, -.1);
  k.add(box(.95, .32, 1.7), G1, 0, .1, -.8); k.add(box(.7, .16, .4), G2, 0, .28, -1.45);
  for (const x of [-1, 1]) { k.add(ball(.2, 10), G1, x * .3, .36, -.15); k.add(ball(.14, 10), '#fff6c8', x * .32, .4, -.27); k.add(ball(.07, 8), '#1c1410', x * .33, .4, -.39); for (let i = 0; i < 5; i++) k.add(cone(.07, .18, 4), '#ffffff', x * .4, -.12, -.3 - i * .3, { r: [Math.PI, 0, 0] }); }
  top.add(k.mesh()); b.add(box(.85, .2, 1.55), Y, 0, .72, -.85);
  g.add(b.mesh(), top); g.userData.jaw = top; return g;
}

/* ---------- obstacles ---------- */
const DARK = '#2c2a33';
function truck(kind, len, ramp) {
  const k = new Kit(), z0 = ramp ? -RAMP : 0, zc = z0 - len / 2, W = 2.02;
  const C = [['#d8432f', '#f7c948', '#fff2d0'], ['#1f7f86', '#ffb347', '#e9fbf5'], ['#ef7fa8', '#fff3e6', '#7a2146']][kind];
  k.add(box(W + .24, .03, len + .3), '#26242c', 0, .02, zc);
  for (let z = z0 - 1.3; z > z0 - len; z -= (len - 2.6)) for (const x of [-.92, .92]) { k.add(cyl(.4, .4, .26, 12), '#1c1b20', x, .4, z, { r: [0, 0, Math.PI / 2] }); k.add(cyl(.18, .18, .28, 8), '#c9c6bd', x, .4, z, { r: [0, 0, Math.PI / 2] }); }
  if (kind === 2) { // bas
    k.add(box(W, 1.75, len), C[0], 0, 1.25, zc); k.add(box(W + .03, .2, len + .03), C[1], 0, .95, zc);
    for (let z = z0 - 1.6; z > z0 - len + 1; z -= 1.5) k.add(box(W + .05, .62, 1.12), '#2b3a55', 0, 1.62, z);
    k.add(box(1.7, .8, .06), '#2b3a55', 0, 1.58, z0 + .02); k.add(box(1.1, .22, .08), '#ffe9a0', 0, 2.12, z0 + .02, { glow: 1 });
  } else {
    k.add(box(W, .25, len), DARK, 0, .55, zc); k.add(box(W, 1.55, len - 2.2), C[0], 0, 1.42, zc - 1.1);
    for (let z = z0 - 3; z > z0 - len; z -= 1.3) k.add(box(W + .06, 1.5, .1), C[1], 0, 1.4, z);
    k.add(box(W + .05, .16, len - 2.2), C[2], 0, 2.12, zc - 1.1); k.add(box(W + .05, .16, len - 2.2), C[2], 0, .72, zc - 1.1);
    k.add(box(W, 1.7, 2), C[1], 0, 1.36, z0 - 1); k.add(box(W + .04, .7, 1.1), '#2b3a55', 0, 1.65, z0 - .8); k.add(box(1.66, .72, .06), '#2b3a55', 0, 1.65, z0 + .02);
  }
  for (const x of [-.72, .72]) k.add(cyl(.17, .17, .08, 10), '#fff6cf', x, .8, z0 + .04, { r: [Math.PI / 2, 0, 0], glow: 1 });
  k.add(box(1.7, .22, .16), '#e8e4da', 0, .48, z0 + .06); k.add(box(.62, .2, .05), '#17171c', 0, .52, z0 + .16);
  k.add(box(W, .16, len), kind === 2 ? C[1] : C[2], 0, ROOF - .08, zc);
  for (let z = z0 - 1; z > z0 - len + .5; z -= 1.6) k.add(box(W - .3, .05, .28), C[kind === 2 ? 0 : 1], 0, ROOF, z);
  if (ramp) {
    const L = Math.hypot(RAMP, ROOF), a = Math.atan2(ROOF, RAMP);
    k.add(box(1.9, .14, L), '#b57a43', 0, ROOF / 2 - .06, -RAMP / 2, { r: [a, 0, 0] });
    for (let i = 1; i < 8; i++) k.add(box(1.9, .07, .16), i % 2 ? '#f7c948' : '#8a5730', 0, ROOF * i / 8 + .04, -RAMP * i / 8, { r: [a, 0, 0] });
    for (const x of [-.8, .8]) k.add(box(.12, ROOF - .2, .12), '#8a5730', x, ROOF / 2 - .15, -RAMP + .2);
  }
  return k.build();
}
function low(v) {
  const k = new Kit(); k.add(box(2.1, .03, 1.1), '#26242c', 0, .02, 0);
  if (v === 0) { // durian crate
    for (let i = 0; i < 3; i++) k.add(box(1.9, .15, .8), i % 2 ? '#a86a38' : '#c68647', 0, .12 + i * .17, 0);
    for (const x of [-.62, 0, .62]) { k.add(ball(.27, 7), '#a7b23a', x, .66, 0); for (let i = 0; i < 9; i++) { const a = i * 2.4, y = Math.sin(i * .7); k.add(cone(.055, .13, 4), '#7f8c24', x + Math.cos(a) * .24, .7 + y * .1, Math.sin(a) * .24, { r: [Math.sin(a) * 1.3, 0, -Math.cos(a) * 1.3] }); } }
  } else if (v === 1) { // road-work barrier
    for (const x of [-.8, .8]) k.add(box(.14, .8, .5), '#4a4650', x, .4, 0);
    for (let i = 0; i < 6; i++) k.add(box(.34, .34, .12), i % 2 ? '#ffffff' : '#ee5a24', -.85 + i * .34, .64, 0);
    k.add(ball(.1, 8), '#ffcf3f', -.8, .9, 0, { glow: 1 }); k.add(ball(.1, 8), '#ffcf3f', .8, .9, 0, { glow: 1 });
  } else { // drums
    for (const [x, c] of [[-.62, '#2f7fc1'], [0, '#e6b422'], [.62, '#2f7fc1']]) { k.add(cyl(.29, .29, .78, 14), c, x, .39, 0); k.add(cyl(.305, .305, .05, 14), '#ffffff', x, .55, 0); k.add(cyl(.305, .305, .05, 14), '#ffffff', x, .25, 0); }
  }
  return k.build();
}
function high(v) {
  const k = new Kit(), c = [['#7b2d8b', '#f6c445'], ['#c8252c', '#fff2d0'], ['#136f63', '#ffb347']][v];
  for (const x of [-1.05, 1.05]) { k.add(cyl(.07, .08, 2.9, 8), '#8a5730', x, 1.45, 0); k.add(ball(.12, 8), c[1], x, 2.95, 0); }
  k.add(box(2.1, 1.45, .09), c[0], 0, 2.0, 0); k.add(box(2.12, .14, .12), c[1], 0, 2.68, 0); k.add(box(2.12, .1, .12), c[1], 0, 1.33, 0);
  for (let i = 0; i < 3; i++) { const x = -.62 + i * .62; k.add(box(.32, .32, .12), c[1], x, 2, 0, { r: [0, 0, Math.PI / 4] }); k.add(box(.15, .15, .15), c[0], x, 2, 0, { r: [0, 0, Math.PI / 4] }); }
  for (let i = 0; i < 9; i++) k.add(cone(.09, .2, 3), c[1], -.92 + i * .23, 1.2, 0, { r: [Math.PI, 0, 0] });
  return k.build();
}

/* ---------- pickups ---------- */
function timun() { const k = new Kit(); k.add(cyl(.36, .36, .13, 18), '#2f8a3a', 0, 0, 0, { r: [Math.PI / 2, 0, 0] }); k.add(cyl(.3, .3, .15, 18), '#c9f28a', 0, 0, 0, { r: [Math.PI / 2, 0, 0], glow: 1 }); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; k.add(ball(.05, 5), '#fbffd9', Math.cos(a) * .15, Math.sin(a) * .15, 0, { s: [1, 1, 1.9], glow: 1 }); } return k; }
const PW = {
  magnet() { const k = new Kit(); k.add(new T.TorusGeometry(.34, .13, 8, 14, Math.PI), '#e23b3b', 0, .05, 0, { glow: 1 }); for (const x of [-.34, .34]) { k.add(cyl(.13, .13, .28, 10), '#e23b3b', x, -.08, 0, { glow: 1 }); k.add(cyl(.135, .135, .16, 10), '#ffffff', x, -.28, 0, { glow: 1 }); } return k; },
  shield() { const k = new Kit(); k.add(new T.SphereGeometry(.46, 14, 8, 0, 6.3, 0, 1.6), '#8a5a34', 0, -.05, 0); k.add(cyl(.45, .45, .06, 16), '#fffaf0', 0, -.06, 0); k.add(ball(.07, 6), '#4a2c18', .12, .3, .28); k.add(ball(.07, 6), '#4a2c18', -.12, .3, .28); return k; },
  double() { const k = new Kit(), g = { glow: 1 }; k.add(cyl(.48, .48, .12, 20), '#ff9d2e', 0, 0, 0, { r: [Math.PI / 2, 0, 0], glow: 1 }); k.add(box(.09, .34, .16), '#fff', -.2, 0, 0, { r: [0, 0, .7], glow: 1 }); k.add(box(.09, .34, .16), '#fff', -.2, 0, 0, { r: [0, 0, -.7], glow: 1 }); for (const y of [.18, 0, -.18]) k.add(box(.26, .07, .16), '#fff', .16, y, 0, g); k.add(box(.07, .2, .16), '#fff', .26, .09, 0, g); k.add(box(.07, .2, .16), '#fff', .06, -.09, 0, g); return k; },
  wau() { return wauKit(.42); },
};
function wauKit(s) { // wau bulan, the moon kite
  const k = new Kit(), g = { glow: 1 };
  k.add(ball(1, 14), '#e8364a', 0, .55 * s, 0, { s: [1.5 * s, .5 * s, .06 * s], glow: 1 }); k.add(ball(1, 12), '#ffd23f', 0, .55 * s, .02, { s: [1.05 * s, .3 * s, .07 * s], glow: 1 });
  k.add(new T.TorusGeometry(.62 * s, .2 * s, 6, 16, Math.PI), '#2456a8', 0, -.75 * s, 0, { r: [0, 0, Math.PI], glow: 1 });
  k.add(box(.07 * s, 2.4 * s, .07 * s), '#7a4a22', 0, -.2 * s, .03, g); k.add(ball(.2 * s, 8), '#ffffff', 0, .55 * s, .07 * s, g); return k;
}

/* ---------- scenery ---------- */
function palm(k, x, z, h, lean) { for (let i = 0; i < 6; i++) k.add(cyl(.15 - i * .01, .19 - i * .01, h / 6 + .05, 7), i % 2 ? '#a07a50' : '#8d6942', x + lean * (i / 6) ** 2, h / 12 + i * h / 6, z); const tx = x + lean, c = ['#3f9a48', '#57b152', '#2f8443']; for (let i = 0; i < 9; i++) { const a = i * .7; k.add(ball(1, 6), c[i % 3], tx + Math.cos(a) * 1.05, h - .1 - (i % 2) * .22, z + Math.sin(a) * 1.05, { s: [1.3, .09, .3], r: [0, -a, -.42 - (i % 2) * .2] }); } for (let i = 0; i < 3; i++) k.add(ball(.18, 6), '#b8842c', tx + Math.cos(i * 2) * .24, h - .3, z + Math.sin(i * 2) * .24); }
const SCN = {
  kampung: [
    () => { const k = new Kit(); palm(k, 0, 0, 6.2, .9); palm(k, 1.8, -1.6, 4.6, -.6); k.add(ball(.8, 8), '#4ea04b', -.9, .3, .9, { s: [1.2, .8, 1] }); return k; },
    () => { const k = new Kit(), w = '#c98a4e'; for (const x of [-1.6, 1.6]) for (const z of [-1.7, 1.7]) k.add(box(.22, 1.2, .22), '#6f4526', x, .6, z); k.add(box(3.8, .2, 4.2), '#8a5730', 0, 1.25, 0); k.add(box(3.4, 1.9, 3.8), w, 0, 2.25, 0); for (let i = 0; i < 5; i++) k.add(box(3.46, .05, 3.86), '#a86d38', 0, 1.6 + i * .36, 0); for (const z of [-1, 1]) { k.add(box(3.5, .95, .8), '#2f7f86', 0, 2.3, z); k.add(box(3.54, .75, .6), '#ffe1a1', 0, 2.3, z, { glow: 1 }); } k.add(new T.CylinderGeometry(.05, 3.3, 2, 4, 1), '#b23a2a', 0, 4.15, 0, { r: [0, Math.PI / 4, 0] }); k.add(box(.24, .24, 2), '#f4b92e', 0, 5.1, 0); k.add(box(1.4, .15, 1.2), '#8a5730', -2.4, .85, 0); k.add(box(.9, .15, 1.2), '#8a5730', -3, .42, 0); return k; },
    () => { const k = new Kit(); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) k.add(cone(.24, .75, 5), (i + j) % 2 ? '#a8cf45' : '#8cbf3c', -1.8 + j * 1.2, .35, -3 + i * 1.2); k.add(box(5, .08, 7.6), '#7a9a4a', 0, .03, 0); return k; },
    () => { const k = new Kit(); for (let i = 0; i < 7; i++) { const a = i * .9; k.add(ball(1, 6), i % 2 ? '#63bd4f' : '#4aa546', Math.cos(a) * .7, 1.7 + (i % 3) * .3, Math.sin(a) * .7, { s: [.95, .1, .36], r: [0, -a, .75] }); } k.add(cyl(.17, .24, 1.7, 8), '#9cbf5a', 0, .85, 0); k.add(ball(.3, 8), '#f2d13c', .3, 1.35, .3, { s: [.8, 1.2, .8] }); for (let i = 0; i < 3; i++) k.add(ball(.7, 8), '#3f9147', -1.4 + i * 1.3, .3, 1.5 - i, { s: [1, .8, 1] }); return k; },
  ],
  pasar: [
    ...[['#e23b3b', '#fff4dc'], ['#1f8f8a', '#fff4dc'], ['#f08a24', '#6b1d4a']].map(c => () => { const k = new Kit(); k.add(box(2.4, 1, 3.6), '#7c4a2a', 0, .5, 0); k.add(box(2.5, .12, 3.8), '#d9a565', 0, 1.05, 0); for (const x of [-1.2, 1.2]) for (const z of [-1.8, 1.8]) k.add(box(.1, 2.9, .1), '#51424a', x, 1.45, z); for (let i = 0; i < 6; i++) k.add(box(3.1, .1, .7), c[i % 2], 0, 3, -1.75 + i * .7, { r: [0, 0, .16] }); for (let i = 0; i < 6; i++) k.add(cyl(.35, .35, .08, 8, 1), c[i % 2], -1.5, 2.72, -1.75 + i * .7, { r: [0, 0, Math.PI / 2] }); for (let i = 0; i < 8; i++) k.add(ball(.24, 7), ['#ff7043', '#ffd54f', '#9ccc65', '#ec407a'][i % 4], -.6 + (i % 2) * .8, 1.25, -1.4 + (i >> 1) * .9); k.add(ball(.16, 8), '#fff0b0', -.5, 2.5, -.9, { glow: 1 }); k.add(ball(.16, 8), '#fff0b0', -.5, 2.5, .9, { glow: 1 }); return k; }),
    () => { const k = new Kit(); k.add(cyl(.08, .1, 5.2, 8), '#51424a', -1.6, 2.6, 0); for (let i = 0; i < 4; i++) { k.add(ball(.34, 10), ['#ff5a3c', '#ffc23c'][i % 2], -1.6, 4.9 - i * .85, 0, { s: [1, .85, 1], glow: 1 }); k.add(cyl(.12, .12, .1, 8), '#f7d774', -1.6, 5.2 - i * .85, 0); } k.add(ball(.8, 8), '#2f6b45', .4, .5, 0); return k; },
  ],
  bandar: [
    ...[['#46588f', 13, '#ffd98a'], ['#7a4f86', 9, '#ffe9b8'], ['#2f6f86', 17, '#a9f0ff']].map(([c, h, w], q) => () => { const k = new Kit(); k.add(box(4.6, h, 5), c, 0, h / 2, 0); k.add(box(4.9, .5, 5.3), '#e9d9c4', 0, .9, 0); k.add(box(3.4, 1.2, 3.8), c, 0, h + .6, 0); for (let y = 2.4; y < h - .6; y += 1.3) for (let i = 0; i < 4; i++) { if ((i * 7 + y * 3 + q | 0) % 4 === 0) continue; k.add(box(.06, .7, .7), w, -2.31, y, -1.8 + i * 1.2, { glow: 1 }); k.add(box(.7, .7, .06), w, -1.7 + i * 1.1, y, 2.51, { glow: 1 }); } if (q === 2) k.add(cone(.3, 4, 6), '#dfe8f2', 0, h + 3, 0); return k; }),
    () => { const k = new Kit(); k.add(cyl(.07, .1, 5, 8), '#3c3a48', -1.8, 2.5, 0); k.add(box(1.2, .1, .14), '#3c3a48', -2.3, 5, 0); k.add(ball(.2, 8), '#fff3c4', -2.8, 4.88, 0, { glow: 1 }); k.add(box(1.4, .5, 3.4), '#8d8fa3', .2, .25, 0); for (let i = 0; i < 3; i++) k.add(ball(.62, 8), '#3f8f55', .2, .85, -1.1 + i * 1.1); return k; },
  ],
};
const arch = () => { const k = new Kit(), n = 13; for (const x of [-4.9, 4.9]) k.add(cyl(.1, .12, 7.4, 8), '#51424a', x, 3.7, 0); for (let i = 0; i < n; i++) { const t = i / (n - 1), x = -4.9 + t * 9.8, y = 7.3 - Math.sin(t * Math.PI) * .7; k.add(ball(.2, 8), ['#ff5a3c', '#ffd23f', '#5ad1c4'][i % 3], x, y - .2, 0, { s: [1, 1.15, 1], glow: 1 }); if (i < n - 1) k.add(box(.84, .03, .03), '#2a2230', x + .41, y, 0); } return k; };

const ZONES = ['kampung', 'pasar', 'bandar'];
const LOOK = {
  kampung: { top: '#2f9fd8', low: '#ffe6b0', ground: '#79b84c', edge: '#c99a5c', hemi: ['#ffffff', '#a6b86a', 2.1], sun: ['#fff0cc', 2.3] },
  pasar: { top: '#1c1446', low: '#8a3a6e', ground: '#4a3458', edge: '#6b4a63', hemi: ['#b9a4ff', '#7a3a4a', 2.0], sun: ['#ffb27a', 1.5] },
  bandar: { top: '#4b3a8c', low: '#ff9d6b', ground: '#6a6484', edge: '#9a93ad', hemi: ['#ffd9c9', '#5a5080', 2.0], sun: ['#ffc08a', 2.2] },
};

export class World {
  constructor(canvas) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.dpr = Math.min(devicePixelRatio || 1, 2); r.setPixelRatio(this.dpr);
    const s = this.s = new T.Scene(); s.fog = new T.Fog('#ffe6b0', 45, VIEW - 8);
    this.cam = new T.PerspectiveCamera(60, 1, .1, 260);
    this.hemi = new T.HemisphereLight(); this.sun = new T.DirectionalLight(); this.sun.position.set(5, 9, 6); s.add(this.hemi, this.sun);
    this.sky = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() } }, vertexShader: 'varying float h;void main(){h=position.y;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: 'varying float h;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.05,1.,h)),1.);\n#include <colorspace_fragment>\n}' });
    const sky = new T.Mesh(new T.PlaneGeometry(2, 2), this.sky); sky.frustumCulled = false; sky.renderOrder = -10; s.add(sky);
    const strip = (w, x, y, mat) => { const m = new T.Mesh(new T.PlaneGeometry(w, 170, 1, 60).rotateX(-Math.PI / 2), mat); m.position.set(x, y, -65); m.frustumCulled = false; s.add(m); return m; };
    this.gMat = curved(new T.MeshLambertMaterial()); this.eMat = curved(new T.MeshLambertMaterial());
    strip(120, 0, -.06, this.gMat); strip(9.6, 0, -.03, this.eMat);
    this.road = this.roadTex(); strip(7.4, 0, 0, curved(new T.MeshLambertMaterial({ map: this.road })));
    this.proto = {}; this.free = {}; this.live = new Map(); this.sc = []; this.scGen = -20;
    const coin = timun().build(); this.coinM = coin.map(([g, m]) => { const i = new T.InstancedMesh(g, m, 160); i.frustumCulled = false; s.add(i); return i; });
    this.blob = new T.Mesh(new T.CircleGeometry(.62, 20).rotateX(-Math.PI / 2), curved(new T.MeshBasicMaterial({ color: '#120d18', transparent: true, opacity: .38, depthWrite: false }))); s.add(this.blob);
    this.croc = buaya(); this.croc.scale.setScalar(.66); s.add(this.croc); this.croc.visible = false;
    this.kite = wauKit(1).mesh(); s.add(this.kite); this.kite.visible = false;
    this.bub = new T.Mesh(ball(1.05, 18), new T.MeshBasicMaterial({ color: '#ffe0a8', transparent: true, opacity: .28, depthWrite: false })); s.add(this.bub); this.bub.visible = false;
    this.parts = []; const pg = Kit.geo((() => { const k = new Kit(); k.add(box(.16, .16, .16), '#ffffff', 0, 0, 0, { glow: 1 }); return k.g; })()); this.pm = new T.InstancedMesh(pg.scale(.75, .75, .75), GLOW, 90); this.pm.frustumCulled = false; for (let i = 0; i < 90; i++) this.pm.setColorAt(i, new T.Color('#fff')); s.add(this.pm);
    this.ghosts = new Map(); this.shake = 0; this.cx = 0; this.cy = 0; this.mix = 0; this.o = new T.Object3D();
    this.setSkin(0); this.resize(); addEventListener('resize', () => this.resize());
  }
  roadTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 512; const g = c.getContext('2d'), R = rng(5);
    g.fillStyle = '#5a5566'; g.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 900; i++) { g.fillStyle = R() < .5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.07)'; g.fillRect(R() * 256, R() * 512, 2 + R() * 4, 2 + R() * 4); }
    const px = 256 / 7.4; g.fillStyle = '#ffd766'; g.fillRect(5, 0, 5, 512); g.fillRect(246, 0, 5, 512);
    g.fillStyle = '#f4efe6'; for (const x of [-LANE / 2, LANE / 2]) for (let y = 0; y < 512; y += 256) g.fillRect(128 + x * px - 2.5, y + 40, 5, 130);
    const t = new T.CanvasTexture(c); t.wrapT = T.RepeatWrapping; t.repeat.set(1, 170 / 14); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  resize() { const w = innerWidth, h = innerHeight; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.tall = w < h; this.cam.fov = this.tall ? 64 : 50; this.cam.updateProjectionMatrix(); }
  setSkin(i) { if (this.me) this.s.remove(this.me); this.me = kancil(i); this.s.add(this.me); }
  take(key, make) { const f = this.free[key]; let m = f && f.pop(); if (!m) { m = inst(this.proto[key] || (this.proto[key] = make())); m.userData.key = key; this.s.add(m); } m.visible = true; m.rotation.set(0, 0, 0); return m; }
  give(m) { m.visible = false; (this.free[m.userData.key] || (this.free[m.userData.key] = [])).push(m); }
  reset() { for (const m of this.live.values()) this.give(m); this.live.clear(); for (const e of this.sc) this.give(e.m); this.sc = []; this.scGen = -20; this.parts = []; this.croc.visible = false; this.cx = 0; this.cy = 0; this.crocZ = 9; for (const g of this.ghosts.values()) this.s.remove(g.k); this.ghosts.clear(); }
  scenery(d) {
    while (this.scGen < d + VIEW + 5) {
      const g = this.scGen, z = ZONES[Math.floor(Math.max(0, g) / ZONE) % 3], R = rng(Math.floor(g * 13) + 77), list = SCN[z];
      for (const side of [-1, 1]) {
        const i = Math.floor(R() * list.length), m = this.take(z + i, () => list[i]().build()), out = z === 'bandar' && i < 3 ? 8.4 : z === 'pasar' ? 5.9 : 7.2;
        m.position.x = side * (out + R() * 1.4); m.rotation.y = side < 0 ? Math.PI : 0; this.sc.push({ m, d: g + (side > 0 ? 3 : 0) });
        if (z !== 'pasar') { const j = Math.floor(R() * list.length), q = this.take(z + j, () => list[j]().build()); q.position.x = side * (14.5 + R() * 5); q.rotation.y = side < 0 ? Math.PI : 0; this.sc.push({ m: q, d: g + 2 }); }
      }
      if (z === 'pasar' && Math.floor(g / 7.5) % 3 === 0) { const m = this.take('arch', () => arch().build()); m.position.x = 0; this.sc.push({ m, d: g }); }
      this.scGen += 7.5;
    }
    this.sc = this.sc.filter(e => { if (e.d < d - 14) { this.give(e.m); return false; } e.m.position.z = -(e.d - d); return true; });
  }
  mood(d) {
    const i = Math.floor(d / ZONE), f = Math.max(0, Math.min(1, ((d % ZONE) - ZONE + 70) / 70)), A = LOOK[ZONES[i % 3]], B = LOOK[ZONES[(i + 1) % 3]];
    const c = (o, a, b) => o.set(a).lerp(this.tmp || (this.tmp = new T.Color()), 0) && o.lerp(this.tmp.set(b), f);
    c(this.sky.uniforms.a.value, A.top, B.top); c(this.sky.uniforms.b.value, A.low, B.low); c(this.s.fog.color, A.low, B.low);
    c(this.gMat.color, A.ground, B.ground); c(this.eMat.color, A.edge, B.edge);
    c(this.hemi.color, A.hemi[0], B.hemi[0]); c(this.hemi.groundColor, A.hemi[1], B.hemi[1]); c(this.sun.color, A.sun[0], B.sun[0]);
    this.hemi.intensity = A.hemi[2] + (B.hemi[2] - A.hemi[2]) * f; this.sun.intensity = A.sun[1] + (B.sun[1] - A.sun[1]) * f;
    bend.value.x = Math.sin(d / 170) * .0011;
  }
  burst(x, y, z, colors, n, pow = 4) { for (let i = 0; i < n && this.parts.length < 90; i++) this.parts.push({ x, y, z, vx: (Math.random() - .5) * pow * 2, vy: Math.random() * pow * 1.3 + 1, vz: (Math.random() - .5) * pow, t: .55 + Math.random() * .35, c: new T.Color(colors[i % colors.length]) }); }
  ghost(p, run, dt) {
    let g = this.ghosts.get(p.id); if (!g || g.skin !== p.skin) { if (g) this.s.remove(g.k); g = { k: kancil(p.skin, true), d: p.d, x: 0, y: 0, skin: p.skin }; this.s.add(g.k); this.ghosts.set(p.id, g); }
    if (!p.dead && p.at) { const aim = p.d + Math.min(.6, (performance.now() - p.at) / 1000) * (run.v || 14); g.d += (run.v || 14) * dt; g.d += (aim - g.d) * Math.min(1, dt * 6); } else g.d += (p.d - g.d) * Math.min(1, dt * 6);
    g.x += (p.lane * LANE - g.x) * Math.min(1, dt * 14); g.y += (p.y - g.y) * Math.min(1, dt * 14);
    const z = -(g.d - run.d); g.k.visible = z < 5 && z > -95; g.k.position.set(g.x, g.y, z); pose(g.k, this.t, { air: p.y > .15 && p.y < 2, slide: p.slide }); g.k.rotation.z = p.dead ? 1.4 : 0;
    if (!g.k.visible) return null;
    const v = this.tv || (this.tv = new T.Vector3()); v.set(g.x, g.y + 2.35, z).applyMatrix4(this.cam.matrixWorldInverse); const bz = Math.min(0, v.z + 10); v.x += bend.value.x * bz * bz; v.y += bend.value.y * bz * bz; if (v.z > -1) return null; v.applyMatrix4(this.cam.projectionMatrix);
    return { x: (v.x + 1) / 2, y: (1 - v.y) / 2, far: -z };
  }
  // draws one frame. mode: 'menu' | 'run' | 'over'
  draw(run, mode, dt) {
    this.t = (this.t || 0) + dt; const d = run.d, me = this.me; this.scenery(d); this.mood(d); this.road.offset.y = (d % 14) / 14;
    const seen = new Set();
    for (const o of run.obs) {
      const s = run.start(o); if (s > d + VIEW) continue; seen.add(o); let m = this.live.get(o);
      if (!m) { m = o.len ? this.take('t' + o.skin + '_' + o.len + (o.ramp ? 'r' : ''), () => truck(o.skin, o.len, o.ramp)) : this.take(o.k + o.skin, () => (o.k === 'low' ? low : high)(o.skin)); this.live.set(o, m); }
      m.position.set(o.l * LANE, 0, -(s - d));
    }
    let n = 0; const O = this.o;
    for (const i of run.items) {
      const x = i.x === undefined ? i.l * LANE : i.x, z = -(i.d - d); if (z < -VIEW || i.got) continue;
      if (i.k === 'coin') { if (n < 160) { O.position.set(x, i.y, z); O.rotation.set(0, this.t * 3.2 + i.d * .12, 0); O.scale.setScalar(1); O.updateMatrix(); for (const c of this.coinM) c.setMatrixAt(n, O.matrix); n++; } }
      else { seen.add(i); let m = this.live.get(i); if (!m) { m = this.take('p' + i.k, () => PW[i.k]().build()); this.live.set(i, m); } m.position.set(x, i.y + .25 + Math.sin(this.t * 4) * .12, z); m.rotation.y = Math.sin(this.t * 2.4) * .9; m.scale.setScalar(1.35); }
    }
    for (const c of this.coinM) { c.count = n; c.instanceMatrix.needsUpdate = true; }
    for (const [o, m] of this.live) if (!seen.has(o)) { m.scale.setScalar(1); this.give(m); this.live.delete(o); }
    // player
    const lean = Math.max(-.35, Math.min(.35, (run.x - run.lane * LANE) * .22));
    me.position.set(run.x, run.y, 0);
    if (mode === 'over') { this.fall = Math.min(1, (this.fall || 0) + dt * 3.2); me.rotation.x = 0; me.rotation.z = this.fall * 1.45; me.position.y = run.y + Math.sin(this.fall * Math.PI) * .9; me.position.z = this.fall * 1.1; }
    else { this.fall = 0; me.rotation.set(0, 0, 0); pose(me, this.t, mode === 'menu' ? { idle: 1 } : { air: !run.grounded, slide: run.slide > 0, lean }); }
    me.visible = !(mode === 'run' && run.inv > 0 && Math.floor(this.t * 14) % 2);
    const fl = run.pw.wau ? 0 : run.floor(); this.blob.position.set(run.x, fl + .035, me.position.z); this.blob.scale.setScalar(Math.max(.4, 1 - (run.y - fl) * .16));
    this.kite.visible = !!run.pw.wau; if (run.pw.wau) { this.kite.position.set(run.x, run.y + 3.1, -.6); this.kite.rotation.set(-.35, 0, Math.sin(this.t * 3) * .1); }
    this.bub.visible = !!run.pw.shield && mode === 'run'; if (this.bub.visible) { this.bub.position.set(run.x, run.y + .95, 0); this.bub.scale.setScalar(1 + Math.sin(this.t * 5) * .03); }
    // crocodile
    const want = mode === 'over' ? 2.9 : mode === 'run' && (run.wobble > 0 || run.time < 2.2) ? 3 : 9; this.crocZ = (this.crocZ || 9) + (want - (this.crocZ || 9)) * Math.min(1, dt * (want > 5 ? 1.2 : 5));
    this.croc.visible = this.crocZ < 7.5 && mode !== 'menu' && !run.pw.wau; if (this.croc.visible) { this.croc.position.set(run.x * .85, Math.abs(Math.sin(this.t * 11)) * .12, this.crocZ); this.croc.userData.jaw.rotation.x = .18 + Math.abs(Math.sin(this.t * 9)) * .4; this.croc.rotation.z = Math.sin(this.t * 11) * .06; }
    // particles
    let q = 0; const back = mode === 'run' ? run.v * dt : 0;
    this.parts = this.parts.filter(p => (p.t -= dt) > 0);
    for (const p of this.parts) { p.vy -= 13 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt + back * .3; O.position.set(p.x, p.y, p.z); O.rotation.set(p.t * 9, p.t * 7, 0); O.scale.setScalar(Math.min(1.2, p.t * 2.4)); O.updateMatrix(); this.pm.setMatrixAt(q, O.matrix); this.pm.setColorAt(q++, p.c); }
    this.pm.count = q; this.pm.instanceMatrix.needsUpdate = true; if (this.pm.instanceColor) this.pm.instanceColor.needsUpdate = true;
    // camera: swings from the front portrait into the chase view
    this.mix += ((mode === 'menu' ? 0 : 1) - this.mix) * Math.min(1, dt * 3.4); const e = this.mix;
    this.cx += (run.x * .72 - this.cx) * Math.min(1, dt * 9); this.cy += (run.y * .72 - this.cy) * Math.min(1, dt * 5); this.shake = Math.max(0, this.shake - dt * 2.4);
    const sx = (Math.random() - .5) * this.shake * .5, tall = this.tall, a = (1 - e) * 2.65, rad = tall ? 5.9 : 6;
    const px = Math.sin(a) * rad, pz = Math.cos(a) * rad, cy = 1.5 + e * (tall ? 3.5 : 2.9) + this.cy * e;
    this.cam.position.set(this.cx * e + px * (1 - e) + sx, cy, pz * (1 - e) + e * (tall ? 6.9 : 7.1));
    this.cam.lookAt(this.cx * e + (tall ? 0 : 2.3) * (1 - e) + sx, (tall ? .95 : 1.1) * (1 - e) + e * (1.5 + this.cy), -e * 6.5);
    this.r.render(this.s, this.cam);
    // step resolution down on slow phones
    if (mode === 'run') { this.ft = (this.ft || 16) * .97 + dt * 1000 * .03; this.fc = (this.fc || 0) + 1; if (this.fc > 120 && this.ft > 24 && this.dpr > .8) { this.dpr *= .8; this.r.setPixelRatio(this.dpr); this.resize(); this.fc = 0; } }
  }
}
