// Small helper for online games where every phone moves its own player: who looks after whom, and events that survive lost messages.
// Friends who drop out are not replaced: the first active person only reports that they are out.
export class Wire {
  constructor(net, pl, onEvent, onRow) { this.net = net; this.pl = pl; this.q = []; this.seq = 0; this.seen = new Set(); this.ev = onEvent; this.row = onRow; this.w = 0; if (net) net.on = (id, m) => this.recv(id, m); }
  up(p) { return !!p.human && (!this.net || p.id === this.net.id || this.net.alive(p.id)); }
  bot(p) { return !p.human || !!p.auto; }
  // p.bk: just back after being away, so let somebody who saw everything lead for a few seconds
  captain() { const n = performance.now(), h = this.pl.find(p => this.up(p) && !(p.bk > n)) || this.pl.find(p => this.up(p)); return h && h.id; }
  mine(p) { return !this.net || (this.up(p) ? p.id === this.net.id : this.captain() === this.net.id); }
  lead() { return !this.net || this.captain() === this.net.id; }
  // tell everyone, including ourselves
  say(m) { if (this.net) { this.q.push([++this.seq, m, performance.now()]); if (this.q.length > 24) this.q.shift(); this.now = 1; } this.ev(m, 0, true); }
  // rows: what we send about the players we move
  tick(dt, rows, gap = .11) { if (!this.net) return; this.w -= dt; if (this.w > 0 && !this.now) return; this.w = gap; this.now = 0; const t = performance.now(); this.q = this.q.filter(e => t - e[2] < (this.keep || 2600)); const l = rows(), o = {}; if (l && l.length) o.l = l; if (this.tx) { const x = this.tx(); if (x) o.x = x; } if (this.q.length) o.v = this.q.map(e => [e[0], e[1], Math.round(t - e[2])]); if (o.v && o.v.length > 6) { let n = JSON.stringify(o).length; while (n > 1150 && o.v.length > 4) n -= JSON.stringify(o.v.shift()).length + 1; } if (o.l || o.v || o.x) this.net.send(o); }
  recv(id, m) {
    if (Number.isFinite(m.ck) && this.onck) this.onck(m.ck, id);
    if (Array.isArray(m.x) && this.rx && m.x.every(Number.isFinite)) this.rx(m.x, id);
    if (Array.isArray(m.v)) for (const e of m.v.slice(0, 30)) { if (!Array.isArray(e) || !Number.isInteger(e[0]) || !e[1] || typeof e[1] !== 'object') continue; const k = id + ':' + e[0]; if (this.seen.has(k)) continue; this.seen.add(k); this.ev(e[1], Math.min(3, Math.max(0, +e[2] / 1000 || 0)), false, id); }
    if (Array.isArray(m.l)) for (const r of m.l.slice(0, 12)) if (Array.isArray(r) && r.every(Number.isFinite)) { const p = this.pl[r[0]]; if (p && !this.mine(p)) this.row(p, r); }
  }
}
// the same random numbers on every phone
export const seeded = s => { s >>>= 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
