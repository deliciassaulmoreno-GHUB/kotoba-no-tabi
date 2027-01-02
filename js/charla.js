'use strict';
// ============================================================
//  CONVERSACIÓN DE RESPUESTA LIBRE: se contesta escribiendo lo que se quiera, sin opciones.
//  No hay ninguna inteligencia detrás ni sale nada del aparato: cada turno busca unas ideas en la respuesta
//  (js/charlas.js) y avisa de unos cuantos errores típicos. Por eso siempre se puede seguir aunque no lo entienda.
// ============================================================
// Forma con la que se compara: hiragana, sin espacios, y cada frase en su línea (así ^ y $ valen para cada una)
const plainJP = t => normKana(String(t).normalize('NFKC').replace(/[。.！!？?…\n]+/g, '\n').replace(/[\s、,「」『』・~〜()（）]+/g, m => (m.includes('\n') ? '\n' : ''))).trim();
// se prepara al usarla: normKana necesita js/game.js, que se carga después
const jpRe = src => { let re; return { test: t => (re = re || new RegExp(normKana(src.replace(/@([a-z]+)/g, (_, k) => `(?:${CHARLA_MAC[k]})`).replace(/\{([^|{}]+)\|([^{}]+)\}/g, '(?:$1|$2)')), 'mi')).test(t) }; };
const CHARLAS = [];
{
  const two = s => { const [jp, es] = s.split(' // '); return { jp, es }; }, alts = [];
  for (const [text, pre] of [[CHARLAS_TEXT, 'C'], [CHARLAS2_TEXT, 'M']]) {
    const n = {}; let c, t, base = null;                                   // base: turno del que se escribe otra versión
    for (const l of text.trim().split('\n')) {
      const k = l[0], r = l.slice(2).trim();
      if (l.startsWith('#C ')) { const [a, jp, es, who, sit, ...x] = l.slice(3).split(' // '), lvl = +a, id = `${pre}${lvl}_${n[lvl] = (n[lvl] || 0) + 1}`, at = x.find(y => y[0] === '@'); CHARLAS.push(c = { id, lvl, jp, es, who, sit, casual: x.includes('casual'), at: at ? at.slice(1) : CHARLA_AT[id], turns: [], bye: null }); base = null; }
      else if (l.startsWith('#V ')) { const [id, i] = r.split(' '); c = CHARLAS.find(x => x.id === id); base = c.turns[i - 1]; }
      else if (k === '+') base = t.base || t;
      else if (k === '>') { t = { ...two(r), goal: '', ideas: [], models: [], reacts: [], alt: [] }; if (base) { t.base = base; base.alt.push(t); alts.push(t); base = null; } else c.turns.push(t); }
      else if (k === '?') t.goal = r;
      else if (k === '=') { const [label, src] = r.split(' :: '); t.ideas.push({ label, re: jpRe(src) }); }
      else if (k === '!') t.models.push(two(r));
      else if (k === '~') { const [p, a] = (' ' + l.slice(1)).split('=> '); t.reacts.push({ re: p.trim() ? jpRe(p.trim()) : null, ...two(a) }); }
      else if (k === '<') c.bye = two(r);
    }
  }
  for (const t of alts) { const b = t.base; t.goal = t.goal || b.goal; for (const k of ['ideas', 'models', 'reacts']) if (!t[k].length) t[k] = b[k]; }
  CHARLAS.sort((a, b) => a.lvl - b.lvl);
}
// Los turnos de una vez concreta: la primera, los de siempre; después van cambiando
function turnsOf(c, n = 0) { let j = 0; return c.turns.map((t, i) => { const v = t.alt.length ? Math.floor(n / (j++ % 2 ? 2 : 1)) % (t.alt.length + 1) : 0; return { ...(v ? t.alt[v - 1] : t), key: `${c.id}.${i}.${v}` }; }); }

