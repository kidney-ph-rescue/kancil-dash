import { Run, isSea, ZONE } from './course.js';
import { World, SKINS, RIDES, ZNAME } from './world.js';
import { Room, cleanCode } from './net.js';
import { wake, sfx, music as song, setSound, setTempo, setDuck, setVol, motor } from './audio.js';
import { Voice } from './voice.js';
import { Board, BOWL, HIGH } from './board.js';
import { GAMES, CATS, NEW, okOpts, values, brief, build, cap, sides } from './arcade.js';

const $ = id => document.getElementById(id), P = new URLSearchParams(location.search);
const save = Object.assign({ best: 0, bank: 0, own: [0], skin: 0, rides: [0], ride: 0, sound: true, name: '', runs: 0 }, (() => { try { return JSON.parse(localStorage.getItem('kancildash')) || {}; } catch (e) { return {}; } })());
const keep = () => { try { localStorage.setItem('kancildash', JSON.stringify(save)); } catch (e) {} };
// music belongs to Kancil Dash only; the other games and the choose-a-game screen have effects but no song
const music = (play, quiet) => song(play && !game && $('hub').hidden, quiet);
const SCREENS = ['hub', 'setup', 'menu', 'pick', 'friends', 'lobby', 'turnset', 'pass', 'paused', 'over', 'board'];
const show = id => { for (const s of SCREENS) $(s).hidden = s !== id; };
SKINS.forEach((s, i) => { if (!s.cost && !save.own.includes(i)) save.own.push(i); }); if (!save.v14) { save.v14 = 1; save.rides = save.rides.filter(i => i !== 1); if (save.ride === 1) save.ride = 0; } RIDES.forEach((s, i) => { if (!s.cost && !save.rides.includes(i)) save.rides.push(i); });
const world = new World($('c')); world.setRide(save.ride);
/* ---------- leaderboard ---------- */
const LOCALDEV = /^(localhost|127\.0\.0\.1)$/.test(location.hostname), board = new Board(save.name, LOCALDEV && P.get('broker') ? P.get('broker').split(',') : null);
const m2 = d => d.toLocaleString('en') + ' m', place = d => 'Lv ' + (1 + Math.floor(d / ZONE)) + ' · ' + ZNAME[Math.floor(d / ZONE) % ZNAME.length];
const PTS = { 1: 3, 2: 4, 3: 5, 4: 7, 5: 8, 6: 9, 7: 10, 8: 11, 9: 12, 10: 14, 11: 15, 12: 16, 13: 17, 14: 18, 15: 19, 16: 20, 17: 21, 18: 22, ...Object.fromEntries(GAMES.map((g, i) => [i, i + 4]).slice(19)) }, lapT = ms => { const s = ms / 1000, m = Math.floor(s / 60); return m + ':' + (s - m * 60 < 10 ? '0' : '') + (s - m * 60).toFixed(2); }, ptsT = n => n + (n === 1 ? ' point' : ' points');
let bG = 0, bC = 0, bTab = 'friends', bBack = 'menu', bEdit = false, passed = [], wonRound = 0;
function boardUI() {
  const gi = bG === 0 ? undefined : bG === 1 ? bC : bG === 4 ? BOWL : bG === 7 ? HIGH : PTS[bG], has = p => bG ? p.g[gi] : p.d, val = p => !bG ? m2(p.d) : bG === 1 ? lapT(p.g[bC]) : bG === 4 ? String(p.g[BOWL]) : bG === 7 ? p.g[HIGH] + ' m' : ptsT(p.g[gi]), sub = p => !bG ? place(p.d) + (bTab === 'friends' && p.w ? ' · ' + p.w + (p.w > 1 ? ' wins' : ' win') : '') : bG === 1 ? 'Best lap · ' + ptsT(p.g[3]) : bG === 4 ? 'Best 10-frame game · ' + ptsT(p.g[7]) : bG === 7 ? 'Highest climb · ' + ptsT(p.g[10]) : 'Win: 1 easy, 2 medium, 3 hard or friends';
  $('bdG').replaceChildren(...GAMES.map((g, i) => { const b = document.createElement('button'); b.textContent = g.b; b.setAttribute('aria-pressed', i === bG); b.onclick = () => { bG = i; bEdit = false; sfx('tap'); boardUI(); }; return b; })); slideTo($('bdG'), bG); $('bdC').hidden = bG !== 1; if (bG === 1) $('bdC').replaceChildren(...GAMES[1].opt[0].v.map(([n], i) => { const b = document.createElement('button'); b.textContent = n; b.style.minHeight = '38px'; b.style.fontSize = '15px'; b.setAttribute('aria-pressed', i === bC); b.onclick = () => { bC = i; sfx('tap'); boardUI(); }; return b; }));
  const r = board.list(bTab, gi), top = r[0], L = $('bdL'); for (const t of ['friends', 'local']) $('bd_' + t).setAttribute('aria-pressed', t === bTab);
  $('bdN').hidden = !!save.name; $('bdT').hidden = !has(top); $('bdTn').textContent = top.n + (top.me ? ' (you)' : ''); $('bdTd').textContent = has(top) ? val(top) : ''; $('bdTl').textContent = sub(top); sprite($('bdTi'), SKINS[top.s] ? top.s : 0);
  L.replaceChildren(...r.map((p, i) => { const li = document.createElement('li'), n = document.createElement('b'), a = document.createElement('i'), t = document.createElement('div'), s = document.createElement('span'), q = document.createElement('small'), e = document.createElement('em'); li.className = p.me ? 'me' : ''; n.textContent = has(p) ? i + 1 : '–'; n.className = 'rk' + (has(p) && i < 3 ? ' r' + i : ''); a.className = 'av'; sprite(a, SKINS[p.s] ? p.s : 0); s.textContent = p.n + (p.me ? ' (you)' : ''); q.textContent = has(p) ? sub(p) : bG ? 'No result yet' : 'No run yet'; t.append(s, q); e.textContent = has(p) ? val(p) : ''; li.append(n, a, t, e);
    if (bEdit && !p.me) { const x = document.createElement('button'); x.textContent = 'Remove'; x.className = 'rm'; x.onclick = () => { board.drop(bTab, p.id); boardUI(); }; li.append(x); } return li; }));
  $('bdE').hidden = r.length < 2; $('bdE').textContent = bEdit ? 'Done' : 'Edit list';
  $('bdM').textContent = bTab === 'local' ? 'Everyone who played on this phone. Play Same phone to add names.' : r.length < 2 ? 'Join one online room with a friend and they stay on this list for good.' : bNote;
}
let bNote = '';
async function openBoard(from) {
  bBack = from; bEdit = false; bNote = navigator.onLine ? 'Checking your friends’ newest runs…' : 'You are offline. Showing the last saved results.'; show('board'); boardUI();
  if (navigator.onLine) { const ok = await board.sync(() => !$('board').hidden && !bEdit && boardUI()); bNote = ok ? 'Up to date. Saved on this phone.' : 'Could not check online. Showing the last saved results.'; if (!$('board').hidden) boardUI(); }
}
for (const t of ['friends', 'local']) $('bd_' + t).onclick = () => { bTab = t; bEdit = false; sfx('tap'); boardUI(); };
$('bdE').onclick = () => { bEdit = !bEdit; boardUI(); }; $('bdX').onclick = () => { show(bBack); if (bBack === 'menu') menu(); else if (bBack === 'over' && !G && mode === 'online') results(); };
const freshen = () => { if (navigator.onLine && (board.me.d || board.me.g.some(v => v) || Object.keys(board.friends).length)) board.sync(); }; setTimeout(freshen, 5000); addEventListener('online', freshen);
$('bdS').onclick = () => { const n = $('bdI').value.trim(); if (!n) return $('bdI').focus(); save.name = n; $('name').value = n; keep(); board.rename(n); boardUI(); board.sync(); };
$('lead').onclick = () => { bTab = 'friends'; bG = game; openBoard('menu'); }; $('lead0').onclick = () => { sfx('tap'); bTab = 'friends'; openBoard('hub'); }; $('oB').onclick = () => { bG = game; if (game === 1 && G) bC = values(1, G.oi).track; bTab = mode === 'turns' ? 'local' : 'friends'; openBoard('over'); };
// who is just ahead of me? used after a run
function chase(d) { const r = board.list('friends').filter(p => !p.me && p.d), up = r.filter(p => p.d > board.me.d).pop(); return !r.length ? '' : up ? ' ' + (up.d - board.me.d + 1).toLocaleString('en') + ' m more to beat ' + up.n + '.' : ' You are number 1 among your friends!'; }
const NAMES = { magnet: 'Magnet', shield: 'Coconut shield', double: 'Double score', wau: 'Wau flight', shoes: 'High jump' };

