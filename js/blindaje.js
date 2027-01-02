'use strict';
// ============================================================
//  BLINDAJE: que un fallo no cueste la partida ni deje el juego colgado
// ============================================================
// La partida se comprueba al leerla y al guardarla. SAVE_PREV es la última copia buena de este mismo dispositivo:
// solo se usa si la principal no se puede leer.
const SAVE_KEY = 'kotoba-no-tabi-v1', SAVE_PREV = 'kotoba-previa', SAVE_BAD = 'kotoba-ilegible', TURN_KEY = 'kotoba-turno';
const isObj = o => !!o && typeof o === 'object' && !Array.isArray(o), isNum = n => typeof n === 'number' && isFinite(n);
const validSave = s => isObj(s) && typeof s.name === 'string' && isObj(s.known) && isObj(s.flags) && Array.isArray(s.stamps) && typeof s.map === 'string';
const readSave = k => { try { const s = JSON.parse(localStorage.getItem(k)); return validSave(s) ? s : null; } catch (e) { return null; } };
let saveRescued = false;
function loadSave() {
  const s = readSave(SAVE_KEY); if (s) { saveRescued = false; return s; }
  const prev = readSave(SAVE_PREV); saveRescued = !!prev;
  try { const raw = localStorage.getItem(SAVE_KEY); if (raw && raw !== 'null' && !localStorage.getItem(SAVE_BAD)) localStorage.setItem(SAVE_BAD, raw); } catch (e) { }   // lo ilegible no se tira
  return prev;
}
// Hay partida, pero ni ella ni su copia se pueden leer
const saveBroken = () => { try { const raw = localStorage.getItem(SAVE_KEY); return !!raw && raw !== 'null' && !readSave(SAVE_KEY) && !readSave(SAVE_PREV); } catch (e) { return false; } };

let prevT = 0, saveWarnT = -1e9;
function save() {
  if (!S || away || !myTurn()) return false;
  try {
    if (!validSave(S)) throw new Error('partida incompleta');
    const raw = JSON.stringify(S);
    try { localStorage.setItem(SAVE_KEY, raw); } catch (e) { localStorage.removeItem(SAVE_PREV); prevT = Date.now(); localStorage.setItem(SAVE_KEY, raw); }   // sin sitio: antes la partida que la copia
    if (Date.now() - prevT > 6e5) { prevT = Date.now(); try { localStorage.setItem(SAVE_PREV, raw); } catch (e) { } }
    return true;
  } catch (e) {
    console.error(e);
    if (performance.now() - saveWarnT > 6e4) { saveWarnT = performance.now(); toast('⚠️ No se ha podido guardar la partida. Comprueba que el dispositivo tenga espacio libre.', 7000); }
    return false;
  }
}
// Al salir a otra aplicación o apagar la pantalla, se guarda también por dónde se iba
const saveOnLeave = () => { if (S && G.scene === 'map' && !G.busy && !modals.length) save(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) saveOnLeave(); else if (S) myTurn(); });
addEventListener('pagehide', saveOnLeave);

