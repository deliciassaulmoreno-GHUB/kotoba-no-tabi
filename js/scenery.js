'use strict';
// ============================================================
//  ESCENARIOS: suelo en metatiles de 16×16 y edificios reales.
//  Requiere pixel.js. Los edificios se dibujan con el origen en la
//  esquina inferior izquierda de su base (y negativa hacia arriba).
// ============================================================

// ---------- suelo ----------
const GRASSY = '.,fol', isLand = c => c !== '~';
const TUFT = ['2.2.2', '.222.', '..1..'], DAISY = ['.4.', '434', '.4.'];
const stampAt = (pat, x, y, px, py) => { const r = pat[y - py]; const c = r && r[x - px]; return c && c !== '.' ? +c : -1; };
// devuelve [rampa, tono] del píxel (px,py) de una casilla
function groundPx(ch, x, y, tx, ty, sea) {
  const X = tx * 16 + x, Y = ty * 16 + y, h = hash(tx, ty, 5); let t;
  switch (ch) {
    case '.': case 'f': case 'o':
      if (ch === 'f') { const q = (x >> 3) + (y >> 3) * 2, fx = x & 7, fy = y & 7, d = stampAt(DAISY, fx, fy, 2, 2); if (d >= 0) return [d === 3 ? 'gold' : ['red', 'white', 'sakura', 'white'][(q + h) & 3], d === 3 ? 3 : 3]; if (fy === 5 && (fx === 2 || fx === 4)) return ['grass', 1]; return ['grass', 3]; }
      if (ch === 'o') { const v = Y % 8, b = (X + (Y / 8 | 0) * 3) % 5; return ['tea', v === 7 ? 0 : v === 6 ? 1 : v === 0 ? (b < 3 ? 4 : 3) : v < 3 ? (b === 2 ? 4 : 3) : (b === 4 ? 1 : 2)]; }
      t = stampAt(TUFT, x, y, 2 + (h & 1), 3); if (t < 0) t = stampAt(TUFT, x, y, 9 + (h >> 2 & 1), 11); if (t < 0 && h % 5 === 0) t = stampAt(DAISY, x, y, 11, 3) >= 0 ? 4 : -1;
      return ['grass', t < 0 ? 3 : t];
    case ',': { const a = X % 8, b = Y % 8, k = Math.abs(a - 3.5) | 0; return ['leaf', b < 2 ? (k === 0 ? 4 : k === 3 ? 1 : 2) : b < 5 ? (k < 2 ? 3 : k === 2 ? 4 : 1) : b < 7 ? (k === 3 ? 3 : k === 0 ? 1 : 2) : 1]; }
    case 'l': return ['lawn', ((tx + ty) & 1) ? 3 : (X + Y) % 7 === 0 && Y % 3 === 0 ? 2 : 3];
    case '=': t = h01(X, Y, 3); return ['dirt', t > .985 ? 1 : t > .96 ? 4 : t < .03 ? 2 : 3];
    case 'Z': return ['sand', (Y + (Math.sin(X / 5) * 1.6 | 0)) % 8 === 0 && h01(X >> 2, Y, 4) > .45 ? 2 : h01(X, Y, 9) > .985 ? 4 : 3];
    case 'p': { const r = Y >> 3, w = (X + (r & 1) * 8) % 16, v = Y % 8, q = hash((X + (r & 1) * 8) >> 4, r, 2) % 6; return ['stone', v === 7 || w === 15 ? 1 : v === 0 || w === 0 ? 4 : q === 0 ? 2 : 3]; }
    case 'c': return ['concrete', y === 15 || x === 15 ? 2 : y === 0 || x === 0 ? 4 : 3];
    case 'w': return ['stone', (X * 3 + Y * 5) % 11 === 0 ? 2 : (X + Y * 2) % 5 === 0 ? 4 : 3 + ((X ^ Y) & 1)];
    case 'a': return ['asphalt', h01(X, Y, 1) > .97 ? 3 : 2];
    case 't': return y === 3 || y === 12 ? ['metal', 3] : y === 4 || y === 13 ? ['metal', 1] : ['concrete', x % 8 === 7 || y === 0 ? 1 : 2];
    case 'B': return ['wood', X % 4 === 3 ? 1 : (y === 2 || y === 13) && X % 4 === 1 ? 1 : ((X >> 2) * 7) % 5 === 0 ? 2 : 3];
    case 'k': return ['wood', Y % 4 === 3 ? 1 : X % 32 === ((Y >> 2) & 1) * 16 ? 1 : ((Y >> 2) * 5 + (X >> 5)) % 4 === 0 ? 2 : 3];
    case 'b': return ['concrete', X % 16 === 15 ? 1 : Y % 16 === 15 ? 2 : 3];
    case 'e': return ['stone', [4, 3, 3, 1][y & 3]];
    case '~': return [sea ? 'sea' : 'water', 3];
  }
  return ['grass', 3];
}
const isSoft = c => GRASSY.includes(c) || c === '=' || c === 'Z';
function paintGround(P, m) {
  const g = m.gnd, w = g[0].length, h = g.length, at = (x, y) => (g[Math.max(0, Math.min(h - 1, y))] || [])[Math.max(0, Math.min(w - 1, x))];
  for (let ty = 0; ty < h; ty++) for (let tx = 0; tx < w; tx++) {
    const c = g[ty][tx], N = at(tx, ty - 1), S_ = at(tx, ty + 1), O = at(tx - 1, ty), E = at(tx + 1, ty), wet = c === '~';
    // «otro»: terreno que invade con esquina redondeada
    const oth = n => wet ? (n !== '~' && !'Bbk'.includes(n)) : c === 'Z' || c === '=' ? GRASSY.includes(n) || n === '~' && false : !isSoft(c) && !'Bbk'.includes(c) ? GRASSY.includes(n) : false;
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const dn = oth(N) ? y : 99, ds = oth(S_) ? 15 - y : 99, dl = oth(O) ? x : 99, dr = oth(E) ? 15 - x : 99; let q = null;
      const v = Math.min(dn, ds), z = Math.min(dl, dr), round = isSoft(c) || (wet && isSoft(dn < 99 ? N : ds < 99 ? S_ : dl < 99 ? O : E)); let d = Math.min(v, z); if (round && v < 6 && z < 6) d = Math.min(d, v + z - 5);
      if (d < 0) { const n = v < 99 ? (dn < ds ? N : S_) : dl < dr ? O : E; q = groundPx(n, x, y, tx, ty, m.sea); }
      else if (wet && d < 99) {
        const n = d === dn || (dn < 6 && d === v + z - 5) ? N : d === ds ? S_ : dl < dr ? O : E, soft = isSoft(n);
        if (soft) q = d < 1 ? ['sand', 1] : d < 3 ? ['white', 4] : d < 5 ? [m.sea ? 'sea' : 'water', 4] : null;
        else if (dn < 9) q = dn < 1 ? ['stone', 4] : dn < 8 ? ['stone', (dn === 4 || (x + (dn > 4 ? 4 : 0)) % 8 === 7) ? 0 : 2] : ['water', 0];
        else q = d < 1 ? ['stone', 4] : d < 3 ? ['stone', 2] : d < 4 ? ['water', 1] : null;
      } else if (d < 2) q = isSoft(c) ? ['dirt', d < 1 ? 1 : 2] : d < 1 ? ['stone', 1] : null;
      if (!q) q = groundPx(c, x, y, tx, ty, m.sea);
      P.put((ty * 16 + y) * P.w + tx * 16 + x, RID[q[0]], T5(q[1]));
    }
  }
}
const WAVE = ['..444...........', '.4...4..........', '................', '................', '..........444...', '.........4...4..'];
function drawRipples(g, px, py, x, y, t) { // 4 fotogramas, como el agua animada de la época
  const f = Math.floor(t / 320) & 3, r = RAMPS[RID[G.map.sea ? 'sea' : 'water']], ox = (f * 2 + (y & 1) * 5) & 15, oy = 3 + (f === 1 || f === 2 ? 1 : 0); g.fillStyle = `rgb(${r[4]})`;
  if (hash(x, y, 7) % 5 === 0) return; for (let b = 0; b < 6; b++) for (let a = 0; a < 16; a++) if (WAVE[b][a] === '4') g.fillRect(px + ((a + ox) & 15), py + b + oy, 1, 1);
}
const tallTop = () => pxSprite('tall_top', 16, 9, 8, 9, P => { for (let x = 0; x < 16; x++) for (let y = 0; y < 9; y++) { const k = Math.abs(x % 8 - 3.5) | 0; if (y >= [3, 1, 0, 3][k]) P.put(y * 16 + x, RID.leaf, T5(y < 3 ? 4 : y < 6 ? (k === 3 ? 1 : 3) : k === 0 ? 1 : 2)); } }, { max: 15 });

