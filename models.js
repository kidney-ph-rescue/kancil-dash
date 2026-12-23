// The cast. Animals share one four-legged rig, people and birds share a two-legged one.
import { T, Kit, CHAR, GHOST, box, rbox, cyl, ball, cone, ring } from './kit.js';
const PI = Math.PI;
const A = (name, cost, o) => ({ name, cost, group: 'Animals', kind: 'quad', ...o });
const B = (name, cost, o) => ({ name, cost, group: 'Animals', kind: 'bird', ...o });
const M = (name, cost, o) => ({ name, cost, group: 'Fantasy', kind: 'quad', ...o });
const H = (name, cost, o) => ({ name, cost, group: 'People', kind: 'human', ...o });
const deer = { ears: 'deer', snout: 'deer', tail: 'tuft', dots: 1 };
// order matters: saved games and online rooms refer to characters by number, so only add to the end
export const SKINS = [
  A('Kancil', 0, { ...deer, coat: '#b9683a', dark: '#7d3f22', belly: '#ffe9cf', sash: '#f4b92e', trim: '#c8252c' }),
  A('Pandan', 100, { ...deer, coat: '#6fae55', dark: '#3f7a35', belly: '#f0f8d8', sash: '#ffffff', trim: '#e8588a' }),
  A('Bunga Raya', 150, { ...deer, coat: '#e2506a', dark: '#9c2440', belly: '#ffe3e6', sash: '#2c7d4f', trim: '#f7cf3d' }),
  A('Malam', 200, { ...deer, coat: '#3a4a86', dark: '#212a57', belly: '#c9d6ff', sash: '#ff8a3c', trim: '#ffe27a' }),
  A('Emas', 1200, { ...deer, coat: '#f0b522', dark: '#b87a08', belly: '#fff6cf', sash: '#8a1c3c', trim: '#ffffff' }),
  A('Oyen', 0, { ears: 'cat', snout: 'cat', tail: 'cat', coat: '#f08a2c', dark: '#c25d12', belly: '#fff1dc', stripes: '#c9630f', leg: .5, neck: .12, l: .95, trim: '#2f7fc1' }),
  A('Arnab', 0, { ears: 'bunny', snout: 'cat', tail: 'puff', coat: '#f7f1ea', dark: '#d8cbbd', belly: '#ffffff', leg: .46, neck: .12, l: .85, h: 1.08, inner: '#ffb0bd', trim: '#e8588a' }),
  A('Harimau', 250, { ears: 'round', snout: 'cat', tail: 'long', coat: '#f39a2b', dark: '#2a1c18', belly: '#fff4e0', stripes: '#2a1c18', leg: .6, neck: .16, w: 1.12, head: 1.12, trim: '#c8252c' }),
  A('Tapir', 200, { ears: 'round', snout: 'tapir', tail: 'stub', coat: '#2b2a33', dark: '#1b1a21', belly: '#2b2a33', saddle: '#f5f2ee', leg: .52, neck: .16, w: 1.2, h: 1.12, trim: '#3aa6a0' }),
  A('Gajah', 400, { ears: 'elephant', snout: 'trunk', tail: 'thin', coat: '#8f9bb3', dark: '#6b7690', belly: '#a5b0c5', leg: .6, legR: 1.7, neck: .16, w: 1.4, h: 1.3, l: 1.02, head: 1.18, inner: '#e8a9b4', sash: '#c8252c', trim: '#f4b92e', hoof: '#e9e3d6' }),
  A('Panda', 300, { ears: 'round', snout: 'cat', tail: 'puff', coat: '#fbf8f3', dark: '#24222b', belly: '#ffffff', legs: '#24222b', patch: '#24222b', band: '#24222b', earC: '#24222b', leg: .48, legR: 1.35, neck: .14, w: 1.3, h: 1.18, l: .92, head: 1.2, trim: '#4fa05a' }),
  A('Rubah', 220, { ears: 'fox', snout: 'dog', tail: 'fox', coat: '#e2622a', dark: '#3a1d18', belly: '#fff2e2', legs: '#3a1d18', leg: .6, neck: .16, w: .95, trim: '#2f7fc1' }),
  A('Shiba', 220, { ears: 'fox', snout: 'dog', tail: 'curl', coat: '#e0a458', dark: '#b97a34', belly: '#fff6e8', leg: .56, neck: .16, trim: '#c8252c', scarf: '#c8252c' }),
  A('Lembu', 180, { ears: 'side', snout: 'cow', tail: 'thin', coat: '#fbf7f0', dark: '#2d2730', belly: '#fff', patches: '#2d2730', horns: '#e8dcc0', leg: .62, legR: 1.2, neck: .16, w: 1.24, h: 1.14, trim: '#f4b92e', hoof: '#4a3a36' }),
  A('Kambing', 180, { ears: 'side', snout: 'deer', tail: 'tuft', coat: '#e9e2d6', dark: '#a89b87', belly: '#fff', horns: '#7a6248', beard: '#fff', leg: .64, neck: .26, trim: '#3aa655' }),
  A('Singa', 450, { ears: 'round', snout: 'cat', tail: 'tassel', coat: '#e9ac4c', dark: '#8a4a1c', belly: '#fff0d2', mane: '#96501e', leg: .6, neck: .16, w: 1.1, head: 1.12, trim: '#c8252c' }),
  A('Beruang Madu', 260, { ears: 'round', snout: 'dog', tail: 'stub', coat: '#33262a', dark: '#1f1719', belly: '#33262a', bib: '#f2b542', snC: '#d9a566', leg: .5, legR: 1.4, neck: .14, w: 1.28, h: 1.16, l: .95, head: 1.12, trim: '#f2b542' }),
  A('Monyet', 240, { ears: 'side', snout: 'monkey', tail: 'curlLong', coat: '#8a5a3a', dark: '#5e3a24', belly: '#f0c9a0', face: '#f0c9a0', leg: .62, legR: .95, neck: .16, w: .92, l: .85, head: 1.12, trim: '#f7cf3d' }),
  A('Zebra', 280, { ears: 'deer', snout: 'horse', tail: 'tassel', coat: '#fbfaf7', dark: '#24222b', belly: '#fff', stripes: '#24222b', crest: '#24222b', leg: .76, neck: .42, trim: '#e8588a', hoof: '#24222b' }),
  A('Zirafah', 420, { ears: 'deer', snout: 'horse', tail: 'tassel', coat: '#f3c55c', dark: '#a8662a', belly: '#fff2cf', spots: '#b56f2c', ossi: 1, crest: '#a8662a', leg: .84, neck: .86, l: .92, trim: '#3aa655' }),
  A('Koala', 260, { ears: 'fluffy', snout: 'koala', tail: 'none', coat: '#9aa3b2', dark: '#6d7686', belly: '#eef1f5', leg: .44, legR: 1.2, neck: .12, w: 1.18, h: 1.1, l: .85, head: 1.25, inner: '#f2d5dc', trim: '#4fa05a' }),
  A('Kura-kura', 300, { ears: 'none', snout: 'none', tail: 'stub', coat: '#7dbb57', dark: '#4d8a3a', belly: '#e9e2a8', shell: '#a8672f', shell2: '#7a4520', leg: .42, legR: 1.3, neck: .22, w: 1.1, h: .8, trim: '#f7cf3d' }),
  A('Katak', 200, { ears: 'frog', snout: 'none', tail: 'none', coat: '#5fc04f', dark: '#358a38', belly: '#f2f7c9', dots: '#358a38', leg: .4, legR: 1.15, neck: .1, w: 1.25, h: .95, l: .8, head: 1.2, trim: '#ff8a3c' }),
  A('Dino', 500, { ears: 'none', snout: 'dino', tail: 'dino', coat: '#3fa89a', dark: '#22756e', belly: '#f6efc0', spikes: '#ff8a3c', dots: '#22756e', leg: .56, legR: 1.35, neck: .34, w: 1.14, trim: '#ff8a3c' }),
  M('Naga', 900, { ears: 'none', snout: 'dino', tail: 'dino', coat: '#d6352f', dark: '#8d1a24', belly: '#ffd678', spikes: '#ffcf3a', horns: '#ffcf3a', wings: '#ff8a3c', leg: .6, legR: 1.2, neck: .42, trim: '#ffcf3a' }),
  M('Unikorn', 800, { ears: 'deer', snout: 'horse', tail: 'rainbow', coat: '#fff6fb', dark: '#e9c4dd', belly: '#fff', uni: '#ffd23f', crest: 'rainbow', leg: .74, neck: .42, inner: '#ffb0d0', trim: '#b48cff', hoof: '#ffd23f' }),
  M('Robo Kancil', 700, { ears: 'antenna', snout: 'robot', tail: 'stub', coat: '#b9c6d6', dark: '#5d6b80', belly: '#e9f1f8', legs: '#5d6b80', robot: 1, eye: '#4ff0ff', leg: .7, neck: .3, sash: '#2b3a55', trim: '#4ff0ff', hoof: '#2b3a55' }),
  B('Ayam', 160, { coat: '#fbf7ef', dark: '#e3d6c0', belly: '#fff', beak: '#f5a623', comb: '#e2352f', tail: '#2f6b45', foot: '#f5a623', trim: '#e2352f' }),
  B('Itik', 160, { coat: '#ffd84a', dark: '#e8b21f', belly: '#ffe98c', beak: '#ff8a2c', bill: 1, foot: '#ff8a2c', trim: '#2f7fc1', tail: '#ffd84a', scarf: '#2f7fc1' }),
  B('Penguin', 260, { coat: '#2c3550', dark: '#1c2338', belly: '#ffffff', beak: '#ffb02e', foot: '#ffb02e', trim: '#e2352f', tail: '#1c2338', scarf: '#e2352f', tall: 1 }),
  H('Bintang Pop', 350, { hair: 'pop', hairC: '#25c4c9', hair2: '#8df3ee', top: '#f4f1fa', top2: '#ff5fa2', sleeve: '#f4f1fa', pants: '#2b2540', shoe: '#ff5fa2', mic: 1, star: '#ffcf3a', trim: '#ff5fa2' }),
  H('Rocker', 350, { hair: 'mohawk', hairC: '#ff3d6e', hair2: '#ffb03a', top: '#26222e', top2: '#e9e4f0', sleeve: '#26222e', pants: '#3b4f86', shoe: '#e2352f', guitar: 1, trim: '#ff3d6e' }),
  H('Pemain Bola', 220, { hair: 'short', hairC: '#2a1c18', top: '#ffcf3a', top2: '#1d1c24', sleeve: '#ffcf3a', pants: '#1d1c24', shoe: '#ffffff', shorts: 1, stripes: '#1d1c24', num: 1, skin: '#b97a4c', trim: '#1d1c24' }),
  H('Kakak Laju', 220, { hair: 'tudung', hairC: '#ef7fa8', top: '#1f7f86', top2: '#ffcf3a', sleeve: '#1f7f86', pants: '#26304d', shoe: '#ffffff', skin: '#e0a878', trim: '#ef7fa8' }),
  H('Pesilat', 300, { hair: 'tanjak', hairC: '#2a1c18', cap: '#c8252c', top: '#1c1b22', top2: '#c8252c', sleeve: '#1c1b22', pants: '#1c1b22', shoe: '#c68a5a', sash: '#c8252c', skin: '#c68a5a', trim: '#f4b92e' }),
  H('Ninja', 380, { hair: 'ninja', hairC: '#2a2f52', top: '#2a2f52', top2: '#e2352f', sleeve: '#2a2f52', pants: '#1e2240', shoe: '#14162b', sash: '#e2352f', sword: 1, trim: '#e2352f' }),
  H('Angkasawan', 600, { hair: 'helmet', hairC: '#ffffff', top: '#f3f5fa', top2: '#ff8a2c', sleeve: '#f3f5fa', pants: '#f3f5fa', shoe: '#9aa5ba', pack: '#cfd6e4', bulky: 1, trim: '#ff8a2c' }),
  H('Makcik Pasar', 280, { hair: 'bun', hairC: '#4a4450', top: '#b3387e', top2: '#ffd86b', sleeve: '#b3387e', pants: '#7a2a8a', skirt: '#ffb347', shoe: '#7a4a22', skin: '#d79a68', flowers: 1, trim: '#ffd86b' }),
  { name: 'Pocong Comel', cost: 666, group: 'Fantasy', kind: 'hop', coat: '#f7f4ec', dark: '#d8d2c0', trim: '#b6a57e' },
  H('Alien', 500, { group: 'Fantasy', hair: 'alien', hairC: '#7be06a', skin: '#7be06a', top: '#5a3fa8', top2: '#4ff0ff', sleeve: '#7be06a', pants: '#3a2a78', shoe: '#2a1f58', bigEyes: 1, trim: '#4ff0ff' }),
];
const RAIN = ['#ff6b8b', '#ffb03a', '#ffe45c', '#6fdc8c', '#5ab8ff', '#b48cff'];

