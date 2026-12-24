'use strict';
// ============================================================
//  JAPÓN: resto de Tokio, grandes ciudades y pueblos famosos
//  Vocabulario, personajes, retos y misiones.
//  La planta de cada lugar está en planos.js; los viajes, en viajes.js
// ============================================================
const MAPS_JAPON = {}, REGIONS_JAPON = {}, STAMPS_JAPON = [];
// npc: [id, nombre, aspecto, japonés, español, dato, palabras]; las palabras se buscan por su escritura
function lugar(id, o) {
  const L = (who, jp, es, dato) => [{ who, jp, es }, ...(dato ? [dato] : [])];
  REGIONS_JAPON[id] = { name: o.name, jp: o.jp, pref: o.pref, order: o.order, ...(o.city ? { city: o.city } : {}) };
  STAMPS_JAPON.push({ id, kanji: o.sello[0], name: o.sello[1], place: o.sello[2], ...(o.eki ? { eki: true } : {}) });
  const m = MAPS_JAPON[id] = { region: id, water: o.water, yokai: o.yokai || [], exits: [], signs: { cartel: o.cartel }, doors: { metro: { train: true }, ryokan: { heal: true, place: o.posada, who: 'Okami' } }, npcs: [] };
  for (const [d, name, jp, es, dato, teach] of o.tiendas || []) m.doors[d] = { id: d, name, lines: L(name, jp, es, dato), teach: teach ? teach.split(' ') : [] };
  const r = o.maestro; m.doors.maestro = { name: r.name, look: r.look, needs: o.pide, battle: { flag: 'stamp_' + id, stamp: id, hp: r.hp, region: id }, lines: r.lines, win: r.win };
  m.npcs = o.gente.map(([nid, name, look, jp, es, dato, teach]) => ({ id: nid, name, look, lines: L(name, jp, es, dato), teach: teach ? teach.split(' ') : [] }));
}
// misión: encargo [jp, es, pregunta, opciones…], recado [a quién, pista, jp, es, pregunta, opciones…], vuelta [pista, jp, es]
function mision(id, map, giver, title, reward, a, b, c) {
  const Q = ([jp, es, q, ...o]) => ({ jp, es, q, o });
  QUESTS.push({ id, map, giver, title, reward, offer: Q(a), steps: [{ at: b[0], hint: b[1], ask: Q(b.slice(2)) }, { at: giver, hint: c[0], end: { jp: c[1], es: c[2] } }] });
}

const VOCAB_TEXT_JAPON = `
@tokio 3
指定席|していせき|asiento reservado|{指定席|していせき}を {二枚|にまい} お{願|ねが}いします。|Dos asientos reservados, por favor.
自由席|じゆうせき|asiento sin reserva|{自由席|じゆうせき}は {一号車|いちごうしゃ}から {三号車|さんごうしゃ}までです。|Los asientos sin reserva están en los coches 1 a 3.
駅弁|えきべん|bento de estación|{新幹線|しんかんせん}の {中|なか}で {駅弁|えきべん}を {食|た}べた。|Me comí un bento de estación en el Shinkansen.
@tokio 4
堀|ほり|foso|{城|しろ}の {周|まわ}りに {堀|ほり}が ある。|Alrededor del castillo hay un foso.
@harajuku 1
@harajuku 2
クレープ||crep|{原宿|はらじゅく}で クレープを {食|た}べました。|Comí un crep en Harajuku.
化粧|けしょう|maquillaje|{姉|あね}は {化粧|けしょう}を しています。|Mi hermana mayor se está maquillando.
@harajuku 3
願い事|ねがいごと|deseo, petición|{絵馬|えま}に {願|ねが}い{事|ごと}を {書|か}いた。|Escribí mi deseo en una tablilla ema.
お辞儀|おじぎ|reverencia (saludo)|{鳥居|とりい}の {前|まえ}で お{辞儀|じぎ}を する。|Se hace una reverencia delante del torii.
@harajuku 5
奇抜|きばつ|original, extravagante|{奇抜|きばつ}な デザインの {服|ふく}だ。|Es ropa de diseño extravagante.
@shiba 1
タワー||torre|あの {赤|あか}い タワーは {何|なん}ですか。|¿Qué es aquella torre roja?
@shiba 2
高さ|たかさ|altura|タワーの {高|たか}さは {三百三十三|さんびゃくさんじゅうさん}メートルです。|La torre mide 333 metros de altura.
見える|みえる|verse, ser visible|ここから {海|うみ}が {見|み}えます。|Desde aquí se ve el mar.
@shiba 3
展望台|てんぼうだい|mirador|{展望台|てんぼうだい}から {町|まち}を {見|み}る。|Miro la ciudad desde el mirador.
地蔵|じぞう|Jizō (protector de los niños)|{赤|あか}い {帽子|ぼうし}の {地蔵|じぞう}が {並|なら}んでいる。|Hay una hilera de estatuas de Jizō con gorritos rojos.
@shiba 4
大使館|たいしかん|embajada|{大使館|たいしかん}で ビザを {申|もう}し{込|こ}んだ。|Solicité el visado en la embajada.
電波|でんぱ|onda de radio, cobertura|{山|やま}の {中|なか}は {電波|でんぱ}が {弱|よわ}い。|En la montaña hay poca cobertura.
@shiba 5
そびえる||alzarse imponente|{町|まち}の {真|ま}ん{中|なか}に タワーが そびえている。|La torre se alza en pleno centro de la ciudad.
@odaiba 3
放送|ほうそう|emisión, retransmisión|{試合|しあい}は {八時|はちじ}から {放送|ほうそう}される。|El partido se emite a partir de las ocho.
@odaiba 4
埋め立てる|うめたてる|ganar terreno al mar|{海|うみ}を {埋|う}め{立|た}てて {町|まち}を {作|つく}った。|Construyeron la ciudad ganando terreno al mar.
@odaiba 5
実物大|じつぶつだい|tamaño real|{実物大|じつぶつだい}の ロボットが {立|た}っている。|Hay un robot de tamaño real.
@gotokuji 3
招く|まねく|invitar, llamar con la mano|{猫|ねこ}が {手|て}で {客|きゃく}を {招|まね}いている。|El gato llama a los clientes con la pata.
福|ふく|buena suerte, dicha|{笑|わら}う {門|かど}には {福|ふく}が {来|く}る。|La fortuna entra en la casa donde se ríe.
@gotokuji 5
ご利益|ごりやく|favor divino|この {寺|てら}は {商売繁盛|しょうばいはんじょう}の ご{利益|りやく}が ある。|Se dice que este templo favorece los negocios.
@todoroki 3
散歩道|さんぽみち|paseo, sendero|{川|かわ}に {沿|そ}って {散歩道|さんぽみち}が {続|つづ}く。|Un sendero sigue el curso del río.
@todoroki 4
せせらぎ||murmullo de un arroyo|せせらぎを {聞|き}きながら {休|やす}む。|Descanso escuchando el murmullo del arroyo.
@todoroki 5
木漏れ日|こもれび|luz que se filtra entre los árboles|{木漏|こも}れ{日|び}が {美|うつく}しい。|Qué bella es la luz entre los árboles.
うっそう||frondoso, espeso|うっそうと した {森|もり}が {続|つづ}いている。|El bosque frondoso no se acaba.
@kichijoji 2
漕ぐ|こぐ|remar, pedalear|{二人|ふたり}で ボートを {漕|こ}ぎました。|Remamos los dos en la barca.
パン屋|パンや|panadería|{駅前|えきまえ}の パン{屋|や}は {七時|しちじ}に {開|あ}きます。|La panadería de la estación abre a las siete.
@kichijoji 3
路地|ろじ|callejón|{路地|ろじ}に {小|ちい}さな {店|みせ}が {並|なら}んでいる。|En el callejón se alinean tiendas pequeñas.
住宅街|じゅうたくがい|barrio residencial|{静|しず}かな {住宅街|じゅうたくがい}に {住|す}んでいる。|Vivo en un barrio residencial tranquilo.
@kichijoji 4
雑貨|ざっか|artículos variados, menaje|かわいい {雑貨|ざっか}の {店|みせ}を {見|み}つけた。|He encontrado una tienda de objetos monísimos.
@kichijoji 5
憩い|いこい|descanso, reposo|{公園|こうえん}は {市民|しみん}の {憩|いこ}いの {場|ば}だ。|El parque es el lugar de descanso de los vecinos.
@nikko 4
並木|なみき|hilera de árboles|{杉|すぎ}の {並木|なみき}が {続|つづ}いている。|La hilera de cedros continúa.
杉|すぎ|cedro japonés|{三百年|さんびゃくねん} {前|まえ}の {杉|すぎ}が ある。|Hay cedros de hace trescientos años.
@nikko 5
豪華絢爛|ごうかけんらん|de un lujo deslumbrante|{豪華絢爛|ごうかけんらん}な {門|もん}に {目|め}を {奪|うば}われた。|Me cautivó aquella puerta de lujo deslumbrante.
霊廟|れいびょう|mausoleo|ここは {将軍|しょうぐん}の {霊廟|れいびょう}です。|Este es el mausoleo del shōgun.
@kamakura 3
大仏|だいぶつ|gran estatua de Buda|{鎌倉|かまくら}の {大仏|だいぶつ}は {外|そと}に ある。|El gran Buda de Kamakura está al aire libre.
紫陽花|あじさい|hortensia|{六月|ろくがつ}に {紫陽花|あじさい}が {咲|さ}く。|Las hortensias florecen en junio.
@kamakura 4
座禅|ざぜん|meditación zen sentada|{寺|てら}で {座禅|ざぜん}を {体験|たいけん}した。|Probé la meditación zen en un templo.
@nagoya 3
うなぎ||anguila|{夏|なつ}に うなぎを {食|た}べると {元気|げんき}に なる。|Comer anguila en verano da energía.
@nagoya 4
天守閣|てんしゅかく|torre principal de un castillo|{天守閣|てんしゅかく}は {戦争|せんそう}の あと {再建|さいけん}された。|La torre del castillo se reconstruyó tras la guerra.
@nagoya 5
城下町|じょうかまち|ciudad crecida en torno a un castillo|{城下町|じょうかまち}と して {栄|さか}えた。|Prosperó como ciudad del castillo.
@sendai 3
七夕|たなばた|Tanabata (fiesta de las estrellas)|{七夕|たなばた}に {願|ねが}いを {書|か}く。|En Tanabata se escriben los deseos.
短冊|たんざく|tira de papel para deseos|{短冊|たんざく}に {夢|ゆめ}を {書|か}いた。|Escribí mi sueño en una tira de papel.
牛たん|ぎゅうたん|lengua de ternera|{仙台|せんだい}と いえば {牛|ぎゅう}たんだ。|Hablar de Sendai es hablar de la lengua de ternera.
大名|だいみょう|señor feudal|{伊達政宗|だてまさむね}は {有名|ゆうめい}な {大名|だいみょう}です。|Date Masamune es un señor feudal famoso.
@sendai 4
兜|かぶと|casco de samurái|{月|つき}の {形|かたち}の {兜|かぶと}が {有名|ゆうめい}だ。|Es famoso su casco con forma de luna.
@kanazawa 3
金箔|きんぱく|pan de oro|{金箔|きんぱく}の アイスを {食|た}べた。|Me comí un helado con pan de oro.
蟹|かに|cangrejo|{冬|ふゆ}の {蟹|かに}は {高|たか}いが おいしい。|El cangrejo de invierno es caro, pero está rico.
@kanazawa 4
芸者|げいしゃ|geisha|{茶屋|ちゃや}で {芸者|げいしゃ}が {踊|おど}る。|Las geishas bailan en la casa de té.
灯籠|とうろう|farol de piedra|{池|いけ}の そばに {灯籠|とうろう}が ある。|Junto al estanque hay un farol de piedra.
@kanazawa 5
雪吊り|ゆきつり|cuerdas que protegen los árboles de la nieve|{雪吊|ゆきつ}りは {冬|ふゆ}の {風物詩|ふうぶつし}だ。|Las cuerdas de los pinos son la estampa del invierno.
@arashiyama 3
豆腐|とうふ|tofu|{京都|きょうと}の {豆腐|とうふ}は {柔|やわ}らかい。|El tofu de Kioto es suave.
人力車|じんりきしゃ|rickshaw|{人力車|じんりきしゃ}で {町|まち}を {回|まわ}った。|Recorrí la ciudad en rickshaw.
@arashiyama 4
渓流|けいりゅう|torrente de montaña|{渓流|けいりゅう}を {舟|ふね}で {下|くだ}る。|Bajamos el torrente en barca.
@kinkaku 1
金|きん|oro|この {建物|たてもの}は {金|きん}の {色|いろ}です。|Este edificio es de color oro.
@kinkaku 3
抹茶|まっちゃ|té matcha|{抹茶|まっちゃ}は {少|すこ}し {苦|にが}い。|El matcha es un poco amargo.
@kinkaku 4
枯山水|かれさんすい|jardín seco de piedra y grava|{枯山水|かれさんすい}は {水|みず}を {使|つか}わない {庭|にわ}だ。|El jardín seco es un jardín sin agua.
悟り|さとり|iluminación (budismo)|{修行|しゅぎょう}を して {悟|さと}りを {開|ひら}く。|Alcanza la iluminación con la práctica ascética.
@kinkaku 5
侘寂|わびさび|belleza de lo sencillo y lo imperfecto|{侘寂|わびさび}は {日本|にほん}の {美意識|びいしき}だ。|El wabi-sabi es un sentido estético japonés.
@nara 4
使者|ししゃ|mensajero|{鹿|しか}は {神|かみ}の {使者|ししゃ}と されている。|Los ciervos se consideran mensajeros de los dioses.
@nara 5
創建|そうけん|fundación (de un templo)|{創建|そうけん}は {八世紀|はっせいき}に さかのぼる。|Su fundación se remonta al siglo VIII.
@osakajo 2
梅|うめ|ciruelo japonés|{二月|にがつ}に {梅|うめ}の {花|はな}が {咲|さ}きます。|En febrero florecen los ciruelos.
@osakajo 3
石垣|いしがき|muro de sillares|{城|しろ}の {石垣|いしがき}は とても {高|たか}い。|El muro del castillo es altísimo.
戦国時代|せんごくじだい|período Sengoku (guerras civiles)|{戦国時代|せんごくじだい}に {多|おお}くの {城|しろ}が {建|た}てられた。|En el período Sengoku se construyeron muchos castillos.
@osakajo 4
統一|とういつ|unificación|{秀吉|ひでよし}は {天下|てんか}を {統一|とういつ}した。|Hideyoshi unificó el país.
攻める|せめる|atacar, asaltar|{敵|てき}が {城|しろ}を {攻|せ}めた。|El enemigo asaltó el castillo.
@osakajo 5
落城|らくじょう|caída de un castillo|{落城|らくじょう}の {物語|ものがたり}が {語|かた}り{継|つ}がれている。|Aún se cuenta la historia de la caída del castillo.
@fukuoka 3
豚骨|とんこつ|hueso de cerdo (caldo)|{博多|はかた}ラーメンは {豚骨|とんこつ}スープだ。|El ramen de Hakata lleva caldo de hueso de cerdo.
明太子|めんたいこ|huevas de abadejo picantes|{明太子|めんたいこ}は ご{飯|はん}に {合|あ}う。|Las huevas picantes van bien con el arroz.
@fukuoka 4
学問|がくもん|estudio, saber|{学問|がくもん}の {神様|かみさま}に お{参|まい}りする。|Voy a rezar al dios del saber.
替え玉|かえだま|ración extra de fideos|{替|か}え{玉|だま}を {注文|ちゅうもん}した。|Pedí más fideos.
@fukuoka 5
玄関口|げんかんぐち|puerta de entrada (de una región)|{福岡|ふくおか}は アジアの {玄関口|げんかんぐち}だ。|Fukuoka es la puerta de entrada a Asia.
@takayama 3
酒蔵|さかぐら|bodega de sake|{古|ふる}い {酒蔵|さかぐら}が {残|のこ}っている。|Se conservan antiguas bodegas de sake.
大工|だいく|carpintero|{飛騨|ひだ}の {大工|だいく}は {腕|うで}が いい。|Los carpinteros de Hida son muy buenos.
@takayama 4
漬物|つけもの|encurtidos|{漬物|つけもの}と ご{飯|はん}だけで {十分|じゅうぶん}だ。|Me basta con encurtidos y arroz.
盆地|ぼんち|valle rodeado de montañas|{盆地|ぼんち}の {冬|ふゆ}は とても {寒|さむ}い。|El invierno en el valle es muy frío.
@takayama 5
匠|たくみ|maestro artesano|{匠|たくみ}の {技|わざ}が {受|う}け{継|つ}がれている。|La técnica de los maestros pasa de generación en generación.
@shirakawa 3
囲炉裏|いろり|hogar en el suelo de la casa|{囲炉裏|いろり}で {魚|さかな}を {焼|や}く。|Asamos pescado en el hogar.
@shirakawa 4
豪雪|ごうせつ|nevada muy fuerte|{豪雪|ごうせつ}で {道|みち}が {通|とお}れない。|Con la nevada no se puede pasar por la carretera.
助け合う|たすけあう|ayudarse mutuamente|{村|むら}の {人|ひと}が {助|たす}け{合|あ}って {屋根|やね}を {直|なお}す。|La gente de la aldea se ayuda para reparar los tejados.
@shirakawa 5
茅葺き|かやぶき|tejado de paja|{茅葺|かやぶ}きの {屋根|やね}は {三十年|さんじゅうねん} もつ。|Un tejado de paja dura treinta años.
集落|しゅうらく|poblado, aldea|{山間|やまあい}に {集落|しゅうらく}が {点在|てんざい}する。|Hay aldeas dispersas entre las montañas.
@sapporo 2
時計台|とけいだい|torre del reloj|{時計台|とけいだい}の {前|まえ}で {写真|しゃしん}を {撮|と}りました。|Me hice una foto delante de la torre del reloj.
@sapporo 3
雪祭り|ゆきまつり|festival de la nieve|{雪祭|ゆきまつ}りは {二月|にがつ}に {行|おこな}われる。|El festival de la nieve se celebra en febrero.
牧場|ぼくじょう|granja de pastos|{牧場|ぼくじょう}で {牛乳|ぎゅうにゅう}を {飲|の}んだ。|Bebí leche en la granja.
@sapporo 4
氷点下|ひょうてんか|bajo cero|{今朝|けさ}は {氷点下|ひょうてんか} {十度|じゅうど}だった。|Esta mañana estábamos a diez bajo cero.
@sapporo 5
先住民族|せんじゅうみんぞく|pueblo indígena|アイヌは {北海道|ほっかいどう}の {先住民族|せんじゅうみんぞく}です。|Los ainu son el pueblo indígena de Hokkaidō.
一面|いちめん|toda la superficie|{朝|あさ} {起|お}きると、{一面|いちめん}の {銀世界|ぎんせかい}だった。|Al levantarme, todo era un paisaje nevado.
@naha 3
珊瑚|さんご|coral|{海|うみ}の {中|なか}に きれいな {珊瑚|さんご}が ある。|En el mar hay corales preciosos.
@naha 4
王国|おうこく|reino|ここは {昔|むかし}、{王国|おうこく}の {首都|しゅと}だった。|Esto fue antaño la capital de un reino.
魔除け|まよけ|amuleto contra el mal|シーサーは {家|いえ}の {魔除|まよ}けです。|Los shīsā protegen la casa del mal.
@naha 5
琉球|りゅうきゅう|Ryūkyū (antiguo reino de Okinawa)|{琉球|りゅうきゅう}は {貿易|ぼうえき}で {栄|さか}えた。|Ryūkyū prosperó gracias al comercio.
長寿|ちょうじゅ|longevidad|{沖縄|おきなわ}は {長寿|ちょうじゅ}の {島|しま}と して {知|し}られる。|Okinawa es conocida como la isla de la longevidad.
`;
// palabras que ya estaban en el diccionario y se aprenden aquí
const JAPON_WORDS = {
  tokio: '切手 地図 デパート 皇居 老舗',
  harajuku: 'シャツ 派手 厳か',
  odaiba: '船 景色 砂 番組 潮風',
  gotokuji: '白い お土産 奉納 由来',
  todoroki: '涼しい 森 葉 滝 渓谷',
  kichijoji: '鳥',
  nikko: '眠る 彫刻 将軍 世界遺産',
  kamakura: '海 波 武士 海岸 幕府',
  nagoya: '朝ご飯 城 工場 味噌 自動車',
  sendai: '飾る 復興 津波',
  kanazawa: '庭園 工芸 趣',
  arashiyama: '橋 竹 竹林 風情',
  kinkaku: '石 輝く 映る',
  nara: '大きい 鹿 噛む 都 仏像 木造',
  osakajo: '登る',
  fukuoka: '夜 屋台 港 合格',
  takayama: '朝 市場 町並み',
  shirakawa: '冬 屋根 積もる 村',
  sapporo: '雪 寒い 滑る 開拓',
  naha: '暑い 島 踊る 方言',
};

