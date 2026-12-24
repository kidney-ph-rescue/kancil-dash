// The walking engine behind the shooters, the obby, the ghost hunt, the egg game, football and parry: solid boxes, a jumping
// player with a turning camera, touch and keyboard controls, one or two players on one phone, and online play.
// Each phone moves its own player. A friend who drops out is never replaced, they are simply out.
import { T, Kit, rbox, cone, Bits, actor, animate, disposeScene, clamp, mix, SKINS } from './play.js';
import { Wire, seeded } from './wire.js';
export { seeded };
const PI = Math.PI, hyp = Math.hypot; export const COL = ['#ff5a5a', '#3f9bff', '#3fcf6a', '#ffb52e', '#a868ff', '#ff7ac8', '#2fd0c8', '#f2e24a', '#b0784a', '#ffffff', '#7a88ff', '#a8e04a'], TEAMC = ['#3fa0ff', '#ff6a4a'];
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), turnTo = (a, b) => { let d = b - a; d = Math.atan2(Math.sin(d), Math.cos(d)); return d; };
export const IC = { jump: '<path d="M12 20V6M6 11l6-6 6 6"/>', push: '<path d="M4 12h11M11 7l5 5-5 5M20 5v14"/>', fire: '<circle cx="12" cy="12" r="6"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>', aim: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21M10.500 7.500v6M7.500 10.500h6"/>', load: '<path d="M19 12a7 7 0 1 1-2.200-5.100M19 4v4h-4"/>', swap: '<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>', bomb: '<circle cx="11" cy="14" r="7"/><path d="M15 9l3-3M18 6l2-1M18 6l1 2"/>', take: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', box: '<path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"/>', shield: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/>', dash: '<path d="M5 6l6 6-6 6M12 6l6 6-6 6"/>', kick: '<circle cx="12" cy="12" r="8"/><path d="M12 8l4 3-1.500 4.500h-5L8 11z"/>', pass: '<path d="M4 12h15M14 7l5 5-5 5"/>' };