// ---------- Errores típicos ----------
const I_ADJ = '{高|たか}|{安|やす}|{美味|おい}し|おいし|{楽|たの}し|{忙|いそが}し|{大|おお}き|{小|ちい}さ|{新|あたら}し|{古|ふる}|{暑|あつ}|{熱|あつ}|{寒|さむ}|{冷|つめ}た|{難|むずか}し|{面白|おもしろ}|{嬉|うれ}し|{悲|かな}し|{近|ちか}|{遠|とお}|{早|はや}|{速|はや}|{痛|いた}|{悪|わる}|{良|よ}|い|{甘|あま}|{辛|から}|{多|おお}|{少|すく}な|{長|なが}|{短|みじか}|{怖|こわ}|{眠|ねむ}|{寂|さび}し|{優|やさ}し|{明|あか}る|{暗|くら}|{重|おも}|{軽|かる}|つまらな|すご|うるさ|かわい|{若|わか}|ほし|{欲|ほ}し|[きみりいちじべえしせ]た';
const NA_ADJ = 'きれい|{綺麗|きれい}|{有名|ゆうめい}|{静|しず}か|{元気|げんき}|{便利|べんり}|{不便|ふべん}|{暇|ひま}|{好|す}き|{嫌|きら}い|{上手|じょうず}|{下手|へた}|{親切|しんせつ}|{大変|たいへん}|{簡単|かんたん}|{大丈夫|だいじょうぶ}|{大切|たいせつ}|{複雑|ふくざつ}';
const PLACE = '{駅|えき}|{学校|がっこう}|{家|いえ}|うち|レストラン|カフェ|{図書館|としょかん}|{公園|こうえん}|{会社|かいしゃ}|{部屋|へや}|{店|みせ}|ホテル|{日本|にほん}|{東京|とうきょう}|スペイン|{大学|だいがく}|{病院|びょういん}';
const SLIPS = [
  [`(?:${I_ADJ})いでした`, 'Un adjetivo en い lleva el pasado dentro: {高|たか}い → {高|たか}<b>かったです</b>, no «{高|たか}いでした».', /[^飲読休のよす]みたいで|おもいでし/],
  [`(?:${I_ADJ})い(?:じゃ|では)(?:ない(?!か|ですか|$)|ありません(?!か))`, 'La negación de un adjetivo en い es <b>くない</b>: {高|たか}い → {高|たか}<b>くないです</b>.'],
  [`(?:${I_ADJ})いだ(?:$|から|と|けど|よ|ね)`, 'Detrás de un adjetivo en い no va だ: {高|たか}い<b>から</b>, {高|たか}い<b>と {思|おも}う</b>.', /[^飲読休のよす]みたいだ|[くぐ]らいだ/],
  [`(?:${NA_ADJ})(?:くない|くなかった|かった(?!ら))`, 'きれい, {好|す}き, {有名|ゆうめい}… no son adjetivos en い: {好|す}き<b>じゃ ない</b>, {好|す}き<b>でした</b>.'],
  ['を(?:{好|す}き|{嫌|きら}い|{上手|じょうず}|{下手|へた}|{苦手|にがて})', 'Lo que gusta o se da bien lleva <b>が</b>: {寿司|すし}<b>が</b> {好|す}きです.'],
  ['を(?:{欲|ほ}しい|{分|わ}か[りるっら]|できま)', 'Con ほしい, わかる y できる lo normal es <b>が</b>: {日本語|にほんご}<b>が</b> わかります.'],
  ['を会[いっえおう]|(?:さん|くん|ちゃん|ともだち|せんせい|かぞく)をあ[いっ]', 'Con {会|あ}う, la persona lleva <b>に</b>: {友達|ともだち}<b>に</b> {会|あ}います.'],
  ['を乗[りっれるろ](?![越超切換過継取出回こかすつとだ]|ま(?!し))|(?:でんしゃ|バス|タクシー|ちかてつ|ひこうき|じてんしゃ)をの[りっ](?![こかすつと])', 'Con {乗|の}る, el vehículo lleva <b>に</b>: {電車|でんしゃ}<b>に</b> {乗|の}ります.'],
  [`(?:${PLACE})でいます`, 'Dónde <b>está</b> algo se dice con <b>に</b>: {家|いえ}<b>に</b> います. で es para lo que se hace allí.'],
  [`(?:${PLACE})に(?:{食|た}べ|{飲|の}み|{勉強|べんきょう}し|{働|はたら}[いき])`, 'El lugar donde se <b>hace</b> algo lleva <b>で</b>: {家|いえ}<b>で</b> {食|た}べます.'],
  ['(?:{行|い}く|{飲|の}む|{買|か}う|{話|はな}す|{待|ま}つ|{読|よ}む|{聞|き}く|{書|か}く|{食|た}べる|{見|み}る|{来|く}る|する)ます', 'Delante de ます va la raíz, no la forma del diccionario: {行|い}く → {行|い}<b>きます</b>, {食|た}べる → {食|た}べ<b>ます</b>.'],
  [`(?:${I_ADJ})いの(?:{本|ほん}|{人|ひと}|{店|みせ}|{部屋|へや}|もの|こと|{映画|えいが}|{料理|りょうり}|カメラ|ケーキ|かばん|{車|くるま}|{服|ふく}|{町|まち})`, 'Entre un adjetivo en い y el nombre no va の: {高|たか}い {店|みせ}.'],
  ['こんにちわ|こんばんわ', 'Se dice «wa», pero se escribe con <b>は</b>: こんにち<b>は</b>, こんばん<b>は</b>.'],
].map(([re, es, but]) => ({ re: jpRe(re), es, but }));
const POLITE = /です|ます|ません|でした|ました|ください|下さい|でしょう|ましょ|ござい|お願い|おねがい|ますか|ありがとう|すみません|はじめまして|初めまして|こんにち|こんばん|おはよう|さようなら/;

