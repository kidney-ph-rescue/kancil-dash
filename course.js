// Course generator + player physics. No drawing here, so every phone gets the same course from the same seed.
export const LANE = 2.3, ROOF = 2.4, RAMP = 4.5, VIEW = 125, ZONE = 420;
export function rng(a) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
// 13 worlds, one per level, then round again. Two are the sea: [first, last] metre of water in zone n
export const WORLDS = 13, isSea = n => n % WORLDS === 2 || n % WORLDS === 8, shoreOf = n => [n * ZONE + 8, (n + 1) * ZONE - 8];
// 0 on land, 1 when swimming, in between on the slope
export const sea = d => { const n = Math.floor(d / ZONE); if (d < 0 || !isSea(n)) return 0; const [a, b] = shoreOf(n); return Math.max(0, Math.min(1, Math.min(d - a, b - d) / 5)); };
const nearShore = (a, b) => { for (let n = Math.floor(a / ZONE); n <= Math.floor(b / ZONE); n++) if (isSea(n)) for (const [e, i, o] of [[shoreOf(n)[0], 14, 8], [shoreOf(n)[1], 8, 14]]) if (b > e - o && a < e + i) return true; return false; };
export const INSANE = 29 * ZONE; // level 30: more lorries, longer buses, tighter gaps, more speed
// starts brisk, climbs fast, and never quite stops climbing
export const speedAt = d => 15 + 19 * (1 - Math.exp(-d / 1100)) + Math.min(6, d / 1500) + Math.max(0, Math.min(6, (d - INSANE) / 1200));
export const BOARD_TIME = 20, BOARD_WAIT = 25;
const G = 36, JUMP = 12, HIGH = 17.6; // spring shoes clear banners and reach lorry roofs
export const POWERS = ['magnet', 'shield', 'double', 'wau', 'shoes'];
export const POWER_TIME = { magnet: 10, shield: 20, double: 12, wau: 6, shoes: 12 };

