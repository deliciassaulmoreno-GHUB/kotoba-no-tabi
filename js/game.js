'use strict';
// ============================================================
//  Kotoba no Tabi (言葉の旅) — motor del juego
// ============================================================
const W = 240, H = 160, VW = 15, VH = 10;
// se dibuja a 240×160, como la GBA, y se amplía ×4 sin suavizar
const out = document.getElementById('screen'), K = 4;
out.width = W * K; out.height = H * K;
const octx = out.getContext('2d'); octx.imageSmoothingEnabled = false;
const cv = mkCanvas(W, H), ctx = cv.getContext('2d'); ctx.imageSmoothingEnabled = false;

const $ = s => document.querySelector(s);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const MAPV = 2, HOME = { map: 'asakusa', x: 23, y: 16 }; // versión de los mapas y posada inicial
let S = null; // partida guardada
const G = { scene: 'title', map: null, mapId: null, mv: null, busy: false, lock: false, t: 0, battle: null, tr: null, pass: null, fade: 0, stepN: 0, petals: [] };

// ============================================================
//  TEXTO JAPONÉS: furigana, romaji, voz, sonido
// ============================================================
const lvl = () => (S ? S.level : 1);
const RUBY_RE = /\{([^|}]+)\|([^}]+)\}/g;
function jpHTML(t) {
  return String(t).replace(RUBY_RE, (m, k, r) => lvl() === 0 ? r : (S && !S.opts.furigana ? k : `<ruby>${k}<rt>${r}</rt></ruby>`));
}
const reading = t => String(t).replace(RUBY_RE, '$2');

const KR = { あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o', か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no', は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo', ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', を: 'o', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po', ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゔ: 'vu' };
const FOREIGN = { ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', てぃ: 'ti', でぃ: 'di', うぃ: 'wi', うぇ: 'we', うぉ: 'wo', しぇ: 'she', ちぇ: 'che', じぇ: 'je' };
const SMALL = { ゃ: 'ya', ゅ: 'yu', ょ: 'yo' };
const PUNCT = { '。': '. ', '、': ', ', '！': '! ', '？': '? ', '「': '"', '」': '"', '　': ' ', '〜': '~', '…': '...', '・': ' ' };
function toHira(c) { const n = c.charCodeAt(0); return (n >= 0x30A1 && n <= 0x30F6) ? String.fromCharCode(n - 0x60) : c; }
function romaji(text) {
  const s = [...reading(text)].map(toHira);
  let out = '', dbl = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i], nx = s[i + 1];
    if (c === 'っ') { dbl = true; continue; }
    if (c === 'ー') { const m = out.match(/[aeiou]$/); if (m) out += m[0]; continue; }
    let r = KR[c];
    if (r === undefined) { out += PUNCT[c] ?? c; dbl = false; continue; }
    if (nx && FOREIGN[c + nx]) { r = FOREIGN[c + nx]; i++; }
    else if (nx && SMALL[nx]) { const sm = SMALL[nx]; r = /^(sh|ch|j)i$/.test(r) ? r.slice(0, -1) + sm.slice(1) : r.slice(0, -1) + sm; i++; }
    const endWord = nx === undefined || /[ 　、。！？]/.test(nx);
    if (c === 'は' && i > 0 && endWord) r = 'wa';
    if (c === 'へ' && i > 0 && endWord) r = 'e';
    if (dbl) { out += r.startsWith('ch') ? 't' : r[0]; dbl = false; }
    out += r;
  }
  return out.replace(/ +/g, ' ').trim();
}

// romaji de una palabra suelta (con macrones, como en los letreros de Japón)
function wordRomaji(e) {
  if (e.kana === 'こんばんは') return 'konbanwa';
  if (e.kana === 'みずうみ') return 'mizuumi';
  const verb = /う$/.test(e.jp), k = (verb ? e.kana.slice(0, -1) : e.kana).replace(/ん(?=[あいうえおやゆよ])/g, "ん'");
  const long = /ー/.test(k);
  let r = romaji(k + '*').slice(0, -1).replace(/ou|oo/g, 'ō').replace(/uu/g, 'ū');
  if (long) r = r.replace(/aa/g, 'ā').replace(/ii/g, 'ī').replace(/ee/g, 'ē');
  return r + (verb ? 'u' : '');
}
[...VOCAB, ...KANJI].forEach(e => { if (!e.romaji) e.romaji = wordRomaji(e); });

// De las voces japonesas del dispositivo se elige la más natural. iOS también ofrece voces sintéticas antiguas
// (Eddy, Flo, Grandma...), que suenan robóticas y salen antes por orden alfabético.
let jaVoice = null;
function voiceScore(v) {
  const n = `${v.name} ${v.voiceURI}`;
  return (/eloquence|\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i.test(n) ? -100 : 0) + (/premium|natural|neural|siri/i.test(n) ? 40 : 0)
    + (/enhanced|mejorada|拡張/i.test(n) ? 30 : 0) + (/google|online/i.test(n) ? 20 : 0) + (/kyoko|o-?ren|nanami/i.test(n) ? 10 : 0) + (/compact/i.test(n) ? -5 : 0);
}
function loadVoices() { try { jaVoice = speechSynthesis.getVoices().filter(v => /^ja/i.test(v.lang || '')).sort((a, b) => voiceScore(b) - voiceScore(a))[0] || null; } catch (e) { } }
if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
// Las frases se leen con sus kanji y sin espacios: en kana y a trozos, la voz pierde la entonación.
// Lo que va solo en kana conserva los espacios, que marcan dónde acaba cada palabra.
function spoken(t) {
  const p = String(t).replace(RUBY_RE, '$1').replace(/<[^>]*>|\(.*?\)|[＿〜]/g, '');
  return (/[一-龯]/.test(p) ? p.replace(/([、。！？])\s+/g, '$1').replace(/[ 　]+/g, '') : p).trim();
}
// Texto que hay que decir de una entrada: las palabras llevan su lectura, porque un mismo kanji puede leerse de varias formas
const sayOf = e => e.cat === 'grammar' ? e.ex : e.jp === e.kana ? e.jp : `{${e.jp}|${e.kana}}`;
const ONE_RUBY = /^\{([^|}]+)\|([^}]+)\}$/;

// ---------- Voces grabadas (VOICEVOX) ----------
// js/voces.js: por cada paquete de audio/ una línea «#nombre nivel» y, debajo, «clave<tab>bytes» de cada audio, en orden.
const VOICES = new Map(), PACKS = [], PACK_LVL = [], PACK_SIZE = [], PACKS_MEM = 12, VOICE_CACHE = 'kotoba-voces', packs = {};
if (typeof VOICE_INDEX === 'string') {
  let off = 0;
  for (const l of VOICE_INDEX.trim().split('\n')) {
    if (l[0] === '#') { const [name, l1] = l.slice(1).split(' '); PACKS.push(name); PACK_LVL.push(+l1 || 0); PACK_SIZE.push(0); off = 0; continue; }
    const [k, n] = l.split('\t'), same = n[0] === '=';      // «=clave»: el mismo audio que otra
    if (same) VOICES.set(k, VOICES.get(n.slice(1))); else { VOICES.set(k, [PACKS.length - 1, off, +n]); off += +n; PACK_SIZE[PACKS.length - 1] = off; }
  }
}
const packURL = i => `audio/${PACKS[i]}.bin`;
// Un paquete solo vale entero: si llega cortado o es otra cosa, ni se usa ni se guarda
async function fetchPack(i, c) {
  const r = await fetch(packURL(i)); if (!r.ok) throw new Error('voces ' + r.status);
  const b = await r.arrayBuffer(); if (b.byteLength !== PACK_SIZE[i]) throw new Error('voces incompletas');
  if (c) await c.put(packURL(i), new Response(b.slice(0))).catch(() => { });
  return b;
}
let packUse = [];                                             // en memoria, solo los últimos usados
function getPack(i) {
  packUse = [...packUse.filter(x => x !== i), i]; while (packUse.length > PACKS_MEM) delete packs[packUse.shift()];
  return packs[i] = packs[i] || (async () => {
    const c = window.caches ? await caches.open(VOICE_CACHE).catch(() => null) : null, r = c && await c.match(packURL(i));
    if (r) { const b = await r.arrayBuffer(); if (b.byteLength === PACK_SIZE[i]) return b; await c.delete(packURL(i)); }
    return fetchPack(i, c);
  })().catch(e => { delete packs[i]; throw e; });
}
// Se descargan de fondo, poco a poco, para poder jugar sin conexión: solo las que hacen falta en el nivel de la partida
// (las demás, al usarlas o al subir de nivel). Las de versiones antiguas se borran.
let packsReady = 0, packsBusy = false;
const packsWanted = () => { const L = (S || loadSave() || {}).level ?? 1; return PACKS.map((_, i) => i).filter(i => PACK_LVL[i] <= L + 1); };
async function downloadVoices() {
  if (!window.caches || !PACKS.length || packsBusy) return;
  packsBusy = true;
  try {
    const c = await caches.open(VOICE_CACHE), want = new Set(PACKS.map((_, i) => new URL(packURL(i), location.href).href));
    for (const r of await c.keys()) if (!want.has(r.url)) await c.delete(r);
    packsReady = 0;
    for (const i of packsWanted()) { if (!await c.match(packURL(i))) await fetchPack(i, c); packsReady++; }
    await downloadMusic();
  } catch (e) { } finally { packsBusy = false; }
}
if (location.protocol === 'https:' && !(navigator.connection && navigator.connection.saveData)) { setTimeout(downloadVoices, 4000); addEventListener('online', downloadVoices); }

const VOX = new Audio(); let voxURL = '', sayN = 0;
// Velocidad de la voz: a quien empieza se le habla más despacio (N5, y algo menos en N4). El tono no cambia.
const VSPEEDS = ['según tu nivel', 'lenta', 'normal'], voiceSlow = () => { if (G.vrate) return G.vrate; const o = (S && S.opts.vspeed) || 0; return o === 1 ? .8 : o === 2 || !S ? 1 : [.82, .82, .9][G.voiceL ?? S.level] || 1; };
VOX.preservesPitch = VOX.webkitPreservesPitch = VOX.mozPreservesPitch = true;
// las sílabas sueltas ya están grabadas despacio
const rateOf = t => { const r = voiceSlow(), one = String(t).match(ONE_RUBY); return (one ? one[2] : spoken(t)).length < 3 ? Math.max(r, .92) : r; };
function deviceVoice(t) {
  try {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel(); loadVoices();
    const one = String(t).match(ONE_RUBY), text = one ? one[2] : spoken(t), u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP'; if (jaVoice) u.voice = jaVoice; u.rate = (text.length > 8 ? .95 : .85) * rateOf(t);
    speechSynthesis.speak(u);
  } catch (e) { }
}
function voiceOf(t, who) {
  const one = String(t).match(ONE_RUBY), k = one ? `${one[1]}|${one[2]}` : spoken(t);
  return (who && VOICES.get(`${who}：${k}`)) || VOICES.get(k);
}
// Suena la voz grabada; la del dispositivo solo queda para lo que no esté grabado o no se pueda descargar
async function speak(t, who) {
  const n = ++sayN, v = voiceOf(t, who);
  VOX.pause(); try { speechSynthesis.cancel(); } catch (e) { }
  if (!v) return deviceVoice(t);
  try {
    const buf = await Promise.race([getPack(v[0]), new Promise((_, no) => setTimeout(() => no(new Error('lento')), 5000))]);
    if (n !== sayN) return;
    if (voxURL) URL.revokeObjectURL(voxURL);
    VOX.src = voxURL = URL.createObjectURL(new Blob([buf.slice(v[1], v[1] + v[2])], { type: 'audio/mpeg' }));
    VOX.defaultPlaybackRate = VOX.playbackRate = rateOf(t);
    await VOX.play();
  } catch (e) { if (n === sayN && e.name !== 'AbortError') deviceVoice(t); }
}

const hush = () => { sayN++; VOX.pause(); try { speechSynthesis.cancel(); } catch (e) { } };
// Un texto entero, línea a línea; cualquier otra voz (o hush) lo corta
async function playText(t) {
  for (const l of t.ls) {
    const p = speak(l.jp, l.who), n = sayN; await p;
    do await sleep(120); while (n === sayN && (!VOX.paused && !VOX.ended || (window.speechSynthesis && speechSynthesis.speaking)));
    if (n !== sayN) return;
    await sleep(250 / voiceSlow() ** 4); if (n !== sayN) return;
  }
}

let AC = null;
const SFX = { sel: [[880, .04]], ok: [[660, .08], [880, .08], [1320, .14]], ko: [[220, .14], [150, .22]], hit: [[300, .05], [150, .08]],
  learn: [[523, .08], [659, .08], [784, .08], [1047, .16]], heal: [[523, .1], [659, .1], [784, .1], [1047, .1], [1319, .22]],
  enc: [[440, .06], [330, .06], [440, .06], [330, .06], [523, .14]], stamp: [[392, .1], [523, .1], [659, .1], [784, .32]], bump: [[90, .06]], door: [[180, .05], [240, .07]] };
function sfx(type) {
  if (S && !S.opts.sound) return;
  try {
    audioCtx();
    let t = AC.currentTime;
    for (const [f, d] of SFX[type] || []) {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = 'square'; o.frequency.value = f;
      g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d); t += d * .9;
    }
  } catch (e) { }
}

// ============================================================
//  ENTRADA (teclado + táctil) y pila de modales
// ============================================================
const KEYMAP = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  KeyZ: 'a', Enter: 'a', Space: 'a', KeyX: 'b', Escape: 'b', Backspace: 'b', KeyM: 'start', Tab: 'start' };
const DIRK = ['up', 'down', 'left', 'right'];
const held = {};
const TOUCH = matchMedia('(pointer: coarse)').matches;
const modals = [];
const pushModal = m => modals.push(m);
const popModal = m => { const i = modals.indexOf(m); if (i >= 0) modals.splice(i, 1); };

function press(k) {
  const top = modals[modals.length - 1];
  if (top) return top.key(k);
  if (G.scene === 'map' && !G.busy) mapPress(k);
}
document.addEventListener('keydown', e => {
  if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) { if (e.key === 'Escape') e.target.blur(); return; }
  if (e.key === 'Shift') held.run = true;
  if ((e.code === 'KeyQ' || e.code === 'KeyE') && !e.repeat && !modals.length) TRES.turn(e.code === 'KeyQ' ? -1 : 1);   // girar la cámara (vista 3D)
  const k = KEYMAP[e.code]; if (!k) return;
  e.preventDefault(); held[k] = held[k] || performance.now();
  if (e.repeat && !DIRK.includes(k)) return;
  press(k);
});
addEventListener('blur', () => { for (const k in held) held[k] = false; });   // al cambiar de ventana no llega el keyup
document.addEventListener('keyup', e => { if (e.key === 'Shift') held.run = false; const k = KEYMAP[e.code]; if (k) held[k] = false; });
document.querySelectorAll('.giro').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (!modals.length) TRES.turn(+b.dataset.g); }));
// Cruceta: se puede deslizar el pulgar de una flecha a otra sin levantarlo, como en una consola
let padDir = null, padId = 0, padRep = 0;
{
  const dp = $('.dpad'), way = e => {
    const r = dp.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, a = Math.abs(x), b = Math.abs(y);
    return a > b * 1.25 ? (x < 0 ? 'left' : 'right') : b > a * 1.25 ? (y < 0 ? 'up' : 'down') : padDir || (a > b ? (x < 0 ? 'left' : 'right') : y < 0 ? 'up' : 'down');   // en la diagonal se queda la que había
  };
  const set = k => {
    if (k === padDir) return;
    if (padDir) held[padDir] = false;
    padDir = k; dp.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
    if (k) { held[k] = performance.now(); padRep = held[k] + 400; }
  };
  dp.addEventListener('pointerdown', e => { e.preventDefault(); try { dp.setPointerCapture(e.pointerId); } catch (x) { } padId = e.pointerId; set(way(e)); press(padDir); });
  dp.addEventListener('pointermove', e => { if (padDir && e.pointerId === padId) set(way(e)); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => dp.addEventListener(ev, e => { if (e.pointerId === padId) set(null); }));
  addEventListener('blur', () => set(null));
}
// en los menús, la cruceta mantenida repite
function padRepeat() { if (padDir && modals.length && performance.now() > padRep) { padRep = performance.now() + 110; press(padDir); } }
document.querySelectorAll('#pad .abtn button').forEach(b => {
  const k = b.dataset.k;
  b.addEventListener('pointerdown', e => {
    e.preventDefault(); held[k] = performance.now();
    if (k === 'b' && G.scene === 'map' && !modals.length) held.run = true;   // B mantenido = correr; el menú tiene su botón
    else press(k);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => { held[k] = false; if (k === 'b') held.run = false; }));
});
// iOS solo deja sonar el audio y la voz si se activan dentro de un toque
let voiceReady = false;
if (TOUCH) document.addEventListener('touchend', () => {
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); } catch (e) { }
  if (voiceReady) return;
  voiceReady = true;
  if (VOX.paused && !VOX.src) { VOX.src = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA=='; VOX.play().catch(() => { }); }
  if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); }
}, { passive: true });
document.addEventListener('click', e => { const t = e.target.closest('[data-text]'); if (t) { e.stopPropagation(); playText(t.dataset.text === 'seq' ? G.heard : textById(t.dataset.text)); } }, true);
document.addEventListener('click', e => { const s = e.target.closest('[data-say]'); if (s) { e.stopPropagation(); speak(s.dataset.say, s.dataset.who); } }, true);

function waitKey(keys = ['a', 'b'], el) {        // con el: ↑↓ desplazan ese panel (mando, teclado)
  return new Promise(res => { const m = { key(k) { if (keys.includes(k)) { popModal(m); res(k); } else if (el && (k === 'up' || k === 'down')) el.scrollTop += k === 'up' ? -90 : 90; } }; pushModal(m); });
}

// ============================================================
//  UI: diálogo, elecciones, avisos, tarjetas
// ============================================================
const spkBtn = (t, who) => `<button class="spk" data-say="${esc(t)}"${who ? ` data-who="${esc(who)}"` : ''}>🔊</button>`;
function lineHTML(ln) {
  if (typeof ln === 'string') return `<div class="txt">${jpHTML(ln)}</div>`;
  let h = ln.who ? `<div class="who">${esc(ln.who)}</div>` : '';
  if (ln.jp) {
    h += `<div class="jp">${jpHTML(ln.jp)} ${spkBtn(ln.say || ln.jp, ln.vo || ln.who)}</div>`;
    if (!S || S.opts.romaji) h += `<div class="ro">${esc(romaji(ln.jp))}</div>`;
  }
  if (ln.es) h += `<div class="es">${jpHTML(ln.es)}</div>`;
  return h;
}
$('#dialog').addEventListener('click', e => { if (!e.target.closest('.spk')) press('a'); });

// Las letras salen una a una, a los ritmos de los juegos de la época; A o un toque completa la frase
const TXT_MS = [134, 67, 17, 0], TXT_NAMES = ['lento', 'medio', 'rápido', 'de golpe'];
const CALMO = matchMedia('(prefers-reduced-motion: reduce)').matches, textV = () => S && TXT_MS[S.opts.text] !== undefined ? S.opts.text : CALMO ? 3 : 2;
function typeOut(box) {
  const ms = TXT_MS[textV()]; if (!ms) return;
  // el hueco de lo que falta ya está reservado, para que las líneas no salten; cada kanji sale con su furigana
  const main = [], ro = []; let jpLen = 0;
  const walk = (el, out, jp) => {
    for (const n of [...el.childNodes]) {
      if (n.nodeType === 3) {
        if (!n.data.trim()) continue;
        const s = [...n.data], a = document.createTextNode(''), b = document.createElement('span'); b.className = 'tw'; b.textContent = n.data; n.replaceWith(a, b);
        out.push({ n: s.length, set(k) { a.data = s.slice(0, k).join(''); if (k < s.length) b.textContent = s.slice(k).join(''); else b.remove(); } }); if (jp) jpLen += s.length;
      } else if (n.nodeType === 1 && !n.matches('.who, .spk, .next')) {
        if (n.tagName === 'RUBY') { const k = [...n.firstChild.textContent].length; n.classList.add('tw'); out.push({ n: k, set: x => n.classList.toggle('tw', x < k) }); if (jp) jpLen += k; }
        else walk(n, n.classList.contains('ro') ? ro : out, jp || n.classList.contains('jp'));
      }
    }
  };
  walk(box, main, false); box.classList.add('tipo');
  const sum = l => l.reduce((a, u) => a + u.n, 0), N = sum(main), R = sum(ro), t0 = performance.now();
  const fill = (l, n) => { for (const u of l) { const k = Math.max(0, Math.min(n, u.n)); if (u.k !== k) { u.k = k; u.set(k); } n -= u.n; } };
  return new Promise(res => {
    const end = () => { fill(main, N); fill(ro, R); box.classList.remove('tipo'); popModal(m); res(); };
    const m = { key(k) { if (k === 'a' || k === 'b') end(); } }; pushModal(m);
    const go = () => {
      if (!modals.includes(m)) return box.classList.remove('tipo');
      const n = Math.floor((performance.now() - t0) / ms); if (n >= N) return end();
      fill(main, n); fill(ro, jpLen ? Math.floor(Math.min(1, n / jpLen) * R) : n);      // el romaji acompaña al japonés
      requestAnimationFrame(go);
    }; go();
  });
}

async function say(lines) {
  if (!Array.isArray(lines)) lines = [lines];
  const box = $('#dialog');
  for (const ln of lines) {
    box.innerHTML = lineHTML(ln) + '<div class="next">▼</div>';
    box.classList.remove('hidden'); box.scrollTop = 0;
    if (ln && ln.jp && S && S.opts.voice) speak(ln.say || ln.jp, ln.vo || ln.who);
    await typeOut(box);
    await waitKey(['a', 'b'], box);
    sfx('sel');
  }
  box.classList.add('hidden');
}

function choose(opts, { prompt = null, cancel = true, cls = '', start = 0 } = {}) {
  return new Promise(res => {
    const box = $('#dialog');
    if (prompt) { box.innerHTML = lineHTML(prompt); box.classList.remove('hidden'); }
    const el = document.createElement('div');
    el.className = 'box choice ' + cls;
    $('#layer').appendChild(el);
    let i = start; const n = opts.length;
    const render = () => { el.innerHTML = opts.map((o, j) => `<div class="${j === i ? 'sel' : ''}" data-i="${j}">${o}</div>`).join(''); const s = el.children[i]; if (s && el.scrollHeight > el.clientHeight) s.scrollIntoView({ block: 'nearest' }); };
    const done = v => { popModal(m); el.remove(); if (prompt) box.classList.add('hidden'); sfx('sel'); res(v); };
    const m = { key(k) {
      if (k === 'up') { i = (i + n - 1) % n; render(); sfx('sel'); }
      else if (k === 'down') { i = (i + 1) % n; render(); sfx('sel'); }
      else if (k === 'a') done(i);
      else if ((k === 'b' || k === 'start') && cancel) done(-1);
    } };
    el.addEventListener('click', e => { const d = e.target.closest('[data-i]'); if (d) done(+d.dataset.i); });
    render(); pushModal(m);
  });
}

let toastT;
function toast(html, ms = 2400) {
  const t = $('#toast'); t.innerHTML = html; t.classList.remove('hidden');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.add('hidden'), ms);
}

function overlay(cls, html) {
  const el = document.createElement('div');
  el.className = 'box ' + cls; el.innerHTML = TOUCH ? html.replace(/Z (o toca )?para continuar/, 'Toca para continuar') : html;
  $('#layer').appendChild(el);
  return el;
}
async function showOverlay(cls, html, keys) {
  const el = overlay(cls, html);
  el.addEventListener('click', e => { if (!e.target.closest('.spk')) press('a'); });
  await waitKey(keys, el); el.remove();
}

