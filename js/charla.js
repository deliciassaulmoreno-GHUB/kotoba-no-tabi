'use strict';
// ============================================================
//  CONVERSACIÓN DE RESPUESTA LIBRE: se contesta escribiendo lo que se quiera, sin opciones.
//  No hay ninguna inteligencia detrás ni sale nada del aparato: cada turno busca unas ideas en la respuesta
//  (js/charlas.js) y avisa de unos cuantos errores típicos. Por eso siempre se puede seguir aunque no lo entienda.
// ============================================================
// Forma con la que se compara: hiragana, sin espacios, y cada frase en su línea (así ^ y $ valen para cada una)
const plainJP = t => normKana(String(t).normalize('NFKC').replace(/[。.！!？?…\n]+/g, '\n').replace(/[\s、,「」『』・~〜()（）]+/g, m => (m.includes('\n') ? '\n' : ''))).trim();
// se prepara al usarla: normKana necesita js/game.js, que se carga después
const jpRe = src => { let re; return { test: t => (re = re || new RegExp(normKana(src.replace(/\{([^|{}]+)\|([^{}]+)\}/g, '(?:$1|$2)')), 'mi')).test(t) }; };
const CHARLAS = [];
{
  const n = {}, two = s => { const [jp, es] = s.split(' // '); return { jp, es }; }; let c, t;
  for (const l of CHARLAS_TEXT.trim().split('\n')) {
    const k = l[0], r = l.slice(2).trim();
    if (l.startsWith('#C ')) { const [a, jp, es, who, sit, x] = l.slice(3).split(' // '), lvl = +a; n[lvl] = (n[lvl] || 0) + 1; CHARLAS.push(c = { id: `C${lvl}_${n[lvl]}`, lvl, jp, es, who, sit, casual: x === 'casual', turns: [], bye: null }); }
    else if (k === '>') c.turns.push(t = { ...two(r), goal: '', ideas: [], models: [], reacts: [] });
    else if (k === '?') t.goal = r;
    else if (k === '=') { const [label, src] = r.split(' :: '); t.ideas.push({ label, re: jpRe(src) }); }
    else if (k === '!') t.models.push(two(r));
    else if (k === '~') { const [p, a] = (' ' + l.slice(1)).split('=> '); t.reacts.push({ re: p.trim() ? jpRe(p.trim()) : null, ...two(a) }); }
    else if (k === '<') c.bye = two(r);
  }
}