// ============================================================ TOKIO
lugar('tokio', { name: 'Tokio · Marunouchi y Ginza', jp: '{東京駅|とうきょうえき}', pref: 'Tokio', order: .5, city: 'asakusa', eki: true, sello: ['東京', 'Estación de Tokio', 'Marunouchi, Tokio'], posada: 'el hotel de la estación', yokai: ['chochin', 'kitsune'],
  water: 'El foso del 皇居 (Palacio Imperial), donde estuvo el castillo de Edo.', cartel: ['{丸の内|まるのうち} (Marunouchi)', '← Palacio Imperial 皇居  ·  → Estación de Tokio 東京駅: Shinkansen 新幹線  ·  ↓ Ginza 銀座 y Parque Hibiya', '↑ 秋葉原 (Akihabara), a pie  ·  ↓ 芝公園 (Shiba), a pie'],
  pide: ['kippu', 'ginza'], maestro: { name: 'Jefa de estación Hayakawa', look: 'suitf', hp: 8, lines: ['Soy Hayakawa, responsable de la estación de Tokio. Desde aquí salen trenes hacia todo Japón.', 'El Shinkansen llega con una puntualidad de segundos. ¡Veamos la tuya con las palabras!'], win: ['¡Salida puntual! Aquí tienes el sello de la estación de 東京.', 'Ya puedes tomar el 新幹線 a Nagoya, Sendai o Kanazawa, o el tren a Kamakura.'] },
  tiendas: [['reloj', 'Relojera', 'この {時計|とけい}は {百年|ひゃくねん} {前|まえ}の {時計|とけい}です。', 'Este reloj tiene cien años.', 'El edificio del reloj es el símbolo de 銀座 (Ginza): sobrevivió a la guerra.', '老舗 デパート']],
  gente: [['trenes', 'Ryō', 'kid', '{新幹線|しんかんせん}は とても {速|はや}いです！', '¡El Shinkansen es rapidísimo!', 'Los más rápidos alcanzan los 320 km/h.', '指定席 自由席'], ['limpieza', 'Limpiadora del Shinkansen', 'chefgirl', '{七分|ななふん}で {車内|しゃない}を {掃除|そうじ}します。', 'Limpiamos el tren en siete minutos.', 'Al terminar, el equipo saluda al andén con una reverencia. ¡Es famoso en todo el mundo!', '駅弁'], ['guardiaimp', 'Guardia del palacio', 'guard', 'ここは {皇居|こうきょ}の {入口|いりぐち}です。', 'Esta es la entrada del Palacio Imperial.', 'Dentro viven el emperador y su familia. Solo se abre al público en días señalados.', '皇居 堀'], ['postal', 'Turista de Kioto', 'lady', 'この {地図|ちず}は {分|わ}かりにくいですね。', 'Este mapa no hay quien lo entienda.', '', '地図 切手'], ['cartero', 'Cartera', 'tourist', '{東京|とうきょう}の {住所|じゅうしょ}は {難|むずか}しいです。', 'Las direcciones de Tokio son difíciles.', 'En Japón las calles casi nunca tienen nombre: se numeran las manzanas.', '']] });
mision('kippu', 'tokio', 'trenes', 'El billete perdido', 'Maqueta del Shinkansen', ['{切符|きっぷ}を なくしました。{青|あお}い {財布|さいふ}の {中|なか}に ありました。', 'He perdido el billete. Estaba dentro de una cartera azul.', '¿Dónde estaba el billete?', 'En una cartera azul', 'En una mochila azul', 'En una cartera roja', 'En un bolsillo'], ['limpieza', 'Pregunta al equipo de limpieza, delante de la estación.', '{青|あお}い {財布|さいふ}ですか？ {窓|まど}の {近|ちか}くの {席|せき}に ありましたよ。', '¿Una cartera azul? Estaba en un asiento junto a la ventana.', '¿Dónde la han encontrado?', 'En un asiento junto a la ventana', 'Debajo de la puerta', 'En el andén', 'En un asiento del pasillo'], ['Devuélvele la cartera a Ryō.', 'あった！ これで {電車|でんしゃ}に {乗|の}れます。ありがとう！', '¡Ahí está! Ya puedo subir al tren. ¡Gracias!']);
mision('ginza', 'tokio', 'postal', 'Un regalo de Ginza', 'Pañuelo de Ginza', ['{母|はは}の {誕生日|たんじょうび}に {小|ちい}さい {時計|とけい}を {買|か}いたいです。{一万円|いちまんえん}までです。', 'Quiero comprar un reloj pequeño para el cumpleaños de mi madre. Como mucho, diez mil yenes.', '¿Qué busca?', 'Un reloj pequeño de hasta 10.000 yenes', 'Un reloj grande de 10.000 yenes', 'Un reloj pequeño de más de 10.000 yenes', 'Un pastel de cumpleaños'], ['reloj', 'Pregunta en el edificio del reloj, en Ginza.', 'この {小|ちい}さい {時計|とけい}は {八千円|はっせんえん}です。', 'Este reloj pequeño cuesta ocho mil yenes.', '¿Cuánto cuesta? ¿Le llega el dinero?', '8.000 yenes: sí le llega', '80.000 yenes: no le llega', '18.000 yenes: no le llega', '800 yenes: sí le llega'], ['Cuéntaselo a la turista.', 'ちょうど いいですね！ {母|はは}も {喜|よろこ}びます。', '¡Es perfecto! A mi madre le va a encantar.']);

