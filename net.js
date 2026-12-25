// Tiny MQTT-over-WebSocket client + room logic. No library, no account needed.
export const BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const enc = new TextEncoder(), dec = new TextDecoder();
export const MAX_PLAYERS = 12;

function packet(type, body) {
  const len = []; let n = body.length;
  do { let b = n % 128; n = n >> 7; if (n) b |= 128; len.push(b); } while (n);
  return new Uint8Array([type, ...len, ...body]);
}
const str = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };

export class Mqtt {
  constructor(url) { this.url = url; this.buf = new Uint8Array(0); }
  open(topic, onMsg, onClose) {
    return new Promise((ok, fail) => {
      let done = false;
      const bad = () => { if (!done) { done = true; clearTimeout(t); this.close(); fail(new Error('connect')); } };
      const t = setTimeout(bad, 11000);
      let ws;
      try { ws = this.ws = new WebSocket(this.url, 'mqtt'); } catch (e) { return bad(); }
      ws.binaryType = 'arraybuffer';
      ws.onopen = () => ws.send(packet(0x10, [...str('MQTT'), 4, 2, 0, 30, ...str('kd' + Math.random().toString(36).slice(2, 14))]));
      ws.onerror = bad;
      ws.onclose = () => { clearInterval(this.ping); if (!done) bad(); else if (!this.closed) onClose(); };
      ws.onmessage = e => {
        const a = new Uint8Array(e.data), j = new Uint8Array(this.buf.length + a.length);
        j.set(this.buf); j.set(a, this.buf.length); this.buf = j;
        for (;;) {
          let i = 1, mul = 1, len = 0, b;
          do { if (i >= this.buf.length) return; b = this.buf[i++]; len += (b & 127) * mul; mul *= 128; } while (b & 128);
          if (this.buf.length < i + len) return;
          const type = this.buf[0] >> 4, body = this.buf.slice(i, i + len);
          this.buf = this.buf.slice(i + len);
          if (type === 2) { if (body[1]) return bad(); ws.send(packet(0x82, [0, 1, ...[].concat(topic).flatMap(t => [...str(t), 0])])); }
          else if (type === 9) {
            if (done) continue;
            done = true; clearTimeout(t);
            this.ping = setInterval(() => ws.readyState === 1 && ws.send(new Uint8Array([0xc0, 0])), 20000);
            ok();
          } else if (type === 3) {
            const tl = body[0] << 8 | body[1];
            onMsg(dec.decode(body.slice(2, 2 + tl)), dec.decode(body.slice(2 + tl)));
          }
        }
      };
    });
  }
  send(topic, text, stay) { if (this.ws && this.ws.readyState === 1) this.ws.send(packet(stay ? 0x31 : 0x30, [...str(topic), ...enc.encode(text)])); }
  close() { this.closed = true; clearInterval(this.ping); try { this.ws && this.ws.close(); } catch (e) {} }
}

export const num = (v, lo, hi) => { v = +v; return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : lo; };
export const cleanCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
export const cleanName = s => String(s || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 12) || 'Player';

