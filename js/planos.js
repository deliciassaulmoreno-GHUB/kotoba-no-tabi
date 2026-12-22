'use strict';
// ============================================================
//  PLANOS de js/japon.js (norte arriba, basados en los sitios reales).
//  Usan la clase MB de layouts.js, que los incorpora al resto.
// ============================================================
const mod = (m, x, y, w, o = {}) => m.b('modern', x, y, w, 4, o);
const est = (m, x, y, w, text, o = {}) => m.b('estacion', x, y, w, 4, { door: w >> 1, text, id: 'metro', ...o });
const inn = (m, x, y, w = 5) => m.b('machiya', x, y, w, 4, { door: 2, text: '宿', noren: 'blue', id: 'ryokan' });
const casa = (m, x, y, noren, id, w = 5) => m.b('machiya', x, y, w, 4, { door: 2, noren, ...(id ? { id } : {}) });
const fin = (m, x, y, npc, exits = [], o = {}) => Object.assign(m, { npc, exits, station: [x, y], arrive: [x, y], ...o });
const sg = (x, w, c, k = 'white') => [[8, x, w, 13, c, k]];
const PLANOS = {
  // Palacio Imperial al oeste, estación de ladrillo al este, Ginza y el parque Hibiya al sur
  tokio() {
    const m = new MB(40, 40, 'c');
    m.r('~', 0, 0, 14, 16).r('.', 1, 1, 9, 9).r('w', 1, 10, 9, 4).b('yagura', 2, 5, 6, 5).hb('b', 10, 11, 4, 2, 'stone').F('pine', 1, 1, 9, 9).T('pine', 8, 8);
    m.r('a', 16, 0, 4, 40).r('x', 16, 15, 4, 2).r('x', 16, 30, 4, 2).solid(20, 0, 20, 1).solid(20, 5, 20, 1); mod(m, 22, 1, 8, { H: 74, ramp: 'metal', awn: 'blue' }); mod(m, 30, 1, 10, { H: 82, awn: 'gold' });
    m.r('p', 20, 12, 20, 6).b('tokyoeki', 22, 6, 16, 6, { door: [3, 12], text: '東京駅' }).door('metro', 25, 11).door('maestro', 34, 11).solid(20, 6, 2, 6).solid(38, 6, 2, 6).p('lamp', 22, 14).p('lamp', 30, 14).p('lamp', 38, 14).r('l', 27, 15, 5, 2);
    m.b('relojero', 21, 19, 6, 4, { door: 2, id: 'reloj' }); mod(m, 27, 19, 6, { H: 70, awn: 'red', ramp: 'plaster', signs: sg(-64, 50, 'verm') }); mod(m, 33, 19, 7, { H: 78, awn: 'copper', ramp: 'metal', signs: sg(-72, 40, 'black', 'gold') });
    mod(m, 21, 26, 6, { H: 60, awn: 'sakura', signs: sg(-54, 46, 'sakura') }); mod(m, 27, 26, 6, { H: 68, ramp: 'metal', awn: 'gold' }); mod(m, 33, 26, 7, { H: 62, awn: 'leaf', ramp: 'brick' }); inn(m, 21, 33); mod(m, 26, 33, 7, { H: 58, awn: 'blue' }); mod(m, 33, 33, 7, { H: 66, ramp: 'metal', awn: 'red' });
    m.r('.', 0, 18, 14, 20).r('w', 0, 26, 14, 2).r('w', 6, 18, 2, 20).r('~', 1, 20, 4, 4).r(',', 9, 20, 4, 5).r(',', 1, 30, 4, 5).r('f', 9, 29, 4, 2).p('spray', 11, 33, 0).T('sakura', 9, 35).T('leaf', 1, 36).p('toro', 5, 25).F('leaf leaf2', 0, 18, 14, 1);
    for (const y of [3, 9, 20, 27, 34]) m.p('ginkgo', 15, y).p('ginkgo', 20, y); m.sign('cartel', 20, 17).p('vend', 27, 24);
    return fin(m, 25, 12, { trenes: [29, 13, 'down'], limpieza: [32, 13, 'left'], guardiaimp: [14, 13, 'down'], postal: [28, 24, 'down'], cartero: [21, 31, 'right'] }, [{ to: 'akihabara', x: [16, 19], y: [0, 0], tx: 18, ty: 36 }, { to: 'shiba', x: [16, 19], y: [39, 39], tx: 19, ty: 2 }]);
  },
  // Bosque y santuario Meiji al oeste; Takeshita-dōri y la avenida Omotesandō al este
  harajuku() {
    const m = new MB(40, 40);
    m.r('w', 8, 7, 4, 33).r('w', 8, 33, 12, 3).r('p', 3, 7, 14, 4).b('hall', 4, 2, 12, 5, { wall: 26, rh: 40, pod: 5, steps: 34, body: 'wood', roof: 'copper', chigi: 1, id: 'maestro' }, { door: 5 }).p('toro', 4, 9).p('toro', 15, 9).tori(7, 14, 6, 56, { ramp: 'wood', w: 6 }).tori(7, 27, 6, 62, { ramp: 'wood', w: 6 }).p('sake', 6, 20).p('sake', 6, 21).p('sake', 13, 20).p('sake', 13, 21);
    m.r(',', 14, 13, 5, 5).r(',', 1, 22, 5, 5).r(',', 14, 28, 4, 4).r('w', 12, 15, 2, 1).r('w', 6, 24, 2, 1).r('w', 12, 30, 2, 1);
    m.r('c', 20, 0, 20, 40).r('a', 21, 0, 4, 40).r('x', 21, 33, 4, 2).r('x', 21, 16, 4, 2);
    m.r('p', 30, 1, 4, 15).b('arco', 29, 15, 6, 1, { text: '竹下通り', H: 58, ramp: 'sakura' }, { walk: 1 }).solid(29, 15).solid(34, 15).solid(25, 0, 15, 1);
    for (const y of [1, 6, 11]) { mod(m, 25, y, 5, { H: 48 + y * 2, awn: ['sakura', 'gold', 'blue'][y / 5 | 0], ramp: ['plaster', 'metal', 'brick'][y / 5 | 0], ...(y === 6 ? { door: 3, noren: 'sakura', id: 'ropa' } : {}) }); mod(m, 34, y, 6, { H: 52 + y, awn: ['leaf', 'red', 'verm'][y / 5 | 0], signs: sg(-46 - y, 40, ['blue', 'sakura', 'gold'][y / 5 | 0]) }); }
    est(m, 27, 18, 9, '原宿駅').solid(25, 18, 2, 4).solid(36, 18, 4, 4); mod(m, 25, 24, 8, { H: 68, ramp: 'metal', awn: 'copper' }); inn(m, 33, 24).solid(38, 24, 2, 4); mod(m, 25, 30, 7, { H: 62, awn: 'red' }); mod(m, 32, 30, 8, { H: 70, awn: 'gold', signs: sg(-64, 70, 'black', 'gold') });
    m.b('hut', 26, 36, 3, 2, { noren: 'red' }); for (const y of [4, 10, 22, 28, 36]) m.p('ginkgo', 20, y); m.sign('cartel', 20, 32).p('vend', 25, 35).F('cedar leaf', 0, 0, 20, 40);
    return fin(m, 31, 22, { nana: [31, 12, 'down'], crepero: [33, 7, 'left'], novia: [11, 12, 'down'], devoto: [10, 29, 'up'], maquilla: [35, 23, 'left'] }, [{ to: 'shinjuku', x: [21, 24], y: [0, 0], tx: 15, ty: 37 }, { to: 'shibuya', x: [21, 24], y: [39, 39], tx: 18, ty: 2 }]);
  },
  // Zōjō-ji con la Torre de Tokio detrás; Roppongi al suroeste
  shiba() {
    const m = new MB(42, 40);
    m.r('p', 3, 8, 13, 5).b('hall', 3, 3, 13, 5, { steps: 38, wall: 28, rh: 46, id: 'maestro' }, { door: 6 }).r('p', 8, 13, 3, 6).b('gate', 6, 14, 7, 3, { open: [2, 5], two: 1 }); for (const y of [9, 10, 11, 12]) m.p('jizo', 2, y).p('jizo', 1, y); m.p('toro', 5, 13).p('toro', 14, 13);
    m.r('c', 18, 0, 1, 19).r('a', 19, 0, 4, 40).r('c', 23, 0, 1, 40).r('c', 0, 18, 42, 7).r('a', 0, 19, 42, 4).r('y', 17, 19, 2, 4).r('y', 23, 19, 2, 4).r('c', 18, 23, 1, 17);
    m.r('c', 24, 14, 16, 4).b('torre', 27, 8, 10, 6, { H: 200, door: 4, id: 'torre' }).F('leaf', 24, 0, 18, 14);
    est(m, 25, 25, 9, '芝公園駅').r('c', 24, 29, 18, 2).solid(24, 25, 1, 4); inn(m, 35, 25).solid(34, 25, 1, 4).solid(40, 25, 2, 4);
    m.r(',', 26, 33, 6, 4).r('~', 34, 33, 5, 4).r('w', 24, 31, 18, 2).r('w', 24, 37, 18, 2).T('sakura', 39, 34).T('sakura', 32, 34).F('leaf leaf2', 24, 31, 18, 9);
    m.r('c', 0, 23, 18, 17); mod(m, 0, 25, 6, { H: 74, ramp: 'metal', awn: 'blue', signs: sg(-68, 50, 'verm') }); mod(m, 6, 25, 6, { H: 92, awn: 'gold' }); mod(m, 12, 25, 6, { H: 80, ramp: 'plaster', awn: 'red' }); mod(m, 0, 32, 8, { H: 66, awn: 'leaf', ramp: 'brick' }); mod(m, 8, 32, 10, { H: 78, ramp: 'metal', awn: 'copper', signs: sg(-72, 90, 'blue', 'gold') });
    m.sign('cartel', 18, 24).p('lamp', 18, 17).p('lamp', 23, 17).p('vend', 24, 17).p('ginkgo', 18, 6).p('ginkgo', 23, 6).p('ginkgo', 18, 31).F('sakura leaf', 0, 0, 18, 18);
    return fin(m, 29, 29, { fotoshiba: [9, 18, 'up'], jizomama: [4, 11, 'left'], diplo: [9, 30, 'down'], corredor: [28, 32, 'right'] }, [{ to: 'tokio', x: [19, 22], y: [0, 0], tx: 17, ty: 37 }, { to: 'shibuya', x: [0, 0], y: [19, 22], tx: 35, ty: 19 }, { to: 'odaiba', x: [41, 41], y: [19, 22], tx: 2, ty: 9 }]);
  },
  // Puente Rainbow al noroeste, playa al oeste, televisión y robot
  odaiba() {
    const m = new MB(46, 36, 'c');
    m.r('~', 0, 0, 13, 36).r('Z', 13, 13, 4, 19).r('~', 0, 32, 46, 4).r('~', 13, 0, 33, 1).hb('b', 0, 8, 13, 3, 'metal').r('k', 17, 12, 2, 20);
    m.b('esfera', 21, 4, 13, 5, { door: 6, id: 'tele' }).b('robot', 38, 6, 5, 3).p('lamp', 36, 10).p('lamp', 44, 10).b('libertad', 14, 11, 2, 2);
    est(m, 21, 13, 9, 'お台場駅', { line: 'blue' }); mod(m, 31, 13, 7, { H: 56, awn: 'sakura', ramp: 'plaster', signs: sg(-50, 60, 'sakura', 'red'), door: 3, noren: 'verm', id: 'maestro' }); mod(m, 38, 13, 8, { H: 64, ramp: 'metal', awn: 'blue' }).solid(30, 13, 1, 4);
    inn(m, 21, 20); mod(m, 27, 20, 8, { H: 58, ramp: 'metal', awn: 'gold' }); mod(m, 36, 20, 9, { H: 66, awn: 'leaf' }); m.r('l', 20, 26, 26, 5).r(',', 23, 27, 6, 3).r(',', 36, 27, 6, 3).T('palma', 31, 27).T('palma', 34, 27).T('palma', 19, 27).T('palma', 43, 27).r('c', 20, 25, 26, 1).r('k', 13, 31, 33, 1).r('k', 10, 29, 3, 2).b('boat', 9, 33, 4, 1, {}, { walk: 1 }).b('boat', 3, 20, 4, 1, {}, { walk: 1 });
    m.r('c', 13, 1, 8, 11).b('libertad', 14, 11, 2, 2).T('palma', 17, 1).T('palma', 14, 3).sign('cartel', 15, 7).solid(35, 1, 11, 1);
    return fin(m, 25, 17, { roboto: [40, 10, 'up'], surfista: [15, 19, 'left'], capitan: [12, 29, 'right'], paseobahia: [18, 24, 'left'] }, [{ to: 'shiba', x: [0, 0], y: [8, 10], tx: 39, ty: 20 }], { sea: 1 });
  },
  // Templo de los gatos al oeste, calle comercial y tranvía Setagaya
  gotokuji() {
    const m = new MB(40, 36);
    m.r('w', 5, 9, 15, 3).b('hall', 5, 4, 10, 5, { wall: 24, rh: 38, pod: 5, steps: 30, body: 'wood', id: 'maestro' }, { door: 4 }).r('p', 9, 12, 2, 13).b('gate', 7, 19, 6, 3, { open: [2, 4], roof: 'hiwada', kind: 'bark' }).b('pagoda', 16, 14, 4, 4, { n: 3, body: 'wood' }).r('w', 11, 12, 5, 3).r('w', 16, 18, 4, 1).r('w', 11, 15, 5, 4);
    for (let x = 16; x < 21; x++) m.p('nekos', x, 7).p('nekos', x, 8); for (const x of [16, 20]) m.p('nekos', x, 9); m.p('neko', 8, 14).p('neko', 11, 14).p('neko', 8, 17).p('neko', 11, 17).p('toro', 4, 10);
    m.r(',', 1, 13, 5, 5).r('w', 6, 15, 3, 1).T('maple', 12, 23).T('sakura', 5, 23).T('maple', 14, 12);
    m.r('c', 0, 25, 40, 11).r('c', 22, 0, 18, 26).r('a', 22, 14, 18, 3).r('t', 0, 28, 40, 1).b('tram', 4, 28, 5, 1).solid(4, 28, 5, 1);
    casa(m, 23, 9, 'gold', 'gatitos'); casa(m, 28, 9, 'red'); casa(m, 33, 9, 'leaf', '', 6); mod(m, 23, 3, 8, { H: 46, awn: 'blue' }); mod(m, 31, 3, 9, { H: 50, awn: 'leaf', ramp: 'brick' }).solid(22, 0, 18, 3).solid(22, 7, 18, 2).solid(39, 9, 1, 4).solid(22, 3, 1, 4);
    inn(m, 23, 18); casa(m, 28, 18, 'verm'); mod(m, 33, 18, 7, { H: 54, awn: 'gold' }); est(m, 15, 30, 8, '豪徳寺駅', { line: 'copper' }).solid(0, 30, 14, 6); mod(m, 0, 31, 7, { H: 44, awn: 'red' }); mod(m, 7, 31, 7, { H: 48, awn: 'copper', ramp: 'plaster' }); casa(m, 31, 30, 'blue', '', 5).solid(36, 30, 4, 4).r('c', 26, 25, 4, 11);
    m.r('l', 23, 30, 3, 4).T('leaf', 23, 31).sign('cartel', 22, 24).p('vend', 28, 23).p('pole', 21, 26).p('pole', 34, 26).p('lamp', 30, 34).F('leaf cedar', 0, 0, 22, 9).F('maple leaf', 0, 9, 22, 16);
    return fin(m, 19, 34, { aya: [17, 10, 'up'], tendero: [30, 13, 'down'], tranviaria: [11, 27, 'down'], historiador: [10, 23, 'down'] }, [{ to: 'shibuya', x: [39, 39], y: [14, 16], tx: 2, ty: 19 }, { to: 'todoroki', x: [26, 29], y: [35, 35], tx: 27, ty: 2 }]);
  },
  // Garganta con el puente rojo al norte, sendero junto al río y cascada con templo al sur
  todoroki() {
    const m = new MB(38, 44);
    m.r('c', 22, 0, 16, 11).r('a', 25, 0, 5, 11); casa(m, 31, 2, 'gold'); est(m, 30, 6, 8, '等々力駅', { line: 'verm' }).solid(36, 0, 2, 6); m.solid(31, 0, 5, 2);
    m.r('~', 12, 0, 4, 44).r('c', 0, 4, 12, 2).r('c', 16, 4, 9, 2).hb('b', 11, 4, 6, 2, 'verm'); inn(m, 3, 0).r('e', 17, 6, 2, 4).r('k', 17, 10, 2, 25).r('k', 9, 14, 3, 20).hb('B', 11, 16, 6, 2, 'wood').hb('B', 11, 30, 6, 2, 'wood').r('k', 16, 16, 2, 2).r('k', 16, 30, 2, 2);
    casa(m, 21, 14, 'leaf', 'chaya2').r('w', 19, 18, 9, 2).r('w', 19, 14, 2, 5).r(',', 26, 20, 6, 5).r('w', 24, 20, 2, 4).r(',', 3, 18, 5, 5).r('w', 8, 20, 1, 2).r(',', 3, 28, 4, 4).r('w', 7, 30, 2, 1);
    m.b('cascada', 4, 35, 4, 2).r('~', 4, 37, 9, 2).r('w', 3, 39, 9, 2).r('w', 9, 34, 3, 3).hb('b', 9, 37, 2, 2, 'stone').p('jizo', 3, 38).p('toro', 11, 34);
    m.r('w', 17, 35, 3, 6).r('w', 20, 38, 14, 3).r('e', 20, 39, 3, 1).b('hall', 23, 33, 9, 5, { wall: 22, rh: 34, pod: 4, steps: 26, body: 'verm', id: 'maestro' }, { door: 4 }).p('toro', 22, 38).p('toro', 32, 38).hb('b', 11, 39, 6, 2, 'stone');
    for (const y of [9, 20, 26, 35]) m.p('rock', 12, y).p('rock', 15, y + 2); m.sign('cartel', 22, 10).F('bambu leaf', 28, 11, 10, 14).F('bambu leaf', 0, 6, 9, 9).F('leaf cedar leaf2', 0, 6, 38, 38);
    return fin(m, 34, 10, { botanica: [23, 19, 'down'], caminante: [18, 28, 'left'], poeta: [10, 24, 'right'], vecina: [19, 4, 'down'] }, [{ to: 'gotokuji', x: [25, 29], y: [0, 0], tx: 27, ty: 33 }]);
  },
  // Estación y callejones al norte; estanque, puente y santuario de Benten al sur
  kichijoji() {
    const m = new MB(42, 40);
    m.r('c', 0, 0, 42, 16).r('a', 0, 12, 42, 3).solid(0, 0, 42, 1); est(m, 16, 7, 10, '吉祥寺駅', { line: 'gold' }); m.b('viaducto', 0, 5, 42, 2, { gaps: [[11, 13], [28, 30]], train: 5, cars: 3, line: 'gold' }).open(11, 5).open(12, 5).open(11, 6).open(12, 6).open(28, 5).open(29, 5).open(28, 6).open(29, 6);
    m.solid(14, 7, 2, 4).solid(26, 7, 2, 4); mod(m, 0, 1, 11, { H: 40, awn: 'red' }); mod(m, 30, 1, 12, { H: 42, awn: 'blue' }); mod(m, 13, 1, 15, { H: 44, awn: 'gold', ramp: 'metal' });
    mod(m, 0, 7, 6, { H: 48, awn: 'leaf', ramp: 'plaster', door: 3, noren: 'gold', id: 'panaderia' }); casa(m, 6, 7, 'red'); inn(m, 30, 7); mod(m, 35, 7, 7, { H: 52, awn: 'sakura' });
    m.r('w', 19, 16, 3, 3).r('w', 2, 18, 38, 2).r('~', 5, 20, 32, 11).r('w', 2, 18, 3, 16).r('w', 37, 18, 3, 16).r('w', 2, 31, 38, 2).vb('B', 19, 19, 3, 13, 'wood').r('p', 6, 27, 7, 4).b('hall', 7, 23, 5, 4, { wall: 18, rh: 26, pod: 4, steps: 20, id: 'maestro' }, { door: 2 }).solid(6, 23).solid(12, 23).vb('b', 8, 30, 3, 2, 'verm');
    m.b('bote', 14, 22, 2, 1, {}, { walk: 1 }).b('bote', 26, 23, 2, 1, {}, { walk: 1 }).b('bote', 31, 27, 2, 1, {}, { walk: 1 }).r('k', 33, 21, 4, 2).r(',', 14, 34, 6, 4).r(',', 28, 34, 6, 4).r('w', 23, 33, 2, 7).r('w', 14, 33, 3, 1).r('w', 29, 33, 3, 1).p('rock', 15, 28).p('toro', 5, 19).p('toro', 13, 33);
    for (const [x, y] of [[0, 19], [0, 24], [0, 29], [40, 20], [40, 25], [8, 35], [25, 35], [36, 35]]) m.T('sakura', x, y); m.sign('cartel', 23, 16).p('vend', 14, 11).p('lamp', 27, 11).F('leaf sakura', 0, 16, 42, 2).F('leaf leaf2', 0, 33, 42, 7);
    return fin(m, 21, 11, { parejabote: [35, 21, 'left'], pajarera: [16, 19, 'down'], tabernero: [12, 9, 'down'], musico: [23, 19, 'up'] }, [{ to: 'shinjuku', x: [41, 41], y: [12, 14], tx: 2, ty: 20 }]);
  },
  // Monte Aoba con Date Masamune al oeste, avenida de zelkovas y estación al este
  sendai() {
    const m = new MB(44, 38);
    m.r('~', 14, 0, 4, 38).r('c', 18, 0, 26, 38).hb('b', 13, 18, 6, 3, 'stone').r('w', 9, 18, 4, 3).r('w', 3, 8, 9, 6).r('e', 9, 14, 3, 4).b('jinete', 5, 6, 4, 3).p('toro', 3, 9).p('toro', 11, 9).r(',', 2, 21, 6, 6).r('w', 8, 21, 2, 4).r('w', 3, 14, 6, 1);
    m.b('hall', 2, 1, 8, 4, { wall: 18, rh: 28, pod: 3, steps: 22, body: 'dark', roof: 'copper' }).solid(2, 1, 8, 5).r('w', 9, 25, 3, 7).b('hall', 4, 28, 8, 5, { wall: 22, rh: 34, pod: 4, steps: 26, body: 'dark', panel: 'gold', roof: 'copper', gable: 1, id: 'maestro' }, { door: 4 }).r('w', 4, 33, 9, 3).r('w', 12, 21, 1, 14).r('w', 10, 21, 3, 1);
    m.r('a', 18, 18, 26, 1).r('a', 18, 20, 26, 1).r('p', 18, 19, 26, 1); for (let x = 20; x < 44; x += 3) m.p('ginkgo', x, 17).p('ginkgo', x, 21); est(m, 32, 9, 10, '仙台駅', { H: 56 }).solid(31, 9, 1, 4).solid(42, 9, 2, 4); mod(m, 19, 9, 6, { H: 60, awn: 'verm', door: 3, noren: 'red', id: 'gyutan' }); inn(m, 25, 9).solid(30, 9, 1, 4);
    mod(m, 19, 2, 8, { H: 54, ramp: 'metal', awn: 'blue' }); mod(m, 27, 2, 8, { H: 60, awn: 'gold' }); mod(m, 35, 2, 9, { H: 56, ramp: 'plaster', awn: 'red' }).solid(18, 0, 26, 2).solid(18, 6, 26, 3);
    mod(m, 19, 23, 7, { H: 52, awn: 'leaf' }); mod(m, 36, 23, 8, { H: 58, ramp: 'metal', awn: 'sakura' }); m.r('p', 28, 22, 6, 16); mod(m, 19, 30, 7, { H: 50, awn: 'gold', ramp: 'brick' }); mod(m, 36, 30, 8, { H: 54, awn: 'blue' }); for (const y of [23, 26, 29, 32, 35]) m.p('tanabata', 28, y).p('tanabata', 33, y); m.solid(18, 37, 26, 1);
    m.sign('cartel', 31, 14).p('vend', 27, 15).F('leaf cedar', 0, 0, 14, 38);
    return fin(m, 37, 13, { tanabatai: [30, 25, 'down'], kota: [29, 15, 'left'], voluntaria: [23, 14, 'down'], guiadate: [7, 10, 'down'] });
  },
  // Castillo con foso al norte; torre de televisión y Sakae al sureste; estación al sur
  nagoya() {
    const m = new MB(42, 40, 'c');
    m.r('.', 0, 0, 42, 17).r('~', 5, 2, 22, 13).r('w', 8, 3, 16, 10).r('w', 14, 13, 4, 4).b('castillo', 10, 4, 12, 6, { n: 3, door: 5, id: 'maestro' }).hb('b', 14, 13, 4, 2, 'stone').T('pine', 8, 9).T('pine', 22, 9).r(',', 29, 4, 7, 5).r('w', 0, 15, 42, 2).r('w', 27, 5, 2, 12).r(',', 0, 10, 4, 4);
    m.r('a', 0, 18, 42, 3).r('a', 19, 17, 4, 23).r('x', 19, 17, 4, 1).r('l', 26, 22, 12, 12).r('p', 31, 22, 2, 12).b('torre', 29, 23, 6, 5, { H: 128, a: 'metal', b: 'metal', clock: 1 }).p('spray', 31, 31).solid(30, 31, 3, 1).r('p', 28, 29, 8, 4);
    m.solid(30, 31, 3, 1); casa(m, 0, 23, 'hiwada', 'kissa'); casa(m, 5, 23, 'verm', 'misokatsu'); mod(m, 10, 23, 8, { H: 62, ramp: 'metal', awn: 'gold', signs: sg(-56, 70, 'gold', 'red') }); est(m, 5, 30, 11, '名古屋駅', { H: 60, line: 'gold' }).solid(0, 30, 5, 4).solid(16, 30, 2, 4); mod(m, 0, 36, 9, { H: 30, awn: 'blue' }); mod(m, 9, 36, 9, { H: 34, awn: 'red' });
    inn(m, 37, 23).p('ginkgo', 18, 22).p('ginkgo', 23, 24).p('ginkgo', 23, 30).p('ginkgo', 18, 35); mod(m, 24, 35, 9, { H: 48, awn: 'leaf' }); mod(m, 33, 35, 9, { H: 52, ramp: 'metal', awn: 'sakura' }).solid(24, 39, 18, 1); m.T('sakura', 26, 22).T('sakura', 35, 32).sign('cartel', 24, 21).p('vend', 17, 29);
    m.F('leaf pine', 0, 0, 42, 15);
    return fin(m, 10, 34, { ingeniera2: [12, 28, 'down'], guiacastillo: [15, 11, 'down'], abuelocafe: [3, 28, 'right'], estudihist: [28, 15, 'down'] });
  },
  // Casas de té al norte, Kenroku-en al oeste, estación con la puerta Tsuzumi al sur
  kanazawa() {
    const m = new MB(44, 40, 'c');
    m.r('p', 20, 1, 24, 14); [[20, 'red', ''], [25, 'gold', 'pan'], [30, 'leaf', ''], [35, 'blue', '']].forEach(([x, n, id]) => casa(m, x, 1, n, id)); [[20, 'verm', ''], [25, 'sakura', 'maestro'], [35, 'red', '']].forEach(([x, n, id]) => casa(m, x, 8, n, id)); inn(m, 30, 8).solid(40, 1, 4, 11).solid(20, 0, 24, 1); m.p('toro', 20, 6).p('toro', 39, 6);
    m.r('~', 0, 15, 44, 3).vb('B', 27, 14, 3, 5, 'wood').vb('b', 8, 14, 3, 5, 'stone').r('.', 0, 0, 19, 15).r('.', 0, 18, 19, 22).r('w', 8, 12, 3, 3).r('w', 3, 11, 13, 2).r('w', 3, 3, 2, 9).r('w', 14, 3, 2, 9).r('w', 3, 2, 13, 2).r('~', 6, 5, 7, 5).p('kotoji', 5, 7).p('rock', 8, 7).p('toro', 13, 10).T('pine', 6, 0).T('pine', 16, 6).T('pine', 0, 6).T('sakura', 11, 0);
    m.r('w', 8, 18, 3, 20).r('w', 8, 20, 12, 2).r(',', 1, 22, 6, 6).r(',', 12, 25, 6, 6).r('w', 11, 27, 1, 2).r('w', 7, 24, 1, 2).b('hall', 1, 31, 6, 4, { wall: 18, rh: 26, pod: 3, steps: 20, bell: 1 }).r('w', 1, 35, 8, 2);
    mod(m, 21, 21, 7, { H: 54, awn: 'red', ramp: 'plaster', signs: sg(-48, 60, 'red', 'gold') }); mod(m, 35, 21, 9, { H: 58, ramp: 'metal', awn: 'blue' }); m.r('p', 28, 18, 7, 22); est(m, 26, 27, 12, '金沢駅', { H: 54, line: 'copper' }).r('p', 22, 31, 20, 9).b('tsuzumi', 28, 34, 8, 2, {}, { walk: 1 }).solid(28, 35, 2, 1).solid(34, 35, 2, 1); m.solid(20, 26, 6, 5).solid(38, 26, 6, 5); mod(m, 20, 27, 6, { H: 50, awn: 'gold' }); mod(m, 38, 27, 6, { H: 46, awn: 'leaf' }).solid(20, 39, 24, 1);
    m.r('c', 19, 18, 25, 3).r('c', 21, 25, 23, 2).r('c', 19, 21, 2, 18); m.sign('cartel', 26, 32).p('lamp', 24, 33).p('lamp', 40, 33).F('pine leaf', 0, 0, 19, 15).F('leaf maple', 0, 18, 19, 22);
    return fin(m, 32, 31, { jardinero2: [12, 11, 'up'], pescadera: [24, 25, 'down'], geiko: [28, 6, 'down'], arquitecto: [38, 34, 'left'] });
  },
  // Bambú y Tenryū-ji al norte, puente Togetsukyō, monte de los monos al sur
  arashiyama() {
    const m = new MB(44, 40);
    m.r('~', 0, 22, 44, 7).r('c', 0, 19, 44, 3).vb('b', 20, 21, 5, 9, 'wood').r('c', 20, 2, 5, 19).r('c', 0, 29, 44, 2);
    m.r('w', 8, 9, 10, 3).b('hall', 8, 4, 10, 5, { wall: 24, rh: 38, pod: 5, steps: 30, body: 'dark', id: 'maestro' }, { door: 4 }).r('w', 18, 10, 2, 2).r('~', 9, 13, 7, 3).r('w', 8, 12, 1, 5).r('w', 16, 12, 2, 5).r('w', 8, 16, 10, 1).p('rock', 11, 14).p('rock', 14, 13);
    m.r('=', 2, 2, 3, 17).r('=', 2, 2, 18, 2); m.F('bambu', 0, 0, 2, 19).F('bambu', 5, 4, 3, 15).F('bambu', 0, 0, 20, 2);
    casa(m, 26, 14, 'blue', 'tofu'); casa(m, 31, 14, 'red'); casa(m, 36, 14, 'gold', '', 5).solid(25, 14, 1, 4).solid(41, 14, 3, 4).r('c', 25, 18, 19, 1); est(m, 27, 6, 9, '嵐山駅', { line: 'sakura' }).r('c', 25, 10, 19, 3); inn(m, 37, 6).solid(25, 0, 19, 6).solid(25, 6, 2, 4).solid(36, 6, 1, 4).solid(42, 6, 2, 4); mod(m, 26, 1, 8, { H: 30, awn: 'leaf' }); casa(m, 35, 1, 'verm'); m.solid(25, 13, 19, 1);
    m.b('boat', 30, 25, 4, 1, {}, { walk: 1 }).b('bote', 10, 26, 2, 1, {}, { walk: 1 }).r('k', 34, 22, 3, 2).r('=', 21, 31, 3, 8).r('=', 10, 35, 26, 2).r(',', 11, 31, 8, 4).r(',', 26, 31, 8, 4).r(',', 12, 37, 6, 2);
    m.T('maple', 18, 5).T('sakura', 0, 31).T('sakura', 40, 31).p('toro', 19, 18).p('lamp', 25, 20).p('lamp', 19, 29).sign('cartel', 19, 13).F('maple leaf', 5, 4, 15, 15).F('maple leaf sakura', 0, 31, 44, 9);
    return fin(m, 31, 10, { shafu: [26, 20, 'left'], bambuera: [4, 11, 'left'], barquero: [35, 22, 'down'], cuidamono: [23, 34, 'up'] });
  },
  // Estanque con el Pabellón Dorado al norte; jardín de piedras al oeste
  kinkaku() {
    const m = new MB(40, 38);
    m.r('~', 16, 6, 18, 11).b('kinkaku', 21, 5, 6, 4).r('w', 13, 17, 23, 2).r('w', 13, 4, 3, 14).r('w', 34, 4, 2, 14).r('w', 13, 3, 23, 1); for (const [x, y] of [[18, 13], [29, 12], [31, 9]]) m.p('rock', x, y); m.r('.', 18, 14, 2, 2).r('.', 27, 13, 2, 2).T('pine', 18, 14).T('pine', 27, 13);
    m.r('w', 1, 12, 10, 7).p('rock', 2, 13).p('rock', 3, 13).p('rock', 6, 12).p('rock', 9, 14).p('rock', 5, 16).p('rock', 6, 16).p('rock', 9, 17).solid(1, 12, 10, 1).b('hall', 1, 7, 10, 5, { wall: 20, rh: 30, pod: 3, steps: 0, body: 'wood', roof: 'hiwada', kind: 'bark' }).r('k', 0, 19, 12, 2).r('w', 11, 17, 3, 4);
    m.r('w', 22, 19, 4, 11).b('gate', 21, 21, 6, 3, { open: [2, 4], roof: 'hiwada', kind: 'bark' }).r('w', 30, 19, 4, 2).b('hall', 29, 21, 7, 5, { wall: 20, rh: 30, pod: 4, steps: 24, body: 'dark', id: 'maestro' }, { door: 3 }).r('w', 26, 26, 11, 2).r(',', 3, 23, 8, 4).r('w', 11, 20, 3, 8).r('w', 11, 26, 12, 2).b('hut', 15, 20, 4, 3, { noren: 'leaf' }).door('matcha', 16, 22).r('w', 14, 23, 6, 1).r('w', 14, 20, 1, 4);
    m.r('c', 0, 30, 40, 8); est(m, 16, 31, 8, 'バス', { line: 'leaf', H: 40 }); inn(m, 5, 31); casa(m, 28, 31, 'gold'); casa(m, 33, 31, 'red').solid(0, 31, 5, 4).solid(38, 31, 2, 4).r('a', 0, 36, 40, 2).r('c', 22, 28, 4, 3);
    m.sign('cartel', 21, 29).p('toro', 21, 25).p('toro', 26, 25).p('vend', 12, 34).T('maple', 36, 18).T('maple', 11, 8).F('pine maple leaf', 0, 0, 40, 30);
    return fin(m, 20, 35, { turistaoro: [22, 17, 'up'], jardinzen: [10, 19, 'up'], pintora2: [30, 18, 'up'], filosofa: [24, 27, 'down'] });
  },
  // Tōdai-ji al norte, Kōfuku-ji al oeste, Kasuga al este, prados con ciervos
  nara() {
    const m = new MB(46, 42);
    m.r('p', 13, 9, 17, 4).b('hall', 12, 2, 19, 7, { wall: 38, rh: 62, pod: 8, steps: 52, body: 'wood', gable: 1, id: 'maestro' }, { door: 9 }).r('p', 20, 13, 3, 24).b('gate', 17, 18, 9, 3, { open: [3, 6], two: 1 }).p('toro', 17, 11).p('toro', 25, 11);
    m.r('l', 6, 13, 14, 10).r('l', 23, 13, 12, 10).r('w', 0, 25, 46, 2).b('pagoda', 3, 18, 5, 5, { n: 5, body: 'wood' }).b('hall', 9, 19, 7, 4, { wall: 20, rh: 30, pod: 4, steps: 24, body: 'wood' }).r('w', 3, 23, 14, 2); for (const [x, y] of [[8, 15], [15, 16], [28, 15], [31, 20], [27, 21], [12, 29], [27, 29], [18, 24]]) m.p('ciervo', x, y);
    m.r('p', 35, 15, 3, 10).r('w', 33, 12, 9, 3).b('hall', 34, 8, 8, 4, { wall: 20, rh: 30, pod: 4, steps: 24, bell: 1, roof: 'hiwada', kind: 'bark', chigi: 1 }).tori(34, 22, 5, 50); for (const y of [15, 17, 19, 21]) m.p('toro', 34, y).p('toro', 38, y);
    m.r('~', 2, 28, 8, 5).r('w', 1, 27, 11, 1).r('w', 10, 27, 2, 7).r('l', 24, 27, 14, 5).r(',', 38, 28, 6, 5).r(',', 14, 28, 5, 4).r(',', 40, 17, 4, 6).r('w', 38, 25, 2, 9);
    m.r('c', 0, 33, 46, 9); est(m, 27, 34, 9, '奈良駅', { line: 'red' }); casa(m, 6, 34, 'leaf', 'mochi'); casa(m, 11, 34, 'red'); inn(m, 37, 34).solid(0, 34, 6, 4).solid(42, 34, 4, 4).solid(16, 34, 2, 4).solid(36, 34, 1, 4).r('a', 0, 40, 46, 2);
    m.sign('cartel', 19, 32).p('lamp', 24, 33).p('vend', 26, 38).T('sakura', 0, 28).T('maple', 32, 13).T('maple', 24, 13).F('cedar leaf', 32, 0, 14, 25).F('leaf maple', 0, 0, 13, 18).F('leaf', 0, 13, 6, 10).F('leaf maple', 0, 26, 46, 7, 1);
    return fin(m, 31, 38, { shika: [24, 23, 'left'], excursion: [22, 31, 'down'], arqueo: [12, 25, 'down'], carpintera: [28, 11, 'down'] });
  },
  // Castillo entre dos fosos, ciruelos al oeste
  osakajo() {
    const m = new MB(42, 40);
    m.r('~', 7, 1, 28, 18).r('w', 11, 4, 20, 11).b('castillo', 14, 4, 13, 7, { n: 4, top: 'dark', door: 6, id: 'maestro' }).T('pine', 11, 5).T('pine', 28, 5).vb('b', 19, 14, 4, 6, 'stone').r('w', 19, 14, 4, 2);
    m.r('w', 0, 19, 42, 3).r('w', 2, 2, 3, 18).r('w', 37, 2, 3, 18).r('w', 19, 22, 4, 10).b('gate', 17, 24, 8, 3, { open: [2, 6], two: 1, roof: 'kawara' }).b('hall', 28, 23, 9, 4, { wall: 26, rh: 30, pod: 3, steps: 24, body: 'dark', fill: 'brick', id: 'museocast' }, { door: 4 }).r('w', 23, 27, 16, 2);
    m.r('w', 7, 21, 2, 10).r('~', 10, 26, 5, 3).r('w', 1, 29, 18, 2).r(',', 2, 24, 4, 4).r(',', 26, 30, 7, 2).r(',', 34, 30, 6, 2).r('w', 24, 29, 2, 3); for (const [x, y] of [[9, 22], [12, 22], [15, 26], [4, 22], [9, 24]]) m.T('sakura', x, y);
    m.r('c', 0, 32, 42, 8); est(m, 16, 33, 9, '大阪城公園', { line: 'verm' }); inn(m, 27, 33); mod(m, 32, 33, 10, { H: 56, ramp: 'metal', awn: 'blue' }); mod(m, 0, 33, 8, { H: 52, awn: 'gold' }); casa(m, 9, 33, 'red').solid(14, 33, 2, 4).r('a', 0, 38, 42, 2);
    m.sign('cartel', 18, 31).p('toro', 18, 23).p('toro', 24, 23).p('vend', 26, 37).F('leaf pine', 0, 0, 42, 32);
    return fin(m, 20, 37, { corredora: [30, 20, 'left'], canteros: [21, 16, 'down'], umebaa: [8, 25, 'right'], actorsam: [33, 28, 'down'] });
  },
  // Dazaifu al noroeste, río Naka con los puestos, Hakata al este
  fukuoka() {
    const m = new MB(44, 38, 'c');
    m.r('.', 0, 0, 19, 24).r('p', 5, 9, 11, 3).b('hall', 5, 4, 11, 5, { wall: 24, rh: 38, pod: 5, steps: 32, bell: 1, roof: 'hiwada', kind: 'bark', body: 'verm', id: 'maestro' }, { door: 5 }).r('p', 9, 12, 3, 12).r('~', 3, 15, 13, 4).vb('b', 9, 14, 3, 6, 'verm').tori(8, 22, 5, 48).T('sakura', 3, 9).T('sakura', 16, 9).p('toro', 7, 13).p('toro', 13, 13).r(',', 1, 20, 6, 3).r(',', 13, 20, 5, 3);
    m.r('~', 20, 0, 5, 38).r('c', 18, 0, 2, 38).r('c', 25, 0, 2, 38).r('a', 0, 25, 44, 3).hb('b', 19, 25, 7, 3, 'stone').r('a', 19, 25, 7, 3).r('p', 25, 8, 2, 16);
    est(m, 32, 9, 11, '博多駅', { H: 62, line: 'red' }).solid(27, 0, 17, 9).solid(43, 9, 1, 4); mod(m, 27, 3, 8, { H: 46, ramp: 'metal', awn: 'blue' }); mod(m, 35, 3, 9, { H: 50, awn: 'gold' }); mod(m, 27, 17, 6, { H: 58, awn: 'verm', door: 2, noren: 'red', signs: sg(-52, 50, 'red', 'gold'), id: 'tonkotsu' }); inn(m, 34, 17).solid(33, 17, 1, 4); mod(m, 39, 17, 5, { H: 54, awn: 'leaf' });
    m.b('hut', 28, 10, 3, 2, { noren: 'gold' }).b('hut', 28, 13, 3, 2, { noren: 'red' }).solid(27, 9, 5, 1);
    casa(m, 0, 29, 'gold'); mod(m, 5, 29, 7, { H: 56, awn: 'red' }); mod(m, 12, 29, 6, { H: 60, ramp: 'metal', awn: 'blue' }); mod(m, 27, 29, 8, { H: 62, awn: 'sakura', ramp: 'plaster' }); mod(m, 35, 29, 9, { H: 56, awn: 'gold' }); m.r('c', 0, 33, 20, 5).r('c', 25, 33, 19, 5).b('boat', 20, 34, 4, 1, {}, { walk: 1 }).b('hut', 3, 35, 3, 1, { noren: 'red' }).b('hut', 8, 35, 3, 1, { noren: 'blue' }).b('hut', 30, 35, 3, 1, { noren: 'verm' });
    m.sign('cartel', 31, 14).p('lamp', 26, 24).p('lamp', 18, 24).p('vend', 33, 22).F('leaf cedar', 0, 0, 19, 24); m.r('p', 0, 24, 18, 1);
    return fin(m, 37, 13, { yataisan: [27, 12, 'down'], opositor: [36, 23, 'left'], mentai: [6, 33, 'down'], marinera: [19, 33, 'right'] });
  },
  // Sanmachi al este del Miyagawa, puente rojo, Jin'ya y estación al oeste
  takayama() {
    const m = new MB(42, 38, 'c');
    m.r('~', 18, 0, 4, 38).r('p', 22, 0, 2, 38).hb('b', 17, 20, 6, 3, 'verm').hb('b', 17, 7, 6, 2, 'stone').r('p', 28, 1, 3, 32);
    [[24, 1, 'red'], [24, 6, 'blue'], [24, 11, 'gold'], [24, 24, 'leaf'], [24, 29, 'verm']].forEach(([x, y, n]) => casa(m, x, y, n, '', 4)); [[31, 1, 'gold'], [31, 12, 'red'], [31, 24, 'blue'], [31, 29, 'sakura']].forEach(([x, y, n]) => casa(m, x, y, n)); casa(m, 31, 6, 'copper', 'sakeya'); inn(m, 24, 16, 4); casa(m, 31, 17, 'leaf');
    m.r('.', 36, 0, 6, 38).r('e', 36, 10, 2, 2).r('w', 38, 9, 3, 4).r('w', 36, 22, 5, 2).r(',', 37, 25, 4, 6).r('w', 38, 24, 2, 1).b('carroza', 34, 34, 3, 2).r('p', 24, 33, 13, 1);
    est(m, 2, 4, 9, '高山駅', { line: 'gold' }).r('c', 0, 8, 17, 12); casa(m, 12, 3, 'red').solid(0, 0, 17, 3).solid(0, 3, 2, 5).solid(11, 3, 1, 5); mod(m, 0, 12, 7, { H: 44, awn: 'leaf' }); casa(m, 8, 12, 'gold');
    m.r('w', 2, 26, 13, 4).b('hall', 3, 21, 11, 5, { wall: 22, rh: 30, pod: 3, steps: 28, body: 'dark', roof: 'hiwada', id: 'maestro' }, { door: 5 }).r('.', 0, 31, 17, 7).r('w', 7, 30, 3, 8).r(',', 1, 32, 5, 4).r(',', 11, 32, 5, 4).r('w', 6, 33, 1, 2).r('w', 10, 33, 1, 2);
    for (const [y, n] of [[10, 'red'], [13, 'leaf'], [16, 'gold']]) m.b('hut', 15, y, 2, 1, { noren: n }); m.r('p', 14, 8, 1, 12).r('p', 17, 8, 1, 12).p('toro', 23, 5).p('toro', 23, 27).p('lamp', 17, 24).sign('cartel', 12, 9).T('maple', 15, 26).T('sakura', 15, 28).F('leaf maple', 0, 20, 2, 11).F('cedar leaf', 36, 0, 6, 38).F('leaf cedar', 0, 30, 17, 8);
    return fin(m, 6, 8, { asaichi: [17, 14, 'left'], matsuri: [33, 34, 'left'], sarubobo: [29, 11, 'down'], montanero: [13, 17, 'down'] });
  },
  // Aldea nevada de casas gasshō, río Shō y puente colgante
  shirakawa() {
    const m = new MB(42, 38, 'n');
    m.r('~', 0, 29, 42, 4).vb('B', 19, 28, 3, 6, 'wood').r('=', 19, 5, 3, 23).r('=', 6, 12, 30, 2).r('=', 6, 22, 30, 2); const g = (x, y, o, w = 6) => m.b('gassho', x, y, w, 4, { door: 2, ...o });
    g(6, 8, { noren: 'red', id: 'maestro' }, 7); g(24, 8, { noren: 'blue', text: '宿', id: 'ryokan' }); g(31, 8, {}); g(4, 18, { noren: 'gold', id: 'irori' }); g(12, 18, {}); g(24, 18, {}); g(31, 18, {});
    m.r('~', 13, 15, 4, 2).r('o', 24, 14, 6, 2).solid(24, 14, 6, 2).r(',', 1, 13, 4, 4).r(',', 36, 24, 5, 3).r(',', 23, 25, 7, 2).p('hombrenieve', 17, 14).p('hombrenieve', 30, 24).p('toro', 18, 21).p('toro', 22, 11);
    m.r('c', 0, 33, 42, 5); m.b('estacion', 24, 33, 7, 3, { door: 3, text: 'バス', line: 'copper', H: 36, id: 'metro' }).solid(31, 33, 11, 3).solid(0, 34, 17, 2).b('hut', 10, 34, 4, 2, { noren: 'red' }).b('hut', 4, 34, 4, 2, { noren: 'leaf' }).b('hut', 34, 34, 4, 2, { noren: 'gold' }).sign('cartel', 18, 34);
    m.T('abeto', 15, 9).T('abeto', 38, 13).F('abeto cedar', 0, 0, 42, 7).F('abeto', 0, 7, 3, 21).F('abeto', 38, 7, 4, 15);
    return fin(m, 27, 36, { nietonieve: [16, 23, 'down'], lenador: [37, 23, 'left'], etnologa: [22, 14, 'left'], techador: [15, 12, 'down'] }, [], { snow: 1 });
  },
  // Estación y ladrillo rojo al norte, reloj en el centro, parque Ōdōri al sur
  sapporo() {
    const m = new MB(44, 40, 'n');
    m.r('c', 0, 6, 44, 20).r('a', 20, 6, 4, 20).r('a', 0, 16, 44, 3).r('x', 20, 14, 4, 2).solid(0, 0, 44, 2); est(m, 16, 2, 12, '札幌駅', { H: 60, line: 'leaf' }); mod(m, 0, 2, 8, { H: 50, ramp: 'metal', awn: 'blue' }); mod(m, 8, 2, 8, { H: 56, awn: 'red' }); mod(m, 28, 2, 8, { H: 58, ramp: 'metal', awn: 'gold' }); mod(m, 36, 2, 8, { H: 52, awn: 'leaf' });
    m.b('ladrillo', 3, 9, 10, 4, { door: 5 }).r('n', 0, 8, 3, 6).r('n', 13, 8, 5, 6).solid(3, 9, 10, 4); m.til[12][8] = '#'; m.T('abeto', 0, 9).T('abeto', 14, 9).T('abeto', 16, 9); m.b('reloj', 27, 10, 5, 4, { door: 2, id: 'maestro' }).T('abeto', 25, 11).T('abeto', 32, 11); mod(m, 35, 10, 9, { H: 60, ramp: 'metal', awn: 'copper' });
    mod(m, 0, 20, 6, { H: 48, awn: 'gold', door: 3, noren: 'red', signs: sg(-42, 40, 'red', 'gold'), id: 'misoramen' }); inn(m, 7, 20); mod(m, 13, 20, 6, { H: 54, ramp: 'metal', awn: 'blue' }).solid(12, 20, 1, 4).solid(6, 20, 1, 4); mod(m, 25, 20, 7, { H: 52, awn: 'sakura' }); mod(m, 33, 20, 8, { H: 56, awn: 'red' }).solid(32, 20, 1, 4);
    m.r('p', 0, 30, 44, 2).b('nieve', 5, 27, 7, 3).b('nieve', 15, 27, 4, 3, { oso: 1 }).b('nieve', 26, 27, 6, 3).b('torre', 36, 25, 6, 5, { H: 124, a: 'verm', b: 'verm', clock: 1 }).p('hombrenieve', 13, 29).p('hombrenieve', 24, 29).p('spray', 21, 29).solid(21, 28, 2, 2);
    m.r(',', 3, 33, 8, 4).r(',', 28, 33, 8, 4).r('=', 20, 32, 3, 8).p('lamp', 19, 15).p('lamp', 24, 19).sign('cartel', 24, 7).p('vend', 27, 7).F('abeto', 0, 33, 44, 7, .9).F('abeto', 0, 38, 20, 2).F('abeto', 23, 38, 21, 2);
    return fin(m, 22, 6, { yukiko: [14, 31, 'up'], quitanieves: [25, 15, 'left'], ainu: [33, 31, 'up'], ganadero: [18, 25, 'down'] }, [], { snow: 1 });
  },
  // Shuri al este, Kokusai-dōri en el centro y playa al oeste
  naha() {
    const m = new MB(46, 38);
    m.r('~', 0, 0, 7, 38).r('Z', 7, 0, 4, 38).r('p', 27, 9, 17, 5).b('hall', 27, 3, 17, 6, { body: 'red', fill: 'red', panel: 'red', roof: 'verm', wall: 34, rh: 44, pod: 9, steps: 46, gable: 1, id: 'maestro' }, { door: 8 }).p('shisa', 30, 10).p('shisa', 40, 10).r('e', 33, 14, 4, 4).b('gate', 31, 15, 8, 3, { open: [2, 6], two: 1, roof: 'verm' }).r('p', 33, 18, 4, 3);
    m.r('c', 11, 20, 35, 7).r('a', 11, 22, 35, 3); mod(m, 12, 16, 6, { H: 50, awn: 'verm', ramp: 'plaster', signs: sg(-44, 44, 'sakura') }); casa(m, 18, 16, 'red', 'soba'); mod(m, 24, 16, 6, { H: 46, awn: 'gold' }); mod(m, 40, 16, 6, { H: 48, awn: 'blue' });
    casa(m, 12, 28, 'gold'); inn(m, 17, 28); mod(m, 22, 28, 6, { H: 52, awn: 'leaf', ramp: 'plaster' }); est(m, 30, 28, 9, '那覇空港', { line: 'blue' }).solid(28, 28, 2, 4).solid(39, 28, 7, 4).r('c', 11, 27, 35, 1).r('c', 11, 32, 35, 3); mod(m, 40, 28, 6, { H: 40, awn: 'sakura' });
    m.p('shisa', 11, 21).p('shisa', 11, 26).p('shisa', 29, 20).p('shisa', 39, 20).r('c', 28, 32, 2, 3).r(',', 13, 5, 7, 5).r('=', 11, 10, 16, 2).r('=', 20, 3, 2, 8).r(',', 23, 4, 3, 4); for (const [x, y] of [[8, 2], [8, 9], [8, 16], [8, 27], [8, 33], [13, 12], [18, 12], [23, 12], [15, 1], [40, 14]]) if (x !== 40) m.T('palma', x, y);
    m.r('k', 4, 22, 5, 2).b('boat', 1, 25, 4, 1, {}, { walk: 1 }).b('bote', 2, 13, 2, 1, {}, { walk: 1 }).p('rock', 6, 6).sign('cartel', 32, 33).p('vend', 28, 27).r('Z', 11, 35, 35, 3).p('bush_red', 25, 35).p('bush_red', 40, 35).T('palma', 14, 35).T('palma', 34, 35).F('palma leaf', 11, 0, 16, 16).F('leaf palma', 26, 0, 20, 21);
    return fin(m, 34, 32, { sanshin: [26, 21, 'down'], buceadora: [9, 23, 'left'], alfarero: [16, 27, 'down'], guiashuri: [36, 11, 'left'] }, [], { sea: 1 });
  },
  // Estación al sur, puente sagrado, avenida de cedros, pagoda y Tōshō-gū en lo alto
  nikko() {
    const m = new MB(38, 46);
    m.r('w', 9, 7, 20, 3).b('hall', 12, 2, 13, 5, { wall: 28, rh: 42, pod: 6, steps: 36, body: 'gold', panel: 'black', roof: 'copper', gable: 1, id: 'maestro' }, { door: 6 }).r('p', 17, 10, 4, 18).b('gate', 14, 11, 10, 3, { open: [3, 7], two: 1, roof: 'kawara' }).r('e', 17, 14, 4, 3).solid(9, 11, 5, 3).solid(24, 11, 5, 3).p('toro', 13, 8).p('toro', 24, 8);
    m.r('w', 7, 17, 25, 4).b('pagoda', 7, 21, 4, 5, { n: 5 }).solid(7, 21, 4, 5).b('hut', 25, 14, 6, 3, { noren: 'gold' }).p('monos', 28, 17).tori(16, 24, 6, 58, { ramp: 'stone', plate: 1 }).p('toro', 14, 21).p('toro', 23, 21).p('sake', 31, 20).r('w', 11, 26, 6, 1).r(',', 24, 22, 6, 5).r('w', 21, 23, 3, 2).r(',', 1, 17, 5, 5).r('w', 6, 19, 1, 1);
    m.r('~', 0, 29, 38, 5).vb('b', 16, 28, 5, 7, 'verm').p('rock', 5, 31).p('rock', 26, 30).p('rock', 31, 32); m.r('c', 0, 35, 38, 11); casa(m, 2, 36, 'red', 'yuba'); inn(m, 8, 36); casa(m, 31, 36, 'leaf', '', 6); est(m, 20, 36, 9, '日光駅', { line: 'copper' }).solid(0, 36, 2, 4).solid(7, 36, 1, 4).solid(29, 36, 2, 4).solid(37, 36, 1, 4); casa(m, 2, 42, 'gold').solid(0, 45, 38, 1);
    m.sign('cartel', 15, 35).p('vend', 14, 39).p('lamp', 18, 39).T('maple', 1, 27).T('maple', 33, 27).T('cedar', 13, 41).T('cedar', 32, 42).F('cedar', 0, 0, 38, 29);
    return fin(m, 24, 40, { mikonik: [20, 8, 'down'], tallista: [28, 18, 'down'], senderista: [19, 27, 'down'], profenik: [12, 18, 'right'] });
  },
  // Hachimangū al norte, Gran Buda al oeste, playa al sur
  kamakura() {
    const m = new MB(46, 42);
    m.r('p', 24, 8, 14, 3).b('hall', 25, 3, 12, 5, { wall: 26, rh: 40, pod: 6, steps: 36, roof: 'hiwada', kind: 'bark', bell: 1 }).r('e', 29, 11, 4, 4).r('p', 29, 15, 4, 11).tori(28, 21, 6, 56).r('~', 22, 16, 6, 4).r('~', 34, 16, 6, 4).p('toro', 28, 15).p('toro', 33, 15);
    m.r('p', 4, 11, 12, 6).b('daibutsu', 7, 6, 6, 5).solid(7, 6, 6, 5).b('hall', 15, 6, 6, 5, { wall: 20, rh: 28, pod: 4, steps: 22, body: 'wood', id: 'maestro' }, { door: 3 }).r('p', 14, 11, 8, 3).r('p', 9, 17, 3, 5).b('gate', 7, 17, 7, 3, { open: [2, 5] }).r('p', 7, 20, 14, 2).p('toro', 5, 12).p('toro', 14, 15);
    for (let x = 1; x < 7; x++) m.p('bush_blue', x, 19); for (let x = 15; x < 21; x++) m.p(x % 2 ? 'bush_blue' : 'bush_sakura', x, 19);
    m.r('c', 0, 22, 46, 10).r('t', 0, 30, 46, 1).b('tram', 34, 30, 5, 1).solid(34, 30, 5, 1); casa(m, 2, 24, 'blue', 'shirasu'); casa(m, 7, 24, 'red'); inn(m, 12, 24); est(m, 20, 24, 9, '鎌倉駅', { line: 'blue' }).solid(0, 24, 2, 4).solid(17, 24, 3, 4); casa(m, 34, 24, 'gold'); casa(m, 39, 24, 'leaf', '', 6).solid(33, 24, 1, 4).solid(45, 24, 1, 4).solid(29, 24, 1, 4);
    m.r('Z', 0, 32, 46, 5).r('~', 0, 37, 46, 5).b('boat', 6, 38, 4, 1, {}, { walk: 1 }).T('pine', 2, 32).T('pine', 42, 32).p('rock', 30, 36).r(',', 1, 13, 3, 4).r(',', 39, 10, 5, 5).r('p', 38, 9, 1, 3).r(',', 23, 12, 4, 3).r('p', 27, 12, 2, 1);
    m.sign('cartel', 30, 29).p('vend', 29, 28).p('lamp', 19, 28).F('leaf cedar', 0, 0, 24, 22).F('leaf maple sakura', 21, 0, 25, 22);
    return fin(m, 24, 28, { surf2: [18, 34, 'down'], ajisai: [18, 20, 'up'], enoden: [32, 29, 'down'], kyudo: [30, 18, 'left'], zenista: [10, 14, 'up'] }, [], { sea: 1 });
  },
};
