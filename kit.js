// Shared building blocks: materials (with the curved-world bend, rim light) and a mesh kit.
import * as T from './three.min.js';
export const bend = { value: new T.Vector2(0, -0.0016) }, rim = { value: new T.Color('#ffffff') };
export function curved(mat, rimmed, soft) {
  mat.onBeforeCompile = s => {
    s.uniforms.uBend = bend; s.uniforms.uRim = rim;
    s.vertexShader = 'uniform vec2 uBend;\n' + s.vertexShader.replace('#include <project_vertex>',
      '#include <project_vertex>\nfloat bz = min(0., mvPosition.z + 10.); mvPosition.xy += uBend * bz * bz; gl_Position = projectionMatrix * mvPosition;');
    if (rimmed) s.fragmentShader = 'uniform vec3 uRim;\n' + s.fragmentShader.replace('#include <opaque_fragment>',
      'float rf = 1. - saturate(dot(normalize(vNormal), normalize(vViewPosition))); outgoingLight += uRim * diffuseColor.rgb * rf * rf * rf * ' + rimmed.toFixed(2) + ';\n#include <opaque_fragment>');
    if (soft) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float hm = max(max(outgoingLight.r, outgoingLight.g), outgoingLight.b); outgoingLight *= hm * 1.5;\n#include <opaque_fragment>');
  };
  mat.customProgramCacheKey = () => 'bend' + (rimmed || 0) + (soft ? 's' : '');
  return mat;
}
export const LIT = curved(new T.MeshLambertMaterial({ vertexColors: true }), .5);
export const CHAR = curved(new T.MeshLambertMaterial({ vertexColors: true }), 1.5);
export const GLOW = curved(new T.MeshBasicMaterial({ vertexColors: true }));
export const GHOST = curved(new T.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: .62 }));
export const HALO = curved(new T.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false, side: T.DoubleSide }), 0, 1);

export const box = (x, y, z) => new T.BoxGeometry(x, y, z);
export const cyl = (a, b, h, n = 10) => new T.CylinderGeometry(a, b, h, n);
export const ball = (r, n = 12) => new T.SphereGeometry(r, n, Math.max(6, n * .7 | 0));
export const cone = (r, h, n = 10) => new T.ConeGeometry(r, h, n);
export const ring = (r, t, arc = 6.2832, n = 16) => new T.TorusGeometry(r, t, 7, n, arc);
// box with soft, rounded edges
export function rbox(x, y, z, r = .1) {
  r = Math.min(r, x / 2, y / 2, z / 2); const g = new T.BoxGeometry(1, 1, 1, 5, 5, 5), p = g.attributes.position, n = g.attributes.normal, H = [x / 2, y / 2, z / 2], v = [0, 0, 0], q = [0, 0, 0];
  for (let i = 0; i < p.count; i++) {
    for (let a = 0; a < 3; a++) { const s = Math.round((p.getComponent(i, a) + .5) * 5), h = H[a]; v[a] = [-h, -h + r * .3, -h + r, h - r, h - r * .3, h][s]; q[a] = Math.max(-h + r, Math.min(h - r, v[a])); }
    const d = v.map((c, a) => c - q[a]), l = Math.hypot(...d) || 1;
    for (let a = 0; a < 3; a++) { p.setComponent(i, a, q[a] + d[a] / l * r); n.setComponent(i, a, d[a] / l); }
  }
  return g;
}
const tmpC = new T.Color();
export class Kit {
  constructor(ao) { this.l = [[], [], []]; this.g = [[], [], []]; this.h = [[], [], []]; this.ao = ao; }
  add(geo, color, x = 0, y = 0, z = 0, o = {}) {
    const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(...(o.r || [0, 0, 0]))), new T.Vector3(...(o.s || [1, 1, 1])));
    const g = (geo.index ? geo.toNonIndexed() : geo).applyMatrix4(m), c = tmpC.set(color), t = o.glow ? this.g : this.l, p = g.attributes.position.array, n = g.attributes.normal.array;
    for (let i = 0; i < p.length; i++) { t[0].push(p[i]); t[1].push(n[i]); }
    for (let i = 0; i < p.length; i += 3) { const k = this.ao && !o.glow ? .58 + .42 * Math.min(1, Math.max(0, p[i + 1] / this.ao)) : 1; t[2].push(c.r * k, c.g * k, c.b * k); }
    return this;
  }
  // soft light: bright centre fading to nothing. flat = lies on the ground
  halo(color, x, y, z, r, flat, power = .5) {
    const c = tmpC.set(color).multiplyScalar(power), N = 14;
    for (let i = 0; i < N; i++) for (const [q, k] of [[0, 1], [i, 0], [i + 1, 0]]) { const a = q / N * 6.2832, u = k ? 0 : Math.cos(a) * r, w = k ? 0 : Math.sin(a) * r; this.h[0].push(x + u, flat ? y : y + w, flat ? z - w : z); this.h[1].push(0, flat ? 1 : 0, flat ? 0 : 1); this.h[2].push(c.r * k, c.g * k, c.b * k); }
    return this;
  }
  static geo(t) { const g = new T.BufferGeometry(); ['position', 'normal', 'color'].forEach((k, i) => g.setAttribute(k, new T.Float32BufferAttribute(t[i], 3))); return g; }
  build() { const o = []; for (const [t, m] of [[this.l, LIT], [this.g, GLOW], [this.h, HALO]]) if (t[0].length) o.push([Kit.geo(t), m]); return o; }
  mesh(mat) { const g = new T.Group(); for (const [a, m] of this.build()) { if (mat === GHOST && m.blending === T.AdditiveBlending) continue; const q = new T.Mesh(a, mat && m === LIT ? mat : mat === GHOST ? GHOST : m); q.frustumCulled = false; q.castShadow = m === LIT; g.add(q); } return g; }
}
export const inst = parts => { const g = new T.Group(); for (const [a, m] of parts) { const q = new T.Mesh(a, m); q.frustumCulled = false; g.add(q); } return g; };
export { T };
