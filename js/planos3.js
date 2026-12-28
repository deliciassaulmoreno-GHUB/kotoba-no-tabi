'use strict';
// ============================================================
//  PLANOS de js/japon3.js (norte arriba, basados en los sitios reales)
// ============================================================
Object.assign(PLANOS, {
  // Cuesta de cedros hasta Chūson-ji al norte; jardín de Mōtsū-ji al suroeste
  hiraizumi() {
    const m = new MB(42, 44);
    m.r('w', 12, 9, 18, 4).b('hall', 17, 4, 8, 5, { wall: 24, rh: 34, pod: 6, steps: 28, body: 'gold', panel: 'gold', fill: 'gold', roof: 'copper', id: 'maestro' }, { door: 4 }).b('hall', 6, 6, 5, 4, { wall: 20, rh: 26, pod: 4, steps: 20, body: 'wood' }).r('w', 6, 10, 7, 2).p('estela', 28, 9).p('toro', 14, 9).p('toro', 26, 9);
    m.r('w', 19, 13, 4, 13).r(',', 9, 14, 8, 5).r(',', 26, 14, 8, 6).r('w', 17, 16, 2, 1).r('w', 23, 17, 3, 1).r('w', 13, 21, 6, 2).b('hut', 10, 20, 4, 2, { noren: 'leaf' }).r('w', 9, 22, 6, 1);
    m.r('c', 0, 26, 42, 3).r('.', 0, 29, 22, 15).r('Z', 2, 31, 17, 11).r('~', 4, 32, 12, 8).p('rock', 13, 34).p('rock', 12, 33).p('rock', 6, 38).p('loto', 6, 33).p('loto', 8, 35).p('loto', 5, 35).p('loto', 11, 38).b('bote', 9, 37, 2, 1, {}, { walk: 1 }).r('.', 1, 41, 20, 3).r('w', 17, 29, 3, 13);
    m.r('c', 22, 29, 20, 15); inn(m, 23, 30); casa(m, 29, 30, 'red', 'wanko'); casa(m, 35, 30, 'gold').solid(28, 30, 1, 4).solid(34, 30, 1, 4).solid(40, 30, 2, 4); est(m, 26, 37, 10, '平泉駅', { line: 'leaf' }).solid(22, 37, 2, 4).solid(38, 37, 4, 4); m.sign('cartel', 24, 28).p('vend', 38, 36).p('lamp', 18, 27).p('lamp', 33, 28);
    for (let y = 13; y < 25; y += 2) m.T('cedar', 17, y === 15 ? 14 : y).T('cedar', 23, y); m.open(17, 16).open(18, 16).open(17, 22).open(18, 22).open(23, 17).open(24, 17).F('cedar maple pine', 0, 0, 42, 26).F('maple pine', 0, 29, 22, 15);
    return fin(m, 31, 41, { jardinerahz: [17, 33, 'left'], poetahz: [27, 10, 'right'], ninohz: [20, 11, 'up'], guiahz: [16, 10, 'down'], remerohz: [17, 38, 'left'] });
  },
  // Bahía, puerto y estación al norte; yacimiento de Sannai-Maruyama y manzanos al sur
  aomori() {
    const m = new MB(46, 43, 'c');
    m.r('~', 0, 0, 46, 7).r('k', 0, 7, 46, 2).b('transat', 3, 4, 11, 2, {}, { walk: 1 }).b('boat', 36, 4, 4, 1, {}, { walk: 1 }); m.b('aspam', 22, 9, 7, 4).b('nebuta', 32, 11, 6, 2).r('p', 30, 9, 12, 6).p('lamp', 18, 9).p('lamp', 30, 9).p('lamp', 41, 9);
    est(m, 5, 11, 10, '青森駅', { line: 'leaf' }).solid(0, 11, 5, 4).solid(15, 11, 2, 4); m.r('a', 0, 16, 46, 3).r('x', 19, 16, 3, 3).r('x', 37, 16, 3, 3); inn(m, 2, 20); mod(m, 8, 20, 7, { H: 54, awn: 'red' }); mod(m, 26, 20, 7, { H: 48, awn: 'blue', ramp: 'plaster' }); casa(m, 34, 20, 'red', 'manzanas'); mod(m, 39, 20, 7, { H: 58, awn: 'leaf' }).solid(0, 20, 2, 4).solid(7, 20, 1, 4).solid(15, 20, 2, 4).solid(33, 20, 1, 4).solid(24, 20, 2, 4);
    m.r('.', 0, 25, 46, 18).r('=', 19, 24, 3, 17).r('=', 4, 34, 30, 3).r('l', 2, 26, 16, 8); m.b('tateana', 3, 29, 9, 4, { door: 4, id: 'maestro' }).r('=', 3, 33, 13, 2).b('jomon', 13, 29, 4, 3); m.b('tateana', 23, 28, 4, 3, { door: 1 }).b('tateana', 28, 30, 4, 3, { door: 2 }).r('=', 22, 31, 12, 3).b('tateana', 5, 38, 4, 3, { door: 2 }).r('=', 4, 41, 16, 1).r(',', 23, 38, 10, 4).r(',', 11, 37, 7, 3);
    for (const [x, y] of [[36, 27], [39, 27], [42, 27], [37, 31], [40, 31], [43, 31], [36, 35], [39, 35], [42, 35], [37, 39], [40, 39]]) m.p('manzano', x, y);
    m.sign('cartel', 17, 15).p('vend', 23, 24).p('ginkgo', 3, 15).p('ginkgo', 24, 15).p('ginkgo', 33, 15).F('leaf pine', 0, 25, 3, 18).F('leaf', 0, 41, 46, 2);
    return fin(m, 10, 15, { nebutera: [31, 13, 'right'], haneto: [35, 14, 'down'], maquinistaam: [15, 8, 'left'], ceramista: [24, 32, 'down'], ninojomon: [17, 38, 'left'] }, [], { sea: 1 });
  },
  // Danjō Garan al oeste, calle de templos en el centro y bosque de Okunoin al este
  koyasan() {
    const m = new MB(50, 40);
    m.r('w', 2, 11, 17, 8).b('daito', 5, 6, 7, 6, {}).b('hall', 13, 7, 6, 4, { wall: 22, rh: 30, pod: 4, steps: 22, body: 'wood', roof: 'hiwada', kind: 'bark' }).p('toro', 4, 13).p('toro', 13, 13).b('gate', 4, 19, 6, 3, { open: [2, 4], two: 1 }).r('w', 10, 19, 5, 3);
    m.r('c', 0, 22, 32, 4); inn(m, 20, 17); casa(m, 26, 17, 'leaf', 'tofu').solid(25, 17, 1, 4).r('c', 19, 21, 13, 1); m.r('w', 6, 19, 2, 3).r('w', 5, 27, 3, 3).b('porton', 3, 27, 7, 3, { open: [2, 5], roof: 'hiwada' }).r('w', 3, 30, 8, 5).b('hall', 2, 31, 9, 4, { wall: 20, rh: 26, pod: 3, steps: 20, body: 'wood', roof: 'hiwada', kind: 'bark' }).r('w', 1, 35, 11, 2).r('w', 11, 26, 2, 11).r('w', 5, 26, 3, 1);
    est(m, 15, 28, 10, '高野山駅', { line: 'red' }).r('c', 13, 26, 14, 2).r('c', 14, 32, 13, 2).solid(13, 28, 1, 4).solid(26, 28, 1, 4).r('c', 14, 28, 1, 4).r('c', 25, 28, 1, 4);
    // bosque: camino entre tumbas, puente y pabellón de las lámparas
    m.r('w', 32, 23, 5, 2).r('w', 35, 12, 3, 13).r('w', 35, 12, 9, 2).r('~', 30, 9, 20, 2).vb('b', 41, 8, 3, 4, 'stone').r('w', 38, 6, 9, 2).b('hall', 37, 1, 10, 5, { wall: 24, rh: 32, pod: 4, steps: 28, body: 'dark', roof: 'copper', id: 'maestro' }, { door: 5 });
    for (const [x, y] of [[34, 14], [34, 16], [34, 18], [34, 20], [38, 15], [38, 17], [38, 19], [38, 21], [40, 14], [42, 14], [44, 12], [39, 11], [45, 11]]) m.p('gorin', x, y); m.p('toro', 34, 22).p('toro', 38, 23).p('jizo', 46, 7).p('jizo', 47, 7).r(',', 40, 17, 6, 5).r('w', 38, 18, 2, 1); m.til[18][38] = 'w';
    m.r(',', 26, 29, 7, 5).r('c', 25, 32, 2, 1).r(',', 1, 37, 8, 2); m.sign('cartel', 17, 21).p('vend', 14, 27).p('lamp', 9, 25).p('lamp', 30, 22);
    m.T('cedar', 32, 12).T('cedar', 32, 16).T('cedar', 40, 23).F('cedar', 0, 0, 50, 22).F('cedar cedar pine', 0, 26, 50, 14).F('cedar', 32, 22, 18, 5);
    return fin(m, 20, 32, { novicio: [12, 14, 'left'], alojada: [24, 22, 'down'], calgrafa: [10, 35, 'up'], guiaoku: [40, 12, 'down'], peregrinakoya: [28, 24, 'right'] });
  },
  // Santuario y su avenida de pinos en el centro, playa de Inasa al oeste
  izumo() {
    const m = new MB(46, 44);
    m.r('~', 0, 0, 9, 44).r('Z', 9, 0, 5, 44).b('benten', 5, 18, 4, 2, {}, { walk: 1 }).p('rock', 9, 27);
    m.r('w', 21, 9, 18, 6).b('hall', 25, 4, 10, 5, { wall: 28, rh: 44, pod: 7, steps: 32, body: 'wood', panel: 'wood', roof: 'hiwada', kind: 'bark', chigi: 1, id: 'maestro' }, { door: 5 }).b('kagura', 16, 13, 8, 4).r('w', 15, 17, 10, 2).p('toro', 23, 10).p('toro', 37, 10);
    m.r('w', 28, 15, 4, 14).tori(27, 16, 6, 54, { ramp: 'stone' }).tori(27, 27, 6, 64, { ramp: 'wood', w: 5 }).r('w', 24, 18, 4, 2).r('w', 14, 18, 3, 2).r('Z', 13, 17, 2, 4); for (let y = 19; y < 27; y += 2) { if (y !== 21) m.T('pine', 25, Math.min(25, y + 1)); m.T('pine', 33, y); }
    m.r('~', 35, 18, 7, 4).p('loto', 37, 19).p('koi', 39, 20, 0).r(',', 36, 12, 6, 4).r(',', 16, 21, 8, 5).r('w', 24, 22, 4, 1);
    m.r('c', 14, 29, 32, 3).r('a', 14, 36, 32, 2).r('c', 14, 38, 32, 6).r('c', 28, 32, 4, 4).r('x', 28, 36, 4, 2); casa(m, 15, 32, 'red', 'zenzai'); inn(m, 21, 32).solid(20, 32, 1, 4).solid(26, 32, 2, 4); casa(m, 32, 32, 'gold'); casa(m, 38, 32, 'leaf').solid(37, 32, 1, 4).solid(43, 32, 3, 4); est(m, 18, 39, 10, '出雲市駅', { line: 'red' }).solid(14, 39, 4, 4).solid(28, 39, 18, 4).r('c', 14, 43, 32, 1);
    m.r('c', 14, 38, 32, 1); m.sign('cartel', 27, 31).p('vend', 33, 38).p('lamp', 26, 30).p('lamp', 34, 30).F('pine cedar', 14, 0, 32, 29);
    m.r('Z', 12, 29, 2, 3);
    return Object.assign(fin(m, 23, 43, { mikoiz: [29, 11, 'down'], enamorado: [31, 17, 'left'], cuentista: [30, 30, 'down'], pescadoriz: [11, 20, 'left'], tejedora: [20, 18, 'up'] }, [], { sea: 1 }), {});
  },
  // Castillo en obras al norte, tranvía en el centro y jardín de Suizenji al sureste
  kumamoto() {
    const m = new MB(46, 43, 'c');
    m.r('.', 0, 0, 46, 18).r('w', 9, 12, 25, 4).b('castillo', 14, 6, 11, 6, { n: 4, body: 'dark', skirt: 1, roof: 'kawara', door: 5, id: 'maestro' }).b('castillo', 26, 8, 6, 4, { n: 2, body: 'dark', skirt: 1, roof: 'kawara' }).b('yagura', 3, 9, 6, 4).b('grua', 36, 10, 3, 2).p('rock', 34, 13).p('rock', 35, 14).p('rock', 37, 14).p('rock', 39, 13).r('w', 32, 12, 2, 6).r('e', 18, 16, 4, 3).r(',', 2, 14, 6, 4).r(',', 36, 15, 8, 3);
    m.r('w', 9, 16, 25, 2).F('leaf pine', 0, 0, 46, 18); m.r('~', 0, 19, 46, 2).vb('b', 18, 18, 4, 4, 'stone');
    m.r('a', 0, 23, 46, 1).r('t', 0, 24, 46, 1).r('a', 0, 25, 46, 1).b('tram', 28, 24, 5, 1).solid(28, 24, 5, 1).r('k', 24, 22, 11, 1); mod(m, 0, 27, 6, { H: 60, awn: 'gold' }); inn(m, 7, 27); casa(m, 13, 27, 'red', 'renkon').solid(6, 27, 1, 4).solid(12, 27, 1, 4).solid(18, 27, 1, 4); mod(m, 0, 33, 7, { H: 56, ramp: 'metal', awn: 'blue' }); mod(m, 8, 33, 7, { H: 50, awn: 'leaf', ramp: 'brick' }).solid(7, 33, 1, 4); est(m, 4, 38, 10, '熊本駅', { line: 'red' }).solid(0, 38, 4, 4).solid(14, 38, 3, 4);
    m.r('.', 22, 27, 24, 16).r('w', 23, 28, 3, 13).r('w', 23, 40, 20, 2).r('w', 23, 28, 20, 2).r('w', 41, 28, 3, 14).r('~', 27, 33, 13, 6).b('fujimini', 33, 30, 6, 3).p('rock', 29, 35).p('rock', 37, 37).p('koi', 32, 36, 0).p('koi', 35, 35, 0).p('toro', 27, 31).b('hall', 28, 31, 4, 2, { wall: 16, rh: 18, pod: 3, steps: 12, body: 'wood', roof: 'hiwada', kind: 'bark' }).r(',', 44, 30, 2, 9).F('pine leaf', 22, 27, 24, 16);
    m.r('c', 19, 26, 27, 1).r('c', 19, 26, 3, 17).r('w', 22, 34, 1, 2); for (let y = 34; y < 36; y++) m.til[y][22] = 'w'; m.sign('cartel', 17, 22).p('vend', 19, 37).p('lamp', 20, 30).p('lamp', 9, 22).p('lamp', 40, 22);
    return fin(m, 9, 42, { canterokm: [33, 13, 'right'], guiakm: [22, 14, 'down'], ninakm: [32, 40, 'up'], conductorakm: [27, 22, 'down'], donantekm: [16, 32, 'up'] });
  },
  // Montaña y gran cedro al norte, cascada y ríos, playa de las tortugas al oeste y puerto al sur
  yakushima() {
    const m = new MB(44, 46);
    m.r('~', 0, 18, 7, 28).r('Z', 7, 20, 4, 18).r('=', 8, 18, 4, 3); for (const [x, y] of [[8, 24], [9, 29], [8, 33]]) m.p('tortuga', x, y);
    m.r('k', 15, 11, 14, 3).b('granced', 18, 6, 6, 4).b('hut', 26, 8, 4, 2, { noren: 'leaf' }); casa(m, 10, 8, 'leaf', 'maestro').r('k', 10, 12, 6, 2);
    m.r('~', 33, 4, 3, 24).b('cascada', 32, 2, 5, 2).r('~', 30, 27, 6, 3).r('~', 30, 30, 3, 16).hb('B', 32, 18, 5, 3, 'wood').hb('B', 29, 34, 5, 3, 'wood');
    m.r('k', 21, 14, 3, 6).r('=', 12, 18, 20, 3).r('=', 37, 18, 4, 3).r('=', 38, 12, 3, 22).r('=', 33, 34, 8, 3).r(',', 13, 14, 6, 4).r(',', 25, 14, 6, 4).r(',', 37, 6, 6, 5).r('=', 38, 11, 3, 2).p('mono', 30, 13).p('ciervo', 37, 16).p('mono', 24, 22).p('ciervo', 17, 22).p('estela', 24, 10);
    m.r('=', 17, 24, 8, 1).r('=', 20, 21, 3, 10).r(',', 12, 22, 5, 5).r(',', 25, 23, 4, 5).r('=', 11, 29, 19, 3).r('c', 11, 32, 19, 9).r('=', 9, 29, 3, 3); inn(m, 12, 32); casa(m, 24, 32, 'blue', 'tobiuo').solid(17, 32, 1, 4).solid(29, 32, 1, 4); est(m, 13, 37, 9, '屋久島', { line: 'leaf' }).solid(11, 37, 2, 4).b('hut', 24, 38, 4, 2, { noren: 'gold' }); m.r('c', 11, 41, 19, 1).r('k', 11, 42, 19, 2).r('~', 7, 44, 37, 2).b('boat', 23, 44, 4, 1, {}, { walk: 1 }).b('transat', 9, 45, 11, 1, {}, { walk: 1 }).r('k', 28, 32, 1, 4);
    m.r('c', 18, 32, 6, 4); m.sign('cartel', 22, 36).p('vend', 19, 32).p('lamp', 12, 41).p('lamp', 28, 41).T('palma', 7, 38).F('cedar cedar leaf', 0, 0, 44, 46);
    return fin(m, 17, 41, { monologa: [28, 13, 'right'], senderista: [21, 16, 'down'], tortuguera: [10, 26, 'left'], ancianoyk: [26, 41, 'down'], fotomusgo: [39, 14, 'left'] }, [], { sea: 1 });
  },
});