// ---------- Representación de entradas ----------
function wordHTML(e) {
  if (e.cat === 'kanji') return e.jp;
  if (e.cat === 'kana' || e.jp === e.kana || lvl() === 0) return e.kana;
  if (!S.opts.furigana) return e.jp;
  return `<ruby>${e.jp}<rt>${e.kana}</rt></ruby>`;
}
const stars = m => '★'.repeat(m) + '☆'.repeat(5 - m);
function entryDetailHTML(e) {
  const reg = REGIONS[e.region];
  const tags = `<div class="tags"><span class="tag">${reg.name}</span><span class="tag">${e.cat === 'kana' ? (e.script === 'kata' ? 'Katakana' : 'Hiragana') : LEVELS[Math.min(5, Math.max(1, e.lvl))].tag}</span></div>`;
  if (e.cat === 'grammar') {
    return `<div class="big gtitle">${jpHTML(e.title)}</div><div class="mean" style="font-size:19px">${jpHTML(e.explain)}</div>
      <div class="exj">${jpHTML(e.ex)} ${spkBtn(e.ex)}</div>${S.opts.romaji ? `<div class="ro">${esc(romaji(e.ex))}</div>` : ''}<div class="exe">${esc(e.exEs)}</div>${tags}`;
  }
  if (e.cat === 'kanji') {
    const ro = t => S.opts.romaji ? ` <span class="ro">${esc(romaji(t.replace(/\./g, '') + '*').slice(0, -1))}</span>` : '';
    return `<div class="big">${e.jp} ${spkBtn(sayOf(e))}${strokeBtn(e.jp)}</div><div class="mean">${esc(e.es)}</div>
      <div class="kread">${e.kun ? `<div><b>kun</b> ${e.kun}${ro(e.kun)}</div>` : ''}${e.on ? `<div><b>on</b> ${e.on}${ro(e.on)}</div>` : ''}</div>
      ${e.words.slice(0, 3).map(w => `<div class="kword"><ruby>${w.jp}<rt>${w.kana}</rt></ruby> <span>${esc(w.es)}</span></div>`).join('')}${tags}`;
  }
  let h = `<div class="big">${wordHTML(e)} ${spkBtn(sayOf(e))}${e.cat === 'kana' ? strokeBtn(e.kana) : ''}</div><div class="ro" style="font-size:18px">${esc(e.romaji)}</div><div class="mean">${esc(e.es)}</div>`;
  if (e.cat === 'word' && lvl() === 0 && e.jp !== e.kana) h += `<div class="small">Se escribe con kanji: ${e.jp}</div>`;
  if (e.ex) h += `<div class="exj">${jpHTML(e.ex)} ${spkBtn(e.ex)}</div>${S.opts.romaji ? `<div class="ro">${esc(romaji(e.ex))}</div>` : ''}<div class="exe">${esc(e.exEs)}</div>`;
  return h + tags;
}

async function wordCard(e, title) {
  learn(e.id);
  title = title || (e.cat === 'grammar' ? '¡Nueva gramática!' : e.cat === 'kanji' ? '¡Nuevo kanji!' : '¡Nueva palabra!');
  sfx('learn');
  if (S.opts.voice) speak(sayOf(e));
  await showOverlay('card', `<div class="ctitle">${title}</div>${entryDetailHTML(e)}<div class="hint">📖 Añadida al diccionario · Z o toca para continuar</div>`);
}
function kanaTip(list) {
  const has = re => list.some(e => re.test(e.kana)), t = [];
  if (has(/^[がぎぐげござじずぜぞだぢづでどばびぶべぼガギグゲゴザジズゼゾダデドバビブベボ]$/)) t.push('Las dos rayitas ゛ vuelven sonora la sílaba: か ka → が ga, さ sa → ざ za, た ta → だ da, は ha → ば ba.');
  if (has(/^[ぱぴぷぺぽパピプペポ]$/)) t.push('El circulito ゜ convierte la h en p: は ha → ぱ pa.');
  if (has(/[ゃゅょャュョ]$/)) t.push('ゃ, ゅ, ょ pequeñas se funden con la sílaba anterior: き + ゃ = きゃ (kya).');
  if (has(/[ァィェォ]$/)) t.push('Las vocales pequeñas forman sonidos extranjeros: フ + ァ = ファ (fa).');
  list.filter(e => e.qs).forEach(e => t.push(`<b>${e.kana}</b>: ${e.es}. ${e.ex}: ${e.exEs}`));
  return t.map(x => `<div class="ktip">${x}</div>`).join('');
}
async function kanaCard(list) {
  list.forEach(e => learn(e.id));
  sfx('learn');
  const rows = list.map(e => `<div data-say="${e.kana}"><b>${e.kana}</b><span>${e.romaji}</span></div>`).join('');
  await showOverlay('card', `<div class="ctitle">¡Nuevas sílabas de ${list[0].script === 'kata' ? 'katakana' : 'hiragana'}!</div><div class="kanarow ${list.length > 5 ? 'many' : ''}" style="flex-wrap:wrap">${rows}</div>${kanaTip(list)}
    <div class="small">Toca cada sílaba para oírla. Están en la pestaña «${list[0].script === 'kata' ? 'Katakana' : 'Hiragana'}» del diccionario.${list[0].script === 'kata' ? '<br>El katakana se usa para palabras extranjeras: カメラ = kamera.' : ''}</div><div class="hint">Z para continuar</div>`);
}

// ============================================================
//  PARTIDA: guardar / cargar / nivel
// ============================================================
// save, loadSave y repairSave están en js/blindaje.js
function newSave(name) {
  return { v: 1, name, level: 0, map: 'asakusa', x: 10, y: 15, dir: 'left', hp: 6, xp: 0, rank: 0, known: {}, flags: {}, stamps: [], hist: {},
    opts: { romaji: true, furigana: true, voice: false, sound: true, music: 2 }, ryokan: { ...HOME }, mapv: MAPV, stats: { ok: 0, ko: 0, battles: 0 } };
}
const isEki = id => !!STAMPS.find(s => s.id === id)?.eki;   // sellos de estación: suben la mitad
const maxHP = () => Math.min(20, 6 + S.stamps.reduce((n, id) => n + (isEki(id) ? 1 : 2), 0)); // con tope: la energía no sustituye a saber

function learn(id) {
  if (S.known[id]) return false;
  S.known[id] = { m: 0, ok: 0, ko: 0 }; S.xp += 2; logDay()[4]++;
  return true;
}
// repaso espaciado: cuanto mejor se sabe algo, más tarde vuelve a tocar
const MIN = 6e4, DAY = 864e5;                        // los intervalos, en js/repaso.js
const dueList = () => { const now = Date.now(); return knownList(e => (S.known[e.id].due || 0) <= now); };
function record(e, ok, soft) {
  const k = S.known[e.id] || (S.known[e.id] = { m: 0, ok: 0, ko: 0 });
  const m0 = k.m, ready = !k.due || Date.now() >= k.due - 6e4; logAnswer(ok, ready, k);   // repetirla antes de tiempo es práctica: no sube de estrella
  if (ok && !ready) { k.ok++; S.stats.ok++; S.xp += 1; return; }
  if (ok) { k.ok++; k.m = Math.min(5, k.m + 1); S.stats.ok++; S.xp += 5; if (k.m === 5 && !k.top && (k.top = 1)) toast(`★ ¡Dominada: ${e.title ? jpHTML(e.title) : wordHTML(e)}!`); }
  else { k.ko++; if (!soft) k.m = Math.max(0, k.m - 1); S.stats.ko++; }
  k.due = ok ? planNext(k, m0) : planFail(k, m0, soft, ready);
}
const mastery = id => (S.known[id] ? S.known[id].m : 0);
const knownList = f => Object.keys(S.known).map(id => ENTRY[id]).filter(e => e && f(e));

function setLevel(L, defaults) {
  S.level = L;
  if (defaults) { S.opts.romaji = L <= 1; S.opts.furigana = L <= 3; }
  // lo que se dio por sabido por estar en un nivel más alto, sin haberlo respondido nunca, vuelve a estar por aprender
  for (const id in S.known) { const k = S.known[id], e = ENTRY[id]; if (e && k.m === 3 && !k.ok && !k.ko && (e.cat === 'kana' ? L < 1 : e.lvl > L - 2)) delete S.known[id]; }
  backfill();
}
// lo que ya se sabe por nivel se marca como conocido (también al cargar una partida anterior a una ampliación)
function backfill() {
  const L = S.level;
  // el repaso de lo que ya se traía sabido se escalona a lo largo de dos meses
  const later = () => Date.now() + (4 + Math.random() * 176) * DAY;
  const mark = e => { const k = S.known[e.id] || (S.known[e.id] = { m: 3, ok: 0, ko: 0 }); if (k.m === 3 && !k.due && !k.ok && !k.ko) k.due = later(); };
  if (L >= 1) KANA.forEach(mark);
  [...VOCAB, ...KANJI, ...GRAMMAR].forEach(e => { if (e.lvl <= L - 2) mark(e); });
}
// ---------- Camino al N1: exámenes de nivel ----------
const cert = () => S.cert ?? S.level;              // escalones superados (6 = N1 aprobado)
const PASS = .8, SECT = .6, READY = .6, STAMPS_FOR = [1, 4, 9, 14, 20, 26]; // sellos para presentarse a cada examen
function levelPool(L) {
  if (L === 0) return KANA.filter(k => k.script === 'hira');
  return [...VOCAB, ...KANJI, ...GRAMMAR].filter(e => L === 1 ? e.lvl <= 1 : e.lvl === L);
}
function readiness(L) { const p = levelPool(L); return p.filter(e => mastery(e.id) >= 3).length / p.length; }
const RANK_XP = [0, 150, 800, 2500, 6000, 12000];
const rank = () => Math.max(S.rank || 0, RANK_XP.filter(x => S.xp >= x).length - 1); // un rango ganado no se pierde
function checkRank() { const r = rank(); if (r > (S.rank || 0)) { S.rank = r; sfx('stamp'); toast(`⭐ ¡Nuevo rango: ${RANKS[r]}!`); } }

// ============================================================
//  PREGUNTAS
// ============================================================
function finalizeQ(q) { const idx = shuffle(q.opts.map((_, i) => i)); q.ans = idx.indexOf(0); q.opts = idx.map(i => q.opts[i]); if (q.src) q.src = idx.map(i => q.src[i]); return q; }
function weightedPick(list, wf) {
  const ws = list.map(wf); let r = Math.random() * ws.reduce((a, b) => a + b, 0);
  for (let i = 0; i < list.length; i++) { r -= ws[i]; if (r <= 0) return list[i]; }
  return list[list.length - 1];
}
// palabras tan próximas que no deben salir como opción falsa unas de otras
const NEAR = ['車 自動車', '旅 旅行', '美しい きれい 素晴らしい', '易しい 簡単', '難しい 複雑', 'テスト 試験', '母 お母さん', '父 お父さん', '祖父 おじいさん', '祖母 おばあさん',
  '空気 雰囲気', '親切 優しい 丁寧', '安全 大丈夫', 'レストラン 食堂', 'もみじ 紅葉', '大切 貴重 必要', '祈る お祈り 参拝', '危険 怖い', '将来 未来', '答え 答える', '歌 歌う', '始まる 始める',
  '見つかる 見つける', '集まる 集める', '続く 続ける', '習う 勉強 覚える 練習 復習 予習', '研究 勉強 調べる', '嬉しい 楽しい 楽しむ 喜ぶ', '泊まる 住む', '賑やか 活気', '思う 考える 信じる', '店 売り場',
  'たくさん 多い とても', '少し 少ない', 'すみません お願いします', 'いい 素晴らしい すごい', '匂い 味', '元気 大丈夫', '海 海岸', '晴れ 天気', '森 林 木', '帰る 来る', '面白い 楽しい', '休み 休む 休日 暇', '眺める 見る', '景色 絶景', '参拝 お祈り', 'ご飯 米', '晩ご飯 食事', '昼ご飯 食事', '食べ物 料理 食事', '美術館 博物館', '壊れる 折れる', '夜 おやすみなさい', '名物 有名 人気', '原因 理由', '問題 質問', '昼 午後', '亡くなる 犠牲 死ぬ 死亡', '風景 景色 眺め 絶景', '学ぶ 習う 勉強 教育', '尋ねる 聞く 質問', '助ける 救う 支援', '価格 値段 料金', '宿 旅館 宿泊 ホテル', '客 お客さん', '商品 品物', '観光客 旅人 客', '休憩 休む', '昇る 登る', '時刻表 時計', '体験 経験', '単語 言葉', '希望 夢 願い', '目標 目的', '香り 匂い', '眠る 寝る 眠い', '折れる 壊れる 破壊', '休日 休み', '話し合う 相談 会話 話す', '別れ 別れる 離れる さようなら', '壊れる 破壊', '命 生活', '海岸 浜辺', '禁止 許可', '床 土', '文章 小説 作品', '宣伝 広告', '動く 移動', '争う 戦争', '夕日 夕方', '混ぜる 入れる', '苦手 下手', '得意 上手', '最高 素晴らしい', '輝く 光る', '亡くなる 失う', '嵐 台風', '徒歩 歩く', '感動 感謝', '悲しみ 悲しい', '努力 頑張る', '合格 成功', '記憶 思い出 覚える', '描く 絵 書く', '王 大統領 貴族', '試す 味見', '状況 環境', '事件 事故', '再び また もう一度', '基礎 礎', '評価 評判 批判', '講演 講義 授業 演説', '課題 宿題 問題', '比較 比べる', '能力 才能 実力 技術', '返事 答え 答える', '混雑 混む 渋滞 賑わい', '避難 逃げる', '地域 地元', '催す 行う', '変化 変わる', '災害 事故', '大雨 雨 洪水 嵐', '街道 道 道路 道程 通行', '往来 往復 交通', '故障 壊れる', '救助 助ける 救う', '慎重 丁寧', '挑戦 試す', '引き返す 帰る', '保護 守る 保存', '建築 建設 建てる 建立 建物', '装飾 飾る 模様', '茶碗 器 皿 陶器', '由来 原因 理由', '礼儀 作法', '華やか 派手 鮮やか', '受け継ぐ 継承', '途絶える 消える', '企業 会社', '経営 営業 商売', '取引 交換 契約', '利益 財産 儲かる', '損害 被害', '売り上げ 売る 価格', '節約 貯金', '請求書 領収書 会計', '割引券 割引', '調理 料理', '味付け 味 味見', '愉快 楽しい 面白い 滑稽', '友人 友だち 仲間', '親しい 優しい 親切', '市場 売り場 商店街', '稼ぐ 儲かる', '賑わい 活気 賑やか 賑わう 繁盛', '溢れる 多い', '原子爆弾 爆弾 核兵器', '主張 意見', '議論 話し合う 交渉 会議', '記録 記憶 記念', '調査 研究 調べる 観察 観測', '報告 発表 報道 連絡', '治療 看護', '回復 健康 元気', '寄付 募金', '製造 作る', '都市 都会 町', '減少 減る', '増加 増える', '過ち 失敗 罪 間違える', '海峡 湾 海', '運賃 料金 片道', '飼う 育てる', '噛む 食べる', '日没 夕日 夕方', '日の出 朝', '時刻 時刻表 時計', '丈夫 強い 硬い', '壮大 荘厳 素晴らしい', '名所 場所', '予想 予定 計画 天気予報', '延期 中止 欠航 遅れる', '見送る 別れ 別れる', '遥か 遠い', '爽やか 涼しい', '穏やかさ 穏やか 静か 静寂', '訓練 練習', '集中 熱心', '贅沢 豊か', '海外 外国人', '漫才 冗談', '償う 許す', '滅びる 死ぬ', '苦労 努力', '信仰 宗教 崇拝', '儀式 行事 祭り', '武士 貴族 兵', '天皇 王', '静まる 落ち着く', '上品 雅 丁寧', '工芸 芸術', '俳優 観客 舞台', '専門家 職人', '専門店 店', '遭難 事故', '補給 供給', '凍る 冷たい', '目指す 目標 向かう', '山脈 山', '崖 谷 坂', '平野 畑 土地', '収穫 農業', '漁業 漁師', '灯台 塔',
  '情緒 風情 趣 雰囲気', '見事 巧み 精巧', '熟練 巧み 訓練', '披露 展示 発表', '脚本 芝居 演技', '喝采 拍手', '斬新 新しい 独創的', '陳腐 古い', '根拠 証拠 理由', '検証 確かめる 調査', '解釈 理解 説明', '習得 学ぶ 習う 覚える', '語彙 単語 言葉', '励む 頑張る 努力 辛抱', '勉学 勉強 学ぶ', '遂げる 達する 遂行 成就', '克服 乗り越える', '弱点 苦手', '困難 難しい 苦労', '成長 伸びる 発展', '峠 坂 山頂', '山頂 頂上', '栄える 盛ん 繁盛 発展', '火口 火山 噴火', '渓谷 谷 崖', '清流 川', '豪雨 大雨 雨 洪水', '稲 米 田んぼ', '山村 村 田舎', '開拓 耕す', '汚染 公害', '兆し 傾向', '過酷 厳しい 激しい', '辿り着く 着く 到着', '赴く 向かう 行く', '彷徨う 迷う', '侘び寂び 趣 風情', '優雅 雅 上品 華やか 艶やか', '絢爛 華やか 派手', '遺跡 廃墟 跡', '都 都市 都会', '権力 権利', '衰える 弱い 減る', '滅亡 滅びる 壊滅 廃絶', '一族 家族', '弟子 学生', '師匠 先生', '慣習 習慣 伝統', '戒める 怒る', '慈悲 優しい 親切', '仏 神様 仏像', '敬虔 厳粛 神聖', '捧げる 供える 奉納', '佇む 立つ', '竹林 竹 林', '儚い 無常', '商人 店主 店員', '創業 開店', '倒産 赤字 負債', '景気 経済 不況', '融資 投資 負債', '事業 企業 経営', '下落 減少', '高騰 増加', '競争 争う', '妥協 許す', '愛想 笑顔 気さく', '気さく 親しい', '頑固 真面目', '大胆 勇気', '値引き 割引 値切る', '皮肉 冗談 風刺', '料理人 職人', '下ごしらえ 準備 調理', '香ばしい 匂い 香り', '堪能 楽しむ 味わう', '貪る 食べる', '夢中 熱心 集中', '雑踏 混雑 喧騒 賑わい', '見失う 失う', '惨状 悲惨 惨禍 被害', '壊滅 破壊', '一瞬 突然', '閃光 稲妻 光る', '苦しむ 苦しい', '弔う 追悼 慰霊碑 冥福 黙祷', '死者 遺族 犠牲者 犠牲 被爆者', '黙祷 お祈り 祈る', '求める 探す', '紛争 戦争 争う 侵略', '侵略 攻撃', '築く 建てる 建設', '捨てる 落ちる', '妨げる 遮る', '要因 原因 理由', '促す 励ます', '対話 会話 話す 話し合う', '共存 協力', '寛容 優しい', '絆 友情', '教訓 知識', '語り継ぐ 伝える 継承', '志 目標 希望 夢', '若者 若い', '任務 責任 仕事', '是正 直す', '神域 境内 神聖', '社 神社 社殿', '祀る 崇拝 信仰', '祭典 祭り 行事', '雅楽 音楽', '厳粛 厳か 荘厳', '満潮時 満潮', '波打ち際 浜辺 海岸 沿岸', '凪 穏やか', '入り江 湾 港', '群島 島', '巡る 回る 往来', '黄昏 夕方 夕闇 日没 夕日', '暁 朝 日の出', '煌めく 輝く 光る 眩しい', '鮮明 鮮やか', '壮観 絶景 壮大', '圧倒 驚く', '魅了 惹かれる 魅力 感動', '郷愁 懐かしい', '故郷 地元 田舎', '名残 面影 余韻', '去る 離れる 出発', '感慨 感動', '耽る 浸る 夢中', '報われる 成功', '歩む 歩く 進む', '人生 生活 命', '握る 持つ', '全体 全部', '異なる 比べる', '困難 難しい', '見上げる 仰ぐ 見る', '澄む 清流', '見とれる 眺める', '姿 形', '刻々 次第に', '灯る 光る', '仄か 薄い', '託す 頼む', '陥る 落ちる', '防ぐ 守る', '荒れる 激しい', '埋める 沈む',
  '両親 親', '友だち 友人 仲間', '自分 自己 自ら', '今晩 今夜 夜', '妻 奥さん 家内', '夫 旦那 亭主', 'お腹 腹', '背 背中 身長', '広い 大きい', '狭い 小さい 細い', '低い 短い 安い', 'まずい 苦い', '呼ぶ 叫ぶ 招く', '出かける 出る 出発', '戻る 帰る 引き返す', '変える 変わる 変更', '場合 状況', '機会 時', '心配 危惧 恐れ 悩む', '安心 落ち着く', '招待 招く', '運動 練習 訓練', '試合 競争', '具合 調子 体調 状況', '怪我 傷口 負傷者', '力 威力 勢い', '公務員 役人 官吏', '用事 用意 準備', '特に 特別', '非常に とても 甚だしい', 'ひどい 激しい 残念', '割れる 折れる 壊れる 破れる 砕く', '止める 止まる', '決まる 決める', '治る 回復 治療', '落とす 落ちる 失う', '倒れる 転ぶ', '勝つ 制覇', '役割 任務 役に立つ', '規則 法律 制度 規制', '意見 発言 述べる', '期限 締め切り', '賞 表彰', '個人 自分 人', '量 数字 数える', '仲良し 親しい 親睦', '改良 改善 改革', '管理 経営 処理', '効果 結果 影響', '復旧 回復', '否定 拒否 却下', '殺人 死亡', '捜査 調査 検査 調べる', '完成 終わる', '超える 越える 過ぎる', '捕まえる 逮捕 捉える', '採用 雇う', '拡大 広がる 膨大', '販売 売る', '種類 班', '児童 子ども', '暴力 乱す', '頼む 依頼 お願いします', '信頼 信じる 任せる', '普通 一般 平凡', '結婚 婚姻', '高級 贅沢 豪華絢爛', '雑誌 週刊誌', '犯人 容疑者', '宇宙 空', '巨大 大きい 壮大 大型 膨大', '触る 接する', 'お互い 一緒に', '恵まれる 幸せ', '暮らす 住む 生活', '衣服 服', '購入 買う', '無駄 浪費', '迷惑 邪魔', '書類 資料', '裁判 訴訟', '審査 検査 評価', '大衆 民衆 国民', '推測 予想 想像', '検討 考える 議論', '秘密 陰謀', '我慢 忍耐 耐える 辛抱', '贈り物 プレゼント お土産 贈呈', '操作 運転', '単純 簡単 易しい', '盗む 奪う 窃盗', '誤解 勘違い 誤り 間違える', '賢い 優秀', '貧しい 粗末', '幼い 幼稚 若い', '柔軟 柔らかい', '恋人 彼女 彼', '見学 見る 訪問', '地面 土 床', '召し上がる 食べる 飲む いただきます', '肌 皮膚', '泥棒 窃盗 犯人', '隅 角', '偶然 突然', '偉い 見事', '叱る 怒る', '叩く 殴る 打撲', '伺う 聞く 訪れる 訪ねる 訪問', '訪ねる 訪れる', '冒険 旅', '歓迎 迎える', '徐々に 次第に 刻々', '飽きる 退屈', '悩む 苦しむ', '真剣 真面目 真摯 誠実 熱心', '文句 愚痴 非難', '敵 味方 相手', '炎 火事 燃える', '夜空 空', '戦う 争う 闘 奮闘', '宝 財産 貴重品', '運命 縁', '整理 整頓 片付ける', '態度 礼儀', '確認 確かめる 点検', '発見 見つける 発掘', '判断 決める 評価', '正確 正しい', '製品 商品 品物', '親戚 家族', '墓 棺', '嘘 詐欺', '対応 返事', '制限 限る 規制', '要求 請求 求める', '提案 意見 発言', '抵抗 抗議', '葬式 弔う', '譲る あげる 与える', '控える 抑える 抑制', '選択 選ぶ', '分析 調べる 研究', '誠実 率直', '詳細 詳しい', '怪しい 疑う 不思議', '言い訳 理由', '食卓 テーブル 机', '名簿 番号', '鑑賞 見る', '憧れる 憧憬 慕う 羨ましい', '妬む 嫉妬 羨ましい', '完璧 最高 十分', '勇敢 勇気 大胆', '裏切る 騙す', '見守る 見つめる 見る 見張る', '世間 社会 世界', '仕える 働く', '砕く 粉砕', '論じる 議論', '知事 大統領 総理大臣 宰相', '部下 弟子 後輩 社員', '悪化 衰える', '朗らか 明るい', '指摘 示唆', '懸命 夢中 熱心', '廃棄 捨てる', '獲得 得る 取る', '衝突 事故', '至る 着く 達する', '分裂 対立 分かれる', '誘拐 拉致', '膨大 多い たくさん', '隆起 上昇', '即座 すぐ 迅速', '堅実 真面目', '顧客 客 お客さん', '微妙 繊細', '擁護 保護 守る', '孤独 寂しい', '賠償 償う 補填', '発祥 起源 由来', '阻止 妨げる 防ぐ', '制覇 征服', '侵入 侵略', '拘束 束縛 逮捕', '待遇 扱う', '過剰 贅沢', '悔しい 残念 悲しい', '墜落 落ちる', '承諾 合意 許可 賛成', '報酬 給料 俸給', '生涯 人生', '顕著 著しい', '疾患 病気', '嘆く 悲しい 悼む', '頻繁 よく', '清潔 きれい', '憂鬱 寂しい 悲しい', '潤う 栄える', '飢餓 欠乏', '癒やす 治療', '凶悪 残酷', '恭しい 丁寧', '平凡 凡庸 普通', '唐突 突然 急に', '弊害 被害 損害', '便宜 便利', '侮辱 罵倒 嘲笑 軽蔑', '刈る 切る', '紛糾 混雑', '慌てる 急ぐ', '普遍 一般', '均衡 平均 平等', '称える 褒める', '憤慨 怒る', '挫折 失敗 破綻', '更迭 罷免 弾劾', '解剖 分析', '傑作 名作 作品', '痕跡 跡', '正確 詳細', '寡黙 黙る 静か', '宝 金庫', '清廉 誠実', '醜い 汚い', '堕落 腐る', '氾濫 洪水', '隠蔽 隠れる', '明瞭 はっきり 鮮明', '傲慢 自慢', '古刹 寺', '戦慄 怖い', '失踪 消える', '辛辣 厳しい 皮肉', '消耗 疲れる 疲労', '肥沃 豊か', '模倣 真似', '緻密 丹念 精巧 細かい', '倹約 節約', '臆病 怖い', '僅か 少し 少ない', '洞窟 穴', '参詣 参拝 お祈り', '覚醒 起きる', '遵守 守る', '進捗 進む 発展', '潰す 壊れる', '苛酷 過酷 厳しい', '淡い 薄い', '朕 私 僕 俺', '虞 恐れ', '仙人 神様', '屋敷 邸宅 家', '妖怪 幽霊 鬼', '兵士 武士 侍 兵', '画伯 画家', '根絶 廃絶 廃止', '美術 芸術', '歌詞 詩', '作文 文章', '台所 部屋', '語る 話す 言う 述べる', '告げる 言う 伝える', '見直す 検討', '貯める 貯金 蓄える', '雑草 草', '血 血液', '睡眠 眠る 寝る', '国王 王 帝国', '家畜 牛 馬 羊', '丘陵 山 坂', '風邪 病気', '葉書 手紙 年賀状', '字 漢字', '代わりに 別', '脇 隣 傍ら', '茂る 生える'].map(s => s.split(' '));