let game = 0, G = null, tok = 0, apause = false, run = new Run(1), state = 'menu', mode = 'solo', look = save.skin, room = null, count = 0, turns = null, revives = 0, netT = 0, endT = 0, hintT = 0, view = null, target = null, goneT = 0, stepT = 0;
world.setSkin(look); setSound(save.sound);

/* ---------- menu ---------- */
function home() {
  endArcade(); scenery(); if (room) { room.leave(); room = null; }
  view = target = null; $('watch').hidden = true; world.pick = 0;
  state = 'menu'; mode = 'solo'; run = new Run(1); world.reset(); $('hud').hidden = true; $('big').hidden = true; $('tags').textContent = '';
  look = save.skin; world.showRide = false; world.setSkin(look); world.setRide(save.ride); menu(); show('menu'); music(true, true);
}
const art = (e, i) => { e.style.backgroundImage = 'url(g' + i + '.webp)'; return e; };
function hub() { home(); $('bank0').textContent = save.bank; document.title = 'Kancil Arcade'; show('hub'); music(false); }
let bkG = 0, bkT = 0; // the place behind the menu belongs to the game that is picked
function dropBack() { bkT++; if (world.bk) { const b = world.bk; world.bk = null; world.s.add(world.me); b.dispose(); } bkG = 0; document.body.classList.remove('wait'); }
async function scenery() {
  if (bkG === game && (world.bk || !game || document.body.classList.contains('wait'))) return; dropBack(); bkG = game; if (!game) return; const my = bkT; document.body.classList.add('wait');
  try { const b = await (await import('./backdrop.js')).make(GAMES[game].id); if (my !== bkT) return b.dispose(); world.bk = b; } catch (e) { if (my !== bkT) return; bkG = 0; } setTimeout(() => my === bkT && document.body.classList.remove('wait'), 60);
}
const DASHVOL = .62; // Kancil Dash plays softer than the other games
function pickGame(i) { const was = game; game = i; setVol(i ? 1 : DASHVOL); if (was !== i) { music(state === 'menu', true); if (state === 'menu') scenery(); } const g = GAMES[i]; $('gT').replaceChildren(g.a, Object.assign(document.createElement('b'), { textContent: g.b })); document.title = 'Kancil ' + g.b; }
$('cards').replaceChildren(...GAMES.map((g, i) => { const b = document.createElement('button'), p = art(document.createElement('i'), i), s = document.createElement('span'), n = document.createElement('b'); b.className = 'gc'; b.dataset.g = i; n.textContent = g.a + ' ' + g.b; s.append(n, g.tag); b.append(p, s); if (NEW.has(g.id)) b.append(Object.assign(document.createElement('em'), { textContent: 'NEW' })); b.onclick = () => { sfx('tap'); pickGame(i); home(); }; return b; }));
const sortCards = k => { const L = CATS[k][1]; [...$('cards').children].forEach((c, i) => c.hidden = !!L && !L.includes(GAMES[i].id)); [...$('cats').children].forEach((b, i) => b.setAttribute('aria-pressed', i === k)); }; $('cats').replaceChildren(...CATS.map(([n], k) => { const b = document.createElement('button'); b.textContent = n; b.onclick = () => { sfx('tap'); sortCards(k); $('hub').scrollTop = 0; b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }; return b; })); sortCards(0); $('lucky').onclick = () => { sfx('power'); let i; do i = Math.floor(Math.random() * GAMES.length); while (i === game); pickGame(i); home(); };
// long rows that slide sideways: bring the chosen one into view
const slideTo = (box, i) => requestAnimationFrame(() => { const c = box.children[i]; if (c && box.clientWidth) box.scrollLeft = c.offsetLeft - box.offsetLeft - (box.clientWidth - c.offsetWidth) / 2, box.scrollTop = c.offsetTop - box.offsetTop - (box.clientHeight - c.offsetHeight) / 2; }); $('toHub').onclick = () => { sfx('tap'); hub(); };
function menu() {
  $('bank').textContent = save.bank; $('best').parentNode.firstChild.textContent = [0, 1, 4, 7].includes(game) ? 'Best ' : ''; $('best').textContent = !game ? (board.me.d ? m2(board.me.d) : '0 m') : game === 1 ? (() => { const l = board.me.g.slice(0, 3).filter(v => v); return l.length ? lapT(Math.min(...l)) : '–'; })() : game === 4 ? board.me.g[BOWL] || '–' : game === 7 ? board.me.g[HIGH] + ' m' : ptsT(board.me.g[PTS[game]]); $('sndx').setAttribute('d', save.sound ? 'M17 9a4 4 0 0 1 0 6' : 'M17 9l5 6M22 9l-5 6');
  const s = SKINS[look], b = $('skB'); $('skN').textContent = s.name; b.textContent = SKINS.length + ' characters'; $('rdB').textContent = 'Ride: ' + RIDES[save.ride].name; rideIcon($('rdi'), save.ride);
}
const skin = n => { do look = (look + n + SKINS.length) % SKINS.length; while (!save.own.includes(look)); save.skin = look; keep(); world.setSkin(look); sfx('tap'); menu(); };
$('skL').onclick = () => skin(-1); $('skR').onclick = () => skin(1);
// arrows flip through the characters you own; the sheet sells characters and rides
const sheetPos = (e, i, rows) => { e.style.backgroundPosition = (i % 8) / 7 * 100 + '% ' + Math.floor(i / 8) / (rows - 1) * 100 + '%'; return e; }, sprite = (e, i) => sheetPos(e, i, 14), rideIcon = (e, i) => { e.classList.add('rd'); return sheetPos(e, i, 6); };
let tab = 'All', back = 'menu', mine = 0, shop = 'skin';
const SHOP = {
  skin: { all: SKINS, own: 'own', cur: 'skin', icon: sprite, tabs: ['All', 'Animals', 'Football', 'Idols', 'Chefs', 'People', 'Fantasy'], show: i => world.setSkin(i) },
  ride: { all: RIDES, own: 'rides', cur: 'ride', icon: rideIcon, tabs: ['All', 'Boards', 'Two wheels', 'Cars', 'Fun'], show: i => world.setRide(i) },
};
function openPick(from, what = 'skin') {
  back = from; if (from === 'lobby' && room) room.busy(1);
  if (from === 'turnset') { mine = save.skin; if (save.own.includes(TSK[tw])) save.skin = TSK[tw]; }
  if (from === 'pass') { mine = save.skin; if (save.own.includes(turns.skin[turns.i])) save.skin = turns.skin[turns.i]; world.reset(); run = new Run(1); state = 'menu'; }
  world.setSkin(save.skin); world.setRide(save.ride); show('pick'); world.pick = .25; browse(what);
}
function browse(what) { SHOP[shop].show(save[SHOP[shop].cur]); shop = what; tab = 'All'; look = save[SHOP[shop].cur]; world.showRide = shop === 'ride'; $('shS').setAttribute('aria-pressed', shop === 'skin'); $('shR').setAttribute('aria-pressed', shop === 'ride'); tabsUI(); grid(true); }
$('shS').onclick = () => { sfx('tap'); browse('skin'); }; $('shR').onclick = () => { sfx('tap'); browse('ride'); };
function tabsUI() { $('tabs').replaceChildren(...SHOP[shop].tabs.map(t => { const b = document.createElement('button'); b.textContent = t; b.setAttribute('aria-pressed', t === tab); b.onclick = () => { tab = t; sfx('tap'); tabsUI(); grid(true); }; return b; })); const c = $('tabs').querySelector('[aria-pressed=true]'); $('tabs').scrollLeft = c.offsetLeft - $('tabs').offsetLeft - 90; }
function grid(build) {
  const S = SHOP[shop], G = $('grid'), s = S.all[look], mineAll = save[S.own], own = mineAll.includes(look), b = $('pkB'); $('bank2').textContent = save.bank;
  if (build) { G.replaceChildren(...S.all.map((k, i) => [k, i]).sort((a, b) => shop === 'ride' ? 0 : tab === 'People' ? (b[0].friend || 0) - (a[0].friend || 0) : tab === 'Animals' ? (b[0].meme || 0) - (a[0].meme || 0) : 0).map(([k, i]) => { const c = document.createElement('button'), p = document.createElement('i'), e = document.createElement('em'), n = document.createElement('span'); c.dataset.i = i; n.textContent = k.name; c.append(S.icon(p, i), n, e); c.hidden = tab !== 'All' && k.group !== tab; c.onclick = () => { look = i; S.show(i); sfx('swish'); grid(); }; return c; })); G.scrollTop = 0; }
  for (const c of G.children) { const i = +c.dataset.i, o = mineAll.includes(i), e = c.lastChild; c.classList.toggle('no', !o); c.setAttribute('aria-pressed', i === look); e.replaceChildren(); if (o) e.textContent = i === save[S.cur] ? 'In use' : 'Yours'; else { const q = document.createElement('i'); q.className = 'cu'; q.style.background = '#c9f28a'; e.append(q, S.all[i].cost); } }
  b.disabled = !own && save.bank < s.cost; b.textContent = own ? 'Use ' + s.name : save.bank >= s.cost ? 'Unlock ' + s.name + ' for ' + s.cost : 'Need ' + (s.cost - save.bank) + ' more cucumbers';
}
$('pkB').onclick = () => { const S = SHOP[shop], c = S.all[look].cost; if (!save[S.own].includes(look)) { if (save.bank < c) return; save.bank -= c; save[S.own].push(look); sfx('power'); world.spin = 1.2; } else { save[S.cur] = look; keep(); return closePick(); } save[S.cur] = look; keep(); grid(); };
function closePick() { world.showRide = false; look = save.skin; world.setSkin(look); world.setRide(save.ride); world.pick = 0;
  if (back === 'pass') { turns.skin[turns.i] = save.skin; save.skin = mine; keep(); return pass(); } if (back === 'turnset') { TSK[tw] = save.skin; if (tw) save.skin = mine; keep(); world.setSkin(save.skin); tnames(); return show('turnset'); } if (room) room.dress(save.skin, save.ride); if (back === 'lobby' && room) { room.busy(0); players(); show('lobby'); } else { menu(); show('menu'); } }
