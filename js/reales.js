'use strict';
// ============================================================
//  LEER COSAS REALES: dibuja los papeles de js/papeles.js y pregunta qué harías con ellos
//  Con textos de verdad nadie pone las lecturas encima: el botón あ las enseña y las quita.
// ============================================================
const PICON = { carta: '🍽️', cartel: '🪧', chat: '📱', recibo: '🧾', billete: '🎫', tabla: '📅', etiqueta: '🏷️', folleto: '🎟️', nota: '📝', papel: '📄', formulario: '🖊️', aviso: '📢', anuncio: '📣', web: '💻', cupon: '✂️', correo: '✉️' };
const papelesOf = L => PAPELES.filter(t => t.lvl === L), papelHits = t => (S.papeles || {})[t.id], papelOk = t => papelHits(t) >= t.qs.length;
const papelMark = t => papelOk(t) ? '✅' : papelHits(t) !== undefined ? '☑️' : PICON[t.fmt];
const ruby = t => esc(t).replace(RUBY_RE, '<ruby>$1<rt>$2</rt></ruby>');
// tr: con la traducción debajo de cada línea
function papelHTML(t, tr) {
  const out = [], es = l => tr ? `<div class="pes">${esc(l.es)}</div>` : ''; let table = null;
  for (const l of t.ls) {
    if (l.k === '|') {
      const cells = l.jp.split(' | ').map(ruby), tag = table ? 'td' : 'th'; if (!table) out.push(table = { rows: [] });
      table.rows.push(`<tr>${cells.map(c => `<${tag}>${c}</${tag}>`).join('')}</tr>${tr ? `<tr class="pes"><td colspan="${cells.length}">${esc(l.es)}</td></tr>` : ''}`); continue;
    }
    table = null;
    if (l.k === '$' || l.k === '_') { const [a, b] = l.jp.split(' | '); out.push(`<div class="${l.k === '$' ? 'pr' : 'pf'}"><span>${ruby(a)}</span><span>${ruby(b || '')}</span></div>${es(l)}`); }
    else if (l.k === '>') { const i = l.jp.indexOf(': '); out.push(`<div class="pc"><small>${ruby(l.jp.slice(0, i))}</small><div>${ruby(l.jp.slice(i + 2))}${es(l)}</div></div>`); }
    else if (l.k === '<') out.push(`<div class="pc yo"><div>${ruby(l.jp)}${es(l)}</div></div>`);
    else out.push(`<div class="${{ '=': 'pt', '-': 'pl', '.': 'ps', '!': 'pw' }[l.k]}">${ruby(l.jp)}${es(l)}</div>`);
  }
  return `<div class="papel f-${t.fmt}">${out.map(x => typeof x === 'string' ? x : `<table>${x.rows.join('')}</table>`).join('')}</div>`;
}
const papelWords = t => t.words.map(w => `<div class="tword"><span class="ljp">${jpHTML(w.jp)}</span> <span class="exe">${esc(w.es)}</span></div>`).join('');
let papelNow = null;   // { t, furi, words }: qué ayudas están puestas
const papelBody = () => `<div class="${papelNow.look ? '' : 'lect '}plect ${papelNow.furi ? '' : 'nofuri'}"><div class="pbar2"><button class="pbtn ${papelNow.furi ? 'on' : ''}" data-ph="furi">あ Lecturas</button><button class="pbtn ${papelNow.words ? 'on' : ''}" data-ph="words">💡 Tres palabras</button></div><div class="psit">${esc(papelNow.t.sit)}</div>${papelNow.words ? `<div class="cmod">${papelWords(papelNow.t)}</div>` : ''}${papelHTML(papelNow.t)}</div>`;
function papelHelp(k) {
  if (!papelNow) return; papelNow[k] = !papelNow[k]; sfx('sel');
  const at = papelNow.look ? '#layer .plect' : '#quiz .plect', el = $(at); if (!el) return; const y = el.scrollTop; el.outerHTML = papelBody(); if (!papelNow.look) $(at).scrollTop = k === 'words' && papelNow.words ? 0 : y;
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-ph]'); if (b) { e.stopPropagation(); papelHelp(b.dataset.ph); } }, true);
function papelQ(t, i) {
  const { q, o, why } = t.qs[i], x = finalizeQ({ prompt: esc(q), opts: o.map(esc), explain: `${esc(o[0])}<br>${jpHTML(esc(why))}` });
  Object.defineProperty(x, 'body', { get: papelBody });                                   // así una ayuda abierta sigue abierta al moverse por las opciones
  x.help = () => papelHelp(papelNow.furi && !papelNow.words ? 'words' : 'furi');         // botón B, para quien juega sin tocar la pantalla
  return x;
}
const papelPanel = (t, head) => showOverlay('panel lread', `<h2>${PICON[t.fmt]} ${jpHTML(t.jp)}</h2>${head ? `<div class="pcard">${head}</div>` : ''}${papelHTML(t, true)}<h3>Palabras para la próxima vez</h3><div class="cmod">${papelWords(t)}</div><button class="close">✖</button>`);
async function doPapel(t) {
  papelNow = { t, furi: t.lvl <= 2 || S.level < t.lvl, words: false, look: true }; let hits = 0;
  try {
    await showOverlay('panel lread', `<h2>${PICON[t.fmt]} ${esc(t.es)}</h2>${papelBody()}<div class="hbtn"><button class="btn">✔ Ir a las preguntas</button></div>`); papelNow.look = false;   // primero, el papel entero y con calma
    for (let i = 0; i < t.qs.length; i++) if ((await askQuestion(papelQ(t, i), { feedback: true, full: true, header: `<div class="prog">${PICON[t.fmt]} ${LEVELS[t.lvl].tag} · pregunta ${i + 1} de ${t.qs.length}</div>` })).ok) hits++;
  } finally { papelNow = null; }
  const h = S.papeles = S.papeles || {}, old = h[t.id] || 0; if (hits > old) S.xp += 8 * (hits - old); h[t.id] = Math.max(old, hits); planNote('L'); save();
  await papelPanel(t, hits === t.qs.length ? '✅ ¡Te apañarías perfectamente!' : `📝 ${hits} de ${t.qs.length}. Mira la traducción y vuelve a probar otro día.`);
  checkRank(); return hits;
}
async function papelMenu() {
  if (S.level < 1) return say({ who: 'Sakura', es: '<b>Leer cosas reales</b> se abre en <b>N5</b>. Primero, las sílabas: ya falta menos.' });
  if (!S.flags.papeles) { S.flags.papeles = true; save(); await say([{ who: 'Sakura', es: 'Aquí hay cartas, carteles, recibos, formularios… como los que verías en Japón.' }, { who: 'Sakura', es: 'No hace falta entenderlo todo. Lo importante es <b>saber qué hacer</b>. Con <b>あ Lecturas</b> pones o quitas el hiragana de los kanji.' }]); }
  for (let L = Math.min(5, S.level), i = Math.max(0, papelesOf(L).findIndex(t => !papelOk(t)));;) {
    const l = papelesOf(L), more = S.level > 1 ? 1 : 0;
    const c = await choose([...l.map(t => `${papelMark(t)} ${jpHTML(t.jp)}<small>${esc(t.es)}</small>`), ...(more ? ['Cambiar de nivel'] : []), 'Volver'], { cls: 'menu texts', start: i, prompt: { es: `🪧 <b>Leer cosas reales · ${LEVELS[L].tag}</b><br>${l.filter(papelOk).length} de ${l.length}` } });
    if (l[c]) {
      i = c; const t = l[c];
      if (papelOk(t)) { const r = await choose(['Leerlo otra vez', 'Ver con traducción', 'Volver'], { cls: 'menu' }); if (r === 0) await doPapel(t); else if (r === 1) await papelPanel(t); } else await doPapel(t);
    } else if (more && c === l.length) { const k = await choose(Array.from({ length: Math.min(5, S.level) }, (_, j) => LEVELS[j + 1].tag), { cls: 'menu', start: L - 1 }); if (k >= 0) { L = k + 1; i = 0; } }
    else return;
  }
}
