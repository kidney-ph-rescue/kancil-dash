// Course generator + player physics. No drawing here, so every phone gets the same course from the same seed.
export const LANE = 2.3, ROOF = 2.4, RAMP = 4.5, VIEW = 125, ZONE = 520;
export function rng(a) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export const speedAt = d => 13.5 + 15.5 * (1 - Math.exp(-d / 2300));
const G = 36, JUMP = 12;
export const POWERS = ['magnet', 'shield', 'double', 'wau'];
export const POWER_TIME = { magnet: 10, shield: 20, double: 12, wau: 6 };

export class Run {
  constructor(seed, on = () => {}) {
    this.R = rng(seed); this.on = on;
    this.d = 0; this.x = 0; this.y = 0; this.vy = 0; this.lane = 0; this.prev = 0;
    this.slide = 0; this.buf = 0; this.grounded = true; this.inv = 0; this.wobble = 0;
    this.time = 0; this.coins = 0; this.score = 0; this.dead = false; this.pw = {};
    this.obs = []; this.items = []; this.rows = [];
    this.gen = 45; this.safe = 0; this.busy = [0, 0, 0]; this.lastPower = 60;
  }
  get v() { return speedAt(this.d); }
  start(o) { return o.move ? o.d + 0.35 * Math.min(o.d - this.d, 70) : o.d; }
  fill() { while (this.gen < this.d + VIEW + 40) this.row(); }
  row() {
    const R = this.R, d = this.gen, v = speedAt(d), hard = Math.min(1, d / 1800);
    this.safe = Math.max(-1, Math.min(1, this.safe + Math.floor(R() * 3) - 1));
    let len = 1; const kinds = [];
    for (let l = -1; l <= 1; l++) {
      const r = R(), r2 = R(), r3 = R(); let k = 'none';
      if (this.busy[l + 1] > d) k = 'none';
      else if (l === this.safe) k = r < .3 ? 'none' : r < .56 ? 'low' : r < .8 ? 'high' : 'ramp';
      else k = r < .16 - .1 * hard ? 'none' : r < .34 ? 'low' : r < .48 ? 'high' : r < .86 - .16 * hard ? 'truck' : (hard > .15 ? 'move' : 'truck');
      kinds.push(k);
      if (k === 'none') continue;
      const o = { k, l, d, len: 0, skin: Math.floor(r3 * 3) };
      if (k === 'truck' || k === 'ramp' || k === 'move') {
        o.len = r2 < .5 ? 9 : 14; o.move = k === 'move'; o.ramp = k === 'ramp';
        len = Math.max(len, o.len + (o.ramp ? RAMP : 0));
        if (o.move) this.busy[l + 1] = d + o.len + 26;
      }
      this.obs.push(o);
    }
    const sk = kinds[this.safe + 1], gap = v * (1.3 - .3 * hard);
    this.rows.push({ d, l: this.safe, k: sk, len });
    if (R() < .8) {
      const add = (dd, y) => this.items.push({ k: 'coin', l: this.safe, d: dd, y });
      if (sk === 'low') for (let i = -2; i <= 2; i++) { const t = .333 + i * .13; add(d + i * .13 * v, .7 + JUMP * t - G / 2 * t * t); }
      else if (sk === 'ramp') for (let i = 0; i < 5; i++) add(d + RAMP + .8 + i * 1.9, ROOF + .7);
      else for (let i = 0; i < 6; i++) add(d - 3 + i * 2, .6);
    }
    const p = R(), which = R();
    if (d - this.lastPower > 170 && p < .3) { this.lastPower = d; this.items.push({ k: POWERS[Math.floor(which * 4)], l: this.safe, d: d + len + gap * .5, y: 1 }); }
    this.gen = d + len + gap;
  }
  left() { this.shift(-1); } right() { this.shift(1); }
  shift(s) { if (this.dead) return; const n = this.lane + s; if (n < -1 || n > 1) return; this.prev = this.lane; this.lane = n; this.on('swish'); }
  up() { if (this.dead) return; this.buf = .16; }
  down() { if (this.dead || this.pw.wau) return; if (!this.grounded) this.vy = -26; this.slide = .62; this.on('slide'); }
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
    if (this.pw.shield) { delete this.pw.shield; this.inv = 1.6; this.on('shieldbreak'); return; }
    this.dead = true; this.on('crash', o);
  }
  bump() {
    if (this.inv > 0) return;
    this.lane = this.prev; this.on('bump');
    if (this.wobble > 0) { if (this.pw.shield) { delete this.pw.shield; this.inv = 1.6; this.on('shieldbreak'); } else { this.dead = true; this.on('crash'); } }
    else { this.wobble = 5; this.inv = Math.max(this.inv, .25); }
  }
  revive() { this.dead = false; this.inv = 2.5; this.wobble = 0; this.y = Math.max(this.y, 0); this.obs = this.obs.filter(o => o.d > this.d + 45 || o.d + o.len + RAMP < this.d); }
  step(dt) {
    if (this.dead) return;
    this.fill();
    this.time += dt; const v = this.v, was = this.d;
    this.d += v * dt; this.score += v * dt * (this.pw.double ? 2 : 1);
    for (const k of ['inv', 'wobble', 'slide', 'buf']) this[k] = Math.max(0, this[k] - dt);
    for (const k in this.pw) if ((this.pw[k] -= dt) <= 0) { delete this.pw[k]; if (k === 'wau') this.inv = Math.max(this.inv, 1.8); this.on('powerend', k); }
    const tx = this.lane * LANE, mx = LANE / .15 * dt;
    this.x += Math.max(-mx, Math.min(mx, tx - this.x));
    if (this.pw.wau) { this.y += (6.4 - this.y) * Math.min(1, dt * 5); this.vy = 0; this.grounded = false; }
    else {
      const f = this.floor();
      if (this.grounded && this.y - f < .5 && this.vy <= 0) { this.y = f; this.vy = 0; } else this.grounded = false;
      if (this.grounded && this.buf > 0) { this.vy = JUMP; this.grounded = false; this.buf = 0; this.slide = 0; this.on('jump'); }
      if (!this.grounded) {
        this.vy -= G * dt; this.y += this.vy * dt;
        const g = this.floor();
        if (this.vy <= 0 && this.y <= g) { this.y = g; this.vy = 0; this.grounded = true; this.on('land'); }
      }
      this.collide(was);
    }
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
}
