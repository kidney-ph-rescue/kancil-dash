// The list of games, their settings, and how a match is put together. Every phone in a room runs build() with the same
// seed, settings and player list, so they all get the same teams.
// Computer players only join when somebody plays alone. With friends it is just the friends.
import { SKINS } from './models.js';
import { RIDES } from './rides.js';
const LV = { k: 'lv', n: 'Level', v: [['Easy', 0], ['Medium', 1], ['Hard', 2]], d: 1 }, CPU = { ...LV, solo: 1 }; // CPU: the level of the computer players, who only join when you play alone
export const GAMES = [
  { id: 'dash', a: 'Kancil', b: 'Dash', tag: 'Endless runner', go: 'Start race', max: 12, same: 'Take turns on the exact same course. Works with no internet.' },
  { id: 'race', a: 'Kancil', b: 'GP', tag: 'Formula racing, 1–12 players', go: 'Start race', max: 12, file: './race.js', cls: 'Race', min: 8, turns: 'time', same: 'Take turns in the same race. The fastest time wins.', how: 'You drive everything: steer on the left, hold GAS, slow down before corners. Keep holding BRAKE to reverse. Roll your thumb from GAS onto BOOST on the straights.', opt: [
    { k: 'track', n: 'Circuit', v: [['Sawah', 0], ['Pantai', 1], ['Kota', 2]], d: 0 }, { k: 'laps', n: 'Laps', v: [['2', 2], ['3', 3], ['5', 5]], d: 1 }, { ...CPU, d: 0 },
    { k: 'easy', n: 'Driving', v: [['Manual', 0]], d: 0, own: 1, hide: 1 }, { k: 'car', n: 'Car', v: [['Formula', 0], ['My ride', 1]], d: 0, own: 1 }] },
  { id: 'smash', a: 'Kancil', b: 'Smash', tag: 'Badminton, up to 4 players', go: 'Start match', max: 4, teams: 1, split: 1, file: './badminton.js', cls: 'Badminton', same: 'Two players on one phone. Hold it upright and sit face to face, or sideways and sit side by side.', how: 'Move with the stick. Press a shot as the shuttle arrives, or hold it early. Drag the shot button to aim.', opt: [
    { k: 'n', n: 'Match', v: [['Singles', 1], ['Doubles', 2]], d: 0, solo: 1 }, { k: 'to', n: 'Points', v: [['7', 7], ['11', 11], ['21', 21]], d: 1 }, { k: 'best', n: 'Games', v: [['One game', 1], ['Best of 3', 3]], d: 0 }, CPU] },
  { id: 'volley', a: 'Kancil', b: 'Volley', tag: 'Beach volleyball, up to 12', go: 'Start match', max: 12, teams: 1, split: 1, file: './volley.js', cls: 'Volley', same: 'Two players on one phone, one against one. Hold it upright and sit face to face, or sideways and sit side by side.', how: 'Move with the stick. PASS, SET, then SPIKE. Press BLOCK at the net. Drag a button to aim.', opt: [
    { k: 'n', n: 'Team size', v: [['2v2', 2], ['3v3', 3], ['4v4', 4], ['6v6', 6]], d: 1, solo: 1 }, { k: 'to', n: 'Points', v: [['7', 7], ['15', 15], ['25', 25]], d: 0 }, CPU] },
  { id: 'bowl', a: 'Kancil', b: 'Bowl', tag: 'Ten-pin bowling, 1–12 players', go: 'Start game', max: 12, file: './bowling.js', cls: 'Bowling', same: 'Pass the phone after every turn.', how: 'Set STAND, AIM and SPIN. Hold BOWL and let go while the ring is in the green.', opt: [
    { k: 'fr', n: 'Frames', v: [['3', 3], ['5', 5], ['10', 10]], d: 2 }, { k: 'riv', n: 'Computer rivals', v: [['0', 0], ['1', 1], ['2', 2], ['3', 3]], d: 1, solo: 1 }, LV] },
  { id: 'kart', a: 'Kancil', b: 'Kart', tag: 'Kart race with items, 1–12 players', go: 'Start race', max: 12, file: './kart.js', cls: 'Kart', min: 8, ride: 1, turns: 'time', same: 'Take turns in the same race. The fastest time wins.', how: 'You race on your own ride and drive everything yourself: steer, GAS, BRAKE. Keep holding BRAKE to reverse. Roll your thumb from GAS onto DRIFT in corners for a boost, and drive through the boxes to get an ITEM.', opt: [
    { k: 'track', n: 'Circuit', v: [['Kampung', 0], ['Gula-gula', 1], ['Angkasa', 2]], d: 0 }, { k: 'laps', n: 'Laps', v: [['2', 2], ['3', 3], ['5', 5]], d: 1 }, { ...CPU, d: 0 }] },
  { id: 'drop', a: 'Kancil', b: 'Drop', tag: 'Last one standing, 1–12 players', go: 'Start game', max: 12, file: './party.js', cls: 'Party', min: 8, duo: 4, split: 1, same: 'Two players on one phone, both on the same floor. Hold it upright and sit face to face, or sideways and sit side by side.', how: 'Move with the stick and JUMP. Falling Floor: every tile you touch drops. Spinning Bar: jump over it.', opt: [
    { k: 'kind', n: 'Arena', v: [['Falling Floor', 0], ['Spinning Bar', 1], ['Mix', 2]], d: 0 }, { k: 'rounds', n: 'Rounds', v: [['1', 1], ['3', 3], ['5', 5]], d: 1 }, CPU] },
  { id: 'climb', a: 'Kancil', b: 'Climb', tag: 'Tower climb, 1–12 players', go: 'Start climb', max: 12, file: './climb.js', cls: 'Climb', min: 5, turns: 'high', same: 'Take turns on the same tower. The highest climb wins.', how: 'Go left and right round the tower and jump up. Hold JUMP to go higher. Orange steps break, pink ones throw you up. Stay above the lava.', opt: [LV] },
  { id: 'party', a: 'Kancil', b: 'Party', tag: 'Nine mini games, 1–12 players', go: 'Start party', max: 12, file: './party.js', cls: 'Party', min: 8, duo: 4, split: 1, same: 'Two players on one phone. Hold it upright and sit face to face, or sideways and sit side by side.', how: 'Short surprise rounds with points added up. The rules show before each round.', opt: [
    { k: 'rounds', n: 'Rounds', v: [['3', 3], ['5', 5], ['9', 9]], d: 1 }, CPU] },
  { id: 'board', a: 'Kancil', b: 'Board', tag: 'Ludo, Snakes and Ladders, Congkak', go: 'Start game', max: 6, caps: [4, 6, 2], fill: [4, 4, 2], file: './table.js', cls: 'Table', same: 'Pass the phone round, everyone plays on the same board.', how: 'Ludo: roll a 6 to leave home, land on others to send them back. Congkak: tap one of your houses, end in your store to go again.', opt: [
    { k: 'kind', n: 'Board', v: [['Ludo', 0], ['Snakes', 1], ['Congkak', 2]], d: 0 }, { k: 'size', n: 'Length', v: [['Quick', 0], ['Classic', 1]], d: 0 }, CPU] },
];
export const cap = (g, a) => GAMES[g].caps ? GAMES[g].caps[values(g, a).kind] : GAMES[g].max;
export const defaults = g => (GAMES[g].opt || []).map(o => o.d);
export const okOpts = (g, a) => (GAMES[g].opt || []).map((o, i) => Array.isArray(a) && Number.isInteger(a[i]) && o.v[a[i]] ? a[i] : o.d);
export const values = (g, a) => { const r = {}; (GAMES[g].opt || []).forEach((o, i) => r[o.k] = o.v[a[i]][1]); return r; };
export const brief = (g, a, solo) => (GAMES[g].opt || []).map((o, i) => o.own || (o.solo && !solo) ? '' : /^\d+$/.test(o.v[a[i]][0]) ? o.v[a[i]][0] + ' ' + o.n.toLowerCase() : o.v[a[i]][0]).filter(Boolean).join(', ');
const rng = s => { s >>>= 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
// people: [{ id, name, skin, ride, team, local }]
// Fair sides for friends: 2 people play 1 v 1, 3 play 2 v 1, 4 play 2 v 2. Whoever is one too many changes side.
export const sides = P => { const per = Math.ceil(P.length / 2), c = [0, 0]; return P.map(p => { let t = p.team ? 1 : 0; if (c[t] >= per) t = 1 - t; c[t]++; return t; }); };
export function build(g, a, seed, people, mode) {
  const solo = mode === 'solo', M = GAMES[g], o = values(g, a), R = rng(seed); let P = people.slice(0, cap(g, a)).map(p => ({ ...p, human: true, team: 0 }));
  if (M.teams) { const t = solo ? [0] : sides(people.slice(0, P.length)); P.forEach((p, i) => p.team = t[i]); }
  if (solo) {
    const used = new Set(P.map(p => p.skin)), bot = team => { let s; do s = Math.floor(R() * SKINS.length); while (used.has(s)); used.add(s); return { team, name: SKINS[s].name.slice(0, 12), skin: s, human: false, ride: M.ride ? Math.floor(R() * RIDES.length) : 0 }; };
    if (M.teams) for (const t of [0, 1]) while (P.filter(p => p.team === t).length < o.n) P.push(bot(t));
    else { const n = M.fill ? M.fill[o.kind] : M.min || 1 + o.riv; while (P.length < n) P.push(bot(0)); }
  } else (M.opt || []).forEach(q => { if (q.solo && q.k === 'lv') o.lv = 1; });
  if (M.teams) P = [...P.filter(p => !p.team), ...P.filter(p => p.team)];
  return { players: P, opts: o };
}
