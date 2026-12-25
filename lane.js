// Engine for games where everybody plays their own copy at the same time and the scores race each other: Buah, Terbang,
// Lapis, Hoop, Panah, Pancing, Ketuk. The seed is shared, so every phone gets the same fruit, gates, wind and fish.
// Friends who drop out keep the score they had. Computer rivals only appear when somebody plays alone.
import { T, Bits, actor, animate, disposeScene, clamp, mix, SKINS } from './play.js';
import { Wire, seeded } from './wire.js';
export { seeded, clamp, mix };
export const COL = ['#ff5a5a', '#3f9bff', '#3fcf6a', '#ffb52e', '#a868ff', '#ff7ac8', '#2fd0c8', '#f2e24a', '#b0784a', '#ffffff', '#7a88ff', '#a8e04a'];
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export class Lane {
  // S: { title, time (seconds, 0 = until out), unit, low (fewest wins), tail, area }
  constructor(ctx, S) {
    this.c = ctx; this.S = S; this.o = ctx.opts; this.lv = ctx.opts.lv ?? 1; this.net = ctx.net; this.t = 0; this.clock = -(S.cd || 3.4); this.R = seeded(ctx.seed); this.len = S.time || 0; this.ptr = new Map();
    this.pl = ctx.players.map((p, i) => ({ ...p, i, g: null, sc: 0, dn: 0, aw: 0 })); this.me = this.pl.filter(p => p.local !== undefined); this.p = this.me[0] || null;
    this.cam = new T.PerspectiveCamera(50, 1, .1, 300); this.scene = this.build(); this.bits = new Bits(this.scene, 260); this.w = new Wire(ctx.net, this.pl, (m, a, own, id) => this.event(m, a, own, id), (p, r) => this.row(p, r)); this.w.keep = 6000; this.w.onck = (v, id) => { if (id === this.w.captain() && !this.fin && Math.abs(v + .09 - this.clock) > .5) this.clock = v + .09; };
    this.hud(); this.resize(); ctx.say(S.title, 1.5, true);
  }
  get play() { return this.clock >= 0 && !this.fin && (!this.p || !this.p.dn); }
  // the player's character, made only when a game shows it
  who(p) { return p.g || (p.g = actor(p.skin)); }
  /* ---------- for the games ---------- */
  build() { return new T.Scene(); } step() {} press() {} drag() {} lift() {} key() {} extra() { return []; } rowx() {} ev() {} drawx() {} hudx() {} begin() {} bot() {} hudOf() {}
  /* ---------- messages ---------- */
  event(m, age, own, id) { const p = this.pl[m.i]; if (m.e === 'f') { if (p && !p.dn) { p.sc = +m.s || 0; p.dn = 1; p.dat = this.clock; this.board(); if (p !== this.p && this.pl.length > 1) this.gone(p); } } else if (m.e === 'end') { if (!this.fin && Array.isArray(m.s)) this.stop(m.s); } else this.ev(m, p, age, own); }
  gone() {}
  row(p, r) { if (!p.dn) { const s = r[1] / 10; if (s !== p.sc) { p.sc = s; this.dirty = 1; } } this.rowx(p, r.slice(2)); }
  add(n) { const p = this.p; if (!p || p.dn) return; p.sc = Math.max(this.S.neg ? -999 : 0, Math.round((p.sc + n) * 10) / 10); this.dirty = 1; }
  // my own game is over
  done(p = this.p) { if (p && !p.dn) this.w.say({ e: 'f', i: p.i, s: p.sc }); }
  stop(s) { this.fin = 1; this.ft = this.t; this.fs = s; this.pl.forEach((p, i) => { p.sc = +s[i] || 0; p.dn = 1; }); this.board(); const W = this.wins(); if (this.pl.length > 1) this.c.say(W.length > 1 ? 'It is a tie!' : W[0].name + ' wins!', 2.6, true); this.c.sfx('win'); this.ended && this.ended(); }
  /* ---------- frame ---------- */
  tick(dt, real) {
    real = Math.min(real || dt, 2); const c0 = this.clock; this.t += dt; this.clock += real; const st = Math.min(dt, .1);
    if (this.net && this.w.lead() && (this.ckt = (this.ckt || 0) - real) <= 0) { this.ckt = 1; this.net.send({ ck: Math.round(this.clock * 100) / 100 }); }
    if (c0 < 0) { const n = Math.ceil(-this.clock); if (n !== this.cn && n > 0 && n < 4) { this.c.sfx('tick'); this.c.say(String(n), .8, true); } this.cn = n; if (this.clock >= 0) { this.c.sfx('go'); this.c.say('GO!', .6, true); this.begin(); } }
    if (this.clock >= 0 && !this.fin) {
      if (this.p && !this.p.dn) { const n = Math.max(1, Math.ceil(st / .0167)); for (let i = 0; i < n && !this.p.dn; i++) this.step(st / n, this.p); } if (!this.net) for (const p of this.pl) if (!p.human && !p.dn) this.bot(p, st);
      if (this.len) { const L = this.len - this.clock; this.timer(L); if (L <= 0) for (const p of this.pl) if (!p.dn && (this.w.mine(p) || !p.human)) { if (p === this.p) this.timeup && this.timeup(); this.done(p); } }
      for (const p of this.pl) { if (this.w.up(p) || !p.human) p.aw = 0; else p.aw += real; } if (this.w.lead() && !this.se && this.pl.every(p => p.dn || (p.human && p.aw > (this.net && this.net.gone(p.id) ? .5 : 9)) || (this.len && this.clock > this.len + 5))) { this.se = 1; this.w.say({ e: 'end', s: this.pl.map(p => p.dn ? p.sc : this.late(p)) }); }
    }
    this.w.tick(dt, () => this.pl.filter(p => p === this.p && this.w.mine(p)).map(p => [p.i, Math.round(p.sc * 10), ...this.extra(p)]), this.S.gap || .15); if (this.fin && this.t - this.ft > (this.S.tail || 3) && !this.sent) { this.sent = 1; this.c.finish(this.results()); }
    if (this.dirty && (this.bt = (this.bt || 0) - dt) <= 0) { this.dirty = 0; this.bt = .12; this.board(); } this.draw(dt);
  }
  // rivals: points per second, a little uneven
  drip(p, dt, rate, min = 1, max = 1) { p.nx = (p.nx ?? Math.random()) - dt * rate / ((min + max) / 2) * (.75 + (p.i * 7 % 5) * .11); if (p.nx <= 0) { p.nx += 1; p.sc += Math.round(min + Math.random() * (max - min)); this.dirty = 1; } }
  draw(dt) { this.bits.tick(dt); if (this.scene.userData.tick) this.scene.userData.tick(this.t, dt); this.drawx(dt); if (this.kick > 0) { this.kick = Math.max(0, this.kick - dt * 3); this.cam.position.y += Math.sin(this.t * 80) * this.kick * .06; } this.hudx(dt); if (this.c.r) { this.c.r.shadowMap.enabled = true; this.c.r.render(this.scene, this.cam); } this.watch(); }
  watch() { const L = this.pl.filter(p => !p.dn && p.human), on = !this.fin && this.p && this.p.dn && this.pl.length > 1 && L.length; const s = on ? 'Waiting for ' + L.map(p => p.name).slice(0, 3).join(', ') : ''; if (s !== this.ws) { this.ws = s; this.el.w.textContent = s; this.el.w.hidden = !s; } }
  /* ---------- screen ---------- */
  hud() {
    const R = this.c.root; R.innerHTML = '<div class="lay"></div><div class="pts"></div><div class="ptm"></div><div class="lsc"></div><div class="lwt" hidden></div><div class="tg"></div><div class="lx"></div>'; const $ = s => R.querySelector(s); this.el = { lay: $('.lay'), s: $('.pts'), t: $('.ptm'), sc: $('.lsc'), w: $('.lwt'), g: $('.tg'), x: $('.lx') }; const L = this.el.lay, at = e => ({ id: e.pointerId, x: e.clientX, y: e.clientY, u: e.clientX / innerWidth * 2 - 1, v: 1 - e.clientY / innerHeight * 2, t: performance.now() });
    L.onpointerdown = e => { e.preventDefault(); try { L.setPointerCapture(e.pointerId); } catch (x) {} const q = at(e); q.s = { ...q }; q.l = q; this.ptr.set(e.pointerId, q); if (this.play) this.press(q); }; L.onpointermove = e => { const o = this.ptr.get(e.pointerId); if (!o) return; const q = at(e); q.s = o.s; q.l = { x: o.x, y: o.y, u: o.u, v: o.v, t: o.t }; this.ptr.set(e.pointerId, q); if (this.play) this.drag(q, q.l); }; L.onpointerup = L.onpointercancel = e => { const o = this.ptr.get(e.pointerId); if (!o) return; this.ptr.delete(e.pointerId); const q = at(e); q.s = o.s; q.l = o; if (this.play) this.lift(q); };
    this.kd = e => { if (e.target.tagName === 'INPUT') return; if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter'].includes(e.code)) e.preventDefault(); if (this.play) this.key(e.code, !e.repeat, 1); }; this.ku = e => { if (this.play) this.key(e.code, false, 0); }; addEventListener('keydown', this.kd); addEventListener('keyup', this.ku);
    this.tags = this.pl.map((p, i) => { const b = document.createElement('b'); b.textContent = p.name; b.style.background = COL[i % 12]; b.style.display = 'none'; this.el.g.append(b); return b; }); this.hudOf(this.el.x); this.board();
  }
  tag(i, x, y, z) { const b = this.tags[i]; if (x === null) { b.style.display = 'none'; return; } const q = new T.Vector3(x, y, z).project(this.cam), on = q.z < 1 && Math.abs(q.x) < 1.05 && Math.abs(q.y) < 1.05; b.style.display = on ? '' : 'none'; if (on) b.style.transform = 'translate(' + (q.x + 1) / 2 * innerWidth + 'px,' + (1 - q.y) / 2 * innerHeight + 'px) translate(-50%,-100%)'; }
  // floating words such as +3 at a place in the scene
  pop(text, x, y, z, c = '#ffcf3a') { const q = new T.Vector3(x, y, z).project(this.cam), b = document.createElement('em'); b.className = 'fly'; b.textContent = text; b.style.color = c; b.style.left = (q.x + 1) / 2 * innerWidth + 'px'; b.style.top = (1 - q.y) / 2 * innerHeight + 'px'; this.el.x.append(b); const F = this.el.x.querySelectorAll('.fly'); if (F.length > 7) F[0].remove(); setTimeout(() => b.remove(), 900); }
  // the point under a finger on the plane z = d
  onZ(u, v, d) { const r = new T.Vector3(u, v, .5).unproject(this.cam).sub(this.cam.position), k = (d - this.cam.position.z) / r.z; return r.multiplyScalar(k).add(this.cam.position); }
  onY(u, v, d) { const r = new T.Vector3(u, v, .5).unproject(this.cam).sub(this.cam.position), k = (d - this.cam.position.y) / r.y; return r.multiplyScalar(k).add(this.cam.position); }
  txt(p) { return String(p.sc); } full(p) { return p.sc + (this.S.unit || ' points'); } late(p) { return p.sc; } // late: the score of somebody who never came back
  list() { return [...this.pl].sort((a, b) => (this.S.low ? a.sc - b.sc : b.sc - a.sc) || a.i - b.i); }
  wins() { const L = this.list(); return L.filter(p => p.sc === L[0].sc); }
  board() { this.el.s.innerHTML = this.pl.length < 2 ? '' : this.list().slice(0, innerHeight < 480 ? 6 : 8).map(p => '<i class="' + (p === this.p ? 'me' : '') + (p.dn && !this.fin ? ' dn' : '') + '"><u style="background:' + COL[p.i % 12] + '"></u>' + esc(p.name.slice(0, 9)) + '<b>' + this.txt(p) + '</b></i>').join(''); const p = this.p, s = p ? this.txt(p) : ''; if (this.el.sc.textContent !== s) { this.el.sc.textContent = s; this.el.sc.classList.remove('go'); void this.el.sc.offsetWidth; this.el.sc.classList.add('go'); } }
  timer(s) { s = Math.max(0, Math.ceil(s)); if (s === this.lt) return; this.lt = s; this.el.t.textContent = s > 60 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : s; this.el.t.classList.toggle('lo', s <= 10); if (s <= 5 && s > 0) this.c.sfx('tick2'); }
  resize() { this.cam.aspect = innerWidth / innerHeight; this.tall = this.cam.aspect < .9; this.cam.updateProjectionMatrix(); this.sized && this.sized(); }
  results() { const L = this.list(), W = this.wins(), me = this.p, one = L.length < 2, won = !!me && W.includes(me) && !one, pos = me ? L.findIndex(p => p.sc === me.sc) + 1 : 0; return { won, title: one ? (this.S.nice || 'Well played!') : W.length > 1 ? 'It is a tie!' : won ? 'You win!' : W[0].name + ' wins!', stat: me ? this.full(me) : '#1', info: this.info ? this.info() : '', rows: L.map(p => ({ name: p.name + (this.net && p === me ? ' (you)' : ''), val: this.full(p), skin: p.skin, top: W.includes(p) })), coins: me ? clamp(Math.round((one ? 20 : [70, 50, 40, 30, 25, 20][pos - 1] || 15) + (this.S.low ? 0 : Math.min(40, me.sc / (this.S.par || 10)))), 5, 110) : 0, high: me ? me.sc : 0, winners: one ? [] : W.filter(p => p.human).map(p => p.id) }; }
  dispose() { removeEventListener('keydown', this.kd); removeEventListener('keyup', this.ku); disposeScene(this.scene); this.c.root.innerHTML = ''; }
}
export { T, animate, SKINS };