const nearGroups = new Map();                        // palabra → grupos de NEAR en los que sale (se calcula una vez)
const groupsOf = jp => { let g = nearGroups.get(jp); if (!g) nearGroups.set(jp, g = NEAR.filter(x => x.includes(jp))); return g; };
// acepciones sueltas de cada entrada («dinero (formal)» → «dinero»): si dos palabras comparten una, no pueden ser opciones de la misma pregunta
const glosses = new Map(), glossOf = e => { let g = glosses.get(e.id); if (!g) glosses.set(e.id, g = e.es.replace(/\s*\(.*?\)/g, '').split(/[,;]\s*/).filter(Boolean)); return g; };
// js/sinonimos.js: palabra → todas las que comparten alguna acepción con ella
const synonyms = new Map(); SYNONYMS.trim().split('\n').forEach(l => { const ws = l.split(' '); ws.forEach(w => { let s = synonyms.get(w); if (!s) synonyms.set(w, s = new Set()); ws.forEach(x => s.add(x)); }); });
// raíces de las palabras con contenido («pequeña reunión» → peque, reuni): si coinciden, las traducciones se parecen demasiado
const rootsMemo = new Map(), VOID = new Set(['algo', 'algui', 'para', 'como', 'hacer', 'estar', 'tener', 'poner', 'ponerse', 'perso', 'cosa', 'desde', 'hasta', 'entre', 'sobre', 'contr', 'forma', 'forml', 'conta', 'parte', 'much', 'muy', 'mas', 'pasar', 'dar', 'dejar']);
const rootsOf = e => { let r = rootsMemo.get(e.id); if (!r) rootsMemo.set(e.id, r = e.es.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\(.*?\)/g, '').split(/[^a-z]+/).filter(w => w.length > 3).map(w => w.slice(0, 5)).filter(w => !VOID.has(w))); return r; };
const near = (a, b) => a.kana === b.kana || a.es === b.es || glossOf(a).some(x => glossOf(b).includes(x)) || (synonyms.get(a.jp) || VOID).has(b.jp) || rootsOf(a).some(x => rootsOf(b).includes(x)) || groupsOf(a.jp).some(g => g.includes(b.jp));
function distractors(e, n, key) {
  const others = VOCAB.filter(o => o.id !== e.id && !near(e, o));
  const pref = shuffle(others.filter(o => (S.known[o.id] || o.region === e.region) && Math.abs(o.lvl - e.lvl) <= 1));
  const rest = shuffle(others.filter(o => !pref.includes(o)));
  const seen = new Set([key(e)]), out = [];
  for (const o of [...pref, ...rest]) { const k = key(o); if (seen.has(k)) continue; seen.add(k); out.push(o); if (out.length >= n) break; }
  return out;
}
function wordQ(e) {
  const types = ['meaning', 'meaning', 'reverse'];
  if (lvl() >= 2 && e.jp !== e.kana) types.push('reading', 'reading');
  const type = pick(types); let q;
  const ro = o => S.opts.romaji ? `<small>${esc(o.romaji)}</small>` : '';
  if (type === 'meaning') {
    q = { prompt: '¿Qué significa?', big: wordHTML(e), sub: S.opts.romaji ? e.romaji : '', speak: sayOf(e), src: [e, ...distractors(e, 3, o => o.es)] }; q.opts = q.src.map(o => esc(o.es));
  } else if (type === 'reverse') {
    q = { prompt: `¿Cómo se dice «<b>${esc(e.es)}</b>» en japonés?`, big: '', src: [e, ...distractors(e, 3, o => o.kana)] }; q.opts = q.src.map(o => wordHTML(o) + ro(o));
  } else {
    const ds = distractors(e, 12, o => o.kana).sort((a, b) => Math.abs(a.kana.length - e.kana.length) - Math.abs(b.kana.length - e.kana.length)).slice(0, 3);
    q = { prompt: '¿Cómo se lee este kanji?', big: e.jp, src: [e, ...ds], opts: [e, ...ds].map(o => o.kana) };
  }
  q.entry = e; q.speakAfter = sayOf(e);
  q.explain = `${wordHTML(e)} <span class="ro">(${esc(e.romaji)})</span> = ${esc(e.es)}`;
  return finalizeQ(q);
}
function kanaQ(e) {
  const others = shuffle(KANA.filter(o => o.script === e.script && o.romaji !== e.romaji && o.romaji !== 'wo' && !o.qs));
  if (e.qs) {
    const [w, es, ...opts] = pick(e.qs);
    return finalizeQ({ prompt: `¿Cómo se lee esta palabra? («${es}»)`, big: w, opts, entry: e, speakAfter: w, explain: `${w} = ${opts[0]}. <b>${e.kana}</b>: ${e.es}` });
  }
  // las parecidas (か / が, きゃ / きゅ) son las que de verdad hay que distinguir
  const base = o => o.kana.normalize('NFD')[0], alike = others.filter(o => base(o) === base(e) && (S.known[o.id] || e.kana.normalize('NFD').length > 1)).slice(0, 2);
  const ds = [...new Map([...alike, ...others.filter(o => S.known[o.id]), ...others.filter(o => !S.known[o.id])].map(o => [o.romaji, o])).values()].slice(0, 3);
  let q;
  if (Math.random() < .6) q = { prompt: '¿Cómo se lee esta sílaba?', big: `<span style="font-size:48px">${e.kana}</span>`, speak: e.kana, opts: [e, ...ds].map(o => o.romaji) };
  else q = { prompt: `¿Cuál es la sílaba «<b>${e.romaji}</b>»?`, big: '', opts: [e, ...ds].map(o => `<span class="kopt">${o.kana}</span>`) };
  q.entry = e; q.speakAfter = e.kana; q.explain = `${e.kana} = ${e.romaji}`;
  return finalizeQ(q);
}
function kanjiQ(e) {
  const same = KANJI.filter(o => o.id !== e.id && o.es !== e.es && !o.es.split(/[,;] /).some(g => e.es.split(/[,;] /).includes(g)));
  const ds = [...shuffle(same.filter(o => S.known[o.id])), ...shuffle(same.filter(o => !S.known[o.id] && o.lvl === e.lvl)), ...shuffle(same)];
  const three = ds.filter((o, i) => ds.indexOf(o) === i).slice(0, 3), kopts = [e, ...three].map(o => `<span class="kopt">${o.jp}</span>`);
  const ws = e.words.filter(w => w.lvl <= Math.max(e.lvl, lvl())), w = ws.length ? pick(ws) : null, type = pick(w && w.jp.length > 1 ? ['meaning', 'reverse', 'fill', 'fill'] : ['meaning', 'reverse']);
  let q;
  if (type === 'meaning') q = { prompt: '¿Qué significa este kanji?', big: `<span style="font-size:48px">${e.jp}</span>`, opts: [e, ...three].map(o => esc(o.es)) };
  else if (type === 'reverse') q = { prompt: `¿Qué kanji significa «<b>${esc(e.es)}</b>»?`, big: '', opts: kopts };
  else q = { prompt: `¿Qué kanji falta en <b>${w.kana}</b> («${esc(w.es)}»)?`, big: w.jp.replace(e.jp, '<span class="gap">＿</span>'), sub: S.opts.romaji ? w.romaji : '', opts: kopts };
  q.src = [e, ...three]; q.entry = e; q.speakAfter = sayOf(type === 'fill' ? w : e);
  q.explain = `${e.jp} = ${esc(e.es)}${w ? ` · <ruby>${w.jp}<rt>${w.kana}</rt></ruby> ${esc(w.es)}` : ''}`;
  return finalizeQ(q);
}
function grammarQ(g) {
  const it = pick(g.qs), hint = (S.known[g.id]?.m ?? 0) < 2;   // el título delata la respuesta: solo mientras es nueva
  const q = { prompt: hint ? `Completa · <span class="gt">${jpHTML(g.title)}</span>` : 'Completa la frase', big: jpHTML(esc(it.q)).replace('＿', '<span class="gap">＿</span>'),
    sub: S.opts.romaji ? romaji(it.q.replace(/\(.*?\)/g, '')) : '',
    opts: it.o.map(o => jpHTML(esc(o)) + (S.opts.romaji ? `<small>${esc(romaji(o))}</small>` : '')) };
  q.entry = g; q.speakAfter = it.q.replace('＿', it.o[0]).replace(/\(.*?\)/g, '');
  q.explain = `<b>${jpHTML(g.title)}</b>: ${jpHTML(g.explain)}`;
  return finalizeQ(q);
}
// Frase completa: leerla (o solo oírla) y elegir qué significa
const sentences = VOCAB.concat(GRAMMAR).filter(e => e.ex && e.exEs && !e.lent);
function sentenceQ(e, listen) {
  const len = o => Math.abs(o.exEs.length - e.exEs.length), ds = shuffle(sentences.filter(o => o.exEs !== e.exEs && o.ex !== e.ex && Math.abs(o.lvl - e.lvl) <= 1)).sort((a, b) => Math.round(len(a) / 6) - Math.round(len(b) / 6)).slice(0, 9);
  const q = { prompt: listen ? '🔊 Escucha. ¿Qué ha dicho?' : '¿Qué dice esta frase?', big: listen ? '🎧' : jpHTML(e.ex), sub: !listen && S.opts.romaji ? romaji(e.ex) : '', speak: e.ex, auto: listen, opts: [e, ...shuffle(ds).slice(0, 3)].map(o => esc(o.exEs)), entry: e, speakAfter: listen ? null : e.ex, explain: `${jpHTML(e.ex)} «${esc(e.exEs)}»` };
  return finalizeQ(q);
}
const canHear = () => S.opts.listen !== false && VOICES.size > 0;
// a partir de ★★★ ya no basta con la palabra suelta: también dentro de una frase, leída u oída
const makeQuestion = e => mastery(e.id) >= 3 && e.ex && e.exEs && !e.lent && Math.random() < .5 ? sentenceQ(e, canHear() && Math.random() < .5) : e.cat === 'grammar' ? grammarQ(e) : e.cat === 'kana' ? kanaQ(e) : e.cat === 'kanji' ? kanjiQ(e) : wordQ(e);

// Panel de pregunta (4 opciones)
function askQuestion(q, o = {}) {
  return new Promise(res => {
    const el = $('#quiz');
    el.className = 'box' + (o.full ? ' full' : '') + (q.body ? ' lec' : '') + (q.low ? ' low' : '') + (o.flee ? ' conhuir' : '');
    const n = q.opts.length, total = n + (o.dontKnow || o.flee ? 1 : 0);
    let i = 0, answered = false;
    const render = () => {
      const opts = q.opts.map((t, j) => `<div class="opt ${j === i ? 'sel' : ''}" data-i="${j}">${t}</div>`).join('')
        + (o.dontKnow ? `<div class="opt dk ${i === n ? 'sel' : ''}" data-i="${n}">No lo sé 🤔</div>` : o.flee ? `<div class="opt huir ${i === n ? 'sel' : ''}" data-i="${n}">🏃 Huir</div>` : '');
      const old = el.querySelector('.lect'), top = old && !el.classList.contains('hidden') ? old.scrollTop : 0;
      el.innerHTML = `${o.header || ''}${q.body || ''}<div class="qp">${q.prompt}</div>`
        + (q.big ? `<div class="qbig">${q.big}${q.speak ? ' ' + spkBtn(q.speak) : ''}</div>` : '')
        + (q.sub ? `<div class="ro">${esc(q.sub)}</div>` : '') + `<div class="opts">${opts}</div>`;
      if (q.body && el.querySelector('.lect')) el.querySelector('.lect').scrollTop = top;
    };
    const m = { key(k) {
      if (answered) return;
      if (k === 'b' && q.help) return q.help();
      if (k === 'b' && o.flee) { if (i === n) return answer(n); i = n; sfx('sel'); return render(); }      // B lleva a «Huir»; otra vez, huye
      if (q.body) {                                         // una columna: ↑↓ eligen y ←→ mueven el texto
        const t = el.querySelector('.lect');
        if (k === 'left' || k === 'right') { if (q.side) q.side(k); else if (t) t.scrollTop += k === 'left' ? -70 : 70; return; }
        if (k === 'up' || k === 'down') { i = (i + (k === 'up' ? total - 1 : 1)) % total; sfx('sel'); return render(); }
      }
      if (k === 'left') i = (i + total - 1) % total;
      else if (k === 'right') i = (i + 1) % total;
      else if (k === 'up') i = (i + total - 2) % total;
      else if (k === 'down') i = i + 2 < total ? i + 2 : i % 2;
      else if (k === 'a') return answer(i);
      else return;
      sfx('sel'); render();
    } };
    async function answer(j) {
      answered = true; popModal(m); if (q.body) hush();
      if (o.flee && j === n) { el.classList.add('hidden'); return res({ flee: true }); }
      const ok = j === q.ans;
      if (!o.feedback) { el.classList.add('hidden'); return res({ ok, idx: j }); }
      el.querySelectorAll('.opt').forEach((d, k) => { d.classList.remove('sel'); if (k === q.ans) d.classList.add('good'); else if (k === j) d.classList.add('bad'); });
      sfx(ok ? 'ok' : 'ko');
      if (S.opts.voice && q.speakAfter) speak(q.speakAfter);
      const fb = document.createElement('div');
      fb.className = 'fb ' + (ok ? 'ok' : 'ko');
      fb.innerHTML = (ok ? '<b>¡Correcto! ○</b> ' : '<b>¡Casi! ×</b> La respuesta era: ') + q.explain + (!ok && q.src && q.src[j] ? `<div class="small">Has elegido ${q.src[j].cat === 'kanji' ? q.src[j].jp : wordHTML(q.src[j])} = ${esc(q.src[j].es)}</div>` : '') + (q.speakAfter ? ' ' + spkBtn(q.speakAfter) : '') + '<span class="next">▼</span>';
      el.appendChild(fb);
      await waitKey();
      el.classList.add('hidden');
      res({ ok, idx: j });
    }
    el.onclick = e => {
      if (e.target.closest('.spk')) return;
      const d = e.target.closest('[data-i]');
      if (!answered && d) answer(+d.dataset.i); else if (answered) press('a');
    };
    render(); el.classList.remove('hidden'); pushModal(m); if (q.auto) speak(q.speak); if (q.play) (q.play.ls.some(l => l.vo) ? playReal : playText)(G.heard = q.play);
    if (q.body) { const t = el.querySelector('.lect'); if (t) t.scrollTop = 0; }
  });
}

// ============================================================
//  LECTURA Y ESCUCHA (js/lecturas.js)
// ============================================================
// S.reads[id]: mejor resultado; superado = todas las preguntas bien
const textsOf = (L, k) => LECTURAS.filter(t => t.lvl === L && (!k || t.k === k));
const textById = id => LECTURAS.find(o => o.id === id) || CUENTOS.find(o => o.id === id) || HISTORIA.flatMap(h => h.texts).find(o => o.id === id);
const textOk = t => ((S.reads || {})[t.id] || 0) >= t.qs.length;
const textBtn = t => `<button class="spk" data-text="${t.id}">🔊 Escuchar ${t.k === 'L' ? 'entero' : 'otra vez'}</button>`;
function textQ(t, i, auto) {
  if (muteText(t)) return muteQ(t);
  const { q, o, why } = t.qs[i];
  return finalizeQ({ prompt: jpHTML(q), opts: o.map(jpHTML), explain: `${jpHTML(o[0])}<br>${esc(why)}`, play: auto && t.k !== 'L' ? t : null,
    body: t.k === 'L' ? `<div class="lect">${t.ls.map(l => `<p>${jpHTML(l.jp)}</p>`).join('')}</div>` : `<div class="lhear">🎧 ${textBtn(t)}</div>` });
}
// El texto a pantalla completa: solo para leerlo (antes) o con traducción y voz (después)
function textPanel(t, after, title) {
  return new Promise(res => {
    const rows = t.ls.map(l => `<div class="lt">${l.who ? `<span class="lwho">${esc(l.who)}</span>` : ''}<div class="ljp">${jpHTML(l.jp)}${after ? ' ' + spkBtn(l.jp, l.who) : ''}</div>${after ? `<div class="exe">${esc(l.es)}</div>` : ''}</div>`).join('');
    const el = overlay('panel lread', `<h2>${title || `${t.k === 'L' ? '📖' : '🎧'} ${jpHTML(t.title)}`}</h2>${after ? `<div class="small">${esc(t.es)} · ${textBtn(t)}</div>` : '<div class="small">Léelo con calma. En las preguntas podrás volver a consultarlo.</div>'}${rows}<div class="lgo"><button class="btn">${after ? 'Terminar' : 'Ir a las preguntas'}</button></div>`);
    const m = { key(k) {
      if (k === 'up' || k === 'down') { el.scrollTop += k === 'up' ? -70 : 70; return; }
      if (k === 'left' || k === 'right') return;
      popModal(m); el.remove(); hush(); sfx('sel'); res();
    } };
    el.querySelector('.btn').addEventListener('click', () => m.key('a'));
    pushModal(m);
  });
}
async function doText(t) {
  if (t.k === 'L') await textPanel(t, false);
  else await say(`🎧 <b>${jpHTML(t.title)}</b><br>${muteText(t) && canHear() ? 'Quédate con la <b>idea general</b>. Como en el examen, la pregunta y las opciones no están escritas: suenan después.' : t.k === 'C' ? 'Fíjate en qué quiere <b>cada persona</b> y compáralo con lo que se ofrece.' : 'Escucha el diálogo y responde.'} Puedes oírlo las veces que quieras.`);
  let hits = 0;
  for (let i = 0; i < t.qs.length; i++) {
    const header = `<div class="prog">${t.tag || LEVELS[t.lvl].tag} · pregunta ${i + 1} de ${t.qs.length}</div>`;
    if ((await askQuestion(textQ(t, i, i === 0), { feedback: true, full: true, header })).ok) hits++;
  }
  noteText(t, hits); const best = (S.reads = S.reads || {})[t.id] || 0;
  if (hits > best) S.xp += 10 * (hits - best);
  S.reads[t.id] = Math.max(best, hits); planNote(t.k === 'L' ? 'L' : 'E'); save();
  await textPanel(t, true, `${hits === t.qs.length ? '✅ ¡Superado!' : '📝 Casi:'} ${hits} de ${t.qs.length}`);
  checkRank(); return hits;
}
async function showTexts(L = S.level, kinds = null) {   // kinds: solo esas clases (menú Practicar)
  if (S.level < 1) return say({ who: 'Sakura', es: 'Primero aprende el hiragana y el katakana. Al llegar a <b>N5</b> podrás leer textos y escuchar diálogos.' });
  for (;;) {
    const n = k => { const l = textsOf(L, k); return `(${l.filter(textOk).length}/${l.length})`; };
    const ks = [['L', '📖 Lectura'], ['E', '🎧 Escucha'], ['G', '💡 Idea general'], ['C', '⚖️ Comparar']].filter(([k]) => (!kinds || kinds.includes(k)) && textsOf(L, k).length);
    const c = await choose([...ks.map(([k, s]) => `${s} ${LEVELS[L].tag} ${n(k)}`), ...(S.level > 1 ? ['Cambiar de nivel'] : []), ...(kinds ? [] : ['📗 Historias cortas']), 'Volver'], { cls: 'menu' });
    if (!kinds && c === ks.length + (S.level > 1 ? 1 : 0)) await storyMenu();
    else if (ks[c]) {
      const list = textsOf(L, ks[c][0]);
      for (let i = Math.max(0, list.findIndex(t => !textOk(t)));;) {
        i = await choose([...list.map(t => `${textOk(t) ? '✅' : '▫️'} ${jpHTML(t.title)}`), 'Volver'], { cls: 'menu texts', start: i });
        if (i < 0 || i >= list.length) break;
        await doText(list[i]);
      }
    } else if (c === ks.length && S.level > 1) {
      const ls = LEVELS.map((l, i) => i).slice(1, Math.min(5, S.level) + 1), i = await choose(ls.map(i => LEVELS[i].tag), { cls: 'menu', start: ls.indexOf(L) });
      if (i >= 0) L = ls[i];
    } else return;
  }
}
// De vez en cuando, quien te enseña palabras tiene además algo para leer o escuchar
async function offerText(who) {
  const left = S.level ? textsOf(Math.min(5, S.level)).filter(t => !(t.id in (S.reads || {}))) : [];
  if (!left.length) return;
  const n = k => left.filter(t => t.k === k).length, k = canHear() && n('E') >= n('L') ? 'E' : 'L', t = left.find(t => t.k === k) || left[0];
  const c = await choose(['¡Vamos!', 'Ahora no'], { prompt: { who, es: `${t.k === 'L' ? '📖 Tengo aquí un texto que te vendrá bien' : '🎧 Tengo grabada una conversación que te vendrá bien'}: «${esc(t.es)}». ¿Te animas?` } });
  if (c === 0) await doText(t);
}

