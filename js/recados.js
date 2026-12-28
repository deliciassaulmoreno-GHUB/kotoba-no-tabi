'use strict';
// ============================================================
//  EL JUEGO DEL RECADO (伝言ゲーム): repasar en el mapa lo que más se resiste
//  Alguien dice hasta tres frases con tus palabras flojas; hay que entenderlas, cruzar el lugar
//  y repetírselas en japonés a otra persona. Lo que cuenta para el repaso es ese segundo paso.
//  S.recado = { d: día, used: [ids ya jugados hoy], n: recados entregados en total,
//               act: { m: mapa, a, b: personajes, l: [[id, id de la entrada de la que sale la frase o 0]] } }
// ============================================================
const REC_A = '{伝言|でんごん}ゲームを しませんか？', REC_B = '{何|なん}と {言|い}って いましたか？', REC_FIN = 'よく わかりました。ありがとう！';
const recGente = m => m.npcs.filter(n => n.id && !n.battle && n.look !== 'deer' && n.lines && n.lines.length);
const recadoLines = () => Object.values(MAPS).flatMap(m => recGente(m).flatMap(n => [REC_A, REC_B, REC_FIN].map(t => [n.name, t])));

function recState() {
  const r = S.recado = S.recado || { d: '', used: [], n: 0 };
  if (r.d !== dayKey()) { r.d = dayKey(); r.used = []; delete r.act; }
  return r;
}
// ---------- Qué se resiste ----------
// lp: veces olvidada · re: recién fallada · y lo que se falla casi tanto como se acierta
function flojas() {
  const used = new Set(recState().used), pts = k => (k.lp || 0) * 3 + (k.re ? 2 : 0) + Math.min(4, k.ko) - k.m;
  return knownList(e => { const k = S.known[e.id]; return !used.has(e.id) && k.ko && (k.lp || k.re || (k.ko >= 2 && k.ko * 2 >= k.ok && k.m <= 3)); }).sort((a, b) => pts(S.known[b.id]) - pts(S.known[a.id]));
}
// frase con la que se dice: si ya se atascó, mejor una distinta de la de siempre. null: no hay frase (sílabas)
function recFrase(e) {
  if (e.cat === 'kana') return null;
  if (e.cat === 'kanji') return e.words.filter(w => w.ex && w.exEs && !w.lent && w.ex.includes(e.jp) && w.lvl <= Math.max(e.lvl, lvl())).sort((a, b) => a.lvl - b.lvl)[0] || null;
  return ((e.lent || isStuck(e.id)) && otherEx(e)) || (e.ex && e.exEs && !e.lent ? e : null);
}
// ---------- Quién juega ----------
let recMemo = ['', null];
function recPair() {
  if (!G.map || !G.mapId) return null;
  const r = recState(), key = [G.mapId, r.d, r.used.length, S.stats.ko, r.act ? r.act.m : '', S.name].join('|');
  if (recMemo[0] === key) return recMemo[1];
  let p = null; const l = r.act && r.act.m === G.mapId ? [] : flojas().slice(0, 3);
  if (l.length >= 2) {
    const free = recGente(G.map).filter(n => !(histMark(n.id) || arcMark(n.id) || vidaMark(n.id) || questMark(n.id))), k = dayNum() + r.used.length;
    const as = free.filter(n => S.flags['talk_' + n.id] && !charlaMark(n.id)); if (as.length && free.length > 1) { const a = as[k % as.length], bs = free.filter(n => n !== a); p = { a: a.id, b: bs[k % bs.length].id }; }
  }
  recMemo = [key, p]; return p;
}
const recAct = () => { const r = S.recado; return r && r.act && r.d === dayKey() ? r.act : null; };
const recDestino = at => { const a = at && recAct(); return a && a.b === at && a.m === G.mapId ? '?R' : null; };
const recOferta = at => { const p = at && recPair(); return p && p.a === at ? '!R' : null; };
const recNpc = (m, id) => (MAPS[m] && MAPS[m].npcs.find(n => n.id === id)) || { name: '…' };

