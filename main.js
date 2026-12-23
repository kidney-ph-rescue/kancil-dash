import { Run } from './course.js';
import { World, SKINS } from './world.js';
import { Room, cleanCode } from './net.js';
import { wake, sfx, music, setSound } from './audio.js';

const $ = id => document.getElementById(id), P = new URLSearchParams(location.search);
const save = Object.assign({ best: 0, bank: 0, own: [0], skin: 0, sound: true, name: '', runs: 0 }, (() => { try { return JSON.parse(localStorage.getItem('kancildash')) || {}; } catch (e) { return {}; } })());
const keep = () => { try { localStorage.setItem('kancildash', JSON.stringify(save)); } catch (e) {} };
const SCREENS = ['menu', 'friends', 'lobby', 'turnset', 'pass', 'paused', 'over'];
const show = id => { for (const s of SCREENS) $(s).hidden = s !== id; };
const world = new World($('c'));
const NAMES = { magnet: 'Magnet', shield: 'Coconut shield', double: 'Double score', wau: 'Wau flight' };

let run = new Run(1), state = 'menu', mode = 'solo', look = save.skin, room = null, count = 0, turns = null, revives = 0, netT = 0, endT = 0, hintT = 0;
world.setSkin(look); setSound(save.sound);

/* ---------- menu ---------- */
function home() {
  if (room) { room.leave(); room = null; }
  state = 'menu'; mode = 'solo'; run = new Run(1); world.reset(); $('hud').hidden = true; $('big').hidden = true; $('tags').textContent = '';
  look = save.skin; world.setSkin(look); music(false); menu(); show('menu');
}
function menu() {
  $('bank').textContent = save.bank; $('best').textContent = save.best; $('sndx').setAttribute('d', save.sound ? 'M17 9a4 4 0 0 1 0 6' : 'M17 9l5 6M22 9l-5 6');
  const s = SKINS[look], b = $('skB'); $('skN').textContent = s.name; b.replaceChildren();
  if (save.own.includes(look)) b.textContent = 'Running as this'; else { const i = document.createElement('i'); i.className = 'cu'; b.append(i, save.bank >= s.cost ? 'Unlock for ' + s.cost : s.cost + ' to unlock'); }
}
const skin = n => { look = (look + n + SKINS.length) % SKINS.length; if (save.own.includes(look)) { save.skin = look; keep(); } world.setSkin(look); sfx('tap'); menu(); };
$('skL').onclick = () => skin(-1); $('skR').onclick = () => skin(1);
$('skB').onclick = () => { const c = SKINS[look].cost; if (!save.own.includes(look) && save.bank >= c) { save.bank -= c; save.own.push(look); save.skin = look; keep(); sfx('power'); menu(); } };
$('snd').onclick = () => { save.sound = !save.sound; setSound(save.sound); keep(); menu(); };
document.querySelectorAll('[data-home]').forEach(b => b.onclick = home); $('home').onclick = home; $('quit').onclick = home; $('leave').onclick = home;
document.addEventListener('pointerup', () => wake()); document.addEventListener('click', e => { if (e.target.closest('.btn')) sfx('tap'); });

