// The cast. Animals share one four-legged rig, people and birds share a two-legged one.
import { ride } from './rides.js';
import { T, Kit, CHAR, GHOST, box, rbox, cyl, ball, cone, ring } from './kit.js';
const PI = Math.PI;
const A = (name, cost, o) => ({ name, cost, group: 'Animals', kind: 'quad', ...o });
const B = (name, cost, o) => ({ name, cost, group: 'Animals', kind: 'bird', ...o });
const M = (name, cost, o) => ({ name, cost, group: 'Fantasy', kind: 'quad', ...o });
const H = (name, cost, o) => ({ name, cost, group: 'People', kind: 'human', ...o });
const deer = { ears: 'deer', snout: 'deer', tail: 'tuft', dots: 1 };
// order matters: saved games and online rooms refer to characters by number, so only add to the end
export const SKINS = [
  A('Kancil', 0, { ...deer, coat: '#b9683a', dark: '#7d3f22', belly: '#ffe9cf', sash: '#f4b92e', trim: '#c8252c' }),
  A('Pandan', 100, { ...deer, coat: '#6fae55', dark: '#3f7a35', belly: '#f0f8d8', sash: '#ffffff', trim: '#e8588a' }),
  A('Bunga Raya', 150, { ...deer, coat: '#e2506a', dark: '#9c2440', belly: '#ffe3e6', sash: '#2c7d4f', trim: '#f7cf3d' }),
  A('Malam', 200, { ...deer, coat: '#3a4a86', dark: '#212a57', belly: '#c9d6ff', sash: '#ff8a3c', trim: '#ffe27a' }),
  A('Emas', 1200, { ...deer, coat: '#f0b522', dark: '#b87a08', belly: '#fff6cf', sash: '#8a1c3c', trim: '#ffffff' }),
  A('Oyen', 0, { ears: 'cat', snout: 'cat', tail: 'cat', coat: '#f08a2c', dark: '#c25d12', belly: '#fff1dc', stripes: '#c9630f', leg: .5, neck: .12, l: .95, trim: '#2f7fc1' }),
  A('Arnab', 0, { ears: 'bunny', snout: 'cat', tail: 'puff', coat: '#f7f1ea', dark: '#d8cbbd', belly: '#ffffff', leg: .46, neck: .12, l: .85, h: 1.08, inner: '#ffb0bd', trim: '#e8588a' }),
  A('Harimau', 250, { ears: 'round', snout: 'cat', tail: 'long', coat: '#f39a2b', dark: '#2a1c18', belly: '#fff4e0', stripes: '#2a1c18', leg: .6, neck: .16, w: 1.12, head: 1.12, trim: '#c8252c' }),
  A('Tapir', 200, { ears: 'round', snout: 'tapir', tail: 'stub', coat: '#2b2a33', dark: '#1b1a21', belly: '#2b2a33', saddle: '#f5f2ee', leg: .52, neck: .16, w: 1.2, h: 1.12, trim: '#3aa6a0' }),
  A('Gajah', 400, { ears: 'elephant', snout: 'trunk', tail: 'thin', coat: '#8f9bb3', dark: '#6b7690', belly: '#a5b0c5', leg: .6, legR: 1.7, neck: .16, w: 1.4, h: 1.3, l: 1.02, head: 1.18, inner: '#e8a9b4', sash: '#c8252c', trim: '#f4b92e', hoof: '#e9e3d6' }),
  A('Panda', 300, { ears: 'round', snout: 'cat', tail: 'puff', coat: '#fbf8f3', dark: '#24222b', belly: '#ffffff', legs: '#24222b', patch: '#24222b', band: '#24222b', earC: '#24222b', leg: .48, legR: 1.35, neck: .14, w: 1.3, h: 1.18, l: .92, head: 1.2, trim: '#4fa05a' }),
  A('Rubah', 220, { ears: 'fox', snout: 'dog', tail: 'fox', coat: '#e2622a', dark: '#3a1d18', belly: '#fff2e2', legs: '#3a1d18', leg: .6, neck: .16, w: .95, trim: '#2f7fc1' }),
  A('Shiba', 220, { ears: 'fox', snout: 'dog', tail: 'curl', coat: '#e0a458', dark: '#b97a34', belly: '#fff6e8', leg: .56, neck: .16, trim: '#c8252c', scarf: '#c8252c' }),
  A('Lembu', 180, { ears: 'side', snout: 'cow', tail: 'thin', coat: '#fbf7f0', dark: '#2d2730', belly: '#fff', patches: '#2d2730', horns: '#e8dcc0', leg: .62, legR: 1.2, neck: .16, w: 1.24, h: 1.14, trim: '#f4b92e', hoof: '#4a3a36' }),
  A('Kambing', 180, { ears: 'side', snout: 'deer', tail: 'tuft', coat: '#e9e2d6', dark: '#a89b87', belly: '#fff', horns: '#7a6248', beard: '#fff', leg: .64, neck: .26, trim: '#3aa655' }),
  A('Singa', 450, { ears: 'round', snout: 'cat', tail: 'tassel', coat: '#e9ac4c', dark: '#8a4a1c', belly: '#fff0d2', mane: '#96501e', leg: .6, neck: .16, w: 1.1, head: 1.12, trim: '#c8252c' }),
  A('Beruang Madu', 260, { ears: 'round', snout: 'dog', tail: 'stub', coat: '#33262a', dark: '#1f1719', belly: '#33262a', bib: '#f2b542', snC: '#d9a566', leg: .5, legR: 1.4, neck: .14, w: 1.28, h: 1.16, l: .95, head: 1.12, trim: '#f2b542' }),
  A('Monyet', 240, { ears: 'side', snout: 'monkey', tail: 'curlLong', coat: '#8a5a3a', dark: '#5e3a24', belly: '#f0c9a0', face: '#f0c9a0', leg: .62, legR: .95, neck: .16, w: .92, l: .85, head: 1.12, trim: '#f7cf3d' }),
  A('Zebra', 280, { ears: 'deer', snout: 'horse', tail: 'tassel', coat: '#fbfaf7', dark: '#24222b', belly: '#fff', stripes: '#24222b', crest: '#24222b', leg: .76, neck: .42, trim: '#e8588a', hoof: '#24222b' }),
  A('Zirafah', 420, { ears: 'deer', snout: 'horse', tail: 'tassel', coat: '#f3c55c', dark: '#a8662a', belly: '#fff2cf', spots: '#b56f2c', ossi: 1, crest: '#a8662a', leg: .84, neck: .86, l: .92, trim: '#3aa655' }),
  A('Koala', 260, { ears: 'fluffy', snout: 'koala', tail: 'none', coat: '#9aa3b2', dark: '#6d7686', belly: '#eef1f5', leg: .44, legR: 1.2, neck: .12, w: 1.18, h: 1.1, l: .85, head: 1.25, inner: '#f2d5dc', trim: '#4fa05a' }),
  A('Kura-kura', 300, { ears: 'none', snout: 'none', tail: 'stub', coat: '#7dbb57', dark: '#4d8a3a', belly: '#e9e2a8', shell: '#a8672f', shell2: '#7a4520', leg: .42, legR: 1.3, neck: .22, w: 1.1, h: .8, trim: '#f7cf3d' }),
  A('Katak', 200, { ears: 'frog', snout: 'none', tail: 'none', coat: '#5fc04f', dark: '#358a38', belly: '#f2f7c9', dots: '#358a38', leg: .4, legR: 1.15, neck: .1, w: 1.25, h: .95, l: .8, head: 1.2, trim: '#ff8a3c' }),
  A('Dino', 500, { ears: 'none', snout: 'dino', tail: 'dino', coat: '#3fa89a', dark: '#22756e', belly: '#f6efc0', spikes: '#ff8a3c', dots: '#22756e', leg: .56, legR: 1.35, neck: .34, w: 1.14, trim: '#ff8a3c' }),
  M('Naga', 900, { ears: 'none', snout: 'dino', tail: 'dino', coat: '#d6352f', dark: '#8d1a24', belly: '#ffd678', spikes: '#ffcf3a', horns: '#ffcf3a', wings: '#ff8a3c', leg: .6, legR: 1.2, neck: .42, trim: '#ffcf3a' }),
  M('Unikorn', 800, { ears: 'deer', snout: 'horse', tail: 'rainbow', coat: '#fff6fb', dark: '#e9c4dd', belly: '#fff', uni: '#ffd23f', crest: 'rainbow', leg: .74, neck: .42, inner: '#ffb0d0', trim: '#b48cff', hoof: '#ffd23f' }),
  M('Robo Kancil', 700, { ears: 'antenna', snout: 'robot', tail: 'stub', coat: '#b9c6d6', dark: '#5d6b80', belly: '#e9f1f8', legs: '#5d6b80', robot: 1, eye: '#4ff0ff', leg: .7, neck: .3, sash: '#2b3a55', trim: '#4ff0ff', hoof: '#2b3a55' }),
  B('Ayam', 160, { coat: '#fbf7ef', dark: '#e3d6c0', belly: '#fff', beak: '#f5a623', comb: '#e2352f', tail: '#2f6b45', foot: '#f5a623', trim: '#e2352f' }),
  B('Itik', 160, { coat: '#ffd84a', dark: '#e8b21f', belly: '#ffe98c', beak: '#ff8a2c', bill: 1, foot: '#ff8a2c', trim: '#2f7fc1', tail: '#ffd84a', scarf: '#2f7fc1' }),
  B('Penguin', 260, { coat: '#2c3550', dark: '#1c2338', belly: '#ffffff', beak: '#ffb02e', foot: '#ffb02e', trim: '#e2352f', tail: '#1c2338', scarf: '#e2352f', tall: 1 }),
  H('Bintang Pop', 350, { hair: 'pop', hairC: '#25c4c9', hair2: '#8df3ee', top: '#f4f1fa', top2: '#ff5fa2', sleeve: '#f4f1fa', pants: '#2b2540', shoe: '#ff5fa2', mic: 1, star: '#ffcf3a', trim: '#ff5fa2' }),
  H('Rocker', 350, { hair: 'mohawk', hairC: '#ff3d6e', hair2: '#ffb03a', top: '#26222e', top2: '#e9e4f0', sleeve: '#26222e', pants: '#3b4f86', shoe: '#e2352f', guitar: 1, trim: '#ff3d6e' }),
  H('Pemain Bola', 220, { hair: 'short', hairC: '#2a1c18', top: '#ffcf3a', top2: '#1d1c24', sleeve: '#ffcf3a', pants: '#1d1c24', shoe: '#ffffff', shorts: 1, stripes: '#1d1c24', num: 1, skin: '#b97a4c', trim: '#1d1c24' }),
  H('Kakak Laju', 220, { hair: 'tudung', hairC: '#ef7fa8', top: '#1f7f86', top2: '#ffcf3a', sleeve: '#1f7f86', pants: '#26304d', shoe: '#ffffff', skin: '#e0a878', trim: '#ef7fa8' }),
  H('Pesilat', 300, { hair: 'tanjak', hairC: '#2a1c18', cap: '#c8252c', top: '#1c1b22', top2: '#c8252c', sleeve: '#1c1b22', pants: '#1c1b22', shoe: '#c68a5a', sash: '#c8252c', skin: '#c68a5a', trim: '#f4b92e' }),
  H('Ninja', 380, { hair: 'ninja', hairC: '#2a2f52', top: '#2a2f52', top2: '#e2352f', sleeve: '#2a2f52', pants: '#1e2240', shoe: '#14162b', sash: '#e2352f', sword: 1, trim: '#e2352f' }),
  H('Angkasawan', 600, { hair: 'helmet', hairC: '#ffffff', top: '#f3f5fa', top2: '#ff8a2c', sleeve: '#f3f5fa', pants: '#f3f5fa', shoe: '#9aa5ba', pack: '#cfd6e4', bulky: 1, trim: '#ff8a2c' }),
  H('Makcik Pasar', 280, { hair: 'bun', hairC: '#4a4450', top: '#b3387e', top2: '#ffd86b', sleeve: '#b3387e', pants: '#7a2a8a', skirt: '#ffb347', shoe: '#7a4a22', skin: '#d79a68', flowers: 1, trim: '#ffd86b' }),
  { name: 'Pocong Comel', cost: 666, group: 'Fantasy', kind: 'hop', coat: '#f7f4ec', dark: '#d8d2c0', trim: '#b6a57e' },
  H('Alien', 500, { group: 'Fantasy', hair: 'alien', hairC: '#7be06a', skin: '#7be06a', top: '#5a3fa8', top2: '#4ff0ff', sleeve: '#7be06a', pants: '#3a2a78', shoe: '#2a1f58', bigEyes: 1, trim: '#4ff0ff' }),
  // football: our own league, our own stars
  ...[['Zul Roket', 9, '#e2352f', '#ffffff', '#ffffff', 'spiky', '#2a1c18', '#c68a5a', 260], ['Kapten Hakim', 4, '#1d4fb8', '#ffcf3a', '#1d4fb8', 'fade', '#1c1416', '#8a5636', 320, { beard: '#1c1416', band: '#ffcf3a' }], ['Rafi Gelecek', 11, '#12a06a', '#ffffff', '#ffffff', 'curly', '#4a2a1c', '#d79a68', 280], ['Dani Turbo', 17, '#ff8a2c', '#1d1c24', '#1d1c24', 'slick', '#e8c46a', '#f3c49c', 300, { headband: '#ffffff' }], ['Aina Gol', 14, '#b48cff', '#ffffff', '#4a2a88', 'pony', '#3a2018', '#e0a878', 280, { lash: 1 }], ['Bala Guntur', 22, '#24222b', '#4ff0ff', '#24222b', 'fade', '#1c1416', '#6e4228', 340, { must: '#1c1416' }]].map(([n, num, a, b, p, hair, hc, skin, cost, x]) => H(n, cost, { group: 'Football', hair, hairC: hc, top: a, top2: b, sleeve: a, pants: p, shoe: b === '#ffffff' ? '#ffcf3a' : b, sock: a, shorts: 1, number: num, skin, trim: b, ...x })),
  H('Tembok (GK)', 300, { group: 'Football', hair: 'short', hairC: '#7a4a26', top: '#c9f23a', top2: '#24222b', sleeve: '#c9f23a', pants: '#24222b', shoe: '#ff5fa2', sock: '#c9f23a', shorts: 1, number: 1, skin: '#f3c49c', glove: '#ff5fa2', big: 1.1, trim: '#24222b' }),
  H('Coach Wisel', 260, { group: 'Football', hair: 'short', hairC: '#b9b4ae', hat: 'cap', hatC: '#1d4fb8', top: '#1d4fb8', top2: '#ffffff', sleeve: '#1d4fb8', pants: '#1a2a55', shoe: '#ffffff', whistle: 1, must: '#b9b4ae', skin: '#d79a68', trim: '#ffffff' }),
  // NEON5: an invented boy group
  ...[['Taero', 'twoTone', '#ff4fa0', '#fff0f7'], ['Nuri', 'bowl', '#ffd84a', '#fff3b0'], ['Dojin', 'spiky', '#5b7bff', '#a9baff'], ['Kiwoo', 'curly', '#ff8a3c', '#ffc08a'], ['Byul', 'slick', '#c9ced8', '#ffffff']].map(([n, hair, a, b], i) => H(n + ' NEON5', 400, { group: 'Idols', hair, hairC: a, hair2: b, top: '#1b1a24', top2: a, sleeve: '#1b1a24', pants: '#1b1a24', shoe: '#ffffff', neon: a, mic: i % 2 === 0, handMic: i % 2, earring: 1, trim: a })),
  // LUMI: an invented girl group
  ...[['Mirae', 'long', '#ff9ac8', '#ffd6e8'], ['Sebyeok', 'bob', '#7ad9ff', '#d2f4ff'], ['Yeppi', 'twin', '#c79bff', '#ecd9ff'], ['Dallae', 'pony', '#ffcf6a', '#fff0c4']].map(([n, hair, a, b], i) => H(n + ' LUMI', 400, { group: 'Idols', hair, hairC: a, hair2: b, top: '#ffffff', top2: a, sleeve: '#ffffff', pants: '#ffffff', skirt: a, shoe: a, boots: '#ffffff', star: '#ffcf3a', lash: 1, bow: i % 2 ? a : 0, mic: i % 2 === 0, handMic: i % 2, trim: a })),
  // the kitchen
  H('Chef Sambal', 320, { group: 'Chefs', hair: 'short', hairC: '#1c1416', hat: 'toque', hatC: '#ffffff', top: '#ffffff', top2: '#e2352f', sleeve: '#ffffff', pants: '#3a3a48', shoe: '#24222b', buttons: '#e2352f', neck: '#e2352f', must: '#1c1416', pan: 1, skin: '#b97a4c', trim: '#e2352f' }),
  H('Chef Spageti', 320, { group: 'Chefs', hair: 'curly', hairC: '#7a4a26', hat: 'toque', hatC: '#fff6e2', top: '#fff6e2', top2: '#2f9a4f', sleeve: '#fff6e2', pants: '#b8392a', shoe: '#5a3420', buttons: '#2f9a4f', neck: '#2f9a4f', must: '#7a4a26', curl: 1, bulky: 1, bare: 1, trim: '#2f9a4f' }),
  H('Chef Wasabi', 320, { group: 'Chefs', hair: 'bun2', hairC: '#1c1a24', top: '#26345c', top2: '#ffffff', sleeve: '#26345c', pants: '#26345c', shoe: '#c98a4e', headband: '#ffffff', apron: '#ffffff', knot: 1, trim: '#a6d94a' }),
  H('Chef Macaron', 340, { group: 'Chefs', hair: 'long', hairC: '#8a4a2c', hat: 'toque', hatC: '#ffd6e8', top: '#ffd6e8', top2: '#7ad9c4', sleeve: '#ffd6e8', pants: '#ffffff', skirt: '#7ad9c4', shoe: '#ff7ab0', buttons: '#ffffff', neck: '#7ad9c4', lash: 1, trim: '#ff7ab0' }),
  H('Abang Satay', 280, { group: 'Chefs', hair: 'short', hairC: '#1c1416', hat: 'cap', hatC: '#e2352f', top: '#ffcf3a', top2: '#e2352f', sleeve: '#ffcf3a', pants: '#4a3a36', shoe: '#2f7fc1', apron: '#e2352f', satay: 1, beard: '#1c1416', skin: '#a86a40', trim: '#e2352f' }),
  // more people
  H('Abang Bomba', 300, { hair: 'short', hairC: '#1c1416', hat: 'fire', hatC: '#ffcf3a', top: '#e2352f', top2: '#f4ff6a', sleeve: '#e2352f', pants: '#e2352f', shoe: '#24222b', hivis: '#f4ff6a', tank: 1, bare: 1, skin: '#c68a5a', trim: '#ffcf3a' }),
  H('Doktor Hana', 280, { hair: 'tudung', hairC: '#7ad9c4', top: '#ffffff', top2: '#7ad9c4', sleeve: '#ffffff', pants: '#2f8f8a', shoe: '#ffffff', stetho: 1, coat: '#ffffff', skin: '#e0a878', trim: '#7ad9c4' }),
  H('Gamer Boy', 260, { hair: 'bowl', hairC: '#3a2a55', top: '#7b3fc4', top2: '#5cff9a', sleeve: '#7b3fc4', pants: '#24222b', shoe: '#5cff9a', phones: '#5cff9a', hood: '#5a2c9a', glasses: 1, trim: '#5cff9a' }),
  H('DJ Malam', 360, { hair: 'afro', hairC: '#2a1c18', top: '#ff5fa2', top2: '#ffcf3a', sleeve: '#ff5fa2', pants: '#2456c8', shoe: '#ffcf3a', phones: '#4ff0ff', shades: 1, neon: '#ffcf3a', skin: '#7a4a2c', trim: '#4ff0ff' }),
  H('Kapten Lanun', 450, { hair: 'long', hairC: '#2a1c18', hat: 'pirate', hatC: '#1c1a24', top: '#8d1a24', top2: '#ffcf3a', sleeve: '#8d1a24', pants: '#3a3a48', shoe: '#24170f', patchEye: 1, beard: '#2a1c18', sash: '#ffcf3a', skin: '#c68a5a', trim: '#ffcf3a' }),
  H('Puteri Santubung', 500, { hair: 'long', hairC: '#1c1416', hat: 'crown', hatC: '#ffcf3a', top: '#178a8f', top2: '#ffcf3a', sleeve: '#178a8f', pants: '#178a8f', skirt: '#1fb0a8', gown: 1, shoe: '#ffcf3a', lash: 1, neon: '#ffcf3a', skin: '#e0a878', trim: '#ffcf3a' }),
  H('Wira Petir', 650, { group: 'Fantasy', hair: 'spiky', hairC: '#1c1a24', top: '#2456c8', top2: '#ffcf3a', sleeve: '#2456c8', pants: '#1a2f7a', shoe: '#ffcf3a', cape: '#e2352f', mask: '#ffcf3a', bolt: 1, glove: '#ffcf3a', trim: '#ffcf3a' }),
  H('Tok Sihir', 600, { group: 'Fantasy', hair: 'long', hairC: '#f1eef6', hat: 'wizard', hatC: '#4a2a88', top: '#4a2a88', top2: '#ffcf3a', sleeve: '#4a2a88', pants: '#4a2a88', skirt: '#4a2a88', gown: 1, shoe: '#24170f', bigBeard: '#f1eef6', cape: '#331c66', trim: '#4ff0ff' }),
  // more animals
  A('Badak', 380, { ears: 'round', snout: 'rhino', tail: 'thin', coat: '#9a97a6', dark: '#6f6c7c', belly: '#b3b0bf', leg: .54, legR: 1.6, neck: .14, w: 1.36, h: 1.24, l: 1.02, head: 1.15, armor: '#86838f', trim: '#4fa05a', hoof: '#5d5a68' }),
  A('Si Hitam', 220, { ears: 'cat', snout: 'cat', tail: 'cat', coat: '#24222b', dark: '#17151c', belly: '#34313d', leg: .5, neck: .12, l: .95, scarf: '#ffcf3a', bell: 1, trim: '#b48cff' }),
  A('Husky', 300, { ears: 'fox', snout: 'dog', tail: 'curl', coat: '#6f7d94', dark: '#3f4a5e', belly: '#ffffff', face: '#ffffff', leg: .6, neck: .16, scarf: '#2f7fc1', trim: '#2f7fc1' }),
  B('Enggang', 420, { coat: '#24222b', dark: '#17151c', belly: '#ffffff', beak: '#ffcf3a', casque: '#ff8a2c', foot: '#6f6c7c', trim: '#ffcf3a', tail: '#ffffff', big: 1 }),
  B('Burung Hantu', 300, { coat: '#8a5a3a', dark: '#5e3a24', belly: '#f0d9b4', beak: '#ffb02e', foot: '#ffb02e', tufts: 1, disc: '#f7e6c8', trim: '#ffb02e', tail: '#5e3a24', tall: 1 }),
  B('Flamingo', 340, { coat: '#ff8fb8', dark: '#f0679a', belly: '#ffc0d6', beak: '#ffffff', tip: '#24222b', foot: '#ff6f9f', trim: '#ff5fa2', tail: '#ff6f9f', lanky: 1 }),
  { name: 'Raja Durian', cost: 555, group: 'Fantasy', kind: 'hop', fruit: 'durian', coat: '#a9b63c', dark: '#7f8c24', trim: '#ffcf3a' },
  { name: 'Si Ketupat', cost: 400, group: 'Fantasy', kind: 'hop', fruit: 'ketupat', coat: '#9ccf4a', dark: '#6fa52e', trim: '#ffe06a' },
  H('Pak Tani', 240, { hair: 'short', hairC: '#b9b4ae', hat: 'cone', hatC: '#e6c274', top: '#3f8f55', top2: '#c98a4e', sleeve: '#3f8f55', pants: '#4a5a7a', shoe: '#5a3420', neck: '#e2352f', must: '#b9b4ae', skin: '#a86a40', trim: '#e6c274' }),
  H('Zombi Comel', 480, { group: 'Fantasy', hair: 'spiky', hairC: '#3a4a3a', top: '#7a6a8a', top2: '#4a3a5a', sleeve: '#7a6a8a', pants: '#4a5a6a', shoe: '#3a2a20', skin: '#8fcf8a', hood: '#5a4a6a', trim: '#b6ff6a' }),
  // the gang
  ...[
    ['CT', { hair: 'tudung', hairC: '#d9d2cb', plush: 'giraffe', top: '#f7ecb4', top2: '#eadda0', sleeve: '#f7ecb4', puff: 1, peplum: '#f7ecb4', pants: '#1f1d24', shoe: '#2a2730', skin: '#f0c8a0', party: '#ff8fb8', watch: '#6b3f26', stance: 'cross', trim: '#ff9a4a' }],
    ['Mai', { hair: 'tudung', hairC: '#1d1b22', plush: 'dino', top: '#1d1b22', top2: '#2b2832', sleeve: '#1d1b22', pants: '#1d1b22', skirt: '#1d1b22', gown: 1, shoe: '#2a2730', skin: '#f0c8a0', lash: 1, watch: '#e9c46a', stance: 'chin', trim: '#62b557' }],
    ['Put', { hair: 'tudung', hairC: '#f2bccb', plush: 'bear', top: '#1b1a20', top2: '#2b2832', sleeve: '#1b1a20', puff: 1, peplum: '#1b1a20', pants: '#2a2a33', shoe: '#1b1a20', skin: '#eec39a', lash: 1, phone: '#f4f4f6', bag: '#7a4526', stance: 'phone', trim: '#b9763c' }],
    ['Aref Laoban', { hair: 'wavy', hairC: '#1c181b', plush: 'shark', top: '#5f9fc0', top2: '#5f9fc0', pin: '#e9f4f8', sleeve: '#5f9fc0', pants: '#1f1d24', shoe: '#ffffff', skin: '#d9a272', lens: '#ffc93a', collar: '#5f9fc0', stance: 'head', trim: '#7d8894' }],
    ['Daos', { hair: 'wavy', hairC: '#17141a', big1: 1, top: '#20242c', top2: '#2b303a', sleeve: '#20242c', pants: '#17161b', shoe: '#17161b', skin: '#c98f60', shades: 1, plain: 1, collar: '#2b303a', strap: '#0f0f13', buttons1: '#454b57', watch: '#0f0f13', stance: 'cool', trim: '#4f5a6c' }],
  ].map(([n, x]) => H(n, 0, { friend: 1, ...x })),
  // meme-style cats and dogs: our own cartoon takes
  ...[
    A('Ramadhan Cat', 0, { ears: 'none', snout: 'cat', tail: 'cat', coat: '#e2994f', dark: '#c07430', belly: '#fff0dc', stripes: '#c9803a', hoof: '#f3c58e', leg: .46, legR: 1.12, neck: .37, w: 1.04, l: .94, head: 1.2, ramadhan: '#3cc35c', baju: '#7fa19c', baju2: '#93b3ad', baju3: '#5f807b', sit: .74, meme: 1, trim: '#3cc35c' }),
    A('Doggo Pahlawan', 0, { kind: 'human', beast: 'dog', coat: '#d99a55', belly: '#fbe7c2', dark: '#b87634', ears2: 'round', mood: 'smirk', top: '#d99a55', top2: '#fbe7c2', sleeve: '#d99a55', pants: '#d99a55', shoe: '#e59a6a', chub: 1, shield: 1, sword2: 1, stance: 'knight', trim: '#e2702a' }),
    A('Doggo Jeling', 0, { ears: 'floppy', snout: 'long', tail: 'thin', coat: '#b8683a', dark: '#8f4a26', belly: '#e9b892', snC: '#c67c4c', leg: .4, neck: .3, w: .86, l: 1.35, mood: 'side', col: '#c8283c', trim: '#c8283c' }),
    A('Doggo Cool', 0, { ears: 'fox', snout: 'dog', tail: 'curl', coat: '#fbf3e6', dark: '#e2b98a', belly: '#ffffff', tips: '#e0a468', leg: .56, neck: .18, w: 1.05, aviator: '#2f8fd6', trim: '#2f8fd6' }),
    A('Kucing Nangis', 200, { ears: 'cat', snout: 'cat', tail: 'cat', coat: '#a5795a', dark: '#6e4a34', belly: '#fff6ea', stripes: '#6e4a34', hoof: '#fff6ea', leg: .46, legR: 1.1, neck: .16, w: 1.02, l: .92, head: 1.24, mood: 'cry', blaze: '#fff6ea', sit: .55, trim: '#5ab8ff' }),
    A('Kucing Mata Besar', 180, { ears: 'cat', snout: 'cat', tail: 'cat', coat: '#a89a88', dark: '#5f5347', belly: '#fffaf2', stripes: '#6b5d50', leg: .48, neck: .12, l: .92, head: 1.16, mood: 'shock', iris: '#a9d13f', trim: '#a9d13f' }),
    A('Kucing Jelir', 160, { ears: 'cat', snout: 'cat', tail: 'cat', coat: '#8d8f98', dark: '#4e5059', belly: '#ffffff', stripes: '#55575f', leg: .5, neck: .12, l: .95, mood: 'tongue', trim: '#ff7f9a' }),
    A('Kucing Garang', 200, { ears: 'cat', snout: 'cat', tail: 'cat', coat: '#39394a', dark: '#24242f', belly: '#4a4a5d', leg: .46, legR: 1.2, neck: .12, w: 1.2, l: .92, head: 1.14, mood: 'angry', iris: '#ffb02e', col: '#e2352f', trim: '#e2352f' }),
    A('Kucing Boss', 300, { kind: 'human', beast: 'cat', coat: '#26252d', belly: '#ffffff', dark: '#17161c', blaze: '#ffffff', mood: 'angry', iris: '#ffd23f', top: '#23283a', top2: '#ffffff', sleeve: '#23283a', pants: '#23283a', shoe: '#111015', suit: '#d1282f', tailC: '#26252d', watch: '#ffd23f', stance: 'cross', trim: '#ffd23f' }),
    A('Kucing Roti', 220, { ears: 'cat', snout: 'cat', tail: 'cat', coat: '#f2c88a', dark: '#d79a52', belly: '#fff6e6', stripes: '#dba25c', leg: .48, neck: .14, l: .92, bread: 1, mood: 'calm', trim: '#c98a4c' }),
    A('Si Tompok', 160, { ears: 'cat', snout: 'cat', tail: 'cat', coat: '#fffaf2', dark: '#2d2730', belly: '#ffffff', patches: '#e8903a', patches2: '#2d2730', capC: ['#e8903a', '#2d2730'], leg: .5, neck: .12, l: .95, mood: 'happy', trim: '#ff8fb0' }),
    A('Kucing Kenyang', 220, { ears: 'cat', snout: 'cat', tail: 'cat', coat: '#f39a3c', dark: '#cf7418', belly: '#fff0d8', stripes: '#d67a1e', leg: .32, legR: 1.3, neck: .1, w: 1.6, h: 1.45, l: 1, head: 1.05, mood: 'sleepy', trim: '#7ad163' }),
    A('Corgi Senget', 220, { ears: 'fox', snout: 'dog', tail: 'puff', coat: '#e8954a', dark: '#c4702a', belly: '#ffffff', blaze: '#ffffff', leg: .32, legR: 1.1, legs: '#ffffff', noTip: 1, neck: .16, w: 1.08, l: 1.15, mood: 'smirk', trim: '#2f7fc1' }),
    A('Doggo Tenang', 200, { ears: 'floppy', snout: 'long', tail: 'thin', coat: '#6b3f28', dark: '#4a2a1a', belly: '#7d4c32', snC: '#7d4c32', leg: .6, neck: .24, w: 1.05, mood: 'calm', col: '#2f7fc1', trim: '#ffb35a' }),
    A('Doggo Hotdog', 280, { ears: 'floppy', snout: 'dog', tail: 'stub', coat: '#e2a552', dark: '#b87a30', belly: '#fff0d2', leg: .44, neck: .2, l: 1.25, w: .9, bun: 1, mood: 'begging', trim: '#e2352f' }),
    A('Pug Merajuk', 200, { ears: 'floppy', earC: '#3a2f2c', snout: 'pug', tail: 'curl', coat: '#e6c79a', dark: '#3a2f2c', belly: '#f3dcb8', leg: .4, legR: 1.1, neck: .1, w: 1.22, h: 1.1, l: .86, head: 1.12, mood: 'sad', col: '#7b3fc4', trim: '#7b3fc4' }),
    A('Si Bintik', 200, { ears: 'floppy', earC: '#24222b', snout: 'dog', tail: 'thin', coat: '#ffffff', dark: '#24222b', belly: '#ffffff', spots: '#24222b', leg: .62, neck: .2, mood: 'happy', col: '#e2352f', hoof: '#ffffff', trim: '#e2352f' }),
    A('Poodle Glam', 300, { ears: 'floppy', snout: 'long', tail: 'puff', coat: '#ffc2d8', dark: '#f79bbd', belly: '#ffd9e6', puffC: '#ffb0cc', fluff: '#ffb0cc', leg: .6, legR: .8, neck: .26, w: .92, mood: 'smile', col: '#ffffff', trim: '#ff5fa2' }),
    A('Doggo Kerja', 280, { kind: 'human', beast: 'dog', coat: '#e0a458', belly: '#fff6e8', dark: '#b97a34', blaze: '#fff6e8', mood: 'tired', top: '#ffffff', top2: '#e9eef6', sleeve: '#ffffff', pants: '#2b3550', shoe: '#1a1c28', suit2: '#2f6fd0', specs2: 1, tailC: '#e0a458', bag2: '#5a3420', trim: '#2f6fd0' }),
  ].map(k => ({ ...k, meme: 1 })),
  H('Ari', 0, { friend: 1, hair: 'tudung', hairC: '#22335f', shawl: 1, brooch: '#f4f6fb', top: '#4a83cc', top2: '#3f74b8', pin: '#1f3766', pinArm: 1, sleeve: '#4a83cc', longS: 1, peplum: '#4a83cc', collar: '#4a83cc', pants: '#18171c', shoe: '#2a2730', skin: '#eec39a', frame: '#dfe7f0', lash: 1, bow: 0, archer: '#17161a', stance: 'archer', trim: '#c8413c' }),
  H('Piya', 0, { friend: 1, hair: 'tudung', hairC: '#17161b', shawl: 1, hat: 'cap', hatC: '#cdd5e6', capS: 1.08, top: '#64294c', top2: '#4b1d39', sleeve: '#64294c', longS: 1, slim: 1, peplum: '#64294c', cuffs: '#4b1d39', pants: '#1c1b21', shoe: '#e9e6ea', skin: '#e3b088', frame: '#4a1c2a', frameR: .118, trim: '#8a3a66' }),
  H('Ittiut', 0, { friend: 1, hair: 'curtain', hairC: '#17141a', brow: '#17141a', grin: 1, top: '#edf2fb', top2: '#edf2fb', shirt: '#c8d4ea', sleeve: '#edf2fb', openC: '#f8faff', pants: '#79a3cf', wide: '#8fb6dc', shoe: '#f4f4f6', skin: '#c68d5f', bangle: ['#cfd5de', '#e3b552', '#3a3f4c'], stance: 'side', trim: '#6f8fd0' }),
  H('Pak Ayob', 0, { friend: 1, hair: 'bald', hairC: '#2b221f', brow: '#33261f', sleepy: '#cb976d', browY: .138, lips: '#cf7f78', thick: '#6d4b2b', stubble: '#8d6242', moles: [[-.02, .2], [-.165, -.2], [.17, -.215]], frame: '#c79a8d', frameR: .116, frameT: .0085, glint: '#8f5cff', top: '#5cace8', top2: '#4793d0', tee: '#4793d0', sleeve: '#5cace8', pants: '#2c2e38', shoe: '#f4f4f6', skin: '#d3a077', stance: 'side', trim: '#5cace8' }),
  H('Adam Chemat', 0, { friend: 1, hair: 'crop', hairC: '#17141a', brow: '#17141a', lips: '#a8654f', top: '#f3f4f6', top2: '#17171c', tee: '#17171c', side: '#2a2b33', shirtNo: '13', sleeve: '#f3f4f6', keeper: '#17171c', armC: '#ffe22e', pants: '#17171c', shoe: '#eee6d6', skin: '#bd8760', stance: 'ball', trim: '#ffe22e' }),
  H('Daknish', 0, { friend: 1, hair: 'part', hairC: '#17151b', brow: '#1d181b', lips: '#d9706f', lipY: .165, pixel: 1, top: '#23232c', top2: '#23232c', tee: '#2c2c37', melayu: 1, sampin: ['#19181d', '#8d7136', '#e0bc62'], sleeve: '#23232c', pants: '#19191f', shoe: '#141418', sole: '#33333c', skin: '#ecb995', stance: 'guns', trim: '#e0bc62' }),
];
const RAIN = ['#ff6b8b', '#ffb03a', '#ffe45c', '#6fdc8c', '#5ab8ff', '#b48cff'];