// ---------- Errores típicos ----------
const I_ADJ = '{高|たか}|{安|やす}|{美味|おい}し|おいし|{楽|たの}し|{忙|いそが}し|{大|おお}き|{小|ちい}さ|{新|あたら}し|{古|ふる}|{暑|あつ}|{熱|あつ}|{寒|さむ}|{冷|つめ}た|{難|むずか}し|{面白|おもしろ}|{嬉|うれ}し|{悲|かな}し|{近|ちか}|{遠|とお}|{早|はや}|{速|はや}|{痛|いた}|{悪|わる}|{良|よ}|い|{甘|あま}|{辛|から}|{多|おお}|{少|すく}な|{長|なが}|{短|みじか}|{怖|こわ}|{眠|ねむ}|{寂|さび}し|{優|やさ}し|{明|あか}る|{暗|くら}|{重|おも}|{軽|かる}|つまらな|すご|うるさ|かわい|{若|わか}|ほし|{欲|ほ}し|[きみりいちじべえしせ]た';
const NA_ADJ = 'きれい|{綺麗|きれい}|{有名|ゆうめい}|{静|しず}か|{元気|げんき}|{便利|べんり}|{不便|ふべん}|{暇|ひま}|{好|す}き|{嫌|きら}い|{上手|じょうず}|{下手|へた}|{親切|しんせつ}|{大変|たいへん}|{簡単|かんたん}|{大丈夫|だいじょうぶ}|{大切|たいせつ}|{複雑|ふくざつ}';
const PLACE = '{駅|えき}|{学校|がっこう}|{家|いえ}|うち|レストラン|カフェ|{図書館|としょかん}|{公園|こうえん}|{会社|かいしゃ}|{部屋|へや}|{店|みせ}|ホテル|{日本|にほん}|{東京|とうきょう}|スペイン|{大学|だいがく}|{病院|びょういん}';
const SLIPS = [
  [`(?:${I_ADJ})いでした`, 'Un adjetivo en い lleva el pasado dentro: {高|たか}い → {高|たか}<b>かったです</b>, no «{高|たか}いでした».'],
  [`(?:${I_ADJ})い(?:じゃ|では)(?:ない(?!か|ですか|$)|ありません(?!か))`, 'La negación de un adjetivo en い es <b>くない</b>: {高|たか}い → {高|たか}<b>くないです</b>.'],
  [`(?:${I_ADJ})いだ(?:$|から|と|けど|よ|ね)`, 'Detrás de un adjetivo en い no va だ: {高|たか}い<b>から</b>, {高|たか}い<b>と {思|おも}う</b>.'],
  [`(?:${NA_ADJ})(?:くない|くなかった|かった(?!ら))`, 'きれい, {好|す}き, {有名|ゆうめい}… no son adjetivos en い: {好|す}き<b>じゃ ない</b>, {好|す}き<b>でした</b>.'],
  ['を(?:{好|す}き|{嫌|きら}い|{上手|じょうず}|{下手|へた}|{苦手|にがて})', 'Lo que gusta o se da bien lleva <b>が</b>: {寿司|すし}<b>が</b> {好|す}きです.'],
  ['を(?:{欲|ほ}しい|{分|わ}か[りるっら]|できま)', 'Con ほしい, わかる y できる lo normal es <b>が</b>: {日本語|にほんご}<b>が</b> わかります.'],
  ['を{会|あ}[いっえおう]', 'Con {会|あ}う, la persona lleva <b>に</b>: {友達|ともだち}<b>に</b> {会|あ}います.'],
  ['を{乗|の}[りっれるろ]', 'Con {乗|の}る, el vehículo lleva <b>に</b>: {電車|でんしゃ}<b>に</b> {乗|の}ります.'],
  [`(?:${PLACE})でいます`, 'Dónde <b>está</b> algo se dice con <b>に</b>: {家|いえ}<b>に</b> います. で es para lo que se hace allí.'],
  [`(?:${PLACE})に(?:{食|た}べ|{飲|の}み|{勉強|べんきょう}し|{働|はたら}[いき])`, 'El lugar donde se <b>hace</b> algo lleva <b>で</b>: {家|いえ}<b>で</b> {食|た}べます.'],
  ['(?:{行|い}く|{飲|の}む|{買|か}う|{話|はな}す|{待|ま}つ|{読|よ}む|{聞|き}く|{書|か}く|{食|た}べる|{見|み}る|{来|く}る|する)ます', 'Delante de ます va la raíz, no la forma del diccionario: {行|い}く → {行|い}<b>きます</b>, {食|た}べる → {食|た}べ<b>ます</b>.'],
  [`(?:${I_ADJ})いの(?:{本|ほん}|{人|ひと}|{店|みせ}|{部屋|へや}|もの|こと|{映画|えいが}|{料理|りょうり})`, 'Entre un adjetivo en い y el nombre no va の: {高|たか}い {店|みせ}.'],
  ['こんにちわ|こんばんわ', 'Se dice «wa», pero se escribe con <b>は</b>: こんにち<b>は</b>, こんばん<b>は</b>.'],
].map(([re, es]) => ({ re: jpRe(re), es }));
const POLITE = /です|ます|ません|でした|ました|ください|下さい|でしょう|ましょ|ござい|お願い|おねがい|ますか|ありがとう|すみません|はじめまして|初めまして|こんにち|こんばん|おはよう/;