/* ---------- starting and ending a run ---------- */
function begin(seed, skinId) {
  world.setSkin(skinId === undefined ? save.skin : skinId); world.reset(); run = new Run(seed, event); run.fill();
  revives = 0; endT = 0; state = 'count'; count = 3.2; show(null); $('hud').hidden = false; $('pauseBtn').hidden = mode === 'online'; $('rank').replaceChildren(); music(false); setTimeout(() => state !== 'menu' && music(true), 3200);
}
$('play').onclick = () => { mode = 'solo'; save.runs++; keep(); begin(1 + Math.floor(Math.random() * 4e9)); };
function event(e, o) {
  sfx(e); const x = run.x, y = run.y;
  if (e === 'coin') world.burst(x, y + .8, -.4, ['#c9f28a', '#2f8a3a'], 3, 2);
  else if (e === 'power') { world.burst(x, y + 1, 0, ['#ffcf3a', '#fff', '#ef7fa8'], 16, 4); say(NAMES[o], 1); }
  else if (e === 'bump') { world.shake = .7; }
  else if (e === 'shieldbreak') { world.shake = .8; world.burst(x, y + 1, 0, ['#8a5a34', '#fffaf0'], 26, 5); }
  else if (e === 'land' && run.slide <= 0) world.burst(x, y + .05, .2, ['#d9c7a8'], 4, 1.6);
  else if (e === 'crash') { world.shake = 1.2; world.burst(x, y + 1, -.6, ['#ffcf3a', '#fff5df', '#d6352f'], 30, 5); state = 'over'; endT = 1.15; music(false); if (mode === 'online' && room) room.died(run.d); }
}
let sayT = 0; function say(t, s, big) { const b = $('big'); b.textContent = t; b.className = 'd' + (big ? '' : ' msg'); b.hidden = false; sayT = s; }
const row = (name, val, o = {}) => { const li = document.createElement('li'); if (o.cls) li.className = o.cls; if (o.dot) { const d = document.createElement('i'); d.className = 'dot'; d.style.background = o.dot; li.append(d); } const s = document.createElement('span'); s.textContent = name; const e = document.createElement('em'); e.textContent = val; li.append(s, e); return li; };
function bankRun() { save.bank += run.coins; run.coins = 0; save.best = Math.max(save.best, Math.floor(run.score)); keep(); }
function ended() {
  const sc = Math.floor(run.score), m = Math.floor(run.d), re = $('revive'), L = $('oL'); L.replaceChildren(); re.hidden = true; $('again').disabled = false; $('home').textContent = 'Menu'; $('hud').hidden = true;
  if (mode === 'solo') {
    const best = sc > save.best, cost = 40 * 2 ** revives, got = run.coins; $('oT').textContent = best ? 'New best!' : 'Buaya got you'; $('oS').textContent = sc; $('oI').textContent = m + ' m run, ' + got + ' cucumbers picked. Best ' + Math.max(sc, save.best) + '.';
    bankRun(); if (save.bank >= cost && revives < 3) { re.hidden = false; re.textContent = 'Carry on for ' + cost + ' cucumbers'; re.onclick = () => { save.bank -= cost; keep(); revives++; run.revive(); state = 'run'; show(null); $('hud').hidden = false; music(true); }; }
    $('again').textContent = 'Run again'; show('over');
  } else if (mode === 'turns') {
    bankRun(); turns.res[turns.i] = { n: turns.names[turns.i], d: m, i: turns.i }; turns.i++;
    if (turns.i < turns.names.length) return pass();
    const r = [...turns.res].sort((a, b) => b.d - a.d); $('oT').textContent = r[0].d === r[1].d ? 'It is a tie!' : r[0].n + ' wins!'; $('oS').textContent = r[0].d + ' m'; $('oI').textContent = 'Same course, furthest run wins.';
    r.forEach((p, i) => L.append(row(i + 1 + '. ' + p.n, p.d + ' m', { cls: i ? '' : 'top', dot: SKINS[p.i].coat }))); $('again').textContent = 'New course'; show('over');
  } else { bankRun(); show('over'); results(); }
}
function results() {
  if (!room || state !== 'over' || $('over').hidden) return;
  const r = room.racers(), done = room.finished(), L = $('oL'); L.replaceChildren();
  $('oT').textContent = done ? (r[0].me ? 'You win!' : r[0].name + ' wins!') : 'You are out'; $('oS').textContent = Math.floor(run.d) + ' m'; $('oI').textContent = done ? 'Final result' : 'Others are still running. Hang on for the result.';
  r.forEach((p, i) => L.append(row(i + 1 + '. ' + p.name + (p.me ? ' (you)' : ''), Math.floor(p.d) + ' m' + (p.dead ? '' : ' …'), { cls: i || !done ? '' : 'top', dot: (SKINS[p.skin] || SKINS[0]).coat })));
  $('again').textContent = done ? (room.me.host ? 'Race again' : 'Back to room') : 'Waiting…'; $('again').disabled = !done; $('home').textContent = 'Leave room';
}
$('again').onclick = () => {
  if (mode === 'solo') $('play').onclick(); else if (mode === 'turns') { turns.i = 0; turns.res = []; turns.seed = 1 + Math.floor(Math.random() * 4e9); pass(); }
  else if (room && room.me.host && room.players.size > 1) room.start(); else lobby();
};
$('pauseBtn').onclick = () => { if (state === 'run' && mode !== 'online') { state = 'paused'; music(false); show('paused'); } };
$('resume').onclick = () => { state = 'count'; count = 2.2; show(null); music(true); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (mode === 'online' && room && (state === 'run' || state === 'count')) { run.dead = true; event('crash'); } else { $('pauseBtn').onclick(); music(false); } } });

