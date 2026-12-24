'use strict';
// ============================================================
//  PLANOS de js/japon2.js (norte arriba, basados en los sitios reales)
// ============================================================
Object.assign(PLANOS, {
  // Minato Mirai y su noria al norte, parque Yamashita al este, barrio chino al sur
  yokohama() {
    const m = new MB(46, 40, 'c');
    m.r('~', 0, 0, 46, 7).r('k', 0, 7, 46, 2).b('landmark', 1, 10, 6, 5).b('noria', 9, 11, 8, 3).b('almacen', 19, 10, 11, 4, { door: 5, text: '赤レンガ', noren: 'red', id: 'maestro' }).b('transat', 33, 4, 11, 2, {}, { walk: 1 });
    m.r('l', 32, 9, 14, 6).r('p', 32, 9, 14, 1).r('p', 37, 9, 3, 6).p('spray', 38, 12, 0).solid(37, 12, 3, 1).r(',', 41, 10, 5, 4).r(',', 32, 11, 4, 3).p('ginkgo', 35, 14);
    m.r('a', 0, 16, 46, 3).r('x', 6, 16, 3, 3).r('x', 24, 16, 3, 3).r('x', 37, 16, 3, 3); for (const x of [2, 12, 18, 30, 42]) m.p('lamp', x, 15);
    est(m, 2, 21, 10, '横浜駅', { line: 'blue' }).solid(0, 21, 2, 4); inn(m, 13, 21); mod(m, 19, 21, 6, { H: 62, ramp: 'metal', awn: 'blue' }).solid(12, 21, 1, 4).solid(18, 21, 1, 4);
    m.r('p', 30, 20, 4, 20).b('paifang', 28, 20, 8, 1, {}, { walk: 1 }).solid(28, 20).solid(35, 20).solid(25, 21, 3, 4); mod(m, 25, 22, 5, { H: 48, awn: 'gold', ramp: 'brick', door: 3, noren: 'red', id: 'nikuman' }); mod(m, 34, 22, 6, { H: 56, awn: 'red', signs: sg(-50, 44, 'gold', 'red') }); mod(m, 40, 22, 6, { H: 60, ramp: 'metal', awn: 'leaf' });
    mod(m, 24, 28, 6, { H: 52, awn: 'red', signs: sg(-46, 40, 'red', 'gold') }); mod(m, 34, 28, 6, { H: 50, awn: 'leaf', ramp: 'plaster', signs: sg(-44, 40, 'leaf', 'gold') }); mod(m, 40, 28, 6, { H: 58, awn: 'gold' }); for (const y of [26, 32, 35]) m.p('faroles', 29, y).p('faroles', 34, y);
    m.b('hall', 34, 33, 11, 5, { wall: 22, rh: 32, pod: 4, steps: 26, body: 'red', panel: 'red', roof: 'gold', text: '関帝' }).solid(34, 38, 12, 2).solid(24, 33, 5, 7);
    m.r('l', 0, 28, 22, 12).r('w', 0, 32, 24, 2).r('w', 10, 25, 3, 15).r(',', 1, 28, 7, 4).r(',', 14, 28, 7, 4).r(',', 1, 35, 7, 4).r('f', 14, 35, 6, 3).F('leaf sakura', 0, 27, 24, 13, .8); m.sign('cartel', 13, 26).p('vend', 18, 25);
    return fin(m, 7, 25, { marinero2: [31, 8, 'up'], farolera: [20, 15, 'down'], panadera: [33, 25, 'left'], locomotora: [16, 26, 'down'], pasteleraice: [22, 8, 'down'] }, [], { sea: 1 });
  },
  // Ōwakudani al norte, santuario y lago Ashi al oeste, pueblo termal al este
  hakone() {
    const m = new MB(44, 42);
    m.r('=', 15, 1, 16, 10); for (const [x, y] of [[16, 3], [19, 1], [28, 2], [29, 7], [16, 8]]) m.p('vapor', x, y); for (const [x, y] of [[18, 5], [22, 2], [27, 4], [30, 5], [25, 1]]) m.p('rock', x, y); m.b('hut', 22, 5, 4, 2, { noren: 'gold' });
    m.r('=', 22, 9, 3, 12).r('c', 12, 18, 32, 3).r('c', 24, 21, 20, 21);
    m.b('hall', 2, 10, 9, 5, { wall: 22, rh: 32, pod: 4, steps: 26, roof: 'copper', chigi: 1, id: 'maestro' }, { door: 4 }).r('w', 1, 15, 12, 4).p('toro', 3, 16).p('toro', 9, 16).r('Z', 0, 20, 23, 2).r('w', 5, 19, 3, 1);
    m.r('~', 0, 22, 22, 20).r('k', 14, 21, 3, 6).tori(3, 25, 6, 60).b('galeon', 5, 32, 10, 2, {}, { walk: 1 }).b('bote', 18, 24, 2, 1, {}, { walk: 1 }).r('Z', 22, 21, 2, 21);
    est(m, 26, 23, 10, '箱根湯本', { line: 'red' }).solid(24, 23, 2, 4); inn(m, 37, 23).solid(36, 23, 1, 4).solid(42, 23, 2, 4).p('ashiyu', 40, 28).solid(39, 28, 3, 1);
    m.r('~', 24, 30, 20, 2).vb('b', 30, 29, 3, 4, 'verm'); casa(m, 24, 34, 'gold', 'yosegi'); casa(m, 34, 34, 'red'); casa(m, 39, 34, 'leaf').p('toro', 29, 34).p('toro', 33, 34);
    m.r(',', 26, 11, 7, 5).r(',', 14, 12, 7, 4).r(',', 34, 9, 6, 6).r('=', 32, 13, 3, 6).r(',', 25, 39, 9, 3).r(',', 37, 39, 6, 3); m.sign('cartel', 27, 21).p('vend', 25, 28);
    m.T('pine', 1, 7).T('maple', 11, 13).F('cedar pine maple', 0, 0, 44, 19);
    return fin(m, 31, 27, { huevero: [24, 8, 'down'], capitanpirata: [15, 25, 'down'], corredorekiden: [18, 19, 'right'], banista: [38, 28, 'right'], guardaseki: [23, 13, 'down'] });
  },
  // Bosque sagrado y santuario al norte, río Isuzu, puente Uji y calle Okage al sur
  ise() {
    const m = new MB(40, 46);
    m.r('w', 10, 9, 19, 4).b('hall', 13, 4, 13, 5, { wall: 22, rh: 34, pod: 4, steps: 30, body: 'wood', panel: 'wood', roof: 'hiwada', kind: 'bark', chigi: 1, id: 'maestro' }, { door: 6 }).r('e', 18, 13, 4, 3).r('w', 18, 16, 4, 12).tori(17, 18, 6, 56, { ramp: 'wood', w: 5 });
    m.b('hut', 25, 21, 5, 2, { noren: 'gold' }).r('w', 22, 23, 9, 2).r('w', 8, 22, 10, 2).r(',', 3, 18, 6, 6).r(',', 31, 20, 6, 6).r(',', 9, 17, 6, 4).p('sake', 23, 17).p('sake', 24, 17).p('sake', 25, 17).r('w', 22, 18, 5, 1);
    m.r('~', 0, 28, 40, 5).vb('B', 18, 27, 4, 7, 'wood').tori(17, 26, 6, 58, { ramp: 'wood', w: 5 }).tori(17, 35, 6, 58, { ramp: 'wood', w: 5 }).p('rock', 5, 30).p('rock', 28, 31).p('rock', 34, 29);
    m.r('p', 0, 33, 40, 13).r('p', 17, 35, 6, 1); m.til[35][17] = m.til[35][22] = '#'; casa(m, 1, 36, 'red', 'akafuku'); casa(m, 6, 36, 'gold'); inn(m, 11, 36); est(m, 24, 36, 9, '伊勢市駅', { line: 'copper' }); casa(m, 34, 36, 'leaf').solid(33, 36, 1, 4).solid(39, 36, 1, 4).solid(0, 36, 1, 4).solid(23, 36, 1, 4);
    casa(m, 1, 42, 'blue'); casa(m, 6, 42, 'verm'); casa(m, 11, 42, 'red'); casa(m, 24, 42, 'gold'); casa(m, 29, 42, 'leaf'); casa(m, 34, 42, 'blue').solid(0, 45, 40, 1); m.sign('cartel', 23, 34).p('lamp', 16, 40).p('lamp', 23, 41).p('toro', 14, 26).p('toro', 25, 26);
    m.T('cedar', 15, 14).T('cedar', 23, 14).F('cedar leaf', 0, 0, 40, 28);
    return fin(m, 28, 40, { mikoise: [20, 11, 'down'], carpinteroise: [25, 23, 'up'], abuelaise: [15, 23, 'right'], amaperla: [20, 38, 'down'], peregrino: [9, 40, 'down'] });
  },
  // Kitano y sus casas occidentales al norte, Sannomiya en el centro, puerto al sur
  kobe() {
    const m = new MB(44, 40, 'c');
    m.r('.', 0, 0, 44, 14).r('p', 2, 9, 38, 2).b('ijinkan', 6, 5, 6, 4, { door: 2, ramp: 'brick', torre: 1, id: 'maestro' }).b('ijinkan', 17, 5, 6, 4, { door: 2, ramp: 'leaf', roof: 'kawara' }).b('ijinkan', 28, 5, 6, 4, { door: 3, ramp: 'white', roof: 'copper', torre: 1 }).r('e', 14, 11, 3, 3).r('c', 14, 14, 3, 5);
    m.r(',', 18, 11, 8, 3).r(',', 30, 11, 8, 3).r(',', 3, 11, 8, 3).r('f', 24, 6, 3, 3).p('lamp', 13, 8).p('lamp', 25, 11).p('lamp', 35, 8).F('leaf pine', 0, 0, 44, 14);
    mod(m, 0, 14, 7, { H: 58, awn: 'red' }); mod(m, 7, 14, 7, { H: 66, ramp: 'metal', awn: 'gold' }); mod(m, 17, 14, 8, { H: 60, ramp: 'brick', awn: 'copper', signs: sg(-54, 60, 'blue', 'gold') }); mod(m, 25, 14, 9, { H: 70, awn: 'blue' }); mod(m, 34, 14, 10, { H: 62, ramp: 'metal', awn: 'leaf' });
    m.r('a', 0, 19, 44, 3).r('x', 14, 19, 3, 3).r('x', 28, 19, 2, 3); est(m, 3, 23, 10, '三ノ宮駅', { line: 'blue' }).solid(0, 23, 3, 4).solid(13, 23, 2, 4); inn(m, 15, 23); mod(m, 21, 23, 7, { H: 54, awn: 'red', ramp: 'brick', door: 3, noren: 'red', id: 'kobebeef' }); mod(m, 30, 23, 7, { H: 64, ramp: 'metal', awn: 'gold' }); mod(m, 37, 23, 7, { H: 56, awn: 'sakura' }).solid(20, 23, 1, 4);
    m.r('l', 0, 29, 18, 5).r(',', 1, 30, 7, 4).r(',', 11, 30, 6, 4).r('k', 0, 34, 44, 2).r('~', 0, 36, 44, 4).b('transat', 3, 37, 11, 2, {}, { walk: 1 }).b('boat', 34, 37, 4, 1, {}, { walk: 1 }).b('portower', 23, 30, 3, 3).b('velas', 30, 29, 9, 4).T('palma', 19, 30).T('palma', 27, 30).T('palma', 41, 29).p('lamp', 18, 33).p('lamp', 29, 33); m.sign('cartel', 11, 28).p('vend', 20, 28);
    return fin(m, 8, 27, { jazzista: [27, 22, 'down'], turistakb: [15, 9, 'down'], pasteleraKb: [31, 28, 'left'], voluntario: [20, 34, 'down'], gruista: [32, 34, 'down'] }, [], { sea: 1 });
  },
  // La Garza Blanca en lo alto, foso, jardín Kōko-en y avenida Ōtemae hasta la estación
  himeji() {
    const m = new MB(42, 43);
    m.r('w', 11, 14, 20, 3).b('castillo', 14, 8, 13, 6, { n: 5, body: 'white', roof: 'stone', door: 6, id: 'maestro' }).b('yagura', 5, 10, 6, 4).b('yagura', 31, 10, 6, 4).r('w', 19, 17, 4, 4).b('porton', 17, 18, 8, 3, { open: [2, 6], two: 1, roof: 'stone' });
    m.r(',', 7, 14, 4, 5).r(',', 31, 14, 6, 5).r('w', 8, 19, 9, 1).r('w', 25, 19, 6, 1).r('w', 11, 17, 1, 3).r('w', 30, 17, 1, 3); m.r('~', 0, 22, 42, 3).vb('b', 19, 21, 4, 5, 'wood'); for (const x of [2, 7, 12, 25, 30, 35]) m.T('sakura', x, 20);
    m.r('c', 0, 25, 42, 18).r('a', 19, 27, 4, 7).r('x', 19, 30, 4, 2); m.r('.', 0, 26, 12, 9).r('~', 3, 28, 5, 3).r('w', 2, 31, 8, 2).r('w', 9, 27, 2, 6).r('w', 11, 31, 2, 1).p('koi', 5, 29, 0).p('toro', 2, 27).r(',', 1, 33, 8, 2).F('maple pine', 0, 25, 12, 10);
    mod(m, 13, 27, 5, { H: 50, awn: 'red' }); mod(m, 13, 33, 5, { H: 56, ramp: 'metal', awn: 'blue' }); inn(m, 24, 27); casa(m, 30, 27, 'gold', 'anago'); mod(m, 35, 27, 7, { H: 52, awn: 'leaf' }).solid(29, 27, 1, 4); mod(m, 24, 33, 7, { H: 60, awn: 'gold', ramp: 'metal' }); mod(m, 32, 33, 10, { H: 54, awn: 'red', ramp: 'brick' }).solid(31, 33, 1, 4);
    est(m, 16, 38, 10, '姫路駅', { line: 'blue' }).solid(0, 38, 13, 4).solid(29, 38, 13, 4); m.sign('cartel', 18, 26).p('lamp', 18, 32).p('lamp', 23, 32).p('vend', 23, 36).F('pine leaf', 0, 0, 42, 22);
    return fin(m, 21, 42, { guiahimeji: [16, 16, 'down'], ninja: [27, 19, 'up'], jardinerahj: [8, 32, 'up'], restaurador: [27, 15, 'left'], novatohj: [28, 31, 'down'] });
  },
  // Castillo en la colina, Dōgo Onsen al este, tranvía y templo de la peregrinación al sur
  matsuyama() {
    const m = new MB(44, 42, 'c');
    m.r('.', 0, 0, 23, 22).r('w', 4, 13, 14, 3).b('castillo', 6, 7, 9, 6, { n: 3, body: 'plaster', skirt: 1, roof: 'kawara', door: 4, id: 'maestro' }).r('e', 9, 16, 3, 6).r(',', 2, 16, 6, 5).r(',', 14, 16, 6, 5).r('w', 12, 18, 2, 1).r('w', 8, 18, 1, 1).F('pine leaf sakura', 0, 0, 23, 22);
    m.r('.', 23, 0, 21, 5).F('leaf cedar', 23, 0, 21, 5).r('p', 23, 11, 21, 4).b('dogo', 27, 5, 11, 6, { door: 5, id: 'ryokan' }).solid(27, 5, 11, 5).r('p', 31, 15, 3, 7); casa(m, 25, 16, 'gold', 'mikan', 6); casa(m, 34, 16, 'red'); casa(m, 39, 16, 'leaf').p('ashiyu', 41, 12).solid(40, 12, 3, 1).b('reloj', 23, 7, 3, 3, { door: 1 });
    m.r('a', 0, 22, 44, 1).r('t', 0, 23, 44, 1).r('a', 0, 24, 44, 1).b('tram', 26, 23, 5, 1).solid(26, 23, 5, 1);
    est(m, 3, 26, 10, '松山駅', { line: 'gold' }).solid(0, 26, 3, 4); mod(m, 14, 26, 6, { H: 50, awn: 'gold' }).solid(13, 26, 1, 4); mod(m, 22, 26, 6, { H: 56, ramp: 'metal', awn: 'red' }); casa(m, 28, 26, 'blue'); mod(m, 33, 26, 6, { H: 48, awn: 'leaf', ramp: 'plaster' }).solid(39, 26, 5, 4);
    m.r('.', 0, 31, 44, 11).r('c', 0, 30, 44, 2).r('w', 20, 32, 3, 10).r('w', 23, 36, 18, 3).b('hall', 29, 32, 9, 4, { wall: 20, rh: 28, pod: 4, steps: 22, body: 'wood' }).b('pagoda', 39, 32, 4, 4, { n: 3, body: 'wood' }).p('jizo', 25, 35).p('jizo', 26, 35).p('jizo', 27, 35);
    m.r(',', 2, 33, 8, 7).r(',', 12, 34, 7, 6).r('w', 10, 36, 10, 1).r(',', 25, 39, 14, 2); m.sign('cartel', 12, 30).p('vend', 21, 29).p('lamp', 30, 21).p('lamp', 34, 21).F('leaf maple', 0, 31, 44, 11);
    return fin(m, 8, 30, { banquero: [29, 13, 'down'], haikuista: [13, 14, 'left'], peregrina88: [28, 37, 'up'], maquinista: [24, 21, 'down'], estudiantemt: [36, 12, 'left'] });
  },
  // Parque de la Paz al norte, puente de los Anteojos, Dejima junto al puerto e iglesia de Ōura en la colina
  nagasaki() {
    const m = new MB(46, 42, 'c');
    m.r('~', 0, 16, 9, 26).r('l', 0, 0, 23, 16).r('p', 6, 7, 9, 8).b('heiwa', 8, 5, 5, 3).p('spray', 10, 11, 0).solid(9, 11, 3, 1).r(',', 1, 7, 4, 6).r(',', 17, 1, 5, 6).r(',', 17, 11, 4, 3).r('p', 15, 8, 8, 2).r('p', 12, 14, 3, 3).F('leaf sakura', 0, 0, 23, 7).F('leaf', 0, 7, 6, 8, .7);
    m.r('~', 23, 0, 3, 19).r('~', 9, 16, 17, 3).r('b', 22, 8, 5, 2).b('megane', 22, 10, 5, 1, {}, { walk: 1 }).vb('b', 12, 15, 3, 5, 'stone');
    m.r('a', 9, 20, 37, 1).r('t', 9, 21, 37, 1).r('a', 9, 22, 37, 1).b('tram', 20, 21, 5, 1).solid(20, 21, 5, 1); est(m, 28, 14, 10, '長崎駅', { line: 'red' }).solid(26, 14, 2, 4); mod(m, 39, 14, 7, { H: 58, ramp: 'metal', awn: 'blue' }).solid(38, 14, 1, 4);
    inn(m, 28, 4); casa(m, 34, 4, 'red'); mod(m, 39, 4, 7, { H: 46, awn: 'gold' }).solid(33, 4, 1, 4).solid(26, 0, 20, 4).solid(26, 4, 2, 4); m.r('l', 34, 10, 12, 3).r(',', 36, 10, 8, 3).p('lamp', 27, 11);
    m.r('p', 10, 24, 14, 9); casa(m, 11, 25, 'gold', 'castella'); casa(m, 17, 25, 'blue').p('lamp', 10, 30).p('lamp', 22, 30).r('k', 9, 33, 15, 2).r('~', 9, 35, 15, 7).b('transat', 9, 37, 11, 2, {}, { walk: 1 }).b('boat', 3, 26, 4, 1, {}, { walk: 1 });
    m.r('.', 24, 24, 22, 18).r('p', 25, 23, 3, 14).r('p', 28, 33, 17, 2).b('oura', 32, 28, 6, 5, { door: 2, id: 'maestro' }).b('ijinkan', 38, 36, 7, 4, { door: 3, ramp: 'white', roof: 'kawara' }).r('p', 28, 35, 3, 6).r('p', 30, 40, 15, 2).r('f', 32, 36, 5, 3).r(',', 40, 27, 5, 5).r('p', 39, 30, 1, 3).r(',', 25, 37, 3, 4).p('lamp', 28, 32).p('lamp', 38, 35).F('leaf pine', 24, 24, 22, 18);
    m.sign('cartel', 27, 19).p('vend', 27, 13);
    return fin(m, 33, 18, { voluntariang: [13, 10, 'left'], fotografo2: [27, 9, 'left'], interprete: [16, 31, 'down'], cocinerang: [34, 9, 'down'], monjang: [31, 34, 'right'] }, [], { sea: 1 });
  },
  // Fuerte en estrella al nordeste, mercado de la mañana y puerto al oeste, iglesias en la cuesta al sur
  hakodate() {
    const m = new MB(46, 42, 'c');
    m.r('~', 0, 0, 11, 29).r('.', 26, 0, 20, 18);
    // foso en forma de estrella de cinco puntas
    for (let y = 0; y < 17; y++) for (let x = 26; x < 46; x++) { const dx = x - 35, dy = (y - 8) * 1.08, a = Math.abs((((Math.atan2(dx, -dy) / Math.PI * 2.5) % 1) + 1.5) % 1 - .5) * 2, r = Math.hypot(dx, dy), R = 9.6 - 3.4 * a; if (r <= R) m.r(r <= R * .68 ? '.' : '~', x, y, 1, 1); }
    m.r('.', 32, 4, 7, 7).b('hall', 32, 4, 7, 4, { wall: 20, rh: 26, pod: 3, steps: 24, body: 'dark', id: 'maestro' }, { door: 3 }).r('w', 32, 8, 7, 2).r('w', 34, 10, 3, 2).vb('b', 34, 11, 3, 7, 'wood').b('goryo', 41, 17, 3, 3); for (const [x, y] of [[26, 0], [43, 0], [26, 15], [30, 15], [38, 15]]) m.T('sakura', x, y).F('leaf', 26, 0, 20, 17);
    est(m, 14, 13, 10, '函館駅', { line: 'leaf' }).solid(24, 13, 2, 4).solid(12, 13, 2, 4); m.r('k', 11, 0, 1, 29); for (const [x, y, n] of [[13, 2, 'red'], [18, 2, 'blue'], [13, 7, 'gold'], [18, 7, 'leaf']]) m.b('hut', x, y, 4, 2, { noren: n }); m.solid(23, 0, 3, 11).solid(12, 0, 11, 1).r('c', 24, 11, 3, 2);
    m.r('c', 26, 18, 20, 2).r('a', 11, 20, 35, 1).r('t', 11, 21, 35, 1).r('a', 11, 22, 35, 1).b('tram', 34, 21, 5, 1).solid(34, 21, 5, 1); m.solid(25, 15, 1, 2);
    m.b('almacen', 12, 24, 10, 4, { door: 4, text: '金森倉庫', noren: 'gold', id: 'melon' }); inn(m, 26, 24); mod(m, 32, 24, 7, { H: 46, awn: 'red', ramp: 'plaster' }); casa(m, 40, 24, 'leaf', '', 6).solid(31, 24, 1, 4).solid(39, 24, 1, 4);
    m.b('transat', 0, 20, 10, 2, {}, { walk: 1 }).b('boat', 4, 9, 4, 1, {}, { walk: 1 }).b('bote', 7, 14, 2, 1, {}, { walk: 1 });
    m.r('.', 0, 29, 46, 13).r('c', 11, 28, 35, 2).r('p', 22, 23, 3, 19).r('p', 25, 37, 18, 2).b('ortodoxa', 27, 32, 7, 5, { door: 1 }).b('oura', 36, 32, 6, 5, { door: 2 }).r('p', 8, 36, 14, 2).r('w', 4, 34, 6, 6).r(',', 11, 31, 9, 5).r(',', 11, 38, 10, 3).r(',', 27, 39, 14, 3).p('lamp', 21, 31).p('lamp', 25, 31).p('lamp', 21, 39).F('leaf cedar', 0, 29, 46, 13);
    m.sign('cartel', 21, 17).p('vend', 24, 17);
    return fin(m, 19, 17, { pescaderahk: [16, 10, 'down'], fotonoche: [6, 37, 'left'], soldadohk: [33, 9, 'down'], monjehk: [26, 37, 'down'], repartidorhk: [28, 29, 'left'] }, [], { sea: 1 });
  },
});

