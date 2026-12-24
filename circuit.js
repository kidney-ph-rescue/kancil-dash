// Racing maths with no graphics: circuit shapes, racing line, corner speeds, car handling and the computer drivers.
// Computer drivers only use the race clock and the seed, so every phone in a room sees them in the same place.
const PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
export const STEP = 2, A0 = 24, DF = .0045, VMAX = 84, BRK = 33;
// how a kind of car handles: grip, downforce, top speed, brakes, pull-away, power, tightest turn, size
export const FORMULA = { A0, DF, VMAX, BRK, acc: 14, pow: 640, turn: 7, back: 9, len: 4.9, wid: 1.95, line: 1.7, roll: 34 }, KART = { A0: 19, DF: .001, VMAX: 27, BRK: 24, acc: 11, pow: 236, turn: 3.1, back: 6.5, len: 2.5, wid: 1.5, line: 1.5, roll: 9 };
// corner points: x, z, radius
export const TRACKS = [
  { name: 'Litar Sawah', w: 7, run: 7, theme: 'sawah', p: [[340, 210, 105], [-190, 210, 30], [-228, 160, 30], [-400, 160, 100], [-420, -70, 60], [-310, -200, 70], [-70, -200, 32], [-25, -145, 32], [105, -145, 38], [155, -205, 38], [345, -205, 85]] },
  { name: 'Litar Pantai', w: 7, run: 6, theme: 'pantai', p: [[300, 190, 55], [-60, 190, 45], [-110, 95, 38], [-225, 100, 40], [-275, 190, 40], [-420, 165, 55], [-400, -70, 65], [-235, -165, 45], [-130, -45, 42], [20, -40, 38], [70, -175, 45], [270, -200, 60], [340, -50, 50], [235, 50, 34]] },
  { name: 'Litar Kota', w: 7.5, run: 2.2, theme: 'kota', p: [[270, 170, 24], [-270, 170, 24], [-270, 50, 22], [-140, 50, 22], [-140, -55, 22], [-290, -55, 24], [-290, -190, 26], [10, -190, 24], [10, -75, 22], [130, -75, 22], [130, -200, 24], [270, -200, 26]] },
];
export function circuit(k) {
  const d = typeof k === 'object' ? k : TRACKS[k] || TRACKS[0], ph = d.ph || FORMULA, { A0, DF, VMAX, BRK } = ph, P = d.p, n = P.length, L = []; const push = (x, z) => { const q = L[L.length - 1]; if (!q || Math.hypot(q[0] - x, q[1] - z) > .05) L.push([x, z]); };
  for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n]; let ux = a[0] - b[0], uz = a[1] - b[1], vx = c[0] - b[0], vz = c[1] - b[1]; const lu = Math.hypot(ux, uz), lv = Math.hypot(vx, vz); ux /= lu; uz /= lu; vx /= lv; vz /= lv; const an = Math.acos(clamp(ux * vx + uz * vz, -1, 1)), T = Math.min(b[2] / Math.tan(an / 2), lu * .49, lv * .49), r = T * Math.tan(an / 2); let mx = ux + vx, mz = uz + vz; const lm = Math.hypot(mx, mz) || 1, D = r / Math.sin(an / 2), cx = b[0] + mx / lm * D, cz = b[1] + mz / lm * D, s0 = Math.atan2(b[1] + uz * T - cz, b[0] + ux * T - cx); let s1 = Math.atan2(b[1] + vz * T - cz, b[0] + vx * T - cx) - s0; while (s1 > PI) s1 -= 2 * PI; while (s1 < -PI) s1 += 2 * PI; const m = Math.max(6, Math.ceil(Math.abs(s1) * r)); for (let j = 0; j <= m; j++) push(cx + Math.cos(s0 + s1 * j / m) * r, cz + Math.sin(s0 + s1 * j / m) * r); }
  // even spacing, then a little smoothing so steering eases into corners
  const even = (L, N) => { const S = [0]; for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i + 1) % L.length]; S.push(S[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); } const tot = S[L.length], M = N || Math.round(tot / STEP), o = []; let j = 0; for (let i = 0; i < M; i++) { const t = tot * i / M; while (S[j + 1] < t) j++; const u = (t - S[j]) / (S[j + 1] - S[j] || 1), a = L[j], b = L[(j + 1) % L.length]; o.push([mix(a[0], b[0], u), mix(a[1], b[1], u)]); } return [o, tot]; };
  let [Q] = even(L); for (let r = 0; r < 14; r++) Q = Q.map((q, i) => { const a = Q[(i + Q.length - 1) % Q.length], b = Q[(i + 1) % Q.length]; return [(a[0] + 2 * q[0] + b[0]) / 4, (a[1] + 2 * q[1] + b[1]) / 4]; }); let tot;[Q, tot] = even(Q);
  // the start line sits 62% along the longest straight (between the last and the first corner point)
  const s = [P[0][0], P[0][1]], e = [P[1][0], P[1][1]], st = [mix(s[0], e[0], .52), mix(s[1], e[1], .52)]; let bi = 0, bd = 1e9; Q.forEach((q, i) => { const d = Math.hypot(q[0] - st[0], q[1] - st[1]); if (d < bd) { bd = d; bi = i; } }); Q = [...Q.slice(bi), ...Q.slice(0, bi)];
  const N = Q.length, ds = tot / N, c = { ...d, ph, id: typeof k === 'object' ? k.id : k, N, ds, len: tot, x: new Float64Array(N), z: new Float64Array(N), h: new Float64Array(N), k: new Float64Array(N), tx: new Float64Array(N), tz: new Float64Array(N) }; for (let i = 0; i < N; i++) { const a = Q[(i + N - 1) % N], b = Q[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]); c.x[i] = Q[i][0]; c.z[i] = Q[i][1]; c.tx[i] = (b[0] - a[0]) / l; c.tz[i] = (b[1] - a[1]) / l; c.h[i] = Math.atan2(-c.tx[i], -c.tz[i]); }
  for (let i = 0; i < N; i++) { let q = c.h[(i + 1) % N] - c.h[(i + N - 1) % N]; while (q > PI) q -= 2 * PI; while (q < -PI) q += 2 * PI; c.k[i] = q / (2 * ds); }
  // racing line: relax towards the straightest path that fits the road
  const o = c.o = new Float64Array(N), W = c.w - ph.line, X = i => c.x[i] - c.tz[i] * o[i], Z = i => c.z[i] + c.tx[i] * o[i]; for (const g of [24, 12, 6, 3, 6, 3, 2, 1]) for (let r = 0; r < 60; r++) for (let i = 0; i < N; i++) { const a = (i + N - g) % N, b = (i + g) % N, mx = (X(a) + X(b)) / 2 - X(i), mz = (Z(a) + Z(b)) / 2 - Z(i); o[i] = clamp(o[i] + (mx * -c.tz[i] + mz * c.tx[i]) * .6, -W, W); }
  const v = c.v = new Float64Array(N); for (let i = 0; i < N; i++) { const a = (i + N - 3) % N, b = (i + 3) % N, x1 = X(i) - X(a), z1 = Z(i) - Z(a), x2 = X(b) - X(i), z2 = Z(b) - Z(i), cr = Math.abs(x1 * z2 - z1 * x2) * 2, l = Math.hypot(x1, z1) * Math.hypot(x2, z2) * Math.hypot(x1 + x2, z1 + z2), kk = cr / (l || 1); v[i] = kk > DF + 1e-4 ? Math.min(VMAX, Math.sqrt(A0 / (kk - DF))) : VMAX; }
  for (let r = 0; r < 2; r++) for (let i = N * 2 - 1; i >= 0; i--) { const q = v[(i + 1) % N]; v[i % N] = Math.min(v[i % N], Math.sqrt(q * q + 2 * (BRK * .86) * ds)); } return c;
}
const wrap = (c, i) => ((i % c.N) + c.N) % c.N;
export const at = (c, arr, S) => { const f = S / c.ds, i = Math.floor(f), u = f - i; return arr[wrap(c, i)] * (1 - u) + arr[wrap(c, i + 1)] * u; };
// world position of a spot on the circuit: S metres along, o metres to the right
export function spot(c, S, o) { const f = S / c.ds, i = Math.floor(f), u = f - i, a = wrap(c, i), b = wrap(c, i + 1), x = mix(c.x[a], c.x[b], u), z = mix(c.z[a], c.z[b], u), tx = mix(c.tx[a], c.tx[b], u), tz = mix(c.tz[a], c.tz[b], u); return { x: x - tz * o, z: z + tx * o, h: Math.atan2(-tx, -tz), k: mix(c.k[a], c.k[b], u) }; }
const push = (ph, v) => Math.min(ph.acc, ph.pow / Math.max(1, v)), drag = ph => ph.pow / ph.VMAX ** 3;
export const gridS = i => -(9 + i * 8), gridO = i => i % 2 ? 2.9 : -2.9;