lugar('harajuku', { name: 'Tokio · Harajuku', jp: '{原宿|はらじゅく}', pref: 'Tokio', order: .65, city: 'asakusa', sello: ['明治神宮', 'Meiji Jingū', 'Harajuku, Tokio'], posada: 'el hostal de Harajuku', yokai: ['kodama', 'kitsune', 'tanuki'],
  water: 'Un arroyo del bosque del santuario.', cartel: ['{原宿|はらじゅく} (Harajuku)', '← Bosque y santuario 明治神宮 (Meiji Jingū)  ·  ↗ 竹下通り (Takeshita-dōri), la calle de la moda joven', '↑ 新宿 (Shinjuku), a pie  ·  ↓ 渋谷 (Shibuya), a pie'],
  pide: ['crepe'], maestro: { name: 'Sacerdotisa Mizuki', look: 'miko', hp: 8, lines: ['Bienvenido/a a 明治神宮. Los cien mil árboles de este bosque los plantó la gente a mano.', 'Un bosque crece despacio, árbol a árbol. Una lengua, palabra a palabra. Muéstrame tu bosque.'], win: ['Tu bosque crece sano. Recibe el sello de 明治神宮.'] },
  tiendas: [['ropa', 'Diseñadora', '{派手|はで}な {服|ふく}が {大好|だいす}きです！', '¡Me encanta la ropa llamativa!', 'En Harajuku nacieron muchas modas juveniles que dieron la vuelta al mundo.', '派手 奇抜 シャツ']],
  gente: [['nana', 'Nana', 'teen', 'クレープを {食|た}べながら {歩|ある}きます。', 'Voy paseando mientras como un crep.', '', 'クレープ'], ['crepero', 'Vendedor de creps', 'chef', 'いちごと バナナ、どちらが いいですか？', '¿Cuál prefiere: fresa o plátano?', '', 'アイス'], ['novia', 'Novia', 'maiko', '{今日|きょう}は {結婚式|けっこんしき}です。', 'Hoy es mi boda.', 'Los fines de semana se ven cortejos nupciales tradicionales en el santuario.', '厳か'], ['devoto', 'Visitante', 'suit', '{鳥居|とりい}の {前|まえ}で {一度|いちど} お{辞儀|じぎ}を します。', 'Delante del torii se hace una reverencia.', 'Al rezar en un santuario: dos reverencias, dos palmadas y una reverencia más.', 'お辞儀 願い事'], ['maquilla', 'Maquilladora', 'girl', 'かわいい！ {写真|しゃしん}を {撮|と}っても いいですか？', '¡Qué mono! ¿Puedo hacer una foto?', '', '化粧']] });
mision('crepe', 'harajuku', 'nana', 'Un crep a medida', 'Pegatina de Harajuku', ['クレープが {食|た}べたいです。いちごは {好|す}きですが、チョコレートは {好|す}きじゃないです。', 'Quiero un crep. Me gusta la fresa, pero no el chocolate.', '¿Qué crep le pides?', 'De fresa, sin chocolate', 'De fresa y chocolate', 'De chocolate, sin fresa', 'De plátano y chocolate'], ['crepero', 'El puesto de creps está en la calle Takeshita.', 'いちごクレープですね。{五百円|ごひゃくえん}です。{三分|さんぷん} {待|ま}って ください。', 'Un crep de fresa. Son 500 yenes. Espere tres minutos.', '¿Cuánto cuesta y cuánto esperas?', '500 yenes y 3 minutos', '300 yenes y 5 minutos', '500 yenes y 30 minutos', '5.000 yenes y 3 minutos'], ['Llévale el crep a Nana.', 'おいしい！ {一緒|いっしょ}に {食|た}べましょう！', '¡Qué rico! ¡Comámoslo juntos!']);

lugar('shiba', { name: 'Tokio · Torre de Tokio', jp: '{芝公園|しばこうえん}', pref: 'Tokio', order: .55, city: 'asakusa', sello: ['増上寺', 'Zōjō-ji', 'Shiba, Tokio'], posada: 'la posada de Shiba', yokai: ['chochin', 'karakasa'],
  water: 'Un estanque del parque 芝公園.', cartel: ['{芝公園|しばこうえん} (Parque de Shiba)', '↖ Templo 増上寺 (Zōjō-ji)  ·  ↗ Torre de Tokio 東京タワー  ·  ↙ Roppongi 六本木', '↑ 東京駅 (Tokio), ← 渋谷 (Shibuya) y → お台場 (Odaiba), a pie'],
  pide: ['foto333'], maestro: { name: 'Monje Kaien', look: 'monk', hp: 8, lines: ['Soy Kaien, del templo 増上寺, el de la familia Tokugawa.', 'Mira: un templo de cuatro siglos y, detrás, la torre roja. Aquí conviven lo viejo y lo nuevo… como en el japonés.'], win: ['Has unido lo viejo y lo nuevo. Este es el sello de Zōjō-ji.', 'Cruza el puente hacia el este y llegarás a お台場 (Odaiba), en la bahía.'] },
  tiendas: [['torre', 'Ascensorista', '{展望台|てんぼうだい}は {百五十|ひゃくごじゅう}メートルに あります。', 'El mirador está a 150 metros.', 'La torre se levantó en 1958 para emitir televisión. Es 9 metros más alta que la Torre Eiffel.', '高さ 展望台 電波']],
  gente: [['fotoshiba', 'Fotógrafa', 'tourist', 'タワーと お{寺|てら}が {一緒|いっしょ}に {見|み}えます。', 'Se ven juntos la torre y el templo.', '', 'タワー 見える'], ['jizomama', 'Madre joven', 'mama', '{地蔵|じぞう}さんは {子供|こども}を {守|まも}ります。', 'Jizō protege a los niños.', 'Los molinillos de viento de colores son ofrendas de las familias.', '地蔵'], ['diplo', 'Diplomático', 'suit', '{六本木|ろっぽんぎ}に {大使館|たいしかん}が たくさん あります。', 'En Roppongi hay muchas embajadas.', '', '大使館 そびえる'], ['corredor', 'Corredor', 'ken', '{毎朝|まいあさ} {五|ご}キロ {走|はし}ります。', 'Corro cinco kilómetros cada mañana.', '', '']] });
mision('foto333', 'shiba', 'fotoshiba', 'La torre en números', 'Foto nocturna de la torre', ['タワーの {高|たか}さを {知|し}りたいです。{中|なか}の {人|ひと}に {聞|き}いて くれませんか？', 'Me gustaría saber cuánto mide la torre. ¿Le preguntas a alguien de dentro?', '¿Qué quiere saber?', 'La altura de la torre', 'El precio de la torre', 'La edad de la torre', 'El horario de la torre'], ['torre', 'Entra en la Torre de Tokio.', '{三百三十三|さんびゃくさんじゅうさん}メートルです。{夜|よる}は {九時|くじ}まで {開|あ}いています。', 'Mide 333 metros. Por la noche está abierta hasta las nueve.', '¿Cuánto mide y hasta cuándo abre?', '333 metros, hasta las 9', '303 metros, hasta las 9', '333 metros, hasta las 7', '330 metros, hasta las 10'], ['Vuelve con la fotógrafa.', '{三|さん}が {三|みっ}つ！ {覚|おぼ}えやすいですね。ありがとう！', '¡Tres treses! Fácil de recordar. ¡Gracias!']);

lugar('odaiba', { name: 'Tokio · Odaiba', jp: 'お{台場|だいば}', pref: 'Tokio', order: .57, city: 'asakusa', sello: ['台場', 'Odaiba', 'Bahía de Tokio'], posada: 'el hotel de la bahía', yokai: ['umibozu', 'kappa'],
  water: 'La bahía de Tokio 東京湾. De noche se llena de barcos iluminados.', cartel: ['お{台場|だいば} (Odaiba)', '← Puente Rainbow Bridge レインボーブリッジ hacia 芝公園, a pie  ·  Playa y estatua de la Libertad', 'Isla artificial: aquí hubo baterías de cañones 台場 para defender Edo.'],
  pide: ['barco'], maestro: { name: 'Presentadora Rin', look: 'lady', hp: 8, lines: ['¡En directo desde Odaiba! Soy Rin y esto es «¿Cuánto japonés sabes?».', '¡Tres, dos, uno… estamos en el aire!'], win: ['¡Récord de audiencia! El sello de お台場 es para ti.'] },
  tiendas: [['tele', 'Regidor', 'この {番組|ばんぐみ}は {七時|しちじ}に {始|はじ}まります。', 'Este programa empieza a las siete.', '', '番組 放送']],
  gente: [['roboto', 'Ingeniero de robots', 'labcoat', 'この ロボットは {二十|にじゅう}メートル あります。', 'Este robot mide veinte metros.', '', '実物大'], ['surfista', 'Bañista', 'girl', '{潮風|しおかぜ}が {気持|きも}ちいいですね。', 'Qué bien sienta la brisa del mar, ¿verdad?', '', '砂 潮風'], ['capitan', 'Capitán', 'fisher', '{船|ふね}は {浅草|あさくさ}まで {行|い}きます。', 'El barco va hasta Asakusa.', 'Los barcos remontan el río Sumida desde la bahía hasta Asakusa.', '船'], ['paseobahia', 'Paseante de la bahía', 'oldman', '{昔|むかし}、ここは {海|うみ}でした。', 'Antes, todo esto era mar.', '', '埋め立てる 景色']] });
mision('barco', 'odaiba', 'surfista', 'El último barco', 'Concha de la bahía', ['{浅草|あさくさ}へ {船|ふね}で {帰|かえ}りたいです。{最後|さいご}の {船|ふね}は {何時|なんじ}ですか？', 'Quiero volver a Asakusa en barco. ¿A qué hora sale el último?', '¿Qué necesita saber?', 'La hora del último barco', 'El precio del barco', 'La hora del primer barco', 'Dónde se compra el billete'], ['capitan', 'El capitán está en el embarcadero.', '{最後|さいご}の {船|ふね}は {五時|ごじ} {半|はん}です。{十分|じゅっぷん} {前|まえ}に {来|き}て ください。', 'El último barco es a las cinco y media. Venga diez minutos antes.', '¿A qué hora hay que estar allí?', 'A las 5:20', 'A las 5:30', 'A las 5:40', 'A las 4:30'], ['Avísala en la playa.', 'まだ {時間|じかん}が ありますね。よかった！', 'Todavía hay tiempo. ¡Menos mal!']);

