'use strict';
// ============================================================
//  REPASO A LARGO PLAZO: cuándo vuelve cada palabra, qué hacer con las que
//  se atascan y respuestas escritas con teclado kana (o romaji, con teclado físico)
// ============================================================

// ---------- 1. Cuándo vuelve ----------
// S.known[id]: m estrellas · due cuándo toca · iv días del último intervalo · ef cuánto crece (2,5 si falta)
//              re recién fallada · lp veces que se ha olvidado · cf con qué se confundió
const IV_MAX = 365, EF0 = 2.5, IV_OLD = [0, 0, 1, 3, 7, 21];      // IV_OLD: intervalo que correspondía a cada estrella hasta la v65
const round1 = x => Math.round(x * 10) / 10;
// Los repasos de un día o más caen a las 4 de la madrugada: lo de hoy está listo mañana a cualquier hora
function dueIn(days, now = Date.now()) {
  const d = new Date(now - 4 * 36e5); d.setHours(4, 0, 0, 0); d.setDate(d.getDate() + Math.max(1, Math.round(days)));
  if (d - now < 8 * 36e5) d.setDate(d.getDate() + 1); return +d;
}
// m0: estrellas antes de responder; k.m ya está subida
function planNext(k, m0, now = Date.now()) {
  const brought = m0 === 3 && k.iv === undefined && k.ok <= 1 && !k.ko;   // se dio por sabida al empezar: si se acierta, tarda en volver
  if (k.re) { delete k.re; if (k.m < 2) return now + 10 * MIN; k.iv = Math.max(1, round1((k.iv || 1) / (k.ef || EF0))); return dueIn(1, now); }   // mañana, y si aguanta, al intervalo recortado
  if (k.m < 2) return now + 10 * MIN;
  const iv = k.iv === undefined ? (brought ? 30 : IV_OLD[m0]) : k.iv, late = k.due ? Math.max(0, (now - k.due) / DAY) : 0;
  k.iv = iv < 1 ? 1 : Math.min(IV_MAX, round1((iv + Math.min(late, iv) / 2) * (k.ef || EF0)));   // si se recuerda aun llegando tarde, cuenta a favor
  if (k.ef && (k.ef = round2(k.ef + .02)) >= EF0) delete k.ef;
  if (k.lp && k.iv >= 14 && !--k.lp) delete k.lp;
  return dueIn(k.iv > 3 ? k.iv * (.94 + Math.random() * .12) : k.iv, now);
}
const round2 = x => Math.round(x * 100) / 100;
// soft: fallar al escribirla no quita estrella (reconocerla ya se sabe), solo la acerca
function planFail(k, m0, soft, ready, now = Date.now()) {
  const again = k.re, iv = k.iv === undefined ? IV_OLD[m0] : k.iv;
  if (!again) {                                        // varios fallos seguidos del mismo día cuentan una vez
    if (iv >= 1) k.iv = Math.max(1, Math.min(soft ? 60 : 21, round1(iv * (soft ? .5 : .3))));
    k.ef = Math.max(1.4, round2((k.ef || EF0) - (soft ? .1 : .2)));
    if (!soft && (m0 >= 2 || k.ko >= 4)) k.lp = Math.min(9, (k.lp || 0) + 1);
  }
  k.re = 1; return soft && !ready ? Math.min(k.due || 0, dueIn(1, now)) : 0;
}
// Tanda: las más flojas y unas cuantas de ★★★ o más, las más atrasadas para lo que duraba su intervalo (si no, lo ya sabido no tocaría nunca)
function dueBatch(n, weak) {
  const l = shuffle(dueList()).sort((a, b) => mastery(a.id) - mastery(b.id) || (S.known[a.id].due || 0) - (S.known[b.id].due || 0)), now = Date.now(), late = e => { const k = S.known[e.id]; return (now - (k.due || now)) / (k.iv || IV_OLD[k.m] || 1); };
  return l.length <= n ? l : l.slice(0, weak).concat(l.slice(weak).sort((a, b) => (mastery(b.id) >= 3) - (mastery(a.id) >= 3) || late(b) - late(a)).slice(0, n - weak));
}
const nextText = k => { if (!k.due || k.due <= Date.now()) return 'Toca repasarla ya'; const d = (k.due - Date.now()) / DAY; return `Vuelve ${d < .5 ? 'dentro de un rato' : d < 1.5 ? 'mañana' : d < 45 ? `en ${Math.round(d)} días` : `en unos ${Math.round(d / 30)} meses`}`; };