/* ---------- a car driven by a person ---------- */
export function newCar(c, slot) { const p = spot(c, gridS(slot), gridO(slot)); return { x: p.x, z: p.z, h: p.h, a: p.h, v: 0, st: 0, S: gridS(slot), o: gridO(slot), i: wrap(c, Math.round(gridS(slot) / c.ds)), bat: 60, off: 0, slip: 0, hit: 0, yaw: 0, wrong: 0, stuck: 0, tow: 0 }; }
// find where the car is on the circuit, looking only near where it was
export function locate(c, q) { let bi = q.i, bd = 1e12; for (let j = -7; j <= 9; j++) { const i = wrap(c, q.i + j), d = (c.x[i] - q.x) ** 2 + (c.z[i] - q.z) ** 2; if (d < bd) { bd = d; bi = i; } } const dx = q.x - c.x[bi], dz = q.z - c.z[bi], al = dx * c.tx[bi] + dz * c.tz[bi]; q.i = bi; q.o = -dx * c.tz[bi] + dz * c.tx[bi]; const s = bi * c.ds + al; let d = s - (((q.S % c.len) + c.len) % c.len); if (d > c.len / 2) d -= c.len; if (d < -c.len / 2) d += c.len; q.S += d; }
export function drive(c, q, inp, dt, easy) {
  const ph = c.ph, { A0, DF, BRK } = ph, dr = inp.drift ? 1.3 : 1, lim = c.w + c.run - 1.05, off = q.off = Math.abs(q.o) > c.w + .9, g = off ? .55 : 1, latm = (A0 + DF * q.v * q.v) * g * 1.06 * dr, V = Math.max(Math.abs(q.v), .1); let steer = clamp(inp.steer, -1, 1), gas = inp.gas, brake = inp.brake;
  const ymax = Math.min(latm / Math.max(V, 6), V / ph.turn); const quick = easy ? 7.5 : steer * q.st < 0 || Math.abs(steer) < Math.abs(q.st) ? 9 : 4.6; let yaw = -(q.st += clamp(steer - q.st, -dt * quick, dt * quick)) * ymax * (easy ? 1 : .94);
  if (easy) {
    const L = ph.turn + q.v * .42, S = q.S + L, free = Math.abs(steer) < .12; q.aim = q.aim === undefined ? q.o : free ? q.aim + clamp(at(c, c.o, S) - q.aim, -dt * 2.6, dt * 2.6) : clamp(q.o + steer * 2.4, -c.w + 1.1, c.w - 1.1); const p = spot(c, S, clamp(q.aim, -c.w + 1, c.w - 1)), dx = p.x - q.x, dz = p.z - q.z; let e = Math.atan2(-dx, -dz) - q.h; while (e > PI) e -= 2 * PI; while (e < -PI) e += 2 * PI; const own = inp.drift ? .75 : .42; yaw = clamp(clamp(2 * Math.sin(e) / L * q.v, -latm / Math.max(V, 6), latm / Math.max(V, 6)) * .93 - q.st * ymax * own, -ymax * 1.05, ymax * 1.05);
    const want = Math.min(at(c, c.v, q.S + q.v * .06), at(c, c.v, q.S)) * (q.help = mix(q.help ?? .86, Math.abs(at(c, c.k, q.S + 6)) > .006 ? (q.st * -at(c, c.k, q.S + 6) > .0012 ? 1 : .84) : .9, Math.min(1, dt * 5))) + (off ? 3 : 0); if (q.v > want && !off) { brake = Math.max(brake, clamp((q.v - want) / 3, 0, 1)); if (q.v > want + .6) gas = 0; }
  }
  const boost = inp.boost && q.bat > 0 && gas > 0 && !off && !brake; q.boost = boost; if (boost) q.bat = Math.max(0, q.bat - dt * 17); else q.bat = Math.min(100, q.bat + dt * (brake > .1 && q.v > 15 ? 11 : 3.2));
  q.idle = !gas && Math.abs(q.v) < 3; q.braking = brake > .1; let acc = gas * push(ph, q.v) * (off ? .55 : 1) - drag(ph) * q.v * q.v * (1 - q.tow * .34); if (boost) acc += 5.4; if (brake > 0) { if (q.v > .4) acc -= brake * BRK * g; else acc -= brake * 6; } else if (!gas) acc -= 3.4 * Math.sign(q.v); acc -= Math.abs(yaw * q.v) * .045; { const so = ph.VMAX * .24; if (off && q.v > so) acc -= (q.v - so) * .85; }
  const v0 = q.v; q.v = Math.max(-ph.back, q.v + acc * dt); if (v0 > .4 && q.v < 0) q.v = 0; if (!gas && !brake && (v0 * q.v <= 0 || Math.abs(q.v) < .08)) q.v = 0; q.acc = acc; // brake first stops the car, then reverses
  q.yaw = yaw; q.h += yaw * dt * Math.sign(q.v || 1); let s = q.h - q.a; while (s > PI) s -= 2 * PI; while (s < -PI) s += 2 * PI; q.a += s * Math.min(1, dt * (off ? 5 : 11)); q.slip = s; q.x -= Math.sin(q.a) * q.v * dt; q.z -= Math.cos(q.a) * q.v * dt; locate(c, q);
  // walls
  q.hit = 0; if (Math.abs(q.o) > lim) { const i = q.i, sg = Math.sign(q.o), ex = q.o - sg * lim; q.x += c.tz[i] * ex; q.z -= c.tx[i] * ex; let rel = q.a - c.h[i]; while (rel > PI) rel -= 2 * PI; while (rel < -PI) rel += 2 * PI; const into = -Math.sin(rel) * sg * Math.sign(q.v || 1); if (into > 0 && !easy) { // glancing blows slide along the wall, hard ones stop the car where it points
      q.hit = into * Math.abs(q.v); if (into < .5) { q.v *= 1 - into * .5; const t = Math.abs(rel) < PI / 2 ? 0 : PI * Math.sign(rel), d = (rel - t) * Math.min(1, dt * 16); q.h -= d; q.a = q.h; } else q.v *= q.hit > 3 ? -.18 : 0; } else if (into > 0) { q.hit = into * Math.abs(q.v); q.v *= 1 - Math.min(.75, into * 1.5); const t = Math.abs(rel) < PI / 2 ? 0 : PI * Math.sign(rel), nh = c.h[i] + t + (rel - t) * .15 + sg * .02; q.h += (nh - (c.h[i] + rel)); q.a = q.h; } q.o = sg * lim; }
  let rel = q.h - c.h[q.i]; while (rel > PI) rel -= 2 * PI; while (rel < -PI) rel += 2 * PI; q.rel = rel; q.wrong = Math.abs(rel) > 2 && q.v > 4 ? q.wrong + dt : 0; q.stuck = q.v < 2 && gas > 0 ? q.stuck + dt : 0;
}
export function rescue(c, q) { const p = spot(c, q.S, clamp(q.o, -3, 3)); q.x = p.x; q.z = p.z; q.h = q.a = p.h; q.v = 0; q.st = 0; q.stuck = q.wrong = 0; q.aim = undefined; locate(c, q); }
// keep two cars apart. others: { S, o, v }
export function rub(c, q, b, laps) { let d = b.S - q.S; d -= Math.round(d / c.len) * c.len; const e = b.o - q.o; const { len, wid } = c.ph; if (Math.abs(d) > len || Math.abs(e) > wid) return 0; const px = len - Math.abs(d), pz = wid - Math.abs(e), i = q.i; let hit = 0; if (pz < px * .75) { const s = (e >= 0 ? -1 : 1) * pz * (q.idle ? 0 : .55); q.x -= c.tz[i] * s; q.z += c.tx[i] * s; hit = .4; } else if (d > 0) { hit = Math.max(0, q.v - b.v); q.x -= c.tx[i] * px * .4; q.z -= c.tz[i] * px * .4; if (q.v > b.v) q.v = Math.max(0, b.v - 1.2); } else if (q.idle) return 0; /* a standing car is never shoved along */ else { q.x += c.tx[i] * px * .25; q.z += c.tz[i] * px * .25; if (q.v < b.v) { hit = (b.v - q.v) * .5; q.v = Math.min(q.v + 3, b.v); } } locate(c, q); return hit; }