lugar('gotokuji', { name: 'Tokio · Gōtokuji', jp: '{豪徳寺|ごうとくじ}', pref: 'Setagaya, Tokio', order: .82, city: 'asakusa', sello: ['豪徳寺', 'Gōtoku-ji', 'Setagaya, Tokio'], posada: 'la posada del gato', yokai: ['kitsune', 'tanuki'],
  water: 'Un pequeño canal de Setagaya.', cartel: ['{豪徳寺|ごうとくじ} (Gōtokuji)', '← Templo de los gatos 招き猫 (maneki-neko)  ·  ↓ Tranvía 世田谷線', '→ 渋谷 (Shibuya), a pie  ·  ↓ 等々力 (Todoroki), a pie'],
  pide: ['gato'], maestro: { name: 'Monja Myōshun', look: 'oldlady', hp: 8, lines: ['Hace cuatro siglos, un gato hizo señas con la pata a un señor feudal que pasaba por aquí. Al acercarse, un rayo cayó justo donde había estado.', 'Desde entonces el gato 招き猫 trae suerte. Pero a los exámenes hay que ayudarla un poco…'], win: ['Suerte y esfuerzo, las dos patas del gato. Toma el sello de 豪徳寺.'] },
  tiendas: [['gatitos', 'Vendedora de gatos', '{小|ちい}さい {招|まね}き{猫|ねこ}は {五百円|ごひゃくえん}です。', 'El maneki-neko pequeño cuesta 500 yenes.', 'Aquí los gatos levantan la pata derecha y no llevan moneda: el gato da la oportunidad, el resto depende de ti.', 'お土産 招く']],
  gente: [['aya', 'Aya', 'kidgirl', '{白|しろ}い {猫|ねこ}が いっぱい！', '¡Está lleno de gatos blancos!', '', '白い'], ['tendero', 'Tendero', 'chef', '{笑|わら}う {門|かど}には {福|ふく}{来|き}たる！', '¡La fortuna llega a la casa donde se ríe!', '', '福 ご利益'], ['tranviaria', 'Conductora del tranvía', 'guard', 'この {電車|でんしゃ}は {二両|にりょう}だけです。', 'Este tren tiene solo dos coches.', 'Uno de los tranvías lleva cara de gato y las agarraderas con forma de patas.', ''], ['historiador', 'Historiador', 'oldman', 'この {寺|てら}の {由来|ゆらい}を {話|はな}しましょう。', 'Te contaré el origen de este templo.', '', '由来 奉納']] });
mision('gato', 'gotokuji', 'aya', 'El gato de la suerte', 'Maneki-neko', ['おばあさんに {猫|ねこ}の {人形|にんぎょう}を あげたいです。{一番|いちばん} {小|ちい}さい {猫|ねこ}は いくらですか？', 'Quiero regalarle un gato a mi abuela. ¿Cuánto cuesta el más pequeño?', '¿Qué quiere saber?', 'El precio del gato más pequeño', 'El precio del gato más grande', 'La edad de su abuela', 'Dónde vive el gato'], ['gatitos', 'La tienda está junto al templo.', '{一番|いちばん} {小|ちい}さいのは {三百円|さんびゃくえん}ですが、{今日|きょう}は {売|う}り{切|き}れです。{明日|あした} {来|き}て ください。', 'El más pequeño cuesta 300 yenes, pero hoy está agotado. Venga mañana.', '¿Qué ha dicho?', 'Vale 300 yenes, pero hoy no quedan', 'Vale 300 yenes y quedan muchos', 'Vale 800 yenes y hoy no quedan', 'Mañana la tienda está cerrada'], ['Díselo a Aya.', 'じゃあ、{明日|あした} また {来|き}ます！ ありがとう！', '¡Pues mañana vuelvo! ¡Gracias!']);

lugar('todoroki', { name: 'Tokio · Valle de Todoroki', jp: '{等々力渓谷|とどろきけいこく}', pref: 'Setagaya, Tokio', order: .84, city: 'asakusa', sello: ['等々力', 'Todoroki Fudōson', 'Setagaya, Tokio'], posada: 'la casa de té del valle', yokai: ['kodama', 'kappa', 'tengu'],
  water: 'El río 谷沢川 (Yazawa) corre entre los árboles. Aquí hace varios grados menos que en la calle.', cartel: ['{等々力渓谷|とどろきけいこく} (Valle de Todoroki)', 'La única garganta natural de los 23 distritos de Tokio.', '↑ Puente ゴルフ橋 y 豪徳寺, a pie  ·  ↓ Cascada 不動の滝 y templo 等々力不動尊'],
  pide: ['paraguas'], maestro: { name: 'Asceta Gakuzan', look: 'monk', hp: 9, lines: ['Durante siglos, los ascetas se han puesto bajo esta cascada para aclarar la mente.', 'Escucha: 轟く (todoroku) significa «retumbar». De ahí viene el nombre del valle. ¡Que retumbe tu japonés!'], win: ['Mente clara como el agua. Este es el sello de 等々力不動尊.'] },
  tiendas: [['chaya2', 'Dueña de la casa de té', '{冷|つめ}たい お{茶|ちゃ}と お{団子|だんご}は いかがですか？', '¿Le apetecen un té frío y unos dango?', '', '涼しい']],
  gente: [['botanica', 'Botánica', 'labcoat', '{木|き}の {葉|は}を {集|あつ}めています。', 'Estoy recogiendo hojas de árbol.', '', '葉 森 うっそう'], ['caminante', 'Caminante', 'traveler', '{滝|たき}の {音|おと}が {聞|き}こえますか？', '¿Oyes la cascada?', '', '滝 渓谷'], ['poeta', 'Poeta', 'painter', '{木漏|こも}れ{日|び}は {翻訳|ほんやく}しにくい {言葉|ことば}です。', '«Komorebi» es una palabra difícil de traducir.', 'Es la luz del sol que se filtra entre las hojas de los árboles.', '木漏れ日 せせらぎ'], ['vecina', 'Vecina', 'oldlady', '{毎日|まいにち} この {道|みち}を {散歩|さんぽ}します。', 'Paseo por este camino todos los días.', '', '散歩道']] });
mision('paraguas', 'todoroki', 'vecina', 'El paraguas del valle', 'Hoja de arce prensada', ['{橋|はし}の {下|した}に {傘|かさ}を {忘|わす}れました。{長|なが}くて、{緑色|みどりいろ}の {傘|かさ}です。', 'Me he dejado el paraguas debajo del puente. Es largo y verde.', '¿Cómo es el paraguas?', 'Largo y verde', 'Corto y verde', 'Largo y azul', 'Corto y rojo'], ['caminante', 'Pregunta a quien camina junto al río.', '{緑|みどり}の {傘|かさ}なら、{木|き}の {枝|えだ}に かけて おきましたよ。', 'Si es un paraguas verde, lo he dejado colgado en la rama de un árbol.', '¿Dónde está el paraguas?', 'Colgado en una rama', 'Dentro del río', 'Sobre una roca', 'En el templo'], ['Llévaselo a la vecina.', 'まあ、{助|たす}かりました！ {雨|あめ}が {降|ふ}りそうですからね。', '¡Ay, qué bien! Que parece que va a llover.']);

lugar('kichijoji', { name: 'Tokio · Kichijōji', jp: '{吉祥寺|きちじょうじ}', pref: 'Musashino, Tokio', order: .86, city: 'asakusa', eki: true, sello: ['井の頭', 'Parque Inokashira', 'Kichijōji, Tokio'], posada: 'la posada del parque', yokai: ['kappa', 'kodama', 'tanuki'],
  water: 'El estanque 井の頭池 (Inokashira), de donde bebía la antigua Edo.', cartel: ['{吉祥寺|きちじょうじ} (Kichijōji)', '↑ Callejones ハモニカ横丁 (Harmonica Yokochō)  ·  ↓ Parque 井の頭公園 y santuario de Benten', '→ 新宿 (Shinjuku), a pie: ¡una buena caminata!'],
  pide: ['pato'], maestro: { name: 'Ilustradora Momo', look: 'painter', hp: 9, lines: ['Hola, soy Momo. Dibujo historias junto a este estanque.', 'Una buena historia necesita las palabras justas. ¿Escribimos una entre los dos?'], win: ['¡Qué final tan bonito! Te dibujo el sello del parque 井の頭.'] },
  tiendas: [['panaderia', 'Panadero', 'メロンパンは {今|いま} {焼|や}けました！', '¡El melonpan está recién hecho!', 'El melonpan no lleva melón: se llama así por la forma de la corteza.', 'パン屋']],
  gente: [['parejabote', 'Novio', 'ken', '{一緒|いっしょ}に ボートに {乗|の}りませんか？', '¿Montamos juntos en barca?', 'Dice la leyenda que las parejas que reman aquí rompen, porque Benten se pone celosa.', '漕ぐ'], ['pajarera', 'Observadora de aves', 'traveler', '{池|いけ}に {白|しろ}い {鳥|とり}が います。', 'Hay un pájaro blanco en el estanque.', '', '鳥 憩い'], ['tabernero', 'Tabernero', 'fisher', 'この {路地|ろじ}は {夜|よる} にぎやかです。', 'Este callejón se anima por la noche.', 'ハモニカ横丁 se llama así porque sus puestos parecen los agujeros de una armónica.', '路地 雑貨'], ['musico', 'Músico callejero', 'rival', '{吉祥寺|きちじょうじ}に {住|す}みたいです。', 'Me gustaría vivir en Kichijōji.', 'Es uno de los barrios donde más gente querría vivir en Tokio.', '住宅街']] });
mision('pato', 'kichijoji', 'pajarera', 'Prohibido dar pan', 'Pluma blanca', ['{鳥|とり}に パンを あげないで ください、と あの {男|おとこ}の {人|ひと}に {言|い}って くれませんか？', '¿Puedes decirle a aquel chico que no dé pan a los pájaros, por favor?', '¿Qué hay que decirle?', 'Que no dé pan a los pájaros', 'Que dé pan a los pájaros', 'Que no se coma el pan', 'Que no haga fotos a los pájaros'], ['parejabote', 'El chico está junto a las barcas.', 'すみません、{知|し}りませんでした。どうすれば いいですか？', 'Perdona, no lo sabía. ¿Qué debo hacer?', '¿Qué le dices?', '{鳥|とり}に {何|なに}も あげないで ください。', '{鳥|とり}に もっと パンを あげて ください。', '{鳥|とり}を {食|た}べないで ください。', '{池|いけ}で {泳|およ}いで ください。'], ['Vuelve con la observadora.', '{分|わ}かって くれて よかったです。ありがとう。', 'Qué bien que lo haya entendido. Gracias.']);

// ============================================================ CIUDADES
lugar('nagoya', { name: 'Nagoya', jp: '{名古屋|なごや}', pref: 'Aichi', order: 1.5, sello: ['名古屋城', 'Castillo de Nagoya', 'Nagoya'], posada: 'el hotel de Sakae', yokai: ['tengu', 'karakasa'],
  water: 'El foso del castillo.', cartel: ['{名古屋|なごや} (Nagoya)', '↑ Castillo 名古屋城 y sus delfines de oro 金の鯱  ·  → Torre de televisión y Sakae 栄  ·  ↓ Estación: Shinkansen y tren a Takayama'],
  pide: ['morning'], maestro: { name: 'Samurái Tadakatsu', look: 'rival', hp: 9, lines: ['¡Alto! Custodio el castillo de los Tokugawa y sus dos 鯱 (shachihoko) de oro.', 'Llevan dieciocho quilates. ¿Cuántos lleva tu japonés?'], win: ['¡Oro puro! El sello del castillo de 名古屋 es tuyo.', 'Kioto queda a media hora en Shinkansen. Y en las montañas del norte está 高山 (Takayama).'] },
  tiendas: [['kissa', 'Camarero de la cafetería', 'コーヒーを {注文|ちゅうもん}すると、パンと {卵|たまご}が {付|つ}きます。', 'Si pide un café, lleva pan y huevo.', 'Es el famoso «モーニング» de Nagoya: con el café de la mañana, el desayuno va incluido.', '朝ご飯'], ['misokatsu', 'Cocinera de misokatsu', '{味噌|みそ}カツは {名古屋|なごや}の {味|あじ}です。', 'El misokatsu es el sabor de Nagoya.', '', '味噌 うなぎ']],
  gente: [['ingeniera2', 'Obrera', 'labcoat', '{車|くるま}の {工場|こうじょう}で {働|はたら}いています。', 'Trabajo en una fábrica de coches.', 'Alrededor de Nagoya está el corazón de la industria del automóvil japonesa.', '工場 自動車'], ['guiacastillo', 'Guía del castillo', 'lady', '{屋根|やね}の {上|うえ}の {魚|さかな}は {金|きん}です。', 'Los peces del tejado son de oro.', '', '城 天守閣'], ['abuelocafe', 'Jubilado madrugador', 'oldman', '{毎朝|まいあさ} {喫茶店|きっさてん}へ {行|い}きます。', 'Voy a la cafetería todas las mañanas.', '', ''], ['estudihist', 'Estudiante de Historia', 'girl', 'ここは {昔|むかし}、{城下町|じょうかまち}でした。', 'Esto era antiguamente una ciudad en torno al castillo.', '', '城下町']] });
mision('morning', 'nagoya', 'abuelocafe', 'Desayuno a la nagoyana', 'Vale para un モーニング', ['{喫茶店|きっさてん}は {何時|なんじ}に {開|あ}きますか？ {聞|き}いて きて ください。', '¿A qué hora abre la cafetería? Ve a preguntarlo, por favor.', '¿Qué te pide?', 'Preguntar a qué hora abre la cafetería', 'Preguntar a qué hora cierra la cafetería', 'Traerle un café', 'Reservar una mesa'], ['kissa', 'La cafetería está en Sakae, con cortina marrón.', '{月曜日|げつようび}は {休|やす}みですが、{他|ほか}の {日|ひ}は {六時|ろくじ} {半|はん}に {開|あ}きます。', 'Los lunes cerramos, pero los demás días abrimos a las seis y media.', '¿Cuándo abre?', 'Todos los días menos el lunes, a las 6:30', 'Todos los días, a las 6:30', 'Solo los lunes, a las 6:30', 'Todos los días menos el domingo, a las 7:30'], ['Díselo al jubilado.', '{月曜日|げつようび}は {休|やす}みか…。{散歩|さんぽ}の {日|ひ}に しよう。ありがとう。', 'Así que el lunes cierra… Será mi día de paseo. Gracias.']);

