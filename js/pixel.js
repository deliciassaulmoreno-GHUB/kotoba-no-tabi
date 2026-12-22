'use strict';
// ============================================================
//  MOTOR DE PIXEL ART con las normas de la GBA
//  Pantalla nativa 240×160 · tiles 8×8 en metatiles de 16×16
//  Color indexado: rampas de 5 tonos en RGB555, sin tramado, y
//  como mucho 15 colores + transparente por sprite.
// ============================================================
const SS = 1; // 1 unidad de juego = 1 píxel de GBA
const JP_FONT = '"Zen Maru Gothic", "Yu Gothic UI", "Meiryo", sans-serif';
const PX_FONT = '"DotGothic16", "MS Gothic", monospace';

function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; }
function hash(x, y, k = 0) { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(k | 0, 974711); h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 0; }
const h01 = (x, y, k) => (hash(x, y, k) % 1024) / 1024;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
function vnoise(x, y, k = 0) { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v); return lerp(lerp(h01(a, b, k), h01(a + 1, b, k), s), lerp(h01(a, b + 1, k), h01(a + 1, b + 1, k), s), t); }
const fbm = (x, y, k = 0) => vnoise(x, y, k) * .55 + vnoise(x * 2.1, y * 2.1, k + 1) * .3 + vnoise(x * 4.3, y * 4.3, k + 2) * .15;

// ---------- paletas (oscuro → claro, con giro de tono) ----------
const RAMPS = [], RID = {};
const hex3 = h => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
function addRamp(name, list) { RID[name] = RAMPS.length; RAMPS.push(list.split(' ').map(hex3)); return RID[name]; }
// 5 tonos: contorno, sombra, medio, base, luz
Object.entries({
  grass: '2f5a38 4a8a48 62a854 80c468 a4dc80', lawn: '3f7040 5c9c50 7cb860 98d078 b8e498',
  leaf: '183828 28583a 3c8044 5ca850 90d068', leaf2: '30401c 506028 78883a a4b050 d0d480', pine: '102c28 1c4838 2c6848 448c58 74b46c', cedar: '10282a 1a4038 285c44 3c7c50 60a060',
  sakura: '70385c a85c84 d888a8 f4b4cc ffe0ec', maple: '58181c 902820 c84828 ec7838 fcb858',
  bark: '382420 58382c 7c5440 a07858 c49c78', wood: '40281c 68442c 946440 bc8c5c e0b888', dark: '201818 38282a 503c38 6c544a 8c7464',
  verm: '501818 8c2420 c03828 e45c38 fc9468', kawara: '20283c 3c4860 586c84 7c90a4 acc0c8', copper: '1c4040 2c6058 488878 70ac94 a4d0b4', hiwada: '302020 503830 745444 98785c c0a07c',
  stone: '404450 646874 8c9098 b4b8b8 dcdcd4', plaster: '686070 a49c9c d0c8bc f0e8d8 fffcf0', sand: '907048 b89468 d8b884 f0d8a4 fcecc8', dirt: '745438 9c7850 c09c68 dcbc84 f0d8a8',
  water: '204878 3068a4 4088c4 60a8dc a0d8f0', sea: '184070 205c98 2c7cb8 48a0d0 90d8e8', asphalt: '303440 484c58 60646c 787c84 a0a4a8', concrete: '54586c 84889c acb0b8 d0d0d0 ecece4',
  skin: '703830 a86048 d89878 f8c8a0 fce4c8', gold: '583810 987020 d0a030 f0cc48 fcf098', metal: '283040 505c70 7c8c9c b0bcc4 e4ecec', white: '585c78 9498b0 c4c8d8 e8ecf0 fcfcfc', black: '101018 1c1c28 30303c 4c4c58 70707c',
  glass: '182c48 2c4c70 4878a0 78a8c8 c0e4f0', glow: '804020 c07028 f0a840 fcd870 fcf4c0', moss: '283c24 40582c 5c7838 7c9848 a4bc68', tea: '1c4028 2c6030 44843c 68a84c 98cc64',
  red: '581420 981c28 d03030 f05848 fca080', blue: '182050 283c84 3c60b4 6090dc a0c8f8', brick: '483430 6c5048 947060 b89480 d8bca8',
  sky: '4c88d0 74b0e8 98ccf4 c0e4fc e8f8fc', dusk: '7c4c84 b8688c e89080 fcc088 fce8b8', night: '181434 28204c 3c3068 5c4488 8860a4', haze: '6c8cb4 88a8c8 a4c0d8 c0d8e4 dcecec', fuji: '40588c 5870a8 7490c0 98b0d4 c0d0e4',
}).forEach(([k, v]) => addRamp(k, v));
// rampa a partir de un color: sombras hacia el azul, luces hacia el amarillo
function mk(hex) {
  const key = '#' + hex; if (RID[key] !== undefined) return key;
  const c = hex3(hex), mix = (a, b, t) => a.map((v, i) => Math.round(lerp(v, b[i], t)));
  RID[key] = RAMPS.length;
  RAMPS.push([mix(c.map(v => v * .28), [24, 18, 44], .35), mix(c.map(v => v * .52), [40, 30, 78], .2), mix(c.map(v => v * .76), [60, 44, 90], .1), c, mix(c, [255, 248, 220], .4)]);
  return key;
}
const LX = -.46, LY = -.62, LZ = .64;

