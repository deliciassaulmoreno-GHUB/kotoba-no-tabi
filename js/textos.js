'use strict';
// ============================================================
//  TEXTOS CORTOS: escribir tres o más frases sobre un tema, corregirlas y compararlas con un modelo (js/temas.js)
//  Como en las conversaciones, no hay ninguna inteligencia detrás: se buscan las ideas pedidas y una lista cerrada de errores.
//  Regla de la casa: ante la duda no se avisa. Una corrección falsa hace más daño que un fallo sin señalar.
// ============================================================
for (const t of TEMAS) for (const x of [...t.ideas, t.reto]) x.re = jpRe(x.src);
const temasOf = L => TEMAS.filter(t => t.lvl === L), temaDone = id => (S.escrito || {})[id];
const TEXTO_MAX = 700;

// ---------- Errores que se buscan frase a frase (además de los de las conversaciones) ----------
const NOUN = '{人|ひと}|{町|まち}|{店|みせ}|{部屋|へや}|{所|ところ}|{本|ほん}|{映画|えいが}|{料理|りょうり}|{音楽|おんがく}|{公園|こうえん}|{花|はな}|{海|うみ}|{寺|てら}';
const ALIVE = '{人|ひと}|{友達|ともだち}|{犬|いぬ}|{猫|ねこ}|{先生|せんせい}|{妹|いもうと}|{弟|おとうと}|{兄弟|きょうだい}|{家族|かぞく}|{学生|がくせい}';
const TEXT_SLIPS = [
  [`(?:${I_ADJ})いかった`, 'El pasado de un adjetivo en い quita la い: {楽|たの}しい → {楽|たの}し<b>かった</b>.'],
  ['かったでした', 'かった ya es pasado: {楽|たの}しかった<b>です</b>, sin でした.'],
  ['いいくな[いかく]|いいかった', 'いい cambia de forma: <b>よ</b>くない, <b>よ</b>かった.'],
  [`(?:きれい|{綺麗|きれい}|{静|しず}か|{便利|べんり}|{元気|げんき}|{大切|たいせつ}|{簡単|かんたん}|{親切|しんせつ}|にぎやか|{有名|ゆうめい})(?:の)?(?:${NOUN})(?![々])`, 'Entre un adjetivo en な y el nombre va <b>な</b>: きれい<b>な</b> {町|まち}.', /有名人|元気人/],
  ['(?:きれい|{綺麗|きれい}|{静|しず}か|{便利|べんり}|{元気|げんき}|{簡単|かんたん}|{親切|しんせつ}|にぎやか|{有名|ゆうめい})くて', 'Para unir con un adjetivo en な se usa <b>で</b>: きれい<b>で</b>, {静|しず}かです.'],
  ['(?:{高|たか}|{安|やす}|おいし|{美味|おい}し|{楽|たの}し|{忙|いそが}し|{大|おお}き|{小|ちい}さ|{新|あたら}し|{古|ふる}|{寒|さむ}|{難|むずか}し|{面白|おもしろ}|{優|やさ}し|{嬉|うれ}し)いで(?![すしもはあきん])', 'Para unir con un adjetivo en い se usa <b>くて</b>: {安|やす}<b>くて</b>, おいしいです.'],
  [`(?:${PLACE})を(?:{行|い}[きくっ]|{来|き}ま)`, 'Adónde se va lleva <b>へ</b> o <b>に</b>: {学校|がっこう}<b>へ</b> {行|い}きます.'],
  ['(?:を|で)(?:住[んみ]|すんでい?[まる])', 'Con {住|す}む, el lugar lleva <b>に</b>: {東京|とうきょう}<b>に</b> {住|す}んで います.', /(?:人|り|族|く|んな|緒|しょ)で\s*[住す]/],
  [`(?:${ALIVE})[がは](?:たくさん|[0-9一二三四五]{人|にん}|[0-9一二三四五]{匹|ひき}|いっぴき|にひき|さんびき)?あり(?:ます|ません)`, 'Personas y animales van con <b>います</b>: {犬|いぬ}が <b>います</b>.'],
  ['(?:{昨日|きのう}|{今日|きょう}|{明日|あした}|{去年|きょねん}|{毎日|まいにち}|{毎朝|まいあさ}|{今朝|けさ})に(?:{行|い}[きくっ]|{食|た}べ|{見|み}ま|{勉強|べんきょう}|{買|か}いま|{会|あ}い|{友達|ともだち}|{起|お}き|{私|わたし})', 'Ayer, hoy, mañana, cada día… van <b>sin に</b>: {昨日|きのう}、{友達|ともだち}に {会|あ}いました.'],
  ['(?:行く|行った|食べる|食べた|見る|見た|飲む|飲んだ|買う|買った|話す|話した|読む|読んだ|聞く|聞いた|書く|書いた|来る|来た|会う|会った|思う|住む|働く|勉強する|{勉強|べんきょう}する)です', 'Tras un verbo no va です: {行|い}<b>きます</b>, {食|た}べ<b>ました</b>.'],
  ['(?:です|ます|でした|ました)と{思|おも}[いうっ]', 'Delante de と {思|おも}う va la forma llana: {面白|おもしろ}い<b>と {思|おも}います</b>, きれい<b>だと {思|おも}います</b>.'],
  ['買いて|飲みて|読みて|待ちて|話すて|帰りて|会いて|作りて|聞きて|食べって|見って|遊びて|働きて|歩きて', 'Esa forma en て no es así. {買|か}う → {買|か}<b>って</b>, {読|よ}む → {読|よ}<b>んで</b>, {聞|き}く → {聞|き}<b>いて</b>, {話|はな}す → {話|はな}<b>して</b>.'],
  ['をを|{私|わたし}わ(?![かたらすけれ])', 'Repasa las partículas: el tema se escribe <b>は</b> y el objeto lleva un solo <b>を</b>.'],
].map(([re, es, but]) => ({ re: jpRe(re), es, but }));
// ---------- Final de cada frase: ¿cortés (です・ます) o llano? ----------
const TAIL = '(?:よね|よ|ね|な|なあ|か|かな|かも|わ|が|けど|けれど|けれども|から|ので|し|もん)*$';
const POLITE_END = jpRe(`(?:です|ます|ません|でした|ました|でしょう|ましょう|ください|{下|くだ}さい)${TAIL}`);
const PLAIN_END = jpRe(`(?:だ|だった|である|であった|であろう|だろう|[んいしっえけせてねべめれきみりじち]た|んだ|ない|なかった|たい|しい|いい|{高|たか}い|{安|やす}い|{多|おお}い|{少|すく}ない|{良|よ}い|{悪|わる}い|{寒|さむ}い|{暑|あつ}い|{長|なが}い|する|{来|く}る|[えけせてねべめれ]る|(?:が|も|は|に|で|つつ|て)(?:ある|いる)|なる|やる|[わ分]かる|{作|つく}る|{帰|かえ}る|{入|はい}る|{乗|の}る|{終|お}わる|{始|はじ}まる|{変|か}わる|戻る|残る|撮る|[書聞歩泣届着続置引働]く|[待持立]つ|[遊呼]ぶ|[休住]む|[出直返探]す|[使買歌違習洗]う|{思|おも}う|{言|い}う|{会|あ}う|{行|い}く|{行|い}こう|{話|はな}す|{読|よ}む|{飲|の}む|かもしれない)${TAIL}`);
const NEUTRAL = jpRe('おはよう|ありがとう|さようなら|どうも|よろしく|おめでとう|こんにちは|こんばんは|はじめまして|{願|ねが}い|いただきます|ごちそう|すみません|ごめん');
const TLINKS = jpRe('それから|それで|そして|でも|しかし|だから|ですから|また|けれど|けど|ので|から|ため|まず|{次|つぎ}に|{最後|さいご}に|その|ところが|たとえば|{例|たと}えば|{一方|いっぽう}|ただ|とはいえ|もちろん|{確|たし}かに|なぜなら|が、|つまり|たら|なら|ながら|{場合|ばあい}|て[^\\n]|つきましては|だが|では|{今度|こんど}');

