'use strict';
// ============================================================
//  ORDEN DE LOS TRAZOS: datos (js/trazos.js, de KanjiVG), animación y comparación trazo a trazo.
//  Lo usan Escribir a mano (js/mano.js) y las fichas de kanji y kana.
// ============================================================
const TZ = 109, tzMap = {};
function strokesOf(ch) {
  if (!tzMap.ok) { tzMap.ok = {}; for (const l of TRAZOS_TXT.split('\n')) if (l) { const c = [...l][0]; tzMap.ok[c] = l.slice(c.length); } }
  const v = tzMap.ok[ch]; if (!v) return null; if (typeof v !== 'string') return v; const g = TZ / (TRAZOS_ABC.length - 1);
  return (tzMap.ok[ch] = v.split(' ').map(s => { const p = []; for (let i = 0; i < s.length; i += 2) p.push([TRAZOS_ABC.indexOf(s[i]) * g, TRAZOS_ABC.indexOf(s[i + 1]) * g]); return p; }));
}
const segLen = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), lenOf = s => s.reduce((n, p, i) => n + (i ? segLen(s[i - 1], p) : 0), 0);
// el trazo hasta una parte de su largo (0–1)
function partOf(s, f) { if (f >= 1) return s; let left = lenOf(s) * f; const o = [s[0]]; for (let i = 1; i < s.length; i++) { const l = segLen(s[i - 1], s[i]); if (l >= left) { const u = l ? left / l : 0; o.push([s[i - 1][0] + (s[i][0] - s[i - 1][0]) * u, s[i - 1][1] + (s[i][1] - s[i - 1][1]) * u]); break; } left -= l; o.push(s[i]); } return o; }
const PTS = 14;
function evenly(s) { const l = lenOf(s), o = [s[0]]; if (l < .01) return Array(PTS).fill(s[0]); let i = 1, done = 0; for (let k = 1; k < PTS; k++) { const t = l * k / (PTS - 1); while (i < s.length - 1 && done + segLen(s[i - 1], s[i]) < t) { done += segLen(s[i - 1], s[i]); i++; } const g = segLen(s[i - 1], s[i]), u = g ? Math.min(1, (t - done) / g) : 0; o.push([s[i - 1][0] + (s[i][0] - s[i - 1][0]) * u, s[i - 1][1] + (s[i][1] - s[i - 1][1]) * u]); } return o; }
// distancia media entre dos trazos ya repartidos: sitio y forma. back: en el sentido contrario
function gapOf(a, b, back) {
  const c = p => [p.reduce((n, q) => n + q[0], 0) / PTS, p.reduce((n, q) => n + q[1], 0) / PTS], A = c(a), B = c(b); let d = 0, f = 0;
  for (let i = 0; i < PTS; i++) { const q = b[back ? PTS - 1 - i : i]; d += Math.hypot(a[i][0] - q[0], a[i][1] - q[1]); f += Math.hypot(a[i][0] - A[0] - q[0] + B[0], a[i][1] - A[1] - q[1] + B[1]); }
  return (d * .55 + f * .75) / PTS;
}
const isBack = (u, m, min = 14) => lenOf(m) > min && gapOf(u, m, true) < gapOf(u, m) * .55;
// reparto de menor coste entre filas y columnas (método húngaro) → columna de cada fila
function bestPairs(C) {
  const n = C.length, u = Array(n + 1).fill(0), v = Array(n + 1).fill(0), p = Array(n + 1).fill(0), w = Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) { p[0] = i; let j0 = 0; const mn = Array(n + 1).fill(Infinity), us = Array(n + 1).fill(false); do { us[j0] = true; const i0 = p[j0]; let dl = Infinity, j1 = 0; for (let j = 1; j <= n; j++) if (!us[j]) { const c = C[i0 - 1][j - 1] - u[i0] - v[j]; if (c < mn[j]) { mn[j] = c; w[j] = j0; } if (mn[j] < dl) { dl = mn[j]; j1 = j; } } for (let j = 0; j <= n; j++) if (us[j]) { u[p[j]] += dl; v[j] -= dl; } else mn[j] -= dl; j0 = j1; } while (p[j0]); do { const j1 = w[j0]; p[j0] = p[j1]; j0 = j1; } while (j0); }
  const r = Array(n); for (let j = 1; j <= n; j++) r[p[j] - 1] = j - 1; return r;
}
const boxPts = p => { const x = p.map(q => q[0]), y = p.map(q => q[1]), a = Math.min(...x), b = Math.min(...y); return { x: a, y: b, w: Math.max(1, Math.max(...x) - a), h: Math.max(1, Math.max(...y) - b) }; };
const LOST = 26, FAR = 17;   // coste de dejar un trazo sin pareja y desde cuándo un trazo ya no se parece al suyo
// st: trazos dibujados, en cualquier escala y sitio → qué trazo del modelo es cada uno y qué falla
function studyInk(st, ch, M = strokesOf(ch), deep = true) {
  if (!M || !st.length) return null; const g = boxPts(M.flat()), b = boxPts(st.flat()), rx = g.w / b.w, ry = g.h / b.h, same = Math.min(g.w, g.h) > 14 && rx / ry > .5 && rx / ry < 2, k = Math.min(TZ / b.w, TZ / b.h, Math.max(g.w, g.h) / Math.max(b.w, b.h));
  let ax = same ? rx : k, ay = same ? ry : k, tx = g.x + g.w / 2 - (b.x + b.w / 2) * ax, ty = g.y + g.h / 2 - (b.y + b.h / 2) * ay;
  const E = M.map(evenly), R = st.map(evenly), n = Math.max(M.length, st.length); let P, U, C;
  for (let go = 0; go < 3; go++) {
    U = R.map(s => s.map(([x, y]) => [x * ax + tx, y * ay + ty])); C = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i < U.length && j < E.length ? Math.min(gapOf(U[i], E[j]), gapOf(U[i], E[j], true) + 3) : LOST))); P = bestPairs(C);
    // se recoloca el dibujo con las parejas seguras: un trazo de más o de menos descuadra la caja
    const Q = P.flatMap((j, i) => (i < U.length && j < E.length && C[i][j] < LOST ? R[i].map((p, q) => [p, E[j][isBack(U[i], E[j]) ? PTS - 1 - q : q]]) : [])); if (go === 2 || Q.length < PTS * 2) break;
    const fit = c => { const m = Q.reduce((s, q) => s + q[0][c], 0) / Q.length, o = Q.reduce((s, q) => s + q[1][c], 0) / Q.length; let a = 0, z = 0; for (const [p, q] of Q) { a += (p[c] - m) * (q[c] - o); z += (p[c] - m) ** 2; } return [m, o, z ? a / z : 0]; }, X = fit(0), Y = fit(1), lim = (v, w) => Math.max(w * .7, Math.min(w * 1.4, v || w));
    ax = lim(X[2], ax); ay = lim(Y[2], ay); tx = X[1] - X[0] * ax; ty = Y[1] - Y[0] * ay;
  }
  const pair = U.map((_, i) => (P[i] < E.length && C[i][P[i]] <= LOST ? P[i] : -1)), used = new Set(pair), miss = E.map((_, j) => j).filter(j => !used.has(j)), extra = pair.flatMap((j, i) => (j < 0 ? [i] : []));
  const far = pair.flatMap((j, i) => (j >= 0 && C[i][j] > FAR ? [i] : [])), back = pair.flatMap((j, i) => (j >= 0 && C[i][j] <= FAR && isBack(U[i], E[j]) ? [i] : []));
  const all = U.reduce((s, _, i) => s + C[i][P[i]], 0) / U.length;
  // si sale mejor suponiendo que dos trazos seguidos se han hecho sin levantar el lápiz, no falta ninguno: están unidos
  if (deep && st.length === M.length - 1) {
    let t = null; for (let j = 0; j < M.length - 1; j++) { const z = studyInk(st, ch, [...M.slice(0, j), [...M[j], ...M[j + 1]], ...M.slice(j + 2)], false); if (z && !z.miss.length && !z.extra.length && (!t || z.cost < t.cost)) t = { ...z, at: j }; }
    if (t && t.cost < all * .8 && !t.far.length) return { ...t, want: M.length, pair: t.pair.map(j => (j > t.at ? j + 1 : j)), join: [t.at + 1] };
  }
  // orden: si seguir el del modelo sale casi igual de bien que el mejor reparto, el orden está bien
  let swap = null; if (!miss.length && !extra.length) { const own = U.reduce((s, _, i) => s + C[i][i], 0), best = U.reduce((s, _, i) => s + C[i][P[i]], 0); if (own > best * 1.2 + 4) swap = pair.findIndex((j, i) => j !== i); }
  else { const q = pair.filter(j => j >= 0), i = q.findIndex((j, i) => i && j < q[i - 1]); if (i > 0) swap = pair.indexOf(q[i - 1]); }
  return { n: st.length, want: M.length, pair, miss, join: [], extra, far, back, swap, cost: all, map: [ax, ay, tx, ty] };
}
// un trazo calcado sobre el modelo, en la misma escala → 'ok' | 'back' | 'other' | 'far'
function studyOne(s, ch, j) {
  const E = strokesOf(ch).map(evenly), u = evenly(s), c = gapOf(u, E[j]), l = lenOf(s) / Math.max(1, lenOf(E[j]));
  if (isBack(u, E[j], 7) && gapOf(u, E[j], true) < FAR) return 'back';
  if (c > 5 && E.some((e, i) => i > j && gapOf(u, e) < c * .45)) return 'other';
  if (c < 13 && (lenOf(E[j]) < 16 || (l > .5 && l < 1.9))) return 'ok'; return E.some((e, i) => i > j && gapOf(u, e) < Math.min(11, c * .6)) ? 'other' : 'far';
}