/* ---------- same phone ---------- */
let tn = 2; const tnames = () => { const box = $('tnames'), old = [...box.querySelectorAll('input')].map(i => i.value); box.replaceChildren(); for (let i = 0; i < tn; i++) { const n = document.createElement('input'); n.maxLength = 12; n.placeholder = 'Player ' + (i + 1); n.value = old[i] || (i ? '' : save.name); n.setAttribute('aria-label', 'Player ' + (i + 1) + ' name'); box.append(n); } };
$('turns').onclick = () => { tnames(); show('turnset'); };
[...$('tn').children].forEach((b, i) => b.onclick = () => { tn = i + 2; [...$('tn').children].forEach(c => c.setAttribute('aria-pressed', c === b)); tnames(); });
$('tgo').onclick = () => { mode = 'turns'; turns = { names: [...$('tnames').children].map((n, i) => n.value.trim() || 'Player ' + (i + 1)), i: 0, res: [], seed: 1 + Math.floor(Math.random() * 4e9) }; pass(); };
function pass() { const lead = turns.res.length ? [...turns.res].sort((a, b) => b.d - a.d)[0] : null; $('pn').textContent = turns.names[turns.i]; $('pt').textContent = lead ? 'Beat ' + lead.n + ': ' + lead.d + ' m' : 'You go first.'; show('pass'); }
$('pgo').onclick = () => begin(turns.seed, turns.i);

/* ---------- online ---------- */
$('name').value = save.name;
$('online').onclick = () => { $('fErr').hidden = true; show('friends'); };
async function connect(fn, btn) {
  const n = $('name').value.trim(), err = $('fErr'), label = btn.textContent; err.hidden = true;
  if (!n) { err.textContent = 'Type your name first.'; err.hidden = false; return; }
  save.name = n; keep(); $('create').disabled = $('join').disabled = true; btn.textContent = 'Wait…';
  const r = new Room({ name: n, skin: save.skin, brokers: P.get('broker') && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? [P.get('broker')] : null, onChange: () => { if (room === r) { players(); results(); } }, onStart: s => { mode = 'online'; netT = 0; begin(s); }, onLost: () => { if (room !== r) return; room = null; home(); show('friends'); err.textContent = 'Lost the connection to the room. Check your internet and join again.'; err.hidden = false; } });
  try { if (!navigator.onLine) throw new Error('You are offline. Online races need internet; Same phone works without it.'); await fn(r); room = r; mode = 'online'; lobby(); }
  catch (e) { r.leave(); err.textContent = e.message; err.hidden = false; }
  $('create').disabled = $('join').disabled = false; btn.textContent = label;
}
$('create').onclick = () => connect(r => r.create(), $('create')); $('join').onclick = () => connect(r => r.join($('code').value), $('join'));
$('code').oninput = e => { e.target.value = cleanCode(e.target.value); };
function lobby() { state = 'menu'; run = new Run(1); world.reset(); world.setSkin(save.skin); $('hud').hidden = true; $('tags').textContent = ''; $('rc').textContent = room.code; players(); show('lobby'); }
function players() {
  const L = $('plist'), n = room.players.size, host = room.me.host; L.replaceChildren();
  for (const p of room.players.values()) L.append(row(p.name + (p.me ? ' (you)' : ''), p.host ? 'Host' : p.dead ? 'Ready' : 'Racing', { dot: (SKINS[p.skin] || SKINS[0]).coat }));
  $('begin').hidden = !host; $('begin').disabled = n < 2; $('lmsg').textContent = n < 2 ? 'Waiting for a friend to join.' : host ? '' : 'The host starts the race.';
}
$('begin').onclick = () => room && room.start();
$('share').onclick = async () => { const url = location.origin + location.pathname + '?room=' + room.code, text = 'Race me in Kancil Dash! Room code: ' + room.code; try { if (navigator.share) return await navigator.share({ title: 'Kancil Dash', text, url }); await navigator.clipboard.writeText(text + ' ' + url); $('share').textContent = 'Link copied'; setTimeout(() => $('share').textContent = 'Send invite link', 1800); } catch (e) { if (e.name !== 'AbortError') $('share').textContent = 'Share the code instead'; } };

