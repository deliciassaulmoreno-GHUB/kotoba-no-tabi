'use strict';
// ============================================================
//  HABLAR EN VOZ ALTA: oír, repetir, grabarse y compararse.
//  La grabación vive en memoria hasta la frase siguiente: ni se guarda ni sale del aparato.
//  Quien habla se valora a sí mismo; nada de esto toca las estrellas.
// ============================================================
const canRec = () => S.opts.mic !== false && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
const REC_MAX = 15;                                     // segundos

// ---------- 1. Grabar ----------
let REC = null;                                         // grabación en curso
function recStop(cancel) { const r = REC; if (!r) return; if (cancel) r.dead = true; if (r.mr && r.mr.state !== 'inactive') r.mr.stop(); else if (cancel) recFree(r); }
function recFree(r) { clearTimeout(r.t); if (r.st) r.st.getTracks().forEach(t => t.stop()); if (REC === r) REC = null; }   // el micrófono se suelta siempre
// Devuelve el audio decodificado; null si se cancela. onStart avisa cuando de verdad está grabando
async function record1(max, onStart) {
  recStop(true); hush(); const r = REC = { dead: false };
  try {
    r.st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } });
    if (r.dead) { recFree(r); return null; }
    const parts = [], apple = /^((?!chrome|android|crios).)*safari/i.test(navigator.userAgent) || /iphone|ipad/i.test(navigator.userAgent), type = (apple ? ['audio/mp4', 'audio/webm;codecs=opus'] : ['audio/webm;codecs=opus', 'audio/mp4']).find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
    r.mr = new MediaRecorder(r.st, type ? { mimeType: type } : {});
    const blob = await new Promise((ok, no) => {
      r.mr.ondataavailable = e => { if (e.data && e.data.size) parts.push(e.data); };
      r.mr.onstop = () => ok(new Blob(parts, { type: r.mr.mimeType || type || '' })); r.mr.onerror = e => no(e.error || new Error('grabadora'));
      r.mr.start(); r.t = setTimeout(() => recStop(), max * 1000); onStart();
    });
    recFree(r); if (r.dead) return null;
    return await decode(await blob.arrayBuffer());
  } catch (e) { recFree(r); if (r.dead) return null; throw e; }
}
const decode = ab => new Promise((ok, no) => { const p = audioCtx().decodeAudioData(ab, ok, no); if (p && p.catch) p.catch(no); });
document.addEventListener('visibilitychange', () => { if (document.hidden) recStop(true); }); addEventListener('pagehide', () => recStop(true));