// spring shoes: a pair is hung on whatever legs the character has
function springs(root, mat) {
  const u = root.userData, list = [], q = u.kind === 'quad', at = u.legs ? u.legs.map(l => [l, 0, q ? -u.L + .02 : u.bird ? -.46 : -.62, q ? 0 : -.05]) : [[u.body, -.16, .02, -.03], [u.body, .16, .02, -.03]];
  for (const [p, x, y, z] of at) { const k = new Kit(), g = new T.Group(), w = q ? .2 : .24; k.add(rbox(w, .15, w * 1.55, .06), '#ff3d8b', x, y + .06, z - .02); k.add(rbox(w * 1.06, .05, w * 1.66, .02), '#ffffff', x, y - .02, z - .02); k.add(rbox(w * 1.04, .035, w * .7, .015), '#c9ff3a', x, y + .08, z - .02, { glow: 1 }); for (let i = 0; i < 3; i++) k.add(ring(w * .36, .022, 6.2832, 10), '#c9ff3a', x, y - .065 - i * .05, z, { r: [PI / 2, 0, 0], glow: 1 }); g.add(k.mesh(mat)); g.visible = false; p.add(g); list.push(g); }
  return list;
}
// cartoon moods. x,y,z = eye position, s = size
function moody(h, x0, y, z, s, o) {
  let x = x0;
  const m = o.mood, lid = o.lidC || o.coat, B = '#1d1412';
  for (const q of [-1, 1]) {
    const white = (r = .1) => h.add(ball(r * s, 14), '#ffffff', q * x, y, z), pupil = (dx, dy, r = .06) => { h.add(ball(r * s, 12), B, q * x + dx, y + dy, z - (o.iris ? .086 : .062) * s); h.add(ball(r * .34 * s, 6), '#ffffff', q * x + dx - .015, y + dy + r * .42 * s, z - (o.iris ? .086 : .062) * s - r * .85 * s); }, brow = (rz, yy = .105, w = .15) => h.add(rbox(w * s, .032 * s, .05, .014), o.browC || o.dark, q * x, y + yy * s, z - .05 * s, { r: [0, 0, q * rz] }), arcEye = up => h.add(ring(.072 * s, .017 * s, PI, 12), B, q * x, y - (up ? .025 : -.03) * s, z - .082 * s, { r: [0, 0, up ? 0 : PI] });
    const iris = r => { if (o.iris) h.add(ball(r * s, 14), o.iris, q * x * .99, y, z - .028 * s); };
    if (m === 'soft') { white(.094); iris(.086); pupil(0, -.008 * s, .042); h.add(ball(.103 * s, 14), lid, q * x, y + .07 * s, z + .002, { s: [1.05, .55, 1.02], r: [0, 0, q * -.1] }); }
    else if (m === 'calm') arcEye(false); else if (m === 'happy' || m === 'smile') arcEye(true);
    else if (m === 'side') { white(.105); pupil(.05 * s, -.014 * s, .058); h.add(ball(.114 * s, 14), lid, q * x, y + .058 * s, z + .004, { s: [1.04, .72, 1.02], r: [0, 0, .12] }); }
    else if (m === 'shock') { h.add(ball(.155 * s, 18), '#ffffff', q * x * 1.02, y + .02, z + .02); h.add(ball(.122 * s, 20), o.iris || '#fff', q * x * 1.02, y + .02, z - .036 * s); h.add(ball(.056 * s, 14), B, q * x * 1.02, y + .02, z - .112 * s); h.add(ball(.026 * s, 8), '#fff', q * x * 1.02 - .03, y + .07, z - .148 * s); }
    else if (m === 'cry') { x = x0 * .9; h.add(ball(.122 * s, 22), '#ffffff', q * x, y - .01, z + .012); h.add(ball(.108 * s, 22), '#4a2a1a', q * x, y - .012, z - .03 * s); h.add(ball(.088 * s, 20), '#120a08', q * x, y - .004, z - .062 * s); h.add(ball(.038 * s, 10), '#ffffff', q * x - .034, y + .045 * s, z - .126 * s); h.add(ball(.022 * s, 8), '#ffffff', q * x + .034, y - .035 * s, z - .134 * s); h.add(ball(.075 * s, 14), '#bfe9ff', q * x, y - .075 * s, z - .066 * s, { s: [1.15, .42, .9], glow: 1 }); h.add(rbox(.12 * s, .03 * s, .04, .014), o.dark, q * x, y + .15 * s, z + .012 * s, { r: [-.35, 0, q * .5 * -1] });
      for (const [a, b, r] of [[1.08, .15, .03], [1.16, .225, .038], [1.14, .305, .03]]) h.add(ball(r * s, 10), '#7fd0ff', q * x * a, y - b * s, z - (.085 - (b - .15) * .35) * s, { s: [.85, 1.35, .7], glow: 1 }); }
    else if (m === 'angry') { white(.1); iris(.092); pupil(-q * .012, -.012 * s, o.iris ? .042 : .056); h.add(ball(.11 * s, 14), lid, q * x, y + .066 * s, z + .002, { s: [1.05, .62, 1.02], r: [0, 0, q * .4] }); brow(.42, .085, .19); }
    else if (m === 'sad' || m === 'begging') { white(.108); pupil(0, (m === 'sad' ? -.02 : .03) * s, .075); if (m === 'sad') h.add(ball(.113 * s, 14), lid, q * x, y + .07 * s, z + .004, { s: [1.03, .62, 1.02], r: [0, 0, q * -.3] }); brow(-.5, .13, .13); }
    else if (m === 'sleepy' || m === 'tired') { white(.098); pupil(0, -.03 * s, .055); h.add(ball(.108 * s, 14), lid, q * x, y + .038 * s, z + .002, { s: [1.05, .84, 1.03] }); if (m === 'tired') h.add(ring(.07 * s, .012, PI, 10), o.dark, q * x, y - .06 * s, z - .055 * s, { r: [0, 0, PI] }); }
    else if (m === 'smirk') { white(.095); pupil(-.018 * s, -.012 * s, .062); h.add(ball(.105 * s, 14), lid, q * x, y + .062 * s, z + .002, { s: [1.05, .62, 1.03], r: [0, 0, q * .22] }); if (q > 0) brow(.05, .135, .14); }
    else if (m === 'tongue') { white(.108); pupil(q * .02, .02 * s, .064); }
  }
}
// what the mouth does; y,f = just under the nose
function mouthy(h, y, f, m) {
  const L = '#3a1a18';
  if (m === 'shock') h.add(ball(.045, 10), '#5a1f24', 0, y - .035, f, { s: [1, 1.25, .5] });
  else if (m === 'tongue' || m === 'happy') { h.add(ball(.062, 12), '#5a1f24', 0, y - .02, f, { s: [1.15, .8, .5] }); h.add(ball(.05, 12), '#ff7f9a', 0, y - (m === 'tongue' ? .075 : .045), f - .025, { s: [.9, m === 'tongue' ? 1.5 : .9, .5] }); if (m === 'tongue') h.add(rbox(.008, .1, .02, .003), '#e0607c', 0, y - .075, f - .046); }
  else if (m === 'cry' || m === 'sad' || m === 'angry' || m === 'tired') h.add(ring(.05, .012, PI, 10), L, 0, y - .06, f - .012);
  else if (m === 'smirk') h.add(ring(.085, .013, 1.5, 10), L, .012, y + .045, f - .012, { r: [0, 0, PI + .95] });
  else if (m) h.add(ring(.05, .012, PI, 10), L, 0, y - .01, f - .012, { r: [0, 0, PI] });
}
function shadesOn(h, x, y, z, s, c) { for (const q of [-1, 1]) { h.add(ball(.135 * s, 18), c, q * x, y, z, { s: [1.08, .9, .3], r: [0, q * -.12, 0] }); h.add(ball(.125 * s, 16), '#173a66', q * x, y - .035 * s, z - .008, { s: [1.04, .68, .32], r: [0, q * -.12, 0] }); h.add(ring(.137 * s, .012, 6.2832, 22), '#e9edf3', q * x, y, z - .012, { s: [1.08, .9, 1], r: [0, q * -.12, 0] }); h.add(box(.075, .014, .01), '#d9f0ff', q * x - .035, y + .05 * s, z - .046, { r: [0, 0, .5], glow: 1 }); h.add(rbox(.02, .022, .34, .008), '#e9edf3', q * (x + .135 * s), y + .03, z + .17); } h.add(rbox(.12, .016, .016, .006), '#e9edf3', 0, y + .06 * s, z - .03); h.add(rbox(.09, .014, .016, .006), '#e9edf3', 0, y + .01, z - .03); }
// an animal head on two-legged shoulders
function beast(h, o, y0) {
  const y = y0 + .06, cat = o.beast === 'cat', f = -.33; h.add(cyl(.14, .17, .2, 14), o.ruff || o.coat, 0, .02, 0);
  h.add(ball(.385, 24), o.coat, 0, y, 0, { s: [1.04, .95, .95] }); for (const x of [-1, 1]) h.add(ball(.19, 14), o.blaze || o.belly, x * .17, y - .15, -.14, { s: [1.05, .85, 1] });
  if (o.blaze) h.add(ball(.12, 12), o.blaze, 0, y + .06, -.3, { s: [.72, 2, .5] });
  if (o.ruff) for (let i = 0; i < 20; i++) { const a = i * .31416; h.add(ball(.13, 10), i % 2 ? o.ruff : o.belly, Math.sin(a) * .33, y - .33 - (i % 2) * .035, -Math.cos(a) * .27, { s: [1, 1.1, 1] }); }
  if (o.tabby) { for (const x of [-.12, 0, .12]) h.add(ball(.04, 8), o.tabby, x, y + .27 - Math.abs(x) * .25, -.235 + Math.abs(x) * .1, { s: [.6, 1.7, .7], r: [.75, 0, 0] }); for (const x of [-1, 1]) for (let i = 0; i < 2; i++) h.add(ball(.04, 8), o.tabby, x * .37, y - .02 - i * .09, -.1, { s: [.5, .55, 2.2] }); for (let i = 0; i < 4; i++) h.add(ball(.045, 8), o.tabby, 0, y + .32 - i * .12, .16 + Math.sin(i * .7) * .19, { s: [2.6 - i * .2, .6, .8] }); }
  if (cat) { for (const x of [-1, 1]) { h.add(ball(.105, 12), o.belly, x * .062, y - .11, f - .03, { s: [1.05, .8, .85] }); for (let i = 0; i < 3; i++) h.add(cyl(.005, .005, .25, 4), '#ffffff', x * .27, y - .08 - i * .035, f + .03, { r: [0, x * .3, PI / 2 + x * (i - 1) * .16] }); } h.add(ball(.04, 10), '#e77f86', 0, y - .055, f - .115, { s: [1.2, .85, .8] }); mouthy(h, y - .125, f - .112, o.mood); }
  else { h.add(ball(.165, 16), o.belly, 0, y - .1, f - .05, { s: [1.05, .8, 1.15] }); h.add(ball(.062, 12), '#241614', 0, y - .035, f - .225, { s: [1.25, .9, .8] }); mouthy(h, y - .095, f - .225, o.mood); }
  moody(h, .155, y + .055, f + .035, .92, o); for (const x of [-1, 1]) h.add(ball(.05, 8), '#ff9d8c', x * .27, y - .07, f + .08, { s: [.9, .6, .5] });
  if (o.ears2 === 'round') for (const x of [-1, 1]) { h.add(ball(.1, 12), o.coat, x * .27, y + .31, .02, { s: [1, 1, .6] }); h.add(ball(.065, 10), o.dark, x * .27, y + .305, -.035, { s: [1, 1, .5] }); }
  else if (!o.kopiah) for (const x of [-1, 1]) { h.add(cone(.15, .3, 6), o.coat, x * .235, y + .4, .02, { r: [0, 0, x * -.3], s: [1, 1, .62] }); h.add(cone(.095, .2, 6), '#f3a493', x * .23, y + .38, -.04, { r: [0, 0, x * -.3], s: [1, 1, .5] }); }
  else { for (const x of [-1, 1]) h.add(ball(.11, 12), o.coat, x * .36, y + .13, .04, { s: [.8, .75, .55], r: [0, 0, x * -.9] }); h.add(new T.SphereGeometry(.335, 26, 12, 0, 6.3, 0, 1.52), o.kopiah, 0, y + .17, .01, { s: [1, 1.02, .98] }); h.add(ring(.333, .024, 6.2832, 28), '#23803a', 0, y + .185, .01, { r: [PI / 2, 0, 0], s: [1, .98, 1] }); }
  if (o.specs2) { for (const x of [-1, 1]) h.add(ring(.1, .013, 6.2832, 18), '#24303f', x * .155, y + .05, f - .055); h.add(rbox(.1, .016, .016, .005), '#24303f', 0, y + .06, f - .06); }
}
function eyes(h, x, y, z, s, o) {
  if (o.aviator) return shadesOn(h, .155 * s, y + .005, z - .075, s, o.aviator); if (o.mood) return moody(h, x * .9, y, z - .012, s * 1.05, o);
  for (const q of [-1, 1]) {
    if (o.patch) h.add(ball(.15 * s, 10), o.patch, q * x * 1.02, y - .03, z + .02, { s: [.95, 1.2, .7], r: [0, 0, q * -.4] });
    if (o.eye) { h.add(ball(.1 * s, 10), o.eye, q * x, y, z - .02, { glow: 1 }); continue; }
    h.add(ball(.1 * s, 12), '#ffffff', q * x, y, z); h.add(ball(.075 * s, 12), '#24130f', q * x * 1.1, y, z - .045 * s); h.add(ball(.027 * s, 6), '#ffffff', q * x * 1.02, y + .035 * s, z - .112 * s);
  }
}
function quad(o, mat) {
  const root = new T.Group(), body = new T.Group(); root.add(body);
  const L = o.leg || .74, W = .36 * (o.w || 1), Hh = .37 * (o.h || 1), Z = .56 * (o.l || 1), by = L + .06 + Hh * .33, zc = .08, R = o.legR || 1;
  const at = z => Math.sqrt(Math.max(.02, 1 - ((z - zc) / Z) ** 2)); // body radius at z
  const b = new Kit();
  const band = (z, w, c, k = 1.03) => { const n = Math.max(1, Math.round(w / .07)), d = w / n; for (let i = 0; i < n; i++) { const a = z - w / 2 + i * d; b.add(cyl(at(a + d), at(a), d, 22), c, 0, by, a + d / 2, { r: [PI / 2, 0, 0], s: [W * k, 1, Hh * k] }); } };
  const on = (a, z, k = 1) => [Math.sin(a) * W * at(z) * k, by + Math.cos(a) * Hh * at(z) * k, z];
  b.add(ball(1, 22), o.coat, 0, by, zc, { s: [W, Hh, Z] });
  if (o.belly !== o.coat) b.add(ball(1, 18), o.belly, 0, by - Hh * .2, zc - .02, { s: [W * .93, Hh * .84, Z * .95] });
  if (o.robot) for (const z of [-.2, .36]) band(z, .05, o.dark);
  if (o.saddle) band(.16, .62, o.saddle, 1.025);
  if (o.band) band(-.2, .24, o.band, 1.03);
  if (o.stripes) for (let i = 0; i < 6; i++) { const z = -.3 + i * .15; if (o.baju && z < zc + Z * .55) continue; for (const s of [-1, 1]) for (let j = 0; j < 4; j++) { const a = s * (.12 + j * .42), p = on(a, z + j * .02, .985); b.add(ball(.05, 7), o.stripes, ...p, { s: [1.1 - j * .16, 1.9 - j * .3, .75], r: [0, 0, -a + PI / 2] }); } }
  if (o.spots) for (let i = 0; i < 26; i++) { const z = -.36 + (i % 6) * .165, a = (i * 2.4) % 4.2 - 2.1; b.add(ball(.085, 6), o.spots, ...on(a, z, .97), { s: [1, 1, 1.1] }); }
  if (o.patches) for (const [a, z, r] of [[.9, .2, .26], [-1.1, -.05, .24], [-.5, .44, .2], [1.3, -.26, .18], [-1.5, .4, .17]]) b.add(ball(r, 10), o.patches, ...on(a, z, .82));
  if (o.patches2) for (const [a, z, r] of [[-.75, .3, .22], [.6, -.18, .17], [1.5, .3, .18]]) b.add(ball(r, 10), o.patches2, ...on(a, z, .84));
  if (o.bun) { for (const x of [-1, 1]) { b.add(ball(1, 18), '#d98f3e', x * W * 1.02, by - .06, .1, { s: [.2, .3, Z * 1.12] }); b.add(ball(1, 14), '#f6dba4', x * W * .82, by + .06, .1, { s: [.13, .24, Z * 1.08] }); } for (let i = 0; i < 13; i++) b.add(ball(.042, 8), '#ffd23f', Math.sin(i * 1.4) * .1, by + Hh * at(-.42 + i * .085) + .03, -.42 + i * .085); }
  if (o.dots) for (const a of [-.62, -.25, .25, .62]) for (const z of [.2, .38, .54]) b.add(ball(.042, 6), o.dots === 1 ? o.belly : o.dots, ...on(a, z, .99));
  if (o.sash) { band(-.04, .2, o.sash, 1.05); band(-.04, .05, o.trim, 1.07); }
  if (o.shell) { b.add(ball(1, 18), o.shell, 0, by + .1, .14, { s: [W * 1.4, Hh * 1.5, Z * 1.08] }); b.add(cyl(1, 1, .09, 24), '#e9d9a0', 0, by - .02, .14, { s: [W * 1.45, 1, Z * 1.13] }); for (let i = 0; i < 11; i++) { const a = i ? (i - 1) % 5 * 1.257 + (i > 5 ? .6 : 0) : 0, r = i ? (i > 5 ? .88 : .5) : 0; b.add(cyl(.13, .17, .06, 6), o.shell2, Math.sin(a) * W * 1.4 * r, by + .1 + Hh * 1.5 * Math.sqrt(1 - r * r) * .99, .14 + Math.cos(a) * Z * 1.08 * r, { r: [Math.cos(a) * r * 1.1, 0, -Math.sin(a) * r * 1.1] }); } }
  if (o.armor) for (const z of [-.18, .12, .4]) band(z, .06, o.armor, 1.06);
  if (o.spikes) for (let i = 0; i < 6; i++) { const z = -.34 + i * .18; b.add(cone(.09, .26, 5), o.spikes, 0, by + Hh * at(z) + .07, z, { s: [.55, 1, 1.1] }); }
  if (o.wings) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.add(ball(1, 8), i % 2 ? o.trim : o.wings, s * (W + .24 + i * .06), by + .42 - i * .1, .02 + i * .16, { s: [.42 - i * .06, .05, .15], r: [0, s * -.35, s * (.75 - i * .15)] });
  if (o.baju) { // grey-green shirt: hem at the back, half-open placket down the chest
    b.add(ball(1, 28), o.baju, 0, by - .005, zc - .05, { s: [W * 1.07, Hh * 1.08, Z * .96] }); const zh = zc + Z * .5, q = at(zh); b.add(ring(1, .035, PI * 2, 32), o.baju3, 0, by - .005, zh, { s: [W * 1.05 * q, Hh * 1.06 * q, 1] });
    for (let i = 0; i < 22; i++) { const a = .3 - i * .05, y = by - .005 + Math.sin(a) * Hh * 1.085, z = zc - .05 - Math.cos(a) * Z * .965; b.add(rbox(.085, .05, .02, .004), o.baju2, 0, y, z, { r: [-a, 0, 0] }); if (i < 15) b.add(rbox(.02, .05, .026, .004), '#e0b77a', 0, y, z, { r: [-a, 0, 0] }); }
    for (const x of [-1, 1]) for (let i = 0; i < 3; i++) b.add(rbox(.012, .16, .012, .005), o.baju3, x * W * (.55 + i * .16), by - .1 - i * .05, zc - .05 - Z * .955 * Math.sqrt(Math.max(.05, 1 - (.52 + i * .15) ** 2 - .05)), { r: [0, 0, x * .35] });
  }
  body.add(b.mesh(mat));
  // head
  const head = new T.Group(), N = o.neck === undefined ? .36 : o.neck, S = o.head || 1, hz = -Z * .72; head.position.set(0, by + Hh * .6, hz); body.add(head);
  const h = new Kit(), hy = N, hf = -.14 - N * .12, face = o.face || o.coat, sn = o.snC || o.belly;
  h.add(cyl(.17 * S, .23, N + .34, 14), o.coat, 0, N * .5 - .14, hf * .35 + .05, { r: [-.32, 0, 0] }); h.add(ball(.235, 14), o.coat, 0, -.2, .1);
  h.add(ball(.31 * S, 20), o.coat, 0, hy, hf, { s: [.95, .93, 1] });
  if (o.face) h.add(ball(.25 * S, 16), o.face, 0, hy - .03, hf - .1, { s: [1, .92, .86] });
  if (o.spots && N > .5) for (let i = 0; i < 9; i++) h.add(ball(.06, 6), o.spots, Math.sin(i * 2.1) * .17, -.1 + i * .08, hf * .4 + .05 + Math.cos(i * 2.1) * .17);
  const f = hf - .28 * S, sk = o.snout;
  const nose = (c, y, z, r = .07) => h.add(ball(r, 10), c, 0, y, z, { s: [1.15, .85, .8] });
  if (sk === 'deer') { h.add(ball(.19, 14), sn, 0, hy - .09, f + .02, { s: [.9, .72, 1.1] }); nose('#2a1712', hy - .04, f - .18); }
  else if (sk === 'cat') { h.add(ball(.14 * S, 12), sn, -.07 * S, hy - .1 * S, f + .02, { s: [1, .8, .8] }); h.add(ball(.14 * S, 12), sn, .07 * S, hy - .1 * S, f + .02, { s: [1, .8, .8] }); nose('#e77f86', hy - .04 * S, f - .09 * S, .05); }
  else if (sk === 'dog') { h.add(ball(.17 * S, 12), sn, 0, hy - .09, f - .02, { s: [.95, .75, 1.35] }); nose('#241614', hy - .03, f - .23, .065); }
  else if (sk === 'long') { h.add(ball(.15 * S, 16), sn, 0, hy - .08, f - .1, { s: [.95, .78, 2] }); nose('#241614', hy - .03, f - .38, .068); }
  else if (sk === 'pug') { h.add(ball(.19 * S, 16), o.dark, 0, hy - .09, f + .03, { s: [1.15, .85, .75] }); for (const x of [-1, 1]) h.add(ball(.09, 10), o.dark, x * .085, hy - .14, f - .06, { s: [1, .85, .8] }); nose('#0f0c0c', hy - .04, f - .105, .055); for (const x of [-.06, .06]) h.add(rbox(.02, .1, .03, .008), '#c9a676', x, hy + .2, f + .06, { r: [-.5, 0, x * 4] }); }
  else if (sk === 'cow') { h.add(rbox(.4, .26, .3, .12), '#f7b7ae', 0, hy - .12, f - .02); for (const x of [-.09, .09]) h.add(ball(.035, 6), '#8a4a48', x, hy - .09, f - .17); }
  else if (sk === 'horse') { h.add(rbox(.27, .27, .46, .12), o.uni ? '#ffd9e8' : o.crest === '#24222b' ? '#3a3640' : '#e9b06a', 0, hy - .1, f - .06); for (const x of [-.07, .07]) h.add(ball(.026, 6), '#3a2420', x, hy - .06, f - .28); }
  else if (sk === 'tapir') { h.add(ball(.18, 12), o.coat, 0, hy - .07, f - .02, { s: [.9, .8, 1.4] }); h.add(cyl(.085, .1, .22, 10), o.dark, 0, hy - .14, f - .25, { r: [.7, 0, 0] }); }
  else if (sk === 'trunk') { for (let i = 0; i < 7; i++) h.add(ball(.13 - i * .009, 10), i % 2 ? o.dark : o.coat, 0, hy - .1 - i * .085 + (i > 4 ? (i - 4) * .06 : 0), f - .03 - Math.sin(i * .35) * .2); for (const x of [-1, 1]) h.add(cone(.055, .3, 8), '#fff8e8', x * .17, hy - .2, f - .1, { r: [-1.9, 0, 0] }); }
  else if (sk === 'rhino') { h.add(rbox(.4, .32, .5, .14), o.coat, 0, hy - .1, f - .04); for (let i = 0; i < 5; i++) h.add(cyl(.09 - i * .018, .108 - i * .018, .1, 9), '#f1ead6', 0, hy + .06 + i * .085, f - .2 - i * .028, { r: [-.3, 0, 0] }); h.add(cone(.055, .16, 8), '#f1ead6', 0, hy + .1, f - .01); for (const x of [-.1, .1]) h.add(ball(.026, 6), '#5d5a68', x, hy - .08, f - .29); }
  else if (sk === 'koala') { h.add(ball(.14, 12), '#2f2c38', 0, hy - .03, f - .03, { s: [.72, 1.2, .8] }); }
  else if (sk === 'monkey') { h.add(ball(.18, 12), sn, 0, hy - .11, f + .01, { s: [1.05, .72, .9] }); for (const x of [-.04, .04]) h.add(ball(.02, 6), '#5e3a24', x, hy - .06, f - .15); }
  else if (sk === 'dino') { h.add(rbox(.36, .24, .42, .11), o.coat, 0, hy - .07, f - .05); h.add(rbox(.32, .1, .38, .05), o.belly, 0, hy - .18, f - .04); for (const x of [-.08, .08]) h.add(ball(.026, 6), o.dark, x, hy + .02, f - .25); }
  else if (sk === 'robot') { h.add(rbox(.3, .2, .26, .05), o.dark, 0, hy - .1, f); h.add(box(.22, .04, .02), o.trim, 0, hy - .1, f - .14, { glow: 1 }); }
  else { h.add(ball(.05, 8), o.dark, -.06, hy - .02, f - .02, { s: [.5, .5, .5] }); h.add(ball(.05, 8), o.dark, .06, hy - .02, f - .02, { s: [.5, .5, .5] }); h.add(ring(.1, .015, PI, 10), o.dark, 0, hy - .07, f - .01, { r: [0, 0, PI] }); }
  if (o.mood) { const F = { cat: [hy - .135 * S, f - .095 * S], dog: [hy - .1, f - .215], long: [hy - .075, f - .355], pug: [hy - .1, f - .12] }[sk]; if (F) mouthy(h, F[0], F[1], o.mood); }
  if (o.blaze) h.add(ball(.11, 12), o.blaze, 0, hy + .08, hf - .23 * S, { s: [.62, 2, .6] });
  if (o.tips) for (const x of [-1, 1]) h.add(ball(.12, 10), o.tips, x * .12, hy + .2, hf - .04, { s: [.9, .55, 1] });
  if (o.capC) for (const x of [0, 1]) h.add(ball(.19, 12), o.capC[x], (x ? 1 : -1) * .15, hy + .14, hf + .04, { s: [1, .95, 1.1] });
  if (o.col) { h.add(ring(.222, .042, 6.2832, 22), o.col, 0, N * .5 - .1, .03, { r: [PI / 2 - .3, 0, 0] }); h.add(cyl(.052, .052, .018, 14), '#d9b45a', 0, N * .5 - .21, -.21, { r: [PI / 2, 0, 0] }); }
  if (o.fluff) { for (let i = 0; i < 16; i++) { const a = i * 2.4, q = .05 + i / 16 * .2; h.add(ball(.115, 9), o.fluff, Math.cos(a) * q, hy + .4 - q * .5, hf + .05 + Math.sin(a) * q); } h.add(ball(.06, 8), o.trim, .16, hy + .33, hf - .14); }
  if (o.bread) { h.add(rbox(1.02, .98, .13, .16), '#b9743a', 0, hy + .03, hf + .02); h.add(rbox(.9, .86, .145, .13), '#fbe6bb', 0, hy + .03, hf + .015); for (const x of [-1, 1]) h.add(ball(.2, 14), '#b9743a', x * .33, hy + .43, hf + .02, { s: [1.15, .8, .34] }); }
  if (o.ears === 'frog') { for (const x of [-1, 1]) h.add(ball(.13, 12), o.coat, x * .19, hy + .26, hf - .06); eyes(h, .19, hy + .29, hf - .14, 1.15, o); }
  else eyes(h, (o.face ? .14 : .2) * S, hy + .06, hf - (o.face ? .25 : .19) * S, S * (o.ears === 'fluffy' ? .8 : 1), o);
  for (const x of [-1, 1]) if (['cat', 'koala', 'robot'].includes(sk) === false && sk !== 'trunk') h.add(ball(.05, 8), '#ff9d8c', x * .25 * S, hy - .06, hf - .17 * S, { s: [.6, .7, .8] });
  if (o.mane) for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; h.add(ball(.17, 8), i % 2 ? o.mane : o.dark, Math.cos(a) * .32, hy + Math.sin(a) * .32, hf + .1, { s: [1, 1, 1.2] }); if (i % 2) h.add(ball(.19, 8), o.mane, Math.cos(a) * .24, hy - .08 + Math.sin(a) * .26, hf + .26); }
  if (o.horns) for (const x of [-1, 1]) for (let i = 0; i < 4; i++) h.add(cone(.07 - i * .013, .15, 7), o.horns, x * (.15 + i * .045), hy + .3 + i * .075, hf + .04 + i * .035, { r: [.35, 0, x * -.35] });
  if (o.ossi) for (const x of [-.1, .1]) { h.add(cyl(.03, .035, .2, 7), o.coat, x, hy + .36, hf); h.add(ball(.055, 8), o.dark, x, hy + .47, hf); }
  if (o.uni) { for (let i = 0; i < 5; i++) h.add(cyl(.05 - i * .009, .058 - i * .009, .1, 8), i % 2 ? '#fff1a8' : o.uni, 0, hy + .33 + i * .09, hf - .12 - i * .03, { r: [-.3, 0, 0], glow: 1 }); }
  if (o.crest) for (let i = 0; i < 8; i++) { const t = i / 7; h.add(ball(.1, 7), o.crest === 'rainbow' ? RAIN[i % 6] : o.crest, 0, hy + .28 - t * (N + .36), hf + .1 + t * .24 + (t < .3 ? 0 : .06), { s: [.6, 1.15, 1] }); }
  if (o.beard) h.add(cone(.08, .24, 7), o.beard, 0, hy - .32, f, { r: [PI, 0, 0] });
  if (o.bib) h.add(ball(.2, 12), o.bib, 0, -.12, -.06, { s: [1.1, .7, .7] });
  if (o.scarf) { h.add(ring(.235, .065, 6.2832, 18), o.scarf, 0, N * .5 - .08, .03, { r: [PI / 2 - .3, 0, 0] }); h.add(rbox(.14, .05, .36, .02), o.scarf, .1, N * .5 - .02, .32, { r: [.25, .3, 0] }); }
  if (o.bell) h.add(ball(.075, 10), '#ffcf3a', 0, N * .5 - .2, -.24);
  if (o.stripes) for (const x of [-.12, 0, .12]) h.add(ball(.04, 7), o.stripes, x * S, hy + .275 * S - Math.abs(x) * .25, hf - .06, { s: [.6, .5, 2.4], r: [-.25, 0, 0] });
  head.add((o.ramadhan ? ramadhanHead(o, hy, hf) : h).mesh(mat));
  const ears = o.ears === 'none' || o.ears === 'frog' ? [] : [-1, 1].map(x => {
    const e = new T.Group(), k = new Kit(), c = o.earC || o.coat, inn = o.inner || '#f3a493'; e.position.set(x * .19 * S, hy + .2 * S, hf + .06);
    if (o.ears === 'deer') { k.add(ball(.15, 12), c, 0, .16, 0, { s: [.7, 1.45, .4] }); k.add(ball(.1, 10), inn, 0, .16, -.04, { s: [.65, 1.4, .3] }); e.rotation.z = -x * .5; }
    else if (o.ears === 'cat' || o.ears === 'fox') { const t = o.ears === 'fox' ? 1.25 : 1; k.add(cone(.14, .3 * t, 5), c, 0, .13 * t, 0, { s: [1, 1, .6] }); k.add(cone(.09, .2 * t, 5), inn, 0, .12 * t, -.045, { s: [1, 1, .5] }); if (o.tips) k.add(cone(.146, .32 * t, 5), o.tips, 0, .13 * t, .012, { s: [1, 1, .56] }); if (o.ears === 'fox' && o.legs && !o.noTip) k.add(cone(.065, .14, 5), o.dark, 0, .245, 0, { s: [1, 1, .62] }); e.rotation.z = -x * .22; }
    else if (o.ears === 'bunny') { k.add(ball(.12, 12), c, 0, .32, 0, { s: [.75, 3, .5] }); k.add(ball(.08, 10), inn, 0, .32, -.045, { s: [.65, 3.2, .4] }); e.rotation.z = -x * .16; }
    else if (o.ears === 'floppy') { const g = o.fluff ? 1.25 : 1; k.add(ball(.15 * g, 14), c === o.coat ? o.dark : c, x * .1, -.14, .01, { s: [.5, 1.55, 1], r: [0, 0, x * .18] }); if (o.fluff) k.add(ball(.13, 10), o.fluff, x * .13, -.32, .01); }
    else if (o.ears === 'elephant') { k.add(ball(.36, 14), c, x * .26, -.08, .03, { s: [1, 1.15, .2] }); k.add(ball(.28, 12), inn, x * .26, -.09, -.02, { s: [1, 1.12, .16] }); }
    else if (o.ears === 'side') { k.add(ball(.15, 10), c, x * .14, -.05, 0, { s: [1.25, .68, .45] }); k.add(ball(.1, 8), inn, x * .15, -.05, -.045, { s: [1.2, .6, .35] }); }
    else if (o.ears === 'antenna') { k.add(cyl(.02, .025, .3, 6), o.dark, 0, .16, 0); k.add(ball(.06, 8), o.trim, 0, .33, 0, { glow: 1 }); }
    else { const q = o.ears === 'fluffy' ? 1.7 : 1.05; k.add(ball(.13 * q, 12), c, x * .04 * q, .04, 0, { s: [1, 1, .55] }); k.add(ball(.085 * q, 10), o.earC || inn, x * .04 * q, .03, -.05, { s: [1, 1, .5] }); }
    e.add(k.mesh(mat)); head.add(e); return e;
  });
  // tail
  const tail = new T.Group(), k = new Kit(), t = o.tail; tail.position.set(0, by + Hh * .35, zc + Z * .9); let any = 1;
  if (t === 'tuft') { k.add(ball(.13, 10), o.dark, 0, .1, .03, { s: [.8, 1.5, .5] }); k.add(ball(.11, 10), '#fffaf0', 0, .09, .07, { s: [.8, 1.5, .5] }); }
  else if (t === 'cat' || t === 'long') for (let i = 0; i < 9; i++) k.add(ball(.075, 8), o.stripes && i % 2 ? o.stripes : o.coat, 0, i * .09, .05 + Math.sin(i * .5) * .14);
  else if (t === 'puff') k.add(ball(.16, 12), o.puffC || (o.band ? o.coat : '#ffffff'), 0, o.fluff ? .14 : .02, .05);
  else if (t === 'fox') { for (let i = 0; i < 6; i++) k.add(ball(.1 + Math.sin(i * .6) * .1, 12), i > 3 ? '#fff6ea' : o.coat, 0, .04 + i * .1, .08 + i * .09); }
  else if (t === 'curl') for (let i = 0; i < 8; i++) { const a = i * .62; k.add(ball(.1, 10), i > 4 ? o.belly : o.coat, 0, .16 + Math.sin(a - 1.2) * .16, .02 + Math.cos(a - 1.2) * .13); }
  else if (t === 'curlLong') for (let i = 0; i < 14; i++) { const a = i * .42; k.add(ball(.052, 8), o.coat, 0, i < 8 ? i * .1 : .8 + Math.sin(a - 3.3) * .13, i < 8 ? .06 + Math.sin(i * .4) * .15 : .14 + Math.cos(a - 3.3) * -.12); }
  else if (t === 'thin' || t === 'tassel') { for (let i = 0; i < 7; i++) k.add(ball(.042, 7), o.coat, 0, .08 - i * .07, .05 + Math.sin(i * .45) * .1); k.add(ball(.08, 8), o.dark, 0, -.42, .08, { s: [.8, 1.5, .8] }); }
  else if (t === 'dino') { for (let i = 0; i < 8; i++) { k.add(ball(.24 - i * .026, 12), o.coat, 0, -.1 + i * .015, -.02 + i * .11); if (o.spikes && i < 7) k.add(cone(.06, .17, 5), o.spikes, 0, .15 - i * .022, i * .11, { s: [.55, 1, 1] }); } }
  else if (t === 'rainbow') for (let i = 0; i < 6; i++) k.add(ball(.09, 10), RAIN[i], (i - 2.5) * .035, -.1, .1 + (i % 2) * .04, { s: [.7, 3.2, .8], r: [-.35, 0, (i - 2.5) * .09] });
  else if (t === 'stub') k.add(ball(.08, 8), o.dark, 0, .02, .05); else any = 0;
  if (any) { tail.add(k.mesh(mat)); body.add(tail); }
  const legs = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => { const l = new T.Group(); l.position.set(x * W * .56, L, zc + z * Z * .6 - .03); const q = new Kit(), c = o.legs || o.coat, ll = L - .06; if (o.fluff) for (let i = 0; i < 6; i++) q.add(ball(.075, 9), o.fluff, Math.cos(i * 1.05) * .07, -L + .2, Math.sin(i * 1.05) * .07); q.add(cyl(.1 * R, .06 * R, ll, 10), c, 0, -ll / 2 + .06, 0); q.add(ball((o.baju && z < 0 ? .16 : .115) * R, 16), o.baju && z < 0 ? o.baju : c, 0, o.baju && z < 0 ? .02 : .03, 0); if (o.stripes) for (let i = 1; i < 4; i++) q.add(cyl(.095 * R - i * .007, .092 * R - i * .007, .035, 10), o.stripes, 0, .02 - i * ll * .22, 0); if (o.sit && z > 0) q.add(ball(.19, 16), o.baju || c, x * .03, -.05, -.03, { s: [.62, 1.12, 1.2] }); if (o.baju && z < 0) { q.add(cyl(.156 * R, .128 * R, .24, 18), o.baju, 0, -.09, 0); q.add(cyl(.148 * R, .148 * R, .1, 18), o.baju2, 0, -.2, 0); q.add(ring(.142 * R, .012, PI * 2, 20), o.baju3, 0, -.152, 0, { r: [PI / 2, 0, 0] }); } if (o.sit) { q.add(ball(.098 * R, 14), o.hoof, 0, -L + .062, -.035, { s: [1, .7, 1.3] }); for (const t of [-.03, .03]) q.add(rbox(.008, .035, .02, .003), o.dark, t, -L + .062, -.155); } q.add(cyl(.07 * R, .085 * R, .14, 10), o.hoof || (o.legs ? o.legs : o.dark), 0, -L + .075, -.01); l.add(q.mesh(mat)); body.add(l); return l; });
  root.userData = { kind: 'quad', body, head, ears, tail, legs, hy: head.position.y, L, sit: o.sit, zf: zc - Z * .6 - .03 };
  return root;
}
// the Ramadhan cat's own face: green cap down over the ears, sleepy amber eyes, huge cream neck fluff
function ramadhanHead(o, y0, z0) {
  const k = new Kit(), R = .36, C = o.coat, D = o.dark, cr = '#fbe9cf', P = (x, y, q = 1) => z0 - R * q * Math.sqrt(Math.max(.02, 1 - (x / 1.1) ** 2 - (y / .96) ** 2)), on = (g, c, x, y, q, a = {}) => k.add(g, c, x * R, y0 + y * R, P(x, y, q), a);
  k.add(ball(R, 28), C, 0, y0, z0, { s: [1.1, .96, 1] }); for (const s of [-1, 1]) { k.add(ball(R * .56, 18), C, s * R * .62, y0 - R * .3, z0 - R * .18, { s: [1, .92, 1] }); k.add(ball(R * .27, 16), D, s * R * 1.05, y0 - R * .06, z0 + R * .1, { s: [.36, 1.2, .72], r: [0, 0, s * .16] }); k.add(ball(R * .23, 14), C, s * R * 1.075, y0 - R * .02, z0 + R * .04, { s: [.36, 1.15, .7], r: [0, 0, s * .16] }); }
  // cap, tipped back so the edge arches over the brow
  const T0 = .43, cap = { s: [1.03, 1.14, 1.02], r: [T0, 0, 0] }; k.add(new T.SphereGeometry(R * 1.075, 40, 22, 0, PI * 2, 0, 1.5), o.ramadhan, 0, y0 + R * .05, z0 + R * .02, cap);
  k.add(new T.SphereGeometry(R * 1.082, 40, 2, 0, PI * 2, 1.4, .035), '#1d8a3a', 0, y0 + R * .05, z0 + R * .02, cap); k.add(ball(R * .6, 20), '#5fdc7d', -R * .2, y0 + R * .72, z0 - R * .28, { s: [.8, .62, .8] });
  // brow stripes and pale nose bridge
  for (const [x, w] of [[-.3, -.25], [-.1, -.06], [.1, .06], [.3, .25]]) on(ball(.05, 8), D, x, .36, 1.0, { s: [.32, 1.0, .4], r: [.35, 0, -w] }); on(ball(.1, 14), '#e9a75f', 0, .1, .955, { s: [.55, 1.6, .5] });
  for (const s of [-1, 1]) {
    // eyes
    const E = { r: [0, s * -.3, s * .1] }, e = (rad, c, x, y, q, sc) => on(ball(rad, 20), c, s * x, y, q, { ...E, s: sc });
    e(.122, cr, .43, .06, .93, [1.14, .92, .5]); e(.098, '#2a1510', .43, .07, .985, [1.12, .98, .5]); e(.086, '#b86d2f', .43, .07, 1.03, [1.06, .98, .5]); e(.066, '#1c0d0a', .425, .075, 1.075, [1, 1.05, .5]);
    k.add(ball(.024, 10), '#ffffff', s * R * .43 - .022, y0 + R * .16, P(.43, .16, 1.16)); k.add(ball(.013, 8), '#ffe9c8', s * R * .43 + .026, y0 - R * .01, P(.43, .0, 1.15)); on(ball(.1, 18), C, s * .43, .3, .98, { s: [1.22, .42, .7], r: [0, s * -.3, s * -.03] });
    // muzzle, cheeks stripes, whiskers
    on(ball(.115, 16), '#fff8ee', s * .19, -.33, .96, { s: [1.12, .78, .72] }); k.add(ring(.062, .0095, PI * .9, 12), '#7a4530', s * .061, y0 - R * .47, P(.17, -.47, 1.1) - .012, { r: [0, 0, PI + .15 * s] });
    for (let i = 0; i < 3; i++) on(ball(.055, 8), i === 1 ? '#f1bd84' : D, s * (.78 + i * .05), -.12 - i * .17, 1.12 + i * .1, { s: [1.5, .26, .4], r: [0, s * -.75, s * (-.18 + i * .12)] });
    for (let i = 0; i < 3; i++) k.add(cyl(.0035, .0035, .3, 5), '#ffffff', s * .235, y0 - R * (.3 + i * .09), z0 - R * 1.08, { r: [0, s * .5, PI / 2 + s * (.14 - i * .13)] });
  }
  on(ball(.045, 12), '#d98078', 0, -.17, 1.06, { s: [1.25, .8, .8] }); on(ball(.026, 10), '#c96a66', 0, -.225, 1.09, { s: [.8, 1, .8] }); on(rbox(.009, .045, .014, .004), '#7a4530', 0, -.32, 1.14); on(ball(.09, 14), '#f3dcc2', 0, -.57, .97, { s: [1.3, .7, .8] });
  // neck fluff: three shaggy tiers, palest at the front, ginger along the bottom edge
  const mixC = (a, b, t) => '#' + new T.Color(a).lerp(new T.Color(b), Math.max(0, Math.min(1, t))).getHexString(), zc = z0 + R * .16;
  for (const [y, rx, rz, sy] of [[-.62, .92, .8, .42], [-.92, 1.04, .9, .42], [-1.16, 1.02, .9, .34]]) k.add(ball(R, 26), y < -1 ? '#efc48e' : y < -.8 ? '#f8dfbb' : cr, 0, y0 + y * R, zc, { s: [rx, sy, rz] });
  for (const [n, rx, rz, y, len, wd, g] of [[16, .9, .79, -.66, .11, .085, 0], [20, 1.02, .9, -.9, .115, .08, .3], [22, 1.03, .92, -1.12, .12, .075, .75]]) for (let i = 0; i < n; i++) { const a = (i + (g ? .5 : 0)) / n * PI * 2, f = Math.cos(a), w = Math.sin(i * 7.7) * .5 + .5, c = mixC('#fff3e0', '#e8ab6a', g * .75 + (f < 0 ? -f * .5 : 0) + w * .16 - (f > .7 ? .12 : 0)), l = len * (.9 + w * .3); k.add(ball(1, 12), c, Math.sin(a) * rx * R, y0 + y * R - l * .3, zc - f * rz * R, { s: [wd, l, .05], r: [f * .3, -a, Math.sin(a) * .3] }); }
  k.add(ball(R * .5, 20), '#fff6e8', 0, y0 - R * .82, zc - R * .56, { s: [1.05, .72, .72] });
  return k;
}
// recurve bow and arrow, held upright in the front hand
function bowKit(k, o, a) {
  const inv = new T.Matrix4().makeRotationFromEuler(new T.Euler(...a)).invert(), P = (g, c, x, y, z, q) => k.add(g.translate(x, y, z).applyMatrix4(inv), c, 0, -.52, 0, q), at = t => { const m = Math.abs(t); return [t * .78, .3 * m ** 1.7 - (m > .8 ? (m - .8) * 1.1 : 0)]; };
  for (let i = -12; i < 12; i++) { const [y1, z1] = at(i / 12), [y2, z2] = at((i + 1) / 12), L = Math.hypot(y2 - y1, z2 - z1), w = .034 - Math.abs(i + .5) / 12 * .016; P(rbox(w * 1.7, L + .014, w, .01).rotateX(Math.atan2(z2 - z1, y2 - y1)), o.archer, 0, (y1 + y2) / 2, (z1 + z2) / 2); }
  P(rbox(.06, .26, .075, .02), o.trim, 0, 0, .01); for (let i = 0; i < 4; i++) P(rbox(.066, .014, .08, .005), '#f0b5a8', 0, -.09 + i * .06, .01);
  const [yt, zt] = at(1); P(cyl(.005, .005, yt * 2, 5), '#f4f1e8', 0, 0, zt); P(cyl(.011, .011, .95, 7).rotateX(PI / 2), '#3a3a44', .04, .05, -.12); P(cone(.026, .08, 8).rotateX(-PI / 2), '#c9ced8', .04, .05, -.63); for (const q of [0, 2.1, 4.2]) P(rbox(.004, .055, .13, .002).translate(0, .03, 0).rotateZ(q), q ? '#e2352f' : '#ffffff', .04, .05, .3);
}
// a smooth skin from a formula: u goes round, v goes down
function surf(f, nu, nv) {
  const P = [], N = [], I = [], e = 1e-3, V = (a, b) => new T.Vector3(...f(a, b));
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = j / nv, p = V(u, v), n = V(u, Math.min(1, v + e)).sub(V(u, Math.max(0, v - e))).cross(V(u + e, v).sub(V(u - e, v))).normalize(); P.push(p.x, p.y, p.z); N.push(n.x, n.y, n.z); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
}
const curve = (L, x) => { let i = 0; while (i < L.length - 2 && x > L[i + 1][0]) i++; const a = L[i], b = L[i + 1], k = Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0]))), s = k * k * (3 - 2 * k); return a.slice(1).map((q, j) => q + (b[j + 1] - q) * s); };
const CUT = [[0, .1, .09], [.05, .2, .145], [.12, .258, .178], [.3, .272, .192], [.55, .276, .2], [.8, .294, .212], [1, .312, .226]];
// whole shirt, or with (c, w, off) a narrow strip of it: c = place round the body, w = half width, off = how far it sits off the cloth
function shirtAt(c, w, off = 0) {
  const at = (A, v) => { const [a, b] = curve(CUT, v), S = Math.sin(A), C = Math.cos(A), P = q => Math.sign(q) * Math.abs(q) ** .8, d = .565 + .085 * S * S; return [a * P(S) + off * S, 1.325 + (d - 1.325) * v, -(b * P(C) + off * C)]; };
  if (w < .03) return (u, v) => { const A = c * 2 * PI, p = at(A, v), a = at(A - .02, v), b = at(A + .02, v), x = b[0] - a[0], z = b[2] - a[2], k = (.5 - u) * 2 * w / Math.hypot(x, z); return [p[0] + x * k, p[1], p[2] + z * k]; };
  return c === undefined ? (u, v) => at(-u * 2 * PI, v) : (u, v) => at(c * 2 * PI - (u - .5) * 2 * w / .27, v);
}
function tee(k, o, x) {
  k.add(surf((u, v) => { const A = -u * 2 * PI, q = Math.max(0, 1 - v / .32), r = (.104 + .008 * v) * Math.sqrt(Math.max(.004, 1 - q * q)); return [Math.sin(A) * r, .095 - v * .33, -Math.cos(A) * r]; }, 24, 12), o.sleeve); k.add(cyl(.114, .114, .022, 22), o.keeper ? '#ffffff' : o.top2, 0, -.228, 0);
  if (o.keeper) { k.add(cyl(.086, .08, .15, 18), o.keeper, 0, -.29, 0); k.add(cyl(.077, .076, .045, 18), '#ffffff', 0, -.418, 0); }
  if (o.melayu) { k.add(surf((u, v) => { const A = -u * 2 * PI, r = .11 + .022 * v ** 2 + .003 * Math.sin(A * 5) * v; return [Math.sin(A) * r, -.2 - v * .2, -Math.cos(A) * r]; }, 26, 6), o.sleeve); k.add(cyl(.128, .128, .008, 26), '#14141a', 0, -.397, 0); k.add(ring(.131, .005, 6.2832, 26), '#3c3c4a', 0, -.395, 0, { r: [PI / 2, 0, 0] }); if (x < 0) { k.add(cyl(.079, .078, .035, 18), '#0f0f13', 0, -.42, 0); k.add(rbox(.02, .06, .062, .012), '#33353f', -.082, -.42, 0); } }
  if (o.armC && x < 0) { k.add(cyl(.1165, .1175, .085, 24), o.armC, 0, -.095, 0); k.add(cyl(.1185, .1185, .02, 24), '#ffffff', 0, -.15, 0); k.add(cyl(.119, .119, .024, 24), '#17171c', 0, -.172, 0); const A = .55; k.add(ring(.024, .0075, 4.4, 14).rotateZ(.95).rotateY(PI).rotateY(A), '#17171c', -Math.sin(A) * .119, -.095, -Math.cos(A) * .119); }
}
function human(o, mat) {
  const root = new T.Group(), body = new T.Group(); root.add(body); const sk = o.beast ? o.coat : o.skin || '#f3c49c', fat = o.bulky ? 1.18 : 1, b = new Kit();
  if (!o.shirt && !o.tee) b.add(rbox(.54 * fat, .6, .36 * fat, .15), o.top, 0, 1.02, 0); b.add(rbox(.5 * fat, .2, .34 * fat, .09), o.pants, 0, .74, 0);
  if (!o.shirt && !o.tee) b.add(box(.12, .5, .02), o.top2, 0, 1.03, -.185 * fat);
  if (o.pin) for (let i = -3; i <= 3; i++) b.add(rbox(.018, .585, .368, .008), o.pin, i * .068, 1.02, 0);
  if (o.shirt) { // long loose button-up with thin stripes and a curved hem
    b.add(surf(shirtAt(), 52, 18), o.top); for (let i = 1; i < 44; i++) { const q = shirtAt(i / 44, .0036, .0045); b.add(surf((u, v) => q(u, .075 + v * .92), 1, 13), o.shirt); }
    const pl = shirtAt(0, .026, .008); b.add(surf((u, v) => pl(u, .2 + v * .8), 2, 12), '#fbfcff'); for (let i = 0; i < 5; i++) { const p = shirtAt(0, .001, .009)(.5, .33 + i * .135); b.add(cyl(.0165, .0165, .006, 14), '#cdd5e4', ...p, { r: [PI / 2, 0, 0] }); b.add(cyl(.0135, .0135, .014, 14), '#ffffff', ...p, { r: [PI / 2, 0, 0] }); }
    // top button left open: skin in the V, two collar leaves, a band round the back of the neck
    const on = (x, v, off) => { const [a, d] = curve(CUT, v), S = Math.min(1, Math.abs(x) / a) ** 1.25; return [x, 1.325 - .76 * v, -(d * Math.sqrt(1 - S * S) ** .8 + off)]; };
    b.add(surf((u, v) => on((.5 - u) * (.004 + .196 * (1 - v)), .03 + v * .215, .0095), 8, 10), sk);
    for (const x of [-1, 1]) for (const [g, off, col] of [[.007, .013, '#b4c0d8'], [0, .02, o.openC]]) { const Q = [[.066 - g, .012], [.165 + g, .035], [.022 - g * .6, .185 + g], [.118 + g, .27 + g * 1.6]]; b.add(surf((u, v) => { const k = x > 0 ? 1 - u : u, m = j => (Q[0][j] * (1 - k) + Q[1][j] * k) * (1 - v) + (Q[2][j] * (1 - k) + Q[3][j] * k) * v; return on(x * m(0), m(1), off + .012 * Math.sin(v * PI) * (1 - k)); }, 6, 8), col); }
    for (const q of [-1, 1]) b.add(surf((u, v) => { const A = q * (u - .5) * 4.1, R = .15 + .045 * v + (q < 0 ? 0 : -.008); return [Math.sin(A) * R, 1.37 - .075 * Math.abs(2 * u - 1) ** 5 * (1 - v) - v * .095, Math.cos(A) * R * .92]; }, 24, 3), o.openC);
    const pk = shirtAt(-.09, .062, .007); b.add(surf((u, v) => pk(u, .2 + v * .2), 6, 3), '#ffffff'); for (let i = 0; i < 4; i++) { const q = shirtAt(-.09 + (i - 1.5) * .0205, .0046, .0105); b.add(surf((u, v) => q(u, .225 + v * .17), 1, 3), o.shirt); } }
  if (o.tee) { // loose football shirt with a round collar
    b.add(surf(shirtAt(), 52, 18), o.top); b.add(surf((u, v) => { const A = -u * 2 * PI, [a, d] = curve(CUT, 1), q = shirtAt()(u, .965 + v * .035); return [q[0] * 1.012, q[1], q[2] * 1.012]; }, 52, 2), o.top2 === '#17171c' ? '#dcdee4' : o.top2);
    if (!o.melayu) b.add(ring(.125, .024, 6.2832, 30), o.tee, 0, 1.318, -.012, { r: [PI / 2 + .16, 0, 0], s: [1.08, .95, 1] });
    const on = (x, y, off, f) => { const v = (1.325 - y) / .76, [a, d] = curve(CUT, v), S = Math.min(1, Math.abs(x) / a) ** 1.25; return [x, y, -f * (d * Math.sqrt(1 - S * S) ** .8 + off)]; }, patch = (dx, y, w, hh, col, f = 1, off = .006) => b.add(surf((u, v) => on(-f * dx + f * (.5 - u) * w, y + (.5 - v) * hh, off, f), 6, 4), col); // dx: to the right as you look at it
    if (o.side) for (const x of [-1, 1]) { const q = shirtAt(x * .25, .052, .004); b.add(surf((u, v) => q(u, .3 + v * .66), 6, 14), o.side); }
    if (o.melayu) { // standing collar, silver studs, a small brooch, then the songket sampin over it
      b.add(cyl(.122, .142, .085, 30), o.tee, 0, 1.338, -.006, { s: [1, 1, .95] }); b.add(ring(.123, .0065, 6.2832, 30), '#3c3c4a', 0, 1.38, -.006, { r: [PI / 2, 0, 0], s: [1, .95, 1] }); b.add(rbox(.012, .08, .02, .004), '#101015', 0, 1.342, -.137, { r: [.2, 0, 0] });
      patch(0, 1.13, .062, .37, o.tee); for (const y of [1.27, 1.185, 1.1, 1.015]) { const q = on(0, y, .012, 1); b.add(ball(.0165, 12), '#e6e9ef', ...q); b.add(ball(.0075, 8), '#ffffff', q[0], q[1] + .004, q[2] - .012, { glow: 1 }); } patch(.135, 1.045, .1, .026, '#cfd4de', 1, .009); patch(.135, 1.045, .084, .012, '#5a5e6a', 1, .012);
      const [C0, C1, C2] = o.sampin, sm = (A, v, off = 0) => { const [a, d] = curve([[0, .296, .218], [.12, .306, .23], [.55, .33, .262], [1, .352, .292]], v), R = 1 + .012 * Math.sin(A * 9) * v, P = q => Math.sign(q) * Math.abs(q) ** (.8 + .2 * v), S = Math.sin(A), C = Math.cos(A); return [a * R * P(S) + off * S, .925 - v * .585, -(d * R * P(C) + off * C)]; }, rib = (f, w, col, n = 14) => b.add(surf((u, v) => { const [A, y] = f(v); return sm(-A + (.5 - u) * w, y, .006); }, 1, n), col);
      b.add(surf((u, v) => sm(-u * 2 * PI, v), 60, 14), C0); b.add(cyl(.346, .346, .01, 40), C0, 0, .345, 0, { s: [1, 1, .83] });
      for (let i = 0; i < 16; i++) for (const q of [-1, 1]) rib(v => [i * .3927 + q * v * 1.35, .16 + v * .84], .026, C1); for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { const A = i * .3927 + (j % 2) * .19635, v = .3 + j * .2; b.add(surf((u, w) => { const e = (u - .5) * 2, k = 1 - Math.abs(w - .5) * 2; return sm(-A - e * .05 * k, v + (w - .5) * .1, .0085); }, 2, 6), j % 3 ? C1 : C2); }
      const across = (A0, A1, v0, v1, sag, w, col) => b.add(surf((u, q) => { const t = u, A = A0 + (A1 - A0) * t; return sm(-A, v0 + (v1 - v0) * t + sag * Math.sin(t * PI) + (q - .5) * w, .0115); }, Math.abs(A1 - A0) > 5 ? 64 : 26, 1), col);
      for (let i = 0; i < 5; i++) across(-1.35 + i * .06, 1.25 - i * .1, .03 + i * .022, .02 + i * .03, .028 + i * .018, .013, i % 2 ? C1 : C2); across(-.75, .95, .74, .17, 0, .05, C2); across(-.62, .98, .84, .27, 0, .02, C1); across(-.05, .95, .98, .5, 0, .016, C1); across(-3.1416, 3.1416, .965, .965, 0, .022, C1);
    }
    if (o.shirtNo) for (const [f, y, k] of [[1, 1.115, .66], [-1, 1.06, 1.45]]) [...o.shirtNo].forEach((ch, i) => { const cx = (i - .5) * .125 * k, W = .1 * k, HH = .17 * k, t = .026 * k; for (const g of ch === '1' ? 'bcf' : 'abgcd') { if (ch === '1') { if (g === 'b') patch(cx + W * .1, y, t * 1.1, HH, o.tee, f); if (g === 'c') patch(cx - W * .1, y + HH / 2 - t / 2, W * .36, t, o.tee, f); } else if (g === 'b') patch(cx + W / 2 - t / 2, y, t, HH, o.tee, f, .007); else if (g !== 'c') patch(cx, y + { a: 1, g: 0, d: -1 }[g] * (HH / 2 - t / 2), W, t, o.tee, f); } });
    if (o.shirtNo) { patch(.125, 1.205, .05, .042, '#17171c'); patch(.125, 1.178, .03, .026, '#17171c'); patch(.125, 1.207, .028, .024, '#f3f4f6', 1, .009); patch(-.125, 1.205, .044, .012, '#17171c'); patch(-.125, 1.186, .026, .012, '#17171c'); }
  }
  if (o.peplum) b.add(cyl(.27, .37, .24, 22), o.peplum, 0, .77, 0, { s: [1, 1, .78] });
  if (o.pinArm) { b.add(cyl(.29, .36, .36, 26), o.top, 0, .7, 0, { s: [1, 1, .8] }); for (let i = 0; i < 22; i++) { const a = i * .2856; b.add(cyl(.0085, .0085, .36, 4), o.pin, Math.sin(a) * .328, .7, Math.cos(a) * .262, { r: [Math.cos(a) * -.155, 0, Math.sin(a) * .195] }); } }
  if (o.collar) { for (const x of [-1, 1]) b.add(rbox(.16, .1, .06, .02), o.collar, x * .085, 1.29, -.15, { r: [.3, 0, x * -.5] }); b.add(cyl(.17, .19, .08, 16), o.collar, 0, 1.32, .01); }
  if (o.buttons1) for (let i = 0; i < 4; i++) b.add(ball(.02, 7), o.buttons1, 0, 1.22 - i * .12, -.198);
  if (o.strap) { for (const z of [-1, 1]) b.add(rbox(.075, .74, .025, .01), o.strap, 0, 1.03, z * .192, { r: [0, 0, z * .72] }); b.add(rbox(.16, .26, .3, .05), o.strap, .32, .74, .06); b.add(rbox(.03, .05, .12, .01), '#8a8f9a', .405, .78, .02); }
  if (o.bag) { b.add(rbox(.13, .3, .38, .06), o.bag, .37, .7, .06); b.add(rbox(.15, .1, .4, .04), '#8f5836', .37, .82, .06); b.add(ball(.03, 8), '#ffd76a', .45, .76, .06); for (const z of [-1, 1]) b.add(rbox(.035, .6, .035, .015), o.bag, .34, 1.08, .06 + z * .12, { r: [z * -.12, 0, .06] }); }
  if (o.stripes) for (const x of [-.16, .16]) b.add(rbox(.07, .56, .375, .03), o.stripes, x, 1.03, 0);
  if (o.number !== undefined) { const D = { 0: 'abcdef', 1: 'bc', 2: 'abged', 4: 'fgbc', 7: 'abc', 9: 'abcdfg' }, G = { a: [0, .13, 1], g: [0, 0, 1], d: [0, -.13, 1], f: [-.05, .065, 0], b: [.05, .065, 0], e: [-.05, -.065, 0], c: [.05, -.065, 0] }, t = String(o.number); [...t].forEach((ch, i) => { const cx = (i - (t.length - 1) / 2) * .175; for (const q of D[ch]) { const [x, y, hz] = G[q]; b.add(box(hz ? .13 : .034, hz ? .034 : .15, .02), o.top2, cx + x, 1.06 + y, .187 * (o.bulky ? 1.18 : 1)); } }); b.add(rbox(.555, .07, .372, .03), o.top2, 0, .77, 0); }
  if (o.chub) { b.add(ball(1, 22), o.top, 0, .94, .02, { s: [.4, .46, .34] }); b.add(ball(1, 20), o.belly, 0, .92, -.06, { s: [.31, .39, .3] }); }
  if (o.tailC) for (let i = 0; i < 8; i++) b.add(ball(.062, 9), o.beast === 'cat' && o.tabby && i % 2 ? o.tabby : o.tailC, Math.sin(i * .5) * .1, .78 + i * (o.beast === 'cat' ? .07 : .035), .2 + Math.sin(i * .42) * .16);
  if (o.baju) { b.add(rbox(.6, .5, .4, .1), o.top, 0, .68, 0); b.add(rbox(.075, .3, .02, .008), o.baju, 0, 1.17, -.187); for (let i = 0; i < 3; i++) b.add(ball(.02, 8), '#ffd98a', 0, 1.27 - i * .085, -.2); for (const x of [-1, 1]) { b.add(rbox(.17, .15, .02, .01), o.baju, x * .16, .62, -.2); b.add(rbox(.02, .42, .02, .006), o.baju, x * .285, .62, -.14); } }
  if (o.suit) { b.add(cone(.17, .42, 3), '#ffffff', 0, 1.13, -.175, { r: [PI, 0, 0], s: [1, 1, .2] }); b.add(rbox(.07, .07, .04, .015), o.suit, 0, 1.27, -.2); b.add(rbox(.075, .32, .03, .012), o.suit, 0, 1.08, -.205); for (const x of [-1, 1]) b.add(rbox(.075, .4, .03, .012), '#161a28', x * .115, 1.13, -.185, { r: [0, 0, x * -.33] }); b.add(rbox(.09, .04, .02, .006), '#ffffff', .17, 1.12, -.19); }
  if (o.suit2) { b.add(rbox(.075, .07, .04, .015), o.suit2, 0, 1.27, -.195); b.add(rbox(.08, .4, .03, .012), o.suit2, 0, 1.05, -.2); for (const x of [-1, 1]) b.add(rbox(.13, .06, .1, .02), '#ffffff', x * .08, 1.31, -.13, { r: [.4, 0, x * -.4] }); b.add(rbox(.09, .12, .015, .006), '#5ab8ff', .15, .98, -.195); b.add(rbox(.56, .06, .37, .02), '#1a1c28', 0, .8, 0); }
  if (o.buttons) for (const x of [-.09, .09]) for (let i = 0; i < 3; i++) b.add(ball(.028, 7), o.buttons, x, 1.2 - i * .13, -.185 * fat);
  if (o.neck) { b.add(ring(.15, .05, 6.2832, 14), o.neck, 0, 1.32, 0, { r: [PI / 2, 0, 0] }); b.add(cone(.1, .2, 4), o.neck, 0, 1.24, -.18 * fat, { r: [PI, 0, 0], s: [1, 1, .4] }); b.add(cone(.17, .2, 3), o.neck, 0, 1.24, .19 * fat, { r: [PI, 0, 0], s: [1, 1, .3] }); }
  if (o.apron) { b.add(rbox(.46 * fat, .74, .03, .015), o.apron, 0, .84, -.195 * fat); b.add(rbox(.565 * fat, .06, .385 * fat, .02), o.apron, 0, .88, 0); for (const x of [-1, 1]) b.add(ball(.09, 8), o.apron, x * .08, .88, .2 * fat, { s: [1.2, .7, .4] }); }
  if (o.neon) { for (const x of [-1, 1]) b.add(rbox(.028, .56, .38, .01), o.neon, x * .2, 1.03, 0, { glow: 1 }); b.add(rbox(.56, .03, .38, .01), o.neon, 0, .79, 0, { glow: 1 }); }
  if (o.hivis) for (const y of [.86, 1.1]) b.add(rbox(.57 * fat, .06, .39 * fat, .02), o.hivis, 0, y, 0, { glow: 1 });
  if (o.tank) { for (const x of [-.11, .11]) { b.add(cyl(.1, .1, .5, 12), '#ffcf3a', x, 1.05, .29); b.add(ball(.1, 10), '#ffcf3a', x, 1.3, .29); } b.add(rbox(.4, .06, .22, .02), '#24222b', 0, 1.05, .3); }
  if (o.stetho) { b.add(ring(.17, .022, PI, 14), '#3a3a48', 0, 1.25, -.17, { r: [0, 0, PI] }); b.add(cyl(.05, .05, .03, 10), '#c9ced8', .12, 1.02, -.2, { r: [PI / 2, 0, 0] }); }
  if (o.coat && !o.beast) b.add(rbox(.58, .5, .38, .08), o.coat, 0, .68, .02);
  if (o.hood) { b.add(ball(.26, 12), o.hood, 0, 1.28, .17, { s: [1.05, .7, .7] }); }
  if (o.whistle) { b.add(ring(.16, .014, PI, 12), '#e2352f', 0, 1.27, -.17, { r: [0, 0, PI] }); b.add(ball(.05, 8), '#ffcf3a', 0, 1.1, -.2); }
  if (o.bolt) { b.add(box(.11, .2, .03), o.top2, .035, 1.14, -.19, { r: [0, 0, .5] }); b.add(box(.11, .2, .03), o.top2, -.035, .99, -.19, { r: [0, 0, .5] }); }
  if (o.cape) for (let i = 0; i < 6; i++) b.add(rbox(.54 + i * .05, .2, .05, .02), o.cape, 0, 1.24 - i * .16, .22 + i * .05, { r: [.28, 0, 0] });
  if (o.gown) b.add(cyl(.27, .46, .62, 20), o.skirt, 0, .42, 0);
  if (o.pan) { b.add(cyl(.2, .17, .07, 18), '#2c2a33', .04, 1.02, .24, { r: [PI / 2, 0, 0] }); b.add(rbox(.05, .4, .04, .015), '#8a5730', .2, 1.32, .24, { r: [0, 0, -.5] }); }
  if (o.satay) for (let i = 0; i < 3; i++) { b.add(cyl(.014, .014, .72, 5), '#e0b27a', -.1 + i * .11, 1.16, .24, { r: [0, 0, -.25 + i * .25] }); for (let j = 0; j < 3; j++) b.add(ball(.052, 7), '#a8602c', -.1 + i * .11 + (i - 1) * -.04 * (j + 1), 1.24 + j * .09, .24); }
  if (o.num) { b.add(box(.05, .26, .03), '#ffffff', -.05, 1.06, .19); b.add(box(.05, .26, .03), '#ffffff', .07, 1.06, .19); }
  if (o.sash) { b.add(rbox(.57 * fat, .12, .39 * fat, .05), o.sash, 0, .84, 0); b.add(rbox(.1, .34, .05, .02), o.sash, .14, .68, .2, { r: [.15, 0, .15] }); }
  if (o.star) { for (let i = 0; i < 5; i++) b.add(cone(.055, .17, 4), o.star, Math.sin(i * 1.2566) * .085, 1.1 + Math.cos(i * 1.2566) * .085, .19, { r: [0, 0, -i * 1.2566], s: [1, 1, .35] }); b.add(rbox(.56, .07, .38, .03), o.top2, 0, .8, 0); }
  if (o.flowers) for (let i = 0; i < 10; i++) b.add(ball(.045, 6), o.top2, Math.sin(i * 2.4) * .22, .84 + (i % 5) * .1, (i % 2 ? 1 : -1) * .175, { s: [1, 1, .4] });
  if (o.skirt && !o.gown) b.add(cyl(.26, .36, .42, 16), o.skirt, 0, .58, 0);
  if (o.guitar) { b.add(ball(.24, 12), '#c8252c', -.05, .95, .27, { s: [1, 1.15, .3] }); b.add(ball(.18, 12), '#c8252c', .06, 1.22, .27, { s: [1, 1, .32] }); b.add(box(.07, .7, .05), '#5a3420', .26, 1.55, .27, { r: [0, 0, -.55] }); b.add(cyl(.07, .07, .03, 12), '#1a1216', 0, 1.05, .35, { r: [PI / 2, 0, 0] }); }
  if (o.sword) { b.add(rbox(.07, .95, .06, .02), '#1a1c30', 0, 1.18, .25, { r: [0, 0, .75] }); b.add(rbox(.08, .22, .07, .02), o.top2, -.42, 1.57, .25, { r: [0, 0, .75] }); }
  if (o.pack) { b.add(rbox(.48, .58, .24, .08), o.pack, 0, 1.08, .3); for (const x of [-.13, .13]) b.add(cyl(.08, .1, .16, 10), '#5d6b80', x, .74, .32); b.add(box(.3, .06, .02), o.top2, 0, 1.2, .425); }
  body.add(b.mesh(mat));
  const head = new T.Group(); head.position.set(0, 1.34, 0); body.add(head); const h = new Kit(), y = .32;
  if (o.beast) beast(h, o, y); else {
  h.add(cyl(.09, .1, .14, 10), sk, 0, .02, 0); h.add(ball(.34, 20), sk, 0, y, 0, { s: [.98, .98, .95] });
  if (o.hair !== 'tudung' && o.hair !== 'helmet' && o.hair !== 'ninja' && o.hair !== 'alien') for (const x of [-1, 1]) h.add(ball(.07, 8), sk, x * .335, y - .02, 0, { s: [.6, 1, .8] });
  if (o.shades) { for (const x of [-1, 1]) h.add(rbox(.22, .14, .05, .04), '#17131f', x * .13, y + .01, -.33); if (!o.plain) h.add(rbox(.5, .035, .04, .01), o.trim, 0, y + .07, -.33, { glow: 1 }); else { h.add(rbox(.52, .04, .05, .015), '#0d0c10', 0, y + .07, -.33); for (const x of [-1, 1]) { h.add(rbox(.025, .035, .34, .01), '#0d0c10', x * .335, y + .05, -.16); h.add(box(.09, .018, .01), '#7d8798', x * .13 - .03, y + .035, -.358, { r: [0, 0, .5] }); h.add(ball(.045, 8), '#e08f76', x * .23, y - .1, -.24, { s: [1, .6, .5] }); } } }
  else if (o.bigEyes) for (const x of [-1, 1]) { h.add(ball(.13, 12), '#17131f', x * .15, y + .02, -.27, { s: [.9, 1.3, .5], r: [0, 0, x * .4] }); h.add(ball(.03, 6), '#fff', x * .12, y + .09, -.335); }
  else for (const x of [-1, 1]) { h.add(ball(.062, 10), '#24130f', x * .13, y, -.295, { s: [.85, 1.25, .6] }); h.add(ball(.02, 6), '#ffffff', x * .12, y + .035, -.335); if (!o.lips) h.add(ball(.05, 8), '#ff9d8c', x * .22, y - .1, -.24, { s: [1, .6, .5] }); if (o.lash) h.add(rbox(.1, .022, .04, .01), '#24130f', x * .15, y + .075, -.3, { r: [0, x * -.4, x * -.3] }); }
  if (o.hair !== 'ninja' && !o.grin && !o.lips) h.add(ring(.07, .014, PI, 10), '#8a3a34', 0, y - .1, -.315, { r: [.15, 0, PI] });
  const c = o.hairC, c2 = o.hair2 || c, cap0 = (k = 1) => h.add(ball(.365 * k, 18), c, 0, y + .07, .05, { s: [.99, .96, .95] });
  if (o.brow) for (const x of [-1, 1]) h.add(rbox(.125, .03, .035, .012), o.brow, x * .135, y + (o.browY || .112), -.305 + (o.browY ? .01 : 0), { r: [0, x * -.38, x * -.1] });
  if (o.grin) h.add(ring(.092, .013, PI * .72, 14), '#9a4a3e', 0, y - .075, -.318, { r: [.15, 0, PI * 1.14] });
  const sph = (A, th, R = .336) => [-Math.sin(A) * Math.sin(th) * R * .985, y + Math.cos(th) * R * .985, -Math.cos(A) * Math.sin(th) * R * .955]; // A: 0 = face
  if (o.lips) { const Y = y - (o.lipY || (o.thick ? .168 : .135)), W = o.thick ? 1.15 : .95, Z = -Math.sqrt(.105 - (Y - y) ** 2) + .006; h.add(ball(.05, 14), o.lips, 0, Y - .014, Z, { s: [W * 1.05, .42, .5] }); for (const x of [-1, 1]) h.add(ball(.032, 12), o.lips, x * .021 * W, Y + .01, Z - .002, { s: [W * 1.15, .5, .6], r: [0, 0, x * -.16] }); h.add(rbox(.088 * W, .006, .012, .002), '#7d3b36', 0, Y + .001, Z - .021); }
  if (o.sleepy) for (const x of [-1, 1]) { h.add(ball(.071, 16), o.sleepy, x * .13, y + .044, -.292, { s: [1, .78, .68], r: [.1, 0, x * -.1] }); h.add(rbox(.105, .012, .02, .005), '#2a1a14', x * .131, y + .012, -.334, { r: [0, x * -.3, x * -.1] }); }
  if (o.thick) { const M = [o.thick, '#7d5834', '#5a3c22']; for (const x of [-1, 1]) for (let i = 0; i < 6; i++) { const k = i / 5, X = .018 + k * .125, Yy = y - .096 - k * k * .05; h.add(ball(.047 - k * .012, 12), M[i % 2], x * X, Yy, -Math.sqrt(.112 - X * X - (Yy - y) ** 2) + .008, { s: [.85, 1.02 - k * .1, .62], r: [0, 0, x * (.2 + k * .65)] }); if (i < 5) h.add(rbox(.006, .06 - k * .02, .008, .002), M[2], x * (X + .008), Yy - .004, -Math.sqrt(.112 - X * X - (Yy - y) ** 2) - .022, { r: [0, 0, x * (.2 + k * .7)] }); } }
  if (o.stubble) for (let i = 0; i < 26; i++) { const A = Math.sin(i * 2.4) * .3 * Math.sqrt((i + 1) / 26), th = 2.38 + Math.cos(i * 2.4) * .2 * Math.sqrt((i + 1) / 26); h.add(rbox(.006, .024, .006, .002), i % 3 ? o.stubble : o.brow, ...sph(A, th, .342), { r: [.7, 0, Math.sin(i * 5) * .5] }); }
  if (o.moles) for (const [x, q] of o.moles) h.add(ball(.0095, 8), '#6b412b', x, y + q, -Math.sqrt(.3192 ** 2 * 1.02 - x * x - q * q), { s: [1, 1, .5] });
  if (o.must) { for (const x of [-1, 1]) { h.add(ball(.07, 8), o.must, x * .07, y - .075, -.33, { s: [1.3, .55, .6], r: [0, 0, x * -.25] }); if (o.curl) h.add(ring(.04, .017, 4.4, 8), o.must, x * .17, y - .05, -.31); } }
  if (o.beard) { h.add(ball(.24, 14), o.beard, 0, y - .19, -.12, { s: [1.15, .62, .95] }); h.add(ring(.06, .016, PI, 8), '#c9645a', 0, y - .11, -.345, { r: [.1, 0, PI] }); }
  if (o.bigBeard) { h.add(ball(.23, 14), o.bigBeard, 0, y - .22, -.14, { s: [1.15, .8, .9] }); h.add(cone(.2, .6, 12), o.bigBeard, 0, y - .5, -.2, { r: [PI, 0, 0] }); for (const x of [-1, 1]) h.add(ball(.08, 8), o.bigBeard, x * .09, y - .09, -.32, { s: [1.5, .6, .6], r: [0, 0, x * -.3] }); }
  if (o.mask) { h.add(rbox(.56, .16, .3, .06), o.mask, 0, y + .01, -.2); for (const x of [-1, 1]) h.add(ball(.06, 10), '#ffffff', x * .13, y + .01, -.345, { s: [1.1, .8, .4], glow: 1 }); }
  if (o.patchEye) { h.add(ball(.085, 10), '#17131f', -.13, y + .01, -.315, { s: [1, 1, .5] }); h.add(ring(.35, .014, 6.2832, 20), '#17131f', 0, y + .06, 0, { r: [PI / 2 - .2, .15, 0] }); }
  if (o.frame) { const R = o.frameR || .102; for (const x of [-1, 1]) { h.add(ring(R, o.frameT || .0155, 6.2832, o.frameT ? 36 : 22), o.frame, x * .135, y - .005, -.338); h.add(rbox(o.frameT ? .014 : .022, o.frameT ? .016 : .024, .3, .006), o.frame, x * (.135 + R), y + .02, -.19); h.add(box(.05, .012, .008), '#ffffff', x * .135 - .035, y + .045, -.345, { r: [0, 0, .6], glow: 1 }); } h.add(rbox(.06, .018, .02, .006), o.frame, 0, y + .015, -.345); }
  if (o.pixel) { // blocky pixel sunglasses, slipped down the nose
    const u = .0215, Z = -.352, B = '#101014', px = (cx, cy, w, hh, col, z = 0) => h.add(box(w * u, hh * u, .02), col, -cx * u, y + .002 - cy * u, Z - z); px(0, 0, 25, 1.5, B); for (const q of [-1, 1]) { px(q * 6.5, 1.6, 10, 2, B); px(q * 6.5, 3.1, 8, 1.2, B); px(q * 6.5, 4.1, 6, 1.1, B); h.add(rbox(.02, .03, .34, .004), B, q * .272, y + .004, -.19, { r: [0, q * .13, 0] }); }
    for (const c0 of [-6.5, 6.5]) for (const [dx, dy] of [[-3, 1.2], [-1, 1.2], [-2, 2.2], [0, 2.2], [-1, 3.2], [1, 3.2], [0, 4.1], [2, 4.1]]) px(c0 + dx, dy, 1, 1, '#ffffff', .003); }
  if (o.glint) { for (const [dx, dy, w] of [[-.05, .035, .034], [-.085, .035, .02]]) h.add(rbox(w, .045, .006, .002), o.glint, -.135 + dx * .9, y + dy, -.343, { r: [0, 0, .35], glow: 1 }); }
  if (o.shawl && o.slim) { h.add(cone(.41, .6, 30), c, 0, y - .36, .02, { s: [1, 1, .8] }); h.add(ball(.2, 18), c, 0, y - .36, -.13, { s: [1.15, .8, .6] }); h.add(rbox(.2, .36, .05, .025), c, .08, y - .62, -.2, { r: [-.1, 0, .06] }); }
  else if (o.shawl) { h.add(cone(.47, .62, 28), c, 0, y - .37, .03, { s: [1, 1, .84] }); h.add(ball(.27, 18), c, 0, y - .43, -.14, { s: [1.1, .92, .6] }); h.add(ball(.2, 14), c, .13, y - .6, -.15, { s: [1, 1.15, .5], r: [0, 0, .25] }); h.add(rbox(.34, .42, .07, .035), c, .06, y - .66, .27, { r: [.16, 0, .05] }); if (o.brooch) h.add(ball(.03, 10), o.brooch, -.29, y - .24, .1, { glow: 1 }); }
  if (o.glasses) for (const x of [-1, 1]) h.add(ring(.095, .014, 6.2832, 14), '#ffffff', x * .13, y, -.33);
  if (o.headband) { h.add(cyl(.37, .375, .075, 22), o.headband, 0, y + .17, .02); if (o.knot) for (const x of [-1, 1]) h.add(rbox(.07, .03, .26, .01), o.headband, x * .07, y + .13, .46, { r: [.4, x * .3, 0] }); }
  if (o.phones) { h.add(ring(.39, .03, PI, 18), '#2b2a36', 0, y + .04, .02); for (const x of [-1, 1]) { h.add(cyl(.13, .13, .1, 14), '#2b2a36', x * .37, y, .02, { r: [0, 0, PI / 2] }); h.add(cyl(.085, .085, .12, 12), o.phones, x * .375, y, .02, { r: [0, 0, PI / 2], glow: 1 }); } }
  if (o.earring) h.add(ball(.03, 7), '#ffe27a', .35, y - .1, 0, { glow: 1 });
  if (o.bow) { for (const x of [-1, 1]) h.add(ball(.11, 8), '#ffffff', x * .1, y + .4, .08, { s: [1.1, .75, .4], r: [0, 0, x * .4] }); h.add(ball(.05, 8), o.bow, 0, y + .4, .06); }
  if (o.lens) { for (const x of [-1, 1]) { h.add(rbox(.2, .15, .02, .05), o.lens, x * .132, y + .005, -.33); for (const [w, hh, dx, dy] of [[.225, .026, 0, .078], [.225, .02, 0, -.072], [.02, .16, .103, 0], [.02, .16, -.103, 0]]) h.add(rbox(w, hh, .03, .009), '#17141a', x * .132 + dx, y + .005 + dy, -.338); h.add(ball(.036, 8), '#4a2410', x * .132, y, -.337, { s: [1, 1.35, .3] }); h.add(rbox(.022, .03, .32, .01), '#17141a', x * .335, y + .03, -.17); } h.add(rbox(.07, .025, .03, .01), '#17141a', 0, y + .03, -.345); }
  if (o.party) { for (const x of [-1, 1]) { h.add(ring(.125, .032, 6.2832, 20), o.party, x * .145, y + .005, -.335); h.add(cyl(.112, .112, .012, 18), '#ffd3e2', x * .145, y + .005, -.3, { r: [PI / 2, 0, 0] }); for (let i = 0; i < 4; i++) { const a = (i - 1.5) * .42 + x * .15, c0 = ['#ffd23f', '#5ad1c4', '#ff5fa2', '#8f7bff'][i]; h.add(cyl(.016, .016, .1, 7), c0, x * .145 + Math.sin(a) * .19, y + .005 + Math.cos(a) * .19, -.345, { r: [0, 0, -a] }); h.add(ball(.02, 7), '#fff0a0', x * .145 + Math.sin(a) * .255, y + .005 + Math.cos(a) * .255, -.345, { glow: 1 }); } } h.add(rbox(.07, .035, .03, .01), o.party, 0, y + .01, -.345); }
  const pl = o.plush;
  if (pl === 'shark') {
    const G = '#77838f', G2 = '#5d6873', zz = .06;
    h.add(new T.SphereGeometry(.42, 24, 10, 0, 6.3, 0, 1.3), G, 0, y + .17, zz); h.add(ball(.36, 18), G, 0, y + .43, zz + .02, { s: [.95, .8, 1.12] }); h.add(ball(.3, 16), '#e9eef2', 0, y + .37, zz - .14, { s: [.92, .6, .98] }); h.add(cone(.2, .34, 14), G, 0, y + .46, zz - .4, { r: [-PI / 2 - .1, 0, 0] });
    h.add(cone(.17, .44, 4), G2, 0, y + .85, zz + .06, { r: [.32, PI / 4, 0], s: [.5, 1, 1.1] }); for (const x of [-1, 1]) { h.add(ball(.045, 9), '#17131f', x * .25, y + .47, zz - .3); h.add(ball(.014, 6), '#fff', x * .265, y + .49, zz - .335); h.add(ball(.2, 10), G2, x * .42, y + .3, zz + .1, { s: [.85, .22, .6], r: [0, 0, x * -.5] }); h.add(ball(.2, 10), G2, x * .13, y + .62, zz + .52, { s: [.95, .3, .5], r: [.7, x * .5, x * .7] }); for (let i = 0; i < 3; i++) h.add(cone(.024, .06, 4), '#ffffff', x * (.04 + i * .07), y + .28, zz - .39 + i * .035, { r: [PI, 0, 0] }); for (let i = 0; i < 3; i++) h.add(rbox(.015, .1, .02, .005), G2, x * .345, y + .42, zz - .06 + i * .07); }
    h.add(ball(.15, 10), G, 0, y + .5, zz + .4, { s: [.8, .8, 1.4] });
  } else if (pl) {
    const P = { giraffe: ['#fff0d2', '#e08a3a', '#e0752a', '#fff0d2'], dino: ['#5fae52', '#3d8a3c', '#f4f1e2', '#fff8e8'], bear: ['#b9763c', '#8a5227', '#b9763c', '#f0d2a4'] }[pl], zz = .06;
    h.add(new T.SphereGeometry(.475, 28, 12, 0, 6.3, 0, 1.52), P[0], 0, y + .1, zz); h.add(ring(.465, .035, 6.2832, 30), pl === 'dino' ? P[2] : P[0], 0, y + .125, zz, { r: [PI / 2, 0, 0] });
    h.add(ball(.18, 16), P[3], 0, y + .36, zz - .4, { s: [1.15, .78, .8] }); if (pl !== 'dino') h.add(ball(.055, 10), pl === 'bear' ? '#2a1a14' : '#8a4a2a', 0, y + .42, zz - .535, { s: [1.3, .85, .8] }); else for (const x of [-1, 1]) h.add(ball(.02, 6), '#2c6b30', x * .06, y + .42, zz - .535); h.add(ring(.05, .011, PI, 10), '#5a3420', 0, y + .345, zz - .54, { r: [0, 0, PI] });
    for (const x of [-1, 1]) {
      if (pl === 'dino') { h.add(ball(.105, 12), P[0], x * .21, y + .5, zz - .27); h.add(ball(.07, 12), '#fff3b0', x * .215, y + .505, zz - .33); h.add(cone(.045, .2, 8), '#ffffff', x * .17, y + .23, zz - .47, { r: [PI, 0, x * -.12] }); for (let i = 0; i < 4; i++) h.add(cone(.085 - i * .016, .17, 8), i % 2 ? '#e6dcb8' : P[3], x * (.25 + i * .05), y + .58 + i * .085, zz + .02 + i * .035, { r: [.3, 0, x * -.42] }); h.add(ball(.12, 10), P[1], x * .44, y + .42, zz + .06, { s: [1.25, .5, .4], r: [0, 0, x * .45] }); }
      h.add(ball(.04, 10), '#17131f', x * .2, y + (pl === 'dino' ? .505 : .5), zz - (pl === 'dino' ? .39 : .335)); h.add(ball(.013, 6), '#ffffff', x * .19, y + (pl === 'dino' ? .52 : .515), zz - (pl === 'dino' ? .425 : .37));
      if (pl === 'bear') { h.add(ball(.15, 14), P[0], x * .33, y + .48, zz + .02, { s: [1, 1, .55] }); h.add(ball(.095, 12), P[3], x * .33, y + .475, zz - .05, { s: [1, 1, .5] }); }
      if (pl === 'giraffe') { h.add(ball(.15, 12), P[0], x * .47, y + .4, zz + .04, { s: [1.25, .6, .45], r: [0, 0, x * -.25] }); h.add(ball(.09, 10), '#ffc2a6', x * .48, y + .4, zz - .015, { s: [1.2, .55, .35], r: [0, 0, x * -.25] }); h.add(cyl(.035, .04, .2, 8), P[0], x * .13, y + .62, zz + .02); h.add(ball(.065, 10), P[1], x * .13, y + .74, zz + .02); }
      // hanging paws with pompoms
      h.add(rbox(.13, .5, .16, .055), P[0], x * .455, y - .1, zz - .05, { r: [0, 0, x * .06] }); if (pl === 'dino') h.add(rbox(.14, .16, .17, .05), P[2], x * .47, y - .33, zz - .05); else for (let i = 0; i < 9; i++) h.add(ball(.052, 7), P[2], x * .48 + Math.cos(i * 2.4) * .05, y - .42 + Math.sin(i * 1.7) * .05, zz - .05 + Math.sin(i * 2.4) * .055);
      if (pl === 'giraffe') for (let i = 0; i < 3; i++) h.add(ball(.055, 7), P[1], x * .52, y + .06 - i * .13, zz - .07 + (i % 2) * .05, { s: [.35, 1, .9] });
    }
    if (pl === 'giraffe') for (let i = 0; i < 20; i++) { const u = .16 + (i / 20) * .78, a = i * 2.4 + 1.2, q = Math.sqrt(1 - u * u), z = Math.sin(a) * q; if (z < -.62) continue; h.add(ball(.085, 7), P[1], Math.cos(a) * q * .455, y + .1 + u * .455, zz + z * .455, { s: [1, 1, 1] }); }
    if (pl === 'dino') for (let i = 0; i < 6; i++) { const a = -.25 + i * .34; h.add(cone(.08, .17, 5), P[2], 0, y + .1 + Math.cos(a) * .52, zz + Math.sin(a) * .52, { r: [a, 0, 0], s: [.5, 1, 1] }); }
  }
  const ht = o.hat, hc = o.hatC;
  if (ht === 'toque') { h.add(cyl(.33, .33, .17, 22), hc, 0, y + .28, .03); for (let i = 0; i < 8; i++) h.add(ball(.17, 10), hc, Math.cos(i * .785) * .2, y + .47, .03 + Math.sin(i * .785) * .2); h.add(ball(.24, 12), hc, 0, y + .54, .03); h.add(cyl(.336, .336, .035, 22), o.top2, 0, y + .22, .03); }
  else if (ht === 'cap' && o.capS) { const q = o.capS; h.add(new T.SphereGeometry(.395 * q, 26, 11, 0, 6.3, 0, 1.5), hc, 0, y + .15, .03, { s: [1, .84, 1.03] }); h.add(ball(.3, 18), hc, 0, y + .17, -.42, { s: [1.02, .1, .95], r: [.2, 0, 0] }); h.add(ring(.395 * q, .012, 6.2832, 26), '#b4bdd0', 0, y + .175, .03, { r: [PI / 2, 0, 0], s: [1, 1.02, 1] }); for (let i = 0; i < 6; i++) h.add(ring(.396 * q, .006, PI, 18), '#b4bdd0', 0, y + .15, .03, { r: [0, i * PI / 6, 0], s: [1, .845, 1] }); h.add(ball(.032, 8), hc, 0, y + .51, .03); }
  else if (ht === 'cap') { h.add(new T.SphereGeometry(.385, 20, 9, 0, 6.3, 0, 1.5), hc, 0, y + .1, .03); h.add(rbox(.44, .035, .3, .015), hc, 0, y + .14, -.44, { r: [.12, 0, 0] }); h.add(ball(.035, 8), o.top2, 0, y + .485, .03); }
  else if (ht === 'cone') { h.add(cone(.62, .36, 24), hc, 0, y + .36, .03); h.add(cyl(.61, .62, .03, 24), o.top2, 0, y + .18, .03); for (const q of [.22, .4]) h.add(ring(q, .012, 6.2832, 22), o.top2, 0, y + .545 - q * .58, .03, { r: [PI / 2, 0, 0] }); }
  else if (ht === 'fire') { h.add(new T.SphereGeometry(.41, 20, 9, 0, 6.3, 0, 1.5), hc, 0, y + .1, .04); h.add(cyl(.5, .52, .04, 24), hc, 0, y + .12, .07, { s: [1, 1, 1.12] }); h.add(rbox(.07, .1, .62, .03), '#e2352f', 0, y + .5, .04); h.add(rbox(.17, .17, .05, .03), '#e2352f', 0, y + .27, -.36); }
  else if (ht === 'crown') { h.add(cyl(.27, .24, .12, 20), hc, 0, y + .38, .02); for (let i = 0; i < 8; i++) { const a = i * .785; h.add(cone(.06, .2, 6), hc, Math.sin(a) * .25, y + .52, .02 + Math.cos(a) * .25); h.add(ball(.032, 7), i % 2 ? '#e2352f' : '#4ff0ff', Math.sin(a) * .25, y + .63, .02 + Math.cos(a) * .25, { glow: 1 }); } }
  else if (ht === 'pirate') { h.add(ball(.36, 16), hc, 0, y + .24, .03, { s: [1, .75, 1] }); for (const z of [-1, 1]) h.add(ball(.5, 16), hc, 0, y + .27, .03 + z * .25, { s: [1.05, .46, .16], r: [z * .25, 0, 0] }); h.add(ball(.09, 10), '#ffffff', 0, y + .34, -.33, { s: [1, 1, .4] }); h.add(ball(.09, 10), '#ffffff', 0, y + .34, .4, { s: [1, 1, .4] }); for (const x of [-1, 1]) for (const z of [-.34, .41]) h.add(ball(.022, 6), '#17131f', x * .035, y + .35, z + (z < 0 ? -.03 : .03)); }
  else if (ht === 'wizard') { h.add(cyl(.56, .58, .04, 26), hc, 0, y + .2, .03); for (let i = 0; i < 6; i++) h.add(cyl(.27 - i * .05, .33 - i * .05, .17, 16), hc, 0, y + .3 + i * .155, .03 + i * i * .014); h.add(cyl(.335, .345, .07, 20), o.top2, 0, y + .26, .03); for (let i = 0; i < 5; i++) h.add(ball(.035, 6), '#ffe27a', Math.sin(i * 1.7) * (.28 - i * .03), y + .42 + i * .09, .04 + Math.cos(i * 1.7) * (.28 - i * .03), { glow: 1 }); }
  const tuft = (n, col, f) => { for (let i = 0; i < n; i++) { const [p, sc, ro, cc] = f(i); h.add(ball(.12, 9), cc || col, ...p, { s: sc, r: ro || [0, 0, 0] }); } };
  if (o.hair === 'wavy') { // middle-parted, a bit messy
    cap0(1.03); const n = o.plush ? 8 : 13;
    for (const x of [-1, 1]) for (let i = 0; i < 5; i++) h.add(ball(.12, 9), c, x * (.05 + i * .068), y + .31 - i * i * .013, -.23 + i * .028, { s: [.95, .75, .8], r: [0, 0, x * -.55] });
    if (!o.plush) for (let i = 0; i < n; i++) { const a = i * 2.4, q = .06 + (i / n) * .25; h.add(ball(.13, 9), c, Math.cos(a) * q, y + .41 - q * q * 1.5, .06 + Math.sin(a) * q, { s: [1.15, .72, .95], r: [0, a, .3] }); }
    for (let i = 0; i < 9; i++) { const a = -1.75 + i * .4375; h.add(ball(.105, 9), c, Math.sin(a) * .325, y - .07 - (i % 2) * .035, .06 + Math.cos(a) * .285, { s: [.9, 1.15, .8] }); }
  }
  else if (o.hair === 'fade') { h.add(ball(.35, 18), c, 0, y + .05, .04, { s: [1, .98, .97] }); h.add(rbox(.5, .13, .5, .06), c, 0, y + .33, .02); }
  else if (o.hair === 'spiky') { cap0(); for (let i = 0; i < 15; i++) { const a = i * 2.4, q = .1 + (i / 15) * .24; h.add(cone(.09, .26, 6), i % 3 ? c : c2, Math.cos(a) * q, y + .41 - q * .42, .02 + Math.sin(a) * q, { r: [Math.sin(a) * q * 2.4 - .2, 0, -Math.cos(a) * q * 2.4] }); } }
  else if (o.hair === 'curly' || o.hair === 'afro') { const k = o.hair === 'afro' ? 1.32 : 1; if (k > 1) h.add(ball(.43, 18), c, 0, y + .17, .17); else cap0(); for (let i = 0; i < 34; i++) { const u = 1 - 1.25 * (i + .5) / 34, a = i * 2.4, q = Math.sqrt(1 - u * u), z = Math.sin(a) * q; if (o.hat && u > .3 || z < (k > 1 ? -.3 : -.55) && u < (k > 1 ? .62 : .35)) continue; h.add(ball(.1 * k, 8), i % 4 ? c : c2, Math.cos(a) * q * .34 * k, y + .09 + u * .33 * k + (k > 1 ? .06 : 0), .05 + z * .33 * k + (k > 1 ? .08 : 0)); } }
  else if (o.hair === 'slick') { cap0(); tuft(7, c, i => [[-.24 + i * .08, y + .33 - Math.abs(i - 3) * .02, -.12], [.55, .7, 2.1], [-.35, 0, 0], i % 2 ? c2 : c]); }
  else if (o.hair === 'bowl' || o.hair === 'twoTone' || o.hair === 'bob') { cap0(1.03); tuft(7, c, i => [[-.27 + i * .09, y + .19 - Math.abs(i - 3) * .008, -.23 + Math.abs(i - 3) * .03], [.75, 1.05, .6], 0, o.hair === 'twoTone' && i > 3 ? c2 : c]); if (o.hair === 'twoTone') h.add(ball(.36, 16), c2, .035, y + .085, .055, { s: [.95, .95, .95] }); tuft(9, c, i => { const a = -1.7 + i * .425, b2 = o.hair === 'bob'; return [[Math.sin(a) * .33, y - (b2 ? .16 : .04), .05 + Math.cos(a) * .3], [.9, b2 ? 2 : 1.2, .8], 0, i % 3 === 1 ? c2 : c]; }); }
  else if (o.hair === 'long' || o.hair === 'pony' || o.hair === 'twin' || o.hair === 'bun2') {
    cap0(1.02); if (!o.headband) tuft(6, c, i => [[-.24 + i * .095, y + .22, -.21 - Math.sin(i * .6) * .03], [.8, .95, .6], [0, 0, i < 3 ? .5 : -.5], i % 3 ? c : c2]);
    if (o.hair === 'long') for (let j = 0; j < 4; j++) tuft(7, c, i => { const a = -1.5 + i * .5; return [[Math.sin(a) * (.34 + j * .012), y - .08 - j * .16, .06 + Math.cos(a) * (.27 + j * .012)], [.85, 1.35, .75], 0, (i + j) % 4 ? c : c2]; });
    if (o.hair === 'pony') { h.add(ring(.08, .035, 6.2832, 10), o.trim, 0, y + .27, .33, { r: [.9, 0, 0] }); tuft(7, c, i => [[Math.sin(i * .5) * .03, y + .29 - i * .1, .42 + Math.sin(i * .5) * .1], [1.05 - i * .08, 1.05, 1.05 - i * .08], 0, i % 3 === 2 ? c2 : c]); }
    if (o.hair === 'twin') for (const x of [-1, 1]) { h.add(ring(.07, .032, 6.2832, 10), o.trim, x * .33, y + .2, .1, { r: [0, PI / 2, .6 * x] }); tuft(7, c, i => [[x * (.42 + Math.sin(i * .5) * .1), y + .18 - i * .11, .12], [1 - i * .08, 1.1, 1 - i * .08], 0, i % 3 === 2 ? c2 : c]); }
    if (o.hair === 'bun2') { h.add(ball(.13, 10), c, 0, y + .45, .1); h.add(ring(.07, .02, 6.2832, 10), '#ffffff', 0, y + .38, .09, { r: [PI / 2, 0, 0] }); }
  }
  else if (o.hair === 'pop') { h.add(ball(.37, 18), c, 0, y + .06, .05, { s: [1, .98, .97] }); for (let i = 0; i < 9; i++) h.add(ball(.13, 9), i % 3 === 1 ? c2 : c, -.3 + i * .075, y + .25 - Math.abs(i - 5) * .025, -.2 - Math.sin(i * .4) * .08, { s: [.8, 1.15, .7], r: [0, 0, -.5] }); for (let i = 0; i < 7; i++) h.add(ball(.12, 8), i % 2 ? c2 : c, -.27 + i * .09, y - .13, .24 - Math.abs(i - 3) * .03, { s: [.8, 1.3, .8] }); }
  else if (o.hair === 'mohawk') { h.add(ball(.35, 16), '#3a2a30', 0, y + .035, .03, { s: [.99, .97, .97] }); for (let i = 0; i < 8; i++) { const a = -.7 + i * .38; h.add(cone(.1, .36, 6), i % 2 ? c2 : c, 0, y + Math.cos(a) * .44, Math.sin(a) * .42, { r: [a, 0, 0], s: [.6, 1, 1.1] }); } }
  else if (o.hair === 'short' || o.hair === 'tanjak') { h.add(ball(.365, 18), c, 0, y + .07, .05, { s: [.98, .95, .95] }); if (!o.hat) for (let i = 0; i < 6; i++) h.add(ball(.09, 8), c, -.22 + i * .088, y + .25, -.22, { s: [.9, .8, .7] }); if (o.cap) { h.add(cyl(.36, .37, .15, 20), o.cap, 0, y + .2, .01, { r: [.08, 0, 0] }); h.add(cyl(.365, .375, .04, 20), o.trim, 0, y + .14, .01, { r: [.08, 0, 0] }); h.add(cone(.24, .5, 4), o.cap, .06, y + .42, .02, { r: [0, .4, -.35], s: [1.1, 1, .45] }); } }
  else if (o.hair === 'tudung') { h.add(ball(.4, 22), c, 0, y + .02, .13, { s: [1, 1.04, .86] }); h.add(ring(.315, .07, 6.2832, 22), c, 0, y, -.17, { s: [1, 1.05, 1] }); h.add(ring(.35, .07, 6.2832, 24), c, 0, y + .01, -.07, { s: [1, 1.05, 1.3] }); if (!o.shawl) { h.add(cone(.42, .5, 18), c, 0, y - .32, .06, { s: [1, 1, .85] }); h.add(ring(.4, .022, PI, 22), o.top2, 0, y + .04, -.02); } }
  else if (o.hair === 'ninja') { h.add(ball(.375, 20), c, 0, y + .01, .03); h.add(rbox(.5, .15, .2, .06), sk, 0, y + .01, -.25); for (const x of [-1, 1]) h.add(ball(.05, 10), '#24130f', x * .13, y + .01, -.345, { s: [.9, 1.2, .5] }); h.add(cyl(.385, .385, .08, 22), o.top2, 0, y + .16, .03); for (const x of [-1, 1]) h.add(rbox(.09, .04, .42, .02), o.top2, x * .08, y + .1, .54, { r: [.35, x * .25, 0] }); }
  else if (o.hair === 'helmet') { h.add(ball(.47, 22), c, 0, y + .03, .05); h.add(ball(.41, 20), '#25406e', 0, y + .03, -.1, { s: [.92, .8, 1] }); h.add(ball(.09, 8), '#bfe4ff', -.16, y + .16, -.42, { s: [1.2, .6, .4], r: [0, 0, .5], glow: 1 }); h.add(cyl(.33, .36, .1, 20), o.top2, 0, -.05, .02); for (const x of [-1, 1]) h.add(cyl(.12, .12, .1, 12), o.top2, x * .46, y, .05, { r: [0, 0, PI / 2] }); }
  else if (o.hair === 'bun') { h.add(ball(.37, 18), c, 0, y + .06, .05, { s: [.99, .97, .96] }); h.add(ball(.19, 12), c, 0, y + .36, .17); h.add(ring(.12, .035, 6.2832, 12), o.trim, 0, y + .27, .14, { r: [1.2, 0, 0] }); for (const x of [-1, 1]) { h.add(ring(.1, .013, 6.2832, 14), '#3a2a30', x * .13, y, -.33); } h.add(ball(.07, 8), '#ff5fa2', .26, y + .27, .02); }
  else if (o.hair === 'alien') { h.add(ball(.36, 18), c, 0, y + .14, .04, { s: [1.05, .95, 1] }); for (const x of [-1, 1]) { h.add(cyl(.018, .022, .32, 6), c, x * .16, y + .56, 0, { r: [0, 0, -x * .3] }); h.add(ball(.075, 10), o.trim, x * .21, y + .72, 0, { glow: 1 }); } }
  else if (o.hair === 'bald') { // shiny on top, short hair left round the sides and back
    const L = [[1.02, 1.02, 1.42], [1.2, .95, 1.86], [1.36, .88, 1.8], [1.5, .84, 1.36], [1.75, .8, 1.4], [2.1, .74, 1.9], [3.15, .62, 2.05]];
    h.add(surf((u, v) => { const A = 1.02 + u * (2 * PI - 2.04), q = Math.min(A, 2 * PI - A), [t0, t1] = curve(L, q), e = Math.sin(Math.PI * Math.min(1, Math.max(0, v))) ** .35 * Math.min(1, (q - 1.02) * 9), th = t0 + (t1 - t0) * v + .02 * Math.sin(A * 34) * (1 - v); return sph(A, th, .328 + .024 * e + .0016 * Math.sin(A * 60)); }, 110, 14), c);
    for (const [w, hh, R, col] of [[.4, .15, .3375, '#dcab83'], [.27, .085, .339, '#ecc4a0']]) h.add(surf((u, v) => { const a = u * 2 * PI, q = .04 + v * .96; return sph(-.5 + Math.cos(a) * w * q, .6 - Math.sin(a) * hh * q, R); }, 28, 4), col);
  }
  else if (o.hair === 'crop' || o.hair === 'part') { // thick on top with a messy fringe pushed off the forehead, short at the sides
    const pt = o.hair === 'part', L = pt ? [[0, .5], [.25, .66], [.6, .95], [.95, 1.25], [1.2, 1.7], [1.4, 1.66], [1.6, 1.42], [2, 1.85], [3.15, 2.12]] : [[0, .74], [.3, .8], [.62, .92], [.95, 1.16], [1.2, 1.66], [1.4, 1.62], [1.6, 1.36], [2, 1.75], [3.15, 2.05]];
    h.add(surf((u, v) => { const A = -u * 2 * PI, q = Math.abs(((A + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI), t1 = curve(L, q)[0], th = v * t1, top = Math.max(0, Math.cos(th * 1.05)); return sph(-A, th, .336 + (.018 + .062 * top ** .7) * (1 - v ** 10) + .006 * Math.sin(q * 16 + th * 6) * (1 - v)); }, 100, 24), c);
    const lock = (a0, a1, t0, t1, w, lift, col) => h.add(surf((u, v) => { const A = a0 + (a1 - a0) * v ** 1.15, th = t0 + (t1 - t0) * v, e = (u - .5) * 2, W = w * (1 - v ** 4 * .92) / Math.max(.45, Math.sin(th)); return sph(A + e * W, th, .338 + lift * (1 - v ** (pt ? 1.25 : 2.4)) * (1 - .3 * v) * Math.min(1, .5 + v * 2.2) + .02 * (1 - e * e) * (1 - v * .4)); }, 7, 12), col);
    const F = pt ? [-1, 1].flatMap(x => [[.1, .62, .98], [.2, .82, 1.16], [.4, 1.0, 1.36], [.62, 1.14, 1.52], [.85, 1.28, 1.62]].map(([a, d, t]) => [x * a, x * d, t + (x > 0 ? .03 : 0)])) : [[-.03, -.16, 1.02], [-.12, -.42, 1.12], [-.2, -.66, 1.06], [-.32, -.92, 1.2], [-.5, -1.16, 1.34], [.1, .1, .9], [.2, .4, 1.07], [.3, .66, 1.16], [.44, .9, 1.12], [.62, 1.14, 1.32]]; // messy fringe, parted a little off the middle
    F.forEach(([a0, a1, t1], i) => { lock(a0, a1, pt ? .1 : .2, t1, pt ? .15 : .115, .098 + .014 * Math.sin(i * 2.7), c); lock(a0 * 1.1, a1 * .94, .24, t1 - .13, .035, .112 + .014 * Math.sin(i * 2.7), '#322d3a'); });
    for (let i = 0; i < 11; i++) { const a = i * 2.4; h.add(ball(.09, 10), i % 3 === 1 ? '#26222b' : c, ...sph(a, .1 + .4 * Math.sqrt(i / 11), .382), { s: [1.15, .5, .95], r: [-.2, a, .25] }); }
    for (let i = 0; i < 14; i++) { const a = 1.5 + i * .25; lock(a, a + .12, .1, .8 + .1 * Math.sin(i * 3.3), .2, .07, i % 4 === 2 ? '#26222b' : c); }
  }
  else if (o.hair === 'curtain') { // straight and neat, parted in the middle, falling to both sides
    const F = [[0, 43, .06], [.1, 44, .1], [.5, 55, .135], [.92, 73, .118], [1.2, 88, .07], [1.42, 92, .045], [1.62, 78, .042], [2.0, 104, .04], [3.15, 120, .045]];
    const at = (A, v, off = 0) => { const q = Math.abs(((A + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI), [e, k] = curve(F, q), th = v * e * PI / 180, S = Math.sin(th), X = Math.sin(A) * S, top = .088 * (1 - v) + k * v, part = .062 * Math.exp(-((X / .026) ** 2)) * (Math.cos(A) > 0 ? Math.min(1, v * 2.5) : 0), R = .336 + (top - part) * (1 - v ** 9) - .012 * v ** 9 + .0028 * Math.sin(q * 30) * Math.min(1, v * 3) * (1 - v ** 9) + off; return [X * R * .985, y + Math.cos(th) * R * .985, -Math.cos(A) * S * R * .975]; };
    h.add(surf((u, v) => at(-u * 2 * PI, v), 96, 22), c); for (const x of [-1, 1]) for (let i = 0; i < 5; i++) { h.add(surf((u, v) => at(x * (.12 + (.16 + i * .19) * v ** .8) - (u - .5) * (.07 - .04 * v), .5 - i * .06 + v * (.42 + i * .06), .0035), 1, 10), '#2e2833'); } }
  if (o.mic) { h.add(ring(.35, .02, PI, 16), '#2b2540', 0, y, .02); h.add(cyl(.012, .012, .24, 6), '#2b2540', .24, y - .15, -.22, { r: [1.1, .5, 0] }); h.add(ball(.042, 8), '#2b2540', .15, y - .19, -.32); for (const x of [-1, 1]) h.add(ball(.09, 10), o.top2, x * .345, y, .02, { s: [.5, 1, 1] }); }
  }
  head.add(h.mesh(mat));
  const limb = (x, yy, z, parts) => { const g = new T.Group(); g.position.set(x, yy, z); const k = new Kit(); parts(k); g.add(k.mesh(mat)); body.add(g); return g; };
  const arms = [-1, 1].map(x => limb(x * .33 * fat, 1.23, 0, k => { if (o.tee) tee(k, o, x); if (!o.shirt && !o.tee) { k.add(ball(.115 * fat, 10), o.sleeve, 0, 0, 0); k.add(cyl(.105 * fat, .09 * fat, .24, 10), o.sleeve, 0, -.13, 0); } k.add(cyl(.075 * fat, .065 * fat, .24, 10), o.bulky || o.hair === 'tudung' || o.hair === 'ninja' || o.neon || o.buttons || o.gown || o.cape || o.hood ? o.sleeve : sk, 0, -.34, 0); k.add(ball((o.glove ? .115 : .085) * fat, 10), o.glove || (o.bulky && !o.bare ? o.top2 : o.hair === 'ninja' ? o.shoe : sk), 0, -.48, 0); if (o.hivis) k.add(cyl(.1, .095, .05, 10), o.hivis, 0, -.24, 0, { glow: 1 }); if (o.neon && !o.gown) k.add(cyl(.098, .096, .025, 10), o.neon, 0, -.22, 0, { glow: 1 }); if (o.puff) { k.add(ball(.135, 12), o.sleeve, x * .015, -.08, 0, { s: [1, 1.15, 1] }); k.add(ball(.125, 12), o.sleeve, x * .015, -.27, 0, { s: [1, 1.05, 1] }); } if (o.baju) k.add(cyl(.105, .11, .11, 12), o.baju, 0, -.32, 0); if (o.shield && x < 0) { const Q = (g, c, z, q = {}) => k.add(g.applyMatrix4(new T.Matrix4().makeRotationX(-1.35 - PI / 2)), c, -.02, -.5 - z, .02, q); Q(cyl(.34, .36, .07, 30), '#8a97ab', .06); Q(ring(.32, .045, 6.2832, 30).rotateX(PI / 2), '#a9b6c9', .1); Q(cyl(.23, .23, .05, 26), '#d9702c', .1); Q(ring(.23, .022, 6.2832, 26).rotateX(PI / 2), '#64718a', .13); for (let i = -2; i <= 2; i++) Q(rbox(.012, .06, .4 - Math.abs(i) * .07, .004).translate(i * .085, 0, 0), '#b9561c', .1); } if (o.sword2 && x > 0) { const Q = (g, c, yy) => k.add(g.translate(0, yy, 0).applyMatrix4(new T.Matrix4().makeRotationX(-1.55)), c, 0, -.5, 0); Q(cyl(.035, .035, .2, 10), '#d9702c', 0); Q(rbox(.24, .06, .08, .025), '#e5813c', .12); Q(rbox(.085, .03, .05, .01), '#e5813c', -.11); Q(rbox(.1, .62, .03, .012), '#c3d0e0', .45); Q(rbox(.02, .56, .038, .005), '#eef4fb', .44); Q(cone(.052, .16, 4).scale(1, 1, .35), '#c3d0e0', .83); } if (o.thumb && x > 0) { k.add(ball(.11, 12), o.belly, 0, -.5, 0); k.add(cyl(.036, .032, .15, 8), o.belly, -.02, -.5, -.13, { r: [PI / 2, 0, 0] }); k.add(ball(.036, 8), o.belly, -.02, -.5, -.205); } if (o.bag2 && x < 0) { k.add(rbox(.1, .26, .38, .03), o.bag2, 0, -.7, 0); k.add(ring(.06, .014, PI, 10), '#3a2014', 0, -.57, 0, { r: [0, PI / 2, 0] }); } if (o.watch && (o.stance === 'cool' ? x < 0 : x > 0)) { k.add(cyl(.082, .08, .04, 14), o.watch, 0, -.41, 0); k.add(rbox(.03, .075, .075, .015), o.stance === 'cross' ? '#fff6e2' : o.watch, x * .085, -.41, 0); } if (o.shirt) { const R = [[0, .012], [.08, .062], [.22, .098], [.45, .104], [1, .094]], sl = (c, w, off = 0) => (u, v) => { const A = c === undefined ? -u * 2 * PI : c - (u - .5) * w, r = curve(R, v)[0] + off; return [Math.sin(A) * r, .095 - v * .35, -Math.cos(A) * r]; }; k.add(surf(sl(), 24, 12), o.sleeve); for (let q = 0; q < 16; q++) { const f = sl(q * .3927, .09, .0042); k.add(surf((u, v) => f(u, .12 + v * .86), 1, 9), o.shirt); } k.add(cyl(.104, .1, .08, 22), '#ffffff', 0, -.265, 0); k.add(ring(.1, .0085, 6.2832, 22), '#dfe6f4', 0, -.228, 0, { r: [PI / 2, 0, 0] }); if (x < 0) o.bangle.forEach((c, i) => k.add(ring(.073, .0095, 6.2832, 16), c, 0, -.385 - i * .024, 0, { r: [PI / 2 + (i - 1) * .16, 0, 0] })); } if (o.pinArm) { for (let q = 0; q < 9; q++) k.add(cyl(.0075, .0075, .42, 4), o.pin, Math.cos(q * .698) * .091, -.23, Math.sin(q * .698) * .091, { r: [Math.sin(q * .698) * .075, 0, -Math.cos(q * .698) * .075] }); } if (o.cuffs) k.add(cyl(.088, .082, .06, 14), o.cuffs, 0, -.42, 0); if (o.archer && x < 0) bowKit(k, o, STANCE.archer[0]); if (o.phone && x > 0) { const P = (geo, c, px, py, pz) => k.add(geo.translate(px, py, pz).applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...STANCE[o.stance === 'sit' ? 'sit' : 'phone'][1])).invert()), c, -.03, -.53, 0); P(rbox(.23, .4, .035, .03), o.phoneP ? o.phone : '#e9e7ef', -.12, .06, -.05); P(rbox(.12, .12, .02, .025), o.phoneP || '#cfcdd8', -.17, .17, -.075); for (const [q, w] of o.lens2 ? [[-.195, .2], [-.145, .145]] : [[-.2, .2], [-.2, .145], [-.145, .172]]) P(cyl(.023, .023, .02, 10).rotateX(PI / 2), '#17141a', q, w, -.09); } if (o.band && x < 0) k.add(cyl(.118, .112, .1, 12), o.band, 0, -.13, 0); if (o.handMic && x > 0) { k.add(cyl(.03, .022, .22, 8), '#2b2540', 0, -.52, -.1, { r: [-1.2, 0, 0] }); k.add(ball(.055, 9), '#c9ced8', 0, -.48, -.23); } }));
  const legs = [-1, 1].map(x => limb(x * .135 * fat, .68, 0, k => { k.add(cyl(.12 * fat, .1 * fat, .3, 10), o.pants, 0, -.13, 0); k.add(cyl(.095 * fat, .08 * fat, .28, 10), o.shorts ? sk : o.pants, 0, -.38, 0); if (o.shorts) k.add(cyl(.093, .088, .22, 10), o.sock || '#ffffff', 0, -.47, 0); if (o.boots) k.add(cyl(.105, .1, .26, 12), o.boots, 0, -.45, 0); if (o.keeper) { k.add(cyl(.132, .148, .3, 20), '#1d1d23', 0, -.15, 0); k.add(ball(.09, 14), '#24242b', 0, -.375, -.035, { s: [1.02, .95, .95] }); k.add(rbox(.1, .008, .02, .003), '#3a3a44', 0, -.345, -.112); } if (o.wide) { k.add(cyl(.128, .162, .5, 20), o.pants, 0, -.32, 0); k.add(cyl(.163, .165, .03, 20), '#5f8abb', 0, -.565, 0); k.add(ball(.1, 12), o.wide, 0, -.26, -.066, { s: [.72, 1.7, .72] }); for (const q of [-1, 1]) k.add(rbox(.008, .46, .01, .003), '#5f8abb', q * .146, -.32, 0, { r: [0, 0, q * .068] }); } k.add(rbox(.19 * fat, .14, .32 * fat, .06), o.shoe, 0, -.6, -.05); k.add(rbox(.2 * fat, .045, .34 * fat, .02), o.beast && !o.suit && !o.suit2 ? o.shoe : o.sole || '#ffffff', 0, -.655, -.05); }));
  if (o.slim) { body.children[0].scale.set(.88, 1, .88); arms.forEach((a, i) => { a.scale.set(.76, .98, .76); a.position.x = (i ? 1 : -1) * .275; }); legs.forEach((l, i) => { l.scale.set(.86, 1, .9); l.position.x = (i ? 1 : -1) * .12; }); }
  let held; if (o.stance === 'ball') { const k = new Kit(); k.add(ball(.155, 24), '#f7f7f4', 0, 0, 0); for (let i = 0; i < 12; i++) { const Y = 1 - 2 * (i + .5) / 12, q = Math.sqrt(1 - Y * Y), a = i * 2.4, n = new T.Vector3(Math.cos(a) * q, Y, Math.sin(a) * q), g = cyl(.046, .046, .006, 5).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), n)); k.add(g, ['#2f7fd6', '#2f7fd6', '#e8604a'][i % 3], n.x * .1535, n.y * .1535, n.z * .1535); } held = k.mesh(mat); held.position.set(0, .85, -.35); held.visible = false; body.add(held); held = [held]; }
  if (o.stance === 'guns') held = arms.map((m, i) => { const q = i ? -1 : 1, k = new Kit(), I = new T.Matrix4().makeRotationFromEuler(new T.Euler(...STANCE.guns[i])).invert(), add = (g, c, px, py, pz) => k.add(g.translate(px, py, pz).applyMatrix4(I), c, 0, -.49, 0), F = (hh, r) => { const g = cyl(r * .86, r, hh, 12); return g; }; add(F(.17, .03).rotateZ(-q * PI / 2), sk, q * .14, .035, -.03); add(ball(.026, 12), sk, q * .225, .035, -.03); add(F(.14, .032).rotateZ(q * .12), sk, -q * .035, .125, 0); add(ball(.028, 12), sk, -q * .044, .197, 0); for (let j = 0; j < 3; j++) add(ball(.031, 10), sk, q * .058, -.012 - j * .036, -.05 + j * .006); if (!i) { add(ring(.032, .008, 6.2832, 16).rotateX(PI / 2), '#17171c', -q * .037, .13, 0); add(ring(.034, .009, 6.2832, 16).rotateY(PI / 2), '#c9ced8', q * .1, .035, -.03); } const g = k.mesh(mat); g.visible = false; m.add(g); return g; });
  root.userData = { kind: 'human', body, head, arms, legs, ears: [], hy: 1.34, stance: o.stance, held }; if (o.big) root.scale.setScalar(o.big); return root;
}
function bird(o, mat) {
  const root = new T.Group(), body = new T.Group(); root.add(body); const b = new Kit(), t = o.tall ? 1 : 0;
  b.add(ball(1, 22), o.coat, 0, .84, .04, { s: [.42, .46 + t * .1, .46 - t * .06] }); b.add(ball(1, 18), o.belly, 0, .8, -.05, { s: [.35, .4 + t * .1, .41 - t * .03] });
  if (t) b.add(cone(.12, .3, 6), o.tail, 0, .5, .4, { r: [2.2, 0, 0], s: [1.2, 1, .5] });
  else for (let i = -2; i <= 2; i++) b.add(ball(.12, 8), i % 2 && o.comb ? '#c8652c' : o.tail, i * .07, 1.06 + (o.comb ? .14 : 0) - Math.abs(i) * .04, .46, { s: [.5, o.comb ? 2.3 : 1.1, .9], r: [.5, 0, -i * .25] });
  body.add(b.mesh(mat));
  const head = new T.Group(); head.position.set(0, 1.14 + t * .1 + (o.lanky ? .2 : 0), -.12); body.add(head); const h = new Kit();
  if (o.lanky) for (let i = 0; i < 9; i++) h.add(ball(.1, 10), o.coat, 0, -.16 + i * .06, .02 + Math.sin(i * .75) * .1); else h.add(cyl(.2, .27, .3, 14), o.coat, 0, .02, .02); h.add(ball(o.lanky ? .24 : .3, 20), o.coat, 0, .24, -.02);
  if (t) for (const x of [-1, 1]) h.add(ball(.17, 12), o.disc || '#fff', x * .11, .21, -.17, { s: [.9, 1.05, .8] });
  if (o.bill) h.add(rbox(.3, .09, .28, .04), o.beak, 0, .16, -.36); else h.add(cone(.095, .26, 8), o.beak, 0, .17, -.38, { r: [-PI / 2, 0, 0] });
  if (o.casque) { h.add(cone(.12, .5, 10), o.beak, 0, .16, -.5, { r: [-PI / 2 - .12, 0, 0], s: [1, 1, 1.15] }); h.add(rbox(.12, .13, .34, .05), o.casque, 0, .37, -.36, { r: [-.2, 0, 0] }); }
  if (o.tufts) for (const x of [-1, 1]) h.add(cone(.09, .26, 6), o.dark, x * .19, .5, -.03, { r: [0, 0, -x * .45] });
  if (o.tip) h.add(cone(.06, .12, 8), o.tip, 0, .1, -.5, { r: [-PI / 2 - .7, 0, 0] });
  if (o.comb) { for (let i = 0; i < 4; i++) h.add(ball(.1, 9), o.comb, 0, .53 - Math.abs(i - 1.4) * .05, -.16 + i * .1, { s: [.45, 1.15, .9] }); h.add(ball(.07, 8), o.comb, 0, .02, -.33, { s: [.8, 1.4, .7] }); }
  if (o.scarf) { h.add(ring(.26, .07, 6.2832, 20), o.scarf, 0, -.02, .01, { r: [PI / 2, 0, 0] }); h.add(rbox(.15, .05, .38, .02), o.scarf, .12, -.03, .36, { r: [.2, .3, 0] }); }
  eyes(h, .16, .28, -.22, .85, o); head.add(h.mesh(mat));
  const arms = [-1, 1].map(x => { const g = new T.Group(); g.position.set(x * .38, 1, .04); const k = new Kit(); k.add(ball(.24, 12), o.dark, x * .03, -.2, .03, { s: [.35, 1.25, .85] }); k.add(ball(.2, 12), o.coat, x * .05, -.17, .01, { s: [.35, 1.2, .8] }); g.add(k.mesh(mat)); body.add(g); return g; });
  const legs = [-1, 1].map(x => { const g = new T.Group(); g.position.set(x * .16, .5, .04); const k = new Kit(); k.add(cyl(.05, .05, .42, 8), o.foot, 0, -.22, 0); k.add(rbox(.24, .07, .32, .03), o.foot, 0, -.455, -.07); g.add(k.mesh(mat)); body.add(g); return g; });
  root.userData = { kind: 'human', bird: 1, body, head, arms, legs, ears: [], hy: 1.14 + t * .1 + (o.lanky ? .2 : 0) }; if (o.lanky) { root.scale.set(1, 1.12, 1); } if (o.big) root.scale.setScalar(1.08); return root;
}
function hop(o, mat) { // a very friendly pocong
  const root = new T.Group(), body = new T.Group(); root.add(body); const b = new Kit();
  if (o.fruit) {
    const Y = .74, face = o.fruit === 'durian' ? '#fff0b8' : '#fff8d8';
    if (o.fruit === 'durian') { b.add(ball(.56, 20), o.coat, 0, Y, 0, { s: [1, 1.12, 1] }); const N = 110; for (let i = 0; i < N; i++) { const u = 1 - 2 * (i + .5) / N, a = i * 2.39996, q = Math.sqrt(1 - u * u), d = new T.Vector3(q * Math.cos(a), u, q * Math.sin(a)); if (d.z < -.72 && Math.abs(u) < .5) continue; const e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d)); b.add(cone(.085, .17, 4), i % 3 ? o.dark : '#c8d45e', d.x * .59, Y + d.y * .66, d.z * .59, { r: [e.x, e.y, e.z] }); } b.add(cyl(.05, .07, .22, 8), '#7a5233', 0, Y + .74, 0); for (let i = 0; i < 5; i++) { const a = i * 1.2566; b.add(cone(.07, .2, 5), o.trim, Math.sin(a) * .2, Y + .78, Math.cos(a) * .2, { glow: 1 }); } b.add(cyl(.23, .23, .09, 18), o.trim, 0, Y + .68, 0); }
    else { b.add(rbox(.86, .86, .6, .14), o.coat, 0, Y, 0, { r: [0, 0, PI / 4] }); for (let i = -2; i <= 2; i++) for (const q of [0, 1]) { const p = i * .17; b.add(rbox(q ? .085 : .84, q ? .84 : .085, .62, .02), (i + q) % 2 ? o.dark : o.trim, (q ? p : 0) * .707 - (q ? 0 : p) * .707, Y + (q ? p : 0) * .707 + (q ? 0 : p) * .707, 0, { r: [0, 0, PI / 4] }); } for (const x of [-1, 1]) for (let i = 0; i < 4; i++) b.add(rbox(.07, .16, .03, .01), o.trim, x * (.05 + i * .035), Y + .66 + i * .11, 0, { r: [0, 0, x * -.4] }); }
    b.add(ball(.3, 18), face, 0, Y + .02, o.fruit === 'durian' ? -.36 : -.2, { s: [1.05, .85, .72] }); const ez = o.fruit === 'durian' ? -.55 : -.39; eyes(b, .12, Y + .07, ez, .95, {}); for (const x of [-1, 1]) b.add(ball(.05, 8), '#ff9d8c', x * .2, Y - .06, ez + .02, { s: [1, .6, .5] }); b.add(ring(.065, .015, PI, 10), '#7a4438', 0, Y - .05, ez - .03, { r: [0, 0, PI] });
    for (const x of [-1, 1]) { b.add(cyl(.05, .05, .2, 8), '#7a5233', x * .16, .12, 0); b.add(rbox(.2, .1, .3, .05), '#e2352f', x * .16, .05, -.04); } body.add(b.mesh(mat)); root.userData = { kind: 'hop', body, ears: [], hy: 0 }; return root;
  }
  b.add(cyl(.34, .2, 1.05, 18), o.coat, 0, .56, 0); b.add(ball(.2, 14), o.coat, 0, .06, 0, { s: [1, .5, 1] }); b.add(ball(.4, 20), o.coat, 0, 1.24, 0, { s: [1, 1.05, .95] });
  for (const [y, r] of [[.24, .245], [.62, .3], [.95, .35]]) b.add(ring(r, .025, 6.2832, 20), o.trim, 0, y, 0, { r: [PI / 2, 0, 0] });
  b.add(cone(.14, .2, 10), o.coat, 0, 1.68, 0); b.add(ring(.085, .028, 6.2832, 12), o.trim, 0, 1.7, 0, { r: [PI / 2, 0, 0] }); for (let i = 0; i < 5; i++) b.add(ball(.09, 8), o.coat, Math.cos(i * 1.257) * .1, 1.84, Math.sin(i * 1.257) * .1, { s: [.7, 1.2, .7] });
  b.add(ball(.3, 16), '#e6d3bd', 0, 1.24, -.16, { s: [.95, 1, .8] }); eyes(b, .125, 1.28, -.36, .95, {}); for (const x of [-1, 1]) b.add(ball(.055, 8), '#ff9d8c', x * .2, 1.15, -.32, { s: [1, .6, .5] }); b.add(ring(.06, .014, PI, 10), '#7a4438', 0, 1.16, -.395, { r: [0, 0, PI] });
  body.add(b.mesh(mat)); root.userData = { kind: 'hop', body, ears: [], hy: 0 }; return root;
}
export function setRide(root, i, ghost) { const u = root.userData; if (u.board) root.remove(u.board); u.board = ride(i, ghost ? GHOST : CHAR, u.auto); u.board.visible = false; root.add(u.board); }
export function character(i, ghost) {
  const o = SKINS[i] || SKINS[0], mat = ghost ? GHOST : CHAR, r = { quad, human, bird, hop }[o.kind](o, mat), u = r.userData;
  u.auto = [o.trim || '#ff5fa2', o.kind === 'quad' ? (o.sash || o.coat) : (o.top2 || o.coat)]; setRide(r, 0, ghost); u.phase = 0; u.shoes = springs(r, mat); return r;
}
// resting poses for the gang: [left arm, right arm] as x, y, z angles
const STANCE = { guns: [[1.32, 0, -.1], [1.32, 0, .1]], ball: [[.6, 0, .27], [.6, 0, -.27]], side: [[.03, 0, -.08], [.03, 0, .08]], archer: [[1.5, 0, .12], [1.42, 0, -.62]], sit: [[.95, 0, .62], [1.0, 0, -.34]], calm: [[.75, 0, .42], [.75, 0, -.42]], knight: [[1.35, 0, .28], [1.55, 0, .5]], thumb: [[.1, 0, -.12], [1.5, 0, .1]], cross: [[1.15, 0, .95], [1.25, 0, -.95]], chin: [[.15, 0, -.12], [2.15, 0, -.42]], phone: [[2.2, 0, .5], [2.2, 0, -.38]], head: [[-.35, 0, -2.9], [-.35, 0, 2.9]], cool: [[2.45, 0, -.12], [1.1, 0, -.95]] };
export function pose(k, t, st, dt = .016) {
  const u = k.userData, B = u.body, ease = (a, b, q = .3) => a + (b - a) * Math.min(1, q * dt * 60);
  u.phase += dt * (st.rate || 15); const a = u.phase, sin = Math.sin(a);
  u.sl = ease(u.sl || 0, st.slide ? 1 : 0, .35); u.bd = ease(u.bd || 0, st.board ? 1 : 0, .25); u.ar = ease(u.ar || 0, st.air ? 1 : 0, .35);
  for (const g of u.shoes) g.visible = !!st.shoes; if (u.held) for (const g of u.held) g.visible = !!(st.idle && st.show);
  const sl = u.sl, bd = u.bd, air = u.ar, run = (1 - sl) * (1 - bd) * (1 - air) * (st.idle ? 0 : 1); const rd = u.board.userData, bob = rd.hover ? (Math.sin(t * 5) * .05 + .06) * rd.hover : st.air || st.still ? 0 : Math.abs(Math.sin(a * 2)) * .012; u.board.visible = !!st.board; u.board.rotation.set(st.air ? (rd.big ? .16 : .25) : 0, -(st.lean || 0) * (rd.big ? .5 : 0), (st.lean || 0) * (rd.big ? .25 : .9)); u.board.position.y = bob + (st.air ? .02 : 0); if (st.board) for (const w of rd.wheels) w.rotation.x -= dt * (st.rate || 15) * .9;
  const lift = bd * .26 + (st.shoes ? .16 : 0);
  if (st.idle) {
    const br = Math.sin(t * 2.2); B.position.y = br * .015 + (u.kind === 'hop' ? Math.abs(Math.sin(t * 3)) * .12 : 0); B.rotation.set(0, 0, 0);
    if (u.head) { u.head.position.y = u.hy; u.head.rotation.set(Math.sin(t * 1.1) * .06, Math.sin(t * .7) * .35, 0); } u.ears.forEach((e, i) => e.rotation.x = Math.sin(t * 5 + i) > .93 ? .4 : 0); if (u.tail) u.tail.rotation.set(Math.sin(t * 3) * .12, 0, Math.sin(t * 5) * .25);
    if (u.sit) { const q = u.sit, L = u.L; B.rotation.x = q; B.position.set(0, L - L * Math.cos(q) + u.zf * Math.sin(q), 0); B.scale.set(1 + br * .008, 1, 1); u.legs.forEach((l, i) => l.rotation.set(i < 2 ? -q : 1.42 - q, 0, i < 2 ? 0 : (i % 2 ? 1 : -1) * .16)); u.head.rotation.x -= q * .96; u.tail.rotation.x += .55 - q; return; }
    if (u.legs) u.legs.forEach(l => l.rotation.x = 0); if (u.stance && (!u.held || st.show)) { const S = STANCE[u.stance]; u.arms.forEach((m, i) => m.rotation.set(S[i][0] + br * .03, S[i][1], S[i][2])); if (u.stance === 'sit') { B.position.y = -.5 + br * .008; B.rotation.x = .06; u.legs[0].rotation.x = 1.5; u.legs[1].rotation.x = 1.38; } if (u.stance === 'cool' || u.stance === 'phone' || u.stance === 'archer') u.head.rotation.set(.04 + br * .02, Math.sin(t * .7) * .12, u.stance === 'cool' ? .1 : 0); }
    else if (u.arms) u.arms.forEach((m, i) => { const x = i ? 1 : -1, wave = i && Math.sin(t * .8) > .3; m.rotation.set(wave ? -.3 : br * .05, 0, wave ? 2.5 + Math.sin(t * 9) * .3 : x * .12); }); return;
  }
  const lean = st.lean || 0;
  if (u.kind === 'quad') {
    B.position.z = 0; B.scale.set(1, 1, 1); for (const l of u.legs) l.rotation.z = 0;
    u.legs.forEach((l, i) => { const f = i < 2 ? 0 : PI * .85, fr = i < 2 ? 1 : -1; l.rotation.x = Math.sin(a + f + (i % 2) * .5) * .95 * run + air * fr * 1.1 * (1 - bd * .6) + sl * fr * 1.45 * (1 - air) + bd * (1 - sl) * (1 - air) * fr * .18; });
    B.position.y = Math.abs(sin) * .11 * run - sl * u.L * .62 + lift; B.rotation.set(Math.sin(a + .6) * .08 * run + air * .12, -lean * .8 + bd * .35, lean);
    u.head.rotation.set(sl * .75 - sin * .06 * run, -bd * .35, 0); u.head.position.y = u.hy - sl * .12; u.ears.forEach((e, i) => e.rotation.x = .45 + Math.sin(a + i) * .22); u.tail.rotation.set(sin * .4 * run + bd * .2, 0, Math.sin(a * .5) * .3);
  } else if (u.kind === 'human') {
    const lo = u.bird ? .06 : .2, fl = sl * (bd > .5 ? 0 : 1);
    u.legs.forEach((l, i) => { const s = i ? 1 : -1; l.rotation.set(Math.sin(a + (i ? PI : 0)) * 1.05 * run + air * (i ? -.5 : .9) * (1 - bd) + fl * .5, 0, bd * s * .32); });
    u.arms.forEach((m, i) => { const s = i ? 1 : -1; m.rotation.set(Math.sin(a + (i ? 0 : PI)) * 1.15 * run * (u.bird ? .25 : 1) - sl * .6, 0, s * (.14 + bd * 1.05 + air * (u.bird ? 1.6 + Math.sin(a * 3) * .5 : 1.3) * (1 - bd) + (u.bird ? .35 + Math.abs(sin) * .3 : 0) * run)); });
    B.position.y = Math.abs(Math.cos(a)) * .1 * run - sl * (bd > .5 ? .3 : lo) + lift; B.position.z = -fl * (u.bird ? .4 : .75); B.rotation.set(-.14 * run + sl * (bd > .5 ? .25 : 1.05) - air * .05, bd * 1.15 - lean * .7 + sin * .08 * run, lean + (u.bird ? sin * .12 * run : 0), 'YXZ');
    u.head.rotation.set(-sl * (bd > .5 ? .2 : .75), -bd * .95, 0); if (sl > .3 && bd > .5) B.scale.y = ease(B.scale.y, .62); else B.scale.y = ease(B.scale.y, 1);
  } else { const h = st.still ? 0 : Math.abs(Math.sin(a * .55)); B.position.y = h * .42 * run + lift; B.scale.set(1 + (1 - h) * .07 * run, 1 - (1 - h) * .1 * run, 1 + (1 - h) * .07 * run); B.rotation.set(sl * 1.25 - .1 * run, bd * .8, lean + Math.sin(a * .55) * .05 * run); B.position.z = -sl * .6; if (sl > .3) B.position.y += .16; }
  if (st.swim > .01 && !st.board) swimming(u, t, st, a);
  if (st.board && rd.mode !== 'board') seated(u, rd, t, st, sl, bob);
}
// front crawl for people, paddling for animals, a dolphin arc in the air and a streamlined dive
function swimming(u, t, st, a) {
  const B = u.body, w = Math.min(1, st.swim), dv = st.dive || 0, up = st.air ? 1 : 0, tilt = st.tilt || 0, bob = Math.sin(t * 5.5) * .05 * (1 - up) * (1 - dv), lean = st.lean || 0, L = (o, k, v) => { o[k] += (v - o[k]) * w; }, turn = (o, x, y, z) => { L(o.rotation, 'x', x); L(o.rotation, 'y', y); L(o.rotation, 'z', z); };
  B.scale.set(1, 1, 1);
  if (u.kind === 'human') {
    const p = -1.17 - (dv || up) * .22 + tilt, c = u.bird ? .62 : .95, y = -.24 + bob + up * .3 - dv * .1; B.rotation.order = 'YXZ'; turn(B, p, -lean * .9, lean * 1.1 + Math.sin(a * .5) * .16 * (1 - dv) * (1 - up)); L(B.position, 'y', y - c * Math.cos(p)); L(B.position, 'z', -c * Math.sin(p)); L(B.position, 'x', 0);
    u.legs.forEach((l, i) => turn(l, dv || up ? Math.sin(a * 1.3) * .3 : Math.sin(a * 1.5 + i * PI) * .38, 0, (i ? 1 : -1) * .05)); if (w > .4) u.arms.forEach((m, i) => { const s = i ? 1 : -1; if (dv > .4 || up) m.rotation.set(PI - .1, 0, s * -.16); else m.rotation.set(-(a * .5 + i * PI) % (PI * 2), 0, s * .22); });
    turn(u.head, .88 - dv * .45 - up * .3, Math.sin(a * .5) * .22 * (1 - dv) * (1 - up), 0);
  } else if (u.kind === 'quad') {
    L(B.position, 'y', -u.L * .98 - .08 + bob); turn(B, .2 + tilt * .9, -lean * .9, lean * 1.2); turn(u.head, .06 - tilt * .3, 0, 0); u.legs.forEach((l, i) => L(l.rotation, 'x', dv > .4 || up ? (i < 2 ? 1.2 : -1.2) : (i < 2 ? .35 : -.25) + Math.sin(a * .9 + i * 1.7) * .75)); if (u.tail) L(u.tail.rotation, 'x', .4 + Math.sin(a * .6) * .3);
  } else { L(B.position, 'y', -.42 + bob * 2); turn(B, tilt * .9, 0, lean + Math.sin(a * .5) * .16); }
}
// how each body sits, stands or pokes out of the sunroof
function seated(u, R, t, st, sl, bob) {
  const B = u.body, lean = st.lean || 0, z = R.z || 0, m = R.mode, H = R.hip + bob, wave = Math.sin(t * 7) * .16, tilt = (R.tilt || 0) + (st.air ? .12 : 0); B.scale.set(1, 1, 1);
  if (u.kind === 'human') {
    const hip = u.bird ? .5 : .68, L = (i, x, zz) => u.legs[i].rotation.set(x, 0, zz), A = (i, x, zz) => u.arms[i].rotation.set(x, 0, zz); u.head.rotation.set(0, 0, 0);
    if (m === 'sit') { const q = tilt - sl * .6; B.position.set(0, H - hip * Math.cos(q) + .06, z - hip * Math.sin(q)); B.rotation.set(q, -lean * .4, lean * .8, 'YXZ'); for (const i of [0, 1]) { const s = i ? 1 : -1; L(i, (R.knee ?? 1.1) - q, s * .24); A(i, (R.arm ?? 1) - q * .6, s * (R.armZ ? R.armZ + wave : -.08)); } u.head.rotation.x = -q * .8; }
    else if (m === 'lie') { B.position.set(0, H + .1, z + .95); B.rotation.set(-1.38, -lean * .4, lean, 'YXZ'); for (const i of [0, 1]) { const s = i ? 1 : -1; L(i, -.05, s * .1); A(i, 2.2, s * -.1); } u.head.rotation.x = 1; }
    else if (m === 'car') { B.position.set(0, H - .72 - sl * (R.dip || .95), z); B.rotation.set(0, -lean * .4, lean * .5, 'YXZ'); for (const i of [0, 1]) { const s = i ? 1 : -1; L(i, 0, 0); A(i, 0, s * (sl > .3 ? .1 : 2.35 + wave)); } }
    else { B.position.set(0, H, z); B.rotation.set(sl * .2, -lean * .5, lean * .8, 'YXZ'); B.scale.y = 1 - sl * .4; for (const i of [0, 1]) { const s = i ? 1 : -1; L(i, 0, s * .16); A(i, R.bars ? 1.02 : 0, s * (R.bars ? -.04 : 1.15 + wave)); } }
  } else if (u.kind === 'quad') {
    const low = m === 'car' ? u.L * .62 : m === 'stand' ? 0 : u.L * .62; B.position.set(0, H - low - sl * (m === 'car' ? R.dip || .8 : u.L * .4), z + (m === 'lie' ? .15 : 0)); B.rotation.set(st.air ? .1 : 0, -lean * .5, lean * .8); u.head.rotation.set(sl * .3, 0, 0);
    u.legs.forEach((l, i) => { l.rotation.x = m === 'stand' ? (i < 2 ? .15 : -.15) + sl * (i < 2 ? 1 : -1) : i < 2 ? 1.1 : -1.1; });
  } else { B.position.set(0, H - (m === 'car' ? .45 : m === 'stand' ? 0 : .1) - sl * (m === 'car' ? R.dip || .95 : 0), z); B.rotation.set(m === 'car' ? 0 : sl * .5, -lean * .4, lean * .8); }
}
