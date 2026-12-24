// Net sports engine. A match is a numbered list of events (hits and points). Whoever plays the ball decides the hit and
// tells the others, so every phone draws the same flight even with some delay. Nobody is ever replaced by the computer: a friend who leaves is simply gone.
import { T, Kit, ring, cone, actor, animate, start, Pad, Trail, Bits, clamp, mix, ease, KEY1, KEY2, disposeScene, SKINS } from './play.js';
const PI = Math.PI, hyp = Math.hypot, R2 = v => Math.round(v * 100) / 100;
export const ICON = { hit: '<path d="M8 20l4-7M12 13a5 6 35 1 1 5-8 5 6 35 0 1-5 8z"/>', smash: '<path d="M13 3L6 13h5l-1 8 8-11h-5z"/>', lob: '<path d="M4 18C6 6 18 6 20 18M20 18l-4-2M20 18l1-4"/>', drop: '<path d="M12 4v13M7 12l5 5 5-5M5 21h14"/>', pass: '<path d="M3 15l9 4 9-4M12 12V4M8 7l4-4 4 4"/>', set: '<path d="M7 20v-7l-3-4M17 20v-7l3-4M12 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>', spike: '<path d="M5 5l12 12M17 17v-8M17 17H9"/>', block: '<path d="M8 21V9M16 21V9M8 9V3M16 9V3M4 13h16"/>' };
export class Rally {
  constructor(ctx, S) {
    this.c = ctx; this.S = S; this.t = 0; this.scene = S.arena(this); this.bits = new Bits(this.scene); this.trail = new Trail(this.scene); this.o = ctx.opts;
    const per = [0, 0]; this.pl = ctx.players.map((p, i) => { const g = actor(p.skin, S.racket && S.racket[p.team]), q = { ...p, slot: i, side: p.team ? -1 : 1, i: per[p.team]++, g, x: 0, z: 0, y: 0, jt: 9, run: 0, home: [0, 0], lag: .25 }; this.scene.add(g); return q; });
    this.per = per; this.n = 0; this.ev = { a: 99 }; this.sc = [0, 0]; this.gm = [0, 0]; this.sv = [0, 0]; this.rally = 0; this.first = Math.floor((ctx.seed || 0) % 2); this.srv = this.server(this.first); this.phase = 'intro'; this.pt = 2.2; this.f = null; this.rot = [0, 0]; this.net = ctx.net; this.sent = 0; this.rs = 0; this.need = ((ctx.opts.best || 1) + 1) >> 1; this.slow = ctx.net ? 1.12 : [1.3, 1.14, 1][ctx.opts.lv ?? 1];
    const b = this.ball = S.ball(); this.scene.add(b); const sh = this.shade = new T.Mesh(new T.CircleGeometry(S.br * 1.5, 18).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .4, depthWrite: false })); this.scene.add(sh);
    const rk = new Kit(); rk.add(ring(.62, .05, PI * 2, 34), '#ffffff', 0, 0, 0, { r: [PI / 2, 0, 0], s: [1, 1, .3], glow: 1 }); rk.add(ring(.12, .05, PI * 2, 14), '#ffffff', 0, 0, 0, { r: [PI / 2, 0, 0], s: [1, 1, .3], glow: 1 }); const mk = () => { const m = new T.Mesh(Kit.geo(rk.g), new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .95, depthWrite: false })); m.position.y = .03; this.scene.add(m); return m; }; this.ringA = mk(); this.ringB = mk();
    this.me = this.pl.filter(p => p.local !== undefined).sort((a, b) => a.local - b.local); this.views = (this.me.length ? this.me : [this.pl[0]]).map((p, i) => ({ p, side: p.side, cam: new T.PerspectiveCamera(40, 1, .1, 200), i, sx: 0 }));
    for (const v of this.views) { const k = new Kit(); k.add(cone(.16, .26, 4), '#ffffff', 0, 0, 0, { r: [PI, 0, 0], glow: 1 }); v.mark = new T.Mesh(Kit.geo(k.g), new T.MeshBasicMaterial({ color: v.i ? '#ff7ac0' : '#ffe14a' })); v.mark.visible = this.me.length > 0; this.scene.add(v.mark); }
    this.hud(); this.form(true); this.resize(); if (this.net) this.net.on = (id, o) => this.recv(id, o); ctx.say(S.title, 1.6, true); this.crowdE = 0;
  }
  /* ---------- who controls whom ---------- */
  up(p) { return p.human && (!this.net || p.id === this.net.id || this.net.alive(p.id)); }
  bot(p) { return !p.human || !!p.auto; }
  // friends who lost connection: their side plays on without them. A side with nobody left stops the match until they are back
  away() { if (!this.net || this.phase === 'over') return null; for (const s of [1, -1]) { const l = this.pl.filter(p => p.side === s); if (!l.some(p => this.up(p))) return l; } return null; }
  hold(l, dt) {
    this.aw = (this.aw || 0) + dt; const left = l.every(p => this.net.gone(p.id)); if (this.aw > 1 && !left && this.t > (this.awt || 0)) { this.awt = this.t + 1; this.c.say('Waiting for ' + l[0].name, 1.3); }
    if (this.aw > (left ? 1.5 : 22) && !(this.phase === 'dead' && this.end) && this.captain(-l[0].side) === this.net.id) { const w = 1 - l[0].team; this.say({ e: 'pt', a: this.pl.find(p => p.id === this.net.id).slot, w, why: 'left', sc: this.sc, gm: this.gm, sv: this.sv, rot: this.rot, srv: this.srv, ng: 0, end: 1 }); }
  }
  captain(side) { const h = this.pl.filter(p => this.up(p)); return (h.find(p => p.side === side) || h[0] || {}).id; }
  mine(p) { return !this.net || p.id === this.net.id; }
  team(side) { const l = this.pl.filter(p => p.side === side), h = this.net ? l.filter(p => this.up(p)) : l; return h.length ? h : l; }
  server(tm) { const l = this.pl.filter(p => p.team === tm); return l[this.sv[tm] % l.length].slot; }
  /* ---------- flight ---------- */
  fly(P, q, D, H, kd) { const y0 = P[1], h = Math.max(.001, H - y0), b = 2 * h + 2 * Math.sqrt(h * h + h * y0); return { p: P, q, D, H, kd, b, a: y0 + b }; }
  at(f, u) { const w = f.kd ? (1 - Math.exp(-f.kd * u)) / (1 - Math.exp(-f.kd)) : u; return [f.p[0] + (f.q[0] - f.p[0]) * w, Math.max(0, f.p[1] + f.b * u - f.a * u * u), f.p[2] + (f.q[1] - f.p[2]) * w]; }
  when(f, y) { const pk = f.b / (2 * f.a), d = f.b * f.b + 4 * f.a * (f.p[1] - y); return d <= 0 ? Math.max(0, pk) : clamp((f.b + Math.sqrt(d)) / (2 * f.a), 0, 1); } // on the way down
  overNet(f) { const a = f.p[2], b = f.q[1]; if (a * b >= 0) return null; let lo = 0, hi = 1; for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; (this.at(f, m)[2] * a > 0) ? lo = m : hi = m; } const p = this.at(f, lo); return { u: lo, x: p[0], y: p[1] }; }
  /* ---------- events ---------- */
  say(e) { e.n = this.n + 1; this.apply(e, true); if (this.net) this.net.send({ e }); }
  apply(e, local, age = 0) {
    if (e.n < this.n || (e.n === this.n && !(e.a < this.ev.a))) return; if (this.phase === 'over') return; this.n = e.n; this.ev = e; this.own = local;
    if (e.e === 'hit') {
      const p = this.pl[e.s], f = this.fly(e.p, e.q, e.D, e.H, e.kd); Object.assign(f, { s: e.s, k: e.k, to: e.to, tc: e.tc, r: e.r, t: age, S: 1, d: 0 }); if (!p) return;
      // stretch our own view a little so the far phone has time to answer
      if (local && this.net) { const o = this.pl.find(q => q.side === e.to && this.up(q) && q.id !== this.net.id); if (o && f.D > .5) f.S = 1 + clamp(o.lag * 1.4, .06, .5) / f.D; }
      if (this.f && !local) { const b = this.ball.position; f.bl = [b.x - e.p[0], b.y - e.p[1], b.z - e.p[2]]; } this.f = f; this.phase = 'fly'; this.rally++; f.cross = this.overNet(f); this.plan(f); if (!p.pre) { start(p.g, this.S.act[e.k] || 'under'); p.g.userData.at = e.k === 'serve' ? .12 : .17; } p.pre = 0; p.face = e.q[1] * p.side < 0 || this.S.volley ? (p.side > 0 ? 0 : PI) : 0; this.S.fx(this, f, p); this.trail.clear(); this.trail.col.set(this.S.col[p.side > 0 ? 0 : 1]);
    } else if (e.e === 'sv') { this.srv = e.srv; this.phase = 'dead'; this.pt = .3; this.end = 0; this.f = null; this.board();
    } else if (e.e === 'pt') {
      const old = this.srv; this.sc = e.sc; this.gm = e.gm; this.sv = e.sv; this.srv = e.srv; this.rot = e.rot; this.won = e.w; this.phase = 'dead'; this.pt = e.end ? 1.4 : e.ng ? 2.6 : 1.9; this.end = e.end; if (this.f) this.f.dead = 1; this.last = this.rally; this.rally = 0; const me = this.me[0], good = me ? me.team === e.w : true; this.c.sfx(good ? 'point' : 'miss'); this.crowd && this.crowd.cheer(1); const nm = this.teamName(e.w); this.c.say(e.why === 'in' ? (e.k === 'smash' || e.k === 'spike' ? e.k.toUpperCase() + '!' : e.k === 'serve' ? 'ACE!' : 'Point!') : e.why === 'out' ? 'OUT' : e.why === 'net' ? 'NET' : e.why === 'left' ? this.teamName(1 - e.w) + ' left' : 'Point!', e.why === 'left' ? 2 : 1); this.sub = nm + ' point'; this.board();
    }
  }
  recv(id, o) {
    const from = this.pl.filter(p => p.id === id); if (o.e && Number.isInteger(o.e.n) && o.e.n >= this.n && o.e.n < this.n + 400 && this.okay(o.e)) this.apply(o.e, false, clamp(+o.g || 0, 0, 4));
    if (Array.isArray(o.l)) for (const a of o.l) { const p = this.pl[a[0]]; if (p && !this.mine(p)) { p.tx = clamp(+a[1] / 100 || 0, -12, 12); p.tz = clamp(+a[2] / 100 || 0, -14, 14); if (a[3] === 1 && p.jt > .8) { p.jt = 0; start(p.g, 'block'); p.bl = 1; } } }
    if (o.i) this.net.send({ o: o.i, w: id }); if (o.o && o.w === this.net.id) { const l = (performance.now() - o.o) / 1000; if (l > 0 && l < 3) for (const p of from) p.lag = p.lag * .7 + l * .3; }
  }
  okay(e) { const n = v => Number.isFinite(v); if (e.e === 'hit') return this.pl[e.s] && Array.isArray(e.p) && e.p.length === 3 && e.p.every(n) && Array.isArray(e.q) && e.q.length === 2 && e.q.every(n) && n(e.D) && e.D > .2 && e.D < 6 && n(e.H) && (e.to === 1 || e.to === -1); if (e.e === 'sv') return !!this.pl[e.srv]; return e.e === 'pt' && Array.isArray(e.sc) && e.sc.every(n) && Array.isArray(e.gm) && Array.isArray(e.sv) && Array.isArray(e.rot) && !!this.pl[e.srv] && (e.w === 0 || e.w === 1); }
  hit(p, k, ax, ay, q, b) { const h = this.S.shot(this, p, k, ax, ay, q, b); if (!h) return; this.say({ e: 'hit', a: p.slot, s: p.slot, k: h.k, p: b.map(R2), q: [R2(h.x), R2(h.z)], D: R2(h.D), H: R2(h.H), kd: h.kd || 0, to: h.to, tc: h.tc, r: h.r }); p.cool = .35; }
  point(why, w) {
    const sc = [...this.sc], gm = [...this.gm], sv = [...this.sv], rot = [...this.rot]; sc[w]++; const had = this.pl[this.srv].team; if (had !== w) { sv[w]++; rot[w]++; } const to = this.o.to, cap = to + this.S.cap, l = 1 - w; let ng = 0, end = 0; if ((sc[w] >= to && sc[w] - sc[l] >= 2) || sc[w] >= cap) { gm[w]++; if (gm[w] >= this.need) end = 1; else { ng = 1; sc[0] = sc[1] = 0; } }
    const L = this.team(w ? -1 : 1); this.say({ e: 'pt', a: (this.pl.find(p => this.mine(p)) || { slot: 0 }).slot, w, why, k: this.f && this.f.k, sc, gm, sv, rot, srv: L[sv[w] % L.length].slot, ng, end });
  }
  /* ---------- where to stand ---------- */
  form(snap) { for (const p of this.pl) { p.home = this.S.home(this, p); if (snap) { [p.x, p.z] = p.home; p.tx = p.x; p.tz = p.z; } } }
  plan(f) { this.form(); f.pl = f.to ? this.S.choose(this, f) : null; const g = f.pl; if (g) { const b = this.at(f, g.u); g.x = b[0]; g.z = b[2] + g.p.side * this.S.back; g.y = b[1]; g.miss = 0; g.wait = 0; if (this.bot(g.p)) { const lv = this.level(g.p), k = [.2, .085, .036][lv] * (f.k === 'smash' || f.k === 'spike' ? [2.4, 2.3, 2.4][lv] : 1); if (Math.random() < k * (1 + Math.max(0, this.rally - 5) * .055)) g.miss = 1; g.wait = [.3, .17, .08][lv]; g.leave = f.out > .3 && Math.random() < [.4, .75, .92][lv]; } } }
  level(p) { return this.net ? this.o.lv ?? 1 : this.me.some(m => m.side === p.side) ? Math.max(1, this.o.lv ?? 1) : this.o.lv ?? 1; }
  move(dt) {
    const S = this.S, f = this.f, live = this.phase === 'fly';
    for (const p of this.pl) {
      if (p.pre && (p.pre += dt) > 1.7) p.pre = 0; p.cool = Math.max(0, (p.cool || 0) - dt); p.jt += dt; p.y = p.jt < .74 ? S.jump * Math.sin(p.jt / .74 * PI) : 0; if (p.jt > .74) p.bl = 0; const ox = p.x, oz = p.z;
      if (!this.mine(p)) { const k = Math.min(1, dt * 9); if (p.tx !== undefined) { p.x += (p.tx - p.x) * k; p.z += (p.tz - p.z) * k; } }
      else {
        const v = this.me[0] === p ? this.pads[0].v : this.me[1] === p ? this.pads[1].v : null, bot = this.bot(p) || !v; let vx = 0, vz = 0, top = S.speed; const serve = (this.phase === 'serve' || this.phase === 'intro' || this.phase === 'dead') ;
        if (v && (v.x || v.y) && !(serve && p.slot === this.srv && this.phase === 'serve')) { vx = v.x * p.side * top; vz = v.y * p.side * top; }
        else { let gx = p.home[0], gz = p.home[1], s = bot ? [.8, .92, 1.02][this.level(p)] : .9; const g = live && f.pl && f.pl.p === p && !f.dead ? f.pl : null; if (g && f.t > g.wait) { gx = g.x + (g.miss ? 1.9 * (g.x > 0 ? -1 : 1) : 0); gz = g.z; if (g.leave) { gx = p.x; gz = p.z; } } else if (!bot && live && !g) s = .45; if (this.phase === 'over') { const n = this.per[p.team]; gx = (p.i - (n - 1) / 2) * 1.15; gz = p.side * S.L * .55; s = 1; } const dx = gx - p.x, dz = gz - p.z, d = hyp(dx, dz); if (d > .04) { const w = Math.min(top * s, d / dt * .5); vx = dx / d * w; vz = dz / d * w; } }
        if (p.g.userData.act === 'dive') { vx *= .5; vz *= .5; } p.x += vx * dt; p.z += vz * dt; const m = S.bound(p, serve); p.x = clamp(p.x, -m[0], m[0]); p.z = p.side * clamp(p.z * p.side, m[1], m[2]);
      }
      const sp = hyp(p.x - ox, p.z - oz) / Math.max(.001, dt); p.run += (clamp(sp / S.speed, 0, 1) - p.run) * Math.min(1, dt * 12);
    }
    // keep team mates apart
    for (const a of this.pl) for (const b of this.pl) if (a.slot < b.slot && a.side === b.side) { const dx = b.x - a.x, dz = b.z - a.z, d = hyp(dx, dz) || .01; if (d < .75) { const k = (.75 - d) / 2 / d; if (this.mine(a)) { a.x -= dx * k; a.z -= dz * k; } if (this.mine(b)) { b.x += dx * k; b.z += dz * k; } } }
  }
  /* ---------- playing the ball ---------- */
  tryHits(b, dt) {
    const f = this.f, S = this.S; if (f.dead) return;
    for (const p of this.pl) {
      if (!this.mine(p) || p.cool > 0) continue; const i = this.me.indexOf(p), human = i >= 0 && !this.bot(p), g = f.pl;
      if (S.block && S.block(this, p, human ? this.pads[i].want() : null, f, b)) { if (human) this.pads[i].clear(); return; }
      if (p.side !== f.to || f.s === p.slot) continue; const d = hyp(b[0] - p.x, b[2] - p.z);
      if (human) { const w = this.pads[i].want(); if (!w) continue; const k = S.reach(this, p, w.id, d, b, f, w.age); if (k) { let q = w.age < .3 ? 1 : .68; if (d > S.near) q -= .22; if (w.age < .3 && d <= S.near) { this.good = (this.good || 0) + 1; this.pop(i, 'PERFECT'); } this.pads[i].clear(); this.hit(p, k, w.ax, w.ay, q, b); return; } }
      else if (g && g.p === p && !g.miss && !g.leave) { const k = S.reach(this, p, g.k, d, b, f, 0); if (k && f.t / f.D >= g.u - .03) { const a = S.brain(this, p, k, b, f); this.hit(p, a.k, a.ax, a.ay, a.q, b); return; } }
    }
  }
  // start the swing a moment before contact so the arm meets the ball
  windUp(f) {
    const g = f.pl; if (!g || f.dead) return; const p = g.p; if (p.pre || !this.mine(p)) return; const left = g.u * f.D - f.t, i = this.me.indexOf(p), hu = i >= 0 && !this.bot(p), w = hu ? this.pads[i].arm : 1; if (!w || g.miss || g.leave || Math.hypot(g.x - p.x, g.z - p.z) > 1.4) return;
    const k = hu ? w.id : g.k, a = this.S.wind(k, g.y, this, f), lead = a === 'spike' ? .32 : .17; if (left < lead && left > -.05) { p.pre = 1; start(p.g, a); if (this.S.leap && this.S.leap(k, g.y)) p.jt = Math.max(0, .37 - Math.max(0, left)); }
  }
  judge() { // the ball is down
    const f = this.f, S = this.S, h = this.pl[f.s].team, x = Math.abs(f.q[0]), z = Math.abs(f.q[1]), ok = x <= S.W(this, f) + S.br && z <= S.L + S.br && !f.bad, own = f.q[1] * this.pl[f.s].side > 0;
    if (f.k === 'net') return ['net', 1 - h]; if (!ok) return ['out', 1 - h]; return [own ? 'net' : 'in', own ? 1 - h : h];
  }
  serving(dt) {
    const p = this.pl[this.srv], i = this.me.indexOf(p); this.sw = (this.sw || 0) + dt; if (!this.mine(p)) { if (!this.up(p) && this.sw > 2.5) { const l = this.team(p.side).filter(q => this.up(q)); if (l.length && this.captain(p.side) === this.net.id) { this.sw = 0; this.say({ e: 'sv', a: l[0].slot, srv: l[0].slot }); } return; } if (this.sw > 20 && this.net && this.captain(-p.side) === this.net.id) { this.sw = 0; this.point('late', 1 - p.team); } return; } const near = hyp(p.x - p.home[0], p.z - p.home[1]) < .4, b = this.hand(p);
    if (i >= 0 && !this.bot(p)) { this.pads[i].glow('hit'); const w = this.pads[i].want(); if (w && near && this.sw > .25) { this.pads[i].clear(); this.hit(p, 'serve:' + w.id, w.ax, w.ay, w.age < .3 ? 1 : .8, b); } else if (this.sw > 14) this.hit(p, 'serve:hit', 0, 0, .8, b); }
    else if (near && this.sw > 1.1 + (p.slot % 3) * .2) { const a = this.S.brain(this, p, 'serve', b, null); this.hit(p, a.k, a.ax, a.ay, a.q, b); }
  }
  hand(p) { return [p.x + p.side * .32, this.S.sh, p.z - p.side * .42]; }
  /* ---------- frame ---------- */
  tick(dt) {
    dt = Math.min(dt, .1); this.t += dt; const n = Math.max(1, Math.ceil(dt / .02)); for (let i = 0; i < n; i++) this.step(dt / n); this.draw(dt); this.talk(dt);
  }
  step(dt) {
    const aw = this.away(); if (aw && !(this.phase === 'dead' && this.end)) return this.hold(aw, dt); this.aw = 0; this.move(dt); const f = this.f;
    if (this.phase === 'intro') { if ((this.pt -= dt) <= 0) this.serveUp(); }
    else if (this.phase === 'serve') this.serving(dt);
    else if (this.phase === 'fly') {
      f.t += dt / f.S; const u = f.t / f.D, b = this.at(f, Math.min(1, u)); this.b = b;
      if (f.cross && !f.over && u >= f.cross.u) f.over = 1; this.windUp(f); this.tryHits(b, dt); if (this.f !== f || this.phase !== 'fly') return;
      if (u >= 1 && !f.dead) { if (!f.down) { f.down = 1; this.c.sfx(this.S.land); this.S.dust(this, f.q); } f.d += dt; const cap = this.captain(f.to), mineC = !this.net || cap === this.net.id, far = this.net && this.team(f.to).some(p => this.up(p) && p.id !== this.net.id); if (mineC ? f.d > (far ? .45 : .02) : f.d > 3.2 + .8 * (this.pl.findIndex(p => p.id === this.net.id))) { const [w, t] = this.judge(); this.point(w, t); } }
    } else if (this.phase === 'dead') { if ((this.pt -= dt) <= 0) { if (this.end) { this.phase = 'over'; this.pt = 4.2; this.c.sfx('win'); this.c.say(this.teamName(this.won) + (this.per[this.won] > 1 ? ' win!' : ' wins!'), 3, true); this.crowd && this.crowd.cheer(3); } else this.serveUp(); } }
    else if (this.phase === 'over' && !this.done && (this.pt -= dt) <= 0) { this.done = 1; this.c.finish(this.results()); }
  }
  serveUp() { this.phase = 'serve'; this.sw = 0; this.f = null; this.form(); for (const p of this.pads) { p.clear(); p.glow(''); } const i = this.me.findIndex(p => p.slot === this.srv); if (i >= 0) this.pop(i, 'YOUR SERVE', 1.4); const [a, b] = this.sc, to = this.o.to, m = Math.max(a, b); if (m >= to - 1 && a !== b && Math.max(...this.gm.map((g, k) => g + (k === (a > b ? 0 : 1) ? 1 : 0))) >= this.need) this.c.say('Match point', 1.1); this.board(); }
  teamName(t) { const l = this.pl.filter(p => p.team === t), h = l.filter(p => p.human); return this.me.length === 1 && this.me[0].team === t && l.length > 1 ? 'Your team' : l.length === 1 ? l[0].name : h.length ? 'Team ' + h[0].name : 'Team ' + l[0].name; }
  results() {
    const w = this.won, me = this.me[0], win = me ? me.team === w : false, sc = this.fin || this.sc; const rows = [...this.pl].sort((a, b) => (a.team === w ? 0 : 1) - (b.team === w ? 0 : 1) || a.slot - b.slot).map(p => ({ name: p.name + (this.net && p.id === this.net.id ? ' (you)' : ''), val: p.team === w ? 'Winner' : '', skin: p.skin, top: p.team === w }));
    return { won: win, tie: false, title: this.teamName(w) + (this.per[w] > 1 ? ' win!' : ' wins!'), stat: (a => a[w] + ' - ' + a[1 - w])(this.o.best > 1 ? this.gm : sc), info: this.o.best > 1 ? 'Games won' : 'Final score', rows, coins: me ? (win ? 60 : 20) + sc[me.team] * 2 : 0, winners: this.pl.filter(p => p.team === w && p.human).map(p => p.id) };
  }
  talk(dt) {
    if (!this.net) return; if ((this.sent -= dt) <= 0) { this.sent = .13; const l = this.pl.filter(p => this.mine(p)).map(p => { const jb = p.bl && !p.bs ? 1 : 0; p.bs = p.bl; return [p.slot, Math.round(p.x * 100), Math.round(p.z * 100), jb]; }); const o = { l }; if ((this.pk = (this.pk || 0) + 1) % 12 === 0) o.i = Math.round(performance.now()); if (l.length) this.net.send(o); }
    if (this.own && (this.rs += dt) > .8) { this.rs = 0; this.net.send({ e: this.ev, g: this.f && this.phase === 'fly' ? R2(Math.min(this.f.t, this.f.D)) : 0 }); } // repeat the latest event in case it got lost
  }
  /* ---------- picture ---------- */
  resize() {
    const w = innerWidth, h = innerHeight, tall = h > w, two = this.views.length > 1; this.views.forEach((v, i) => { v.r = !two ? [0, 0, w, h] : tall ? [0, i ? h / 2 : 0, w, h / 2] : [i ? w / 2 : 0, 0, w / 2, h]; v.roll = two && tall && i === 1; const a = v.r[2] / v.r[3]; v.cam.aspect = a; this.S.view(this, v, a); });
    for (const [i, p] of this.pads.entries()) { const v = this.views[i], [x, y, vw, vh] = v.r; Object.assign(p.el.style, { left: x + 'px', top: h - y - vh + 'px', width: vw + 'px', height: vh + 'px' }); p.rot = v.roll; p.el.classList.toggle('rot', v.roll); p.el.classList.toggle('small', two); }
  }
  // place a camera so the whole court fits between the two screen heights
  fit(v, fov, pitch, lo, hi, pts) {
    const c = v.cam, s = v.side; c.fov = fov; c.updateProjectionMatrix(); const q = new T.Vector3(); let best = null; for (let d = 7; d < 70; d *= 1.03) { let a = -14, b = 14, ok = false; for (let k = 0; k < 16; k++) { const m = (a + b) / 2; this.put(c, s, d, pitch, m); let y0 = 9; for (const p of pts) { q.set(p[0], p[1], p[2] * s).project(c); y0 = Math.min(y0, q.y); } if (y0 < lo) a = m; else b = m; } this.put(c, s, d, pitch, b); let x = 0, y1 = -9; for (const p of pts) { q.set(p[0], p[1], p[2] * s).project(c); x = Math.max(x, Math.abs(q.x)); y1 = Math.max(y1, q.y); } ok = x < .97 && y1 < hi; if (ok) { best = [d, b]; break; } } best = best || [40, 0]; v.d = best[0]; v.zc = best[1]; v.pitch = pitch; this.put(c, s, v.d, pitch, v.zc);
  }
  put(c, s, d, pitch, zc, x = 0) { c.position.set(x, Math.sin(pitch) * d, s * (zc + Math.cos(pitch) * d)); c.lookAt(x, 0, s * zc); c.updateMatrixWorld(); }
  draw(dt) {
    const S = this.S, f = this.f, B = this.ball, r = this.c.r; let b; const fly = this.phase === 'fly' || ((this.phase === 'dead' || this.phase === 'over') && f);
    if (fly) { if (f.t >= f.D && (f.after = (f.after || 0) + dt) < 9) b = S.rest(this, f, f.after); else b = this.at(f, Math.min(1, f.t / f.D)); if (f.bl && f.t < .16) { const k = 1 - f.t / .16; b = [b[0] + f.bl[0] * k, b[1] + f.bl[1] * k, b[2] + f.bl[2] * k]; } } else { const p = this.pl[this.srv]; b = this.hand(p); }
    B.position.set(b[0], Math.max(S.br, b[1]), b[2]); S.spin(this, B, f, dt); this.shade.position.set(b[0], .02, b[2]); this.shade.scale.setScalar(1 + b[1] * .12); this.shade.material.opacity = .45 / (1 + b[1] * .22);
    this.trail.w = S.br * (f && (f.k === 'smash' || f.k === 'spike') ? 1.9 : 1); this.trail.tick(b[0], Math.max(S.br, b[1]), b[2], this.views[0].cam, this.phase === 'fly' && f.t < f.D);
    // landing ring: green when it is yours
    const g = f && f.pl, on = this.phase === 'fly' && !f.dead && f.t < f.D && f.k !== 'net'; this.ringA.visible = this.ringB.visible = on; if (on) { const hu = this.me.includes(g && g.p), left = 1 - f.t / f.D, x = hu ? g.x : f.q[0], z = hu ? g.z : f.q[1]; const c = hu ? '#6dff7a' : S.col[f.to > 0 ? 0 : 1]; for (const m of [this.ringA, this.ringB]) { m.position.x = x; m.position.z = z; m.material.color.set(c); } this.ringA.scale.setScalar(1); this.ringB.scale.setScalar(1 + left * 2.1); this.ringB.material.opacity = .55; }
    this.me.forEach((p, i) => this.phase === 'fly' && this.pads[i].glow(g && g.p === p && !f.dead ? S.hint(this, p, g, f) : ''));
    const lead = this.phase === 'over'; for (const p of this.pl) { const G = p.g; G.visible = lead || !p.human || this.up(p); G.position.set(p.x, p.y, p.z); const look = b, ang = Math.atan2(-(look[0] - p.x), -(look[2] - p.z)), base = p.side > 0 ? 0 : PI; let face = base; if (!lead && this.phase !== 'dead') { let d = ang - base; while (d > PI) d -= PI * 2; while (d < -PI) d += PI * 2; face = base + clamp(d, -.9, .9); } if (lead) face = p.team === this.won ? base + PI : base; animate(G, this.t + p.slot, { run: p.run, face, air: p.y, base: p.y, ready: this.phase === 'fly' || this.phase === 'serve', up: S.volley && Math.abs(p.z) < 1.5, win: (lead || (this.phase === 'dead' && this.pt < 1.5)) && p.team === this.won, lose: lead && p.team !== this.won }, dt); }
    if (this.crowd) this.crowd.tick(this.t, dt); if (S.anim) S.anim(this, dt); if (lead) this.bits.confetti(9, 6, 9); this.bits.tick(dt);
    for (const v of this.views) { const p = v.p; v.mark.position.set(p.x, p.y + 2.35 + Math.sin(this.t * 5) * .07, p.z); v.mark.rotation.y = this.t * 2; const c = v.cam; if (lead) { const w = this.pl.filter(q => q.team === this.won), wx = w.reduce((a, q) => a + q.x, 0) / w.length, wz = w.reduce((a, q) => a + q.z, 0) / w.length, k = Math.min(1, dt * 2.6), s = w[0].side, D = 4.2 + w.length * (c.aspect < 1 ? 1.5 : .7) + (c.aspect < 1 ? .8 : 0); v.lx = v.lx === undefined ? 0 : v.lx + (wx - v.lx) * k; c.position.x += (wx + 1.2 - c.position.x) * k; c.position.y += (1.9 - c.position.y) * k; c.position.z += (wz + s * D - c.position.z) * k; v.lz = v.lz === undefined ? v.zc * s : v.lz + (wz - v.lz) * k; c.lookAt(v.lx, 1.15, v.lz); } else { v.sx += (clamp((b[0] * .3 + p.x * .2) * S.follow, -2.4, 2.4) - v.sx) * Math.min(1, dt * 3); this.put(c, v.side, v.d, v.pitch, v.zc, v.sx); if (this.kick > 0) c.position.y += Math.sin(this.t * 90) * this.kick * .06; } if (v.roll) c.rotateZ(PI); c.updateMatrixWorld(); }
    this.kick = Math.max(0, (this.kick || 0) - dt * 3); r.shadowMap.enabled = true; const W = innerWidth, H = innerHeight; if (this.views.length > 1) { r.setScissorTest(true); for (const v of this.views) { r.setViewport(...v.r); r.setScissor(...v.r); r.render(this.scene, v.cam); } r.setScissorTest(false); r.setViewport(0, 0, W, H); } else r.render(this.scene, this.views[0].cam); this.tags();
  }
  /* ---------- labels ---------- */
  hud() {
    const S = this.S, R = this.c.root; R.innerHTML = '<div class="sb ' + S.id + '" id="gsb"></div><div class="tg" id="gtg"></div>' + (this.me.length > 1 ? '<div class="cut"></div>' : ''); this.pads = this.me.map((p, i) => new Pad(R, { buttons: S.buttons, rot: false, keys: i ? KEY2(S.keys2) : KEY1({ a: S.keys1, solo: this.me.length < 2 }), onPress: () => this.c.sfx('tap') })); this.pops = this.me.map((p, i) => { const d = document.createElement('div'); d.className = 'pop'; this.pads[i].el.append(d); return d; }); this.tg = R.querySelector('#gtg'); this.nm = this.pl.map(p => { const e = document.createElement('b'); e.textContent = p.name; e.className = 't' + p.team; e.hidden = !p.human || this.me.length > 1; this.tg.append(e); return e; }); this.board();
  }
  pop(i, t, s = .7) { const e = this.pops[i]; if (!e) return; e.textContent = t; e.classList.remove('go'); void e.offsetWidth; e.style.animationDuration = s + 's'; e.classList.add('go'); }
  tags() { const c = this.views[0].cam, v = new T.Vector3(); this.pl.forEach((p, i) => { const e = this.nm[i]; if (e.hidden) return; e.style.opacity = p.g.visible ? 1 : 0; v.set(p.x, p.y + 2.15, p.z).project(c); e.style.transform = 'translate(' + (v.x + 1) / 2 * innerWidth + 'px,' + (1 - v.y) / 2 * innerHeight + 'px) translate(-50%,-100%)'; }); }
  board() {
    const e = this.c.root.querySelector('#gsb'); if (!e) return; if (this.phase === 'dead' && this.end) this.fin = this.sc; const s = this.pl[this.srv].team, esc = t => String(t).replace(/[<>&]/g, ''), n = t => { const l = this.pl.filter(p => p.team === t); return esc(l.length > 2 ? this.teamName(t) : l.map(p => p.name).join(' / ')); };
    e.innerHTML = this.S.volley ? '<div class="vb"><b class="h">' + n(0) + '</b><span><i>' + this.sc[0] + '</i> – <i>' + this.sc[1] + '</i></span><b class="a">' + n(1) + '</b></div><small>' + (s ? 'serve ▸' : '◂ serve') + ' · first to ' + this.o.to + '</small>' : '<table>' + [0, 1].map(t => '<tr class="c' + t + '"><td>' + (s === t ? '<u></u>' : '') + '</td><th>' + n(t) + '</th>' + (this.o.best > 1 ? '<td class="g">' + this.gm[t] + '</td>' : '') + '<td class="p">' + this.sc[t] + '</td></tr>').join('') + '</table><small>First to ' + this.o.to + (this.o.best > 1 ? ' · best of 3' : '') + '</small>';
  }
  dispose() { for (const p of this.pads) p.off(); disposeScene(this.scene); this.c.root.innerHTML = ''; }
}
