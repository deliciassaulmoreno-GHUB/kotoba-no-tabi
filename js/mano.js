'use strict';
// ============================================================
//  ESCRIBIR A MANO (opcional): calcar, escribir de memoria y comparar la forma con el modelo.
//  Se calca trazo a trazo y, de memoria, se compara la forma entera y luego el orden y el sentido (js/orden.js).
//  No cambia estrellas ni repasos.
// ============================================================
const INK = 96, INK_R = 6, INK_OK = .78, INK_KANA = .65;                              // rejilla de comparación y margen que se perdona
const mano = () => (S.mano = S.mano || { n: 0, k: {} });
const GLYPH_FONT = '"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif CJK JP", "Hiragino Sans", "Yu Gothic", "Noto Sans CJK JP", serif', PLAIN_FONT = '"Hiragino Sans", "Yu Gothic", "Noto Sans CJK JP", sans-serif';
function inkCanvas(n = INK) { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true }); x.lineCap = x.lineJoin = 'round'; return x; }
const maskOf = x => { const d = x.getImageData(0, 0, INK, INK).data, m = new Uint8Array(INK * INK); for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] > 90 ? 1 : 0; return m; };
function boxOf(m, w) { let x0 = w, y0 = w, x1 = -1, y1 = -1; for (let i = 0; i < m.length; i++) if (m[i]) { const x = i % w, y = (i / w) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return x1 < 0 ? null : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }; }
// Se lleva la caja del dibujo a la rejilla sin deformarla: así no importa el tamaño ni el sitio
const fitInk = b => { const k = (INK - 10) / Math.max(b.w, b.h); return [k, INK / 2 - (b.x + b.w / 2) * k, INK / 2 - (b.y + b.h / 2) * k]; };
function glyphMask(ch, font = GLYPH_FONT) {
  const a = inkCanvas(); a.font = `${INK * .8}px ${font}`; a.textAlign = 'center'; a.textBaseline = 'middle'; a.fillText(ch, INK / 2, INK / 2); const b = boxOf(maskOf(a), INK); if (!b) return null;
  const [k, dx, dy] = fitInk(b), o = inkCanvas(); o.setTransform(k, 0, 0, k, dx, dy); o.font = a.font; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText(ch, INK / 2, INK / 2); return maskOf(o);
}
// strokes: [[[x, y]…]…] en cualquier escala. Con la caja del modelo (g), un dibujo algo más ancho o más alto se ajusta a ella
function strokeMask(st, g) {
  const p = st.flat(); if (!p.length) return null; const xs = p.map(q => q[0]), ys = p.map(q => q[1]), x = Math.min(...xs), y = Math.min(...ys), b = { x, y, w: Math.max(1, Math.max(...xs) - x), h: Math.max(1, Math.max(...ys) - y) };
  const [k] = fitInk(b), rx = g ? g.w / b.w : k, ry = g ? g.h / b.h : k, same = g && Math.min(g.w, g.h) > 12 && rx / ry > .55 && rx / ry < 1.8, kx = same ? rx : k, ky = same ? ry : k, dx = INK / 2 - (b.x + b.w / 2) * kx, dy = INK / 2 - (b.y + b.h / 2) * ky, c = inkCanvas(); c.lineWidth = 4; for (const s of st) { c.beginPath(); s.forEach(([u, v], i) => c[i ? 'lineTo' : 'moveTo'](u * kx + dx, v * ky + dy)); if (s.length === 1) c.lineTo(s[0][0] * kx + dx + .1, s[0][1] * ky + dy); c.stroke(); } return maskOf(c);
}
// distancia de cada casilla a la tinta más cercana
function distTo(m) {
  const w = INK, d = new Float32Array(w * w).fill(1e3); for (let i = 0; i < d.length; i++) if (m[i]) d[i] = 0;
  const go = (i, x, y, dx, dy, c) => { const u = x + dx, v = y + dy; if (u >= 0 && v >= 0 && u < w && v < w) d[i] = Math.min(d[i], d[v * w + u] + c); };
  for (let i = 0; i < d.length; i++) { const x = i % w, y = (i / w) | 0; go(i, x, y, -1, 0, 1); go(i, x, y, 0, -1, 1); go(i, x, y, -1, -1, 1.41); go(i, x, y, 1, -1, 1.41); }
  for (let i = d.length - 1; i >= 0; i--) { const x = i % w, y = (i / w) | 0; go(i, x, y, 1, 0, 1); go(i, x, y, 0, 1, 1); go(i, x, y, 1, 1, 1.41); go(i, x, y, -1, 1, 1.41); }
  return d;
}
// tinta repartida según hacia dónde va el trazo (—, \\, |, /): sin esto, casi todos los kanji densos se parecen
function dirsOf(m) {
  const w = INK, D = [[1, 0], [1, 1], [0, 1], [-1, 1]], o = D.map(() => new Uint8Array(w * w));
  for (let i = 0; i < m.length; i++) if (m[i]) {
    const x = i % w, y = (i / w) | 0, r = D.map(([a, b]) => { let n = 1; for (const s of [1, -1]) for (let k = 1; k < 30; k++) { const u = x + a * k * s, v = y + b * k * s; if (u < 0 || v < 0 || u >= w || v >= w || !m[v * w + u]) break; n++; } return n * (a && b ? 1.3 : 1); }), t = Math.max(...r);
    r.forEach((v, q) => { if (v >= t * .75) o[q][i] = 1; });
  }
  return o;
}
const nearPart = (o, d) => { let n = 0, k = 0; for (let i = 0; i < INK * INK; i++) { let any = 0, ok = 0; for (let q = 0; q < 4; q++) if (o[q][i]) { any = 1; if (d[q][i] <= INK_R) ok = 1; } n += any; k += ok; } return n ? k / n : 0; };
// has: cuánto del modelo está dibujado · fits: cuánto de lo dibujado es del modelo
// se compara con dos letras, con remates y sin ellos, y con los trazos a mano, y vale la que más se parezca
const compareInk = (st, ch) => [GLYPH_FONT, PLAIN_FONT, null].map(f => compareTo(st, ch, f)).filter(Boolean).sort((a, b) => b.score - a.score)[0] || null;
function compareTo(st, ch, font) { const g = font ? glyphMask(ch, font) : strokesOf(ch) && strokeMask(strokesOf(ch)), u = g && strokeMask(st, boxOf(g, INK)); if (!g || !u) return null; const G = dirsOf(g), U = dirsOf(u), has = nearPart(G, U.map(distTo)), fits = nearPart(U, G.map(distTo)); return { has, fits, score: Math.min(has, fits) }; }
const inkSay = (r, ok = INK_OK) => (r.score >= .9 ? ['ok', '¡Muy bien! Se reconoce sin dudar.'] : r.score >= ok ? ['ok', 'Bien. Fíjate en las proporciones para que quede redondo.'] : r.has < r.fits ? ['ko', 'Falta algún trazo, o ha quedado muy corto. Compáralo con el modelo.'] : ['ko', 'Hay trazos que se salen del modelo. Compáralo con el que está en gris.']);

