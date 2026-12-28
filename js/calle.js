'use strict';
// ============================================================
//  ESCUCHA REAL: mezcla las voces con el ruido del lugar y las pregunta (contenido en js/oido.js)
//  La escena entera (ruido, megafonía, teléfono y turnos) se monta aquí en un solo audio y suena por VOX, como las demás voces.
//  S.oido = { escena: 0-2 aciertos, 3 = todo bien sin pedirla despacio } · S.corta = { frase corta: veces preguntada }
// ============================================================
const LUGAR = { konbini: ['🏪', 'Konbini'], anden: ['🚉', 'Andén'], tren: ['🚃', 'Tren'], cafe: ['☕', 'Cafetería'], izakaya: ['🏮', 'Taberna'], oficina: ['🏢', 'Oficina'], calle: ['🚦', 'Calle'], lluvia: ['🌧️', 'Lluvia'], mercado: ['🐟', 'Mercado'], festival: ['🎆', 'Festival'], aeropuerto: ['✈️', 'Aeropuerto'], casa: ['🏠', 'Casa'], parque: ['🌳', 'Parque'], sala: ['🏛️', 'Sala'], telefono: ['📞', 'Teléfono'] };
const AMB_LEN = 24, AMB_OFF = .12, RUIDOS = ['suave', 'normal', 'fuerte'], ambURL = k => `musica/amb_${k}.mp3?h=${AMB_INDEX[k]}`;
// cuántos decibelios queda el ruido por debajo de la voz, según el nivel
const snrOf = L => [15, 15, 13, 11, 9, 7][L] + [5, 0, -4][(S.opts.ruido ?? 1)];

