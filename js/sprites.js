'use strict';
// ============================================================
//  PERSONAJES Y YŌKAI (normas GBA). Requiere pixel.js
//  Mapa: marco de 16×32 dibujado a mano, letra = color de la paleta.
//  Combate: sprites de 64×64 con 15 colores.
// ============================================================
// hs peinado · hair · fit ropa (casual, kimono, hakama) · a principal · b detalle · c pantalón/falda · hat
const LOOKS = {
  player:  { hs: 'short', hair: '3a2a2c', fit: 'casual', a: '36517e', b: 'c9ccd4', c: '4b4a52', scarf: 'd99a33', pack: '8a5a38' },
  sakura:  { hs: 'long', hair: '4e2e2a', fit: 'casual', a: 'd98a9c', b: 'f4efe8', c: '3f4460', skirt: 1, card: 1, f: 1 },
  monk:    { hs: 'bald', hair: 'c79a78', fit: 'kimono', a: '35333c', b: 'b8742c', kesa: 'b8742c' },
  kid:     { hs: 'short', hair: '2a2428', fit: 'casual', a: 'd9b23f', b: 'f0ece0', c: '3b5878', hat: 'cap', hatc: '3f8150', k: .78 },
  oldman:  { hs: 'short', hair: 'b9b7b9', fit: 'kimono', a: '575472', b: '2f2d44', beard: 'd0ced0' },
  oldlady: { hs: 'bun', hair: 'c4c1c4', fit: 'kimono', a: '5d7a6c', b: 'c9b98c', f: 1, k: .93 },
  lady:    { hs: 'bob', hair: '262027', fit: 'kimono', a: 'b04a62', b: 'e0c27a', f: 1, pat: 1 },
  girl:    { hs: 'pony', hair: '4a3026', fit: 'casual', a: 'e8e8ea', b: '2f4272', c: '2f4272', skirt: 1, sailor: 1, f: 1, k: .94 },
  guard:   { hs: 'short', hair: '262027', fit: 'casual', a: '2f3f66', b: 'd6b75a', c: '27324f', hat: 'officer', hatc: '27324f', belt: 1 },
  traveler:{ hs: 'short', hair: '4a3528', fit: 'casual', a: '6b7f52', b: 'd8cdae', c: '5c4d3c', hat: 'straw', hatc: 'c9a868', pack: '6a4a32' },
  tourist: { hs: 'pony', hair: '8d6238', fit: 'casual', a: '3a8d9c', b: 'f0ece0', c: '82694f', hat: 'cap', hatc: 'c97c35', camera: 1, f: 1 },
  rival:   { hs: 'spiky', hair: '241f28', fit: 'casual', a: 'a8343a', b: 'e8e4e0', c: '2d2d40', open: 1 },
  fisher:  { hs: 'short', hair: '2c262a', fit: 'casual', a: '4a6c94', b: 'e4e4e4', c: '344258', hat: 'band', hatc: 'e6e4de', vest: '2d4468' },
  maiko:   { hs: 'maiko', hair: '1c181d', fit: 'kimono', a: 'a02e4c', b: 'd9ae4c', skin: 'f3e4dc', f: 1, pat: 1, pin: 'e88aa4' },
  maiko2:  { hs: 'maiko', hair: '231c22', fit: 'kimono', a: '6a50a0', b: 'd9ae4c', skin: 'f3e4dc', f: 1, pat: 1, pin: 'e8c25a' },
  miko:    { hs: 'long', hair: '201a20', fit: 'hakama', a: 'efeeec', b: 'b8322c', c: 'b8322c', f: 1, tie: 1 },
  priest:  { hs: 'short', hair: '262027', fit: 'hakama', a: 'ece7d8', b: '5f86b4', c: '587fae', hat: 'eboshi', hatc: '1e1c22' },
  kidgirl: { hs: 'pony', hair: '3a2a2c', fit: 'casual', a: 'e8a03c', b: 'f4efe8', c: 'b04a62', skirt: 1, f: 1, k: .78 },
  mama:    { hs: 'long', hair: '2e2226', fit: 'casual', a: '7c9cc0', b: 'f0ece0', c: '4a5270', skirt: 1, hat: 'straw', hatc: 'd03438', f: 1 },
  painter: { hs: 'short', hair: '6a5a50', fit: 'casual', a: '4a6a5c', b: 'e8e0cc', c: '3c3a44', hat: 'cap', hatc: '8c3040', beard: '6a5a50', apron: 'd8ccb0' },
  chefgirl:{ hs: 'bob', hair: '2c2428', fit: 'casual', a: 'd9b23f', b: 'f0ece0', c: '3f4460', apron: 'b03a34', hat: 'band', hatc: 'e6e4de', f: 1 },
  geek:    { hs: 'short', hair: '1e1a20', fit: 'casual', a: '3f7a5c', b: 'e8e4d8', c: '6b6350', open: 1, pack: '35333c' },
  labcoat: { hs: 'bob', hair: '3a2622', fit: 'casual', a: 'eceef2', b: '5f86b4', c: '3a3f52', open: 1, f: 1 },
  teen:    { hs: 'long', hair: 'c07a48', fit: 'casual', a: '2f2c3a', b: 'e88aa4', c: 'd0486a', skirt: 1, open: 1, f: 1 },
  ken:     { hs: 'spiky', hair: '3a2a24', fit: 'casual', a: 'f0f0f2', b: 'f0f0f2', c: '2f3a5c' },
  waiter:  { hs: 'pony', hair: '2c2226', fit: 'casual', a: '2c2a34', b: 'f4f0e8', c: '2c2a34', apron: '6a4632', f: 1 },
  suit:    { hs: 'short', hair: '221e26', fit: 'casual', a: '343a4c', b: 'eceaf0', c: '2c3142', open: 1 },
  suitf:   { hs: 'bob', hair: '2a2024', fit: 'casual', a: '4a4458', b: 'f0ecf0', c: '3a3648', open: 1, skirt: 1, f: 1 },
  chef:    { hs: 'short', hair: '262027', fit: 'casual', a: 'e8e6e2', b: 'b8322c', c: '37343e', hat: 'band', hatc: 'b03a34', apron: '2f3d58' },
};
function drawFigure(P, L, dir, f) {
  const side = dir === 'right', back = dir === 'up', st = f === 1 ? 1 : f === 2 ? -1 : 0, big = P.s > 1, s0 = P.s; P.s *= L.k || 1;
  const A = mk(L.a), B = mk(L.b), D = mk(L.c || L.a), H = mk(L.hair), SK = L.skin ? mk(L.skin) : 'skin', by = st ? 1 : 0, shoe = L.fit === 'casual' ? mk('4a3228') : 'white';
  const fold = (x, y) => (vnoise(x * .4 + 3, y * .16, 5) - .5) * .16;
  // piernas
  const leg = (s, X0, dx, lift) => {
    const hip = -23 + by, foot = -2 - lift;
    if (L.fit !== 'casual') { P.part().ell(X0 + dx + (side ? 1 : 0), foot + .6, side ? 3.6 : 2.5, 1.9, 'white'); return; }
    P.part(); if (L.skirt) { P.cap(X0 * .8, hip + 6, X0 + dx, foot - 3, 2.1, 1.7, SK, { b: s < 0 && side ? -.12 : 0 }); P.cap(X0 + dx, foot - 7, X0 + dx, foot - 2, 2, 1.8, 'white', { b: -.05 }); }
    else P.cap(X0 * .8, hip, X0 + dx, foot - 1, 3, 2.3, D, { b: s < 0 && side ? -.14 : -.02, tex: fold });
    P.ell(X0 + dx + (side ? 1.2 : s * .3), foot + .5, side ? 3.7 : 2.7, 2.1, shoe, { b: -.05 }); P.light(X0 + dx - 4, foot + 1.4, 9, 1.6, -.2);
  };
  if (side) { leg(-1, -.6, -st * 5, st < 0 ? 0 : st ? 1.5 : 0); leg(1, .6, st * 5, st < 0 ? 1.5 : 0); } else { leg(-1, -3, 0, st === 1 ? 3 : 0); leg(1, 3, 0, st === -1 ? 3 : 0); }
  const y0 = by, long = L.fit !== 'casual', w = (L.f ? 6.4 : 7.4) * (side ? .74 : 1);
  if (L.pack && side) P.part().poly([[-10.5, -36 + y0], [-5, -37 + y0], [-4, -21 + y0], [-10, -21 + y0]], mk(L.pack), { round: .5, tex: fold });
  const arm = (s, front) => {
    P.part(); const sw = side ? s * st * 4.5 : 0, x0 = side ? 0 : s * (w - .9), y1 = -34.5 + y0, b = side && s < 0 ? -.16 : 0;
    if (long) { const x1 = side ? 3.4 : s * (w - 1.2), sp = side ? [[-3, y1 - 1], [3, y1], [6, y1 + 9], [3.6, y1 + 16], [-1.5, y1 + 15]] : [[s * (w - 2.4), y1 - 2], [s * (w + 1.6), y1 + 1], [s * (w + 4.6), y1 + 11], [s * (w + 2.4), y1 + (L.f ? 17 : 13)], [s * (w - 3), y1 + 12]];
      if (!back) P.ell(side ? 5 : s * (w - 2.4), y1 + 11.4, 2, 1.8, SK); P.poly(sp, A, { l: .52 + b, round: .55, tex: (x, y) => fold(x, y) + patt(x, y) }); return; }
    const ex = x0 + (side ? -.6 + sw * .4 : s * 1.3), ey = y1 + 7, hx = x0 + (side ? 1 + sw : s * 1.4), hy = y1 + 14 - Math.abs(sw) * .2 + (side ? 0 : st * s * 1.4);
    P.cap(x0, y1, ex, ey, 2.7, 2.4, A, { b, tex: fold }); P.cap(ex, ey, hx, hy - 1, 2.4, 2, A, { b, tex: fold }); P.ell(hx, hy + 1, 1.9, 2.1, SK, { b });
  };
  const patt = L.pat ? (x, y) => { const a = Math.floor(x / 4.4), c = Math.floor(y / 4.4), dx = x / 4.4 - a - .5, dy = y / 4.4 - c - .5; return h01(a, c, 6) > .55 && dx * dx + dy * dy < .1 ? .3 : 0; } : () => 0;
  if (side) arm(-1);
  // tronco
  P.part();
  if (!long) {
    if (L.skirt) { P.poly([[-w * .8, -25 + y0], [w * .8, -25 + y0], [w + 2.2, -14 + y0], [-w - 2.2, -14 + y0]], D, { round: .6, tex: x => (Math.abs(Math.round(x)) % 3 === 0 ? -.13 : .03) }); P.part(); }
    P.poly([[-2.4, -38 + y0], [2.4, -38 + y0], [w, -35.6 + y0], [w * .94, -28 + y0], [w * .86, -21.5 + y0], [-w * .86, -21.5 + y0], [-w * .94, -28 + y0], [-w, -35.6 + y0]], A, { round: .6, tex: fold });
    if (!back && !side) {
      if (L.sailor) { P.poly([[-5, -37.4], [5, -37.4], [0, -29]], B, { l: .5 }).poly([[-2, -37.8], [2, -37.8], [0, -33.6]], SK, { l: .55 }); P.poly([[-3, -30.4], [0, -29], [3, -30.4], [1.6, -26], [0, -28], [-1.6, -26]], 'red', { l: .6 }); }
      else if (L.card || L.open) { P.poly([[-2.6, -37.6], [2.6, -37.6], [2, -21.8], [-2, -21.8]], B, { l: .62, tex: fold }); P.line(-2.6, -37, -2.2, -22, A, .28); P.line(2.6, -37, 2.2, -22, A, .28); }
      else { P.line(0, -36, 0, -22, A, .26, .4); P.poly([[-2.6, -38], [0, -34], [-4, -35.4]], A, { l: .8 }).poly([[2.6, -38], [0, -34], [4, -35.4]], A, { l: .66 }); }
      if (L.vest) P.poly([[-w, -35.4], [-2.4, -37], [-2.6, -22], [-w * .86, -22]], mk(L.vest), { round: .3 }).poly([[w, -35.4], [2.4, -37], [2.6, -22], [w * .86, -22]], mk(L.vest), { l: .42 });
      if (L.apron) P.part().poly([[-3.6, -33], [3.6, -33], [6.4, -24], [6.6, -12], [-6.6, -12], [-6.4, -24]], mk(L.apron), { round: .4, tex: fold }).line(-6.4, -24.5, 6.4, -24.5, mk(L.apron), .8, .5);
      if (L.pack) [-1, 1].forEach(q => P.line(q * 4.6, -36.4, q * 5, -25, mk(L.pack), .6, 1));
      if (L.camera) { P.line(-4, -36, 0, -29, 'black', .3, .4).line(4, -36, 0, -29, 'black', .3, .4); P.part().rect(-3, -30, 6, 4, 'black', .5).ell(0, -28, 1.5, 1.5, 'glass', { b: .2 }); }
    }
    if (L.belt) { P.rect(-w * .88, -24.4, w * 1.76, 2, 'black', .4); if (!back) P.rect(-1, -24.4, 2, 2, 'gold', .7); }
  } else {
    const hem = -2.5, fl = L.fit === 'hakama' ? 2.2 : side ? .6 : .2;
    P.poly([[-2.4, -38 + y0], [2.4, -38 + y0], [w, -35.6 + y0], [w * .88, -26 + y0], [w + fl + st * .6, hem], [-w - fl + st * .6, hem], [-w * .88, -26 + y0], [-w, -35.6 + y0]], A, { round: .6, tex: (x, y) => fold(x, y) + patt(x, y) });
    if (L.fit === 'hakama') P.part().poly([[-w * .92, -27.5 + y0], [w * .92, -27.5 + y0], [w + 2.8 + st, hem], [-w - 2.8 + st, hem]], D, { round: .6, tex: (x, y) => { const k = x / (1 + (y + 28) * .02); return Math.abs(Math.round(k * .8)) % 3 === 0 ? -.16 : .02; } }).rect(-w * .94, -28.4 + y0, w * 1.88, 2, D, .3);
    else { if (!back) P.line(side ? 2.6 : 1.8, -23, side ? 3.4 : 3, hem, A, .24, .5); P.part().rect(-w * .92, -30.4 + y0, w * 1.84, L.f ? 7 : 3.4, B, (x, y) => .62 - Math.abs(x / w - 1.05) * .3 + (y < 1 ? .1 : 0)); if (L.f) P.rect(-w * .92, -27.4 + y0, w * 1.84, 1, 'red', .6); if (back && L.f) P.part().poly([[-4, -34], [4, -34], [4.4, -24], [2, -20], [-2, -20], [-4.4, -24]], B, { round: .6 }); }
    if (!back) { const x = side ? 2.4 : 0; P.poly([[x - 2.4, -38], [x + 2.4, -38], [x, -33]], SK, { l: .5 }); P.line(x - 2.8, -38, x + .8, -31.6, 'white', .8, .7).line(x + 2.8, -38, x - .2, -32.2, 'white', .92, .7); }
    if (L.kesa) P.part().poly([[-w + .6, -36.6], [-w + 5, -37.6], [w + .4, -20], [w - 3.6, -16.4]], mk(L.kesa), { l: .56, tex: (x, y) => (Math.round(x) % 4 === 0 || Math.round(y) % 4 === 0 ? -.13 : 0) });
  }
  if (L.pack && back) P.part().poly([[-6.4, -36.6], [6.4, -36.6], [7, -20], [-7, -20]], mk(L.pack), { round: .7, tex: fold }).rect(-4.4, -28, 8.8, 6, mk(L.pack), .74).line(-6, -31.4, 6, -31.4, mk(L.pack), .24, .5).cap(-6.6, -38.4, 6.6, -38.4, 2, 2, mk('c4b48c'));
  if (side) arm(1); else { arm(-1); arm(1); }
  // cuello y cabeza
  const hx = side ? .8 : 0, hy = -43.4 + y0; P.part().cap(hx * .5, -39 + y0, hx * .5, -37.4 + y0, 2.1, 2.3, SK, { b: -.16 });
  if (L.scarf) { P.part().ell(hx * .5, -37.2 + y0, side ? 5 : 5.8, 2.5, mk(L.scarf), { tex: fold }); P.cap(side ? -4 : 3.4, -36, side ? -7 - st : 4.2, -28, 1.8, 1.5, mk(L.scarf), { tex: fold }); }
  const long2 = L.hs === 'long', bald = L.hs === 'bald', hairT = { tex: (x, y) => (vnoise(x * .7, y * .2, 8) - .5) * .2 };
  P.part();
  if (long2 && !back && !side) [-1, 1].forEach(q => P.poly([[q * 4, hy - 2], [q * 6.4, hy - 2], [q * 7, hy + 12], [q * 5.4, hy + 15], [q * 4.4, hy + 8]], H, { l: .55, ...hairT }));
  else if (long2) P.poly([[-6.2 + (side ? -1 : 0), hy - 2], [side ? 1 : 6.2, hy - 2], [side ? .4 : 6.4, hy + 14], [side ? -3 : 3, hy + 17], [side ? -6 : -3, hy + 17], [side ? -7.4 : -6.4, hy + 14]], H, { round: .6, l: .46, ...hairT });
  if (L.hs === 'bob') P.poly([[side ? -6.4 : -6.4, hy - 1], [side ? 1 : 6.4, hy - 1], [side ? .4 : 6, hy + 6.4], [-6, hy + 6.4]], H, { round: .6, l: .45, ...hairT });
  if (L.hs === 'pony') side ? P.cap(-5.4, hy - 3, -8.6 - st * .6, hy + 8, 2.8, 1.2, H, hairT) : back ? 0 : P.cap(4.6, hy - 2, 6.8, hy + 7.6, 2.2, 1, H, hairT);
  if (!bald) P.ell(side ? -.6 : 0, hy - 1.2, 6.3, 6.6, H, hairT);
  if (L.hs === 'bun' || L.hs === 'maiko') P.ell(side ? -3 : 0, hy - 8, 3.4, 2.9, H, hairT);
  if (L.hs === 'maiko') { P.ell(side ? -2 : -6, hy + 1, 2.6, 3.6, H, hairT); if (!side) P.ell(6, hy + 1, 2.6, 3.6, H, hairT); }
  if (back && L.hs === 'pony') P.part().cap(0, hy - 2, 0, hy + 12, 2.6, 1.2, H, hairT).ell(0, hy - 2.4, 1.6, 1, 'red');
  if (bald && back) P.ell(0, hy, 5.2, 6.4, SK);
  if (!back) {
    P.part(); const X = side ? 1.7 : 0; if (bald) P.ell(side ? -.2 : 0, hy - .4, 5.2, 6.2, SK); P.ell(X, hy + .9, side ? 4.2 : 4.7, 5.4, SK, { k: .7, b: .04 }); if (side) P.poly([[5.4, hy], [7, hy + 2.2], [5.2, hy + 2.8]], SK, { l: .62 }).ell(-1.4, hy + 1.4, 1.1, 1.6, SK, { b: -.1 });
    else [-1, 1].forEach(q => P.ell(q * 4.9, hy + 1.4, .9, 1.5, SK, { b: -.1 }));
    const ey = hy + 1.2, E = side ? [[3.9, 1]] : [[-2.2, -1], [2.2, 1]];
    E.forEach(([x, q]) => { if (big) { P.ell(x, ey, side ? .9 : 1.35, 1, 'white', { k: .2, b: .3 }).ell(x + (side ? .3 : 0), ey + .1, .72, .95, mk('4a3026'), { k: .8 }).ell(x + (side ? .4 : .1), ey + .1, .36, .5, 'black', { b: -.4 }).ell(x - .2, ey - .35, .24, .24, 'white', { k: 0, b: .5 }); P.line(x - 1.4, ey - 1, x + 1.4, ey - 1.1, 'black', .2, L.f ? .32 : .2); P.line(x - 1.4, ey - 2.6, x + 1.4, ey - 2.7 - (L.f ? .2 : 0), H, .2, .28); }
      else { P.dot(x, ey - .4, 'black', .25).dot(x, ey + .6, mk('4a3026'), .3); } });
    const mx = side ? 4.2 : 0; if (big) { P.line(mx - 1.1, ey + 3.6, mx + 1.1, ey + 3.6, L.f ? 'red' : 'skin', L.f ? .55 : .14, .3); if (!side) P.line(.2, ey + 1.7, .7, ey + 2, 'skin', .3, .22); E.forEach(([x]) => P.light(x - 1.2, ey + 1.6, 2.4, 1.2, -.05)); } else P.dot(mx, ey + 3.4, L.f ? 'red' : 'skin', L.f ? .6 : .3);
    if (L.beard) P.poly([[X - 2.8, ey + 2.6], [X + 2.8, ey + 2.6], [X + 1.6, ey + 7.6], [X, ey + 9], [X - 1.6, ey + 7.6]], mk(L.beard), { round: .4, l: .6, ...hairT });
    if (!bald) { P.part(); const t = L.hs === 'maiko' || L.hs === 'bun';
      if (side) P.poly([[-6.6, hy + 2], [-6.4, hy - 5], [-2, hy - 8], [3, hy - 7.2], [5.8, hy - 3.6], [6, hy - .6], [4, hy - 2.4], [1.6, hy - 1.6], [-.2, hy + .4], [-.6, hy + 4], [-3, hy + 5.6]], H, { l: (x, y) => .56 - (y - hy) * .03 - x * .02, ...hairT });
      else P.poly([[-6.2, hy + 3], [-6.4, hy - 4], [-3, hy - 7.8], [3, hy - 7.8], [6.4, hy - 4], [6.2, hy + 3], [4.6, hy - .4], ...(t ? [[3.4, hy - 3.4], [0, hy - 4.4], [-3.4, hy - 3.4]] : [[3.4, hy - 2.6], [1.4, hy - 1.2], [-.6, hy - 2.8], [-2.6, hy - 1], [-3.8, hy - 2.4]]), [-4.6, hy - .4]], H, { l: (x, y) => .6 - Math.abs(y - hy + 4.6) * .05 - x * .025, ...hairT }); }
  }
  if (L.hs === 'spiky') [[-5, -3, -9, -7], [-2.6, -5.6, -4.6, -11.6], [1, -6, 1.4, -12.4], [4.4, -4.4, 7.6, -9.6], [-5.6, 0, -9.4, -1.6]].forEach(([x, y, a, b]) => P.poly([[x - 2, hy + y + 1.6], [a, hy + b], [x + 2.4, hy + y - .4]], H, { l: .58 }));
  if (L.tie && (back || side)) P.part().rect(side ? -6 : -2, hy + 7, 4, 1.6, 'white', .8);
  if (L.pin && !back) { const x = side ? -1 : 5; [[0, 0], [1.6, .6], [-1.2, 1.2], [.4, -1.4], [.6, 2.6], [.2, 4.6]].forEach(([a, b], i) => P.ell(x + a, hy - 4 + b, .95, .95, i % 2 ? mk(L.pin) : 'white', { b: .1 })); }
  // sombreros
  if (L.hat) { P.part(); const C = mk(L.hatc);
    if (L.hat === 'cap' || L.hat === 'officer') { P.poly([[-6.8, hy - 2.4], [-6.4, hy - 6.4], [-3, hy - 9.4], [3, hy - 9.4], [6.4, hy - 6.4], [6.8, hy - 2.4]], C, { l: (x, y) => .62 - (y - hy + 9) * .035 - x * .03 }); if (L.hat === 'officer') { P.poly([[-7.8, hy - 6], [-5, hy - 10], [5, hy - 10], [7.8, hy - 6]], C, { l: .62 }); P.rect(-6.8, hy - 5.4, 13.6, 1.6, 'black', .35); if (!back) P.ell(side ? 4 : 0, hy - 7, 1.3, 1.3, 'gold', { b: .1 }); } if (!back) side ? P.poly([[2, hy - 3.6], [10.4, hy - 2.6], [10, hy - 1.4], [2, hy - 2]], C, { l: .4 }) : P.poly([[-6, hy - 3.4], [6, hy - 3.4], [4.6, hy - 1.2], [-4.6, hy - 1.2]], C, { l: .3 }); }
    if (L.hat === 'straw') { const T = (x, y) => ((Math.round(x) + Math.round(y * 2)) % 3 === 0 ? -.12 : 0); P.ell(0, hy - 3, 11.6, 3, C, { tex: T, k: .6 }).poly([[-5.6, hy - 4], [-4.4, hy - 9], [4.4, hy - 9], [5.6, hy - 4]], C, { round: .6, tex: T }).rect(-5.6, hy - 5.4, 11.2, 1.8, 'red', .4); }
    if (L.hat === 'band') { P.poly([[-6.5, hy - 5], [6.5, hy - 5], [6.6, hy - 2.6], [-6.6, hy - 2.6]], C, { round: .5, l: .62 }); if (back) P.cap(1, hy - 3, 4, hy + 2, 1, .7, C); }
    if (L.hat === 'eboshi') P.poly([[-4.6, hy - 5], [-4.4, hy - 13], [-1, hy - 16.6], [2.6, hy - 15.6], [4.4, hy - 10], [4.6, hy - 5]], C, { round: .7, l: .5 }); }
  P.s = s0;
}
function drawDeer(P, f = 0) { // ciervo sika de perfil, mirando a la derecha
  const F = mk('a8713f'), spot = (x, y) => (h01(x / 3 | 0, y / 3 | 0, 2) > .72 && y < -19 ? .34 : 0) + (y > -15 ? .3 : 0) + (h01(x * 2 | 0, y * 2 | 0, 1) - .5) * .12;
  const go = f === 1 ? 3.4 : f === 2 ? -3.4 : 0;
  [[-9, -.14, 1], [8, -.14, -1], [-11.6, 0, -1], [10.4, 0, 1]].forEach(([x, b, k]) => { const z = x + go * k; P.part().cap(x, -16, x - (x < 0 ? 1.6 : 0) + go * k * .5, -8, 2.6, 1.3, F, { b }).cap(x - (x < 0 ? 1.6 : 0) + go * k * .5, -8, z, -1.4, 1.3, 1.1, F, { b: b - .05 }); P.ell(z + .4, -.8, 1.6, 1.1, 'black'); });
  P.part().ell(0, -19.5, 14, 6.6, F, { tex: spot }).ell(8.6, -20.4, 6, 6.6, F, { tex: spot }).ell(-10, -19.6, 5.4, 6.2, F, { tex: spot }); P.part().ell(-15.6, -21.6, 2.4, 3.4, 'white', { rot: .4 });
  P.part().cap(11, -23, 17, -34, 4.4, 2.8, F, { tex: (x, y) => (x > 14.4 + (y + 30) * -.3 ? .1 : 0) }); P.part().ell(19, -36.4, 4.2, 3.3, F, { rot: .2 }).cap(20, -35.8, 25.4, -34.4, 2.4, 1.6, F).ell(26.4, -34.8, 1, 1, 'black'); P.ell(13.6, -39, 3.3, 1.6, F, { rot: .6, b: -.08 }).ell(13.8, -39, 2, .8, 'skin', { rot: .6 }); P.dot(20, -37.6, 'black', .1).dot(21, -37.6, 'black', .1).dot(20, -38.4, 'white', .9);
  const W = mk('8a6a48'); [[16.6, 0], [18.6, 1.6]].forEach(([x, d]) => { P.part().cap(x, -39, x - 4 + d, -50, 1, .8, W).cap(x - 4 + d, -50, x + 1 + d, -57, .8, .5, W).cap(x - 1.6, -43.6, x + 4, -47.6, .8, .5, W).cap(x - 3.4 + d, -50, x - 7 + d, -54, .7, .5, W); });
}

