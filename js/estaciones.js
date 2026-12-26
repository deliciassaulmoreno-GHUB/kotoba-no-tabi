'use strict';
// ============================================================
//  SELLOS DE ESTACIÓN (駅スタンプ): misiones secundarias del metro.
//  En la taquilla dan la pista; la mesita del sello está por el barrio y
//  antes de estampar hay que entender un dato real sobre el lugar.
// ============================================================
// at: casilla de la mesita · art: [monumento, ancho, fondo, opciones] u objeto · ink: color de la tinta
// clue / fact: [japonés, español, pregunta, correcta, 3 falsas]
const EKIS = {
  asakusa: { jp: '浅草', name: 'Asakusa', at: [10, 35], ink: '#c8322c', art: ['gate', 10, 3, { open: [3, 7], text: '雷門' }],
    clue: ['スタンプは {大|おお}きい {門|もん}の {左|ひだり}に あります。', 'El sello está a la izquierda de la puerta grande.', '¿Dónde está el sello?', 'A la izquierda de la puerta grande', 'A la derecha de la puerta grande', 'Detrás de la pagoda', 'Al otro lado del río'],
    fact: ['{浅草|あさくさ}と {上野|うえの}の {間|あいだ}の {地下鉄|ちかてつ}は、{日本|にほん}で {一番|いちばん} {古|ふる}い {地下鉄|ちかてつ}です。1927{年|ねん}に できました。', 'El metro entre Asakusa y Ueno es el más antiguo de Japón. Se inauguró en 1927.', '¿Qué tiene de especial este metro?', 'Es el más antiguo de Japón', 'Es el más rápido de Japón', 'Es el más largo de Japón', 'Es el más nuevo de Tokio'] },
  ueno: { jp: '上野', name: 'Ueno', at: [26, 25], ink: '#2c7a4a', art: ['saigo', 2, 2],
    clue: ['{公園|こうえん}に {西郷|さいごう}さんの {像|ぞう}が あります。スタンプは その {右|みぎ}です。', 'En el parque está la estatua de Saigō. El sello está a su derecha.', '¿Dónde está el sello?', 'A la derecha de la estatua de Saigō', 'A la izquierda de la estatua de Saigō', 'Delante del zoo', 'Dentro del museo'],
    fact: ['{昔|むかし}、{北|きた}の {町|まち}から {来|き}た {人|ひと}は、{上野駅|うえのえき}で {初|はじ}めて {東京|とうきょう}を {見|み}ました。', 'Antiguamente, quienes venían de las ciudades del norte veían Tokio por primera vez en la estación de Ueno.', '¿Quién llegaba a Ueno?', 'La gente de las ciudades del norte', 'La gente de las ciudades del sur', 'Los turistas extranjeros', 'Los marineros'] },
  akihabara: { jp: '秋葉原', name: 'Akihabara', at: [8, 11], ink: '#2458a8', art: ['modern', 6, 4, { H: 74, ramp: 'metal', awn: 'blue', signs: [[8, -68, 78, 16, 'red', 'white'], [8, -46, 34, 12, 'gold', 'red']] }],
    clue: ['スタンプは {神社|じんじゃ}の {鳥居|とりい}の {右|みぎ}に あります。', 'El sello está a la derecha del torii del santuario.', '¿Dónde está el sello?', 'A la derecha del torii del santuario', 'A la izquierda del torii del santuario', 'Debajo de las vías', 'Delante de la librería'],
    fact: ['{戦争|せんそう}の {後|あと}、この {駅|えき}の {近|ちか}くに ラジオの {部品|ぶひん}を {売|う}る {店|みせ}が {増|ふ}えました。', 'Después de la guerra, cerca de esta estación aumentaron las tiendas que vendían piezas de radio.', '¿Qué se vendía aquí después de la guerra?', 'Piezas de radio', 'Pescado', 'Juguetes', 'Libros usados'] },
  tokio: { jp: '東京', name: 'Tokio', at: [24, 23], ink: '#a8442c', art: ['tokyoeki', 16, 6, { door: [3, 12] }],
    clue: ['スタンプは {時計屋|とけいや}の {前|まえ}に あります。', 'El sello está delante de la relojería.', '¿Dónde está el sello?', 'Delante de la relojería', 'Detrás de la relojería', 'Delante del palacio', 'En el andén 14'],
    fact: ['{東京駅|とうきょうえき}の {赤|あか}い {建物|たてもの}は 1914{年|ねん}に できました。{長|なが}さは {三百|さんびゃく}メートル {以上|いじょう} あります。', 'El edificio rojo de la estación de Tokio se terminó en 1914. Mide más de trescientos metros de largo.', '¿Qué se dice del edificio?', 'Mide más de 300 metros de largo', 'Mide 300 metros de alto', 'Tiene menos de cien años', 'Antes era un hotel'] },
  shiba: { jp: '芝公園', name: 'Shiba-kōen', at: [30, 14], ink: '#d0502c', art: ['torre', 10, 6],
    clue: ['スタンプは {東京|とうきょう}タワーの {入口|いりぐち}の {左|ひだり}に あります。', 'El sello está a la izquierda de la entrada de la Torre de Tokio.', '¿Dónde está el sello?', 'A la izquierda de la entrada de la torre', 'A la derecha de la entrada de la torre', 'En lo alto de la torre', 'Delante del templo'],
    fact: ['{東京|とうきょう}タワーの {高|たか}さは {三百三十三|さんびゃくさんじゅうさん}メートルです。エッフェル{塔|とう}より {少|すこ}し {高|たか}いです。', 'La Torre de Tokio mide 333 metros. Es un poco más alta que la Torre Eiffel.', '¿Qué torre es más alta?', 'La Torre de Tokio, por poco', 'La Torre Eiffel, por poco', 'Son iguales', 'La Torre de Tokio, el doble'] },
  odaiba: { jp: 'お台場', name: 'Odaiba', at: [16, 12], ink: '#2a7c98', art: ['libertad', 2, 2],
    clue: ['{海|うみ}の {近|ちか}くに {自由|じゆう}の {女神|めがみ}が います。スタンプは その {右|みぎ}です。', 'Cerca del mar está la Estatua de la Libertad. El sello está a su derecha.', '¿Dónde está el sello?', 'A la derecha de la Estatua de la Libertad', 'A la izquierda de la Estatua de la Libertad', 'Debajo del puente', 'Al lado del robot'],
    fact: ['お{台場|だいば}は {人|ひと}が {作|つく}った {島|しま}です。{黒|くろ}い {船|ふね}から {町|まち}を {守|まも}るために {作|つく}られました。', 'Odaiba es una isla hecha por el ser humano. Se construyó para proteger la ciudad de los barcos negros.', '¿Para qué se construyó?', 'Para proteger la ciudad', 'Para celebrar una fiesta', 'Para pescar', 'Para construir barcos'] },
  shibuya: { jp: '渋谷', name: 'Shibuya', at: [23, 31], ink: '#6a4a34', art: ['hachiko', 2, 1],
    clue: ['スタンプは {犬|いぬ}の {像|ぞう}の {左|ひだり}に あります。', 'El sello está a la izquierda de la estatua del perro.', '¿Dónde está el sello?', 'A la izquierda de la estatua del perro', 'A la derecha de la estatua del perro', 'En medio del cruce', 'Delante de la tienda de discos'],
    fact: ['ハチは、{死|し}んだ {主人|しゅじん}を この {駅|えき}で {十年|じゅうねん} {近|ちか}く {待|ま}って いました。', 'Hachi esperó en esta estación casi diez años a su dueño, que había muerto.', '¿Cuánto tiempo esperó Hachi?', 'Casi diez años', 'Diez días', 'Más de veinte años', 'Un año'] },
  harajuku: { jp: '原宿', name: 'Harajuku', at: [11, 28], ink: '#c04a80', art: ['arco', 6, 1, { text: '竹下通り', H: 52, ramp: 'sakura' }],
    clue: ['{森|もり}の {入口|いりぐち}に {大|おお}きい {鳥居|とりい}が あります。スタンプは その {前|まえ}です。', 'A la entrada del bosque hay un gran torii. El sello está delante.', '¿Dónde está el sello?', 'Delante del torii del bosque', 'Detrás del torii del bosque', 'En la calle Takeshita', 'Delante de la crepería'],
    fact: ['{原宿|はらじゅく}の {古|ふる}い {駅|えき}は {木|き}の {建物|たてもの}でした。2020{年|ねん}に {新|あたら}しい {駅|えき}に なりました。', 'La antigua estación de Harajuku era un edificio de madera. En 2020 se cambió por una nueva.', '¿Cómo era la estación antigua?', 'De madera', 'De ladrillo', 'Subterránea', 'De cristal'] },
  shinjuku: { jp: '新宿', name: 'Shinjuku', at: [6, 15], ink: '#54408c', art: ['tocho', 8, 5, { door: 3 }],
    clue: ['スタンプは とても {高|たか}い {都庁|とちょう}の {入口|いりぐち}の {右|みぎ}に あります。', 'El sello está a la derecha de la entrada del altísimo edificio del Gobierno Metropolitano.', '¿Dónde está el sello?', 'A la derecha de la entrada del Gobierno Metropolitano', 'A la izquierda de la entrada del Gobierno Metropolitano', 'En el jardín', 'Delante del ramen'],
    fact: ['{新宿駅|しんじゅくえき}は {世界|せかい}で {一番|いちばん} {人|ひと}が {多|おお}い {駅|えき}です。{出口|でぐち}は {二百|にひゃく}ぐらい あります。', 'Shinjuku es la estación con más gente del mundo. Tiene unas doscientas salidas.', '¿De qué hay unas doscientas?', 'Salidas', 'Vías', 'Tiendas', 'Escaleras'] },
  gotokuji: { jp: '豪徳寺', name: 'Gōtokuji', at: [17, 18], ink: '#b8322c', art: 'neko',
    clue: ['お{寺|てら}に {三階|さんがい}の {塔|とう}が あります。スタンプは その {前|まえ}です。', 'En el templo hay una pagoda de tres pisos. El sello está delante.', '¿Dónde está el sello?', 'Delante de la pagoda', 'Detrás de la pagoda', 'Dentro del tranvía', 'En la tienda de gatos'],
    fact: ['{昔|むかし}、お{寺|てら}の {猫|ねこ}が {手|て}を {上|あ}げて {殿様|とのさま}を {呼|よ}びました。すぐ {後|あと}で {強|つよ}い {雨|あめ}が {降|ふ}りました。', 'Hace mucho, el gato del templo levantó la pata y llamó a un señor feudal. Justo después cayó una fuerte lluvia.', '¿Qué hizo el gato?', 'Llamó a un señor con la pata', 'Se escapó de la lluvia', 'Cazó un ratón', 'Se durmió en el templo'] },
  todoroki: { jp: '等々力', name: 'Todoroki', at: [24, 18], ink: '#3a7a3a', art: ['cascada', 4, 2],
    clue: ['スタンプは お{茶|ちゃ}の {店|みせ}の {前|まえ}に あります。', 'El sello está delante de la casa de té.', '¿Dónde está el sello?', 'Delante de la casa de té', 'Detrás de la casa de té', 'Junto a la cascada', 'Encima del puente'],
    fact: ['{川|かわ}が {深|ふか}い {谷|たに}を {作|つく}りました。{東京|とうきょう}{二十三区|にじゅうさんく}の {中|なか}で、こんな {谷|たに}は ここだけです。', 'El río ha formado un valle profundo. En los 23 distritos de Tokio, solo aquí hay un valle así.', '¿Qué tiene de especial este valle?', 'Es el único en los 23 distritos', 'Es el más profundo de Japón', 'Lo excavó la gente', 'Solo se abre en verano'] },
  kichijoji: { jp: '吉祥寺', name: 'Kichijōji', at: [10, 27], ink: '#2f6f8f', art: ['bote', 2, 1],
    clue: ['{公園|こうえん}の {池|いけ}に {小|ちい}さい お{寺|てら}が あります。スタンプは その {前|まえ}です。', 'En el estanque del parque hay un pequeño templo. El sello está delante.', '¿Dónde está el sello?', 'Delante del pequeño templo del estanque', 'Detrás del pequeño templo', 'Dentro de una barca', 'Delante de la panadería'],
    fact: ['この {公園|こうえん}の {池|いけ}の {水|みず}は、{昔|むかし}、{江戸|えど}の {町|まち}の {人|ひと}が {飲|の}む {水|みず}でした。', 'El agua del estanque de este parque era antiguamente el agua que bebía la gente de Edo.', '¿Para qué servía el agua del estanque?', 'Para beber', 'Para apagar incendios', 'Para los baños públicos', 'Para regar arroz'] },
  osaka: { jp: '大阪', name: 'Osaka', at: [29, 20], ink: '#c86a1c', art: ['hut', 4, 2, { noren: 'red' }],
    clue: ['スタンプは たこ{焼|や}き{屋|や}の {右|みぎ}に あります。', 'El sello está a la derecha del puesto de takoyaki.', '¿Dónde está el sello?', 'A la derecha de la tienda de takoyaki', 'A la izquierda de la tienda de takoyaki', 'En medio del puente', 'Delante del hotel'],
    fact: ['{道頓堀|どうとんぼり}は {人|ひと}が {作|つく}った {川|かわ}です。1615{年|ねん}に できました。', 'El Dōtonbori es un canal hecho por el ser humano. Se terminó en 1615.', '¿Qué es el Dōtonbori?', 'Un canal hecho por el ser humano', 'Un río natural', 'Un lago', 'Un puente de 1615'] },
  osakajo: { jp: '大阪城公園', name: 'Osakajō-kōen', at: [18, 29], ink: '#2c6a5a', art: ['castillo', 13, 7, { n: 4, roof: 'copper', door: 6 }],
    clue: ['お{城|しろ}の {大|おお}きい {門|もん}の {外|そと}、{左|ひだり}に あります。', 'Está fuera de la puerta grande del castillo, a la izquierda.', '¿Dónde está el sello?', 'Fuera de la puerta grande, a la izquierda', 'Fuera de la puerta grande, a la derecha', 'Dentro de la torre', 'En la estación'],
    fact: ['{今|いま}の お{城|しろ}は 1931{年|ねん}に {町|まち}の {人|ひと}たちの お{金|かね}で {建|た}てられました。{中|なか}に エレベーターも あります。', 'El castillo actual se construyó en 1931 con el dinero de la gente de la ciudad. Dentro hay hasta ascensor.', '¿Quién pagó el castillo actual?', 'La gente de la ciudad', 'El emperador', 'Un señor feudal', 'Una empresa de trenes'] },
};
const EKI_IDS = Object.keys(EKIS), ekiHas = id => (S.eki || {})[id] === 1, ekiCount = () => EKI_IDS.filter(ekiHas).length;
const ekiQ = ([jp, es, q, ...o]) => ({ jp, es, q, o });
const L_EKI = { who: 'Taquillero', jp: 'スタンプを {集|あつ}めて いるんですか？ いいですね。', es: '¿Coleccionas sellos? ¡Qué bien!' };
const L_STAND = { who: 'Audioguía', jp: 'ようこそ。{駅|えき}の スタンプを どうぞ。', es: 'Bienvenido/a. Aquí tiene el sello de la estación.' };
const ekiLines = () => [L_EKI, L_STAND, ...EKI_IDS.flatMap(id => [{ who: 'Taquillero', jp: EKIS[id].clue[0] }, { who: 'Audioguía', jp: EKIS[id].fact[0] }])];