// RGB555 y límite de colores por paleta: funde los menos usados con el más parecido
function toGBA(out, max) {
  const n = new Map(); for (let i = 0; i < out.length; i++) { let v = out[i]; if (!v) continue; v = (v & 0xfff8f8f8 | (v >>> 5 & 0x070707)) >>> 0; out[i] = v; n.set(v, (n.get(v) || 0) + 1); }
  if (!max || n.size <= max) return; const to = new Map(), d = (a, b) => ((a & 255) - (b & 255)) ** 2 * 2 + ((a >> 8 & 255) - (b >> 8 & 255)) ** 2 * 4 + ((a >> 16 & 255) - (b >> 16 & 255)) ** 2;
  while (n.size > max) { let best = 1e18, A, B; const L = [...n]; for (let i = 0; i < L.length; i++) for (let j = 0; j < L.length; j++) if (i !== j && L[i][1] <= L[j][1]) { const q = d(L[i][0], L[j][0]) * Math.sqrt(L[i][1]); if (q < best) { best = q; A = L[i][0]; B = L[j][0]; } } n.set(B, n.get(B) + n.get(A)); n.delete(A); to.set(A, B); }
  for (let i = 0; i < out.length; i++) { let v = out[i]; while (to.has(v)) v = to.get(v); out[i] = v; }
}
const T5 = t => (t + .5) / 5; // tono 0-4 → luz