lugar('sendai', { name: 'Sendai', jp: '{仙台|せんだい}', pref: 'Miyagi', order: 5.3, sello: ['仙台城', 'Castillo de Sendai', 'Sendai'], posada: 'la posada de la ciudad de los árboles', yokai: ['tengu', 'kodama'],
  water: 'El río 広瀬川 (Hirose) rodea la colina del castillo.', cartel: ['{仙台|せんだい} (Sendai), «la ciudad de los árboles» 杜の都', '← Colina de 青葉城 (Aoba) y estatua de 伊達政宗 (Date Masamune)  ·  Avenida 定禅寺通り  ·  → Estación: Shinkansen a Tokio y a Hokkaidō'],
  pide: ['deseo'], maestro: { name: 'Actor de Date Masamune', look: 'traveler', hp: 10, lines: ['¡Soy 伊達政宗, el Dragón de un solo ojo! …Bueno, soy el actor que lo interpreta para los turistas.', 'Con un ojo o con dos, hay que leer bien los kanji. ¡En guardia!'], win: ['¡Digno de mi escolta! Toma el sello del castillo de 仙台.', 'Hacia el norte, por el túnel bajo el mar, te espera 札幌 (Sapporo).'] },
  tiendas: [['gyutan', 'Cocinero de gyūtan', '{牛|ぎゅう}たんを {炭|すみ}で {焼|や}きます。', 'Asamos la lengua de ternera al carbón.', '', '牛たん']],
  gente: [['tanabatai', 'Artesana del papel', 'lady', '{七夕|たなばた}の {飾|かざ}りを {作|つく}っています。', 'Estoy haciendo adornos de Tanabata.', 'El 七夕まつり de Sendai, en agosto, es el más famoso de Japón.', '七夕 飾る 短冊'], ['kota', 'Kōta', 'kid', '{僕|ぼく}の {夢|ゆめ}は {宇宙|うちゅう}へ {行|い}くことです！', '¡Mi sueño es ir al espacio!', '', ''], ['voluntaria', 'Voluntaria', 'tourist', '{町|まち}は {少|すこ}しずつ {元気|げんき}に なりました。', 'La ciudad fue recuperándose poco a poco.', 'En 2011 un gran terremoto y un tsunami golpearon esta región, Tōhoku.', '復興 津波'], ['guiadate', 'Guía de Aoba', 'oldman', '{政宗|まさむね}の {兜|かぶと}には {月|つき}が あります。', 'El casco de Masamune lleva una luna.', '', '大名 兜']] });
mision('deseo', 'sendai', 'kota', 'Un deseo para las estrellas', 'Tira de papel de Tanabata', ['{短冊|たんざく}に {夢|ゆめ}を {書|か}きたいです。{黄色|きいろ}い {紙|かみ}を {一枚|いちまい} もらって きて！', 'Quiero escribir mi sueño en una tira. ¡Tráeme una hoja de papel amarillo!', '¿Qué necesita Kōta?', 'Una hoja de papel amarillo', 'Una hoja de papel azul', 'Diez hojas de papel amarillo', 'Un bolígrafo amarillo'], ['tanabatai', 'La artesana trabaja en la avenida de los árboles.', '{黄色|きいろ}は {学問|がくもん}、{赤|あか}は {家族|かぞく}の {願|ねが}いの {色|いろ}ですよ。', 'El amarillo es para los deseos de estudio y el rojo, para los de la familia.', '¿Para qué es el amarillo?', 'Para los deseos de estudio', 'Para los deseos de familia', 'Para los deseos de dinero', 'Para los deseos de viaje'], ['Llévale el papel a Kōta.', 'たくさん {勉強|べんきょう}して、{宇宙飛行士|うちゅうひこうし}に なります！', '¡Estudiaré mucho y seré astronauta!']);

lugar('kanazawa', { name: 'Kanazawa', jp: '{金沢|かなざわ}', pref: 'Ishikawa', order: 5.4, sello: ['兼六園', 'Kenroku-en', 'Kanazawa'], posada: 'la casa de té-posada', yokai: ['karakasa', 'kitsune'],
  water: 'El estanque 霞ヶ池 (Kasumi) del jardín Kenroku-en.', cartel: ['{金沢|かなざわ} (Kanazawa)', '↑ Barrio de las casas de té ひがし茶屋街  ·  ← Jardín 兼六園 (Kenroku-en), uno de los tres más bellos de Japón  ·  ↓ Estación y puerta 鼓門 (Tsuzumi-mon)', 'Autobús a 白川郷 (Shirakawa-gō) desde la estación.'],
  pide: ['oro'], maestro: { name: 'Maestra Fumiyo', look: 'maiko2', hp: 10, lines: ['Bienvenido/a a mi casa de té. Bailo desde hace treinta años.', 'En la danza, como en la conversación, importa tanto la pausa como el gesto. Muéstrame tu ritmo.'], win: ['Qué elegancia. Le entrego el sello de 兼六園.'] },
  tiendas: [['pan', 'Artesano del oro', '{金箔|きんぱく}は {一万分|いちまんぶん}の {一|いち}ミリです。', 'El pan de oro tiene una diezmilésima de milímetro de grosor.', 'Casi todo el pan de oro de Japón se hace en Kanazawa.', '金箔 工芸']],
  gente: [['jardinero2', 'Jardinero', 'fisher', '{冬|ふゆ}の {前|まえ}に {松|まつ}を {守|まも}ります。', 'Antes del invierno protegemos los pinos.', '', '庭園 雪吊り'], ['pescadera', 'Pescadera', 'chefgirl', '{新鮮|しんせん}な {蟹|かに}ですよ！', '¡Cangrejo fresco!', 'El mercado 近江町 lleva casi 300 años abasteciendo a la ciudad.', '蟹'], ['geiko', 'Aprendiz', 'maiko', '{三味線|しゃみせん}を {習|なら}っています。', 'Estoy aprendiendo a tocar el shamisen.', '', '芸者 趣'], ['arquitecto', 'Arquitecta', 'suitf', 'この {門|もん}は {太鼓|たいこ}の {形|かたち}です。', 'Esta puerta tiene forma de tambor.', '鼓 (tsuzumi) es el tambor de mano que se usa en el teatro nō.', '灯籠']] });
mision('oro', 'kanazawa', 'geiko', 'El abanico dorado', 'Palillos con pan de oro', ['{扇子|せんす}が {壊|こわ}れました。{職人|しょくにん}さんに {直|なお}して もらえるか {聞|き}いて ください。', 'Se me ha roto el abanico. Pregúntale al artesano si me lo puede arreglar.', '¿Qué quiere?', 'Saber si el artesano puede arreglar el abanico', 'Comprar un abanico nuevo', 'Vender el abanico', 'Aprender a hacer abanicos'], ['pan', 'El taller está en el barrio de las casas de té.', '{大丈夫|だいじょうぶ}ですよ。{来週|らいしゅう}の {水曜日|すいようび}までに {直|なお}します。', 'Sin problema. Lo arreglaré para el miércoles de la semana que viene.', '¿Para cuándo estará?', 'Para el miércoles de la semana que viene', 'Para este miércoles', 'Para el jueves de la semana que viene', 'Para el mes que viene'], ['Díselo a la aprendiz.', '{発表会|はっぴょうかい}に {間|ま}に{合|あ}います。おおきに！', 'Llega a tiempo para la función. ¡Gracias!']);

lugar('arashiyama', { name: 'Kioto · Arashiyama', jp: '{嵐山|あらしやま}', pref: 'Kioto', order: 2.2, city: 'kyoto', sello: ['天龍寺', 'Tenryū-ji', 'Arashiyama, Kioto'], posada: 'el ryokan del río', yokai: ['kodama', 'tengu', 'kappa'],
  water: 'El río 桂川 (Katsura). En verano se pesca con cormoranes.', cartel: ['{嵐山|あらしやま} (Arashiyama)', '↖ Bosque de bambú 竹林の小径  ·  ↑ Templo 天龍寺 (Tenryū-ji)  ·  ↓ Puente 渡月橋 (Togetsukyō) y monte de los monos'],
  pide: ['mono'], maestro: { name: 'Monje Sōen', look: 'monk', hp: 9, lines: ['Este jardín tiene siete siglos y ni una palabra de más.', 'El dragón del techo te mira desde donde estés. No te distraigas.'], win: ['Mente en calma. Este es el sello de 天龍寺.'] },
  tiendas: [['tofu', 'Cocinera de tofu', '{湯豆腐|ゆどうふ}は {体|からだ}が {温|あたた}まります。', 'El tofu caliente te entona el cuerpo.', '', '豆腐']],
  gente: [['shafu', 'Conductor de rickshaw', 'fisher', '{人力車|じんりきしゃ}は いかがですか？', '¿Le apetece un paseo en rickshaw?', '', '人力車 橋'], ['bambuera', 'Artesana del bambú', 'oldlady', '{竹|たけ}で かごを {作|つく}ります。', 'Hago cestas de bambú.', '', '竹 竹林'], ['barquero', 'Barquero', 'traveler', '{川|かわ}を {二時間|にじかん} {下|くだ}ります。', 'Bajamos el río durante dos horas.', '', '渓流'], ['cuidamono', 'Cuidadora de monos', 'girl', '{猿|さる}の {目|め}を {見|み}ないで ください。', 'No mires a los monos a los ojos.', 'En el monte 岩田山 viven más de cien macacos japoneses.', '風情']] });
mision('mono', 'arashiyama', 'shafu', 'El mono ladrón', 'Cesta de bambú', ['{猿|さる}が {帽子|ぼうし}を {取|と}って、{山|やま}へ {逃|に}げました！ {黒|くろ}い {帽子|ぼうし}です。', '¡Un mono me ha quitado el sombrero y ha huido al monte! Es un sombrero negro.', '¿Qué ha pasado?', 'Un mono le ha quitado el sombrero negro', 'Un mono le ha quitado la comida', 'Ha perdido un sombrero blanco en el río', 'Un mono le ha roto el rickshaw'], ['cuidamono', 'La cuidadora está al otro lado del puente.', 'ああ、あの {猿|さる}ですね。{果物|くだもの}と {交換|こうかん}したら、{返|かえ}して くれました。', 'Ah, ese mono. Me lo ha devuelto a cambio de fruta.', '¿Cómo ha recuperado el sombrero?', 'Cambiándolo por fruta', 'Persiguiendo al mono', 'Comprándolo por dinero', 'Lo encontró en el río'], ['Devuelve el sombrero.', 'おおきに！ {猿|さる}より {足|あし}の {速|はや}い {人|ひと}ですね。', '¡Gracias! Eres más rápido que un mono.']);

lugar('kinkaku', { name: 'Kioto · Kinkaku-ji', jp: '{金閣寺|きんかくじ}', pref: 'Kioto', order: 2.3, city: 'kyoto', sello: ['金閣', 'Kinkaku-ji', 'Kioto'], posada: 'la posada del pabellón', yokai: ['kitsune', 'karakasa'],
  water: 'El estanque 鏡湖池 (Kyōko-chi), «el espejo de agua».', cartel: ['{金閣寺|きんかくじ} (Kinkaku-ji)', '↑ Pabellón Dorado 金閣  ·  ← Jardín de piedras 龍安寺 (Ryōan-ji)  ·  ↓ Autobús a Kioto'],
  pide: ['quince'], maestro: { name: 'Monje Ikkan', look: 'monk', hp: 10, lines: ['En el jardín de 龍安寺 hay quince piedras, pero desde ningún sitio se ven todas a la vez.', 'Con el idioma ocurre igual: siempre queda algo por ver. ¿Cuántas piedras ves tú hoy?'], win: ['Hoy has visto una más. Recibe el sello de 金閣.'] },
  tiendas: [['matcha', 'Maestra del té', 'お{菓子|かし}を {食|た}べてから、{抹茶|まっちゃ}を {飲|の}みます。', 'Primero se come el dulce y después se bebe el matcha.', '', '抹茶']],
  gente: [['turistaoro', 'Turista deslumbrado', 'tourist', '{金色|きんいろ}に {光|ひか}っています！', '¡Brilla como el oro!', '', '金 輝く'], ['jardinzen', 'Monje jardinero', 'monk', '{毎朝|まいあさ} {石|いし}の {庭|にわ}を {掃|は}きます。', 'Rastrillo el jardín de piedra cada mañana.', '', '石 枯山水 悟り'], ['pintora2', 'Acuarelista', 'painter', '{池|いけ}に {金閣|きんかく}が {映|うつ}っています。', 'El pabellón se refleja en el estanque.', 'El pabellón ardió en 1950 y se reconstruyó cinco años después.', '映る'], ['filosofa', 'Filósofa', 'suitf', '{美|うつく}しさとは {何|なん}でしょうか。', '¿Qué es la belleza?', '', '侘寂']] });