// ---------- figura de mapa: capas de 16 px de ancho ----------
// o contorno · e ojos · s/S piel · h/H/i pelo · a/A ropa · b detalle · c/C pantalón · k/K zapato · w blanco · t faja · q/Q/z gorro · g/G mochila · y bufanda · r rojo
const OW = {
  headD: [1, '.....oooooo.....', '...oossssssoo...', '..osssssssssSo..', '..osssssssssSo..', '.osssssssssssSo.', '.osssssssssssSo.', '.oSssessssessSo.', '.oSssessssessSo.', '..oSssssssssSo..', '...oSSssssSSo...', '....oooooooo....'],
  headR: [1, '.....oooooo.....', '...oossssssoo...', '..osssssssssso..', '..osssssssssso..', '..ossssssssssso.', '..ossssssssssso.', '..oSssssssesso..', '..oSssssssesso..', '...oSsssssssso..', '....oSSsssso....', '.....oooooo.....'],
  headU: [1, '.....oooooo.....', '...oossssssoo...', '..osssssssssSo..', '..osssssssssSo..', '.osssssssssssSo.', '.osssssssssssSo.', '.oSsssssssssSSo.', '.oSsssssssssSSo.', '..oSSsssssSSSo..', '...oSSSSSSSSo...', '....oooooooo....'],
  hairD: [0, '.....oooooo.....', '...oohhhhhhoo...', '..ohhiiiihhhHo..', '.ohhiiihhhhhhHo.', '.ohhhhhhhhhhhHo.', '.ohhhhhhhhhhhHo.', '.oHhshhhsshhsHo.', '.oHs........SHo.', '.oHS........SHo.'],
  hairR: [0, '.....ooooooo....', '...oohhhhhhhoo..', '..ohhiiiihhhhho.', '.ohhiiihhhhhhho.', '.ohhhhhhhhhhhho.', '.ohhhhhhhhhhsho.', '.oHhhhhhhhsss...', '.oHhhhsshs......', '.oHHhhSsh.......', '..oHHhSs........', '...oHH..........'],
  hairU: [0, '.....oooooo.....', '...oohhhhhhoo...', '..ohhiiiihhhHo..', '.ohhiiihhhhhhHo.', '.ohhhhhhhhhhhHo.', '.ohhhhhhhhhhhHo.', '.ohhhhhhhhhhHHo.', '.oHhhhhhhhhhHHo.', '.oHhhhhhhhhHHHo.', '..oHHhhhhHHHHo..', '...oHHHHHHHHo...', '....oooooooo....'],
  longD: [8, '.oHh........hHo.', 'oHho........ohHo', 'oHho........ohHo', 'oHho........ohHo', 'oHo..........oHo', 'oHo..........oHo', '.oo..........oo.'],
  longR: [8, '.oHHhhh.........', '.oHHhhho........', '.oHHhhho........', '.oHHhhho........', '.oHHhho.........', '.oHHhho.........', '..oHHo..........', '...oo...........'],
  longU: [9, '.oHhhhhhhhhhHHo.', '.oHhhhhhhhhhHHo.', '.oHhhhhhhhhhHHo.', '..oHhhhhhhhHHo..', '..oHhhhhhhhHHo..', '..oHHhhhhhHHHo..', '...oHHHHHHHHo...', '....oooooooo....'],
  bobD: [7, '.oHh........hHo.', '.oHh........hHo.', '.oHho......ohHo.', '.oHHo......oHHo.', '..oo........oo..'], bobR: [8, '.oHHhhh.........', '.oHHhhho........', '.oHHhhho........', '..ooooo.........'], bobU: [9, '.oHhhhhhhhhhHHo.', '.oHHhhhhhhHHHHo.', '..oooooooooooo..'],
  ponyD: [6, '..............oo', '.............ohH', '.............ohH', '.............oHo', '..............o.'], ponyR: [3, 'oo..............', 'ohro............', 'ohho............', 'ohHo............', 'ohHo............', 'oHHo............', 'oHo.............', '.o..............'], ponyU: [6, '......orro......', '......ohHo......', '.....ohhHHo.....', '.....ohhHHo.....', '.....ohhHHo.....', '......ohHo......', '......ohHo......', '.......oo.......'],
  bunD: [-3, '......oooo......', '.....ohihHo.....', '.....ohhhHo.....', '......ohHo......'], bunR: [-3, '....oooo........', '...ohihHo.......', '...ohhhHo.......', '....ohHo........'], bunU: [-3, '......oooo......', '.....ohihHo.....', '.....ohhhHo.....', '......ohHo......'],
  maikoD: [-3, '......oooo......', '.....ohihHo.....', '....ohhhhhHo....', '.....ohhhHo.....', '................', '................', '............rwo.', 'oHho........wrwo', 'oHHo........orro', '.oo..........oo.'], maikoR: [-3, '....oooo........', '...ohihHo.......', '..ohhhhhHo......', '...ohhhHo.......', '................', '.....rw.........', '....wrwr........', '.oHHhrwh........', '.oHHHhh.........'], maikoU: [-3, '......oooo......', '.....ohihHo.....', '....ohhhhhHo....', '.....orrro......'],
  spikyD: [-2, '...o....oo...o..', '..ohoooohho.oho.', '..ohhhhhhhhohHo.', '.oohhhiihhhhhHoo', 'ohhhiiihhhhhhHHo'], spikyR: [-2, '..o...oo...o....', '..ohoohhoooho...', '.oohhhhhhhhhho..', 'ohhhhiihhhhhhho.', '.ohhiiihhhhhhhoo'], spikyU: [-2, '...o....oo...o..', '..ohoooohho.oho.', '..ohhhhhhhhohHo.', '.oohhhiihhhhhHoo', 'ohhhiiihhhhhhHHo'],
  beardD: [9, '.....tttttt.....', '....ottttttoo...', '.....otttto.....', '......otto......'], beardR: [9, '.......ttttt....', '.......ottto....', '........oto.....'],
  capD: [-1, '.....oooooo.....', '...ooqqqqqqoo...', '..oqzzzqqqqqQo..', '.oqzzqqqqqqqqQo.', '.oqqqqqqqqqqqQo.', '.oQQQQQQQQQQQQo.', '..ozzzzzzzzzzo..', '...oooooooooo...'], capR: [-1, '.....oooooo.....', '...ooqqqqqqoo...', '..oqzzzqqqqqQo..', '.oqzzqqqqqqqqo..', '.oqqqqqqqqqqqo..', '.oQQQQQQQQQQzzzo', '..ooooooooooooo.'], capU: [-1, '.....oooooo.....', '...ooqqqqqqoo...', '..oqzzzqqqqqQo..', '.oqzzqqqqqqqqQo.', '.oqqqqqqqqqqqQo.', '.oQQQQQQQQQQQQo.', '..oooooooooooo..'],
  strawD: [-2, '......oooo......', '....ooqzqqoo....', '...oqzzqqqqQo...', '...oqqqqqqqQo...', '.oorrrrrrrrrroo.', 'oqzzqqqqqqqqqQQo', 'oQQQqqqqqqqQQQQo', '.oooooooooooooo.'],
  bandD: [4, '.owwwwwwwwwwwwo.', '.orrrrrrrrrrrro.'], eboshiD: [-7, '......oooo......', '.....oqqqQo.....', '.....ozqqQo.....', '....ozqqqqQo....', '....ozqqqqQo....', '....ozqqqqQo....', '....oqqqqqQo....', '....oqqqqqQo....', '...oqqqqqqqQo...'],
  topD: [11, '....oaaaaaAo....', '...oaaabbaaAo...', '..oaaaabbaaaAo..', '..oaoaabbaAoAo..', '..osoaabbaAoSo..', '..ooocccccCooo..'], topU: [11, '....oaaaaaAo....', '...oaaaaaaaAo...', '..oaaaaaaaaaAo..', '..oaoaaaaaAoAo..', '..osoaaaaaAoSo..', '..ooocccccCooo..'], topR: [11, '.....oaaaao.....', '....oaaaaabo....', '....oaAAaabo....', '....oaAAaabo....', '....oaSsaaAo....', '....occcccCo....'],
  // paso (1 y 2): brazos y piernas en oposición · carrera (3 = apoyo, 4 y 5 = zancada)
  topD1: [11, '....oaaaaaAo....', '...oaaabbaaAo...', '..oaaaabbaaaAo..', '..oaoaabbaAoSo..', '..oaoaabbaAooo..', '..osoccccCo.....', '..ooo...........'], topD2: [11, '....oaaaaaAo....', '...oaaabbaaAo...', '..oaaaabbaaaAo..', '..osoaabbaAoAo..', '..oooaabbaAoAo..', '....occccCoSo...', '...........ooo..'],
  topU1: [11, '....oaaaaaAo....', '...oaaaaaaaAo...', '..oaaaaaaaaaAo..', '..osoaaaaaAoAo..', '..oooaaaaaAoAo..', '....occccCoSo...', '...........ooo..'], topU2: [11, '....oaaaaaAo....', '...oaaaaaaaAo...', '..oaaaaaaaaaAo..', '..oaoaaaaaAoSo..', '..oaoaaaaaAooo..', '..osoccccCo.....', '..ooo...........'],
  topR1: [11, '.....oaaaao.....', '....oaaaaabo....', '....oaaAAabo....', '....oaaaAAAoo...', '....oaaaaAoSo...', '....occcccCoo...'], topR2: [11, '.....oaaaao.....', '....oaaaaabo....', '...oAAaaaabo....', '..oAAoaaaabo....', '..oSooaaaaAo....', '...oocccccCo....'],
  // filas de 20 px: sobresalen dos por cada lado (zancada de perfil)
  topD3: [11, '....oaaaaaAo....', '...oaaabbaaAo...', '..oaaaabbaaaAo..', '.oaaoaabbaAoAAo.', '..osoaabbaAoSo..', '...oocccccCoo...'],
  topD4: [11, '....oaaaaaAo....', '..ooaaabbaaAo...', '.oaaaaabbaaaAoo.', '.oasSoabbaAoaAAo', '..oooaabbaAooSSo', '....occcccCo.oo.'], topD5: [11, '....oaaaaaAo....', '...oaaabbaaAoo..', '.ooaaaabbaaaAAo.', 'oaaaoabbaAoSsAo.', 'osSooabbaAAooo..', '.oo.occcccCo....'],
  topU3: [11, '....oaaaaaAo....', '...oaaaaaaaAo...', '..oaaaaaaaaaAo..', '.oaaoaaaaaAoAAo.', '..oaoaaaaaAoAo..', '...oocccccCoo...'],
  topU4: [11, '....oaaaaaAo....', '..ooaaaaaaaAo...', '.oaaaaaaaaaaAoo.', '.oaaAoaaaaAoaAAo', '..oooaaaaaAooSSo', '....occcccCo.oo.'], topU5: [11, '....oaaaaaAo....', '...oaaaaaaaAoo..', '.ooaaaaaaaaaAAo.', 'oaaaoaaaaAoAAAo.', 'osSooaaaaAAooo..', '.oo.occcccCo....'],
  topR3: [11, '.....oaaaao.....', '....oaaaaabo....', '....oaAAaaboo...', '....oaAAAASSo...', '....oaaaaaooo...', '....occcccCo....'],
  topR4: [11, '.....oaaaao.....', '....oaaaaabo....', '....oaaaaabooo..', '....oaAAAAASSo..', '....oaaaaaAoo...', '....occcccCo....'], topR5: [11, '.....oaaaao.....', '..oooaaaaabo....', '.oAAAaaaaabo....', '.oAoaaaaaabo....', '.oSSoaaaaaAo....', '..ooocccccCo....'],
  armR5: [13, '..ooAAA.........', '.oAAAoo.........', '.oSSoo..........', '..oo............'], // brazo por delante de la mochila
  leg4: [17, '....occCccCo....', '....okKoccCo....', '.....ooocCCo....', '........okKo....', '........oooo....'], leg5: [17, '....occCccCo....', '....occookKo....', '....occCooo.....', '....okKo........', '....oooo........'],
  legR3: [17, '....occcccCo....', '...okoccCo......', '...okKokkKo.....', '....oooooo......'],
  legR4: [17, '..oo..occcccCo......', '.okKooccccoccCoo....', '.okKCccCoo.occkKo...', '..oooooo....ookkKo..', '..............oooo..'], legR5: [17, '..oo..occcccCo......', '.okKooccccoCCCoo....', '.okkccccoo.oCCkKo...', '..oooooo....ookkKo..', '..............oooo..'],
  skirt4: [16, '...occcccccCo...', '..occcccccccCo..', '....okKoosSo....', '.....oo.osSo....', '........okKo....', '........oooo....'], skirt5: [16, '...occcccccCo...', '..occcccccccCo..', '....osSookKo....', '....osSo.oo.....', '....okKo........', '....oooo........'],
  skirtR4: [16, '......occcccCo......', '....occcccccCCo.....', '..oooSSooooossSo....', '.okKSSo....ossSooo..', '.oooo.......ookkKo..', '..............oooo..'],
  // pies, mangas y vuelo del kimono y la hakama
  kfD0: [20, '....owwoowwo....', '.....oo..oo.....'], kfD1: [20, '.....ooowwwo....', '.......owwwo....', '........ooo.....'], kfD2: [20, '....owwwooo.....', '....owwwo.......', '.....ooo........'],
  kfR0: [20, '....owwowwo.....', '.....oo.oo......'], kfR1: [20, '...owwooowwo....', '...ooo...ooo....'], kfR2: [20, '....owwoowwo....', '....ooo..ooo....'], kfR4: [19, '..oaaaaaaaAAAo..', '.owwooooooowwwo.', '.ooo.......oooo.'],
  kimD4: [13, '.oaao......oaAo.', '.osSo......oaAAo', '..oo.......oSSo.', '............oo..'], kimD5: [13, '.oaao......oaAo.', 'oaaao......osSo.', '.osSo.......oo..', '..oo............'],
  kimR4: [14, '.......oAAoo....', '.......oAASSo...', '........oooo....'], kimR5: [14, '...oAAo.........', '..oSSAo.........', '...ooo..........'],
  leg0: [17, '....occCccCo....', '....occoocCo....', '....okKookKo....', '....oooooooo....'], leg1: [17, '....occCccCo....', '....okKoocCo....', '....ooookkKo....', '........oooo....'], leg2: [17, '....occCccCo....', '....occookKo....', '....okkKoooo....', '....oooo........'],
  legR0: [17, '....occcccCo....', '.....occCo......', '.....okkKo......', '.....ooooo......'], legR1: [17, '....occcccCo....', '...occoooccCo...', '..okKo..okkKo...', '..oooo..ooooo...'], legR2: [17, '....occcccCo....', '....occoccCo....', '...okKookkKo....', '...ooooooooo....'],
  skirt: [16, '...occcccccCo...', '..occcccccccCo..', '....osSoosSo....', '....okKookKo....', '....oooooooo....'], skirt1: [16, '...occcccccCo...', '..occcccccccCo..', '....okKoosSo....', '....ooookkKo....', '........oooo....'], skirt2: [16, '...occcccccCo...', '..occcccccccCo..', '....osSookKo....', '....okkKoooo....', '....oooo........'],
  skirtR0: [16, '....occcccCo....', '...occccccCCo...', '.....ossSo......', '.....okkKo......', '.....ooooo......'], skirtR1: [16, '....occcccCo....', '...occccccCCo...', '...osSo.osSo....', '..okKo..okkKo...', '..oooo..ooooo...'], skirtR2: [16, '....occcccCo....', '...occccccCCo...', '....osSosSo.....', '...okKookkKo....', '...ooooooooo....'],
  kimD: [11, '....oawsswAo....', '...oaaawwaaAo...', '..oaaaaawaaaAo..', '..oaaottttoAAo..', '..osoottttooSo..', '...ooaaaaaAoo...', '....oaaaaAAo....', '....oaaaaAAo....', '....oaaaaAAo....'], kimU: [11, '....oawwwwAo....', '...oaaaaaaaAo...', '..oaaattttaaAo..', '..oaaottttoAAo..', '..oaoottttooAo..', '...ooaaaaaAoo...', '....oaaaaAAo....', '....oaaaaAAo....', '....oaaaaAAo....'], kimR: [11, '.....oaawso.....', '....oaaaawo.....', '....oaaaaao.....', '...otaaAtto.....', '...otaAAoSo.....', '....oaaAAo......', '....oaaaaAo.....', '....oaaaaAo.....', '...oaaaaaAAo....'],
  hakD: [14, '..oaaottttoaAo..', '..osoccccccoSo..', '...occcccccCo...', '...occCccCcCo...', '..occcCccCccCo..', '..occcCccCccCo..'], hakR: [14, '...oaaaAtto.....', '...oaaAAoSo.....', '....occcco......', '....occcccCo....', '...occcCccCo....', '...occcCccCCo...'],
  packU: [11, '....oggggGGo....', '...oggggggGGo...', '...oggggggGGo...', '...ogGGGGGGGo...', '...oggggggGGo...', '....oooooooo....'], packD: [12, '....g......g....', '....g......g....', '....g......g....'], packR: [11, '..ooo...........', '.oggGo..........', '.oggGo..........', '.oggGo..........', '.ogGGo..........', '..ooo...........'],
  scarfD: [11, '...oyyyyyyyyo...', '....oyyyoyo.....', '.......oyyo.....', '.......oyo......'], scarfU: [11, '...oyyyyyyyyo...'], scarfR: [11, '....oyyyyyo.....', '..oyyoo.........'],
  kesaD: [12, '....tt..........', '....ttt.........', '.....ttt........', '......ttt.......', '.......ttt......', '........tt......'], apronD: [13, '......tttt......', '.....tttttt.....', '.....tttttt.....', '.....tttttt.....', '.....tttttt.....'], sailorD: [11, '....obbsbbbo....', '.....bbrbb......', '......rrr.......'], cameraD: [13, '......oooo......', '......owwo......', '......oooo......'],
};
function owSprite(look, dir, f) {
  const L = LOOKS[look] || LOOKS.player, D = dir === 'up' ? 'U' : dir === 'right' ? 'R' : 'D', kid = L.k && L.k < .9, long = L.fit !== 'casual', C = {};
  const set = (l, hex, tones) => { const r = RID[hex] !== undefined ? hex : mk(hex); [...l].forEach((c, i) => { C[c] = [RID[r], T5(tones[i])]; }); };
  set('sS', L.skin || 'skin', [3, 2]); set('hHi', L.hair, [3, 2, 4]); set('aA', L.a, [3, 2]); set('b', L.b, [3]); set('cC', L.c || L.a, [3, 2]); set('kK', '6a4634', [3, 2]); set('w', 'white', [4]); set('t', L.beard || L.kesa || L.apron || (L.fit === 'hakama' ? L.b : L.b), [3]); set('r', L.pin || 'd84040', [3]); set('qQz', L.hatc || L.a, [3, 2, 4]); set('gG', L.pack || L.a, [3, 2]); set('y', L.scarf || L.a, [3]); C.o = [RID.black, T5(1)]; C.e = [RID.black, T5(0)];
  const pen = P => {
    const lay = (n, dy = 0, dx = 0) => { const q = OW[n]; if (!q) return; for (let i = 1; i < q.length; i++) { const r = q[i], x0 = 2 + dx + (16 - r.length) / 2, y = q[0] + i - 1 + dy + 9; if (y >= 0 && y < 32) for (let j = 0; j < r.length; j++) { const c = C[r[j]], x = x0 + j; if (c && x >= 0 && x < 20) P.put(y * 20 + x, c[0], c[1]); } } };
    // andando, el cuerpo baja un píxel en cada paso; corriendo baja en el apoyo, salta en la zancada y la cabeza va por delante
    const run = f > 2, air = f > 3, dy = f && !air ? 1 : 0, dx = 0, hy = dy + (kid ? 2 : 0) + (run && D === 'D' ? 1 : 0), hx = run && D === 'R' ? 1 : 0, R_ = D === 'R';
    const body = n => lay(n, dy, dx), head = n => lay(n, hy, hx);
    if (long) {
      lay('kf' + (R_ ? 'R' + (air ? 4 : f % 3) : 'D' + f % 3)); lay('kim' + D); if (L.fit === 'hakama') lay(R_ ? 'hakR' : 'hakD');
      if (air) lay('kim' + (R_ ? 'R' : 'D') + f);
    }
    else {
      body('top' + D + (f || ''));
      if (L.skirt) lay('skirt' + (R_ ? 'R' + (air ? 4 : f % 3) : air ? f : f % 3 || '')); else lay(R_ ? 'legR' + f : 'leg' + (f === 3 ? 0 : f));
    }
    if (D === 'D') { if (L.kesa) lay('kesaD'); if (L.apron) body('apronD'); if (L.sailor) body('sailorD'); if (L.camera) body('cameraD'); if (L.pack) body('packD'); }
    if (L.pack && D !== 'D') body('pack' + D); if (L.pack && R_ && f === 5) body('armR5'); if (L.scarf) body('scarf' + D);
    if (L.hs === 'long' && D !== 'D') body('long' + D);
    head('head' + D); if (L.hs !== 'bald') head('hair' + D); if (!['short', 'bald'].includes(L.hs)) head(L.hs + D);
    if (L.beard && D !== 'U') head('beard' + D); if (L.hat) head(({ cap: 'cap' + D, officer: 'cap' + D, straw: 'strawD', band: 'bandD', eboshi: 'eboshiD' })[L.hat]);
  };
  const P = new Px(20, 32); pen(P); return { c: P.canvas({ max: 15 }), w: 20, h: 32, ax: 10, ay: 30 };
}
// s = 1: mapa (20×32, figura de 16) · s > 1: combate (64×64)
function charSprite(look, dir, f, s = 1) {
  const key = `ch_${look}_${dir}_${f}_${s}`; if (spriteCache[key]) return spriteCache[key];
  if (look === 'deer') { const r = pxSprite('deer_r' + f, 32, 32, 15, 29, P => drawDeer(P, f), { outline: true, inner: .12, max: 15 }, .46); return (spriteCache[key] = dir === 'left' || dir === 'down' ? mirror(r) : r); }
  if (dir === 'left') return (spriteCache[key] = mirror(charSprite(look, 'right', f, s)));
  if (s === 1) return (spriteCache[key] = owSprite(look, dir, f));
  return pxSprite(key, 64, 64, 32, 62, P => drawFigure(P, LOOKS[look] || LOOKS.player, dir, f), { outline: true, inner: .16, max: 15 }, LOOKS[look] && LOOKS[look].hat === 'eboshi' ? 1.02 : 1.15);
}
function mirror(s) { const c = mkCanvas(s.c.width, s.c.height), g = c.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(s.c, 0, 0); return { ...s, c, ax: s.w - s.ax }; }