// ---------- 1. Mezclar ----------
const AMB = new Map(); let MIX = null;                   // MIX: la última escena montada, para repetirla al momento
async function ambience(k) {
  if (AMB.has(k)) return AMB.get(k);
  const c = window.caches ? await caches.open(MUSIC_CACHE).catch(() => null) : null; let r = c && await c.match(ambURL(k));
  if (!r) { r = await fetch(ambURL(k)); if (!r.ok) throw new Error('ruido ' + r.status); if (c) await c.put(ambURL(k), r.clone()).catch(() => { }); }
  const b = await decode(await r.arrayBuffer()), v = { d: b.getChannelData(0), sr: b.sampleRate };
  AMB.set(k, v); if (AMB.size > 3) AMB.delete(AMB.keys().next().value); return v;
}
const rmsOf = d => { let s = 0, n = 0; for (let i = 0; i < d.length; i++) { const x = d[i] * d[i]; if (x > 1e-5) { s += x; n++; } } return Math.sqrt(s / (n || 1)); };
// filtro de dos polos por cada lado: quita graves por debajo de lo y agudos por encima de hi
function band(d, sr, lo, hi) {
  const o = Float32Array.from(d), run = (f, high) => { const w = 2 * Math.PI * f / sr, c = Math.cos(w), al = Math.sin(w) / 1.414, a0 = 1 + al, b1 = (high ? -(1 + c) : 1 - c) / a0, b0 = Math.abs(b1) / 2, a1 = -2 * c / a0, a2 = (1 - al) / a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < o.length; i++) { const x = o[i], y = b0 * x + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; o[i] = y; } };
  run(lo, true); run(lo, true); run(hi, false); run(hi, false); return o;
}
const echo = (d, sr, taps) => { const o = new Float32Array(d.length + Math.round(sr * .6)); o.set(d); for (const [t, g] of taps) { const k = Math.round(t * sr); for (let i = 0; i < d.length; i++) o[i + k] += d[i] * g; } return o; };
const drive = (d, k) => { const g = k / (rmsOf(d) * 4 || 1); return d.map(x => Math.tanh(x * g)); };
// cómo llega cada voz: altavoz de estación, teléfono, radio, sala grande o en persona
function voiceFx(d, sr, t, who) {
  if (t.place === 'telefono') return drive(band(d, sr, 320, 3300), 1.6);
  if (who === 'Megafonía' || who === 'Alcalde') return echo(drive(band(d, sr, 330, 4200), 1.3), sr, [[.083, .3], [.171, .2], [.29, .1]]);
  if (who === 'Locutora') return drive(band(d, sr, 220, 5200), 1);
  if (t.place === 'sala') return echo(d, sr, [[.037, .25], [.079, .2], [.131, .14], [.21, .08]]);
  return echo(d, sr, [[.019, .12], [.043, .07]]);
}
const chime = (sr, notes) => { const o = new Float32Array(Math.round(sr * 1.9)); for (const [f, at] of notes) { const a = Math.round(at * sr); for (let i = 0; a + i < o.length; i++) { const s = i / sr; o[a + i] += .1 * Math.sin(2 * Math.PI * f * s) * Math.exp(-s / .35) * Math.min(1, s * 200); } } return o; };
const CHIMES = { pa: [[659, 0], [523, .4], [587, .8]], tel: [[960, 0], [960, .12], [960, .24]] };
async function sceneAudio(t) {
  const key = `${t.id}|${S.opts.ruido ?? 1}`; if (MIX && MIX.key === key) return MIX.blob;
  const vs = await Promise.all(t.ls.map(async l => { const v = voiceOf(l.jp, l.vo); if (!v) throw new Error('sin voz'); const p = await getPack(v[0]), b = await decode(p.slice(v[1], v[1] + v[2])); return { d: b.getChannelData(0), sr: b.sampleRate }; }));
  const sr = vs[0].sr, amb = await ambience(t.place).catch(() => null), one = t.ls.length === 1, pa = t.ls[0].who === 'Megafonía', ch = pa ? chime(sr, CHIMES.pa) : t.place === 'telefono' && !one ? chime(sr, CHIMES.tel) : null;
  let at = Math.round(sr * (one ? .5 : 1.3)); const parts = []; if (ch) { parts.push([ch, at, 1]); at += Math.round(sr * (pa ? 1.7 : .8)); }
  vs.forEach((v, i) => { const w = voiceFx(v.d, sr, t, t.ls[i].who); parts.push([w, at, .13 / rmsOf(w)]); const next = t.ls[i + 1]; at += v.d.length + Math.round(sr * (!next ? 0 : /^…/.test(next.jp) ? .8 : next.who === t.ls[i].who ? .35 : .16)); });
  const o = new Float32Array(at + Math.round(sr * (one ? .5 : 1.2))); for (const [d, a, g] of parts) for (let i = 0; i < d.length && a + i < o.length; i++) o[a + i] += d[i] * g;
  if (amb) {
    const g = .13 * 10 ** (-snrOf(t.lvl) / 20) / rmsOf(amb.d), k0 = Math.round(AMB_OFF * amb.sr), L = Math.round(AMB_LEN * amb.sr), st = Math.floor((one ? Math.random() : 0) * L), fi = sr * .5, fo = sr * .8;
    for (let i = 0; i < o.length; i++) o[i] += (amb.d[k0 + (st + i) % L] || 0) * g * Math.min(1, i / fi, (o.length - i) / fo);
  }
  MIX = { key, blob: toWav(o, sr) }; return MIX.blob;
}
// Suena tal como se oiría allí. Si algo falla (sin conexión, sin Web Audio), al menos se oyen las voces
async function playReal(t) {
  const n = ++sayN; VOX.pause(); try { speechSynthesis.cancel(); } catch (e) { }
  try {
    const b = await sceneAudio(t); if (n !== sayN) return;
    if (voxURL) URL.revokeObjectURL(voxURL); VOX.src = voxURL = URL.createObjectURL(b); VOX.defaultPlaybackRate = VOX.playbackRate = 1; await VOX.play();
  } catch (e) { if (n === sayN && e.name !== 'AbortError') await playText({ ls: t.ls.map(l => ({ jp: l.jp, who: l.vo })) }); }
}
async function playSlow(t) { G.vrate = .78; try { await playText({ ls: t.ls.map(l => ({ jp: l.jp, who: l.vo })) }); } finally { G.vrate = 0; } }
const realBtns = `<button class="spk" data-real="1">🔊 Otra vez</button> <button class="spk" data-real="2">🐢 Despacio, sin ruido</button>`;
let realNow = null;                                      // { t, slow }: lo que suena con los botones
function hearReal(k) { if (!realNow) return; if (k === 2) { realNow.slow = true; playSlow(realNow.t); } else playReal(realNow.t); }
document.addEventListener('click', e => { const b = e.target.closest('[data-real]'); if (b) { e.stopPropagation(); hearReal(+b.dataset.real); } }, true);