mision('quince', 'kinkaku', 'turistaoro', 'Las quince piedras', 'Dulce de té', ['{石|いし}の {庭|にわ}で {石|いし}を {数|かぞ}えましたが、{十四|じゅうよん}しか ありません。どうしてですか？', 'He contado las piedras del jardín, pero solo hay catorce. ¿Por qué?', '¿Qué le extraña?', 'Que solo ve catorce piedras', 'Que hay cuarenta piedras', 'Que no hay piedras', 'Que las piedras son de oro'], ['jardinzen', 'Pregunta al monje del jardín de piedras.', '{石|いし}は {十五|じゅうご} ありますが、どこから {見|み}ても {一|ひと}つは {見|み}えません。', 'Hay quince piedras, pero mires desde donde mires, hay una que no se ve.', '¿Cuál es el secreto?', 'Siempre hay una piedra que no se ve', 'Alguien robó una piedra', 'Una piedra está en el agua', 'Las piedras cambian de sitio'], ['Cuéntaselo al turista.', 'なるほど！ {面白|おもしろ}い {庭|にわ}ですね。', '¡Ya entiendo! Qué jardín tan interesante.']);

lugar('nara', { name: 'Nara', jp: '{奈良|なら}', pref: 'Nara', order: 2.5, sello: ['東大寺', 'Tōdai-ji', 'Nara'], posada: 'la posada de los ciervos', yokai: ['kodama', 'kitsune'],
  water: 'El estanque 猿沢池 (Sarusawa).', cartel: ['{奈良|なら} (Nara), primera gran capital', '↑ Gran Buda de 東大寺 (Tōdai-ji)  ·  → Santuario 春日大社 (Kasuga Taisha)  ·  ← Pagoda de 興福寺 (Kōfuku-ji)', 'Ojo: los ciervos hacen reverencias… y muerden papeles.'],
  pide: ['senbei'], maestro: { name: 'Abad Rōben', look: 'monk', hp: 9, lines: ['Te mira un Buda de quince metros, en una sala de madera donde cabría un barrio.', 'En la nariz de una columna cabe una persona. ¿Cabrán en tu cabeza todas mis preguntas?'], win: ['Caben de sobra. Aquí está el sello de 東大寺.'] },
  tiendas: [['mochi', 'Maestro del mochi', '{速|はや}い！ {速|はや}い！ これが {奈良|なら}の {餅|もち}つきです。', '¡Rápido, rápido! Así se machaca el mochi en Nara.', '', '噛む']],
  gente: [['shika', 'Vendedora de galletas', 'oldlady', '{鹿|しか}せんべいは {二百円|にひゃくえん}です。', 'Las galletas para ciervos cuestan 200 yenes.', 'Los ciervos se inclinan para pedirlas. Son salvajes, y se consideran mensajeros de los dioses.', '鹿 使者'], ['excursion', 'Alumna de excursión', 'girl', '{大仏|だいぶつ}は とても {大|おお}きいです！', '¡El gran Buda es enorme!', '', '大きい 仏像'], ['arqueo', 'Arqueólogo', 'traveler', 'ここは {昔|むかし}の {都|みやこ}です。', 'Esta es una antigua capital.', 'Nara fue capital entre los años 710 y 784.', '都 創建'], ['carpintera', 'Carpintera de templos', 'labcoat', '{釘|くぎ}を {使|つか}わないで {建|た}てます。', 'Construimos sin usar clavos.', '', '木造']] });
mision('senbei', 'nara', 'excursion', 'El ciervo y el mapa', 'Galleta para ciervos', ['{鹿|しか}に {地図|ちず}を {食|た}べられました。{大仏|だいぶつ}の {所|ところ}へ どう {行|い}きますか？', 'Un ciervo se me ha comido el mapa. ¿Cómo se va al gran Buda?', '¿Qué le ha pasado?', 'Un ciervo se ha comido su mapa', 'Ha perdido a su ciervo', 'Se ha comido una galleta para ciervos', 'Un ciervo le ha mordido la mano'], ['shika', 'Pregunta a la vendedora de galletas.', '{大|おお}きい {門|もん}を {通|とお}って、まっすぐ {行|い}って ください。{五分|ごふん}ぐらいです。', 'Pase por la puerta grande y siga recto. Son unos cinco minutos.', '¿Cómo se llega?', 'Por la puerta grande y todo recto', 'Por la puerta grande y a la derecha', 'Dando la vuelta al estanque', 'En autobús, cinco paradas'], ['Explícaselo a la alumna.', 'ありがとう！ {今度|こんど}は {地図|ちず}を かばんに {入|い}れます。', '¡Gracias! La próxima vez guardaré el mapa en la mochila.']);

lugar('osakajo', { name: 'Osaka · Castillo', jp: '{大阪城|おおさかじょう}', pref: 'Osaka', order: 3.2, city: 'osaka', sello: ['大阪城', 'Castillo de Osaka', 'Osaka'], posada: 'la posada del foso', yokai: ['tengu', 'karakasa', 'chochin'],
  water: 'El foso del castillo tiene hasta 90 metros de ancho.', cartel: ['{大阪城|おおさかじょう} (Castillo de Osaka)', '↑ Torre principal 天守閣  ·  ← Huerto de ciruelos 梅林  ·  ↓ Metro a 道頓堀 (Dōtonbori)'],
  pide: ['bento'], maestro: { name: 'Kunoichi Akane', look: 'rival', hp: 10, lines: ['…¿Me has visto? Entonces no eres un turista cualquiera. Soy Akane, ninja de la torre.', '豊臣秀吉 (Toyotomi Hideyoshi) pasó de campesino a gobernar Japón. Todo empieza desde abajo. ¡Demuéstralo!'], win: ['Me has vencido. El sello del castillo es tuyo… y nunca me has visto.'] },
  tiendas: [['museocast', 'Conservador', '{秀吉|ひでよし}の {歴史|れきし}を {紹介|しょうかい}しています。', 'Mostramos la historia de Hideyoshi.', '', '戦国時代 統一']],
  gente: [['corredora', 'Corredora', 'tourist', '{城|しろ}の {周|まわ}りを {走|はし}ります。', 'Corro alrededor del castillo.', '', '登る'], ['canteros', 'Cantero', 'fisher', '{一番|いちばん} {大|おお}きい {石|いし}は {百|ひゃく}トンです。', 'La piedra más grande pesa cien toneladas.', 'Las trajeron en barco señores feudales de todo Japón.', '石垣'], ['umebaa', 'Abuela de los ciruelos', 'oldlady', '{梅|うめ}の {花|はな}は いい {匂|にお}いです。', 'La flor del ciruelo huele muy bien.', '', '梅'], ['actorsam', 'Extra de cine', 'traveler', '{敵|てき}が {来|き}たぞ！ …{映画|えいが}の {練習|れんしゅう}です。', '¡Que viene el enemigo! …Es un ensayo para una película.', '', '攻める 落城']] });
mision('bento', 'osakajo', 'corredora', 'Pícnic bajo los ciruelos', 'Ciruela encurtida', ['{友達|ともだち}と お{弁当|べんとう}を {食|た}べます。{花|はな}が きれいで、{人|ひと}が {少|すく}ない {所|ところ}は ありますか？', 'Voy a comer con unos amigos. ¿Hay algún sitio con flores bonitas y poca gente?', '¿Qué busca?', 'Un sitio con flores y poca gente', 'Un restaurante con mucha gente', 'Un sitio sin flores', 'Una tienda de flores'], ['umebaa', 'Quien más sabe de flores está en el huerto, al oeste.', '{池|いけ}の {左側|ひだりがわ}が いいですよ。{午前中|ごぜんちゅう}は {静|しず}かです。', 'El lado izquierdo del estanque está bien. Por la mañana es tranquilo.', '¿Dónde y cuándo?', 'A la izquierda del estanque, por la mañana', 'A la derecha del estanque, por la mañana', 'A la izquierda del estanque, por la noche', 'Detrás del castillo, por la tarde'], ['Díselo a la corredora.', 'いい {場所|ばしょ}を {見|み}つけて くれて、ありがとう！', '¡Gracias por encontrar tan buen sitio!']);

lugar('fukuoka', { name: 'Fukuoka', jp: '{福岡|ふくおか}', pref: 'Fukuoka', order: 5.1, sello: ['太宰府', 'Dazaifu Tenman-gū', 'Fukuoka'], posada: 'el hotel de Nakasu', yokai: ['chochin', 'umibozu', 'karakasa'],
  water: 'El río 那珂川 (Naka) separa Hakata de Tenjin.', cartel: ['{福岡|ふくおか} (Fukuoka)', '→ Estación de 博多 (Hakata): Shinkansen y aeropuerto  ·  ← 屋台 (puestos) de Nakasu  ·  ↖ Santuario 太宰府天満宮 (Dazaifu)'],
  pide: ['ramenkae'], maestro: { name: 'Sacerdote Michizane', look: 'priest', hp: 11, lines: ['Este santuario honra a 菅原道真, dios del estudio. Cada año vienen siete millones de personas, la mitad estudiantes.', 'Dicen que un ciruelo voló desde Kioto para estar a su lado. ¿Hasta dónde volará tu japonés?'], win: ['El ciruelo ha florecido. Recibe el sello de 太宰府.', 'Desde el aeropuerto puedes volar a 沖縄 (Okinawa).'] },
  tiendas: [['tonkotsu', 'Cocinero de tonkotsu', '{麺|めん}の {硬|かた}さは どう しますか？', '¿Cómo quiere los fideos de cocidos?', 'En Hakata se elige la dureza de los fideos: かた es «al dente».', '豚骨 替え玉']],
  gente: [['yataisan', 'Dueño del puesto', 'chef', '{屋台|やたい}は {夜|よる} {六時|ろくじ}からです。', 'Los puestos abren a las seis de la tarde.', '', '屋台 夜'], ['opositor', 'Estudiante de oposiciones', 'ken', '{試験|しけん}に {合格|ごうかく}しますように！', '¡Que apruebe el examen!', '', '合格 学問'], ['mentai', 'Vendedora de mentaiko', 'chefgirl', '{明太子|めんたいこ}は {少|すこ}し {辛|から}いです。', 'El mentaiko pica un poco.', '', '明太子'], ['marinera', 'Marinera', 'guard', '{船|ふね}で {韓国|かんこく}まで {行|い}けます。', 'En barco se puede llegar hasta Corea.', '', '港 玄関口']] });
mision('ramenkae', 'fukuoka', 'opositor', 'Fideos para estudiar', 'Amuleto del estudio', ['{勉強|べんきょう}で {忙|いそが}しいです。ラーメンを {買|か}って きて ください。{麺|めん}は {硬|かた}い {方|ほう}が いいです。', 'Estoy muy ocupado estudiando. Tráeme un ramen, por favor. Prefiero los fideos duros.', '¿Cómo quiere los fideos?', 'Duros', 'Blandos', 'Fríos', 'Sin caldo'], ['tonkotsu', 'El local está cerca del río.', '{硬|かた}い {麺|めん}ですね。{卵|たまご}と ねぎは {入|い}れますか？', 'Fideos duros. ¿Le pongo huevo y cebolleta?', 'Solo quieres huevo. ¿Qué dices?', '{卵|たまご}だけ {入|い}れて ください。', 'ねぎだけ {入|い}れて ください。', '{両方|りょうほう} {入|い}れて ください。', '{何|なに}も {入|い}れないで ください。'], ['Llévaselo al estudiante.', 'おいしい！ これで {朝|あさ}まで {勉強|べんきょう}できます！', '¡Qué rico! ¡Con esto puedo estudiar hasta mañana!']);