function skateboard(c1, c2, mat) {
  const k = new Kit(), g = new T.Group();
  k.add(rbox(.66, .08, 1.5, .04), c1, 0, .24, 0); for (const z of [-1, 1]) k.add(rbox(.64, .08, .42, .04), c1, 0, .32, z * .88, { r: [z * -.42, 0, 0] });
  k.add(box(.5, .02, 1.45), '#2a2630', 0, .287, 0); k.add(box(.12, .024, 1.45), c2, 0, .29, 0);
  for (const z of [-.55, .55]) { k.add(cyl(.045, .045, .62, 8), '#c9ced8', 0, .15, z, { r: [0, 0, PI / 2] }); for (const x of [-.29, .29]) { k.add(cyl(.115, .115, .13, 12), c2, x, .115, z, { r: [0, 0, PI / 2] }); k.add(cyl(.05, .05, .14, 8), '#ffffff', x, .115, z, { r: [0, 0, PI / 2] }); } }
  g.add(k.mesh(mat)); g.visible = false; return g;
}
function eyes(h, x, y, z, s, o) {
  for (const q of [-1, 1]) {
    if (o.patch) h.add(ball(.15 * s, 10), o.patch, q * x * 1.02, y - .03, z + .02, { s: [.95, 1.2, .7], r: [0, 0, q * -.4] });
    if (o.eye) { h.add(ball(.1 * s, 10), o.eye, q * x, y, z - .02, { glow: 1 }); continue; }
    h.add(ball(.1 * s, 12), '#ffffff', q * x, y, z); h.add(ball(.075 * s, 12), '#24130f', q * x * 1.1, y, z - .045 * s); h.add(ball(.027 * s, 6), '#ffffff', q * x * 1.02, y + .035 * s, z - .112 * s);
  }
}
function quad(o, mat) {
  const root = new T.Group(), body = new T.Group(); root.add(body);
  const L = o.leg || .74, W = .36 * (o.w || 1), Hh = .37 * (o.h || 1), Z = .56 * (o.l || 1), by = L + .06 + Hh * .33, zc = .08, R = o.legR || 1;
  const at = z => Math.sqrt(Math.max(.02, 1 - ((z - zc) / Z) ** 2)); // body radius at z
  const b = new Kit();
  const band = (z, w, c, k = 1.03) => { const n = Math.max(1, Math.round(w / .07)), d = w / n; for (let i = 0; i < n; i++) { const a = z - w / 2 + i * d; b.add(cyl(at(a + d), at(a), d, 22), c, 0, by, a + d / 2, { r: [PI / 2, 0, 0], s: [W * k, 1, Hh * k] }); } };
  const on = (a, z, k = 1) => [Math.sin(a) * W * at(z) * k, by + Math.cos(a) * Hh * at(z) * k, z];
  b.add(ball(1, 22), o.coat, 0, by, zc, { s: [W, Hh, Z] });
  if (o.belly !== o.coat) b.add(ball(1, 18), o.belly, 0, by - Hh * .2, zc - .02, { s: [W * .93, Hh * .84, Z * .95] });
  if (o.robot) for (const z of [-.2, .36]) band(z, .05, o.dark);
  if (o.saddle) band(.16, .62, o.saddle, 1.025);
  if (o.band) band(-.2, .24, o.band, 1.03);
  if (o.stripes) for (let i = 0; i < 6; i++) { const z = -.3 + i * .15; for (const s of [-1, 1]) for (let j = 0; j < 4; j++) { const a = s * (.12 + j * .42), p = on(a, z + j * .02, .985); b.add(ball(.05, 7), o.stripes, ...p, { s: [1.1 - j * .16, 1.9 - j * .3, .75], r: [0, 0, -a + PI / 2] }); } }
  if (o.spots) for (let i = 0; i < 26; i++) { const z = -.36 + (i % 6) * .165, a = (i * 2.4) % 4.2 - 2.1; b.add(ball(.085, 6), o.spots, ...on(a, z, .97), { s: [1, 1, 1.1] }); }
  if (o.patches) for (const [a, z, r] of [[.9, .2, .26], [-1.1, -.05, .24], [-.5, .44, .2], [1.3, -.26, .18], [-1.5, .4, .17]]) b.add(ball(r, 10), o.patches, ...on(a, z, .82));
  if (o.dots) for (const a of [-.62, -.25, .25, .62]) for (const z of [.2, .38, .54]) b.add(ball(.042, 6), o.dots === 1 ? o.belly : o.dots, ...on(a, z, .99));
  if (o.sash) { band(-.04, .2, o.sash, 1.05); band(-.04, .05, o.trim, 1.07); }
  if (o.shell) { b.add(ball(1, 18), o.shell, 0, by + .1, .14, { s: [W * 1.4, Hh * 1.5, Z * 1.08] }); b.add(cyl(1, 1, .09, 24), '#e9d9a0', 0, by - .02, .14, { s: [W * 1.45, 1, Z * 1.13] }); for (let i = 0; i < 11; i++) { const a = i ? (i - 1) % 5 * 1.257 + (i > 5 ? .6 : 0) : 0, r = i ? (i > 5 ? .88 : .5) : 0; b.add(cyl(.13, .17, .06, 6), o.shell2, Math.sin(a) * W * 1.4 * r, by + .1 + Hh * 1.5 * Math.sqrt(1 - r * r) * .99, .14 + Math.cos(a) * Z * 1.08 * r, { r: [Math.cos(a) * r * 1.1, 0, -Math.sin(a) * r * 1.1] }); } }
  if (o.spikes) for (let i = 0; i < 6; i++) { const z = -.34 + i * .18; b.add(cone(.09, .26, 5), o.spikes, 0, by + Hh * at(z) + .07, z, { s: [.55, 1, 1.1] }); }
  if (o.wings) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.add(ball(1, 8), i % 2 ? o.trim : o.wings, s * (W + .24 + i * .06), by + .42 - i * .1, .02 + i * .16, { s: [.42 - i * .06, .05, .15], r: [0, s * -.35, s * (.75 - i * .15)] });
  body.add(b.mesh(mat));
  // head
  const head = new T.Group(), N = o.neck === undefined ? .36 : o.neck, S = o.head || 1, hz = -Z * .72; head.position.set(0, by + Hh * .6, hz); body.add(head);
  const h = new Kit(), hy = N, hf = -.14 - N * .12, face = o.face || o.coat, sn = o.snC || o.belly;
  h.add(cyl(.17 * S, .23, N + .34, 14), o.coat, 0, N * .5 - .14, hf * .35 + .05, { r: [-.32, 0, 0] }); h.add(ball(.235, 14), o.coat, 0, -.2, .1);
  h.add(ball(.31 * S, 20), o.coat, 0, hy, hf, { s: [.95, .93, 1] });
  if (o.face) h.add(ball(.25 * S, 16), o.face, 0, hy - .03, hf - .1, { s: [1, .92, .86] });
  if (o.spots && N > .5) for (let i = 0; i < 9; i++) h.add(ball(.06, 6), o.spots, Math.sin(i * 2.1) * .17, -.1 + i * .08, hf * .4 + .05 + Math.cos(i * 2.1) * .17);
  const f = hf - .28 * S, sk = o.snout;
  const nose = (c, y, z, r = .07) => h.add(ball(r, 10), c, 0, y, z, { s: [1.15, .85, .8] });
  if (sk === 'deer') { h.add(ball(.19, 14), sn, 0, hy - .09, f + .02, { s: [.9, .72, 1.1] }); nose('#2a1712', hy - .04, f - .18); }
  else if (sk === 'cat') { h.add(ball(.14 * S, 12), sn, -.07 * S, hy - .1 * S, f + .02, { s: [1, .8, .8] }); h.add(ball(.14 * S, 12), sn, .07 * S, hy - .1 * S, f + .02, { s: [1, .8, .8] }); nose('#e77f86', hy - .04 * S, f - .09 * S, .05); }
  else if (sk === 'dog') { h.add(ball(.17 * S, 12), sn, 0, hy - .09, f - .02, { s: [.95, .75, 1.35] }); nose('#241614', hy - .03, f - .23, .065); }
  else if (sk === 'cow') { h.add(rbox(.4, .26, .3, .12), '#f7b7ae', 0, hy - .12, f - .02); for (const x of [-.09, .09]) h.add(ball(.035, 6), '#8a4a48', x, hy - .09, f - .17); }
  else if (sk === 'horse') { h.add(rbox(.27, .27, .46, .12), o.uni ? '#ffd9e8' : o.crest === '#24222b' ? '#3a3640' : '#e9b06a', 0, hy - .1, f - .06); for (const x of [-.07, .07]) h.add(ball(.026, 6), '#3a2420', x, hy - .06, f - .28); }
  else if (sk === 'tapir') { h.add(ball(.18, 12), o.coat, 0, hy - .07, f - .02, { s: [.9, .8, 1.4] }); h.add(cyl(.085, .1, .22, 10), o.dark, 0, hy - .14, f - .25, { r: [.7, 0, 0] }); }
  else if (sk === 'trunk') { for (let i = 0; i < 7; i++) h.add(ball(.13 - i * .009, 10), i % 2 ? o.dark : o.coat, 0, hy - .1 - i * .085 + (i > 4 ? (i - 4) * .06 : 0), f - .03 - Math.sin(i * .35) * .2); for (const x of [-1, 1]) h.add(cone(.055, .3, 8), '#fff8e8', x * .17, hy - .2, f - .1, { r: [-1.9, 0, 0] }); }
  else if (sk === 'koala') { h.add(ball(.14, 12), '#2f2c38', 0, hy - .03, f - .03, { s: [.72, 1.2, .8] }); }
  else if (sk === 'monkey') { h.add(ball(.18, 12), sn, 0, hy - .11, f + .01, { s: [1.05, .72, .9] }); for (const x of [-.04, .04]) h.add(ball(.02, 6), '#5e3a24', x, hy - .06, f - .15); }
  else if (sk === 'dino') { h.add(rbox(.36, .24, .42, .11), o.coat, 0, hy - .07, f - .05); h.add(rbox(.32, .1, .38, .05), o.belly, 0, hy - .18, f - .04); for (const x of [-.08, .08]) h.add(ball(.026, 6), o.dark, x, hy + .02, f - .25); }
  else if (sk === 'robot') { h.add(rbox(.3, .2, .26, .05), o.dark, 0, hy - .1, f); h.add(box(.22, .04, .02), o.trim, 0, hy - .1, f - .14, { glow: 1 }); }
  else { h.add(ball(.05, 8), o.dark, -.06, hy - .02, f - .02, { s: [.5, .5, .5] }); h.add(ball(.05, 8), o.dark, .06, hy - .02, f - .02, { s: [.5, .5, .5] }); h.add(ring(.1, .015, PI, 10), o.dark, 0, hy - .07, f - .01, { r: [0, 0, PI] }); }
  if (o.ears === 'frog') { for (const x of [-1, 1]) h.add(ball(.13, 12), o.coat, x * .19, hy + .26, hf - .06); eyes(h, .19, hy + .29, hf - .14, 1.15, o); }
  else eyes(h, (o.face ? .14 : .2) * S, hy + .06, hf - (o.face ? .25 : .19) * S, S * (o.ears === 'fluffy' ? .8 : 1), o);
  for (const x of [-1, 1]) if (['cat', 'koala', 'robot'].includes(sk) === false && sk !== 'trunk') h.add(ball(.05, 8), '#ff9d8c', x * .25 * S, hy - .06, hf - .17 * S, { s: [.6, .7, .8] });
  if (o.mane) for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; h.add(ball(.17, 8), i % 2 ? o.mane : o.dark, Math.cos(a) * .32, hy + Math.sin(a) * .32, hf + .1, { s: [1, 1, 1.2] }); if (i % 2) h.add(ball(.19, 8), o.mane, Math.cos(a) * .24, hy - .08 + Math.sin(a) * .26, hf + .26); }
  if (o.horns) for (const x of [-1, 1]) for (let i = 0; i < 4; i++) h.add(cone(.07 - i * .013, .15, 7), o.horns, x * (.15 + i * .045), hy + .3 + i * .075, hf + .04 + i * .035, { r: [.35, 0, x * -.35] });
  if (o.ossi) for (const x of [-.1, .1]) { h.add(cyl(.03, .035, .2, 7), o.coat, x, hy + .36, hf); h.add(ball(.055, 8), o.dark, x, hy + .47, hf); }
  if (o.uni) { for (let i = 0; i < 5; i++) h.add(cyl(.05 - i * .009, .058 - i * .009, .1, 8), i % 2 ? '#fff1a8' : o.uni, 0, hy + .33 + i * .09, hf - .12 - i * .03, { r: [-.3, 0, 0], glow: 1 }); }
  if (o.crest) for (let i = 0; i < 8; i++) { const t = i / 7; h.add(ball(.1, 7), o.crest === 'rainbow' ? RAIN[i % 6] : o.crest, 0, hy + .28 - t * (N + .36), hf + .1 + t * .24 + (t < .3 ? 0 : .06), { s: [.6, 1.15, 1] }); }
  if (o.beard) h.add(cone(.08, .24, 7), o.beard, 0, hy - .32, f, { r: [PI, 0, 0] });
  if (o.bib) h.add(ball(.2, 12), o.bib, 0, -.12, -.06, { s: [1.1, .7, .7] });
  if (o.scarf) { h.add(ring(.235, .065, 6.2832, 18), o.scarf, 0, N * .5 - .08, .03, { r: [PI / 2 - .3, 0, 0] }); h.add(rbox(.14, .05, .36, .02), o.scarf, .1, N * .5 - .02, .32, { r: [.25, .3, 0] }); }
  if (o.stripes) for (const x of [-.12, 0, .12]) h.add(ball(.04, 7), o.stripes, x * S, hy + .275 * S - Math.abs(x) * .25, hf - .06, { s: [.6, .5, 2.4], r: [-.25, 0, 0] });
  head.add(h.mesh(mat));
  const ears = o.ears === 'none' || o.ears === 'frog' ? [] : [-1, 1].map(x => {
    const e = new T.Group(), k = new Kit(), c = o.earC || o.coat, inn = o.inner || '#f3a493'; e.position.set(x * .19 * S, hy + .2 * S, hf + .06);
    if (o.ears === 'deer') { k.add(ball(.15, 12), c, 0, .16, 0, { s: [.7, 1.45, .4] }); k.add(ball(.1, 10), inn, 0, .16, -.04, { s: [.65, 1.4, .3] }); e.rotation.z = -x * .5; }
    else if (o.ears === 'cat' || o.ears === 'fox') { const t = o.ears === 'fox' ? 1.25 : 1; k.add(cone(.14, .3 * t, 5), c, 0, .13 * t, 0, { s: [1, 1, .6] }); k.add(cone(.09, .2 * t, 5), inn, 0, .12 * t, -.045, { s: [1, 1, .5] }); if (o.ears === 'fox' && o.legs) k.add(cone(.065, .14, 5), o.dark, 0, .245, 0, { s: [1, 1, .62] }); e.rotation.z = -x * .22; }
    else if (o.ears === 'bunny') { k.add(ball(.12, 12), c, 0, .32, 0, { s: [.75, 3, .5] }); k.add(ball(.08, 10), inn, 0, .32, -.045, { s: [.65, 3.2, .4] }); e.rotation.z = -x * .16; }
    else if (o.ears === 'elephant') { k.add(ball(.36, 14), c, x * .26, -.08, .03, { s: [1, 1.15, .2] }); k.add(ball(.28, 12), inn, x * .26, -.09, -.02, { s: [1, 1.12, .16] }); }
    else if (o.ears === 'side') { k.add(ball(.15, 10), c, x * .14, -.05, 0, { s: [1.25, .68, .45] }); k.add(ball(.1, 8), inn, x * .15, -.05, -.045, { s: [1.2, .6, .35] }); }
    else if (o.ears === 'antenna') { k.add(cyl(.02, .025, .3, 6), o.dark, 0, .16, 0); k.add(ball(.06, 8), o.trim, 0, .33, 0, { glow: 1 }); }
    else { const q = o.ears === 'fluffy' ? 1.7 : 1.05; k.add(ball(.13 * q, 12), c, x * .04 * q, .04, 0, { s: [1, 1, .55] }); k.add(ball(.085 * q, 10), o.earC || inn, x * .04 * q, .03, -.05, { s: [1, 1, .5] }); }
    e.add(k.mesh(mat)); head.add(e); return e;
  });
  // tail
  const tail = new T.Group(), k = new Kit(), t = o.tail; tail.position.set(0, by + Hh * .35, zc + Z * .9); let any = 1;
  if (t === 'tuft') { k.add(ball(.13, 10), o.dark, 0, .1, .03, { s: [.8, 1.5, .5] }); k.add(ball(.11, 10), '#fffaf0', 0, .09, .07, { s: [.8, 1.5, .5] }); }
  else if (t === 'cat' || t === 'long') for (let i = 0; i < 9; i++) k.add(ball(.075, 8), o.stripes && i % 2 ? o.stripes : o.coat, 0, i * .09, .05 + Math.sin(i * .5) * .14);
  else if (t === 'puff') k.add(ball(.16, 12), o.band ? o.coat : '#ffffff', 0, .02, .05);
  else if (t === 'fox') { for (let i = 0; i < 6; i++) k.add(ball(.1 + Math.sin(i * .6) * .1, 12), i > 3 ? '#fff6ea' : o.coat, 0, .04 + i * .1, .08 + i * .09); }
  else if (t === 'curl') for (let i = 0; i < 8; i++) { const a = i * .62; k.add(ball(.1, 10), i > 4 ? o.belly : o.coat, 0, .16 + Math.sin(a - 1.2) * .16, .02 + Math.cos(a - 1.2) * .13); }
  else if (t === 'curlLong') for (let i = 0; i < 14; i++) { const a = i * .42; k.add(ball(.052, 8), o.coat, 0, i < 8 ? i * .1 : .8 + Math.sin(a - 3.3) * .13, i < 8 ? .06 + Math.sin(i * .4) * .15 : .14 + Math.cos(a - 3.3) * -.12); }
  else if (t === 'thin' || t === 'tassel') { for (let i = 0; i < 7; i++) k.add(ball(.042, 7), o.coat, 0, .08 - i * .07, .05 + Math.sin(i * .45) * .1); k.add(ball(.08, 8), o.dark, 0, -.42, .08, { s: [.8, 1.5, .8] }); }
  else if (t === 'dino') { for (let i = 0; i < 8; i++) { k.add(ball(.24 - i * .026, 12), o.coat, 0, -.1 + i * .015, -.02 + i * .11); if (o.spikes && i < 7) k.add(cone(.06, .17, 5), o.spikes, 0, .15 - i * .022, i * .11, { s: [.55, 1, 1] }); } }
  else if (t === 'rainbow') for (let i = 0; i < 6; i++) k.add(ball(.09, 10), RAIN[i], (i - 2.5) * .035, -.1, .1 + (i % 2) * .04, { s: [.7, 3.2, .8], r: [-.35, 0, (i - 2.5) * .09] });
  else if (t === 'stub') k.add(ball(.08, 8), o.dark, 0, .02, .05); else any = 0;
  if (any) { tail.add(k.mesh(mat)); body.add(tail); }
  const legs = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => { const l = new T.Group(); l.position.set(x * W * .56, L, zc + z * Z * .6 - .03); const q = new Kit(), c = o.legs || o.coat, ll = L - .06; q.add(cyl(.1 * R, .06 * R, ll, 10), c, 0, -ll / 2 + .06, 0); q.add(ball(.115 * R, 10), c, 0, .03, 0); if (o.stripes) for (let i = 1; i < 4; i++) q.add(cyl(.095 * R - i * .007, .092 * R - i * .007, .035, 10), o.stripes, 0, .02 - i * ll * .22, 0); q.add(cyl(.07 * R, .085 * R, .14, 10), o.hoof || (o.legs ? o.legs : o.dark), 0, -L + .075, -.01); l.add(q.mesh(mat)); body.add(l); return l; });
  root.userData = { kind: 'quad', body, head, ears, tail, legs, hy: head.position.y, L };
  return root;
}
function human(o, mat) {
  const root = new T.Group(), body = new T.Group(); root.add(body); const sk = o.skin || '#f3c49c', fat = o.bulky ? 1.18 : 1, b = new Kit();
  b.add(rbox(.54 * fat, .6, .36 * fat, .15), o.top, 0, 1.02, 0); b.add(rbox(.5 * fat, .2, .34 * fat, .09), o.pants, 0, .74, 0);
  b.add(box(.12, .5, .02), o.top2, 0, 1.03, -.185 * fat);
  if (o.stripes) for (const x of [-.16, .16]) b.add(rbox(.07, .56, .375, .03), o.stripes, x, 1.03, 0);
  if (o.num) { b.add(box(.05, .26, .03), '#ffffff', -.05, 1.06, .19); b.add(box(.05, .26, .03), '#ffffff', .07, 1.06, .19); }
  if (o.sash) { b.add(rbox(.57 * fat, .12, .39 * fat, .05), o.sash, 0, .84, 0); b.add(rbox(.1, .34, .05, .02), o.sash, .14, .68, .2, { r: [.15, 0, .15] }); }
  if (o.star) { for (let i = 0; i < 5; i++) b.add(cone(.055, .17, 4), o.star, Math.sin(i * 1.2566) * .085, 1.1 + Math.cos(i * 1.2566) * .085, .19, { r: [0, 0, -i * 1.2566], s: [1, 1, .35] }); b.add(rbox(.56, .07, .38, .03), o.top2, 0, .8, 0); }
  if (o.flowers) for (let i = 0; i < 10; i++) b.add(ball(.045, 6), o.top2, Math.sin(i * 2.4) * .22, .84 + (i % 5) * .1, (i % 2 ? 1 : -1) * .175, { s: [1, 1, .4] });
  if (o.skirt) b.add(cyl(.26, .36, .42, 16), o.skirt, 0, .58, 0);
  if (o.guitar) { b.add(ball(.24, 12), '#c8252c', -.05, .95, .27, { s: [1, 1.15, .3] }); b.add(ball(.18, 12), '#c8252c', .06, 1.22, .27, { s: [1, 1, .32] }); b.add(box(.07, .7, .05), '#5a3420', .26, 1.55, .27, { r: [0, 0, -.55] }); b.add(cyl(.07, .07, .03, 12), '#1a1216', 0, 1.05, .35, { r: [PI / 2, 0, 0] }); }
  if (o.sword) { b.add(rbox(.07, .95, .06, .02), '#1a1c30', 0, 1.18, .25, { r: [0, 0, .75] }); b.add(rbox(.08, .22, .07, .02), o.top2, -.42, 1.57, .25, { r: [0, 0, .75] }); }
  if (o.pack) { b.add(rbox(.48, .58, .24, .08), o.pack, 0, 1.08, .3); for (const x of [-.13, .13]) b.add(cyl(.08, .1, .16, 10), '#5d6b80', x, .74, .32); b.add(box(.3, .06, .02), o.top2, 0, 1.2, .425); }
  body.add(b.mesh(mat));
  const head = new T.Group(); head.position.set(0, 1.34, 0); body.add(head); const h = new Kit(), y = .32;
  h.add(cyl(.09, .1, .14, 10), sk, 0, .02, 0); h.add(ball(.34, 20), sk, 0, y, 0, { s: [.98, .98, .95] });
  if (o.hair !== 'tudung' && o.hair !== 'helmet' && o.hair !== 'ninja' && o.hair !== 'alien') for (const x of [-1, 1]) h.add(ball(.07, 8), sk, x * .335, y - .02, 0, { s: [.6, 1, .8] });
  if (o.bigEyes) for (const x of [-1, 1]) { h.add(ball(.13, 12), '#17131f', x * .15, y + .02, -.27, { s: [.9, 1.3, .5], r: [0, 0, x * .4] }); h.add(ball(.03, 6), '#fff', x * .12, y + .09, -.335); }
  else for (const x of [-1, 1]) { h.add(ball(.062, 10), '#24130f', x * .13, y, -.295, { s: [.85, 1.25, .6] }); h.add(ball(.02, 6), '#ffffff', x * .12, y + .035, -.335); h.add(ball(.05, 8), '#ff9d8c', x * .22, y - .1, -.24, { s: [1, .6, .5] }); }
  if (o.hair !== 'ninja') h.add(ring(.07, .014, PI, 10), '#8a3a34', 0, y - .1, -.315, { r: [.15, 0, PI] });
  const c = o.hairC, c2 = o.hair2 || c;
  if (o.hair === 'pop') { h.add(ball(.37, 18), c, 0, y + .06, .05, { s: [1, .98, .97] }); for (let i = 0; i < 9; i++) h.add(ball(.13, 9), i % 3 === 1 ? c2 : c, -.3 + i * .075, y + .25 - Math.abs(i - 5) * .025, -.2 - Math.sin(i * .4) * .08, { s: [.8, 1.15, .7], r: [0, 0, -.5] }); for (let i = 0; i < 7; i++) h.add(ball(.12, 8), i % 2 ? c2 : c, -.27 + i * .09, y - .13, .24 - Math.abs(i - 3) * .03, { s: [.8, 1.3, .8] }); }
  else if (o.hair === 'mohawk') { h.add(ball(.35, 16), '#3a2a30', 0, y + .035, .03, { s: [.99, .97, .97] }); for (let i = 0; i < 8; i++) { const a = -.7 + i * .38; h.add(cone(.1, .36, 6), i % 2 ? c2 : c, 0, y + Math.cos(a) * .44, Math.sin(a) * .42, { r: [a, 0, 0], s: [.6, 1, 1.1] }); } }
  else if (o.hair === 'short' || o.hair === 'tanjak') { h.add(ball(.365, 18), c, 0, y + .07, .05, { s: [.98, .95, .95] }); for (let i = 0; i < 6; i++) h.add(ball(.09, 8), c, -.22 + i * .088, y + .25, -.22, { s: [.9, .8, .7] }); if (o.cap) { h.add(cyl(.36, .37, .15, 20), o.cap, 0, y + .2, .01, { r: [.08, 0, 0] }); h.add(cyl(.365, .375, .04, 20), o.trim, 0, y + .14, .01, { r: [.08, 0, 0] }); h.add(cone(.24, .5, 4), o.cap, .06, y + .42, .02, { r: [0, .4, -.35], s: [1.1, 1, .45] }); } }
  else if (o.hair === 'tudung') { h.add(ball(.4, 20), c, 0, y + .02, .06, { s: [1, 1.04, .97] }); h.add(ring(.3, .075, 6.2832, 22), c, 0, y, -.17, { s: [1, 1.05, 1] }); h.add(cone(.42, .5, 18), c, 0, y - .32, .06, { s: [1, 1, .85] }); h.add(ring(.4, .022, PI, 22), o.top2, 0, y + .04, -.02); }
  else if (o.hair === 'ninja') { h.add(ball(.375, 20), c, 0, y + .01, .03); h.add(rbox(.5, .15, .2, .06), sk, 0, y + .01, -.25); for (const x of [-1, 1]) h.add(ball(.05, 10), '#24130f', x * .13, y + .01, -.345, { s: [.9, 1.2, .5] }); h.add(cyl(.385, .385, .08, 22), o.top2, 0, y + .16, .03); for (const x of [-1, 1]) h.add(rbox(.09, .04, .42, .02), o.top2, x * .08, y + .1, .54, { r: [.35, x * .25, 0] }); }
  else if (o.hair === 'helmet') { h.add(ball(.47, 22), c, 0, y + .03, .05); h.add(ball(.41, 20), '#25406e', 0, y + .03, -.1, { s: [.92, .8, 1] }); h.add(ball(.09, 8), '#bfe4ff', -.16, y + .16, -.42, { s: [1.2, .6, .4], r: [0, 0, .5], glow: 1 }); h.add(cyl(.33, .36, .1, 20), o.top2, 0, -.05, .02); for (const x of [-1, 1]) h.add(cyl(.12, .12, .1, 12), o.top2, x * .46, y, .05, { r: [0, 0, PI / 2] }); }
  else if (o.hair === 'bun') { h.add(ball(.37, 18), c, 0, y + .06, .05, { s: [.99, .97, .96] }); h.add(ball(.19, 12), c, 0, y + .36, .17); h.add(ring(.12, .035, 6.2832, 12), o.trim, 0, y + .27, .14, { r: [1.2, 0, 0] }); for (const x of [-1, 1]) { h.add(ring(.1, .013, 6.2832, 14), '#3a2a30', x * .13, y, -.33); } h.add(ball(.07, 8), '#ff5fa2', .26, y + .27, .02); }
  else if (o.hair === 'alien') { h.add(ball(.36, 18), c, 0, y + .14, .04, { s: [1.05, .95, 1] }); for (const x of [-1, 1]) { h.add(cyl(.018, .022, .32, 6), c, x * .16, y + .56, 0, { r: [0, 0, -x * .3] }); h.add(ball(.075, 10), o.trim, x * .21, y + .72, 0, { glow: 1 }); } }
  if (o.mic) { h.add(ring(.35, .02, PI, 16), '#2b2540', 0, y, .02); h.add(cyl(.012, .012, .24, 6), '#2b2540', .24, y - .15, -.22, { r: [1.1, .5, 0] }); h.add(ball(.042, 8), '#2b2540', .15, y - .19, -.32); for (const x of [-1, 1]) h.add(ball(.09, 10), o.top2, x * .345, y, .02, { s: [.5, 1, 1] }); }
  head.add(h.mesh(mat));
  const limb = (x, yy, z, parts) => { const g = new T.Group(); g.position.set(x, yy, z); const k = new Kit(); parts(k); g.add(k.mesh(mat)); body.add(g); return g; };
  const arms = [-1, 1].map(x => limb(x * .33 * fat, 1.23, 0, k => { k.add(ball(.115 * fat, 10), o.sleeve, 0, 0, 0); k.add(cyl(.105 * fat, .09 * fat, .24, 10), o.sleeve, 0, -.13, 0); k.add(cyl(.075 * fat, .065 * fat, .24, 10), o.bulky || o.hair === 'tudung' || o.hair === 'ninja' ? o.sleeve : sk, 0, -.34, 0); k.add(ball(.085 * fat, 10), o.bulky ? o.top2 : o.hair === 'ninja' ? o.shoe : sk, 0, -.48, 0); }));
  const legs = [-1, 1].map(x => limb(x * .135 * fat, .68, 0, k => { k.add(cyl(.12 * fat, .1 * fat, .3, 10), o.pants, 0, -.13, 0); k.add(cyl(.095 * fat, .08 * fat, .28, 10), o.shorts ? sk : o.pants, 0, -.38, 0); if (o.shorts) k.add(cyl(.09, .085, .14, 10), '#ffffff', 0, -.5, 0); k.add(rbox(.19 * fat, .14, .32 * fat, .06), o.shoe, 0, -.6, -.05); k.add(rbox(.2 * fat, .045, .34 * fat, .02), '#ffffff', 0, -.655, -.05); }));
  root.userData = { kind: 'human', body, head, arms, legs, ears: [], hy: 1.34 }; return root;
}
function bird(o, mat) {
  const root = new T.Group(), body = new T.Group(); root.add(body); const b = new Kit(), t = o.tall ? 1 : 0;
  b.add(ball(1, 22), o.coat, 0, .84, .04, { s: [.42, .46 + t * .1, .46 - t * .06] }); b.add(ball(1, 18), o.belly, 0, .8, -.05, { s: [.35, .4 + t * .1, .41 - t * .03] });
  if (t) b.add(cone(.12, .3, 6), o.tail, 0, .5, .4, { r: [2.2, 0, 0], s: [1.2, 1, .5] });
  else for (let i = -2; i <= 2; i++) b.add(ball(.12, 8), i % 2 && o.comb ? '#c8652c' : o.tail, i * .07, 1.06 + (o.comb ? .14 : 0) - Math.abs(i) * .04, .46, { s: [.5, o.comb ? 2.3 : 1.1, .9], r: [.5, 0, -i * .25] });
  body.add(b.mesh(mat));
  const head = new T.Group(); head.position.set(0, 1.14 + t * .1, -.12); body.add(head); const h = new Kit();
  h.add(cyl(.2, .27, .3, 14), o.coat, 0, .02, .02); h.add(ball(.3, 20), o.coat, 0, .24, -.02);
  if (t) for (const x of [-1, 1]) h.add(ball(.17, 12), '#fff', x * .11, .21, -.17, { s: [.9, 1.05, .8] });
  if (o.bill) h.add(rbox(.3, .09, .28, .04), o.beak, 0, .16, -.36); else h.add(cone(.095, .26, 8), o.beak, 0, .17, -.38, { r: [-PI / 2, 0, 0] });
  if (o.comb) { for (let i = 0; i < 4; i++) h.add(ball(.1, 9), o.comb, 0, .53 - Math.abs(i - 1.4) * .05, -.16 + i * .1, { s: [.45, 1.15, .9] }); h.add(ball(.07, 8), o.comb, 0, .02, -.33, { s: [.8, 1.4, .7] }); }
  if (o.scarf) { h.add(ring(.26, .07, 6.2832, 20), o.scarf, 0, -.02, .01, { r: [PI / 2, 0, 0] }); h.add(rbox(.15, .05, .38, .02), o.scarf, .12, -.03, .36, { r: [.2, .3, 0] }); }
  eyes(h, .16, .28, -.22, .85, o); head.add(h.mesh(mat));
  const arms = [-1, 1].map(x => { const g = new T.Group(); g.position.set(x * .38, 1, .04); const k = new Kit(); k.add(ball(.24, 12), o.dark, x * .03, -.2, .03, { s: [.35, 1.25, .85] }); k.add(ball(.2, 12), o.coat, x * .05, -.17, .01, { s: [.35, 1.2, .8] }); g.add(k.mesh(mat)); body.add(g); return g; });
  const legs = [-1, 1].map(x => { const g = new T.Group(); g.position.set(x * .16, .5, .04); const k = new Kit(); k.add(cyl(.05, .05, .42, 8), o.foot, 0, -.22, 0); k.add(rbox(.24, .07, .32, .03), o.foot, 0, -.455, -.07); g.add(k.mesh(mat)); body.add(g); return g; });
  root.userData = { kind: 'human', bird: 1, body, head, arms, legs, ears: [], hy: 1.14 + t * .1 }; return root;
}
function hop(o, mat) { // a very friendly pocong
  const root = new T.Group(), body = new T.Group(); root.add(body); const b = new Kit();
  b.add(cyl(.34, .2, 1.05, 18), o.coat, 0, .56, 0); b.add(ball(.2, 14), o.coat, 0, .06, 0, { s: [1, .5, 1] }); b.add(ball(.4, 20), o.coat, 0, 1.24, 0, { s: [1, 1.05, .95] });
  for (const [y, r] of [[.24, .245], [.62, .3], [.95, .35]]) b.add(ring(r, .025, 6.2832, 20), o.trim, 0, y, 0, { r: [PI / 2, 0, 0] });
  b.add(cone(.14, .2, 10), o.coat, 0, 1.68, 0); b.add(ring(.085, .028, 6.2832, 12), o.trim, 0, 1.7, 0, { r: [PI / 2, 0, 0] }); for (let i = 0; i < 5; i++) b.add(ball(.09, 8), o.coat, Math.cos(i * 1.257) * .1, 1.84, Math.sin(i * 1.257) * .1, { s: [.7, 1.2, .7] });
  b.add(ball(.3, 16), '#e6d3bd', 0, 1.24, -.16, { s: [.95, 1, .8] }); eyes(b, .125, 1.28, -.36, .95, {}); for (const x of [-1, 1]) b.add(ball(.055, 8), '#ff9d8c', x * .2, 1.15, -.32, { s: [1, .6, .5] }); b.add(ring(.06, .014, PI, 10), '#7a4438', 0, 1.16, -.395, { r: [0, 0, PI] });
  body.add(b.mesh(mat)); root.userData = { kind: 'hop', body, ears: [], hy: 0 }; return root;
}
export function character(i, ghost) {
  const o = SKINS[i] || SKINS[0], mat = ghost ? GHOST : CHAR, r = { quad, human, bird, hop }[o.kind](o, mat), u = r.userData;
  u.board = skateboard(o.trim || '#ff5fa2', o.kind === 'quad' ? (o.sash || o.coat) : (o.top2 || o.coat), mat); r.add(u.board); u.phase = 0; return r;
}
export function pose(k, t, st, dt = .016) {
  const u = k.userData, B = u.body, ease = (a, b, q = .3) => a + (b - a) * Math.min(1, q * dt * 60);
  u.phase += dt * (st.rate || 15); const a = u.phase, sin = Math.sin(a);
  u.sl = ease(u.sl || 0, st.slide ? 1 : 0, .35); u.bd = ease(u.bd || 0, st.board ? 1 : 0, .25); u.ar = ease(u.ar || 0, st.air ? 1 : 0, .35);
  const sl = u.sl, bd = u.bd, air = u.ar, run = (1 - sl) * (1 - bd) * (1 - air) * (st.idle ? 0 : 1); u.board.visible = !!st.board; u.board.rotation.set(st.air ? .25 : 0, 0, (st.lean || 0) * .9); u.board.position.y = st.air ? .02 : Math.abs(Math.sin(a * 2)) * .012;
  const lift = bd * .26;
  if (st.idle) {
    const br = Math.sin(t * 2.2); B.position.y = br * .015 + (u.kind === 'hop' ? Math.abs(Math.sin(t * 3)) * .12 : 0); B.rotation.set(0, 0, 0);
    if (u.head) { u.head.position.y = u.hy; u.head.rotation.set(Math.sin(t * 1.1) * .06, Math.sin(t * .7) * .35, 0); } u.ears.forEach((e, i) => e.rotation.x = Math.sin(t * 5 + i) > .93 ? .4 : 0); if (u.tail) u.tail.rotation.set(Math.sin(t * 3) * .12, 0, Math.sin(t * 5) * .25);
    if (u.legs) u.legs.forEach(l => l.rotation.x = 0); if (u.arms) u.arms.forEach((m, i) => { const x = i ? 1 : -1, wave = i && Math.sin(t * .8) > .3; m.rotation.set(wave ? -.3 : br * .05, 0, wave ? 2.5 + Math.sin(t * 9) * .3 : x * .12); }); return;
  }
  const lean = st.lean || 0;
  if (u.kind === 'quad') {
    u.legs.forEach((l, i) => { const f = i < 2 ? 0 : PI * .85, fr = i < 2 ? 1 : -1; l.rotation.x = Math.sin(a + f + (i % 2) * .5) * .95 * run + air * fr * 1.1 * (1 - bd * .6) + sl * fr * 1.45 * (1 - air) + bd * (1 - sl) * (1 - air) * fr * .18; });
    B.position.y = Math.abs(sin) * .11 * run - sl * u.L * .62 + lift; B.rotation.set(Math.sin(a + .6) * .08 * run + air * .12, -lean * .8 + bd * .35, lean);
    u.head.rotation.set(sl * .75 - sin * .06 * run, -bd * .35, 0); u.head.position.y = u.hy - sl * .12; u.ears.forEach((e, i) => e.rotation.x = .45 + Math.sin(a + i) * .22); u.tail.rotation.set(sin * .4 * run + bd * .2, 0, Math.sin(a * .5) * .3);
  } else if (u.kind === 'human') {
    const lo = u.bird ? .06 : .2, fl = sl * (bd > .5 ? 0 : 1);
    u.legs.forEach((l, i) => { const s = i ? 1 : -1; l.rotation.set(Math.sin(a + (i ? PI : 0)) * 1.05 * run + air * (i ? -.5 : .9) * (1 - bd) + fl * .5, 0, bd * s * .32); });
    u.arms.forEach((m, i) => { const s = i ? 1 : -1; m.rotation.set(Math.sin(a + (i ? 0 : PI)) * 1.15 * run * (u.bird ? .25 : 1) - sl * .6, 0, s * (.14 + bd * 1.05 + air * (u.bird ? 1.6 + Math.sin(a * 3) * .5 : 1.3) * (1 - bd) + (u.bird ? .35 + Math.abs(sin) * .3 : 0) * run)); });
    B.position.y = Math.abs(Math.cos(a)) * .1 * run - sl * (bd > .5 ? .3 : lo) + lift; B.position.z = -fl * (u.bird ? .4 : .75); B.rotation.set(-.14 * run + sl * (bd > .5 ? .25 : 1.05) - air * .05, bd * 1.15 - lean * .7 + sin * .08 * run, lean + (u.bird ? sin * .12 * run : 0), 'YXZ');
    u.head.rotation.set(-sl * (bd > .5 ? .2 : .75), -bd * .95, 0); if (sl > .3 && bd > .5) B.scale.y = ease(B.scale.y, .62); else B.scale.y = ease(B.scale.y, 1);
  } else { const h = Math.abs(Math.sin(a * .55)); B.position.y = h * .42 * run + lift; B.scale.set(1 + (1 - h) * .07 * run, 1 - (1 - h) * .1 * run, 1 + (1 - h) * .07 * run); B.rotation.set(sl * 1.25 - .1 * run, bd * .8, lean + Math.sin(a * .55) * .05 * run); B.position.z = -sl * .6; if (sl > .3) B.position.y += .16; }
}
