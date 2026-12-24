// Original soundtrack and effects, all synthesised live, so there is nothing to download.
let C, out, mus, duckG, on = true, timer, next = 0, step = 0, tempo = 1, calm = false, duck = 1;
let post, vol = .62; // overall loudness, after the limiter so the change is really heard
export function setVol(v) { vol = v; if (post) post.gain.setTargetAtTime(v, C.currentTime, .05); }
export function setTempo(v) { tempo = v; }
export function setSound(v) { on = v; if (!v) motor(0); if (out) out.gain.value = v ? .8 : 0; }
export function setDuck(v) { if (v === duck) return; duck = v; if (duckG) duckG.gain.setTargetAtTime(v, C.currentTime, .15); }
export function rig(ctx) { // also used by the test that renders the song to a file
  C = ctx; const lim = C.createDynamicsCompressor(); lim.threshold.value = -14; lim.ratio.value = 6; lim.attack.value = .004; lim.release.value = .16; post = C.createGain(); post.gain.value = vol; lim.connect(post).connect(C.destination);
  out = C.createGain(); out.gain.value = on ? .8 : 0; out.connect(lim); duckG = C.createGain(); duckG.gain.value = duck; duckG.connect(out); mus = C.createGain(); mus.gain.value = .74; mus.connect(duckG); nb = null; return C;
}
export function wake() { let first = false; if (!C) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; rig(new A({ latencyHint: 'interactive' })); first = true; } if (C.state !== 'running') C.resume(); return first; }
const mtof = m => 440 * 2 ** ((m - 69) / 12);
let nb; const buf = () => { if (!nb) { nb = C.createBuffer(1, C.sampleRate, C.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return nb; };
function tone(f, t, len, type, vol, to, dest, att = .003) { const o = C.createOscillator(), g = C.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g).connect(dest || out); o.start(t); o.stop(t + len + .02); return o; }
function noise(t, len, vol, hz, q = 1, type = 'bandpass', to, dest) { const s = C.createBufferSource(), g = C.createGain(), f = C.createBiquadFilter(); s.buffer = buf(); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(hz, t); if (to) f.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + len); s.connect(f).connect(g).connect(dest || out); s.start(t, Math.random() * .4); s.stop(t + len + .01); }