/* ---------- controls: a stick, a look area and buttons. rot = the player sits opposite ---------- */
export class Ctl {
  constructor(root, o) {
    this.o = o; this.v = { x: 0, y: 0 }; this.lx = 0; this.ly = 0; this.h = {}; this.n = {}; this.k = {}; this.rot = false; this.flip = false; this.mv = 0; const e = this.el = document.createElement('div'); e.className = 'pad ctl';
    e.innerHTML = '<div class="hu"></div><div class="lkz"></div><div class="stz"><div class="stk"><i></i></div></div><div class="bts">' + o.buttons.map(b => '<button class="bt" data-b="' + b.id + '" style="--x:' + b.x + ';--y:' + b.y + ';--s:' + b.s + (b.c ? ';background:' + b.c + ';color:#3a1a14;border-color:#fff' : '') + '"><svg viewBox="0 0 24 24">' + (b.ic || '') + '</svg><span>' + b.label + '</span></button>').join('') + '</div>'; root.append(e); this.hu = e.querySelector('.hu');
    const z = e.querySelector('.stz'), st = e.querySelector('.stk'), kn = st.firstChild, L = e.querySelector('.lkz'); let id = null, ox = 0, oy = 0; const sg = () => this.flip ? -1 : 1, cap = (el, i) => { try { el.setPointerCapture(i); } catch (x) {} };
    const mv = ev => { let x = ev.clientX - ox, y = ev.clientY - oy; const l = hyp(x, y), m = 46; if (l > m) { x *= m / l; y *= m / l; } const r = this.rot ? -1 : 1; kn.style.transform = 'translate(' + x * r + 'px,' + y * r + 'px)'; const q = hyp(x, y) / m; this.v = q < .16 ? { x: 0, y: 0 } : { x: x / m * sg(), y: y / m * sg() }; };
    z.onpointerdown = ev => { if (id !== null) return; ev.preventDefault(); id = ev.pointerId; cap(z, id); const r = st.getBoundingClientRect(); ox = r.left + r.width / 2; oy = r.top + r.height / 2; if (hyp(ev.clientX - ox, ev.clientY - oy) > 80) { ox = ev.clientX; oy = ev.clientY; } st.classList.add('on'); mv(ev); }; z.onpointermove = ev => { if (ev.pointerId === id) mv(ev); }; z.onpointerup = z.onpointercancel = z.onlostpointercapture = ev => { if (ev.pointerId !== id) return; id = null; this.v = { x: 0, y: 0 }; kn.style.transform = ''; st.classList.remove('on'); };
    let li = null, X = 0, Y = 0; const add = (x, y) => { this.lx += x * sg(); this.ly += y * sg(); this.touched = performance.now(); }; L.style.display = o.look ? '' : 'none';
    L.onpointerdown = ev => { if (li !== null) return; ev.preventDefault(); if (ev.pointerType === 'mouse' && o.lock) { if (document.pointerLockElement === L) { if (o.click) this.down(o.click); return; } try { const p = L.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (x) {} } li = ev.pointerId; cap(L, li); X = ev.clientX; Y = ev.clientY; }; L.onpointermove = ev => { if (document.pointerLockElement === L) return add(ev.movementX * .6, ev.movementY * .6); if (ev.pointerId !== li) return; add(ev.clientX - X, ev.clientY - Y); X = ev.clientX; Y = ev.clientY; }; L.onpointerup = L.onpointercancel = L.onlostpointercapture = ev => { if (o.click && ev.pointerType === 'mouse') this.up(o.click); if (ev.pointerId === li) li = null; };
    for (const b of e.querySelectorAll('.bt')) { const B = o.buttons.find(q => q.id === b.dataset.b); let p = null, bx = 0, by = 0; b.onpointerdown = ev => { ev.preventDefault(); if (p !== null) return; p = ev.pointerId; cap(b, p); bx = ev.clientX; by = ev.clientY; this.down(B.id); }; b.onpointermove = ev => { if (ev.pointerId !== p) return; if (B.look) { add(ev.clientX - bx, ev.clientY - by); bx = ev.clientX; by = ev.clientY; } else if (B.drag) { const x = (ev.clientX - bx) * sg() / 60, y = (ev.clientY - by) * sg() / 60; this.d = hyp(x, y) > .25 ? { x: clamp(x, -1, 1), y: clamp(y, -1, 1) } : null; } }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = ev => { if (ev.pointerId !== p) return; p = null; this.up(B.id); }; }
    const D = o.dir || {}, K = o.keys || {}, kv = () => { let x = 0, y = 0, t = 0; for (const c in this.k) { const d = D[c]; x += d[0]; y += d[1]; t += d[2] || 0; } const l = hyp(x, y) || 1; this.v = { x: x / l, y: y / l }; this.tn = t; };
    this.kd = ev => { if (ev.target.tagName === 'INPUT') return; if (K[ev.code]) { ev.preventDefault(); if (!ev.repeat) this.down(K[ev.code]); } else if (D[ev.code]) { ev.preventDefault(); this.k[ev.code] = 1; kv(); } }; this.ku = ev => { if (K[ev.code]) this.up(K[ev.code]); else if (D[ev.code]) { delete this.k[ev.code]; kv(); } }; addEventListener('keydown', this.kd); addEventListener('keyup', this.ku); this.tn = 0;
  }
  down(id) { this.h[id] = performance.now(); this.n[id] = 1; this.d = null; const b = this.btn(id); if (b) b.classList.add('on'); }
  up(id) { if (!this.h[id]) return; this.rel = { id, t: (performance.now() - this.h[id]) / 1000, d: this.d }; this.h[id] = 0; const b = this.btn(id); if (b) b.classList.remove('on'); }
  btn(id) { return this.el.querySelector('[data-b="' + id + '"]'); }
  hit(id) { if (!this.n[id]) return false; this.n[id] = 0; return true; } // true once for each press
  let(id) { const r = this.rel; if (!r || r.id !== id) return null; this.rel = null; return r; } // button released
  show(id, on) { const b = this.btn(id); if (b && b.hidden === on) b.hidden = !on; }
  off() { removeEventListener('keydown', this.kd); removeEventListener('keyup', this.ku); if (document.pointerLockElement) try { document.exitPointerLock(); } catch (e) {} this.el.remove(); }
}

const CELL = 4; export const R0 = .32, H0 = 1.55;
/* ---------- solid boxes ---------- */
export class Solid {
  constructor() { this.b = []; this.g = new Map(); this.mov = []; }
  add(x0, x1, y0, y1, z0, z1, o) { const b = { x0, x1, y0, y1, z0, z1, ...o }; this.b.push(b); if (b.mv) { this.mov.push(b); return b; } for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++) for (let j = Math.floor(z0 / CELL); j <= Math.floor(z1 / CELL); j++) { const k = i * 4096 + j; if (!this.g.has(k)) this.g.set(k, []); this.g.get(k).push(b); } return b; }
  near(x, z, r = .6) { const o = new Set(); for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++) for (let j = Math.floor((z - r) / CELL); j <= Math.floor((z + r) / CELL); j++) for (const b of this.g.get(i * 4096 + j) || []) o.add(b); for (const b of this.mov) if (!b.gone && x + r > b.x0 && x - r < b.x1 && z + r > b.z0 && z - r < b.z1) o.add(b); return o; }
  hits(x, y, z, r = R0, h = H0) { for (const b of this.near(x, z, r)) if (!b.gone && !b.soft && x + r > b.x0 && x - r < b.x1 && z + r > b.z0 && z - r < b.z1 && y + h > b.y0 && y < b.y1 - .001) return b; return null; }
  // distance along a line until the first box
  ray(ox, oy, oz, dx, dy, dz, max, ground = true) {
    let best = max, hit = null; if (ground && dy < 0) { const t = -oy / dy; if (t > 0 && t < best) { best = t; hit = 'ground'; } }
    for (const b of this.b) { if (b.gone || b.soft || b.thru) continue; let a = 0, c = best; const t1 = (b.x0 - ox) / dx, t2 = (b.x1 - ox) / dx; if (dx) { a = Math.max(a, Math.min(t1, t2)); c = Math.min(c, Math.max(t1, t2)); } else if (ox < b.x0 || ox > b.x1) continue; if (a >= c) continue; const t3 = (b.z0 - oz) / dz, t4 = (b.z1 - oz) / dz; if (dz) { a = Math.max(a, Math.min(t3, t4)); c = Math.min(c, Math.max(t3, t4)); } else if (oz < b.z0 || oz > b.z1) continue; if (a >= c) continue; const t5 = (b.y0 - oy) / dy, t6 = (b.y1 - oy) / dy; if (dy) { a = Math.max(a, Math.min(t5, t6)); c = Math.min(c, Math.max(t5, t6)); } else if (oy < b.y0 || oy > b.y1) continue; if (a < c && a < best) { best = a; hit = b; } }
    return { d: best, b: hit };
  }
}
/* ---------- finding the way round boxes, for computer players ---------- */
export class Nav {
  constructor(S, x0, z0, w, h, s = 1) { this.x0 = x0; this.z0 = z0; this.s = s; this.w = Math.ceil(w / s); this.h = Math.ceil(h / s); const n = this.w * this.h; this.no = new Uint8Array(n); for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) { const x = x0 + (i + .5) * s, z = z0 + (j + .5) * s; for (const b of S.near(x, z, .45)) if (!b.soft && b.y1 > .55 && b.y0 < 1.4 && x + .42 > b.x0 && x - .42 < b.x1 && z + .42 > b.z0 && z - .42 < b.z1) { this.no[i + j * this.w] = 1; break; } } }
  id(x, z) { return clamp(Math.floor((x - this.x0) / this.s), 0, this.w - 1) + clamp(Math.floor((z - this.z0) / this.s), 0, this.h - 1) * this.w; }
  free(x, z) { return !this.no[this.id(x, z)]; }
  clear(a, b, c, d) { const n = Math.ceil(hyp(c - a, d - b) / (this.s * .5)); for (let i = 1; i <= n; i++) if (this.no[this.id(a + (c - a) * i / n, b + (d - b) * i / n)]) return false; return true; }
  open(i) { if (!this.no[i]) return i; const W = this.w; for (let r = 1; r < 6; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { const x = i % W + a, y = Math.floor(i / W) + b; if (x >= 0 && y >= 0 && x < W && y < this.h && !this.no[x + y * W]) return x + y * W; } return i; }
  path(x, z, tx, tz) {
    if (this.clear(x, z, tx, tz)) return [[tx, tz]]; const W = this.w, a = this.open(this.id(x, z)), b = this.open(this.id(tx, tz)), bx = b % W, by = Math.floor(b / W), G = new Map([[a, 0]]), P = new Map(), H = [[0, a]], done = new Set(); let best = a, bh = 1e9, n = 0;
    const push = v => { H.push(v); let i = H.length - 1; while (i) { const p = i - 1 >> 1; if (H[p][0] <= H[i][0]) break;[H[p], H[i]] = [H[i], H[p]]; i = p; } }, pop = () => { const t = H[0], l = H.pop(); if (H.length) { H[0] = l; let i = 0; for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < H.length && H[c][0] < H[m][0]) m = c; if (m === i) break;[H[m], H[i]] = [H[i], H[m]]; i = m; } } return t; };
    while (H.length && n++ < 7000) { const c = pop()[1]; if (done.has(c)) continue; done.add(c); if (c === b) { best = b; break; } const cx = c % W, cy = Math.floor(c / W), g = G.get(c); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const x = cx + dx, y = cy + dy, k = x + y * W; if (x < 0 || y < 0 || x >= W || y >= this.h || this.no[k] || (dx && dy && (this.no[cx + dx + cy * W] || this.no[cx + y * W]))) continue; const q = g + (dx && dy ? 1.414 : 1); if (q < (G.get(k) ?? 1e9)) { G.set(k, q); P.set(k, c); const h = hyp(x - bx, y - by); if (h < bh) { bh = h; best = k; } push([q + h, k]); } } }
    const out = []; let c = best; while (c !== a && c !== undefined) { out.push([this.x0 + (c % W + .5) * this.s, this.z0 + (Math.floor(c / W) + .5) * this.s]); c = P.get(c); } out.reverse(); if (best === b) out.push([tx, tz]); return out.length ? out : [[tx, tz]];
  }
}