// ============================================================
//  MAPA
// ============================================================
const WALK = '.,=pBfZkclwatbexyn';
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const OPP = { up: 'down', down: 'up', left: 'right', right: 'left' };

const free = (id, x, y) => { const m = MAPS[id], r = m && m.tiles[y]; return r && WALK.includes(r[x] || '#') && !m.npcs.some(n => n.x === x && n.y === y); };
// partidas de antes de rehacer los mapas: se recoloca al jugador en la entrada de su zona
const ENTRY_AT = { asakusa: [16, 36], tokaido: [57, 11], kyoto: [38, 5], osaka: [6, 1], hiroshima: [40, 3], miyajima: [36, 3], ...Object.fromEntries([...Object.keys(MAPS_TOKIO), ...Object.keys(MAPS_JAPON)].map(id => [id, MAPS[id].arrive])) };
function migrate() {
  // partidas anteriores a la historia principal: no se cierra nada de lo que ya estaba abierto
  if (!S.hist) { S.hist = {}; S.free = Object.keys(NEED).filter(id => wasOpen(id) || sealOk(id)); }
  backfill(); if (S.mapv === MAPV) return; S.mapv = MAPV; [S.x, S.y] = ENTRY_AT[S.map]; S.ryokan = { ...HOME }; }
function loadMap(id, x, y, dir) {
  MAPS[id].npcs.forEach(homeNPC);
  if (!free(id, x, y)) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0]]) if (free(id, x + a, y + b)) { x += a; y += b; break; }
  G.mapId = id; G.map = MAPS[id];
  S.map = id; S.x = x; S.y = y; if (dir) S.dir = dir;
  S.flags['visit_' + G.map.region] = true;
  G.mv = null; G.fx = []; G.door = G.pass = null; G.stage = null; G.going = false; G.turn = 0; G.bump = 0; G.scene = 'map';
  showBanner(); save();
}
const tileAt = (x, y) => { const r = G.map.tiles[y]; return r ? r[x] : undefined; };
const npcAt = (x, y) => G.map.npcs.find(n => (n.x === x && n.y === y) || (n.mv && n.x - n.mv.dx === x && n.y - n.mv.dy === y));
const exitAt = (x, y) => G.map.exits.find(e => x >= e.x[0] && x <= e.x[1] && y >= e.y[0] && y <= e.y[1]);
function blocked(x, y) { const t = tileAt(x, y); return t === undefined || !WALK.includes(t) || !!npcAt(x, y); }

function showBanner() {
  const r = REGIONS[G.map.region], b = $('#banner');
  b.innerHTML = `<div class="bjp">${jpHTML(r.jp)}</div><div>${r.name}</div><div class="small">${r.pref}</div>`;
  b.classList.remove('hidden'); b.style.animation = 'none'; void b.offsetHeight; b.style.animation = '';
  clearTimeout(G.bannerT); G.bannerT = setTimeout(() => b.classList.add('hidden'), 2600);
}

async function runScript(fn) {
  if (G.busy) return;
  G.busy = true;
  try { await fn(); } catch (e) { rescue(e); }
  finally { G.busy = false; G.lock = true; }
}

// Tiempos de los juegos de GBA (59,7 fotogramas/s): andar una casilla son 16 fotogramas; correr, 8
const STEP_MS = 268, RUN_MS = 134, TURN_MS = 100, BUMP_MS = 536, DOOR_MS = 200;

// ---------- la gente también se mueve ----------
const STROLL = ['kid', 'girl', 'tourist', 'traveler', 'deer', 'maiko2'], LOOK_AROUND = ['oldman', 'oldlady', 'monk', 'maiko', 'sakura'];
function homeNPC(n) {
  if (n.hx === undefined) { n.hx = n.x; n.hy = n.y; n.hd = n.dir; }
  n.x = n.hx; n.y = n.hy; n.dir = n.hd; n.mv = null; n.steps = 0; n.wait = 600 + Math.random() * 2600;
}
// solo pasea a una casilla de su sitio y por terreno despejado, para no cerrar nunca el paso
function canStroll(n, x, y) {
  if (Math.abs(x - n.hx) > 1 || Math.abs(y - n.hy) > 1 || npcAt(x, y) || exitAt(x, y)) return false;
  if ((x === S.x && y === S.y) || (G.mv && x === S.x + G.mv.dx && y === S.y + G.mv.dy)) return false;
  for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const t = tileAt(x + a, y + b); if (t === undefined || !WALK.includes(t)) return false; }
  return tileAt(x, y) !== ',';
}
function updateNPCs(dt) {
  const still = G.busy || modals.length;
  for (const n of G.map.npcs) {
    if (n.mv) { n.mv.p += dt * 16 / STEP_MS; if (n.mv.p >= 16) { n.mv = null; n.steps++; } continue; }
    if (still || n.battle || !(STROLL.includes(n.look) || LOOK_AROUND.includes(n.look)) || (n.wait -= dt) > 0) continue;
    n.wait = 700 + Math.random() * 2800;
    const d = pick(DIRK), [dx, dy] = DIRS[d]; n.dir = n.look === 'deer' && dy ? n.dir : d;
    if (STROLL.includes(n.look) && Math.random() < .6 && canStroll(n, n.x + dx, n.y + dy)) { n.x += dx; n.y += dy; n.mv = { dx, dy, p: 0 }; }
  }
}
const stepFrame = (p, n) => p < 8 ? 1 + (n % 2) : 0;

function updateMap(dt) {
  updateNPCs(dt);
  G.fx = G.fx.filter(f => (f.t += dt) < f.ms);
  if (G.door) G.door.k = Math.max(0, Math.min(1, G.door.k + (G.door.open ? dt : -dt) / DOOR_MS));
  let rest = 0;
  if (G.mv) {
    G.mv.p += dt * 16 / (G.mv.run ? RUN_MS : STEP_MS);
    if (G.mv.p < 16) return;
    rest = G.mv.p - 16;                                   // lo que sobra pasa a la casilla siguiente: sin tirones
    if (tileAt(S.x, S.y) === 'Z') G.fx.push({ k: 'foot', x: S.x, y: S.y, dir: S.dir, left: G.stepN & 1, t: 0, ms: 900 });
    S.x += G.mv.dx; S.y += G.mv.dy; G.mv = null; G.stepN++; onStep();
  }
  if (G.busy || modals.length) { G.going = false; G.bump = 0; return; }
  // manda la última dirección pulsada
  const d = TRES.dir(DIRK.filter(k => held[k]).sort((a, b) => held[b] - held[a])[0]);
  if (G.lock) { if (!d) G.lock = false; G.going = false; return; }
  if (!d) { G.going = false; G.bump = 0; G.turn = Math.max(0, G.turn - dt); return; }
  // parado, un toque corto solo gira; si se mantiene, echa a andar
  if (d !== S.dir) { S.dir = d; G.bump = 0; if (!G.going) G.turn = TURN_MS; }
  if (G.turn > 0) { G.turn -= dt; return; }
  const [dx, dy] = DIRS[d], nx = S.x + dx, ny = S.y + dy;
  const ex = exitAt(nx, ny);
  if (ex && ex.req && !S.flags[ex.req]) return runScript(() => say(ex.reqMsg));
  if (ex && ex.to && !isOpen(ex.to)) return runScript(() => say(lockMsg(ex.to)));
  if (tileAt(nx, ny) === 'D' && G.map.doors[nx + ',' + ny]) return runScript(() => openDoor(nx, ny));
  if (blocked(nx, ny)) {                                  // contra un obstáculo anda en el sitio, despacio
    if (!G.bump || G.bump >= BUMP_MS) { G.bump = 1; G.bumpN = (G.bumpN || 0) + 1; sfx('bump'); } else G.bump += dt;
    return;
  }
  G.bump = 0; G.going = true;
  G.mv = { dx, dy, p: Math.min(rest, 8), run: !!held.run };
  if (tileAt(nx, ny) === ',') G.fx.push({ k: 'grass', x: nx, y: ny, t: 0, ms: 330 });
}
function playerFrame() {
  if (G.pass) return stepFrame(passing().p, G.stepN);
  if (G.mv) return G.mv.run ? (G.mv.p < 10 ? 3 : 4 + (G.stepN % 2)) : stepFrame(G.mv.p, G.stepN);
  if (G.bump) return G.bump < BUMP_MS / 2 ? 1 + (G.bumpN % 2) : 0;
  return G.turn > TURN_MS / 3 ? 1 : 0;
}
// Se abre la puerta, entras andando y se cierra; al terminar, sales por ella (si no te has ido a otra zona)
async function openDoor(x, y) {
  const open = async () => { G.door = { x, y, k: 0, open: true }; sfx('door'); await sleep(DOOR_MS + 30); };
  await open(); await passDoor(false); G.door.open = false; await sleep(DOOR_MS);
  const d = G.map.doors[x + ',' + y], room = TRES.on() && ESCENAS.inside(d, x, y);     // en 3D se entra en el edificio
  try {
    if (room) { await fadeTo(1, 180); room.t0 = G.t; G.stage = room; await fadeTo(0, 180); }
    await (room ? ESCENAS.roomWalk(room, () => doorEvent(d)) : doorEvent(d));
  } finally {
    if (room && G.stage) { await fadeTo(1, 180); G.stage = null; await fadeTo(0, 180); }
    if (G.pass) { await open(); S.dir = OPP[S.dir]; await passDoor(true); if (G.door) G.door.open = false; }
  }
}
// un paso normal a través de la puerta; dentro no se te ve
async function passDoor(out) {
  const [dx, dy] = DIRS[out ? OPP[S.dir] : S.dir], q = G.pass = { dx, dy, out, t0: G.t };
  while (G.pass === q && passing().p < 16) await sleep(16);
  if (G.pass !== q) return;
  G.stepN++; G.pass = out ? null : { dx, dy, hid: true };
}
function passing() {
  const q = G.pass; if (!q) return null;
  if (q.hid) return { p: 0, x: q.dx * 16, y: q.dy * 16, hid: true };
  const p = Math.min(16, (G.t - q.t0) * 16 / STEP_MS), k = q.out ? 16 - p : p; return { p, x: q.dx * k, y: q.dy * k };
}

function onStep() {
  const ex = exitAt(S.x, S.y);
  if (ex && ex.to) {
    return runScript(async () => { await fadeTo(1); loadMap(ex.to, ex.tx, ex.ty); await fadeTo(0); });
  }
  if (tileAt(S.x, S.y) === ',' && G.map.yokai.length && Math.random() < .12) runScript(wildBattle);
}

function mapPress(k) {
  if (G.mv) return;
  if (k === 'a') {
    const [dx, dy] = DIRS[S.dir], x = S.x + dx, y = S.y + dy, key = x + ',' + y;
    const n = npcAt(x, y);
    if (n) return runScript(() => talkNPC(n));
    const t = tileAt(x, y);
    if (ekiAt(x, y)) return runScript(ekiGet);
    if (t === 'S' && G.map.signs[key]) return runScript(() => say(G.map.signs[key]));
    if (t === 'D' && G.map.doors[key]) return runScript(() => openDoor(x, y));
    if (t === '~' && G.map.water) return runScript(() => say(G.map.water));
  } else if (k === 'b' || k === 'start') runScript(mainMenu);
}

async function fadeTo(v, ms = 220) {
  const s = G.fade, t0 = performance.now();
  for (;;) { const k = Math.min(1, (performance.now() - t0) / ms); G.fade = s + (v - s) * k; if (k >= 1) break; await sleep(16); }
}

// reflejo en el agua de quien está en la orilla de arriba
function drawReflection(o, m, t) {
  const tx = Math.floor(o.x / 16), ty = Math.floor((o.y - 8) / 16) + 1, wet = (x, y) => (m.gnd[y] || [])[x] === '~';
  if (!wet(tx, ty)) return;
  const soft = isSoft(m.gnd[ty - 1][tx]), top = ty * 16 + (soft ? 4 : 9), wob = [0, 1, 0, -1][Math.floor(t / 320) & 3];
  ctx.save(); ctx.beginPath();
  for (let x = tx - 1; x <= tx + 1; x++) for (let y = ty; y < ty + 3 && wet(x, y); y++) ctx.rect(x * 16, Math.max(top, y * 16), 16, 16 - Math.max(0, top - y * 16));
  ctx.clip(); ctx.globalAlpha = .38; ctx.translate(0, 2 * o.y + 2); ctx.scale(1, -1); blit(ctx, o.s, o.x + wob, o.y); ctx.restore();
}
function drawMap() {
  const m = G.map, art = getMapArt(G.mapId), mw = m.tiles[0].length, mh = m.tiles.length, q = Math.round, t = G.t;
  let ppx = S.x * 16, ppy = S.y * 16;
  if (G.mv) { ppx += G.mv.dx * G.mv.p; ppy += G.mv.dy * G.mv.p; }
  const pas = passing(); if (pas) { ppx += pas.x; ppy += pas.y; }
  const cx = q(Math.max(0, Math.min(ppx - 112, mw * 16 - W))), cy = q(Math.max(0, Math.min(ppy - 72 + m.camY, mh * 16 - H)));
  ctx.drawImage(art.base, cx, cy, W, H, 0, 0, W, H);
  ctx.save(); ctx.translate(-cx, -cy);
  const x0 = Math.floor(cx / 16), y0 = Math.floor(cy / 16);
  for (let y = y0; y <= y0 + VH; y++) for (let x = x0; x <= x0 + VW; x++) if (m.gnd[y] && m.gnd[y][x] === '~') drawRipples(ctx, x * 16, y * 16, x, y, t);
  // flores: reposo, un lado, reposo, otro lado
  const sway = [0, 1, 0, -1][Math.floor(t / 270) & 3];
  if (sway) for (let y = y0; y <= y0 + VH; y++) for (let x = x0; x <= x0 + VW; x++) if (m.gnd[y] && m.gnd[y][x]) { const f = flowerPatch(m, G.mapId, x, y, sway); if (f) ctx.drawImage(f, x * 16, y * 16); }
  G.fx.forEach(f => { if (f.k === 'foot') drawFootprint(ctx, f.x * 16, f.y * 16, f.dir, f.t / f.ms, f.left); });
  const frame = playerFrame();
  const list = art.objs.filter(o => o.x - o.s.ax < cx + W && o.x - o.s.ax + o.s.w > cx && o.y + 8 > cy && o.y - o.s.h < cy + H);
  m.npcs.forEach(n => { const b = n.mv ? 16 - n.mv.p : 0, nx = n.x * 16 - (n.mv ? n.mv.dx * b : 0), ny = n.y * 16 - (n.mv ? n.mv.dy * b : 0); list.push({ s: charSprite(n.look, n.dir, n.mv ? stepFrame(n.mv.p, n.steps) : 0), x: q(nx + 8), y: q(ny + 14), key: ny + 2, who: true }); });
  const me = { s: charSprite(myLook(), S.dir, frame), x: q(ppx + 8), y: q(ppy + 14), key: pas && G.door ? G.door.y * 16 + 10 : ppy + 2, me: true, who: true }; if (!pas || !pas.hid) list.push(me);
  list.forEach(o => { if (o.who) drawReflection(o, m, t); });
  if (G.door && G.door.k) list.push({ door: G.door, key: G.door.y * 16 + 9 });
  const under = [[S.x, S.y]]; if (G.mv) under.push([S.x + G.mv.dx, S.y + G.mv.dy]);
  list.sort((a, b) => a.key - b.key).forEach(o => {
    if (o.door) return drawDoorway(ctx, o.door.x * 16, o.door.y * 16 + 13, o.door.k);
    blit(ctx, o.s, o.x, o.y);
    if (o.me) under.forEach(([x, y]) => { // la hierba tapa los pies, y se agita al entrar
      if (tileAt(x, y) !== ',') return;
      const f = G.fx.find(f => f.k === 'grass' && f.x === x && f.y === y);
      if (f) drawRustle(ctx, x * 16, y * 16, f.t / f.ms); else blit(ctx, tallTop(), x * 16 + 8, y * 16 + 16);
    });
  });
  if (!pas && !under.some(([x, y]) => tileAt(x, y) === ',')) { ctx.globalAlpha = .35; blit(ctx, me.s, me.x, me.y); ctx.globalAlpha = 1; } // silueta si queda detrás de algo
  for (let y = y0; y <= y0 + VH; y++) for (let x = x0; x <= x0 + VW; x++) if (tileAt(x, y) === 'E') drawFlame(ctx, x * 16 + 16, y * 16 + 5, t);
  m.bld.forEach(b => { if (b.t === 'jokoro') drawSmoke(ctx, b.x * 16 + 16, b.y * 16 - 4, t); });
  m.npcs.forEach(n => { const k = markOf(n.id); if (k) drawMark(ctx, n.x * 16 + 8 - (n.mv ? n.mv.dx * (16 - n.mv.p) : 0), n.y * 16 - 16 - (n.mv ? n.mv.dy * (16 - n.mv.p) : 0), k, t); });
  const ek = EKIS[G.mapId]; if (ek && !ekiHas(G.mapId)) drawMark(ctx, ek.at[0] * 16 + 8, ek.at[1] * 16 - 12, (S.eki || {})[G.mapId] === 0 ? '?' : '!', t);
  for (const key in m.doors) { const d = m.doors[key], k = d.id && markOf(d.id); if (k) { const [x, y] = key.split(','); drawMark(ctx, x * 16 + 8, y * 16 - 12, k, t); } }
  if (m.snow) { ctx.fillStyle = '#fff'; for (let i = 0; i < 46; i++) { const v = .018 + (i % 5) * .006; ctx.fillRect(cx + Math.floor(((i * 53 + Math.sin(t / 900 + i) * 8 - cx) % W + W) % W), cy + Math.floor(((i * 37 + t * v - cy) % H + H) % H), i % 4 ? 1 : 2, i % 4 ? 1 : 2); } }
  if (m.lights) { // noche de neones
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#8c84d0'; ctx.fillRect(cx, cy, W, H); ctx.globalCompositeOperation = 'lighter';
    art.lights.forEach(([x, y, r, c], i) => { const l = ctx.createRadialGradient(x, y, 1, x, y, r), k = Math.sin(G.t / 700 + i) > -.2 ? '55' : '44'; l.addColorStop(0, c + k); l.addColorStop(1, c + '00'); ctx.fillStyle = l; ctx.fillRect(x - r, y - r, r * 2, r * 2); });
  }
  ctx.restore();
}

// ============================================================
//  PERSONAJES, PUERTAS, MAESTROS
// ============================================================
const DOSE = () => [4, 4, 5, 6, 7, 8][lvl()], KANA_DOSE = 10; // novedades por conversación: a más nivel, más de golpe
function teachList(ids) {
  const out = [];
  (ids || []).forEach(id => {
    if (id.startsWith('row:')) KANA.filter(k => k.row === id.slice(4) && !S.known[k.id]).forEach(k => out.push(k));
    else { const e = ENTRY[id]; if (e && !S.known[id] && e.lvl <= lvl() + 1 && (e.cat !== 'kanji' || lvl() > 0)) out.push(e); }
  });
  // el kana, por filas enteras y sin mezclarlo con palabras
  const rows = [...new Set(out.filter(e => e.cat === 'kana').map(e => e.row))], kana = [];
  for (const r of rows) { const row = out.filter(e => e.row === r); if (kana.length && kana.length + row.length > KANA_DOSE) break; kana.push(...row); }
  return kana.length ? kana : out.slice(0, DOSE());
}
const asLines = (lines, who) => lines.map(l => typeof l === 'string' && who ? { who, es: l } : l);

async function talkNPC(n) {
  while (n.mv) await sleep(16);                            // termina el paso antes de atenderte
  if (n.x !== undefined) n.dir = OPP[S.dir];
  if (await recEntrega(n) || await histTalk(n) || await arcTalk(n) || await vidaTalk(n) || await questTalk(n)) return;
  if (n.battle) return trainerEvent(n);
  if (await recTalk(n)) return;
  let lines = n.lines;
  if (n.flagLines) for (const f in n.flagLines) if (S.flags[f]) lines = n.flagLines[f];
  const news = teachList(n.teach);
  const seenKey = 'talk_' + (n.id || n.name);
  const seen = S.flags[seenKey];
  const moreKana = news.some(e => e.cat === 'kana'), ch = charlaAt(n.id), talk = () => withMusic('silencio', () => doCharla(ch));
  if (ch && seen) {
    const c = await choose([charlaDone(ch.id) ? '💬 Conversar otra vez' : '💬 Conversar', news.length ? '📖 Aprender algo nuevo' : '👋 Solo saludar', 'Ahora no'], { prompt: { who: n.name, es: `${jpHTML(ch.jp)} · ${esc(ch.es)}` } });
    if (c === 0) return talk(); if (c !== 1) return; if (news.length) return teach(news, n.name);
  }
  if (n.after && seen && !moreKana) lines = n.after;
  if (news.length && seen) {
    if (!moreKana) await say(asLines(lines, n.name));
    const c = await choose(['Sí, enséñame más', 'Ahora no'], { prompt: { who: n.name, es: moreKana ? '¿Seguimos con más sílabas?' : '¿Quieres aprender algo más?' } });
    if (c === 0) await teach(news, n.name);
    return;
  }
  await say(asLines(lines, n.name));
  if (!news.length && n.after && !seen) await say(asLines(n.after, n.name));
  if (seen && !news.length) await recDePaso(n);
  S.flags[seenKey] = true;
  await teach(news, n.name);
  if (ch && !seen && await choose(['💬 Sí, conversemos', 'Ahora no'], { prompt: { who: n.name, es: `¿Hablamos un rato? <b>${esc(ch.es)}</b>, con tus propias palabras.` } }) === 0) return talk();
}

async function teach(news, who) {
  if (!news.length) return;
  const kana = news.filter(e => e.cat === 'kana'), words = news.filter(e => e.cat !== 'kana');
  if (kana.length) await kanaCard(kana);
  for (const e of words) await wordCard(e);
  await say({ who, es: '¿Lo recuerdas? ¡Una pregunta rápida de repaso!' });
  const e = pick(news);
  const { ok } = await askQuestion(makeQuestion(e), { feedback: true });
  record(e, ok);
  if (words.length) S.flags.doses = (S.flags.doses || 0) + 1;
  save(); checkRank();
  if (words.length && S.flags.doses % 3 === 0) await offerText(who);
}

