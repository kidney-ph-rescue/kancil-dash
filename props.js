// Vehicles, obstacles, pickups, scenery and backdrops.
import { T, Kit, box, rbox, cyl, ball, cone, ring } from './kit.js';
import { ROOF, RAMP, rng } from './course.js';
const PI = Math.PI, W = 2.04;

/* ---------- vehicles ---------- */
const LIV = [['#e2412d', '#ffcf3a', '#fff2d0'], ['#178a8f', '#ffb347', '#eafbf5'], ['#f07fa9', '#fff3e6', '#7a2146'], ['#3e62c9', '#eaf0ff', '#ffcf3a']];
export function truck(kind, len, ramp) {
  const k = new Kit(1.5), z0 = ramp ? -RAMP : 0, zc = z0 - len / 2, C = LIV[kind], GL = '#22304a';
  for (const z of [z0 - 1.35, z0 - len + 1.5, ...(len > 10 ? [z0 - len + 2.6] : [])]) for (const x of [-.9, .9]) { k.add(cyl(.42, .42, .28, 18), '#1b1a20', x, .42, z, { r: [0, 0, PI / 2] }); k.add(cyl(.22, .24, .3, 12), '#d9d5ca', x, .42, z, { r: [0, 0, PI / 2] }); k.add(cyl(.08, .08, .33, 8), '#8d8a86', x, .42, z, { r: [0, 0, PI / 2] }); }
  if (kind === 2) { // bas mini
    k.add(rbox(W, 1.85, len, .22), C[0], 0, 1.35, zc); k.add(rbox(W + .04, .22, len + .02, .05), C[1], 0, .98, zc); k.add(rbox(W + .04, .07, len + .02, .03), C[2], 0, 1.17, zc);
    for (let z = z0 - 1.5; z > z0 - len + .9; z -= 1.42) { k.add(rbox(W + .06, .66, 1.16, .1), GL, 0, 1.7, z); k.add(box(W + .075, .1, .5), '#5f7ba6', 0, 1.86, z - .2, { r: [.5, 0, 0] }); }
    k.add(rbox(1.72, .84, .12, .1), GL, 0, 1.66, z0 - .01); k.add(rbox(1.1, .24, .08, .04), '#ffe9a0', 0, 2.13, z0 + .01, { glow: 1 }); k.add(rbox(1.72, .7, .1, .1), GL, 0, 1.66, z0 - len + .01);
  } else if (kind === 3) { // container lorry
    k.add(rbox(W, .22, len, .05), '#2c2a33', 0, .62, zc); k.add(rbox(W, 1.6, len - 2.3, .06), C[0], 0, 1.52, zc - 1.15);
    for (let z = z0 - 2.6; z > z0 - len + .2; z -= .42) k.add(rbox(W + .07, 1.42, .16, .05), C[0], 0, 1.5, z);
    k.add(rbox(W + .1, .34, 2.6, .04), C[1], 0, 1.62, zc - 1.2); k.add(ball(.15, 10), C[2], W / 2 + .05, 1.62, zc - 1.2, { s: [.2, 1, 1] }); k.add(ball(.15, 10), C[2], -W / 2 - .05, 1.62, zc - 1.2, { s: [.2, 1, 1] });
    k.add(rbox(W, 1.78, 2.05, .24), C[1], 0, 1.4, z0 - 1.02); k.add(rbox(W + .05, .62, .95, .1), GL, 0, 1.74, z0 - .85); k.add(rbox(1.7, .74, .14, .12), GL, 0, 1.74, z0 - .02);
  } else { // painted lorry
    k.add(rbox(W, .24, len, .05), '#2c2a33', 0, .62, zc); k.add(rbox(W, 1.56, len - 2.2, .1), C[0], 0, 1.5, zc - 1.1);
    for (let z = z0 - 2.9, i = 0; z > z0 - len + .4; z -= 1.25, i++) { k.add(rbox(W + .07, 1.5, .1, .03), C[1], 0, 1.48, z); for (const x of [-1, 1]) { k.add(box(.05, .44, .44), i % 2 ? C[2] : C[1], x * (W / 2 + .02), 1.45, z - .62, { r: [PI / 4, 0, 0] }); k.add(box(.07, .2, .2), C[0], x * (W / 2 + .02), 1.45, z - .62, { r: [PI / 4, 0, 0] }); } }
    for (const y of [.82, 2.16]) k.add(rbox(W + .08, .14, len - 2.2, .04), C[2], 0, y, zc - 1.1);
    k.add(rbox(W, 1.78, 2.05, .24), C[1], 0, 1.4, z0 - 1.02); k.add(rbox(W + .05, .64, 1, .1), GL, 0, 1.72, z0 - .85); k.add(rbox(1.7, .76, .14, .12), GL, 0, 1.72, z0 - .02); k.add(rbox(1.5, .16, .1, .04), C[0], 0, 2.18, z0 + .02);
  }
  k.add(box(.5, .5, .02), '#5f7ba6', -.4, 1.72, z0 + .062, { r: [0, 0, .5], s: [.22, 1.1, 1] });
  for (const x of [-.76, .76]) { k.add(cyl(.2, .2, .08, 14), '#c9c6bd', x, .86, z0 + .02, { r: [PI / 2, 0, 0] }); k.add(cyl(.15, .15, .1, 14), '#fff8d8', x, .86, z0 + .03, { r: [PI / 2, 0, 0], glow: 1 }); k.halo('#ffe9a8', x, .86, z0 + .16, .62, 0, .5); k.add(rbox(.12, .3, .1, .04), '#24222b', x * 1.48, 1.62, z0 - .2); k.add(box(.2, .1, .03), '#ff3b2f', x, .8, z0 - len - .01, { glow: 1 }); }
  k.add(rbox(1.9, .24, .22, .07), '#ece7da', 0, .5, z0 + .05); k.add(box(.56, .17, .05), '#17171c', 0, .52, z0 + .17); k.add(rbox(.8, .22, .06, .03), '#2c2a33', 0, .86, z0 + .02);
  k.add(rbox(W, .14, len, .06), kind === 2 ? C[1] : C[2], 0, ROOF - .07, zc);
  for (let z = z0 - 1; z > z0 - len + .6; z -= 1.6) k.add(rbox(W - .34, .05, .22, .02), C[0], 0, ROOF - .005, z);
  if (ramp) {
    const L = Math.hypot(RAMP, ROOF), a = Math.atan2(ROOF, RAMP);
    k.add(rbox(1.94, .14, L, .05), '#c08a4e', 0, ROOF / 2 - .07, -RAMP / 2, { r: [a, 0, 0] });
    for (let i = 1; i < 9; i++) k.add(rbox(1.9, .07, .15, .02), i % 2 ? '#ffcf3a' : '#8a5730', 0, ROOF * i / 9 + .03, -RAMP * i / 9, { r: [a, 0, 0] });
    for (const x of [-1, 1]) { k.add(rbox(.1, .16, L, .04), '#e2412d', x * .98, ROOF / 2, -RAMP / 2, { r: [a, 0, 0] }); k.add(rbox(.14, ROOF - .2, .14, .04), '#8a5730', x * .8, ROOF / 2 - .15, -RAMP + .2); }
  }
  return k.build();
}
function durian(k, x, y, z, r) { k.add(ball(r, 12), '#a9b63c', x, y, z); const N = 44; for (let i = 0; i < N; i++) { const u = 1 - 2 * (i + .5) / N, a = i * 2.39996, q = Math.sqrt(1 - u * u), d = new T.Vector3(q * Math.cos(a), u, q * Math.sin(a)), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d)); k.add(cone(r * .17, r * .32, 4), i % 3 ? '#8c9a2a' : '#c3cf55', x + d.x * r * 1.06, y + d.y * r * 1.06, z + d.z * r * 1.06, { r: [e.x, e.y, e.z] }); } }
export function low(v) {
  const k = new Kit(.7);
  if (v === 0) { for (let i = 0; i < 3; i++) { k.add(rbox(1.96, .15, .06, .02), i % 2 ? '#a86a38' : '#c98a4c', 0, .13 + i * .18, .4); k.add(rbox(1.96, .15, .06, .02), '#a86a38', 0, .13 + i * .18, -.4); } for (const x of [-.95, 0, .95]) k.add(rbox(.1, .58, .86, .02), '#7d4c28', x, .3, 0); k.add(box(1.8, .3, .74), '#5a3820', 0, .3, 0); for (const x of [-.62, 0, .62]) durian(k, x, .6, 0, .25); }
  else if (v === 1) { for (const x of [-.82, .82]) { k.add(rbox(.14, .84, .14, .04), '#4a4650', x, .42, 0); k.add(rbox(.16, .09, .7, .03), '#4a4650', x, .05, 0); } for (let i = 0; i < 6; i++) k.add(box(.345, .36, .1), i % 2 ? '#ffffff' : '#ff5a24', -.8625 + i * .345, .62, 0); k.add(rbox(2.1, .05, .14, .02), '#ff5a24', 0, .82, 0); k.add(rbox(2.1, .05, .14, .02), '#ff5a24', 0, .43, 0); for (const x of [-.82, .82]) { k.add(ball(.1, 10), '#ffd23f', x, .94, 0, { glow: 1 }); k.halo('#ffb02e', x, .94, .1, .5, 0, .6); } }
  else if (v === 2) { for (const [x, c] of [[-.64, '#2a86d1'], [0, '#ffc02e'], [.64, '#2a86d1']]) { k.add(cyl(.29, .29, .76, 20), c, x, .4, 0); for (const y of [.03, .28, .52, .77]) k.add(ring(.29, .026, 6.2832, 20), c, x, y, 0, { r: [PI / 2, 0, 0] }); k.add(cyl(.295, .295, .1, 20), '#ffffff', x, .4, 0); k.add(cyl(.25, .25, .02, 18), '#24303f', x, .775, 0); } }
  else { durian(k, 0, 0, 0, .5); }
  return k.build();
}
export function high(v) {
  const k = new Kit(1.6), c = [['#7b2d8b', '#ffcf3a', '#f6a5d8'], ['#d1282f', '#fff2d0', '#ffb347'], ['#0f7a6c', '#ffb347', '#bdf2df']][v];
  for (const x of [-1.06, 1.06]) { k.add(cyl(.075, .09, 2.95, 10), '#9a6236', x, 1.48, 0); k.add(ball(.13, 10), c[1], x, 3, 0); k.add(rbox(.34, .14, .5, .05), '#5a3820', x, .07, 0); }
  k.add(rbox(2.12, 1.4, .08, .03), c[0], 0, 2.0, 0); for (const y of [2.68, 1.34]) k.add(rbox(2.14, .13, .12, .03), c[1], 0, y, 0);
  for (let i = 0; i < 3; i++) { const x = -.64 + i * .64; for (let j = 0; j < 6; j++) { const a = j * PI / 3; k.add(ball(.11, 8), j % 2 ? c[1] : c[2], x + Math.cos(a) * .15, 2 + Math.sin(a) * .15, .04, { s: [1, 1, .35] }); } k.add(ball(.08, 8), '#ffffff', x, 2, .07, { s: [1, 1, .5] }); }
  for (let i = 0; i < 9; i++) k.add(cone(.09, .22, 4), i % 2 ? c[1] : c[2], -.92 + i * .23, 1.2, 0, { r: [PI, 0, 0], s: [1, 1, .4] });
  for (const x of [-.4, .4]) { k.add(rbox(.12, .34, .02, .01), '#ffffff', x, 1.6, .055, { r: [0, 0, PI] }); k.add(cone(.16, .2, 3), '#ffffff', x, 1.4 - .02, .055, { r: [PI, 0, 0], s: [1, 1, .1] }); }
  return k.build();
}