// Frases tal como se escribieron. Lo que va entre 「」 cuenta como parte de la frase que lo rodea
function splitText(text) {
  const t = text.replace(/[「『][^」』\n]*[」』]/g, q => q.replace(/[。！？!?]/g, '、'));
  return (t.match(/[^。！？!?\n]+[。！？!?]*/g) || []).map(s => s.trim()).filter(s => /[ぁ-ヶ一-龯]/.test(s));
}
const tone = s => { const p = plainJP(s.replace(/[（(][^）)]*[）)]/g, '')); return NEUTRAL.test(p) || /[ァ-ヶー」』][。！？!?]*$/.test(s) ? '' : POLITE_END.test(p) ? 'p' : PLAIN_END.test(p) ? 'l' : ''; };
// { ss: [{ t, notes }], hit, reto, tips, ok }
function readText(t, text) {
  const p = plainJP(text), ss = splitText(text).map(s => ({ t: s, tone: tone(s), notes: [] })), tips = [];
  for (const s of ss) { const q = plainJP(s.t); for (const x of [...SLIPS, ...TEXT_SLIPS]) if (x.re.test(q) && !(x.but && x.but.test(s.t))) s.notes.push(x.es); }
  const pol = ss.filter(s => s.tone === 'p'), pla = ss.filter(s => s.tone === 'l');
  const want = t.reg === 'cortés' ? 'p' : t.reg === 'libre' ? (pol.length && pla.length && pol.length !== pla.length ? (pol.length > pla.length ? 'p' : 'l') : '') : 'l', odd = want === 'p' ? pla : want === 'l' ? pol : [];
  const NAME = { p: '<b>です・ます</b>', l: 'la <b>forma llana</b>' };
  if (odd.length && odd.length === pol.length + pla.length && ss.length > 1) tips.push(want === 'p' ? 'Este texto pide un tono cortés: termina las frases en <b>です</b> o <b>ます</b>.' : t.reg === 'casual' ? 'A un amigo se le escribe en forma llana. Con です・ます suena distante: {行|い}きます → <b>{行|い}く</b>.' : 'Aquí se pide la forma llana: です → <b>だ</b>, ました → <b>た</b>.');
  else for (const s of odd) s.notes.push(`Aquí cambias de tono: el texto va en ${NAME[want]} y esta frase, en ${NAME[want === 'p' ? 'l' : 'p']}.`);
  if (t.reg === 'libre' && pol.length && pol.length === pla.length) tips.push(`Has mezclado ${NAME.p} y ${NAME.l}. Elige uno de los dos para todo el texto.`);
  const me = ss.filter(s => /^(?:私|わたし|僕|ぼく)(?:は|の)/.test(plainJP(s.t))).length;
  if (me >= 3) tips.push(`Empiezas ${me} frases con {私|わたし}. En japonés se calla cuando ya se sabe de quién hablas.`);
  if (ss.length >= 4 && !TLINKS.test(p)) tips.push('Las frases van sueltas. Une alguna con <b>それから</b>, <b>でも</b>, <b>〜て</b> o <b>〜から</b>.');
  if (t.lvl >= 3) { let run = 1; for (let i = 1; i < ss.length; i++) { const e = s => plainJP(s.t).slice(-3); run = e(ss[i]) === e(ss[i - 1]) ? run + 1 : 1; if (run === 4) { tips.push('Cuatro frases seguidas acaban igual. Varía el final para que no suene monótono.'); break; } } }
  if ((p.match(/と(?:思|おも)/g) || []).length >= 3) tips.push('Repites mucho と {思|おも}う. Prueba con 〜かもしれない, 〜そうだ o una afirmación directa.');
  if (ss.length && t.reg !== 'casual' && ss.filter(s => !/[。！？!?]$/.test(s.t)).length > 1) tips.push('Cierra cada frase con <b>。</b>');
  for (const s of ss) s.notes = [...new Set(s.notes)].slice(0, 2);
  const hit = t.ideas.map(x => x.re.test(p) || (x.src.includes('「') && /「.{3,}」/.test(text)));   // plainJP quita las comillas
  return { ss, hit, reto: t.reto.re.test(p), tips: tips.slice(0, 3), ok: hit.every(Boolean) && ss.length >= t.min };
}
// romaji → kana mientras se escribe, también en varias líneas; los puntos y comas se vuelven japoneses
const liveText = v => liveKana(v.replace(/([a-zA-Z])\n/g, '$1 \n')).replace(/ \n/g, '\n').replace(/([ぁ-ヶー一-龯々」）])([.,!?])[ ]?/g, (_, a, c) => a + { '.': '。', ',': '、', '!': '！', '?': '？' }[c]);