// Corrige lo que falte o no tenga sentido, sin tocar lo demás
function repairSave(s) {
  const base = newSave(s.name || 'Viajero');
  for (const k in base) if (s[k] === undefined && k !== 'hist' && k !== 'mapv') s[k] = base[k];
  for (const k of ['quests', 'hist', 'reads', 'arc', 'eki', 'day', 'plan', 'hoy', 'prac', 'vida', 'habla', 'charla', 'fallos', 'log', 'mano', 'oido', 'corta', 'escrito', 'borrador', 'papeles', 'recado']) if (s[k] !== undefined && !isObj(s[k])) delete s[k];
  if (s.habla) for (const k of ['n', 'hoy']) if (!isNum(s.habla[k]) || s.habla[k] < 0) s.habla[k] = 0;
  for (const d in s.log || {}) if (!Array.isArray(s.log[d]) || s.log[d].length !== 7 || !s.log[d].every(isNum)) delete s.log[d];
  for (const c in s.fallos || {}) if (!isObj(s.fallos[c]) || !isNum(s.fallos[c].d) || !isNum(s.fallos[c].i)) delete s.fallos[c];
  for (const c in s.charla || {}) if (!isObj(s.charla[c]) || !isNum(s.charla[c].b)) delete s.charla[c];
  if (s.mano && !(isNum(s.mano.n) && isObj(s.mano.k))) delete s.mano;
  for (const k in s.escrito || {}) { const x = s.escrito[k]; if (!isObj(x) || !isNum(x.n) || !isNum(x.b)) delete s.escrito[k]; else if (typeof x.t !== 'string') x.t = ''; }
  if (s.borrador && (typeof s.borrador.id !== 'string' || typeof s.borrador.t !== 'string')) delete s.borrador;
  for (const k of ['oido', 'corta', 'papeles']) for (const x in s[k] || {}) if (!isNum(s[k][x])) delete s[k][x];
  if (s.recado) { const r = s.recado; if (!Array.isArray(r.used) || !isNum(r.n)) delete s.recado; else if (r.act && !(isObj(r.act) && MAPS[r.act.m] && Array.isArray(r.act.l) && r.act.l.every(Array.isArray))) delete r.act; }
  if (s.plan && !(s.plan.L >= 1 && s.plan.L <= 5 && [0, 1, 2].includes(s.plan.r) && (!s.plan.f || /^\d{4}-\d\d-\d\d$/.test(s.plan.f)))) delete s.plan;
  if (s.hoy && !(isObj(s.hoy.goal) && isObj(s.hoy.got) && Array.isArray(s.hoy.deb))) delete s.hoy;
  if (!isObj(s.opts)) s.opts = base.opts;
  if (!isObj(s.stats)) s.stats = base.stats;
  for (const k of ['ok', 'ko', 'battles']) if (!isNum(s.stats[k])) s.stats[k] = 0;
  s.level = isNum(s.level) ? Math.max(0, Math.min(5, Math.round(s.level))) : 0;
  for (const k of ['xp', 'rank']) if (!isNum(s[k]) || s[k] < 0) s[k] = 0;
  if (!isNum(s.hp) || s.hp < 1) s.hp = 6;
  const far = Date.now() + 200 * DAY;                                   // con el reloj del móvil mal puesto, un repaso podía quedar para dentro de años
  for (const id in s.known) {
    const k = s.known[id]; if (!isObj(k)) { delete s.known[id]; continue; }
    for (const f of ['m', 'ok', 'ko']) if (!isNum(k[f]) || k[f] < 0) k[f] = 0;
    if (k.m > 5) k.m = 5;
    for (const [f, a, b] of [['iv', 1, 365], ['ef', 1.4, 2.5], ['lp', 1, 9]]) if (k[f] !== undefined) { if (!isNum(k[f])) delete k[f]; else k[f] = Math.max(a, Math.min(b, k[f])); }
    if (k.due !== undefined && (!isNum(k.due) || k.due > Math.max(far, Date.now() + (k.iv || 0) * 1.2 * DAY))) k.due = 0;
  }
  const near = () => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0]].some(([a, b]) => free(s.map, s.x + a, s.y + b));
  if (!MAPS[s.map]) { s.map = 'asakusa';[s.x, s.y] = ENTRY_AT.asakusa; }
  else if (!isNum(s.x) || !isNum(s.y) || !near()) [s.x, s.y] = ENTRY_AT[s.map] || [NaN, NaN];
  if (!isNum(s.x)) { s.map = 'asakusa';[s.x, s.y] = ENTRY_AT.asakusa; }
  if (!isObj(s.ryokan) || !MAPS[s.ryokan.map] || !isNum(s.ryokan.x) || !isNum(s.ryokan.y)) s.ryokan = { ...HOME };
  return s;
}

// ---------- Abierto en dos ventanas ----------
// Guarda solo la última en la que se ha entrado; si no, una pisaría lo avanzado en la otra.
const TURN = Math.random().toString(36).slice(2); let away = false;
const takeTurn = () => { try { localStorage.setItem(TURN_KEY, TURN); } catch (e) { } };
function myTurn() {
  let t = null; try { t = localStorage.getItem(TURN_KEY); } catch (e) { }
  if (!t) takeTurn(); else if (t !== TURN) goAway();
  return !away;
}
function goAway() {
  if (away || !S) return; away = true; hush();
  failBox('El juego está abierto en otra ventana', 'Tu partida sigue allí, guardada. Si quieres continuar en esta, pulsa el botón.', 'Seguir aquí', () => location.reload());
}
addEventListener('storage', e => { if (e.key === TURN_KEY && e.newValue && S) myTurn(); });

// ---------- Un error en plena escena ----------
// En vez de quedarse la pantalla negra o parada, se vuelve al mapa con la partida intacta.
let rescues = [];
function rescue(e) {
  console.error(e);
  if (!S || away) return failBox();
  const now = Date.now(); rescues = rescues.filter(t => now - t < 2e4); rescues.push(now);
  if (rescues.length > 4) return failBox();
  modals.length = 0; $('#layer').innerHTML = '';
  for (const q of ['#dialog', '#quiz', '#bhud', '#title']) $(q).classList.add('hidden');
  G.battle = G.trip = G.tr = G.pass = G.door = null; G.fade = 0; G.music = null; G.busy = false; hush();
  if (!(S.hp > 0)) S.hp = maxHP();
  try { repairSave(S); loadMap(S.map, S.x, S.y, S.dir); } catch (e2) { console.error(e2); return failBox(); }
  toast('⚠️ Algo ha fallado, pero tu partida está a salvo. Puedes seguir jugando.', 5000);
}
// El dibujo no se para nunca por un fotograma con error; si el error no se va, se rescata la escena
let badFrames = 0;
function guardFrame(draw) {
  try { draw(); badFrames = 0; } catch (e) {
    if (!badFrames) console.error(e);
    for (let i = 0; i < 12; i++) ctx.restore();
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
    if (++badFrames === 90 && S) rescue(e);
  }
}