// Qué ideas se han dicho, qué falta y qué conviene mirar
function readAnswer(c, t, text) {
  const p = plainJP(text), hit = t.ideas.map(x => x.re.test(p)), notes = SLIPS.filter(s => s.re.test(p)).map(s => s.es);
  if (!c.casual && p.length > 5 && !POLITE.test(p) && !/(?:ので|から|けど|が|て)$/.test(p)) notes.push('Se entiende, pero con alguien que no conoces mucho conviene terminar en <b>です</b> o <b>ます</b>.');
  const r = t.reacts.find(x => !x.re || x.re.test(p));
  return { ok: hit.every(Boolean), some: hit.some(Boolean), hit, notes: notes.slice(0, 2), react: r, jp: /[ぁ-ヶ一-龯]/.test(p) };
}
// romaji → kana en un campo de texto normal: así vale cualquier teclado, y el japonés del móvil se queda como está
const liveKana = v => v.replace(/([a-zA-Zāīūēō'-]+)(.?)/g, (all, w, next) => {
  if (!/[a-z]/i.test(w)) return w.replace(/^-+$/, 'ー') + next;
  const t = typeKana(w.toLowerCase()); return next && t.rest ? endKana(t.out, t.rest) + next : t.out + t.rest + next;
});

const charlaDone = id => (S.charla || {})[id];
const charlasOf = L => CHARLAS.filter(c => c.lvl === L);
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
  await say({ who: 'Sakura', es: `<b>${jpHTML(c.jp)}</b> · ${esc(c.es)}<br>${esc(c.sit)}` });
  const out = [];
  for (let i = 0; i < c.turns.length; i++) { const r = await askFree(c, c.turns[i], i); if (!r) return void save(); out.push(r); S.xp += r.model ? 1 : 3; }
  const own = out.filter(r => !r.model).length, h = S.charla = S.charla || {}, k = h[c.id] = h[c.id] || { n: 0, b: 0 }; k.n++; k.b = Math.max(k.b, own); k.d = dayKey(); logDay()[5]++; save(); checkRank();
  await say({ who: c.who, ...c.bye });
  for (let i = 0;;) {
    i = await choose(['📋 Repasar lo que he dicho', '🗣️ Decirlo en voz alta', '🔁 Repetir la conversación', 'Volver'], { cls: 'menu', start: i, prompt: { who: 'Sakura', es: own === out.length ? '¡Has llevado toda la conversación con tus propias palabras!' : `Has contestado <b>${own} de ${out.length}</b> veces con tus propias palabras. Repítela otro día: saldrá más fácil.` } });
    if (i === 0) await showOverlay('panel lread', `<h2>💬 ${jpHTML(c.jp)}</h2>${c.turns.map((t, j) => `<div class="lt"><span class="lwho">${esc(c.who)}</span><div class="ljp">${jpHTML(t.jp)} ${spkBtn(t.jp, c.who)}</div><div class="cl me"><span class="lwho">Tú</span><div class="ljp">${esc(out[j].text)}</div></div>${out[j].notes.map(n => `<div class="cnote">✏️ ${jpHTML(n)}</div>`).join('')}<div class="cmod">${t.models.map(m => `<div class="ljp">${jpHTML(m.jp)} ${spkBtn(m.jp, 'Yo')}</div><div class="exe">${esc(m.es)}</div>`).join('')}</div></div>`).join('')}<button class="close">✖</button>`);
    else if (i === 1) { for (let j = 0; j < c.turns.length; j++) { const p = c.turns[j], r = await askSpeak({ ...pick(p.models), who: 'Yo', mode: 'rol', cue: { ...p, who: c.who } }, spBar('En voz alta', j, c.turns.length)); if (!r) break; noteSpeak(); } save(); checkRank(); }
    else if (i === 2) return doCharla(c); else return;
  }
}
const CHARLA_RULE = () => `<h2>💬 Cómo funciona</h2><div class="pcard"><b>Contesta lo que quieras</b>: no hay opciones. Escribe en romaji y se convierte solo, o usa el teclado japonés del móvil (también su dictado).</div><div class="pcard"><b>Qué entiende</b>: busca las ideas que pide cada turno y avisa de algunos errores frecuentes. No es una persona: puede no reconocer una respuesta buena y no ve todos los fallos. Si crees que la tuya vale, pulsa «Creo que vale» y compárala con los ejemplos.</div><div class="pcard"><b>Nada sale de aquí</b>: lo que escribes se queda en este aparato y no se guarda al terminar.</div><button class="close">✖</button>`;
async function charlaMenu() {
  if (S.level < 1) return say({ who: 'Sakura', es: 'Las conversaciones empiezan en <b>N5</b>. Primero, las sílabas: ya falta menos.' });
  if (!S.flags.charla) { S.flags.charla = true; save(); await say([{ who: 'Sakura', es: 'Aquí conversas <b>sin opciones</b>: lees o escuchas, y contestas con tus palabras.' }, { who: 'Sakura', es: 'Entiendo ideas sueltas, no todo lo que se puede decir. Lo importante es que <b>te salga a ti</b>; después comparas con los ejemplos.' }]); }
  let L = Math.min(5, S.level);
  await withMusic('silencio', async () => {
    for (let i = 0;;) {
      const l = charlasOf(L), more = S.level > 1, c = await choose([...l.map(x => { const d = charlaDone(x.id); return `${d ? (d.b >= x.turns.length ? '✅' : '☑️') : '💬'} ${jpHTML(x.jp)}<small>${esc(x.es)}${d ? ` · ${d.b} de ${x.turns.length} con tus palabras` : ''}</small>`; }), ...(more ? ['Cambiar de nivel'] : []), '📘 Cómo funciona', 'Volver'], { cls: 'menu texts', start: i, prompt: { es: `💬 <b>Conversaciones · ${LEVELS[L].tag}</b>` } });
      if (l[c]) { i = c; await doCharla(l[c]); } else if (more && c === l.length) { const n = Math.min(5, S.level), k = await choose(Array.from({ length: n }, (_, j) => LEVELS[j + 1].tag), { cls: 'menu', start: L - 1 }); if (k >= 0) { L = k + 1; i = 0; } }
      else if (c === l.length + (more ? 1 : 0)) await showOverlay('panel lread rule', CHARLA_RULE()); else return;
    }
  });
}