// ---------- piezas de arquitectura ----------
// cubierta curva: rh = medio caballete, up = alzado de las esquinas
function roof(P, cx, hw, yr, ye, o = {}) {
  const { rh = hw * .72, up = 4, ramp = 'kawara', kind = 'tile', edge = 3 } = o, r = RID[ramp]; P.part();
  P.scan(cx - hw - 1, yr - 2, cx + hw + 1, ye + 1, (i, x, y, X, Y) => {
    const dx = x - cx, a = Math.abs(dx), yb = ye - up * Math.pow(Math.min(1, a / hw), 5); if (y > yb || y < yr) return; const v = (y - yr) / (ye - yr), w = Math.min(hw, rh + (hw - rh) * Math.pow(v + (ye - yb) / (ye - yr), 1.5)); if (a > w) return; let t;
    if (yb - y < edge) t = yb - y > edge - 1 ? 4 : (yb - y < 1 ? 0 : kind === 'tile' && X % 4 < 2 ? 3 : 1);
    else if (kind === 'tile') { const c = X % 4; t = c === 0 ? 1 : c === 1 ? 3 : 2; if (c === 1 && Y % 5 === 0) t = 4; if (v < .12) t = Math.max(1, t - 1); }
    else t = Y % 4 === 3 ? 1 : (X * 3 + Y * 7) % 13 === 0 ? 3 : v > .55 ? 3 : 2;
    if (w - a < 2 && v > .05) t = dx < 0 ? 4 : 3; P.put(i, r, T5(t));
  });
  P.part().rect(cx - rh - 1, yr - 3, rh * 2 + 2, 4, ramp, (x, y) => T5([4, 3, 1, 0][y | 0])); [-1, 1].forEach(s => P.rect(cx + s * rh - 1.5, yr - 5, 3, 5, ramp, x => T5(x < 1 ? 3 : 1)));
}
const colm = (P, x, y0, y1, w = 4, ramp = 'verm') => P.rect(x - w / 2, y0, w, y1 - y0, ramp, a => T5(a < 1 ? 4 : a >= w - 1 ? 1 : a >= w - 2 ? 2 : 3));
const beam = (P, x, y, w, h = 3, ramp = 'verm') => P.rect(x, y, w, h, ramp, (a, b) => T5(b < 1 ? 4 : b >= h - 1 ? 1 : 3));
const rafters = (P, x, y, w, h = 4, ramp = 'verm') => P.rect(x, y, w, h, ramp, (a, b, X) => T5(b >= h - 1 ? 1 : X % 4 < 2 ? 3 : 0));
const shade = (P, x, y, w, h = 3) => P.light(x, y, w, h, -.2);
const lattice = (P, x, y, w, h, ramp = 'dark', bg = 'glow', gap = 3) => P.rect(x, y, w, h, bg, T5(3)) && P.rect(x, y, w, h, ramp, T5(1)) && P.rect(x + 1, y + 1, w - 2, h - 2, bg, (a, b) => T5(3)) && (() => { for (let a = x + 1; a < x + w - 1; a += gap) P.rect(a, y + 1, 1, h - 2, ramp, T5(2)); P.rect(x + 1, y + (h >> 1), w - 2, 1, ramp, T5(2)); })();
const pane = (P, x, y, w, h, ramp = 'glass') => P.rect(x, y, w, h, 'metal', T5(1)).rect(x + 1, y + 1, w - 2, h - 2, ramp, (a, b) => T5((a + b) % 9 < 2 ? 4 : b < 2 ? 1 : 2));
function door(P, x, y0, w = 14, h = 19, o = {}) { const { ramp = 'dark', noren, text } = o; P.part().rect(x - w / 2 - 1, y0 - h - 1, w + 2, h + 1, ramp, T5(0)).rect(x - w / 2, y0 - h, w, h, 'plaster', (a, b) => a % (w / 2) < 1 || a >= w - 1 || b % 6 < 1 ? T5(0) : T5(b > h - 5 ? 1 : 3)); if (noren) { P.rect(x - w / 2 - 1, y0 - h, w + 2, 9, noren, (a, b) => a % 5 < 1 && b > 2 ? T5(0) : T5(b < 1 ? 4 : 3)); if (text) P.text(text, x, y0 - h + 4.5, 8, 'white', T5(4)); } }
function lantern(P, cx, cy, rx, ry, ramp = 'red', text) { P.part().ell(cx, cy, rx, ry, ramp, { k: .8, tex: (x, y) => (Math.round(y) % 3 === 0 ? -.2 : 0) }); const w = Math.round(rx * 1.1); P.rect(cx - w / 2, cy - ry - 1, w, 2, 'black', T5(1)).rect(cx - w / 2, cy + ry - 1, w, 2, 'black', T5(1)); if (text) P.text(text, cx, cy, 16, 'black', T5(0), true); }
const signb = (P, x, y, w, h, ramp, marks = 'white', vert) => { P.part().rect(x, y, w, h, ramp, (a, b) => T5(a < 1 || b < 1 ? 4 : a >= w - 1 || b >= h - 1 ? 1 : 3)); const n = Math.floor((vert ? h : w) - 3) / 6 | 0; for (let i = 0; i < n; i++) { const a = vert ? x + w / 2 - 2.5 : x + 2 + i * 6, b = vert ? y + 2 + i * 6 : y + h / 2 - 2.5; P.rect(a, b, 5, 1, marks, T5(4)).rect(a, b + 2, 5, 1, marks, T5(4)).rect(a + 2, b, 1, 5, marks, T5(4)).rect(a + (i % 2 ? 0 : 4), b + 3, 1, 2, marks, T5(4)); } };
const stonebase = (P, x, w, h) => P.rect(x, -h, w, h, 'stone', (a, b) => T5(b < 1 ? 4 : b >= h - 1 ? 0 : (a + (b >> 2 & 1) * 5) % 10 < 1 || b % 4 === 3 ? 1 : 2));
const steps = (P, x, w, h) => P.rect(x, -h, w, h, 'stone', (a, b) => T5([4, 3, 1][(b | 0) % 3]));