// Everyone in a room listens to every other player directly; the host only decides when a race starts.
export class Room {
  constructor({ name, skin, ride, brokers, board, game, opts, car, onChange, onStart, onLost }) {
    this.game = game | 0; this.opts = opts || []; // what the host has picked: every phone follows it
    this.board = board;
    this.brokers = brokers || BROKERS;
    this.id = Math.random().toString(36).slice(2, 10);
    this.me = { id: this.id, name: cleanName(name), skin, k: ride | 0, me: true, host: false, d: 0, lane: 0, y: 0, dead: true, racing: 0, team: 0, car: car ? 1 : 0, seen: 0 };
    this.players = new Map([[this.id, this.me]]);
    this.round = 0; this.cb = { onChange, onStart, onLost };
  }
  async create() {
    let code = ''; while (code.length < 5) code += ABC[Math.floor(Math.random() * ABC.length)];
    try { await this.connect(code); } catch (e) { throw new Error('Could not reach the game server. Check your internet and try again.'); }
    this.me.host = true; this.hello(); return code;
  }
  async join(code) {
    code = cleanCode(code);
    if (code.length !== 5 || ABC.indexOf(code[0]) < 0) throw new Error('A room code has 5 letters or numbers.');
    try { await this.connect(code); } catch (e) { if (this.left) return; throw new Error('Could not reach the game server. Check your internet and try again.'); }
    this.hello(true);
    // the free servers can take several seconds before a new phone hears the room, so keep asking
    for (let i = 1; i < 75 && this.players.size < 2 && !this.left; i++) { await new Promise(r => setTimeout(r, 200)); if (i % 5 === 0 && this.players.size < 2) this.hello(true); }
    if (this.players.size < 2) { this.leave(); throw new Error('No room found with that code. Ask your friend to keep the room open.'); }
    if (this.players.size > MAX_PLAYERS) { this.leave(); throw new Error('That room is full (' + MAX_PLAYERS + ' players).'); }
    return code;
  }
  // Every phone uses all the free servers at the same time and ignores the copies, so one server being down or split does not matter.
  // Ready as soon as the first one answers; the others are added when they connect.
  connect(code) {
    this.code = code; this.base = 'kancildash/v3/' + code + '/'; this.links = this.brokers.map(url => ({ url })); clearInterval(this.beat);
    this.beat = setInterval(() => { this.hello(); this.sweep(); }, 1500);
    return new Promise((ok, fail) => { let bad = 0; for (const l of this.links) this.link(l).then(up => { if (up) ok(); else if (++bad === this.links.length) { clearInterval(this.beat); fail(new Error('connect')); } }); });
  }
  get online() { return !!this.links && this.links.some(l => l.up); }
  async link(l) {
    const m = l.m = new Mqtt(l.url); l.tries = (l.tries || 0) + 1;
    try { await m.open(this.base + '+', (t, x) => this.recv(t, x), () => { l.up = false; l.tries = 0; if (!this.online) this.down = this.down || Date.now(); this.again(l, 700); }); } catch (e) { this.again(l, Math.min(20000, 3000 * l.tries)); return false; }
    if (this.left) { m.close(); return false; } l.up = true; l.tries = 0; this.down = 0; this.hello(this.players.size < 2 && !this.me.host); return true;
  }
  again(l, ms) { if (!this.left) setTimeout(() => { if (!this.left && !l.up) this.link(l); }, ms); }
  send(o) { if (!this.links) return; o._ = this.sq = (this.sq || 0) + 1; const t = JSON.stringify(o); for (const l of this.links) if (l.up) l.m.send(this.base + this.id, t); }
  // true the first time a message arrives; copies from the other servers and out-of-date positions are dropped
  fresh(id, o) {
    if (!Number.isInteger(o._)) return true; const S = this.heard || (this.heard = new Map()); let h = S.get(id); if (!h) S.set(id, h = { max: 0, set: new Set() }); if (h.set.has(o._) || o._ < h.max - 300) return false; h.set.add(o._); const old = o._ < h.max; h.max = Math.max(h.max, o._); if (h.set.size > 700) for (const v of h.set) if (v < h.max - 300) h.set.delete(v);
    return !(old && (o.t === 'p' || o.t === 'hi' || (o.t === 'g' && o.m && !o.m.e && !o.m.v && !o.m.st && !o.m.o)));
  }
  hello(ask) {
    const p = this.me, o = { t: 'hi', n: p.name, s: p.skin, k: p.k | 0, h: p.host ? 1 : 0, r: p.racing, d: +p.d.toFixed(1), x: p.dead ? 1 : 0, v: p.v || '', m: p.m ? 1 : 0, b: p.b || 0, e: p.team, u: p.car };
    if (p.host) { o.G = this.game; o.O = this.opts; }
    if (this.board) { o.i = this.board.id; o.B = this.board.me.d; o.P = this.board.me.p; o.W = this.board.me.w; o.g = this.board.me.g; }
    if (ask) o.q = 1;
    if (p.host && this.seed) { o.R = this.round; o.S = this.seed; o.A = Date.now() - this.startedAt; if (this.list && o.A < 4000) { o.L = this.list; o.G = this.live; o.O = this.lopts; } }
    this.send(o);
  }
  recv(topic, text) {
    const id = topic.slice(this.base.length);
    if (id === this.id || !/^[a-z0-9]{1,12}$/.test(id) || text.length > 1400 || this.left) return;
    let o; try { o = JSON.parse(text); } catch (e) { return; }
    if (!o || typeof o !== 'object' || !this.fresh(id, o)) return;
    let p = this.players.get(id);
    if (o.t === 'bye') { this.byes.add(id); if (p) { this.players.delete(id); this.elect(); this.cb.onChange(); } return; }
    if (!p) {
      if (o.t !== 'hi' || this.players.size > MAX_PLAYERS) return;
      p = { id, d: 0, lane: 0, y: 0, dead: true, racing: 0, name: 'Player', skin: 0, team: this.players.size % 2 };
      this.players.set(id, p);
    }
    p.seen = Date.now(); this.byes.delete(id);
    if (o.t === 'hi') {
      p.name = cleanName(o.n); p.skin = num(o.s, 0, 9999) | 0; p.k = num(o.k, 0, 9999) | 0; p.host = !!o.h;
      if (this.board && o.i) { p.pid = String(o.i); this.board.meet(p.pid, { n: p.name, s: p.skin, d: o.B, p: o.P, w: o.W, g: o.g }, true); }
      p.racing = num(o.r, 0, 1e6);
      p.v = String(o.v || '').replace(/[^a-z0-9]/g, '').slice(0, 8); p.m = !!o.m; p.b = num(o.b, 0, 3) | 0; p.team = o.e ? 1 : 0; p.car = o.u ? 1 : 0; if (p.host && !this.me.host) { this.game = num(o.G, 0, 99) | 0; this.opts = Array.isArray(o.O) ? o.O.slice(0, 8).map(v => num(v, 0, 9) | 0) : []; }
      if (o.x && p.racing === this.round) { p.dead = true; p.d = num(o.d, 0, 1e6); }
      if (o.q) this.hello();
      if (p.host && this.me.host && p.id < this.id) this.me.host = false;
      if (p.host && num(o.R, 0, 1e6) > this.round) {
        this.round = num(o.R, 0, 1e6);
        if (num(o.A, 0, 1e9) < 3500) this.begin(num(o.S, 1, 4294967295), o);
      }
      this.cb.onChange();
    } else if (o.t === 'go' && p.host) {
      if (num(o.R, 0, 1e6) > this.round) { this.round = num(o.R, 0, 1e6); this.begin(num(o.S, 1, 4294967295), o); }
    } else if (o.t === 'g') { if (o.r === this.round && this.onGame) this.onGame(id, o.m || {});
    } else if (o.t === 'p') {
      const nd = num(o.d, 0, 1e6); if (nd > p.d + .5) p.moved = Date.now(); p.d = nd; p.lane = num(o.l, -1, 1); p.y = num(o.y, 0, 9); p.f = num(o.f, 0, 255) | 0; p.at = performance.now();
      p.racing = num(o.r, 0, 1e6); p.dead = false;
    } else if (o.t === 'x') {
      p.d = num(o.d, 0, 1e6); p.racing = num(o.r, 0, 1e6); p.dead = true; this.cb.onChange();
    }
  }
  begin(seed, o = {}) {
    this.seed = seed; this.live = num(o.G, 0, 99) | 0; this.lopts = Array.isArray(o.O) ? o.O.slice(0, 8).map(v => num(v, 0, 9) | 0) : []; this.list = Array.isArray(o.L) ? o.L.slice(0, MAX_PLAYERS).filter(q => Array.isArray(q) && /^[a-z0-9]{1,12}$/.test(q[0])).map(q => [q[0], q[1] ? 1 : 0, num(q[2], 0, 9999) | 0]) : null;
    for (const p of this.players.values()) { p.d = 0; p.dead = !!this.live; p.at = 0; p.moved = Date.now(); p.y = 0; p.lane = 0; p.f = 0; }
    this.me.racing = this.round; this.inRace = new Set([...this.players.keys()]);
    this.cb.onStart(seed, this.live, this.lopts, this.list);
  }
  busy(b) { if (this.me.b === b) return; this.me.b = b; this.hello(); } // 1 = choosing a character, 2 = reading the results, 3 = playing
  dress(skin, ride) { this.me.skin = skin; this.me.k = ride | 0; this.hello(); }
  play(m) { this.send({ t: 'g', r: this.round, m }); }
  byes = new Set(); // people who pressed leave, so nobody waits for them
  order() { return [...this.players.values()].sort((a, b) => a.id < b.id ? -1 : 1); } // the same order on every phone
  here(id) { const p = this.players.get(id); return !!p && (p.me || Date.now() - p.seen < 4200); }
  pick(game, opts) { this.game = game; this.opts = opts; this.hello(); this.cb.onChange(); }
  side(t) { this.me.team = t; this.hello(); this.cb.onChange(); }
  alive() { return this.racers().filter(p => !p.me && !p.dead); }
  start() {
    if (!this.me.host) return; const L = this.game ? this.order().map(p => [p.id, p.team ? 1 : 0, p.car || this.game === 5 ? p.k | 0 : 0]) : null; if (L && this.cap && L.length > this.cap) L.push(...L.splice(0, (this.round * (L.length - this.cap)) % L.length)); // more people than seats: take turns sitting out
    this.round++; this.startedAt = Date.now();
    const seed = 1 + Math.floor(Math.random() * 4e9);
    const o = { t: 'go', R: this.round, S: seed, G: this.game, O: this.opts, ...(L ? { L } : {}) }; this.send(o);
    this.begin(seed, o); setTimeout(() => this.left || this.hello(), 500);
  }
  pos(s) {
    const m = this.me; m.d = s.d;
    this.send({ t: 'p', r: this.round, d: +s.d.toFixed(1), l: +s.lane.toFixed(2), y: +s.y.toFixed(1), f: s.f });
  }
  died(d) { d = +d.toFixed(1); this.me.d = d; this.me.dead = true; this.send({ t: 'x', r: this.round, d }); this.cb.onChange(); }
  sweep() {
    let ch = false; const now = Date.now(), gap = now - (this.swept || now); this.swept = now;
    if (gap > 4000) for (const p of this.players.values()) { p.seen += gap; p.moved += gap; } // this phone was asleep, not theirs
    for (const p of this.players.values()) if (!p.me && !p.dead && Date.now() - p.moved > 12000) { p.dead = true; ch = true; } // frozen phone counts as out
    for (const p of [...this.players.values()]) if (!p.me && Date.now() - p.seen > 9000) { this.players.delete(p.id); ch = true; }
    if (ch) { this.elect(); this.cb.onChange(); }
    if (this.down && now - this.down > 25000 && !this.left) { this.leave(); this.cb.onLost(); }
  }
  elect() {
    const all = [...this.players.values()];
    if (!all.some(p => p.host) && all.every(p => p.me || this.id < p.id)) { this.me.host = true; this.startedAt = 0; this.hello(); }
  }
  racers() { return [...this.players.values()].filter(p => this.inRace && this.inRace.has(p.id)).sort((a, b) => b.d - a.d || (a.id < b.id ? -1 : 1)); }
  finished() { return this.racers().every(p => p.dead); }
  leave() { if (this.left) return; this.send({ t: 'bye' }); this.left = true; clearInterval(this.beat); if (this.voice) this.voice.close(); const L = this.links || []; setTimeout(() => { for (const l of L) if (l.m) l.m.close(); }, 150); }
}