/* ---------- the engine ---------- */
export class Arena {
  // S: { title, buttons, keys, look, lock, click, spd, jump, grav, shared, cd, area }
  constructor(ctx, S) {
    this.c = ctx; this.S = S; this.o = ctx.opts; this.lv = ctx.opts.lv ?? 1; this.net = ctx.net; this.t = 0; this.cd = S.cd || 3.4; this.clock = -this.cd; this.R = seeded(ctx.seed); this.sol = new Solid(); this.scene = this.build(); this.bits = new Bits(this.scene, S.bits || 220);
    const nt = [0, 0]; this.pl = ctx.players.map((p, i) => { const g = actor(p.skin); this.scene.add(g); return { ...p, i, g, ti: nt[p.team || 0]++, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, kx: 0, kz: 0, yaw: 0, pitch: 0, face: 0, rot: 0, gnd: 1, out: 0, sc: 0, by: 9, spd: 1, inp: {} }; });
    this.me = this.pl.filter(p => p.local !== undefined).sort((a, b) => a.local - b.local); this.w = new Wire(ctx.net, this.pl, (m, a, own, id) => this.event(m, a, own, id), (p, r) => this.row(p, r)); this.w.keep = S.keep; this.w.onck = (v, id) => { if (id === this.w.captain() && !this.fin && Math.abs(v + .09 - this.clock) > .45) this.clock = v + .09; }; const n = S.shared ? 1 : Math.max(1, this.me.length);
    this.views = Array.from({ length: n }, (_, i) => { const p = this.me[i] || this.pl[0]; return { i, p, w: p, cam: new T.PerspectiveCamera(60, 1, .05, S.far || 260), r: [0, 0, 1, 1], q: null }; });
    for (const p of this.pl) this.place(p, this.spawn(p)); this.hud(); this.resize(); ctx.say(S.title, 1.5, true);
  }
  get play() { return this.clock >= 0 && !this.fin; }
  // the closest free spot, so nobody ever starts inside a block
  open(x, y, z) { if (!this.sol.hits(x, y + .05, z, R0 + .12)) return [x, z]; for (let r = .5; r < 9; r += .5) for (let i = 0; i < 16; i++) { const a = i / 8 * PI, u = x + Math.sin(a) * r, v = z + Math.cos(a) * r; if (Math.abs(u) < (this.half || 1e9) - 1 && Math.abs(v) < (this.half || 1e9) - 1 && !this.sol.hits(u, y + .05, v, R0 + .12)) return [u, v]; } return [x, z]; }
  place(p, s) { [p.x, p.z] = this.open(s[0], s[1], s[2]); p.y = s[1]; p.yaw = p.face = p.rot = s[3] || 0; p.pitch = 0; p.vx = p.vy = p.vz = p.kx = p.kz = 0; p.rx = null; p.g.rotation.y = p.rot; p.gnd = 1; }
  spawn(p) { return [0, 0, 0, 0]; }
  ground() { return 0; } // height of the endless floor, or -1e9 for none
  /* ---------- moving ---------- */
  // turns stick + camera into a direction on the ground
  input(p, dt) {
    if (p.local !== undefined && !p.auto) {
      const c = this.ctl[p.local], v = this.S.shared ? this.views[0] : this.views[p.local], S = this.S, q = S.look ? p.yaw : v.yaw || 0; let mx = c.v.x, my = c.v.y;
      if (S.look && !this.fin) { const z = p.zoom || 1, k = .0056 / z * (S.sens || 1); p.yaw -= c.lx * k + c.tn * dt * 2.4 / z; p.pitch = clamp(p.pitch - c.ly * k * .8, S.pmin ?? -1.2, S.pmax ?? 1.2); if (S.drift && performance.now() - (c.touched || 0) > 700) p.yaw -= mx * dt * S.drift; } c.lx = c.ly = 0;
      return { x: Math.cos(q) * mx + Math.sin(q) * my, z: -Math.sin(q) * mx + Math.cos(q) * my, c };
    }
    if (p.human && !p.auto) return { x: 0, z: 0 }; p.th = (p.th || 0) - dt; if (p.th <= 0) { p.th = .08; p.bi = this.think(p, .08) || {}; const l = hyp(p.bi.x || 0, p.bi.z || 0); if (l > 1) { p.bi.x /= l; p.bi.z /= l; } } const r = { x: p.bi.x || 0, z: p.bi.z || 0, j: p.bi.j, b: p.bi }; p.bi.j = 0; return r;
  }
  think() { return {}; }
  // walk towards a place, round the boxes. Returns a direction
  go(p, x, z, stop = .4) {
    const d = hyp(x - p.x, z - p.z); if (d < stop) return { x: 0, z: 0, d }; if (!this.nav) return { x: (x - p.x) / d, z: (z - p.z) / d, d };
    if (!p.path || hyp(p.px - x, p.pz - z) > 1.6 || this.t > p.pt || !p.path.length) { p.path = this.nav.path(p.x, p.z, x, z); p.px = x; p.pz = z; p.pt = this.t + 1.6 + Math.random(); } while (p.path.length > 1 && (hyp(p.path[0][0] - p.x, p.path[0][1] - p.z) < .7 || this.nav.clear(p.x, p.z, ...p.path[1]))) p.path.shift(); const [a, b] = p.path[0], l = hyp(a - p.x, b - p.z) || 1; return { x: (a - p.x) / l, z: (b - p.z) / l, d };
  }
  move(p, dt, I) {
    const S = this.S, l = Math.min(1, hyp(I.x, I.z)), sp = S.spd * p.spd, ac = (p.gnd ? S.acc || 46 : S.air || 20) * dt, ex = I.x * sp - p.vx, ez = I.z * sp - p.vz, e = hyp(ex, ez), q = e > ac ? ac / e : 1; p.vx += ex * q; p.vz += ez * q; if (l > .15 && !p.keep) p.face = Math.atan2(-I.x, -I.z);
    p.ct = p.gnd ? .1 : (p.ct || 0) - dt; if (I.j) p.jb = .13; p.jb = (p.jb || 0) - dt; if (p.jb > 0 && p.ct > 0 && S.jump) { p.vy = S.jump * (p.jk || 1); p.gnd = 0; p.ct = 0; p.jb = 0; p.on = null; if (p.local !== undefined) this.c.sfx('jump'); }
    p.vy = Math.max(-26, p.vy - S.grav * dt); const f = Math.exp(-3.4 * dt); p.kx *= f; p.kz *= f; const c = this.sol;
    if (p.on && p.on.mv) { p.x += p.on.dx || 0; p.z += p.on.dz || 0; p.y += p.on.dy || 0; } if (p.on && p.on.belt) { p.x += p.on.belt[0] * dt; p.z += p.on.belt[1] * dt; }
    for (const [a, d] of [['x', (p.vx + p.kx) * dt], ['z', (p.vz + p.kz) * dt]]) { if (!d) continue; p[a] += d; for (let i = 0; i < 3; i++) { const b = c.hits(p.x, p.y + .02, p.z); if (!b) break; if (p.gnd && b.y1 - p.y <= (S.step || .55) && !c.hits(p.x, b.y1 + .02, p.z)) { p.y = b.y1; p.gnd = 1; break; } p[a] = d > 0 ? b[a + '0'] - R0 - .002 : b[a + '1'] + R0 + .002; if (a === 'x') { p.vx = 0; p.kx *= -.2; } else { p.vz = 0; p.kz *= -.2; } } }
    const y0 = p.y; p.y += p.vy * dt; let top = this.ground(p.x, p.z), on = null; if (p.vy <= 0) { for (const b of c.near(p.x, p.z, R0)) if (!b.gone && b.y1 > top && b.y1 <= y0 + .06 && p.x + R0 * .8 > b.x0 && p.x - R0 * .8 < b.x1 && p.z + R0 * .8 > b.z0 && p.z - R0 * .8 < b.z1) { top = b.y1; on = b; } if (p.y <= top || (p.gnd && p.vy > -2.5 && y0 - top < .5 && y0 >= top)) { if (y0 >= top - .4) { if (!p.gnd && p.vy < -7) this.land(p); p.y = top; p.vy = 0; p.gnd = 1; p.on = on; } } else { p.gnd = 0; p.on = null; } }
    else { p.gnd = 0; p.on = null; const b = c.hits(p.x, p.y, p.z); if (b && b.y0 > y0 + 1) { p.y = b.y0 - H0 - .01; p.vy = 0; } }
    if (S.solid !== 0) for (const o of this.pl) if (o !== p && !o.out && !o.ghost && Math.abs(o.y - p.y) < 1.1) { const dx = p.x - o.x, dz = p.z - o.z, d = hyp(dx, dz); if (d < .62 && d > .001) { const f = (.62 - d) * .5 / d; if (!c.hits(p.x + dx * f, p.y + .05, p.z + dz * f)) { p.x += dx * f; p.z += dz * f; } } }
    p.rot += turnTo(p.rot, p.face) * Math.min(1, dt * 14);
  }
  land(p) { if (p.local !== undefined) this.c.sfx('land'); }
  act() {} rules() {} extra() { return []; } rowx() {} ev() {} drawx() {} hudx() {} // for the games
  /* ---------- messages ---------- */
  say(m) { this.w.say(m); }
  event(m, age, own, id) { const p = this.pl[m.i]; if (m.e === 'o') { if (p && !p.out) { p.out = 1; p.oat = this.clock; p.by = 0; this.gone(p, m); } } else if (m.e === 'in') { if (p && p.out) { p.out = 0; p.aw = 0; if (this.w.mine(p)) this.place(p, this.spawn(p)); this.board(); } } else if (m.e === 'end') { if (!this.fin && Array.isArray(m.s)) this.stop(m.s); } else this.ev(m, p, age, own, id); }
  gone(p) { if (p.local !== undefined) this.c.sfx('crash'); this.puff(p); }
  puff(p, c = ['#ffffff', '#ffcf3a', COL[p.i % 12]]) { this.bits.burst(p.x, p.y + .8, p.z, c, 22, 4, 1.3, .7); }
  row(p, r) { const [, x, y, z, yw, f] = r, n = performance.now(); p.rx = { x: x / 50, y: y / 50, z: z / 50, ry: (f >> 4) / 100 - 4, t: n, px: p.rx ? p.rx.x : x / 50, pz: p.rx ? p.rx.z : z / 50, py: p.rx ? p.rx.y : y / 50, dt: p.rx ? clamp((n - p.rx.t) / 1000, .06, .4) : .11 }; p.yaw = yw / 100; p.fl = f & 15; if (!p.seen) { p.seen = 1; p.x = p.rx.x; p.y = p.rx.y; p.z = p.rx.z; } this.rowx(p, r.slice(6)); }
  rows() { return this.pl.filter(p => this.w.mine(p) && (this.S.rowsOut || !p.out)).map(p => [p.i, Math.round(p.x * 50), Math.round(p.y * 50), Math.round(p.z * 50), Math.round(turnTo(0, p.yaw) * 100), (Math.round((turnTo(0, p.rot) + 4) * 100) << 4) | (hyp(p.vx, p.vz) > .7 ? 1 : 0) | (p.gnd ? 0 : 2), ...this.extra(p)]); }
  stop(s) { this.fin = 1; this.ft = this.t; this.fs = s; this.ended(s); }
  ended() {}
  /* ---------- frame ---------- */
  tick(dt, real) {
    real = Math.min(real || dt, 2); this.t += dt; const c0 = this.clock, now = performance.now(); if (this.net) { if (now - (this.pn || now) > 3000) for (const p of this.pl) if (p.id === this.net.id) p.bk = now + 4500; this.pn = now; } if (this.net && this.w.lead() && (this.ckt = (this.ckt || 0) - real) <= 0) { this.ckt = 1; this.net.send({ ck: Math.round(this.clock * 100) / 100 }); }
    // the only other person dropped out: stop the game for a while, they may be back in a moment
    if (this.net && this.play) { const L = this.pl.filter(p => p.human && !p.out && !p.dn && !p.left), U = L.filter(p => this.w.up(p)), A = L.filter(p => !this.w.up(p) && !this.net.gone(p.id)); const none = this.S.sided && this.S.sided(this) && [0, 1].some(t => !U.some(p => !!p.team === !!t)); this.alone = A.length && U.length && (none || (U.length === 1 && this.pl.filter(p => this.w.up(p)).length === 1)) ? (this.alone || 0) + real : 0; if (this.alone && this.alone < 20) { if (this.t > (this.awt || 0)) { this.awt = this.t + 1.1; this.c.say('Waiting for ' + A[0].name, 1.4); } this.ckt = Math.min(this.ckt, .3); this.w.tick(dt, () => this.rows(), .2); this.draw(dt); return; } }
    if (!this.frozen) this.clock += real; const st = Math.min(dt, .1);
    if (c0 < 0) { const n = Math.ceil(-this.clock); if (n !== this.cn && n > 0 && n < 4) { this.c.sfx('tick'); this.c.say(String(n), .8, true); } this.cn = n; if (this.clock >= 0) { this.c.sfx('go'); this.c.say('GO!', .6, true); this.begin && this.begin(); } }
    this.movers(st); const n = Math.max(1, Math.ceil(st / .0167)), h = st / n; for (const p of this.pl) if (this.w.mine(p) && !p.out && (this.w.up(p) || !p.human)) { const I = this.input(p, st); if (I.c && I.c.hit('jump')) I.j = 1; if (this.clock < 0 || this.fin) { I.x = I.z = 0; I.j = 0; } p.inp = I; if (this.play) this.act(p, st, I); if (!p.out && !p.still) for (let i = 0; i < n; i++) { this.move(p, h, I); I.j = 0; } this.after && this.after(p, st, I); }
    for (const p of this.pl) if (!this.w.mine(p) && p.rx && !p.out) { const r = p.rx, k = Math.min(1, st * 12), a = Math.min(.25, (performance.now() - r.t) / 1000), ex = clamp((r.x - r.px) / r.dt, -12, 12) * a, ez = clamp((r.z - r.pz) / r.dt, -12, 12) * a; if (hyp(r.x - p.x, r.z - p.z) > 5 || Math.abs(r.y - p.y) > 6) { p.x = r.x; p.y = r.y; p.z = r.z; } p.vx = p.fl & 1 ? S0(r.x - r.px, r.dt, this.S.spd) : 0; p.vz = p.fl & 1 ? S0(r.z - r.pz, r.dt, this.S.spd) : 0; p.x += (r.x + ex - p.x) * k; p.z += (r.z + ez - p.z) * k; p.y += (r.y - p.y) * Math.min(1, st * 15); p.rot += turnTo(p.rot, r.ry) * Math.min(1, st * 12); p.gnd = p.fl & 2 ? 0 : 1; }
    if (this.net && !this.fin) for (const p of this.pl) if (this.w.up(p)) { if (p.aw > 3) p.bk = now + 4500; p.aw = 0; } else { p.aw = (p.aw || 0) + real; if (this.clock > 0 && !p.left && p.aw > (this.net.gone(p.id) ? .5 : 5)) { p.left = 1; p.lft = 1; if (this.w.lead()) this.lost(p); } }
    for (const p of this.pl) if (this.w.up(p)) { p.left = 0; if (p.lft) { p.lft = 0; if (this.S.rejoin && p.out && this.w.captain() === this.net?.id) this.say({ e: 'in', i: p.i }); else if (!this.S.rejoin && !this.S.back && p.out && this.w.captain() === this.net?.id) this.say({ e: 'o', i: p.i, l: 1 }); } } if (this.play) this.rules(st, real); if (this.net) this.w.tick(dt, () => this.rows(), this.S.gap || .1); if (this.fin && this.t - this.ft > (this.S.tail || 3.4) && !this.sent) { this.sent = 1; this.c.finish(this.results()); } this.draw(dt);
  }
  lost(p) { if (!p.out) this.say({ e: 'o', i: p.i, l: 1 }); }
  movers(dt) { for (const b of this.sol.mov) { const [x, y, z, g] = b.mv(this.clock, b); b.dx = x - (b.ox ?? x); b.dy = y - (b.oy ?? y); b.dz = z - (b.oz ?? z); b.ox = x; b.oy = y; b.oz = z; b.x0 = x - b.w / 2; b.x1 = x + b.w / 2; b.y1 = y; b.y0 = y - b.h; b.z0 = z - b.d / 2; b.z1 = z + b.d / 2; b.gone = !!g; if (b.m) { b.m.position.set(x, y, z); b.m.visible = g !== 1; } } }
  /* ---------- picture ---------- */
  hud() {
    const R = this.c.root, S = this.S; R.innerHTML = '<div class="pts"></div><div class="ptm"></div><div class="tg"></div><div class="pcd" hidden></div>' + (this.me.length > 1 && !S.shared ? '<div class="cut"></div>' : ''); const $ = s => R.querySelector(s); this.el = { s: $('.pts'), t: $('.ptm'), g: $('.tg'), c: $('.pcd') }; R.classList.toggle('duo2', this.me.length > 1); const solo = this.me.length < 2;
    this.ctl = this.me.map((p, i) => new Ctl(R, { buttons: S.buttons, look: S.look, lock: S.lock && solo, click: solo && S.click, dir: i ? { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], Comma: [0, 0, -1], Period: [0, 0, 1] } : { KeyA: [-1, 0], KeyD: [1, 0], KeyW: [0, -1], KeyS: [0, 1], KeyQ: [0, 0, -1], KeyE: [0, 0, 1], ...(solo ? { ArrowLeft: S.look ? [0, 0, -1] : [-1, 0], ArrowRight: S.look ? [0, 0, 1] : [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } : {}) }, keys: i ? S.keys2 : S.keys })); this.hudOf && this.ctl.forEach((c, i) => this.hudOf(c.hu, this.me[i]));
    this.tags = this.pl.map(p => { const b = document.createElement('b'); b.textContent = p.name; b.style.background = this.colour(p); this.el.g.append(b); return b; }); this.board();
  }
  colour(p) { return COL[p.i % 12]; }
  card(h) { this.el.c.innerHTML = h ? '<div>' + h + '</div>' : ''; this.el.c.hidden = !h; }
  list() { return [...this.pl].sort((a, b) => b.sc - a.sc || a.i - b.i); }
  board() { this.el.s.innerHTML = this.list().slice(0, innerHeight < 480 || this.me.length > 1 ? 6 : 8).map(p => '<i class="' + (p.out && !this.S.back ? 'o' : '') + (p.local !== undefined ? ' me' : '') + '"><u style="background:' + this.colour(p) + '"></u>' + esc(p.name.slice(0, 9)) + '<b>' + this.val(p) + '</b></i>').join(''); }
  val(p) { return p.sc; }
  timer(s) { s = Math.max(0, Math.ceil(s)); if (s === this.lt) return; this.lt = s; this.el.t.textContent = s > 60 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : s; this.el.t.classList.toggle('lo', s <= 10); if (s <= 5 && s > 0) this.c.sfx('tick2'); }
  resize() {
    const w = innerWidth, h = innerHeight, tall = h > w, two = this.me.length > 1; this.views.forEach((v, i) => { v.r = this.views.length < 2 ? [0, 0, w, h] : tall ? [0, i ? h / 2 : 0, w, h / 2] : [i ? w / 2 : 0, 0, w / 2, h]; v.roll = this.views.length > 1 && tall && i === 1; v.cam.aspect = v.r[2] / v.r[3]; v.tall = v.cam.aspect < .8; v.cam.updateProjectionMatrix(); v.q = null; });
    this.ctl.forEach((c, i) => { const [x, y, vw, vh] = !two ? [0, 0, w, h] : tall ? [0, i ? h / 2 : 0, w, h / 2] : [i ? w / 2 : 0, 0, w / 2, h]; Object.assign(c.el.style, { left: x + 'px', top: h - y - vh + 'px', width: vw + 'px', height: vh + 'px' }); c.rot = two && tall && i === 1; c.flip = c.rot && !this.S.shared; c.el.classList.toggle('rot', c.rot); c.el.classList.toggle('small', two || h < 480); }); this.board();
  }
  // who this view follows: yourself, or someone still playing once you are out
  target(v) { const p = v.p; if (!p.out || this.S.back) return p; if (!v.w.out) return v.w; const L = this.pl.filter(q => !q.out); return v.w = L[0] || p; }
  camera(v, dt) {
    const p = this.target(v), S = this.S, c = v.cam, own = this.w.mine(p) && p.local !== undefined, yaw = own ? p.yaw : (v.sy = v.sy === undefined ? p.rot : v.sy + turnTo(v.sy, p.rot) * Math.min(1, dt * 3)), pt = own ? p.pitch : -.12, z = p.zoom || 1, D = (S.dist || 4.6) * (v.tall ? 1.18 : 1) / (z > 1 ? 1.7 : 1), sh = S.side || 0, hy = S.eye || 1.55, P = pt + (S.tilt || -.2);
    const cp = Math.cos(P), fx = -Math.sin(yaw) * cp, fy = Math.sin(P), fz = -Math.cos(yaw) * cp, rx = Math.cos(yaw), rz = -Math.sin(yaw); if (!v.q || hyp(v.q[0] - p.x, v.q[2] - p.z) > 8) v.q = [p.x, p.y, p.z]; const k = Math.min(1, dt * 22); v.q[0] += (p.x - v.q[0]) * k; v.q[1] += (p.y - v.q[1]) * Math.min(1, dt * 11); v.q[2] += (p.z - v.q[2]) * k; let ox = v.q[0], oy = v.q[1] + hy, oz = v.q[2]; const s0 = Math.min(sh, this.sol.ray(ox, oy, oz, rx, 0, rz, sh + .3, false).d - .25); ox += rx * Math.max(0, s0); oz += rz * Math.max(0, s0);
    const d = Math.max(.7, Math.min(D, this.sol.ray(ox, oy, oz, -fx, -fy, -fz, D + .3).d - .3)); v.d = v.d === undefined || d < v.d ? d : v.d + (d - v.d) * Math.min(1, dt * 5); c.position.set(ox - fx * v.d, Math.max(.25, oy - fy * v.d), oz - fz * v.d); c.lookAt(ox + fx * 20, oy + fy * 20, oz + fz * 20); const f = (v.tall ? S.fovt || 74 : S.fov || 58) / z; this.fov(v, f, dt); v.yaw = yaw; v.dir = [fx, fy, fz];
  }
  fov(v, f, dt) { const c = v.cam; v.fv = v.fv ? mix(v.fv, f, Math.min(1, dt * 12)) : f; if (Math.abs(c.fov - v.fv) > .05) { c.fov = v.fv; c.updateProjectionMatrix(); } }
  body(p, dt) { const g = p.g, sp = hyp(p.vx, p.vz); if (p.out && !this.fin) { p.by += dt; g.visible = false; return; } g.visible = true; g.position.set(p.x, p.y, p.z); const w = this.fin && this.isWin(p); animate(g, this.t + p.i, w ? { win: 1, base: p.y } : { run: p.gnd && sp > .6 ? Math.min(1, sp / 6) * .85 : 0, air: p.gnd ? 0 : 1 }, dt); if (!w) { g.position.y = p.y; g.rotation.y = p.rot; } }
  isWin(p) { return false; }
  draw(dt) {
    for (const p of this.pl) this.body(p, dt); this.bits.tick(dt); if (this.scene.userData.tick) this.scene.userData.tick(this.t, dt); this.drawx(dt); const r = this.c.r, sun = this.scene.userData.sun, W = innerWidth, H = innerHeight, two = this.views.length > 1; if (r) r.shadowMap.enabled = true; if (two) r.setScissorTest(true);
    for (const v of this.views) { this.camera(v, dt); const c = v.cam; if (this.kick > 0) c.position.y += Math.sin(this.t * 90) * this.kick * .05; if (v.roll) c.rotateZ(PI); c.updateMatrixWorld(); const p = this.target(v), a = this.S.sun; if (a) { sun.target.position.set(p.x, 0, p.z); sun.position.set(p.x + a[0], a[1], p.z + a[2]); } if (two) { r.setViewport(...v.r); r.setScissor(...v.r); } this.before && this.before(v, dt); const hid = []; if (!this.S.shared) for (const q of this.pl) if (q !== p && hyp(q.x - c.position.x, q.y + 1 - c.position.y, q.z - c.position.z) < 1.5) for (const m of [q.g, q.sh]) if (m && m.visible) { m.visible = false; hid.push(m); } r.render(this.scene, c); for (const m of hid) m.visible = true; this.behind && this.behind(v); }
    if (two) { r.setScissorTest(false); r.setViewport(0, 0, W, H); } this.kick = Math.max(0, (this.kick || 0) - dt * 3); this.label(); this.hudx(dt);
  }
  label() { const v = this.views[0], q = new T.Vector3(), one = this.views.length < 2; this.tags.forEach((b, i) => { const p = this.pl[i], on = one && p.g.visible && p !== this.target(v) && this.tagged(p); if (on) { q.set(p.x, p.y + 1.95, p.z).project(v.cam); } const s = on && q.z < 1 && Math.abs(q.x) < 1.1 && Math.abs(q.y) < 1.1; b.style.display = s ? '' : 'none'; if (s) b.style.transform = 'translate(' + (q.x + 1) / 2 * innerWidth + 'px,' + (1 - q.y) / 2 * innerHeight + 'px) translate(-50%,-100%)'; }); }
  tagged() { return true; }
  // the usual result list. L = players in finishing order, val = text on the right
  table(L, win, val, o = {}) { const me = this.me[0], duo = this.me.length > 1, W = L.filter(win), pos = me ? L.indexOf(me) + 1 : 0, won = !!me && win(me); return { won, title: o.title || (W.length !== 1 && !o.team ? 'It is a tie!' : won && !duo ? 'You win!' : (W[0] || L[0]).name + ' wins!'), stat: o.stat || (duo || !me ? 'Finished' : '#' + pos), info: o.info || '', rows: L.map(p => ({ name: p.name + (this.net && p.id === this.net.id ? ' (you)' : ''), val: val(p), skin: p.skin, top: win(p) })), coins: me ? o.coins ?? ([80, 60, 45, 35, 28, 22, 18, 15][pos - 1] || 12) : 0, winners: W.filter(p => p.human).map(p => p.id), ...o.x }; }
  dispose() { this.ctl.forEach(c => c.off()); this.c.root.classList.remove('duo2'); disposeScene(this.scene); this.c.root.innerHTML = ''; }
}
const S0 = (d, t, m) => clamp(d / t, -m * 1.4, m * 1.4);
// a solid block that is also drawn
export const block = (A, k, x, y, z, w, h, d, c, o = {}) => { if (!o.ghost) A.sol.add(x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2, o); if (c) k.add(rbox(w, h, d, o.r ?? Math.min(.08, w / 4, h / 4, d / 4)), c, x, y + h / 2, z, { glow: o.glow }); };