// ---------- edificios: h = alto en px (W = ancho), m = margen ----------
const ST = {
  // puerta de dos pisos (Hōzōmon, rōmon) o de uno (Kaminarimon)
  gate: { h: (W, o) => (o.two ? 118 : 84), m: 10, fn(P, W, D, o) {
    const [a, b] = o.open.map(v => v * 16), H = o.two ? 42 : 46, rf = { ramp: o.roof || 'kawara', kind: o.kind }, c = (a + b) / 2;
    [[4, a - 2], [b + 2, W - 4]].forEach(([x, z], i) => { P.rect(x, -H, z - x, H, 'plaster', T5(2)).rect(x + 3, -H + 8, z - x - 6, H - 14, 'black', T5(1)); if (o.gods) { const m = (x + z) / 2; P.part().ell(m, -14, 6, 9, i ? 'leaf' : 'red', { b: .05 }).ell(m, -26, 4, 4, i ? 'leaf' : 'red', { b: .1 }).cap(m - 6, -30, m + 6, -30, 1.4, 1.4, 'gold').cap(m - 5, -18, m - 8, -26, 1.6, 1.4, i ? 'leaf' : 'red'); } P.rect(x + 3, -6, z - x - 6, 6, 'verm', (q, v) => T5(v < 1 ? 4 : 2)); for (let q = x + 5; q < z - 3; q += 4) P.rect(q, -H + 8, 1, H - 14, 'verm', T5(2)); });
    [4, a, b, W - 4].forEach(x => { P.part(); colm(P, x, -H, 0, 5); P.rect(x - 3, -2, 6, 2, 'stone', T5(2)); }); P.part(); beam(P, 0, -H, W, 5); P.rect(2, -H - 6, W - 4, 6, 'plaster', x => T5(x % 12 < 3 ? 0 : 3)); beam(P, 0, -H - 3, W, 2, 'gold');
    if (o.two) { roof(P, W / 2, W / 2 + 6, -H - 20, -H - 2, { rh: W / 2 - 8, up: 3, ...rf }); const u = W / 2 - 10; P.part().rect(10, -H - 34, W - 20, 14, 'plaster', T5(3)); for (let x = 12; x <= W - 12; x += (W - 24) / 6) colm(P, x, -H - 34, -H - 18, 3); beam(P, 6, -H - 22, W - 12, 2); for (let x = 7; x < W - 6; x += 5) P.rect(x, -H - 25, 1, 5, 'verm', T5(3)); beam(P, 6, -H - 26, W - 12, 2); rafters(P, 8, -H - 38, W - 16); roof(P, W / 2, W / 2 + 9, -H - 70, -H - 36, { rh: u - 6, up: 5, ...rf }); }
    else { rafters(P, 0, -H - 9, W); roof(P, W / 2, W / 2 + 9, -H - 34, -H - 7, { rh: W / 2 + 2, up: 4, ...rf }); }
    if (o.text) { lantern(P, c, o.two ? -26 : -23, o.two ? 13 : 16, o.two ? 15 : 20, 'red', o.text); if (o.two) [a + 3, b - 3].forEach(x => P.part().ell(x, -28, 4, 7, 'black', { b: .12 }).rect(x - 2, -30, 4, 1, 'gold', T5(3))); } else if (o.rope) { P.part().cap(a + 3, -36, b - 3, -36, 2, 2, 'sand', { tex: x => (Math.round(x) % 4 === 0 ? -.2 : 0) }); for (let x = a + 8; x < b - 4; x += 9) P.poly([[x, -35], [x + 4, -35], [x + 3, -29], [x + 1, -29]], 'white', { l: T5(4) }); }
  } },
  // gran sala de templo o santuario
  hall: { h: (W, o) => (o.wall || 30) + (o.pod ?? 8) + (o.rh || 52) + 10, m: 14, fn(P, W, D, o) {
    const pod = o.pod ?? 8, wl = o.wall || 30, rh = o.rh || 52, body = o.body || 'verm', y = -pod, c = W / 2, n = Math.max(4, Math.round(W / 22)), g = (W - 16) / n, over = o.over ?? 10;
    if (pod) stonebase(P, 0, W, pod); P.rect(5, y - wl, W - 10, wl, o.fill || 'plaster', T5(3)); beam(P, 4, y - 3, W - 8, 3, body);
    for (let i = 0; i < n; i++) { const x = 8 + i * g; if (o.doors !== false) { P.rect(x + 3, y - wl + 9, g - 6, wl - 13, o.panel || 'dark', T5(1)); for (let q = x + 4; q < x + g - 4; q += 3) P.rect(q, y - wl + 10, 2, wl - 15, o.panel || 'dark', (a, b) => T5(b % 4 < 1 ? 1 : 2)); } }
    for (let i = 0; i <= n; i++) { P.part(); colm(P, 8 + i * g, y - wl, y, 4, body); } P.part(); beam(P, 3, y - wl + 5, W - 6, 3, body); rafters(P, 2, y - wl, W - 4, 5, body); shade(P, 4, y - wl + 5, W - 8, 4);
    if (o.steps !== 0) { const s = o.steps || 40; P.part().rect(c - s / 2 + 2, y - wl + 9, s - 4, wl - 9, 'black', T5(1)).rect(c - s / 2 + 6, y - 14, s - 12, 11, 'gold', (a, b) => T5(a % 6 < 1 ? 1 : b < 2 ? 4 : 2)); colm(P, c - s / 2, y - wl, y, 4, body); colm(P, c + s / 2, y - wl, y, 4, body); if (pod) steps(P, c - s / 2 - 2, s + 4, pod); }
    if (o.text) lantern(P, c, y - wl + 17, 11, 12, 'red', o.text); if (o.bell) { P.part().cap(c, y - wl + 8, c, y - 8, 1.6, 1.2, 'red', { tex: (a, b) => (Math.round(b) % 4 < 2 ? .3 : 0) }).ell(c, y - wl + 9, 3, 3, 'gold'); }
    roof(P, c, c + over, y - wl - rh, y - wl + 2, { rh: o.ridge || c * .62, up: 6, ramp: o.roof || 'kawara', kind: o.kind }); if (o.chigi) [-1, 1].forEach(s => { const x = c + s * (o.ridge || c * .62); P.line(x - 4, y - wl - rh + 1, x + 4, y - wl - rh - 9, 'gold', T5(3), 1).line(x + 4, y - wl - rh + 1, x - 4, y - wl - rh - 9, 'gold', T5(2), 1); });
    if (o.gable) { P.part().poly([[c - 24, y - wl - 8], [c, y - wl - 28], [c + 24, y - wl - 8]], o.roof || 'kawara', { l: (x, yy, u, v) => v > .8 ? T5(1) : T5(4) }).poly([[c - 15, y - wl - 9], [c, y - wl - 22], [c + 15, y - wl - 9]], 'plaster', { l: T5(3) }).rect(c - 1, y - wl - 20, 2, 11, body, T5(2)); }
  } },
  pagoda: { h: (W, o) => o.n * 20 + 46, m: 10, fn(P, W, D, o) {
    const c = W / 2, b = o.body || 'verm', rf = { ramp: o.roof || 'kawara', kind: o.kind }; stonebase(P, 2, W - 4, 4); let y = -4;
    for (let i = 0; i < o.n; i++) { const w = c - 8 - i * 1.6, hh = i ? 12 : 18; P.part().rect(c - w, y - hh, w * 2, hh, 'plaster', T5(3)); for (let k = 0; k <= 3; k++) colm(P, c - w + k * w * 2 / 3, y - hh, y, 3, b); P.rect(c - w / 3 + 2, y - hh + 4, w * 2 / 3 - 4, hh - 4, 'dark', T5(1)); if (i) { beam(P, c - w - 2, y - 4, w * 2 + 4, 2, b); } rafters(P, c - w - 3, y - hh, w * 2 + 6, 3, b); roof(P, c, w + 11, y - hh - 9, y - hh + 2, { rh: w - 1, up: 4, ...rf }); y -= hh + 8; }
    P.part().rect(c - 3, y - 4, 6, 4, 'gold', T5(1)).rect(c - 1, y - 26, 2, 24, 'gold', x => T5(x < 1 ? 3 : 1)); for (let i = 0; i < 6; i++) P.rect(c - 3, y - 8 - i * 3, 6, 1, 'gold', T5(3)); P.ell(c, y - 27, 1.6, 1.6, 'gold', { b: .2 });
  } },
  // casa de madera (machiya, ryokan, tienda). door: columna; heal: noren 宿
  machiya: { h: () => 66, m: 6, fn(P, W, D, o) {
    const b = o.body || 'dark', d = (o.door ?? 1) * 16 + 8, f = o.fill || 'plaster'; P.rect(2, -24, W - 4, 24, b, x => T5(x % 6 < 1 ? 0 : 2)); P.rect(2, -3, W - 4, 3, 'stone', T5(2));
    for (let x = 5; x < W - 14; x += 16) if (Math.abs(x + 6 - d) > 13) lattice(P, x, -19, 13, 14, b, o.dim ? 'plaster' : 'glow', 2);
    door(P, d, 0, 14, 18, { ramp: b, noren: o.noren || 'blue', text: o.text }); if (o.lamp !== false) { const x = d + (d < W - 20 ? 13 : -13); lantern(P, x, -14, 3.4, 5, o.lamp || 'red'); }
    P.part().rect(4, -40, W - 8, 14, f, T5(3)); P.rect(4, -40, W - 8, 2, b, T5(1)); for (let x = 9; x < W - 12; x += 16) lattice(P, x, -36, 10, 8, b, 'black', 2); [4, W - 6].forEach(x => P.rect(x, -40, 2, 14, b, T5(1)));
    roof(P, W / 2, W / 2 + 3, -31, -22, { rh: W / 2, up: 0, ramp: o.roof || 'kawara', edge: 2 }); roof(P, W / 2, W / 2 + 4, -62, -38, { rh: W / 2 - 3, up: 2, ramp: o.roof || 'kawara' });
  } },
  // edificio moderno. H alto; signs: rótulos; deco: figura de la fachada
  modern: { h: (W, o) => (o.H || 70) + (o.deco === 'runner' || o.deco === 'wheel' ? 46 : o.deco ? 14 : 6), m: 10, fn(P, W, D, o) {
    const H = o.H || 70, r = o.ramp || 'concrete', d = o.door === undefined ? null : o.door * 16 + 8; P.rect(0, -H, W, H, r, (x, y) => T5(y < 1 ? 4 : y < 6 ? 2 : x < 1 ? 4 : x >= W - 3 ? 1 : 3)); P.rect(2, -H + 1, W - 4, 4, r, T5(1));
    for (let y = -H + 11; y < -34; y += 13) for (let x = 5; x < W - 9; x += 11) pane(P, x, y, 9, 8, (hash(x, y, W) % 3) && o.night ? 'glow' : 'glass'); P.part().rect(1, -24, W - 2, 24, o.night ? 'glow' : 'glass', (x, y) => T5(x % 12 < 1 ? 0 : y < 4 ? 1 : (x + y) % 11 < 2 ? 4 : 3)).rect(1, -3, W - 2, 3, r, T5(1));
    if (d !== null) door(P, d, 0, 14, 19, { noren: o.noren || 'red', text: o.text }); P.part().rect(-1, -30, W + 2, 7, o.awn || 'red', (x, y) => T5(y >= 6 ? 0 : (x >> 2) % 2 ? 4 : 2)); shade(P, 1, -23, W - 2, 3);
    (o.signs || []).forEach(([x, y, w, h, c, mk2, v]) => signb(P, x, y, w, h, c, mk2 || 'white', v)); const c = W / 2, T = -H;
    if (o.deco === 'runner') { P.part().rect(c - 34, T - 42, 68, 46, 'metal', T5(1)).rect(c - 32, T - 40, 64, 42, 'blue', (x, y) => T5(y > 30 ? 2 : Math.hypot(x - 32, y - 24) < 17 ? 4 : 3)); const w = (a, b, e, f, q = 2) => P.cap(c + a, T + b, c + e, T + f, q, q, 'white', { b: .2, k: .3 }); P.part(); w(0, -24, 0, -13, 3); w(-1, -23, -9, -33, 1.5); w(1, -23, 9, -33, 1.5); w(-1, -13, -8, -7, 1.8); w(1, -13, 5, -8, 1.8); w(5, -8, 2, -2, 1.6); P.ell(c, T - 30, 3, 3.4, 'skin').rect(c - 3, T - 34, 6, 2, 'black', T5(1)).rect(c - 3, T - 21, 6, 2, 'red', T5(3)); }
    if (o.deco === 'crab') { P.part(); [-1, 1].forEach(s => { for (let i = 0; i < 3; i++) P.cap(c + s * 10, T + 20 + i * 4, c + s * (22 + i * 2), T + 17 + i * 8, 1.8, 1.2, 'verm'); P.cap(c + s * 11, T + 14, c + s * 21, T + 5, 2.4, 2, 'verm').ell(c + s * 23, T, 5, 6, 'red', { rot: s * .5 }).poly([[c + s * 22, T - 8], [c + s * 25, T - 1], [c + s * 28, T - 7]], r, { l: T5(3) }); }); P.part().ell(c, T + 18, 15, 10, 'red', { tex: (x, y) => ((Math.round(x) * 3 + Math.round(y) * 5) % 17 === 0 ? .2 : 0) }); [-1, 1].forEach(s => P.cap(c + s * 4, T + 10, c + s * 5, T + 6, 1, 1, 'red').ell(c + s * 5, T + 5, 2, 2, 'black')); }
    if (o.deco === 'octopus') { P.part(); for (let i = -3; i <= 3; i++) P.cap(c + i * 5, T + 14, c + i * 8, T + 24 + Math.abs(i % 2) * 3, 3, 2, 'verm'); P.part().ell(c, T + 4, 15, 14, 'verm').rect(c - 14, T - 3, 28, 4, 'white', T5(4)); [-1, 1].forEach(s => P.ell(c + s * 5, T + 7, 3, 3.4, 'white', { b: .3 }).ell(c + s * 5, T + 7.6, 1.5, 1.8, 'black')); P.ell(c, T + 13, 3, 2, 'dark'); }
    if (o.deco === 'fugu') P.part().ell(c, T + 8, 17, 13, 'sand', { tex: (x, y) => (y < T + 6 ? -.4 : 0) }).ell(c - 8, T + 5, 3, 3, 'white', { b: .3 }).ell(c - 8, T + 5, 1.4, 1.4, 'black').ell(c - 16, T + 10, 2.4, 2, 'red').poly([[c + 15, T + 8], [c + 24, T], [c + 23, T + 16]], 'gold', { l: T5(2) }).poly([[c + 1, T + 9], [c + 10, T + 6], [c + 7, T + 15]], 'gold', { l: T5(3) });
    if (o.deco === 'wheel') { P.part(); P.rect(c - 7, T - 36, 14, 40, 'red', x => T5(x < 1 ? 4 : x > 12 ? 1 : 2)).part().ell(c, T - 22, 5, 5, 'skin').ell(c, T - 28, 5, 2.4, 'black').ell(c, T - 11, 5.6, 7, 'blue'); P.part(); for (let a = 0; a < 6.28; a += .02) for (const q of [0, 1, 2, 3]) P.dot(c + Math.cos(a) * (15 + q), T - 8 + Math.sin(a) * (34 + q), 'gold', T5([1, 3, 4, 2][q])); for (let a = 0; a < 6.2; a += .785) P.part().rect(Math.round(c + Math.cos(a) * 17) - 3, Math.round(T - 8 + Math.sin(a) * 36) - 3, 6, 6, 'white', (x, y) => T5(y < 2 ? 4 : 2)); }
  } },
  // calle de tiendas vista desde arriba: side 1 = abre a la derecha
  nakamise: { h: (W, o, D) => D * 16 + 14, m: 4, fn(P, W, D, o) {
    const L = D * 16, s = o.side, X = x => (s > 0 ? x : W - x); const rr = (x, y, w, h, ramp, l) => P.rect(s > 0 ? x : W - x - w, y, w, h, ramp, l); rr(0, -L, W, L, 'dark', T5(1));
    rr(W - 9, -L - 4, 9, L + 4, 'wood', (a, b) => T5(b % 16 < 1 ? 0 : 2)); for (let y = -L + 2; y < -6; y += 16) { rr(W - 8, y, 7, 12, 'dark', T5(1)); for (let i = 0; i < 6; i++) rr(W - 8 + (i % 3) * 2.4, y + 1 + (i / 3 | 0) * 6, 2, 4, ['red', 'gold', 'blue', 'leaf', 'sakura', 'white'][(i + (y >> 4) + 8) % 6], T5(3)); }
    rr(0, -L - 10, W - 12, L + 2, 'copper', (a, b, xx, yy) => { const u = (s > 0 ? a : W - 12 - a) / (W - 12), q = yy % 4; return T5(Math.abs(u - .5) < .05 ? 4 : u < .5 ? (q === 0 ? 1 : q === 1 ? 4 : 3) : (q === 0 ? 0 : q === 1 ? 3 : 2)); }); rr(0, -8, W - 12, 8, 'plaster', (a, b) => T5(b < 1 ? 1 : 3)); rr(5, -7, 8, 7, 'dark', T5(2));
    rr(W - 14, -L - 10, 8, L + 6, 'red', (a, b) => T5((b >> 2) % 2 ? 3 : (s > 0 ? a : 8 - a) > 6 ? 2 : 4)); for (let y = -L; y < 0; y += 16) { const x = X(W - 6); P.part().ell(x, y, 2.4, 3.4, 'red', { b: .1 }); }
  } },
  infocenter: { h: () => 92, m: 6, fn(P, W, D, o) { let y = 0; [[22, 0], [18, 3], [20, -3], [16, 0]].forEach(([h, dx], i) => { const a = 3 + Math.max(0, dx), b = W - 3 + Math.min(0, dx); P.part().rect(a, y - h, b - a, h, 'glass', x => T5(x % 6 < 1 ? 1 : 3)); for (let x = a; x < b; x += 3) P.rect(x, y - h, 1, h, 'wood', T5(3)); P.poly([[a - 3, y - h + 2], [a + (b - a) * (i % 2 ? .35 : .65), y - h - 6], [b + 3, y - h + 2]], 'metal', { l: (x, yy, u, v) => v > .75 ? T5(4) : T5(2) }); y -= h; }); door(P, 24, 0, 14, 17, { ramp: 'wood' }); } },
  skytree: { h: () => 250, m: 4, fn(P, W) { const c = W / 2; P.poly([[c - 17, 0], [c + 17, 0], [c + 7, -110], [c + 5, -205], [c - 5, -205], [c - 7, -110]], 'metal', { l: (x, y, u, v, X, Y) => T5((X + Y) % 7 === 0 || (X - Y + 700) % 7 === 0 ? 2 : u < -.5 ? 4 : u > .55 ? 2 : 3) }); [[-128, 14, 9], [-172, 11, 7]].forEach(([y, w, h]) => { P.part().poly([[c - w, y - h], [c + w, y - h], [c + w - 4, y], [c - w + 4, y]], 'glass', { l: (x, yy, u, v) => T5(v < .2 ? 4 : v > .8 ? 1 : 2) }).rect(c - w, y - h - 2, w * 2, 2, 'white', T5(4)); }); P.part().rect(c - 2, -244, 4, 40, 'white', x => T5(x < 1 ? 4 : 2)).rect(c - 3, -224, 6, 3, 'metal', T5(2)); } },
  flame: { h: () => 74, m: 6, fn(P, W) { P.poly([[6, 0], [W - 6, 0], [W - 1, -34], [1, -34]], 'black', { l: (x, y, u) => T5(u < -.7 ? 3 : (Math.round(y) % 8 === 0) ? 1 : 2) }); P.part().ell(W / 2 - 6, -42, 15, 8, 'gold').ell(W / 2 + 10, -47, 14, 5.4, 'gold', { rot: -.25 }).ell(W / 2 + 23, -52, 6, 2.6, 'gold', { rot: -.3 }); } },
  torii: { h: (W, o) => o.H + 6, m: 8, fn(P, W, D, o) { // pilares en los bordes; se pasa por debajo
    const H = o.H, r = o.ramp || 'verm', w = o.w || 4, a = w / 2 + 1, b = W - w / 2 - 1, c = W / 2; colm(P, a, -H + 6, 0, w, r); colm(P, b, -H + 6, 0, w, r); if (r === 'verm') [a, b].forEach(x => P.rect(x - w / 2, -5, w, 5, 'black', T5(1)));
    if (o.legs) [a, b].forEach(x => [-1, 1].forEach(s => { P.part(); colm(P, x + s * 7, -H * .5, 0, 3, r); P.rect(x + s * 7 - 2, -H * .5 - 1, 4, 2, 'dark', T5(1)); P.rect(Math.min(x, x + s * 7), -H * .4, 7, 2, r, T5(2)); })); P.part(); beam(P, 0, -H * .74, W, Math.max(3, w * .8), r); P.rect(c - 2, -H + 6, 4, H * .26 - 6, r, T5(2)); if (o.plate) P.rect(c - 4, -H + 6, 8, H * .24, 'gold', (x, y) => T5(x < 1 || x >= 7 || y < 1 ? 4 : 0));
    if (o.legs) [a, b].forEach(x => P.part().ell(x, 0, 12, 2, 'white', { k: 0, b: .4 }).ell(x, 0, 8, 1, 'sea'));
    const k = Math.max(5, w * 1.6); P.part().scan(-7, -H - 5, W + 7, -H + k, (i, x, y) => { const u = (x - c) / (W / 2 + 6), t = -H - 3 * u * u * u * u; if (Math.abs(u) > 1 || y < t || y > t + k) return; const v = (y - t) / k; P.put(i, RID[v < .36 && r === 'verm' ? 'black' : r], T5(v < .18 ? 4 : v < .36 ? 2 : v > .85 ? 1 : 3)); });
  } },
  // salas propias
  kiyomizu: { h: () => 176, m: 12, fn(P, W) { // sala principal sobre la gran terraza de pilotes
    const st = -72; P.rect(2, st, W - 4, 72, 'dark', T5(0)); for (let y = st + 12; y < 0; y += 15) beam(P, 2, y, W - 4, 3, 'wood'); for (let x = 7; x < W; x += 14) { P.part(); colm(P, x, st, 0, 5, 'wood'); } P.part().rect(-4, st - 5, W + 8, 6, 'wood', (x, y) => T5(y < 1 ? 4 : y > 4 ? 0 : 3)); beam(P, -4, st - 14, W + 8, 2, 'wood'); for (let x = -3; x < W + 4; x += 9) P.rect(x, st - 16, 2, 12, 'wood', T5(2));
    P.part().rect(8, st - 40, W - 16, 27, 'plaster', T5(3)); for (let x = 10; x < W - 14; x += 16) P.rect(x + 3, st - 32, 11, 18, 'dark', (a, b) => T5(a % 3 < 1 || b % 4 < 1 ? 1 : 2)); for (let x = 10; x < W - 6; x += 16) colm(P, x, st - 40, st - 14, 3, 'wood'); rafters(P, 4, st - 42, W - 8, 4, 'wood'); beam(P, -4, st - 14, W + 8, 2, 'wood'); roof(P, W / 2, W / 2 + 10, st - 96, st - 38, { rh: W * .3, up: 7, ramp: 'hiwada', kind: 'bark' });
  } },
  dome: { h: () => 100, m: 6, fn(P, W) { // Cúpula de la Bomba Atómica
    const c = W / 2, br = (x, y, X, Y) => T5((Y % 4 === 0) || (X + (Y >> 2 & 1) * 4) % 8 === 0 ? 1 : h01(X >> 2, Y >> 2, 3) > .7 ? 2 : 3); const wall = (x, w, top) => { P.part().poly([[x, 0], ...top.map((t, i) => [x + i * w / (top.length - 1), -t]), [x + w, 0]], 'brick', { l: (a, b, u, v, X, Y) => br(a, b, X, Y) }); for (let y = -11; y > -Math.min(...top) + 9; y -= 15) for (let q = x + 5; q < x + w - 7; q += 12) P.rect(q, y - 7, 6, 9, 'dark', (a, b) => T5(b < 1 ? 2 : 0)); };
    wall(0, c - 13, [16, 30, 26, 37, 33, 44]); wall(c + 13, c - 13, [46, 40, 42, 29, 34, 18]); P.part().poly([[c - 17, 0], [c + 17, 0], [c + 16, -60], [c - 16, -60]], 'brick', { l: (a, b, u, v, X, Y) => br(a, b, X, Y) - (u > .55 ? .2 : 0) }); [-10, 0, 10].forEach(x => { [-16, -34, -52].forEach(y => P.rect(c + x - 3, y - 5, 6, 11, 'dark', (a, b) => T5(b < 1 ? 2 : 0))); }); P.rect(c - 18, -63, 36, 4, 'brick', (a, b) => T5(b < 1 ? 4 : 2));
    P.part(); for (let k = -3; k <= 3; k++) for (let t = 0; t <= 1.57; t += .04) P.dot(c + Math.sin(k / 3 * 1.57) * Math.cos(t) * 17, -63 - Math.sin(t) * 24, 'dark', T5(2)); [0, .45, .9].forEach(t => P.rect(c - Math.cos(t) * 17, -64 - Math.sin(t) * 24, Math.cos(t) * 34, 1, 'dark', T5(2))); P.rect(c - 3, -90, 6, 3, 'dark', T5(2)); for (let i = 0; i < 9; i++) P.ell(4 + i * (W - 8) / 8, -1, 4, 2.4, 'brick');
  } },
  cenotaph: { h: () => 36, m: 4, fn(P, W) { const c = W / 2; for (let k = 5; k >= 0; k--) P.scan(0, -34, W, 0, (i, x, y) => { const u = (x - c) / (c - 1), t = -31 + 29 * Math.pow(Math.abs(u), 2.4) - k * .3; if (Math.abs(u) > 1 || y < t) return; const inn = -23 + 25 * Math.pow(Math.abs(u * 1.28), 2.4); if (y > inn && Math.abs(u) < .8) return; P.put(i, RID.stone, T5(y < t + 1.6 ? 4 : u < 0 ? 3 : 2)); }); P.part().rect(c - 8, -8, 16, 8, 'black', (x, y) => T5(y < 1 ? 4 : 2)).ell(c, -10, 7, 2.4, 'red').ell(c - 4, -10.6, 2, 1.8, 'white').ell(c + 3, -10.8, 2, 1.8, 'gold'); } },
  museum: { h: () => 52, m: 2, fn(P, W) { P.rect(4, -18, W - 8, 18, 'black', T5(2)).rect(4, -4, W - 8, 4, 'concrete', T5(2)); for (let x = 8; x < W; x += 21) { P.part(); colm(P, x, -18, 0, 5, 'concrete'); } P.part().rect(0, -48, W, 31, 'concrete', (x, y) => T5(y < 1 ? 4 : y < 5 ? 3 : y > 28 ? 1 : x % 4 < 1 ? 4 : x % 4 < 2 ? 1 : 2)).rect(0, -43, W, 1, 'concrete', T5(1)); } },
  cranes: { h: () => 62, m: 4, fn(P, W) { const c = W / 2; P.poly([[c - 13, 0], [c - 8, 0], [c - 3, -20], [c + 3, -20], [c + 8, 0], [c + 13, 0], [c + 7, -30], [c, -38], [c - 7, -30]], 'stone', { l: (x) => x < c ? T5(3) : T5(2) }); P.part().ell(c, -10, 3, 4, 'gold'); P.part().cap(c, -39, c, -48, 2.4, 1.8, 'copper').ell(c, -51, 2.4, 2.6, 'copper').cap(c - 1, -47, c - 6, -54, 1, 1, 'copper').cap(c + 1, -47, c + 6, -54, 1, 1, 'copper').cap(c - 8, -56, c + 8, -56, 1, 1, 'gold').poly([[c - 6, -56], [c, -61], [c + 6, -56]], 'gold', { l: T5(3) }); [-1, 1].forEach(s => { P.part().rect(c + s * 16 - 3, -9, 6, 9, 'glass', T5(3)); for (let i = 0; i < 6; i++) P.rect(c + s * 16 - 3 + (i % 3) * 2, -8 + (i / 3 | 0) * 4, 2, 4, ['red', 'gold', 'blue', 'leaf', 'sakura', 'verm'][i], T5(3)); }); } },
  tram: { h: () => 34, m: 2, fn(P, W) { P.rect(1, -30, W - 2, 27, 'plaster', (x, y) => T5(y < 1 ? 4 : 3)).rect(1, -14, W - 2, 10, 'copper', (x, y) => T5(y < 1 ? 4 : 2)).rect(3, -32, W - 6, 2, 'metal', T5(2)); for (let x = 4; x < W - 8; x += 10) pane(P, x, -26, 8, 10); [0, W - 13].forEach(x => P.rect(x + 2, -26, 9, 21, 'dark', T5(1)).rect(x + 3, -25, 7, 14, 'glass', T5(3))); P.rect(2, -4, W - 4, 3, 'black', T5(1)); [12, 20, W - 20, W - 12].forEach(x => P.ell(x, -2, 2.4, 2.4, 'metal')); } },
  boat: { h: () => 34, m: 4, fn(P, W) { P.poly([[0, -12], [W, -12], [W - 5, 0], [6, 0]], 'white', { l: (x, y) => y > -4 ? T5(1) : y > -8 ? T5(2) : T5(4) }).rect(4, -8, W - 9, 2, 'blue', T5(2)); P.part().rect(8, -24, W - 20, 12, 'white', (x, y) => T5(y < 1 ? 4 : 3)); for (let x = 11; x < W - 18; x += 8) pane(P, x, -21, 6, 6); P.part().rect(16, -31, 14, 8, 'white', (x, y) => T5(y < 1 ? 4 : 3)); pane(P, 18, -29, 10, 4); P.rect(33, -30, 4, 7, 'red', T5(3)); } },
  jokoro: { h: () => 44, m: 4, fn(P, W) { const c = W / 2; [[-9, 4], [0, 4], [9, 4]].forEach(([x]) => P.cap(c + x, -9, c + x * 1.2, -1, 2, 1.6, 'copper')); P.part().ell(c, -14, 13, 7.6, 'copper').rect(c - 14, -20, 28, 3, 'copper', (x, y) => T5(y < 1 ? 4 : 2)).rect(c - 8, -15, 16, 1, 'gold', T5(3)); [-11, 11].forEach(x => { P.part(); colm(P, c + x, -33, -19, 2, 'copper'); }); roof(P, c, 16, -42, -32, { rh: 5, up: 3, ramp: 'copper' }); } },
  terminal: { h: () => 52, m: 4, fn(P, W, D, o) { P.rect(2, -28, W - 4, 28, 'plaster', T5(3)); for (let x = 5; x < W - 12; x += 13) pane(P, x, -20, 11, 13); for (let x = 3; x < W; x += 18) colm(P, x, -28, 0, 3, 'wood'); door(P, W / 2, 0, 16, 18, { ramp: 'wood' }); roof(P, W / 2, W / 2 + 4, -48, -26, { rh: W / 2 - 10, up: 2 }); signb(P, W / 2 - 16, -36, 32, 8, 'white', 'blue'); } },
  hut: { h: () => 40, m: 5, fn(P, W, D, o) { P.rect(2, -20, W - 4, 20, 'dark', T5(1)); [3, W - 3].forEach(x => colm(P, x, -22, 0, 3, 'wood')); P.rect(4, -9, W - 8, 9, 'wood', (x, y) => T5(y < 1 ? 4 : x % 5 < 1 ? 1 : 3)); for (let x = 7; x < W - 6; x += 6) P.ell(x, -11, 2.4, 1.8, ['verm', 'gold', 'leaf'][x % 3]); P.rect(3, -21, W - 6, 5, o.noren || 'red', x => T5(x % 6 < 1 ? 1 : 3)); roof(P, W / 2, W / 2 + 3, -37, -20, { rh: W / 2 - 5, up: 1, ramp: o.roof || 'hiwada', kind: 'bark' }); lantern(P, W - 5, -13, 2.6, 4); } },
  toribeam: { h: () => 28, m: 0, fn(P, W) { P.rect(0, -4, W, 4, 'stone', T5(2)); } },
  // barandillas: se colocan delante (parte baja) y detrás del puente
  rail: { h: () => 16, m: 0, fn(P, W, D, o) { const r = o.ramp || 'verm'; for (let x = 1; x < W; x += 15) { P.part(); colm(P, x + 1, -13, 0, 3, r); P.rect(x - .5, -15, 3, 2, r === 'verm' ? 'gold' : r, T5(3)); } beam(P, 0, -11, W, 2, r); beam(P, 0, -6, W, 2, r); } },
  vrail: { h: (W, o, D) => D * 16 + 10, m: 2, fn(P, W, D, o) { const r = o.ramp || 'verm', x = o.right ? W - 3 : 0; P.rect(x, -D * 16 - 8, 3, D * 16 + 4, r, a => T5(a < 1 ? 4 : a < 2 ? 3 : 1)); for (let y = -D * 16 + 8; y <= 0; y += 16) { P.part(); colm(P, x + 1.5, y - 14, y, 4, r); P.rect(x, y - 15, 3, 2, r === 'verm' ? 'gold' : r, T5(4)); } } },
};
const struct = (type, w, d, o = {}) => { const t = ST[type], W = w * 16, m = t.m, H = Math.ceil(t.h(W, o, d)) + 4; return pxSprite(`st_${type}_${w}_${d}_${JSON.stringify(o)}`, W + m * 2, H + 2, m, H, P => t.fn(P, W, d, o), { outline: true }); };