/* ---------- pickups ---------- */
export function timun() { const k = new Kit(); k.add(cyl(.37, .37, .12, 24), '#2f9a3f', 0, 0, 0, { r: [PI / 2, 0, 0] }); k.add(ring(.35, .045, 6.2832, 24), '#5cc84f', 0, 0, 0); k.add(cyl(.3, .3, .14, 22), '#d6f79a', 0, 0, 0, { r: [PI / 2, 0, 0], glow: 1 }); for (let i = 0; i < 6; i++) { const a = i * PI / 3; k.add(ball(.05, 6), '#fdffe4', Math.cos(a) * .15, Math.sin(a) * .15, 0, { s: [1, 1, 1.8], glow: 1 }); } return k; }
export function wauKit(s) {
  const k = new Kit(), g = { glow: 1 };
  k.add(ball(1, 20), '#e8364a', 0, .55 * s, 0, { s: [1.5 * s, .5 * s, .05 * s], glow: 1 }); k.add(ball(1, 18), '#ffd23f', 0, .55 * s, .015, { s: [1.15 * s, .33 * s, .055 * s], glow: 1 }); k.add(ball(1, 16), '#1f9a8f', 0, .55 * s, .03, { s: [.75 * s, .2 * s, .06 * s], glow: 1 });
  for (const x of [-1, 1]) for (let i = 0; i < 3; i++) k.add(ball(.1 * s, 8), '#ffffff', x * (.45 + i * .3) * s, .55 * s, .06 * s, { s: [1, 1, .4], glow: 1 });
  k.add(ring(.62 * s, .2 * s, PI, 20), '#2456c8', 0, -.75 * s, 0, { r: [0, 0, PI], s: [1, 1, .4], glow: 1 }); k.add(ring(.62 * s, .07 * s, PI, 20), '#ffd23f', 0, -.75 * s, .08 * s, { r: [0, 0, PI], s: [1, 1, .5], glow: 1 });
  k.add(box(.07 * s, 2.4 * s, .07 * s), '#7a4a22', 0, -.2 * s, .03, g); k.add(ball(.2 * s, 12), '#ffffff', 0, .55 * s, .06 * s, { s: [1, 1, .6], glow: 1 }); return k;
}
export function rocketKit(s) { // twin-tank rocket pack, nose up
  const k = new Kit(), g = { glow: 1 }; for (const x of [-.17, .17]) { k.add(cyl(.14 * s, .15 * s, .62 * s, 18), '#f4f6fb', x * s, 0, 0); k.add(cyl(.152 * s, .152 * s, .12 * s, 18), '#e8323b', x * s, .1 * s, 0); k.add(ball(.14 * s, 16), '#e8323b', x * s, .31 * s, 0, { s: [1, 1.5, 1] }); k.add(cyl(.08 * s, .14 * s, .13 * s, 16), '#5d6b80', x * s, -.37 * s, 0); k.add(cone(.13 * s, .2 * s, 4), '#ffcf3a', x * 1.95 * s, -.2 * s, 0, { s: [1, 1, .3] }); k.add(ball(.05 * s, 8), '#ffcf3a', x * s, .02 * s, .15 * s, g); }
  k.add(rbox(.2 * s, .34 * s, .14 * s, .04), '#2c3550', 0, .02 * s, 0); return k;
}
export function flameKit() { const k = new Kit(); for (const x of [-.17, .17]) { k.add(cone(.12, .8, 12), '#ff7a1c', x, -.4, 0, { r: [Math.PI, 0, 0], glow: 1 }); k.add(cone(.075, .52, 12), '#ffe45c', x, -.27, 0, { r: [Math.PI, 0, 0], glow: 1 }); k.halo('#ff9a3c', x, -.25, .1, .75, 0, .6); } return k; }
const HC = { magnet: '#ff5a4a', shield: '#ffcf8a', double: '#ffb02e', wau: '#6fb0ff', shoes: '#c9ff3a', rocket: '#ff7a2c' };
export const PW = {
  magnet() { const k = new Kit(); k.add(ring(.34, .13, PI, 18), '#e8323b', 0, .05, 0, { glow: 1 }); for (const x of [-.34, .34]) { k.add(cyl(.13, .13, .28, 14), '#e8323b', x, -.08, 0, { glow: 1 }); k.add(cyl(.135, .135, .16, 14), '#ffffff', x, -.28, 0, { glow: 1 }); } return k; },
  shield() { const k = new Kit(); k.add(new T.SphereGeometry(.46, 20, 10, 0, 6.3, 0, 1.6), '#9a653a', 0, -.05, 0); k.add(cyl(.46, .46, .07, 22), '#fffaf0', 0, -.06, 0); for (const [x, y] of [[.12, .22], [-.12, .22], [0, .06]]) k.add(ball(.06, 8), '#4a2c18', x, y, .36); return k; },
  double() { const k = new Kit(), g = { glow: 1 }; k.add(cyl(.48, .48, .12, 26), '#ff9d2e', 0, 0, 0, { r: [PI / 2, 0, 0], glow: 1 }); k.add(ring(.46, .05, 6.2832, 26), '#ffd76a', 0, 0, 0, g); for (const q of [.7, -.7]) k.add(box(.09, .34, .16), '#fff', -.2, 0, 0, { r: [0, 0, q], glow: 1 }); for (const y of [.18, 0, -.18]) k.add(box(.26, .07, .16), '#fff', .16, y, 0, g); k.add(box(.07, .2, .16), '#fff', .26, .09, 0, g); k.add(box(.07, .2, .16), '#fff', .06, -.09, 0, g); return k; },
  wau() { return wauKit(.42); },
  rocket() { return rocketKit(.95); },
  shoes() { const k = new Kit(), g = { glow: 1 }; for (const x of [-.24, .24]) { const z = x * .5; k.add(rbox(.3, .2, .62, .08), '#ff3d8b', x, .06, z, g); k.add(rbox(.27, .24, .26, .08), '#ff3d8b', x, .2, z + .16, g); k.add(rbox(.33, .07, .68, .03), '#ffffff', x, -.06, z, g); for (let i = 0; i < 3; i++) k.add(box(.2, .025, .05), '#ffffff', x, .175, z - .05 - i * .08, g); for (let i = 0; i < 3; i++) k.add(ring(.11, .028, 6.2832, 12), '#c9ff3a', x, -.14 - i * .08, z, { r: [PI / 2, 0, 0], glow: 1 }); } return k; },
};
for (const n in PW) { const f = PW[n]; PW[n] = () => f().halo(HC[n], 0, 0, -.12, 1.15, 0, .55); }