$('pkX').onclick = closePick; $('skB').onclick = () => openPick('menu'); $('rdB').onclick = () => openPick('menu', 'ride'); $('dress').onclick = () => openPick('lobby');
$('snd').onclick = () => { save.sound = !save.sound; setSound(save.sound); keep(); menu(); };
document.querySelectorAll('[data-home]').forEach(b => b.onclick = home); $('home').onclick = $('quit').onclick = $('leave').onclick = () => home();
document.addEventListener('pointerup', () => { const first = wake(); if (first && state === 'menu') music(true, true); }); document.addEventListener('click', e => { if (e.target.closest('.btn,#skB,#rdB')) sfx('tap'); });

/* ---------- starting and ending a run ---------- */
function begin(seed, skinId) {
  world.showRide = false; world.setSkin(skinId === undefined ? save.skin : skinId); world.setRide(save.ride); rideIcon($('rdi'), save.ride); world.reset(); run = new Run(seed, event); run.fill();
  view = target = null; $('watch').hidden = true; $('ride').hidden = false; voiceUI(); setTempo(1); world.pick = 0; if (room) room.busy(0); revives = 0; endT = 0; swimHint = 0; state = 'count'; count = 3.2; show(null); $('hud').hidden = false; $('pauseBtn').hidden = mode === 'online'; $('rank').replaceChildren(); music(false); setTimeout(() => state !== 'menu' && music(true), 3200);
}
$('play').onclick = () => { if (game) return openSetup('solo'); mode = 'solo'; save.runs++; keep(); passed = board.list('friends').filter(p => !p.me && p.d > 50).map(p => ({ n: p.n, d: p.d })).reverse(); begin(1 + Math.floor(Math.random() * 4e9)); };
let swimHint = 0;
function event(e, o) {
  const x = run.x, y = run.y, wet = run.swim; if (wet && (e === 'jump' || e === 'land' || e === 'slide' || e === 'boing')) { sfx(e === 'slide' ? 'dive' : 'splash'); world.burst(x, .05, -.1, ['#ffffff', '#d8f6ff', '#8fdcf0'], e === 'slide' ? 10 : 16, 2.6, 1.25); if (e === 'land') return; } else sfx(e);
  if (e === 'coin') world.burst(x, y + .8, -.4, ['#c9f28a', '#2f8a3a'], 3, 2);
  else if (e === 'power') { world.burst(x, y + 1, 0, ['#ffcf3a', '#fff', '#ef7fa8'], 16, 4); say(NAMES[o], 1); }
  else if (e === 'boing') world.burst(x, y + .1, .2, ['#c9ff3a', '#ff3d8b', '#ffffff'], 12, 3);
  else if (e === 'board') { world.burst(x, y + .2, 0, ['#ffcf3a', '#fff', '#5ad1c4'], 18, 4); const r = world.me.userData.board.userData; if (r.sound) sfx(r.sound); say(RIDES[save.ride].name + '!', .9); }
  else if (e === 'boardbreak') { world.shake = .9; world.burst(x, y + .4, 0, ['#ffcf3a', '#c08a4e', '#fff5df', '#d6352f'], 34, 5); say('Saved by your ride!', 1); }
  else if (e === 'level') { say(o === 30 ? 'Level 30: Mode Gila!' : 'Level ' + o + ': ' + ZNAME[(o - 1) % ZNAME.length], o === 30 ? 2.6 : 1.6); if (isSea(o - 1)) swimHint = 1.5; if (o === 30) { world.shake = 1; sfx('honk'); } setTempo(1 + Math.min(.5, (o - 1) * .07) + (o >= 30 ? .12 : 0)); }
  else if (e === 'bump') { world.shake = .7; }
  else if (e === 'shieldbreak') { world.shake = .8; world.burst(x, y + 1, 0, ['#8a5a34', '#fffaf0'], 26, 5); }
  else if (e === 'land' && run.slide <= 0) world.burst(x, y + .05, .2, ['#d9c7a8'], 4, 1.6);
  else if (e === 'crash') { world.shake = 1.2; world.burst(x, y + 1, -.6, ['#ffcf3a', '#fff5df', '#d6352f'], 30, 5); state = 'over'; endT = 1.15; music(false); if (mode === 'online' && room) room.died(run.d); }
}
let sayT = 0; function say(t, s, big) { const b = $('big'); b.style.color = ''; b.textContent = t; b.className = 'd' + (big ? '' : ' msg'); b.hidden = false; sayT = s; }
const row = (name, val, o = {}) => { const li = document.createElement('li'); if (o.cls) li.className = o.cls; if (o.team !== undefined) { const t = document.createElement('i'); t.className = 'tm t' + o.team; li.append(t); } if (o.skin !== undefined) { const d = document.createElement('i'); d.className = 'av'; li.append(sprite(d, SKINS[o.skin] ? o.skin : 0)); } const s = document.createElement('span'); s.textContent = name; const e = document.createElement('em'); e.textContent = val; li.append(s, e); if (o.p && room && room.voice) { if (room.voice.talking(o.p)) li.classList.add('talk'); if (o.p.m) { const t = document.createElement('span'); t.innerHTML = '<svg class="mi" viewBox="0 0 24 24"><path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4"/></svg>'; t.style.flex = 'none'; e.before(t); } } return li; };
function bankRun() { save.bank += run.coins; run.coins = 0; save.best = Math.max(save.best, Math.floor(run.score)); keep(); }
function ended() {
  const sc = Math.floor(run.score), m = Math.floor(run.d), re = $('revive'), L = $('oL'); L.replaceChildren(); re.hidden = true; $('again').disabled = false; $('home').textContent = 'Menu'; $('hud').hidden = true; $('home').hidden = false;
  if (mode === 'solo') {
    const best = board.mine(m, sc, save.skin), cost = 40 * 2 ** revives, got = run.coins; $('oT').textContent = best ? 'New best!' : 'Buaya got you'; $('oS').textContent = sc; $('oI').textContent = m + ' m run (' + place(m) + '), ' + got + ' cucumbers picked. Best ' + m2(board.me.d) + '.' + chase(m); if (best) board.sync();
    bankRun(); if (save.bank >= cost && revives < 3) { re.hidden = false; re.textContent = 'Carry on for ' + cost + ' cucumbers'; re.onclick = () => { save.bank -= cost; keep(); revives++; run.revive(); state = 'run'; show(null); $('hud').hidden = false; music(true); }; }
    $('again').textContent = 'Choose character'; show('over');
  } else if (mode === 'turns') {
    bankRun(); board.guest(turns.names[turns.i], m, turns.skin[turns.i]); turns.res[turns.i] = { n: turns.names[turns.i], d: m, i: turns.i }; turns.i++;
    if (turns.i < turns.names.length) return pass();
    const r = [...turns.res].sort((a, b) => b.d - a.d); $('oT').textContent = r[0].d === r[1].d ? 'It is a tie!' : r[0].n + ' wins!'; $('oS').textContent = r[0].d + ' m'; $('oI').textContent = 'Same course, furthest run wins.';
    r.forEach((p, i) => L.append(row(i + 1 + '. ' + p.n, p.d + ' m', { cls: i ? '' : 'top', skin: turns.skin[p.i] }))); $('again').textContent = 'Back to players'; show('over');
  } else { bankRun(); board.mine(m, sc, save.skin); if (room && room.alive().length) watch(room.alive()[0]); else { show('over'); results(); } }
}
/* ---------- spectating: follow whoever is still running ---------- */
function watch(p) {
  state = 'watch'; room.busy(2); target = p.id; goneT = 0; view = new Run(room.seed); world.setSkin(p.skin); world.setRide(p.k | 0); world.cut(); show(null); $('hud').hidden = false; $('ride').hidden = true; $('watch').hidden = false; $('big').hidden = true; $('power').replaceChildren(); $('power').dataset.k = '';
  const g = world.track(p, 0); view.follow({ d: g.d, x: g.x, y: g.y, f: p.f }); world.cx = view.x * .72; world.cy = view.y * .72; watchUI();
}
function watchUI() { const n = room.alive().length, p = room.players.get(target); $('wi').textContent = 'You ran ' + Math.floor(run.d) + ' m. Watching'; $('wn').textContent = p ? p.name : '…'; $('wp').style.visibility = $('wx').style.visibility = n > 1 ? 'visible' : 'hidden'; }
function hopTo(s) { const a = room ? room.alive().sort((x, y) => x.id < y.id ? -1 : 1) : []; if (!a.length) return; const i = a.findIndex(p => p.id === target); sfx('swish'); watch(a[(i + s + a.length) % a.length]); }
$('wp').onclick = () => hopTo(-1); $('wx').onclick = () => hopTo(1); $('wl').onclick = home;
function watchTick(dt) {
  const p = room && room.players.get(target);
  if (p && !p.dead) { const g = world.track(p, dt); g.k.visible = false; view.follow({ d: g.d, x: g.x, y: g.y, f: p.f }); if (world.skin !== p.skin) world.setSkin(p.skin); world.setRide(p.k | 0); }
  else if ((goneT += dt) > 1.6) { const a = room ? room.alive() : []; if (a.length) return watch(a[0]); state = 'over'; $('watch').hidden = true; $('hud').hidden = true; show('over'); results(); }
}
function results() {
  if (!room || state !== 'over' || $('over').hidden) return;
  const r = room.racers(), done = room.finished(), L = $('oL'); L.replaceChildren();
  $('oT').textContent = done ? (r[0].me ? 'You win!' : r[0].name + ' wins!') : 'You are out'; $('oS').textContent = Math.floor(run.d) + ' m'; $('oI').textContent = done ? 'Final result' : 'Others are still running. Hang on for the result.';
  for (const p of r) if (!p.me && p.pid && p.dead) board.meet(p.pid, { n: p.name, s: p.skin, d: p.d }); if (done && wonRound !== room.round) { wonRound = room.round; if (r.length > 1 && r[0].me && r[0].d > r[1].d) board.win(); room.hello(); board.sync(); }
  r.forEach((p, i) => L.append(row(i + 1 + '. ' + p.name + (p.me ? ' (you)' : ''), Math.floor(p.d) + ' m' + (p.dead ? '' : ' …'), { cls: i || !done ? '' : 'top', skin: p.skin })));
  room.busy(2); $('again').textContent = done ? 'Back to room' : 'Waiting…'; $('again').disabled = !done; $('home').textContent = 'Leave room';
}
// after a game nobody is pushed straight into another one: go back and pick a character first
$('again').onclick = () => { if (G) { const m = mode; if (m === 'online' && room) { endArcade(); return lobby(); } home(); if (m === 'solo') openPick('menu'); else { tnames(); show('turnset'); } return; } if (mode === 'solo') { home(); openPick('menu'); } else if (mode === 'turns') { home(); tnames(); show('turnset'); } else if (room) lobby(); };
$('pdress').onclick = () => openPick('pass');
$('pauseBtn').onclick = () => { if (state === 'run' && mode !== 'online') { state = 'paused'; music(false); $('pzT').textContent = 'Paused'; $('resume').textContent = 'Keep running'; $('quit').textContent = 'Quit to menu'; show('paused'); } };
$('apz').onclick = () => { if (!G || state !== 'arcade') return; apause = mode !== 'online'; $('pzT').textContent = apause ? 'Paused' : 'Match still running'; $('resume').textContent = 'Keep playing'; $('quit').textContent = mode === 'online' ? 'Leave room' : 'Quit to menu'; if (apause) { music(false); motor(0); } show('paused'); };
$('resume').onclick = () => { if (G) { if (apause) music(true); apause = false; return show(null); } state = 'count'; count = 2.2; show(null); music(true); };
document.addEventListener('visibilitychange', () => { if (document.hidden && G) { if (state === 'arcade' && $('paused').hidden && mode !== 'online') $('apz').onclick(); motor(0); music(false); } else if (G) { if (!apause) music(true); } else if (document.hidden) { if (mode === 'online' && room && (state === 'run' || state === 'count')) { run.dead = true; event('crash'); } else { $('pauseBtn').onclick(); music(false); } } });

