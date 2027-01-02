'use strict';
// ============================================================
//  MI PROGRESO: qué se recuerda de verdad y qué falta, con lo que se ha contestado (nada estimado sin decirlo)
//  S.log = { día: [respuestas, aciertos, recuerdos a más de un día, recordados, novedades, conversaciones, frases en voz alta] }
// ============================================================
const LOG_MAX = 120;
function logDay() {
  const l = S.log = S.log || {}, d = dayKey(); if (Array.isArray(l[d])) return l[d];
  l[d] = [0, 0, 0, 0, 0, 0, 0]; const ks = Object.keys(l); for (const k of ks.slice(0, Math.max(0, ks.length - LOG_MAX))) delete l[k]; return l[d];
}
// Solo mide la memoria lo que volvía a tocar tras un día o más; lo repetido en el momento, no
function logAnswer(ok, ready, k) { const l = logDay(); l[0]++; if (ok) l[1]++; if (ready && k.due && (k.iv || 0) >= 1 && !k.re) { l[2]++; if (ok) l[3]++; } }
const lastDays = n => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (n - 1 - i)); return { d, v: (S.log || {})[dayKey(d)] || [0, 0, 0, 0, 0, 0, 0] }; });
const sumLog = (n, i) => lastDays(n).reduce((a, x) => a + x.v[i], 0);
// La primera vez que se hace un texto es la que dice algo: después ya se sabe la respuesta
function noteText(t, hits) {
  if (t.id in (S.reads || {}) || t.lvl !== Math.max(1, S.level) || !SIMT[t.k]) return;
  const all = S.prac = S.prac || {}, p = all[t.k] || (all[t.k] = { n: 0, ok: 0, r: [] });
  for (let i = 0; i < t.qs.length; i++) { p.n++; if (i < hits) p.ok++; p.r.push(i < hits ? 1 : 0); if (p.r.length > 20) p.r.shift(); }
}
const SKILLS = [['📚', 'Vocabulario y kanji', ['read', 'orto', 'pieza', 'ctx', 'para', 'uso']], ['🧩', 'Gramática', ['form', 'star', 'cloze']], ['📖', 'Lectura', ['L']], ['🎧', 'Escucha', ['E', 'G', 'C', 'sit', 'resp']]];
const MIN_N = 10;                                       // con menos respuestas no se da porcentaje
function skillScores(L) {
  const sc = typeScores(L);
  return SKILLS.map(([icon, name, ks]) => { const l = sc.filter(x => ks.includes(x.t)), n = l.reduce((a, x) => a + x.n, 0), ok = l.reduce((a, x) => a + Math.round((x.pct || 0) * x.n / 100), 0); return { icon, name, l, n, pct: n >= MIN_N ? Math.round(ok / n * 100) : null }; });
}
const grade = p => (p === null ? ['nd', 'sin medir'] : p >= 75 ? ['ok', 'bien'] : p >= 60 ? ['mid', 'en camino'] : ['low', 'floja']);
async function skillDrill(s, L) {
  if (s.name === 'Lectura' || (s.name === 'Escucha' && Math.random() < .5)) { const ks = s.name === 'Lectura' ? ['L'] : HEAR, t = unread(L, ks).find(x => !(x.id in (S.reads || {}))) || unread(L, ks)[0]; if (t) return void await doText(t); if (s.name === 'Lectura') return showTexts(L); }
  const ks = s.l.filter(x => !isText(x.t) && (DRILL_MIN[x.t] ?? 1) <= S.level).sort((a, b) => (a.n >= 5 ? a.pct : -1) - (b.n >= 5 ? b.pct : -1)).slice(0, 2).map(x => x.t), list = [];
  for (let i = 0; i < 30 && list.length < 10 && ks.length; i++) { const t = ks[i % ks.length], q = examQ(t, L); if (q) list.push({ id: t, q: () => q }); }
  if (list.length) await runSet(s.name, list);
}
// Lo que más ayuda ahora, por orden
function nextSteps(L, sk) {
  const out = [], due = dueList().length, low = sk.filter(s => s.pct !== null && s.pct < 75).sort((a, b) => a.pct - b.pct)[0], nd = sk.find(s => s.pct === null);
  if (due >= 30) out.push([`🔁 Repasar (${due})`, review]);
  if (S.level >= 1) {
    if (low) out.push([`🎯 Reforzar: ${low.name}`, () => skillDrill(low, L)]);
    if (nd) out.push([`📏 Medir: ${nd.name}`, () => skillDrill(nd, L)]);
    if (!sumLog(7, 5)) out.push(['💬 Conversar', charlaMenu]);
  }
  if (due && due < 30) out.push([`🔁 Repasar (${due})`, review]);
  if (!out.length) out.push(['🌅 Práctica del día', dailySet]);
  return out.slice(0, 2);
}
const pct = (a, b) => (b ? Math.round(a / b * 100) : 0);
function progressHTML() {
  const L = S.level, W = Math.max(1, L), T = LEVELS[L].tag, pool = levelPool(L), cats = L ? [['Palabras', 'word'], ['Kanji', 'kanji'], ['Gramática', 'grammar']] : [['Sílabas', 'kana']];
  const cover = cats.map(([n, c]) => { const l = pool.filter(e => e.cat === c), seen = l.filter(e => S.known[e.id]).length, firm = l.filter(e => mastery(e.id) >= 3).length; return l.length ? `<div class="srow">${n} <b>${firm} firmes · ${seen} vistas · ${l.length}</b><div class="pbar two"><i class="seen" style="width:${pct(seen, l.length)}%"></i><i style="width:${pct(firm, l.length)}%"></i></div></div>` : ''; }).join('');
  const rn = sumLog(30, 2), rk = sumLog(30, 3), rp = pct(rk, rn), lasting = knownList(e => (S.known[e.id].iv || 0) >= 21).length;
  const mem = rn >= 20 ? `De lo que vuelve al cabo de uno o más días, recuerdas el <b class="big">${rp}%</b> <span class="small">(${rk} de ${rn} en 30 días)</span><br>${rp >= 90 ? 'Muy sólido: puedes aprender cosas nuevas más deprisa.' : rp >= 78 ? 'Justo donde interesa: cuesta un poco, pero se queda.' : 'Es poco: durante unos días, repasa más y aprende menos cosas nuevas.'}` : `Aún no hay bastantes repasos espaciados para medirla (${rn} de 20). Cada palabra cuenta cuando vuelve al día siguiente o más tarde.`;
  const days = lastDays(14), top = Math.max(10, ...days.map(x => x.v[0])), act = days.filter(x => x.v[0] || x.v[5] || x.v[6]).length;
  const bars = `<div class="pdays" role="img" aria-label="Respuestas por día en las últimas dos semanas">${days.map(x => `<div title="${x.v[0]}"><small>${x.v[0] || ''}</small><i style="height:${Math.round(x.v[0] / top * 44)}px"></i><span>${'DLMXJVS'[x.d.getDay()]}</span></div>`).join('')}</div>`;
  const span = Object.keys(S.log || {}).length ? Math.min(14, Math.max(1, dayNum() - dayNum(fromIso(Object.keys(S.log)[0])) + 1)) : 0, nu = sumLog(14, 4), left = pool.filter(e => !S.known[e.id]).length, wk = span >= 7 && nu ? Math.ceil(left / (nu / span) / 7) : null;
  const pace = !left ? `Ya has visto todo lo de <b>${T}</b>: ahora toca afianzarlo.` : wk ? `A tu ritmo de ahora (${Math.round(nu / span * 10) / 10} novedades al día), habrás visto todo lo de <b>${T}</b> dentro de unas <b>${wk} ${wk === 1 ? 'semana' : 'semanas'}</b>. Verlo no es saberlo: lo firme llega con el repaso.` : 'En una semana de juego podré decirte a qué ritmo avanzas.';
  const sk = L ? skillScores(W) : [], sims = (S.sims || []).filter(s => s.L === W).slice(-3), wr = drillPct('write'), cd = charlasOf(W), done = cd.filter(c => charlaDone(c.id));
  return `<h2>📊 Mi progreso · ${T}</h2>
    <h3>🧠 Memoria</h3><div class="pcard">${mem}${lasting ? `<br><b>${lasting}</b> ${lasting === 1 ? 'entrada aguanta' : 'entradas aguantan'} ya tres semanas o más sin repasarse.` : ''}</div>
    <h3>🗂️ Lo que pide ${T}</h3><div class="pcard">${cover}<div class="small">Firme: tres estrellas o más, recordado en días distintos.</div></div>
    ${L ? `<h3>📝 Como en el examen</h3><div class="pcard">${sk.map(s => { const g = grade(s.pct); return `<div class="srow">${s.icon} ${s.name} <b class="g${g[0]}">${s.pct === null ? `sin medir (${s.n} de ${MIN_N})` : `${s.pct}% · ${g[1]}`}</b><div class="pbar"><i class="g${g[0]}" style="width:${s.pct || 0}%"></i></div></div>`; }).join('')}<div class="small">Tus últimas respuestas en simulacros, ejercicios del examen y textos hechos por primera vez. Es orientativo: no equivale a la nota oficial.</div></div>
    <div class="pcard">${sims.length ? `<b>Simulacros de ${T}:</b> ${sims.map(s => `${s.n}/180${s.ok ? ' ✅' : ''}`).join(' → ')}. Se aprueba con ${SIMS[W].pass} y el mínimo de cada sección.` : `Todavía no has hecho ningún simulacro de ${T}: es la medida más fiable. Está en Camino al N1.`}</div>
    <h3>🗣️ Usarlo tú</h3><div class="pcard"><div class="srow">Conversaciones <b>${done.length} de ${cd.length}</b></div><div class="srow">Frases en voz alta <b>${(S.habla || {}).n || 0}</b></div><div class="srow">Escribir sin opciones <b>${wr === null ? 'sin probar' : `${wr}% de aciertos`}</b></div>${Object.keys(S.escrito || {}).length ? `<div class="srow">Textos escritos <b>${Object.keys(S.escrito).length} de ${TEMAS.length}</b></div>` : ''}${Object.keys(S.papeles || {}).length ? `<div class="srow">Cosas reales resueltas <b>${PAPELES.filter(papelOk).length} de ${PAPELES.length}</b></div>` : ''}${(S.mano || {}).n ? `<div class="srow">Trazados a mano <b>${S.mano.n}</b></div>` : ''}</div>` : ''}
    <h3>📆 Constancia</h3><div class="pcard">${bars}<div class="small">Respuestas al día. Has jugado <b>${act} de los últimos 14 días</b>${S.log && Object.keys(S.log).length < 14 ? '; se cuentan desde que existe esta pantalla' : ''}.</div>${pace}</div>`;
}
// Resumen en texto para afinar la dificultad fuera del juego: solo números, sin nombre ni nada escrito por quien juega. No sale del aparato si no se copia
function progressText() {
  const L = S.level, W = Math.max(1, L), d = Object.entries(S.log || {}).filter(([, v]) => Array.isArray(v) && v.some(Boolean)).slice(-30), due = dueList().length, o = S.opts || {};
  const cat = (n, c) => { const l = levelPool(L).filter(e => e.cat === c), seen = l.filter(e => S.known[e.id]); return l.length ? `${n} ${seen.filter(e => mastery(e.id) >= 3).length}/${seen.length}/${l.length}` : ''; };
  const ch = Object.entries(S.charla || {}).filter(([, x]) => x && x.n).map(([id, x]) => { const c = CHARLAS.find(y => y.id === id); return c && `${id} ${x.b}/${c.turns.length}x${x.n}`; }).filter(Boolean);
  const vd = VIDA.filter(vidaDone).map(e => `${e.id} ${vidaSt(e).e || 0}`);
  return [`KOTOBA NO TABI · resumen · ${(document.querySelector('script[src*="?v="]') || { src: '?' }).src.split('?')[1]}`,
    `Nivel ${LEVELS[L].tag} · sellos ${Object.keys(S.stamps || {}).length} · experiencia ${S.xp || 0} · repasos pendientes ${due}`,
    `Visto (firme/visto/total): ${(L ? [['palabras', 'word'], ['kanji', 'kanji'], ['gramática', 'grammar']] : [['sílabas', 'kana']]).map(x => cat(...x)).filter(Boolean).join(' · ')}`,
    `Memoria 30 días: ${sumLog(30, 3)}/${sumLog(30, 2)}`,
    L ? `Examen (aciertos %/respuestas): ${typeScores(W).filter(x => x.n).map(x => `${x.t} ${x.pct}/${x.n}`).join(' · ') || 'sin datos'}` : '',
    `Simulacros: ${(S.sims || []).slice(-6).map(s => `${LEVELS[s.L].tag} ${s.n}/180`).join(' · ') || 'ninguno'}`,
    `Combates y preguntas: ${(S.stats || {}).ok || 0} bien, ${(S.stats || {}).ko || 0} mal`,
    `Conversaciones (propias/turnos x veces): ${ch.join(' · ') || 'ninguna'} · por repetir ${Object.keys(S.fallos || {}).length}`,
    `Capítulos (tropiezos): ${vd.join(' · ') || 'ninguno'}`,
    `Romaji ${o.romaji ? 'sí' : 'no'} · frases en voz alta ${(S.habla || {}).n || 0}`,
    'Día: respuestas, aciertos, repasos a distancia, recordados, novedades, conversaciones, en voz alta', ...d.map(([k, v]) => `${k}: ${v.join(' ')}`)].filter(Boolean).join('\n');
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch { /* sin permiso o sin https: a la antigua */ }
  const a = document.createElement('textarea'); a.value = t; a.readOnly = true; a.style.cssText = 'position:fixed;left:0;top:0;opacity:0'; document.body.append(a); a.select(); a.setSelectionRange(0, t.length);
  let ok = false; try { ok = document.execCommand('copy'); } catch { /* nada */ } a.remove(); return ok;
}
async function shareProgress() {
  const t = progressText(), c = await choose(['📋 Copiar', '👀 Ver lo que se copia', 'Volver'], { cls: 'menu', prompt: { who: 'Sakura', es: 'Es un resumen de <b>solo números</b> de cómo te va: aciertos, repasos y conversaciones. No lleva tu nombre ni nada que hayas escrito, y no sale de aquí si tú no lo pegas en otro sitio. Sirve para ajustar la dificultad del juego.' } });
  if (c === 1) { await showOverlay('panel lread', `<h2>📋 Resumen</h2><pre class="resumen">${esc(t)}</pre><button class="close">✖</button>`); return shareProgress(); }
  if (c === 0) await say({ who: 'Sakura', es: await copyText(t) ? 'Copiado. Pégalo donde quieras.' : 'Este aparato no me deja copiar. En «Ver lo que se copia» puedes seleccionar el texto con el dedo.' });
}
async function progressScreen() {
  for (;;) {
    logDay(); const L = Math.max(1, S.level), steps = nextSteps(L, S.level ? skillScores(L) : []);
    const r = await new Promise(res => {
      const el = overlay('panel charla', `<div class="cscroll">${progressHTML()}</div><div class="hbtn"></div>`), bs = [...steps.map(s => s[0]), '📋 Resumen', '✖ Cerrar'], box = el.querySelector('.hbtn'), sc = el.querySelector('.cscroll'); let i = 0;
      const show = () => { box.innerHTML = bs.map((b, j) => `<button class="btn ${j === i ? 'sel' : ''}" data-i="${j}">${b}</button>`).join(''); }, end = v => { popModal(m); el.remove(); sfx('sel'); res(v); };
      const m = { key(k) { if (k === 'up' || k === 'down') sc.scrollTop += k === 'up' ? -90 : 90; else if (k === 'left' || k === 'right') { i = (i + (k === 'left' ? bs.length - 1 : 1)) % bs.length; sfx('sel'); show(); } else if (k === 'a') end(i); else end(-1); } };
      box.onclick = e => { const b = e.target.closest('[data-i]'); if (b) end(+b.dataset.i); }; show(); pushModal(m);
    });
    if (r === steps.length) { await shareProgress(); continue; } if (!steps[r]) return; await steps[r][1]();
  }
}