// la mesita se añade al mapa ya montado
PROP.sello = [20, 30, P => { P.rect(-7, -9, 2, 9, 'wood', T5(1)).rect(5, -9, 2, 9, 'wood', T5(1)).rect(-8, -12, 16, 4, 'wood', (x, y) => T5(y < 1 ? 4 : 2)); P.part().rect(-6, -14, 7, 2, 'white', T5(4)).part().rect(2, -14, 5, 2, 'red', T5(2)).rect(3.4, -18, 2.4, 4, 'dark', T5(2)); P.part().rect(-7, -26, 14, 8, 'white', (x, y) => T5(y < 1 ? 4 : 3)).ell(0, -22, 2.8, 2.8, 'red', { b: .1 }); P.rect(-6, -18, 1, 6, 'wood', T5(1)).rect(5, -18, 1, 4, 'wood', T5(1)); }];
for (const id of EKI_IDS) { const m = MAPS[id], [x, y] = EKIS[id].at; m.props.push(['sello', x, y, 0]); m.tiles[y] = m.tiles[y].slice(0, x) + '#' + m.tiles[y].slice(x + 1); }
const ekiAt = (x, y) => { const e = EKIS[G.mapId]; return e && e.at[0] === x && e.at[1] === y; };

// sello de tinta: el monumento en un solo color dentro de dos anillos
const ekiArt = {};
function ekiStamp(id) {
  if (ekiArt[id]) return ekiArt[id];
  const e = EKIS[id], N = 200, c = mkCanvas(N, N), g = c.getContext('2d'), s = typeof e.art === 'string' ? propS(e.art) : struct(...e.art), rgb = [1, 3, 5].map(i => parseInt(e.ink.slice(i, i + 2), 16));
  const w = s.c.width, h = s.c.height, t = mkCanvas(w, h), tg = t.getContext('2d', { willReadFrequently: true }); tg.drawImage(s.c, 0, 0);
  const im = tg.getImageData(0, 0, w, h), d = im.data;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3]) { const l = d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; [d[i], d[i + 1], d[i + 2]] = rgb; d[i + 3] = l < 75 ? 255 : l < 125 ? 190 : l < 175 ? 110 : 36; }
  tg.putImageData(im, 0, 0);
  const k = Math.min(144 / w, 104 / h, 4), W = w * k, H = h * k; g.imageSmoothingEnabled = k < 1; g.imageSmoothingQuality = 'high';
  g.save(); g.beginPath(); g.arc(100, 100, 86, 0, 7); g.clip(); g.drawImage(t, 100 - W / 2, 150 - H, W, H);
  g.fillStyle = e.ink; g.fillRect(0, 150, N, 2); g.restore();
  g.strokeStyle = e.ink; g.lineWidth = 6; g.beginPath(); g.arc(100, 100, 95, 0, 7); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(100, 100, 87, 0, 7); g.stroke();
  g.fillStyle = e.ink; g.textAlign = 'center'; g.font = `bold ${e.jp.length > 4 ? 17 : 23}px ${getComputedStyle(document.body).fontFamily}`; g.fillText(e.jp + '駅', 100, 40); g.font = `bold 14px ${getComputedStyle(document.body).fontFamily}`; g.fillText(e.name.toUpperCase(), 100, 171);
  return (ekiArt[id] = c.toDataURL());
}