// veredicto con los trazos: [ok|ko, frase, trazos dibujados en rojo, trazos del modelo en rojo, orden bien]
function judgeInk(st, ch, kana) {
  const r = compareInk(st, ch), a = studyInk(st, ch), [o, t] = r ? inkSay(r, kana ? INK_KANA : INK_OK) : ['ko', 'No he podido compararlo.'], l = q => q.map(j => j + 1).join(q.length > 2 ? ', ' : ' y '), one = q => (q.length === 1 ? 'el trazo ' : 'los trazos ') + l(q); if (!a) return [o, t, [], [], true, null]; const R = q => [...q, a.map];
  const count = `Lleva ${a.want} ${a.want === 1 ? 'trazo' : 'trazos'} y has hecho ${a.n}.`;
  if (a.miss.length + a.extra.length + a.far.length > Math.max(1, a.want * .5)) return R(['ko', `No se parece bastante. ${a.n === a.want ? 'Mira el modelo y prueba otra vez.' : count}`, [], [], false]);
  if (a.miss.length) return R(['ko', `Falta ${one(a.miss)}. ${count}`.replace(/^Falta los/, 'Faltan los'), a.extra, a.miss, false]);
  if (a.extra.length) return R(['ko', `${a.extra.length === 1 ? 'Sobra un trazo' : 'Sobran trazos'}. ${count}`, a.extra, [], false]);
  if (o === 'ko' && (a.far.length || a.cost > 10)) return R(['ko', a.far.length ? `No ha quedado bien ${one(a.far.map(i => a.pair[i]))}. Compáralo con el modelo.` : t, a.far, a.far.map(i => a.pair[i]), false]);
  const n = []; if (a.join.length) n.push(`Has unido trazos: ${count.toLowerCase()}`); if (a.swap !== null) n.push(`Orden: lo que has hecho en ${a.swap + 1}.º lugar es el trazo ${a.pair[a.swap] + 1}.`); if (a.back.length) n.push(`Sentido: ${one(a.back.map(i => a.pair[i]))} ${a.back.length === 1 ? 'va' : 'van'} al revés.`);
  return R((n.length ? ['ok', `Se reconoce bien. ${n.join(' ')}`, [...(a.swap !== null ? [a.swap] : []), ...a.back], [], false] : ['ok', a.cost < 7 ? '¡Muy bien! Forma y orden correctos.' : 'Bien, y con el orden correcto. Fíjate en las proporciones.', [], [], true]));
}