/* ---------- same phone ---------- */
const TURN = [0, 7, 6, 30], TSK = [0, 7, 6, 30]; let tn = 2, tw = 0; const tnames = () => { const g = GAMES[game]; $('tH').textContent = g.same; $('tn').hidden = !!g.split; if (g.split) tn = 2; [...$('tn').children].forEach((c, i) => c.setAttribute('aria-pressed', i + 2 === tn)); $('tgo').textContent = game ? 'Next' : 'Start'; TSK[0] = save.skin; const box = $('tnames'), old = [...box.querySelectorAll('input')].map(i => i.value); box.replaceChildren(); for (let i = 0; i < tn; i++) { const n = document.createElement('input'); n.maxLength = 12; n.placeholder = 'Player ' + (i + 1); n.value = old[i] || (i ? '' : save.name); n.setAttribute('aria-label', 'Player ' + (i + 1) + ' name'); if (game) { const r = document.createElement('div'), a = document.createElement('button'); r.className = 'tr'; a.className = 'av'; a.setAttribute('aria-label', 'Player ' + (i + 1) + ' character'); sprite(a, TSK[i]); a.onclick = () => { tw = i; sfx('tap'); openPick('turnset'); }; r.append(a, n); box.append(r); } else box.append(n); } };
$('turns').onclick = () => { tnames(); show('turnset'); };
[...$('tn').children].forEach((b, i) => b.onclick = () => { tn = i + 2; tnames(); });
$('tgo').onclick = () => { if (game) { turns = { names: [...$('tnames').querySelectorAll('input')].map((n, i) => n.value.trim() || 'Player ' + (i + 1)), i: 0, res: [], skin: [...TSK], ride: [save.ride, 21, 25, 33], seed: 1 + Math.floor(Math.random() * 4e9) }; return openSetup('turns'); } mode = 'turns'; turns = { names: [...$('tnames').children].map((n, i) => n.value.trim() || 'Player ' + (i + 1)), i: 0, res: [], skin: [...TURN], seed: 1 + Math.floor(Math.random() * 4e9) }; pass(); };
let gpI = -1; const hi = () => GAMES[game].turns === 'high', unit = () => GAMES[game].unit || ' m';
function pass() { if (game) { const l = turns.res.length ? [...turns.res].sort((a, b) => hi() ? b.d - a.d : a.d - b.d)[0] : null; $('pn').textContent = turns.names[turns.i]; $('pt').textContent = l ? 'Beat ' + l.n + ': ' + (hi() ? l.d + unit() : lapT(l.d * 1000)) : 'You go first.'; return show('pass'); } const lead = turns.res.length ? [...turns.res].sort((a, b) => b.d - a.d)[0] : null; $('pn').textContent = turns.names[turns.i]; $('pt').textContent = lead ? 'Beat ' + lead.n + ': ' + lead.d + ' m' : 'You go first.'; show('pass'); }
$('pgo').onclick = () => game ? launch([{ id: 'p0', name: turns.names[turns.i], skin: turns.skin[turns.i], ride: turns.ride[turns.i], team: 0, local: 0 }], turns.seed) : begin(turns.seed, turns.skin[turns.i]);