// ---------- MISIONES ----------
// S.quests[id]: paso en el que va (0…); al terminar, 'fin'
const questOf = id => QUESTS.find(q => q.id === id);
const questState = id => (S.quests || {})[id];
const questDone = id => questState(id) === 'fin';
const openQuests = () => QUESTS.filter(q => typeof questState(q.id) === 'number');
const stepFor = at => openQuests().find(q => q.steps[questState(q.id)].at === at);
const questMark = at => (!at ? null : stepFor(at) ? '?' : QUESTS.some(q => q.giver === at && questState(q.id) === undefined) ? '!' : null);
const markOf = at => recDestino(at) || histMark(at) || arcMark(at) || vidaMark(at) || questMark(at) || recOferta(at) || charlaMark(at);
function setQuest(id, v) { (S.quests = S.quests || {})[id] = v; save(); }

// Primero se oye la frase en japonés sin traducir; después hay que demostrar que se ha entendido
async function questAsk(who, a) {
  const isJp = t => /[ぁ-んァ-ヶ一-龯]/.test(t);
  for (let tries = 0; ; tries++) {
    await say({ who, jp: a.jp });
    const { ok } = await askQuestion(finalizeQ({ prompt: a.q, big: jpHTML(a.jp), sub: S.opts.romaji ? romaji(a.jp) : '',
      opts: a.o.map(o => jpHTML(o) + (S.opts.romaji && isJp(o) ? `<small>${esc(romaji(o))}</small>` : '')), explain: `«${esc(a.es)}»` }), { feedback: true });
    S.stats[ok ? 'ok' : 'ko']++;
    if (ok) return tries;
    await say({ who, es: '¿Me has entendido bien? Te lo repito despacio.' });
  }
}
async function questTalk(n) {
  const id = n.id, q = stepFor(id);
  if (q) {
    const i = questState(q.id), st = q.steps[i];
    if (st.ask) { const tries = await questAsk(n.name, st.ask); S.xp += tries ? 3 : 8; }
    if (st.end) await say({ who: n.name, ...st.end });
    if (i + 1 < q.steps.length) { setQuest(q.id, i + 1); sfx('sel'); toast(`📜 ${q.steps[i + 1].hint}`); return true; }
    setQuest(q.id, 'fin'); S.xp += 25; sfx('stamp'); save();
    await showOverlay('card', `<div class="ctitle">¡Misión cumplida!</div><div class="big" style="font-size:22px">📜 ${esc(q.title)}</div><div class="mean">Has recibido: <b>${esc(q.reward)}</b></div><div class="small">+25 de experiencia</div><div class="hint">Z para continuar</div>`, ['a']);
    checkRank(); return true;
  }
  const nw = QUESTS.find(q => q.giver === id && questState(q.id) === undefined);
  if (!nw) return false;
  const c = await choose(['Claro, dime', 'Ahora no'], { prompt: { who: n.name, jp: 'すみません、{手伝|てつだ}って くれませんか？', es: 'Perdona, ¿podrías echarme una mano?' } });
  if (c !== 0) return false;
  await questAsk(n.name, nw.offer);
  setQuest(nw.id, 0); sfx('stamp'); toast(`📜 Nueva misión: <b>${esc(nw.title)}</b>`);
  await say(`<b>${nw.title}</b><br>${nw.steps[0].hint}`);
  return true;
}
function drawMark(g, x, y, k, t) {
  if (k[1] === 'C') {                                      // conversación: un globo blanco con puntos
    const X = Math.round(x) - 7, Y = Math.round(y) - 11 + Math.round(Math.sin(t / 260) * 1.5);
    g.fillStyle = '#282838'; g.fillRect(X + 1, Y, 13, 9); g.fillRect(X, Y + 1, 15, 7); g.fillRect(X + 4, Y + 9, 4, 1); g.fillRect(X + 4, Y + 10, 2, 1); g.fillStyle = '#fff'; g.fillRect(X + 1, Y + 1, 13, 7); g.fillRect(X + 5, Y + 8, 2, 1); g.fillStyle = '#3f6fc4'; for (const i of [3, 6, 9]) g.fillRect(X + i, Y + 4, 2, 2);
    return;
  }
  const main = k[1] === 'M', lv = k[1] === 'N', vi = k[1] === 'V', re = k[1] === 'R'; k = k[0];   // historia principal: en rojo; misiones de nivel: en azul; un año en Japón: en verde; recados: en naranja
  const b = Math.round(Math.sin(t / 260) * 1.5), X = Math.round(x) - 5, Y = Math.round(y) - 13 + b;
  g.fillStyle = '#282838'; g.fillRect(X + 1, Y, 9, 12); g.fillRect(X, Y + 1, 11, 10); g.fillRect(X + 4, Y + 12, 3, 2);
  g.fillStyle = main ? '#d8322c' : lv ? '#2f6fd0' : vi ? '#2f9a4a' : re ? '#e87a20' : k === '!' ? '#f8d048' : '#88d0f8'; g.fillRect(X + 1, Y + 1, 9, 10); g.fillStyle = main || lv || vi || re ? '#fff' : '#c83028';
  if (k === '!') { g.fillRect(X + 4, Y + 2, 3, 5); g.fillRect(X + 4, Y + 8, 3, 2); }
  else { g.fillRect(X + 3, Y + 2, 5, 1); g.fillRect(X + 7, Y + 3, 1, 2); g.fillRect(X + 5, Y + 5, 2, 1); g.fillRect(X + 5, Y + 6, 1, 1); g.fillRect(X + 5, Y + 8, 1, 2); }
}

// ---------- HISTORIA PRINCIPAL (js/historia.js) ----------
// S.hist[id]: 1 = hay que ver a alguien · 2 = toca leer · 'fin' = página conseguida
const histOf = at => HISTORIA.find(h => h.giver === at || h.at === at);
const histPart = p => HISTORIA.filter(h => h.part === p), histLeft = (p = 1) => histPart(p).filter(h => !histDone(h.id));
const histReady = h => histPart(h.part).pop() !== h || histLeft(h.part).length === 1;   // el último capítulo de cada parte pide todos los demás
const cartasListas = () => !histLeft(2).length && histDone('naha') && !S.flags.cartas;   // las seis cartas están listas para entregárselas a Hana
function histMark(at) {
  const h = at && histOf(at), s = h && S.hist[h.id];
  if (!h) return null;
  if (s === 'fin') return at === 'hist_naha' && cartasListas() ? '!M' : null;
  return at === h.at ? (s === 1 ? '?M' : null) : s === undefined ? (histReady(h) ? '!M' : null) : s === 2 ? '?M' : null;
}
const setHist = (h, v) => { S.hist[h.id] = v; save(); };
const histTier = () => (S.level >= 5 ? 2 : S.level >= 3 ? 1 : 0);
async function histTalk(n) {
  const h = histOf(n.id); if (!h) return false;
  const s = S.hist[h.id];
  if (n.id === h.at) {
    if (s !== 1) return false;
    S.xp += await questAsk(n.name, h.step) ? 3 : 8;
    setHist(h, 2); sfx('sel'); toast(`⭐ ${h.end.hint}`); return true;
  }
  if (s === 'fin' && h.id === 'naha' && cartasListas()) { await entregaCartas(); return true; }
  if (s === 'fin') {
    const c = await choose(['Leer otra vez la historia', 'Ahora no'], { prompt: { who: h.who, jp: h.end.jp, es: h.end.es } });
    if (c === 0) await histRead(h, true);
    return true;
  }
  if (s === undefined) {
    if (!histReady(h)) { await say({ who: h.who, es: h.part === 2 ? `Tengo la última carta. Pero hay que leerlas en orden: trae primero las demás. Te faltan <b>${histLeft(2).length - 1}</b>: míralas en Menú → Misiones.` : `Vienes por el cuaderno, ¿verdad? Trae primero todas las demás páginas. Te faltan <b>${histLeft().length - 1}</b>: míralas en Menú → Misiones.` }); return true; }
    const c = await choose(['Sí, quiero conocerla', 'Ahora no'], { prompt: { who: h.who, es: h.part === 2 ? 'Guardo una carta que tu abuela dejó aquí en 1992, para una amiga que se llama Hana. Para dártela, tienes que entender la historia de este lugar. ¿Empezamos?' : 'Guardo una página del cuaderno de tu abuela. Para dártela, tienes que entender la historia de este lugar. ¿Empezamos?' } });
    if (c !== 0) return true;
    await questAsk(h.who, h.offer);
    setHist(h, 1); sfx('stamp'); toast(`⭐ ${h.part === 2 ? 'Cartas a Hana' : 'Historia principal'}: <b>${esc(h.es)}</b>`);
    await say(`⭐ <b>${esc(h.es)}</b><br>${h.step.hint}`); return true;
  }
  if (s === 1) { await say({ who: h.who, es: h.step.hint }); return true; }
  await say({ who: h.who, es: S.level ? 'Muy bien. Aquí tienes la historia de este lugar. Léela con calma: después te haré unas preguntas.' : 'Muy bien. Te cuento la historia de este lugar, con traducción. Cuando sepas más japonés, vuelve y léela por tu cuenta.' });
  if (!await histRead(h)) { await say({ who: h.who, es: 'Todavía no la has entendido del todo. Vuelve a hablar conmigo cuando quieras intentarlo otra vez.' }); return true; }
  setHist(h, 'fin'); S.xp += 60; sfx('stamp'); save();
  await say({ who: h.who, jp: h.end.jp, es: h.end.es });
  await histPage(h, h.part === 2 ? '¡Una carta para Hana!' : '¡Nueva página del cuaderno!');
  if (h.fin.length) {
    await say(h.fin);
    if (h.part === 2) await say(histDone('naha') ? '💌 Tienes las seis cartas. Llévaselas a <b>Hana</b>: te espera en <b>Okinawa</b>.' : '💌 Tienes las seis cartas. Para saber quién es Hana, completa antes <b>el cuaderno de la abuela</b>: Menú → Misiones → Historia principal.');
    else await showOverlay('card', `<div class="ctitle">⭐ ¡Historia principal completada!</div><div class="big" style="font-size:22px">📔</div><div class="mean">Has reunido las ${histPart(1).length} páginas del cuaderno de tu abuela.</div><div class="small">Puedes releerlo en Menú → Misiones. La carta te espera en el camino al N1.</div><div class="hint">Z para continuar</div>`, ['a']);
  }
  const to = Object.keys(HNEED).filter(k => HNEED[k] === h.id && !wasOpen(k)), open = to.filter(isOpen), shut = to.filter(k => !isOpen(k));
  if (open.length) await say(`🗾 Ya puedes ir a: ${open.map(k => `<b>${placeName(k)}</b>`).join(', ')}.`);
  if (shut.length) await say(`Con esta página y el sello de ${[...new Set(shut.flatMap(k => NEED[k]))].filter(id => !S.stamps.includes(id)).map(id => `<b>${STAMPS.find(x => x.id === id).name}</b>`).join(' o de ')} podrás ir a: ${shut.map(k => `<b>${placeName(k)}</b>`).join(', ')}.`);
  if (h.id === 'naha' && cartasListas()) await say('💌 Y llevas contigo las seis cartas de tu abuela. Vuelve a hablar con <b>Hana</b> para entregárselas.');
  checkRank(); return true;
}
// Final de la segunda parte: Hana lee las cartas y contesta
async function entregaCartas() {
  if (await choose(['Sí, entregárselas', 'Todavía no'], { prompt: { who: 'Hana', es: 'Llevas un paquete de cartas muy antiguas… ¿Son para mí?' } }) !== 0) return;
  await withMusic('templo', async () => {
    await say(CARTA_HANA);
    await showOverlay('panel letter', `<h2>💌 La respuesta de Hana</h2>${respuestaHTML()}<button class="close">✖</button>`);
  });
  S.flags.cartas = true; S.xp += 120; sfx('stamp'); save();
  await showOverlay('card', '<div class="ctitle">💌 ¡Cartas entregadas!</div><div class="big" style="font-size:22px">📔</div><div class="mean">Treinta y cuatro años después, las seis cartas han llegado a Okinawa.</div><div class="small">La respuesta de Hana está en Menú → Misiones → Cartas a Hana.</div><div class="hint">Z para continuar</div>', ['a']);
  checkRank();
}
const respuestaHTML = () => CARTA_RESPUESTA.map(l => `<div class="lt"><div class="ljp">${jpHTML(l.jp)} ${spkBtn(l.jp, 'Hana')}</div><div class="exe">${esc(l.es)}</div></div>`).join('');
// La misma historia, en la versión de tu nivel (o más difícil); al releer, en la que quieras
async function histRead(h, again) {
  if (!S.level) { await textPanel(h.texts[0], true); return true; }
  const min = histTier(), list = h.texts.filter((t, i) => again || i >= min), start = again ? min : 0;
  for (;;) {
    const c = list.length === 1 ? 0 : await choose(list.map((t, i) => `${textOk(t) ? '✅' : '📖'} ${t.tag}${i === start ? ' · tu nivel' : ''}`), { cls: 'menu', start, prompt: { who: h.who, es: '¿Qué versión quieres leer?' } });
    if (c < 0 || c >= list.length) return false;
    const t = list[c], hits = await withMusic('templo', () => doText(t));
    if (again || hits > t.qs.length / 2) return true;
    if (await choose(['Intentarlo otra vez', 'Más tarde'], { prompt: { who: h.who, es: `Has acertado ${hits} de ${t.qs.length}; hacen falta ${Math.floor(t.qs.length / 2) + 1}. ¿Lo intentas de nuevo?` } }) !== 0) return false;
  }
}
const pageHTML = h => `<div class="small">${h.part === 2 ? 'Carta' : 'Página'} ${histPart(h.part).indexOf(h) + 1} de ${histPart(h.part).length} · ${placeName(h.map)}</div><div class="lt"><div class="ljp">${jpHTML(h.page.jp)} ${spkBtn(h.page.jp, 'Abuela')}</div><div class="exe">${esc(h.page.es)}</div></div>`;
const histPage = (h, title) => showOverlay('panel letter', `<h2>${h.part === 2 ? '💌' : '📔'} ${title || (h.part === 2 ? 'Cartas a Hana' : 'El cuaderno de la abuela')}</h2>${pageHTML(h)}<button class="close">✖</button>`);
const showDiary = () => showOverlay('panel letter', `<h2>📔 El cuaderno de la abuela</h2>${histPart(1).filter(h => histDone(h.id)).map(pageHTML).join('') || '<div class="exe">Todavía no tienes ninguna página. La primera la guarda la cronista Kiku, junto al Sensō-ji de Asakusa.</div>'}<button class="close">✖</button>`);
async function showHist(part = 1) {
  const all = histPart(part);
  if (part === 2 && !Object.keys(S.hist).some(k => all.some(h => h.id === k))) await say({ who: 'Sakura', es: 'Tu abuela volvió a Japón en 1992 para buscar a su amiga <b>Hana</b>. No la encontró, pero le dejó seis cartas por el camino, de norte a sur. ¿Las reunimos?' });
  for (let i = Math.max(0, all.findIndex(h => !histDone(h.id)));;) {
    i = await choose([...all.map(h => { const s = S.hist[h.id]; return `${s === 'fin' ? '✅' : s ? '⭐' : isOpen(h.map) && histReady(h) ? '❗' : '🔒'} ${esc(h.es)}<small>${placeName(h.map).replace('Tokio · ', '')}</small>`; }), ...(part === 2 && !histLeft(2).length ? ['💌 La entrega a Hana'] : []), 'Volver'], { cls: 'menu texts', start: i });
    const h = all[i];
    if (!h && i === all.length && part === 2 && !histLeft(2).length) { if (S.flags.cartas) await showOverlay('panel letter', `<h2>💌 La respuesta de Hana</h2>${respuestaHTML()}<button class="close">✖</button>`); else await say(histDone('naha') ? 'Lleva las cartas a <b>Hana</b>, en <b>Okinawa</b>: tiene un <b>!</b> rojo encima.' : 'Primero completa <b>el cuaderno de la abuela</b>: así sabrás quién es Hana y dónde está.'); continue; }
    if (!h) return;
    const s = S.hist[h.id];
    if (s === 'fin') {
      const c = await choose([part === 2 ? '💌 Leer la carta' : '📔 Página del cuaderno', '📖 Leer la historia', 'Volver'], { cls: 'menu' });
      if (c === 0) await histPage(h); else if (c === 1) await histRead(h, true);
    } else await say(s === 1 ? h.step.hint : s === 2 ? h.end.hint : !isOpen(h.map) ? lockMsg(h.map) : histReady(h) ? `Busca a <b>${h.who}</b> en <b>${placeName(h.map)}</b>: lleva un <b>!</b> rojo encima.` : part === 2 ? 'Esta es la última carta: antes tienes que reunir las otras cinco.' : 'Este es el último capítulo: antes tienes que reunir todas las demás páginas.');
  }
}
async function showMissions() {
  for (let i = 0;;) {
    i = await choose([`⭐ Historia principal (${histPart(1).length - histLeft().length}/${histPart(1).length})`, `💌 Cartas a Hana (${histPart(2).length - histLeft(2).length}/${histPart(2).length})`, `🎒 Un año en Japón (${vidaCount()}/${vidaOf(1).length})`, `🏚️ Segundo año: la casa vieja (${vidaCount(2)}/${vidaOf(2).length})`, `🏮 Misiones de nivel (${arcDone()}/${arcAll()})`, '📔 El cuaderno de la abuela', `📜 Encargos de la gente (${QUESTS.filter(q => questDone(q.id)).length}/${QUESTS.length})`, `🔖 Sellos de estación (${ekiCount()}/${EKI_IDS.length})`, 'Volver'], { cls: 'menu', start: i });
    const go = [showHist, () => showHist(2), () => showVida(), () => showVida(2), showArcs, showDiary, showQuests, showEki][i]; if (!go) return; await go();
  }
}
async function showQuests() {
  const rows = QUESTS.map(q => { const s = questState(q.id), pl = REGIONS[q.map].name.replace('Tokio · ', '');
    if (s === undefined) return S.flags['visit_' + q.map] ? `<div class="pcard">❔ <b>Alguien necesita ayuda</b> · ${pl}<div class="small">Busca a quien tenga un ! encima.</div></div>` : '';
    return s === 'fin' ? `<div class="pcard">✅ <b>${esc(q.title)}</b> · ${pl}<div class="small">Recuerdo: ${esc(q.reward)}</div></div>` : `<div class="pcard">📜 <b>${esc(q.title)}</b> · ${pl}<div class="small">${jpHTML(q.steps[s].hint)}</div></div>`; }).join('');
  await showOverlay('panel', `<h2>📜 Encargos</h2><div class="small">${QUESTS.filter(q => questDone(q.id)).length} de ${QUESTS.length} cumplidas</div>${S.ekiben ? `<div class="small">🍱 Ekiben probados: ${Object.keys(S.ekiben).length} de ${Object.keys(EKIBEN).length}</div>` : ''}${rows || '<div class="pcard">Todavía no conoces a nadie que necesite ayuda. Toma el metro en la estación de Asakusa y visita Ueno.</div>'}<button class="close">✖</button>`);
}

async function doorEvent(d) {
  if (d.heal) {
    const c = await choose(['Descansar', 'No, gracias'], { prompt: { who: d.who, jp: 'いらっしゃいませ！', es: `Bienvenido/a a ${d.place}. ¿Quieres descansar?` } });
    if (c !== 0) return;
    await fadeTo(1); sfx('heal'); S.hp = maxHP(); S.ryokan = { map: G.mapId, x: S.x, y: S.y }; save(); await sleep(500); await fadeTo(0);
    return say({ who: d.who, jp: 'ゆっくり やすんで ください。', es: 'Descansa tranquilo/a. Has recuperado toda tu energía (気) y se ha guardado la partida.' });
  }
  if (d.train) return trainEvent();
  return talkNPC(d);
}

async function trainerEvent(n) {
  const b = n.battle;
  if (S.flags[b.flag]) {
    if (n.flagLines && n.flagLines[b.flag]) await say(asLines(n.flagLines[b.flag], n.name));
    const c = await choose(['Practicar', 'No, gracias'], { prompt: { who: n.name, es: '¿Quieres un combate de práctica? (sin premio, pero ganas XP)' } });
    if (c === 0) await trainerBattle(n, true);
    return;
  }
  await say(asLines(n.lines, n.name));
  const todo = (n.needs || []).filter(id => !questDone(id)).map(questOf);
  if (todo.length) return say({ who: n.name, es: `Pero antes, ayuda a la gente del barrio. ${todo.length > 1 ? 'Quedan estas misiones' : 'Queda esta misión'}: ${todo.map(q => `<b>${q.title}</b>`).join(' y ')}. Busca a quien tenga un <b>!</b> encima.` });
  const st = zoneStudy(b.region);
  if (st.have < st.need) return say([{ who: n.name, es: `Todavía no estás a punto. Quiero que lleves a ★★ al menos <b>${st.need}</b> entradas de esta zona; tienes <b>${st.have}</b>.` }, { who: n.name, es: 'Habla con la gente de aquí, usa Menú → Repasar y vuelve dentro de un rato: lo que se recuerda pasado un tiempo es lo que de verdad se sabe.' }]);
  const c = await choose(['¡Acepto!', 'Todavía no'], { prompt: { who: n.name, es: '¿Aceptas el desafío?' } });
  if (c !== 0) return say({ who: n.name, es: 'Vuelve cuando estés listo/a. ¡Repasa tu diccionario en el menú!' });
  await trainerBattle(n, false);
}

// lo aprendido de una zona, contando solo lo cercano al nivel de quien juega
function zoneStudy(region) {
  const L = lvl(), pool = [...VOCAB, ...KANA, ...KANJI, ...GRAMMAR].filter(e => e.region === region && e.lvl <= L + 1 && e.lvl >= Math.min(1, L) && e.lvl >= L - 1 && (L === 0 || e.cat !== 'kana') && !(L === 0 && e.cat === 'kanji'));
  return { have: pool.filter(e => mastery(e.id) >= 2).length, need: Math.min(10, Math.ceil(pool.length * .5)) };
}
async function trainerBattle(n, practice) {
  const b = n.battle, L = lvl();
  const usable = b.grammar.filter(id => ENTRY[id].lvl <= L + 1);
  const fresh = usable.map(id => ENTRY[id]).filter(g => !S.known[g.id]);
  if (fresh.length) {
    await say({ who: n.name, es: 'Antes de empezar, te explico la gramática que voy a preguntarte:' });
    for (const g of fresh) await wordCard(g, '¡Nueva gramática!');
  }
  if (S.hp < maxHP()) { S.hp = maxHP(); await say({ who: n.name, es: 'Toma un poco de té antes del combate. (Recuperas toda tu energía 気)' }); }
  const won = await battle({ kind: 'master', name: n.name, jp: '', look: n.look || 'rival', hp: b.hp + (L >= 3 ? 1 : 0), region: b.region, grammar: usable });
  if (won && !practice) {
    S.flags[b.flag] = true;
    if (b.stamp) { S.stamps.push(b.stamp); S.hp = maxHP(); await withMusic('victoria', () => stampCeremony(b.stamp)); }
    await say(asLines(n.win, n.name));
    save();
  }
}

async function stampCeremony(id) {
  const s = STAMPS.find(x => x.id === id);
  sfx('stamp');
  await showOverlay('card', `<div class="ctitle">¡Has conseguido un 御朱印 (goshuin)!</div><div class="stamp big">${s.kanji}</div>
    <div class="mean">${s.name} · ${s.place}</div><div class="small">${S.stamps.length} de ${STAMPS.length} sellos · energía máxima (気): ${maxHP()}. Míralo en Menú → Sellos.</div><div class="hint">Z para continuar</div>`, ['a']);
}

