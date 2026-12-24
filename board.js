// The leaderboard. Everything is kept on this phone; friends' bests are refreshed from a small note each phone leaves
// on the same free message servers the races use, so the list still works with no internet.
import { Mqtt, BROKERS, cleanName, num } from './net.js';
const KEY = 'kancildash_board', TOPIC = 'kancildash/v2/best/', OK = /^[a-z0-9]{14}$/, MAXD = 200000;
const day = () => Math.floor(Date.now() / 864e5), rid = () => { const a = crypto.getRandomValues(new Uint8Array(14)); return [...a].map(v => 'abcdefghijklmnopqrstuvwxyz0123456789'[v % 36]).join(''); };
const clean = o => ({ n: cleanName(o.n), s: num(o.s, 0, 9999) | 0, d: Math.floor(num(o.d, 0, MAXD)), p: Math.floor(num(o.p, 0, 1e8)), w: num(o.w, 0, 1e6) | 0, t: num(o.t, 0, 1e6) | 0 });
export class Board {
  constructor(name, brokers) {
    this.brokers = brokers || BROKERS; let v = null; try { v = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    v = v && typeof v === 'object' ? v : {}; this.id = OK.test(v.id) ? v.id : rid(); this.me = clean(v.me || {}); this.friends = {}; this.local = {}; this.gone = Array.isArray(v.gone) ? v.gone.filter(i => OK.test(i)).slice(-100) : [];
    for (const k in v.friends || {}) if (OK.test(k)) this.friends[k] = clean(v.friends[k]); for (const k in v.local || {}) this.local[k.slice(0, 12)] = clean(v.local[k]);
    if (name) this.me.n = cleanName(name); else if (!v.me) this.me.n = 'You'; this.keep(); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  }
  keep() { try { localStorage.setItem(KEY, JSON.stringify({ id: this.id, me: this.me, friends: this.friends, local: this.local, gone: this.gone })); } catch (e) {} }
  rename(n) { this.me.n = cleanName(n); this.dirty = true; this.keep(); }
  // my own run, any mode. true = new record
  mine(d, score, skin) { d = Math.floor(d); this.me.p = Math.max(this.me.p, Math.floor(score) || 0); const up = d > this.me.d; if (up) { this.me.d = d; this.me.s = skin; this.me.t = day(); this.dirty = true; } this.keep(); return up; }
  win() { this.me.w++; this.dirty = true; this.keep(); }
  // someone else playing on this phone
  guest(n, d, skin) { n = cleanName(n); const k = n.toLowerCase(); if (k === this.me.n.toLowerCase()) return this.mine(d, 0, skin); d = Math.floor(d); const o = this.local[k]; if (!o || d > o.d) this.local[k] = clean({ n, s: skin, d, t: day() }); this.keep(); }
  // a friend from an online room, or their note
  meet(id, o, back) { if (!OK.test(id || '') || id === this.id) return; if (this.gone.includes(id)) { if (!back) return; this.gone = this.gone.filter(i => i !== id); } const c = clean(o), f = this.friends[id]; if (!f) this.friends[id] = c; else { if (c.d >= f.d) { f.d = c.d; f.s = c.s; f.t = c.t || f.t; } f.n = c.n; f.p = Math.max(f.p, c.p); f.w = Math.max(f.w, c.w); } this.keep(); }
  drop(kind, id) { if (kind === 'friends') { delete this.friends[id]; this.gone.push(id); } else delete this.local[id]; this.keep(); }
  list(kind) { const r = [{ ...this.me, me: true }]; for (const k in this[kind]) r.push({ ...this[kind][k], id: k }); return r.sort((a, b) => b.d - a.d || (a.me ? -1 : 1)); }
  // leave my note, read my friends' notes. Tries every server, so one being down does not matter
  async sync(onChange) { return await this.once(onChange) || (navigator.onLine && !this.busy ? (await new Promise(r => setTimeout(r, 1500)), await this.once(onChange)) : false); }
  async once(onChange) {
    if (!navigator.onLine || this.busy) return false; this.busy = true; const ids = Object.keys(this.friends).slice(0, 60), note = JSON.stringify(this.me); let got = 0;
    await Promise.all(this.brokers.map(async url => { const m = new Mqtt(url); try { await m.open([TOPIC + this.id, ...ids.map(i => TOPIC + i)], (t, x) => { const id = t.slice(TOPIC.length); if (x.length > 300 || !(id in this.friends)) return; try { this.meet(id, JSON.parse(x)); onChange && onChange(); } catch (e) {} }, () => {}); got++; if (this.me.d) m.send(TOPIC + this.id, note, true); await new Promise(r => setTimeout(r, 2200)); } catch (e) {} m.close(); }));
    this.busy = false; if (got) this.dirty = false; return got > 0;
  }
}
