'use strict';
// ============================================================
//  MONUMENTOS de la tercera ruta (Aomori, Hiraizumi, Kōya-san, Izumo,
//  Kumamoto y Yakushima) y fondos de sus retos
// ============================================================
const thatchL = (x, y, u, v, X, Y) => T5(u * u > .86 ? 1 : Y % 4 === 3 ? 1 : (X * 3 + Y * 7) % 11 === 0 ? 4 : u < -.1 ? 3 : 2);
Object.assign(ST, {
  // torre de seis postes de Sannai-Maruyama
  jomon: { h: () => 146, m: 6, fn(P, W) {
    const xs = [8, W / 2, W - 8], dk = [-46, -88, -128]; xs.forEach(x => P.part().cap(x, -138, x, -8, 3, 3.6, 'bark', { b: -.14 })); xs.forEach(x => P.part().cap(x + 3, -132, x + 3, -6, 2, 2.4, 'bark', { b: -.24 }));
    dk.forEach(y => { P.part().rect(1, y, W - 2, 5, 'wood', (x, b) => T5(b < 1 ? 4 : b > 3 ? 1 : x % 7 < 1 ? 1 : 3)); P.rect(3, y + 5, W - 6, 2, 'dark', T5(1)); });
    P.line(14, -6, 14, -44, 'wood', T5(4), .7).line(20, -6, 20, -44, 'wood', T5(4), .7); for (let y = -10; y > -44; y -= 5) P.line(14, y, 20, y, 'wood', T5(4), .5); xs.forEach(x => P.part().cap(x, 0, x, -10, 4.4, 3.8, 'bark', { b: .02 }));
  } },
  // casa semienterrada con cubierta de paja; muy ancha, es la gran casa comunal
  tateana: { h: W => (W > 100 ? 70 : 54), m: 8, fn(P, W, D, o) {
    const c = W / 2, H = W > 100 ? 58 : 46, r = W > 100 ? W * .3 : W * .12; P.part().poly([[-4, 0], [c - r, -H], [c + r, -H], [W + 4, 0]], 'hiwada', { l: thatchL }); P.part().rect(c - r - 3, -H - 4, r * 2 + 6, 6, 'bark', (x, y) => T5(y < 1 ? 4 : x % 9 < 2 ? 1 : 2));
    for (let x = c - r + 2; x <= c + r; x += Math.max(8, r)) P.line(x - 3, -H - 8, x + 3, -H + 1, 'bark', T5(1), .8).line(x + 3, -H - 8, x - 3, -H + 1, 'bark', T5(2), .8);
    if (o.door !== undefined) { const d = o.door * 16 + 8; P.part().poly([[d - 14, 0], [d, -30], [d + 14, 0]], 'hiwada', { l: (x, y, u) => T5(Math.abs(u) > .7 ? 4 : 3) }); door(P, d, 0, 14, 17, { ramp: 'bark', noren: o.noren }); }
  } },
  // carroza iluminada del Nebuta: un guerrero de papel
  nebuta: { h: () => 84, m: 8, fn(P, W) {
    const c = W / 2; P.rect(0, -14, W, 14, 'black', (x, y) => T5(y < 1 ? 3 : 1)).rect(3, -22, W - 6, 9, 'glow', (x, y) => T5(x % 10 < 1 ? 1 : 3)); for (let x = 9; x < W - 6; x += 12) P.part().ell(x, -7, 3, 3.6, 'red', { b: .1 });
    P.part().ell(c - 20, -34, 17, 12, 'blue', { b: .16 }).part().ell(c + 21, -36, 18, 13, 'leaf', { b: .16 }).part().ell(c, -38, 20, 16, 'red', { b: .18 }); P.part().cap(c + 14, -44, c + 36, -66, 5, 4, 'skin', { b: .1 }).part().cap(c - 14, -44, c - 34, -50, 5, 4, 'skin', { b: .1 }); P.line(c + 34, -80, c + 40, -48, 'white', T5(4), 1.2);
    P.part().ell(c, -58, 13, 13, 'skin', { b: .14 }); P.part().ell(c, -69, 14, 7, 'black', { b: .02 }).ell(c, -77, 5, 4, 'black'); [-1, 1].forEach(s => { P.line(c + s * 9, -64, c + s * 3, -61, 'black', T5(0), 1); P.ell(c + s * 5, -58.5, 2.6, 2, 'white', { k: 0, b: .3 }).dot(c + s * 5, -58.5, 'black', .1); P.line(c + s * 8, -53, c + s * 11, -57, 'red', T5(2), .8); }); P.line(c - 5, -51, c + 5, -51, 'red', T5(1), 1.1);
    for (let i = 0; i < 9; i++) P.part().ell(8 + i * (W - 16) / 8, -26 - (i % 2) * 3, 5, 4, ['gold', 'sakura', 'blue'][i % 3], { b: .2 });
  } },
  // edificio triangular ASPAM, junto a la bahía
  aspam: { h: () => 138, m: 4, fn(P, W) { const c = W / 2; P.part().poly([[0, 0], [c, -130], [W, 0]], 'white', { l: (x, y, u, v, X, Y) => T5(Y % 9 < 3 ? (u < 0 ? 2 : 1) : u < -.5 ? 4 : u < .4 ? 3 : 2) }); P.part().poly([[c - 17, 0], [c, -44], [c + 17, 0]], 'glass', { l: (x, y, u, v, X, Y) => T5(X % 7 < 1 || Y % 9 < 1 ? 1 : 3) }); P.part().poly([[c - 9, -96], [c, -120], [c + 9, -96]], 'glass', { l: T5(3) }); } },
  // Gran Pagoda de Kōya-san: dos pisos, cuerpo redondo entre ellos
  daito: { h: () => 172, m: 14, fn(P, W, D, o) {
    const c = W / 2; stonebase(P, 0, W, 10); P.rect(6, -46, W - 12, 36, 'plaster', T5(3)); for (let i = 0; i <= 5; i++) { P.part(); colm(P, 8 + i * (W - 16) / 5, -46, -10, 5, 'verm'); } for (let i = 0; i < 5; i++) P.part().rect(13 + i * (W - 16) / 5, -37, (W - 16) / 5 - 10, 24, i === 2 ? 'dark' : 'leaf', a => T5(a % 3 < 1 ? 0 : 1)); P.part(); beam(P, 4, -46, W - 8, 4, 'verm'); steps(P, c - 13, 26, 10); rafters(P, -2, -51, W + 4, 6);
    P.part().ell(c, -76, c * .6, 15, 'white', { b: .06 }); roof(P, c, c + 13, -76, -48, { rh: c - 20, up: 6 }); P.part().rect(c - c * .5, -100, c, 18, 'plaster', T5(3)); for (let i = 0; i <= 6; i++) colm(P, c - c * .5 + i * c / 6, -100, -82, 3, 'verm'); beam(P, c - c * .56, -84, c * 1.12, 3, 'verm'); rafters(P, c - c * .72, -106, c * 1.44, 6); roof(P, c, c + 6, -136, -103, { rh: 9, up: 7 });
    P.part().rect(c - 4, -143, 8, 5, 'gold', T5(2)).rect(c - 1, -164, 2, 24, 'gold', x => T5(x < 1 ? 4 : 2)); for (let i = 0; i < 5; i++) P.rect(c - 4 + i * .4, -146 - i * 3, 8 - i * .8, 1, 'gold', T5(3)); [-1, 1].forEach(s => P.line(c, -160, c + s * (c + 1), -108, 'metal', T5(2), .3)); P.ell(c, -166, 2, 2, 'gold', { b: .2 });
  } },
  // sala con la gran cuerda de paja de Izumo
  kagura: { h: () => 116, m: 14, fn(P, W, D, o) {
    ST.hall.fn(P, W, D, { wall: 42, rh: 46, pod: 6, steps: 0, body: 'wood', roof: 'copper', doors: false, fill: 'dark' }); const c = W / 2, w = W * .4, y = -34; for (let i = -40; i <= 40; i++) { const t = i / 40; P.part().ell(c + t * w, y + 3 * t * t * -1.4, 4, 9.5 - 5.5 * t * t, 'sand', { b: i % 3 === 0 ? -.12 : .04 }); }
    [-.5, 0, .5].forEach(k => { const x = c + k * w; P.part().poly([[x - 5, y + 5], [x + 5, y + 5], [x + 8, y + 23], [x - 8, y + 23]], 'sand', { l: (a, b, u, v, X) => T5(v < .16 ? 1 : X % 3 < 1 ? 1 : 3) }); }); [-.27, .27].forEach(k => { const x = c + k * w; [[0, 0], [3, 6], [0, 12]].forEach(([dx, dy]) => P.part().rect(x + dx - 3, y + 6 + dy, 6, 7, 'white', T5(4))); });
  } },
  // islote de la playa de Inasa con su pequeño torii
  benten: { h: () => 66, m: 6, fn(P, W) { const c = W / 2; [[c - 13, -9, 18, 13], [c + 12, -9, 19, 14], [c, -18, 21, 17], [c + 6, -30, 13, 11]].forEach(([x, y, a, b]) => P.part().ell(x, y, a, b, 'stone', { b: -.1, rag: .12 })); P.part().ell(c - 10, -29, 8, 5, 'pine').ell(c + 17, -24, 7, 5, 'pine'); P.part().rect(c - 3, -50, 2, 13, 'stone', T5(3)).rect(c + 9, -50, 2, 13, 'stone', T5(3)).rect(c - 6, -53, 20, 3, 'stone', T5(4)).rect(c - 3, -47, 14, 1.6, 'stone', T5(3)); for (let i = 0; i < 9; i++) P.ell(i * W / 8, -1, 5, 1.6, 'white', { b: .2 }); } },
  // el pequeño Fuji de hierba de Suizenji
  fujimini: { h: () => 62, m: 6, fn(P, W) { const c = W / 2; P.part().poly([[-4, 0], [c - 14, -36], [c - 6, -54], [c + 6, -54], [c + 14, -36], [W + 4, 0]], 'grass', { l: (x, y, u, v, X, Y) => T5((X * 5 + Y * 3) % 17 === 0 ? 2 : u < -.3 ? 4 : u < .45 ? 3 : 2) }); [[10, 0], [W - 14, 0], [c + 20, -2]].forEach(([x, y]) => P.part().ell(x, y - 4, 6, 5, 'pine')); } },
  // grúa de las obras del castillo
  grua: { h: () => 150, m: 40, fn(P, W) { const c = W / 2, x0 = c - 4; for (let y = 0; y > -120; y -= 8) P.line(x0, y, x0 + 8, y - 8, 'gold', T5(2), .5).line(x0 + 8, y, x0, y - 8, 'gold', T5(3), .5); P.rect(x0 - 1, -122, 2, 122, 'gold', T5(3)).rect(x0 + 8, -122, 2, 122, 'gold', T5(1)); P.part().rect(-34, -126, W + 66, 4, 'gold', (x, y) => T5(y < 1 ? 4 : x % 8 < 1 ? 1 : 2)); P.part().rect(W + 16, -124, 13, 11, 'concrete', T5(1)).rect(c - 6, -138, 12, 13, 'gold', T5(3)).rect(c - 4, -135, 7, 6, 'glass', T5(3)); P.line(-22, -122, -22, -88, 'black', T5(1), .4); P.part().rect(-28, -88, 12, 9, 'stone', T5(3)); P.part().rect(0, -8, W, 8, 'concrete', (x, y) => T5(y < 1 ? 4 : 2)); } },
  // el gran cedro de Yakushima
  granced: { h: () => 152, m: 34, fn(P, W) {
    const c = W / 2, tx = (x, y, u, v, X, Y) => ((X + Math.round(Math.sin(Y / 9) * 2)) % 5 === 0 ? -.2 : (X * 7 + (Y >> 3) * 5) % 13 === 0 ? .14 : 0);
    [[-26, 2], [-12, 5], [12, 5], [28, 2]].forEach(([d, y]) => P.part().cap(c + d * .5, -34, c + d * 1.5, -y, 13, 7, 'bark', { tex: tx, b: -.05 })); P.part().cap(c, -8, c - 3, -84, W * .42, W * .33, 'bark', { tex: tx }); P.part().cap(c - 14, -72, c - 36, -104, 11, 5, 'bark', { tex: tx, b: -.04 }).part().cap(c + 13, -74, c + 32, -110, 12, 5, 'bark', { tex: tx, b: -.08 }).part().cap(c, -78, c + 2, -124, 15, 6, 'bark', { tex: tx });
    P.part().ell(c - 8, -46, 7, 12, 'dark', { b: -.2 }).part().ell(c + 17, -30, 6, 9, 'dark', { b: -.2 }); [[-27, -12, 12, 5], [22, -9, 14, 5], [-20, -58, 9, 5], [18, -66, 9, 4], [2, -24, 9, 4]].forEach(([x, y, a, b]) => P.part().ell(c + x, y, a, b, 'moss', { rag: .3 }));
    [[-42, -106, 22, 12], [-20, -119, 24, 14], [4, -132, 27, 16], [30, -120, 25, 14], [44, -105, 20, 11], [-6, -110, 18, 8], [20, -102, 15, 7]].forEach(([x, y, a, b]) => P.part().ell(c + x, y, a, b, 'cedar', { rag: .28, tex: (q, r, m, n, X, Y) => ((X * 3 + Y * 5) % 11 < 2 ? .14 : 0) }));
  } },
});
Object.assign(PROP, {
  manzano: [32, 40, P => { P.cap(0, 0, 0, -16, 2.6, 2, 'bark'); [[-6, -20, 8], [6, -20, 8], [0, -28, 9]].forEach(([x, y, r]) => P.part().ell(x, y, r, r * .85, 'leaf', { rag: .2 })); [[-9, -18], [-3, -24], [4, -17], [9, -23], [1, -32], [-6, -30]].forEach(([x, y]) => P.part().ell(x, y, 2.1, 2.1, 'red', { b: .12 })); }],
  loto: [28, 24, P => { [[-7, -3, 6], [6, -2, 6], [0, -7, 5]].forEach(([x, y, r]) => P.part().ell(x, y, r, r * .45, 'leaf', { b: .06 })); P.line(1, -5, 1, -13, 'leaf', T5(2), .6); [[-3, -13], [5, -13], [1, -15]].forEach(([x, y], i) => P.part().ell(x, y, 2.6, 4, 'sakura', { b: .08 + i * .04, rot: (i - .5) * .4 })); }],
  estela: [18, 34, P => { P.rect(-7, -5, 14, 5, 'stone', (x, y) => T5(y < 1 ? 4 : 1)); P.part().poly([[-5, -4], [5, -4], [4, -28], [0, -31], [-4, -29]], 'stone', { l: (x, y, u) => T5(u < -.5 ? 4 : u < .5 ? 3 : 1) }); for (let y = -25; y < -8; y += 4) P.rect(-1, y, 2, 2, 'stone', T5(0)); }],
  gorin: [18, 34, P => { P.rect(-7, -7, 14, 7, 'stone', (x, y) => T5(y < 1 ? 4 : 2)); P.part().ell(0, -12, 5.4, 5.4, 'stone'); P.part().poly([[-8, -17], [8, -17], [3, -23], [-3, -23]], 'stone', { l: (x, y, u, v) => T5(v > .7 ? 1 : 3) }); P.part().ell(0, -25, 3.4, 2.4, 'stone').part().ell(0, -28.5, 2.2, 3, 'stone', { b: .1 }); P.part().ell(-4, -6, 4, 2, 'moss').ell(4, -17, 3, 1.4, 'moss'); }],
  tortuga: [26, 16, P => { [[-9, -2], [8, -2], [-5, -1], [5, -1]].forEach(([x, y]) => P.part().ell(x, y, 4, 1.8, 'sand', { b: -.1 })); P.part().ell(0, -5, 8.5, 5, 'wood', { tex: (x, y) => ((Math.round(x) + Math.round(y)) % 4 === 0 ? -.18 : 0) }); P.part().ell(-10, -5, 3, 2.4, 'sand').dot(-11, -6, 'black', .1); }],
  mono: [18, 24, P => { P.cap(5, -2, 8, -7, 1.4, 1, 'wood'); P.part().ell(0, -6, 6, 6.4, 'wood', { b: .06 }); P.part().ell(0, -14, 5.4, 5, 'wood', { b: .1 }).part().ell(0, -13.4, 3.5, 3.4, 'skin', { b: -.02 }); P.dot(-2, -14, 'black', .1).dot(1.6, -14, 'black', .1); [-4, 4].forEach(x => P.part().ell(x, -2, 2.6, 1.8, 'wood')); }],
});
Object.assign(FONDOS, {
  aomori: { sky: 'sky', ridge: ['pine', 22], trees: 'leaf', put: [['tateana', 9, 4, { door: 4 }, 20, 6], ['jomon', 4, 3, {}, 150, 14]], floor: 'lawn' }, hiraizumi: { sky: 'sky', trees: 'maple', put: [['hall', 7, 5, { wall: 24, rh: 34, pod: 6, steps: 28, body: 'gold', panel: 'gold', fill: 'gold', roof: 'copper' }, 64, 8]], floor: 'moss' },
  koyasan: { sky: 'haze', ridge: ['cedar', 30], trees: 'cedar', put: [['daito', 7, 6, {}, 64, 66]], floor: 'stone' }, izumo: { sky: 'dusk', ridge: ['pine', 22], trees: 'pine', put: [['kagura', 10, 5, {}, 40, 8]], floor: 'sand' },
  kumamoto: { sky: 'sky', put: [['castillo', 9, 5, { n: 3, body: 'dark', roof: 'kawara' }, 48, 74]], trees: 'leaf', floor: 'lawn' }, yakushima: { sky: 'haze', ridge: ['cedar', 34], trees: 'cedar', put: [['granced', 6, 4, {}, 72, 96]], floor: 'moss' },
});