// ============================================================
//  COMBATE (preguntas = ataques)
// ============================================================
function pickNewWord(region) {
  const L = lvl();
  const cand = [...VOCAB, ...KANA, ...KANJI].filter(e => !S.known[e.id] && e.lvl <= L + 1 && e.lvl >= L - 1 && (e.cat === 'word' || (e.cat === 'kana') === (L === 0)));
  const reg = cand.filter(e => e.region === region);
  const pool = reg.length ? reg : cand;
  if (!pool.length) return null;
  const minL = Math.min(...pool.map(e => e.lvl));
  return pick(pool.filter(e => e.lvl <= minL + (minL < 1 || Math.random() < .1 ? 1 : 0)));
}
function pickEntry(cfg, last, count, fresh) {
  if (count === 0 && fresh) return fresh;
  const gram = knownList(e => e.cat === 'grammar' && (cfg.grammar ? cfg.grammar.includes(e.id) : true));
  let list = gram.length && Math.random() < (cfg.kind === 'wild' ? .2 : .5) ? gram : knownList(e => e.cat !== 'grammar');
  if (!list.length) list = gram.length ? gram : KANA.slice(0, 5);
  if (list.length > 1) list = list.filter(e => e.id !== last);
  return weightedPick(list, e => (e.region === cfg.region ? 3 : 1) * (6 - mastery(e.id)) * ((S.known[e.id]?.due || 0) <= Date.now() ? 3 : 1));
}

async function wildBattle() {
  const id = pick(G.map.yokai), y = YOKAI[id];
  await battle({ kind: 'wild', id, name: y.name, jp: y.jp, hp: y.hp + (lvl() >= 3 ? 1 : 0), region: G.map.region });
}

function hpBar(v, m) {
  const p = Math.max(0, v / m * 100), col = p > 50 ? '#3ac060' : p > 20 ? '#f2c12e' : '#e84a3a';
  return `<div class="hp"><span>HP</span><div class="bar"><i style="width:${p}%;background:${col}" data-p="${p}"></i></div></div>`;
}
// la barra baja poco a poco, punto a punto; devuelve lo que tarda
function hpMove(el, v, m) {
  const i = el.querySelector('.bar i'), d = document.createElement('div'); d.innerHTML = hpBar(v, m);
  const n = d.querySelector('i'), ms = Math.abs(i.dataset.p - n.dataset.p) * 8;
  i.style.transition = `width ${ms}ms linear, background 0s ${ms / 2}ms`; i.style.width = n.style.width; i.style.background = n.style.background; i.dataset.p = n.dataset.p; return ms;
}
function updateHUD() {
  const B = G.battle; if (!B) return 0;
  if (B.hud) { $('#bMe .hj').textContent = `気 ${S.hp}/${maxHP()}`; return Math.max(hpMove($('#bFoe'), B.foeHP, B.foeMax), hpMove($('#bMe'), S.hp, maxHP())); }
  B.hud = true;
  $('#bFoe').innerHTML = `<div class="hn">${esc(B.cfg.name)} <span class="hj">${B.cfg.jp || ''}</span></div>${hpBar(B.foeHP, B.foeMax)}`;
  $('#bMe').innerHTML = `<div class="hn">${esc(S.name)} <span class="hj">気 ${S.hp}/${maxHP()}</span></div>${hpBar(S.hp, maxHP())}`;
  return 0;
}

