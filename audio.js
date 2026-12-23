// All sound is synthesised, so there is nothing to download.
let C, out, mus, on = true, timer, step = 0, next = 0, tempo = 1;
export function setTempo(v) { tempo = v; }
export function setSound(v) { on = v; if (out) out.gain.value = v ? .5 : 0; }
export function wake() {
  if (!C) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; C = new A(); out = C.createGain(); out.gain.value = on ? .5 : 0; out.connect(C.destination); mus = C.createGain(); mus.gain.value = .3; mus.connect(out); }
  if (C.state !== 'running') C.resume();
}
function tone(f, t, len, type, vol, to, dest) { const o = C.createOscillator(), g = C.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(dest || out); o.start(t); o.stop(t + len + .02); }
let nb; function noise(t, len, vol, hz) { if (!nb) { nb = C.createBuffer(1, C.sampleRate * .5, C.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = C.createBufferSource(), g = C.createGain(), f = C.createBiquadFilter(); s.buffer = nb; f.type = 'bandpass'; f.frequency.value = hz; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + len); }
let streak = 0, last = 0;
export function sfx(n) {
  if (!C || !on) return; const t = C.currentTime;
  if (n === 'coin') { streak = t - last < .5 ? Math.min(streak + 1, 12) : 0; last = t; tone(620 * 2 ** (streak / 12), t, .11, 'triangle', .3); tone(1240 * 2 ** (streak / 12), t + .03, .1, 'sine', .16); }
  else if (n === 'jump') tone(260, t, .2, 'triangle', .35, 560);
  else if (n === 'slide') noise(t, .28, .3, 900);
  else if (n === 'swish') noise(t, .1, .22, 1900);
  else if (n === 'bump') { tone(150, t, .2, 'square', .25, 70); noise(t, .15, .4, 400); }
  else if (n === 'crash') { noise(t, .45, .8, 300); tone(200, t, .5, 'sawtooth', .3, 45); }
  else if (n === 'power') [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * .06, .18, 'triangle', .3));
  else if (n === 'shieldbreak') { noise(t, .25, .6, 1400); tone(420, t, .25, 'square', .16, 140); }
  else if (n === 'board') { noise(t, .3, .35, 700); [392, 523, 784].forEach((f, i) => tone(f, t + i * .05, .16, 'square', .1)); }
  else if (n === 'boardbreak') { noise(t, .3, .7, 900); [500, 340, 220].forEach((f, i) => tone(f, t + i * .06, .14, 'square', .14)); }
  else if (n === 'boardend') tone(420, t, .25, 'triangle', .2, 260);
  else if (n === 'level') [587, 784, 988, 1175].forEach((f, i) => tone(f, t + i * .07, .2, 'triangle', .26));
  else if (n === 'tick') tone(520, t, .12, 'triangle', .35); else if (n === 'go') tone(1040, t, .3, 'triangle', .4);
  else if (n === 'tap') tone(480, t, .06, 'triangle', .22, 640);
}
// a bright pentatonic loop with mallet-style notes
const S = [0, 2, 4, 7, 9, 12, 14, 16], LEAD = [4, -1, 5, 4, 2, -1, 4, -1, 5, 7, 5, 4, 2, -1, 1, -1, 4, -1, 5, 4, 2, -1, 0, 1, 2, -1, 4, 2, 0, -1, -1, -1], BASS = [0, 0, -3, -3, -5, -5, 0, -5];
export function music(play) {
  clearInterval(timer); if (!play || !C) return; next = C.currentTime + .05; step = 0;
  timer = setInterval(() => { if (C.state !== 'running') return; if (next < C.currentTime - .3) next = C.currentTime + .05;
    while (next < C.currentTime + .2) { const i = step % 32, n = LEAD[i], f = 392; if (n >= 0) { const h = f * 2 ** (S[n] / 12); tone(h, next, .3, 'sine', .5, 0, mus); tone(h * 4, next, .07, 'sine', .14, 0, mus); }
      if (i % 4 === 0) tone(98 * 2 ** (BASS[(step >> 2) % 8] / 12), next, .26, 'triangle', .75, 0, mus); if (i % 4 === 2) tone(190, next, .05, 'square', .1, 90, mus); step++; next += .135 / tempo; } }, 60);
}