export class Run {
  constructor(seed, on = () => {}) {
    this.R = rng(seed); this.on = on;
    this.d = 0; this.x = 0; this.y = 0; this.vy = 0; this.lane = 0; this.prev = 0;
    this.slide = 0; this.buf = 0; this.grounded = true; this.inv = 0; this.wobble = 0;
    this.time = 0; this.coins = 0; this.score = 0; this.dead = false; this.pw = {};
    this.obs = []; this.items = []; this.rows = [];
    this.board = 0; this.wait = 0; this.level = 1;
    this.gen = 45; this.safe = 0; this.busy = [0, 0, 0]; this.lastPower = 60;
  }
  get swim() { return sea(this.d) > .5 && !this.flying && this.y < 2.2 && this.floor() < .05; }
  get flying() { return !!this.pw.wau; }
  get v() { return speedAt(this.d); }
  start(o) { return o.move ? o.d + o.move * Math.min(o.d - this.d, 70) : o.d; }
  fill() { while (this.gen < this.d + VIEW + 40) this.row(); }
  row() {
    const R = this.R, d = this.gen, v = speedAt(d), hard = Math.min(1, d / 1400);
    this.safe = Math.max(-1, Math.min(1, this.safe + Math.floor(R() * 3) - 1));
    const wild = d >= INSANE;
    let len = 1, pat = ''; const kinds = [];
    const pr = R(), pk = R();
    if (d > 220 && pr < (wild ? .42 : .3) && !this.busy.some(b => b > d)) pat = pk < (wild ? .2 : .26) ? 'jump' : pk < (wild ? .4 : .5) ? 'slide' : pk < (wild ? .94 : .8) ? 'alley' : 'rush';
    for (let l = -1; l <= 1; l++) {
      const r = R(), r2 = R(), r3 = R(); let k = 'none';
      if (pat === 'jump') k = 'low'; else if (pat === 'slide') k = 'high'; else if (pat === 'alley') k = l !== this.safe ? 'truck' : !wild || r < .2 ? 'none' : r < .6 ? 'low' : 'high'; else if (pat === 'rush') k = 'none';
      else if (this.busy[l + 1] > d) k = 'none';
      else if (l === this.safe) k = wild ? (r < .08 ? 'none' : r < .42 ? 'low' : r < .76 ? 'high' : 'ramp') : r < .3 ? 'none' : r < .56 ? 'low' : r < .8 ? 'high' : 'ramp';
      else if (wild) k = r < .08 ? 'low' : r < .16 ? 'high' : r < .76 ? 'truck' : 'move';
      else k = r < .16 - .1 * hard ? 'none' : r < .34 ? 'low' : r < .48 ? 'high' : r < .86 - .26 * hard ? 'truck' : (hard > .1 ? 'move' : 'truck');
      kinds.push(k);
      if (k === 'none') continue;
      const o = { k, l, d, len: 0, skin: Math.floor(r3 * (k === 'high' ? 3 : 4)) };
      if (k === 'low' && o.skin === 3) { if (hard > .2 && !pat) o.roll = r2 < .5 ? -1 : 1; else o.skin = 0; }
      if (k === 'truck' || k === 'ramp' || k === 'move') {
        o.len = wild ? (r2 < .2 ? 9 : r2 < .55 ? 14 : 20) : pat === 'alley' || r2 >= .5 ? 14 : 9; o.move = k === 'move' ? .35 + .3 * hard : 0; o.ramp = k === 'ramp';
        len = Math.max(len, o.len + (o.ramp ? RAMP : 0));
        if (o.move) this.busy[l + 1] = d + o.len + 70 * o.move + 2;
      }
      if (nearShore(d, d + o.len + (o.ramp ? RAMP : 0) + 70 * (o.move || 0))) { kinds[kinds.length - 1] = 'none'; continue; } // keep both beaches clear
      this.obs.push(o);
    }
    const sk = kinds[this.safe + 1], gap = v * (pat === 'rush' ? 1.5 : 1.22 - .32 * hard - .1 * Math.min(1, d / 5000) - (wild ? .05 + .05 * Math.min(1, (d - INSANE) / 8000) : 0));
    this.rows.push({ d, l: this.safe, k: sk, len });
    const zig = R();
    if (pat === 'rush') { let l = this.safe; for (let i = 0; i < 18; i++) { if (i % 6 === 5) l = l === 0 ? (zig < .5 ? -1 : 1) : 0; this.items.push({ k: 'coin', l, d: d - 4 + i * Math.max(1.9, v * .075), y: .6 }); } this.safe = l; }
    if (R() < .85 && pat !== 'rush') {
      const add = (dd, y) => this.items.push({ k: 'coin', l: this.safe, d: dd, y, u: sk === 'high' && sea(d) === 1 ? Math.exp(-(((dd - d - .5) / 3.2) ** 2)) * 1.7 : 0 });
      if (sk === 'low') for (let i = -2; i <= 2; i++) { const t = .333 + i * .13; add(d + i * .13 * v, .7 + JUMP * t - G / 2 * t * t); }
      else if (sk === 'ramp') for (let i = 0; i < 5; i++) add(d + RAMP + .8 + i * 1.9, ROOF + .7);
      else for (let i = 0; i < (pat === 'alley' ? 8 : 6); i++) add(d - 3 + i * 2, .6);
    }
    const p = R(), which = R();
    if (d - this.lastPower > 170 && p < .3) { this.lastPower = d; this.items.push({ k: POWERS[Math.floor(which * POWERS.length)], l: this.safe, d: d + len + gap * .5, y: 1 }); }
    this.gen = d + len + gap;
  }
  left() { this.shift(-1); } right() { this.shift(1); }
  shift(s) { if (this.dead) return; const n = this.lane + s; if (n < -1 || n > 1) return; this.prev = this.lane; this.lane = n; this.on('swish'); }
  up() { if (this.dead) return; this.buf = .16; }
  down() { if (this.dead || this.flying) return; if (!this.grounded) this.vy = -26; this.slide = .62; this.on('slide'); }
  // double tap: hop on the skateboard. It takes one crash for you, then needs a rest.
  ride() { if (this.dead || this.board > 0 || this.wait > 0 || this.flying) return false; this.board = BOARD_TIME; this.on('board'); return true; }
  drop() { this.board = 0; this.wait = BOARD_WAIT; }
  save() {
    if (this.board > 0) { this.drop(); this.inv = 1.6; this.on('boardbreak'); return true; }
    if (this.pw.shield) { delete this.pw.shield; this.inv = 1.6; this.on('shieldbreak'); return true; }
    return false;
  }
  // height of whatever is under the player
  floor() {
    let h = 0;
    for (const o of this.obs) {
      if (!o.len) continue;
      const s = this.start(o), e = s + o.len + (o.ramp ? RAMP : 0);
      if (this.d < s || this.d > e || Math.abs(this.x - o.l * LANE) > 1.25) continue;
      const top = o.ramp ? Math.min(1, (this.d - s) / RAMP) * ROOF : ROOF;
      if (this.y >= top - .75) h = Math.max(h, top);
    }
    return h;
  }
  hit(o) {
    if (this.inv > 0) return;
    if (this.save()) return;
    this.dead = true; this.on('crash', o);
  }
  bump() {
    if (this.inv > 0) return;
    this.lane = this.prev; this.on('bump');
    if (this.wobble > 0) { if (!this.save()) { this.dead = true; this.on('crash'); } }
    else { this.wobble = 5; this.inv = Math.max(this.inv, .25); }
  }
  revive() { this.dead = false; this.inv = 2.5; this.wobble = 0; this.y = Math.max(this.y, 0); this.obs = this.obs.filter(o => o.d > this.d + 45 || o.d + o.len + RAMP < this.d); }
  step(dt) {
    if (this.dead) return;
    this.fill();
    this.time += dt; const v = this.v, was = this.d;
    this.d += v * dt; this.score += v * dt * (this.pw.double ? 2 : 1);
    if (this.board > 0 && (this.board -= dt) <= 0) { this.drop(); this.on('boardend'); } else if (this.wait > 0) this.wait = Math.max(0, this.wait - dt);
    const lv = 1 + Math.floor(this.d / ZONE); if (lv > this.level) { this.level = lv; this.on('level', lv); }
    for (const k of ['inv', 'wobble', 'slide', 'buf']) this[k] = Math.max(0, this[k] - dt);
    for (const k in this.pw) if ((this.pw[k] -= dt) <= 0) { delete this.pw[k]; if (k === 'wau') this.inv = Math.max(this.inv, 1.8); this.on('powerend', k); }
    const tx = this.lane * LANE, mx = LANE / (.15 - .04 * Math.min(1, this.d / 2500)) * dt;
    this.x += Math.max(-mx, Math.min(mx, tx - this.x));
    if (this.flying) { this.y += (6.4 - this.y) * Math.min(1, dt * 5); this.vy = 0; this.grounded = false; }
    else {
      const f = this.floor();
      if (this.grounded && this.y - f < .5 && this.vy <= 0) { this.y = f; this.vy = 0; } else this.grounded = false;
      if (this.grounded && this.buf > 0) { this.vy = this.pw.shoes ? HIGH : JUMP; this.grounded = false; this.buf = 0; this.slide = 0; this.on(this.pw.shoes ? 'boing' : 'jump'); }
      if (!this.grounded) {
        this.vy -= G * dt; this.y += this.vy * dt;
        const g = this.floor();
        if (this.vy <= 0 && this.y <= g) { this.y = g; this.vy = 0; this.grounded = true; this.on('land'); }
      }
      this.collide(was);
    }
    for (const o of this.obs) if (o.move && !o.beep && Math.abs(o.d - this.d - 62) < 6) { o.beep = 1; this.on('honk', o); }
    this.collect(dt);
    if (this.obs.length && this.obs[0].d < this.d - 45) this.obs = this.obs.filter(o => o.d > this.d - 45);
    this.items = this.items.filter(o => !o.got && o.d > this.d - 8);
    while (this.rows.length && this.rows[0].d + this.rows[0].len < this.d) this.rows.shift();
  }
  collide(was) {
    for (const o of this.obs) {
      if (this.dead) return;
      const dx = Math.abs(this.x - o.l * LANE);
      if (!o.len) {
        if (o.d < was - .5 || o.d > this.d + .5 || dx > 1.15) continue;
        if (o.k === 'low' ? this.y < .75 : (this.slide <= 0 && this.y < 2.3)) this.hit(o);
      } else {
        const s = this.start(o), e = s + o.len + (o.ramp ? RAMP : 0);
        if (this.d < s - .35 || this.d > e || dx > 1.45) continue;
        const inside = this.d - s, top = o.ramp ? Math.max(0, Math.min(1, inside / RAMP)) * ROOF : ROOF;
        if (this.y >= top - .8) continue;
        if (this.inv > .25 && dx < 1.25) { this.y = Math.max(this.y, top - .5); this.vy = 0; this.grounded = false; continue; } // protected: pop up onto the roof
        const moving = Math.abs(this.x - this.lane * LANE) > .02;
        if (moving && this.lane !== o.l) continue; // already leaving that lane: let it graze
        if (inside > 1 && moving && this.lane === o.l) this.bump(); else this.hit(o);
      }
    }
  }
  collect(dt) {
    for (const i of this.items) {
      if (i.d > this.d + 16) continue;
      if (i.x === undefined) i.x = i.l * LANE;
      if (i.k === 'coin' && this.pw.magnet && i.d - this.d < 13) {
        const q = Math.min(1, dt * 11); i.d += (this.d + 1 - i.d) * q; i.x += (this.x - i.x) * q; i.y += (this.y + .7 - i.y) * q;
      }
      if (Math.abs(i.d - this.d) < 1 && Math.abs(i.x - this.x) < 1.1 && Math.abs(i.y - this.y - .7) < 1.3) {
        i.got = true;
        if (i.k === 'coin') { this.coins++; this.score += this.pw.double ? 10 : 5; this.on('coin'); }
        else {
          this.pw[i.k] = POWER_TIME[i.k]; this.on('power', i.k);
          if (i.k === 'wau') { let l = this.lane; for (let n = 0; n < 60; n++) { if (n % 12 === 11) l = Math.max(-1, Math.min(1, l + (n % 24 === 23 ? -1 : 1))); this.items.push({ k: 'coin', l, d: this.d + 18 + n * 2.2, y: 7 }); } }
        }
      }
    }
  }

  // spectators: move this course to where another player is, without playing it
  follow(p) {
    this.d = p.d; this.x = p.x; this.y = p.y; this.lane = Math.round(p.x / LANE); const f = p.f | 0;
    this.slide = f & 1 ? 1 : 0; this.grounded = !(f & 2); this.board = f & 4 ? 1 : 0; this.pw = {}; if (f & 8) this.pw.shield = 1; if (f & 16) this.pw.wau = 1; if (f & 64) this.pw.shoes = 1; this.inv = f & 32 ? 1 : 0;
    this.fill(); this.time = 9;
    this.obs = this.obs.filter(o => o.d > this.d - 45);
    this.items = this.items.filter(i => i.d > this.d - 6 && !(Math.abs(i.d - this.d) < 1.2 && Math.abs(i.l * LANE - this.x) < 1.2 && Math.abs(i.y - this.y - .7) < 1.5));
  }
  flags() { return (this.slide > 0 ? 1 : 0) | (this.grounded ? 0 : 2) | (this.board > 0 ? 4 : 0) | (this.pw.shield ? 8 : 0) | (this.pw.wau ? 16 : 0) | (this.inv > 0 ? 32 : 0) | (this.pw.shoes ? 64 : 0); }
}