// ---------- 2. Analizar (aquí mismo, sin conexión) ----------
// recorta los silencios de los lados; null si apenas hay sonido
function trimVoice(d, sr) {
  const w = Math.round(sr * .02), n = Math.floor(d.length / w), E = new Float32Array(n); let top = 0;
  for (let i = 0; i < n; i++) { let s = 0; for (let j = i * w; j < i * w + w; j++) s += d[j] * d[j]; E[i] = Math.sqrt(s / w); }
  const srt = [...E].sort((a, b) => a - b); top = srt[Math.floor(n * .97)] || 0; const floor = srt[Math.floor(n * .1)] || 0, th = Math.max(.004, top * .1, Math.min(floor * 2.5, top * .4));
  if (top < .008) return null;
  // un golpe suelto (el toque en la pantalla) no cuenta: hacen falta 80 ms seguidos de voz
  const on = i => i >= 0 && i + 3 < n && E[i] > th && E[i + 1] > th && E[i + 2] > th && E[i + 3] > th; let a = 0, b = n - 4; while (a < n && !on(a)) a++; while (b > a && !on(b)) b--;
  if (a >= n) return null; return d.subarray(Math.max(0, (a - 3) * w), Math.min(d.length, (b + 9) * w));
}
// melodía: semitonos respecto a la nota media, un punto cada 10 ms (null donde no hay voz)
function melody(d0, sr0) {
  const k = Math.max(1, Math.round(sr0 / 11025)), sr = sr0 / k, n = Math.floor(d0.length / k), d = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < k; j++) s += d0[i * k + j]; d[i] = s / k; }
  const W = Math.round(sr * .04), hop = Math.round(sr * .01), lo = Math.floor(sr / 420), hi = Math.ceil(sr / 75), f = []; let top = 0;
  for (let i = 0; i < n; i++) top = Math.max(top, Math.abs(d[i]));
  for (let p = 0; p + W + hi + 1 < n; p += hop) {
    let e0 = 0; for (let i = 0; i < W; i++) e0 += d[p + i] * d[p + i]; if (Math.sqrt(e0 / W) < top * .06) { f.push(null); continue; }
    const c = new Float32Array(hi + 2); let best = 0, e1 = 0; for (let i = 0; i < W; i++) e1 += d[p + lo - 1 + i] ** 2;
    for (let g = lo - 1; g <= hi + 1; g++) { let s = 0; for (let i = 0; i < W; i++) s += d[p + i] * d[p + i + g]; c[g] = s / Math.sqrt(e0 * e1 + 1e-12); if (g >= lo && g <= hi && c[g] > best) best = c[g]; e1 += d[p + g + W] ** 2 - d[p + g] ** 2; }
    let g = 0; if (best > .6) for (let i = lo; i <= hi; i++) if (c[i] > best * .92 && c[i] >= c[i - 1] && c[i] >= c[i + 1]) { g = i; break; }   // el primer pico alto evita saltar de octava
    f.push(g ? sr / g : null);
  }
  const v = f.filter(Boolean).sort((a, b) => a - b); if (v.length < 12) return null; const mid = v[v.length >> 1];
  const st = f.map(x => { if (!x) return null; const s = 12 * Math.log2(x / mid); return Math.abs(s) > 10 ? null : s; });
  return st.map((x, i) => { if (x === null) return null; const l = st.slice(Math.max(0, i - 3), i + 4).filter(y => y !== null).sort((a, b) => a - b); return l.length < 4 ? null : l[l.length >> 1]; });
}
const spread = m => { const v = m.filter(x => x !== null).sort((a, b) => a - b); return v.length ? v[Math.floor(v.length * .9)] - v[Math.floor(v.length * .1)] : 0; };
function toWav(d, sr) {
  const b = new DataView(new ArrayBuffer(44 + d.length * 2)), s = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); let top = .01; for (const x of d) top = Math.max(top, Math.abs(x)); const g = Math.min(12, .85 / top);
  s(0, 'RIFF'); b.setUint32(4, 36 + d.length * 2, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, sr, true); b.setUint32(28, sr * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, 'data'); b.setUint32(40, d.length * 2, true);
  for (let i = 0; i < d.length; i++) b.setInt16(44 + i * 2, d[i] * g * 32767, true); return new Blob([b.buffer], { type: 'audio/wav' });
}
const analyse = buf => { const d = trimVoice(buf.getChannelData(0), buf.sampleRate); return d && { d, sr: buf.sampleRate, sec: d.length / buf.sampleRate, mel: melody(d, buf.sampleRate) }; };
// la frase modelo, analizada igual; null si no está grabada
async function modelOf(jp, who) {
  const v = voiceOf(jp, who); if (!v) return null;
  try { const b = await getPack(v[0]); return analyse(await decode(b.slice(v[1], v[1] + v[2]))); } catch (e) { return null; }
}
const playing = n => n === sayN && (!VOX.paused && !VOX.ended || !!(window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)));
// dice la frase y espera a que acabe; false si otra voz la ha cortado
async function sayWait(jp, who) { const p = speak(jp, who), n = sayN; await p; await sleep(80); while (playing(n)) await sleep(60); return n === sayN; }
async function playMine(a) {
  const n = ++sayN; VOX.pause(); if (voxURL) URL.revokeObjectURL(voxURL); VOX.src = voxURL = URL.createObjectURL(toWav(a.d, a.sr)); VOX.defaultPlaybackRate = VOX.playbackRate = 1;
  try { await VOX.play(); } catch (e) { return false; } while (playing(n)) await sleep(60); return n === sayN;
}
function melodySVG(a, b) {
  const W = 300, H = 74, y = s => (H / 2 - Math.max(-8, Math.min(8, s)) * 4).toFixed(1), path = m => { let o = '', pen = false; m.forEach((s, i) => { if (s === null) { pen = false; return; } if (pen && Math.abs(s - m[i - 1]) > 4) pen = false; o += `${pen ? 'L' : 'M'}${(i / (m.length - 1) * W).toFixed(1)} ${y(s)}`; pen = true; }); return o; };
  return `<svg class="melo" viewBox="0 0 ${W} ${H}" role="img" aria-label="Melodía del modelo y la tuya"><path d="${path(a)}" class="mm"/><path d="${path(b)}" class="mt"/></svg><div class="mleg"><i class="mm"></i>modelo <i class="mt"></i>tú</div>`;
}
function advice(mo, me, rate) {
  const out = [], r = me.sec / (mo.sec / rate);
  if (r > 1.5) out.push('Vas <b>más despacio</b> que el modelo. Es normal al principio: ahora prueba a decirla de un tirón.'); else if (r < .65) out.push('Te ha quedado <b>más corta</b>: mira que no falte ningún trozo, ni una vocal larga o una っ.'); else out.push('El <b>ritmo</b> se parece al del modelo.');
  if (mo.mel && me.mel && spread(mo.mel) > 3 && spread(me.mel) < spread(mo.mel) * .45) out.push('Suena algo <b>plana</b>: exagera las subidas y bajadas.');
  return out.join(' ');
}