// → 'ok' | 'ko' | null (salir)
function askDraw(e, header) {
  return new Promise(res => {
    const N = 300, ch = e.cat === 'kana' ? e.kana : e.jp, M = strokesOf(ch), K = N / TZ, seen = mano().k[e.id], words = e.cat === 'kanji' ? (e.words || []).filter(w => w.lvl <= Math.max(1, S.level)).slice(0, 2) : []; let step = seen ? 'mem' : 'calco', ghost = !seen, st = [], cur = null, out = null, sel = 0, btns = [], note = '', over = false, tries = 0, red = [], hot = [], t0 = 0, fit = null;
    const el = overlay('panel charla mano', `<div class="cscroll">${header}<div class="qp"></div><div class="mask"></div><canvas class="lienzo" width="${N * 2}" height="${N * 2}" aria-label="Lienzo para escribir"></canvas><div class="cmsg"></div></div><div class="hbtn"></div>`), cv = el.querySelector('canvas'), x = cv.getContext('2d'), guide = () => step === 'calco' && M && !out;
    const play = () => { t0 = performance.now(); const go = () => { if (over || !t0) return; const a = animAt(M, performance.now() - t0); if (!a) { t0 = 0; return paint(); } gridPaper(x, N); paintAnim(x, N, M, a); requestAnimationFrame(go); }; go(); };
    const paint = () => {
      if (t0) return;
      if (M) {
        gridPaper(x, N); if (ghost || out) M.forEach((s, i) => inkLine(x, s, K, 9, hot.includes(i) ? '#f0b8ae' : '#dcd8e8'));
        if (guide()) { const s = M[st.length]; inkLine(x, s, K, 9, '#f0c9a0'); const [a, b] = s[0]; x.fillStyle = '#c8321f'; x.beginPath(); x.arc(a * K, b * K, 7, 0, 7); x.fill(); const q = partOf(s, .45).at(-1), p = partOf(s, .3).at(-1), z = Math.atan2(q[1] - p[1], q[0] - p[0]); x.beginPath(); for (const w of [0, 2.5, -2.5]) x.lineTo(q[0] * K + Math.cos(z + w) * 8, q[1] * K + Math.sin(z + w) * 8); x.fill(); }
        (cur ? [...st, cur] : st).forEach((s, i) => inkLine(x, out && fit ? s.map(([p, q]) => [(p * fit[0] + fit[2]) * K, (q * fit[1] + fit[3]) * K]) : s, 1, 9, red.includes(i) ? '#c8321f' : '#1a1a2a')); if (out) strokeNums(x, M, K, N, hot); return;
      }
      x.setTransform(2, 0, 0, 2, 0, 0); x.fillStyle = '#fffdf6'; x.fillRect(0, 0, N, N); x.strokeStyle = '#e2d8c0'; x.lineWidth = 1; x.setLineDash([5, 5]); x.beginPath(); x.moveTo(N / 2, 0); x.lineTo(N / 2, N); x.moveTo(0, N / 2); x.lineTo(N, N / 2); x.stroke(); x.setLineDash([]);
      if (ghost || out) { x.fillStyle = '#c9c3dc'; x.font = `${N * .8}px ${GLYPH_FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e.kana && e.cat === 'kana' ? e.kana : e.jp, N / 2, N / 2); }
      x.strokeStyle = out ? '#c8321f' : '#1a1a2a'; x.lineWidth = 9; x.lineCap = x.lineJoin = 'round'; for (const s of cur ? [...st, cur] : st) { x.beginPath(); s.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](a, b)); if (s.length === 1) x.lineTo(s[0][0] + .1, s[0][1]); x.stroke(); }
    };
    const render = () => {
      btns = out ? [['next', step === 'calco' ? '▶️ De memoria' : '▶️ Seguir'], ['again', '🔁'], ...(M ? [['play', '🎬 Orden']] : [])] : guide() ? [['play', '🎬 Ver el orden'], ['undo', '↩ Quitar']] : [['check', '✔ Listo'], ['undo', '↩ Quitar'], ['wipe', '🧽'], ...(step === 'mem' ? [['peek', ghost ? '🙈' : '👁']] : [])]; btns.push(['quit', '✖']); sel = Math.min(sel, btns.length - 1);
      el.querySelector('.qp').innerHTML = step === 'calco' ? (guide() ? `1 · Calca: trazo ${st.length + 1} de ${M.length}` : '1 · Cálcalo despacio') : '2 · Escríbelo de memoria';
      el.querySelector('.mask').innerHTML = e.cat === 'kana' ? `<b>${esc(e.romaji)}</b> · ${e.script === 'kata' ? 'katakana' : 'hiragana'}` : `<b>${esc(e.es.split(/[;]/)[0])}</b> · ${esc(e.on || '')} ${esc(e.kun || '')}${words.length ? `<br>${words.map(w => `${esc(step === 'mem' && !out ? w.jp.split(e.jp).join('〇') : w.jp)} (${esc(w.kana)}) ${esc(w.es.split(/[,;]/)[0])}`).join(' · ')}` : ''}`;
      el.querySelector('.cmsg').innerHTML = note; el.querySelector('.hbtn').innerHTML = btns.map(([, t], i) => `<button class="btn ${i === sel ? 'sel' : ''}" data-i="${i}">${t}</button>`).join('');
      fitCanvas(el); paint();
    };
    const end = r => { if (over) return; over = true; popModal(m); el.remove(); res(r); };
    const act = k => {
      if (k === 'play') return play(); t0 = 0;
      if (k === 'quit') return end(null);
      if (k === 'check') { if (!st.length) note = 'Escribe con el dedo, el lápiz o el ratón dentro del recuadro.'; else { const s = judgeInk(st, ch, e.cat === 'kana'); [out, note, red, hot] = s; fit = s[5]; sfx(out); const h = mano(); h.n++; if (step === 'mem' && out === 'ok' && s[4] && !ghost) h.k[e.id] = (h.k[e.id] || 0) + 1; sel = 0; } return render(); }
      if (k === 'next') { if (step === 'calco') { step = 'mem'; ghost = false; st = []; out = null; note = ''; red = []; hot = []; return render(); } return end(out); }
      if (k !== 'quit') tries = 0; if (k === 'again') { st = []; out = null; note = ''; red = []; hot = []; } else if (k === 'undo') st.pop(); else if (k === 'wipe') st = []; else if (k === 'peek') ghost = !ghost; sfx('sel'); render();
    };
    const at = v => { const b = cv.getBoundingClientRect(); return [(v.clientX - b.left) / b.width * N, (v.clientY - b.top) / b.height * N]; };
    cv.addEventListener('pointerdown', v => { if (out || cur) return; v.preventDefault(); t0 = 0; try { cv.setPointerCapture(v.pointerId); } catch (z) { } cur = [at(v)]; cur.id = v.pointerId; paint(); });
    cv.addEventListener('pointermove', v => { if (!cur || v.pointerId !== cur.id) return; for (const c of v.getCoalescedEvents && v.getCoalescedEvents().length ? v.getCoalescedEvents() : [v]) cur.push(at(c)); paint(); });
    for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, v => { if (!cur || v.pointerId !== cur.id) return; const s = cur; cur = null; if (!guide()) { st.push(s); return paint(); } trace(s); });
    // calco guiado: solo se queda el trazo que toca; al tercer intento se da por bueno para no atascarse
    const trace = s => {
      const j = st.length, r = studyOne(s.map(([a, b]) => [a / K, b / K]), ch, j);
      if (r === 'ok' || ++tries >= 3) { st.push(s); note = r === 'ok' ? '' : 'Lo dejamos así. Fíjate en él cuando lo repitas.'; tries = 0; if (st.length === M.length) { out = 'ok'; fit = null; sel = 0; sfx('ok'); mano().n++; note = '¡Completo! Los números marcan dónde empieza cada trazo.'; } else sfx('sel'); }
      else { note = r === 'back' ? 'Ese va en el otro sentido: empieza en el punto rojo.' : r === 'other' ? 'Ese trazo va después. Ahora toca el naranja.' : 'Sigue el trazo naranja, desde el punto rojo hasta el final.'; sfx('ko'); }
      render();
    };
    const m = { key(k) { if (k === 'b') return end(null); if (k === 'a') return act(btns[sel][0]); if (k === 'left' || k === 'right') { sel = (sel + (k === 'left' ? btns.length - 1 : 1)) % btns.length; sfx('sel'); render(); } else el.querySelector('.cscroll').scrollTop += k === 'up' ? -90 : 90; } };
    el.querySelector('.hbtn').onclick = v => { const b = v.target.closest('[data-i]'); if (b) { sel = +b.dataset.i; act(btns[sel][0]); } }; pushModal(m); render(); if (e.cat === 'kana') speak(e.kana);
  });
}
// Lo ya aprendido, empezando por lo que menos se ha escrito
function drawPool(kind) {
  const all = kind === 'kanji' ? KANJI.filter(e => e.lvl <= Math.max(1, S.level)) : KANA.filter(e => e.script === (kind === 'kata' ? 'kata' : 'hira') && kanaOne(e) && e.kana.length === 1), kn = all.filter(e => S.known[e.id]);
  const l = kn.length >= 5 ? kn : [...kn, ...all.filter(e => !S.known[e.id] && (kind !== 'kanji' || e.lvl === Math.max(1, S.level)))], n = e => mano().k[e.id] || 0; return shuffle(l.slice(0, kn.length >= 5 ? undefined : 20)).sort((a, b) => n(a) - n(b)).slice(0, 5);
}
async function drawSet(kind) {
  const l = drawPool(kind); let ok = 0, n = 0;
  for (const e of l) { const r = await askDraw(e, `<div class="prog">A mano · ${n + 1} de ${l.length}<div class="pbar"><i style="width:${n / l.length * 100}%"></i></div></div>`); if (!r) break; n++; if (r === 'ok') ok++; S.xp += 2; }
  save(); if (n) { checkRank(); await say({ who: 'Sakura', es: `Has escrito <b>${n}</b> a mano y <b>${ok}</b> ${ok === 1 ? 'ha salido' : 'han salido'} bien. En papel también vale: lo que cuenta es hacerlo sin mirar.` }); }
}
const DRAW_RULE = `<h2>✍️ Escribir a mano</h2><div class="pcard"><b>No hace falta para el JLPT</b>: el examen es de opciones. Pero escribirlos ayuda a distinguir los que se parecen y a recordarlos.</div><div class="pcard"><b>Orden de los trazos</b>: de arriba abajo y de izquierda a derecha; primero el horizontal y luego el vertical que lo cruza (十); el marco antes que lo de dentro, y se cierra al final (国).</div><div class="pcard"><b>Qué se corrige</b>: la forma, cuántos trazos lleva, su orden y su sentido. Si se reconoce pero el orden no es el habitual, cuenta como bien y vuelve antes. Algunos kanji admiten más de un orden: aquí se sigue el que se enseña en la escuela japonesa.</div><div class="pcard"><b>En el diccionario</b>, toca ✍️ en un kanji o una sílaba para ver sus trazos animados.</div><button class="close">✖</button>`;
async function drawMenu() {
  for (let i = S.level ? 0 : 1;;) {
    const c = await choose(['漢字 Kanji de tu nivel', 'あ Hiragana', 'ア Katakana', '📘 Consejos', 'Volver'], { cls: 'menu', start: i, prompt: { es: `✍️ <b>Escribir a mano</b><br>Es un extra: no cuenta para el repaso.${TOUCH ? '' : ' Con ratón también se puede.'}` } });
    if (c >= 0) i = c; if (c === 0) await drawSet('kanji'); else if (c === 1) await drawSet('hira'); else if (c === 2) await drawSet('kata'); else if (c === 3) await showOverlay('panel lread rule', DRAW_RULE); else return;
  }
}