// ---------- objetos de una casilla ----------
const PROP = {
  toro: [16, 32, P => { P.rect(-6, -3, 12, 3, 'stone', (x, y) => T5(y < 1 ? 4 : 1)); colm(P, 0, -14, -3, 4, 'stone'); P.part().rect(-5, -17, 10, 3, 'stone', (x, y) => T5(y < 1 ? 4 : 2)).rect(-4, -23, 8, 6, 'stone', T5(2)).rect(-2, -22, 4, 4, 'glow', T5(3)); P.part().poly([[-7, -22], [-3, -27], [3, -27], [7, -22]], 'stone', { l: (x, y) => x < 0 ? T5(3) : T5(1) }).rect(-1, -30, 2, 3, 'stone', T5(3)); }],
  sign: [20, 24, P => { colm(P, -5, -10, 0, 2, 'wood'); colm(P, 5, -10, 0, 2, 'wood'); P.part().rect(-8, -17, 16, 10, 'wood', (x, y) => T5(y < 1 ? 4 : y >= 9 ? 1 : 3)); [-15, -12, -10].forEach((y, i) => P.rect(-6, y, [12, 9, 11][i], 1, 'dark', T5(0))); P.poly([[-10, -16], [0, -21], [10, -16]], 'kawara', { l: (x, y, u, v) => v > .7 ? T5(1) : T5(3) }); }],
  rock: [20, 20, P => P.ell(0, -6, 8, 7, 'stone').ell(4, -4, 4, 4, 'stone', { b: -.1 }).ell(-3, -9, 3.4, 2.4, 'stone', { b: .15 })],
  fox: [16, 28, P => { P.rect(-6, -8, 12, 8, 'stone', (x, y) => T5(y < 1 ? 4 : 2)); P.part().ell(0, -13, 4, 6, 'white').ell(4, -16, 2, 5, 'white', { rot: .4, b: -.1 }); P.part().ell(-1, -20, 4, 3.4, 'white').poly([[-5, -21], [-4, -26], [-1, -23]], 'white', { l: T5(4) }).poly([[0, -23], [3, -26], [3, -21]], 'white', { l: T5(3) }).ell(-4, -19, 2, 1.4, 'white'); P.dot(-2, -20.5, 'black', .1).rect(-3, -17, 6, 2, 'red', T5(3)); }],
  flameP: [34, 32, P => { P.poly([[-15, 0], [15, 0], [9, -9], [-9, -9]], 'stone', { l: x => x < 0 ? T5(3) : T5(2) }).ell(0, -10, 9, 2.6, 'stone', { b: .1 }).ell(0, -10, 5, 1.4, 'black'); }],
  lamp: [12, 40, P => { colm(P, 0, -32, 0, 2, 'metal'); P.ell(0, -34, 3.4, 3.4, 'glow', { b: .25 }).rect(-2, -2, 4, 2, 'metal', T5(1)); }],
  vend: [16, 28, P => { P.rect(-7, -23, 14, 23, 'red', (x, y) => T5(x < 1 ? 4 : x >= 13 ? 1 : 3)).rect(-5, -21, 10, 9, 'glass', T5(4)); for (let i = 0; i < 6; i++) P.rect(-4 + (i % 3) * 3, -20 + (i / 3 | 0) * 4, 2, 3, ['blue', 'gold', 'leaf', 'red', 'white', 'verm'][i], T5(2)); P.rect(-4, -6, 8, 3, 'black', T5(1)); }],
  ginkgo: [26, 48, P => { P.cap(0, 0, 0, -16, 2.4, 1.8, 'bark'); crown(P, [[-5, -17, 5.5], [5, -17, 5.5], [0, -24, 8.5], [0, -34, 6], [0, -40, 3.6]], 'leaf2', 0, -26, 12); }],
  pole: [22, 58, P => { colm(P, 0, -54, 0, 3, 'concrete'); P.rect(-9, -50, 18, 2, 'metal', T5(1)).rect(-7, -44, 14, 2, 'metal', T5(1)).rect(2, -42, 5, 8, 'metal', T5(3)); }],
  koi: [16, 10, P => P.ell(0, -4, 4, 1.8, 'verm').ell(4, -4, 1.6, 2, 'white')],
};
const propS = k => pxSprite('prop_' + k, PROP[k][0], PROP[k][1], PROP[k][0] / 2, PROP[k][1] - 2, PROP[k][2]);
const TREES = { leaf: broadTree, leaf2: broadTree, sakura: broadTree, maple: broadTree, cedar: cedarTree, pine: pineTree };

