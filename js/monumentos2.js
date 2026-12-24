'use strict';
// ============================================================
//  MONUMENTOS de la segunda ruta (Yokohama, Hakone, Ise, Kobe, Himeji,
//  Matsuyama, Nagasaki y Hakodate) y fondos de sus retos
// ============================================================
const TAU_ = Math.PI * 2;
const brickL = (a, y, X, Y) => T5(y < 1 ? 4 : Y % 4 === 0 || (X + (Y >> 2 & 1) * 4) % 8 === 0 ? 1 : 2);
const boards = (a, y) => T5(y % 5 < 1 ? 2 : 3);
Object.assign(ST, {
  // rascacielos de Minato Mirai
  landmark: { h: () => 184, m: 4, fn(P, W) {
    const c = W / 2; P.part().poly([[3, 0], [W - 3, 0], [W - 13, -150], [13, -150]], 'concrete', { l: (x, y, u, v, X, Y) => T5(Y % 6 < 2 ? (u > .5 ? 1 : 2) : X % 7 < 1 ? 2 : u < -.6 ? 4 : u > .6 ? 2 : 3) });
    P.part().poly([[10, -148], [W - 10, -148], [W - 15, -172], [15, -172]], 'metal', { l: (x, y, u) => T5(Math.round(x) % 6 < 1 ? 1 : u < 0 ? 4 : 3) }); [18, W - 18].forEach(x => P.part().rect(x - 3, -178, 6, 9, 'concrete', T5(3)));
    P.part().rect(0, -26, W, 26, 'glass', x => T5(x % 12 < 1 ? 0 : 3)).rect(-1, -30, W + 2, 5, 'metal', (x, y) => T5(y < 1 ? 4 : 2));
  } },
  // noria con reloj digital
  noria: { h: () => 136, m: 4, fn(P, W) {
    const c = W / 2, y0 = -74, r = 56; [-1, 1].forEach(s => P.part().cap(c, y0, c + s * 30, 0, 2, 2.4, 'white')); P.part();
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU_; P.line(c, y0, c + Math.cos(a) * r, y0 + Math.sin(a) * r, 'metal', T5(3), .5); }
    for (let i = 0; i < 260; i++) { const a = i / 260 * TAU_; P.dot(c + Math.cos(a) * r, y0 + Math.sin(a) * r, 'white', T5(4)).dot(c + Math.cos(a) * (r - 1), y0 + Math.sin(a) * (r - 1), 'metal', T5(2)).dot(c + Math.cos(a) * (r - 7), y0 + Math.sin(a) * (r - 7), 'white', T5(3)); }
    for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * TAU_; P.part().ell(c + Math.cos(a) * r, y0 + Math.sin(a) * r + 2, 3.6, 4, ['red', 'gold', 'leaf', 'blue', 'sakura'][i % 5], { b: .1 }); }
    P.part().rect(c - 25, y0 - 7, 50, 14, 'black', T5(1)).text('21:00', c, y0, 9, 'glow', T5(4)); P.part().rect(c - 34, -10, 68, 10, 'concrete', (x, y) => T5(y < 1 ? 4 : 2));
  } },
  // almacenes de ladrillo rojo junto al puerto
  almacen: { h: () => 74, m: 5, fn(P, W, D, o) {
    P.rect(0, -44, W, 44, 'brick', brickL); P.light(0, -44, W, 44, -.04); for (let y = -38; y < -20; y += 15) for (let x = 7; x < W - 10; x += 16) P.part().rect(x - 1, y - 1, 10, 11, 'plaster', T5(2)).rect(x, y, 8, 9, 'glass', T5(2));
    const n = o.n || 2, g = W / n; for (let i = 0; i < n; i++) P.part().poly([[i * g - 3, -42], [i * g + g / 2, -64], [(i + 1) * g + 3, -42]], 'verm', { l: (x, y, u, v, X, Y) => T5(v > .86 ? 0 : Y % 4 === 0 ? 1 : u < 0 ? 3 : 2) }).poly([[i * g + 8, -43], [i * g + g / 2, -58], [(i + 1) * g - 8, -43]], 'brick', { l: (x, y, u, v, X, Y) => brickL(0, 5, X, Y) }).part().ell(i * g + g / 2, -49, 3.4, 3.4, 'white', { b: .2 });
    if (o.text) { P.part().rect(W / 2 - 34, -30, 68, 12, 'dark', T5(1)); P.text(o.text, W / 2, -24, 9, 'gold', T5(4)); }
    for (let x = 12; x < W - 16; x += 32) if (Math.abs(x + 7 - (o.door * 16 + 8)) > 16) P.part().rect(x, -17, 14, 17, 'leaf', a => T5(a % 7 < 1 ? 0 : 1)); door(P, o.door * 16 + 8, 0, 14, 19, { ramp: 'metal', noren: o.noren });
  } },
  // transatlántico amarrado (Hikawa Maru)
  transat: { h: () => 74, m: 8, fn(P, W) {
    P.poly([[-4, -22], [W + 4, -26], [W - 6, 0], [8, 0]], 'black', { l: (x, y, u, v) => T5(v < .12 ? 4 : v > .82 ? 0 : 1) }).rect(8, -4, W - 16, 4, 'red', T5(2)); for (let x = 14; x < W - 12; x += 9) P.part().ell(x, -14, 1.6, 1.6, 'glow', { b: .2 });
    P.part().rect(18, -36, W - 44, 13, 'white', (x, y) => T5(y < 1 ? 4 : y > 11 ? 1 : 3)).rect(28, -46, W - 74, 11, 'white', (x, y) => T5(y < 1 ? 4 : y > 9 ? 1 : 3)); for (let x = 24; x < W - 32; x += 8) P.rect(x, -32, 4, 4, 'glass', T5(2)); for (let x = 33; x < W - 50; x += 8) P.rect(x, -43, 4, 4, 'glass', T5(2));
    P.part().rect(W / 2 - 14, -66, 14, 21, 'black', x => T5(x < 3 ? 3 : x > 10 ? 0 : 1)).rect(W / 2 - 14, -60, 14, 3, 'red', T5(3)).rect(W / 2 - 14, -55, 14, 2, 'white', T5(3)); [16, W - 20].forEach(x => P.part().rect(x, -70, 2, 48, 'sand', T5(2)));
  } },
  // puerta del barrio chino; se pasa por debajo
  paifang: { h: () => 84, m: 10, fn(P, W, D, o) {
    const c = W / 2, x1 = W * .27; [3, x1, W - x1, W - 3].forEach(x => { P.part(); colm(P, x, -52, 0, 6, 'red'); P.rect(x - 5, -7, 10, 7, 'stone', T5(3)); }); P.part(); beam(P, 0, -44, W, 5, 'red'); P.rect(2, -52, W - 4, 8, 'blue', x => T5(x % 10 < 3 ? 4 : 2)); beam(P, 0, -55, W, 4, 'gold');
    [[x1 / 2, x1 / 2 + 8, -66], [W - x1 / 2, x1 / 2 + 8, -66]].forEach(([x, h, y]) => roof(P, x, h, y, -53, { rh: h - 9, up: 6, ramp: 'leaf' })); roof(P, c, c - x1 + 10, -80, -58, { rh: c - x1 - 2, up: 7, ramp: 'gold' }); P.part().rect(c - 24, -57, 48, 14, 'blue', T5(1)).rect(c - 22, -55, 44, 10, 'blue', T5(2)); P.text(o.text || '中華街', c, -49.5, 10, 'gold', T5(4));
  } },
  // Torre del Puerto de Kobe: hiperboloide rojo
  portower: { h: () => 146, m: 6, fn(P, W) {
    const c = W / 2, H = 122, w = y => 8 + 13 * Math.pow(Math.abs((-y / H) - .56) * 1.75, 2); P.part().rect(c - 4, -H, 8, H, 'white', T5(2));
    P.part().scan(-6, -H, W + 6, 0, (i, x, y) => { const q = w(y), d = x - c; if (Math.abs(d) > q) return; const u = Math.asin(d / q), v = -y / H * 5; if (Math.abs(((u * 3.6 + v * 2 + 60) % 1.4)) < .5 || Math.abs(((u * 3.6 - v * 2 + 60) % 1.4)) < .5 || q - Math.abs(d) < 1.2) P.put(i, RID.red, T5(u < -.4 ? 4 : u < .6 ? 3 : 1)); });
    P.part().rect(c - 17, -H - 2, 34, 13, 'white', (x, y) => T5(y < 1 ? 4 : y > 11 ? 1 : 3)).rect(c - 16, -H + 1, 32, 6, 'glass', x => T5(x % 6 < 1 ? 1 : 3)).part().rect(c - 9, -H - 9, 18, 7, 'red', T5(3)).rect(c - 1, -H - 21, 2, 12, 'red', T5(3)); P.part().rect(-2, -14, W + 4, 14, 'concrete', (x, y) => T5(y < 1 ? 4 : 3)).rect(3, -10, W - 6, 10, 'glass', x => T5(x % 10 < 1 ? 0 : 3));
  } },
  // Museo Marítimo de Kobe, con su armazón blanco como velas
  velas: { h: () => 82, m: 4, fn(P, W) { P.rect(4, -26, W - 8, 26, 'glass', (x, y) => T5(y < 1 ? 4 : x % 12 < 1 ? 1 : (x + y) % 13 < 2 ? 4 : 2)); [[.26, 60], [.7, 76]].forEach(([k, h]) => { const c = W * k; P.part(); for (let i = -6; i <= 6; i++) { P.line(c + i * 7, -18, c + i * i * i * .06, -h + Math.abs(i) * 2.4, 'white', T5(i < 0 ? 4 : 3), .6); } [.3, .55, .8].forEach(t => P.line(c - 42 * (1 - t) - 4, -18 - (h - 18) * t, c + 42 * (1 - t) + 4, -18 - (h - 18) * t, 'white', T5(3), .5)); }); P.part().rect(0, -6, W, 6, 'concrete', (x, y) => T5(y < 1 ? 4 : 2)); } },
  // casa occidental del siglo XIX. ramp: muro; torre: torreón con veleta
  ijinkan: { h: () => 104, m: 6, fn(P, W, D, o) {
    const c = W / 2, r = o.ramp || 'brick', d = o.door * 16 + 8, wl = r === 'brick' ? brickL : boards; P.rect(3, -46, W - 6, 46, r, wl); P.rect(3, -25, W - 6, 2, 'plaster', T5(3)); for (const y of [-41, -19]) for (let x = 9; x < W - 13; x += 17) if (y < -30 || Math.abs(x + 4 - d) > 13) P.part().rect(x - 2, y - 1, 12, 14, 'white', T5(3)).rect(x, y, 8, 12, 'glass', (a, b) => T5(a === 4 || b % 6 < 1 ? 1 : 3));
    roof(P, c, c + 3, -70, -44, { rh: c - 18, up: 0, ramp: o.roof || 'hiwada' }); if (o.torre) { P.part().rect(W - 27, -66, 22, 50, r, wl).rect(W - 20, -60, 8, 12, 'glass', T5(2)).poly([[W - 31, -65], [W - 16, -92], [W - 1, -65]], o.roof || 'hiwada', { l: (x, y, u) => T5(u < 0 ? 3 : 1) }).rect(W - 16.5, -101, 1.4, 10, 'black', T5(1)).part().ell(W - 15, -100, 3.4, 1.8, 'black', { b: .1 }).dot(W - 12, -102, 'red', T5(3)); } else P.part().rect(12, -74, 6, 12, 'brick', brickL);
    door(P, d, 0, 14, 19, { ramp: 'wood', noren: o.noren });
  } },
  // iglesia de Ōura
  oura: { h: () => 128, m: 6, fn(P, W, D, o) {
    const c = W / 2; [[4, 1], [W - 4, -1]].forEach(([x, s]) => { P.part().rect(Math.min(x, x + s * 24), -46, 24, 46, 'white', boards); P.part().poly([[x - s * 3, -45], [x + s * 24, -45], [x + s * 24, -64]], 'kawara', { l: T5(2) }); P.part().rect(x + s * 12 - 4, -34, 8, 20, 'white', T5(1)).rect(x + s * 12 - 3, -33, 6, 18, 'blue', (a, b) => T5(b % 6 < 1 ? 0 : b % 12 < 6 ? 3 : 4)); });
    P.part().rect(c - 19, -72, 38, 72, 'white', (x, y) => T5(x < 1 ? 4 : x > 35 ? 1 : y % 5 < 1 ? 2 : 3)).ell(c, -56, 7, 7, 'white', { b: -.3 }).ell(c, -56, 5.6, 5.6, 'red', { tex: (x, y) => ((Math.round(x) + Math.round(y)) % 3 ? .1 : -.2) }); P.part().poly([[c - 23, -71], [c, -108], [c + 23, -71]], 'copper', { l: (x, y, u) => T5(Math.round(y) % 5 === 0 ? 1 : u < 0 ? 4 : 2) }); P.part().rect(c - 1, -122, 2, 15, 'gold', T5(3)).rect(c - 5, -118, 10, 2, 'gold', T5(3));
    P.rect(c - 25, -41, 50, 3, 'plaster', T5(4)); P.part().rect(c - 7, -36, 14, 11, 'white', T5(2)).ell(c, -31, 2, 5, 'plaster', { b: .3 }); door(P, o.door * 16 + 8, 0, 14, 21, { ramp: 'dark' });
  } },
  // iglesia ortodoxa de Hakodate, de cúpulas verdes
  ortodoxa: { h: () => 112, m: 6, fn(P, W, D, o) {
    const cup = (x, y, r) => P.part().ell(x, y, r, r * 1.1, 'copper').poly([[x - r * .5, y - r * .9], [x, y - r * 2], [x + r * .5, y - r * .9]], 'copper', { l: T5(3) }).rect(x - .7, y - r * 2 - 7, 1.6, 8, 'gold', T5(3)).rect(x - 3, y - r * 2 - 5, 6, 1.4, 'gold', T5(3));
    P.rect(18, -38, W - 20, 38, 'white', (x, y) => T5(y < 1 ? 4 : 3)); for (let x = 42; x < W - 10; x += 15) P.part().rect(x, -30, 7, 17, 'glass', T5(2)).ell(x + 3.5, -30, 3.5, 3.5, 'glass', { k: .2 }); roof(P, W / 2 + 9, W / 2 - 6, -54, -36, { rh: W / 2 - 18, up: 0, ramp: 'copper' }); P.part().rect(W - 34, -62, 20, 12, 'white', T5(3)); cup(W - 24, -66, 9);
    P.part().rect(6, -68, 30, 68, 'white', (x, y) => T5(x < 1 ? 4 : x > 27 ? 1 : 3)).rect(14, -61, 14, 15, 'dark', T5(1)).ell(21, -53, 4, 5, 'gold'); P.part().poly([[2, -67], [21, -86], [40, -67]], 'copper', { l: (x, y, u) => T5(u < 0 ? 4 : 2) }); cup(21, -87, 6); door(P, o.door * 16 + 8, 0, 14, 20, { ramp: 'dark' });
  } },
  // Estatua de la Paz de Nagasaki
  heiwa: { h: () => 104, m: 10, fn(P, W) {
    const c = W / 2, r = 'copper'; P.rect(4, -26, W - 8, 26, 'stone', (x, y) => T5(y < 1 ? 4 : y % 9 < 1 ? 1 : 3)); P.part().ell(c, -33, 19, 8, r, { b: .12 }).part().poly([[c - 12, -36], [c + 12, -36], [c + 15, -66], [c - 15, -66]], r, { round: .5, b: .12 }); P.part().cap(c + 13, -63, c + 20, -96, 4.6, 2.6, r, { b: .08 }).part().cap(c - 13, -62, c - 38, -61, 4.6, 2.6, r, { b: .16 }).part().cap(c + 8, -35, c + 17, -27, 5, 4, r, { b: .05 }).part().ell(c, -74, 6.6, 8, r, { b: .16 }).ell(c, -79, 7, 4, r, { b: -.1 }); P.line(c - 4, -74, c - 1, -74, r, T5(0), .5).line(c + 1, -74, c + 4, -74, r, T5(0), .5);
  } },
  // portón de castillo: el mismo de los templos, en madera oscura y cal
  porton: { h: ST.gate.h, m: 10, fn(P, ...a) { ST.gate.fn(P, ...a); for (let i = 0; i < P.R.length; i++) if (P.R[i] === RID.verm + 1) P.R[i] = RID.dark + 1; else if (P.R[i] === RID.plaster + 1) P.R[i] = RID.white + 1; } },
  // puente de los Anteojos: dos arcos y su reflejo
  megane: { h: () => 20, m: 4, fn(P, W) { const c = W / 2; P.rect(0, -19, W, 19, 'stone', (x, y, X, Y) => T5(y < 2 ? 4 : Y % 5 === 0 || (X + (Y / 5 | 0) * 5) % 11 === 0 ? 1 : 3)); P.part().scan(0, -13, W, 0, (i, x, y) => { const d = Math.hypot((Math.abs(x - c) - 14) / 10, y / 12); if (d < 1) P.put(i, d > .86 ? RID.stone : RID.water, T5(d > .86 ? 0 : y > -3 ? 2 : 1)); }); } },
  // mirador de Goryōkaku
  goryo: { h: () => 158, m: 8, fn(P, W) { const c = W / 2; P.part().poly([[c - 9, 0], [c + 9, 0], [c + 6, -112], [c - 6, -112]], 'white', { round: .8 }); P.part().poly([[c - 14, -110], [c + 14, -110], [c + 26, -124], [c + 26, -136], [c - 26, -136], [c - 26, -124]], 'white', { l: (x, y, u) => T5(u < -.4 ? 4 : u < .4 ? 3 : 1) }).rect(c - 25, -133, 50, 8, 'glass', x => T5(x % 9 < 1 ? 1 : 3)); P.part().rect(c - 14, -142, 28, 7, 'metal', T5(3)).rect(c - 1, -154, 2, 13, 'red', T5(3)); P.part().rect(-3, -20, W + 6, 20, 'concrete', (x, y) => T5(y < 1 ? 4 : 3)).rect(2, -15, W - 4, 15, 'glass', x => T5(x % 10 < 1 ? 0 : 3)); } },
  // barco «pirata» del lago Ashi
  galeon: { h: () => 100, m: 10, fn(P, W) {
    P.poly([[-6, -30], [16, -22], [W - 18, -20], [W + 5, -27], [W - 10, 0], [12, 0]], 'red', { l: (x, y, u, v) => T5(v < .3 ? 4 : v > .82 ? 0 : Math.round(y) % 6 === 0 ? 1 : 2) }).rect(8, -14, W - 14, 2, 'gold', T5(3)); for (let x = 20; x < W - 16; x += 11) P.part().rect(x, -10, 5, 4, 'glow', T5(3)); P.part().rect(-3, -40, 20, 13, 'gold', (x, y) => T5(y < 1 ? 4 : x % 6 < 2 ? 1 : 2));
    [[W * .3, 88], [W * .54, 96], [W * .78, 80]].forEach(([x, h]) => { P.part().rect(x - 1, -h, 2.4, h - 18, 'wood', T5(2)); [[.55, 15], [.86, 10]].forEach(([k, w]) => P.part().poly([[x - w, -h * k - 9], [x + w, -h * k - 9], [x + w + 3, -h * k + 8], [x - w - 3, -h * k + 8]], 'white', { round: .5 })); P.poly([[x + 1, -h], [x + 9, -h + 2], [x + 1, -h + 5]], 'red', { l: T5(3) }); });
  } },
  // Dōgo Onsen: madera, tres cubiertas y torrecilla del tambor
  dogo: { h: () => 118, m: 10, fn(P, W, D, o) {
    const c = W / 2, d = o.door * 16 + 8, fl = (x, w, y, h) => { P.part().rect(x, y - h, w, h, 'dark', a => T5(a % 8 < 1 ? 0 : 2)); for (let a = x + 5; a < x + w - 12; a += 16) lattice(P, a, y - h + 4, 12, h - 7, 'dark', 'glow', 3); beam(P, x - 2, y - 5, w + 4, 2, 'wood'); };
    fl(2, W - 4, 0, 26); roof(P, c, c + 7, -38, -22, { rh: c - 6, up: 2 }); fl(14, W - 28, -36, 17); roof(P, c, c - 6, -66, -48, { rh: c - 26, up: 3 }); fl(c - 34, 68, -64, 12); roof(P, c, 42, -90, -74, { rh: 24, up: 4 }); P.part().rect(c - 10, -101, 20, 13, 'red', T5(2)).rect(c - 8, -99, 16, 10, 'glow', x => T5(x % 5 < 1 ? 1 : 4)); roof(P, c, 15, -110, -99, { rh: 4, up: 3 }); P.line(c, -110, c, -117, 'white', T5(3), .7);
    roof(P, d, 24, -36, -19, { rh: 8, up: 5 }); P.part().rect(d - 22, -21, 44, 11, 'blue', T5(1)); P.text('道後温泉', d, -15.5, 9, 'white', T5(4)); door(P, d, 0, 14, 12, { noren: 'blue' }); [-1, 1].forEach(s => lantern(P, d + s * 21, -13, 3.4, 5, 'glow'));
  } },
});
Object.assign(PROP, {
  vapor: [26, 38, P => { P.ell(0, -3, 9, 4, 'stone').ell(0, -4, 6, 2, 'gold', { b: -.1 }); [[0, -10, 5], [-4, -17, 5.4], [3, -23, 5], [-1, -30, 4]].forEach(([x, y, r], i) => P.part().ell(x, y, r, r * .8, 'white', { b: .22 - i * .02, rag: .3 })); }],
  faroles: [14, 40, P => { colm(P, 0, -34, 0, 2, 'red'); P.rect(-6, -35, 12, 2, 'red', T5(3)); [-4, 4].forEach(x => { lantern(P, x, -28, 2.8, 4, 'red'); lantern(P, x, -18, 2.8, 4, 'gold'); }); }],
  ashiyu: [32, 20, P => { P.rect(-15, -10, 30, 10, 'wood', (x, y) => T5(y < 1 ? 4 : 2)).rect(-12, -9, 24, 6, 'water', (x, y) => T5((x + y * 3) % 9 < 3 ? 4 : 3)); [[-6, -13], [4, -15]].forEach(([x, y]) => P.part().ell(x, y, 3, 2, 'white', { b: .25, rag: .3 })); }],
});