// ---------- yōkai: 64×64, origen abajo al centro ----------
const eye = (P, x, y, r, iris = '8a5a20') => P.ell(x, y, r, r, 'white', { k: .3, b: .35 }).ell(x + r * .1, y + r * .05, r * .58, r * .62, mk(iris)).ell(x + r * .1, y + r * .05, r * .3, r * .38, 'black', { b: -.4 }).dot(x - r * .3, y - r * .4, 'white', .95);
const YK = {
  chochin(P) {
    P.cap(0, -57, 0, -52, 1.4, 1.4, 'dark'); P.part().ell(0, -30, 20, 22, 'glow', { b: .1, tex: (x, y) => (Math.round(y) % 5 === 0 ? -.24 : 0) }); P.part().rect(-11, -54, 22, 5, 'dark', (x, y) => y < 1 ? T5(4) : T5(2)).rect(-11, -10, 22, 5, 'dark', (x, y) => y < 1 ? T5(4) : T5(2));
    P.part().poly([[-15, -28], [15, -28], [12, -20], [0, -17], [-12, -20]], 'black', { l: T5(1) }); for (let i = -3; i <= 3; i++) P.poly([[i * 4 - 2, -28], [i * 4 + 2, -28], [i * 4, -24.6]], 'white', { l: T5(4) });
    P.part().poly([[-6, -23], [6, -23], [8, -10], [4, -1], [-1, -3], [-6, -12]], 'red', { round: .7 }).line(0, -21, 1, -7, 'red', T5(1), .5); P.part(); eye(P, 0, -39, 8, 'c04020'); P.line(-9, -48, -3, -49.6, 'dark', T5(0), 1).line(9, -48, 3, -49.6, 'dark', T5(0), 1);
  },
  tanuki(P) {
    const F = mk('9c7048'); P.part().ell(19, -13, 8, 11, F, { rot: .5, tex: (x, y) => (Math.floor((y + x * .3) / 5) % 2 ? -.25 : 0) }); [-1, 1].forEach(s => P.part().ell(s * 9, -3, 7, 3.4, 'dark', { b: .1 })); P.part().ell(0, -17, 16, 16, F).ell(0, -14, 11, 12, 'plaster', { b: -.02 }); P.line(-4, -12, 4, -12, 'plaster', T5(2), .5);
    [-1, 1].forEach(s => { P.part().cap(s * 14, -25, s * 17, -13, 4, 3.4, F).ell(s * 17, -11, 3.6, 3.4, 'dark', { b: .1 }); P.part().ell(s * 10, -52, 4.6, 5, F).ell(s * 10, -51, 2.4, 3, 'dark'); });
    P.part().ell(0, -41, 15, 12, F).ell(0, -36, 9, 6.6, 'plaster'); [-1, 1].forEach(s => { P.ell(s * 7, -41, 5.4, 4.4, 'dark', { rot: s * .5, b: .05 }); eye(P, s * 6.4, -41.6, 2.6); }); P.ell(0, -38, 2.4, 1.8, 'black', { b: .1 }).line(-3.6, -33, 0, -32, 'dark', T5(0), .5).line(3.6, -33, 0, -32, 'dark', T5(0), .5);
    P.part().poly([[-9, -54], [0, -62], [9, -54], [0, -50]], 'leaf', { l: (x, y) => .74 - (y + 58) * .05 }).line(-8, -54, 8, -54, 'leaf', T5(1), .4); P.part().ell(20, -20, 4.6, 6, 'wood').rect(18, -28, 4, 4, 'wood', T5(2)).text('酒', 20, -20, 7, 'dark', T5(0));
  },
  kappa(P) {
    const F = mk('5fa858'); P.part().ell(0, -20, 18, 18, 'moss', { tex: (x, y) => ((Math.round(x) % 7 === 0 || Math.round(y) % 7 === 0) ? -.2 : 0) }); [-1, 1].forEach(s => { P.part().cap(s * 7, -10, s * 9, -4, 4, 3.4, F).ell(s * 11, -2.4, 6.4, 2.6, 'gold', { b: -.1 }); P.part().cap(s * 12, -26, s * 20, -16, 3.4, 2.8, F).ell(s * 21, -14, 3.2, 3.2, F); });
    P.part().ell(0, -18, 11.6, 13, 'sand', { tex: (x, y) => (Math.round(y) % 6 === 0 || Math.abs(x) < .6 ? -.2 : 0) }); P.part().ell(0, -41, 14, 12.4, F); P.part(); for (let i = -7; i <= 7; i++) P.poly([[i * 2 - 1.6, -50 + Math.abs(i) * .5], [i * 2 + 1.6, -50 + Math.abs(i) * .5], [i * 2.4, -43 + Math.abs(i) * .7]], 'black', { l: T5(i & 1 ? 1 : 2) });
    P.part().ell(0, -52, 9.6, 3.8, 'white').ell(0, -52.6, 7, 2.2, 'water', { b: .2 }); [-1, 1].forEach(s => eye(P, s * 6, -40, 3.6)); P.part().poly([[-6, -36], [6, -36], [4, -31], [0, -29], [-4, -31]], 'gold', { l: (x, y) => y < -33.6 ? T5(3) : T5(2) }).line(-5, -33.4, 5, -33.4, 'gold', T5(0), .4);
    P.part().cap(-24, -20, -18, -10, 2.6, 2.4, 'leaf', { tex: (x, y) => (Math.round(x + y) % 4 === 0 ? .2 : 0) });
  },
  tengu(P) {
    [-1, 1].forEach(s => { for (let i = 0; i < 6; i++) P.part().ell(s * (15 + i * 2.2), -34 + i * 5, 3.4, 11 - i * .8, 'black', { rot: -s * (.9 - i * .14), b: .1 }); }); [-1, 1].forEach(s => { P.part().rect(s * 6 - 4, -4, 8, 2, 'wood', T5(3)).rect(s * 6 - 1, -2, 2, 3, 'wood', T5(1)); P.ell(s * 6, -5.6, 3.6, 2, 'white'); });
    P.part().poly([[-9, -36], [9, -36], [14, -7], [-14, -7]], 'white', { round: .5, tex: x => (Math.round(x) % 5 === 0 ? -.18 : 0) }).poly([[-9, -36], [-3, -37], [3, -20], [-1, -18]], 'gold', { l: T5(2) }).poly([[9, -36], [3, -37], [-3, -20], [1, -18]], 'gold', { l: T5(3) }); [-6, 6].forEach(x => P.ell(x * .7, -27, 2.4, 2.4, 'red')); P.rect(-11, -20, 22, 3, 'dark', T5(2));
    [-1, 1].forEach(s => { P.part().poly([[s * 8, -35], [s * 13, -33], [s * 19, -20], [s * 12, -17]], 'white', { l: s < 0 ? T5(3) : T5(2) }).ell(s * 16, -18, 3, 3, 'red'); }); P.part().cap(17, -18, 22, -34, 1.2, 1, 'wood').poly([[17, -34], [21, -50], [29, -46], [27, -34]], 'leaf', { l: (x) => (Math.round(x) % 3 === 0 ? T5(1) : T5(3)) });
    P.part().ell(0, -44, 10.6, 11, 'red', { b: -.04 }); P.part().poly([[-11, -46], [-10, -54], [0, -57], [10, -54], [11, -46], [6, -50], [-6, -50]], 'white', { l: T5(3) }).ell(-10, -40, 3, 6, 'white').ell(10, -40, 3, 6, 'white'); P.part().rect(-3, -61, 6, 5, 'black', T5(2)); [-1, 1].forEach(s => { P.poly([[s * 1.6, -47], [s * 8, -50], [s * 7, -46.6]], 'white', { l: T5(4) }); P.ell(s * 4.4, -44.6, 1.9, 1.4, 'gold', { b: .3 }).dot(s * 4.4, -44.6, 'black', .1); }); P.part().cap(0, -42, 4, -38.6, 2.4, 1.8, 'red', { b: .12 }).cap(4, -38.6, 11, -37.4, 1.8, 1.6, 'red', { b: .12 }); P.poly([[-6, -37], [2, -37], [-2, -26]], 'white', { l: T5(3) });
  },
  karakasa(P) {
    P.cap(0, -14, 0, -5, 3, 2.6, 'skin').part().rect(-7, -5, 14, 2, 'wood', T5(3)).rect(-5, -3, 2, 3, 'wood', T5(1)).rect(3, -3, 2, 3, 'wood', T5(1)); const V = mk('8a58b0');
    P.part().poly([[0, -60], [5, -55], [22, -17], [15, -20], [9, -14], [0, -18], [-9, -14], [-15, -20], [-22, -17], [-5, -55]], V, { l: (x, y) => { const k = x / (y + 62) * 2.6; return .68 - x * .012 + (Math.abs(k * 2.2 - Math.round(k * 2.2)) < .13 ? -.24 : 0); } }); P.part().rect(-2, -63, 4, 6, 'gold', T5(2)); P.part(); eye(P, 0, -36, 8.4, 'b88020'); P.part().poly([[-9, -24], [9, -24], [6, -20], [-6, -20]], 'black', { l: T5(1) }).part().poly([[-3, -22], [5, -22], [9, -10], [6, -3], [2, -6], [1, -13]], 'red', { round: .6 });
    [-1, 1].forEach(s => P.part().cap(s * 17, -24, s * 25, -30, 1.8, 1.5, 'skin').ell(s * 26, -31, 2.2, 2.2, 'skin'));
  },
  kitsune(P) {
    const F = mk('e89040'); [[-.9, 0], [-.35, 0], [.35, 1], [.9, 1]].forEach(([a, m]) => P.part().ell(Math.sin(a) * 21, -26 - Math.cos(a) * 12, 5, 15, F, { rot: a }).ell(Math.sin(a) * 28, -26 - Math.cos(a) * 21, 3.6, 5.4, 'white', { rot: a }));
    P.part().ell(0, -15, 12, 15, F).ell(0, -18, 7.4, 10, 'white'); [-1, 1].forEach(s => { P.part().cap(s * 5, -14, s * 5.4, -4, 3.4, 2.8, F).ell(s * 5.6, -2.4, 3.8, 2.4, 'dark', { b: .1 }); P.part().poly([[s * 4, -43], [s * 14, -40], [s * 13, -57]], F, { l: s < 0 ? T5(3) : T5(2) }).poly([[s * 7, -44], [s * 12, -42], [s * 12, -52]], 'dark', { l: T5(2) }); });
    P.part().poly([[-14, -42], [0, -48], [14, -42], [11, -34], [3, -26], [-3, -26], [-11, -34]], F, { l: (x, y) => .72 - x * .012 + (y + 40) * -.01 }).poly([[-12, -36], [-4, -35], [0, -30], [4, -35], [12, -36], [3, -26], [-3, -26]], 'white', { l: (x) => x > 3 ? T5(3) : T5(4) }); P.ell(0, -27, 1.8, 1.5, 'black'); [-1, 1].forEach(s => { P.line(s * 3.6, -37, s * 6, -39, 'black', .1, .8).line(s * 6, -39, s * 8.6, -38.6, 'black', .1, .8); P.line(s * 2, -43, s * 4, -46, 'red', T5(2), .6); }); P.part().ell(0, -23.6, 7, 2, 'red').ell(0, -21, 2.4, 2.4, 'gold', { b: .1 });
  },
  kodama(P) {
    P.part().ell(0, -11, 9, 11, 'white', { b: -.04 }); [-1, 1].forEach(s => { P.part().cap(s * 8, -16, s * 13, -9, 2.6, 2, 'white').ell(s * 4.6, -1.8, 3.6, 2, 'white'); }); P.part().ell(0, -33, 16, 14.6, 'white', { b: .04 }).ell(-9, -44, 5, 4.6, 'white').ell(9, -42, 4, 3.8, 'white', { b: -.05 });
    P.part().ell(-6, -33, 3.6, 4.4, 'black').ell(6.4, -34, 2.7, 3.4, 'black').ell(1, -25.4, 2.2, 2.6, 'black'); P.part().cap(0, -46, 2, -54, 1, .8, 'leaf').ell(6, -56, 5, 2.6, 'leaf', { rot: -.4 }).ell(-3, -55, 4.4, 2.4, 'leaf', { rot: .5 }); [[-22, -48], [21, -50], [24, -18], [-22, -16]].forEach(([x, y]) => P.part().ell(x, y, 1.8, 1.8, 'glow', { b: .3 }));
  },
  umibozu(P) {
    const F = mk('343c68'); P.part().poly([[-24, 0], [-20, -28], [-13, -50], [0, -58], [13, -50], [20, -28], [24, 0]], F, { round: .7 }); P.part().ell(0, -42, 14.6, 15, F, { b: .04 }); [-1, 1].forEach(s => { P.part().cap(s * 18, -24, s * 26, -12, 4, 3.2, F); P.ell(s * 5.6, -42, 4.6, 5, 'glow', { b: .24 }).ell(s * 5.4, -41.6, 1.8, 2.6, 'black'); }); P.poly([[-7, -32], [7, -32], [4, -29.6], [-4, -29.6]], 'black', { l: T5(0) });
    P.part(); for (let i = -4; i <= 4; i++) P.ell(i * 7, -3 - (i & 1) * 2, 6, 4.4, 'sea', { b: .1 }).ell(i * 7 - 1, -6 - (i & 1) * 2, 3.6, 1.4, 'white', { b: .2 });
  },
};
const yokaiSprite = id => pxSprite('yk_' + id, 64, 64, 32, 63, YK[id], { outline: true, inner: .14, max: 15 });