lugar('sapporo', { name: 'Sapporo', jp: '{札幌|さっぽろ}', pref: 'Hokkaidō', order: 5.8, sello: ['札幌', 'Torre del Reloj', 'Sapporo, Hokkaidō'], posada: 'el hotel del parque Ōdōri', yokai: ['kodama', 'tengu'],
  water: 'El canal 創成川 (Sōsei), medio helado.', cartel: ['{札幌|さっぽろ} (Sapporo)', '↑ Estación y antigua sede del Gobierno 赤れんが  ·  Torre del Reloj 時計台  ·  ↓ Parque 大通公園 (Ōdōri) y festival de la nieve 雪まつり'],
  pide: ['guantes'], maestro: { name: 'Escultor Yukihiko', look: 'traveler', hp: 11, lines: ['Cada febrero levantamos castillos de nieve de quince metros. En marzo ya no queda nada.', 'Lo que aprendes sin repasar también se derrite. ¿Está bien helado tu japonés?'], win: ['¡Sólido como el hielo! El sello de 札幌 es tuyo.'] },
  tiendas: [['misoramen', 'Cocinera de ramen de miso', '{味噌|みそ}ラーメンに バターを {入|い}れますか？', '¿Le pongo mantequilla al ramen de miso?', 'El ramen de miso con maíz y mantequilla nació en Sapporo.', '寒い']],
  gente: [['yukiko', 'Yukiko', 'kidgirl', '{雪|ゆき}だるまを {作|つく}りました！', '¡He hecho un muñeco de nieve!', '', '雪 雪祭り'], ['quitanieves', 'Quitanieves', 'guard', '{道|みち}が {滑|すべ}りますよ。{気|き}を つけて！', '¡La calle resbala! ¡Cuidado!', 'Los de aquí andan con pasos cortos, «como los pingüinos».', '滑る 氷点下'], ['ainu', 'Artesana ainu', 'lady', '「{札幌|さっぽろ}」は アイヌ{語|ご}の {言葉|ことば}です。', '«Sapporo» es una palabra de la lengua ainu.', 'Los ainu son el pueblo originario de Hokkaidō. Muchos topónimos de la isla vienen de su lengua.', '先住民族 開拓'], ['ganadero', 'Ganadero', 'fisher', '{北海道|ほっかいどう}の {牛乳|ぎゅうにゅう}は おいしいです。', 'La leche de Hokkaidō está buenísima.', '', '牧場 時計台 一面']] });
mision('guantes', 'sapporo', 'yukiko', 'Los guantes del muñeco', 'Bola de nieve de cristal', ['{手袋|てぶくろ}を {片方|かたほう} なくしました。{赤|あか}くて、{白|しろ}い {星|ほし}が ついています。', 'He perdido un guante. Es rojo y tiene una estrella blanca.', '¿Cómo es el guante?', 'Rojo con una estrella blanca', 'Blanco con una estrella roja', 'Rojo con una flor blanca', 'Azul con una estrella blanca'], ['quitanieves', 'Pregunta a quien limpia la nieve.', 'ああ、{時計台|とけいだい}の {前|まえ}で {拾|ひろ}いました。どうぞ。', 'Ah, lo he recogido delante de la torre del reloj. Toma.', '¿Dónde estaba?', 'Delante de la torre del reloj', 'Dentro de la torre del reloj', 'Debajo de la nieve del parque', 'Delante de la estación'], ['Devuélveselo a Yukiko.', 'やった！ {雪|ゆき}だるまに つけます！', '¡Bien! ¡Se lo pondré al muñeco!']);

lugar('naha', { name: 'Okinawa · Naha', jp: '{那覇|なは}', pref: 'Okinawa', order: 5.9, sello: ['首里城', 'Castillo de Shuri', 'Naha, Okinawa'], posada: 'la pensión 民宿 de la playa', yokai: ['umibozu', 'kappa'],
  water: 'El mar de Okinawa, transparente y cálido.', cartel: ['{那覇|なは} (Naha), Okinawa', '→ Castillo 首里城 (Shuri), palacio del reino de Ryūkyū  ·  Calle 国際通り (Kokusai-dōri)  ·  ← Playa  ·  ↓ Aeropuerto'],
  pide: ['shisa'], maestro: { name: 'Maestra Chiyo', look: 'maiko2', hp: 12, lines: ['めんそーれ! Así decimos «bienvenido/a» en Okinawa.', 'Aquí floreció el reino de 琉球, puente entre Japón, China y el sudeste asiático. Veamos qué puente has construido tú.'], win: ['¡Un puente magnífico! Este es el sello de 首里城.', 'Dicen que en esta isla se vive cien años. Tienes tiempo de sobra para seguir aprendiendo.'] },
  tiendas: [['soba', 'Cocinera de Okinawa', '{沖縄|おきなわ}そばを {食|た}べて みて ください。', 'Pruebe los fideos de Okinawa.', '', '長寿']],
  gente: [['sanshin', 'Músico de sanshin', 'oldman', '{歌|うた}って {踊|おど}りましょう！', '¡A cantar y a bailar!', 'El 三線 (sanshin) tiene tres cuerdas y piel de serpiente. De él nació el shamisen.', '踊る 方言'], ['buceadora', 'Buceadora', 'girl', '{海|うみ}の {中|なか}は {別|べつ}の {世界|せかい}です。', 'Bajo el mar hay otro mundo.', '', '珊瑚 島'], ['alfarero', 'Alfarero', 'chef', 'シーサーは {二匹|にひき} います。', 'Los shīsā van de dos en dos.', 'El de la boca abierta ahuyenta el mal; el de la boca cerrada conserva la suerte.', '魔除け'], ['guiashuri', 'Guía de Shuri', 'lady', 'ここは {琉球|りゅうきゅう}{王国|おうこく}の {城|しろ}でした。', 'Este era el castillo del reino de Ryūkyū.', 'El castillo ardió en 2019 y se está reconstruyendo.', '王国 琉球 暑い']] });
mision('shisa', 'naha', 'guiashuri', 'La pareja de shīsā', 'Shīsā de barro', ['{城|しろ}の シーサーが {一匹|いっぴき} {割|わ}れて しまいました。{口|くち}を {閉|と}じた シーサーが {必要|ひつよう}です。', 'Se ha roto uno de los shīsā del castillo. Necesitamos uno con la boca cerrada.', '¿Qué shīsā hace falta?', 'Uno con la boca cerrada', 'Uno con la boca abierta', 'Uno con los ojos cerrados', 'Dos pequeños'], ['alfarero', 'El alfarero está en la calle Kokusai-dōri.', '{今|いま}、{焼|や}いて いる ところです。{夕方|ゆうがた}には できますよ。', 'Lo estoy cociendo ahora mismo. Estará al atardecer.', '¿Cuándo estará listo?', 'Al atardecer', 'Ya está listo', 'Mañana por la mañana', 'La semana que viene'], ['Díselo a la guía.', 'よかった！ {城|しろ}も {安心|あんしん}です。', '¡Qué bien! El castillo puede estar tranquilo.']);

// ============================================================ PUEBLOS
lugar('nikko', { name: 'Nikkō', jp: '{日光|にっこう}', pref: 'Tochigi', order: .92, sello: ['東照宮', 'Tōshō-gū', 'Nikkō'], posada: 'el onsen-ryokan de Nikkō', yokai: ['tengu', 'kodama', 'tanuki'],
  water: 'El río 大谷川 (Daiya) baja de las montañas de Nikkō.', cartel: ['{日光|にっこう} (Nikkō)', '↑ Puente sagrado 神橋 (Shinkyō), cedros y santuario 東照宮 (Tōshō-gū)  ·  ↓ Estación', '«No digas 結構 (magnífico) hasta haber visto 日光», dice el refrán.'],
  pide: ['monosabios'], maestro: { name: 'Sacerdote Ieharu', look: 'priest', hp: 9, lines: ['Aquí descansa 徳川家康 (Tokugawa Ieyasu), que unificó Japón y trajo dos siglos y medio de paz.', 'La puerta 陽明門 tiene más de quinientas tallas. La llaman «la puerta del atardecer», porque uno se queda mirándola hasta que anochece.'], win: ['Has mirado con atención. Este es el sello de 東照宮.'] },
  tiendas: [['yuba', 'Cocinero de yuba', '{日光|にっこう}の {湯波|ゆば}は {有名|ゆうめい}です。', 'La yuba de Nikkō es famosa.', 'La yuba es la fina capa que se forma al calentar la leche de soja.', '世界遺産']],
  gente: [['mikonik', 'Miko de Nikkō', 'miko', '{猫|ねこ}が {眠|ねむ}っています。{静|しず}かに！', 'El gato está durmiendo. ¡Silencio!', 'El 眠り猫, el gato dormido, es una talla diminuta de hace casi 400 años.', '眠る 彫刻'], ['tallista', 'Tallista', 'fisher', '{見|み}ざる、{言|い}わざる、{聞|き}かざる。', 'No ver, no hablar, no oír.', 'Son los tres monos sabios. Es un juego de palabras: ざる es una negación antigua y suena como 猿 (mono).', '豪華絢爛'], ['senderista', 'Senderista', 'traveler', '{杉|すぎ}の {並木|なみき}を {歩|ある}きました。', 'He caminado por la avenida de cedros.', 'Con unos 35 km, es la avenida de árboles más larga del mundo.', '杉 並木'], ['profenik', 'Profesor', 'oldman', 'これは {将軍|しょうぐん}の お{墓|はか}です。', 'Esta es la tumba del shōgun.', '', '将軍 霊廟']] });
mision('monosabios', 'nikko', 'profenik', 'Los tres monos', 'Figurita de los tres monos', ['{三匹|さんびき}の {猿|さる}の {意味|いみ}を {知|し}っていますか？ {彫刻|ちょうこく}の {人|ひと}に {聞|き}いて みて ください。', '¿Sabes qué significan los tres monos? Pregúntale a quien hace las tallas.', '¿Qué tienes que averiguar?', 'El significado de los tres monos', 'El precio de los tres monos', 'Dónde viven los monos', 'Quién ha robado los monos'], ['tallista', 'El tallista está junto al establo sagrado.', '{子供|こども}の {時|とき}は、{悪|わる}いことを {見|み}たり {聞|き}いたり しない {方|ほう}が いい、と いう {意味|いみ}です。', 'Significa que, de niño, es mejor no ver ni oír cosas malas.', '¿Qué significan?', 'Que los niños no deben ver ni oír cosas malas', 'Que los niños deben verlo todo', 'Que los monos no hablan', 'Que hay que hablar en voz baja'], ['Explícaselo al profesor.', 'その {通|とお}りです。よく {勉強|べんきょう}しましたね。', 'Exacto. Has estudiado bien.']);

lugar('kamakura', { name: 'Kamakura', jp: '{鎌倉|かまくら}', pref: 'Kanagawa', order: .95, sello: ['鎌倉大仏', 'Gran Buda de Kamakura', 'Kamakura'], posada: 'la posada de la playa', yokai: ['umibozu', 'tengu', 'kappa'],
  water: 'La bahía de 相模 (Sagami). En los días claros se ve el Fuji.', cartel: ['{鎌倉|かまくら} (Kamakura)', '← Gran Buda 大仏  ·  ↑ Santuario 鶴岡八幡宮 (Tsurugaoka Hachimangū)  ·  ↓ Playa y trenecito 江ノ電 (Enoden)'],
  pide: ['ola'], maestro: { name: 'Monja Seishin', look: 'oldlady', hp: 9, lines: ['Una ola gigante se llevó hace cinco siglos la sala que cubría al Buda. Él ni se movió.', 'Siéntate, respira y responde.'], win: ['Serenidad ante las olas. Aquí tienes el sello del 大仏.'] },
  tiendas: [['shirasu', 'Cocinera de shirasu', '{小|ちい}さい {魚|さかな}の {丼|どんぶり}です。', 'Es un cuenco de arroz con pescaditos.', '', '海']],
  gente: [['surf2', 'Surfista', 'ken', 'いい {波|なみ}が {来|き}ました！', '¡Viene una buena ola!', '', '波 海岸'], ['ajisai', 'Fotógrafa de flores', 'mama', '{紫陽花|あじさい}は {雨|あめ}の {花|はな}です。', 'La hortensia es la flor de la lluvia.', '', '紫陽花'], ['enoden', 'Aficionado a los trenes', 'kid', '{江ノ電|えのでん}は {家|いえ}の {間|あいだ}を {走|はし}ります。', 'El Enoden pasa entre las casas.', '', ''], ['kyudo', 'Arquera', 'miko', '{馬|うま}に {乗|の}って {弓|ゆみ}を {引|ひ}きます。', 'Tiramos con arco a caballo.', 'El 流鏑馬 (yabusame) se celebra en el santuario desde el siglo XII.', '武士 幕府'], ['zenista', 'Practicante de zen', 'suit', '{座禅|ざぜん}は {足|あし}が {痛|いた}いです…。', 'En el zazen duelen las piernas…', '', '座禅 大仏']] });