// ---------- monte Fuji y cielo (también en los fondos) ----------
function paintSky(P, y0, y1, ramp = 'sky', clouds = 0) { P.rect(0, y0, P.w, y1 - y0, ramp, (x, y) => T5(Math.min(4, (y / (y1 - y0) * 5) | 0))); for (let i = 0; i < clouds; i++) { const x = h01(i, 3, 1) * P.w, y = y0 + 8 + h01(i, 5, 2) * (y1 - y0) * .45, w = 14 + h01(i, 1, 3) * 16; P.rect(x - w, y, w * 2, 3, 'white', T5(4)).ell(x - w * .4, y, w * .4, 5, 'white', { k: 0, b: .45 }).ell(x + w * .25, y - 1, w * .45, 7, 'white', { k: 0, b: .45 }).rect(x - w + 4, y + 3, w * 2 - 10, 1, 'white', T5(3)); } }
function paintFuji(P, cx, base, H, hw, ramp = 'fuji') {
  P.scan(cx - hw, base - H - 2, cx + hw, base, (i, x, y, X, Y) => { const a = Math.min(1, Math.abs(x - cx) / hw), top = base - H * Math.pow(1 - a, 1.75) * 1.06; const flat = base - H + (X % 7 < 3 ? 1 : 0); if (y < Math.max(top, flat)) return; const v = (y - (base - H)) / H, snow = .3 + .1 * Math.sin((x - cx) / 4.2) + .05 * Math.sin((x - cx) / 1.7), rid = (x - cx) / (6 + v * 30); if (v < snow) P.put(i, RID.white, T5(rid > .25 + .2 * Math.sin(y / 3) ? 2 : 4)); else P.put(i, RID[ramp], T5(rid > .2 + .25 * Math.sin(y / 5) ? (v > .75 ? 2 : 1) : v > .7 ? 3 : 2)); });
}
const ridge = (P, base, h, ramp, seed, t = 3) => P.scan(0, base - h * 1.5, P.w, base, (i, x, y, X, Y) => { const top = base - h * (.45 + vnoise(x / 34, 1, seed) * .8 + vnoise(x / 11, 2, seed) * .2); if (y > top) P.put(i, RID[ramp], T5(y < top + 1.5 ? Math.min(4, t + 1) : t)); });