/* ---------- scenery ---------- */
const LEAF = ['#3f9a48', '#5cbf55', '#2f8443', '#7ad163'];
function palm(k, x, z, h, lean) { for (let i = 0; i < 9; i++) k.add(cyl(.15 - i * .006, .19 - i * .006, h / 9 + .04, 9), i % 2 ? '#a88458' : '#8f6b44', x + lean * (i / 9) ** 2, h / 18 + i * h / 9, z, { r: [0, 0, -lean * i * .012] }); const tx = x + lean; for (let i = 0; i < 11; i++) { const a = i * .5712, d = -.35 - (i % 3) * .22; for (let j = 0; j < 3; j++) { const q = .55 + j * .62; k.add(ball(1, 7), LEAF[(i + j) % 4], tx + Math.cos(a) * q, h + .12 + Math.sin(d) * q * .5 - j * j * .11, z + Math.sin(a) * q, { s: [.46 - j * .06, .05, .24 - j * .05], r: [0, -a, d - j * .22] }); } } for (let i = 0; i < 4; i++) k.add(ball(.17, 9), i % 2 ? '#b8842c' : '#6fae3c', tx + Math.cos(i * 1.6) * .24, h - .22, z + Math.sin(i * 1.6) * .24); }
function bush(k, x, z, s, c = LEAF, fl) { for (let i = 0; i < 5; i++) k.add(ball(.5 * s, 10), c[i % c.length], x + Math.cos(i * 1.3) * .42 * s, .3 * s + (i === 4 ? .24 * s : 0), z + Math.sin(i * 1.3) * .42 * s, { s: [1, .85, 1] }); if (fl) for (let i = 0; i < 7; i++) k.add(ball(.075, 7), fl, x + Math.cos(i * .9) * .62 * s, .35 * s + (i % 3) * .14 * s, z + Math.sin(i * .9) * .62 * s); }
function tree(k, x, z, h, r, c) { k.add(cyl(.18, .32, h, 10), '#7a5233', x, h / 2, z); for (let i = 0; i < 7; i++) { const a = i * 1.05; k.add(ball(r * (i === 6 ? .95 : .72), 12), c[i % c.length], x + (i === 6 ? 0 : Math.cos(a) * r * .72), h + (i === 6 ? r * .65 : (i % 2) * r * .28), z + (i === 6 ? 0 : Math.sin(a) * r * .72), { s: [1, .82, 1] }); } }
function house(k, w, roof, trim) {
  for (const x of [-1.6, 0, 1.6]) for (const z of [-1.75, 1.75]) { k.add(rbox(.24, 1.2, .24, .04), '#6f4526', x, .6, z); k.add(rbox(.4, .14, .4, .04), '#b5b0a6', x, .07, z); }
  k.add(rbox(4, .18, 4.4, .05), '#8a5730', 0, 1.26, 0); k.add(rbox(3.4, 1.95, 3.8, .05), w, 0, 2.28, 0); for (let i = 0; i < 6; i++) k.add(box(3.44, .03, 3.84), '#7a5230', 0, 1.6 + i * .28, 0);
  for (const z of [-1.02, 1.02]) { k.add(rbox(3.52, 1.05, .92, .04), trim, 0, 2.32, z); k.add(rbox(3.56, .84, .7, .02), '#ffe3a3', 0, 2.32, z, { glow: 1 }); k.add(box(3.6, .84, .05), trim, 0, 2.32, z); k.add(box(3.6, .05, .7), trim, 0, 2.32, z); for (const s of [-1, 1]) k.add(rbox(.06, .84, .34, .02), trim, -1.78, 2.32, z + s * .54, { r: [0, s * .5, 0] }); }
  k.add(rbox(.1, 1.45, .8, .03), '#7a4526', -1.72, 2.02, 0);
  k.add(new T.CylinderGeometry(.06, 3.45, 2.1, 4, 1), roof, 0, 4.25, 0, { r: [0, PI / 4, 0] }); for (let i = 0; i < 5; i++) { const q = 3.36 - i * .66; k.add(new T.CylinderGeometry(q - .06, q, .07, 4, 1), i % 2 ? roof : '#8f2c22', 0, 3.3 + i * .4, 0, { r: [0, PI / 4, 0] }); } k.add(rbox(.22, .24, 1.7, .06), '#ffcf3a', 0, 5.28, 0); for (const z of [-1, 1]) k.add(cone(.09, .5, 6), '#ffcf3a', 0, 5.55, z * .8, { r: [z * .5, 0, 0] });
  for (let i = 0; i < 4; i++) k.add(rbox(.5, .12, 1.3, .03), i % 2 ? '#a86a38' : '#8a5730', -2.2 - i * .42, 1.08 - i * .3, 0);
}
const STREET = (k, x) => { k.add(cyl(.07, .1, 4.8, 10), '#3c3a48', x, 2.4, 0); k.add(cyl(.05, .05, 1.1, 8), '#3c3a48', x - .5, 4.75, 0, { r: [0, 0, PI / 2 - .15] }); k.add(rbox(.6, .12, .26, .05), '#3c3a48', x - 1.05, 4.78, 0); k.add(rbox(.44, .06, .2, .02), '#fff3c4', x - 1.05, 4.7, 0, { glow: 1 }); k.halo('#ffd98a', x - 1.05, 4.68, .1, 1.5, 0, .55); k.halo('#ffcf7a', x - 1.2, .2, 0, 2.3, 1, .3); };
const stall = c => () => {
  const k = new Kit(1.4); k.add(rbox(2.4, .98, 3.6, .06), '#8a5532', 0, .49, 0); for (let i = 0; i < 6; i++) k.add(box(.03, .8, .52), i % 2 ? c[0] : c[1], -1.215, .5, -1.5 + i * .6); k.add(rbox(2.6, .12, 3.8, .04), '#e0ad6a', 0, 1.04, 0);
  for (const x of [-1.2, 1.2]) for (const z of [-1.8, 1.8]) k.add(cyl(.05, .05, 2.9, 8), '#51424a', x, 1.45, z);
  for (let i = 0; i < 7; i++) { k.add(rbox(3.1, .09, .56, .03), c[i % 2], 0, 3.02, -1.65 + i * .55, { r: [0, 0, .17] }); k.add(cyl(.275, .275, .05, 12, 1), c[i % 2], -1.52, 2.72, -1.65 + i * .55, { r: [0, 0, PI / 2] }); }
  const F = ['#ff7043', '#ffd54f', '#9ccc65', '#ec407a', '#ff8f5a']; for (let i = 0; i < 4; i++) { const z = -1.35 + i * .9; k.add(cyl(.36, .28, .16, 14), '#c98a4c', -.7, 1.18, z); for (let j = 0; j < 7; j++) k.add(ball(.13, 8), F[(i + (j % 2)) % 5], -.7 + Math.cos(j) * .19, 1.3 + (j === 6 ? .12 : 0), z + Math.sin(j) * .19); }
  k.add(rbox(.34, .6, .3, .1), c[0], .4, 1.55, 0); k.add(ball(.2, 12), '#d79a68', .4, 2.02, 0); k.add(ball(.21, 12), '#2a1c18', .42, 2.07, 0, { s: [1, .9, 1] });
  for (const z of [-.95, .95]) { k.add(ball(.13, 10), '#fff3b8', -.8, 2.5, z, { glow: 1 }); k.halo('#ffc46a', -.9, 2.5, z + .12, 1.25, 0, .6); } k.halo('#ffb35a', -2.1, .2, 0, 2, 1, .28); return k; };
