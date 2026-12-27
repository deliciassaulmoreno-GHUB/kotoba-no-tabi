'use strict';
// ============================================================
//  «Hoy te toca»: el plan de cada día (repasos, práctica, lectura, escucha, punto débil y palabras nuevas)
//  S.plan = { L: nivel que se prepara, f: día del examen ('2027-07-04' o ''), r: ritmo 0-2, h: { día: 1 } }
//  S.hoy  = { d: día, base: palabras sabidas al empezar, goal, got, deb: [ejercicios flojos], ok }
//  Lo que se hace fuera de esta pantalla también cuenta: review(), doText(), noteDrill() y simFinish() avisan con planNote().
// ============================================================
const RITMOS = [['🌱 Suave', 'unos 15 minutos', { rep: 10, L: 1, E: 1, deb: 5, tipos: 1, nu: 5 }], ['🚶 Normal', 'unos 35 minutos', { rep: 20, L: 1, E: 1, deb: 10, tipos: 1, nu: 10 }], ['🏃 Intenso', 'una hora o más', { rep: 40, L: 2, E: 2, deb: 10, tipos: 2, nu: 20 }]];
const MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
const pad2 = n => String(n).padStart(2, '0');
const isoDay = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const fromIso = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fechaEs = s => { const d = fromIso(s); return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`; };
const dayNum = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY);      // sin sustos con el cambio de hora
// el JLPT es el primer domingo de julio y el primero de diciembre
function jlptDates(n = 4, now = new Date()) {
  const out = [];
  for (let y = now.getFullYear(); out.length < n; y++) for (const m of [6, 11]) { const d = new Date(y, m, 1); d.setDate(1 + (7 - d.getDay()) % 7); if (dayNum(d) >= dayNum(now) && out.length < n) out.push(isoDay(d)); }
  return out;
}
const daysLeft = () => (S.plan && S.plan.f ? dayNum(fromIso(S.plan.f)) - dayNum() : null);
const workLvl = () => (S.level < 1 ? 0 : Math.min(S.plan.L, Math.min(5, S.level)));      // lo que toca ahora; si se prepara un nivel más alto, primero este
const lvlsLeft = () => { const a = []; for (let l = Math.max(1, workLvl()); l <= S.plan.L; l++) a.push(l); return a; };
const unread = (L, ks) => LECTURAS.filter(t => t.lvl === L && ks.includes(t.k) && !textOk(t));
const HEAR = ['E', 'G', 'C'];

// ---------- Puntos débiles ----------
// Simulacros de ese nivel (los tres últimos) y ejercicios sueltos, juntos: así mejora en cuanto se practica
function typeScores(L) {
  const by = {}, types = SIMS[Math.max(1, L)].parts.flatMap(p => p[3].map(x => x[0]));
  for (const t of types) by[t] = [0, 0];
  for (const s of (S.sims || []).filter(s => s.L === L && isObj(s.t)).slice(-3)) for (const t in s.t) if (by[t]) { by[t][0] += s.t[t][0]; by[t][1] += s.t[t][1]; }
  for (const t of types) { const r = ((S.prac || {})[t] || {}).r || []; by[t][0] += r.filter(Boolean).length; by[t][1] += r.length; }
  return Object.entries(by).map(([t, [a, b]]) => ({ t, n: b, pct: b ? Math.round(a / b * 100) : null }));
}
const isText = t => t === 'L' || HEAR.includes(t);
// lo peor, primero; lo que aún no se ha medido, en medio. Cada día se empieza por uno distinto de los tres peores
function weakTypes(L, n) {
  const l = typeScores(L).filter(x => !isText(x.t) && (DRILL_MIN[x.t] ?? 1) <= S.level).sort((a, b) => (a.pct ?? 65) - (b.pct ?? 65));
  const top = l.slice(0, 3), k = dayNum() % top.length;
  return [...top.slice(k), ...top.slice(0, k)].slice(0, n).map(x => x.t);
}
const typeName = t => SIMT[t][0].split(' · ')[1];
// una pregunta suelta de cualquier ejercicio del examen
const EXAM_ITEM = { read: readItem, orto: ortoItem, ctx: ctxItem, form: formItem };
function examQ(t, L) {
  const d = DRILLS.find(x => x[0] === t); if (d) return d[3]();
  const pool = shuffle(levelPool(L).filter(e => (t === 'form' ? e.cat === 'grammar' && e.qs && e.qs.length : e.cat === 'word'))).sort((a, b) => !!S.known[b.id] - !!S.known[a.id]);
  for (const e of pool.slice(0, 400)) {
    const it = EXAM_ITEM[t](e); if (!it) continue;
    const H = x => simJP(x, S.opts.furigana);
    return finalizeQ({ prompt: SIMT[t][1], big: H(it.b), opts: [it.o[it.a], ...it.o.filter((_, i) => i !== it.a)].map(H), explain: simJP(it.ex, true), entry: e });
  }
  return null;
}

// ---------- El día ----------
const pend = ks => lvlsLeft().reduce((n, L) => n + unread(L, ks).length, 0);
const newLeft = () => (S.level < 1 ? KANA.filter(e => !S.known[e.id]).length : lvlsLeft().reduce((n, L) => n + levelPool(L).filter(e => !S.known[e.id]).length, 0));
const wordsKnown = () => Object.keys(S.known).length;
function goals() {
  const R = RITMOS[S.plan.r][2], L = workLvl(), d = daysLeft(), left = d === null ? 0 : Math.max(1, d);
  const need = (n, base, cap) => (left ? Math.max(base, Math.min(cap, Math.ceil(n / left))) : base);
  const g = { rep: Math.min(R.rep, dueList().length), L: 0, E: 0, deb: R.deb, nu: 0 };
  if (L) {
    const nL = pend(['L']), nE = pend(HEAR), odd = dayNum() % 2;
    if (S.plan.r > 0 || odd) g.L = Math.min(nL || 1, need(nL, R.L, R.L * 2));
    if (S.plan.r > 0 || !odd) g.E = Math.min(nE || 1, need(nE, R.E, R.E * 2));
    const sc = typeScores(L), bad = ks => sc.some(x => ks.includes(x.t) && x.n >= 5 && x.pct < 60);      // flojo en el simulacro: uno más
    if (S.plan.r > 0) { if (g.L && bad(['L'])) g.L++; if (g.E && bad(HEAR)) g.E++; }
  }
  if (d === null || d > 7) { const n = newLeft(); g.nu = Math.min(n, need(n, R.nu, R.nu * 2)); }      // la última semana, solo repasar
  return g;
}
function hoy() {
  if (!S.plan) return null;
  if (!S.hoy || S.hoy.d !== dayKey()) S.hoy = { d: dayKey(), base: wordsKnown(), got: {}, goal: goals(), deb: S.level < 1 ? [] : weakTypes(workLvl(), RITMOS[S.plan.r][2].tipos), ok: 0 };
  return S.hoy;
}
function planNote(k, n = 1) { const h = hoy(); if (h) h.got[k] = (h.got[k] || 0) + n; }
// cada cuánto conviene un simulacro, según lo que falta para el examen
function simDue() {
  if (S.level < 1) return false;
  const st = simOpen(); if (st && !st.done) return true;
  const L = workLvl(), last = Math.max(0, ...(S.sims || []).filter(s => s.L === L).map(s => s.d)), d = daysLeft(), gap = d === null || d > 90 ? 30 : d > 30 ? 14 : 7;
  return !last || Date.now() - last > gap * DAY;
}
function pickText(ks) {
  const Ls = lvlsLeft(), all = Ls.map(L => unread(L, ks)).find(l => l.length) || LECTURAS.filter(t => t.lvl === workLvl() && ks.includes(t.k));
  const news = all.filter(t => !(t.id in (S.reads || {}))), l = news.length ? news : all;
  return l[(dayNum() * 7 + (hoy().got[ks[0]] || 0) * 3) % Math.min(l.length, 12)];
}
async function drillWeak(t) {
  const h = hoy(), n = Math.max(5, h.goal.deb - (h.got[t] || 0)), list = [];
  for (let i = 0; i < n * 2 && list.length < n; i++) { const q = examQ(t, workLvl()); if (q) list.push({ id: t, q: () => q }); }
  if (!list.length) { h.got[t] = h.goal.deb; return; }
  await runSet(typeName(t), list);
}
function tareas() {
  const h = hoy(), g = h.goal, L = workLvl(), out = [], T = L ? LEVELS[L].tag : '';
  const add = (icon, t, s, a, b, go, x = {}) => out.push({ icon, t, s, a: Math.min(a, b), b, ok: a >= b, go, ...x });
  const got = k => h.got[k] || 0, due = dueList().length;
  add('🔁', 'Repasar', g.rep ? 'Lo que estás a punto de olvidar' : 'Hoy no hay nada pendiente', due ? got('rep') : g.rep, g.rep, review);
  add('🌅', 'Práctica del día', '10 ejercicios variados', dayDone() ? 1 : 0, 1, dailySet);
  if (g.L) add('📖', g.L > 1 ? `${g.L} lecturas` : 'Una lectura', T, got('L'), g.L, () => doText(pickText(['L'])));
  if (g.E) add('🎧', g.E > 1 ? `${g.E} escuchas` : 'Una escucha', T, got('E'), g.E, () => doText(pickText(HEAR)));
  for (const t of h.deb) { const x = typeScores(L).find(y => y.t === t); add('🎯', `Refuerzo: ${typeName(t)}`, x && x.pct !== null ? `Llevas un ${x.pct}% de aciertos` : 'Para saber cómo se te da', got(t), g.deb, () => drillWeak(t)); }
  if (g.nu) add('🌱', S.level < 1 ? 'Sílabas nuevas' : 'Aprender cosas nuevas', 'Hablando con la gente, en el mapa', Math.max(0, wordsKnown() - h.base), g.nu, () => { const x = todo().find(y => ['⭐', '🎒', '📜'].includes(y.icon) || /^Misión/.test(y.t)); return x ? x.go() : say({ who: 'Sakura', es: 'Sal al mapa y habla con la gente: casi todo el mundo tiene algo que enseñarte.' }); });
  if (simDue() || got('sim')) add('⏱️', simOpen() && !simOpen().done ? 'Seguir el simulacro' : `Simulacro de ${T}`, 'Cuando tengas un par de horas. No hace falta para completar el día', got('sim'), 1, simMenu, { extra: 1 });
  return out;
}
const planLeft = () => (S.plan ? tareas().filter(t => !t.ok && !t.extra).length : 0);
// ¿Da tiempo a verlo todo antes del examen?
function planNews() {
  const d = daysLeft(), g = hoy().goal; if (d === null) return 'Sin fecha de examen: a tu ritmo.';
  if (d < 0) return 'La fecha del examen ya ha pasado. Toca <b>Cambiar el plan</b> para poner la siguiente.';
  if (d === 0) return '¡<b>Hoy es el examen</b>! Duerme, desayuna y confía en lo que sabes. がんばって！';
  if (d <= 7) return 'Última semana: nada nuevo, solo repasar y escuchar. Y a dormir bien.';
  if (S.level < 1) return 'Primero, las sílabas: en cuanto las tengas, empezarán las lecturas y las escuchas.';
  const per = S.plan.r ? 1 : 2, need = Math.max(g.L ? pend(['L']) / g.L * per : 0, g.E ? pend(HEAR) / g.E * per : 0, g.nu ? newLeft() / g.nu : 0);
  return need <= d ? 'A este ritmo llegas a verlo <b>todo</b> antes del examen.' : `A este ritmo verás alrededor del <b>${Math.max(1, Math.round(d / need * 100))}%</b> de lo que queda${S.plan.r < 2 ? '. Si puedes, sube el ritmo' : ', aunque no hace falta saberlo todo para aprobar'}.`;
}

// ---------- Pantalla ----------
async function planSetup(first) {
  if (first) await say([{ who: 'Sakura', es: 'Vamos a preparar tu <b>plan de estudio</b>. Cada día te diré qué te toca: repasos, una lectura, una escucha y lo que peor llevas.' }]);
  const old = S.plan || { L: Math.max(1, Math.min(5, S.level || 1)), f: '', r: 1, h: {} };
  const L = await choose([1, 2, 3, 4, 5].map(i => LEVELS[i].tag), { cls: 'menu', start: old.L - 1, prompt: { who: 'Sakura', es: `¿Qué nivel estás preparando?${S.level ? ` Ahora mismo tu nivel es <b>${LEVELS[Math.min(5, S.level)].tag}</b>.` : ''}` } }); if (L < 0) return false;
  const ds = jlptDates(), f = await choose([...ds.map(fechaEs), 'Sin fecha'], { cls: 'menu', start: S.plan && !S.plan.f ? ds.length : Math.max(0, ds.indexOf(old.f)), prompt: { who: 'Sakura', es: '¿Cuándo te examinas? El JLPT es el primer domingo de <b>julio</b> y el de <b>diciembre</b>. Comprueba la convocatoria de tu ciudad: en algunas solo hay una al año.' } }); if (f < 0) return false;
  const r = await choose(RITMOS.map(x => `${x[0]}<small>${x[1]}</small>`), { cls: 'menu texts', start: old.r, prompt: { who: 'Sakura', es: '¿Cuánto tiempo tienes al día? Más vale poco y todos los días. Puedes cambiarlo cuando quieras.' } }); if (r < 0) return false;
  const keep = S.hoy && S.hoy.d === dayKey() ? S.hoy : null;
  S.plan = { ...old, L: L + 1, f: ds[f] || '', r };
  S.hoy = null; const h = hoy(); if (keep) { h.got = keep.got; h.base = keep.base; h.ok = keep.ok; }
  save(); return true;
}
function planPanel() {
  return new Promise(res => {
    const l = tareas(), must = l.filter(t => !t.extra), done = must.filter(t => t.ok).length, d = daysLeft(), rows = [...l, { cfg: 1 }];
    const week = [6, 5, 4, 3, 2, 1, 0].map(n => { const t = new Date(); t.setDate(t.getDate() - n); return `<span class="${(S.plan.h || {})[dayKey(t)] ? 'on' : ''}${n ? '' : ' now'}">${'DLMXJVS'[t.getDay()]}</span>`; }).join('');
    const el = overlay('panel hoy', `<h2>📅 Hoy te toca</h2><div class="hhead"><div><b>${LEVELS[S.plan.L].tag}</b>${d !== null && d >= 0 ? `<span class="hd">${d}</span><small>${d === 1 ? 'día' : 'días'} para el examen<br>${fechaEs(S.plan.f)}</small>` : ''}</div><div class="hweek">${week}</div></div><div class="small">${planNews()}</div>
      <div class="pbar big"><i style="width:${must.length ? done / must.length * 100 : 0}%"></i></div>
      ${l.map((t, i) => `<div class="hrow ${t.ok ? 'ok' : ''} ${t.extra ? 'ex' : ''}" data-i="${i}"><span class="hc">${t.ok ? '✅' : t.icon}</span><div><b>${t.t}</b><small>${t.s}</small></div><em>${t.b > 1 ? `${t.a}/${t.b}` : ''}</em></div>`).join('')}
      <div class="hrow cfg" data-i="${l.length}"><span class="hc">⚙️</span><div><b>Cambiar el plan</b><small>Nivel, fecha del examen y ritmo (${RITMOS[S.plan.r][0].slice(3).trim().toLowerCase()})</small></div></div><button class="close">✖</button>`);
    let i = Math.max(0, l.findIndex(t => !t.ok));
    const show = scroll => el.querySelectorAll('.hrow').forEach((x, j) => { x.classList.toggle('sel', j === i); if (scroll && j === i) x.scrollIntoView({ block: 'nearest' }); });
    const done_ = v => { popModal(m); el.remove(); sfx('sel'); res(v); };
    const m = { key(k) {
      if (k === 'up' || k === 'down') { i = (i + (k === 'up' ? rows.length - 1 : 1)) % rows.length; sfx('sel'); show(true); }
      else if (k === 'a') done_(rows[i]); else if (k === 'b' || k === 'start') done_(null);
    } };
    el.addEventListener('click', e => { if (e.target.closest('.close')) return done_(null); const r = e.target.closest('[data-i]'); if (r) done_(rows[+r.dataset.i]); });
    show(); pushModal(m);
  });
}
async function hoyScreen() {
  if (!S.plan && !await planSetup(true)) return;
  for (;;) {
    hoy();
    if (!S.hoy.ok && !planLeft()) {
      S.hoy.ok = 1; const h = S.plan.h = S.plan.h || {}; h[dayKey()] = 1; const ks = Object.keys(h); if (ks.length > 40) delete h[ks[0]];
      S.xp += 40; save(); sfx('learn'); checkRank();
      const n = Object.keys(h).length; await showOverlay('card', `<div class="ctitle">📅 ¡Día completado!</div><div class="goukaku">花丸</div><div class="mean">Has hecho todo lo de hoy</div><div class="small">+40 XP · ${n === 1 ? 'tu primer día completo' : `${n} días completos hace poco`}${daysLeft() > 0 ? ` · quedan ${daysLeft()} para el examen` : ''}</div><div class="hint">Z o toca para continuar</div>`);
    }
    const t = await planPanel(); if (!t) return;
    if (t.cfg) { await planSetup(false); continue; }
    if (t.ok && !t.extra && t.b && await choose(['Hacer más', 'Volver'], { prompt: { es: `<b>${t.t}</b>: ya está hecho por hoy. ¿Quieres seguir un poco más?` } }) !== 0) continue;
    if (t.ok && !t.b) continue;
    await t.go(); if (t.icon === '🌱') return;       // eso se hace en el mapa
  }
}