// ---------- 2. Las que se atascan ----------
const STUCK = 3, isStuck = id => ((S.known[id] || {}).lp || 0) >= STUCK;
const stuckList = () => knownList(e => isStuck(e.id)).sort((a, b) => S.known[b.id].lp - S.known[a.id].lp);
const nameOf = e => (e.cat === 'grammar' ? jpHTML(e.title) : e.cat === 'word' ? wordHTML(e) : e.jp || e.kana);
const inText = e => (e.jp !== e.kana ? `{${e.jp}|${e.kana}}` : null);
// otra frase donde sale la palabra, tomada del ejemplo de otra entrada de nivel parecido
function otherEx(e) {
  if (e.cat !== 'word') return null; const t = inText(e) || (e.jp.length >= 4 ? e.jp : null); if (!t) return null;
  const l = sentences.filter(o => o.id !== e.id && o.ex !== e.ex && o.lvl <= Math.max(e.lvl, lvl()) && o.ex.includes(t)); return l.length ? l.sort((a, b) => a.ex.length - b.ex.length)[0] : null;
}
function stuckCard(e) {
  const k = S.known[e.id], c = k.cf && ENTRY[k.cf], o = otherEx(e), ks = e.cat === 'word' ? [...new Set(e.jp)].map(x => KANJI.find(y => y.jp === x)).filter(Boolean) : [];
  return showOverlay('panel lread stuck', `<h2>🪢 Se te resiste</h2><div class="ddet">${entryDetailHTML(e)}</div>`
    + (ks.length > 1 || (ks.length && e.jp.length > 1) ? `<h3>Por dentro</h3><div class="skan">${ks.map(x => `<span><b>${x.jp}</b> ${esc(x.es.split(/[,;]/)[0])}</span>`).join('')}</div>` : '')
    + (c && c.id !== e.id ? `<h3>No es lo mismo</h3><table class="rt"><tr><td><b>${nameOf(e)}</b>${e.kana && e.kana !== e.jp ? `<br>${e.kana}` : ''}</td><td><b>${nameOf(c)}</b>${c.kana && c.kana !== c.jp ? `<br>${c.kana}` : ''}</td></tr><tr><td>${esc(e.es)}</td><td>${esc(c.es)}</td></tr></table><div class="small">Es con la que la confundiste la última vez.</div>` : '')
    + (o ? `<h3>En otra frase</h3><div class="lt"><div class="ljp">${jpHTML(o.ex)} ${spkBtn(o.ex)}</div><div class="exe">${esc(o.exEs)}</div></div>` : '')
    + '<div class="small">Truco: busca una imagen o una frase tuya que te la recuerde, y dila en voz alta.</div><button class="close">✖</button>');
}
// elegirla justo frente a la que se confunde
function versusQ(e) {
  const c = ENTRY[(S.known[e.id] || {}).cf]; if (e.cat !== 'word' || !c || c.cat !== 'word' || near(e, c)) return null;
  const src = [e, c, ...distractors(e, 6, o => o.kana).filter(o => o.id !== c.id).slice(0, 2)];
  return finalizeQ({ prompt: `¿Cuál es «<b>${esc(e.es)}</b>»?`, big: '', src, opts: src.map(o => wordHTML(o)), entry: e, speakAfter: sayOf(e), explain: `${wordHTML(e)} = ${esc(e.es)} · ${wordHTML(c)} = ${esc(c.es)}` });
}
function otherExQ(e) { const o = otherEx(e); return o && sentenceQ(o, false); }
// acertarla afloja el atasco, como mucho una vez al día
function suelta(id) { const k = S.known[id]; if (k.lp && k.sd !== dayKey()) { k.sd = dayKey(); if (!--k.lp) { delete k.lp; delete k.sd; } } }
async function stuckSet() {
  const l = stuckList().slice(0, 5); if (!l.length) return say({ who: 'Sakura', es: 'Ahora mismo no se te resiste nada. Aquí aparecerá lo que olvides varias veces.' });
  for (const e of l) await stuckCard(e);
  const bad = new Set(), run = await runSet('Las que se resisten', [...shuffle(l).map(e => ({ e, q: () => versusQ(e) || makeQuestion(e) })), ...shuffle(l).map(e => ({ e, q: () => { const q = otherExQ(e); if (q) q.entry = e; return q || makeQuestion(e); } }))], false, bad);
  for (const e of l) if (!bad.has(e.id)) suelta(e.id);
  save(); const left = stuckList().length; await say({ who: 'Sakura', es: `${run.hit} de ${run.total}. ${left ? `Quedan <b>${left}</b> por soltar: vuelve mañana, que un día por medio ayuda.` : '¡Ya no se te resiste ninguna!'}` });
}