/* ---------- effects ---------- */
let streak = 0, last = 0;
export function sfx(n) {
  if (!C || !on) return; const t = C.currentTime;
  switch (n) {
    case 'coin': { streak = t - last < .6 ? Math.min(streak + 1, 14) : 0; last = t; const f = mtof(83 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24][streak] / 2); tone(f, t, .07, 'square', .07); tone(f * 1.5, t + .045, .2, 'triangle', .24); tone(f * 3, t + .045, .1, 'sine', .07); break; }
    case 'jump': tone(230, t, .2, 'triangle', .34, 620); noise(t, .16, .14, 700, .8, 'bandpass', 2400); break;
    case 'boing': { const o = tone(150, t, .5, 'triangle', .45, 760), l = C.createOscillator(), g = C.createGain(); l.frequency.value = 21; g.gain.value = 60; l.connect(g).connect(o.frequency); l.start(t); l.stop(t + .5); tone(900, t + .05, .3, 'sine', .14, 1900); break; }
    case 'land': noise(t, .09, .3, 190, .8, 'lowpass'); tone(110, t, .08, 'sine', .3, 55); break;
    case 'splash': noise(t, .34, .5, 1500, .6, 'bandpass', 520); noise(t + .05, .3, .2, 5200, .7, 'highpass'); tone(240, t, .16, 'sine', .2, 90); break;
    case 'dive': noise(t, .5, .5, 900, .7, 'lowpass', 180); for (let i = 0; i < 5; i++) tone(300 + i * 90 + (i % 2) * 120, t + .12 + i * .07, .07, 'sine', .13, 520 + i * 110); break;
    case 'stroke': noise(t, .16, .1, 800, .8, 'bandpass', 1900); break;
    case 'slide': noise(t, .36, .34, 2600, .7, 'bandpass', 500); break;
    case 'swish': noise(t, .15, .26, 900, .9, 'bandpass', 3400); break;
    case 'step': noise(t, .035, .075, 1500, 1.2); break;
    case 'bump': tone(170, t, .22, 'square', .26, 60); noise(t, .16, .5, 420); tone(640, t + .05, .16, 'triangle', .16, 380); break;
    case 'crash': noise(t, .5, .9, 1200, .5, 'lowpass', 120); tone(210, t, .5, 'sawtooth', .3, 42); [494, 466, 440, 392].forEach((f, i) => tone(f, t + .28 + i * .15, i === 3 ? .5 : .16, 'square', .11, i === 3 ? 330 : 0)); noise(t + .55, .07, .5, 2600, 2); noise(t + .72, .07, .5, 2600, 2); break;
    case 'power': [72, 76, 79, 84, 88].forEach((m, i) => { tone(mtof(m), t + i * .05, .2, 'square', .09); tone(mtof(m), t + i * .05, .26, 'triangle', .2); }); break;
    case 'engine': noise(t, .5, .22, 180, .8, 'lowpass', 420); tone(62, t, .75, 'sawtooth', .17, 150); tone(93, t + .02, .7, 'square', .06, 226); for (const f of [392, 494]) { tone(f, t + .1, .11, 'sawtooth', .06, 0, 0, .012); tone(f, t + .27, .22, 'sawtooth', .07, 0, 0, .012); } break;
    case 'motor': tone(85, t, .3, 'sawtooth', .16, 210); tone(110, t + .28, .5, 'sawtooth', .16, 300); noise(t, .7, .16, 500, .8, 'bandpass', 1300); break;
    case 'powerend': tone(620, t, .2, 'triangle', .16, 300); break;
    case 'shieldbreak': noise(t, .3, .7, 1500); tone(430, t, .28, 'square', .16, 130); break;
    case 'board': noise(t, .4, .3, 500, 1, 'bandpass', 1900); [64, 71, 76].forEach((m, i) => tone(mtof(m), t + i * .05, .2, 'sawtooth', .09)); break;
    case 'boardbreak': noise(t, .32, .8, 900); [500, 340, 220].forEach((f, i) => tone(f, t + i * .06, .15, 'square', .15)); break;
    case 'boardend': tone(420, t, .25, 'triangle', .2, 260); break;
    case 'honk': for (const f of [349, 440]) { tone(f, t, .13, 'sawtooth', .09, 0, 0, .012); tone(f, t + .19, .34, 'sawtooth', .1, 0, 0, .012); } break;
    case 'level': [74, 79, 83, 86, 91].forEach((m, i) => { tone(mtof(m), t + i * .07, .24, 'sawtooth', .07); tone(mtof(m), t + i * .07, .28, 'triangle', .2); }); break;
    case 'tick': tone(523, t, .13, 'square', .1); tone(523, t, .16, 'triangle', .3); break;
    case 'go': tone(1047, t, .4, 'square', .1); tone(1047, t, .42, 'triangle', .3); for (let i = 0; i < 9; i++) tone(2300 + (i % 2) * 190, t + i * .035, .045, 'square', .035); break;
    case 'tick2': tone(880, t, .07, 'square', .08); break;
    case 'good': [76, 81].forEach((m, i) => tone(mtof(m), t + i * .07, .2, 'triangle', .26)); break;
    case 'point': [72, 76, 79].forEach((m, i) => { tone(mtof(m), t + i * .07, .22, 'triangle', .26); tone(mtof(m), t + i * .07, .16, 'square', .05); }); break;
    case 'miss': tone(300, t, .2, 'triangle', .26, 210); tone(226, t + .17, .3, 'triangle', .26, 140); break;
    case 'win': [72, 76, 79, 84, 79, 84, 88].forEach((m, i) => { tone(mtof(m), t + i * .1, .3, 'sawtooth', .07); tone(mtof(m), t + i * .1, .34, 'triangle', .22); }); noise(t, 1.9, .2, 1300, .5, 'bandpass', 900); break;
    case 'shuttle': noise(t, .05, .5, 2600, 1.4); tone(720, t, .06, 'triangle', .3, 380); break;
    case 'smash': noise(t, .1, .95, 3000, .8); tone(900, t, .11, 'square', .16, 240); tone(180, t, .12, 'sine', .4, 70); break;
    case 'volley': tone(210, t, .11, 'sine', .55, 120); noise(t, .05, .4, 900, .9); break;
    case 'spike': tone(260, t, .14, 'sine', .7, 80); noise(t, .1, .85, 1500, .8); break;
    case 'sand': noise(t, .22, .4, 1300, .6, 'bandpass', 500); break;
    case 'roll': noise(t, 2.1, .3, 150, .9, 'lowpass', 260); tone(130, t, .09, 'sine', .4, 70); break;
    case 'pins': for (let i = 0; i < 9; i++) { const d = i * .032 + Math.random() * .03; tone(780 + Math.random() * 900, t + d, .07, 'triangle', .24, 500); noise(t + d, .05, .42, 1900 + Math.random() * 1700, 1.6); } tone(120, t, .2, 'sine', .5, 60); break;
    case 'pin': tone(900 + Math.random() * 500, t, .06, 'triangle', .2, 560); noise(t, .04, .3, 2500, 1.6); break;
    case 'b0': noise(t, .07, .5, 2200, .8, 'bandpass', 700); tone(520, t, .07, 'square', .13, 170); break;
    case 'b1': noise(t, .07, .5, 1700, .7, 'bandpass', 500); tone(330, t, .07, 'square', .15, 110); break;
    case 'b2': noise(t, .05, .36, 2600, .8, 'bandpass', 900); tone(460, t, .05, 'square', .11, 180); break;
    case 'b3': noise(t, .22, .9, 1200, .5, 'lowpass', 260); tone(170, t, .16, 'square', .24, 50); break;
    case 'b4': noise(t, .3, .8, 2600, .6, 'bandpass', 400); tone(760, t, .22, 'sawtooth', .17, 90); break;
    case 'reload': noise(t, .04, .4, 2400, 1.6); noise(t + .16, .05, .5, 1300, 1.4); tone(420, t + .16, .05, 'square', .09); break;
    case 'ouch': tone(300, t, .1, 'square', .2, 130); noise(t, .06, .4, 700); break;
    case 'pop': tone(260, t, .13, 'sine', .5, 900); noise(t + .05, .12, .4, 2600, .8); break;
    case 'boom': noise(t, .6, 1, 700, .4, 'lowpass', 60); tone(110, t, .45, 'sine', .7, 34); break;
    case 'ping': tone(1250, t, .05, 'triangle', .45, 900); noise(t, .025, .5, 3600, 1.6); break;
    case 'pong': tone(760, t, .05, 'triangle', .42, 560); noise(t, .02, .3, 2600, 1.6); break;
    case 'kick': tone(190, t, .12, 'sine', .7, 70); noise(t, .06, .6, 1100, .8); break;
    case 'clack': tone(1900, t, .035, 'triangle', .35, 1300); noise(t, .02, .45, 4200, 1.4); break;
    case 'rail': tone(240, t, .07, 'sine', .4, 130); break;
    case 'pocket': tone(180, t, .16, 'sine', .55, 60); noise(t + .05, .2, .3, 500, .8, 'lowpass'); break;
    case 'parry': tone(1560, t, .22, 'triangle', .35, 1240); tone(2350, t, .16, 'square', .07, 1900); noise(t, .05, .5, 5200, 1.4); break;
    case 'spook': tone(420, t, .7, 'sine', .3, 170); tone(430, t, .7, 'triangle', .12, 180); break;
    case 'heart': tone(70, t, .12, 'sine', .8, 45); tone(66, t + .17, .12, 'sine', .6, 42); break;
    case 'tap': tone(560, t, .06, 'triangle', .24, 820); break;
  }
}

