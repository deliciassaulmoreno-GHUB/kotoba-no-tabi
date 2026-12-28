'use strict';
// ============================================================
//  VIAJES: qué lugares están abiertos, trenes, autobuses y aviones,
//  la experiencia de la estación y el viaje visto desde la ventana
// ============================================================

// Sello (o visita) que abre cada lugar. Con varios, basta uno. Lo ya visitado queda siempre abierto.
const NEED = {
  akihabara: ['ueno'], shibuya: ['akihabara'], shinjuku: ['shibuya'], tokio: ['akihabara'], harajuku: ['shibuya'], shiba: ['tokio'], odaiba: ['shiba'],
  gotokuji: ['shibuya'], todoroki: ['gotokuji'], kichijoji: ['shinjuku'], nikko: ['ueno'], kamakura: ['tokio'], nagoya: ['tokio'], sendai: ['tokio'], kanazawa: ['tokio'],
  tokaido: ['asakusa'], kyoto: ['asakusa', 'nagoya'], arashiyama: ['kyoto'], kinkaku: ['kyoto'], nara: ['kyoto'], osaka: ['kyoto'], osakajo: ['osaka'], hiroshima: ['osaka'], miyajima: ['osaka'], fukuoka: ['hiroshima'],
  takayama: ['nagoya'], shirakawa: ['takayama', 'kanazawa'], sapporo: ['sendai'], naha: ['fukuoka'],
  yokohama: ['tokio'], hakone: ['yokohama'], ise: ['nagoya'], kobe: ['osaka'], himeji: ['kobe'], matsuyama: ['hiroshima'], nagasaki: ['fukuoka'], hakodate: ['sendai'],
  hiraizumi: ['sendai'], aomori: ['hiraizumi', 'hakodate'], koyasan: ['osaka'], izumo: ['himeji', 'hiroshima'], kumamoto: ['fukuoka'], yakushima: ['kumamoto'],
};
const CITY = { kyoto: 'Kioto', osaka: 'Osaka', hiroshima: 'Hiroshima' };
const placeName = id => CITY[id] || REGIONS[MAPS[id].region].name;
// capítulo de la historia principal que hace falta, además del sello
const HNEED = {
  tokaido: 'asakusa', kyoto: 'asakusa', akihabara: 'ueno', nikko: 'ueno', shiba: 'tokio', kamakura: 'tokio', nagoya: 'tokio', sendai: 'tokio', kanazawa: 'tokio', sapporo: 'sendai',
  arashiyama: 'kyoto', kinkaku: 'kyoto', nara: 'kyoto', osaka: 'nara', hiroshima: 'osakajo', miyajima: 'osakajo', fukuoka: 'hiroshima', naha: 'fukuoka',
};
const histDone = id => (S.hist || {})[id] === 'fin';
const sealOk = id => !NEED[id] || NEED[id].some(s => S.stamps.includes(s));
const wasOpen = id => S.flags['visit_' + id] || (id === 'tokio' && S.flags.visit_kyoto) || (S.free || []).includes(id);   // S.free: lo que ya estaba abierto antes de haber historia
const isOpen = id => !NEED[id] || wasOpen(id) || (sealOk(id) && (!HNEED[id] || histDone(HNEED[id])));
const lockMsg = id => {
  const h = HNEED[id] && !histDone(HNEED[id]) && HISTORIA.find(h => h.id === HNEED[id]);
  return `Para ir a <b>${placeName(id)}</b> necesitas ${[!sealOk(id) && `el sello de ${NEED[id].map(s => `<b>${STAMPS.find(x => x.id === s).name}</b>`).join(' o de ')}`, h && `completar el capítulo <b>«${h.es}»</b> de la historia principal, en ${placeName(h.map)}`].filter(Boolean).join(' y ')}.`;
};