/* ---------- the other games ---------- */
const opts = i => okOpts(i, (save.opt || {})[GAMES[i].id]), setOpt = (i, a) => { save.opt = { ...(save.opt || {}), [GAMES[i].id]: a }; keep(); };
let sBack = 'solo';
function openSetup(from, keepPos) {
  if (from === 'turns' && GAMES[game].caps) { const a = opts(game); if (GAMES[game].caps[a[0]] < turns.names.length) { a[0] = GAMES[game].caps.findIndex(c => c >= turns.names.length); setOpt(game, a); } }
  sBack = from; const g = GAMES[game], online = from === 'lobby', host = !online || room.me.host, a = opts(game); $('sT').textContent = 'Kancil ' + g.b; $('sH').textContent = g.how;
  $('sO').replaceChildren(...g.opt.map((o, i) => { if (o.hide || (o.solo && from !== 'solo') || (!host && !o.own) || (o.k === 'car' && (from === 'turns' || RIDES[save.ride].t !== 'car'))) return null; const w = document.createElement('div'), t = document.createElement('b'), s = document.createElement('div'); w.className = 'of'; s.className = 'seg'; t.textContent = o.k === 'car' ? 'Car (' + RIDES[save.ride].name + ' is your ride)' : o.n; s.append(...o.v.map(([n], j) => { const b = document.createElement('button'); b.textContent = n; b.dataset.o = o.k + j; b.setAttribute('aria-pressed', a[i] === j); if (from === 'turns' && g.caps && o.k === 'kind' && g.caps[j] < turns.names.length) b.disabled = true; b.onclick = () => { a[i] = j; setOpt(game, a); sfx('tap'); openSetup(from, 1); }; return b; })); w.append(t, s); if (o.note) { const q = document.createElement('small'); q.textContent = o.note[a[i]]; w.append(q); } return w; }).filter(Boolean)); if (game === 1 && RIDES[save.ride].t !== 'car' && from !== 'turns') { const q = document.createElement('small'); q.className = 'sub'; q.textContent = 'To race your own car, choose one under Ride first, for example the Elantra.'; $('sO').append(q); }
  $('sGo').textContent = online ? 'Done' : g.go; $('sB').hidden = online; show('setup'); if (!keepPos) $('setup').firstElementChild.scrollTop = 0;
}
$('sB').onclick = () => { if (sBack === 'turns') show('turnset'); else { menu(); show('menu'); } };
$('sGo').onclick = () => {
  if (sBack === 'lobby') { room.me.car = opts(1)[4]; if (room.me.host) room.pick(game, opts(game)); else room.hello(); return lobby(); }
  if (sBack === 'turns') { mode = 'turns'; if (GAMES[game].turns) return pass(); return launch(turns.names.map((n, i) => ({ id: 'p' + i, name: n, skin: turns.skin[i], ride: 0, team: GAMES[game].split ? i : 0, local: i })), turns.seed); }
  mode = 'solo'; save.runs++; keep(); launch([{ id: 'p0', name: save.name || 'You', skin: save.skin, ride: GAMES[game].ride || (game === 1 && opts(1)[4] && RIDES[save.ride].t === 'car') ? save.ride : 0, team: 0, local: 0 }], 1 + Math.floor(Math.random() * 4e9));
};
$('gset').onclick = () => openSetup('lobby'); $('swt').onclick = () => room && room.side(1 - room.me.team);
// people = who is playing. Bots, teams and settings come out the same on every phone
async function launch(people, seed, shared) {
  const g = GAMES[game], my = ++tok, oi = shared || opts(game), own = opts(game), set = build(game, oi.map((v, i) => g.opt[i].own ? own[i] : v), seed, people, mode); state = 'load'; dropBack(); music(false); show(null); $('hud').hidden = true; $('watch').hidden = true; $('tags').textContent = ''; say('Loading…', 30);
  let m; try { m = await import(g.file); } catch (e) { if (my !== tok) return; home(); say('Could not load the game. Check your internet.', 3); return; } if (my !== tok) return; const r = room, net = mode === 'online' && r ? { id: r.id, send: o => r.play(o), alive: id => r.here(id), gone: id => r.byes.has(id), on: null } : null; if (net) r.onGame = (id, o) => net.on && net.on(id, o);
  $('big').hidden = true; sayT = 0; document.body.classList.add('arc'); document.body.dataset.g = game; document.body.classList.toggle('duo', !!g.split && mode === 'turns'); apause = false; state = 'arcade'; world.r.setPixelRatio(world.dpr); let sent = false;
  G = new m[g.cls]({ r: world.r, canvas: $('c'), root: $('gh'), players: set.players, opts: set.opts, seed, net, sfx, motor, say, lite: world.dpr < 1, view: save.rview, onView: v => { save.rview = v; keep(); }, finish: res => { if (!sent) { sent = true; finished(res); } } }); G.oi = oi; $('apz').hidden = false; if (net && !set.players.some(p => p.id === r.id)) say('Watching this match', 2.4); voiceUI(); setTempo(1); setTimeout(() => my === tok && G && !apause && music(true), 1600);
}
// this phone slept through the end of a game: everybody else is back in the room, so go there too
let lateT = 0; function late(dt) { if (mode !== 'online' || !room || !G || state !== 'arcade') { lateT = 0; return; } const L = G.pl.filter(p => p.human && p.id !== room.id && room.players.has(p.id)); if (L.length && L.every(p => room.players.get(p.id).b !== 3)) { if ((lateT += dt) > 6) { lateT = 0; endArcade(); lobby(); say('The game ended while you were away', 3); } } else lateT = 0; }
function endArcade() { tok++; motor(0); if (room) room.onGame = null; if (!G) return; const g = G; G = null; g.dispose(); $('gh').textContent = ''; $('apz').hidden = true; $('big').hidden = true; document.body.classList.remove('arc', 'duo'); world.r.shadowMap.enabled = true; world.r.setRenderTarget(null); world.resize(); voiceUI(); }
addEventListener('resize', () => G && G.resize());
// slower phones: fewer pixels first, then no mirrors
let ft = 16, fc = 0; function pace(dt) { ft = ft * .97 + dt * 30; if (++fc > 120 && ft > 24 && world.dpr > .8) { fc = 0; world.dpr = Math.max(.8, world.dpr * .82); world.r.setPixelRatio(world.dpr); world.r.setSize(innerWidth, innerHeight, false); G.c.lite = world.dpr < 1; } }
function finished(res) {
  const L = $('oL'), lv = G.o_lv ?? values(game, G.oi).lv, pi = PTS[game]; save.bank += res.coins; keep(); music(false); $('apz').hidden = true; state = 'done'; if (!$('paused').hidden) show(null); apause = false;
  const won = id => res.winners.includes(id), nameOf = id => +id.slice(1); let note = '';
  if (mode === 'online') { if (won(room && room.id)) board.game(pi, 3); } else if (mode === 'solo') { if (won('p0')) board.game(pi, 1 + lv); } else if (!GAMES[game].turns) for (const id of res.winners) { const i = nameOf(id); board.game(pi, 3, turns.names[i], turns.skin[i]); }
  for (const b of res.best || []) if (game === 1) { if (board.game(b.track, b.v * 1000, mode === 'turns' ? b.name : null, b.skin) && b.me && mode !== 'turns') note = ' New best lap!'; } else if (game === 4 && (mode !== 'online' || b.me)) { if (board.game(BOWL, b.v, mode === 'turns' ? b.name : null, b.skin) && mode !== 'turns') note = ' New best score!'; }
  if (game === 7 && res.high && board.game(HIGH, res.high, mode === 'turns' ? turns.names[turns.i] : null, mode === 'turns' ? turns.skin[turns.i] : save.skin) && mode !== 'turns') note = '. New highest climb!';
  if (mode !== 'turns') board.sync(); $('revive').hidden = true; $('again').disabled = false;
  if (mode === 'turns' && GAMES[game].turns) { const h = hi(), f = d => h ? d + unit() : d > 8e5 ? '–' : lapT(d * 1000); turns.res[turns.i] = { n: turns.names[turns.i], d: h ? res.high : res.time || 9e5, i: turns.i }; turns.i++; if (turns.i < turns.names.length) { endArcade(); scenery(); return pass(); } const r = [...turns.res].sort((a, b) => h ? b.d - a.d : a.d - b.d); board.game(pi, 3, r[0].n, turns.skin[r[0].i]); res = { ...res, title: r[0].d === r[1].d ? 'It is a tie!' : r[0].n + ' wins!', stat: f(r[0].d), info: h ? (game === 7 ? 'Highest climb wins.' : 'The best score wins.') : 'Fastest race time wins.', coins: 0, rows: r.map((p, i) => ({ name: p.n, val: f(p.d), skin: turns.skin[p.i], top: !i })) }; }
  $('oT').textContent = res.title; $('oS').textContent = res.stat; $('oI').textContent = (res.info || '') + note + (res.coins ? ' +' + res.coins + ' cucumbers.' : ''); let n = 0; L.replaceChildren(...res.rows.map(p => row((GAMES[game].teams ? '' : ++n + '. ') + p.name, p.val, { cls: p.top ? 'top' : '', skin: p.skin })));
  if (room && mode === 'online') { room.busy(2); $('again').textContent = 'Back to room'; $('home').textContent = 'Leave room'; } else { $('again').textContent = mode === 'solo' ? 'Choose character' : 'Back to players'; $('home').textContent = 'Menu'; } show('over'); voiceUI();
}

