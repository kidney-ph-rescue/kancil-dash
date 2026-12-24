// Everything you can ride. Each ride costs cucumbers once and works the same way in a run: 20 seconds, one free crash.
import { T, Kit, box, rbox, cyl, ball, cone, ring } from './kit.js';
const PI = Math.PI, R = (n, g, cost, t, o = {}) => ({ name: n, group: g, cost, t, ...o });
// order matters (saves and online rooms use the number): only add to the end
export const RIDES = [
  R('Classic', 'Boards', 0, 'deck', { auto: 1, p: 'stripe' }),
  R('Elantra', 'Cars', 1200, 'car', { shape: 'sedan', c: '#ffffff', roof: '#0d0d11', rim: '#17171b', lamp: '#d9f3ff', tail: '#ff2c2c', kit: 1, wing: 'duck', under: '#ffffff' }),
  R('Api', 'Boards', 120, 'deck', { c: '#1d1b22', c2: '#ff7a1c', c3: '#ffd23f', p: 'flame' }),
  R('Ombak', 'Boards', 120, 'deck', { c: '#1c7fc4', c2: '#8fe3f2', c3: '#ffffff', p: 'wave' }),
  R('Rimba', 'Boards', 120, 'deck', { c: '#2f7a45', c2: '#7ad163', c3: '#d8f59a', p: 'dots' }),
  R('Kayu Jati', 'Boards', 100, 'deck', { c: '#a8693a', c2: '#d79a5c', c3: '#7a4526', p: 'wood', top: '#c48448' }),
  R('Galaksi', 'Boards', 180, 'deck', { c: '#3a2478', c2: '#ff8ff0', c3: '#8fe8ff', p: 'stars', top: '#160f3a' }),
  R('Batik', 'Boards', 180, 'deck', { c: '#7a2146', c2: '#ffcf3a', c3: '#5ad1c4', p: 'flower', top: '#4a1230' }),
  R('Dam Haji', 'Boards', 150, 'deck', { c: '#e2352f', c2: '#ffffff', c3: '#17161b', p: 'check' }),
  R('Belang', 'Boards', 150, 'deck', { c: '#ffffff', c2: '#17161b', c3: '#17161b', p: 'zebra', top: '#ffffff' }),
  R('Harimau', 'Boards', 180, 'deck', { c: '#f08a1f', c2: '#231a18', c3: '#231a18', p: 'zebra', top: '#f9a53a' }),
  R('Tembikai', 'Boards', 160, 'deck', { c: '#2f9a45', c2: '#1a1518', c3: '#b9f08a', p: 'melon', top: '#ff4f5e' }),
  R('Pisang', 'Boards', 160, 'banana', { c: '#ffd93b', c2: '#7a5a1c' }),
  R('Bunga Raya', 'Boards', 180, 'deck', { c: '#d6243a', c2: '#ff8fa5', c3: '#ffd23f', p: 'flower', top: '#8a1224' }),
  R('Pelangi', 'Boards', 220, 'deck', { c: '#ffffff', c2: '#ff6b8b', c3: '#5ab8ff', p: 'rainbow' }),
  R('Donat', 'Boards', 200, 'deck', { c: '#d79a52', c2: '#ffffff', c3: '#5ab8ff', p: 'sprinkle', top: '#ff8fc0' }),
  R('Neon', 'Boards', 250, 'deck', { c: '#17161b', c2: '#3dffd0', c3: '#ff3df0', p: 'neon' }),
  R('Nasi Lemak', 'Boards', 240, 'deck', { c: '#3f8f45', c2: '#ffffff', c3: '#c8282c', p: 'lemak', top: '#57ad52' }),
  R('Longboard Senja', 'Boards', 200, 'deck', { long: 1, c: '#ff8a3c', c2: '#ff5f8f', c3: '#ffd23f', p: 'sunset', top: '#5a2a78' }),
  R('Papan Emas', 'Boards', 900, 'deck', { c: '#f2b51f', c2: '#fff1a8', c3: '#ffffff', p: 'stars', top: '#d9950f' }),
  R('Skuter', 'Two wheels', 180, 'kick', { c: '#ff5fa2', c2: '#ffffff' }),
  R('Skuter Elektrik', 'Two wheels', 300, 'kick', { c: '#24262e', c2: '#3dffd0', fat: 1 }),
  R('Basikal', 'Two wheels', 250, 'bike', { c: '#2f8fd6', c2: '#ffffff', basket: 1 }),
  R('BMX', 'Two wheels', 300, 'bike', { c: '#e2352f', c2: '#17161b', small: 1 }),
  R('Basikal Lajak', 'Two wheels', 350, 'bike', { c: '#7bdc3a', c2: '#ff5fa2', small: 1, lie: 1 }),
  R('Kapcai', 'Two wheels', 450, 'moto', { c: '#1d4fb8', c2: '#ffffff' }),
  R('Motor Penghantar', 'Two wheels', 550, 'moto', { c: '#ff7a1c', c2: '#ffffff', box: '#ff7a1c' }),
  R('Skuter Klasik', 'Two wheels', 600, 'vesp', { c: '#8fd8c4', c2: '#fff6e2' }),
  R('Chopper', 'Two wheels', 800, 'chop', { c: '#17161b', c2: '#ff7a1c' }),
  R('Superbike', 'Two wheels', 950, 'super', { c: '#e2352f', c2: '#ffffff' }),
  R('Kereta Kecil', 'Cars', 600, 'car', { shape: 'mini', c: '#ffcf3a', roof: '#fff6e2', rim: '#e9ecf2', lamp: '#fff3c0', tail: '#ff3a2c' }),
  R('Teksi', 'Cars', 700, 'car', { shape: 'sedan', c: '#e2352f', roof: '#ffffff', rim: '#c9ced8', lamp: '#fff3c0', tail: '#ff3a2c', sign: 'TEKSI', stripe: '#ffffff' }),
  R('Kereta Klasik', 'Cars', 900, 'car', { shape: 'classic', c: '#7fc9c0', roof: '#fff6e2', rim: '#f4f1e8', lamp: '#fff3c0', tail: '#ff3a2c', chrome: 1 }),
  R('Kereta Drift', 'Cars', 1200, 'car', { shape: 'sport', c: '#7b3fe4', roof: '#17161b', rim: '#f2f4f8', lamp: '#c9f6ff', tail: '#ff3df0', wing: 'gt', under: '#c23dff', stripe: '#3dffd0' }),
  R('Kereta Sport', 'Cars', 1500, 'car', { shape: 'sport', c: '#e81f2c', roof: '#17161b', rim: '#ffcf3a', lamp: '#eafcff', tail: '#ff3a2c', wing: 'duck' }),
  R('Papan Selancar', 'Fun', 200, 'surf', { c: '#fff6e2', c2: '#ff5f5f', c3: '#2fb8c4' }),
  R('Papan Salji', 'Fun', 200, 'snow', { c: '#4a5fe0', c2: '#ffffff', c3: '#ff8a3c' }),
  R('Tayar Pelampung', 'Fun', 180, 'tube', { c: '#ff5f8f', c2: '#ffffff' }),
  R('Troli', 'Fun', 250, 'cart', { c: '#c9d2de', c2: '#e2352f' }),
  R('Kerusi Pejabat', 'Fun', 300, 'chair', { c: '#24262e', c2: '#2f8fd6' }),
  R('Sampan', 'Fun', 350, 'boat', { c: '#a8693a', c2: '#e2352f', c3: '#ffcf3a' }),
  R('Penyapu Terbang', 'Fun', 350, 'broom', { c: '#8a5730', c2: '#e6b04a' }),
  R('Kapal Kertas', 'Fun', 400, 'plane', { c: '#ffffff', c2: '#d6e2f2' }),
  R('Awan', 'Fun', 450, 'cloud', { c: '#ffffff', c2: '#cfe6fb' }),
  R('Permaidani Terbang', 'Fun', 500, 'carpet', { c: '#a81f3c', c2: '#ffcf3a', c3: '#1f7f86' }),
  R('UFO', 'Fun', 800, 'ufo', { c: '#b9c6d6', c2: '#7dff9a', c3: '#5d6b80' }),
  R('Hapi Ride', 'Two wheels', 500, 'hapi', { c: '#e3202b', c2: '#ffffff' }),
];
const V = (a, b, c) => new T.Vector3(a, b, c), RB = ['#ff5a6e', '#ff9d3a', '#ffe14a', '#5fd67a', '#4aa8ff', '#a06bff'];
function tube(k, a, b, r, c, o = {}) { const A = V(...a), D = V(...b).sub(A), L = D.length(), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), D.clone().normalize())); k.add(cyl(o.r2 || r, r, L, o.n || 9), c, A.x + D.x / 2, A.y + D.y / 2, A.z + D.z / 2, { r: [e.x, e.y, e.z], glow: o.glow }); }
// smooth body from side-profile slices: [z, bottom, top, half width, taper towards the top]
export function loft(S, N = 26, e = .42) {
  const P = [], I = [], pw = v => Math.sign(v) * Math.abs(v) ** e;
  for (const [z, b, t, w, q = .12] of S) for (let j = 0; j < N; j++) { const a = j / N * PI * 2, s = pw(Math.sin(a)); P.push(w * pw(Math.cos(a)) * (1 - q * Math.max(0, s)), (b + t) / 2 + (t - b) / 2 * s, z); }
  for (let i = 0; i < S.length - 1; i++) for (let j = 0; j < N; j++) { const a = i * N + j, b = i * N + (j + 1) % N, c = a + N, d = b + N; I.push(a, b, c, b, d, c); }
  for (const [i, f] of [[0, 1], [S.length - 1, 0]]) { const c = P.length / 3; P.push(0, (S[i][1] + S[i][2]) / 2, S[i][0]); for (let j = 0; j < N; j++) { const a = i * N + j, b = i * N + (j + 1) % N; f ? I.push(c, b, a) : I.push(c, a, b); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
// extra slices along a smooth curve, so panels laid on the body match it exactly
const dense = (S, n) => { const m = S.length - 1, out = []; for (let i = 0; i < m; i++) for (let k = 0; k < n; k++) { const t = k / n, p = S[Math.max(0, i - 1)], a = S[i], b = S[i + 1], q = S[Math.min(m, i + 2)]; out.push([0, 1, 2, 3, 4].map(j => { const g = v => v[j] ?? .12; if (!j) return a[0] + (b[0] - a[0]) * t; const h = b[0] - a[0], ma = i ? (g(b) - g(p)) / (b[0] - p[0]) * h : g(b) - g(a), mb = i < m - 1 ? (g(q) - g(a)) / (q[0] - a[0]) * h : g(b) - g(a), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * g(a) + (t3 - 2 * t2 + t) * ma + (3 * t2 - 2 * t3) * g(b) + (t3 - t2) * mb; })); } out.push([...S[m], .12].slice(0, 5)); return out; };
const lerpS = (S, z) => { for (let i = 0; i < S.length - 1; i++) if (z <= S[i + 1][0]) { const a = S[i], b = S[i + 1], t = Math.max(0, (z - a[0]) / (b[0] - a[0])); return a.map((v, j) => v + ((b[j] ?? .12) - v) * t); } return S[S.length - 1]; };
// where the painted side of a lofted body is at (z, y), so lamps and arches can sit flush on it
function sideX(S, z, y, e = .42) { const [, b, t, w, q = .12] = lerpS(S, z), s = Math.max(-.97, Math.min(.985, (y - (b + t) / 2) / ((t - b) / 2))); return w * (1 - Math.abs(s) ** (2 / e)) ** (e / 2) * (1 - q * Math.max(0, s)); }
function panel(S, side, z0, z1, lo, hi, off, n = 14, m = 6) {
  const P = [], I = []; for (let i = 0; i <= n; i++) { const t = i / n, z = z0 + (z1 - z0) * t, L = lerpS(S, z), top = L[2] - (L[2] - L[1]) * .012, a = Math.min(top, lo(t, z)), b = Math.min(top, hi(t, z)); for (let j = 0; j <= m; j++) { const y = a + (b - a) * j / m; P.push(side * (sideX(S, z, y) + off), y, z); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + 1, c = a + m + 1, d = c + 1; side > 0 ? I.push(a, b, c, b, d, c) : I.push(a, c, b, b, c, d); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
// the same for the nose and the tail: how far the body reaches at (x, y), and a flush panel on it
function endZ(S, dir, x, y) { const e = S[dir < 0 ? 0 : S.length - 1][0]; for (let i = 0; i < 160; i++) { const z = e - dir * i * .005, L = lerpS(S, z); if (y > L[1] && y < L[2] && sideX(S, z, y) >= Math.abs(x)) return z; } return e - dir * .8; }
function face(S, dir, x0, x1, lo, hi, off, n = 18, m = 5) {
  const P = [], I = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, a = lo(x), b = hi(x); for (let j = 0; j <= m; j++) { const y = a + (b - a) * j / m; P.push(x, y, endZ(S, dir, x, y) + dir * off); } }
  const f = (x1 > x0 ? 1 : -1) * dir; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + 1, c = a + m + 1, d = c + 1; f > 0 ? I.push(a, c, b, b, c, d) : I.push(a, b, c, b, d, c); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
const PIX = { H: ['1001', '1001', '1111', '1001', '1001'], P: ['1110', '1001', '1110', '1000', '1000'], I: ['1', '1', '1', '1', '1'], D: ['1110', '1001', '1001', '1001', '1110'], 1: ['01', '11', '01', '01', '01'], E: ['111', '100', '110', '100', '111'], L: ['100', '100', '100', '100', '111'], A: ['0110', '1001', '1111', '1001', '1001'], N: ['10001', '11001', '10101', '10011', '10001'], T: ['111', '010', '010', '010', '010'], R: ['1110', '1001', '1110', '1010', '1001'] };
function plate(k, word, y, z, dir, u) { const W = [...word].reduce((n, c) => n + PIX[c][0].length + 1, -1); let x = 0; for (const c of word) { PIX[c].forEach((row, j) => [...row].forEach((v, i) => { if (v === '1') k.add(box(u * 1.04, u * 1.04, .006), '#ffffff', dir * (x + i + .5 - W / 2) * u, y + (2 - j) * u, z, { glow: 1 }); })); x += PIX[c][0].length + 1; } }
const curve = (...p) => t => { const x = t * (p.length - 1), i = Math.min(p.length - 2, Math.floor(x)), f = x - i, u = f * f * (3 - 2 * f); return p[i] + (p[i + 1] - p[i]) * u; };
function wheel(r, w, o, mat) { // axle along x
  const k = new Kit(), A = { r: [0, 0, PI / 2] };
  if (o.thin) { k.add(ring(r - .03, o.thin, PI * 2, 28), '#1b1a20', 0, 0, 0, { r: [0, PI / 2, 0] }); k.add(ring(r - .03 - o.thin, .014, PI * 2, 26), o.rim, 0, 0, 0, { r: [0, PI / 2, 0] }); for (let i = 0; i < 6; i++) k.add(cyl(.007, .007, r * 1.8, 4), '#dfe4ec', 0, 0, 0, { r: [i * PI / 6, 0, 0] }); k.add(cyl(.035, .035, .09, 10), '#8d96a6', 0, 0, 0, A); }
  else {
    k.add(cyl(r, r, w * .72, 30), '#16151a', 0, 0, 0, A); k.add(cyl(r * .95, r * .95, w, 30), '#1d1c22', 0, 0, 0, A); k.add(cyl(r * .75, r * .75, w + .012, 28), o.dish || '#08080b', 0, 0, 0, A); k.add(ring(r * .73, .018, PI * 2, 28), o.rim, w / 2 + .004, 0, 0, { r: [0, PI / 2, 0] }); k.add(ring(r * .73, .018, PI * 2, 28), o.rim, -w / 2 - .004, 0, 0, { r: [0, PI / 2, 0] });
    const n = o.spokes || 6; for (let i = 0; i < n; i++) { const a = i / n * PI * 2; k.add(rbox(w + .045, r * .62, r * .2, .015), o.rim, 0, Math.cos(a) * r * .38, Math.sin(a) * r * .38, { r: [a, 0, 0] }); } k.add(cyl(r * .17, r * .17, w + .06, 14), o.rim, 0, 0, 0, A); k.add(cyl(r * .08, r * .08, w + .075, 10), o.hub || '#3a3a42', 0, 0, 0, A);
  }
  return k.mesh(mat);
}
/* ---------- boards ---------- */
function deck(k, o) {
  const L = o.long ? 1.05 : .75, y = .285, W = .27, F = (geo, c, x, z, q = {}) => k.add(geo, c, x, y + (q.h || .008), z, { s: q.s || [1, .12, 1], r: q.r, glow: q.glow }), top = o.top || '#26242c', zs = n => Array.from({ length: n }, (_, i) => -L * .92 + (i + .5) / n * L * 1.84);
  k.add(rbox(.66, .08, L * 2, .04), o.c, 0, .24, 0); for (const z of [-1, 1]) { k.add(rbox(.64, .08, .42, .04), o.c, 0, .32, z * (L + .13), { r: [z * -.42, 0, 0] }); k.add(rbox(.5, .02, .34, .008), top, 0, .366, z * (L + .12), { r: [z * -.42, 0, 0] }); }
  k.add(box(.54, .02, L * 1.95), top, 0, .284, 0); const p = o.p;
  if (p === 'stripe') k.add(box(.12, .024, L * 1.93), o.c2, 0, .29, 0);
  if (p === 'flame') for (const [i, z] of zs(4).entries()) for (const x of [-.17, 0, .17]) { F(cone(.1, .46 - Math.abs(x) * .7, 8), o.c2, x, .5 - i * .3 + Math.abs(x) * .5, { r: [-PI / 2, 0, 0], s: [1, 1, .1], h: .012 }); F(cone(.055, .28, 8), o.c3, x, .56 - i * .3 + Math.abs(x) * .5, { r: [-PI / 2, 0, 0], s: [1, 1, .14], h: .016, glow: 1 }); }
  if (p === 'wave') for (const [i, z] of zs(7).entries()) { F(ball(.15, 14), o.c2, i % 2 ? .13 : -.13, z); F(ball(.08, 10), o.c3, i % 2 ? .17 : -.17, z - .05, { h: .018 }); }
  if (p === 'dots') for (const [i, z] of zs(8).entries()) for (const x of [-.17, 0, .17]) F(ball(.05 + ((i + x * 9) & 1) * .025, 10), (i + Math.round(x * 6)) % 2 ? o.c2 : o.c3, x + (i % 2) * .04, z);
  if (p === 'wood') { for (const x of [-.18, -.06, .06, .18]) k.add(box(.012, .024, L * 1.93), o.c3, x, .29, 0); for (const [i, z] of zs(4).entries()) { F(ring(.05, .01, PI * 2, 14), o.c3, i % 2 ? .12 : -.12, z, { r: [PI / 2, 0, 0], s: [1, 1, .5] }); } }
  if (p === 'stars') for (let i = 0; i < 22; i++) { const z = ((i * .618) % 1 * 2 - 1) * L * .88, x = ((i * .381 + i * i * .13) % 1 * 2 - 1) * .22, s = .018 + (i % 4) * .011; F(ball(s, 7), i % 3 ? '#ffffff' : i % 2 ? o.c2 : o.c3, x, z, { glow: 1, s: [1, .4, 1], h: .012 }); if (i % 7 === 0) { F(box(.15, .1, .02), o.c2, x, z, { glow: 1 }); F(box(.02, .1, .15), o.c2, x, z, { glow: 1 }); } }
  if (p === 'flower') for (const [i, z] of zs(4).entries()) { const x = i % 2 ? .1 : -.1; for (let j = 0; j < 5; j++) F(ball(.075, 10), i % 2 && o.name === 'Batik' ? o.c3 : o.c2, x + Math.cos(j * 1.257) * .08, z + Math.sin(j * 1.257) * .08); F(ball(.045, 9), i % 2 && o.name === 'Batik' ? o.c2 : o.c3, x, z, { h: .02 }); }
  if (p === 'check') for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) k.add(box(.13, .024, L * .158), o.c2, -.197 + j * .131, .29, -L * .88 + i * L * .16);
  if (p === 'zebra') for (const [i, z] of zs(8).entries()) for (const x of [-1, 1]) F(ball(.12, 10), o.c2, x * .17, z + (x > 0 ? .06 : 0), { s: [1.15, .12, .3], r: [0, x * .45, 0] });
  if (p === 'melon') { for (const x of [-1, 1]) k.add(box(.04, .025, L * 1.95), o.c3, x * .25, .29, 0); for (const [i, z] of zs(9).entries()) for (const x of i % 2 ? [-.09, .09] : [-.17, 0, .17]) F(ball(.024, 8), o.c2, x, z, { s: [.8, .5, 1.5] }); }
  if (p === 'rainbow') RB.forEach((c, i) => k.add(box(.09, .024, L * 1.95), c, -.225 + i * .09, .29, 0));
  if (p === 'sprinkle') for (let i = 0; i < 46; i++) F(rbox(.06, .1, .02, .008), ['#ffffff', '#5ab8ff', '#ffe14a', '#7bdc3a', '#a06bff'][i % 5], Math.sin(i * 3.7) * .22, Math.sin(i * 5.9) * L * .9, { r: [0, i * 1.3, 0], s: [1, .3, 1] });
  if (p === 'neon') { for (const x of [-1, 1]) k.add(rbox(.025, .03, L * 2, .01), o.c2, x * .335, .25, 0, { glow: 1 }); for (const z of [-.5, 0, .5]) { F(ring(.11, .014, PI * 2, 18), o.c3, 0, z * L * 1.3, { r: [PI / 2, 0, 0], s: [1, 1, .6], glow: 1 }); } k.halo(o.c2, 0, .05, 0, .95, 1, .5); }
  if (p === 'lemak') { k.add(ball(.2, 16), '#ffffff', 0, .3, -.18, { s: [1, .6, 1] }); k.add(ball(.13, 14), '#ffffff', .1, .3, .22, { s: [1, .3, 1] }); k.add(ball(.065, 10), '#ffb52e', .1, .335, .22, { s: [1, .5, 1] }); k.add(ball(.13, 12), o.c3, -.13, .3, .2, { s: [1, .38, 1.1] }); for (let i = 0; i < 7; i++) k.add(ball(.026, 7), '#c98a4e', -.17 + (i % 4) * .05, .31, .42 + (i % 3) * .05); for (let i = 0; i < 4; i++) k.add(cyl(.055, .055, .015, 14), '#a6e07a', .16, .305, -.5 + i * .06, { r: [.5, 0, 0] }); }
  if (p === 'sunset') { k.add(cyl(.2, .2, .024, 26), o.c3, 0, .29, -.2, { glow: 1 }); for (let i = 0; i < 5; i++) k.add(box(.54, .024, .07 - i * .008), i % 2 ? o.c : o.c2, 0, .291, .1 + i * .15); }
}
function boardWheels(g, mat, c, zs, r = .115, x = .29) { const a = []; for (const z of zs) { const k = new Kit(); k.add(cyl(.045, .045, x * 2 + .04, 8), '#c9ced8', 0, .15, z, { r: [0, 0, PI / 2] }); g.add(k.mesh(mat)); const w = new Kit(); for (const s of [-x, x]) { w.add(cyl(r, r, .13, 16), c, s, 0, 0, { r: [0, 0, PI / 2] }); w.add(cyl(r * .45, r * .45, .14, 8), '#ffffff', s, 0, 0, { r: [0, 0, PI / 2] }); w.add(box(.142, r * 1.3, .02), '#5d6472', s, 0, 0); } const m = w.mesh(mat); m.position.set(0, r, z); g.add(m); a.push(m); } return a; }

/* ---------- cars ---------- */
const SHAPE = {
  sedan: { z: 1, wr: .335, wz: [-1.27, 1.2],
    b: [[-2.02, .28, .57, .5], [-1.96, .2, .645, .69], [-1.8, .17, .71, .79], [-1.45, .17, .765, .84], [-1, .17, .82, .85], [-.5, .17, .875, .86], [.2, .17, .9, .87], [.9, .17, .925, .87], [1.35, .17, .95, .85], [1.7, .19, .955, .83], [1.9, .23, .935, .785], [2.0, .31, .87, .7]],
    c: [[-.98, .74, .8, .62], [-.72, .76, .95, .7, .1], [-.38, .78, 1.13, .74, .2], [.02, .8, 1.235, .76, .26], [.45, .8, 1.25, .76, .27], [.85, .8, 1.2, .75, .25], [1.2, .8, 1.09, .72, .18], [1.5, .82, .985, .66, .08], [1.72, .84, .93, .58]] },
  mini: { z: .8, wr: .3, wz: [-.98, .98],
    b: [[-1.45, .36, .58, .5], [-1.38, .24, .74, .7], [-1.15, .19, .84, .8], [-.7, .17, .9, .82], [0, .17, .94, .83], [.8, .17, .97, .83], [1.25, .19, .97, .8], [1.42, .28, .92, .7], [1.48, .4, .8, .55]],
    c: [[-.8, .8, .9, .66], [-.55, .82, 1.2, .72, .12], [-.3, .84, 1.38, .74, .16], [.3, .84, 1.43, .75, .16], [.95, .84, 1.4, .74, .16], [1.25, .84, 1.24, .71, .13], [1.36, .84, 1, .66]] },
  classic: { z: .92, wr: .33, wz: [-1.15, 1.12],
    b: [[-1.72, .4, .62, .34], [-1.62, .28, .74, .58], [-1.3, .22, .84, .7], [-.85, .2, .9, .78], [0, .2, .92, .82], [.8, .2, .95, .8], [1.25, .22, .92, .72], [1.6, .3, .78, .56], [1.74, .42, .64, .34]],
    c: [[-.8, .78, .9, .56], [-.55, .8, 1.16, .64, .16], [-.2, .82, 1.33, .68, .24], [.25, .82, 1.37, .69, .26], [.7, .82, 1.28, .67, .22], [1.1, .8, 1.08, .6, .14], [1.35, .78, .9, .48]] },
  sport: { z: 1, wr: .345, wz: [-1.25, 1.18],
    b: [[-2.0, .26, .4, .6], [-1.9, .18, .52, .78], [-1.5, .14, .72, .9], [-1.05, .14, .765, .91], [-.5, .14, .775, .88], [.3, .14, .8, .9], [.95, .14, .85, .94], [1.45, .15, .86, .93], [1.8, .22, .82, .86], [1.95, .34, .72, .74]],
    c: [[-.85, .62, .7, .6], [-.5, .66, .9, .68, .14], [-.1, .68, 1.05, .7, .26], [.3, .7, 1.07, .7, .28], [.75, .72, 1.0, .68, .2], [1.2, .74, .9, .62, .1], [1.5, .76, .84, .54]] },
};
function car(o, mat) {
  const S = SHAPE[o.shape], g = new T.Group(), k = new Kit(), GL = '#14161d', b = dense(S.b, 6), c = S.c, cs = dense(S.c, 4), at = z => lerpS(b, z), F = b[0][0], B = b[b.length - 1][0];
  k.add(loft(b, 44), o.c); k.add(loft(cs, 34, .5), GL); // painted body, dark glasshouse
  const top = z => lerpS(cs, z), roofZ = cs.slice(o.shape === 'sedan' ? 8 : 4, -4);
  k.add(loft(roofZ.map(([z, , t, w, q = .1]) => [z, t - .05, t + .016, w * (1 - q) * .99, .1]), 22, .55), o.roof);
  // the painted arch that runs over the side windows, and the pillars
  for (const s of [-1, 1]) {
    const pts = cs.filter((_, i) => i % 2 === 0).map(([z, bb, t, w, q = .1]) => [s * (w * (1 - q * .8) + .012), t - .055, z]); for (let i = 0; i < pts.length - 1; i++) { tube(k, pts[i], pts[i + 1], .036, o.c); k.add(ball(.036, 8), o.c, ...pts[i + 1]); }
    const mid = o.shape === 'sedan' ? .22 : .3, m = top(mid), h = at(mid); k.add(rbox(.02, m[2] - h[2] - .02, .075, .008), '#0a0a0d', s * ((m[3] * .92 + h[3] * .88) / 2 + .015), (m[2] + h[2]) / 2 - .02, mid, { r: [0, 0, s * .22] });
    const seam = (z, len, y0, y1) => { const w = at(z)[3]; k.add(box(.012, y1 - y0, .011), o.seam || '#9a9a9c', s * (w + .001), (y0 + y1) / 2, z); };
    const L = o.shape === 'sedan' ? [-.62, .22, .98] : o.shape === 'mini' ? [-.52, .55] : [-.5, .62]; for (const z of L) seam(z, 1, .27, at(z)[2] - .1); k.add(box(.012, .011, L[L.length - 1] - L[0]), o.seam || '#9a9a9c', s * (at(0)[3] + .001), .27, (L[0] + L[L.length - 1]) / 2);
    for (let i = 1; i < L.length; i++) k.add(rbox(.035, .032, .17, .014), o.chrome || o.kit ? '#e9ecf2' : o.c, s * (at(L[i])[3] + .012), at(L[i])[2] - .2, L[i] - .15);
    // mirrors
    const mz = c[1][0] + .12, mw = at(mz)[3]; const my = at(mz)[2]; tube(k, [s * mw * .72, my - .03, mz], [s * (mw - .02), my + .055, mz], .022, '#111116'); k.add(rbox(.2, .115, .1, .045), o.c, s * (mw + .04), my + .085, mz, { r: [0, s * -.18, 0] }); k.add(rbox(.16, .085, .012, .005), '#2a303c', s * (mw + .04), my + .085, mz + .05, { r: [0, s * -.18, 0] });
    if (o.kit) { k.add(rbox(.2, .1, 1.74, .035), o.c, s * .765, .185, -.035); for (let i = 0; i < 18; i++) { const p = q => { const zz = 1.28 + Math.cos(q) * .085, y = .8 + Math.sin(q) * .085; return [s * (sideX(b, zz, y) + .001), y, zz]; }; tube(k, p(i * PI / 9), p((i + 1) * PI / 9), .005, '#a9a9ac', { n: 5 }); } }
    if (o.stripe) k.add(rbox(.014, .07, (B - F) * .72, .006), o.stripe, s * (at(0)[3] + .004), .5, 0, { glow: o.shape === 'sport' });
    // wheel arches
    for (const z of S.wz) { const R = S.wr + .05, yb = at(z)[1] + .02, h = (q, zz) => Math.max(yb, S.wr + Math.sqrt(Math.max(0, R * R - (zz - z) ** 2))); k.add(panel(b, s, z - R, z + R, () => yb, h, .008, 26, 8), '#08080a'); for (let i = 0; i < 16; i++) { const p = a => { const zz = z + Math.cos(a) * (R + .012), y = S.wr + Math.sin(a) * (R + .012); return [s * (sideX(b, zz, y) + .002), y, zz]; }, a = -.25 + i / 16 * (PI + .5), q = -.25 + (i + 1) / 16 * (PI + .5); tube(k, p(a), p(q), .017, o.c, { n: 6 }); } }
    // lights
    if (o.shape === 'sedan') {
      const tp = f => (t, z) => at(z)[2] - f(t); k.add(panel(b, s, F + .045, F + .74, tp(curve(.17, .2, .18, .085, .014)), tp(curve(.05, .035, .025, .015, .008)), .008, 26), '#1c2028');
      k.add(panel(b, s, F + .06, F + .46, tp(curve(.155, .18, .17, .1)), tp(curve(.085, .07, .055, .05)), .014, 18), o.lamp, 0, 0, 0, { glow: 1 }); k.add(panel(b, s, F + .14, F + .32, tp(curve(.15, .155, .13)), tp(curve(.1, .085, .1)), .02, 10), '#ffffff', 0, 0, 0, { glow: 1 }); k.halo(o.lamp, s * .6, .54, F - .04, .42, 0, .45);
      // swept tail lamp: dark housing running into the rear door, red C at the corner
      const hu = curve(.835, .85, .865, .855, .82), hl = curve(.825, .775, .72, .665, .62); k.add(panel(b, s, B - .72, B - .02, hl, hu, .01, 22), '#17171c');
      const C = [[B - .36, .8], [B - .24, .825], [B - .15, .818], [B - .13, .755], [B - .15, .69], [B - .24, .7], [B - .34, .755]].map(([z, y]) => [s * (sideX(b, z, y) + .014), y, z]); for (let i = 0; i < C.length; i++) { tube(k, C[i], C[(i + 1) % C.length], .02, o.tail, { glow: 1 }); k.add(ball(.02, 6), o.tail, ...C[i], { glow: 1 }); }
      if (!o.kit) for (const [y, l] of [[.79, .3], [.74, .2], [.69, .14]]) k.add(rbox(l, .03, .03, .012), o.tail, s * (at(B - .02)[3] * .93 - l / 2), y, B + .005, { glow: 1 }); k.halo(o.tail, s * .66, .75, B + .06, .46, 0, .5);
    } else if (o.shape === 'sport') { for (let i = 0; i < 3; i++) k.add(panel(b, s, F + .1 + i * .11, F + .19 + i * .11, (t, z) => at(z)[2] - .13, (t, z) => at(z)[2] - .07, .012, 6), o.lamp, 0, 0, 0, { glow: 1 }); k.add(rbox(.36, .045, .04, .015), o.tail, s * .52, .68, B + .0, { glow: 1 }); k.halo(o.tail, s * .52, .68, B + .06, .5, 0, .5); k.halo(o.lamp, s * .66, .46, F - .03, .4, 0, .4); k.add(cyl(.055, .055, .08, 14), '#8d96a6', s * .26, .27, B + .02, { r: [PI / 2, 0, 0] }); }
    else { k.add(cyl(.12, .12, .07, 20), '#e9ecf2', s * at(F + .12)[3] * .74, at(F + .12)[2] - .14, F + .06, { r: [PI / 2 - .1, 0, 0] }); k.add(ball(.1, 16), o.lamp, s * at(F + .12)[3] * .74, at(F + .12)[2] - .14, F + .03, { s: [1, 1, .4], glow: 1 }); k.add(rbox(.13, .16, .05, .03), o.tail, s * at(B - .06)[3] * .82, at(B - .06)[2] - .17, B - .02, { glow: 1 }); k.halo(o.tail, s * .55, .7, B + .05, .4, 0, .45); }
  }
  // face and tail
  if (!o.kit) {
  k.add(rbox(o.shape === 'classic' ? .5 : .84, .1, .05, .03), '#121217', 0, o.shape === 'sport' ? .28 : .36, F + .02); if (o.shape !== 'sport') k.add(rbox(.5, .045, .04, .015), '#121217', 0, .53, F + .02);
  k.add(rbox(.42, .12, .03, .012), '#17171c', 0, o.shape === 'sport' ? .5 : .62, B + .0); k.add(rbox(.95, .1, .06, .03), '#24262e', 0, .28, B - .03); }
  if (o.chrome) for (const z of [F - .02, B + .02]) k.add(rbox(1.2, .08, .07, .035), '#e9ecf2', 0, .4, z);
  if (o.kit) {
    const K = '#0c0c10', CH = '#e6ebf2', N = (x0, x1, lo, hi, off, c, q = {}, n) => k.add(face(b, -1, x0, x1, lo, hi, off, n), c, 0, 0, 0, q), Q = (x0, x1, lo, hi, off, c, q = {}, n) => k.add(face(b, 1, x0, x1, lo, hi, off, n), c, 0, 0, 0, q), v = c => () => c, badge = (y, z, d) => { k.add(ring(.052, .011, PI * 2, 26), CH, 0, y, z, { s: [1.35, .82, 1] }); k.add(rbox(.085, .014, .014, .005), CH, 0, y, z, { r: [0, 0, d * .35] }); };
    // nose: slim smiling grille with chrome wings, plate, wide slatted lower grille, fog lamps, lip
    const g0 = x => .468 + x * x * .42, g1 = x => .54 + x * x * .2; N(-.44, .44, g0, g1, .008, K, {}, 24); for (const s of [-1, 1]) for (const [a, w] of [[.32, .009], [.7, .009]]) N(s * .1, s * .41, x => g0(x) + (g1(x) - g0(x)) * a - w / 2 + .004, x => g0(x) + (g1(x) - g0(x)) * a + w / 2 + .004, .014, CH, {}, 10); badge(.512, F - .012, 1);
    const l0 = x => .235 + Math.max(0, Math.abs(x) - .3) * .28, l1 = x => .35 - Math.max(0, Math.abs(x) - .42) * .5; N(-.55, .55, l0, l1, .008, K, {}, 26); for (const t of [.3, .55, .8]) N(-.46 - t * .05, .46 + t * .05, x => l0(x) + (l1(x) - l0(x)) * t - .004, x => l0(x) + (l1(x) - l0(x)) * t + .005, .014, '#aeb6c2', {}, 24);
    k.add(rbox(.46, .088, .016, .008), '#101014', 0, .405, F - .016); plate(k, 'ELANTRA', .405, F - .026, -1, .0118);
    for (const s of [-1, 1]) { N(s * .575, s * .72, x => .31 + (Math.abs(x) - .575) * .1, x => .33 + (Math.abs(x) - .575) * .75, .008, '#8d939d', {}, 8); N(s * .6, s * .705, x => .32 + (Math.abs(x) - .575) * .1, x => .325 + (Math.abs(x) - .575) * .68, .013, '#dfe5ee', {}, 6); k.add(rbox(.34, .045, .3, .018), o.c, s * .56, .185, F + .22, { r: [0, s * -.5, 0] }); }
    k.add(rbox(.95, .045, .2, .018), o.c, 0, .185, F + .085); k.add(rbox(.9, .012, .12, .005), K, 0, .158, F + .1);
    // tail: smoked lamps joined by a black plate panel, badge, bumper crease, black diffuser, one big exhaust
    const p0 = x => .555 + (Math.abs(x) / .43) ** 4 * .13, p1 = x => .735 + x * x * .12; Q(-.43, .43, p0, p1, .008, K, {}, 26); plate(k, 'ELANTRA', .645, B + .016, 1, .0142); badge(.805, B + .004, -1);
    for (const s of [-1, 1]) { const t0 = x => .672 - (x * s - .36) * .07, t1 = x => .752 + (x * s - .36) * .2; Q(s * .36, s * .735, t0, t1, .012, '#1b1b21', {}, 16); Q(s * .372, s * .45, x => t0(x) + .012, x => t1(x) - .012, .016, '#4a4a55', {}, 5);
      const L = [[.475, .752], [.57, .768], [.665, .786], [.69, .74], [.665, .678], [.57, .684], [.49, .69]].map(([x, y]) => [s * x, y - .004, endZ(b, 1, x, y - .004) + .016]); for (let i = 0; i < L.length - 1; i++) { tube(k, L[i], L[i + 1], .013, o.tail, { glow: 1 }); k.add(ball(.013, 6), o.tail, ...L[i + 1], { glow: 1 }); } Q(s * .5, s * .655, x => .722 + (x * s - .5) * .06, x => .75 + (x * s - .5) * .1, .016, '#a3141c', { glow: 1 }, 6);
      for (const x of [.2, .5]) k.add(cyl(.012, .012, .008, 10), '#d9dade', s * x, .47, endZ(b, 1, x, .47) + .002, { r: [PI / 2, 0, 0] }); }
    Q(-.72, .72, v(.352), v(.36), .004, '#9b9b9f', {}, 20); Q(-.55, .55, x => .24 + Math.abs(x) * .05, x => .335 - Math.max(0, Math.abs(x) - .36) * .3, .006, K, {}, 20); k.add(rbox(1.02, .07, .12, .02), K, 0, .215, B - .1); for (const x of [-.36, -.18, 0, .18]) k.add(rbox(.02, .085, .13, .006), '#1f1f25', x, .205, B - .07);
    k.add(cyl(.066, .062, .2, 20), '#c3c9d3', .33, .235, B - .01, { r: [PI / 2, 0, 0] }); k.add(cyl(.05, .05, .202, 18), '#15151a', .33, .235, B - .008, { r: [PI / 2, 0, 0] });
    // shark fin, white light bars under the sills
    k.add(cone(.05, .1, 4), K, 0, top(1.05)[2] + .045, 1.08, { s: [.4, 1, 1.5], r: [.35, 0, 0] });
    for (const s of [-1, 1]) k.add(rbox(.05, .022, 1.62, .008), '#ffffff', s * .8, .115, -.035, { glow: 1 }); for (const z of [F + .2, B - .22]) k.add(rbox(1.05, .02, .04, .008), '#ffffff', 0, .115, z, { glow: 1 }); for (const [z, r, p] of [[-1.3, 1.6, .7], [0, 1.75, .7], [1.5, 1.75, .95]]) k.halo('#f2f7ff', 0, .05, z, r, 1, p);
  }
  if (o.wing === 'duck') { const y = at(B - .2)[2] + .02, w = at(B - .2)[3]; k.add(rbox(w * 1.62, .022, .17, .01), '#0e0e12', 0, y + .012, B - .13, { r: [-.2, 0, 0] }); for (const s of [-1, 1]) k.add(rbox(.14, .022, .15, .01), '#0e0e12', s * w * .85, y - .01, B - .145, { r: [-.18, 0, s * -.38] }); }
  if (o.wing === 'gt') { for (const s of [-1, 1]) { k.add(rbox(.03, .26, .1, .01), '#17161b', s * .5, .94, B - .22); k.add(rbox(.03, .16, .3, .01), '#17161b', s * .86, 1.08, B - .2); } k.add(rbox(1.72, .035, .26, .015), '#17161b', 0, 1.08, B - .2, { r: [.12, 0, 0] }); }
  if (o.sign) { k.add(rbox(.52, .17, .2, .05), '#ffd23f', 0, 1.36, -.42, { glow: 1 }); k.halo('#ffd23f', 0, 1.36, -.3, .5, 0, .4); }
  if (o.under && !o.kit) for (const z of [-1.1, 1.4]) k.halo(o.under, 0, .06, z, 1.75, 1, .9);
  // open sunroof the rider stands in
  const rz = o.shape === 'mini' || o.shape === 'classic' ? .25 : .3, ry = top(rz)[2]; k.add(rbox(.74, .03, .66, .014), '#2b2d36', 0, ry + .012, rz); k.add(box(.62, .034, .54), '#050507', 0, ry + .014, rz);
  g.add(k.mesh(mat)); const W = []; for (const z of S.wz) for (const s of [-1, 1]) { const w = wheel(S.wr, .24, { rim: o.rim, dish: o.rim === '#17171b' ? '#050506' : '#22242c', hub: o.rim === '#17171b' ? '#4a4a52' : '#8d96a6', spokes: o.shape === 'classic' ? 8 : o.shape === 'mini' ? 5 : 6 }, mat); w.position.set(s * (at(z)[3] - .1), S.wr, z); g.add(w); W.push(w); }
  g.scale.setScalar(.9); g.userData = { mode: 'car', hip: ry * .9, z: rz * .9, wheels: W, big: 1, sound: 'engine' }; return g;
}
/* ---------- two wheels ---------- */
function twoWheel(o, mat) {
  const g = new T.Group(), k = new Kit(), W = [], add = (r, w, q, x, z) => { const m = wheel(r, w, q, mat); m.position.set(x, r, z); g.add(m); W.push(m); }, bars = (y, z, w, c = '#24262e') => { tube(k, [-w, y, z], [w, y, z], .022, '#c9ced8'); for (const s of [-1, 1]) k.add(cyl(.034, .034, .14, 10), c, s * w, y, z, { r: [0, 0, PI / 2] }); }; let U;
  if (o.t === 'kick') { const r = o.fat ? .16 : .12; add(r, .08, { rim: o.c2, spokes: 5 }, 0, -.62); add(r, .08, { rim: o.c2, spokes: 5 }, 0, .6); k.add(rbox(.3, .07, .98, .03), o.c, 0, r + .06, .04); k.add(box(.22, .02, .8), '#2b2d36', 0, r + .1, .06); tube(k, [0, r, -.62], [0, 1.18, -.5], .032, o.c); k.add(rbox(.1, .2, .12, .04), o.c, 0, .32, -.6); bars(1.18, -.5, .27, o.c2); if (o.fat) { k.add(ball(.05, 10), '#eafcff', 0, 1.06, -.56, { glow: 1 }); for (const s of [-1, 1]) k.add(rbox(.02, .03, .9, .008), o.c2, s * .155, r + .06, .04, { glow: 1 }); } U = { mode: 'stand', hip: r + .1, z: .12, bars: 1 }; }
  if (o.t === 'bike') {
    const r = o.small ? .29 : .38, zf = o.small ? -.5 : -.62, zr = o.small ? .48 : .56, sy = o.small ? .62 : .88, th = o.small ? .038 : .03; add(r, 0, { thin: th, rim: o.c2 }, 0, zf); add(r, 0, { thin: th, rim: o.c2 }, 0, zr);
    const bb = [0, r - .02, .04], seat = [0, sy, .24], hd = [0, sy + .06, zf + .2]; for (const [a, b] of [[bb, hd], [bb, seat], [[0, sy - .06, .22], hd]]) tube(k, a, b, .03, o.c); for (const s of [-1, 1]) { tube(k, [s * .05, sy - .08, .22], [s * .05, r, zr], .016, o.c); tube(k, [s * .05, r - .02, .04], [s * .05, r, zr], .016, o.c); tube(k, [s * .05, sy - .02, zf + .17], [s * .05, r, zf], .02, o.c); tube(k, [s * .06, r - .02, .04], [s * .1, r - .02 + s * .15, .04 - s * .05], .015, '#c9ced8'); k.add(rbox(.1, .03, .1, .01), '#24262e', s * .16, r - .02 + s * .15, .04 - s * .05); }
    k.add(cyl(.1, .1, .02, 18), '#c9ced8', .05, r - .02, .04, { r: [0, 0, PI / 2] }); tube(k, seat, [0, sy + .05, .25], .02, '#c9ced8'); k.add(rbox(.17, .07, .3, .035), '#24262e', 0, sy + .07, .25); tube(k, hd, [0, sy + .24, zf + .24], .024, '#c9ced8'); bars(sy + .24, zf + .26, o.small ? .3 : .26, o.c2);
    if (o.basket) { for (let i = 0; i < 4; i++) k.add(ring(.15 + i * .012, .012, PI * 2, 16), '#c98a4e', 0, sy - .1 + i * .07, zf - .02, { r: [PI / 2, 0, 0] }); for (let i = 0; i < 10; i++) k.add(cyl(.008, .008, .24, 4), '#c98a4e', Math.cos(i * .628) * .17, sy, zf - .02 + Math.sin(i * .628) * .17); for (let i = 0; i < 4; i++) k.add(ball(.06, 9), ['#ff5f8f', '#ffd23f', '#ffffff', '#ff8a3c'][i], Math.cos(i * 1.6) * .08, sy + .16, zf - .02 + Math.sin(i * 1.6) * .08); k.add(ball(.05, 9), '#ff3a2c', 0, sy - .12, zr + .1, { glow: 1 }); }
    if (o.lie) { k.add(rbox(.2, .05, .66, .02), o.c2, 0, sy + .08, .34); } U = { mode: o.lie ? 'lie' : 'sit', hip: sy + .1, z: .26, knee: .62, arm: .82, tilt: -.16 };
  }
  if (o.t === 'hapi') { // electric rental scooter: tall faceted apron, LED visor lamp, winged bar cowl, crate on the tail
    const K = '#15151a', G = '#2b2c33', W2 = '#f4fbff', r = .28, zf = -.8, zr = .68, th = .3, Oy = .535, Oz = -.66, c = Math.cos(th), sn = Math.sin(th);
    const on = (g, col, x, y, z, q = {}) => k.add(g, col, x, Oy + y * c - z * sn, Oz + y * sn + z * c, { ...q, r: [th + (q.rx || 0), q.ry || 0, q.rz || 0] }), pt = (x, y, z) => [x, Oy + y * c - z * sn, Oz + y * sn + z * c];
    const slab = (p, d, bv = .018) => { const h = new T.Shape(); p.forEach(([x, y], i) => i ? h.lineTo(x, y) : h.moveTo(x, y)); return new T.ExtrudeGeometry(h, { depth: d, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 2 }); }, mir = p => [...p, ...p.slice().reverse().map(([x, y]) => [-x, y])];
    add(r, .13, { rim: '#3a3b44', dish: '#0c0c10', spokes: 5 }, 0, zf); add(r, .15, { rim: '#3a3b44', dish: '#0c0c10', spokes: 5 }, 0, zr);
    // apron, its two folded side cheeks and the black inner leg shield
    on(slab(mir([[-.12, .0], [-.225, .17], [-.255, .33], [-.215, .5], [-.165, .68]]), .1), o.c, 0, 0, -.05);
    for (const s of [-1, 1]) { on(slab(s > 0 ? [[0, .14], [.13, .2], [.13, .5], [0, .62]] : [[0, .62], [-.13, .5], [-.13, .2], [0, .14]], .035, .012), o.c, s * .2, 0, .03, { ry: s * -.75 }); tube(k, pt(s * .16, .6, -.075), pt(s * .235, .33, -.075), .007, '#ffb9a8'); }
    on(slab(mir([[-.15, .02], [-.27, .2], [-.27, .5], [-.17, .66]]), .05, .012), K, 0, 0, .075);
    // lamp: black visor, white light frame, bright centre lens
    on(slab(mir([[-.1, .015], [-.19, .15], [-.222, .3], [-.13, .235]]), .012, .006), K, 0, 0, -.082);
    const fr = [[-.212, .285], [-.183, .155], [-.1, .03], [.1, .03], [.183, .155], [.212, .285]], inn = [[-.205, .28], [-.12, .215], [.12, .215], [.205, .28]], low = [[-.165, .15], [-.085, .095], [.085, .095], [.165, .15]];
    for (const [L, w] of [[fr, .013], [inn, .011], [low, .009]]) for (let i = 0; i < L.length - 1; i++) { tube(k, pt(...L[i], -.1), pt(...L[i + 1], -.1), w, W2, { glow: 1 }); k.add(ball(w, 6), W2, ...pt(...L[i + 1], -.1), { glow: 1 }); }
    on(rbox(.15, .075, .02, .02), W2, 0, .155, -.098, { glow: 1 }); for (const s of [-1, 1]) on(rbox(.055, .06, .018, .012), '#b9d8ee', s * .122, .165, -.096, { rz: s * .5, glow: 1 }); k.halo('#eaf6ff', ...pt(0, .15, -.16), .62, 0, .6);
    // name and plate
    const text = (w, x0, y, u, z, col) => { const W3 = [...w].reduce((n, q) => n + PIX[q][0].length + 1, -1); let x = 0; for (const q of w) { PIX[q].forEach((row, j) => [...row].forEach((v, i) => { if (v === '1') on(box(u * 1.06, u * 1.06, .008), col, x0 - (x + i + .5 - W3 / 2) * u, y + (2 - j) * u, z, { glow: 1 }); })); x += PIX[q][0].length + 1; } };
    text('HAPI', 0, .575, .0165, -.072, o.c2); text('RIDE', 0, .475, .0165, -.072, o.c2); on(rbox(.2, .085, .014, .008), K, 0, .37, -.073); text('HR1', 0, .37, .0125, -.083, '#ffffff');
    // front mudguard and fork
    for (let i = 0; i < 9; i++) { const a = -.8 + i * .19; k.add(rbox(.19 - Math.abs(i - 4) * .008, .03, .1, .012), o.c, 0, r + Math.cos(a) * (r + .045), zf + Math.sin(a) * (r + .045), { r: [a, 0, 0] }); } for (const s of [-1, 1]) { k.add(rbox(.025, .15, .22, .02), o.c, s * .095, r + .2, zf + .02, { r: [.3, 0, 0] }); tube(k, [s * .1, r, zf], [s * .085, .72, zf + .14], .026, K); }
    // bar cowl with twin slim lamps, screen, grips, brake levers, long-stalk mirrors
    const by = 1.29, bz = -.41; k.add(slab(mir([[-.05, -.09], [-.2, -.02], [-.33, .07], [-.29, .12], [-.12, .075]]), .11, .02), o.c, 0, by, bz - .13, { r: [.45, 0, 0] });
    for (const s of [-1, 1]) { const e = (x, y, z) => [s * x, by + y * Math.cos(.45) - z * Math.sin(.45), bz - .13 + y * Math.sin(.45) + z * Math.cos(.45)]; tube(k, e(.09, -.035, -.022), e(.285, .062, -.022), .023, K); tube(k, e(.1, -.03, -.04), e(.27, .055, -.04), .008, W2, { glow: 1 });
      tube(k, [s * .2, by + .03, bz - .02], [s * .42, by + .035, bz + .07], .026, K); k.add(cyl(.036, .036, .13, 12), G, s * .4, by + .035, bz + .06, { r: [0, s * -.38, PI / 2] }); tube(k, [s * .28, by + .02, bz - .05], [s * .46, by + .005, bz + .0], .01, '#c9ced8'); tube(k, [s * .24, by + .05, bz - .02], [s * .37, by + .34, bz - .0], .011, K); k.add(rbox(.17, .1, .03, .03), K, s * .41, by + .38, bz, { r: [0, 0, s * .22] }); k.add(rbox(.145, .078, .01, .02), '#8fa6bd', s * .41, by + .38, bz + .018, { r: [0, 0, s * .22] }); }
    k.add(rbox(.2, .1, .02, .015), K, 0, by + .06, bz - .0, { r: [-.7, 0, 0] }); k.add(rbox(.15, .06, .01, .008), '#8ff0ff', 0, by + .072, bz + .008, { r: [-.7, 0, 0], glow: 1 }); k.add(rbox(.045, .06, .02, .006), '#ff5a4a', 0, by + .075, bz - .1, { r: [.45, 0, 0] });
    // floor, battery box, body, seat
    k.add(rbox(.2, .3, .12, .03), K, 0, .46, -.52, { r: [.3, 0, 0] }); k.add(rbox(.4, .07, .66, .025), K, 0, .3, -.21); k.add(box(.32, .012, .46), '#3a3b44', 0, .34, -.18); for (const s of [-1, 1]) k.add(rbox(.03, .06, .6, .012), o.c, s * .205, .305, -.16);
    k.add(loft([[.06, .3, .74, .13, .1], [.16, .27, .79, .19, .1], [.45, .3, .81, .2, .1], [.8, .48, .84, .17, .1], [1.0, .6, .84, .11, .1]], 28, .6), G); for (const s of [-1, 1]) { k.add(loft([[.1, .46, .66, .012], [.24, .4, .76, .035], [.6, .5, .81, .035], [.92, .66, .85, .02], [1.02, .74, .83, .008]], 18, .7), o.c, s * .175, 0, 0); tube(k, [s * .213, .55, .25], [s * .2, .74, .84], .008, '#ffb9a8'); }
    k.add(loft([[.04, .8, .87, .1], [.14, .78, .9, .16], [.45, .78, .885, .17], [.62, .79, .94, .165], [.86, .82, .95, .13], [.94, .85, .92, .07]], 26, .6), K);
    // tail: light bar, mudguard, plate, rack and crate
    k.add(rbox(.27, .1, .05, .02), o.c, 0, .75, 1.0); k.add(rbox(.24, .045, .03, .014), '#ff2c2c', 0, .765, 1.026, { glow: 1 }); for (const s of [-1, 1]) k.add(ball(.03, 10), '#ff9d2e', s * .165, .74, .99, { glow: 1 }); k.halo('#ff2c2c', 0, .765, 1.06, .42, 0, .55);
    k.add(rbox(.17, .24, .03, .012), K, 0, .56, 1.03, { r: [-.25, 0, 0] }); k.add(rbox(.19, .09, .014, .008), '#0c0c10', 0, .57, 1.052, { r: [-.25, 0, 0] }); plate(k, 'HR1', .572, 1.066, 1, .0125);
    for (const s of [-1, 1]) { tube(k, [s * .12, .86, .74], [s * .13, .94, 1.12], .014, K); tube(k, [s * .13, r, zr], [s * .14, .66, .74], .026, '#c9ced8'); }
    const cy = 1.07, cz = 1.03; k.add(rbox(.44, .025, .36, .01), '#8c9198', 0, cy - .12, cz); for (const y of [-.07, 0, .07, .13]) { const e = y > .1 ? .045 : .03; for (const s of [-1, 1]) { k.add(rbox(.018, e, .38, .006), '#a4a9b1', s * .225, cy + y, cz); k.add(rbox(.46, e, .018, .006), '#a4a9b1', 0, cy + y, cz + s * .185); } } for (const a of [-1, 1]) for (const d of [-1, 1]) k.add(rbox(.03, .28, .03, .008), '#8c9198', a * .22, cy + .01, cz + d * .18);
    k.add(rbox(.34, .075, .012, .008), o.c, 0, cy + .035, cz + .2); plate(k, 'HAPIRIDE', cy + .035, cz + .212, 1, .0098);
    U = { mode: 'sit', hip: .95, z: .28, knee: .95, arm: 1.12, tilt: -.04, sound: 'motor' };
  }
  if (o.t === 'moto' || o.t === 'chop' || o.t === 'super' || o.t === 'vesp') {
    const t = o.t, r = t === 'super' ? .33 : t === 'vesp' ? .22 : .31, zf = t === 'chop' ? -1.02 : t === 'vesp' ? -.62 : -.7, zr = t === 'vesp' ? .55 : .66, hb = t === 'chop' ? 1.28 : t === 'super' ? .92 : 1.06, hz = t === 'chop' ? -.36 : -.46, rw = t === 'super' ? .2 : t === 'chop' ? .24 : .12; add(r, t === 'super' ? .13 : .1, { rim: t === 'vesp' ? '#fff6e2' : t === 'chop' ? '#c9ced8' : o.c2, spokes: t === 'super' ? 5 : 8 }, 0, zf); add(r, rw, { rim: t === 'vesp' ? '#fff6e2' : t === 'chop' ? '#c9ced8' : o.c2, spokes: t === 'super' ? 5 : 8 }, 0, zr);
    for (const s of [-1, 1]) tube(k, [s * .085, r, zf], [s * .07, hb - .14, hz], .026, t === 'super' ? '#ffcf3a' : '#c9ced8');
    if (t === 'moto') { k.add(loft([[-.36, .5, .62, .1], [-.1, .42, .66, .15], [.3, .5, .76, .17], [.7, .62, .82, .14], [.98, .72, .84, .07]]), o.c); k.add(rbox(.27, .1, .82, .045), '#1b1a20', 0, .83, .38); for (const s of [-1, 1]) { k.add(loft([[-.5, .4, .72, .03], [-.36, .3, .98, .035], [-.26, .34, .9, .03]]), o.c, s * .17, 0, 0, { r: [0, s * .22, 0] }); k.add(rbox(.02, .05, .6, .008), o.c2, s * .172, .68, .42, { r: [-.16, 0, 0] }); k.add(ball(.035, 8), '#ff9d2e', s * .16, .8, .93, { glow: 1 }); } k.add(loft([[-.62, .86, .98, .06], [-.5, .8, 1.1, .13], [-.36, .84, 1.1, .1]]), o.c); k.add(rbox(.16, .1, .06, .035), '#fff6d0', 0, .95, -.6, { glow: 1 }); k.halo('#fff0b0', 0, .95, -.66, .4, 0, .45); k.add(rbox(.13, .04, .4, .02), o.c, 0, r * 2 + .05, zf, {}); k.add(rbox(.26, .24, .34, .06), '#5d6472', 0, .34, .06); k.add(cyl(.05, .065, .62, 14), '#aab2c0', .17, .3, .58, { r: [PI / 2 - .12, 0, 0] }); k.add(rbox(.14, .06, .04, .02), '#ff3a2c', 0, .8, 1.0, { glow: 1 }); k.halo('#ff3a2c', 0, .8, 1.05, .34, 0, .5); }
    if (o.box) { k.add(rbox(.62, .58, .56, .05), o.box, 0, 1.16, .92); k.add(rbox(.63, .1, .57, .03), o.c2, 0, 1.38, .92); k.add(ball(.14, 14), o.c2, 0, 1.1, 1.2, { s: [1, 1, .1] }); k.add(ring(.07, .018, PI, 12), o.box, 0, 1.08, 1.222, { r: [0, 0, PI] }); }
    if (t === 'vesp') { k.add(loft([[.02, .3, .72, .17], [.2, .24, .8, .27], [.55, .24, .82, .3], [.85, .32, .74, .22], [.98, .45, .62, .1]], 26, .7), o.c); k.add(rbox(.42, .06, .6, .025), o.c, 0, .27, -.16); k.add(box(.34, .02, .5), '#3a3a44', 0, .305, -.16); k.add(loft([[-.5, .3, .96, .1], [-.44, .26, 1, .27], [-.38, .28, .98, .27], [-.35, .34, .92, .22]], 26, .7), o.c); k.add(ball(.15, 16), o.c, 0, 1.02, -.47, { s: [1.05, .75, .95] }); k.add(ball(.09, 14), '#fff6d0', 0, 1.02, -.59, { s: [1, 1, .5], glow: 1 }); k.halo('#fff0b0', 0, 1.02, -.66, .42, 0, .45); k.add(rbox(.3, .11, .66, .05), '#8a5230', 0, .86, .42); k.add(ball(.2, 16), o.c, 0, .3, zf, { s: [.6, 1, 1.35] }); k.add(rbox(.1, .07, .04, .02), '#ff3a2c', 0, .66, .97, { glow: 1 }); for (const s of [-1, 1]) k.add(rbox(.02, .03, .5, .008), o.c2, s * .3, .52, .5); }
    if (t === 'chop') { k.add(loft([[-.4, .62, .74, .06], [-.22, .56, .86, .15], [.05, .56, .8, .13], [.16, .6, .7, .06]], 24, .7), o.c); for (const s of [-1, 1]) k.add(cone(.06, .3, 8), o.c2, s * .135, .74, -.12, { r: [PI / 2, 0, 0], s: [.3, 1, 1] }); tube(k, [0, .82, -.36], [0, .36, -.2], .035, o.c); tube(k, [0, .36, -.2], [0, .34, .5], .035, o.c); tube(k, [0, .62, .1], [0, r, zr], .035, o.c); k.add(rbox(.28, .1, .5, .05), '#4a2a1a', 0, .64, .34, { r: [-.08, 0, 0] }); k.add(rbox(.24, .3, .06, .03), '#4a2a1a', 0, .82, .62, { r: [.2, 0, 0] }); for (const q of [-.1, .1]) { k.add(cyl(.085, .1, .26, 14), '#aab2c0', 0, .46, .04 + q, { r: [q * 3, 0, 0] }); } for (const s of [-1, 1]) k.add(cyl(.036, .046, .9, 12), '#e9ecf2', .16, .26 + s * .05, .5, { r: [PI / 2, 0, 0] }); k.add(rbox(.27, .05, .5, .025), o.c, 0, r * 2 + .06, zr + .05, { r: [.12, 0, 0] }); for (const s of [-1, 1]) tube(k, [s * .07, 1.1, hz], [s * .3, hb, hz + .12], .022, '#e9ecf2'); k.add(ball(.09, 14), '#fff6d0', 0, .98, hz - .1, { s: [1, 1, .6], glow: 1 }); k.halo('#fff0b0', 0, .98, hz - .18, .42, 0, .45); k.add(ball(.05, 10), '#ff3a2c', 0, .68, zr + .32, { glow: 1 }); }
    if (t === 'super') { k.add(loft([[-.92, .72, .82, .05], [-.72, .56, .96, .16], [-.42, .32, .98, .2], [-.05, .24, .86, .2], [.25, .4, .72, .14]], 26, .62), o.c); k.add(loft([[-.3, .7, .82, .1], [-.1, .7, .95, .16], [.16, .68, .86, .13]], 22, .7), o.c); k.add(loft([[.18, .66, .78, .13], [.55, .76, .92, .14], [.92, .9, 1.02, .08], [1.06, .96, 1.02, .03]], 22, .6), o.c); k.add(rbox(.24, .06, .36, .03), '#1b1a20', 0, .83, .34, { r: [-.2, 0, 0] }); k.add(ball(.15, 16), '#2b3a55', 0, 1.0, -.58, { s: [.85, .8, 1.1] }); for (const s of [-1, 1]) { k.add(rbox(.1, .035, .08, .015), '#eafcff', s * .075, .78, -.86, { r: [0, s * .5, s * -.3], glow: 1 }); k.add(rbox(.015, .06, .7, .006), o.c2, s * .202, .56, -.25, { r: [.25, 0, 0] }); } k.halo('#dff6ff', 0, .78, -.95, .46, 0, .45); tube(k, [0, .4, .1], [0, r, zr], .05, '#3a3a44'); k.add(cyl(.06, .075, .5, 14), '#aab2c0', .17, .48, .62, { r: [PI / 2 + .25, 0, 0] }); k.add(rbox(.14, .035, .03, .012), '#ff3a2c', 0, .96, 1.05, { glow: 1 }); k.halo('#ff3a2c', 0, .96, 1.1, .36, 0, .5); k.add(rbox(.13, .04, .36, .02), o.c, 0, r * 2 + .06, zf); }
    bars(hb, t === 'chop' ? hz + .14 : hz + .06, t === 'chop' ? .36 : .29); if (t !== 'super') for (const s of [-1, 1]) { tube(k, [s * .22, hb, hz + .05], [s * .3, hb + .17, hz + .02], .01, '#24262e'); k.add(ball(.06, 10), '#24262e', s * .31, hb + .19, hz + .02, { s: [1.1, .8, .3] }); }
    U = { mode: 'sit', hip: t === 'chop' ? .72 : t === 'vesp' ? .92 : t === 'super' ? .86 : .88, z: t === 'chop' ? .3 : .3, knee: t === 'vesp' ? .95 : t === 'chop' ? 1.15 : .7, arm: t === 'chop' ? 1.35 : t === 'super' ? 1.0 : .95, tilt: t === 'super' ? -.55 : t === 'chop' ? .12 : -.05, sound: 'motor' };
  }
  g.add(k.mesh(mat)); g.userData = { wheels: W, ...U }; return g;
}
/* ---------- everything else ---------- */
function odd(o, mat) {
  const g = new T.Group(), k = new Kit(), t = o.t; let U = { mode: 'board', hip: .26, wheels: [] };
  if (t === 'banana') { k.add(loft(Array.from({ length: 19 }, (_, i) => { const q = (i - 9) / 9, h = .13 * Math.sqrt(1 - q * q * .82), y = .25 + q * q * .17; return [q * .98, y - h / 2, y + h / 2, .3 * Math.sqrt(1 - q * q * .93), 0]; }), 22, .8), o.c); for (const z of [-1, 1]) k.add(cyl(.045, .06, .14, 10), o.c2, 0, .43, z * 1.02, { r: [z * 1.1, 0, 0] }); for (const x of [-.1, .1]) k.add(rbox(.02, .02, .8, .008), '#d9a81a', x, .318, 0); U.wheels = boardWheels(g, mat, '#7bdc3a', [-.5, .5]); }
  if (t === 'surf' || t === 'snow') { const sf = t === 'surf'; k.add(ball(1, 28), o.c, 0, .2, 0, { s: [.36, .055, sf ? 1.25 : 1.05] }); k.add(ball(1, 26), o.c2, 0, .222, 0, { s: [.1, .045, sf ? 1.2 : 1] }); for (const z of [-.55, .62]) k.add(ball(1, 18), o.c3, 0, .226, z, { s: [.24, .038, .14] }); if (sf) for (let i = 0; i < 7; i++) k.add(ball(.13, 10), i % 2 ? '#ffffff' : '#8fe3f2', Math.sin(i * 2.4) * .4, .08, .9 + (i % 3) * .16, { s: [1, .6, 1] }); else for (const z of [-1, 1]) k.add(ball(1, 14), o.c2, 0, .25, z * .98, { s: [.24, .04, .13], r: [z * -.5, 0, 0] }); U = { mode: 'board', hip: .22, wheels: [], hover: .5 }; }
  if (t === 'tube') { k.add(ring(.5, .21, PI * 2, 32), o.c, 0, .28, .05, { r: [PI / 2, 0, 0] }); for (let i = 0; i < 6; i++) k.add(new T.TorusGeometry(.5, .216, 10, 6, .5), o.c2, 0, .28, .05, { r: [PI / 2, 0, i * PI / 3] }); U = { mode: 'sit', hip: .3, z: .16, knee: 1.5, arm: .35, tilt: .25, hover: .6, wheels: [] }; }
  if (t === 'cart') { const y0 = .42, y1 = .95; for (let i = 0; i < 5; i++) { const q = i / 4, w = .3 + q * .08, y = y0 + (y1 - y0) * q, zf = -.55 - q * .08, zb = .5; for (const s of [-1, 1]) tube(k, [s * w, y, zf], [s * w, y, zb], .012, o.c); tube(k, [-w, y, zf], [w, y, zf], .012, o.c); tube(k, [-w, y, zb], [w, y, zb], .012, o.c); } for (let i = 0; i < 8; i++) { const z = -.55 + i * .15; for (const s of [-1, 1]) tube(k, [s * .3, y0, z], [s * .38, y1, z], .009, o.c); } for (let i = 0; i < 5; i++) for (const z of [-.55, .5]) tube(k, [-.28 + i * .14, y0, z], [-.34 + i * .17, y1, z * 1.1], .009, o.c); k.add(box(.62, .02, 1.05), o.c, 0, y0, -.02); for (const s of [-1, 1]) { tube(k, [s * .3, .16, -.5], [s * .3, .2, .5], .02, o.c); tube(k, [s * .3, .2, .5], [s * .36, 1.06, .66], .022, o.c); } k.add(cyl(.032, .032, .8, 12), o.c2, 0, 1.06, .67, { r: [0, 0, PI / 2] }); k.add(rbox(.3, .12, .02, .02), o.c2, 0, .75, -.62); for (const z of [-.48, .5]) for (const s of [-1, 1]) { const w = wheel(.085, .05, { rim: '#8d96a6', spokes: 4 }, mat); w.position.set(s * .3, .085, z); g.add(w); U.wheels.push(w); } U = { mode: 'car', hip: .98, z: -.02, dip: .35, wheels: U.wheels }; }
  if (t === 'chair') { k.add(rbox(.56, .12, .54, .05), o.c2, 0, .56, .1); k.add(rbox(.52, .72, .1, .05), o.c2, 0, 1.0, .4, { r: [.12, 0, 0] }); k.add(rbox(.1, .4, .05, .02), o.c, 0, .74, .42); k.add(cyl(.035, .045, .3, 12), '#8d96a6', 0, .38, .1); for (let i = 0; i < 5; i++) { const a = i * 1.2566; tube(k, [0, .22, .1], [Math.sin(a) * .34, .13, .1 + Math.cos(a) * .34], .026, o.c); k.add(ball(.06, 10), o.c, Math.sin(a) * .34, .065, .1 + Math.cos(a) * .34); } for (const s of [-1, 1]) { k.add(rbox(.07, .05, .34, .02), o.c, s * .32, .82, .08); tube(k, [s * .32, .56, .1], [s * .32, .8, .1], .022, o.c); } U = { mode: 'sit', hip: .64, z: .12, knee: 1.25, arm: .3, armZ: 2.2, tilt: .1, wheels: [] }; }
  if (t === 'boat') { k.add(loft([[-1.35, .5, .62, .03], [-1.1, .3, .58, .17], [-.6, .13, .48, .34], [0, .1, .45, .4], [.6, .13, .48, .36], [1.05, .28, .56, .2], [1.25, .46, .6, .05]], 24, .8), o.c); k.add(loft([[-1, .47, .59, .12], [-.5, .43, .5, .28], [0, .42, .475, .33], [.5, .43, .5, .29], [.95, .47, .575, .13]], 22, .8), '#5a3420'); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const z = -1.1 + i * .26, w = .17 + .23 * Math.cos((z) * 1.25); k.add(rbox(.03, .06, .26, .012), i % 2 ? o.c2 : o.c3, s * w, .5 + z * z * .07, z, { r: [0, 0, 0] }); } for (const z of [-.4, .5]) k.add(rbox(.62, .04, .14, .015), '#c98a4e', 0, .47, z); for (let i = 0; i < 8; i++) k.add(ball(.13, 10), i % 2 ? '#ffffff' : '#8fe3f2', (i % 2 ? 1 : -1) * (.3 + (i % 3) * .05), .08, -.9 + i * .28, { s: [1, .5, 1.3] }); U = { mode: 'stand', hip: .44, z: .05, hover: .6, wheels: [] }; }
  if (t === 'broom') { tube(k, [0, .78, -1.0], [0, .72, .55], .034, o.c); for (let i = 0; i < 22; i++) { const a = i * 2.4, q = Math.sqrt(i / 22); tube(k, [Math.cos(a) * .04, .72 + Math.sin(a) * .04, .5], [Math.cos(a) * .17 * q, .7 + Math.sin(a) * .17 * q, 1.12], .017, i % 3 ? o.c2 : '#c98f2e'); } for (const z of [.56, .66]) k.add(ring(.09, .022, PI * 2, 16), '#a81f3c', 0, .72, z); for (let i = 0; i < 6; i++) k.add(ball(.03, 7), '#ffe88a', Math.sin(i * 2) * .22, .72 + Math.cos(i * 3) * .2, 1.2 + i * .1, { glow: 1 }); U = { mode: 'sit', hip: .78, z: .1, knee: .35, arm: .8, tilt: -.25, hover: 1, wheels: [] }; }
  if (t === 'plane') { for (const s of [-1, 1]) { const P = [[0, .34, -1.25], [s * .8, .42, .8], [s * .09, .34, .8], [0, .34, -1.25], [s * .09, .34, .8], [0, .08, .8]], q = new T.BufferGeometry(), f = []; for (let i = 0; i < 6; i += 3) { const A = P.slice(i, i + 3); f.push(...A.flat(), ...[A[0], A[2], A[1]].flat()); } q.setAttribute('position', new T.Float32BufferAttribute(f, 3)); q.computeVertexNormals(); k.add(q, s > 0 ? o.c : o.c2); tube(k, [0, .345, -1.25], [s * .8, .425, .8], .008, '#a9b8cc'); tube(k, [0, .345, -1.25], [s * .09, .345, .8], .008, '#a9b8cc'); } U = { mode: 'stand', hip: .36, z: .25, hover: 1, wheels: [] }; }
  if (t === 'cloud') { for (let i = 0; i < 16; i++) { const a = i * 2.4, q = Math.sqrt(i / 16); k.add(ball(.3 - q * .06, 16), i % 4 ? o.c : o.c2, Math.cos(a) * q * .5, .22 + (i % 3) * .05, Math.sin(a) * q * .82, { s: [1, .75, 1] }); } k.halo('#cfe6fb', 0, .04, 0, 1.2, 1, .35); U = { mode: 'stand', hip: .42, z: 0, hover: 1, wheels: [] }; }
  if (t === 'carpet') { for (let i = 0; i < 18; i++) { const z = -1.02 + i * .12, y = .26 + Math.sin(i * .75) * .045; k.add(box(.98, .035, .13), o.c, 0, y, z, { r: [-Math.cos(i * .75) * .28, 0, 0] }); for (const s of [-1, 1]) k.add(box(.08, .04, .13), o.c2, s * .41, y + .002, z, { r: [-Math.cos(i * .75) * .28, 0, 0] }); if (i % 4 === 2) { k.add(cyl(.2, .2, .02, 4), o.c3, 0, y + .022, z, { r: [0, PI / 4, 0] }); k.add(cyl(.1, .1, .024, 4), o.c2, 0, y + .026, z); } } for (const z of [-1.1, 1.1]) for (let i = 0; i < 9; i++) k.add(cyl(.012, .02, .15, 6), o.c2, -.44 + i * .11, .25, z, { r: [z > 0 ? -1.2 : 1.2, 0, 0] }); U = { mode: 'stand', hip: .3, z: 0, hover: 1, wheels: [] }; }
  if (t === 'ufo') { k.add(ball(1, 32), o.c, 0, .34, 0, { s: [.95, .17, .95] }); k.add(ball(1, 28), o.c3, 0, .25, 0, { s: [.62, .16, .62] }); k.add(cyl(.42, .48, .08, 28), o.c3, 0, .49, 0); k.add(ring(.42, .03, PI * 2, 28), '#e9ecf2', 0, .53, 0, { r: [PI / 2, 0, 0] }); for (let i = 0; i < 12; i++) k.add(ball(.055, 10), [o.c2, '#ffd23f', '#ff5fa2'][i % 3], Math.sin(i * .5236) * .84, .37, Math.cos(i * .5236) * .84, { glow: 1 }); k.halo(o.c2, 0, .04, 0, 1.3, 1, .8); U = { mode: 'stand', hip: .53, z: 0, hover: 1, wheels: [] }; }
  g.add(k.mesh(mat)); g.userData = U; return g;
}
export function ride(i, mat, auto) {
  let o = RIDES[i] || RIDES[0]; if (o.auto) o = { ...o, c: auto[0], c2: auto[1] };
  if (o.t === 'car') return car(o, mat); if (['kick', 'bike', 'moto', 'chop', 'super', 'vesp', 'hapi'].includes(o.t)) return twoWheel(o, mat); if (o.t !== 'deck') return odd(o, mat);
  const g = new T.Group(), k = new Kit(); deck(k, o); g.add(k.mesh(mat)); g.userData = { mode: 'board', hip: .26, wheels: boardWheels(g, mat, o.auto ? o.c2 : o.c3 === '#17161b' ? '#e2352f' : o.c2, o.long ? [-.8, .8] : [-.55, .55]) }; return g;
}