/* ---------- racing engine: one steady voice whose pitch follows the revs. 0 = off ---------- */
let mo; export function motor(r, load = 1, boost) {
  if (!C || !on || !r) { if (mo) { const m = mo; mo = null; m.g.gain.setTargetAtTime(0, C.currentTime, .06); setTimeout(() => { for (const o of m.o) try { o.stop(); } catch (e) {} m.g.disconnect(); }, 400); } return; }
  if (!mo) { const g = C.createGain(), f = C.createBiquadFilter(), o = [1, .5, 1.503].map((k, i) => { const v = C.createOscillator(), a = C.createGain(); v.type = i === 1 ? 'square' : 'sawtooth'; a.gain.value = [.5, .34, .2][i]; v.connect(a).connect(f); v.k = k; v.start(); return v; }); f.type = 'lowpass'; f.Q.value = 1.4; g.gain.value = 0; f.connect(g).connect(duckG); mo = { g, f, o }; }
  const t = C.currentTime, hz = 70 + r * 215 + (boost ? 26 : 0); for (const v of mo.o) v.frequency.setTargetAtTime(hz * v.k, t, .035); mo.f.frequency.setTargetAtTime(500 + r * 1900 * (.45 + load * .55), t, .05); mo.g.gain.setTargetAtTime(.05 + load * .055, t, .06);
}