class Px {
  constructor(w, h, ox = 0, oy = 0, s = 1) { this.w = w = Math.ceil(w); this.h = h = Math.ceil(h); this.ox = ox; this.oy = oy; this.s = s; this.R = new Uint8Array(w * h); this.T = new Float32Array(w * h); this.I = new Uint16Array(w * h); this.id = 1; }
  part() { this.id++; return this; }
  put(i, r, l) { this.R[i] = r + 1; this.T[i] = l; this.I[i] = this.id; }
  // recorre un rectángulo dado en coordenadas propias; f recibe el índice y el centro del píxel
  scan(x0, y0, x1, y1, f) {
    const { s, ox, oy, w, h } = this, a = Math.max(0, Math.floor(x0 * s + ox)), b = Math.min(w - 1, Math.ceil(x1 * s + ox)), c = Math.max(0, Math.floor(y0 * s + oy)), d = Math.min(h - 1, Math.ceil(y1 * s + oy));
    for (let y = c; y <= d; y++) for (let x = a; x <= b; x++) f(y * w + x, (x + .5 - ox) / s, (y + .5 - oy) / s, x, y);
  }
  // elipsoide iluminado. o: rot, b (brillo), k (contraste), rag (borde irregular), tex(x,y,nx,ny)
  ell(cx, cy, rx, ry, ramp, o = {}) {
    const r = RID[ramp], { rot = 0, b = 0, k = 1, rag = 0, tex, over } = o, co = Math.cos(rot), si = Math.sin(rot), m = Math.max(rx, ry) + 1;
    this.scan(cx - m, cy - m, cx + m, cy + m, (i, x, y, X, Y) => {
      const dx = x - cx, dy = y - cy, u = (dx * co + dy * si) / rx, v = (-dx * si + dy * co) / ry, d = u * u + v * v;
      if (d > 1 - (rag ? rag * h01(X, Y, 3) : 0) || (over && !this.R[i])) return;
      const nz = Math.sqrt(Math.max(0, 1 - d)), nx = u * co - v * si, ny = u * si + v * co;
      this.put(i, r, .5 + ((nx * LX + ny * LY + nz * LZ) - .42) * .62 * k + b + (tex ? tex(x, y, nx, ny, X, Y) : 0));
    });
    return this;
  }
  // cápsula: miembros, troncos, postes
  cap(x1, y1, x2, y2, r1, r2, ramp, o = {}) {
    const r = RID[ramp], { b = 0, k = 1, tex } = o, dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy || 1e-6, m = Math.max(r1, r2) + 1;
    this.scan(Math.min(x1, x2) - m, Math.min(y1, y2) - m, Math.max(x1, x2) + m, Math.max(y1, y2) + m, (i, x, y, X, Y) => {
      const t = clamp(((x - x1) * dx + (y - y1) * dy) / L2), px = x - (x1 + dx * t), py = y - (y1 + dy * t), rr = r1 + (r2 - r1) * t, u = px / rr, v = py / rr, d = u * u + v * v;
      if (d > 1) return; const nz = Math.sqrt(1 - d); this.put(i, r, .5 + ((u * LX + v * LY + nz * LZ) - .42) * .62 * k + b + (tex ? tex(x, y, u, v, X, Y) : 0));
    });
    return this;
  }
  // polígono. o.l: luz base o función(x,y,u,v); o.round: curvatura horizontal de tela o cilindro
  poly(pts, ramp, o = {}) {
    const r = RID[ramp], { l = .55, round = 0, b = 0, tex, over } = o; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    pts.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
    let py = NaN, xs = [];
    this.scan(x0, y0, x1, y1, (i, x, y, X, Y) => {
      if (y !== py) { py = y; xs = []; for (let a = 0, b2 = pts.length - 1; a < pts.length; b2 = a++) { const [ax, ay] = pts[a], [bx, by] = pts[b2]; if ((ay > y) !== (by > y)) xs.push((bx - ax) * (y - ay) / (by - ay) + ax); } xs.sort((a, b2) => a - b2); }
      let L = 0, H = 0, ok = false; for (let a = 0; a + 1 < xs.length; a += 2) if (x >= xs[a] && x < xs[a + 1]) { L = xs[a]; H = xs[a + 1]; ok = true; break; }
      if (!ok || (over && !this.R[i])) return;
      const u = H > L ? (x - L) / (H - L) * 2 - 1 : 0, v = (y - y0) / (y1 - y0 || 1);
      let q = typeof l === 'function' ? l(x, y, u, v, X, Y) : l; if (round) q += (u * LX * .9 + (Math.sqrt(1 - u * u * .98) - .75) * .5) * round;
      this.put(i, r, q + b + (tex ? tex(x, y, u, v, X, Y) : 0));
    });
    return this;
  }
  rect(x, y, w, h, ramp, l = .55) {
    const r = RID[ramp], f = typeof l === 'function';
    this.scan(x, y, x + w - .01, y + h - .01, (i, a, b, X, Y) => { if (a >= x && a < x + w && b >= y && b < y + h) this.put(i, r, f ? l(a - x, b - y, X, Y) : l); }); return this;
  }
  line(x1, y1, x2, y2, ramp, l = .5, w = .5) { return this.cap(x1, y1, x2, y2, w, w, ramp, { k: 0, b: l - .5 }); }
  dot(x, y, ramp, l = .5) { const X = Math.floor(x * this.s + this.ox), Y = Math.floor(y * this.s + this.oy); if (X >= 0 && Y >= 0 && X < this.w && Y < this.h) this.put(Y * this.w + X, RID[ramp], l); return this; }
  // modifica la luz de lo ya pintado (sombras y brillos)
  light(x, y, w, h, f) { this.scan(x, y, x + w - .01, y + h - .01, (i, a, b, X, Y) => { if (this.R[i] && a >= x && a < x + w && b >= y && b < y + h) this.T[i] += typeof f === 'function' ? f(a - x, b - y, X, Y) : f; }); return this; }
  shadow(cx, cy, rx, ry, k = .2) { this.scan(cx - rx, cy - ry, cx + rx, cy + ry, (i, x, y) => { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d < 1 && this.R[i]) this.T[i] -= k * Math.min(1, (1 - d) * 2.2); }); return this; }
  cut(x, y, w, h) { this.scan(x, y, x + w - .01, y + h - .01, (i, a, b) => { if (a >= x && a < x + w && b >= y && b < y + h) this.R[i] = 0; }); return this; }
  text(t, cx, cy, size, ramp, l = .95, vert = false) {
    const f = Math.round(size * this.s), ch = [...t], W = vert ? f + 4 : f * ch.length + 4, H = vert ? f * ch.length + 4 : f + 4, c = mkCanvas(W, H), g = c.getContext('2d', { willReadFrequently: true });
    g.font = `${f}px ${PX_FONT}`; g.textBaseline = 'alphabetic'; ch.forEach((k, i) => g.fillText(k, vert ? 2 : 2 + f * i, 2 + Math.round(f * .86) + (vert ? f * i : 0)));
    const d = g.getImageData(0, 0, W, H).data, X0 = Math.round(cx * this.s + this.ox - W / 2), Y0 = Math.round(cy * this.s + this.oy - H / 2);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 105) { const X = x + X0, Y = y + Y0; if (X >= 0 && Y >= 0 && X < this.w && Y < this.h) this.put(Y * this.w + X, RID[ramp], l); }
    return this;
  }
  // copia otro Px ya pintado
  stamp(p, x, y, dl = 0) { for (let b = 0; b < p.h; b++) for (let a = 0; a < p.w; a++) { const i = b * p.w + a, X = a + x, Y = b + y; if (p.R[i] && X >= 0 && Y >= 0 && X < this.w && Y < this.h) { const j = Y * this.w + X; this.R[j] = p.R[i]; this.T[j] = p.T[i] + dl; this.I[j] = p.I[i] + this.id; } } return this; }
  // luz → color. outline: contorno oscuro del propio tono; inner: separa las partes entre sí
  canvas({ outline = false, inner = 0, max = 0 } = {}) {
    const { w, h, R, T, I } = this, c = mkCanvas(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), out = new Uint32Array(im.data.buffer);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; let r = R[i];
      if (!r) { if (!outline) continue; const n = (y + 1 < h && R[i + w]) || (y && R[i - w]) || (x && R[i - 1]) || (x + 1 < w && R[i + 1]); if (n) { const k = RAMPS[n - 1][0]; out[i] = 0xff000000 | ((k[2] * .7 | 0) << 16) | ((k[1] * .7 | 0) << 8) | (k[0] * .7 | 0); } continue; }
      let l = T[i]; if (inner && ((x + 1 < w && R[i + 1] && I[i + 1] > I[i]) || (y + 1 < h && R[i + w] && I[i + w] > I[i]) || (x && R[i - 1] && I[i - 1] > I[i]))) l -= inner;
      const P = RAMPS[r - 1], n = P.length, q = clamp(Math.floor(l * n), 0, n - 1), k = P[q];
      out[i] = 0xff000000 | (k[2] << 16) | (k[1] << 8) | k[0];
    }
    toGBA(out, max); g.putImageData(im, 0, 0); return c;
  }
}