const tower = (c, c2, h, w, q) => () => {
  const k = new Kit(3); k.add(rbox(4.6, h, 5, .12), c, 0, h / 2, 0); k.add(rbox(5, .4, 5.4, .06), c2, 0, 3, 0); k.add(rbox(4.7, 2.6, 5.1, .06), '#2b3350', 0, 1.3, 0); for (let i = 0; i < 3; i++) k.add(rbox(.06, 1.8, 1.3, .02), i % 2 ? '#8fe3ff' : '#ffe0a0', -2.37, 1.3, -1.6 + i * 1.6, { glow: 1 }); k.add(rbox(.9, .1, 5, .04), q % 2 ? '#e2412d' : '#178a8f', -2.6, 2.5, 0, { r: [0, 0, .2] });
  k.add(rbox(3.5, 1.3, 3.9, .08), c2, 0, h + .6, 0); for (let i = 0; i < 4; i++) k.add(rbox(.14, h - 3.4, .14, .03), c2, -2.32, h / 2 + 1.6, -2.4 + i * 1.6);
  for (let y = 4; y < h - .7; y += 1.15) for (let i = 0; i < 4; i++) { const lit = (i * 7 + (y * 3 | 0) + q) % 5; k.add(box(.05, .66, .8), lit ? w : '#33406b', -2.325, y, -1.8 + i * 1.2, lit ? { glow: 1 } : {}); k.add(box(.72, .66, .05), lit > 1 ? w : '#33406b', -1.7 + i * 1.13, y, 2.525, lit > 1 ? { glow: 1 } : {}); }
  if (q === 2) { k.add(cone(.34, 4.4, 8), '#dfe8f2', 0, h + 3.4, 0); k.add(ball(.13, 8), '#ff4a3a', 0, h + 5.6, 0, { glow: 1 }); k.halo('#ff5a4a', 0, h + 5.6, .1, .9, 0, .7); } else { k.add(cyl(.6, .6, .8, 12), '#c9ced8', -.8, h + 1.7, .6); k.add(cyl(.03, .03, 2, 6), '#c9ced8', 1, h + 2.2, -.6); } return k; };
