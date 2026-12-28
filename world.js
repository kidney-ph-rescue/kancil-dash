// The scene: zones, lighting, shadows, camera and everything that moves.
import { T, bend, rim, curved, GLOW, HALO, LIT, Kit, box, ball, inst } from './kit.js';
import { LANE, RAMP, VIEW, ZONE, rng, speedAt, sea as seaAt, shoreOf, isSea } from './course.js';
import { SCN2, longT, lowT, highT, THEMED, jelly, volcano, planets } from './maps.js';
import { boat, seaLow, seaHigh, SEA, reef, school, turtle, dolphin, ropes, shore, wakeKit, LEVEL, DEEP } from './ocean.js';
import { character, pose, setRide, SKINS } from './models.js';
import { RIDES } from './rides.js';
import { truck, low, high, timun, wauKit, PW, SCN, arch, gate, vines, sea, hills, skyline, cloud } from './props.js';
export { SKINS, RIDES };
Object.assign(SCN, SCN2);
export const ZONES = ['kampung', 'pantai', 'laut', 'pasar', 'hutan', 'bandar', 'teh', 'gurun', 'lautmalam', 'salji', 'gula', 'berapi', 'angkasa'], ZNAME = ['Kampung', 'Pantai', 'Laut', 'Pasar Malam', 'Hutan', 'Bandar', 'Ladang Teh', 'Gurun', 'Laut Malam', 'Salji', 'Dunia Gula', 'Gunung Berapi', 'Angkasa'];
const LOOK = {
  kampung: { top: '#1f8fe0', low: '#ffe9b8', ground: '#86cf4f', walk: '#e9c48a', road: '#ffffff', hemi: '#ffffff', under: '#a9c06a', sun: '#fff0c8', far: '#8fc9a0', cloud: '#ffffff', glow: '#fff3c4', rim: '#fff2c9', hi: 2.0, si: 2.7, sy: .52, hill: 1, city: 0 },
  pantai: { top: '#1a9be8', low: '#d9f6f2', ground: '#f6dfa4', walk: '#fff0cc', road: '#fff6e8', hemi: '#ffffff', under: '#e6cf98', sun: '#fff6dc', far: '#a5dbe2', cloud: '#ffffff', glow: '#ffffff', rim: '#ffffff', hi: 2.1, si: 2.8, sy: .7, hill: .35, city: 0 },
  laut: { top: '#0f7fd8', low: '#c4f0f4', ground: '#f3dca2', walk: '#fff0cc', road: '#fff6e8', hemi: '#ffffff', under: '#7fd0d8', sun: '#fff6dc', far: '#8accdc', cloud: '#ffffff', glow: '#ffffff', rim: '#e6ffff', hi: 2.2, si: 2.8, sy: .62, hill: .3, city: 0 },
  pasar: { top: '#17123f', low: '#a3407c', ground: '#55407a', walk: '#8f6a96', road: '#a493c8', hemi: '#c3b0ff', under: '#8a4a62', sun: '#ffb68a', far: '#5a2c70', cloud: '#7a4a94', glow: '#ff9ac0', rim: '#ffb0e0', hi: 2.1, si: 1.5, sy: .3, hill: .4, city: .55 },
  hutan: { top: '#2f9d9a', low: '#d8f2c0', ground: '#4c9a4c', walk: '#9c8a5e', road: '#dfe6d2', hemi: '#efffe6', under: '#4f8a52', sun: '#fff3b0', far: '#6fb79a', cloud: '#eafff2', glow: '#fbffc8', rim: '#eaffb8', hi: 1.9, si: 2.4, sy: .6, hill: 1.35, city: 0 },
  bandar: { top: '#3d3a9c', low: '#ffa56e', ground: '#7a749c', walk: '#c6bcd4', road: '#e6d6e6', hemi: '#ffe0d0', under: '#6a5c92', sun: '#ffc490', far: '#a8628e', cloud: '#ffc4a4', glow: '#ffe08a', rim: '#ffc79a', hi: 2.0, si: 2.4, sy: .22, hill: 0, city: 1 },
  teh: { top: '#3f9fd8', low: '#e6f6d8', ground: '#6dbb4a', walk: '#d9b27a', road: '#fff4e0', hemi: '#f6ffe8', under: '#8ab85a', sun: '#fff2c4', far: '#6fae72', cloud: '#ffffff', glow: '#fffbe0', rim: '#f4ffd0', hi: 2.0, si: 2.5, sy: .58, hill: 1.55, city: 0 },
  gurun: { top: '#e58a3c', low: '#ffe2a4', ground: '#eebf72', walk: '#e0a860', road: '#ffdca8', hemi: '#fff0d0', under: '#d99a50', sun: '#ffdf9a', far: '#d9935c', cloud: '#ffe9c4', glow: '#fff0b0', rim: '#ffd890', hi: 2.0, si: 2.9, sy: .44, hill: .75, city: 0, rb: 1.25 },
  lautmalam: { top: '#070f38', low: '#2f5fa0', ground: '#7d86b0', walk: '#8f98c0', road: '#a9b0e0', hemi: '#9fc0ff', under: '#3f6fa8', sun: '#bcd4ff', far: '#27417c', cloud: '#4a62a0', glow: '#e8f2ff', rim: '#9fe0ff', water: '#0b3f9a', hi: 2.0, si: 1.5, sy: .62, hill: .3, city: 0, star: 1 },
  salji: { top: '#5fa8e6', low: '#f1f8ff', ground: '#f4faff', walk: '#e4f0fa', road: '#d6e8fb', hemi: '#ffffff', under: '#c4d8ee', sun: '#fff4e2', far: '#b4d2ea', cloud: '#ffffff', glow: '#ffffff', rim: '#e8f6ff', hi: 1.9, si: 2.1, sy: .4, hill: 1.5, city: 0, rb: 2.7 },
  gula: { top: '#ff8fc8', low: '#fff0d6', ground: '#a8ecc8', walk: '#ffe08a', road: '#ffb0da', hemi: '#fff2fa', under: '#ffc0dc', sun: '#fff0d8', far: '#f7a8d4', cloud: '#fff4fb', glow: '#fff6d0', rim: '#ffe0f4', hi: 2.1, si: 2.4, sy: .5, hill: 1, city: 0, rb: 3.1 },
  berapi: { top: '#2a1020', low: '#c8482c', ground: '#5a4650', walk: '#6d555c', road: '#c9a8a8', hemi: '#ffc0a0', under: '#8a3a2a', sun: '#ffab70', far: '#5a2430', cloud: '#6a3a40', glow: '#ff9a4a', rim: '#ff9a5a', hi: 2.7, si: 2.1, sy: .16, hill: .35, city: 0, vol: 1, rb: 1.35 },
  angkasa: { top: '#080622', low: '#4a2f8a', ground: '#8f88b4', walk: '#a59fd0', road: '#a498ff', hemi: '#cfc4ff', under: '#6a5aa8', sun: '#e8e0ff', far: '#2c2160', cloud: '#2c2160', glow: '#b8a4ff', rim: '#c8b0ff', hi: 2.1, si: 2.0, sy: 1.6, hill: .25, city: 0, star: 1, space: 1, rb: 1.9 },
};
const COLS = ['top', 'low', 'ground', 'walk', 'road', 'hemi', 'under', 'sun', 'far', 'cloud', 'glow', 'rim', 'water'], NUMS = ['hi', 'si', 'sy', 'hill', 'city', 'star', 'space', 'vol', 'rb'], DEF = { water: '#12a3cf', star: 0, space: 0, vol: 0, rb: 1 };
// what drifts through the air: colours, sideways, up, size x and y, how many
const AIR = { salji: [['#ffffff', '#e6f4ff'], 1.2, -2.4, 1.7, 1.7, 110], gula: [['#ff5f9e', '#ffd23f', '#5fd0f0', '#7be07a', '#ffffff'], .5, -1.5, 1, 3, 60], berapi: [['#ffb02e', '#ff6a14', '#ffe27a'], .8, 2.2, 1.3, 1.3, 80], gurun: [['#ffe6b0', '#f2c888'], 6.5, -.2, 2.6, .5, 60], teh: [['#7fd05a', '#b8e07a', '#ffffff'], 1.6, -.9, 1.3, .7, 26], hutan: [['#f4ff9a', '#d8ff7a'], .5, .25, .7, .7, 34], lautmalam: [['#7ff5ff', '#a4ffe0'], .3, .5, .7, .7, 60], angkasa: [['#ffffff', '#c8b0ff', '#8ff0ff'], .2, .1, .6, .6, 60] };