// en la taquilla: la pista
async function ekiAsk() {
  const id = G.mapId, e = EKIS[id]; await say(L_EKI); await questAsk('Taquillero', ekiQ(e.clue));
  S.eki = S.eki || {}; if (S.eki[id] === undefined) { S.eki[id] = 0; S.xp += 3; } save(); sfx('sel'); toast(`🔖 ${e.clue[3]}`);
}
// en la mesita: el dato y el sello
async function ekiGet() {
  const id = G.mapId, e = EKIS[id], img = `<img class="ekis" src="${ekiStamp(id)}" alt="">`;
  if (ekiHas(id)) return showOverlay('card', `<div class="ctitle">駅スタンプ · ${e.name}</div>${img}<div class="mean">${e.fact[1]}</div><div class="hint">Z para continuar</div>`, ['a']);
  await say(L_STAND);
  const tries = await questAsk('Audioguía', ekiQ(e.fact));
  S.eki = S.eki || {}; S.eki[id] = 1; S.xp += tries ? 8 : 12; sfx('stamp'); save();
  const n = ekiCount();
  await showOverlay('card', `<div class="ctitle">¡Sello de estación!</div>${img}<div class="mean">Estación de ${e.name}</div><div class="small">Colección: ${n} de ${EKI_IDS.length}</div><div class="hint">Z para continuar</div>`, ['a']);
  if (n === EKI_IDS.length) { S.xp += 100; save(); await say([{ who: 'Sakura', es: '¡Has reunido <b>todos los sellos de estación</b>! La compañía de metro te nombra <b>jefe/a de estación honorario/a</b> (+100 XP).' }, { who: 'Sakura', es: 'Ya puedes ponerte su <b>uniforme</b>: Menú → tu nombre → Cambiar personaje.' }]); }
  checkRank();
}
async function showEki() {
  const cells = EKI_IDS.map(id => { const e = EKIS[id], st = (S.eki || {})[id]; return `<div>${st === 1 ? `<img class="ekis" src="${ekiStamp(id)}" alt="">` : '<div class="ekis no">？</div>'}<b>${e.name}</b>${st === 1 ? '' : `<div class="small">${st === 0 ? e.clue[3] : 'Pide la pista en la taquilla'}</div>`}</div>`; }).join('');
  await showOverlay('panel', `<h2>🔖 駅スタンプ · Sellos de estación</h2><div class="small">${ekiCount()} de ${EKI_IDS.length}. Pregunta en la taquilla de cada estación de metro, busca la mesita del sello por el barrio y responde. Son opcionales: no hacen falta para los exámenes. Si los reúnes todos, hay premio.</div><div class="stamps ekig">${cells}</div><button class="close">✖</button>`);
}