// ---------- 3. La frase en pantalla ----------
const micMsg = e => (/NotAllowed|Security/.test(e.name) ? 'El micrófono no tiene permiso. Puedes practicar igual sin grabarte, o darlo en los ajustes del navegador.' : /NotFound|Overconstrained/.test(e.name) ? 'No encuentro ningún micrófono. Practica igual en voz alta.' : 'No se ha podido grabar. Prueba otra vez o practica sin grabarte.');
// it: { jp, es, who?, mode: 'rep' | 'vez' | 'es' | 'rol', cue? } → 'bien' | 'regular' | 'mal' | null (salir)
function askSpeak(it, header) {
  return new Promise(res => {
    const el = overlay('panel habla', ''), hide = it.mode === 'es'; let sel = 0, busy = '', me = null, mo = null, note = '', open = !hide, tried = false, over = false, btns = [], step = '';
    const text = () => (open && step !== 'ciego' ? jpHTML(it.jp) + (S.opts.romaji ? `<div class="ro">${esc(romaji(it.jp))}</div>` : '') : step === 'ciego' ? '<span class="hq">👂 Ahora sin mirar</span>' : '<span class="hq">¿Cómo lo dirías?</span>');
    const render = () => {
      if (over) return; const rec = busy === 'graba' || busy === 'pide';
      btns = rec ? [['stop', busy === 'pide' ? 'Pidiendo permiso…' : '⏹ Parar']] : [
        ...(it.mode === 'vez' ? [['vez', busy ? '⏹ Parar' : tried ? '🔁 Otra vez' : '▶️ Empezar']] : [...(open ? [['oir', '🔊 Modelo']] : []), ...(canRec() ? [['rec', me ? '🎙️ Otra vez' : '🎙️ Grabarme']] : []), ...(!open ? [['ver', '👁 Ver la respuesta']] : []), ...(me && open ? [['cmp', '⚖️ Comparar']] : [])]),
        ...(open && !busy && (tried || !canRec() || it.mode !== 'vez') ? [['mal', '😖 Me cuesta'], ['regular', '🙂 Casi'], ['bien', '😄 Bien']] : []), ['salir', busy || !open ? 'Salir' : '✖']];
      sel = Math.min(sel, btns.length - 1);
      const val = ['mal', 'regular', 'bien'], b = ([k, t], i) => `<button class="btn ${i === sel ? 'sel' : ''} ${k === 'stop' ? 'recording' : ''}" data-i="${i}">${t}</button>`, row = f => btns.map((x, i) => (f(x[0]) ? b(x, i) : '')).join('');
      el.innerHTML = `${header || ''}<div class="hbody"><div class="qp">${{ rep: 'Escucha y repite en voz alta', vez: 'Habla a la vez que la voz', es: 'Dilo en japonés', rol: `Te toca: eres <b>${esc(it.who || '')}</b>` }[it.mode]}</div>${it.cue ? `<div class="hcue"><b>${esc(it.cue.who || '')}</b> ${jpHTML(it.cue.jp)} ${spkBtn(it.cue.jp, it.cue.who)}</div>` : ''}
        <div class="hjp">${text()}</div><div class="hes">${esc(it.es)}</div>${me && mo && open && me.mel && mo.mel ? melodySVG(mo.mel, me.mel) : ''}</div><div class="hnote">${note}</div>
        <div class="hbtn">${row(k => !val.includes(k) && (k !== 'salir' || !btns.some(x => x[0] === 'bien')))}</div>${btns.some(x => x[0] === 'bien') ? `<div class="hbtn hval"><span class="small">¿Qué tal te ha salido?</span>${row(k => val.includes(k) || k === 'salir')}</div>` : ''}`;
    };
    const go = k => { const i = btns.findIndex(b => b[0] === k); if (i >= 0) sel = i; };
    const end = r => { if (over) return; over = true; recStop(true); hush(); popModal(m); el.remove(); res(r); };
    const hear = async () => { await sayWait(it.jp, it.who); };
    async function compare() { busy = 'oye'; note = '🔊 Modelo…'; render(); if (await sayWait(it.jp, it.who) && !over) { note = '🗣️ Tú…'; render(); await sleep(150); if (!over) await playMine(me); } if (over || busy !== 'oye') return; busy = ''; note = mo ? advice(mo, me, rateOf(it.jp)) : ''; go('rec'); render(); }
    async function rec() {
      busy = 'pide'; note = ''; sel = 0; render(); let b;
      try { b = await record1(REC_MAX, () => { busy = 'graba'; note = '<span class="rdot"></span> Habla ahora'; render(); }); } catch (e) { busy = ''; note = micMsg(e); tried = true; return render(); }
      if (over) return; busy = ''; if (!b) { note = ''; return render(); }
      const a = analyse(b); if (!a) { note = 'Casi no te he oído. Acércate un poco al micrófono y prueba otra vez.'; go('rec'); return render(); }
      me = a; tried = true; mo = mo || await modelOf(it.jp, it.who); if (over) return;
      if (!open) { note = 'Grabado. Mira la respuesta y compárate.'; go('ver'); return render(); }
      compare();
    }
    // a la vez: oírla, decirla encima leyendo y decirla encima sin leer
    async function together() {
      busy = 'vez'; const run = tried = {}; for (const [s, t, w] of [['', '1 · Solo escucha', 500], ['', '2 · Habla <b>a la vez</b>', 900], ['', '3 · Otra vez, pegándote a la voz', 900], ['ciego', '4 · A la vez, <b>sin mirar</b>', 900]]) { step = s; note = t; render(); await sleep(w); if (over || tried !== run || !busy) return; if (!await sayWait(it.jp, it.who) || over || tried !== run || !busy) { if (!over && tried === run && busy) { busy = ''; step = ''; note = ''; render(); } return; } }
      busy = ''; step = ''; note = 'Hecho. Ahora prueba a decirla tú sin la voz.'; go('bien'); render();
    }
    const act = k => {
      if (k === 'salir') return end(null); if (k === 'stop') return busy === 'graba' ? recStop() : undefined; if (['bien', 'regular', 'mal'].includes(k)) return end(k);
      if (k === 'vez') { if (busy) { busy = ''; step = ''; note = ''; hush(); return render(); } return together(); }
      if (busy) { busy = ''; hush(); note = ''; }
      if (k === 'oir') { render(); return hear(); } if (k === 'rec') return rec(); if (k === 'cmp') return compare();
      if (k === 'ver') { open = true; tried = true; go('oir'); render(); return me ? compare() : hear(); }
    };
    const m = { key(k) {
      if (over) return; if (k === 'b') return end(null); if (k === 'a') { if (btns[sel]) act(btns[sel][0]); return; }
      if (k === 'left' || k === 'up') sel = (sel + btns.length - 1) % btns.length; else if (k === 'right' || k === 'down') sel = (sel + 1) % btns.length; else return; sfx('sel'); render();
    } };
    el.onclick = e => { if (e.target.closest('.spk')) return; const b = e.target.closest('[data-i]'); if (b) { sel = +b.dataset.i; act(btns[sel][0]); } };
    pushModal(m); render(); if (it.mode === 'rep') hear(); else if (it.cue) speak(it.cue.jp, it.cue.who);
  });
}