// Qué ideas se han dicho, qué falta y qué conviene mirar
function readAnswer(c, t, text) {
  const p = plainJP(text), hit = t.ideas.map(x => x.re.test(p)), notes = SLIPS.filter(s => s.re.test(p) && !(s.but && s.but.test(text))).map(s => s.es);
  if (!c.casual && !/haiku/.test(t.goal) && p.length > 5 && !POLITE.test(p) && !/(?:ので|から|けど|が|て)$/.test(p)) notes.push('Se entiende, pero con alguien que no conoces mucho conviene terminar en <b>です</b> o <b>ます</b>.');
  const r = t.reacts.find(x => !x.re || x.re.test(p));
  return { ok: hit.every(Boolean), some: hit.some(Boolean), hit, notes: notes.slice(0, 2), react: r, jp: /[ぁ-ヶ一-龯]/.test(p) };
}
// romaji → kana en un campo de texto normal: así vale cualquier teclado, y el japonés del móvil se queda como está
// Las letras sueltas en mayúscula (talla L, SNS) se dejan; «wa», «o» y «e» entre espacios son las partículas は, を y へ
const liveKana = v => v.replace(/([a-zA-Zāīūēō'-]+)(.?)/g, (all, w, next) => {
  if (!/[a-z]/i.test(w)) return w.replace(/^-+$/, 'ー') + next;
  if (/^[B-DF-HJ-NP-TV-Z]{1,3}$/.test(w)) return w + next;
  const t = typeKana(w.toLowerCase()); return next && t.rest ? endKana(t.out, t.rest) + next : t.out + t.rest + next;
}).replace(/([^\s、。!?！？])([ 　])([わおえ])(?=[ 　])/g, (_, a, sp, p) => a + sp + { わ: 'は', お: 'を', え: 'へ' }[p]).replace(/きにょう/g, 'きんよう');

const charlaDone = id => (S.charla || {})[id];
const charlasOf = L => CHARLAS.filter(c => c.lvl === L);
// ---------- Lo que no salió: vuelve a los 1, 3 y 7 días ----------
// S.fallos[clave del turno] = { i: días hasta la próxima, d: cuándo toca }
const FALLO_DAYS = [1, 3, 7], falloAt = i => Date.now() + (i * 24 - 6) * 36e5;
function noteFallo(key, ok) {
  const f = S.fallos = S.fallos || {}, x = f[key];
  if (!ok) { if (x || Object.keys(f).length < 60) f[key] = { i: 1, d: falloAt(1) }; }
  else if (x && x.d <= Date.now()) { const n = FALLO_DAYS[FALLO_DAYS.indexOf(x.i) + 1]; if (n) f[key] = { i: n, d: falloAt(n) }; else delete f[key]; }
}
const ownAnswer = r => r.ok && !r.model && r.help < 2;
const falloTurn = key => { const [id, i, v] = key.split('.'), c = CHARLAS.find(x => x.id === id), t = c && c.turns[i], u = t && (+v ? t.alt[v - 1] : t); return u && { c, t: { ...u, key } }; };
const fallosDue = () => Object.entries(S.fallos || {}).filter(([k, x]) => x.d <= Date.now() && falloTurn(k)).sort((a, b) => a[1].d - b[1].d).map(([k]) => k);
async function falloSet() {
  const l = fallosDue().slice(0, 5).map(falloTurn); let ok = 0, n = 0;
  for (const { c, t } of l) { const r = await askFree({ ...c, turns: l }, t, n); if (!r) break; n++; if (ownAnswer(r)) ok++; noteFallo(t.key, ownAnswer(r)); S.xp += ownAnswer(r) ? 3 : 1; save(); }
  if (n) { checkRank(); await say({ who: 'Sakura', es: ok === n ? '¡Esta vez te han salido solas!' : `Te han salido solas <b>${ok} de ${n}</b>. Las demás vuelven mañana.` }); }
}
// ---------- En el mapa ----------
let charlaMaps = null;
const charlaPlace = c => { if (!charlaMaps) { charlaMaps = {}; for (const m in MAPS) for (const n of [...MAPS[m].npcs, ...Object.values(MAPS[m].doors)]) if (n.id) charlaMaps[n.id] = m; } return c.at && charlaMaps[c.at] ? placeName(charlaMaps[c.at]).replace('Tokio · ', '') : ''; };
const charlaAt = at => at && S.level >= 1 && CHARLAS.find(c => c.at === at && c.lvl <= S.level);
const charlaMark = at => { const c = charlaAt(at); return c && c.lvl >= S.level - 1 && !charlaDone(c.id) ? '…C' : null; };
// Un turno. Devuelve { text, help, ok, notes, react } o null (salir)
function askFree(c, t, i) {
  return new Promise(res => {
    const el = overlay('panel charla', ''), easy = c.lvl <= 2 || S.level < c.lvl; let es = easy, val = '', hint = 0, tries = 0, msg = '', done = null, sel = -1, btns = [], over = false;
    const inp = document.createElement('input'); Object.assign(inp, { type: 'text', maxLength: 160, autocomplete: 'off', spellcheck: false, placeholder: 'Escribe aquí (vale en romaji)' });
    for (const [k, v] of [['autocapitalize', 'none'], ['autocorrect', 'off'], ['lang', 'ja'], ['enterkeyhint', 'send'], ['aria-label', 'Tu respuesta']]) inp.setAttribute(k, v);
    const line = (who, l, cls = '') => `<div class="cl ${cls}"><span class="lwho">${esc(who)}</span><div class="ljp">${jpHTML(l.jp)} ${spkBtn(l.jp, who === c.who ? who : 'Yo')}</div>${S.opts.romaji ? `<div class="ro">${esc(romaji(l.jp))}</div>` : ''}${es || done ? `<div class="exe">${esc(l.es)}</div>` : ''}</div>`;
    const models = () => `<div class="cmod"><b>También se puede decir así:</b>${t.models.map(m => `<div class="ljp">${jpHTML(m.jp)} ${spkBtn(m.jp, 'Yo')}</div><div class="exe">${esc(m.es)}</div>`).join('')}</div>`;
    const render = () => {
      if (over) return;
      btns = done ? [['next', '▶️ Seguir']] : [['send', '✔ Decirlo'], ...(hint < 2 ? [['hint', hint ? '💡 Ver un ejemplo' : '💡 Pista']] : [['use', '📋 Decir el ejemplo']]), ...(es ? [] : [['es', '👁 Traducción']]), ...(tries && val ? [['pass', '👍 Creo que vale']] : []), ['quit', '✖ Salir']];
      if (sel >= btns.length) sel = btns.length - 1;
      el.innerHTML = `<div class="cscroll"><div class="prog">${jpHTML(c.jp)} · ${i + 1} de ${c.turns.length}<div class="pbar"><i style="width:${i / c.turns.length * 100}%"></i></div></div>${line(c.who, t)}
        ${done ? `<div class="cl me"><span class="lwho">Tú</span><div class="ljp">${esc(done.text)}</div></div>${done.notes.map(n => `<div class="cnote">✏️ ${jpHTML(n)}</div>`).join('')}${line(c.who, done.react, 're')}${done.model ? '' : models()}`
          : `<div class="cgoal">🎯 ${esc(t.goal)}</div><div class="cin"></div><div class="cmsg">${msg}</div>${hint ? `<div class="cnote">💡 Que se entienda: <b>${t.ideas.map(x => esc(x.label)).join('</b> y <b>')}</b>.</div>` : ''}${hint > 1 ? models() : ''}`}</div>
        <div class="hbtn">${btns.map(([k, x], j) => `<button class="btn ${j === sel ? 'sel' : ''}" data-i="${j}">${x}</button>`).join('')}</div>`;
      const box = el.querySelector('.cin'); if (box) { box.appendChild(inp); inp.value = val; }
    };
    const end = r => { if (over) return; over = true; hush(); popModal(m); inp.blur(); el.remove(); res(r); };
    const finish = async (text, r, extra) => {
      done = { text, ...r, ...extra }; if (S.opts.sound) sfx('ok'); inp.blur(); sel = 0; render();
      const y = el.querySelector('.cl.me'); if (y) el.querySelector('.cscroll').scrollTop = Math.max(0, y.offsetTop - 60);
      speak(done.react.jp, c.who);
    };
    function send(force) {
      val = inp.value = liveKana(inp.value + ' ').replace(/, ?/g, '、').replace(/\. ?/g, '。').trim(); if (!val) { msg = 'Escribe algo, aunque sea corto. Si no sabes por dónde empezar, pide una pista.'; return render(); }
      const r = readAnswer(c, t, val); if (r.ok || force) return finish(val, r, { help: hint, tries, ok: r.ok });
      tries++; sfx('bump');
      if (!r.jp) msg = 'Eso no está en japonés. Puedes escribir en romaji: <b>arigatou</b> → ありがとう.';
      else if (r.some) msg = `Se entiende <b>${t.ideas.filter((_, j) => r.hit[j]).map(x => esc(x.label)).join(' y ')}</b>. Falta <b>${t.ideas.filter((_, j) => !r.hit[j]).map(x => esc(x.label)).join(' y ')}</b>: añádelo.`;
      else { const o = c.casual ? CHARLA_OOPS_C : CHARLA_OOPS; msg = `<b>${esc(c.who)}:</b> ${jpHTML(o.jp)}<br>No he reconocido ${t.ideas.map(x => esc(x.label)).join(' ni ')}. Prueba con otras palabras; si crees que está bien, sigue adelante.`; speak(o.jp, c.who); }
      render();
    }
    const act = k => {
      if (over) return; if (!done) val = inp.value;
      if (k === 'next') return end(done); if (k === 'quit') return end(null); if (k === 'send') return send(false); if (k === 'pass') return send(true);
      if (k === 'use') { const x = t.models[0], r = readAnswer(c, t, x.jp.replace(/\{([^|]+)\|[^}]+\}/g, '$1')); return finish(x.jp.replace(/\{([^|]+)\|[^}]+\}/g, '$1'), r, { help: 3, model: true, notes: [] }); }
      if (k === 'hint') hint++; if (k === 'es') es = true; sfx('sel'); render();
    };
    const m = { key(k) {
      if (over) return; if (k === 'b') return end(done); const n = btns.length;
      if (k === 'a') { if (sel < 0) { if (!done) inp.focus(); return; } return act(btns[sel][0]); }
      if (k === 'left') sel = sel <= 0 ? n - 1 : sel - 1; else if (k === 'right') sel = (sel + 1) % n;
      else if (k === 'up' || k === 'down') { const s = el.querySelector('.cscroll'), y = s.scrollTop; s.scrollTop += k === 'up' ? -90 : 90; if (s.scrollTop !== y) return; if (k === 'up' && !done) { val = inp.value; sel = -1; render(); inp.focus(); return; } if (sel < 0) sel = 0; }
      else return; if (!done) val = inp.value; sfx('sel'); render();
    } };
    let comp = false; inp.addEventListener('compositionstart', () => { comp = true; }); inp.addEventListener('compositionend', () => { comp = false; });
    inp.addEventListener('input', e => { if (comp || e.isComposing) return; const a = inp.value, b = liveKana(a.slice(0, inp.selectionStart)), rest = a.slice(inp.selectionStart); if (b + rest !== a) { inp.value = b + rest; inp.setSelectionRange(b.length, b.length); } val = inp.value; });
    inp.addEventListener('keydown', e => { if (e.isComposing || e.keyCode === 229) return; if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (!e.repeat) act('send'); } else if (e.key === 'ArrowDown') { e.preventDefault(); inp.blur(); val = inp.value; sel = 0; render(); } });
    el.onclick = e => { if (e.target.closest('.spk')) return; const b = e.target.closest('[data-i]'); if (b) { sel = +b.dataset.i; act(btns[sel][0]); } };
    pushModal(m); render(); speak(t.jp, c.who); if (!TOUCH) inp.focus();
  });
}
async function doCharla(c) {
  const turns = turnsOf(c, (charlaDone(c.id) || {}).n || 0);
  await say({ who: 'Sakura', es: `<b>${jpHTML(c.jp)}</b> · ${esc(c.es)}<br>${esc(c.sit)}` });
  const out = [];
  for (let i = 0; i < turns.length; i++) { const r = await askFree(c, turns[i], i); if (!r) return void save(); out.push(r); noteFallo(turns[i].key, ownAnswer(r)); S.xp += r.model ? 1 : 3; }
  const own = out.filter(r => !r.model).length, h = S.charla = S.charla || {}, k = h[c.id] = h[c.id] || { n: 0, b: 0 }; k.n++; k.b = Math.max(k.b, own); k.d = dayKey(); logDay()[5]++; save(); checkRank();
  await say({ who: c.who, ...c.bye });
  for (let i = 0;;) {
    i = await choose(['📋 Repasar lo que he dicho', '🗣️ Decirlo en voz alta', '🔁 Repetirla con cambios', 'Volver'], { cls: 'menu', start: i, prompt: { who: 'Sakura', es: own === out.length ? '¡Has llevado toda la conversación con tus propias palabras!' : `Has contestado <b>${own} de ${out.length}</b> veces con tus propias palabras. Las que no te han salido volverán en unos días, en Practicar → Hablar → Conversaciones.` } });
    if (i === 0) await showOverlay('panel lread', `<h2>💬 ${jpHTML(c.jp)}</h2>${turns.map((t, j) => `<div class="lt"><span class="lwho">${esc(c.who)}</span><div class="ljp">${jpHTML(t.jp)} ${spkBtn(t.jp, c.who)}</div><div class="cl me"><span class="lwho">Tú</span><div class="ljp">${esc(out[j].text)}</div></div>${out[j].notes.map(n => `<div class="cnote">✏️ ${jpHTML(n)}</div>`).join('')}<div class="cmod">${t.models.map(m => `<div class="ljp">${jpHTML(m.jp)} ${spkBtn(m.jp, 'Yo')}</div><div class="exe">${esc(m.es)}</div>`).join('')}</div></div>`).join('')}<button class="close">✖</button>`);
    else if (i === 1) { for (let j = 0; j < turns.length; j++) { const p = turns[j], r = await askSpeak({ ...pick(p.models), who: 'Yo', mode: 'rol', cue: { ...p, who: c.who } }, spBar('En voz alta', j, turns.length)); if (!r) break; noteSpeak(); } save(); checkRank(); }
    else if (i === 2) return doCharla(c); else return;
  }
}
const CHARLA_RULE = () => `<h2>💬 Cómo funciona</h2><div class="pcard"><b>Contesta lo que quieras</b>: no hay opciones. Escribe en romaji y se convierte solo, o usa el teclado japonés del móvil (también su dictado).</div><div class="pcard"><b>Qué entiende</b>: busca las ideas que pide cada turno y avisa de algunos errores frecuentes. No es una persona: puede no reconocer una respuesta buena y no ve todos los fallos. Si crees que la tuya vale, pulsa «Creo que vale» y compárala con los ejemplos.</div><div class="pcard"><b>En el mapa</b>: quien lleva un globo <b>…</b> encima tiene una conversación para ti. Al repetirla cambian algunas preguntas, y lo que no te salió vuelve a los pocos días.</div><div class="pcard"><b>Nada sale de aquí</b>: lo que escribes se queda en este aparato y no se guarda al terminar.</div><button class="close">✖</button>`;
async function charlaMenu() {
  if (S.level < 1) return say({ who: 'Sakura', es: 'Las conversaciones empiezan en <b>N5</b>. Primero, las sílabas: ya falta menos.' });
  if (!S.flags.charla) { S.flags.charla = true; save(); await say([{ who: 'Sakura', es: 'Aquí conversas <b>sin opciones</b>: lees o escuchas, y contestas con tus palabras.' }, { who: 'Sakura', es: 'Entiendo ideas sueltas, no todo lo que se puede decir. Lo importante es que <b>te salga a ti</b>; después comparas con los ejemplos.' }]); }
  let L = Math.min(5, S.level);
  await withMusic('silencio', async () => {
    for (let i = 0;;) {
      const due = fallosDue().length, l = charlasOf(L), more = S.level > 1, k0 = due ? 1 : 0, c = await choose([...(due ? [`🔁 Lo que no te salió (${due})<small>Frases de otras conversaciones, para probar otra vez</small>`] : []), ...l.map(x => { const d = charlaDone(x.id); return `${d ? (d.b >= x.turns.length ? '✅' : '☑️') : '💬'} ${jpHTML(x.jp)}<small>${esc(x.es)}${charlaPlace(x) ? ` · 📍 ${esc(x.who)}, en ${esc(charlaPlace(x))}` : ''}${d ? ` · ${d.b} de ${x.turns.length} con tus palabras` : ''}</small>`; }), ...(more ? ['Cambiar de nivel'] : []), '📘 Cómo funciona', 'Volver'], { cls: 'menu texts', start: i, prompt: { es: `💬 <b>Conversaciones · ${LEVELS[L].tag}</b>` } });
      if (k0 && c === 0) await falloSet(); else if (l[c - k0]) { i = c; await doCharla(l[c - k0]); } else if (more && c === l.length + k0) { const n = Math.min(5, S.level), k = await choose(Array.from({ length: n }, (_, j) => LEVELS[j + 1].tag), { cls: 'menu', start: L - 1 }); if (k >= 0) { L = k + 1; i = 0; } }
      else if (c === l.length + k0 + (more ? 1 : 0)) await showOverlay('panel lread rule', CHARLA_RULE()); else return;
    }
  });
}