// ---------- composición del mapa ----------
let mapArt = {};
function getMapArt(id) { if (!mapArt[id]) mapArt = { [id]: paintMap(MAPS[id]) }; return mapArt[id]; }
function clearArt() { mapArt = {}; for (const k in spriteCache) delete spriteCache[k]; }
function paintMap(m) {
  const w = m.gnd[0].length, h = m.gnd.length, P = new Px(w * 16, h * 16), objs = [], lights = m.lights || []; paintGround(P, m);
  if (m.vista) m.vista(P);
  m.trees.forEach(([k, x, y]) => { P.shadow(x * 16 + 18, y * 16 + 30, 15, 5, .2); objs.push({ s: TREES[k](k), x: x * 16 + 16, y: y * 16 + 30, key: y * 16 + 16 }); });
  m.props.forEach(([k, x, y, dx = 0]) => { const s = k.startsWith('bush_') ? bush(k.slice(5)) : propS(k); if (m.gnd[y][x] !== '~') P.shadow(x * 16 + 9, y * 16 + 14, 8, 3, .2); objs.push({ s, x: x * 16 + 8 + dx, y: y * 16 + 14, key: y * 16 }); });
  m.bld.forEach(b => { const s = struct(b.t, b.w, b.d, b.o); if (!['rail', 'vrail', 'torii', 'toribeam', 'boat'].includes(b.t) && !b.o.open) P.light((b.x + b.w) * 16, (b.y) * 16 + 6, 5, b.d * 16 - 6, -.2); objs.push({ s, x: b.x * 16, y: (b.y + b.d) * 16 - (b.up || 0), key: (b.key ?? (b.y + b.d - 1)) * 16 + (b.front ? 8 : b.t === 'torii' ? 1 : 0) }); });
  return { base: P.canvas(), objs, lights };
}
function drawFlame(g, x, y, t) { const f = Math.floor(t / 130) % 3, c = (r, k) => `rgb(${RAMPS[RID[r]][k]})`, F = [[0, 5, 3, 'verm', 2], [f - 1, 9, 2, 'verm', 3], [0, 5, 2, 'glow', 3], [(f + 1) % 3 - 1, 12, 1, 'gold', 3], [0, 3, 1, 'glow', 4]]; F.forEach(([dx, h, w, r, k]) => { g.fillStyle = c(r, k); g.fillRect(x + dx - w, y - h, w * 2, h); }); }
function drawSmoke(g, x, y, t) { g.fillStyle = '#f0f0f0'; for (let i = 0; i < 5; i++) { const k = ((t / 1400 + i / 5) % 1), s = 1 + k * 4 | 0; g.globalAlpha = .55 * (1 - k); g.fillRect(Math.round(x + Math.sin(k * 7 + i) * 4 - s / 2), Math.round(y - k * 26), s, s); } g.globalAlpha = 1; }