// ---------- 4. Qué se dice ----------
const spLen = t => spoken(t).length, SP_LEN = [6, 14, 20, 28, 36, 44];
// frases con voz grabada del nivel (o uno menos), primero de palabras ya vistas
function speakPool() {
  const L = S.level, ok = e => e.lvl <= Math.max(1, L) && e.lvl >= Math.min(3, L - 1);
  if (L === 0) { const sy = new Set(knownList(e => e.cat === 'kana').map(e => e.kana)), ws = VOCAB.filter(e => e.lvl <= 1 && /^[ぁ-んァ-ヶー]+$/.test(e.kana) && moras(e.kana).length >= 2 && voiceOf(sayOf(e))), kn = ws.filter(e => S.known[e.id] || moras(e.kana).every(m => sy.has(m))); return (kn.length >= 12 ? kn : ws.sort((a, b) => a.kana.length - b.kana.length).slice(0, 60)).map(e => ({ jp: sayOf(e), es: e.es, e })); }
  const l = VOCAB.concat(GRAMMAR).filter(e => e.ex && e.exEs && !e.lent && ok(e) && spLen(e.ex) <= SP_LEN[L] && spLen(e.ex) >= 4 && voiceOf(e.ex)), kn = l.filter(e => S.known[e.id]);
  return (kn.length >= 20 ? kn : l).map(e => ({ jp: e.ex, es: e.exEs, e }));
}
const speakDialogs = () => LECTURAS.filter(t => { const w = [...new Set(t.ls.map(l => l.who))]; return t.k === 'E' && !w.includes(null) && w.length === 2 && t.ls.length >= 4 && t.ls.length <= 12 && t.lvl <= Math.max(1, S.level) && t.lvl >= Math.max(1, S.level - 1) && t.ls.every(l => l.es); });
const habla = () => (S.habla = S.habla || { n: 0, d: '', hoy: 0 }), spokeToday = () => (S.habla && S.habla.d === dayKey() ? S.habla.hoy : 0);
function noteSpeak() { const h = habla(), d = dayKey(); if (h.d !== d) { h.d = d; h.hoy = 0; } h.n++; h.hoy++; logDay()[6]++; S.xp += 3; }
const spBar = (t, i, n) => `<div class="prog">${t} · ${i + 1} de ${n}<div class="pbar"><i style="width:${i / n * 100}%"></i></div></div>`;
async function speakSet(mode, title) {
  let list = shuffle(speakPool()).slice(0, 8).map(x => ({ ...x, mode })); if (!list.length) return say({ who: 'Sakura', es: 'Todavía no hay frases de tu nivel para esto.' });
  let done = 0, good = 0; const back = new Set();
  for (let i = 0; i < list.length; i++) {
    const r = await askSpeak(list[i], spBar(title, i, list.length)); if (!r) break; done++; if (r === 'bien') good++; noteSpeak();
    if (r === 'mal' && !back.has(list[i].jp)) { back.add(list[i].jp); list.push(list[i]); }   // la que cuesta vuelve al final
  }
  save(); checkRank(); if (done) await say({ who: 'Sakura', es: `Has dicho <b>${done}</b> ${done === 1 ? 'frase' : 'frases'} en voz alta${good ? `, ${good} con soltura` : ''}. Hoy llevas ${spokeToday()}.` });
}
async function speakRole() {
  const all = speakDialogs(); if (!all.length) return say({ who: 'Sakura', es: 'Todavía no hay diálogos de tu nivel para esto.' });
  const ts = shuffle(all).slice(0, 5), c = await choose([...ts.map(t => `${LEVELS[t.lvl].tag} · ${jpHTML(t.title)}<small>${esc(t.es)}</small>`), 'Volver'], { cls: 'menu texts', prompt: { es: '¿Qué diálogo hacemos?' } }), t = ts[c]; if (!t) return;
  const who = [...new Set(t.ls.map(l => l.who))], w = await choose([...who, 'Volver'], { cls: 'menu', prompt: { es: '¿Quién quieres ser? La otra persona te contesta con su voz.' } }); if (!who[w]) return;
  const el = overlay('panel lread', ''), out = [];
  try {
    el.innerHTML = `<h2>🎭 ${jpHTML(t.title)}</h2><div class="small">Primero, escúchalo entero. Pulsa para seguir cuando quieras.</div>${t.ls.map(l => `<div class="lt"><span class="lwho">${esc(l.who)}</span><div class="ljp">${l.who === who[w] ? `<b>${jpHTML(l.jp)}</b>` : jpHTML(l.jp)}</div><div class="exe">${esc(l.es)}</div></div>`).join('')}<button class="close">✖</button>`;
    el.addEventListener('click', e => { if (!e.target.closest('.spk')) press('a'); }); playText(t); await waitKey(['a', 'b'], el); hush();
  } finally { el.remove(); }
  const mine = t.ls.filter(l => l.who === who[w]).length; let k = 0;
  for (let i = 0; i < t.ls.length; i++) {
    const l = t.ls[i]; if (l.who !== who[w]) { const last = !t.ls.slice(i + 1).some(x => x.who === who[w]); if (last || (t.ls[i + 1] && t.ls[i + 1].who !== who[w])) await lineShow(l); continue; }
    const p = t.ls[i - 1], r = await askSpeak({ ...l, mode: 'rol', cue: p && p.who !== who[w] ? p : null }, spBar('Diálogo', k++, mine)); if (!r) { save(); return; } out.push(r); noteSpeak();
  }
  save(); checkRank(); await say({ who: 'Sakura', es: `¡Diálogo hecho! ${out.filter(x => x === 'bien').length} de ${mine} intervenciones con soltura. Prueba ahora con el otro papel.` });
}
async function lineShow(l) { const el = overlay('panel habla', `<div class="hbody"><div class="qp"><b>${esc(l.who)}</b></div><div class="hjp">${jpHTML(l.jp)}</div><div class="hes">${esc(l.es)}</div></div><div class="small">▼</div>`); el.addEventListener('click', () => press('a')); speak(l.jp, l.who); await waitKey(['a', 'b'], el); hush(); el.remove(); }
const SPEAK_RULE = () => `<h2>🗣️ Hablar en voz alta</h2><div class="pcard"><b>Un ritmo de golpes iguales</b>: cada kana dura lo mismo. Las vocales largas, la ん y la っ pequeña ocupan su propio golpe: きって son tres; おばあさん, cinco.</div><div class="pcard"><b>Subir y bajar, no golpear</b>: en español una sílaba suena más fuerte; en japonés, lo que cambia es el tono, más alto o más bajo.</div><div class="pcard"><b>Vocales mudas</b>: la «i» y la «u» casi desaparecen entre sonidos sordos o al final. です suena «des» y すき, «ski».</div><div class="pcard"><b>La r</b> es un toque suave, como en «cara», nunca como en «perro». <b>ふ</b> se sopla con los labios, sin morder como la «f». <b>じ</b> se parece a la «y» fuerte de «yo», no a la «j».</div><div class="pcard"><b>Tu voz se queda aquí</b>: la grabación solo está en la memoria del aparato, desaparece al pasar de frase y no se envía a ningún sitio.</div><div class="small">Las líneas de melodía son una orientación, no una nota: si el ruido o el micrófono despistan, fíate de tu oído.</div>`;
async function speakMenu() {
  if (!S.flags.hablar) { S.flags.hablar = true; save(); await say([{ who: 'Sakura', es: 'Aquí se habla <b>en voz alta</b>: escuchas, repites y, si quieres, te grabas para compararte.' }, { who: 'Sakura', es: 'La grabación se queda en este aparato, solo mientras la usas, y <b>no se envía a nadie</b>. Al pulsar «Grabarme», el navegador te pedirá permiso para el micrófono.' }]); }
  await withMusic('silencio', async () => {
    for (let i = 0;;) {
      const n = spokeToday(), c = await choose(['🔁 Escuchar y repetir', '👥 A la vez que la voz', '💭 Del español al japonés', '🎭 Hacer un papel', '📘 Consejos', `🎙️ Grabarme: ${S.opts.mic === false ? 'No' : 'Sí'}`, 'Volver'], { cls: 'menu', start: i, prompt: { es: `🗣️ <b>Hablar en voz alta</b>${n ? `<br>Hoy: ${n} ${n === 1 ? 'frase' : 'frases'}` : ''}` } });
      if (c >= 0) i = c; if (c === 0) await speakSet('rep', 'Repetir'); else if (c === 1) await speakSet('vez', 'A la vez'); else if (c === 2) await speakSet('es', 'Del español'); else if (c === 3) await speakRole();
      else if (c === 4) await showOverlay('panel lread rule', SPEAK_RULE() + '<button class="close">✖</button>'); else if (c === 5) { S.opts.mic = S.opts.mic === false; save(); } else return;
    }
  });
}