// ---------- 2. Escenas ----------
const oidoOf = L => OIDO.filter(t => t.lvl === L), oidoOk = t => ((S.oido || {})[t.id] || 0) >= t.qs.length;
const oidoMark = t => { const n = (S.oido || {})[t.id]; return n === undefined ? LUGAR[t.place][0] : n >= 3 ? '🏅' : n >= 2 ? '✅' : '📝'; };
const cutHTML = l => l.cut.map(([a, b]) => `<div class="cnote">✂️ ${jpHTML(a)} <span class="small">=</span> ${jpHTML(b)}</div>`).join('');
const realQ = (o, t) => finalizeQ({ ...o, play: t, body: `<div class="lhear real"><span>${LUGAR[t.place][0]}</span><div>${realBtns}</div></div>`, side: k => hearReal(k === 'left' ? 1 : 2) });
function oidoPanel(t, title) {
  return new Promise(res => {
    const el = overlay('panel lread', `<h2>${title}</h2><div class="small">${LUGAR[t.place][0]} ${esc(t.es)}. Ahora que sabes lo que dicen, <b>escúchalo otra vez con ruido</b>: notarás la diferencia.</div><div class="rbtn">${realBtns}</div>
      ${t.ls.map(l => `<div class="lt"><span class="lwho">${esc(l.who)}</span><div class="ljp">${jpHTML(l.jp)} ${spkBtn(l.jp, l.vo)}</div><div class="exe">${esc(l.es)}</div>${cutHTML(l)}</div>`).join('')}<div class="lgo"><button class="btn">Terminar</button></div>`);
    const m = { key(k) { if (k === 'up' || k === 'down') { el.scrollTop += k === 'up' ? -70 : 70; return; } if (k === 'left' || k === 'right') return hearReal(k === 'left' ? 1 : 2); popModal(m); el.remove(); hush(); sfx('sel'); res(); } };
    el.querySelector('.btn').addEventListener('click', () => m.key('a')); pushModal(m);
  });
}
const doOido = t => withMusic('silencio', async () => {
  await say(`${LUGAR[t.place][0]} <b>${esc(t.es)}</b><br>${esc(t.sit)}<br><span class="small">Suena a velocidad natural y con ruido. No hace falta entenderlo todo: quédate con lo que necesitas.</span>`);
  realNow = { t, slow: false }; let hits = 0;
  try {
    for (let i = 0; i < t.qs.length; i++) {
      const { q, o, why } = t.qs[i], x = realQ({ prompt: esc(q), opts: o.map(esc), explain: `${esc(o[0])}<br>${jpHTML(esc(why))}` }, t); if (i) x.play = null;
      if ((await askQuestion(x, { feedback: true, full: true, header: `<div class="prog">🏙️ ${LEVELS[t.lvl].tag} · ${LUGAR[t.place][1]} · pregunta ${i + 1} de ${t.qs.length}</div>` })).ok) hits++;
    }
    const n = hits === t.qs.length && !realNow.slow ? 3 : hits, old = (S.oido = S.oido || {})[t.id] || 0;
    if (hits > old) S.xp += 10 * (hits - old); S.oido[t.id] = Math.max(old, n); planNote('E'); save();
    await oidoPanel(t, n === 3 ? '🏅 ¡Entendido a velocidad real!' : hits === t.qs.length ? '✅ ¡Superado!' : `📝 Casi: ${hits} de ${t.qs.length}`);
  } finally { realNow = null; hush(); }
  checkRank(); return hits;
});