/* ---------- computer drivers ---------- */
const rnd = s => { s = (s ^ 0x9e3779b9) >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export class Bots {
  constructor(c, slots, seed, lv, laps) { this.c = c; this.t = 0; this.laps = laps; const R = rnd(seed); this.b = slots.map((s, i) => ({ slot: s, S: gridS(s), o: gridO(s), v: 0, pace: [.72, .84, .94][lv] + (R() - .5) * .05, go: .12 + R() * .3, bias: (R() - .5) * 1.6, ph: R() * 6, side: 0, y: 0, fin: 0 })); }
  // run up to race time T (seconds after the lights go out)
  to(T, ext) { const H = 1 / 30; let n = 0; while (this.t + H <= T && n++ < 9000) { this.step(H, ext); this.t += H; } }
  step(H, ext) {
    const c = this.c, ph = c.ph, BRK = ph.BRK, L5 = ph.len, all = ext ? [...this.b, ...ext] : this.b; for (const b of this.b) {
      if (this.t < b.go || b.off) continue; let want = at(c, c.v, b.S) * (b.k || 1) * (b.pace + .012 * Math.sin(this.t * .13 + b.ph)), tow = 0, aim = at(c, c.o, b.S + 6 + b.v * .3) + b.bias * .5, blk = null; for (const q of all) { if (q === b) continue; let d = q.S - b.S; d -= Math.round(d / c.len) * c.len; if (d > 0 && d < 9 + b.v * .32 && Math.abs(q.o - b.o) < 2.3) { if (!blk || d < blk.d) blk = { d, q }; } if (d > 3 && d < 32 && Math.abs(q.o - b.o) < 1.7) tow = 1; if (Math.abs(d) < L5 + .5 && Math.abs(q.o - b.o) < ph.wid + .55) b.side = q.o > b.o ? -1 : 1, b.sq = .25; }
      if (blk) { const r = blk.q.o > 0 ? -1 : 1; aim = clamp(blk.q.o + r * 2.7, -c.w + 1.2, c.w - 1.2); if (blk.d < L5 + 2.6) want = Math.min(want, blk.q.v - (blk.d < L5 + .5 ? 2.5 : 0) + (Math.abs(b.o - aim) < .7 ? 6 : 0)); } if (b.sq > 0) { b.sq -= H; aim = b.o + b.side * 1.6; }
      aim = clamp(aim, -c.w + 1.1, c.w - 1.1); const rate = Math.min(4.6, 1 + b.v * .09), m = clamp((aim - b.o) * 2.2, -rate, rate); b.y += (m - b.y) * Math.min(1, H * 6); b.o = clamp(b.o + b.y * H, -c.w + 1, c.w - 1);
      let a = b.v < want ? Math.min((want - b.v) * 6, push(ph, b.v) * (.93 + b.pace * .06) * (b.k > 1 ? 2 : 1) - drag(ph) * b.v * b.v * (1 - tow * .3)) : Math.max(-BRK, (want - b.v) * 5); b.brk = a < -6; b.v = Math.max(0, b.v + a * H); const S0 = b.S; b.S += b.v * H / (1 - clamp(at(c, c.k, b.S) * -b.o, -.3, .3)); if (!b.fin && b.S >= this.laps * c.len) b.fin = this.t + H * (this.laps * c.len - S0) / (b.S - S0); if (b.fin) b.pace = Math.max(.5, b.pace - H * .06);
    }
  }
}
export const gearOf = v => Math.min(8, 1 + Math.floor(Math.max(0, v) / 10.6));