const REGS = { 'cortés': 'Tono cortés: です・ます', casual: 'Tono de amigos: forma llana', llano: 'Forma llana: だ・た', libre: 'Elige です・ます o la forma llana, y no los mezcles' };
const rawJP = t => t.replace(/\{([^|}]+)\|[^}]+\}/g, '$1');
const modelHTML = t => `<div class="cmod">${t.model.map(m => `<div class="ljp">${jpHTML(m.jp)} ${spkBtn(m.jp, 'Yo')}</div>${S.opts.romaji ? `<div class="ro">${esc(romaji(m.jp))}</div>` : ''}<div class="exe">${esc(m.es)}</div>`).join('')}</div>`;
const sentHTML = r => r.ss.map(s => `<div class="cl me"><div class="ljp">${esc(s.t)}</div></div>${s.notes.map(n => `<div class="cnote">✏️ ${jpHTML(n)}</div>`).join('')}`).join('');
const TEXT_LOOK = ['¿Se sabe siempre <b>quién</b> hace cada cosa y <b>cuándo</b>?', '¿Cada verbo lleva su <b>partícula</b>?', '¿Usa el modelo alguna expresión que te sirva? Apúntala y repite el texto con ella.'];

// Una redacción: escribir ⇄ revisar → comparar. Devuelve true si se terminó
function writeText(t) {
  return new Promise(res => {
    const el = overlay('panel charla texto', ''), d = S.borrador; let view = 'edit', val = d && d.id === t.id ? d.t : '', words = S.level < t.lvl, msg = val ? 'Aquí sigue tu borrador.' : '', r = null, rev = 0, sel = -1, btns = [], over = false, comp = false;
    const inp = document.createElement('textarea'); Object.assign(inp, { maxLength: TEXTO_MAX, rows: 4, autocomplete: 'off', spellcheck: false, placeholder: 'Escribe aquí (vale en romaji)' });
    for (const [k, v] of [['autocapitalize', 'none'], ['autocorrect', 'off'], ['lang', 'ja'], ['aria-label', 'Tu texto']]) inp.setAttribute(k, v);
    // mientras se escribe solo cambian el contador y las marcas: así no se pierde el cursor
    const live = () => { const q = readText(t, val), n = el.querySelector('.tnum'); if (!n) return; n.innerHTML = `${q.ss.length} de ${t.min} frases${q.ss.length >= t.min ? ' ✅' : ''}`; [...el.querySelectorAll('.tidea')].forEach((x, i) => x.classList.toggle('on', i < q.hit.length ? q.hit[i] : q.reto)); };
    const keep = () => { if (val.trim() && view !== 'end') S.borrador = { id: t.id, t: val.slice(0, TEXTO_MAX) }; else if (S.borrador && S.borrador.id === t.id) delete S.borrador; save(); };
    const render = () => {
      if (over) return; const missing = r ? t.ideas.filter((_, i) => !r.hit[i]) : [], few = r && r.ss.length < t.min;
      btns = view === 'edit' ? [['check', '✔ Revisar'], ['words', words ? '💡 Ocultar palabras' : '💡 Palabras útiles'], ['quit', '✖ Salir']]
        : view === 'check' ? [['edit', '✍️ Corregir'], ...(few ? [] : [['end', '📖 Comparar con el modelo']])] : [['close', '✔ Terminar']];
      if (sel >= btns.length) sel = btns.length - 1;
      const bad = r ? r.ss.filter(s => s.notes.length).length : 0;
      el.innerHTML = `<div class="cscroll"><div class="prog">${jpHTML(t.jp)} · ${esc(t.tipo)}</div>
        ${view === 'edit' ? `<div class="cgoal">🎯 ${esc(t.sit)}<br><small>${REGS[t.reg]}</small></div><div class="tideas">${t.ideas.map(x => `<span class="tidea">${esc(x.label)}</span>`).join('')}<span class="tidea plus">Reto: ${jpHTML(t.reto.label)}</span></div>${msg ? `<div class="cmsg">${msg}</div>` : ''}<div class="cin"></div><div class="tfoot"><span class="tnum"></span></div>${words ? `<div class="cmod">${t.words.map(w => `<div class="tword"><span class="ljp">${jpHTML(w.jp)}</span> <span class="exe">${esc(w.es)}</span></div>`).join('')}</div>` : ''}`
          : view === 'check' ? `<h3>🔎 Revisión</h3>${few ? `<div class="cmsg">Llevas <b>${r.ss.length}</b> ${r.ss.length === 1 ? 'frase' : 'frases'}: hacen falta <b>${t.min}</b>.</div>` : ''}<div class="cmsg">${missing.length ? `No he encontrado: <b>${missing.map(x => esc(x.label)).join('</b> · <b>')}</b>. ${few ? 'Añádelo.' : 'Si ya lo has dicho con otras palabras, sigue adelante.'}` : 'Está todo lo que se pedía.'} ${bad ? `Hay <b>${bad}</b> ${bad === 1 ? 'frase' : 'frases'} para mirar.` : 'No he visto ninguno de los errores que conozco.'}${r.reto ? ` ⭐ Has usado ${jpHTML(t.reto.label)}.` : ''}</div>${sentHTML(r)}${r.tips.map(x => `<div class="cnote">💡 ${jpHTML(x)}</div>`).join('')}<div class="tsmall">Solo busco errores frecuentes: puede haber otros que no vea.</div>`
            : `<h3>Tu texto</h3>${sentHTML(r)}<h3>Un modelo</h3>${modelHTML(t)}<h3>Compruébalo tú</h3><ul class="tlook">${TEXT_LOOK.map(x => `<li>${x}</li>`).join('')}${r.reto ? '' : `<li>Reto para la próxima vez: <b>${jpHTML(t.reto.label)}</b>.</li>`}</ul>`}</div>
        <div class="hbtn">${btns.map(([, x], j) => `<button class="btn ${j === sel ? 'sel' : ''}" data-i="${j}">${x}</button>`).join('')}</div>`;
      const box = el.querySelector('.cin'); if (box) { box.appendChild(inp); inp.value = val; live(); }
    };
    const close = ok => { if (over) return; over = true; hush(); popModal(m); inp.blur(); keep(); el.remove(); res(ok); };
    const act = k => {
      if (over) return; if (view === 'edit') val = inp.value;
      if (k === 'close') return close(true); if (k === 'quit') return close(false);
      if (k === 'words') words = !words;
      if (k === 'edit') { view = 'edit'; msg = ''; }
      if (k === 'check') {
        val = liveText(val + '\n').trim(); r = readText(t, val); inp.blur();
        if (!r.ss.length) { msg = val ? 'Eso no está en japonés. Puedes escribir en romaji: <b>watashi</b> → わたし.' : 'Escribe algo primero. Si no sabes por dónde empezar, mira las palabras útiles.'; sfx('bump'); return render(); }
        rev++; view = 'check'; sel = 0; keep();
      }
      if (k === 'end') { view = 'end'; sel = 0; const h = S.escrito = S.escrito || {}, x = h[t.id] = h[t.id] || { n: 0, b: 0, r: 0 }; x.n++; x.b = Math.max(x.b, r.hit.filter(Boolean).length); if (r.reto) x.r = 1; x.d = dayKey(); x.t = val.slice(0, TEXTO_MAX); S.xp += 5 + (r.ok ? 3 : 0) + (rev > 1 ? 2 : 0) + (r.reto ? 2 : 0); keep(); if (S.opts.sound) sfx('ok'); }
      else sfx('sel');
      render(); { const y = k === 'words' && words && el.querySelector('.cmod'); el.querySelector('.cscroll').scrollTop = y ? y.offsetTop - 40 : 0; } if (k === 'edit' && !TOUCH) inp.focus();
    };
    const m = { key(k) {
      if (over) return; const n = btns.length;
      if (k === 'b') return view === 'check' ? act('edit') : act(view === 'end' ? 'close' : 'quit');
      if (k === 'a') { if (sel < 0) { if (view === 'edit') inp.focus(); return; } return act(btns[sel][0]); }
      if (k === 'left') sel = sel <= 0 ? n - 1 : sel - 1; else if (k === 'right') sel = (sel + 1) % n;
      else if (k === 'up' || k === 'down') { const s = el.querySelector('.cscroll'), y = s.scrollTop; s.scrollTop += k === 'up' ? -90 : 90; if (s.scrollTop !== y) return; if (k === 'up' && view === 'edit') { sel = -1; [...el.querySelectorAll('.hbtn .btn')].forEach(b => b.classList.remove('sel')); inp.focus(); return; } if (sel < 0) sel = 0; }
      else return; if (view === 'edit') val = inp.value; const s = el.querySelector('.cscroll'), y = s.scrollTop; sfx('sel'); render(); el.querySelector('.cscroll').scrollTop = y;
    } };
    inp.addEventListener('compositionstart', () => { comp = true; }); inp.addEventListener('compositionend', () => { comp = false; val = inp.value; live(); });
    inp.addEventListener('input', e => { if (comp || e.isComposing) return; const a = inp.value, i = inp.selectionStart, b = liveText(a.slice(0, i)), rest = a.slice(i); if (b + rest !== a) { inp.value = b + rest; inp.setSelectionRange(b.length, b.length); } val = inp.value; live(); });
    inp.addEventListener('keydown', e => { if (e.isComposing || e.keyCode === 229) return; if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); e.stopPropagation(); if (!e.repeat) act('check'); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); val = inp.value; inp.blur(); sel = 0; render(); } });
    el.onclick = e => { if (e.target.closest('.spk')) return; const b = e.target.closest('[data-i]'); if (b) { sel = +b.dataset.i; act(btns[sel][0]); } };
    // si se cierra el juego a medias, el borrador ya está guardado
    const hide = () => { if (over) return document.removeEventListener('visibilitychange', hide); if (document.hidden && view === 'edit') { val = inp.value; keep(); } }; document.addEventListener('visibilitychange', hide);
    pushModal(m); render(); if (!TOUCH) inp.focus();
  });
}
async function doTema(t) {
  for (;;) {
    const x = temaDone(t.id);
    if (x) { const c = await choose(['✍️ Escribirlo otra vez', '📄 Mi último texto y el modelo', 'Volver'], { cls: 'menu', prompt: { es: `📝 <b>${jpHTML(t.jp)}</b><br>${esc(t.sit)}` } }); if (c === 1) { await showOverlay('panel lread', `<h2>📝 ${jpHTML(t.jp)}</h2>${sentHTML(readText(t, x.t || ''))}<h3>Un modelo</h3>${modelHTML(t)}<button class="close">✖</button>`); continue; } if (c !== 0) return; }
    if (await writeText(t)) checkRank(); return;
  }
}
const TEXT_RULE = () => `<h2>📝 Cómo funciona</h2><div class="pcard"><b>Escribe con tus palabras</b> tres o más frases. Vale en romaji, que se convierte solo, o con el teclado japonés. Las marcas se encienden cuando reconozco cada idea.</div><div class="pcard"><b>Qué reviso</b>: las ideas que se piden, los errores más frecuentes de un hispanohablante, la mezcla de tonos y cómo se unen las frases.</div><div class="pcard"><b>Qué no puedo ver</b>: no soy una persona. Si no señalo nada, no quiere decir que esté perfecto. Por eso al final comparas con un modelo; y si conoces a alguien que hable japonés, enséñaselo.</div><div class="pcard"><b>Corrige antes de ver el modelo</b>: reescribir tu propia frase es lo que más enseña.</div><div class="pcard"><b>Nada sale de aquí</b>: tu último texto de cada tema se guarda solo en este aparato.</div><button class="close">✖</button>`;
async function textMenu() {
  if (S.level < 1) return say({ who: 'Sakura', es: 'Los textos empiezan en <b>N5</b>. Primero, las sílabas: ya falta menos.' });
  if (!S.flags.escrito) { S.flags.escrito = true; save(); await say([{ who: 'Sakura', es: 'Aquí escribes <b>textos cortos</b>: un mensaje, una nota, una entrada de diario…' }, { who: 'Sakura', es: 'Yo reviso las ideas y los errores más frecuentes. No los veo todos, así que después lo comparas con un modelo.' }]); }
  let L = Math.min(5, S.level);
  await withMusic('silencio', async () => {
    for (let i = 0;;) {
      const l = temasOf(L), more = S.level > 1, c = await choose([...l.map(t => { const d = temaDone(t.id); return `${d ? (d.b >= t.ideas.length ? '✅' : '☑️') : '📝'} ${jpHTML(t.jp)}<small>${esc(t.tipo)} · ${esc(t.es)}${d && d.r ? ' · ⭐ reto' : ''}${S.borrador && S.borrador.id === t.id ? ' · ✏️ borrador' : ''}</small>`; }), ...(more ? ['Cambiar de nivel'] : []), '📘 Cómo funciona', 'Volver'], { cls: 'menu texts', start: i, prompt: { es: `📝 <b>Textos cortos · ${LEVELS[L].tag}</b>` } });
      if (l[c]) { i = c; await doTema(l[c]); } else if (more && c === l.length) { const k = await choose(Array.from({ length: Math.min(5, S.level) }, (_, j) => LEVELS[j + 1].tag), { cls: 'menu', start: L - 1 }); if (k >= 0) { L = k + 1; i = 0; } }
      else if (c === l.length + (more ? 1 : 0)) await showOverlay('panel lread rule', TEXT_RULE()); else return;
    }
  });
}