const METRO = ['asakusa', 'ueno', 'akihabara', 'tokio', 'shiba', 'odaiba', 'shibuya', 'harajuku', 'shinjuku', 'gotokuji', 'todoroki', 'kichijoji'];
const SHINKANSEN = ['tokio', 'nagoya', 'kyoto', 'osaka', 'kobe', 'himeji', 'hiroshima', 'fukuoka'];
const LINKS = [['asakusa', 'nikko', 'tren'], ['tokio', 'kamakura', 'tren'], ['kyoto', 'nara', 'tren'], ['osaka', 'nara', 'tren'], ['kyoto', 'arashiyama', 'tren'], ['kyoto', 'kinkaku', 'bus'], ['osaka', 'osakajo', 'metro'], ['nagoya', 'takayama', 'tren'],
  ['takayama', 'shirakawa', 'bus'], ['kanazawa', 'shirakawa', 'bus'], ['tokio', 'sendai', 'shin'], ['tokio', 'kanazawa', 'shin'], ['sendai', 'sapporo', 'shin'], ['tokio', 'sapporo', 'avion'], ['tokio', 'naha', 'avion'], ['fukuoka', 'naha', 'avion'],
  ['tokio', 'yokohama', 'tren'], ['yokohama', 'kamakura', 'tren'], ['yokohama', 'hakone', 'tren'], ['shinjuku', 'hakone', 'tren'], ['nagoya', 'ise', 'tren'], ['nara', 'ise', 'tren'], ['osaka', 'kobe', 'tren'], ['kobe', 'himeji', 'tren'],
  ['hiroshima', 'matsuyama', 'barco'], ['fukuoka', 'nagasaki', 'tren'], ['sendai', 'hakodate', 'shin'], ['hakodate', 'sapporo', 'tren'],
  ['sendai', 'hiraizumi', 'tren'], ['hiraizumi', 'aomori', 'shin'], ['sendai', 'aomori', 'shin'], ['tokio', 'aomori', 'shin'], ['aomori', 'hakodate', 'shin'], ['osaka', 'koyasan', 'tren'], ['himeji', 'izumo', 'tren'], ['hiroshima', 'izumo', 'bus'], ['tokio', 'izumo', 'tren'],
  ['fukuoka', 'kumamoto', 'shin'], ['fukuoka', 'yakushima', 'avion'], ['kumamoto', 'yakushima', 'barco']];
const RIDE = { metro: { ico: '🚇', name: 'Metro' }, tren: { ico: '🚃', name: 'Tren' }, bus: { ico: '🚌', name: 'Autobús' }, shin: { ico: '🚄', name: 'Shinkansen' }, avion: { ico: '✈️', name: 'Avión' }, barco: { ico: '⛴️', name: 'Ferry' } };
function linksFrom(id) {
  const out = [], add = (to, kind) => { if (to !== id && MAPS[to] && !out.some(o => o.to === to && o.kind === kind)) out.push({ to, kind }); };
  if (METRO.includes(id)) METRO.forEach(t => add(t, 'metro'));
  if (SHINKANSEN.includes(id)) SHINKANSEN.forEach(t => add(t, 'shin'));
  LINKS.forEach(([a, b, k]) => { if (a === id) add(b, k); if (b === id) add(a, k); });
  return out;
}