/* ---------- online ---------- */
$('name').value = save.name;
$('online').onclick = () => { $('fErr').hidden = true; show('friends'); };
async function connect(fn, btn) {
  const n = $('name').value.trim(), err = $('fErr'), label = btn.textContent; err.hidden = true;
  if (!n) { err.textContent = 'Type your name first.'; err.hidden = false; return; }
  save.name = n; keep(); board.rename(n); wonRound = 0; $('create').disabled = $('join').disabled = true; btn.textContent = 'Wait…';
  const r = new Room({ name: n, skin: save.skin, ride: save.ride, board, game, opts: opts(game), car: opts(1)[4], brokers: P.get('broker') && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? P.get('broker').split(',') : null, onChange: () => { if (room === r) { players(); results(); } }, onStart: (s, g, o, L) => { mode = 'online'; netT = 0; endArcade(); if (GAMES[g]) pickGame(g); if (!g || !GAMES[g]) return begin(s); const me = r.me, P = (L || []).map(([id, team, ride]) => { const p = r.players.get(id); return p && { id, name: p.name, skin: SKINS[p.skin] ? p.skin : 0, ride: RIDES[ride] ? ride : 0, team, ...(p.me ? { local: 0 } : {}) }; }).filter(Boolean); if (!P.some(p => p.id === me.id)) return; r.busy(3); launch(P, s, okOpts(g, o)); }, onLost: () => { if (room !== r) return; room = null; home(); show('friends'); err.textContent = 'Lost the connection to the room. Check your internet and join again.'; err.hidden = false; } });
  try { if (!navigator.onLine) throw new Error('You are offline. Online rooms need internet; Same phone works without it.'); await fn(r); room = r; new Voice(r, voiceUI, P.get('peer') && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? P.get('peer') : null); mode = 'online'; lobby(); }
  catch (e) { r.leave(); err.textContent = e.message; err.hidden = false; }
  $('create').disabled = $('join').disabled = false; btn.textContent = label;
}
$('create').onclick = () => connect(r => r.create(), $('create')); $('join').onclick = () => connect(r => r.join($('code').value), $('join'));
$('code').oninput = e => { e.target.value = cleanCode(e.target.value); };
function lobby() { state = 'menu'; run = new Run(1); world.reset(); world.setSkin(save.skin); world.setRide(save.ride); $('hud').hidden = true; $('tags').textContent = ''; $('rc').textContent = room.code; room.busy(0); scenery(); music(true, true); players(); show('lobby'); }
function players() {
  const L = $('plist'), n = room.players.size, host = room.me.host, gt = GAMES[room.game] && GAMES[room.game].teams && !(GAMES[room.game].ffa && values(room.game, okOpts(room.game, room.opts)).mode), all = room.order(), seat = gt ? cap(room.game, okOpts(room.game, room.opts)) : 0, tm = gt ? sides(all.slice(0, seat)) : [], cnt = [0, 1].map(t => tm.filter(x => x === t).length); L.replaceChildren(); L.classList.toggle('many', n > 5);
  for (const p of all) L.append(row(p.name + (p.me ? ' (you)' : ''), p.b === 1 && !p.me ? 'Choosing…' : p.b === 2 && !p.me ? 'Still watching' : p.b === 3 && !p.me ? 'Playing' : p.host ? 'Host' : p.dead ? 'Ready' : 'Racing', { skin: p.skin, p, team: gt ? tm[all.indexOf(p)] : undefined }));
  const g = GAMES[room.game] || GAMES[0], gi = GAMES.indexOf(g); if (gi !== game && state === 'menu') pickGame(gi); $('gp').replaceChildren(...GAMES.map((q, i) => { const b = document.createElement('button'); b.append(art(document.createElement('i'), i), q.b); b.disabled = !host; b.setAttribute('aria-pressed', i === gi); b.onclick = () => { sfx('tap'); room.pick(i, opts(i)); }; return b; })); if (gpI !== gi) { gpI = gi; slideTo($('gp'), gi); } $('gi').textContent = (gi ? (gt && n > 1 ? cnt[0] + ' v ' + cnt[1] + ', ' : '') + (brief(gi, okOpts(gi, room.opts)) || g.tag) : 'Same course for everyone, furthest run wins') + (host ? '' : '. The host picks the game.') + (n > cap(gi, okOpts(gi, room.opts)) ? (host ? '. ' : ' ') + cap(gi, okOpts(gi, room.opts)) + ' play and the rest watch, then swap in next match.' : '') + (gt && n > 2 ? (host ? '. ' : ' ') + 'Teams stay even, so swap sides together with a friend.' : ''); $('gset').hidden = !gi || !host && gi !== 1; $('gset').textContent = host ? 'Game settings' : 'My driving settings'; $('swt').hidden = !gt || n < 3; $('begin').textContent = g.go;
  voiceUI(); $('begin').hidden = !host; $('begin').disabled = n < 2; $('lmsg').textContent = n < 2 ? 'Waiting for a friend to join.' : host ? ([...room.players.values()].some(p => !p.me && p.b) ? 'Someone is not back yet. You can wait or start.' : 'Everyone is ready.') : 'The host starts the game.';
}
$('begin').onclick = () => { if (!room) return; room.cap = game ? cap(game, okOpts(game, room.opts)) : 0; room.start(); };
$('share').onclick = async () => { const url = location.origin + location.pathname + '?room=' + room.code, text = 'Play with me in Kancil Arcade! Room code: ' + room.code; try { if (navigator.share) return await navigator.share({ title: 'Kancil Arcade', text, url }); await navigator.clipboard.writeText(text + ' ' + url); $('share').textContent = 'Link copied'; setTimeout(() => $('share').textContent = 'Send invite link', 1800); } catch (e) { if (e.name !== 'AbortError') $('share').textContent = 'Share the code instead'; } };