// ---------- Preguntas ----------
const recClave = e => (e.cat === 'grammar' ? `<b>${jpHTML(e.title)}</b>: ${jpHTML(e.explain)}` : `<b>${e.cat === 'word' ? wordHTML(e) : e.jp}</b> = ${esc(e.es)}`);
// al recogerlo: entender la frase
function recOyeQ(e, f) {
  if (!f) return makeQuestion(e);
  const q = sentenceQ(f, false); q.auto = canHear(); q.speakAfter = null; q.entry = e; q.prompt = '¿Qué te ha dicho?'; q.explain += `<br>${recClave(e)}`; return q;
}
// lo que queda a cada lado de la palabra, si sale una sola vez y sin conjugar
function recHueco(e, f) {
  const x = inExample({ ...e, ex: f.ex, exEs: f.exEs, lent: false }); if (x) return [x[0], x[4]];
  const p = e.jp === e.kana && e.jp.length >= 3 ? f.ex.split(e.jp) : []; return p.length === 2 ? p : null;
}
// al entregarlo: decirla uno mismo
function recDiQ(e, f) {
  if (e.cat === 'grammar') return grammarQ(e);
  if (e.cat === 'kanji') return kanjiQ(e);
  if (e.cat === 'kana') return writeOn() && kanaOne(e) ? writeKanaQ(e) : kanaQ(e);
  const h = f && recHueco(e, f), prompt = f && `«${esc(f.exEs)}»`, exp = f && `${jpHTML(f.ex)}<br>${recClave(e)}`;
  if (h && writeOn() && canWrite(e)) return { write: true, ans: answersOf(e), entry: e, prompt, big: jpHTML(h.join('＿＿')), speakAfter: f.ex, explain: exp };
  if (h) {
    const src = [e, ...distractors(e, 12, o => o.kana).filter(o => !f.ex.includes(o.jp)).slice(0, 3)];
    if (src.length === 4) return finalizeQ({ prompt: `Dilo en japonés: ${prompt}`, big: h.map(jpHTML).join('<span class="gap">＿</span>'), src, opts: src.map(o => wordHTML(o) + (S.opts.romaji ? `<small>${esc(o.romaji)}</small>` : '')), entry: e, speakAfter: f.ex, explain: exp });
  }
  const n = f ? chunksOf(f.ex).length : 0;
  if (n >= 3 && n <= 7 && !/[！？「。]/.test(f.ex.trim().slice(0, -1))) { const q = orderQ(f, false); q.entry = e; q.prompt = 'Dile la frase: ponla en orden'; q.explain += `<br>${recClave(e)}`; return q; }
  const src = [e, ...distractors(e, 3, o => o.kana)];
  return finalizeQ({ prompt: `¿Cómo se dice «<b>${esc(e.es)}</b>» en japonés?`, big: '', src, opts: src.map(o => wordHTML(o) + (S.opts.romaji ? `<small>${esc(o.romaji)}</small>` : '')), entry: e, speakAfter: sayOf(e), explain: recClave(e) });
}
const recBar = (t, i, n) => ({ feedback: true, header: `<div class="prog">🎐 ${t} · ${i + 1} de ${n}<div class="pbar"><i style="width:${i / n * 100}%"></i></div></div>` });
const recLista = act => act.l.map(([id, f]) => [ENTRY[id], f ? ENTRY[f] || null : null]).filter(x => x[0]);

// ---------- La partida ----------
async function recOir(n, act) {
  const l = recLista(act);
  for (let i = 0; i < l.length; i++) { const [e, f] = l[i], { ok } = await askQuestion(recOyeQ(e, f), recBar('El recado', i, l.length)); if (!ok && isStuck(e.id)) await stuckCard(e); }
  const b = recNpc(act.m, act.b); await say({ who: n.name, es: `Ahora lleva el recado a esta persona: <b>${esc(b.name)}</b>. Tiene un <b>?</b> naranja encima. ¡Y en japonés!` });
}
async function recTalk(n) {
  const r = recState(), act = recAct();
  if (act && act.m === G.mapId && act.a === n.id) {
    const c = await choose(['🎐 Repíteme el recado', '👋 Hablar de otra cosa', 'Ahora no'], { prompt: { who: n.name, es: `El recado es para <b>${esc(recNpc(act.m, act.b).name)}</b>. ¿Te acuerdas de todo?` } });
    if (c === 0) await recOir(n, act); return c !== 1;
  }
  if (!recOferta(n.id)) return false;
  const p = recPair();
  if (!S.flags.recado) { S.flags.recado = true; await say({ who: n.name, es: 'Es el <b>juego del recado</b>: yo te digo unas frases, tú cruzas y se las dices a otra persona. Uso palabras que se te resisten, para que las practiques de verdad.' }); }
  const c = await choose(['🎐 ¡Juguemos!', '👋 Hablar de otra cosa', 'Ahora no'], { prompt: { who: n.name, jp: REC_A, es: '¿Jugamos al juego del recado?' } });
  if (c !== 0) return c !== 1;
  r.act = { m: G.mapId, a: p.a, b: p.b, l: flojas().slice(0, 3).map(e => { const f = recFrase(e); return [e.id, f ? f.id : 0]; }) }; save();
  await recOir(n, r.act); return true;
}
async function recEntrega(n) {
  if (!recDestino(n.id)) return false;
  const r = recState(), act = r.act, l = recLista(act); if (!l.length) { delete r.act; return false; }
  await say({ who: n.name, jp: REC_B, es: '¿Qué te han dicho?' });
  let hit = 0; const sh = shuffle(l);
  for (let i = 0; i < sh.length; i++) {
    const [e, f] = sh[i], q = recDiQ(e, f), { ok, idx } = await askAny(q, recBar('Entregar el recado', i, sh.length)); record(e, ok, !!q.write);
    const x = !ok && !q.write && q.src && q.src[idx]; if (x && x.id && x.id !== e.id) S.known[e.id].cf = x.id;
    if (ok) { hit++; suelta(e.id); }
    if (!r.used.includes(e.id)) r.used.push(e.id);
  }
  delete r.act; r.n++; S.xp += 5 + hit * 5; sfx(hit === l.length ? 'stamp' : 'sel'); save();
  await say([{ who: n.name, jp: REC_FIN, es: '¡Entendido, gracias!' }, hit === l.length ? { who: n.name, es: `¡El recado ha llegado <b>entero</b>! +${5 + hit * 5} de experiencia.` } : { who: n.name, es: `Han llegado <b>${hit} de ${l.length}</b>. Siempre se pierde algo por el camino: lo que ha fallado volverá en tus repasos.` }]);
  checkRank(); return true;
}
// de paso, sin preguntar nada: una vez al día cada vecino suelta una frase con algo que se te resiste
const recDicho = new Set();
async function recDePaso(n) {
  const k = dayKey() + n.id; if (recDicho.has(k) || !recGente(G.map).includes(n)) return;
  const l = flojas().slice(0, 12).map(e => [e, recFrase(e)]).filter(x => x[1]); if (!l.length) return;
  recDicho.add(k); const [e, f] = l[recDicho.size % l.length];
  await say({ who: n.name, jp: f.ex, es: `${esc(f.exEs)}<br><small>🎐 ${recClave(e)}</small>` });
}