// ---------- 3. Escribir ----------
// 0: según el nivel (desde N4 aparece también en el repaso) · 1: siempre · 2: nunca. En Practicar está para todos.
const WMODES = ['según tu nivel', 'sí', 'no'], writeOn = () => (S.opts.write === 1 || (!S.opts.write && S.level >= 2));
const canWrite = e => e.cat === 'word' && /^[ぁ-んァ-ヶー]+$/.test(e.kana) && e.kana.length >= 2 && e.kana.length <= 10;
const isKata = t => /^[ァ-ヶー]+$/.test(t), kataOf = t => t.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
const VOW = 'あいうえお', vowelOf = c => { const r = (KR[c] || SMALL[c] || '').slice(-1), i = 'aiueo'.indexOf(r); return i < 0 ? '' : VOW[i]; };
// forma con la que se compara: hiragana y ー convertida en la vocal que alarga
function normKana(t) { let o = ''; for (const c of [...t].map(toHira)) o += c === 'ー' ? vowelOf(o.slice(-1)) : c; return o; }
const noLong = t => { let o = ''; for (const c of t) { const v = vowelOf(o.slice(-1)); if (v && (c === v || (c === 'う' && v === 'お') || (c === 'い' && v === 'え'))) continue; o += c; } return o; };
const noMark = t => t.normalize('NFD').replace(/[\u3099\u309a]/g, '');
const dist1 = (a, b) => { if (Math.abs(a.length - b.length) > 1 || Math.max(a.length, b.length) < 3) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; const A = a.slice(i), B = b.slice(i); return A.slice(1) === B.slice(1) || A === B.slice(1) || A.slice(1) === B; };
const sameZu = t => t.replace(/づ/g, 'ず').replace(/ぢ/g, 'じ'), nSplit = t => t.replace(/ん?に([ゃゅょ])/g, (_, c) => 'ん' + swapSmall(c)).replace(/ん?([なにぬねの])/g, (_, c) => 'ん' + vowelOf(c));
function closeMsg(a, b) {
  if (noLong(a) === noLong(b)) return 'Casi: fíjate en las <b>vocales largas</b>.';
  if (a.replace(/っ/g, '') === b.replace(/っ/g, '')) return 'Casi: fíjate en la <b>っ pequeña</b>.';
  if (sameZu(a) === sameZu(b)) return `Suena igual, pero aquí se escribe con <b>${/づ/.test(b) ? 'づ' : /ぢ/.test(b) ? 'ぢ' : /ず/.test(b) ? 'ず' : 'じ'}</b>.`;
  if (nSplit(a) === nSplit(b)) return 'Casi: ahí va una <b>ん</b> suelta (con teclado, <b>n\'</b>).';
  if (noMark(a) === noMark(b)) return 'Casi: fíjate en las marcas <b>゛ ゜</b>.';
  return dist1(a, b) ? 'Casi: hay <b>una sílaba</b> que no es.' : '';
}
// romaji → kana según se teclea; lo que aún no forma sílaba se devuelve en rest
let RK = null; const romaTable = () => {
  const t = {}, put = (r, k) => { if (!(r in t)) t[r] = k; };
  for (const k in KR) if (!'ぁぃぅぇぉぢづを'.includes(k)) put(KR[k], k); for (const k in FOREIGN) put(FOREIGN[k], k);
  for (const k in KR) if (/i$/.test(KR[k]) && !'いぃぢ'.includes(k)) for (const s in SMALL) { const r = KR[k]; put(/^(sh|ch|j)i$/.test(r) ? r.slice(0, -1) + SMALL[s].slice(1) : r.slice(0, -1) + SMALL[s], k + s); }
  Object.entries({ wo: 'を', di: 'ぢ', du: 'づ', si: 'し', ti: 'ち', tu: 'つ', hu: 'ふ', zi: 'じ', '-': 'ー', xtu: 'っ', xtsu: 'っ', ltu: 'っ', xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', thi: 'てぃ', dhi: 'でぃ' }).forEach(([r, k]) => { t[r] = k; });
  for (const v of 'auo') { t['sy' + v] = t['sh' + v]; t['ty' + v] = t['ch' + v]; t['zy' + v] = t['jy' + v] = t['j' + v]; }
  delete t.n; return t;
};
function typeKana(buf) {
  RK = RK || romaTable(); let out = '';
  for (;;) {
    if (!buf) break; let hit = 0;
    if (buf[0] === 'n') {
      if (buf[1] === "'") { out += 'ん'; buf = buf.slice(2); continue; }
      if (buf[1] === 'n') { if (buf.length < 3) break; out += 'ん'; buf = buf.slice(/[aiueoyn]/.test(buf[2]) ? 1 : 2); continue; }
      if (buf[1] && !/[aiueoy]/.test(buf[1])) { out += 'ん'; buf = buf.slice(1); continue; }
    } else if (buf[1] && /[a-z]/.test(buf[0]) && !/[aiueo]/.test(buf[0]) && (buf[0] === buf[1] || buf.startsWith('tc'))) { out += 'っ'; buf = buf.slice(1); continue; }
    for (let n = Math.min(4, buf.length); n; n--) if (RK[buf.slice(0, n)]) { out += RK[buf.slice(0, n)]; buf = buf.slice(n); hit = 1; break; }
    if (hit) continue;
    if (buf.length > 3 || !Object.keys(RK).some(r => r.startsWith(buf)) && !/^n/.test(buf)) { buf = buf.slice(1); continue; }   // no lleva a ninguna sílaba
    break;
  }
  return { out, rest: buf };
}
const endKana = (txt, rest) => txt + (/^nn?$/.test(rest) ? 'ん' : '');

const KEYS = ['あかさたなはまやらわ', 'いきしちにひみ゛りを', 'うくすつぬふむゆるん', 'えけせてねへめ゜れー', 'おこそとのほもよろ小'].map(r => [...r]);
const SMALLS = 'あぁいぃうぅえぇおぉつっやゃゆゅよょ';
const swapSmall = c => { const i = SMALLS.indexOf(c); return i < 0 ? c : SMALLS[i ^ 1]; };
const mark = (c, m) => { const base = noMark(c), v = (base + m).normalize('NFC'); return v.length !== 1 ? c : v === c ? base : v; };
// q: { write, prompt, big, ans: [kana…], entry?, explain, speak?, auto?, speakAfter }
function askWrite(q, o = {}) {
  return new Promise(res => {
    const el = $('#quiz'), kata = isKata(q.ans[0]), show = t => (kata ? kataOf(t) : t), goals = q.ans.flatMap(a => { const n = normKana(a), t = n.replace(/てぃ/g, 'ち').replace(/でぃ/g, 'ぢ'); return t === n ? [n] : [n, t, t.replace(/ぢ/g, 'じ')]; }), ACT = ['⌫', '💡 Pista', 'No lo sé', '✔'];
    el.className = 'box build write'; let txt = '', rest = '', r = 0, c = 0, nav = false, tries = 0, hint = 0, msg = '', done = false;
    const cell = (t, y, x) => `<button class="wk ${nav && y === r && x === c ? 'sel' : ''} ${'゛゜'.includes(t) ? 'fn dk' : t === '小' ? 'fn' : ''}" data-k="${y},${x}">${show(t)}</button>`;
    const render = () => {
      const old = el.querySelector('.wtop'), top = old ? old.scrollTop : 0;
      el.innerHTML = `<div class="wtop">${o.header || ''}<div class="qp">${q.prompt}</div><div class="bline">${q.speak ? spkBtn(q.speak) : ''}${q.big ? `<span class="qb">${q.big}</span>` : ''}</div></div>
        <div class="slot wslot">${txt || rest ? `<span>${show(txt)}</span><i>${esc(rest)}</i>` : `<span class="ph">${done ? '—' : TOUCH ? 'Toca las sílabas' : 'Teclea en romaji o elige las sílabas'}</span>`}<b class="cur"></b></div><div class="wmsg">${msg || (hint ? `Empieza por <b>${show(q.ans[0].slice(0, hint))}</b>` : '')}</div>
        <div class="wgrid">${KEYS.map((l, y) => l.map((t, x) => cell(t, y, x)).join('')).join('')}</div><div class="bgo">${ACT.map((t, x) => `<button class="btn ${nav && r === 5 && x === c ? 'sel' : ''}" data-k="5,${x}">${t}</button>`).join('')}</div>`; if (top) el.querySelector('.wtop').scrollTop = top;
    };
    const max = Math.max(...q.ans.map(a => a.length)) + 4;
    const put = t => {
      if (rest) { txt = endKana(txt, rest); rest = ''; } msg = '';
      const z = txt.slice(-1); if (t === '小') txt = txt.slice(0, -1) + swapSmall(z); else if (t === '゛' || t === '゜') { if (z) txt = txt.slice(0, -1) + mark(z, t === '゛' ? '\u3099' : '\u309a'); } else if (txt.length < max) txt += t;
      sfx('sel'); render();
    };
    const del = () => { msg = ''; if (rest) rest = rest.slice(0, -1); else txt = txt.slice(0, -1); render(); };
    const letter = ch => { if (txt.length >= max) return; nav = false; msg = ''; const t = typeKana(rest + ch); txt += t.out; rest = t.rest; render(); };
    const act = (y, x) => { if (y < 5) return put(KEYS[y][x]); if (x === 0) { sfx('sel'); del(); } else if (x === 1) { hint = Math.min(hint + 1, Math.max(1, q.ans[0].length - 1)); msg = ''; sfx('sel'); render(); } else if (x === 2) finish(false); else check(); };
    function check() {
      const got = normKana(endKana(txt, rest)); if (!got) return;
      if (goals.includes(got)) return finish(true);
      const w = q.entry && q.es && VOCAB.find(v => v.id !== q.entry.id && normKana(v.kana) === got);      // otra palabra que también vale, o la que se confunde
      if (w && near(w, q.entry)) { msg = `«${wordHTML(w)}» también se dice, pero busco otra que empieza por <b>${show(q.ans[0][0])}</b>.`; txt = rest = ''; sfx('sel'); return render(); }
      const m2 = tries ? '' : goals.map(g => closeMsg(got, g)).find(Boolean);
      if (m2) { tries++; msg = m2; sfx('bump'); return render(); }
      if (w && S.known[q.entry.id]) S.known[q.entry.id].cf = w.id;
      finish(false);
    }
    const m = { key(k) {
      if (done) return; if (k === 'a') { if (nav) act(r, c); else { nav = true; render(); } return; } if (k === 'b') return del();
      if (!DIRK.includes(k)) return;
      if (!nav) nav = true; else { const w = () => (r === 5 ? 4 : 10), was = w(); if (k === 'left') c = (c + was - 1) % was; else if (k === 'right') c = (c + 1) % was; else { r = (r + (k === 'up' ? 5 : 1)) % 6; const n = w(); if (n !== was) c = n === 4 ? Math.floor(c / 2.5) : Math.round(c * 2.5 + .5); } }
      sfx('sel'); render();
    } };
    // teclado físico: letras → sílabas. Se atiende antes que el resto del juego, donde esas teclas mueven y hablan
    const onKey = e => {
      if (done || e.ctrlKey || e.metaKey || e.altKey || modals[modals.length - 1] !== m) return;
      const ch = e.key.length === 1 ? e.key.toLowerCase() : /^Key[A-Z]$/.test(e.code) && e.key === 'Process' ? e.code[3].toLowerCase() : '';
      if (/^[a-z'-]$/.test(ch)) letter(ch); else if (e.key === 'Backspace') del(); else if (e.key === 'Enter' && !nav) { if (!e.repeat) check(); } else return;
      e.preventDefault(); e.stopImmediatePropagation();
    };
    async function finish(ok) {
      done = true; popModal(m); window.removeEventListener('keydown', onKey, true); hush(); txt = endKana(txt, rest); rest = ''; msg = ''; hint = 0; nav = false; render();
      el.querySelector('.slot').classList.add(ok ? 'good' : 'bad'); sfx(ok ? 'ok' : 'ko'); if (S.opts.voice && q.speakAfter) speak(q.speakAfter);
      const fb = document.createElement('div'); fb.className = 'fb ' + (ok ? 'ok' : 'ko');
      fb.innerHTML = (ok ? '<b>¡Correcto! ○</b> ' : '<b>¡Casi! ×</b> La respuesta era: ') + q.explain + (q.speakAfter ? ' ' + spkBtn(q.speakAfter) : '') + '<span class="next">▼</span>';
      for (const s of ['.wgrid', '.bgo', '.wmsg']) el.querySelector(s).remove(); el.querySelector('.cur')?.remove(); el.appendChild(fb);
      await waitKey(); el.classList.add('hidden'); res({ ok });
    }
    el.onclick = e => { if (e.target.closest('.spk')) return; if (done) return press('a'); const b = e.target.closest('[data-k]'); if (b) { nav = false; [r, c] = b.dataset.k.split(',').map(Number); act(r, c); } };
    window.addEventListener('keydown', onKey, true); render(); el.classList.remove('hidden'); pushModal(m); if (q.auto) speak(q.speak);
  });
}
const wExplain = e => `${wordHTML(e)}${e.jp !== e.kana ? ` ${e.kana}` : ''} <span class="ro">(${esc(e.romaji)})</span> = ${esc(e.es)}`;
const answersOf = e => (/は$/.test(e.kana) && /wa$/.test(e.romaji) ? [e.kana, e.kana.slice(0, -1) + 'わ'] : [e.kana]);
// La pregunta escrita de una palabra: de la traducción, de oído, la lectura de los kanji o el hueco de una frase
function writeQ(e, type) {
  const base = { write: true, ans: answersOf(e), entry: e, speakAfter: sayOf(e), explain: wExplain(e) }, tok = inText(e), types = ['es', 'es'];
  if (canHear()) types.push('oir'); if (lvl() >= 2 && tok) types.push('leer'); if (e.ex && e.exEs && !e.lent && tok && e.ex.split(tok).length === 2) types.push('hueco', 'hueco');
  type = type || pick(types);
  if (type === 'oir') return { ...base, prompt: '🎧 Escribe lo que oyes', big: '', speak: sayOf(e), auto: true };
  if (type === 'leer') return { ...base, prompt: '¿Cómo se lee? Escríbelo en kana', big: esc(e.jp) };
  if (type === 'hueco') return { ...base, es: 1, prompt: `Completa: «${esc(e.exEs)}»`, big: jpHTML(e.ex.replace(tok, '＿＿')), speakAfter: e.ex, explain: `${jpHTML(e.ex)}<br>${wExplain(e)}` };
  return { ...base, es: 1, prompt: 'Escríbelo en japonés', big: `<span class="tes">${esc(e.es)}</span>` };
}
function writeConjQ() {
  const L = Math.max(1, drillLvl()), v = pick(VERBS.filter(x => x.e.lvl <= L)), f = pick(FORMS.filter(x => x[2] <= L)); if (!v || !f) return null; const ok = conj(v, f[0]);
  return { write: true, ans: [ok], entry: null, prompt: `${f[3]} · ${f[4]}`, big: `${wordHTML(v.e)} <span class="tes">${esc(v.e.es)}</span>`, speakAfter: withKanji(v, ok), explain: `${jpHTML(withKanji(v, ok))} ${ok}. ${conjRule(v, f[0])}` };
}
const writeKanaQ = e => ({ write: true, ans: [e.kana], entry: e, prompt: `Escribe la sílaba «<b>${e.romaji}</b>»${e.script === 'kata' ? ' en katakana' : ''}`, big: '', speak: canHear() ? e.kana : null, auto: canHear(), speakAfter: e.kana, explain: `${e.kana} = ${e.romaji}` });
const kanaOne = e => e.cat === 'kana' && !e.qs && /^[ぁ-んァ-ヶ]{1,2}$/.test(e.kana);
// ejercicio de Practicar: primero lo que toca repasar y ya suena
function writeDrill() {
  const L = S.level; if (L >= 1 && Math.random() < .2) return writeConjQ();
  if (L === 0) {
    const kn = knownList(kanaOne), sy = new Set(kn.map(e => e.kana)), ws = VOCAB.filter(e => e.lvl <= 1 && canWrite(e) && moras(e.kana).every(x => sy.has(x)));
    return ws.length >= 5 && Math.random() < .4 ? writeQ(pick(ws), canHear() ? pick(['es', 'oir']) : 'es') : kn.length ? writeKanaQ(pick(kn)) : null;
  }
  const kn = knownList(e => canWrite(e) && e.lvl >= L - 1 && mastery(e.id) >= 2), due = kn.filter(e => (S.known[e.id].due || 0) <= Date.now());
  return writeQ(pick(due.length >= 5 && Math.random() < .6 ? due : kn.length >= 10 ? kn : VOCAB.filter(e => canWrite(e) && e.lvl <= Math.max(1, L - 1) && e.lvl >= L - 1)));
}
// en el repaso: desde N4 (o si se pide en Opciones), a veces y solo lo que ya va por ★★★
function writeReviewQ(e) {
  if (canWrite(e)) return writeQ(e);
  if (e.cat === 'kana' && kanaOne(e)) return writeKanaQ(e);
  if (e.cat === 'kanji') { const w = e.words.filter(w => canWrite(w) && w.lvl <= Math.max(e.lvl, lvl())); if (w.length) return { ...writeQ(pick(w), 'leer'), entry: e }; }
  return null;
}