// ---------- sprites en caché ----------
const spriteCache = {};
// w×h px; (ax, ay) = punto de apoyo en px. fn(P) dibuja con el origen en ese punto
function pxSprite(key, w, h, ax, ay, fn, o = { outline: true, max: 15 }, s = 1) {
  if (spriteCache[key]) return spriteCache[key];
  const P = new Px(w, h, ax, ay, s); fn(P);
  return (spriteCache[key] = { c: P.canvas(o), P, w: w / SS, h: h / SS, ax: ax / SS, ay: ay / SS });
}
const snap = v => Math.round(v * SS) / SS;
function blit(g, s, x, y, k = 1) { g.drawImage(s.c, snap(x - s.ax * k), snap(y - s.ay * k), s.w * k, s.h * k); }

// ---------- vegetación (metatiles 2×2, copa a racimos) ----------
const scallop = (X, Y) => { const r = Y / 4 | 0, a = (X + (r & 1) * 3) % 6, b = Y % 4; return b === 3 && a !== 2 && a !== 3 ? -.2 : b === 0 && (a === 2 || a === 3) ? .2 : 0; };
function crown(P, cs, ramp, cx, cy, R) { cs.forEach(([x, y, r, q]) => P.ell(x, y, r, q || r * .85, ramp, { k: .35, tex: (a, b, nx, ny, X, Y) => -(a - cx) / R * .2 - (b - cy) / R * .28 + scallop(X, Y) - (ny > .6 ? .16 : 0) })); }
function broadTree(kind) {
  return pxSprite('tree_' + kind, 36, 46, 18, 42, P => {
    const tr = kind === 'sakura' ? 'dark' : 'bark'; P.cap(0, -1, 0, -16, 3.4, 2.6, tr).ell(-3, 0, 2.4, 1.4, tr).ell(3, 0, 2.4, 1.4, tr);
    crown(P, [[-8, -15, 7], [8, -15, 7], [0, -14, 8], [-9, -23, 7.5], [9, -23, 7.5], [0, -24, 10], [-5, -31, 7.5], [5, -31, 7.5], [0, -34, 6]], kind, 0, -24, 17);
  });
}
function cedarTree() {
  return pxSprite('cedar', 34, 62, 17, 58, P => {
    P.cap(0, -1, 0, -12, 2.8, 2.4, 'bark');
    [[-12, 14], [-20, 12.5], [-28, 10.5], [-36, 8], [-43, 5.6], [-49, 3.2]].forEach(([y, w], i) => P.part().poly([[0, y - 11], [w * .6, y - 2], [w, y + 3], [w * .45, y + 2], [0, y + 4], [-w * .45, y + 2], [-w, y + 3], [-w * .6, y - 2]], 'cedar', { l: (x, yy, u, v, X, Y) => .66 - (x / w) * .2 - (v > .72 ? .26 : 0) + ((X + Y) % 4 === 0 ? -.2 : 0) }));
  });
}
function pineTree() {
  return pxSprite('pine', 44, 46, 21, 42, P => {
    P.cap(0, 0, 3, -10, 2.8, 2.2, 'bark').cap(3, -10, -2, -20, 2.2, 1.8, 'bark').cap(-2, -20, 2, -32, 1.8, 1.3, 'bark').cap(1, -13, 12, -17, 1.3, 1, 'bark').cap(-1, -18, -12, -22, 1.3, 1, 'bark');
    [[12, -19, 8, 4.4], [-12, -24, 8.6, 4.8], [9, -29, 8, 4.4], [0, -36, 9.6, 5.4]].forEach(([x, y, a, b]) => P.part().ell(x, y, a, b, 'pine', { k: .5, tex: (X, Y, nx, ny, A, B) => (ny > .35 ? -.2 : 0) + ((A + B * 2) % 5 === 0 ? .16 : 0) }));
  });
}
function bush(kind) { return pxSprite('bush_' + kind, 20, 20, 10, 17, P => crown(P, [[-4, -5, 4.5], [4, -5, 4.5], [0, -9, 6], [0, -5, 5.5]], kind, 0, -8, 9)); }

// ---------- trazo vectorial mínimo (mapa de Japón) ----------
function circ(g, x, y, r, col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
function seg(g, x1, y1, x2, y2, col, lw = .6) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
function vgrad(g, y0, y1, ...cols) { const l = g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => l.addColorStop(i / (cols.length - 1), c)); return l; }
