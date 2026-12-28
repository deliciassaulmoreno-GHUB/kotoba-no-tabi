'use strict';
// ============================================================
//  GEOGRAFÍA: planta de cada lugar (norte arriba), basada en la real.
//  Los textos y personajes están en maps.js; aquí solo van sitios.
//  Suelo: . hierba  , hierba alta  l césped  f flores  o té  = tierra
//   Z arena  p empedrado  c acera  w grava  a asfalto  t tranvía
//   B puente de madera  b puente de piedra  k tarima  e escalones  ~ agua
//  Lógica: # sólido  D puerta  S cartel
// ============================================================
class MB {
  constructor(w, h, fill = '.') { this.w = w; this.h = h; this.gnd = Array.from({ length: h }, () => Array(w).fill(fill)); this.til = this.gnd.map(r => [...r]); this.trees = []; this.props = []; this.bld = []; this.doors = {}; this.signs = {}; }
  r(c, x, y, w = 1, h = 1) { for (let b = Math.max(0, y); b < Math.min(this.h, y + h); b++) for (let a = Math.max(0, x); a < Math.min(this.w, x + w); a++) this.gnd[b][a] = this.til[b][a] = c; return this; }
  solid(x, y, w = 1, h = 1) { for (let b = y; b < y + h; b++) for (let a = x; a < x + w; a++) if (this.til[b] && this.til[b][a] !== undefined) this.til[b][a] = '#'; return this; }
  open(x, y) { this.til[y][x] = this.gnd[y][x]; return this; }
  T(k, x, y) { this.trees.push([k, x, y]); return this.solid(x, y, 2, 2); }
  // bosque: llena de árboles 2×2 lo que quede de hierba; los huecos sueltos, con arbustos
  F(kinds, x, y, w, h, dens = 1) {
    const ok = (a, b) => this.til[b] && '.ln'.includes(this.til[b][a] || '#'), ks = kinds.split(' ');
    for (let b = y; b < y + h - 1; b++) for (let a = x; a < x + w - 1; a++) if (ok(a, b) && ok(a + 1, b) && ok(a, b + 1) && ok(a + 1, b + 1) && (dens === 1 || (a % 3 === 0 && b % 3 === 0 && h01(a, b, 8) < dens))) this.T(ks[hash(a, b, 6) % ks.length], a, b);
    if (dens === 1) for (let b = y; b < y + h; b++) for (let a = x; a < x + w; a++) if (ok(a, b)) this.p('bush_' + (ks[0] === 'maple' || ks[0] === 'sakura' ? ks[0] : ks[0] === 'abeto' ? 'snow' : ks[0] === 'bambu' ? 'bamboo' : 'leaf'), a, b); return this;
  }
  p(k, x, y, dx = 0) { this.props.push([k, x, y, dx]); return this.solid(x, y); }
  b(t, x, y, w, d, o = {}, ex = {}) { const { id, ...q } = o; this.bld.push({ t, x, y, w, d, o: q, ...ex }); if (!ex.walk) { this.solid(x, y, w, d); if (q.open) for (let b = y; b < y + d; b++) for (let a = x + q.open[0]; a < x + q.open[1]; a++) this.open(a, b); } if (id) [].concat(q.door ?? ex.door).forEach(c => this.door(id, x + c, y + d - 1)); return this; }
  door(id, x, y) { this.til[y][x] = 'D'; this.doors[x + ',' + y] = id; return this; }
  sign(id, x, y) { this.p('sign', x, y); this.til[y][x] = 'S'; this.signs[x + ',' + y] = id; return this; }
  // puente horizontal con barandillas
  hb(c, x, y, w, h, ramp) { this.r(c, x, y, w, h); this.bld.push({ t: 'rail', x, y: y - 1, w, d: 1, o: { ramp }, up: -5 }, { t: 'rail', x, y: y + h - 1, w, d: 1, o: { ramp }, front: 1 }); return this; }
  vb(c, x, y, w, h, ramp) { this.r(c, x, y, w, h); this.bld.push({ t: 'vrail', x, y, w: 1, d: h, o: { ramp }, key: y - 1 }, { t: 'vrail', x: x + w - 1, y, w: 1, d: h, o: { ramp, right: 1 }, key: y - 1 }); return this; }
  tori(x, y, w, H, o = {}) { this.bld.push({ t: 'torii', x, y, w, d: 1, o: { H, ...o } }); return this.solid(x, y).solid(x + w - 1, y); }
}