/* ---------- the song: a bouncy street-funk tune in four parts ---------- */
const _ = 0, CH = { Am7: [57, 60, 64, 67], D9: [57, 60, 64, 66], F: [57, 60, 65, 69], G: [59, 62, 67, 71], E7: [56, 59, 64, 68], C: [55, 60, 64, 67], Am: [57, 60, 64, 69] }, RT = { Am7: 45, D9: 38, F: 41, G: 43, E7: 40, C: 36, Am: 45 };
const CA = ['Am7', 'D9', 'Am7', 'D9', 'F', 'G', 'Am7', 'E7'], CB = ['C', 'G', 'Am', 'F', 'C', 'G', 'F', 'G'];
const LA = [[76, _, _, 76, _, 74, _, 72, _, 74, _, _, 69, _, _, _], [_, _, 72, _, 74, _, _, 78, _, _, 76, _, 74, _, _, _], [76, _, _, 76, _, 79, _, 76, _, 74, _, _, 72, _, 69, _], [_, _, 72, _, 74, _, 72, _, 69, _, _, _, 67, _, 69, _], [77, _, _, 76, _, _, 72, _, _, _, 69, _, 72, _, 74, _], [79, _, _, 77, _, _, 74, _, _, _, 71, _, 74, _, 77, _], [76, _, _, _, 72, _, 74, _, 76, _, _, 79, _, _, 81, _], [80, _, _, 80, _, _, 76, _, 74, _, 71, _, 68, _, _, _]];
const LB = [[79, _, 76, _, 72, _, 76, _, 79, _, _, 76, _, _, 84, _], [83, _, 79, _, 74, _, 79, _, 83, _, _, 79, _, _, _, _], [81, _, 76, _, 72, _, 76, _, 81, _, _, 84, _, _, 83, _], [81, _, _, 77, _, _, 72, _, _, _, 77, _, 79, _, 81, _], [79, _, 76, _, 72, _, 76, _, 79, _, _, 84, _, _, 88, _], [86, _, _, 83, _, _, 79, _, _, _, 83, _, 86, _, _, _], [84, 84, _, 81, _, _, 77, _, 84, 84, _, 81, _, _, 77, _], [83, _, 84, _, 86, _, _, 83, _, _, 79, _, 74, _, 79, _]];
const BASS = [[0, _, _, 1, _, _, 13, _, 1, _, 11, _, 13, _, 8, _], [1, _, _, 1, _, 8, _, _, 1, _, _, 13, _, 11, 8, _]]; // value-1 = semitones above the root
const FORM = ['A', 'A2', 'B', 'B2', 'C', 'A2', 'B2', 'D'];
function voiceNote(m, t, len, kind) {
  const f = mtof(m);
  if (kind === 'whistle') { const o = tone(f * 2, t, len, 'sine', .3, 0, mus, .025), l = C.createOscillator(), g = C.createGain(); l.frequency.value = 5.6; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(f * .022, t + .12); l.connect(g).connect(o.frequency); l.start(t); l.stop(t + len); noise(t, len * .5, .012, f * 2, 9, 'bandpass', 0, mus); }
  else if (kind === 'steel') { tone(f, t, .42, 'triangle', .42, 0, mus); tone(f * 2.01, t, .32, 'sine', .3, 0, mus); tone(f * 3.98, t, .12, 'sine', .13, 0, mus); }
  else { tone(f, t, .32, 'triangle', .42, 0, mus); tone(f * 4, t, .09, 'sine', .22, 0, mus); tone(f, t, .12, 'square', .08, 0, mus); }
}
function bass(m, t, len) { const o = C.createOscillator(), o2 = C.createOscillator(), f = C.createBiquadFilter(), g = C.createGain(); o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = o2.frequency.value = mtof(m); f.type = 'lowpass'; f.Q.value = 3.5; f.frequency.setValueAtTime(2100, t); f.frequency.exponentialRampToValueAtTime(420, t + .14); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.17, t + .004); g.gain.setValueAtTime(.15, t + len * .6); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(f); o2.connect(f); f.connect(g).connect(mus); for (const q of [o, o2]) { q.start(t); q.stop(t + len + .02); } }
function chop(ch, t, len, vol, hz = 1900) { const f = C.createBiquadFilter(), g = C.createGain(); f.type = 'bandpass'; f.Q.value = 1.1; f.frequency.setValueAtTime(hz * .6, t); f.frequency.exponentialRampToValueAtTime(hz, t + .05); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); f.connect(g).connect(mus); for (const m of ch) { const o = C.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m + 12); o.connect(f); o.start(t); o.stop(t + len + .01); } }
function brass(ch, t, len) { const f = C.createBiquadFilter(), g = C.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(3600, t + .05); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.17, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + len); f.connect(g).connect(mus); for (const m of ch) for (const d of [-5, 6]) { const o = C.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m + 12); o.detune.value = d; o.connect(f); o.start(t); o.stop(t + len + .02); } }
const kick = t => { tone(165, t, .2, 'sine', .58, 46, mus, .001); noise(t, .02, .4, 3000, 1, 'highpass', 0, mus); }, snare = t => { noise(t, .16, .8, 2300, .5, 'bandpass', 0, mus); tone(210, t, .1, 'triangle', .3, 150, mus); }, clap = t => { for (const d of [0, .011, .023]) noise(t + d, d ? .1 : .02, .5, 1700, 1.3, 'bandpass', 0, mus); }, hat = (t, v, l = .035) => noise(t, l, v * 2.4, 7600, .7, 'highpass', 0, mus);
export function playStep(s, t, len16, quiet) {
  const i = s % 16, bar = (s >> 4) % 8, part = quiet ? 'M' : FORM[(s >> 7) % FORM.length], B = part[0] === 'B', D = part === 'D', brk = part === 'C', cn = (B ? CB : CA)[bar], ch = CH[cn], sw = i % 2 ? len16 * .16 : 0; t += sw;
  const full = !quiet && !brk, fill = bar === 7 && i >= 12;
  if (quiet) { if (i === 0 || i === 10) kick(t); if (i === 4 || i === 12) clap(t); if (i % 2 === 0) hat(t, .07); }
  else if (brk) { if (i === 0 || i === 6 || i === 10) kick(t); if (i === 4 || i === 12) clap(t); if (i % 4 === 2) hat(t, .13, .08); if (bar >= 6 && i % 2 === 0 || bar === 7) { noise(t, .07, .1 + bar * .02 + i * .008, 1900, .7, 'bandpass', 0, mus); } }
  else { if (i === 0 || i === 7 || i === 10 || (bar % 2 && i === 3)) kick(t); if (i === 4 || i === 12) { snare(t); if (B) clap(t); } else if (fill) snare(t); if (bar % 4 === 3 && i === 15) snare(t); hat(t, i % 4 === 2 ? .2 : i % 2 ? .06 : .12, i % 8 === 6 ? .12 : .035); if (B && i % 4 === 0) tone(560, t, .05, 'sine', .11, 540, mus); }
  const b = BASS[(bar + (B ? 1 : 0)) % 2][i]; if (i === 0 && !BASS[bar % 2][0] || b) bass(RT[cn] + (b ? b - 1 : 0) + (RT[cn] < 39 ? 0 : 0), t, len16 * (i % 4 ? 1.3 : 1.9));
  if (!brk && [2, 3, 6, 10, 11, 14].includes(i)) chop(ch, t, i % 4 === 3 ? .05 : .09, quiet ? .2 : .34, i % 8 === 6 ? 2700 : 1800);
  if (full && (part === 'A2' || part === 'B2' || D) && ((bar % 4 === 3 && (i === 0 || i === 3 || i === 6)) || (bar % 2 === 0 && i === 14))) brass(ch, t, i === 6 ? .3 : .14);
  const L = quiet ? (bar < 4 ? LA : LB) : B ? LB : LA, m = brk ? (bar < 4 && i % 4 === 0 ? L[bar][i] : 0) : L[bar][i]; if (m) { const k = quiet ? 'mallet' : part === 'A' ? 'whistle' : B ? 'steel' : 'mallet'; voiceNote(m, t, len16 * 2.6, k); if (D || part === 'B2') voiceNote(m - 12 + (B ? 0 : 12), t, len16 * 2, 'mallet'); if (part === 'A2' && i % 4 === 0) voiceNote(m, t, len16 * 2.4, 'whistle'); }
}
export function music(play, quiet) {
  clearInterval(timer); if (!play || !C) return; calm = !!quiet; next = C.currentTime + .06; step = 0;
  timer = setInterval(() => { if (C.state !== 'running') return; if (next < C.currentTime - .3) next = C.currentTime + .05; while (next < C.currentTime + .22) { const l = 60 / ((calm ? 104 : 120) * (calm ? 1 : tempo)) / 4; if (on) playStep(step, next, l, calm); step++; next += l; } }, 55);
}
