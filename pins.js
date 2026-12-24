// Ten-pin physics: rigid pins and ball made of spheres, solved with plain arithmetic so every phone gets the same result.
export const LANE = { half: .533, head: -18.29, deck: -19.4, pit: -20.35, wall: .8, oil: -12.2 }, BR = .108;
const G = 9.81, H = 1 / 420, CM = .147, SP = [[.0, .012, .018], [.045, .042], [.085, .055], [.115, .0605], [.15, .055], [.185, .042], [.22, .029], [.255, .0235], [.295, .027], [.345, .0325]];
const BASE = []; for (const [x, z] of [[1, 0], [.5, .866], [-.5, .866], [-1, 0], [-.5, -.866], [.5, -.866]]) BASE.push([x * .021, .007 - CM, z * .021, .007]); for (const s of SP.slice(1)) BASE.push([0, s[0] - CM, 0, s[1]]);
export const SPOT = []; for (let r = 0; r < 4; r++) for (let i = 0; i <= r; i++) SPOT.push([(i - r / 2) * .3048, LANE.head - r * .264]);
const PM = 1.55, IT = 1 / .0135, IA = 1 / .0021, BM = 6.9, IB = 1 / (.4 * BM * BR * BR);
const body = (x, y, z, m) => ({ x, y, z, vx: 0, vy: 0, vz: 0, wx: 0, wy: 0, wz: 0, qx: 0, qy: 0, qz: 0, qw: 1, m: 1 / m, on: false, ax: 0, ay: 1, az: 0, q: 0 });
export class Pins {
  constructor(mask = 1023) { this.p = SPOT.map(([x, z], i) => { const b = body(x, CM, z, PM); b.i = i; b.gone = !(mask >> i & 1); b.it = IT; b.ia = IA; return b; }); this.ball = null; this.t = 0; this.acc = 0; this.hits = 0; this.snd = 0; }
  // release: sideways position, angle, speed, spin (-1 right-to-left … 1)
  roll(x, a, v, s) { const b = this.ball = body(x, BR, 0, BM); b.it = b.ia = IB; b.on = true; b.s = s; b.vx = a * v; b.vz = -v * (1 - a * a / 2); b.path = [[x, 0]]; b.gut = 0; }
  step(dt) { this.acc += dt; while (this.acc >= H) { this.acc -= H; this.sub(); } }
  sub() {
    this.t += H; const b = this.ball; if (b && !b.done) this.rollOn(b); const P = this.p; let any = false;
    for (const p of P) if (p.on && !p.gone) { any = true; p.vy -= G * H; p.wx *= .9994; p.wy *= .9985; p.wz *= .9994; }
    if (b && !b.done && b.z < LANE.head + .5) for (const p of P) if (!p.gone) this.pair(b, p, .32, .1);
    if (any) for (let i = 0; i < 10; i++) { const p = P[i]; if (p.gone) continue; for (let j = i + 1; j < 10; j++) { const q = P[j]; if (q.gone || !(p.on || q.on)) continue; this.pair(p, q, .42, .1); } if (p.on) this.walls(p); }
    for (const p of P) if (p.on && !p.gone) this.move(p); if (b && b.free) this.move(b);
  }
  rollOn(b) {
    if (b.gut) { b.vx *= .98; b.x += (b.gut * (LANE.half + .118) - b.x) * .02; b.y += (.035 - b.y) * .05; b.z += b.vz * H; }
    else {
      if (!b.free) { const k = b.z > LANE.oil ? .035 : b.z > LANE.oil - 2 ? .035 + (LANE.oil - b.z) / 2 * .1 : .135, want = b.s * 1.5, sl = want - b.vx, m = Math.min(1, Math.abs(sl) / .9); b.vx += (sl > 0 ? 1 : -1) * k * G * m * Math.min(1, Math.abs(b.s) * 1.6) * H; b.vz += .12 * H; }
      b.x += b.vx * H; b.z += b.vz * H; b.y = BR; if (Math.abs(b.x) > LANE.half + .01 && b.z > LANE.deck) b.gut = b.x > 0 ? 1 : -1; }
    b.wx = b.vz / BR; b.wz = -b.vx / BR; if ((b.tick = (b.tick || 0) + 1) % 14 === 0 && b.z > LANE.head - .9) b.path.push([b.x, b.z]);
    if (b.z < LANE.deck) { b.y -= (LANE.deck - b.z) * .5; } if (Math.abs(b.x) > LANE.wall - BR) { b.x = Math.sign(b.x) * (LANE.wall - BR); b.vx *= -.3; } if (b.z < LANE.pit) b.done = 1;
  }
  pair(a, b, e, mu) {
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, ba = a.s !== undefined, reach = ba ? BR + .235 : .47; if (dx * dx + dz * dz + dy * dy > reach * reach) return;
    const A = ba ? [[0, 0, 0, BR]] : BASE, B = BASE; let best = 0, n = null; // deepest contact only: stable and quick
    for (let i = ba ? 0 : 6; i < A.length; i++) { const s = A[i], x = a.x + a.ax * s[1], y = a.y + a.ay * s[1], z = a.z + a.az * s[1]; for (let j = 6; j < B.length; j++) { const t = B[j], X = b.x + b.ax * t[1] - x, Y = b.y + b.ay * t[1] - y, Z = b.z + b.az * t[1] - z, r = s[3] + t[3], d2 = X * X + Y * Y + Z * Z; if (d2 < r * r) { const d = Math.sqrt(d2) || 1e-6, pen = r - d; if (pen > best) { best = pen; n = [X / d, Y / d, Z / d, x + X / d * s[3], y + Y / d * s[3], z + Z / d * s[3]]; } } } }
    if (!n) return; if (!b.on) { b.on = true; this.hits++; } if (!a.on) { a.on = true; this.hits++; } const v = this.solve(a, b, n, e, mu); if (v > .8) this.snd = Math.max(this.snd, v); const k = best * .4 / (a.m + b.m); if (!ba) { a.x -= n[0] * k * a.m; a.y -= n[1] * k * a.m; a.z -= n[2] * k * a.m; } else { a.x -= n[0] * k * a.m; a.z -= n[2] * k * a.m; } b.x += n[0] * k * b.m; b.y += n[1] * k * b.m; b.z += n[2] * k * b.m;
  }
  inv(b, x, y, z) { const d = (b.ax * x + b.ay * y + b.az * z) * (b.ia - b.it); return [x * b.it + b.ax * d, y * b.it + b.ay * d, z * b.it + b.az * d]; }
  solve(a, b, n, e, mu) { // impulse between two bodies (a may be null for the floor)
    const rbx = n[3] - b.x, rby = n[4] - b.y, rbz = n[5] - b.z; let vx = b.vx + b.wy * rbz - b.wz * rby, vy = b.vy + b.wz * rbx - b.wx * rbz, vz = b.vz + b.wx * rby - b.wy * rbx, rax = 0, ray = 0, raz = 0; if (a) { rax = n[3] - a.x; ray = n[4] - a.y; raz = n[5] - a.z; vx -= a.vx + (a.s === undefined ? a.wy * raz - a.wz * ray : 0); vy -= a.vy + (a.s === undefined ? a.wz * rax - a.wx * raz : 0); vz -= a.vz + (a.s === undefined ? a.wx * ray - a.wy * rax : 0); }
    const vn = vx * n[0] + vy * n[1] + vz * n[2]; if (vn >= 0) return 0; const K = (x, y, z) => { let c = [rby * z - rbz * y, rbz * x - rbx * z, rbx * y - rby * x], i = this.inv(b, ...c), s = b.m + c[0] * i[0] + c[1] * i[1] + c[2] * i[2]; if (a) { c = [ray * z - raz * y, raz * x - rax * z, rax * y - ray * x]; i = this.inv(a, ...c); s += a.m + c[0] * i[0] + c[1] * i[1] + c[2] * i[2]; } return s; };
    const j = -(1 + (vn < -.25 ? e : 0)) * vn / K(n[0], n[1], n[2]); this.push(a, b, n[0] * j, n[1] * j, n[2] * j, rax, ray, raz, rbx, rby, rbz); let tx = vx - vn * n[0], ty = vy - vn * n[1], tz = vz - vn * n[2]; const tl = Math.sqrt(tx * tx + ty * ty + tz * tz); if (tl > 1e-4) { tx /= tl; ty /= tl; tz /= tl; const f = -Math.min(mu * j, tl / K(tx, ty, tz)); this.push(a, b, tx * f, ty * f, tz * f, rax, ray, raz, rbx, rby, rbz); } return -vn;
  }
  push(a, b, x, y, z, rax, ray, raz, rbx, rby, rbz) { b.vx += x * b.m; b.vy += y * b.m; b.vz += z * b.m; let i = this.inv(b, rby * z - rbz * y, rbz * x - rbx * z, rbx * y - rby * x); b.wx += i[0]; b.wy += i[1]; b.wz += i[2]; if (a) { a.vx -= x * a.m; a.vz -= z * a.m; if (a.s === undefined) { a.vy -= y * a.m; i = this.inv(a, ray * z - raz * y, raz * x - rax * z, rax * y - ray * x); a.wx -= i[0]; a.wy -= i[1]; a.wz -= i[2]; } } }
  walls(p) {
    const R = this.rm(p); let low = 0; for (let i = 0; i < BASE.length; i++) { const s = BASE[i], x = p.x + R[0] * s[0] + p.ax * s[1] + R[6] * s[2], y = p.y + R[1] * s[0] + p.ay * s[1] + R[7] * s[2], z = p.z + R[2] * s[0] + p.az * s[1] + R[8] * s[2], r = s[3]; let f = 0; if (z < LANE.deck) f = -.42; else if (Math.abs(x) > LANE.half) f = -.085;
      if (y - r < f) { if (f - (y - r) > .05 && f < 0) { } const pen = f - (y - r); if (pen < .09 || f === -.42) { this.solve(null, p, [0, 1, 0, x, f, z], .28, f ? .5 : .22); if (pen > low) low = pen; } }
      if (Math.abs(x) + r > LANE.wall) { const g = x > 0 ? 1 : -1; this.solve(null, p, [-g, 0, 0, g * LANE.wall, y, z], .52, .2); p.x -= g * Math.min(.01, Math.abs(x) + r - LANE.wall) * .5; } if (z - r < LANE.pit) { this.solve(null, p, [0, 0, 1, x, y, LANE.pit], .12, .5); p.z += Math.min(.01, LANE.pit - z + r) * .5; } }
    p.y += low * .35;
  }
  rm(p) { const { qx: x, qy: y, qz: z, qw: w } = p; return [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)]; }
  move(p) {
    p.x += p.vx * H; p.y += p.vy * H; p.z += p.vz * H; const { wx, wy, wz, qx, qy, qz, qw } = p, h = H / 2; let a = qx + h * (wx * qw + wy * qz - wz * qy), b = qy + h * (wy * qw + wz * qx - wx * qz), c = qz + h * (wz * qw + wx * qy - wy * qx), d = qw - h * (wx * qx + wy * qy + wz * qz); const l = 1 / Math.sqrt(a * a + b * b + c * c + d * d); p.qx = a * l; p.qy = b * l; p.qz = c * l; p.qw = d * l; p.ax = 2 * (p.qx * p.qy - p.qz * p.qw); p.ay = 1 - 2 * (p.qx * p.qx + p.qz * p.qz); p.az = 2 * (p.qy * p.qz + p.qx * p.qw);
    const e = p.vx * p.vx + p.vy * p.vy + p.vz * p.vz + (wx * wx + wy * wy + wz * wz) * .01; if (e < .0035) { if (++p.q > 60 && p.ay > .992) { p.on = false; p.vx = p.vy = p.vz = p.wx = p.wy = p.wz = 0; p.q = 0; } } else p.q = 0;
  }
  up(p) { return !p.gone && p.ay > .9 && p.y > CM * .75 && Math.abs(p.x) < LANE.half + .03 && p.z > LANE.deck - .02; }
  mask() { let m = 0; for (const p of this.p) if (this.up(p)) m |= 1 << p.i; return m; }
  quiet() { return this.p.every(p => p.gone || !p.on || !this.up(p) || p.q > 25); }
  // run to the end at once
  finish() { let n = 0; while (n++ < 420 * 9 && !this.over()) this.sub(); return this.mask(); }
  over() { const b = this.ball; return b && b.done && (this.t - (b.dt || (b.dt = this.t)) > 1.1) && (this.quiet() || this.t - b.dt > 3.4); }
}
export function path(x, a, v, s) { const P = new Pins(0); P.roll(x, a, v, s); let n = 0; while (n++ < 5000 && !P.ball.done && P.ball.z > LANE.head) P.sub(); return P.ball; }
// angle that brings the ball to sideways position tx at the head pin
export function solveAim(x, v, s, tx, z = LANE.head) { let lo = -.12, hi = .12; for (let i = 0; i < 15; i++) { const m = (lo + hi) / 2, b = path(x, m, v, s), g = b.gut ? b.gut * 9 : b.x; (g < tx) ? lo = m : hi = m; } return (lo + hi) / 2; }