function canvasTex(w, h, paint, rx, ry) { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h, rng(5)); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
const roadPaint = (g, w, h, R) => {
  g.fillStyle = '#5d596b'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 5200; i++) { const v = R(); g.fillStyle = v < .5 ? 'rgba(255,255,255,.045)' : 'rgba(0,0,0,.06)'; g.fillRect(R() * w, R() * h, 1 + R() * 3, 1 + R() * 3); }
  for (let i = 0; i < 16; i++) { const x = R() * w, y = R() * h, r = 24 + R() * 70, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(20,14,30,.12)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
  const px = w / 7.5; for (const l of [-1, 0, 1]) for (const s of [-.55, .55]) { const x = w / 2 + (l * LANE + s) * px, q = g.createLinearGradient(x - 16, 0, x + 16, 0); q.addColorStop(0, 'rgba(20,14,30,0)'); q.addColorStop(.5, 'rgba(20,14,30,.16)'); q.addColorStop(1, 'rgba(20,14,30,0)'); g.fillStyle = q; g.fillRect(x - 16, 0, 32, h); }
  g.strokeStyle = 'rgba(20,14,30,.3)'; g.lineWidth = 1.6; for (let i = 0; i < 5; i++) { let x = R() * w, y = R() * h; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 6; j++) g.lineTo(x += (R() - .5) * 44, y += R() * 32); g.stroke(); }
  g.fillStyle = '#3f3b4a'; g.beginPath(); g.arc(w * .5, h * .3, 21, 0, 7); g.fill(); g.strokeStyle = '#7a7588'; g.lineWidth = 3; g.beginPath(); g.arc(w * .5, h * .3, 17, 0, 7); g.stroke(); for (let i = -2; i <= 2; i++) g.fillRect(w * .5 - 11, h * .3 + i * 6, 22, 2);
  g.fillStyle = '#ffd766'; g.fillRect(9, 0, 7, h); g.fillRect(w - 16, 0, 7, h);
  g.fillStyle = '#fbf6ec'; for (const x of [-LANE / 2, LANE / 2]) for (let y = 0; y < h; y += h / 4) { g.fillRect(w / 2 + x * px - 4, y + 40, 8, h / 8); }
};
const walkPaint = (g, w, h, R) => { g.fillStyle = '#f4efe6'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { g.fillStyle = `rgba(90,60,40,${.05 + R() * .13})`; g.fillRect(x * w / 4 + (y % 2 ? w / 8 : 0) + 2, y * h / 8 + 2, w / 4 - 4, h / 8 - 4); } g.fillStyle = 'rgba(70,45,30,.22)'; for (let y = 0; y < 8; y++) g.fillRect(0, y * h / 8 - 1, w, 2); };
const groundPaint = (g, w, h, R) => { g.fillStyle = '#eeeeee'; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { const x = R() * w, y = R() * h, r = 14 + R() * 44; for (const [ox, oy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) { const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); q.addColorStop(0, i % 2 ? 'rgba(255,255,255,.4)' : 'rgba(40,60,30,.13)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2); } } for (let i = 0; i < 420; i++) { g.fillStyle = i % 3 ? 'rgba(30,60,20,.16)' : 'rgba(255,255,255,.35)'; g.fillRect(R() * w, R() * h, 2, 3 + R() * 5); } };
const kerbPaint = (g, w, h) => { g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, w, h); g.fillStyle = '#2d2a35'; g.fillRect(0, 0, w, h / 2); };

// land disappears where the sea is, and the sea only shows there
const seaR = { value: new T.Vector2(1e4, 1e4) };
const clipSea = (mat, inside) => { const old = mat.onBeforeCompile; mat.onBeforeCompile = s => { old(s); s.uniforms.uSea = seaR; s.vertexShader = 'varying float vZw;\n' + s.vertexShader.replace('#include <project_vertex>', 'vZw = (modelMatrix * vec4(transformed, 1.)).z;\n#include <project_vertex>'); s.fragmentShader = 'varying float vZw;uniform vec2 uSea;\n' + s.fragmentShader.replace('void main() {', 'void main() {\nbool wet = vZw < uSea.x && vZw > uSea.y; if (' + (inside ? '!wet' : 'wet') + ') discard;'); }; mat.customProgramCacheKey = () => 'sea' + inside; return mat; };
const wavePaint = (g, w, h, R) => { g.fillStyle = '#e4f7fa'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { const x = R() * w, y = R() * h, r = 20 + R() * 46; for (const [ox, oy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) { const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); q.addColorStop(0, i % 2 ? 'rgba(255,255,255,.5)' : 'rgba(20,110,150,.26)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x + ox - r, y + oy - r, r * 2, r * 2); } } };
// bright net of light, tiles in both directions
const netPaint = (g, w, h, R) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const P = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) P.push([(i + .15 + R() * .7) * w / 5, (j + .15 + R() * .7) * h / 5]); const im = g.getImageData(0, 0, w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let a = 1e9, b = 1e9; for (const [px, py] of P) { let dx = Math.abs(px - x), dy = Math.abs(py - y); dx = Math.min(dx, w - dx); dy = Math.min(dy, h - dy); const q = Math.hypot(dx, dy); if (q < a) { b = a; a = q; } else if (q < b) b = q; } const v = Math.max(0, 1 - (b - a) / (w * .11)) ** 2.6 * 235; const k = (y * w + x) * 4; im.data[k] = v * .8; im.data[k + 1] = v * .97; im.data[k + 2] = v; } g.putImageData(im, 0, 0); };

export class World {
  constructor(canvas) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.dpr = Math.min(devicePixelRatio || 1, 2); r.setPixelRatio(this.dpr); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    const s = this.s = new T.Scene(); s.fog = new T.Fog('#ffe6b0', 48, VIEW - 4); this.cam = new T.PerspectiveCamera(60, 1, .1, 420);
    this.hemi = new T.HemisphereLight(); const sun = this.sun = new T.DirectionalLight(); sun.position.set(9, 19, 2); sun.target.position.set(0, 0, -12); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 20, bottom: -26, near: 1, far: 60 }); sun.shadow.bias = -.0008; sun.shadow.normalBias = .04; sun.shadow.radius = 3; s.add(this.hemi, sun, sun.target);
    this.L = {}; for (const c of COLS) this.L[c] = new T.Color(); rim.value = this.L.rim;
    this.sky = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { a: { value: this.L.top }, b: { value: this.L.low }, g: { value: this.L.glow }, p: { value: new T.Vector2(.3, .5) }, asp: { value: 1 }, hz: { value: .1 } }, vertexShader: 'varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: 'varying vec2 u;uniform vec3 a,b,g;uniform vec2 p;uniform float asp,hz;void main(){vec2 d=(u-p)*vec2(asp,1.);float r=length(d);vec3 c=mix(b,a,smoothstep(hz,hz+.95,u.y));c+=g*(exp(-r*3.2)*.34+exp(-r*9.)*.4);c=mix(c,mix(g,vec3(1.),.6),smoothstep(.105,.095,r));gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' });
    const sky = new T.Mesh(new T.PlaneGeometry(2, 2), this.sky); sky.frustumCulled = false; sky.renderOrder = -10; s.add(sky);
    // distance: hills, skyline, clouds
    const flat = (kit, k, col) => { const m = new T.Mesh(Kit.geo(kit[k]), new T.MeshBasicMaterial({ color: col, fog: false, vertexColors: true })); m.frustumCulled = false; s.add(m); return m; };
    this.hillA = flat(hills(3), 'g', this.L.far); this.hillB = flat(hills(8), 'g', this.L.far); this.city = flat(skyline(), 'g', this.L.far); this.hillA.position.z = -190; this.hillB.position.z = -165; this.city.position.z = -180; for (const m of [this.hillA, this.hillB, this.city]) { m.renderOrder = -8; m.material.depthWrite = false; m.material.color = new T.Color(); }
    this.cm = new T.MeshLambertMaterial({ fog: false, transparent: true, opacity: .93 }); this.clouds = []; for (let i = 0; i < 7; i++) { const g = Kit.geo(cloud(i + 2).l), m = new T.Mesh(g, this.cm); m.frustumCulled = false; m.position.set(-95 + i * 32, 33 + (i * 7) % 22, -205); m.scale.setScalar(1.1 + (i % 3) * .5); m.renderOrder = -9; s.add(m); this.clouds.push(m); }
    this.vol = flat(volcano(), 'g', this.L.far); this.plan = flat(planets(), 'g', this.L.far); for (const m of [this.vol, this.plan]) { m.renderOrder = -8.5; m.material.depthWrite = false; m.material.color = new T.Color('#ffffff'); m.visible = false; } this.vol.position.z = -205; this.plan.position.set(0, 60, -210);
    const sg = new T.BufferGeometry(), sp = [], R0 = rng(41); for (let i = 0; i < 320; i++) sp.push((R0() - .5) * 420, R0() * 190 - 10, -230); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); this.stars = new T.Points(sg, new T.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); this.stars.frustumCulled = false; this.stars.renderOrder = -9.5; s.add(this.stars);
    // ground
    const strip = (w, x, y, mat, tilt) => { const g = new T.PlaneGeometry(w, 176, 1, 70).rotateX(-Math.PI / 2); if (tilt) g.rotateZ(tilt); const m = new T.Mesh(g, mat); m.position.set(x, y, -68); m.frustumCulled = false; m.receiveShadow = true; s.add(m); return m; }, M = map => curved(new T.MeshLambertMaterial({ map }));
    this.tx = [[canvasTex(256, 256, groundPaint, 16, 176 / 10), 10], [canvasTex(512, 1024, roadPaint, 1, 176 / 28), 28], [canvasTex(128, 256, walkPaint, 1, 176 / 4), 4], [canvasTex(8, 64, kerbPaint, 1, 176 / 2.4), 2.4]];
    this.gm = M(this.tx[0][0]); this.rm = M(this.tx[1][0]); this.wm = M(this.tx[2][0]); this.km = M(this.tx[3][0]); this.gm.color = this.L.ground; this.rm.color = new T.Color(); this.wm.color = this.L.walk; for (const m of [this.gm, this.rm, this.wm, this.km]) clipSea(m, false);
    strip(160, 0, -.05, this.gm); strip(7.5, 0, 0, this.rm); for (const q of [-1, 1]) { strip(1.9, q * 4.95, .2, this.wm); strip(.26, q * 3.88, .21, this.km); strip(.21, q * 3.75, .105, this.km, q * Math.PI / 2); strip(.25, q * 5.9, .08, this.wm, -q * Math.PI / 2); }
    // sea: sandy bed, dancing light, clear water, glints
    const wt = this.wt = canvasTex(256, 256, wavePaint, 14, 176 / 11), n1 = this.n1 = canvasTex(160, 160, netPaint, 20, 176 / 8), n2 = this.n2 = canvasTex(160, 160, netPaint, 34, 176 / 4.7); const bed = canvasTex(256, 256, groundPaint, 16, 176 / 10); this.tx.push([bed, 10]);
    const lay = (y, o, C = T.MeshLambertMaterial, ro) => { const m = strip(160, 0, y, clipSea(curved(new C(o)), true)); if (ro) { m.renderOrder = ro; } this.sea.push(m); return m; }, add = { blending: T.AdditiveBlending, transparent: true, depthWrite: false }; this.sea = [];
    lay(DEEP, { map: bed, color: '#ffe9b8' }); this.sl = lay(DEEP + .03, { map: n1, opacity: .34, ...add }, T.MeshBasicMaterial, -3); lay(LEVEL, { map: wt, transparent: true, opacity: .66, depthWrite: false }, T.MeshLambertMaterial, -2).material.color = this.L.water; lay(LEVEL + .015, { map: n2, opacity: .17, ...add }, T.MeshBasicMaterial, -1); for (const m of this.sea.slice(1, 2)) m.receiveShadow = false;
    this.proto = {}; this.free = {}; this.live = new Map(); this.sc = []; this.scGen = -22;
    this.coinM = timun().build().map(([g, m]) => { const i = new T.InstancedMesh(g, m, 180); i.frustumCulled = false; s.add(i); return i; });
    const inm = (geo, mat, n) => { const m = new T.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.count = 0; s.add(m); return m; }, one = (x, y, z) => { const k = new Kit(); k.add(box(x, y, z), '#ffffff', 0, 0, 0, { glow: 1 }); return Kit.geo(k.g); };
    this.shine = inm(Kit.geo(new Kit().halo('#d8ff9a', 0, 0, 0, .85, 0, .36).h), HALO, 180);
    this.pm = inm(one(.09, .09, .09), GLOW, 130); for (let i = 0; i < 130; i++) this.pm.setColorAt(i, new T.Color('#fff')); this.parts = [];
    this.lm = inm(one(.03, .03, 5), curved(new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .4, blending: T.AdditiveBlending, depthWrite: false, fog: false })), 34); this.lines = Array.from({ length: 34 }, (_, i) => ({ x: (i % 2 ? 1 : -1) * (4.4 + (i * 1.7) % 5), y: .6 + (i * 2.3) % 7, z: -(i * 11) % 100 }));
    this.am = inm(one(.07, .07, .02), GLOW, 110); for (let i = 0; i < 110; i++) this.am.setColorAt(i, new T.Color('#fff')); this.air = Array.from({ length: 110 }, (_, i) => ({ x: (i * 7.3) % 22 - 11, y: (i * 3.7) % 10, z: -(i * 5.9) % 48 + 4, p: i }));
    this.croc = this.buaya(); s.add(this.croc); this.croc.visible = false; this.wake = wakeKit().mesh(); s.add(this.wake); this.wake.visible = false; this.kite = wauKit(1).mesh(); s.add(this.kite); this.kite.visible = false;
    this.blob = new T.Mesh(new T.CircleGeometry(.66, 24).rotateX(-Math.PI / 2), curved(new T.MeshBasicMaterial({ color: '#120d18', transparent: true, opacity: .2, depthWrite: false }))); s.add(this.blob);
    this.bub = new T.Mesh(ball(1.1, 24), new T.MeshLambertMaterial({ color: '#ffe0a8', emissive: '#6a4a20', transparent: true, opacity: .3, depthWrite: false })); s.add(this.bub); this.bub.visible = false;
    this.ghosts = new Map(); this.shake = 0; this.cx = 0; this.cy = 0; this.mix = 0; this.o = new T.Object3D(); this.vo = 0; this.spin = 0; this.kick = 0;
    this.skin = -1; this.setSkin(0); this.resize(); addEventListener('resize', () => this.resize());
  }
  buaya() {
    const g = new T.Group(), b = new Kit(), G1 = '#46a35f', G2 = '#2b7547', Y = '#f1edb0', top = new T.Group(), k = new Kit(), arms = [];
    b.add(ball(.8, 20), G1, 0, .78, .9, { s: [.95, .72, 1.5] }); b.add(ball(.74, 18), Y, 0, .64, .82, { s: [.9, .62, 1.5] }); for (let i = 0; i < 6; i++) for (const x of [-.2, .2]) b.add(ball(.13, 7), G2, x, 1.33 - Math.abs(i - 2) * .07, .05 + i * .36, { s: [.7, 1.25, 1] }); for (let i = 0; i < 7; i++) b.add(ball(.42 - i * .05, 12), i % 2 ? G2 : G1, 0, .66, 2 + i * .3); b.add(ball(.42, 14), '#c8252c', 0, 1.12, .1, { s: [1.15, .4, .7] });
    top.position.set(0, .98, -.1); k.add(ball(1, 16), G1, 0, .08, -.8, { s: [.5, .24, .95] }); k.add(ball(.3, 12), G1, 0, .2, -1.5, { s: [1.1, .7, .8] }); for (const x of [-1, 1]) { k.add(ball(.06, 8), G2, x * .14, .38, -1.6); k.add(ball(.21, 12), G1, x * .29, .33, -.12); k.add(ball(.16, 12), '#fff6c8', x * .31, .38, -.24); k.add(ball(.08, 10), '#1c1410', x * .32, .38, -.37); for (let i = 0; i < 6; i++) k.add(ball(1, 5), '#ffffff', x * (.4 - i * .025), -.1, -.3 - i * .24, { s: [.05, .13, .06] }); } top.add(k.mesh()); b.add(ball(1, 14), Y, 0, .74, -.85, { s: [.46, .13, .88] });
    for (const x of [-1, 1]) { const a = new T.Group(), q = new Kit(); a.position.set(x * .68, .55, .4); q.add(ball(.2, 10), G1, x * .06, -.15, -.1, { s: [1, 1.7, 1] }); q.add(ball(.17, 10), G2, x * .1, -.45, -.2, { s: [1.2, .5, 1.4] }); a.add(q.mesh()); g.add(a); arms.push(a); }
    g.add(b.mesh(), top); g.scale.setScalar(.66); g.userData = { jaw: top, arms }; return g;
  }
  resize() { const w = innerWidth, h = innerHeight; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.tall = w < h; this.fov = this.tall ? 64 : 50; this.cam.updateProjectionMatrix(); this.sky.uniforms.asp.value = w / h; }
  setSkin(i) { if (i === this.skin) return; if (this.me) this.me.removeFromParent(); this.skin = i; this.me = character(i); setRide(this.me, this.ride || 0); this.s.add(this.me); this.spin = .9; }
  setRide(i) { if (i === this.ride) return; this.ride = i; setRide(this.me, i); this.spin = .9; }
  take(key, make) { const f = this.free[key]; let m = f && f.pop(); if (!m) { m = inst(this.proto[key] || (this.proto[key] = make())); m.userData.key = key; m.userData.lit = m.children.filter(c => c.material === LIT); this.s.add(m); } m.visible = true; m.rotation.set(0, 0, 0); m.position.set(0, 0, 0); m.scale.setScalar(1); return m; }
  give(m) { m.visible = false; (this.free[m.userData.key] || (this.free[m.userData.key] = [])).push(m); }
  cast(m, z) { const on = z > -44 && z < 14; if (m.userData.on !== on) { m.userData.on = on; for (const c of m.userData.lit) c.castShadow = on; } }
  reset() { for (const m of this.live.values()) this.give(m); this.live.clear(); for (const e of this.sc) this.give(e.m); this.sc = []; this.scGen = -22; this.parts = []; this.croc.visible = false; this.cx = 0; this.cy = 0; this.crocZ = 9; this.fall = 0; this.kick = 0; for (const g of this.ghosts.values()) this.s.remove(g.k); this.ghosts.clear(); this.ld = undefined; }
  // jump the camera to another runner without rebuilding everything
  cut() { for (const e of this.sc) this.give(e.m); this.sc = []; this.scGen = null; for (const m of this.live.values()) this.give(m); this.live.clear(); this.parts = []; }
  scenery(d) {
    if (this.scGen === null || d < this.scGen - VIEW - 60 || d > this.scGen + 40) { for (const e of this.sc) this.give(e.m); this.sc = []; this.scGen = Math.floor((d - 22) / 7.5) * 7.5; }
    while (this.scGen < d + VIEW + 5) {
      const g = this.scGen, zi = Math.floor(Math.max(0, g) / ZONE) % ZONES.length, z = ZONES[zi], n = Math.round(g / 7.5), R = rng(n * 131 + 77), list = SCN[z], put = (m, dd) => this.sc.push({ m, d: dd });
      if (g >= ZONE && Math.floor(g / ZONE) !== Math.floor((g - 7.5) / ZONE)) put(this.take('gate', () => gate().build()), g);
      if (isSea(Math.floor(Math.max(0, g) / ZONE))) { this.seaside(g, n, R, put); this.scGen += 7.5; continue; }
      for (const side of [-1, 1]) {
        if (z === 'pantai' && side > 0) { put(this.take('sea', () => sea().build()), g); if (n % 5 === 0) { const m = this.take(z + 3, () => list[3]().build()); m.position.x = 8.4; put(m, g + 3); } continue; }
        const i = Math.floor(R() * list.length), out = z === 'bandar' && i < 4 ? 8.6 : z === 'pasar' ? 6.1 : z === 'hutan' && !i ? 9 : 7.7, m = this.take(z + i, () => list[i]().build()); m.position.x = side * (out + R() * 1.3); m.rotation.y = side < 0 ? Math.PI : 0; put(m, g + (side > 0 ? 3 : 0));
        if (!this.lite && (z !== 'pasar' || n % 2)) { const L2 = z === 'pasar' ? SCN.bandar : list, j = Math.floor(R() * (z === 'pasar' ? 4 : L2.length)), q = this.take((z === 'pasar' ? 'bandar' : z) + j, () => L2[j]().build()); q.position.x = side * (15.5 + R() * 5); q.rotation.y = side < 0 ? Math.PI : 0; put(q, g + 2); }
      }
      if (z === 'pasar' && n % 3 === 0) put(this.take('arch', () => arch().build()), g); if (z === 'hutan' && n % 5 === 2) put(this.take('vines', () => vines().build()), g);
      this.scGen += 7.5;
    }
    this.sc = this.sc.filter(e => { if (e.d < d - 14) { this.give(e.m); return false; } e.m.position.z = -(e.d - d); if (e.go) e.go(e.m, this.t); if (!e.low) this.cast(e.m, e.m.position.z); return true; });
  }
  // one 7.5 m piece of open sea
  seaside(g, n, R, put) {
    const z = Math.floor(g / ZONE), [a, b] = shoreOf(z), inn = g > a + 9 && g < b - 9; if (Math.floor((g - 7.5) / ZONE) !== z) put(this.take('shoreIn', () => shore(1).build()), a); if (g + 7.5 >= (z + 1) * ZONE) put(this.take('shoreOut', () => shore(-1).build()), b);
    if (g > a + 5 && g < b - 5) put(this.take('ropes', () => ropes().build()), g); if (!inn) return;
    if (z % ZONES.length === 8 && !this.lite) for (const s of [-1, 1]) { const q = this.take('jelly', () => jelly().build()), x = s * (2.6 + R() * 4), ph = R() * 6; put(q, g + R() * 6); const e = this.sc[this.sc.length - 1]; e.low = 1; e.go = (m, t) => { m.position.x = x; m.position.y = -1.2 + Math.sin(t * .9 + ph) * .5; m.scale.set(1 + Math.sin(t * 2.4 + ph) * .1, 1 - Math.sin(t * 2.4 + ph) * .1, 1 + Math.sin(t * 2.4 + ph) * .1); }; }
    for (const s of [-1, 1]) {
      if ((n + (s > 0)) % 2) { const v = Math.floor(R() * 5), m = this.take('reef' + v, () => reef(v).build()); m.position.set(s * (4.9 + R() * 1.6), DEEP, 0); m.rotation.y = R() * 6; put(m, g + R() * 3); this.sc[this.sc.length - 1].low = 1; }
      if (R() < .62) { const i = [0, 0, 1, 1, 3, 3, 5, 5, 4, 2][Math.floor(R() * 10)], q = this.take('isle' + i, () => SEA[i]().build()); q.position.x = s * (i === 4 ? 6 + R() * 2 : i === 5 ? 10 + R() * 2 : 9 + R() * 4); q.rotation.y = s < 0 ? Math.PI : 0; const y0 = q.position.y, ph = R() * 6, sway = i === 1 || i === 4; put(q, g + 2); if (sway) this.sc[this.sc.length - 1].go = (m, t) => { m.position.y = y0 + Math.sin(t * 1.7 + ph) * .1; m.rotation.z = Math.sin(t * 1.3 + ph) * .07; }; }
      if (!this.lite && R() < .34) { const i = [0, 0, 1, 5, 0, 1, 3, 2][Math.floor(R() * 8)], q = this.take('isle' + i, () => SEA[i]().build()); q.position.x = s * (19 + R() * 9); put(q, g + 4); }
      const f = R(), ph = R() * 6, x0 = s * (2.2 + R() * 2.6); if (f < .4) { const i = Math.floor(R() * 3), q = this.take('school' + i, () => school(i).build()); put(q, g + 3); this.sc[this.sc.length - 1].go = (m, t) => { m.position.x = x0 + Math.sin(t * .8 + ph) * .8; m.position.y = -1.9 + Math.sin(t * 1.1 + ph) * .3; m.rotation.y = Math.cos(t * .8 + ph) * -.5; }; this.sc[this.sc.length - 1].low = 1; }
      else if (f < .5) { const q = this.take('turtle', () => turtle().build()); put(q, g + 3); this.sc[this.sc.length - 1].go = (m, t) => { m.position.x = x0; m.position.y = -1.5 + Math.sin(t * 1.2 + ph) * .3; m.rotation.x = Math.cos(t * 1.2 + ph) * .2; m.rotation.z = Math.sin(t * 2.4) * .12; }; }
      else if (f < .7) { const q = this.take('dolphin', () => dolphin().build()), X = s * (5.4 + R() * 2.4); put(q, g + 3); const e = this.sc[this.sc.length - 1], D = e.d; e.go = (m, t) => { const w = (t * .62 + ph) % 2, u = w * Math.PI; m.position.set(X, -1.2 + Math.sin(u) * 3, m.position.z - (w - .5) * 5); m.rotation.x = Math.cos(u) * 1.05; m.visible = w < 1; }; }
    }
  }
  mood(d) {
    const i = Math.floor(d / ZONE), q = Math.max(0, Math.min(1, ((d % ZONE) - ZONE + 60) / 60)), f = q * q * (3 - 2 * q), A = LOOK[ZONES[i % ZONES.length]], B = LOOK[ZONES[(i + 1) % ZONES.length]], t = this.tmp || (this.tmp = new T.Color()), L = this.L;
    for (const c of COLS) L[c].set(A[c] || DEF[c]).lerp(t.set(B[c] || DEF[c]), f); const N = {}; for (const c of NUMS) { const p = A[c] ?? DEF[c], q = B[c] ?? DEF[c]; N[c] = p + (q - p) * f; }
    this.rm.color.copy(L.road).multiplyScalar(N.rb); this.stars.visible = N.star > .01; this.stars.material.opacity = N.star * .9; this.vol.visible = N.vol > .01; this.vol.position.y = -75 + N.vol * 70; this.plan.visible = N.space > .01; this.plan.position.y = 190 - N.space * 132;
    let zn = Math.floor(Math.max(0, d - 30) / ZONE); while (!isSea(zn)) zn++; const [sa, sb] = shoreOf(zn), on = sa - d < VIEW + 40; seaR.value.set(on ? d - sa : 1e4, on ? d - sb : 1e4); for (const m of this.sea) m.visible = on; if (this.lite) this.sl.visible = false;
    if (on) { const t = this.t; this.wt.offset.set(Math.sin(t * .2) * .02, (d % 11) / 11 + t * .02); this.n1.offset.set(Math.sin(t * .5) * .04 + t * .015, (d % 8) / 8 + t * .03); this.n2.offset.set(-t * .03, (d % 4.7) / 4.7 + Math.sin(t * .6) * .08); }
    this.s.fog.color.copy(L.low); this.hemi.color.copy(L.hemi); this.hemi.groundColor.copy(L.under); this.sun.color.copy(L.sun); this.hemi.intensity = N.hi; this.sun.intensity = N.si;
    this.sky.uniforms.p.value.set(.34 - bend.value.x * 120, N.sy); this.cm.color.copy(L.cloud); this.cm.emissive.copy(L.low).multiplyScalar(.25);
    this.hillA.material.color.copy(L.far).lerp(L.low, .55); this.hillB.material.color.copy(L.far).lerp(L.low, .22); this.city.material.color.copy(L.far).lerp(L.low, .25);
    const dy = v => (v - 1) * 26; this.hillA.position.y = dy(N.hill) - 4; this.hillB.position.y = dy(N.hill) - 13; this.city.position.y = N.city > .02 ? -34 + N.city * 26 : -90;
    bend.value.x = Math.sin(d / 150) * .0012; bend.value.y = -.0016 - Math.sin(d / 230) * .0004;
  }
  // snow, embers, sprinkles, sand…
  weather(d, v, dt) {
    const c = AIR[ZONES[Math.floor(Math.max(0, d) / ZONE) % ZONES.length]], n = c ? this.lite ? c[5] >> 1 : c[5] : 0, O = this.o; this.am.count = n; if (!n) { this.ak = null; return; }
    if (this.ak !== c) { this.ak = c; const t = new T.Color(); for (let i = 0; i < 110; i++) this.am.setColorAt(i, t.set(c[0][i % c[0].length])); this.am.instanceColor.needsUpdate = true; }
    for (let i = 0; i < n; i++) { const a = this.air[i], w = this.t + a.p; a.x += (c[1] + Math.sin(w * 1.3) * .7) * dt; a.y += c[2] * dt * (.7 + (i % 5) * .12); a.z += v * dt; if (a.z > 5) a.z -= 50; if (a.x > 11) a.x -= 22; if (a.y < 0) a.y += 10; if (a.y > 10) a.y -= 10; O.position.set(a.x + this.cx, a.y + .1, a.z); O.rotation.set(w * 1.1, w * .7, w * .9); O.scale.set(c[3], c[4], 1); O.updateMatrix(); this.am.setMatrixAt(i, O.matrix); } this.am.instanceMatrix.needsUpdate = true;
  }
  burst(x, y, z, colors, n, pow = 4, up = 1) { for (let i = 0; i < n && this.parts.length < 130; i++) this.parts.push({ x, y, z, vx: (Math.random() - .5) * pow * 2, vy: (Math.random() * pow * 1.3 + 1) * up, vz: (Math.random() - .5) * pow, t: .5 + Math.random() * .4, c: new T.Color(colors[i % colors.length]) }); }
  // smooth another player's position between network updates
  track(p, dt) {
    let g = this.ghosts.get(p.id); if (!g || g.skin !== p.skin || g.ride !== (p.k | 0)) { if (g) this.s.remove(g.k); g = { k: character(p.skin, true), d: p.d, x: p.lane * LANE, y: p.y, skin: p.skin, ride: p.k | 0 }; setRide(g.k, g.ride, true); this.s.add(g.k); this.ghosts.set(p.id, g); }
    const v = speedAt(p.d), k = Math.min(1, dt * 6); if (!p.dead && p.at) { const aim = p.d + Math.min(.6, (performance.now() - p.at) / 1000) * v; g.d += v * dt; g.d += (aim - g.d) * (Math.abs(aim - g.d) > 25 ? 1 : k); } else g.d += (p.d - g.d) * k;
    g.x += (p.lane * LANE - g.x) * Math.min(1, dt * 16); g.y += (p.y - g.y) * Math.min(1, dt * 16); return g;
  }
  ghost(p, run, dt) {
    const g = this.track(p, dt), z = -(g.d - run.d), f = p.f | 0; g.k.visible = z < 5 && z > -95; if (!g.k.visible) return null; g.k.position.set(g.x, g.y, z); pose(g.k, this.t, { air: f & 2, slide: f & 1, board: f & 4, shoes: f & 64, ...this.afloat(g, g.k, seaAt(g.d) * (!(f & 16) && (f & 2 || g.y < .15) ? 1 : 0), f & 1 && !(f & 2), g.y, dt, f & 4), rate: 9 + speedAt(p.d) * .42 }, dt); g.k.rotation.z = p.dead ? 1.4 : 0;
    const v = this.tv || (this.tv = new T.Vector3()); v.set(g.x, g.y + 2.5, z).applyMatrix4(this.cam.matrixWorldInverse); const bz = Math.min(0, v.z + 10); v.x += bend.value.x * bz * bz; v.y += bend.value.y * bz * bz; if (v.z > -1) return null; v.applyMatrix4(this.cam.projectionMatrix); return { x: (v.x + 1) / 2, y: (1 - v.y) / 2 };
  }
  // swimming state of one runner: eases in and out of the water, and under it for a dive
  afloat(m, obj, wet, down, y, dt, board) {
    m.sw = (m.sw || 0) + (wet - (m.sw || 0)) * Math.min(1, dt * 9); const was = m.dv || 0; m.dv = was + ((down && wet > .5 ? 1 : 0) - was) * Math.min(1, dt * 13); const vy = Math.max(-9, Math.min(9, (y - (m.oy === undefined ? y : m.oy)) / Math.max(.004, dt))); m.oy = y;
    const tilt = Math.max(-.85, Math.min(.85, vy * .075 - (m.dv - was) / Math.max(.004, dt) * .13)); m.tl = (m.tl || 0) + (tilt - (m.tl || 0)) * Math.min(1, dt * 14);
    const big = obj.userData.board && obj.userData.board.userData.big; obj.position.y += -m.dv * (board ? big ? 2.5 : 2.3 : 1.45) + (board ? m.sw * (-.1 + Math.sin(this.t * 6) * .04) * (y < .2 ? 1 : 0) : 0); return { swim: m.sw, dive: m.dv, tilt: m.tl };
  }
  // draws one frame. mode: 'menu' | 'run' | 'over' | 'watch'
  draw(run, mode, dt) {
    this.t = (this.t || 0) + dt; const d = run.d, me = this.me, live = mode === 'run' || mode === 'watch', v = live ? run.v : 0, fast = Math.max(0, Math.min(1, (v - 15) / 24)); this.scenery(d); this.mood(d); this.weather(d, v, dt); for (const [t, n] of this.tx) t.offset.y = (d % n) / n;
    const seen = new Set(), O = this.o;
    for (const o of run.obs) {
      const s = run.start(o); if (s > d + VIEW) continue; seen.add(o); let m = this.live.get(o);
      const wet = seaAt(o.d) > 0; if (!m && wet) { m = o.len ? this.take('b' + o.skin + '_' + o.len + (o.ramp ? 'r' : ''), () => boat(o.skin, o.len, o.ramp)) : this.take('w' + o.k + o.skin, () => (o.k === 'low' ? seaLow : seaHigh)(o.skin)); this.live.set(o, m); }
      const tz = ZONES[Math.floor(o.d / ZONE) % ZONES.length]; if (!m && THEMED.has(tz)) { m = o.len ? this.take('T' + tz + o.skin + '_' + o.len + (o.ramp ? 'r' : ''), () => longT(tz, o.skin, o.len, o.ramp)) : this.take('T' + tz + o.k + o.skin, () => (o.k === 'low' ? lowT : highT)(tz, o.skin)); this.live.set(o, m); }
      if (!m) { m = o.len ? this.take('t' + o.skin + '_' + o.len + (o.ramp ? 'r' : ''), () => truck(o.skin, o.len, o.ramp)) : this.take(o.k + o.skin, () => (o.k === 'low' ? low : high)(o.skin)); this.live.set(o, m); }
      const z = -(s - d); m.position.set(o.l * LANE, 0, z); if (wet) { if (o.k === 'low' || (o.len && !o.ramp)) m.position.y = Math.sin(this.t * 2.2 + o.d) * .05; if (o.roll) { const q = Math.max(-2.5, Math.min(38, o.d - d)); m.position.x += o.roll * q * .12; m.rotation.set(0, (o.roll > 0 ? 0 : Math.PI) + Math.sin(this.t * 7) * .16, 0); } } else if (o.roll) { const q = Math.max(-1.5, Math.min(38, o.d - d)); m.position.x += o.roll * q * .12; m.position.y = .5 + Math.abs(Math.sin(q * .16)) * .5 * Math.min(1, Math.max(0, q / 12)); m.rotation.set(-q * .3, 0, -o.roll * q * .24); }
      this.cast(m, z + (o.len ? 9 : 0));
    }
    let n = 0;
    for (const i of run.items) {
      const x = i.x === undefined ? i.l * LANE : i.x, z = -(i.d - d); if (z < -VIEW || i.got) continue;
      if (i.k === 'coin') { if (n < 180) { O.position.set(x, i.y - (i.u || 0) + Math.sin(this.t * 3 + i.d * .3) * .05, z); O.rotation.set(0, this.t * 3.4 + i.d * .14, 0); O.scale.setScalar(1); O.updateMatrix(); for (const c of this.coinM) c.setMatrixAt(n, O.matrix); O.rotation.set(0, 0, 0); O.updateMatrix(); this.shine.setMatrixAt(n, O.matrix); n++; } }
      else { seen.add(i); let m = this.live.get(i); if (!m) { m = this.take('p' + i.k, () => PW[i.k]().build()); this.live.set(i, m); } m.position.set(x, i.y + .3 + Math.sin(this.t * 4) * .12, z); m.rotation.y = Math.sin(this.t * 2.4) * .7; m.scale.setScalar(1.35); this.cast(m, z); }
    }
    for (const c of [...this.coinM, this.shine]) { c.count = n; c.instanceMatrix.needsUpdate = true; }
    for (const [o, m] of this.live) if (!seen.has(o)) { this.give(m); this.live.delete(o); }
    // the runner
    const lean = Math.max(-.35, Math.min(.35, (run.x - run.lane * LANE) * .22)), board = run.board > 0; me.position.set(run.x, run.y, 0); this.spin = Math.max(0, this.spin - dt * 1.6);
    const fl0 = run.flying ? 0 : run.floor(), wet = live || mode === 'over' ? seaAt(d) * (!run.flying && fl0 < .05 ? 1 : 0) : 0, W0 = this.afloat(this.me.userData, me, wet, run.slide > 0 && run.grounded && live, run.y, dt, board);
    if (mode === 'over') { this.fall = Math.min(1, (this.fall || 0) + dt * 3.2); me.rotation.x = 0; me.rotation.z = this.fall * 1.45; me.position.y = run.y + Math.sin(this.fall * Math.PI) * .9; me.position.z = this.fall * 1.1; if (me.userData.board) me.userData.board.visible = false; }
    else { this.fall = 0; me.rotation.set(0, mode === 'menu' ? this.spin ** 2 * 7 : 0, 0); pose(me, this.t, mode === 'menu' ? (this.showRide ? { board: 1, rate: .001, still: 1 } : { idle: 1, show: 1 }) : { air: !run.grounded, slide: run.slide > 0, board, shoes: !!run.pw.shoes, lean, rate: 9 + v * .42, ...W0 }, dt); }
    me.visible = !(live && run.inv > 0 && !run.flying && Math.floor(this.t * 14) % 2);
    const fl = run.flying ? 0 : run.floor(); this.blob.position.set(run.x, fl + .04, me.position.z); this.blob.scale.setScalar(Math.max(.35, 1 - Math.max(0, run.y - fl) * .16)); this.blob.material.opacity = this.sun.castShadow ? .2 : .42; if (wet > .5) { this.blob.position.y = LEVEL + .03; this.blob.visible = run.y > .2; } else this.blob.visible = true;
    this.kite.visible = !!run.pw.wau; if (run.pw.wau) { this.kite.position.set(run.x, run.y + 3.1, -.6); this.kite.rotation.set(-.35, 0, Math.sin(this.t * 3) * .1); }
    this.bub.visible = !!run.pw.shield && live; if (this.bub.visible) { this.bub.position.set(run.x, run.y + 1, 0); this.bub.scale.setScalar(1 + Math.sin(this.t * 5) * .03); }
    this.wake.visible = wet > .5 && live && run.grounded && W0.dive < .5; if (this.wake.visible) { const q = 1 + Math.sin(this.t * 14) * .06; this.wake.position.set(run.x, LEVEL + .02, board ? .5 : 0); this.wake.scale.set(board ? 1.7 : q, 1, (board ? 1.7 : 1) * (2 - q)); this.wake.rotation.y = lean * .8; }
    if (wet > .5 && live) { if ((this.dust = (this.dust || 0) - dt) <= 0) { this.dust = board ? .03 : .05; const dv = W0.dive > .5; if (dv) this.burst(run.x + (Math.random() - .5) * .6, -1.1, .3, ['#e6fbff', '#ffffff'], 1, .6, 1.5); else if (run.grounded) for (const s of [-1, 1]) this.burst(run.x + s * (board ? .7 : .35), .02, board ? .9 : .5, ['#ffffff', '#d8f6ff', '#9fe3f2'], 1, board ? 2 : 1.2, board ? 1 : .7); } }
    else if (live && run.grounded && (this.dust = (this.dust || 0) - dt) <= 0) { this.dust = board ? .035 : .13; if (board) this.burst(run.x + (Math.random() - .5) * .5, run.y + .08, .8, ['#ffcf3a', '#fff5df', '#ff8a3c'], 1, 1.5, .8); else this.burst(run.x + (Math.random() - .5) * .3, run.y + .05, .4, ['#efe2c8'], 1, .9, .5); }
    const want = mode === 'over' ? 2.9 : mode === 'run' && (run.wobble > 0 || run.time < 2.2) ? 3.6 : 9; this.crocZ = (this.crocZ || 9) + (want - (this.crocZ || 9)) * Math.min(1, dt * (want > 5 ? 1.2 : 5));
    this.croc.visible = this.crocZ < 7.5 && mode !== 'menu' && mode !== 'watch' && !run.flying; if (this.croc.visible) { const a = this.t * 11; this.croc.position.set(run.x * .85, Math.abs(Math.sin(a)) * .12 - seaAt(d) * .42, this.crocZ + (board && me.userData.board.userData.big ? 1.7 : 0)); this.croc.userData.jaw.rotation.x = .18 + Math.abs(Math.sin(this.t * 9)) * .4; this.croc.rotation.z = Math.sin(a) * .06; this.croc.userData.arms.forEach((m, i) => m.rotation.x = Math.sin(a + i * 3.14) * .9); }
    let q = 0; this.parts = this.parts.filter(p => (p.t -= dt) > 0);
    for (const p of this.parts) { p.vy -= 13 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt + v * dt * .3; O.position.set(p.x, p.y, p.z); O.rotation.set(p.t * 9, p.t * 7, 0); O.scale.setScalar(Math.min(1.2, p.t * 2.4)); O.updateMatrix(); this.pm.setMatrixAt(q, O.matrix); this.pm.setColorAt(q++, p.c); } this.pm.count = q; this.pm.instanceMatrix.needsUpdate = true; this.pm.instanceColor.needsUpdate = true;
    // speed lines
    const L = live ? Math.floor(34 * Math.max(0, (fast - .22) / .78)) : 0; for (let i = 0; i < L; i++) { const l = this.lines[i]; l.z += v * 1.9 * dt; if (l.z > 6) l.z = -100 - Math.random() * 20; O.position.set(l.x, l.y + (run.y > 4 ? 5 : 0), l.z); O.rotation.set(0, 0, 0); O.scale.set(1, 1, .5 + fast * 1.1); O.updateMatrix(); this.lm.setMatrixAt(i, O.matrix); } this.lm.count = L; this.lm.instanceMatrix.needsUpdate = true;
    this.clouds.forEach((c, i) => { c.position.x += dt * (.5 + i * .08); if (c.position.x > 125) c.position.x = -125; });
    // camera
    this.mix += ((mode === 'menu' ? 0 : 1) - this.mix) * Math.min(1, dt * 3.4); const e = this.mix, tall = this.tall; this.kick += (fast - this.kick) * Math.min(1, dt * 2);
    this.cx += (run.x * .72 - this.cx) * Math.min(1, dt * 9); this.cy += (run.y * .72 - this.cy) * Math.min(1, dt * 5); this.shake = Math.max(0, this.shake - dt * 2.4);
    const sx = (Math.random() - .5) * this.shake * .5, a = (1 - e) * 2.65, rad = (tall ? 6.1 : 6) + (this.far = (this.far || 0) + ((mode === 'menu' && this.showRide ? me.userData.board.userData.big ? 3.6 : .9 : 0) - (this.far || 0)) * Math.min(1, dt * 8)), px = Math.sin(a) * rad, pz = Math.cos(a) * rad, cy = 1.5 + e * (tall ? 3.5 : 2.9) + this.cy * e;
    this.cam.fov = this.fov + this.kick * 12 * e; this.cam.position.set(this.cx * e + px * (1 - e) + sx, cy, pz * (1 - e) + e * ((tall ? 6.9 : 7.1) - this.kick * .7)); this.cam.lookAt(this.cx * e + (tall ? 0 : 2.3) * (1 - e) + sx, (tall ? .95 : 1.1) * (1 - e) + e * (1.5 + this.cy), -e * 6.5); this.cam.rotateZ(-lean * .05 * e);
    this.vo += ((mode === 'menu' && tall ? this.pick || 0 : 0) - this.vo) * Math.min(1, dt * 9); const W = innerWidth, H = innerHeight; if (Math.abs(this.vo) > .002) tall ? this.cam.setViewOffset(W, H, 0, this.vo * H, W, H) : this.cam.setViewOffset(W, H, this.vo * W, 0, W, H); else this.cam.clearViewOffset(); this.cam.updateProjectionMatrix();
    // other games: same character and camera angle, but standing in that game's own place
    if (mode === 'menu' && this.bk) { const B = this.bk; if (me.parent !== B.rig) B.rig.add(me); const c = this.cam2 || (this.cam2 = new T.PerspectiveCamera()); c.copy(this.cam); c.far = 1400; c.position.applyQuaternion(B.q).add(B.rig.position); c.quaternion.premultiply(B.q); c.updateProjectionMatrix(); bend.value.set(0, 0); if (B.tick) B.tick(this.t, dt); this.r.shadowMap.enabled = true; this.r.render(B.s, c); return; }
    if (me.parent !== this.s) this.s.add(me); this.r.render(this.s, this.cam);
    if (live) { this.ft = (this.ft || 16) * .97 + dt * 1000 * .03; this.fc = (this.fc || 0) + 1; if (this.fc > 100 && this.ft > 23) { this.fc = 0; if (this.r.shadowMap.enabled && this.sun.castShadow && this.dpr <= 1.5) { this.sun.castShadow = false; this.lite = true; } else if (this.dpr > .8) { this.dpr = Math.max(.8, this.dpr * .8); this.r.setPixelRatio(this.dpr); this.resize(); } } }
  }
}