Object.assign(FONDOS, {
  yokohama: { sky: 'dusk', put: [['landmark', 5, 4, {}, 8, 66], ['noria', 8, 3, {}, 92, 34]], sea: 1, floor: 'stone' }, hakone: { sky: 'sky', ridge: ['pine', 26], trees: 'pine', put: [['torii', 6, 1, { H: 46 }, 72, 8]], sea: 1, floor: 'sand' },
  ise: { sky: 'sky', ridge: ['cedar', 30], trees: 'cedar', put: [['hall', 9, 4, { wall: 20, rh: 28, body: 'wood', panel: 'wood', roof: 'hiwada', kind: 'bark', chigi: 1 }, 48, 6]], floor: 'moss' }, kobe: { sky: 'dusk', ridge: ['pine', 20], put: [['portower', 3, 3, {}, 40, 52], ['velas', 8, 3, {}, 100, 14]], sea: 1, floor: 'stone' },
  himeji: { sky: 'sky', trees: 'sakura', put: [['castillo', 9, 5, { n: 3, body: 'white', roof: 'stone' }, 48, 74]], floor: 'lawn' }, matsuyama: { sky: 'sky', ridge: ['pine', 18], put: [['dogo', 11, 5, { door: 5 }, 32, 30]], floor: 'stone' },
  nagasaki: { sky: 'sky', ridge: ['pine', 24], trees: 'leaf', put: [['oura', 6, 4, { door: 2 }, 72, 52]], floor: 'stone' }, hakodate: { sky: 'night', city: 1, put: [['ortodoxa', 7, 4, { door: 1 }, 64, 28]], floor: 'night' },
});
