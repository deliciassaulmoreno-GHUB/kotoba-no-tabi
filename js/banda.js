'use strict';
// ============================================================
//  MÚSICA DE FONDO
//  Cada poco se mira qué está pasando (lugar, combate, viaje, examen…) y se funde a la pieza que toca.
//  Las piezas son originales: se generan con herramientas/musica/ (js/musica.js guarda la duración de cada bucle).
// ============================================================
const PLACE_MUSIC = { asakusa: 'asakusa', tokaido: 'ruta', kyoto: 'kioto', arashiyama: 'kioto', kanazawa: 'kioto', osaka: 'osaka', fukuoka: 'osaka',
  hiroshima: 'hiroshima', miyajima: 'miyajima', akihabara: 'neon', shibuya: 'neon', shinjuku: 'neon', tokio: 'ciudad', harajuku: 'ciudad', odaiba: 'ciudad', shiba: 'ciudad',
  ueno: 'barrio', kichijoji: 'barrio', gotokuji: 'templo', kinkaku: 'templo', nara: 'templo', nikko: 'templo', kamakura: 'templo',
  nagoya: 'castillo', sendai: 'castillo', osakajo: 'castillo', todoroki: 'montana', takayama: 'montana', sapporo: 'sapporo', shirakawa: 'sapporo', naha: 'okinawa',
  yokohama: 'puerto', kobe: 'puerto', nagasaki: 'puerto', hakodate: 'puerto', hakone: 'onsen', matsuyama: 'onsen', himeji: 'castillo', ise: 'templo',
  hiraizumi: 'templo', koyasan: 'templo', aomori: 'puerto', izumo: 'miyajima', kumamoto: 'castillo', yakushima: 'montana' };
const MUSIC_VOL = [0, .13, .28], MUSIC_NAMES = ['No', 'Suave', 'Normal'], MUSIC_CACHE = 'kotoba-musica', LOOP0 = .2;
const musicURL = k => `musica/${k}.mp3?h=${MUSIC_INDEX[k][1]}`;
const BGM = { out: null, cur: null, want: null, bufs: new Map(), pos: {}, busy: '', fail: 0, voiceT: -9999 };

function audioCtx() {
  if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
  return AC;
}
const musicLevel = () => { const o = (S || (BGM.saved = BGM.saved || loadSave()) || {}).opts || {}; return o.music ?? (o.sound === false ? 0 : 2); };
function wantedMusic() {
  if (G.scene === 'battle' && G.battle) return G.battle.gone ? 'victoria' : G.battle.cfg.kind === 'wild' ? 'yokai' : 'duelo';
  if (G.battle) return G.battle.cfg.kind === 'wild' ? 'yokai' : 'duelo';      // ya durante los destellos de entrada
  if (G.music) return G.music === 'silencio' ? null : G.music;               // en los simulacros no suena nada
  if (G.scene === 'trip') return 'viaje';
  if (G.scene === 'map') return PLACE_MUSIC[G.mapId] || 'ruta';
  return 'titulo';
}
// Mientras dura fn suena otra pieza (examen, lectura de historia, ceremonia del sello…)
async function withMusic(k, fn) { const prev = G.music; G.music = k; try { return await fn(); } finally { G.music = prev; } }