// ---------- Dibujo ----------
function inkLine(x, s, k, w, color) { x.strokeStyle = color; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.beginPath(); s.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](a * k, b * k)); if (s.length === 1) x.lineTo(s[0][0] * k + .1, s[0][1] * k); x.stroke(); }
function gridPaper(x, N) { x.setTransform(2, 0, 0, 2, 0, 0); x.fillStyle = '#fffdf6'; x.fillRect(0, 0, N, N); x.strokeStyle = '#e2d8c0'; x.lineWidth = 1; x.setLineDash([5, 5]); x.beginPath(); x.moveTo(N / 2, 0); x.lineTo(N / 2, N); x.moveTo(0, N / 2); x.lineTo(N, N / 2); x.stroke(); x.setLineDash([]); }
// numerito al empezar cada trazo, apartado para que no tape la tinta
function strokeNums(x, M, k, N, hot) { x.font = 'bold 13px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; const put = []; M.forEach((s, i) => { const [a, b] = s[0], [c, d] = partOf(s, .3).at(-1), l = Math.hypot(c - a, d - b) || 1; let best = null; for (const t of [0, .7, -.7, 1.4, -1.4]) { const ux = -(c - a) / l, uy = -(d - b) / l, px = Math.max(9, Math.min(N - 9, a * k + (ux * Math.cos(t) - uy * Math.sin(t)) * 13)), py = Math.max(9, Math.min(N - 9, b * k + (ux * Math.sin(t) + uy * Math.cos(t)) * 13)), near = Math.min(99, ...put.map(p => Math.hypot(p[0] - px, p[1] - py))); if (!best || near > best[2] + 4) best = [px, py, near]; if (near > 16) break; } put.push(best); x.fillStyle = hot && hot.includes(i) ? '#c8321f' : '#5b6fb5'; x.fillText(i + 1, best[0], best[1]); }); }
// el lienzo ocupa lo que dejan libre el texto y los botones
function fitCanvas(el) { const cv = el.querySelector('.lienzo'), sc = el.querySelector('.cscroll'); cv.style.width = '0'; cv.style.width = `${Math.max(170, Math.min(300, sc.clientWidth - 4, sc.clientHeight - (sc.lastElementChild.offsetTop + sc.lastElementChild.offsetHeight - cv.offsetHeight) - 6))}px`; }
const strokeMs = s => 260 + lenOf(s) * 7, STROKE_GAP = 220;
// t: milisegundos desde el principio → [trazos hechos, parte del que se está haciendo]; null al acabar
function animAt(M, t) { for (let i = 0; i < M.length; i++) { const d = strokeMs(M[i]); if (t < d) return [i, t / d]; t -= d; if (t < STROKE_GAP) return [i + 1, 0]; t -= STROKE_GAP; } return null; }
function paintAnim(x, N, M, a) { const k = N / TZ; M.forEach(s => inkLine(x, s, k, 9, '#dcd8e8')); for (let i = 0; i < a[0]; i++) inkLine(x, M[i], k, 9, '#1a1a2a'); if (a[0] < M.length && a[1] > 0) { const p = partOf(M[a[0]], a[1]), e = p.at(-1); inkLine(x, p, k, 9, '#c8321f'); x.fillStyle = '#c8321f'; x.beginPath(); x.arc(e[0] * k, e[1] * k, 8, 0, 7); x.fill(); } }

// Ficha con la animación, desde el diccionario y las tarjetas nuevas: ◀ ▶ trazo a trazo, A otra vez, B cerrar
function showStrokes(ch) {
  const M = strokesOf(ch); if (!M) return Promise.resolve();
  return new Promise(res => {
    const N = 300, el = overlay('panel charla mano trz', `<div class="cscroll"><div class="qp">${esc(ch)} · ${M.length} ${M.length === 1 ? 'trazo' : 'trazos'}</div><canvas class="lienzo" width="${N * 2}" height="${N * 2}" aria-label="Orden de los trazos de ${esc(ch)}"></canvas><div class="cmsg"></div></div><div class="hbtn"><button class="btn" data-k="left" aria-label="Trazo anterior">◀</button><button class="btn" data-k="a">🔁 Repetir</button><button class="btn" data-k="right" aria-label="Trazo siguiente">▶</button><button class="btn" data-k="b" aria-label="Cerrar">✖</button></div>`), x = el.querySelector('canvas').getContext('2d');
    let t0 = performance.now(), at = null, over = false;
    const draw = a => { gridPaper(x, N); paintAnim(x, N, M, a); strokeNums(x, a[0] >= M.length ? M : M.slice(0, a[0] + 1), N / TZ, N, [a[0]]); el.querySelector('.cmsg').textContent = a[0] >= M.length ? 'Los números marcan dónde empieza cada trazo.' : `Trazo ${a[0] + 1} de ${M.length}`; };
    const tick = () => { if (over || at !== null) return; const a = animAt(M, performance.now() - t0); draw(a || [M.length, 0]); if (a) requestAnimationFrame(tick); else at = M.length; };
    const m = { key(k) { if (k === 'b') { over = true; popModal(m); el.remove(); return res(); } if (k === 'a') { const run = at === null; at = null; t0 = performance.now(); if (!run) tick(); return; } if (k === 'left' || k === 'right') { if (at === null) { const a = animAt(M, performance.now() - t0); at = a ? a[0] : M.length; } at = Math.max(1, Math.min(M.length, at + (k === 'left' ? -1 : 1))); sfx('sel'); draw([at, 0]); el.querySelector('.cmsg').textContent = `Trazo ${at} de ${M.length}`; } } };
    el.querySelector('.hbtn').onclick = v => { const b = v.target.closest('[data-k]'); if (b) m.key(b.dataset.k); }; pushModal(m); el.querySelector('.cmsg').textContent = 'Los números marcan dónde empieza cada trazo.'; fitCanvas(el); tick();
  });
}
const strokeBtn = ch => (strokesOf(ch) ? ` <button class="spk" data-stk="${esc(ch)}" aria-label="Ver el orden de los trazos">✍️</button>` : '');
document.addEventListener('click', e => { const s = e.target.closest('[data-stk]'); if (s) { e.stopPropagation(); showStrokes(s.dataset.stk); } }, true);