/* ---------- controls ---------- */
const act = a => { if (state === 'run') { run[a](); hintT = Math.max(hintT, 0); } };
let sx = 0, sy = 0, tid = null; const cv = $('c'), hud = $('hud');
const ts = e => { if (tid !== null && [...e.touches].some(t => t.identifier === tid)) return; const t = e.changedTouches[0]; tid = t.identifier; sx = t.clientX; sy = t.clientY; };
const tm = e => { e.preventDefault(); for (const t of e.changedTouches) if (t.identifier === tid) { const dx = t.clientX - sx, dy = t.clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 26) return; act(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); sx = t.clientX; sy = t.clientY; tid = -1; } };
const te = () => { tid = null; };
cv.addEventListener('touchstart', ts, { passive: true }); cv.addEventListener('touchmove', tm, { passive: false }); cv.addEventListener('touchend', te); cv.addEventListener('touchcancel', te);
let md = null; cv.addEventListener('mousedown', e => md = [e.clientX, e.clientY]); addEventListener('mouseup', e => { if (!md) return; const dx = e.clientX - md[0], dy = e.clientY - md[1]; md = null; if (Math.max(Math.abs(dx), Math.abs(dy)) > 24) act(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); });
const KEYS = { ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right', ArrowUp: 'up', w: 'up', ' ': 'up', ArrowDown: 'down', s: 'down' };
addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (e.key === 'Escape' || e.key === 'p') return state === 'paused' ? $('resume').onclick() : $('pauseBtn').onclick(); if (KEYS[e.key] && state === 'run') { e.preventDefault(); if (!e.repeat) act(KEYS[e.key]); } });
document.addEventListener('gesturestart', e => e.preventDefault());