// ============================================================
//  PERSONAJE: aspectos para quien juega (S.look)
// ============================================================
Object.assign(LOOKS, {
  p_roja: { hs: 'pony', hair: '2a2026', fit: 'casual', a: 'b8404a', b: 'f0ece0', c: '3a4258', scarf: 'e8e0d0', pack: '4a5a78', f: 1 },
  p_verde: { hs: 'bob', hair: 'a0643a', fit: 'casual', a: '4f8a5c', b: 'f0ece0', c: '6a4a3a', skirt: 1, scarf: 'e0b84a', pack: '8a5a38', f: 1 },
  p_azul: { hs: 'spiky', hair: '2a2428', fit: 'casual', a: '3a86c0', b: 'f0f0f2', c: '34343f', open: 1, pack: 'c04a3a' },
  p_gorra: { hs: 'short', hair: '1e1a1c', skin: 'a8744e', fit: 'casual', a: 'd98a2c', b: 'f0ece0', c: '39506e', hat: 'cap', hatc: '2f4a78', pack: '4a4a52' },
  p_lila: { hs: 'long', hair: '1f1a20', skin: 'c08a62', fit: 'casual', a: '8a62b0', b: 'f0ece0', c: '3b3f58', scarf: 'e6c25a', pack: '5a4a78', f: 1 },
  p_rubia: { hs: 'long', hair: 'd8b060', fit: 'casual', a: 'e08aa0', b: 'f4efe8', c: '4a6288', skirt: 1, pack: '8a5a38', f: 1 },
  p_camara: { hs: 'short', hair: 'a8a4a8', fit: 'casual', a: '5a7a7c', b: 'e8e4d8', c: '5c5248', beard: 'c4c0c2', camera: 1, pack: '6a4a32' },
  p_sombrero: { hs: 'bun', hair: '5a3626', fit: 'casual', a: 'd9b23f', b: 'f0ece0', c: '44604c', hat: 'straw', hatc: 'd8bc80', pack: 'a04a3a', f: 1 },
  p_yukata: { hs: 'short', hair: '262027', fit: 'kimono', a: '34507e', b: 'd8d2c0' },
  p_kimono: { hs: 'bun', hair: '221c22', fit: 'kimono', a: 'c8587a', b: 'e8cc7a', pat: 1, f: 1 },
  p_jefe: { hs: 'short', hair: '3a2a2c', fit: 'casual', a: '2c3a5e', b: 'e0c060', c: '232c48', hat: 'officer', hatc: 'b8322c', belt: 1 },
});
const MY_LOOKS = [['player', 'Bufanda amarilla'], ['p_roja', 'Chaqueta roja'], ['p_verde', 'Jersey verde'], ['p_azul', 'Chaqueta azul'], ['p_gorra', 'Gorra'], ['p_lila', 'Chaqueta lila'], ['p_rubia', 'Jersey rosa'], ['p_camara', 'Barba y cámara'], ['p_sombrero', 'Sombrero de paja'], ['p_yukata', 'Yukata'], ['p_kimono', 'Kimono'], ['p_jefe', 'Uniforme de estación']];
const lookOpen = l => l !== 'p_jefe' || ekiCount() === EKI_IDS.length;
const myLook = () => (S && LOOKS[S.look] ? S.look : 'player');
function pickLook(cancel = true) {
  return new Promise(res => {
    const el = overlay('panel looks', `<h2>👕 Elige tu personaje</h2><div class="lookg">${MY_LOOKS.map(([l, n], i) => `<div data-l="${i}" class="${lookOpen(l) ? '' : 'no'}"><canvas width="64" height="64"></canvas><span>${lookOpen(l) ? n : '🔒 Todos los sellos de estación'}</span></div>`).join('')}</div>${cancel ? '<button class="close">✖</button>' : ''}`);
    const cells = [...el.querySelectorAll('[data-l]')]; const t0 = performance.now(); let i = Math.max(0, MY_LOOKS.findIndex(l => l[0] === myLook())), f = 0;
    const draw = (j, fr) => { const g = cells[j].querySelector('canvas').getContext('2d'), s = charSprite(MY_LOOKS[j][0], 'down', fr, 2); g.clearRect(0, 0, 64, 64); g.drawImage(s.c, 0, 0, 64, 64); if (!lookOpen(MY_LOOKS[j][0])) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#3a4058'; g.fillRect(0, 0, 64, 64); g.globalCompositeOperation = 'source-over'; } };
    const mark = () => { cells.forEach((c, j) => { c.classList.toggle('sel', j === i); draw(j, 0); }); cells[i].scrollIntoView({ block: 'nearest' }); };
    const T = setInterval(() => { if (!el.isConnected) return clearInterval(T); f = (f + 1) % 4; draw(i, [1, 0, 2, 0][f]); }, 200);
    const cols = () => getComputedStyle(el.querySelector('.lookg')).gridTemplateColumns.split(' ').length;
    const end = ok => { clearInterval(T); popModal(m); el.remove(); if (ok) { S.look = MY_LOOKS[i][0]; save(); } sfx('sel'); res(ok); };
    const m = { key(k) {
      const n = cells.length, c = cols(), d = { left: -1, right: 1, up: -c, down: c }[k];
      if (d) { const j = i + d; if (j >= 0 && j < n) { i = j; mark(); sfx('sel'); } }
      else if (k === 'a') { if (performance.now() - t0 < 450) return; if (lookOpen(MY_LOOKS[i][0])) end(true); else toast('🔒 Reúne todos los sellos de estación para conseguirlo.'); }
      else if ((k === 'b' || k === 'start') && cancel) end(false);
    } };
    el.addEventListener('click', e => { if (e.target.closest('.close')) return end(false); const c = e.target.closest('[data-l]'); if (!c) return; const j = +c.dataset.l; if (j === i) m.key('a'); else { i = j; mark(); sfx('sel'); } });
    mark(); pushModal(m);
  });
}