// ---------- fondos de 240×160 (portada, introducción y combates) ----------
const bgCache = {};
// suelo en perspectiva: la textura del mapa, comprimida hacia el horizonte
function floor(P, y0, c1, tones, stripe = 1) { P.rect(0, y0, P.w, P.h - y0, c1, (x, y) => { let k = 0, a = 0; while (a <= y) a += 2 + k++ * stripe; return T5(tones[k % tones.length]); }); }
const disc = (P, x, y, rx, ry, ramp, t) => P.ell(x, y, rx, ry, ramp, { k: 0, b: T5(t) - .5 }).ell(x, y - 1, rx - 2, ry - 1.5, ramp, { k: 0, b: T5(Math.min(4, t + 1)) - .5 });
function backdrop(id) {
  if (bgCache[id]) return bgCache[id];
  const P = new Px(240, 160), hz = 58, put = (s, x, y) => P.stamp(s.P, Math.round(x - s.ax), Math.round(y - s.ay)), tree = (k, x, y) => put(TREES[k](k), x, y);
  if (id === 'title') {
    paintSky(P, 0, 104, 'dusk', 7); ridge(P, 104, 30, 'haze', 4, 1); paintFuji(P, 120, 104, 74, 138); ridge(P, 104, 9, 'pine', 6, 2); P.rect(0, 102, 240, 58, 'sea', (x, y, X, Y) => T5(Y % 5 === 0 && h01(X >> 3, Y, 2) > .5 ? 3 : y < 20 ? 2 : 1));
    for (let y = 104; y < 130; y++) for (let x = 60; x < 180; x++) if (Math.abs(x - 120) < 58 - (y - 104) * 1.7 && (y & 1) && h01(x >> 2, y, 3) > .25) P.put(y * 240 + x, RID.dusk, T5(3));
    put(struct('torii', 5, 1, { H: 58, w: 6, legs: 1, plate: 1 }), 150, 134); P.rect(152, 134, 76, 1, 'white', T5(3)); P.scan(0, 128, 100, 160, (i, x, y) => { const t = 158 - 24 * Math.pow(1 - x / 100, .6); if (y > t) P.put(i, RID.grass, T5(y < t + 1.5 ? 3 : 1)); }); put(struct('pagoda', 4, 4, { n: 5 }), 2, 146); tree('sakura', 78, 152); tree('sakura', 12, 160);
  } else if (id === 'asakusa' || id === 'intro') {
    paintSky(P, 0, hz + 6, 'sky', 6); ridge(P, hz + 4, 12, 'haze', 2, 2); put(struct('skytree', 3, 2), 196, hz + 96); put(struct('pagoda', 4, 4, { n: 5 }), 10, hz + 46); tree('sakura', 88, hz + 6); put(struct('hall', 9, 4, { steps: 44, text: '志', gable: 1, rh: 40, pod: 6 }), 60, hz + 8); tree('sakura', 6, hz + 8); tree('sakura', 214, hz + 8); tree('leaf', 236, hz + 8); floor(P, hz + 6, 'stone', [3, 3, 2, 3]);
  } else if (id === 'tokaido') {
    paintSky(P, 0, hz + 4, 'sky', 7); ridge(P, hz + 4, 16, 'haze', 4, 2); paintFuji(P, 108, hz + 4, 54, 104); ridge(P, hz + 4, 8, 'pine', 5, 2); P.rect(0, hz + 2, 240, 9, 'sea', (x, y, X) => T5(y > 7 ? 4 : (X + y * 9) % 23 < 5 ? 4 : 3)); floor(P, hz + 11, 'grass', [3, 3, 2, 3]); tree('pine', 12, hz + 22); tree('pine', 232, hz + 20);
  } else if (id === 'kyoto') {
    paintSky(P, 0, hz + 4, 'dusk', 5); ridge(P, hz + 4, 34, 'haze', 9, 0); ridge(P, hz + 6, 20, 'maple', 2, 1); for (let i = 0; i < 9; i++) if (i < 3 || i > 5) tree('maple', 10 + i * 28, hz + 8 + (i & 1) * 3); floor(P, hz + 6, 'stone', [3, 2, 3, 3]); [[104, 24, 26], [98, 36, 34], [90, 52, 46], [79, 74, 64]].forEach(([x, w, h], i) => { const T = ST.torii, Q = new Px(w + 18, h + 14, 9, h + 8); T.fn(Q, w, 1, { H: h, w: 3 + i }); P.id += 9; P.stamp(Q, x - 9 - 18, hz + 8 + i * 7 - h - 8); }); put(propS('fox'), 34, hz + 24);
  } else if (id === 'osaka') {
    paintSky(P, 0, hz + 6, 'night'); for (let i = 0; i < 14; i++) { const x = i * 18 - 4, h = 26 + hash(i, 2) % 30; P.rect(x, hz + 6 - h, 17, h, 'night', (a, b, X, Y) => T5(a < 1 ? 2 : 0)); for (let y = hz + 9 - h; y < hz; y += 5) for (let a = 3; a < 14; a += 4) if (hash(x + a, y) % 3) P.rect(x + a, y, 2, 3, 'glow', T5(3)); }
    put(struct('modern', 5, 4, { night: 1, H: 44, deco: 'crab', awn: 'red' }), 0, hz + 8); put(struct('modern', 5, 4, { night: 1, H: 40, deco: 'octopus', awn: 'verm' }), 160, hz + 8); put(struct('modern', 5, 4, { night: 1, H: 34, awn: 'blue', signs: [[8, -31, 40, 12, 'gold', 'red']] }), 80, hz + 6); floor(P, hz + 8, 'night', [3, 3, 2, 3]);
  } else if (id === 'ueno') {
    paintSky(P, 0, hz + 4, 'sky', 7); for (let i = 0; i < 9; i++) if (i < 2 || i > 6) tree('leaf', i * 30, hz + 4); put(struct('museo', 9, 5), 48, hz + 4); P.rect(0, hz + 4, 240, 4, 'stone', T5(3)); tree('sakura', 14, hz + 16); tree('sakura', 226, hz + 16); floor(P, hz + 8, 'lawn', [3, 3, 2, 3]);
  } else if (id === 'akihabara') {
    paintSky(P, 0, hz + 6, 'sky', 4); put(struct('modern', 5, 4, { H: 60, ramp: 'metal', awn: 'red', signs: [[8, -54, 60, 14, 'red', 'gold']] }), 0, hz + 8); put(struct('modern', 5, 4, { H: 52, awn: 'sakura', signs: [[8, -46, 56, 13, 'sakura', 'blue']] }), 160, hz + 8); put(struct('viaducto', 5, 2, { train: 0, cars: 1, line: 'gold', gaps: [[0, 5]] }), 80, hz + 8); floor(P, hz + 8, 'concrete', [3, 2, 3, 3]);
  } else if (id === 'shibuya') {
    paintSky(P, 0, hz + 6, 'dusk', 5); put(struct('cilindro', 6, 5, { H: 60, door: 1 }), 0, hz + 8); put(struct('pantalla', 5, 5, { H: 62 }), 160, hz + 8); put(struct('modern', 4, 4, { H: 44, awn: 'gold', signs: [[8, -38, 46, 12, 'gold', 'red']] }), 96, hz + 6); floor(P, hz + 8, 'asphalt', [2, 3, 2, 2]); for (let i = 0; i < 9; i++) P.poly([[20 + i * 24, hz + 14], [30 + i * 24, hz + 14], [26 + i * 26, hz + 24], [12 + i * 26, hz + 24]], 'white', { l: T5(3) });
  } else if (id === 'shinjuku') {
    paintSky(P, 0, hz + 6, 'night'); for (let i = 0; i < 14; i++) { const x = i * 18 - 4, h = 30 + hash(i, 7) % 30; P.rect(x, hz + 6 - h, 17, h, 'night', (a, b) => T5(a < 1 ? 2 : 0)); for (let y = hz + 9 - h; y < hz; y += 5) for (let a = 3; a < 14; a += 4) if (hash(x + a, y) % 3) P.rect(x + a, y, 2, 3, 'glow', T5(3)); }
    put(struct('arco', 6, 1, { text: '歌舞伎町', H: 54 }), 72, hz + 8); put(struct('modern', 4, 4, { night: 1, H: 46, awn: 'sakura', signs: [[8, -40, 46, 13, 'sakura']] }), 0, hz + 8); put(struct('modern', 4, 4, { night: 1, H: 50, awn: 'blue', signs: [[8, -44, 46, 13, 'blue', 'gold']] }), 176, hz + 8); floor(P, hz + 8, 'night', [3, 3, 2, 3]);
  } else if (id === 'hiroshima') {
    paintSky(P, 0, hz + 4, 'sky', 7); ridge(P, hz + 4, 16, 'haze', 7, 2); for (let i = 0; i < 9; i++) if (i < 3 || i > 6) tree('leaf', i * 30, hz + 4); put(struct('dome', 5, 4), 96, hz + 4); P.rect(0, hz + 4, 240, 3, 'stone', T5(2)).rect(0, hz + 7, 240, 12, 'water', (x, y, X) => T5((X + y * 7) % 19 < 4 ? 4 : y < 2 ? 1 : 3)).rect(0, hz + 19, 240, 2, 'stone', (x, y) => T5(y < 1 ? 4 : 1)); floor(P, hz + 21, 'lawn', [3, 3, 2, 3]);
  } else if (FONDOS[id]) paintFondo(P, FONDOS[id], hz, put, tree, floor);
  else {
    paintSky(P, 0, hz + 4, 'dusk', 6); ridge(P, hz + 2, 26, 'haze', 12, 0); P.rect(0, hz + 2, 240, 24, 'sea', (x, y, X, Y) => T5((X + Y * 11) % 27 < 7 && Y % 3 === 0 ? 4 : y < 7 ? 3 : 2)); put(struct('torii', 4, 1, { H: 52, w: 5, legs: 1, plate: 1 }), 76, hz + 16); P.rect(72, hz + 17, 74, 1, 'white', T5(4)); P.rect(0, hz + 25, 240, 2, 'white', T5(4)); floor(P, hz + 27, 'sand', [3, 3, 2, 3]); tree('maple', 6, hz + 34); tree('maple', 236, hz + 32);
  }
  if (!['title', 'intro'].includes(id)) { const r = { asakusa: 'grass', tokaido: 'grass', kyoto: 'maple', osaka: 'night', hiroshima: 'lawn', ueno: 'lawn', akihabara: 'stone', shibuya: 'asphalt', shinjuku: 'night' }[id] || FONDOS[id]?.floor || 'sand', t = r === 'night' ? 3 : r === 'maple' ? 2 : 2; P.part(); if (r === 'maple') { disc(P, 182, 66, 40, 9, 'dirt', 2); disc(P, 60, 108, 52, 11, 'dirt', 2); } else { disc(P, 182, 66, 40, 9, r, t); disc(P, 60, 108, 52, 11, r, t); } }
  return (bgCache[id] = P.canvas());
}
const drawBackdrop = (g, id) => g.drawImage(backdrop(id), 0, 0);