/* ---------- voice chat ---------- */
const MIC = '<svg viewBox="0 0 24 24"><path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4"/><path class="off" d="M4 3l16 18"/></svg>', SPK = '<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10zM17 9a4 4 0 0 1 0 6"/><path class="off" d="M4 3l16 18"/></svg>';
$('mic2').innerHTML = MIC; $('spk2').innerHTML = SPK;
function voiceUI() {
  const v = room && room.voice, m = !!v && v.mic, s = !!v && v.speaker; $('vh').hidden = !v || mode !== 'online' || !(G || !$('hud').hidden);
  for (const [a, b, on, ic, n] of [['mic', 'mic2', m, MIC, 'Mic'], ['spk', 'spk2', s, SPK, 'Speaker']]) { const t = n + (on ? ' on' : ' off'); if ($(a).dataset.t !== t) { $(a).dataset.t = t; $(a).innerHTML = ic + t; } $(a).setAttribute('aria-pressed', on); $(b).setAttribute('aria-pressed', on); }
  $('vmsg').textContent = v ? v.text() : ''; setDuck((!v || !(m || s) ? 1 : v.anyone() ? .3 : .6) * (G ? .55 : 1));
}
const vo = f => async () => { if (!room || !room.voice) return; wake(); const v = room.voice; await v[f](); voiceUI(); if (v.error && state !== 'menu') say(v.error, 2); if (state === 'menu') players(); };
for (const [id, f] of [['mic', 'toggleMic'], ['mic2', 'toggleMic'], ['spk', 'toggleSpeaker'], ['spk2', 'toggleSpeaker']]) $(id).onclick = vo(f);
setInterval(() => { if (room && room.voice && room.voice.on) { voiceUI(); if (state === 'menu' && !$('lobby').hidden) players(); } }, 400);

/* ---------- controls ---------- */
const act = a => { if (state === 'run') { run[a](); hintT = Math.max(hintT, 0); } };
let sx = 0, sy = 0, tid = null, t0 = 0, tapT = 0, tx = 0, ty = 0; const cv = $('c'), rb = $('ride');
const ride = () => { if (state === 'run' && !run.ride() && run.board <= 0 && run.wait > 0) say('Ride ready in ' + Math.ceil(run.wait) + 's', .8); };
const tap = (x, y) => { const n = performance.now(); if (n - tapT < 330 && Math.hypot(x - tx, y - ty) < 90) { tapT = 0; ride(); } else { tapT = n; tx = x; ty = y; } };
const ts = e => { if (tid !== null && [...e.touches].some(t => t.identifier === tid)) return; const t = e.changedTouches[0]; tid = t.identifier; sx = t.clientX; sy = t.clientY; t0 = performance.now(); };
const tm = e => { e.preventDefault(); for (const t of e.changedTouches) if (t.identifier === tid) { const dx = t.clientX - sx, dy = t.clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 26) return; act(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); sx = t.clientX; sy = t.clientY; tid = -1; } };
const te = e => { const t = e.changedTouches[0]; if (tid !== null && tid !== -1 && t.identifier === tid && performance.now() - t0 < 260 && Math.hypot(t.clientX - sx, t.clientY - sy) < 20 && e.type === 'touchend' && e.currentTarget === cv) tap(t.clientX, t.clientY); tid = null; };
for (const el of [cv, rb, $('mic2'), $('spk2')]) { el.addEventListener('touchstart', ts, { passive: true }); el.addEventListener('touchmove', tm, { passive: false }); el.addEventListener('touchend', te); el.addEventListener('touchcancel', te); }
rb.onclick = ride; cv.addEventListener('dblclick', e => { if (!('ontouchstart' in window) || e.pointerType === 'mouse') ride(); });
let md = null; cv.addEventListener('mousedown', e => md = [e.clientX, e.clientY]); addEventListener('mouseup', e => { if (!md) return; const dx = e.clientX - md[0], dy = e.clientY - md[1]; md = null; if (Math.max(Math.abs(dx), Math.abs(dy)) > 24) act(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); });
const KEYS = { ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right', ArrowUp: 'up', w: 'up', ' ': 'up', ArrowDown: 'down', s: 'down' };
addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (G) { if (e.key === 'Escape') $('paused').hidden ? $('apz').onclick() : $('resume').onclick(); return; } if (e.key === 'Escape' || e.key === 'p') return state === 'paused' ? $('resume').onclick() : $('pauseBtn').onclick(); if ((e.key === 'b' || e.key === 'Shift') && !e.repeat) return ride(); if (KEYS[e.key] && state === 'run') { e.preventDefault(); if (!e.repeat) act(KEYS[e.key]); } });
document.addEventListener('gesturestart', e => e.preventDefault());