/* ---------- loop ---------- */
let last = performance.now(), hudT = 0;
function hudDraw() {
  $('score').textContent = Math.floor(run.score); $('coins').textContent = run.coins;
  const w = $('power'), on = Object.keys(run.pw); if (w.dataset.k !== on.join()) { w.dataset.k = on.join(); w.replaceChildren(...on.map(k => { const i = document.createElement('i'); i.textContent = NAMES[k]; i.dataset.p = k; return i; })); }
  for (const i of w.children) i.style.setProperty('--t', Math.min(1, run.pw[i.dataset.p] / ({ magnet: 10, shield: 20, double: 12, wau: 6 })[i.dataset.p]));
  if (mode === 'online' && room) $('rank').replaceChildren(...room.racers().map((p, i) => { const li = row(i + 1 + ' ' + p.name, Math.floor(p.d) + ' m', { cls: p.me ? 'me' : p.dead ? 'out' : '' }); li.lastChild.style.fontStyle = 'normal'; return li; }));
}
function tags(dt) {
  const box = $('tags'); if (mode !== 'online' || !room || !room.inRace || state === 'menu') { if (box.firstChild) box.textContent = ''; return; }
  const live = new Set(); for (const p of room.racers()) { if (p.me) continue; const g = world.ghost(p, run, dt); if (!g) continue; live.add(p.id); let b = box.querySelector('[data-i="' + p.id + '"]'); if (!b) { b = document.createElement('b'); b.dataset.i = p.id; box.append(b); } b.textContent = p.name; b.style.transform = 'translate(' + g.x * innerWidth + 'px,' + g.y * innerHeight + 'px) translate(-50%,-100%)'; }
  for (const b of [...box.children]) if (!live.has(b.dataset.i)) b.remove();
  for (const [id, g] of world.ghosts) if (!room.players.has(id)) g.k.visible = false;
}
function frame(now) {
  requestAnimationFrame(frame); tick(Math.min(.1, (now - last) / 1000)); last = now;
}
function tick(dt) {
  if (state === 'count') { const b = Math.ceil(count); count -= dt; const n = Math.ceil(count); if (count <= 0) { state = 'run'; say('Lari!', .7, true); sfx('go'); hintT = save.runs <= 2 && run.d < 1 ? 9 : 0; } else if (n !== b || $('big').hidden) { say(String(Math.min(3, n)), 1.2, true); if (n <= 3) sfx('tick'); } }
  if (state === 'run') {
    let t = dt; while (t > 0 && !run.dead) { const s = Math.min(t, 1 / 60); run.step(s); t -= s; }
    if (hintT > 0) { hintT -= dt; if (hintT < 8 && sayT <= 0) { const h = hintT > 5.4 ? 'Swipe left or right' : hintT > 2.7 ? 'Swipe up to jump' : 'Swipe down to slide'; $('big').textContent = h; $('big').className = 'd msg'; $('big').hidden = false; if (hintT <= 0) $('big').hidden = true; } }
    if (mode === 'online' && room && !run.dead) { room.me.d = run.d; if ((netT -= dt) <= 0) { netT = .12; room.pos({ d: run.d, lane: run.x / 2.3, y: run.y, slide: run.slide > 0 }); } }
  }
  if (state === 'over' && endT > 0 && (endT -= dt) <= 0) ended();
  if (sayT > 0 && (sayT -= dt) <= 0 && hintT <= 0) $('big').hidden = true;
  if (state !== 'menu' && (hudT -= dt) <= 0) { hudT = .08; hudDraw(); }
  if (state !== 'paused') world.draw(run, state === 'menu' ? 'menu' : state === 'over' ? 'over' : 'run', dt);
  tags(dt);
}
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.kd = { tick, world, get run() { return run; }, get state() { return state; }, get room() { return room; } };

/* ---------- install + offline ---------- */
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone, ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let prompt = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; $('install').hidden = false; });
if (ios && !standalone) $('install').hidden = false;
$('install').onclick = async () => { if (prompt) { prompt.prompt(); await prompt.userChoice; prompt = null; $('install').hidden = true; } else $('note').textContent = ios ? 'In Safari, tap Share, then Add to Home Screen.' : 'Open your browser menu, then tap Install or Add to Home screen.'; };
if ('serviceWorker' in navigator) navigator.serviceWorker.ready.then(() => { $('note').textContent = 'Saved on this phone. Solo and Same phone work offline.'; });
menu(); document.body.classList.remove('loading'); $('play').textContent = 'Play'; if (P.get('room')) { $('code').value = cleanCode(P.get('room')); show('friends'); history.replaceState(null, '', location.pathname + (P.get('broker') ? '?broker=' + encodeURIComponent(P.get('broker')) : '')); }
if (!P.has('still')) requestAnimationFrame(frame);