// Bentos de estación (駅弁): uno por ciudad, para coleccionar
const EKIBEN = {
  tokio: ['{深川|ふかがわ}めし', 'arroz con almejas de Fukagawa'], nagoya: ['{味噌|みそ}カツ{弁当|べんとう}', 'cerdo empanado con salsa de miso'], kyoto: ['{湯葉|ゆば}{弁当|べんとう}', 'piel de tofu al estilo de Kioto'],
  osaka: ['たこ{飯|めし}{弁当|べんとう}', 'arroz con pulpo'], hiroshima: ['あなごめし', 'arroz con anguila de mar'], fukuoka: ['かしわめし', 'arroz con pollo'], sendai: ['{牛|ぎゅう}たん{弁当|べんとう}', 'lengua de ternera a la brasa'],
  kanazawa: ['ますの{寿司|すし}', 'sushi prensado de trucha'], sapporo: ['いくら{弁当|べんとう}', 'huevas de salmón'],
  yokohama: ['シウマイ{弁当|べんとう}', 'empanadillas chinas al vapor'], ise: ['てこね{寿司|ずし}', 'arroz con atún marinado, plato de pescadores'], kobe: ['{牛|ぎゅう}めし', 'arroz con ternera'], himeji: ['{穴子|あなご}{寿司|ずし}', 'sushi de anguila de mar'], matsuyama: ['{鯛|たい}めし', 'arroz con besugo'], nagasaki: ['{角煮|かくに}めし', 'arroz con panceta guisada'], hakodate: ['いかめし', 'calamar relleno de arroz'],
  aomori: ['ほたて{弁当|べんとう}', 'vieiras de la bahía con arroz'], hiraizumi: ['うにご{飯|はん}{弁当|べんとう}', 'arroz con erizo de mar'], koyasan: ['{柿|かき}の{葉|は}{寿司|ずし}', 'sushi envuelto en hoja de caqui'], izumo: ['{出雲|いずも}そば{弁当|べんとう}', 'fideos de alforfón al estilo de Izumo'], kumamoto: ['{鮎|あゆ}{弁当|べんとう}', 'arroz con ayu, un pescado de río'],
};
const cityOf = id => MAPS[id].station;
const PLATFORMS = [['{十四番線|じゅうよんばんせん}', 14], ['{十六番線|じゅうろくばんせん}', 16], ['{二十番線|にじゅうばんせん}', 20], ['{二十三番線|にじゅうさんばんせん}', 23]];
const L_CLERK = { who: 'Taquillero', jp: 'いらっしゃいませ。どちらまでですか？', es: 'Bienvenido/a. ¿Hasta dónde va?' };
const L_SEAT = { who: 'Taquillero', jp: '{窓側|まどがわ}と {通路側|つうろがわ}、どちらが よろしいですか？', es: '¿Prefiere ventana o pasillo?' };
const L_BENTO = { who: 'Vendedora de bentos', jp: '{駅弁|えきべん}は いかがですか？ この {町|まち}の {名物|めいぶつ}ですよ。', es: '¿Quiere un bento de estación? Es la especialidad de la ciudad.' };
const L_MANNER = { who: 'Megafonía', jp: '{車内|しゃない}での {通話|つうわ}は ご{遠慮|えんりょ} ください。', es: 'Por favor, absténganse de hablar por teléfono en el vagón.' };
const L_PLANE = { who: 'Auxiliar de vuelo', jp: 'シートベルトを お{締|し}め ください。', es: 'Abróchense el cinturón, por favor.' };
const L_BUS = { who: 'Conductor', jp: 'お{降|お}りの {方|かた}は、ボタンを {押|お}して ください。', es: 'Quien vaya a bajar, pulse el botón.' };
const L_FERRY = { who: 'Megafonía', jp: '{船|ふね}が {揺|ゆ}れますので、お{足元|あしもと}に ご{注意|ちゅうい} ください。', es: 'El barco se mueve; tengan cuidado al caminar.' };
const platformLine = p => ({ who: 'Megafonía', jp: `まもなく、${p[0]}に {電車|でんしゃ}が まいります。{黄色|きいろ}い {線|せん}の {内側|うちがわ}まで お{下|さ}がり ください。`, es: `En breve llegará un tren a la vía ${p[1]}. Manténganse detrás de la línea amarilla.` });
const arriveLine = id => ({ who: 'Megafonía', jp: `まもなく、${PLACE_JP[id]}です。お{忘|わす}れ{物|もの}の ないように ご{注意|ちゅうい} ください。`, es: `En breve llegaremos a ${placeName(id)}. No olviden sus pertenencias.` });
const PLACE_JP = { tokio: '{東京|とうきょう}', nagoya: '{名古屋|なごや}', kyoto: '{京都|きょうと}', osaka: '{新大阪|しんおおさか}', hiroshima: '{広島|ひろしま}', fukuoka: '{博多|はかた}', sendai: '{仙台|せんだい}', kanazawa: '{金沢|かなざわ}', sapporo: '{札幌|さっぽろ}', naha: '{那覇|なは}',
  nikko: '{日光|にっこう}', kamakura: '{鎌倉|かまくら}', nara: '{奈良|なら}', arashiyama: '{嵐山|あらしやま}', kinkaku: '{金閣寺|きんかくじ}', osakajo: '{大阪城|おおさかじょう}', takayama: '{高山|たかやま}', shirakawa: '{白川郷|しらかわごう}', asakusa: '{浅草|あさくさ}', ueno: '{上野|うえの}', akihabara: '{秋葉原|あきはばら}',
  shibuya: '{渋谷|しぶや}', shinjuku: '{新宿|しんじゅく}', harajuku: '{原宿|はらじゅく}', shiba: '{芝公園|しばこうえん}', odaiba: 'お{台場|だいば}', gotokuji: '{豪徳寺|ごうとくじ}', todoroki: '{等々力|とどろき}', kichijoji: '{吉祥寺|きちじょうじ}',
  yokohama: '{横浜|よこはま}', hakone: '{箱根湯本|はこねゆもと}', ise: '{伊勢市|いせし}', kobe: '{神戸|こうべ}', himeji: '{姫路|ひめじ}', matsuyama: '{松山|まつやま}', nagasaki: '{長崎|ながさき}', hakodate: '{函館|はこだて}',
  hiraizumi: '{平泉|ひらいずみ}', aomori: '{青森|あおもり}', koyasan: '{高野山|こうやさん}', izumo: '{出雲市|いずもし}', kumamoto: '{熊本|くまもと}', yakushima: '{屋久島|やくしま}' };