mision('ola', 'kamakura', 'enoden', 'El tren junto al mar', 'Billete antiguo del Enoden', ['{海|うみ}が {一番|いちばん} よく {見|み}える {席|せき}は、{右|みぎ}ですか、{左|ひだり}ですか？', '¿Desde qué lado se ve mejor el mar, desde el derecho o desde el izquierdo?', '¿Qué quiere saber?', 'En qué lado sentarse para ver el mar', 'En qué lado está la estación', 'A qué hora sale el tren', 'Si se puede nadar en el mar'], ['surf2', 'Pregunta en la playa.', '{鎌倉|かまくら}から {乗|の}るなら、{左側|ひだりがわ}です。{晴|は}れた {日|ひ}は {富士山|ふじさん}も {見|み}えますよ。', 'Si subes en Kamakura, el lado izquierdo. Los días despejados se ve hasta el Fuji.', '¿Qué lado recomienda?', 'El izquierdo', 'El derecho', 'Cualquiera de los dos', 'Ir de pie'], ['Díselo al aficionado a los trenes.', '{左側|ひだりがわ}ですね！ {一番前|いちばんまえ}に {座|すわ}ります！', '¡El izquierdo! ¡Me sentaré delante del todo!']);

lugar('takayama', { name: 'Takayama', jp: '{高山|たかやま}', pref: 'Gifu', order: 1.7, sello: ['高山陣屋', 'Takayama Jin’ya', 'Takayama'], posada: 'el ryokan de Sanmachi', yokai: ['tengu', 'tanuki', 'kitsune'],
  water: 'El río 宮川 (Miyagawa). Junto a él se pone el mercado de la mañana.', cartel: ['{高山|たかやま} (Takayama), «la pequeña Kioto» de los Alpes japoneses', '→ Casas antiguas de さんまち (Sanmachi)  ·  Puente rojo 中橋 (Nakabashi) y mercado 朝市  ·  ← Estación: tren a Nagoya y autobús a 白川郷'],
  pide: ['manzana'], maestro: { name: 'Maestro carpintero Hida', look: 'oldman', hp: 10, lines: ['Los carpinteros de 飛騨 (Hida) levantaron los templos de Kioto y Nara. En vez de impuestos, pagábamos con trabajo.', 'Una junta bien hecha no necesita clavos. ¡Encajemos unas cuantas frases!'], win: ['Encaja a la perfección. El sello de 高山 es tuyo.'] },
  tiendas: [['sakeya', 'Bodeguero', 'この {酒蔵|さかぐら}は {三百年|さんびゃくねん} {続|つづ}いています。', 'Esta bodega lleva trescientos años en marcha.', 'La bola de ramas de cedro colgada en la puerta (杉玉) anuncia el sake nuevo: cuando se seca, ya está en su punto.', '酒蔵']],
  gente: [['asaichi', 'Vendedora del mercado', 'oldlady', '{漬物|つけもの}の {味見|あじみ}を して ください。', 'Pruebe los encurtidos.', '', '市場 漬物 朝'], ['matsuri', 'Portador de la carroza', 'fisher', '{祭|まつ}りは {春|はる}と {秋|あき}に あります。', 'El festival es en primavera y en otoño.', 'Las carrozas 屋台 tienen siglos, y algunas llevan marionetas mecánicas.', '匠 大工'], ['sarubobo', 'Vendedora de sarubobo', 'lady', '{赤|あか}い {人形|にんぎょう}は お{守|まも}りです。', 'El muñeco rojo es un amuleto.', 'さるぼぼ significa «cría de mono». Las abuelas se lo hacían a sus nietos.', '町並み'], ['montanero', 'Montañero', 'traveler', '{山|やま}に {囲|かこ}まれた {町|まち}です。', 'Es una ciudad rodeada de montañas.', '', '盆地']] });
mision('manzana', 'takayama', 'montanero', 'Provisiones para la cumbre', 'Sarubobo', ['{明日|あした} {山|やま}に {登|のぼ}ります。{市場|いちば}で りんごを {四|よっ}つ {買|か}って きて ください。', 'Mañana subo a la montaña. Cómprame cuatro manzanas en el mercado, por favor.', '¿Qué te pide?', 'Cuatro manzanas', 'Ocho manzanas', 'Cuatro mandarinas', 'Dos manzanas'], ['asaichi', 'El mercado está junto al río.', 'りんごは {一|ひと}つ {百五十円|ひゃくごじゅうえん}です。{四|よっ}つ {買|か}うと、{一|ひと}つ おまけします。', 'Las manzanas cuestan 150 yenes cada una. Si compra cuatro, le regalo una.', '¿Cuánto pagas y cuántas te llevas?', 'Pagas 600 yenes y te llevas 5', 'Pagas 600 yenes y te llevas 4', 'Pagas 750 yenes y te llevas 5', 'Pagas 450 yenes y te llevas 4'], ['Lleva las manzanas al montañero.', '{五|いつ}つも！ {一|ひと}つは あなたに あげます。', '¡Cinco! Una es para ti.']);

lugar('shirakawa', { name: 'Shirakawa-gō', jp: '{白川郷|しらかわごう}', pref: 'Gifu', order: 1.8, sello: ['白川郷', 'Aldea de Ogimachi', 'Shirakawa-gō'], posada: 'la casa gasshō 民宿', yokai: ['kodama', 'tengu', 'kitsune'],
  water: 'El río 庄川 (Shō), de agua helada.', cartel: ['{白川郷|しらかわごう} (Shirakawa-gō)', 'Casas 合掌造り (gasshō-zukuri): tejados de paja «como manos en oración» 合掌.', '↓ Puente colgante であい橋 y autobuses a Takayama y Kanazawa'],
  pide: ['lena'], maestro: { name: 'Jefe de la aldea Wada', look: 'oldman', hp: 10, lines: ['Aquí el invierno dura cinco meses. Para rehacer un tejado hacen falta doscientos vecinos y un solo día.', 'Nadie aprende solo tampoco. ¿A cuánta gente has escuchado para llegar hasta aquí?'], win: ['A mucha, se nota. Este es el sello de 白川郷.'] },
  tiendas: [['irori', 'Abuela del hogar', '{囲炉裏|いろり}の {火|ひ}は {暖|あたた}かいですよ。', 'El fuego del hogar calienta mucho.', 'El humo seca la paja del tejado y ahuyenta a los insectos.', '囲炉裏']],
  gente: [['nietonieve', 'Haru', 'kid', '{屋根|やね}から {雪|ゆき}が {落|お}ちます！', '¡Cae nieve del tejado!', '', '屋根 積もる'], ['lenador', 'Leñador', 'fisher', '{雪|ゆき}が {三|さん}メートル {積|つ}もりました。', 'Se han acumulado tres metros de nieve.', '', '豪雪 冬'], ['etnologa', 'Etnóloga', 'labcoat', '{村|むら}の {人|ひと}は みんな {助|たす}け{合|あ}います。', 'La gente de la aldea se ayuda.', 'Ese trabajo compartido se llama 結 (yui).', '助け合う 村 集落'], ['techador', 'Techador', 'chef', '{茅葺|かやぶ}きの {屋根|やね}を {直|なお}しています。', 'Estoy arreglando el tejado de paja.', '', '茅葺き']] });
mision('lena', 'shirakawa', 'nietonieve', 'Leña para la abuela', 'Farolillo de nieve', ['おばあさんの {家|いえ}が {寒|さむ}いです。{木|き}を {少|すこ}し もらって きて くれませんか？', 'La casa de mi abuela está fría. ¿Puedes traer un poco de leña?', '¿Por qué hace falta leña?', 'Porque la casa de su abuela está fría', 'Porque su abuela construye una casa', 'Porque va a hacer un muñeco', 'Porque se ha roto el puente'], ['lenador', 'El leñador está cerca del bosque.', 'いいですよ。でも {重|おも}いから、{二回|にかい}に {分|わ}けて {運|はこ}んだ {方|ほう}が いいです。', 'Claro. Pero pesa, así que es mejor llevarla en dos viajes.', '¿Qué te aconseja?', 'Llevarla en dos viajes', 'Llevarla toda de una vez', 'No llevarla', 'Llevarla en coche'], ['Vuelve con Haru.', '{暖|あたた}かく なるね！ お{餅|もち}を {焼|や}こう！', '¡Ya no pasará frío! ¡Vamos a tostar mochi!']);

// ============================================================ MÁS MISIONES en los lugares de siempre
mision('farol', 'asakusa', 'girl1', 'Foto bajo el farol', 'Foto en Kaminarimon', ['{写真|しゃしん}を {撮|と}りたいです。{大|おお}きい {門|もん}は どこですか？ ガイドさんに {聞|き}いて ください。', 'Quiero hacer una foto. ¿Dónde está la puerta grande? Pregúntale a la guía.', '¿Qué busca?', 'La puerta grande', 'El templo pequeño', 'La estación', 'Una cámara'], ['guide', 'La guía está cerca de la puerta 雷門.', '{門|もん}は この {道|みち}の {南|みなみ}です。{赤|あか}い ちょうちんが あります。', 'La puerta está al sur de esta calle. Tiene un farol rojo.', '¿Dónde está la puerta?', 'Al sur, con un farol rojo', 'Al norte, con un farol rojo', 'Al sur, con un farol blanco', 'Al este, junto al río'], ['Díselo a la turista.', 'ありがとうございます！ {一緒|いっしょ}に {撮|と}りましょう！', '¡Muchas gracias! ¡Hagámonos la foto juntos!']);
mision('pincel', 'kyoto', 'maiko', 'La sombrilla olvidada', 'Abanico de Gion', ['お{茶|ちゃ}の {店|みせ}に {傘|かさ}を {忘|わす}れました。{紫|むらさき}の {傘|かさ}どす。', 'Me he dejado la sombrilla en la tienda de té. Es morada.', '¿Qué ha olvidado?', 'Una sombrilla morada en la tienda de té', 'Una sombrilla roja en la tienda de té', 'Un abanico morado en el teatro', 'Un té en la tienda'], ['teaman', 'El vendedor de té está en la cuesta de Sannenzaka.', '{紫|むらさき}の {傘|かさ}は {棚|たな}の {上|うえ}に あります。どうぞ。', 'La sombrilla morada está encima del estante. Aquí tiene.', '¿Dónde estaba?', 'Encima del estante', 'Debajo del estante', 'Al lado de la puerta', 'Dentro de una caja'], ['Llévasela a la maiko.', 'おおきに。{助|たす}かりました。', 'Muchas gracias. Me ha salvado.']);
mision('chiste', 'osaka', 'comic', 'El chiste perdido', 'Entrada para el manzai', ['{相方|あいかた}が {来|き}ません！ たこ{焼|や}き{屋|や}の {前|まえ}で {待|ま}っている、と {言|い}って いました。', '¡Mi compañero no viene! Dijo que me esperaba delante del puesto de takoyaki.', '¿Dónde dijo que esperaría?', 'Delante del puesto de takoyaki', 'Dentro del teatro', 'Encima del puente', 'Delante de la estación'], ['vendor', 'Pregunta en el puesto de takoyaki.', '{面白|おもしろ}い {人|ひと}なら、たこ{焼|や}きを {二十個|にじゅっこ} {食|た}べて {寝|ね}て しまったで。', 'Si buscas a uno muy gracioso, se ha comido veinte takoyaki y se ha quedado dormido.', '¿Qué ha hecho el compañero?', 'Se ha comido 20 takoyaki y se ha dormido', 'Se ha comido 12 takoyaki y se ha ido', 'Ha vendido 20 takoyaki', 'Se ha ido a casa sin comer'], ['Cuéntaselo al humorista.', 'なんでやねん！ …でも {面白|おもしろ}い {話|はなし}や。ありがとう！', '¡Pero bueno! …Aunque como chiste es bueno. ¡Gracias!']);
mision('grulla', 'hiroshima', 'cranekid', 'Mil grullas', 'Grulla de papel', ['{折|お}り{鶴|づる}を {作|つく}っています。{赤|あか}い {紙|かみ}が {足|た}りません。', 'Estoy haciendo grullas de papel. Me falta papel rojo.', '¿Qué le falta?', 'Papel rojo', 'Papel blanco', 'Una grulla roja', 'Un lápiz rojo'], ['katagirl', 'Pregunta a la chica que está junto al tranvía.', '{紙|かみ}なら あります。{何枚|なんまい} {要|い}りますか？', 'Papel sí tengo. ¿Cuántas hojas necesitas?', 'Necesitas diez hojas. ¿Qué dices?', '{十枚|じゅうまい} ください。', '{十本|じゅっぽん} ください。', '{二十枚|にじゅうまい} ください。', '{十匹|じゅっぴき} ください。'], ['Llévale el papel.', 'これで {千羽|せんば}に なります。{平和|へいわ}の {鶴|つる}です。', 'Con esto llegamos a mil. Son grullas de la paz.']);