export const SCN = {
  kampung: [
    () => { const k = new Kit(1.2); palm(k, 0, 0, 6.4, .9); palm(k, 1.9, -1.8, 4.8, -.7); bush(k, -.9, 1.1, 1.1, LEAF, '#ff6b8b'); return k; },
    () => { const k = new Kit(1.6); house(k, '#c98a4e', '#b8392a', '#1f7f86'); return k; },
    () => { const k = new Kit(1.6); house(k, '#8fb3a4', '#7a4a9a', '#c2543a'); bush(k, -2.6, 2.6, .8, LEAF, '#ffd23f'); return k; },
    () => { const k = new Kit(.5); k.add(box(5.6, .06, 7.4), '#8a7a4a', 0, .03, 0); for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) for (let q = 0; q < 2; q++) k.add(cone(.1, .8, 4), (i + j + q) % 2 ? '#b4d94a' : '#93c63e', -2.2 + j * 1.05 + q * .16, .4, -3.2 + i * .92, { r: [q * .3 - .15, 0, q * .35 - .17] }); for (const z of [-3.6, 3.6]) k.add(rbox(5.6, .16, .3, .05), '#6f5a34', 0, .08, z); return k; },
    () => { const k = new Kit(1); tree(k, 0, 0, 2.4, 1.7, LEAF); for (let i = 0; i < 9; i++) k.add(ball(.13, 8), '#ff4f3a', Math.cos(i * .7) * 1.6, 2.3 + (i % 3) * .5, Math.sin(i * .7) * 1.6); bush(k, 1.5, 1.6, .7); return k; },
  ],
  pantai: [
    () => { const k = new Kit(1.2); palm(k, 0, 0, 5.8, -1.3); palm(k, 1.5, 1.6, 4.4, .8); return k; },
    () => { const k = new Kit(1); const c = ['#ff5a4a', '#ffffff']; k.add(cyl(.04, .04, 2.5, 8), '#e9e3d6', 0, 1.25, 0, { r: [0, 0, .12] }); for (let i = 0; i < 10; i++) { const g = new T.ConeGeometry(1.5, .7, 2, 1, true, i * .6283, .6283); k.add(g, c[i % 2], -.15, 2.5, 0, { r: [0, 0, .12] }); } for (const z of [-.8, .9]) { k.add(rbox(1.7, .1, .62, .04), '#3aa6d1', -.2, .34, z); k.add(rbox(.7, .1, .62, .04), '#3aa6d1', .85, .56, z, { r: [0, 0, .7] }); for (const x of [-.9, .5]) k.add(rbox(.07, .34, .5, .02), '#ffffff', x, .17, z); } k.add(ball(.25, 14), '#ffcf3a', -1.5, .25, .1); return k; },
    () => { const k = new Kit(.8); k.add(ball(1, 16), '#1f8fc4', 0, .42, 0, { s: [.62, .5, 2.1] }); k.add(rbox(.9, .3, 3, .1), '#7d4c28', 0, .62, 0); k.add(rbox(1.3, .1, 3.7, .05), '#ffcf3a', 0, .62, 0); for (const z of [-2, 2]) k.add(cone(.22, .95, 8), '#e2412d', 0, .95, z, { r: [z * .24, 0, 0] }); k.add(cyl(.04, .05, 2.6, 8), '#7d4c28', 0, 1.9, .2); k.add(cone(.75, 1.7, 3), '#fff6e2', 0, 2.2, .75, { s: [.06, 1, 1] }); return k; },
    () => { const k = new Kit(1); for (let i = 0; i < 5; i++) k.add(ball(.5 + (i % 3) * .28, 9), i % 2 ? '#a59f98' : '#8d8780', -.9 + i * .55, .2, Math.sin(i * 2) * .8, { s: [1.2, .8, 1] }); k.add(ball(.2, 10), '#ff7a4a', -1.5, .2, 1.1, { s: [1.2, .7, .9] }); for (const x of [-1, 1]) { k.add(ball(.09, 8), '#ff7a4a', -1.5 + x * .28, .2, 1.3); k.add(ball(.035, 6), '#24130f', -1.5 + x * .07, .4, 1.2); } bush(k, 1.3, -.6, .7); return k; },
    () => { const k = new Kit(1.4); for (const x of [-1.3, 1.3]) for (const z of [-1.3, 1.3]) k.add(cyl(.09, .1, 2.4, 8), '#8a5730', x, 1.2, z); k.add(rbox(2.8, 1, .9, .06), '#c98a4e', -.6, .5, 0); k.add(rbox(3, .1, 1.2, .04), '#ffcf3a', -.6, 1.05, 0); k.add(cone(2.7, 1.5, 12), '#d9b05c', 0, 3.1, 0); k.add(cone(2.1, 1.3, 12), '#e6c274', 0, 3.6, 0); for (let i = 0; i < 3; i++) { k.add(cyl(.12, .09, .28, 10), ['#ff7a4a', '#7ad163', '#ff5fa2'][i], -.9, 1.24, -.4 + i * .4); } return k; },
  ],
  pasar: [stall(['#e8323b', '#fff4dc']), stall(['#178a8f', '#fff4dc']), stall(['#ff8f24', '#6b1d4a']), stall(['#7b3fc4', '#ffe45c']),
    () => { const k = new Kit(1.4); k.add(cyl(.08, .11, 5.4, 10), '#51424a', -1.6, 2.7, 0); k.add(rbox(1.3, .07, .07, .03), '#51424a', -1.6, 5.2, 0); for (const x of [-.55, .55]) for (let i = 0; i < 3; i++) { const y = 4.7 - i * .95; k.add(ball(.32, 14), ['#ff4f36', '#ffc23c'][(i + (x > 0)) % 2], -1.6 + x, y, 0, { s: [1, .85, 1], glow: 1 }); k.add(cyl(.12, .12, .1, 10), '#f7d774', -1.6 + x, y + .29, 0); k.add(cyl(.02, .02, .3, 5), '#f7d774', -1.6 + x, y - .42, 0); k.halo(i % 2 ? '#ffc23c' : '#ff6a4a', -1.6 + x, y, .3, .95, 0, .45); } bush(k, .4, 0, 1, ['#2f6b45', '#3f8a55'], '#ff6b8b'); k.halo('#ff8a5a', -1.8, .2, 0, 2, 1, .3); return k; }],
  hutan: [
    () => { const k = new Kit(2), G = ['#1f6b45', '#2f8f52', '#3fa85c']; k.add(cyl(.5, .8, 9, 12), '#6a4a34', 0, 4.5, 0); for (let i = 0; i < 6; i++) k.add(cone(.42, 2.6, 5), '#5c3f2c', Math.cos(i * 1.05) * .7, .9, Math.sin(i * 1.05) * .7, { s: [1, 1, .5], r: [Math.sin(i * 1.05) * -.28, -i * 1.05, Math.cos(i * 1.05) * .28] }); for (let i = 0; i < 9; i++) k.add(ball(1.7, 12), G[i % 3], Math.cos(i * .75) * 2, 8.6 + (i % 3) * .9, Math.sin(i * .75) * 2, { s: [1, .62, 1] }); for (let i = 0; i < 4; i++) k.add(cyl(.05, .05, 4.4, 6), '#3f8a45', -1.6 + i * .9, 6, .9, { r: [0, 0, .06 * i] }); bush(k, -1.7, .9, .9, G); return k; },
    () => { const k = new Kit(1), G = ['#2f8f52', '#54b85f', '#1f7a4c']; for (let i = 0; i < 12; i++) { const a = i * .5236; for (let j = 0; j < 3; j++) k.add(ball(1, 6), G[(i + j) % 3], Math.cos(a) * (.5 + j * .5), .55 + j * .28 - j * j * .12, Math.sin(a) * (.5 + j * .5), { s: [.42, .05, .2 - j * .04], r: [0, -a, .55 - j * .5] }); } for (const [x, z, s] of [[-1.5, 1.2, 1], [-1.9, .6, .7], [-1.2, 1.7, .55]]) { k.add(cyl(.12 * s, .16 * s, .6 * s, 10), '#fff2dc', x, .3 * s, z); k.add(new T.SphereGeometry(.45 * s, 14, 7, 0, 6.3, 0, 1.6), '#e8323b', x, .55 * s, z, { s: [1, .8, 1] }); for (let i = 0; i < 5; i++) k.add(ball(.07 * s, 7), '#ffffff', x + Math.cos(i * 1.26) * .28 * s, .8 * s, z + Math.sin(i * 1.26) * .28 * s); } return k; },
    () => { const k = new Kit(1.6), G = ['#2f8f52', '#47a862', '#6cc46a']; tree(k, 0, 0, 3.6, 2.1, G); tree(k, 1.8, -2, 2.6, 1.4, G); bush(k, -1.5, 1.6, .8, G, '#b48cff'); return k; },
    () => { const k = new Kit(1); k.add(cyl(.42, .46, 3.6, 14), '#7a5233', -.2, .44, 0, { r: [PI / 2, 0, .25] }); k.add(cyl(.34, .34, 3.64, 14), '#e0b27a', -.2, .44, 0, { r: [PI / 2, 0, .25] }); for (let i = 0; i < 6; i++) k.add(ball(.3, 9), '#4fae58', -.3 + i * .05, .84, -1.3 + i * .5, { s: [1, .35, 1] }); for (let i = 0; i < 3; i++) k.add(ball(.55 + i * .15, 9), '#7d8a84', 1.2 - i * .4, .2, 1.4 - i * 1.2); for (let i = 0; i < 6; i++) { k.add(cyl(.02, .02, .7, 5), '#2f8f52', -1.6 + i * .2, .35, 1.6 + Math.sin(i) * .3); k.add(ball(.11, 8), ['#ff7ab0', '#ffd23f'][i % 2], -1.6 + i * .2, .74, 1.6 + Math.sin(i) * .3); } return k; },
  ],
  bandar: [tower('#46588f', '#6f84c4', 13, '#ffd98a', 0), tower('#8a5490', '#c48ac4', 9.5, '#ffe9b8', 1), tower('#2f6f8a', '#6cc0d1', 17, '#a9f0ff', 2), tower('#b0655a', '#e8a88a', 11.5, '#fff0c0', 3),
    () => { const k = new Kit(1.4); STREET(k, -1.8); k.add(rbox(1.5, .5, 3.6, .12), '#a8a3b8', .2, .25, 0); for (let i = 0; i < 3; i++) bush(k, .2, -1.1 + i * 1.1, .62, LEAF, i % 2 ? '#ff6b8b' : '#ffd23f'); return k; },
    () => { const k = new Kit(1.4); k.add(rbox(1.6, .12, 3.4, .04), '#e8edf5', -.4, 2.6, 0); for (const z of [-1.5, 1.5]) k.add(cyl(.06, .06, 2.6, 8), '#5d6b80', .3, 1.3, z); k.add(rbox(.06, 1.8, 3, .02), '#7fd0e8', .36, 1.4, 0); k.add(rbox(.5, .1, 2.2, .03), '#c98a4e', -.1, .55, 0); k.add(rbox(.1, 1.5, 1, .03), '#ff5fa2', -.5, 1.35, 1.9, { glow: 1 }); k.halo('#ff7ab8', -.6, 1.35, 2, 1.5, 0, .4); k.add(rbox(.08, .5, .5, .03), '#2456c8', -1, 2.95, -1.2); return k; }],
};
export const FAR = { bandar: 4, kampung: 9, pantai: 9, pasar: 9, hutan: 9 };
export const arch = () => { const k = new Kit(), n = 17; for (const x of [-5, 5]) k.add(cyl(.09, .12, 7.4, 10), '#51424a', x, 3.7, 0); const C = ['#ff5a3c', '#ffd23f', '#5ad1c4', '#ff7ab8']; for (let i = 0; i < n; i++) { const t = i / (n - 1), x = -5 + t * 10, y = 7.3 - Math.sin(t * PI) * .8; k.add(ball(.17, 10), C[i % 4], x, y - .2, 0, { s: [1, 1.2, 1], glow: 1 }); k.halo(C[i % 4], x, y - .2, .1, .62, 0, .45); if (i < n - 1) k.add(cyl(.018, .018, .64, 5), '#2a2230', x + .31, y - .02, 0, { r: [0, 0, PI / 2] }); } return k; };
export const gate = () => { const k = new Kit(2); for (const x of [-5, 5]) { k.add(rbox(.6, 6, .6, .1), '#e2412d', x, 3, 0); k.add(rbox(.8, .3, .8, .08), '#ffcf3a', x, 6.1, 0); k.add(rbox(.9, .5, .9, .08), '#ece7da', x, .25, 0); } k.add(rbox(11.4, 1.1, .5, .1), '#178a8f', 0, 6.4, 0); k.add(rbox(11.7, .16, .6, .05), '#ffcf3a', 0, 5.86, 0); k.add(rbox(11.7, .16, .6, .05), '#ffcf3a', 0, 6.95, 0); for (let i = 0; i < 9; i++) k.add(box(.42, .42, .54), i % 2 ? '#ffcf3a' : '#ffffff', -4 + i, 6.4, 0, { r: [0, 0, PI / 4] }); for (let i = -1; i <= 1; i++) k.add(cone(i ? .9 : 1.3, i ? .9 : 1.4, 4), '#e2412d', i * 2.6, i ? 7.4 : 7.7, 0, { r: [0, PI / 4, 0], s: [1.4, 1, .5] }); return k; };
export const vines = () => { const k = new Kit(), G = ['#2f8f52', '#54b85f', '#1f7a4c']; for (let i = 0; i < 26; i++) { const t = i / 25, x = -7 + t * 14, y = 7.6 + Math.sin(t * PI) * 1.6; k.add(ball(.62, 9), G[i % 3], x, y, Math.sin(i * 1.7) * .4, { s: [1, .7, 1] }); if (i % 3 === 0) { k.add(cyl(.03, .03, 1.7 + (i % 2), 5), G[1], x, y - 1.1, 0); k.add(ball(.14, 8), i % 2 ? '#ff7ab0' : '#ffd23f', x, y - 1.9 - (i % 2) * .4, 0); } } for (const x of [-7, 7]) k.add(cyl(.4, .6, 8, 10), '#6a4a34', x, 4, 0); return k; };
export const sea = () => { const k = new Kit(); k.add(box(80, .05, 7.7), '#25a9c9', 51, .02, 0); k.add(box(12, .06, 7.7), '#5fd0d6', 14.5, .02, 0); for (let i = 0; i < 3; i++) k.add(ball(1, 10), '#f4fffb', 8.9 + Math.sin(i * 2) * .3, .04, -2.5 + i * 2.5, { s: [.8, .06, 1.8] }); for (let i = 0; i < 9; i++) k.add(ball(1, 6), '#bff3ee', 13 + i * 4.2, .06, Math.sin(i * 4) * 3, { s: [1.4, .03, .1] }); return k; };