// ---------- 3. Formas cortas ----------
const cortasNow = () => CORTAS.filter(g => g.lvl <= Math.max(1, S.level));
function cortaQ(g, x) {
  const places = ['calle', 'cafe', 'casa', 'oficina', 'parque', 'tren'], t = { id: `${x.jp}|${Math.random()}`, lvl: Math.max(1, S.level), place: places[Math.floor(Math.random() * places.length)], ls: [{ jp: x.jp, who: x.who, vo: '~' + x.who }] };
  realNow = { t, slow: false }; const c = S.corta = S.corta || {}, k = spoken(x.jp); c[k] = (c[k] || 0) + 1;
  const mean = c[k] % 2 === 0, other = mean ? shuffle(cortasNow().filter(y => y !== g).flatMap(y => y.l.map(z => z.es))).slice(0, 3) : [];
  return realQ({ prompt: mean ? '¿Qué ha dicho?' : '¿Cuál es la forma completa de lo que has oído?', opts: mean ? [x.es, ...other].map(esc) : x.o.map(jpHTML), explain: `${jpHTML(x.jp)} ${spkBtn(x.jp, '~' + x.who)}<br>= ${jpHTML(x.o[0])} ${spkBtn(x.o[0], '~' + x.who)}<br>${esc(x.es)}<div class="small">${jpHTML(g.k)} = ${jpHTML(g.full)}</div>` }, t);
}
const cortaSet = () => withMusic('silencio', async () => {
  const c = S.corta || {}, n = x => c[spoken(x.x.jp)] || 0, all = shuffle(cortasNow().flatMap(g => g.l.map(x => ({ g, x })))).sort((a, b) => n(a) - n(b) || b.g.lvl - a.g.lvl).slice(0, 8);
  try { await runSet('Formas cortas', shuffle(all).map(({ g, x }) => ({ id: 'corta', q: () => cortaQ(g, x) }))); } finally { realNow = null; hush(); }
});
const cortasHTML = () => `<h2>✂️ Cómo se acorta al hablar</h2><div class="small">Los libros enseñan la forma completa; en la calle oirás casi siempre la corta. Con desconocidos o en el trabajo, usa tú la completa.</div>${cortasNow().map(g => `<div class="lt"><div class="ljp"><b>${jpHTML(g.k)}</b> <span class="small">= ${jpHTML(g.full)}</span></div><div class="exe">${esc(g.es)}</div>${g.l.map(x => `<div class="cnote">${jpHTML(x.jp)} ${spkBtn(x.jp, '~' + x.who)}<br><span class="small">${esc(x.es)}</span></div>`).join('')}</div>`).join('')}<button class="close">✖</button>`;

// ---------- 4. Menú ----------
async function realMenu() {
  if (S.level < 1) return say({ who: 'Sakura', es: 'La <b>escucha real</b> se abre al llegar a <b>N5</b>. Primero, las sílabas.' });
  for (let L = Math.min(5, S.level), i = 0;;) {
    const l = oidoOf(L), p = drillPct('corta'), more = S.level > 1 ? 1 : 0;
    const c = await choose([`🏙️ Escenas de ${LEVELS[L].tag} (${l.filter(oidoOk).length}/${l.length})<small>Konbini, andenes, tabernas… a velocidad natural y con ruido</small>`, `✂️ Formas cortas${p === null ? '' : ` · ${p}%`}<small>食べちゃった, してる, 行かなきゃ… ocho frases al oído</small>`, '📘 Lista de formas cortas', `🔈 Ruido: ${RUIDOS[S.opts.ruido ?? 1]}`, ...(more ? ['Cambiar de nivel'] : []), 'Volver'], { cls: 'menu texts', start: i });
    if (c >= 0) i = c;
    if (c === 0) {
      for (let j = Math.max(0, l.findIndex(t => !oidoOk(t)));;) { j = await choose([...l.map(t => `${oidoMark(t)} ${esc(t.es)}<small>${LUGAR[t.place][1]}</small>`), 'Volver'], { cls: 'menu texts', start: j }); if (!l[j]) break; await doOido(l[j]); }
    } else if (c === 1) await cortaSet(); else if (c === 2) await showOverlay('panel lread rule', cortasHTML());
    else if (c === 3) { S.opts.ruido = ((S.opts.ruido ?? 1) + 1) % 3; save(); }
    else if (more && c === 4) { const ls = [1, 2, 3, 4, 5].slice(0, Math.min(5, S.level)), k = await choose(ls.map(n => LEVELS[n].tag), { cls: 'menu', start: L - 1 }); if (k >= 0) { L = ls[k]; i = 0; } }
    else return;
  }
}