// todas las frases fijas, para grabar sus voces
const travelLines = () => [L_CLERK, L_SEAT, L_BENTO, L_MANNER, L_PLANE, L_BUS, L_FERRY, ...PLATFORMS.map(platformLine), ...Object.keys(PLACE_JP).filter(id => MAPS[id]).map(arriveLine), ...ekiLines()];

async function trainEvent() {
  const eki = EKIS[G.mapId] && !ekiHas(G.mapId) ? ['🔖 ¿Dónde está el sello de la estación?'] : [];
  const all = linksFrom(G.mapId), kinds = Object.keys(RIDE).filter(k => all.some(l => l.kind === k));
  let kind = kinds[0];
  if (kinds.length > 1) { const c = await choose([...kinds.map(k => `${RIDE[k].ico} ${RIDE[k].name}`), ...eki, 'Salir'], { prompt: { who: 'Megafonía', jp: 'どこへ {行|い}きますか？', es: '¿Cómo quieres viajar?' } }); kind = kinds[c]; if (eki.length && c === kinds.length) return ekiAsk(); if (!kind) return; }
  const list = all.filter(l => l.kind === kind), pr = kind === 'metro' ? { who: 'Megafonía', jp: 'どこへ {行|い}きますか？', es: '¿Adónde quieres ir?' } : L_CLERK;
  const c = await choose([...list.map(l => `${isOpen(l.to) ? RIDE[kind].ico : '🔒'} ${jpHTML(PLACE_JP[l.to])} ${placeName(l.to).replace('Tokio · ', '')}`), ...(kinds.length > 1 ? [] : eki), 'Salir'], { prompt: pr, cls: 'wide' });
  if (kinds.length < 2 && eki.length && c === list.length) return ekiAsk();
  const l = list[c]; if (!l) return;
  if (!isOpen(l.to)) return say(lockMsg(l.to));
  const go = async () => { const [x, y] = cityOf(l.to); loadMap(l.to, x, y, 'down'); };
  if (kind === 'metro' && TRES.on()) return metro3D(l.to, go);
  if (kind === 'metro') { await fadeTo(1); sfx('sel'); await go(); await fadeTo(0); return say(arriveLine(l.to)); }
  if (S.flags['ride_' + kind]) {
    const q = await choose([`${RIDE[kind].ico} Con calma`, '⏩ Viaje rápido', 'Cancelar'], { prompt: { es: `¿Cómo quieres viajar a ${placeName(l.to)}?` } });
    if (q === 1) { await fadeTo(1); await go(); await fadeTo(0); return say(arriveLine(l.to)); }
    if (q !== 0) return;
  }
  await ride(kind, l.to, go);
}
// En la vista 3D el metro se ve: llega al andén y se viaja por el túnel. Con una tecla se pasa al paso siguiente
const pausa = ms => new Promise(res => { const m = { key: k => { if (k === 'a' || k === 'b') end(); } }, id = setTimeout(end, ms); function end() { clearTimeout(id); popModal(m); res(); } pushModal(m); });
async function metro3D(to, go) {
  await fadeTo(1); const st = G.stage = { k: 'anden', kind: 'metro', t0: G.t, arr: 0 }; await fadeTo(0); await pausa(500);
  st.arr = G.t; sfx('sel'); await pausa(3100);
  await fadeTo(1); G.trip = { kind: 'metro', t0: G.t, seat: 0, to }; G.scene = 'trip'; await fadeTo(0); await pausa(1600);
  await say(arriveLine(to));
  await fadeTo(1); G.trip = null; await go(); await fadeTo(0); save();
}
async function ride(kind, to, go) {
  const from = G.mapId; let seat = 0;
  if (kind === 'shin' || kind === 'avion') {
    await say(L_SEAT);
    seat = await choose([`${jpHTML('{窓側|まどがわ}')} (ventana)`, `${jpHTML('{通路側|つうろがわ}')} (pasillo)`], { prompt: L_SEAT, cancel: false });
  }
  if (kind !== 'bus' && EKIBEN[from]) {
    const [jp, es] = EKIBEN[from], c = await choose(['{一|ひと}つ ください。', 'いいえ、けっこうです。'].map(jpHTML), { prompt: L_BENTO });
    if (c === 0) {
      const first = !(S.ekiben = S.ekiben || {})[from]; S.ekiben[from] = 1; S.hp = maxHP(); sfx('heal');
      await showOverlay('card', `<div class="ctitle">${first ? '¡Nuevo ekiben para tu colección!' : 'Ekiben 駅弁'}</div><div class="big" style="font-size:24px">🍱 ${jpHTML(jp)}</div><div class="mean">${es}</div><div class="small">Recuperas toda tu energía · Colección: ${Object.keys(S.ekiben).length} de ${Object.keys(EKIBEN).length}</div><div class="hint">Z para continuar</div>`, ['a']);
    }
  }
  if (kind === 'shin' || kind === 'tren') { // hay que oír el andén en la megafonía
    const p = pick(PLATFORMS), ln = platformLine(p); let st = null;
    if (TRES.on()) { await fadeTo(1); G.stage = st = { k: 'anden', kind, t0: G.t, arr: 0 }; await fadeTo(0); }
    for (let shown = lvl() < 1 || !canHear(); ; shown = true) {
      if (shown) await say(ln); else speak(ln.jp, ln.who);
      const { ok } = await askQuestion(finalizeQ({ prompt: '🔊 Escucha la megafonía. ¿Por qué vía llega tu tren?', big: shown ? jpHTML(p[0]) : '🔊', speak: ln.jp, opts: [p, ...shuffle(PLATFORMS.filter(x => x !== p))].map(x => `Vía ${x[1]}`), explain: jpHTML(ln.jp) }), { feedback: true });
      S.stats[ok ? 'ok' : 'ko']++; if (ok) { S.xp += 5; break; }
    }
    if (st && G.stage === st) { st.arr = G.t; await sleep(3300); }   // llega el tren y se sube
  }
  await fadeTo(1);
  G.trip = { kind, t0: G.t, seat, to }; G.scene = 'trip'; await fadeTo(0);
  await sleep(1800); await say(kind === 'avion' ? L_PLANE : kind === 'bus' ? L_BUS : kind === 'barco' ? L_FERRY : L_MANNER);
  if (kind === 'shin' && (SHINKANSEN.includes(from) && from === 'tokio' || to === 'tokio') && !['sendai', 'kanazawa'].includes(to) && !['sendai', 'kanazawa'].includes(from)) await say(seat ? 'Desde el pasillo apenas se ve, pero toda la gente mira a la ventana: ¡es el 富士山 (monte Fuji)!' : '¡El 富士山 (monte Fuji) aparece por tu ventana!');
  await sleep(1500);
  S.flags['ride_' + kind] = true; S.xp += 5;
  await say(arriveLine(to));
  await fadeTo(1); G.trip = null; await go(); await fadeTo(0); save();
}
let tripArt = {};
function tripLayer(k, h, paint) { return tripArt[k] = tripArt[k] || (() => { const P = new Px(480, h); paint(P); return P.canvas(); })(); }
function drawTrip() {
  const T = G.trip, t = G.t - T.t0, g = ctx, fly = T.kind === 'avion', sea = T.kind === 'barco', sp = { shin: 1, tren: .55, bus: .4, avion: .3, barco: .22, metro: .6 }[T.kind], snow = ['sapporo', 'shirakawa'].includes(T.to);
  const roll = (c, y, v) => { const x = -Math.floor(t * v * sp) % 480; g.drawImage(c, x, y); g.drawImage(c, x + 480, y); };
  g.drawImage(tripLayer('sky' + fly, 104, P => paintSky(P, 0, 104, 'sky', fly ? 0 : 14)), 0, 0);
  if (fly) { roll(tripLayer('cl1', 60, P => { for (let i = 0; i < 26; i++) P.ell(h01(i, 1, 1) * 460 + 10, 30 + h01(i, 2, 1) * 14, 16 + h01(i, 3, 1) * 18, 8, 'white', { b: .3 }); }), 46, .03); roll(tripLayer('cl2', 60, P => { for (let i = 0; i < 30; i++) P.ell(h01(i, 5, 1) * 460 + 10, 40 + h01(i, 6, 1) * 12, 20 + h01(i, 7, 1) * 20, 12, 'white', { b: .35 }); }), 66, .08); }
  else if (sea) { // islas del mar interior de Seto
    roll(tripLayer('islas', 60, P => { ridge(P, 60, 20, 'haze', 5, 2); for (const [x, w, h] of [[70, 44, 26], [210, 60, 34], [330, 34, 20], [430, 40, 28]]) P.part().poly([[x - w, 60], [x - w * .5, 60 - h * .7], [x, 60 - h], [x + w * .6, 60 - h * .5], [x + w, 60]], 'pine', { l: (a, b, u) => T5(h01(a >> 1, b >> 1, 3) > .6 ? 3 : u < 0 ? 2 : 1) }); }), 24, .04);
    roll(tripLayer('mar', 40, P => P.rect(0, 0, 480, 40, 'sea', (x, y, X, Y) => T5((X + Y * 11) % 37 < 6 && Y % 5 === 0 ? 4 : y < 2 ? 4 : 3))), 82, .16);
  }
  else {
    if (T.kind === 'shin') { const x = 100 - Math.floor(t * .009); g.drawImage(tripLayer('fuji', 90, P => paintFuji(P, 120, 88, 62, 118)), x, 6); }
    roll(tripLayer('far' + snow, 60, P => { ridge(P, 60, 26, 'haze', 5, 2); ridge(P, 60, 14, snow ? 'snow' : 'pine', 8, 2); }), 40, .03);
    roll(tripLayer('mid' + snow, 60, P => { P.rect(0, 14, 480, 46, snow ? 'snow' : 'lawn', (x, y) => T5(y % 9 < 1 ? 2 : 3)); for (let i = 0; i < 16; i++) { const x = i * 30 + 6; if (i % 3) P.stamp(struct('machiya', 3, 3, { door: 1, noren: ['blue', 'red', 'leaf'][i % 3] }).P, x - 6, -28 + (i % 2) * 6); else P.stamp(TREES[snow ? 'abeto' : 'leaf'](snow ? 'abeto' : 'leaf').P, x, -14); } }), 70, .13);
    if (T.kind !== 'bus') roll(tripLayer('pole', 110, P => { for (let x = 40; x < 480; x += 160) P.rect(x, 0, 3, 110, 'concrete', a => T5(a < 1 ? 4 : 1)); P.rect(0, 12, 480, 1, 'black', T5(1)); }), 0, .5);
  }
  // interior: marco de la ventana, asiento y pasajero
  const k = tripLayer('in' + (fly ? 1 : 0), 160, P => {
    const w = 480; P.rect(0, 0, w, 160, 'plaster', (x, y) => T5(y < 8 ? 2 : 3)); P.rect(0, 112, w, 48, 'concrete', (x, y) => T5(y < 2 ? 4 : y < 5 ? 1 : 2));
    if (fly) for (const x of [24, 96, 168]) P.cut(x + 6, 24, 36, 66).cut(x, 32, 48, 50); else P.cut(10, 18, 104, 82).cut(126, 18, 104, 82);
    for (let x = 0; x < 240; x += 80) P.part().rect(x + 6, 118, 66, 42, 'blue', (a, b) => T5(b < 3 ? 4 : a < 3 ? 3 : 2)).rect(x + 22, 104, 34, 18, 'white', (a, b) => T5(b < 2 ? 4 : 3));
  });
  g.drawImage(k, 0, 0); if (T.kind === 'bus') { g.fillStyle = '#d03030'; g.fillRect(118, 60, 5, 7); }
  blit(g, charSprite(myLook(), 'up', 0, 2), T.seat ? 200 : 60, 156 + (Math.floor(t / 300) % 4 === 0 ? 1 : 0));
}