/* ---------- far away (not bent, not fogged) ---------- */
export function hills(seed) { const k = new Kit(), R = rng(seed); for (let i = 0; i < 26; i++) { const x = -150 + i * 12 + R() * 6, s = 12 + R() * 15; k.add(ball(1, 14), '#ffffff', x, -20, -R() * 14, { s: [s, s * (.8 + R() * .75) + 12, 6], glow: 1 }); } return k; }
export function skyline() { const k = new Kit(), R = rng(9); for (let i = 0; i < 46; i++) { const h = 28 + R() * 26; k.add(box(3 + R() * 4, h, 3), '#ffffff', -120 + i * 5.3, -20 + h / 2, -R() * 8, { glow: 1 }); if (i % 6 === 2) k.add(cone(.7, 13, 5), '#ffffff', -120 + i * 5.3, -20 + h + 5, 0, { glow: 1 }); } return k; }
export function cloud(seed) { const k = new Kit(), R = rng(seed); for (let i = 0; i < 8; i++) { const s = 2 + R() * 2.4; k.add(ball(s, 12), '#ffffff', -7 + i * 2 + R(), R() * 1.6 + (i > 1 && i < 6 ? 1.6 : 0), R() * 2, { s: [1.25, .8, .8] }); } k.add(ball(1, 12), '#ffffff', 0, -.6, 0, { s: [9, 1.3, 2.4] }); return k; }