/* ---------- loop ---------- */
let last = performance.now(), hudT = 0;
function hudDraw() {
  $('hud').classList.toggle('watching', state === 'watch');
  if (state === 'watch') { $('score').textContent = Math.floor(view.d) + ' m'; ranks(); return watchUI(); }
  rb.className = run.board > 0 ? 'on' : run.wait > 0 ? 'wait' : ''; rb.style.setProperty('--p', run.board > 0 ? run.board / 20 : run.wait > 0 ? 1 - run.wait / 25 : 1);
  $('score').textContent = Math.floor(run.score); $('coins').textContent = run.coins;
  const w = $('power'), on = Object.keys(run.pw); if (w.dataset.k !== on.join()) { w.dataset.k = on.join(); w.replaceChildren(...on.map(k => { const i = document.createElement('i'); i.textContent = NAMES[k]; i.dataset.p = k; return i; })); }
  for (const i of w.children) i.style.setProperty('--t', Math.min(1, run.pw[i.dataset.p] / ({ magnet: 10, shield: 20, double: 12, wau: 6, shoes: 12 })[i.dataset.p]));
  ranks();
}
function ranks() {
  if (mode === 'online' && room) $('rank').replaceChildren(...room.racers().map((p, i) => { const li = row(i + 1 + ' ' + p.name, Math.floor(p.d) + ' m', { cls: p.me ? 'me' : p.dead ? 'out' : '', p }); li.lastChild.style.fontStyle = 'normal'; return li; }));
}
function tags(dt) {
  const box = $('tags'); if (mode !== 'online' || !room || !room.inRace || state === 'menu') { if (box.firstChild) box.textContent = ''; return; }
  const live = new Set(); for (const p of room.racers()) { if (p.me || state === 'watch' && p.id === target) continue; const g = world.ghost(p, state === 'watch' ? view : run, dt); if (!g) continue; live.add(p.id); let b = box.querySelector('[data-i="' + p.id + '"]'); if (!b) { b = document.createElement('b'); b.dataset.i = p.id; box.append(b); } b.textContent = p.name; b.style.transform = 'translate(' + g.x * innerWidth + 'px,' + g.y * innerHeight + 'px) translate(-50%,-100%)'; }
  for (const b of [...box.children]) if (!live.has(b.dataset.i)) b.remove();
  for (const [id, g] of world.ghosts) if (!room.players.has(id)) g.k.visible = false;
}
function frame(now) {
  requestAnimationFrame(frame); const d = Math.max(0, (now - last) / 1000); last = now; tick(Math.min(.1, d), d);
}
function tick(dt, real) {
  if (sayT > 0 && (G || state === 'load') && (sayT -= dt) <= 0) $('big').hidden = true;
  if (G) { late(real || dt); if (!G) return; if (!apause) { G.tick(dt, real); if (G) pace(dt); } return; } if (state === 'load' || !$('hub').hidden) return;
  if (state === 'count') { const b = Math.ceil(count); count -= dt; const n = Math.ceil(count); if (count <= 0) { state = 'run'; say('Lari!', .7, true); sfx('go'); hintT = (save.seen2 || 0) < 2 && run.d < 1 ? 11 : 0; if (hintT) { save.seen2 = (save.seen2 || 0) + 1; keep(); } } else if (n !== b || $('big').hidden) { say(String(Math.min(3, n)), 1.2, true); if (n <= 3) sfx('tick'); } }
  if (state === 'run') {
    if (run.grounded && run.board <= 0 && run.slide <= 0 && (stepT -= dt) <= 0) { stepT = 3.6 / (run.v + 4); sfx(run.swim ? 'stroke' : 'step'); if (run.swim) stepT *= 1.8; }
    let t = dt; while (t > 0 && !run.dead) { const s = Math.min(t, 1 / 60); run.step(s); t -= s; }
    if (mode === 'solo' && passed.length && run.d > passed[0].d) { say('You passed ' + passed.shift().n + '!', 1.6); sfx('level'); }
    if (swimHint > 0 && (swimHint -= dt) <= 0) say('Swim! Swipe down to dive', 1.8);
    if (hintT > 0) { hintT -= dt; if (hintT < 10.3 && sayT <= 0) { const h = hintT > 7.8 ? 'Swipe left or right' : hintT > 5.2 ? 'Swipe up to jump' : hintT > 2.6 ? 'Swipe down to slide' : 'Double tap: your ride'; $('big').textContent = h; $('big').className = 'd msg'; $('big').hidden = false; if (hintT <= 0) $('big').hidden = true; } }
    if (mode === 'online' && room && !run.dead) { room.me.d = run.d; if ((netT -= dt) <= 0) { netT = .12; room.pos({ d: run.d, lane: run.x / 2.3, y: run.y, f: run.flags() }); } }
  }
  if (state === 'over' && endT > 0 && (endT -= dt) <= 0) ended();
  if (sayT > 0 && (sayT -= dt) <= 0 && hintT <= 0) $('big').hidden = true;
  if (state !== 'menu' && (hudT -= dt) <= 0) { hudT = .08; hudDraw(); }
  if (state === 'watch') watchTick(dt);
  if (state === 'watch') world.draw(view, goneT > 0 ? 'over' : 'watch', dt); else if (state !== 'paused') world.draw(run, state === 'menu' ? 'menu' : state === 'over' ? 'over' : 'run', dt);
  tags(dt);
}
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.kd = { tick, world, get run() { return run; }, get state() { return state; }, get room() { return room; }, get view() { return view; }, get G() { return G; }, get game() { return game; }, scenery, opts, pickGame, hub, home, launch, ids: GAMES.map(g => g.id), sprite, save, menu, keep, board };

/* ---------- install + offline ---------- */
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone, ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let prompt = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; $('install').hidden = false; });
if (ios && !standalone) $('install').hidden = false;
$('install').onclick = async () => { if (prompt) { prompt.prompt(); await prompt.userChoice; prompt = null; $('install').hidden = true; } else $('note').textContent = ios ? 'In Safari, tap Share, then Add to Home Screen.' : 'Open your browser menu, then tap Install or Add to Home screen.'; };
if ('serviceWorker' in navigator) navigator.serviceWorker.ready.then(() => { $('note').textContent = 'Saved on this phone. Solo and Same phone work offline.'; });
menu(); document.body.classList.remove('loading'); $('play').textContent = 'Play'; $('bank0').textContent = save.bank; { const i = GAMES.findIndex(g => g.id === P.get('g')); if (i >= 0) { pickGame(i); menu(); show('menu'); } } if (P.get('room')) { $('code').value = cleanCode(P.get('room')); show('friends'); history.replaceState(null, '', location.pathname + (P.get('broker') ? '?broker=' + encodeURIComponent(P.get('broker')) : '')); }
if (!P.has('still')) requestAnimationFrame(frame);