const LAYOUT = {
  // Kaminarimon → Nakamise → Hōzōmon → Sensō-ji; pagoda al oeste, Sumida y Skytree al este
  asakusa() {
    const m = new MB(36, 44);
    m.r('p', 8, 9, 16, 6).r('p', 10, 15, 12, 5).r('p', 14, 20, 4, 16).r('c', 9, 24, 14, 2).r('c', 9, 20, 2, 16).r('c', 21, 9, 6, 27).r('p', 8, 9, 16, 6);
    m.r('c', 0, 36, 28, 1).r('a', 0, 37, 28, 3).r('c', 0, 40, 28, 1).r('c', 14, 41, 4, 3);
    m.r('~', 28, 0, 4, 44).hb('b', 28, 37, 4, 3, 'red').r('a', 28, 37, 8, 3).r('c', 32, 0, 4, 37);
    m.b('hall', 9, 4, 14, 5, { steps: 44, text: '志', gable: 1, id: 'ryusei' }, { door: [6, 7] });
    m.b('hall', 24, 5, 3, 4, { wall: 22, rh: 30, pod: 4, steps: 18, bell: 1, roof: 'copper' });
    m.b('jokoro', 15, 11, 2, 1).p('toro', 12, 10).p('toro', 19, 10);
    m.b('pagoda', 3, 11, 4, 5, { n: 5 }).r('p', 2, 16, 8, 1).r('p', 7, 14, 3, 3);
    m.b('gate', 11, 15, 10, 4, { open: [3, 7], two: 1, gods: 1, text: '舟' });
    m.b('nakamise', 11, 20, 3, 4, { side: 1 }).b('nakamise', 18, 20, 3, 4, { side: -1 }).b('nakamise', 11, 26, 3, 6, { side: 1 }).b('nakamise', 18, 26, 3, 6, { side: -1 });
    m.r('p', 11, 32, 10, 4).b('gate', 11, 32, 10, 3, { open: [3, 7], gods: 1, text: '雷門' });
    m.b('machiya', 22, 12, 4, 4, { door: 1, text: '宿', noren: 'blue', id: 'ryokan' }).b('machiya', 22, 19, 4, 4, { door: 2, noren: 'red', id: 'dulces' }).b('machiya', 22, 27, 4, 4, { door: 1, noren: 'leaf', fill: 'sand', lamp: false, id: 'escuela' });
    // jardín del templo Denbō-in, al oeste de Nakamise
    m.r('~', 4, 21, 4, 3).r(',', 2, 26, 6, 4).r(',', 5, 30, 3, 3).r('f', 3, 25, 4, 1).p('toro', 8, 22).p('rock', 3, 24).T('pine', 2, 19).T('sakura', 6, 18).T('sakura', 2, 31).p('koi', 5, 22);
    m.b('estacion', 2, 32, 6, 4, { door: 3, line: 'gold', text: '浅草駅', H: 40, id: 'metro' });
    m.sign('plano', 13, 36).p('lamp', 10, 36).p('lamp', 21, 36).p('vend', 22, 34);
    m.b('infocenter', 18, 41, 4, 3).b('modern', 9, 41, 4, 3, { H: 52, awn: 'leaf' }).b('modern', 3, 41, 5, 3, { H: 60, awn: 'blue' }).b('modern', 23, 41, 4, 3, { H: 56, awn: 'red' });
    for (let y = 1; y < 35; y += 4) m.T(y % 8 === 1 ? 'sakura' : 'sakura', 26, y).r('c', 26, y + 2, 2, 2);
    m.b('skytree', 32, 18, 3, 2).b('flame', 32, 29, 4, 3).b('modern', 32, 10, 4, 3, { H: 50 }).b('modern', 32, 24, 4, 3, { H: 60, ramp: 'plaster' }).solid(32, 0, 4, 44).solid(26, 0, 2, 8);
    m.F('leaf leaf cedar', 0, 0, 27, 9).F('leaf leaf leaf2', 0, 9, 2, 27).F('leaf cedar', 2, 9, 5, 7).F('leaf', 0, 33, 11, 3).F('leaf', 0, 40, 36, 4);
    return Object.assign(m, { npc: { sakura: [15, 36, 'down'], monk1: [22, 11, 'left'], shop1: [15, 22, 'left'], kid1: [13, 13, 'right'], guide: [19, 36, 'left'], girl1: [10, 11, 'right'], oldman1: [9, 27, 'left'], guard1: [17, 41, 'left'] }, exits: [{ x: [14, 17], y: [43, 43], tx: 57, ty: 11 }, { to: 'ueno', x: [0, 0], y: [37, 39], tx: 35, ty: 38 }], spawn: [16, 36], arrive: [15, 42], station: [5, 36] });
  },
  // De este a oeste, como la ruta: cedros de Hakone y lago Ashi, té de Shizuoka, río Fuji y costa de Yui
  tokaido() {
    const m = new MB(60, 20);
    m.r('=', 0, 10, 60, 3).r(',', 28, 14, 9, 3).r(',', 14, 8, 4, 2).r(',', 25, 7, 5, 2).r(',', 38, 14, 4, 3);
    m.r('o', 31, 7, 7, 2).r('o', 24, 14, 3, 2).solid(31, 7, 7, 2).solid(24, 14, 3, 2);
    m.r('Z', 0, 14, 19, 2).r('~', 0, 16, 23, 4).r('~', 23, 17, 12, 3).r('Z', 23, 16, 5, 1).r('~', 19, 7, 4, 13).hb('B', 18, 10, 6, 3, 'wood');
    m.r('~', 43, 15, 17, 5).r('Z', 47, 14, 7, 1).b('torii', 49, 17, 3, 1, { H: 44, w: 5 }, { walk: 1 });
    for (let x = 42; x < 60; x += 2) { m.T('cedar', x, 8); if (x < 46 || x > 53) m.T('cedar', x, 13); }
    m.b('machiya', 8, 6, 5, 4, { door: 2, text: '茶', noren: 'leaf', roof: 'hiwada', id: 'chaya' }).b('hut', 3, 8, 3, 2, { noren: 'blue' }).p('toro', 14, 13);
    for (const x of [1, 6, 11, 15]) m.T('pine', x, 13); m.b('boat', 3, 18, 3, 1, {}, { walk: 1 }).p('rock', 16, 17).p('rock', 20, 9).p('rock', 22, 14);
    m.sign("ruta", 41, 9).r('f', 26, 9, 5, 1).T('sakura', 38, 7).T('sakura', 0, 7).solid(0, 0, 60, 7);
    m.F('leaf cedar', 38, 7, 22, 3).F('leaf cedar', 35, 15, 8, 5).F('leaf leaf2', 0, 7, 19, 1).F('leaf', 23, 7, 2, 2).F('leaf', 0, 13, 60, 3, .5);
    return Object.assign(m, { sea: 1, camY: -56, vista(P) { const h = P.h; P.h = 114; P.rect(0, 0, P.w, 36, 'sky', T5(0)); paintSky(P, 34, 114, 'sky', 16); ridge(P, 114, 26, 'haze', 3, 2); paintFuji(P, 408, 114, 60, 118); ridge(P, 114, 20, 'haze', 8, 1); ridge(P, 114, 13, 'pine', 5, 2); P.h = h; },
      npc: { traveler: [30, 9, 'down'], kanakid: [36, 13, 'up'], fisher: [18, 13, 'right'], doglover: [40, 13, 'up'], kenta: [26, 11, 'right'], flowergirl: [27, 13, 'up'], pilgrim: [48, 13, 'up'] },
      exits: [{ x: [59, 59], y: [10, 12], tx: 15, ty: 42 }, { x: [0, 0], y: [10, 12], tx: 38, ty: 5 }] });
  },
  // Río Kamo al oeste, calles Sanjō y Shijō, Gion, Yasaka, Kiyomizu en la ladera y Fushimi Inari al sur
  kyoto() {
    const m = new MB(40, 57);
    m.r('c', 0, 7, 22, 35).r('~', 6, 0, 5, 57).r('c', 4, 0, 2, 47).r('c', 11, 0, 1, 47).r('c', 11, 5, 29, 2).r('p', 11, 19, 19, 2).r('p', 16, 7, 2, 40).r('c', 0, 5, 6, 2).r('c', 0, 19, 6, 2);
    for (const y of [12, 17, 18, 26, 31, 36, 41]) m.r('p', 12, y, 10, 1); for (const y of [12, 17, 26, 31, 36, 41]) m.r('p', 0, y, 4, 1);
    m.hb('B', 6, 5, 5, 2, 'wood').hb('b', 6, 19, 5, 2, 'copper').r('c', 0, 45, 6, 2).r('p', 11, 45, 23, 2).hb('b', 6, 45, 5, 2, 'stone');
    const H = (x, y, d, n, o = {}) => m.b('machiya', x, y, 4, 4, { door: d, noren: n, ...o });
    H(0, 1, 2, 'red'); H(0, 8, 1, 'blue'); H(0, 13, 2, 'leaf'); H(0, 22, 1, 'red'); H(0, 27, 2, 'blue'); H(0, 32, 1, 'gold'); H(0, 37, 2, 'red');
    H(12, 1, 2, 'blue'); H(18, 1, 1, 'red'); H(23, 1, 2, 'gold'); H(28, 1, 1, 'leaf');
    H(12, 8, 2, 'blue', { text: '宿', id: 'ryokan' }); H(18, 8, 1, 'gold', { id: 'yatsuhashi' }); H(12, 13, 1, 'sakura', { id: 'kimono' }); H(18, 13, 2, 'red', { id: 'familia' });
    H(12, 22, 1, 'red'); H(18, 22, 2, 'blue'); H(12, 27, 2, 'gold'); H(18, 27, 1, 'red'); H(12, 32, 1, 'leaf'); H(12, 37, 2, 'blue');
    // santuario Yasaka y parque Maruyama
    m.r('w', 23, 11, 8, 3).r('p', 26, 14, 2, 5).b('hall', 24, 7, 6, 4, { wall: 22, rh: 34, pod: 4, steps: 26, bell: 1, roof: 'hiwada', kind: 'bark' }).b('gate', 24, 14, 6, 4, { open: [2, 4], two: 1 }).p('toro', 23, 11).p('toro', 30, 11);
    m.r('w', 31, 12, 2, 2).r('~', 34, 14, 3, 2).r(',', 33, 8, 5, 4).r(',', 33, 17, 5, 3).T('sakura', 31, 8).T('sakura', 31, 14).T('sakura', 37, 12).r('p', 30, 19, 3, 2);
    // Sannenzaka, pagoda de Yasaka y Kiyomizu-dera
    m.r('p', 26, 21, 2, 11).r('e', 26, 23, 2, 2).r('e', 26, 28, 2, 2).r('p', 22, 31, 6, 1).r('p', 26, 32, 13, 2).b('pagoda', 22, 24, 4, 7, { n: 5, body: 'wood' }).b('hut', 28, 25, 2, 2, { noren: 'leaf' }).b('kiyomizu', 30, 21, 8, 11).p('toro', 28, 31);
    // Fushimi Inari
    m.r('w', 20, 39, 9, 2).b('hall', 21, 35, 7, 4, { wall: 22, rh: 34, pod: 4, steps: 26, bell: 1, roof: 'hiwada', kind: 'bark' }).b('gate', 21, 41, 7, 4, { open: [3, 4], two: 1, rope: 1, roof: 'hiwada', kind: 'bark' }).r('p', 24, 40, 1, 5).solid(21, 41, 3, 4).solid(25, 41, 3, 4).p('fox', 20, 44).p('fox', 28, 44).p('fox', 22, 39).p('fox', 26, 39);
    m.r('p', 29, 36, 8, 2).r('p', 32, 38, 1, 8); for (let y = 38; y <= 44; y++) m.tori(31, y, 3, 33); m.p('fox', 30, 35).p('fox', 35, 35).p('toro', 29, 38).tori(17, 46, 4, 46, { w: 5, plate: 1 }).open(17, 46).open(20, 46);
    m.r(',', 34, 39, 5, 6).r(',', 19, 32, 3, 3).b('hall', 31, 34, 3, 2, { wall: 14, rh: 18, pod: 3, steps: 14 });
    m.r('c', 11, 47, 29, 10).r('c', 0, 47, 6, 10).b('estacion', 18, 49, 12, 4, { door: 5, text: '京都駅', H: 58, line: 'copper', id: 'metro' }).b('vela', 12, 49, 5, 4).solid(11, 49, 1, 4); mod(m, 31, 49, 9, { H: 48, ramp: 'metal', awn: 'copper' }); mod(m, 0, 50, 5, { H: 44, awn: 'red' }); m.r('a', 11, 55, 29, 2).p('lamp', 20, 54).p('vend', 29, 54);
    m.F('sakura', 11, 7, 1, 1).F('maple maple leaf', 22, 21, 18, 14).F('cedar maple', 28, 34, 12, 16).F('cedar leaf', 18, 32, 4, 13).F('leaf maple', 30, 7, 10, 14).F('leaf cedar', 12, 0, 28, 5).F('leaf', 0, 47, 40, 3).F('leaf maple', 12, 42, 28, 3);
    return Object.assign(m, { npc: { oldlady: [14, 6, 'left'], photo: [22, 20, 'right'], maiko: [16, 14, 'down'], teaman: [27, 27, 'left'], kid3: [30, 46, 'up'], priest: [23, 45, 'down'], guard2: [5, 46, 'up'], aoi: [32, 36, 'down'] }, station: [23, 53],
      exits: [{ x: [39, 39], y: [5, 6], tx: 1, ty: 11 }, { x: [0, 0], y: [45, 46], tx: 6, ty: 1 }] });
  },
  // Midōsuji al oeste; canal de este a oeste con Ebisubashi; calle Dōtonbori al sur y Hōzenji Yokochō
  osaka() {
    const m = new MB(50, 30, 'c'); m.r('~', 38, 12, 12, 3).solid(38, 0, 12, 11); mod(m, 38, 7, 12, { night: 1, H: 58, ramp: 'metal', awn: 'blue', signs: sg(-52, 90, 'blue', 'gold') }); est(m, 39, 16, 10, '大阪駅', { H: 56, line: 'gold' }).solid(49, 16, 1, 4).solid(38, 16, 1, 4); mod(m, 38, 23, 6, { night: 1, H: 54, awn: 'gold' }); mod(m, 44, 23, 6, { night: 1, H: 60, awn: 'red', ramp: 'metal' }); m.solid(38, 29, 12, 1);
    m.r('a', 4, 0, 6, 30).r('~', 0, 12, 38, 3).r('k', 11, 11, 27, 1).r('k', 11, 15, 27, 1).r('p', 11, 20, 27, 2).r('p', 11, 27, 27, 2).r('p', 17, 0, 4, 28);
    m.vb('b', 3, 12, 8, 3, 'stone').r('a', 4, 12, 6, 3).vb('b', 17, 12, 4, 3, 'metal');
    for (let y = 1; y < 30; y += 4) if (y < 10 || y > 15) { m.p('ginkgo', 3, y); if (y !== 21) m.p('ginkgo', 10, y); }
    const M = (x, y, w, o) => m.b('modern', x, y, w, 4, { night: 1, ...o });
    m.solid(0, 0, 3, 12).solid(0, 15, 3, 15); [[0, 1], [0, 6], [0, 17], [0, 22]].forEach(([x, y], i) => M(x, y, 3, { H: 62 + i * 6, ramp: i % 2 ? 'metal' : 'concrete' }));
    M(11, 1, 6, { H: 62, ramp: 'metal', awn: 'blue' }); M(21, 1, 7, { H: 66 }); M(28, 1, 10, { H: 60, ramp: 'metal' });
    M(11, 7, 6, { H: 70, signs: [[6, -64, 12, 34, 'red', 'white', 1], [70, -60, 20, 14, 'gold', 'red']], awn: 'gold' }); M(21, 7, 5, { H: 66, signs: [[8, -60, 60, 14, 'blue']], awn: 'leaf' }); M(26, 7, 5, { H: 64, deco: 'wheel', ramp: 'gold', awn: 'red' }); M(31, 7, 7, { H: 74, signs: [[8, -68, 40, 14, 'verm', 'white'], [92, -68, 12, 34, 'leaf', 'white', 1]], awn: 'blue' });
    M(11, 16, 6, { H: 58, deco: 'runner', signs: [[8, -50, 28, 12, 'red']], awn: 'blue' }); M(21, 16, 5, { H: 70, deco: 'crab', signs: [[10, -32, 60, 12, 'black', 'gold']], ramp: 'plaster', awn: 'red' }); M(26, 16, 5, { H: 66, deco: 'octopus', door: 2, noren: 'red', awn: 'verm', id: 'takoyaki' }); M(31, 16, 7, { H: 68, deco: 'fugu', door: 3, noren: 'gold', signs: [[96, -60, 12, 28, 'red', 'white', 1]], awn: 'gold', id: 'kushikatsu' });
    m.b('machiya', 11, 23, 6, 4, { door: 2, text: '宿', noren: 'blue', id: 'ryokan' }).b('machiya', 21, 23, 6, 4, { door: 2, noren: 'red', id: 'tetsu' }).b('machiya', 27, 23, 4, 4, { door: 1, noren: 'gold', id: 'tienda' }).b('hall', 32, 23, 5, 4, { wall: 20, rh: 28, pod: 3, steps: 22, bell: 1 });
    m.p('toro', 31, 26).p('toro', 37, 26).b('hut', 22, 20, 2, 1, { noren: 'red' }).b('hut', 36, 20, 2, 1, { noren: 'gold' }).sign('dotonbori', 16, 11).p('lamp', 16, 15).p('vend', 11, 21).solid(11, 29, 27, 1);
    m.lights = [[232, 210, 60, '#ff5040'], [336, 230, 46, '#ff6040'], [416, 236, 50, '#ff9040'], [552, 240, 56, '#ffc040'], [220, 150, 40, '#ff4060'], [400, 150, 44, '#4090ff'], [456, 110, 60, '#ffd040'], [560, 140, 60, '#ff6040'], [240, 432, 36, '#80a0ff'], [380, 432, 40, '#ff8040'], [470, 432, 36, '#ffc060'], [368, 330, 30, '#ff8040'], [544, 330, 30, '#ffc040']];
    return Object.assign(m, { npc: { vendor: [24, 21, 'left'], osakagirl: [18, 15, 'up'], merchant: [30, 21, 'down'], comic: [19, 22, 'down'], tourist2: [30, 11, 'down'] }, station: [44, 20], exits: [{ x: [4, 9], y: [0, 0], tx: 1, ty: 45 }, { x: [4, 9], y: [29, 29], tx: 40, ty: 3 }] });
  },
  // Parque de la Paz entre los ríos Honkawa y Motoyasu; puente Aioi en T al norte; la Cúpula en la orilla este
  hiroshima() {
    const m = new MB(42, 36);
    m.r('~', 3, 0, 26, 8).r('~', 3, 8, 4, 28).r('~', 24, 8, 4, 28).r('c', 0, 2, 42, 1).r('t', 0, 3, 42, 1).r('c', 0, 4, 42, 1).hb('b', 3, 2, 26, 3, 'stone').r('t', 3, 3, 26, 1).vb('b', 14, 5, 2, 3, 'stone');
    m.r('c', 12, 8, 6, 19).r('p', 14, 8, 2, 18).r('l', 7, 8, 5, 19).r('l', 18, 8, 6, 19).r('c', 7, 20, 17, 2).r('c', 10, 22, 10, 4).r('c', 7, 30, 17, 1).r('a', 7, 31, 17, 2).r('c', 7, 33, 17, 1);
    m.b('cranes', 14, 10, 2, 2).solid(13, 11).solid(16, 11); m.r('~', 13, 15, 4, 3).p('flameP', 14, 16, 8).solid(13, 15, 4, 3); m.til[16][14] = 'E'; m.b('cenotaph', 13, 19, 4, 1); m.b('museum', 8, 27, 15, 3);
    m.hb('b', 24, 20, 4, 2, 'stone').r('c', 28, 5, 1, 31).r('c', 28, 20, 14, 2).r('c', 34, 5, 2, 31).r('l', 29, 6, 5, 6).b('dome', 29, 7, 5, 4).sign('cupula', 28, 12).r('c', 29, 11, 5, 2).sign('ciudad', 36, 5).sign('grullas', 12, 12);
    m.b('modern', 36, 7, 6, 4, { H: 66, signs: [[8, -60, 40, 13, 'verm']], awn: 'verm', door: 2, id: 'okonomi' }).b('machiya', 37, 13, 5, 4, { door: 2, text: '宿', noren: 'blue', id: 'ryokan' }).b('machiya', 29, 15, 5, 4, { door: 2, noren: 'maple', id: 'recuerdos' }).b('estacion', 36, 23, 6, 4, { door: 3, text: '広島駅', line: 'verm', id: 'metro' }).b('modern', 29, 24, 5, 3, { H: 58, awn: 'gold', ramp: 'plaster' });
    m.r('c', 36, 11, 6, 2).r('c', 36, 17, 6, 1).r('c', 29, 19, 5, 1).r('c', 29, 27, 13, 2).r(',', 29, 30, 5, 5).r(',', 37, 30, 4, 5).b('tram', 31, 3, 5, 1, {}, {}).solid(31, 3, 5, 1);
    m.r('k', 25, 28, 3, 2).b('boat', 24, 31, 4, 1, {}, { walk: 1 }).r('f', 12, 26, 1, 1).r('f', 17, 26, 1, 1).p('lamp', 29, 23).p('lamp', 33, 5);
    for (const [k, x, y] of [['sakura', 8, 9], ['sakura', 8, 17], ['sakura', 21, 9], ['sakura', 21, 14], ['leaf', 8, 13], ['leaf', 18, 12], ['leaf', 21, 17], ['leaf', 7, 23], ['leaf', 21, 23], ['pine', 18, 16], ['sakura', 18, 8]]) m.T(k, x, y);
    m.F('leaf leaf2', 0, 5, 3, 31).F('leaf', 0, 0, 3, 2).F('leaf leaf2', 29, 0, 13, 2).F('leaf', 7, 34, 17, 2).F('leaf', 29, 35, 13, 1).F('sakura leaf', 29, 28, 13, 8);
    return Object.assign(m, { npc: { katagirl: [30, 4, 'up'], conductor: [37, 4, 'left'], cafehiro: [31, 20, 'down'], cranekid: [16, 13, 'left'], guidehiro: [17, 21, 'left'], kenta2: [28, 28, 'up'] }, station: [39, 27], exits: [{ x: [41, 41], y: [2, 4], tx: 6, ty: 28 }, { x: [25, 25], y: [28, 29], tx: 36, ty: 3 }] });
  },
  // Muelle al noreste, calle Omotesandō, Senjōkaku y pagoda en la colina, santuario en la bahía y torii en el mar
  miyajima() {
    const m = new MB(42, 38, '~'), L = y => y < 3 ? 99 : y < 7 ? 29 : y < 10 ? 27 : y < 12 ? 25 : y < 14 ? 23 : y < 26 ? 22 : y < 28 ? 13 : y < 31 ? 10 : 8;
    for (let y = 3; y < 38; y++) m.r('Z', L(y), y, 42 - L(y)).r('.', L(y) + 2, y, 42);
    m.r('k', 35, 0, 3, 3).b('boat', 31, 1, 4, 1, {}, { walk: 1 }).r('p', 35, 3, 3, 9).r('p', 30, 10, 11, 2).r('=', 24, 10, 6, 2).r('=', 23, 12, 2, 14).b('terminal', 30, 3, 5, 3).sign('torii', 24, 9);
    m.b('machiya', 31, 6, 4, 4, { door: 2, noren: 'maple', id: 'momiji' }).b('machiya', 38, 6, 4, 4, { door: 1, text: '宿', noren: 'blue', id: 'ryokan' }).b('hut', 33, 12, 3, 1, { noren: 'red' });
    m.b('torii', 23, 14, 2, 1, { H: 38, ramp: 'stone', w: 4 }, { walk: 1 }).p('toro', 25, 13).p('toro', 25, 16).p('toro', 25, 19);
    m.b('hall', 27, 14, 6, 5, { body: 'wood', fill: 'dark', panel: 'black', wall: 26, rh: 44, steps: 30 }).b('pagoda', 35, 13, 4, 6, { n: 5, roof: 'hiwada', kind: 'bark' }).r('w', 26, 19, 13, 1).r('w', 25, 20, 2, 1);
    // santuario sobre el agua: escenario hacia el gran torii
    m.r('k', 7, 19, 8, 5).r('k', 6, 21, 1, 1).r('k', 15, 21, 8, 2).r('k', 12, 24, 2, 3).b('hall', 15, 16, 6, 5, { wall: 24, rh: 40, pod: 6, steps: 28, roof: 'hiwada', kind: 'bark', over: 12 }).p('toro', 7, 19).p('toro', 7, 23);
    m.bld.push({ t: 'rail', x: 7, y: 18, w: 8, d: 1, o: {}, up: -5 }, { t: 'rail', x: 7, y: 23, w: 5, d: 1, o: {}, front: 1 }, { t: 'rail', x: 14, y: 23, w: 1, d: 1, o: {}, front: 1 }, { t: 'rail', x: 15, y: 22, w: 7, d: 1, o: {}, front: 1 }, { t: 'vrail', x: 12, y: 24, w: 1, d: 2, o: {}, key: 23 }, { t: 'vrail', x: 13, y: 24, w: 1, d: 2, o: { right: 1 }, key: 23 });
    m.b('torii', 1, 24, 4, 1, { H: 74, w: 7, legs: 1, plate: 1 }, { walk: 1 });
    // ladera del Misen y valle de Momijidani
    m.r('=', 12, 26, 3, 5).r('=', 14, 29, 14, 2).r('=', 15, 31, 3, 7).r('=', 26, 20, 2, 9).r('~', 30, 20, 2, 12).hb('B', 29, 25, 4, 2, 'verm').r('=', 28, 25, 1, 2).r('=', 33, 25, 7, 2).sign('misen', 28, 28).r(',', 19, 32, 8, 4).r(',', 33, 27, 6, 4).r(',', 16, 26, 5, 3);
    m.T('maple', 33, 21).T('maple', 36, 22).T('maple', 28, 21).T('maple', 24, 26).T('pine', 24, 21).T('pine', 26, 12).T('pine', 11, 32).T('maple', 38, 28).b('hut', 35, 23, 3, 2, { noren: 'maple' });
    m.F('leaf', 40, 3, 2, 3).F('cedar maple', 31, 19, 11, 3).F('maple cedar', 39, 12, 3, 20).F('cedar leaf maple', 8, 31, 34, 7).F('maple cedar', 28, 27, 14, 5).F('leaf', 25, 12, 14, 2).F('pine', 21, 23, 3, 3);
    return Object.assign(m, { sea: 1, npc: { deer1: [34, 11, 'left'], deer2: [21, 30, 'right'], ferry: [38, 3, 'left'], katabackpacker: [30, 11, 'down'], oyster: [36, 11, 'left'], mikomiya: [17, 22, 'left'], hiker: [34, 26, 'left'], itsuki: [10, 21, 'right'] }, exits: [{ x: [35, 37], y: [0, 0], tx: 27, ty: 28 }, { x: [15, 17], y: [37, 37] }] });
  },
  // ---------- TOKIO ----------
  // Museo Nacional al norte, fuente y avenida, zoo y estanque Shinobazu al oeste, Saigō, Ameyoko y estación al sureste
  ueno() {
    const m = new MB(38, 40);
    m.r('p', 10, 7, 18, 9).r('c', 17, 16, 4, 21).r('c', 21, 30, 17, 7).r('c', 0, 37, 38, 1).r('a', 0, 38, 38, 2);
    m.b('museo', 12, 2, 14, 5, { id: 'museo' }, { door: 6 }).r('~', 17, 10, 4, 3).p('spray', 18, 11, 8).solid(17, 10, 4, 3).r('f', 12, 9, 3, 2).r('f', 23, 9, 3, 2).r('f', 12, 13, 3, 2).r('f', 23, 13, 3, 2);
    m.b('modern', 30, 7, 6, 4, { H: 48, ramp: 'brick', awn: 'copper', door: 2, noren: 'leaf', id: 'ciencia' }).r('c', 28, 11, 8, 2).b('zoo', 1, 9, 8, 3, { door: 3, id: 'zoo' }).r('c', 1, 12, 9, 2);
    m.b('machiya', 3, 15, 4, 4, { door: 2, text: '宿', noren: 'blue', id: 'ryokan' }).r('c', 2, 19, 15, 1).r('c', 8, 14, 2, 5);
    m.r('~', 1, 22, 13, 14).r('c', 14, 20, 3, 17).r('p', 3, 30, 7, 3).b('hall', 3, 26, 7, 4, { wall: 26, rh: 34, pod: 4, steps: 26, roof: 'copper', id: 'bentendo' }, { door: 3 }).hb('b', 10, 31, 4, 2, 'verm').b('bote', 10, 24, 2, 1, {}, { walk: 1 }).b('bote', 4, 34, 2, 1, {}, { walk: 1 });
    m.r(',', 21, 18, 7, 3).r(',', 30, 13, 5, 6).r('p', 21, 23, 7, 6).b('saigo', 24, 24, 2, 2).sign('parque', 21, 16).p('lamp', 16, 21).p('lamp', 21, 22).p('lamp', 16, 29).p('vend', 21, 29);
    m.b('estacion', 29, 26, 8, 4, { door: 3, text: '上野駅', id: 'metro' }).b('arco', 30, 31, 5, 1, { text: 'アメ横', H: 58 }, { walk: 1 }).solid(30, 31).solid(34, 31).r('p', 31, 31, 3, 6).b('nakamise', 28, 32, 3, 5, { side: 1 }).b('nakamise', 34, 32, 3, 5, { side: -1 });
    for (const [k, x, y] of [['sakura', 10, 17], ['sakura', 13, 17], ['sakura', 22, 16], ['sakura', 25, 16], ['leaf2', 28, 13], ['sakura', 12, 7], ['sakura', 24, 7]]) if (y !== 7) m.T(k, x, y);
    m.F('leaf cedar', 0, 0, 38, 7).F('leaf leaf2', 0, 7, 11, 13).F('leaf leaf2', 28, 7, 10, 19).F('sakura leaf', 21, 16, 9, 7).F('leaf', 10, 16, 7, 4).F('leaf', 28, 19, 10, 7).F('leaf', 0, 20, 14, 2).F('leaf', 0, 36, 14, 1);
    return Object.assign(m, { npc: { mai: [16, 11, 'right'], mama: [15, 25, 'left'], pintor: [15, 33, 'left'], ameya: [32, 34, 'down'], jubilado: [23, 27, 'up'], hanami: [18, 19, 'down'] }, exits: [{ to: 'akihabara', x: [17, 20], y: [39, 39], tx: 18, ty: 2 }, { to: 'asakusa', x: [37, 37], y: [37, 39], tx: 2, ty: 38 }], station: [32, 30], arrive: [32, 30] });
  },
  // Avenida Chūō-dōri de norte a sur, vía elevada con la estación al este y santuario Kanda Myōjin al noroeste
  akihabara() {
    const m = new MB(36, 39, 'c');
    m.r('a', 14, 0, 8, 39).r('x', 14, 19, 8, 2).r('x', 14, 32, 8, 2).r('.', 0, 0, 12, 12).r('p', 3, 7, 6, 5).r('p', 9, 9, 4, 2);
    m.b('hall', 1, 2, 10, 5, { wall: 28, rh: 40, pod: 6, steps: 34, roof: 'copper', bell: 1 }).p('toro', 3, 8).p('toro', 8, 8).tori(4, 11, 4, 46, { ramp: 'verm' });
    const M = (x, y, w, o) => m.b('modern', x, y, w, 4, o);
    M(23, 1, 6, { H: 58, awn: 'blue', signs: [[8, -52, 50, 12, 'blue']] }); M(29, 1, 7, { H: 56, awn: 'gold', ramp: 'plaster' }); M(23, 7, 13, { H: 40, awn: 'leaf', ramp: 'brick' });
    m.b('viaducto', 0, 13, 36, 2, { gaps: [[13, 23]], train: 3, cars: 2, line: 'gold' }); for (let y = 13; y < 15; y++) for (let x = 13; x < 23; x++) if (x !== 13 && x !== 22) m.open(x, y);
    m.b('estacion', 24, 15, 9, 4, { door: 4, line: 'gold', text: '秋葉原駅', id: 'metro' }).solid(33, 15, 3, 4);
    M(0, 16, 6, { H: 76, ramp: 'metal', awn: 'red', signs: [[8, -70, 60, 16, 'red', 'gold'], [8, -50, 12, 18, 'gold', 'red', 1]], door: 3, noren: 'gold', id: 'radio' }); M(6, 16, 7, { H: 88, awn: 'blue', signs: [[8, -82, 78, 16, 'blue'], [92, -62, 13, 32, 'verm', 'white', 1]], door: 3, noren: 'blue', id: 'electro' });
    M(0, 22, 5, { H: 66, ramp: 'plaster', awn: 'sakura', signs: [[8, -60, 40, 13, 'sakura', 'red']] }); M(5, 22, 8, { H: 92, ramp: 'metal', awn: 'gold', signs: [[8, -86, 96, 18, 'verm', 'gold'], [8, -62, 14, 28, 'leaf', 'white', 1], [104, -62, 14, 28, 'blue', 'white', 1]], door: 3, noren: 'verm', id: 'arcade' });
    M(23, 22, 7, { H: 94, awn: 'sakura', ramp: 'plaster', signs: [[8, -88, 86, 18, 'sakura', 'blue'], [92, -64, 13, 30, 'red', 'white', 1]], door: 3, noren: 'sakura', id: 'manga' }); M(30, 22, 6, { H: 70, ramp: 'metal', awn: 'leaf', signs: [[8, -64, 48, 14, 'leaf']] });
    M(0, 28, 6, { H: 70, awn: 'gold', signs: [[8, -64, 40, 14, 'gold', 'red']] }); m.b('machiya', 7, 28, 5, 4, { door: 2, text: '宿', noren: 'blue', id: 'ryokan' }).solid(6, 28, 7, 4); m.door('ryokan', 9, 31); M(23, 28, 6, { H: 84, ramp: 'metal', awn: 'blue', signs: [[8, -78, 74, 16, 'blue', 'gold']] }); M(29, 28, 7, { H: 64, awn: 'red' });
    M(0, 35, 7, { H: 58, awn: 'leaf' }); M(7, 35, 6, { H: 72, ramp: 'metal', awn: 'red', signs: [[8, -66, 12, 34, 'red', 'white', 1]] }); M(23, 35, 7, { H: 66, awn: 'gold' }); M(30, 35, 6, { H: 74, ramp: 'plaster', awn: 'blue' });
    for (const y of [8, 16, 23, 28, 36]) m.p('ginkgo', 13, y).p('ginkgo', 22, y); m.sign('denki', 13, 21).p('vend', 13, 26).p('vend', 22, 26).p('lamp', 13, 31).p('lamp', 22, 31);
    m.F('cedar leaf', 0, 0, 12, 13);
    return Object.assign(m, { npc: { gamer: [10, 26, 'down'], hakase: [27, 26, 'down'], mikokanda: [6, 8, 'down'], otaku: [18, 24, 'left'], tecnico: [4, 21, 'down'] }, exits: [{ to: 'ueno', x: [14, 21], y: [0, 0], tx: 18, ty: 37 }, { to: 'tokio', x: [14, 21], y: [38, 38], tx: 17, ty: 2 }], station: [28, 19], arrive: [28, 19] });
  },
  // El gran cruce en el centro, con pasos en las cuatro calles y en diagonal; Hachikō y la estación al sureste
  shibuya() {
    const m = new MB(38, 38, 'c');
    m.r('a', 0, 17, 38, 5).r('a', 15, 0, 6, 38).r('x', 15, 14, 6, 2).r('x', 15, 23, 6, 2).r('y', 12, 17, 2, 5).r('y', 22, 17, 2, 5); for (let i = 0; i < 5; i++) m.r('x', 15 + i, 17 + i, 1, 1).r('x', 20 - i, 17 + i, 1, 1);
    const M = (x, y, w, o) => m.b('modern', x, y, w, 4, o);
    m.b('cilindro', 4, 9, 9, 5, { H: 104, door: 3, id: 'moda' }); M(0, 10, 4, { H: 70, awn: 'blue', ramp: 'plaster' }); m.b('pantalla', 22, 9, 8, 5, { H: 108, door: 3, id: 'estudio' }); M(30, 10, 8, { H: 80, ramp: 'metal', awn: 'gold', signs: [[8, -74, 70, 14, 'gold', 'red'], [100, -74, 14, 40, 'blue', 'white', 1]] });
    M(0, 1, 7, { H: 56, awn: 'red' }); M(7, 1, 7, { H: 58, awn: 'sakura', signs: [[8, -52, 60, 12, 'verm']], ramp: 'metal' }); M(22, 1, 7, { H: 58, awn: 'verm', ramp: 'plaster', signs: [[8, -52, 70, 13, 'black', 'gold']], door: 3, noren: 'verm', id: 'disco' }); M(29, 1, 9, { H: 54, awn: 'blue' });
    m.r('p', 22, 23, 16, 15).b('estacion', 26, 24, 12, 4, { door: 5, text: '渋谷駅', H: 56, id: 'metro' }).b('hachiko', 24, 31, 2, 1).r('l', 28, 32, 4, 3).T('sakura', 28, 32).T('leaf', 30, 33).T('leaf', 35, 31).T('sakura', 35, 34).p('lamp', 22, 29).p('lamp', 33, 32).p('vend', 25, 27);
    M(0, 25, 7, { H: 62, awn: 'leaf', ramp: 'brick', signs: [[8, -56, 40, 12, 'leaf']] }); M(7, 25, 7, { H: 72, awn: 'gold', ramp: 'metal', signs: [[90, -66, 13, 32, 'verm', 'white', 1]] }); M(0, 32, 7, { H: 66, awn: 'blue', ramp: 'plaster', door: 3, noren: 'blue', text: '宿', id: 'ryokan' }); M(7, 32, 7, { H: 58, awn: 'red' });
    m.sign('cruce', 22, 16).p('lamp', 14, 16).p('lamp', 14, 22).p('ginkgo', 14, 7).p('ginkgo', 21, 7).p('ginkgo', 14, 29).p('ginkgo', 21, 30).p('ginkgo', 14, 35).p('ginkgo', 21, 35);
    return Object.assign(m, { npc: { yumi: [23, 32, 'right'], ken: [27, 6, 'down'], cafe: [3, 30, 'down'], cliente: [10, 30, 'left'], estilista: [9, 15, 'down'], policia: [22, 22, 'left'] }, exits: [{ to: 'shiba', x: [37, 37], y: [17, 21], tx: 2, ty: 20 }, { to: 'harajuku', x: [15, 20], y: [0, 0], tx: 22, ty: 37 }, { to: 'gotokuji', x: [0, 0], y: [17, 21], tx: 37, ty: 15 }], station: [31, 28], arrive: [31, 28] });
  },
  // Rascacielos y sede del Gobierno al oeste, la estación en el centro, Kabukichō y el jardín Gyoen al sur
  shinjuku() {
    const m = new MB(42, 40, 'c');
    m.r('.', 0, 0, 14, 15).r('a', 0, 18, 42, 4).r('a', 20, 0, 4, 18).r('y', 16, 18, 2, 4).r('y', 34, 18, 2, 4).r('x', 20, 16, 4, 2);
    const M = (x, y, w, o) => m.b('modern', x, y, w, 4, { night: 1, ...o });
    m.b('tocho', 2, 10, 8, 5, { night: 1, door: 3, id: 'tocho' }); m.r('c', 10, 0, 10, 16); M(11, 11, 4, { H: 128, ramp: 'metal', awn: 'blue' }); M(15, 11, 5, { H: 104, awn: 'gold', signs: [[8, -98, 50, 14, 'gold', 'red']], door: 2, noren: 'leaf', id: 'oficina' }); m.solid(10, 0, 10, 11).solid(10, 11, 1, 4);
    M(11, 1, 9, { H: 40 }); m.b('viaducto', 24, 7, 18, 2, { train: 1, cars: 3, line: 'leaf' }).solid(24, 0, 18, 11); M(24, 1, 9, { H: 58, ramp: 'metal' }); M(33, 1, 9, { H: 64 });
    m.b('estacion', 25, 11, 14, 4, { door: 6, text: '新宿駅', H: 54, id: 'metro' }).solid(24, 11, 1, 4).solid(39, 11, 3, 4).p('pole', 40, 14).p('lamp', 24, 15).p('lamp', 19, 15);
    m.r('p', 13, 23, 6, 17).b('arco', 13, 23, 6, 1, { text: '歌舞伎町', H: 60 }, { walk: 1 }).solid(13, 23).solid(18, 23);
    M(0, 24, 6, { H: 60, awn: 'blue', signs: [[8, -54, 60, 12, 'blue', 'gold']] }); M(6, 24, 7, { H: 74, ramp: 'metal', awn: 'sakura', signs: [[8, -68, 80, 15, 'sakura', 'white'], [92, -68, 13, 38, 'red', 'gold', 1]] }); m.b('machiya', 20, 24, 5, 4, { door: 2, noren: 'red', id: 'ramen' }).solid(19, 24, 1, 4).solid(25, 24, 1, 4).p('toro', 19, 28);
    M(0, 31, 6, { H: 66, ramp: 'plaster', awn: 'verm', signs: [[8, -60, 12, 30, 'verm', 'gold', 1]] }); M(6, 31, 7, { H: 78, awn: 'blue', ramp: 'metal', door: 3, noren: 'blue', text: '宿', signs: [[8, -72, 70, 15, 'black', 'gold']], id: 'ryokan' }); M(19, 31, 7, { H: 70, awn: 'red', signs: [[8, -64, 80, 14, 'red'], [94, -48, 12, 16, 'leaf', 'white', 1]] });
    m.solid(0, 38, 13, 2).b('hut', 1, 38, 3, 1, { noren: 'red' }).b('hut', 5, 38, 3, 1, { noren: 'gold' }).b('hut', 9, 38, 3, 1, { noren: 'verm' }).b('hut', 20, 38, 3, 1, { noren: 'gold' }).r('p', 0, 36, 28, 2);
    // jardín Shinjuku Gyoen
    m.r('l', 28, 24, 14, 16).r('w', 28, 26, 3, 12).r('w', 28, 26, 13, 2).r('w', 26, 28, 3, 2).r('~', 32, 30, 7, 4).r(',', 31, 35, 9, 3).p('toro', 31, 29).p('rock', 38, 34).T('pine', 39, 29).T('sakura', 30, 23).T('maple', 39, 32).T('sakura', 34, 28);
    m.sign('shinjuku', 19, 22).p('vend', 12, 22).p('ginkgo', 26, 16).p('ginkgo', 32, 16).p('ginkgo', 38, 16).p('ginkgo', 6, 16).p('ginkgo', 12, 16);
    m.F('leaf cedar', 0, 0, 10, 15).F('leaf pine', 28, 38, 14, 2).F('leaf', 28, 24, 14, 2).F('leaf', 40, 24, 2, 16);
    m.lights = [[256, 380, 70, '#ff4050'], [60, 420, 60, '#5080ff'], [150, 420, 60, '#ff70b0'], [360, 440, 46, '#ff8040'], [150, 530, 56, '#60a0ff'], [50, 520, 50, '#ff6040'], [360, 530, 56, '#ff5040'], [40, 600, 34, '#ff7040'], [104, 600, 34, '#ffc050'], [168, 600, 34, '#ff7040'], [344, 600, 34, '#ffc050'], [512, 220, 90, '#fff0c0'], [280, 215, 50, '#ffe0a0'], [96, 215, 60, '#ffe8b0'], [392, 210, 36, '#ffe090'], [312, 210, 36, '#ffe090'], [312, 455, 30, '#ffc060']];
    return Object.assign(m, { npc: { turista: [37, 16, 'left'], ekiin: [29, 15, 'down'], oficinista: [14, 16, 'down'], companera: [16, 34, 'left'], fotografo: [8, 16, 'left'], jardinera: [30, 31, 'right'] }, exits: [{ to: 'harajuku', x: [13, 18], y: [39, 39], tx: 22, ty: 2 }, { to: 'kichijoji', x: [0, 0], y: [18, 21], tx: 39, ty: 13 }], station: [31, 15], arrive: [31, 15] });
  },
};
Object.assign(LAYOUT, PLANOS);
for (const id in LAYOUT) {
  const l = LAYOUT[id](), m = MAPS[id], pickD = (o, src) => Object.fromEntries(Object.entries(o).map(([k, n]) => [k, src[n]]));
  Object.assign(m, { tiles: l.til.map(r => r.join('')), gnd: l.gnd, trees: l.trees, props: l.props, bld: l.bld, sea: l.sea, vista: l.vista, camY: l.camY || 0, lights: l.lights, station: l.station, doors: pickD(l.doors, m.doors), signs: pickD(l.signs, m.signs) });
  m.npcs.forEach(n => { const p = l.npc[n.id]; if (p) [n.x, n.y, n.dir] = p; });
  m.exits = l.exits.map((e, i) => ({ ...m.exits[i], ...e }));
  m.arrive = l.arrive || l.station; m.snow = l.snow;
}
// cronistas de la historia principal, junto al monumento de cada lugar
const CHRON_AT = { asakusa: [13, 10], ueno: [16, 8], tokio: [15, 15], kamakura: [16, 12], sendai: [10, 10], sapporo: [25, 9], kyoto: [26, 20], nara: [23, 10], osakajo: [21, 12], hiroshima: [19, 20], fukuoka: [36, 14], naha: [33, 10],
  aomori: [20, 32], hiraizumi: [23, 10], koyasan: [30, 23], izumo: [33, 11], kumamoto: [16, 13], yakushima: [27, 12] };
HISTORIA.forEach(h => { const [x, y] = CHRON_AT[h.map]; MAPS[h.map].npcs.push({ id: h.giver, name: h.who, look: h.look, x, y, dir: 'down', lines: [] }); });
