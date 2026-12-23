// Voice chat. Sound goes straight between phones (WebRTC); PeerJS's free server only introduces them.
// Nothing is sent until the player turns the speaker or mic on, and the mic is released when turned off.
let lib;
const load = () => lib || (lib = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'peerjs.min.js'; s.onload = () => ok(window.Peer); s.onerror = () => { lib = null; no(new Error('load')); }; document.head.append(s); }));
let AC, quiet; // a silent track keeps the line open while the mic is off
function silence() { if (!quiet || quiet.readyState === 'ended') { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); quiet = AC.createMediaStreamDestination().stream.getAudioTracks()[0]; } return quiet; }

export class Voice {
  constructor(room, onChange, testHost) { room.voice = this; this.room = room; this.onChange = onChange; this.host = testHost; this.lines = new Map(); this.on = this.mic = this.speaker = false; this.error = ''; }
  pid(p) { return 'kancildash-' + this.room.code.toLowerCase() + '-' + p.id + '-' + p.v; }
  async start() {
    if (this.on) return true; this.on = true; this.error = '';
    try {
      const Peer = await load(); if (!this.on || this.closed) return false; silence();
      const me = this.room.me; this.nonce = Math.random().toString(36).slice(2, 8); const id = this.pid({ id: me.id, v: this.nonce });
      const o = this.host ? { host: this.host.split(':')[0], port: +this.host.split(':')[1], path: '/', secure: false, debug: 0 } : { debug: 0 };
      const peer = this.peer = new Peer(id, o);
      peer.on('open', () => { if (this.peer !== peer) return; this.ready = true; this.error = ''; me.v = this.nonce; this.room.hello(); this.sync(); this.onChange(); });
      peer.on('call', c => { const p = [...this.room.players.values()].find(q => !q.me && q.v && this.pid(q) === c.peer); if (!p) return c.close(); this.line(p, c); c.answer(new MediaStream([this.track || silence()])); });
      peer.on('disconnected', () => setTimeout(() => { if (this.peer === peer && !peer.destroyed) try { peer.reconnect(); } catch (e) {} }, 2000));
      peer.on('error', e => { if (this.peer !== peer || e.type === 'peer-unavailable') return; if (!this.ready) { this.error = 'Voice server is not answering. Try again in a moment.'; this.stop(); this.onChange(); } });
      this.timer = setInterval(() => this.sync(), 1000); this.ear = setInterval(() => this.levels(), 150);
      return true;
    } catch (e) { this.stop(); this.error = 'Voice chat could not start on this browser.'; return false; }
  }
  line(p, call) {
    this.drop(p.id); const l = { call, v: p.v, at: Date.now(), ok: false }; this.lines.set(p.id, l);
    call.on('stream', s => { if (this.lines.get(p.id) !== l || l.audio) return; const a = l.audio = document.createElement('audio'); a.autoplay = true; a.setAttribute('playsinline', ''); a.muted = !this.speaker; a.srcObject = s; document.body.append(a); a.play().catch(() => {}); });
    const end = () => { if (this.lines.get(p.id) === l) this.drop(p.id); }; call.on('close', end); call.on('error', end);
  }
  drop(id) { const l = this.lines.get(id); if (!l) return; this.lines.delete(id); if (l.audio) { l.audio.srcObject = null; l.audio.remove(); } try { l.call.close(); } catch (e) {} }
  sync() {
    if (!this.ready || this.closed) return; const now = Date.now(); this.fails = this.fails || {};
    for (const [id, l] of [...this.lines]) {
      const p = this.room.players.get(id), pc = l.call.peerConnection, st = pc && pc.connectionState; l.ok = st === 'connected'; if (l.ok) this.fails[id] = 0;
      if (!p || p.v !== l.v) this.drop(id); else if (st === 'failed' || st === 'closed' || (!l.ok && now - l.at > 14000)) { this.fails[id] = (this.fails[id] || 0) + 1; this.drop(id); }
    }
    for (const p of this.room.players.values()) if (!p.me && p.v && !this.lines.has(p.id) && this.room.id < p.id) { const c = this.peer.call(this.pid(p), new MediaStream([this.track || silence()])); if (c) this.line(p, c); }
  }
  levels() {
    const now = Date.now();
    for (const p of this.room.players.values()) { const l = this.lines.get(p.id); let v = 0; if (l && l.ok && p.m) for (const r of l.call.peerConnection.getReceivers()) for (const s of r.getSynchronizationSources ? r.getSynchronizationSources() : []) v = Math.max(v, s.audioLevel || 0); if (l && v > .015) l.loud = now; }
  }
  talking(p) { const l = this.lines.get(p.id); return !!l && Date.now() - (l.loud || 0) < 1300; }
  anyone() { for (const l of this.lines.values()) if (Date.now() - (l.loud || 0) < 1500) return true; return false; }
  swap(t) { this.track = t; for (const l of this.lines.values()) { const pc = l.call.peerConnection, s = pc && pc.getSenders().find(q => q.track && q.track.kind === 'audio') || pc && pc.getSenders()[0]; if (s) s.replaceTrack(t || silence()).catch(() => {}); } }
  async toggleMic() {
    this.error = '';
    if (this.mic) { const t = this.track; this.mic = false; this.room.me.m = false; this.swap(null); if (t) t.stop(); this.room.hello(); if (!this.speaker) this.stop(); return; }
    if (this.asking) return; this.asking = true;
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }), t = s.getAudioTracks()[0];
      if (this.closed) { t.stop(); return; }
      this.mic = true; if (!this.speaker) this.setSpeaker(true); if (!await this.start()) { this.mic = false; t.stop(); return; }
      this.swap(t); this.room.me.m = true; this.room.hello(); t.onended = () => { if (this.track === t && this.mic) this.toggleMic(); };
    } catch (e) { this.error = e && e.name === 'NotAllowedError' ? 'Mic is blocked. Allow the microphone for this site in your browser settings.' : 'No microphone found.'; }
    finally { this.asking = false; }
  }
  setSpeaker(on) { this.speaker = on; for (const l of this.lines.values()) if (l.audio) { l.audio.muted = !on; if (on) l.audio.play().catch(() => {}); } }
  async toggleSpeaker() { this.error = ''; this.setSpeaker(!this.speaker); if (AC && AC.state === 'suspended') AC.resume(); if (this.speaker) { if (!await this.start()) this.speaker = false; } else if (!this.mic) this.stop(); }
  text() {
    if (this.error) return this.error; if (!this.on) return 'Voice chat is off. Turn on Speaker to listen, Mic to talk.'; if (!this.ready) return 'Connecting voice…';
    const all = [...this.room.players.values()].filter(p => !p.me && p.v), ok = all.filter(p => (this.lines.get(p.id) || {}).ok), bad = all.find(p => (this.fails || {})[p.id] >= 2);
    if (!all.length) return 'Waiting for a friend to turn on their Speaker or Mic.'; if (bad && ok.length < all.length) return "Can't reach " + bad.name + ' by voice on this network. Try Wi-Fi.';
    return ok.length < all.length ? 'Connecting voice…' : 'Talking with ' + ok.map(p => p.name).join(', ') + '. Earphones work best.';
  }
  stop() { clearInterval(this.timer); clearInterval(this.ear); this.on = this.ready = this.mic = this.speaker = false; const t = this.track; this.track = null; if (t) t.stop(); for (const id of [...this.lines.keys()]) this.drop(id); const p = this.peer; this.peer = null; if (p) try { p.destroy(); } catch (e) {} const me = this.room.me; me.v = ''; me.m = false; if (!this.room.left) this.room.hello(); }
  close() { this.closed = true; this.stop(); }
}