// Ritmo del combate: los dos entran deslizándose desde lados opuestos; quien pega embiste, y quien recibe parpadea antes de que baje su barra
const SLIDE_MS = 2010, COLPO_MS = 170, BLINK_MS = 536, SINK_MS = 268;
const blinkOff = x => x >= 0 && x < BLINK_MS && !(Math.floor(x / 67) & 1);
const darkSprite = s => { const c = mkCanvas(s.c.width, s.c.height), g = c.getContext('2d'); g.drawImage(s.c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(40,36,66,.66)'; g.fillRect(0, 0, c.width, c.height); return { ...s, c }; };
async function battle(cfg) {
  const B = G.battle = { cfg, foeHP: cfg.hp, foeMax: cfg.hp, hurt: -9999, shake: -9999, gone: 0, lost: 0, slide: () => Math.max(0, 1 - (G.t - B.t0) / SLIDE_MS) };
  sfx('enc');
  if (CALMO) await fadeTo(1); else { await trans('gray', 536); await (cfg.kind === 'wild' ? trans('slice', 520) : trans('kasa', 1140)); }
  B.t0 = CALMO ? G.t - SLIDE_MS : G.t; G.scene = 'battle'; $('#banner').classList.add('hidden');
  if (CALMO) await fadeTo(0); else trans('open', 640);
  while (B.slide() > 0) await sleep(16);
  updateHUD(); $('#bhud').classList.remove('hidden'); if (!CALMO) await sleep(390);
  if (cfg.kind === 'wild') {
    await say(`¡Un yōkai salvaje aparece: <b>${cfg.name}</b> (${cfg.jp})!`);
    const seenKey = 'seen_' + cfg.id;
    if (!S.flags[seenKey]) { S.flags[seenKey] = true; await say(YOKAI[cfg.id].lore + ' Solo se calma si le respondes bien en japonés.'); }
    const nw = pickNewWord(cfg.region);
    if (nw) { await wordCard(nw, `¡${cfg.name} te enseña algo nuevo!`); B.fresh = nw; }
  } else {
    await say(`¡<b>${esc(cfg.name)}</b> te desafía! Cada respuesta correcta es un golpe.`);
  }
  let streak = 0, last = null, count = 0, fled = false;
  const ask = x => { B.ask = x; $('#bMe').classList.toggle('bob', x); };
  while (B.foeHP > 0 && S.hp > 0) {
    const e = pickEntry(cfg, last, count, B.fresh); last = e.id; count++;
    ask(true); const { ok, flee } = await askQuestion(makeQuestion(e), { feedback: true, flee: cfg.kind === 'wild' }); ask(false);
    if (flee) { fled = true; break; }
    record(e, ok);
    if (ok) {
      streak++; const dmg = streak >= 3 ? 2 : 1;
      if (dmg > 1) toast('🔥 ¡Combo! Daño ×2');
      B.foeHP = Math.max(0, B.foeHP - dmg); B.hurt = G.t;
    } else { streak = 0; S.hp--; B.shake = G.t; }
    await sleep(COLPO_MS); sfx('hit'); await sleep(BLINK_MS); await sleep(updateHUD() + 120);
  }
  if (fled) { await say('¡Has escapado sin problemas!'); await fadeTo(1); $('#bhud').classList.add('hidden'); G.battle = null; G.scene = 'map'; await fadeTo(0); save(); return false; }
  const won = B.foeHP <= 0;
  if (won) {
    B.gone = G.t; await sleep(600);
    S.stats.battles++;
    const xp = cfg.kind === 'wild' ? 10 : 30; S.xp += xp;
    await say(cfg.kind === 'wild' ? `¡Has calmado a ${cfg.name}! Se aleja contento. (+${xp} XP)` : `¡Has vencido a ${esc(cfg.name)}! (+${xp} XP)`);
    checkRank();
  } else {
    B.lost = G.t; await sleep(SINK_MS + 300);
    await say(['¡Te has quedado sin energía (気)!', 'No pasa nada: repasa las palabras falladas en el diccionario. Vuelves al último lugar donde descansaste.']);
  }
  await fadeTo(1); $('#bhud').classList.add('hidden'); G.battle = null;
  if (!won) { S.hp = maxHP(); loadMap(S.ryokan.map, S.ryokan.x, S.ryokan.y, 'down'); } else G.scene = 'map';
  await fadeTo(0); save();
  return won;
}

function drawBattle() {
  const B = G.battle, t = G.t, wild = B.cfg.kind === 'wild', R = Math.round, sl = B.slide(), h = t - B.hurt, s = t - B.shake;
  const lunge = x => x < 0 || x > 268 ? 0 : x < 134 ? x / 134 : 2 - x / 134, shk = x => x >= 0 && x < 200 ? [3, -3][Math.floor(x / 33) & 1] : 0;
  drawBackdrop(ctx, REGIONS[B.cfg.region] ? B.cfg.region : 'tokaido');
  // quien cae vencido se hunde tras su suelo
  const fig = (sp, x, y, t1) => {
    const k = t1 ? Math.min(1, (t - t1) / SINK_MS) : 0; if (k >= 1) return;
    ctx.save(); if (k) { ctx.beginPath(); ctx.rect(0, 0, W, y + 3); ctx.clip(); } blit(ctx, sp, R(x), R(y + k * sp.h)); ctx.restore();
  };
  // rival: los yōkai se calman y se alejan flotando; los maestros se hunden
  B.sp = B.sp || (wild ? yokaiSprite(B.cfg.id) : charSprite(B.cfg.look, 'down', 0, 2));
  const fx = 182 - sl * W - lunge(s) * 18 + shk(h - COLPO_MS); let fy = 67 + lunge(s) * 8;
  if (!blinkOff(h - COLPO_MS)) {
    if (wild) { fy += sl || B.gone ? 0 : R(Math.sin(t / 420)); if (B.gone) { ctx.globalAlpha = Math.max(0, 1 - (t - B.gone) / 500); fy -= (t - B.gone) / 25; } }
    fig(B.sp, fx, fy, wild ? 0 : B.gone); ctx.globalAlpha = 1;
    const k = wild && !B.gone ? 1 - Math.max(0, Math.min(1, (t - B.t0 - SLIDE_MS) / SINK_MS)) : 0;      // entra en sombra y se aclara al llegar
    if (k) { ctx.globalAlpha = k; fig(B.dk = B.dk || darkSprite(B.sp), fx, fy); ctx.globalAlpha = 1; }
  }
  if (!blinkOff(s - COLPO_MS)) fig(charSprite(myLook(), 'up', 0, 2), 60 + sl * W + lunge(h) * 18 + shk(s - COLPO_MS), 108 - lunge(h) * 8 + (B.ask ? 1 + R(Math.sin(t / 97.4)) : 0), B.lost);      // mientras eliges, se mece un píxel
  const star = (x, y, k) => { if (k < 0 || k > 1) return; for (let i = 0; i < 8; i++) { const a = i * .785, r = 4 + k * 13, z = k < .5 ? 3 : 2; ctx.fillStyle = i & 1 ? '#ffe060' : '#fff'; ctx.fillRect(R(x + Math.cos(a) * r), R(y + Math.sin(a) * r), z, z); } };
  star(178, 44, (h - COLPO_MS) / 200); star(63, 84, (s - COLPO_MS) / 200);
}

// ============================================================
//  MENÚ
// ============================================================
async function mainMenu() {
  let i = 0;
  for (;;) {
    const q = S.plan ? planLeft() : 0, r = await choose([`📅 Hoy te toca${q ? ` (${q})` : S.plan ? ' ✅' : ''}`, '🎯 ¿Qué hago ahora?', `✍️ Practicar${dueList().length ? ` (${dueList().length})` : ''}`, '📖 Diccionario', '🎓 Camino al N1', '📊 Mi progreso', `📜 Misiones${openQuests().length ? ` (${openQuests().length})` : ''}`, '🔴 Sellos 御朱印', '🗾 Mapa de Japón', `👤 ${esc(S.name)}`, `🧪 Vista 3D (beta): ${TRES.on() ? 'sí' : 'no'}`, '⚙️ Opciones', '💾 Guardar', '✖ Cerrar'], { cls: 'menu', start: i });
    if (r >= 0) i = r;
    if (r === 0) { await hoyScreen(); continue; }
    if (r === 5) { await progressScreen(); continue; }
    const c = r > 5 ? r - 2 : r - 1;
    if (c === 0) await whatNow();
    else if (c === 1) await practice();
    else if (c === 2) await openDict();
    else if (c === 3) await roadToN1();
    else if (c === 4) await showMissions();
    else if (c === 5) await showStamps();
    else if (c === 6) await showWorld();
    else if (c === 7) { const q = await choose(['📋 Ver mi ficha', '👕 Cambiar personaje', 'Volver'], { cls: 'menu' }); if (q === 0) await showPlayer(); else if (q === 1) await pickLook(); }
    else if (c === 8) { await toggle3D(); return; }
    else if (c === 9) await options();
    else if (c === 10) { if (save()) toast('💾 Partida guardada'); }
    else return;
  }
}

// Repaso espaciado: tandas de 10, primero lo más atrasado y lo que peor se sabe
async function review() {
  const due = dueBatch(10, 7);
  if (!due.length) return say(Object.keys(S.known).length ? '¡Todo repasado! Vuelve más tarde: cada palabra reaparece cuando estás a punto de olvidarla.' : 'Todavía no has aprendido nada que repasar. ¡Habla con la gente!');
  const { hit } = await runSet('Repaso', due.map(e => ({ e, q: () => reviewQ(e) }))); planNote('rep', due.length);
  const left = dueList().length, c = left ? await choose(['Otra tanda', 'Terminar'], { prompt: { es: `Repaso terminado: <b>${hit} de ${due.length}</b>. Quedan ${left} pendientes.` } }) : 1;
  if (c === 0) return review();
  if (!left) await say(`Repaso terminado: <b>${hit} de ${due.length}</b>. ¡No queda nada pendiente!`);
}

function openDict() {
  return new Promise(res => {
    const tabs = [['word', 'Palabras'], ['kanji', 'Kanji'], ['grammar', 'Gramática'], ['kana', 'Hiragana'], ['kata', 'Katakana']];
    const byRegion = (a, b) => !!S.known[b.id] - !!S.known[a.id] || REGIONS[a.region].order - REGIONS[b.region].order || a.lvl - b.lvl;
    const lists = { word: [...VOCAB].sort(byRegion), kanji: [...KANJI].sort(byRegion), grammar: [...GRAMMAR].sort(byRegion), kana: KANA.filter(e => e.script === 'hira'), kata: KANA.filter(e => e.script === 'kata') };
    let tab = 0, sel = 0, query = '', shown = 0;                 // filas ya dibujadas: se añaden al ir bajando (son casi diez mil)
    const ROWS = 150;
    const el = overlay('panel dict', `<div class="dhead"></div><div class="dlist"></div><div class="ddet"></div>
      <div class="dfoot">←→ / M: cambiar pestaña · ↑↓: elegir · Z: escuchar · X: salir</div><button class="close">✖</button>`);
    const head = el.querySelector('.dhead'), listEl = el.querySelector('.dlist'), det = el.querySelector('.ddet');
    const kind = () => tabs[tab][0], isKana = () => kind() === 'kana' || kind() === 'kata';
    const items = () => {
      let l = lists[kind()];
      if (query && !isKana()) {
        const q = query.toLowerCase();
        l = l.filter(e => S.known[e.id] && [e.es, e.romaji, e.kana, e.jp, e.on, e.title, e.explain].some(v => v && v.toLowerCase().includes(q)));
      }
      return l;
    };
    // rejilla de 5 columnas: cada fila de sílabas empieza en su propia línea (-1 = hueco)
    const cells = l => { const out = []; l.forEach((e, j) => { if (j && e.row !== l[j - 1].row) while (out.length % 5) out.push(-1); out.push(j); }); return out; };
    const vmove = (l, d) => { const c = cells(l); let p = c.indexOf(sel) + d * 5; if (p < 0 || p - p % 5 >= c.length) return sel; p = Math.min(p, c.length - 1); while (c[p] < 0) p--; return c[p]; };
    function renderHead() {
      const k = kind(), cnt = lists[k].filter(e => S.known[e.id]).length;
      head.innerHTML = tabs.map((t, j) => `<button class="dtab ${j === tab ? 'on' : ''}" data-t="${j}">${t[1]}</button>`).join('')
        + `<span class="small">${cnt}/${lists[k].length}</span>`
        + (!isKana() ? `<input placeholder="🔍 Buscar (español, romaji, kana)..." value="${esc(query)}">` : '');
      const inp = head.querySelector('input');
      if (inp) inp.addEventListener('input', () => { query = inp.value; sel = 0; renderList(); renderDet(); });
    }
    const rowsHTML = (l, from, to) => l.slice(from, to).map((e, n) => {
      const j = from + n;
      const k = S.known[e.id];
      const label = !k ? '？？？' : e.cat === 'grammar' ? jpHTML(e.title) : wordHTML(e);
      const right = !k ? REGIONS[e.region].name : (e.cat === 'grammar' ? '' : esc(e.es)) + `<br><span class="stars">${stars(k.m)}</span>`;
      return `<div class="drow ${k ? '' : 'lock'} ${j === sel ? 'sel' : ''}" data-j="${j}"><span>${label}</span><span class="m">${right}</span></div>`;
    }).join('');
    function renderList() {
      const l = items(); sel = Math.max(0, Math.min(sel, l.length - 1));
      if (isKana()) {
        listEl.innerHTML = `<div class="kgrid">${cells(l).map(j => j < 0 ? '<i></i>' : [l[j], j]).map(c => typeof c === 'string' ? c : (([e, j]) => `<div class="kcell ${S.known[e.id] ? '' : 'lock'} ${j === sel ? 'sel' : ''}" data-j="${j}">${S.known[e.id] ? e.kana : '・'}<small>${S.known[e.id] ? e.romaji.replace('(vocal larga)', '(larga)') : '?'}</small></div>`)(c)).join('')}</div>`;
      } else {
        shown = Math.max(ROWS, Math.ceil((sel + 1) / ROWS) * ROWS);
        listEl.innerHTML = l.length ? rowsHTML(l, 0, shown) : '<div class="small">Nada todavía.</div>';
      }
      const s = listEl.querySelector('.sel'); if (s) reveal(s);
    }
    // mueve solo la lista: scrollIntoView arrastraba también la pantalla entera
    function reveal(n) {
      const a = n.getBoundingClientRect(), b = listEl.getBoundingClientRect(), z = b.height / listEl.offsetHeight || 1;
      if (a.top < b.top) listEl.scrollTop -= (b.top - a.top) / z + 4; else if (a.bottom > b.bottom) listEl.scrollTop += (a.bottom - b.bottom) / z + 4;
    }
    function moreRows() { const l = items(); if (isKana() || shown >= l.length) return; listEl.insertAdjacentHTML('beforeend', rowsHTML(l, shown, shown + ROWS)); shown += ROWS; }
    listEl.addEventListener('scroll', () => { if (listEl.scrollTop + listEl.clientHeight > listEl.scrollHeight - 600) moreRows(); });
    // mover la selección sin redibujar la lista
    function moveSel() {
      while (!isKana() && sel >= shown && shown < items().length) moreRows();
      const old = listEl.querySelector('.sel'), now = listEl.querySelector(`[data-j="${sel}"]`);
      if (old) old.classList.remove('sel');
      if (now) { now.classList.add('sel'); reveal(now); }
    }
    function renderDet() {
      const e = items()[sel];
      if (!e) { det.innerHTML = ''; return; }
      const k = S.known[e.id];
      det.innerHTML = k ? entryDetailHTML(e) + `<div class="stars" style="margin-top:8px">${stars(k.m)}</div><div class="small">Aciertos: ${k.ok} · Fallos: ${k.ko}${isStuck(e.id) ? ' · 🪢 se resiste' : ''}</div><div class="small">${nextText(k)}</div>`
        : `<div class="big" style="color:#ccd">？</div><div class="mean">Aún no descubierto</div><div class="small">Pista: se aprende en <b>${REGIONS[e.region].name}</b>${e.lvl > lvl() + 1 ? ' (nivel más alto)' : ''}.</div>`;
    }
    const renderAll = () => { renderHead(); renderList(); renderDet(); };
    const close = () => { popModal(m); el.remove(); res(); };
    let heard = null;
    const m = { key(k) {
      const l = items(), isK = isKana();
      if (k === 'b') return close();
      if (k === 'start' || (!isK && (k === 'left' || k === 'right'))) { tab = (tab + (k === 'left' ? tabs.length - 1 : 1)) % tabs.length; sel = 0; query = ''; renderAll(); sfx('sel'); return; }
      if (k === 'up') sel = isK ? vmove(l, -1) : Math.max(0, sel - 1);
      else if (k === 'down') sel = isK ? vmove(l, 1) : Math.min(l.length - 1, sel + 1);
      else if (k === 'left') sel = Math.max(0, sel - 1);
      else if (k === 'right') sel = Math.min(l.length - 1, sel + 1);
      else if (k === 'a') { const e = l[sel]; if (e && S.known[e.id]) { const ch = e.cat === 'kana' ? e.kana : e.cat === 'kanji' ? e.jp : ''; if (heard === e && strokesOf(ch)) showStrokes(ch); else speak(sayOf(e)); heard = e; } return; }   // la segunda vez, los trazos
      moveSel(); renderDet();
    } };
    el.addEventListener('click', e => {
      if (e.target.closest('.close')) return close();
      const t = e.target.closest('[data-t]'); if (t) { tab = +t.dataset.t; sel = 0; query = ''; renderAll(); return; }
      const r = e.target.closest('[data-j]'); if (r) { sel = +r.dataset.j; moveSel(); renderDet(); }
    });
    renderAll(); pushModal(m);
  });
}

async function showStamps() {
  const cells = STAMPS.map(s => {
    const got = S.stamps.includes(s.id);
    return `<div><div class="stamp ${got ? '' : 'empty'}">${got ? s.kanji : '？'}</div>${got ? s.name : (s.future ? s.place : '— ' + s.place)}</div>`;
  }).join('');
  await showOverlay('panel', `<h2>御朱印帳 · Libro de sellos</h2><div class="small">Consigue sellos venciendo a los maestros de cada lugar. Cada sello aumenta tu energía máxima; los de las estaciones de Tokio, la mitad (hasta un máximo de 20).</div><div class="stamps">${cells}</div><button class="close">✖</button>`);
}

const JAPAN = [
  [[170, 10], [184, 6], [196, 12], [212, 10], [214, 20], [204, 28], [192, 32], [184, 40], [176, 32], [168, 22]],
  [[176, 44], [186, 48], [188, 62], [185, 78], [178, 92], [170, 100], [160, 104], [150, 106], [140, 110], [128, 113], [114, 116], [100, 119], [86, 121], [76, 118], [84, 110], [98, 108], [112, 104], [126, 100], [138, 94], [150, 88], [160, 80], [166, 68], [170, 54]],
  [[104, 123], [122, 121], [128, 127], [116, 131], [104, 129]],
  [[64, 120], [78, 122], [83, 134], [77, 146], [68, 148], [61, 138], [59, 126]],
  [[26, 146], [34, 144], [36, 154], [28, 156]],
  [[71, 153], [77, 153], [78, 158], [72, 159]],   // Yakushima
];
async function showWorld() {
  const c = mkCanvas(240, 160), g = c.getContext('2d'), P = new Px(240, 160);
  P.rect(0, 0, 240, 160, 'sea', (x, y, X, Y) => T5((X + Y * 7) % 41 < 4 && Y % 6 === 0 ? 4 : 3));
  JAPAN.forEach(p => { [[-1, 0], [1, 0], [0, -1], [0, 2]].forEach(([a, b], i) => P.poly(p.map(([x, y]) => [x + a, y + b]), 'sand', { l: T5(i === 3 ? 1 : 4) })); P.poly(p, 'grass', { l: (x, y, u) => T5(h01(x >> 2, y >> 2, 4) > .72 ? 2 : u < -.6 ? 4 : 3) }); });
  P.poly([[149, 101], [155, 93], [157, 93], [163, 101]], 'fuji', { l: (x, y) => T5(y < 96 ? 4 : 2) });
  g.drawImage(P.canvas(), 0, 0);
  const here = REGIONS[G.map.region].city || G.map.region, seen = w => S.flags['visit_' + w.id], open = w => MAPS[w.id] && isOpen(w.id);
  let labels = '';
  WORLD.forEach(w => {
    const cur = here === w.id;
    g.fillStyle = '#fff'; g.fillRect(w.x - 3, w.y - 3, 6, 6); g.fillStyle = seen(w) ? '#d8322c' : open(w) ? '#f2c12e' : '#9aa4b8'; g.fillRect(w.x - 2, w.y - 2, 4, 4);
    if (cur) { g.strokeStyle = '#d8413c'; g.lineWidth = 1; g.strokeRect(w.x - 4.5, w.y - 4.5, 9, 9); }
    if (!w.small || cur) labels += `<div class="wlab ${open(w) ? '' : 'off'}" style="left:${w.x * 1.75}px;top:${(w.y + w.dy) * 1.75}px">${w.jp}${cur ? ' ◀' : ''}</div>`;
  });
  const list = WORLD.map(w => `<div class="${open(w) ? '' : 'off'}">${seen(w) ? '🔴' : open(w) ? '🟡' : '🔒'} ${w.jp} ${w.name}</div>`).join('');
  const el = overlay('panel', `<h2>🗾 Mapa de Japón</h2><div class="world"><div><div class="wmap">${labels}</div><div class="small" style="margin-top:8px">Estás en: <b>${REGIONS[G.map.region].name}</b><br>🔴 visitado · 🟡 abierto · 🔒 te falta un sello o un capítulo</div></div><div class="wlist">${list}</div></div><button class="close">✖</button>`);
  el.querySelector('.wmap').prepend(c);
  el.addEventListener('click', () => press('a'));
  await waitKey(); el.remove();
}

async function showPlayer() {
  const words = knownList(e => e.cat === 'word').length, gram = knownList(e => e.cat === 'grammar').length, kanji = knownList(e => e.cat === 'kanji').length, kana = knownList(e => e.cat === 'kana').length;
  const tot = S.stats.ok + S.stats.ko, acc = tot ? Math.round(S.stats.ok / tot * 100) : 0;
  const L = LEVELS[S.level];
  await showOverlay('panel', `<h2>👤 ${esc(S.name)}</h2><div class="pcard">
    <div><b>Nivel de japonés:</b> ${L.tag} · ${L.name} · <b>Objetivo:</b> N1 ${cert() >= 6 ? '🏆' : `(${cert()}/6 exámenes)`}</div>
    <div><b>Rango de viajero:</b> ${RANKS[rank()]} (${S.xp} XP)</div>
    <div><b>Energía 気:</b> ${S.hp}/${maxHP()}</div>
    <div><b>Palabras:</b> ${words}/${VOCAB.length} · <b>Kanji:</b> ${kanji}/${KANJI.length}<br><b>Gramática:</b> ${gram}/${GRAMMAR.length} · <b>Kana:</b> ${kana}/${KANA.length}</div>
    <div><b>Precisión:</b> ${acc}% (${S.stats.ok} aciertos de ${tot})</div>
    <div><b>Yōkai calmados y combates ganados:</b> ${S.stats.battles}</div>
    <div><b>Sellos:</b> ${S.stamps.length}/${STAMPS.filter(s => !s.future).length}</div></div><button class="close">✖</button>`);
}

const VOICE_CAST = ['四国めたん (Shikoku Metan)', '玄野武宏 (Kurono Takehiro)', '春日部つむぎ (Kasukabe Tsumugi)', '九州そら (Kyūshū Sora)', '雀松朱司 (Wakamatsu Akashi)', '白上虎太郎 (Shirakami Kotarō)', '麒ヶ島宗麟 (Kigashima Sōrin)'];
async function credits() {
  const nw = packsWanted().length, st = packsReady >= nw ? 'Voces de tu nivel guardadas en este dispositivo: funcionan sin conexión.' : packsReady ? `Descargando las voces de tu nivel para jugar sin conexión: ${Math.round(packsReady / nw * 100)}%.` : '';
  await showOverlay('panel', `<h2>Créditos</h2><div class="pcard"><b>Voces</b><br>${VOICE_CAST.map(v => 'VOICEVOX:' + v).join('<br>')}</div>
    <div class="pcard"><b>Música y ruidos de fondo</b><br>Originales, sintetizados para este juego; el murmullo de gente está hecho con las voces de VOICEVOX</div>
    <div class="pcard"><b>Diccionarios de consulta</b><br>JMdict y KANJIDIC2, del EDRDG (CC BY-SA 4.0)</div><div class="pcard"><b>Orden de los trazos</b><br>Datos adaptados de KanjiVG, © Ulrich Apel (kanjivg.tagaini.net), CC BY-SA 3.0</div><div class="small">${st}</div><button class="close">✖</button>`);
}
async function options() {
  let i = 0;
  for (;;) {
    const o = S.opts, yn = v => v ? 'Sí' : 'No';
    const c = await choose([`Romaji: ${yn(o.romaji)}`, `Furigana: ${yn(o.furigana)}`, `Voz automática: ${yn(o.voice)}`, `Efectos de sonido: ${yn(o.sound)}`, `Música: ${MUSIC_NAMES[o.music]}`, `Preguntas de escucha: ${yn(o.listen !== false)}`, `Velocidad de la voz: ${VSPEEDS[o.vspeed || 0]}`, `Escribir en el repaso: ${WMODES[o.write || 0]}`, `Texto de los diálogos: ${TXT_NAMES[textV()]}`,
      `Nivel: ${LEVELS[S.level].tag} (${LEVELS[S.level].name})`, 'Repetir prueba de nivel', 'Créditos', 'Volver'], { cls: 'menu wide', start: i });
    if (c >= 0) i = c;
    if (c === 0) o.romaji = !o.romaji;
    else if (c === 1) o.furigana = !o.furigana;
    else if (c === 2) { o.voice = !o.voice; if (o.voice) speak('こんにちは'); }
    else if (c === 3) o.sound = !o.sound;
    else if (c === 4) o.music = (o.music + 2) % 3;
    else if (c === 5) o.listen = o.listen === false;
    else if (c === 6) { o.vspeed = ((o.vspeed || 0) + 1) % 3; speak('{日本語|にほんご}を {勉強|べんきょう}しています。'); }
    else if (c === 7) o.write = ((o.write || 0) + 1) % 3;
    else if (c === 8) o.text = (textV() + 1) % 4;
    else if (c === 9) { setLevel((S.level + 1) % LEVELS.length, false); toast(`Nivel: ${LEVELS[S.level].tag}`); }
    else if (c === 10) { const L = await withMusic('examen', () => placementTest(true)); if (L < 0) continue; setLevel(L, true); S.cert = Math.max(S.exam || 0, L); save(); await say(`Resultado: <b>${LEVELS[L].tag} · ${LEVELS[L].name}</b>. Las ayudas se han ajustado a tu nivel.`); }
    else if (c === 11) await credits();
    else { save(); return; }
  }
}

// ============================================================
//  CAMINO AL N1: exámenes y carta de la abuela
// ============================================================
async function showLetter() {
  const n = cert();
  const rows = LETTER.map((l, i) => i < n ? `<div class="lt"><div class="ljp">${jpHTML(l.jp)} ${spkBtn(l.jp, 'Abuela')}</div><div class="exe">${l.es}</div></div>`
    : `<div class="lt lock"><div class="ljp">${reading(l.jp).replace(/./g, '〰').slice(0, 16)}</div><div class="exe">Podrás leerlo al aprobar el examen de ${LEVELS[i].tag}</div></div>`).join('');
  await showOverlay('panel letter', `<h2>✉️ La carta de la abuela</h2>${rows}<button class="close">✖</button>`);
}
async function roadToN1() {
  for (;;) {
    const L = S.level, n = cert(), r = readiness(L), done = n > L, seals = S.stamps.length, wantS = STAMPS_FOR[L], can = done || (r >= READY && seals >= wantS);
    const steps = LEVELS.map((l, i) => `<div class="step ${i < n ? 'ok' : i === L ? 'now' : ''}"><b>${i < n ? '✓' : i === 5 ? '🏆' : ''} ${l.tag}</b><small>${l.name}</small></div>`).join('');
    const need = Math.ceil(levelPool(L).length * READY), have = Math.round(r * levelPool(L).length);
    const el = overlay('panel', `<h2>🎓 Camino al N1 · 日本語能力試験</h2><div class="road">${steps}</div>
      <div class="pcard">${n >= 6 ? '🏆 ¡Has aprobado el N1! La carta de tu abuela ya no guarda secretos.' : `Preparación para el examen de <b>${LEVELS[L].tag}</b>: tienes ${have} entradas y necesitas ${need} · Sellos: ${seals} de ${wantS}`}</div>
      <div class="pbar big"><i style="width:${Math.min(100, r / READY * 100)}%"></i></div>
      <div class="small">Cuentan las entradas de tu nivel con al menos ★★★: las que recuerdas pasados unos días. Repetirlas el mismo día es buena práctica, pero no da más estrellas. El examen tiene tres partes (vocabulario y kanji, gramática y lectura, y escucha): necesitas un ${PASS * 100}% en total y al menos un ${SECT * 100}% en cada una. Cada aprobado te sube de nivel y desvela un fragmento de la carta.${L ? ` Textos y diálogos de ${LEVELS[L].tag} superados: <b>${textsOf(L).filter(textOk).length} de ${textsOf(L).length}</b>.` : ''}</div>`);
    const c = await choose([can ? `📝 Examen de ${LEVELS[L].tag}${done ? ' (repetir)' : ''}` : `🔒 Examen de ${LEVELS[L].tag}`, '⏱️ Simulacro del JLPT', '✉️ Leer la carta', 'Volver'], { cls: 'over' });
    el.remove();
    if (c === 1) await simMenu();
    else if (c === 2) await showLetter();
    else if (c === 0) { if (can) await withMusic('examen', () => levelExam(L)); else await say({ who: 'Sakura', es: 'Aún te falta un poco: ' + [need > have ? `subir a ★★★ ${need - have} entradas más de nivel ${LEVELS[L].tag}, con el repaso diario` : '', seals < wantS ? `conseguir ${wantS - seals} ${wantS - seals === 1 ? 'sello' : 'sellos'} más por Japón` : ''].filter(Boolean).join(' y ') + '.' }); }
    else return;
  }
}
// Tres partes, como el examen oficial: 文字・語彙 (vocabulario y kanji), 文法・読解 (gramática y lectura) y 聴解 (escucha)
async function levelExam(L) {
  const pool = levelPool(L), some = (l, n) => shuffle(l).slice(0, n), sent = sentences.filter(e => L <= 1 ? e.lvl === 1 : e.lvl === L), hear = canHear();
  const exam = k => some(textsOf(L, k), 1).flatMap(t => t.qs.map((_, i) => ({ e: t, q: () => textQ(t, i, i === 0) })));   // un texto entero con sus preguntas
  const parts = L === 0 ? [['Hiragana', some(pool, 20).map(e => ({ e, q: () => makeQuestion(e) }))]] : [
    ['文字・語彙 Vocabulario y kanji', some(pool.filter(e => e.cat !== 'grammar'), 14).map(e => ({ e, q: () => e.cat === 'kanji' ? kanjiQ(e) : wordQ(e) }))],
    ['文法・読解 Gramática y lectura', [...some(pool.filter(e => e.cat === 'grammar'), 6).map(e => ({ e, q: () => grammarQ(e) })), ...some(sent, 4).map(e => ({ e, q: () => sentenceQ(e, false) })), ...exam('L')]],
    ...(hear ? [['聴解 Escucha', [...some(sent, 6).map(e => ({ e, q: () => sentenceQ(e, true) })), ...exam('E')]]] : [])];
  const total = parts.reduce((n, p) => n + p[1].length, 0), keep = { ...S.opts }, bad = [], score = []; let i = 0;
  await say([{ who: 'Sakura', es: `Examen de <b>${LEVELS[L].tag}</b>: ${total} preguntas${parts.length > 1 ? ` en ${parts.length} partes` : ''}, sin romaji${L >= 2 ? ' ni furigana' : ''}. Necesitas ${Math.ceil(total * PASS)} aciertos${parts.length > 1 ? ` y al menos un ${SECT * 100}% en cada parte` : ''}.${hear && L ? ' La última es de escucha: sube el volumen.' : ''}${L ? ' Encontrarás también un texto y un diálogo largos.' : ''}` }, { who: 'Sakura', jp: 'がんばって！', es: '¡Ánimo!' }]);
  try {
    S.opts.romaji = false; if (L >= 2) S.opts.furigana = false;
    for (const [name, qs] of parts) {
      let hits = 0;
      for (const { e, q: mk } of qs) {
        const q = mk(); if (!q.auto) q.speak = null; if (e.cat === 'grammar' && q.big.includes('gap')) q.prompt = 'Completa la frase';
        const header = `<div class="prog">${name} · pregunta ${i + 1} de ${total}<div class="pbar"><i style="width:${i / total * 100}%"></i></div></div>`;
        const { ok } = await askQuestion(q, { dontKnow: true, feedback: false, header, full: true });
        sfx('sel'); if (e.cat !== 'texto') record(e, ok); i++; if (ok) hits++; else bad.push(e);
      }
      score.push([name, hits, qs.length]);
    }
  } finally { S.opts = keep; }
  const hit = total - bad.length, pass = hit >= Math.ceil(total * PASS) && score.every(([, a, b]) => a >= b * SECT), first = pass && cert() <= L;
  const review = bad.length ? `<div class="small">Para repasar:</div><div class="miss">${[...new Set(bad)].map(e => `<div>${e.title ? jpHTML(e.title) : wordHTML(e)}<small>${e.cat === 'grammar' ? '' : esc(e.es)}</small></div>`).join('')}</div>` : '<div class="small">¡Ni un solo fallo!</div>';
  sfx(pass ? 'stamp' : 'ko');
  await showOverlay('card', `<div class="ctitle">Examen de ${LEVELS[L].tag}</div><br><div class="goukaku ${pass ? '' : 'no'}">${pass ? '合格' : '不合格'}</div><div class="mean">${hit} de ${total} · ${pass ? '¡Aprobado!' : 'Todavía no'}</div><div class="small">${score.map(([n, a, b]) => `${n}: <b>${a}/${b}</b>${a >= b * SECT ? '' : ' ✗'}`).join('<br>')}</div>${review}<div class="hint">Z para continuar</div>`, ['a']);
  if (first) {
    S.cert = S.exam = L + 1; S.xp += 50;
    if (L < 5) {
      S.level = L + 1; if (location.protocol === 'https:') downloadVoices(); if (S.level >= 2) S.opts.romaji = false; if (S.level >= 4) S.opts.furigana = false;
      await say([{ who: 'Sakura', jp: 'おめでとう！', es: '¡Enhorabuena! Ya puedes leer un fragmento más de la carta.' }, { who: 'Sakura', es: `Ahora trabajarás el nivel <b>${LEVELS[S.level].tag}</b>: aparecerán palabras y gramática más difíciles.${S.level === 2 ? ' He quitado el romaji; puedes volver a activarlo en Opciones.' : S.level === 4 ? ' He quitado el furigana; puedes volver a activarlo en Opciones.' : ''}` }]);
      await showLetter();
    } else {
      await say([{ who: 'Sakura', jp: '{合格|ごうかく}、おめでとう！', es: `¡Has aprobado el N1, ${esc(S.name)}! ¿Recuerdas cuando llegaste a Asakusa con aquella carta en la mano?` }, { who: 'Sakura', es: 'Ya no me necesitas para leerla. Adelante: es toda tuya.' }]);
      await showLetter();
      await say([{ who: 'Sakura', es: 'La carta termina pidiéndote que cuentes tu viaje. Y ahora ya sabes contarlo... en japonés.' }, { who: 'Sakura', jp: '{旅|たび}は まだ {続|つづ}きます。', es: 'El viaje aún continúa.' }]);
    }
    checkRank();
  }
  save();
}

// ============================================================
//  TÍTULO, INTRODUCCIÓN Y PRUEBA DE NIVEL
// ============================================================
function drawPetals() {
  const t = G.t;
  if (G.petals.length < 30) G.petals.push({ x: rnd(W + 60), y: -5, s: .25 + Math.random() * .45, r: Math.random() * 6 });
  G.petals.forEach(p => { p.y += p.s; p.x -= p.s * .7 + Math.sin((t + p.y * 40) / 500) * .3; ctx.fillStyle = p.s > .45 ? '#ffe0ec' : '#f4b4cc'; ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 1 + (Math.floor(t / 200 + p.r) & 1)); });
  G.petals = G.petals.filter(p => p.y < H + 4 && p.x > -5);
}
function drawTitle() { drawBackdrop(ctx, 'title'); drawPetals(); }
function drawIntro() { drawBackdrop(ctx, 'intro'); blit(ctx, charSprite('sakura', 'down', 0, 2), 120, 112); drawPetals(); }

function askName() {
  return new Promise(res => {
    const el = overlay('namebox', `<div>¿Cómo te llamas?</div><input maxlength="10" autocomplete="off" spellcheck="false"><button class="btn">OK</button>`);
    const inp = el.querySelector('input'); const m = { key() { } }; pushModal(m);
    setTimeout(() => inp.focus(), 60);
    const done = () => { const v = inp.value.replace(/[<>&"]/g, '').trim(); if (!v) return inp.focus(); popModal(m); el.remove(); res(v); };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); done(); } });
    el.querySelector('button').onclick = done;
  });
}

// Una etapa por nivel, con preguntas al azar de ese nivel y sin ayudas. Solo se pasa a la siguiente con 10 aciertos de 12,
// y se para en cuanto el resultado está decidido. Superar la etapa de un nivel lleva a trabajar el siguiente.
const STAGE = { need: 10, max: 12 };
function placementItems(L) {
  const some = (list, n) => shuffle([...list]).slice(0, n), at = list => list.filter(e => e.lvl === L);
  if (L === 0) return some(levelPool(0).filter(e => !e.qs), STAGE.max);
  const kata = L === 1 ? some(KANA.filter(e => e.script === 'kata' && !e.qs), 2) : [];
  // las palabras en katakana no cuentan: «kamera» se adivina sin saber japonés
  const words = at(VOCAB).filter(e => !/^[ァ-ヶー・]+$/.test(e.jp)), kanji = some(at(KANJI), L === 1 ? 1 : 2), gram = some(at(GRAMMAR), 3);
  return shuffle([...kata, ...kanji, ...gram, ...some(words, STAGE.max - kata.length - kanji.length - gram.length)]);
}
async function placementStage(L) {
  const items = placementItems(L), keep = { level: S.level, opts: S.opts }; let ok = 0, ko = 0;
  try {
    S.level = L; S.opts = { ...S.opts, romaji: false, furigana: L <= 2 };
    for (const e of items) {
      const q = makeQuestion(e); q.speak = null; if (e.cat === 'grammar') q.prompt = 'Completa la frase';
      const header = `<div class="prog">Prueba de nivel · ${LEVELS[L].tag} · pregunta ${ok + ko + 1}<div class="pbar"><i style="width:${(ok + ko) / STAGE.max * 100}%"></i></div></div>`;
      const r = await askQuestion(q, { dontKnow: true, feedback: false, header, full: true });
      sfx('sel'); if (r.ok) ok++; else ko++;
      if (ok >= STAGE.need || ko > STAGE.max - STAGE.need) break;
    }
  } finally { S.level = keep.level; S.opts = keep.opts; }
  return ok >= STAGE.need;
}
// devuelve el nivel elegido, o -1 si se prefiere dejarlo como estaba (al repetir la prueba)
async function placementTest(again) {
  await say([{ who: 'Sakura', es: 'Responde solo lo que sepas. Si dudas, elige «No lo sé»: si aciertas por suerte, el juego te resultará demasiado difícil.' }, { who: 'Sakura', es: 'Iremos nivel a nivel, y pararemos en cuanto encontremos el tuyo.' }]);
  let L = 0;
  try { while (L < 5) { G.voiceL = L; if (!await placementStage(L)) break; L++; } } finally { G.voiceL = null; }
  const name = l => `${LEVELS[l].tag} · ${LEVELS[l].name}`, opts = [`Empezar en ${LEVELS[L].tag}`], vals = [L];
  if (L > 0) { opts.push(`Mejor un nivel más fácil (${LEVELS[L - 1].tag})`); vals.push(L - 1); }
  if (again) { opts.push('Dejarlo como estaba'); vals.push(-1); }
  if (opts.length === 1) return L;
  return vals[await choose(opts, { prompt: { who: 'Sakura', es: `Tu nivel de trabajo: <b>${name(L)}</b>. ${L ? `Dominas lo esencial ${L === 1 ? 'del hiragana' : 'del ' + LEVELS[L - 1].tag}. ` : ''}¿Te parece bien?` }, cancel: false })];
}

const LEVEL_MSG = [
  'Empezaremos desde cero: primero el hiragana y tus primeras palabras. Verás siempre la pronunciación en romaji.',
  '¡Ya conoces el hiragana! Trabajaremos palabras y frases básicas (N5), con furigana y romaji como ayuda.',
  '¡Muy bien! Verás kanji con furigana, preguntas de lectura y gramática de nivel N4.',
  '¡Impresionante! Te esperan palabras y gramática más complejas (N3). El romaji estará desactivado.',
  '¡すごい! Trabajaremos el N2: vocabulario abstracto y gramática de textos formales. Ya casi rozas la meta.',
  '¡Estás a las puertas del N1! Te esperan las palabras y estructuras más difíciles. Solo te queda el último examen.',
];

async function newGame() {
  G.scene = 'intro';
  await fadeTo(0);
  await say([
    { who: 'Sakura', jp: 'こんにちは！', es: '¡Hola! Me llamo Sakura y soy profesora de japonés en Asakusa, Tokio.' },
    ...STORY,
    { who: 'Sakura', es: 'Ten cuidado con los 妖怪 (yōkai): espíritus traviesos que solo se calman si les hablas en buen japonés. ¡Todo lo que aprendas se apuntará en tu diccionario!' },
    { who: 'Sakura', jp: 'お{名前|なまえ}は？', es: '¿Cómo te llamas?' },
  ]);
  const name = await askName();
  S = newSave(name); takeTurn(); try { localStorage.removeItem(SIM_KEY); } catch (e) { }
  await say({ who: 'Sakura', jp: `${name}さん、よろしく おねがいします！`, say: 'よろしく おねがいします！', es: `¡Encantada, ${name}!` });
  await say({ who: 'Sakura', es: '¿Y cómo eres? Elige tu personaje. Podrás cambiarlo cuando quieras en el menú.' });
  await pickLook(false);
  const c = await choose(['Hacer la prueba de nivel', 'Empezar desde cero'], { prompt: { who: 'Sakura', es: 'Para adaptar el viaje a ti, ¿hacemos una prueba de nivel? Se adapta a ti: si estás empezando, son unos minutos.' }, cancel: false });
  const L = c === 0 ? await withMusic('examen', () => placementTest()) : 0;
  setLevel(L, true); S.cert = L; S.flags.story = S.flags.news_recado = S.flags.news_cartas = S.flags.news_menu = S.flags.news_papeles = S.flags.news_textos = S.flags.news_real = S.flags.news_trazos = S.flags.news_charla2 = S.flags.news_tokio = S.flags.news_japon = S.flags.news_vocab = S.flags.news_lect = S.flags.news_gram = S.flags.news_hist = S.flags.news_10mil = S.flags.news_music = S.flags.news_zonas = S.flags.news_eki = S.flags.news_prac = S.flags.news_nivel = S.flags.news_nivel2 = S.flags.news_plan = S.flags.news_rep = S.flags.news_habla = S.flags.news_cuentos = S.flags.news_cuentos2 = S.flags.news_charla = true;
  await say([{ who: 'Sakura', es: `Tu nivel: <b>${LEVELS[L].tag} · ${LEVELS[L].name}</b>` }, { who: 'Sakura', es: LEVEL_MSG[L] },
    { who: 'Sakura', es: 'Puedes cambiar el nivel y las ayudas (romaji, furigana, voz) en Menú → Opciones, y ver tu progreso en Menú → Camino al N1. ¡Vamos a Asakusa!' }]);
  await fadeTo(1);
  loadMap('asakusa', 16, 36, 'left');
  await fadeTo(0);
  await talkNPC(MAPS.asakusa.npcs.find(n => n.id === 'sakura'));
  toast(TOUCH ? 'A: hablar · B: correr' : 'Flechas: mover · Z: hablar · X: menú · Mayús: correr');
  save();
}

async function titleScreen() {
  G.scene = 'title'; G.cover = null;
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.opts && s.opts.v3d) G.cover = { look: LOOKS[s.look] ? s.look : 'player' }; } catch (e) { }   // con la vista 3D puesta, la portada también
  const t = $('#title'); t.classList.remove('hidden'); t.classList.toggle('c3', !!G.cover);
  t.onclick = () => press('a');
  await waitKey(['a']);
  t.onclick = null;
  const saved = loadSave(), rescued = saveRescued;
  if (!saved && saveBroken()) await say('⚠️ La partida guardada en este dispositivo está dañada y no se puede abrir. No se borra: queda apartada por si se puede arreglar.');
  const opts = saved ? ['Continuar', 'Nueva partida'] : ['Nueva partida'];
  const c = await choose(opts, { cancel: false, cls: 'titlemenu' });
  t.classList.add('hidden');
  if (saved && c === 0) {
    S = repairSave(saved); takeTurn();
    S.opts = { romaji: true, furigana: true, voice: false, sound: true, music: S.opts && S.opts.sound === false ? 0 : 2, ...S.opts };
    migrate(); await fadeTo(1); loadMap(S.map, S.x, S.y, S.dir); await fadeTo(0);
    toast(`おかえり、${esc(S.name)}！ (¡Bienvenido/a de nuevo!)${rescued ? '<br>La partida estaba dañada: se ha recuperado la última copia buena.' : ''}`, rescued ? 6000 : 2400);
    if (!S.flags.story) { S.flags.story = true; await say([...STORY, { who: 'Sakura', es: 'Lo tienes todo en Menú → Camino al N1.' }]); save(); }
    if (!S.flags.news_japon) { S.flags.news_japon = S.flags.news_tokio = true; save(); await say([{ who: 'Sakura', es: '¡Muchas novedades! Ahora puedes ir <b>andando</b> de un barrio de Tokio a otro, viajar en <b>Shinkansen</b> desde las grandes estaciones y visitar ciudades y pueblos de todo Japón.' }, { who: 'Sakura', es: 'Y una cosa importante: para subir de estrella una palabra tendrás que recordarla <b>otro día</b>. Los exámenes tienen ahora parte de lectura y de escucha, como el JLPT de verdad. ¡Repasa un poquito cada día!' }]); }
    else if (!S.flags.news_tokio) { S.flags.news_tokio = true; save(); await say([{ who: 'Sakura', es: '¡Novedades! Tokio ha crecido: ahora puedes visitar <b>Ueno, Akihabara, Shibuya y Shinjuku</b> en metro. La estación está en Asakusa, al oeste de la avenida.' }, { who: 'Sakura', es: 'Allí la gente te encargará <b>misiones</b> en japonés. Las llevas apuntadas en Menú → Misiones.' }]); }
    if (!S.flags.news_vocab) { S.flags.news_vocab = true; save(); await say([{ who: 'Sakura', es: '¡El temario ha crecido! Hay más de <b>1.300 palabras</b> nuevas y ya están <b>todos los kanji de uso común</b>. Vuelve a hablar con la gente: tiene cosas nuevas que enseñarte.' }, { who: 'Sakura', es: 'Como ahora hay más que aprender, el porcentaje de Menú → Camino al N1 habrá bajado. Tranquilidad: no has perdido nada de lo aprendido, ni tus sellos ni tu nivel.' }]); }
    if (!S.flags.news_gram) { S.flags.news_gram = true; save(); await say([{ who: 'Sakura', es: 'Y también hay <b>más del doble de gramática</b>: 269 estructuras nuevas, de lo más cotidiano (ね, よ, でしょう…) a lo más literario. Te las irá enseñando la gente en cada lugar.' }]); }
    if (!S.flags.news_10mil) { S.flags.news_10mil = true; save(); await say([{ who: 'Sakura', es: '¡El temario ha dado un salto enorme! El diccionario pasa de 3.000 a <b>casi 10.000 palabras</b>, todas con su frase de ejemplo y su voz.' }, { who: 'Sakura', es: 'El porcentaje de Menú → Camino al N1 habrá vuelto a bajar, porque hay más que aprender en cada nivel. No has perdido nada: ni palabras, ni sellos, ni nivel.' }]); }
    if (!S.flags.news_lect) { S.flags.news_lect = true; save(); await say([{ who: 'Sakura', es: '¡Ya puedes practicar <b>lectura y escucha</b> como en el JLPT! Hay 80 textos y diálogos con preguntas, de N5 a N1, en Menú → Lectura y escucha.' }, { who: 'Sakura', es: 'La gente también te los ofrecerá de vez en cuando, y a partir de ahora cada examen incluye un texto y un diálogo largos.' }]); }
    if (!S.flags.news_hist) { S.flags.news_hist = true; save(); await say([{ who: 'Sakura', es: '¡Empieza la <b>historia principal</b>! Tu abuela dejó un cuaderno de viaje cuyas páginas guardan 12 cronistas, en templos, castillos y museos de todo Japón.' }, { who: 'Sakura', es: 'Para conseguir cada página tendrás que leer y entender la <b>historia real</b> de ese lugar, escrita para tu nivel. Para abrir lugares nuevos hará falta el sello y también el capítulo; lo que ya tenías abierto sigue abierto.' }, { who: 'Sakura', es: 'La primera es la cronista Kiku, junto al Sensō-ji de Asakusa. Los cronistas llevan un <b>!</b> rojo encima, y lo tienes todo en Menú → Misiones.' }]); }
    if (!S.flags.news_music) { S.flags.news_music = true; save(); await say([{ who: 'Sakura', es: '¡Ahora el viaje tiene <b>música</b>! Cada lugar suena a su manera, y también los combates, los viajes y los exámenes. Puedes bajarla o quitarla en Menú → Opciones.' }]); }
    if (!S.flags.news_zonas) { S.flags.news_zonas = true; save(); await say([{ who: 'Sakura', es: '¡Hay <b>ocho lugares nuevos</b> con sus misiones! Yokohama, Hakone, Ise, Kobe, Himeji, Matsuyama, Nagasaki y Hakodate. Mira los trenes de cada estación… ¡y el ferry de Hiroshima!' }]); }
    if (!S.flags.news_eki) { S.flags.news_eki = true; save(); await say([{ who: 'Sakura', es: '¡Ya puedes <b>elegir tu personaje</b>! Y en las estaciones de metro de Tokio y Osaka hay <b>sellos de estación</b> para coleccionar: pide la pista en la taquilla.' }]); await pickLook(); }
    if (!S.flags.news_sim) { S.flags.news_sim = true; save(); if (S.level) await say([{ who: 'Sakura', es: 'Ya puedes hacer <b>simulacros completos del JLPT</b>, de N5 a N1: con tiempo, nota por secciones y un resumen de lo que conviene repasar.' }, { who: 'Sakura', es: 'Están en <b>Menú → Camino al N1</b>. Puedes parar entre una parte y otra, y seguir otro día.' }]); }
    if (!S.flags.news_nivel2) { S.flags.news_nivel2 = true; if (S.flags.news_nivel && S.level >= 4) { save(); await say({ who: 'Sakura', es: 'Ya hay <b>misiones de nivel</b> también para N2 (en Osaka) y N1 (en Nagasaki), con matices, ★ y respuestas rápidas de tu nivel en <b>Practicar</b>.' }); } }
    if (!S.flags.news_nivel) { S.flags.news_nivel = true; save(); if (S.level) await say([{ who: 'Sakura', es: 'Hay <b>misiones de nivel</b>: historias con escuchas y lecturas largas, como las del examen. Busca a quien tenga un <b>!</b> azul encima o míralas en <b>Menú → Misiones</b>.' }, { who: 'Sakura', es: 'Y en <b>Practicar</b> tienes <b>matices</b>, <b>la estrella</b> y <b>respuesta rápida</b>.' }]); }
    if (!S.flags.news_prac) { S.flags.news_prac = true; save(); await say([{ who: 'Sakura', es: 'He preparado <b>ejercicios nuevos</b>: ordenar frases, partículas, conjugar, contar y dictado. Están en <b>Menú → Practicar</b>.' }, { who: 'Sakura', es: 'Y si alguna vez no sabes por dónde seguir, abre <b>Menú → ¿Qué hago ahora?</b>' }]); }
    if (!S.flags.news_casa) { S.flags.news_casa = true; save(); if (S.level >= 3) await say([{ who: 'Sakura', es: 'Hay una historia nueva: <b>Segundo año: la casa vieja</b>. En Shirakawa-gō van a derribar una casa vacía… y quizá tú puedas hacer algo. Empieza cuando termines los capítulos del primer año que tienes abiertos. Está en Misiones.' }, { who: 'Sakura', es: 'Y hay <b>veinte conversaciones más</b> de N3, N2 y N1, con gente de todo Japón. Busca el globo <b>…</b> encima de alguien.' }]); }
    if (!S.flags.news_plan) { S.flags.news_plan = true; save(); await say([{ who: 'Sakura', es: 'Ahora te preparo un <b>plan para cada día</b>: repasos, una lectura, una escucha y lo que más te cuesta, según la fecha de tu examen. Está en <b>Menú → Hoy te toca</b>.' }, { who: 'Sakura', es: `Y empieza una historia nueva, <b>Un año en Japón</b>: cenar fuera, perder un tren, hacer papeles… y quien habla eres tú. ${S.level ? 'Busca un <b>!</b> verde o mira <b>Menú → Misiones</b>.' : 'Se abre al llegar a N5.'}` }]); }
    if (!S.flags.news_rep) { S.flags.news_rep = true; save(); await say([{ who: 'Sakura', es: 'El repaso ahora <b>se adapta a ti</b>: lo que recuerdas bien tarda cada vez más en volver (hasta un año) y lo que olvidas vuelve antes. Lo que más se resiste tiene su propia ficha en <b>Practicar</b>.' }, { who: 'Sakura', es: `Y ya puedes <b>escribir en japonés</b>: Practicar → Escribir → Escribir palabras.${writeOn() ? ' También saldrá a veces en el repaso, junto a las preguntas con opciones. Se cambia en Opciones.' : ' Es un extra: las preguntas con opciones siguen igual.'}` }]); }
    if (S.flags.news_cuentos && !S.flags.news_cuentos2 && S.level >= 3) { S.flags.news_cuentos2 = true; save(); await say([{ who: 'Sakura', es: 'Ya hay <b>historias cortas</b> también de <b>N3, N2 y N1</b>. Están en Practicar → Leer → Historias cortas.' }]); }
    if (!S.flags.news_cuentos && S.level >= 1) { S.flags.news_cuentos = true; if (S.level >= 3) S.flags.news_cuentos2 = true; save(); await say([{ who: 'Sakura', es: 'He traído <b>historias cortas</b> para tu nivel. Están en Practicar → Leer → <b>Historias cortas</b>, ordenadas según las palabras que ya sabes. Toca cualquier palabra para ver qué significa.' }]); }
    if (!S.flags.news_charla) { S.flags.news_charla = true; save(); await say([{ who: 'Sakura', es: `Novedades: en Practicar ya puedes <b>escribir a mano</b>${S.level ? ' y tener <b>conversaciones</b> en las que contestas con tus propias palabras, sin opciones' : ''}.` }, { who: 'Sakura', es: 'Y en Menú → <b>Mi progreso</b> verás qué recuerdas de verdad y qué conviene reforzar.' }]); }
    if (!S.flags.news_cartas) { S.flags.news_cartas = true; save(); await say([{ who: 'Sakura', es: '¡Hay <b>seis lugares nuevos</b> con sus misiones! Aomori, Hiraizumi, Kōya-san, Izumo, Kumamoto y Yakushima. Se llega desde Sendai, Osaka, Himeji, Hiroshima y Fukuoka.' }, { who: 'Sakura', es: 'Y la historia sigue: tu abuela volvió a Japón en 1992 y dejó en ellos seis <b>cartas para Hana</b>. Las tienes en Menú → Misiones.' }]); }
    if (!S.flags.news_recado) { S.flags.news_recado = true; save(); await say([{ who: 'Sakura', es: 'Novedad: el <b>juego del recado</b>. Quien lleve un <b>!</b> naranja te dirá unas frases con las palabras que más se te resisten, y tú se las llevas a otra persona del lugar.' }]); }
    if (!S.flags.news_menu) { S.flags.news_menu = true; save(); await say([{ who: 'Sakura', es: 'He ordenado <b>Menú → Practicar</b>: ahora los ejercicios están en grupos (<b>Leer, Escuchar, Hablar, Escribir, Gramática y Palabras</b>). Está todo lo de antes, solo que más fácil de encontrar.' }]); }
    if (!S.flags.news_papeles) { S.flags.news_papeles = true; save(); await say([{ who: 'Sakura', es: 'Novedades: en Practicar → Leer → <b>Cosas reales</b> hay cartas, carteles, recibos, horarios y formularios como los de Japón. Tú decides qué harías.' }]); }
    if (!S.flags.news_textos) { S.flags.news_textos = true; save(); await say([{ who: 'Sakura', es: 'Novedades: en Practicar → Escribir → <b>Escribir un texto</b> tienes temas cortos de cada nivel: un mensaje, una nota, un diario… Yo reviso los errores más frecuentes y luego comparas con un modelo.' }]); }
    if (!S.flags.news_real) { S.flags.news_real = true; save(); await say([{ who: 'Sakura', es: 'Novedades: en Practicar → Escuchar → <b>Escucha real</b> hay escenas de la calle, a velocidad natural y con ruido. Y las <b>formas cortas</b> que se usan de verdad al hablar.' }]); }
    if (!S.flags.news_trazos) { S.flags.news_trazos = true; save(); await say([{ who: 'Sakura', es: 'Novedades: en Practicar → Escribir → <b>Escribir a mano</b> ahora te enseño el <b>orden de los trazos</b>. Primero los calcas uno a uno y luego los escribes de memoria.' }, { who: 'Sakura', es: 'Y en el diccionario, toca ✍️ junto a un kanji o una sílaba para verlo escribirse.' }]); }
    if (!S.flags.news_charla2 && S.level >= 1) { S.flags.news_charla2 = true; save(); await say([{ who: 'Sakura', es: 'La gente del mapa ahora <b>conversa contigo</b>. Busca a quien lleve un globo <b>…</b> encima: un niño y el guardia de Asakusa, el cocinero de ramen de Shinjuku, el panadero de Kichijōji…' }, { who: 'Sakura', es: 'Si repites una conversación, cambian las preguntas. Y lo que no te salga volverá unos días después, en Practicar → Hablar → <b>Conversaciones</b>.' }]); }
    if (!S.flags.news_habla) { S.flags.news_habla = true; save(); await say([{ who: 'Sakura', es: '¡Ya puedes <b>hablar</b>! En Practicar → Hablar → <b>Hablar en voz alta</b> repites frases, hablas a la vez que la voz o haces un papel en un diálogo. Si quieres, te grabas para compararte: tu voz no sale de este aparato.' }]); }
    return;
  }
  if (saved) {
    const c2 = await choose(['Sí, empezar de nuevo', 'No'], { prompt: 'Se borrará la partida guardada. ¿Seguro?', cancel: false });
    if (c2 !== 0) return titleScreen();
  }
  await fadeTo(1);
  await newGame();
}

// ============================================================
//  BUCLE PRINCIPAL Y ESCALADO
// ============================================================
// Tres disposiciones: escritorio (todo a escala), móvil vertical (mapa arriba y textos a tamaño real debajo)
// y móvil horizontal (mapa centrado y botones a los lados).
function fit() {
  const w = $('#wrap'), cs = getComputedStyle(document.body), inset = k => parseFloat(cs['padding' + k]) || 0;
  const T = inset('Top'), B = inset('Bottom'), L = inset('Left'), R = inset('Right'), H = innerHeight - T - B;
  const tall = TOUCH && innerHeight > innerWidth, side = TOUCH && !tall;
  document.body.classList.toggle('touch', TOUCH); document.body.classList.toggle('tall', tall); document.body.classList.toggle('side', side);
  if (tall) {
    w.style.cssText = `transform:none;left:0;top:${T}px;width:${innerWidth}px;height:${H - $('#pad').offsetHeight}px;--s:${innerWidth / 720};--ch:${innerWidth * 2 / 3}px`;
    return;
  }
  const free = innerWidth - L - R - (side ? 280 : 0), s = Math.min(free / 728, H / 488);
  document.body.style.setProperty('--z', side ? Math.max(1, Math.min(1.45, .95 / s)) : 1);      // móvil en horizontal: textos y menús crecen para poder leerse
  w.style.cssText = `transform:scale(${s});left:${(innerWidth + L - R - 720 * s) / 2}px;top:${T + Math.max(4 * s, (H - 480 * s) / 2)}px`;
}
// En el iPhone, el teclado empuja la página hacia arriba y a veces no la devuelve: se recoloca al cerrarlo,
// al volver al juego y al girar. Mientras se escribe no se toca nada.
const typing = () => TOUCH && document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
function settle() {
  if (typing()) return;
  for (const n of [document.documentElement, document.body, $('#wrap')]) if (n.scrollTop || n.scrollLeft) n.scrollTop = n.scrollLeft = 0;
  if (scrollX || scrollY || (window.visualViewport && visualViewport.offsetTop > 0)) scrollTo(0, 0);
  fit();
}
const settleSoon = () => [0, 120, 400, 900].forEach(t => setTimeout(settle, t));
for (const ev of ['orientationchange', 'pageshow', 'focusout']) addEventListener(ev, settleSoon);
document.addEventListener('visibilitychange', () => { if (!document.hidden) settleSoon(); });
addEventListener('resize', settle); addEventListener('scroll', settle);
$('#wrap').addEventListener('scroll', settle);
if (window.visualViewport) visualViewport.addEventListener('resize', settleSoon);
// tocar fuera del cuadro de texto cierra el teclado
addEventListener('click', e => { if (typing() && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) { document.activeElement.blur(); settleSoon(); } }, true);
fit();

let lastT = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(50, now - lastT); lastT = now; G.t += dt;
  padRepeat(); guardFrame(() => drawScene(dt));
  octx.drawImage(cv, 0, 0, W * K, H * K); drawFx();
}
// Pasos al combate, por encima de las dos vistas: dos fundidos a gris, la pantalla cortada en líneas (yōkai)
// o sombrillas que ruedan y la borran (maestros), y el telón que se abre
const fxc = $('#fx'), fctx = fxc.getContext('2d'), KASA = [0, 16, 32, 8, 24]; let fxSnap = null;
const trans = (k, ms) => new Promise(r => { G.tr = { k, ms, r, t0: performance.now() }; });
function drawFx() {
  const f = G.tr; fxc.classList.toggle('hidden', !f); if (!f) return;
  const p = Math.min(1, (performance.now() - f.t0) / f.ms), g = fctx, FW = fxc.width, FH = fxc.height, u = FW / W; g.clearRect(0, 0, FW, FH);
  if (f.k === 'gray') { g.fillStyle = `rgba(90,90,90,${1 - Math.abs(p * 2 % 1 * 2 - 1)})`; g.fillRect(0, 0, FW, FH); }
  else if (f.k === 'slice') {
    if (!f.on) { f.on = true; fxSnap = fxSnap || mkCanvas(FW, FH); const s = fxSnap.getContext('2d'), c3 = $('#screen3'); s.imageSmoothingEnabled = false; s.drawImage(c3.classList.contains('hidden') ? cv : c3, 0, 0, FW, FH); }
    g.fillStyle = '#000'; g.fillRect(0, 0, FW, FH); const d = p * p * FW; for (let y = 0; y < H; y++) g.drawImage(fxSnap, 0, y * u, FW, u, y & 1 ? d : -d, y * u, FW, u);
  } else if (f.k === 'kasa') for (let i = 0; i < 5; i++) {
    const x = Math.max(0, p * 68 - KASA[i]) * 8, h = 32 * u, cx = (i & 1 ? W + 16 - x : x - 16) * u, cy = (i * 32 + 16) * u;
    g.fillStyle = '#000'; if (x) g.fillRect(i & 1 ? cx : 0, i * h, i & 1 ? FW - cx : cx, h);
    g.save(); g.translate(cx, cy); g.rotate((i & 1 ? -1 : 1) * x / 16);
    [['#4a1a22', 16], ['#c8322c', 15], ['#f8f0dc', 10.5], ['#c8322c', 7.5], ['#4a1a22', 2]].forEach(([c, r]) => { g.fillStyle = c; g.beginPath(); g.arc(0, 0, r * u, 0, 7); g.fill(); });
    g.strokeStyle = '#7a1e22'; g.lineWidth = u * .7; for (let j = 0; j < 12; j++) { const a = j * Math.PI / 6; g.beginPath(); g.moveTo(Math.cos(a) * 2 * u, Math.sin(a) * 2 * u); g.lineTo(Math.cos(a) * 15 * u, Math.sin(a) * 15 * u); g.stroke(); }
    g.restore();
  } else if (f.k === 'open') { g.fillStyle = '#000'; const h = (1 - p) * FH / 2; g.fillRect(0, 0, FW, h); g.fillRect(0, FH - h, FW, h); }
  if (p >= 1) { if (f.k === 'open' || f.k === 'gray') G.tr = null; f.r(); }      // los otros dejan la pantalla en negro hasta el telón
}
function drawScene(dt) {
  if (!['map', 'battle', 'trip', 'title'].includes(G.scene)) TRES.hide();
  if (G.scene === 'map' && G.map) { updateMap(dt); if (TRES.map3D()) return; drawMap(); }
  else if (G.scene === 'battle' && G.battle) { if (TRES.battle3D()) return; drawBattle(); }
  else if (G.scene === 'trip' && G.trip) { if (TRES.trip3D()) return; drawTrip(); }
  else if (G.scene === 'title') { if (TRES.title3D()) return; drawTitle(); }
  else if (G.scene === 'intro') drawIntro();
  if (G.fade > 0) { ctx.fillStyle = `rgba(0,0,0,${G.fade})`; ctx.fillRect(0, 0, W, H); }
}
requestAnimationFrame(frame);

// los rótulos de los mapas usan la fuente web: se repintan cuando llega
const fontArt = () => document.fonts && document.fonts.load(`16px ${PX_FONT}`, '雷門小舟志宿茶酒').then(() => { clearArt(); for (const k in bgCache) delete bgCache[k]; }).catch(() => { });
fontArt(); addEventListener('fuentes', fontArt);

(async () => { G.busy = true; try { await titleScreen(); } catch (e) { rescue(e); } G.busy = false; })();
window.kotobaOK = true;   // el arranque ha llegado al final (lo comprueba index.html)