async function musicBuffer(k) {
  if (BGM.bufs.has(k)) { const b = BGM.bufs.get(k); BGM.bufs.delete(k); BGM.bufs.set(k, b); return b; }
  const c = window.caches ? await caches.open(MUSIC_CACHE).catch(() => null) : null;
  let r = c && await c.match(musicURL(k));
  if (!r) { r = await fetch(musicURL(k)); if (!r.ok) throw new Error('música ' + r.status); if (c) await c.put(musicURL(k), r.clone()).catch(() => { }); }
  const data = await r.arrayBuffer(), b = await new Promise((ok, no) => audioCtx().decodeAudioData(data, ok, no));
  BGM.bufs.set(k, b);
  // en memoria, como mucho unos 220 s de música (el lugar, el combate y la victoria)
  let t = 0; for (const x of [...BGM.bufs.keys()].reverse()) { t += BGM.bufs.get(x).duration; if (t > 220 && x !== k) BGM.bufs.delete(x); }
  return b;
}
const RESUMES = k => !['yokai', 'duelo', 'victoria', 'viaje', 'examen'].includes(k);   // los lugares siguen por donde iban
function stopMusic(fade) {
  const c = BGM.cur; if (!c) return; BGM.cur = null;
  const L = MUSIC_INDEX[c.k][0], t = AC.currentTime; BGM.pos[c.k] = (c.off + t - c.t0) % L;
  c.g.gain.cancelScheduledValues(t); c.g.gain.setTargetAtTime(0, t, fade / 3); c.src.stop(t + fade * 2);
}
async function startMusic(k) {
  BGM.busy = k;
  try {
    const b = await musicBuffer(k); if (BGM.want !== k || BGM.cur) return;
    const L = MUSIC_INDEX[k][0], src = AC.createBufferSource(), g = AC.createGain(), t = AC.currentTime + .02, off = RESUMES(k) ? BGM.pos[k] || 0 : 0;
    src.buffer = b; src.loop = true; src.loopStart = LOOP0; src.loopEnd = LOOP0 + L;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + (off ? 1.2 : k === 'yokai' || k === 'duelo' || k === 'victoria' ? .05 : .5));
    src.connect(g).connect(BGM.out); src.start(t, LOOP0 + off); BGM.cur = { k, src, g, t0: t, off };
  } catch (e) { BGM.fail = performance.now(); } finally { if (BGM.busy === k) BGM.busy = ''; }
}
function musicTick() {
  if (!AC || AC.state !== 'running' || document.hidden) return;
  const lv = musicLevel(), now = performance.now(), want = BGM.want = lv ? wantedMusic() : null;
  if (!BGM.out) { BGM.out = AC.createGain(); BGM.out.gain.value = 0; BGM.out.connect(AC.destination); }
  // las voces mandan: la música baja mientras alguien habla
  if (!VOX.paused && !VOX.ended || (window.speechSynthesis && speechSynthesis.speaking)) BGM.voiceT = now;
  const v = MUSIC_VOL[lv] * (now - BGM.voiceT < 500 ? .3 : 1);
  if (v !== BGM.v) { BGM.v = v; BGM.out.gain.setTargetAtTime(v, AC.currentTime, v < BGM.last ? .06 : .35); BGM.last = v; }
  if (BGM.cur && BGM.cur.k !== want) stopMusic(want === 'yokai' || want === 'duelo' || want === 'victoria' ? .15 : .7);
  if (want && !BGM.cur && BGM.busy !== want && !(BGM.fail && now - BGM.fail < 8000)) startMusic(want);
}
setInterval(musicTick, 120);
addEventListener('load', () => VOX.addEventListener('playing', musicTick));
// El móvil solo deja sonar tras tocar la pantalla; y tras una llamada o al volver al juego hay que reanudar
function wakeAudio() { try { const a = audioCtx(); if (a.state !== 'running') a.resume().catch(() => { }); } catch (e) { } }
for (const ev of ['touchend', 'pointerup', 'click', 'keydown']) addEventListener(ev, wakeAudio, true);
document.addEventListener('visibilitychange', () => { if (!AC) return; if (document.hidden) AC.suspend().catch(() => { }); else wakeAudio(); });
// Para jugar sin conexión: se guardan todas después de las voces, y se borran las de versiones antiguas
async function downloadMusic() {
  if (!window.caches) return;
  try {
    const c = await caches.open(MUSIC_CACHE), all = Object.keys(MUSIC_INDEX), amb = Object.keys(AMB_INDEX).map(ambURL), want = new Set([...all.map(musicURL), ...amb].map(u => new URL(u, location.href).href));
    for (const r of await c.keys()) if (!want.has(r.url)) await c.delete(r);
    if (musicLevel()) for (const k of all) if (!await c.match(musicURL(k))) { const r = await fetch(musicURL(k)); if (!r.ok) return; await c.put(musicURL(k), r); }
    for (const u of amb) if (!await c.match(u)) { const r = await fetch(u); if (!r.ok) return; await c.put(u, r); }
  } catch (e) { }
}
