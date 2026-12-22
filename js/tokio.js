'use strict';
// ============================================================
//  BARRIOS DE TOKIO: Ueno, Akihabara, Shibuya y Shinjuku
//  Vocabulario, personajes, retos, estaciones y misiones.
//  La planta de cada barrio está en layouts.js
// ============================================================

const VOCAB_TEXT_TOKIO = `
@ueno 1
動物園|どうぶつえん|zoo|{動物園|どうぶつえん}で パンダを {見|み}ました。|Vi un panda en el zoo.
パンダ||panda|パンダは {竹|たけ}を {食|た}べます。|Los pandas comen bambú.
ぞう||elefante|ぞうは {鼻|はな}が {長|なが}いです。|Los elefantes tienen la trompa larga.
鼻|はな|nariz|{鼻|はな}が {赤|あか}いですね。|Tienes la nariz roja, ¿eh?
入口|いりぐち|entrada (puerta)|{入口|いりぐち}は あそこです。|La entrada está allí.
出口|でぐち|salida (puerta)|{出口|でぐち}は どこですか。|¿Dónde está la salida?
@ueno 2
猿|さる|mono (animal)|{猿|さる}が {木|き}に {登|のぼ}っています。|El mono está subido al árbol.
チケット||entrada, tique|チケットを {二枚|にまい} {買|か}いました。|Compré dos entradas.
ボート||barca, bote|{池|いけ}で ボートに {乗|の}りました。|Monté en barca en el estanque.
花見|はなみ|ir a ver los cerezos en flor|{上野公園|うえのこうえん}で {花見|はなみ}を します。|Vamos a ver los cerezos en flor al parque de Ueno.
展覧会|てんらんかい|exposición (de arte)|{展覧会|てんらんかい}は {明日|あした}までです。|La exposición es hasta mañana.
骨|ほね|hueso|これは {古|ふる}い {骨|ほね}です。|Este es un hueso antiguo.
@ueno 3
噴水|ふんすい|fuente (con chorros de agua)|{噴水|ふんすい}の {前|まえ}で {会|あ}いましょう。|Quedemos delante de la fuente.
恐竜|きょうりゅう|dinosaurio|{恐竜|きょうりゅう}の {骨|ほね}が {展示|てんじ}されている。|Hay expuestos huesos de dinosaurio.
銅像|どうぞう|estatua de bronce|{公園|こうえん}に {大|おお}きな {銅像|どうぞう}が ある。|En el parque hay una gran estatua de bronce.
画家|がか|pintor/a|{画家|がか}が {池|いけ}を {描|か}いている。|Un pintor está pintando el estanque.
@akihabara 1
ゲーム||videojuego|{弟|おとうと}は ゲームが {好|す}きです。|A mi hermano pequeño le gustan los videojuegos.
アニメ||anime, dibujos animados|{日本|にほん}の アニメを {見|み}ます。|Veo anime japonés.
電気|でんき|electricidad, luz (eléctrica)|{電気|でんき}を つけて ください。|Enciende la luz, por favor.
@akihabara 2
スマホ||móvil, teléfono inteligente|スマホで {写真|しゃしん}を {撮|と}る。|Hago fotos con el móvil.
ロボット||robot|ロボットが {荷物|にもつ}を {運|はこ}んでいる。|Un robot está llevando los paquetes.
ボタン||botón|この ボタンを {押|お}して ください。|Pulse este botón, por favor.
イヤホン||auriculares|イヤホンで {音楽|おんがく}を {聞|き}く。|Escucho música con auriculares.
電池|でんち|pila, batería|{電池|でんち}が {切|き}れました。|Se ha agotado la pila.
@akihabara 3
画面|がめん|pantalla|{画面|がめん}が {暗|くら}くて {見|み}えない。|La pantalla está oscura y no se ve.
部品|ぶひん|pieza, componente|{必要|ひつよう}な {部品|ぶひん}を {探|さが}している。|Estoy buscando las piezas que necesito.
修理|しゅうり|reparación|カメラを {修理|しゅうり}に {出|だ}した。|Llevé la cámara a reparar.
充電|じゅうでん|carga (de una batería)|スマホを {充電|じゅうでん}する。|Cargar el móvil.
中古|ちゅうこ|de segunda mano|{中古|ちゅうこ}の パソコンは {安|やす}い。|Los ordenadores de segunda mano son baratos.
声優|せいゆう|actor o actriz de doblaje|{有名|ゆうめい}な {声優|せいゆう}に {会|あ}った。|Conocí a una famosa actriz de doblaje.
@akihabara 4
電源|でんげん|alimentación, corriente (de un aparato)|{電源|でんげん}を {入|い}れても {動|うご}かない。|Aunque lo encienda, no funciona.
保証書|ほしょうしょ|certificado de garantía|{保証書|ほしょうしょ}を なくさないように {保管|ほかん}する。|Guardar la garantía para no perderla.
@akihabara 5
半導体|はんどうたい|semiconductor|{半導体|はんどうたい}の {不足|ふそく}が {深刻化|しんこくか}している。|La escasez de semiconductores se agrava.
@shibuya 1
ケーキ||tarta, pastel|この ケーキは とても {甘|あま}いです。|Esta tarta es muy dulce.
喫茶店|きっさてん|cafetería|{喫茶店|きっさてん}で {本|ほん}を {読|よ}みます。|Leo un libro en la cafetería.
スカート||falda|{赤|あか}い スカートが ほしいです。|Quiero una falda roja.
ズボン||pantalones|この ズボンは {長|なが}いです。|Estos pantalones son largos.
@shibuya 2
靴下|くつした|calcetines|{靴下|くつした}を {三足|さんぞく} {買|か}った。|Compré tres pares de calcetines.
サイズ||talla, tamaño|もっと {大|おお}きい サイズは ありますか。|¿Tiene una talla más grande?
アクセサリー||accesorios, bisutería|{姉|あね}に アクセサリーを あげた。|Le regalé bisutería a mi hermana mayor.
@shibuya 3
横断歩道|おうだんほどう|paso de peatones|{横断歩道|おうだんほどう}を {渡|わた}る。|Cruzar por el paso de peatones.
待ち合わせ|まちあわせ|cita, quedada en un lugar|{駅|えき}の {前|まえ}で {待|ま}ち{合|あ}わせを する。|Quedar delante de la estación.
髪型|かみがた|peinado|{新|あたら}しい {髪型|かみがた}が {似合|にあ}う。|El nuevo peinado te sienta bien.
試着|しちゃく|acción de probarse ropa|{試着|しちゃく}しても いいですか。|¿Puedo probármelo?
人混み|ひとごみ|muchedumbre, gentío|{人混|ひとご}みの {中|なか}で {友達|ともだち}を {見|み}つけた。|Encontré a mi amigo entre el gentío.
@shibuya 4
忠実|ちゅうじつ|fiel, leal|{主人|しゅじん}に {忠実|ちゅうじつ}な {犬|いぬ}だった。|Era un perro fiel a su dueño.
@shibuya 5
行き交う|いきかう|ir y venir (la gente)|{大勢|おおぜい}の {人|ひと}が {行|い}き{交|か}う {交差点|こうさてん}。|Un cruce por el que va y viene muchísima gente.
@shinjuku 1
ビル||edificio (moderno, de oficinas)|あの {高|たか}い ビルは {何|なん}ですか。|¿Qué es aquel edificio tan alto?
ラーメン||ramen (sopa de fideos)|この {店|みせ}の ラーメンは おいしいです。|El ramen de este local está rico.
カレー||curry|{昼|ひる}ご{飯|はん}は カレーでした。|Almorcé curry.
エレベーター||ascensor|エレベーターは {右|みぎ}です。|El ascensor está a la derecha.
番号|ばんごう|número (que identifica)|{電話|でんわ}{番号|ばんごう}を {教|おし}えて ください。|Dígame su número de teléfono, por favor.
@shinjuku 2
乗り場|のりば|parada, lugar para subir|バスの {乗|の}り{場|ば}は どこですか。|¿Dónde está la parada del autobús?
屋上|おくじょう|azotea|ビルの {屋上|おくじょう}から {富士山|ふじさん}が {見|み}える。|Desde la azotea se ve el monte Fuji.
@shinjuku 3
改札|かいさつ|torniquetes, control de billetes|{改札|かいさつ}の {前|まえ}で {待|ま}っている。|Espero delante de los torniquetes.
番線|ばんせん|vía, andén número…|{電車|でんしゃ}は {二番線|にばんせん}に {来|く}る。|El tren llega por la vía dos.
終電|しゅうでん|último tren (del día)|{終電|しゅうでん}に {間|ま}に{合|あ}った。|Llegué a tiempo al último tren.
夜景|やけい|vista nocturna|{都庁|とちょう}から {夜景|やけい}を {眺|なが}める。|Contemplar la vista nocturna desde la sede del Gobierno.
居酒屋|いざかや|taberna japonesa|{仕事|しごと}の {後|あと}で {居酒屋|いざかや}に {寄|よ}る。|Pasar por la taberna después del trabajo.
残業|ざんぎょう|horas extra|{今日|きょう}も {残業|ざんぎょう}で {遅|おそ}くなる。|Hoy también llegaré tarde por las horas extra.
上司|じょうし|jefe/a, superior|{上司|じょうし}に {相談|そうだん}する。|Consultarlo con el jefe.
同僚|どうりょう|compañero/a de trabajo|{同僚|どうりょう}と {昼食|ちゅうしょく}を {食|た}べる。|Comer con los compañeros de trabajo.
出張|しゅっちょう|viaje de trabajo|{来週|らいしゅう}は {大阪|おおさか}へ {出張|しゅっちょう}する。|La semana que viene voy a Osaka por trabajo.
名刺|めいし|tarjeta de visita|{名刺|めいし}を {交換|こうかん}する。|Intercambiar tarjetas de visita.
@shinjuku 4
都庁|とちょう|sede del Gobierno de Tokio|{都庁|とちょう}の {展望室|てんぼうしつ}は {無料|むりょう}だ。|El mirador de la sede del Gobierno es gratuito.
@shinjuku 5
摩天楼|まてんろう|rascacielos|{摩天楼|まてんろう}が {夜空|よぞら}に {聳|そび}える。|Los rascacielos se alzan hacia el cielo nocturno.
過労|かろう|agotamiento por exceso de trabajo|{過労|かろう}で {倒|たお}れる {人|ひと}が {後|あと}を {絶|た}たない。|No deja de haber gente que cae enferma por exceso de trabajo.
`;

// Palabras que ya existían y encajan mejor en un barrio de Tokio
const TOKYO_WORDS = {
  ueno: '動物 馬 牛 公園 池 石 森 林 草 虫 葉 枝 美術館 博物館 絵 芸術 作品 才能 展示 撮影 入場料 無料 受付 彫刻 植物 生物 観察 生える 飼う 遺跡 発掘',
  akihabara: 'パソコン 電話 ニュース 漫画 小説 音 番組 映画 音楽 科学 研究 工場 機械 技術 情報 発展 商品 価格 宣伝 広告 開店 営業 売り場 品物 割引 壊れる 直す 製造 設備 故障 品質 偽物 本物 専門店',
  shibuya: '服 靴 帽子 シャツ かばん 傘 色 白い 黒い 青い 黄色い 緑 着る 走る 曲がる 会う 約束 信号 交通 髪 似合う 指輪 手袋 下着 若い 世代 流行 派手 地味 交差点 通行 鮮やか 素朴 目立つ 若者 斬新 雑踏 見失う 喧騒',
  shinjuku: '仕事 働く 会社 会社員 駅 切符 地下鉄 急行 運転 乗り換える 遅れる 間に合う 銀行 病院 郵便局 建物 会議 連絡 往復 片道 時刻表 満員 給料 高層 混雑 都市 人口 就職 契約 企業 経営 建設 倒産 景気 事業 融資',
};

const MAPS_TOKIO = {
  // ---------------------------------------------------------- UENO
  ueno: {
    region: 'ueno',
    water: 'El estanque 不忍池 (Shinobazu) está cubierto de lotos en verano.',
    yokai: ['kodama', 'tanuki', 'kitsune'],
    exits: [],
    signs: { parque: ['Parque de {上野|うえの} (Ueno)', '↑ Museo Nacional 東京国立博物館  ·  ← Zoo 動物園 y estanque 不忍池  ·  ↓ Mercado アメ横 (Ameyoko) y estación'] },
    doors: {
      metro: { train: true },
      ryokan: { heal: true, place: 'la posada 旅館 de Ueno', who: 'Okami' },
      zoo: { id: 'zoo', name: 'Taquillera', lines: [{ who: 'Taquillera', jp: '{動物園|どうぶつえん}へ ようこそ！ パンダは {人気|にんき}ですよ。', es: '¡Bienvenido/a al zoo! Los pandas son muy populares.' }, 'El zoo de Ueno es el más antiguo de Japón: abrió en 1882.'], teach: ['v_動物園', 'v_パンダ', 'v_ぞう', 'v_入口', 'v_出口', 'v_猿'] },
      ciencia: { id: 'ciencia', name: 'Científica', lines: [{ who: 'Científica', jp: 'この {骨|ほね}は {恐竜|きょうりゅう}の {骨|ほね}です。', es: 'Este hueso es de dinosaurio.' }, 'En el museo de la ciencia de Ueno hay esqueletos de dinosaurio y una ballena azul en la entrada.'], teach: ['v_骨', 'v_恐竜', 'v_科学'] },
      bentendo: { name: 'Monje del lago', lines: [{ who: 'Monje del lago', jp: 'この {島|しま}の お{寺|てら}は {静|しず}かです。', es: 'El templo de esta isla es tranquilo.' }, 'El 弁天堂 (Bentendō) está dedicado a Benten, diosa de la música y las artes.'] },
      museo: { name: 'Conservadora Aoki', look: 'lady', needs: ['mama', 'pintor'], battle: { flag: 'stamp_ueno', stamp: 'ueno', hp: 6, region: 'ueno', grammar: ['g_aru_iru', 'g_te_iru', 'g_koto_ga_dekiru', 'g_ni_tsuite', 'g_ni_motozuite'] },
        lines: ['Soy Aoki, conservadora del Museo Nacional de Tokio.', 'Aquí guardamos más de cien mil obras de arte. Veamos si tú también guardas bien lo que aprendes.'],
        win: ['¡Magnífico! Aquí tienes el sello de la estación de 上野 (Ueno).', 'Ya puedes ir en tren a 秋葉原 (Akihabara), el barrio de la electrónica.'] },
    },
    npcs: [
      { id: 'mai', name: 'Mai', look: 'kidgirl',
        lines: [{ who: 'Mai', jp: '{噴水|ふんすい}は きれいですね。', es: 'Qué bonita es la fuente, ¿verdad?' }],
        teach: ['v_噴水', 'w_neko'] },
      { id: 'mama', name: 'Madre de Mai', look: 'mama',
        lines: [{ who: 'Madre de Mai', jp: '{池|いけ}で ボートに {乗|の}りました。', es: 'Hemos montado en barca en el estanque.' }],
        teach: ['v_ボート', 'v_池', 'v_鼻'] },
      { id: 'pintor', name: 'Pintor', look: 'painter',
        lines: [{ who: 'Pintor', jp: '{私|わたし}は {画家|がか}です。', es: 'Soy pintor.' }, 'Muchos pintores vienen al parque: la Universidad de Bellas Artes de Tokio está aquí al lado.'],
        teach: ['v_画家', 'v_絵', 'v_展覧会'] },
      { id: 'ameya', name: 'Vendedora', look: 'chefgirl',
        lines: [{ who: 'Vendedora', jp: '{安|やす}いよ、{安|やす}いよ！', es: '¡Barato, barato!' }, 'アメ横 (Ameyoko) fue un mercado de caramelos (飴, ame) después de la guerra. Hoy se vende de todo.'],
        teach: ['v_チケット'] },
      { id: 'jubilado', name: 'Jubilado', look: 'oldman',
        lines: [{ who: 'Jubilado', jp: 'あの {銅像|どうぞう}は {西郷|さいごう}さんです。', es: 'Aquella estatua es la de Saigō.' }, '西郷隆盛 (Saigō Takamori) fue uno de los últimos samuráis. Está paseando a su perro.'],
        teach: ['v_銅像'] },
      { id: 'hanami', name: 'Paseante', look: 'girl',
        lines: [{ who: 'Paseante', jp: '{春|はる}に {花見|はなみ}を します。', es: 'En primavera vengo a ver los cerezos.' }, 'En abril hay más de mil cerezos en flor en este parque.'],
        teach: ['v_花見', 'v_公園'] },
    ],
  },

  // ---------------------------------------------------------- AKIHABARA
  akihabara: {
    region: 'akihabara', yokai: [], exits: [],
    signs: { denki: ['{秋葉原|あきはばら} (Akihabara)', '«La ciudad eléctrica» 電気街: electrónica, anime y videojuegos.', '↖ Santuario 神田明神 (Kanda Myōjin)  ·  → Estación'] },
    doors: {
      metro: { train: true },
      ryokan: { heal: true, place: 'el hostal ホステル de Akihabara', who: 'Okami' },
      electro: { id: 'electro', name: 'Dependiente', lines: [{ who: 'Dependiente', jp: 'いらっしゃいませ！ カメラは {一階|いっかい}です。', es: '¡Bienvenido/a! Las cámaras están en la planta baja.' }, 'Ojo: en Japón 一階 (primer piso) es la planta a pie de calle.'], teach: ['w_kamera', 'w_terebi', 'v_電気', 'v_電池', 'v_充電', 'v_保証書'] },
      arcade: { name: 'Jugadora', lines: [{ who: 'Jugadora', jp: 'この ゲームは {難|むずか}しいです。', es: 'Este juego es difícil.' }, 'En los salones ゲームセンター hay máquinas de ganchos, de ritmo y de lucha.'], teach: ['v_ゲーム', 'v_ボタン', 'v_画面'] },
      manga: { name: 'Librera', lines: [{ who: 'Librera', jp: '{漫画|まんが}は {五階|ごかい}に あります。', es: 'Los mangas están en la quinta planta.' }], teach: ['v_アニメ', 'v_漫画', 'v_声優'] },
      radio: { name: 'Maestro Denji', look: 'geek', needs: ['gamer', 'hakase'], battle: { flag: 'stamp_akihabara', stamp: 'akihabara', hp: 6, region: 'akihabara', grammar: ['g_te_kara', 'g_te_wa_ikenai', 'g_potential', 'g_te_shimau', 'g_kawari', 'g_dokoroka'] },
        lines: ['Soy Denji. Llevo cuarenta años vendiendo componentes de radio en este barrio.', 'Un circuito solo funciona si cada pieza está en su sitio. ¡Con las frases pasa lo mismo!'],
        win: ['¡Conexión perfecta! Aquí tienes el sello de la estación de 秋葉原.', 'La línea 山手線 (Yamanote) te lleva a 渋谷 (Shibuya).'] },
    },
    npcs: [
      { id: 'gamer', name: 'Takumi', look: 'kid',
        lines: [{ who: 'Takumi', jp: 'ゲームが {大好|だいす}きです！', es: '¡Me encantan los videojuegos!' }],
        teach: ['v_中古', 'v_スマホ'] },
      { id: 'hakase', name: 'Ingeniera', look: 'labcoat',
        lines: [{ who: 'Ingeniera', jp: '{新|あたら}しい ロボットを {作|つく}っています。', es: 'Estoy construyendo un robot nuevo.' }],
        teach: ['v_ロボット', 'v_部品', 'v_半導体'] },
      { id: 'mikokanda', name: 'Miko de Kanda', look: 'miko',
        lines: [{ who: 'Miko de Kanda', jp: 'パソコンの お{守|まも}りも ありますよ。', es: 'También tenemos amuletos para el ordenador.' }, '神田明神 (Kanda Myōjin) tiene casi 1.300 años… y es famoso por su amuleto contra averías informáticas.'],
        teach: ['v_故障', 'v_電源'] },
      { id: 'otaku', name: 'Coleccionista', look: 'geek',
        lines: [{ who: 'Coleccionista', jp: 'この {人形|にんぎょう}を {探|さが}していました！', es: '¡Estaba buscando esta figura!' }, 'Los domingos cierran la avenida al tráfico y se puede pasear por el centro.'],
        teach: ['v_イヤホン', 'v_専門店'] },
      { id: 'tecnico', name: 'Técnico', look: 'fisher',
        lines: [{ who: 'Técnico', jp: 'カメラの {修理|しゅうり}は {三日|みっか} かかります。', es: 'Reparar la cámara lleva tres días.' }],
        teach: ['v_修理', 'v_直す', 'v_壊れる'] },
    ],
  },

  // ---------------------------------------------------------- SHIBUYA
  shibuya: {
    region: 'shibuya', yokai: [], exits: [],
    signs: { cruce: ['Cruce de {渋谷|しぶや} (Shibuya)', 'Con el semáforo en verde pueden cruzar hasta tres mil personas a la vez.', '↓ Estación y ハチ公 (Hachikō)  ·  ↑ センター街 (Center-gai)'] },
    doors: {
      metro: { train: true },
      ryokan: { heal: true, place: 'el hotel cápsula カプセルホテル', who: 'Okami' },
      moda: { name: 'Vendedora de moda', lines: [{ who: 'Vendedora de moda', jp: 'この スカートは いかがですか？', es: '¿Qué le parece esta falda?' }], teach: ['v_スカート', 'v_ズボン', 'v_サイズ', 'v_試着', 'v_アクセサリー', 'v_靴下'] },
      disco: { name: 'Vendedor de discos', lines: [{ who: 'Vendedor de discos', jp: 'この {歌|うた}は {今|いま} とても {人気|にんき}です。', es: 'Esta canción está ahora muy de moda.' }], teach: ['v_流行', 'v_若者'] },
      estudio: { name: 'DJ Hana', look: 'teen', needs: ['yumi', 'cafe'], battle: { flag: 'stamp_shibuya', stamp: 'shibuya', hp: 7, region: 'shibuya', grammar: ['g_tai', 'g_ga_hoshii', 'g_te_miru', 'g_yasui', 'g_you_ni_naru', 'g_ni_tsurete', 'g_wo_kikkake'] },
        lines: ['¡Ey! Soy Hana, la DJ de la pantalla gigante del cruce.', '¡Tu japonés tiene que tener ritmo! ¿Hacemos un duelo en directo?'],
        win: ['¡El público está de pie! Toma el sello de la estación de 渋谷.', 'Siguiente parada de la línea 山手線: 新宿 (Shinjuku), la estación con más viajeros del mundo.'] },
    },
    npcs: [
      { id: 'yumi', name: 'Yumi', look: 'teen',
        lines: [{ who: 'Yumi', jp: 'ハチ{公|こう}は {忠実|ちゅうじつ}な {犬|いぬ}でした。', es: 'Hachikō fue un perro fiel.' }, 'Esperó a su dueño en esta estación durante casi diez años, incluso después de su muerte.'],
        teach: ['w_inu', 'w_tomodachi', 'v_待ち合わせ', 'v_忠実'] },
      { id: 'ken', name: 'Ken', look: 'ken',
        lines: [{ who: 'Ken', jp: '{渋谷|しぶや}は {人|ひと}が {多|おお}いですね。', es: 'Cuánta gente hay en Shibuya, ¿eh?' }],
        teach: ['v_人混み', 'v_雑踏', 'v_行き交う'] },
      { id: 'cafe', name: 'Camarera', look: 'waiter',
        lines: [{ who: 'Camarera', jp: '{喫茶店|きっさてん}で {少|すこ}し {休|やす}みませんか？', es: '¿Por qué no descansas un poco en la cafetería?' }],
        teach: ['v_喫茶店', 'w_koohii', 'v_ケーキ'] },
      { id: 'cliente', name: 'Clienta', look: 'suitf',
        lines: [{ who: 'Clienta', jp: 'この {店|みせ}の ケーキは おいしいです。', es: 'Las tartas de este local están ricas.' }],
        teach: ['v_約束'] },
      { id: 'estilista', name: 'Estilista', look: 'rival',
        lines: [{ who: 'Estilista', jp: 'その {髪型|かみがた}、{似合|にあ}っていますよ。', es: 'Ese peinado te sienta bien.' }],
        teach: ['v_髪型', 'v_髪', 'v_似合う'] },
      { id: 'policia', name: 'Agente', look: 'guard',
        lines: [{ who: 'Agente', jp: '{横断歩道|おうだんほどう}を {渡|わた}って ください。', es: 'Cruce por el paso de peatones, por favor.' }],
        teach: ['v_横断歩道', 'v_信号', 'w_basu'] },
    ],
  },

  // ---------------------------------------------------------- SHINJUKU
  shinjuku: {
    region: 'shinjuku', yokai: ['chochin', 'tanuki', 'karakasa'], exits: [],
    water: 'Un estanque del jardín 新宿御苑 (Shinjuku Gyoen).',
    signs: { shinjuku: ['{新宿|しんじゅく} (Shinjuku)', '← Sede del Gobierno de Tokio 都庁  ·  ↓ 歌舞伎町 (Kabukichō)  ·  ↘ Jardín 新宿御苑 (Gyoen)'] },
    doors: {
      metro: { train: true },
      ryokan: { heal: true, place: 'el hotel ホテル de Shinjuku', who: 'Okami' },
      ramen: { id: 'ramen', name: 'Cocinero de ramen', lines: [{ who: 'Cocinero de ramen', jp: 'ラーメンは {九百|きゅうひゃく}{円|えん}です。', es: 'El ramen cuesta 900 yenes.' }, 'En muchos locales se paga antes, en una máquina de tiques junto a la puerta.'], teach: ['v_ラーメン', 'v_カレー', 'v_居酒屋'] },
      oficina: { name: 'Recepcionista', lines: [{ who: 'Recepcionista', jp: '{会議室|かいぎしつ}は {十階|じゅっかい}です。', es: 'La sala de reuniones está en la décima planta.' }], teach: ['v_ビル', 'v_エレベーター', 'v_番号', 'v_会議'] },
      tocho: { name: 'Directora Kuroda', look: 'suitf', needs: ['turista', 'oficinista'], battle: { flag: 'stamp_shinjuku', stamp: 'shinjuku', hp: 8, region: 'shinjuku', grammar: ['g_masen_ka', 'g_mae_ni', 'g_nakereba', 'g_keigo', 'g_hazu', 'g_beki', 'g_zaru_wo_enai'] },
        lines: ['Soy Kuroda, del Gobierno Metropolitano de Tokio.', 'Desde el mirador de la planta 45 se ve toda la ciudad que has recorrido. Demuéstrame lo que has aprendido en ella.'],
        win: ['Impecable. Aquí tienes el sello de la estación de 新宿.', 'Ya conoces Tokio de punta a punta. ¡Tu abuela estaría orgullosa!'] },
    },
    npcs: [
      { id: 'turista', name: 'Excursionista de Hakone', look: 'tourist',
        lines: [{ who: 'Excursionista de Hakone', jp: '{箱根|はこね}の {温泉|おんせん}が {楽|たの}しみです。', es: 'Tengo muchas ganas de ir a las termas de Hakone.' }],
        teach: ['w_hoteru', 'v_乗り場'] },
      { id: 'ekiin', name: 'Jefe de estación', look: 'guard',
        lines: [{ who: 'Jefe de estación', jp: '{改札|かいさつ}は あちらです。', es: 'Los torniquetes están por allí.' }, 'La estación de Shinjuku tiene más de 200 salidas. ¡Es normal perderse!'],
        teach: ['v_改札', 'v_番線', 'v_終電', 'v_駅'] },
      { id: 'oficinista', name: 'Oficinista', look: 'suit',
        lines: [{ who: 'Oficinista', jp: '{今日|きょう}も {残業|ざんぎょう}です。', es: 'Hoy también me toca hacer horas extra.' }],
        teach: ['v_名刺', 'v_残業', 'v_上司', 'v_過労'] },
      { id: 'companera', name: 'Compañera de oficina', look: 'suitf',
        lines: [{ who: 'Compañera de oficina', jp: '{来週|らいしゅう} {大阪|おおさか}へ {出張|しゅっちょう}します。', es: 'La semana que viene voy a Osaka por trabajo.' }],
        teach: ['v_出張', 'v_同僚', 'v_仕事'] },
      { id: 'fotografo', name: 'Fotógrafo', look: 'traveler',
        lines: [{ who: 'Fotógrafo', jp: '{屋上|おくじょう}から {夜景|やけい}を {撮|と}りました。', es: 'He fotografiado la vista nocturna desde la azotea.' }],
        teach: ['v_夜景', 'v_屋上', 'v_都庁', 'v_摩天楼'] },
      { id: 'jardinera', name: 'Jardinera', look: 'oldlady',
        lines: [{ who: 'Jardinera', jp: 'この {庭|にわ}は とても {静|しず}かでしょう？', es: '¿A que este jardín es muy tranquilo?' }, '新宿御苑 (Shinjuku Gyoen) fue un jardín de la familia imperial. Por la noche se esconden aquí algunos yōkai…'] },
    ],
  },
};

// ---------- ESTACIONES: cada una se abre con el sello de la anterior ----------
const STATIONS = [
  { map: 'asakusa', jp: '{浅草|あさくさ}', name: 'Asakusa' },
  { map: 'ueno', jp: '{上野|うえの}', name: 'Ueno' },
  { map: 'akihabara', jp: '{秋葉原|あきはばら}', name: 'Akihabara', need: 'stamp_ueno' },
  { map: 'shibuya', jp: '{渋谷|しぶや}', name: 'Shibuya', need: 'stamp_akihabara' },
  { map: 'shinjuku', jp: '{新宿|しんじゅく}', name: 'Shinjuku', need: 'stamp_shibuya' },
];
const arrival = s => ({ who: 'Megafonía', jp: `{次|つぎ}は ${s.jp}、${s.jp}です。`, es: `Próxima parada: ${s.name}.` });

// ---------- MISIONES ----------
// giver: quien la encarga. steps: a quién hay que ver (at), qué dice y qué hay que entender.
// En ask, la primera opción es la correcta; la frase en japonés se enseña sin traducir hasta acertar.
const QUESTS = [
  { id: 'mama', map: 'ueno', giver: 'mai', title: 'La niña perdida', reward: 'Dibujo de un panda',
    offer: { jp: '{母|はは}が いません…。{母|はは}は {赤|あか}い {帽子|ぼうし}の {人|ひと}です。', es: 'No encuentro a mi madre… Es la del sombrero rojo.', q: '¿Cómo reconocerás a su madre?', o: ['Lleva un sombrero rojo', 'Lleva un bolso rojo', 'Lleva un sombrero negro', 'Lleva un paraguas rojo'] },
    steps: [
      { at: 'mama', hint: 'Busca en el parque a la mujer del sombrero rojo.', ask: { jp: '{娘|むすめ}の マイは どこに いますか？', es: '¿Dónde está mi hija Mai?', q: 'Mai está junto a la fuente. ¿Qué le respondes?', o: ['{噴水|ふんすい}の {前|まえ}に います。', '{噴水|ふんすい}を {飲|の}みます。', '{動物園|どうぶつえん}が {好|す}きです。', '{昨日|きのう} {来|き}ました。'] } },
      { at: 'mai', hint: 'Vuelve con Mai, junto a la fuente.', end: { jp: 'ありがとう！ これ、どうぞ。', es: '¡Gracias! Toma, para ti.' } },
    ] },
  { id: 'pintor', map: 'ueno', giver: 'pintor', title: 'El azul del estanque', reward: 'Cuadro del estanque Shinobazu',
    offer: { jp: '{池|いけ}の {絵|え}を {描|か}きたいですが、{青|あお}い ペンが ありません。{二|ふた}つ {買|か}って きて ください。', es: 'Quiero pintar el estanque, pero no tengo bolígrafos azules. Cómprame dos, por favor.', q: '¿Qué te pide?', o: ['Dos bolígrafos azules', 'Dos bolígrafos rojos', 'Un cuadro del estanque', 'Dos hojas de papel azul'] },
    steps: [
      { at: 'ameya', hint: 'Compra los bolígrafos en el mercado アメ横, junto a la estación.', ask: { jp: '{青|あお}い ペンは {一|ひと}つ {三百|さんびゃく}{円|えん}です。', es: 'Los bolígrafos azules cuestan 300 yenes cada uno.', q: 'Compras dos. ¿Cuánto pagas?', o: ['600 yenes', '300 yenes', '800 yenes', '6000 yenes'] } },
      { at: 'pintor', hint: 'Llévale los bolígrafos al pintor.', end: { jp: 'とても きれいな {色|いろ}ですね。ありがとうございます！', es: 'Qué color tan bonito. ¡Muchas gracias!' } },
    ] },
  { id: 'gamer', map: 'akihabara', giver: 'gamer', title: 'La consola no enciende', reward: 'Cartucho retro',
    offer: { jp: 'ゲームが {動|うご}きません。{新|あたら}しい {電池|でんち}が ほしいです。', es: 'La consola no funciona. Necesito una pila nueva.', q: '¿Qué necesita Takumi?', o: ['Una pila nueva', 'Un juego nuevo', 'Un móvil nuevo', 'Una pantalla nueva'] },
    steps: [
      { at: 'electro', hint: 'Pregunta en la tienda de electrónica (cortina azul, en la avenida).', ask: { jp: '{電池|でんち}は {三階|さんがい}に あります。エレベーターの {隣|となり}です。', es: 'Las pilas están en la tercera planta, al lado del ascensor.', q: '¿Dónde están las pilas?', o: ['En la tercera planta, al lado del ascensor', 'En la segunda planta, al lado del ascensor', 'En la tercera planta, detrás de las cámaras', 'En la planta baja, delante de la entrada'] } },
      { at: 'gamer', hint: 'Llévale la pila a Takumi.', end: { jp: '{動|うご}いた！ {本当|ほんとう}に ありがとう！', es: '¡Funciona! ¡Muchísimas gracias!' } },
    ] },
  { id: 'hakase', map: 'akihabara', giver: 'hakase', title: 'Una entrega para el santuario', reward: 'Robot en miniatura',
    offer: { jp: 'この {荷物|にもつ}を {神社|じんじゃ}の {巫女|みこ}さんに {渡|わた}して ください。{六時|ろくじ}までに お{願|ねが}いします。', es: 'Entrega este paquete a la miko del santuario, por favor. Antes de las seis.', q: '¿Qué tienes que hacer?', o: ['Llevar el paquete al santuario antes de las 6', 'Recoger un paquete en el santuario a las 6', 'Llevar el paquete al santuario a partir de las 9', 'Llevar el paquete a la estación antes de las 6'] },
    steps: [
      { at: 'mikokanda', hint: 'La miko está en el santuario 神田明神, al noroeste.', ask: { jp: 'ありがとうございます。{誰|だれ}からの {荷物|にもつ}ですか？', es: 'Muchas gracias. ¿De quién es el paquete?', q: '¿Qué le respondes?', o: ['ロボットを {作|つく}っている {人|ひと}からです。', '{六時|ろくじ}からです。', '{駅|えき}から {歩|ある}きました。', 'とても {重|おも}いです。'] } },
      { at: 'hakase', hint: 'Vuelve con la ingeniera.', end: { jp: '{早|はや}かったですね！ {助|たす}かりました。', es: '¡Qué rapidez! Me has salvado.' } },
    ] },
  { id: 'yumi', map: 'shibuya', giver: 'yumi', title: 'Cita en Hachikō', reward: 'Llavero de Hachikō',
    offer: { jp: '{友達|ともだち}の ケンを {待|ま}っていますが、{来|き}ません。{白|しろ}い シャツを {着|き}て、{眼鏡|めがね}を かけています。', es: 'Estoy esperando a mi amigo Ken, pero no viene. Lleva camisa blanca y gafas.', q: '¿Cómo es Ken?', o: ['Lleva camisa blanca y gafas', 'Lleva camisa negra y gafas', 'Lleva camisa blanca y sombrero', 'Lleva zapatos blancos y gafas'] },
    steps: [
      { at: 'ken', hint: 'Busca a Ken por las calles al norte del cruce.', ask: { jp: '{道|みち}に {迷|まよ}いました。ハチ{公|こう}へは どう {行|い}けば いいですか？', es: 'Me he perdido. ¿Cómo puedo llegar a Hachikō?', q: 'Hachikō está al otro lado del cruce. ¿Qué le dices?', o: ['{交差点|こうさてん}を {渡|わた}って ください。', '{交差点|こうさてん}で {寝|ね}て ください。', 'ハチ{公|こう}は {犬|いぬ}です。', '{電車|でんしゃ}で {来|き}ました。'] } },
      { at: 'yumi', hint: 'Avisa a Yumi, junto a la estatua.', end: { jp: 'ケンに {会|あ}えましたか？ よかった！ ありがとう！', es: '¿Has encontrado a Ken? ¡Menos mal! ¡Gracias!' } },
    ] },
  { id: 'cafe', map: 'shibuya', giver: 'cafe', title: 'Camarero por un día', reward: 'Vale para una tarta',
    offer: { jp: '{今日|きょう}は とても {忙|いそが}しいです。あの お{客|きゃく}さんの {注文|ちゅうもん}を {聞|き}いて きて ください。', es: 'Hoy estamos muy ocupados. Ve a tomar nota a aquella clienta, por favor.', q: '¿Qué te pide?', o: ['Tomar nota a la clienta', 'Cobrar a la clienta', 'Limpiar la mesa', 'Preparar el café'] },
    steps: [
      { at: 'cliente', hint: 'La clienta está cerca de la cafetería, con traje.', ask: { jp: '{冷|つめ}たい コーヒーを {一|ひと}つと、ケーキを {二|ふた}つ お{願|ねが}いします。', es: 'Un café frío y dos tartas, por favor.', q: '¿Qué ha pedido?', o: ['Un café frío y dos tartas', 'Dos cafés fríos y una tarta', 'Un café caliente y dos tartas', 'Un café frío y tres tartas'] } },
      { at: 'cafe', hint: 'Dile el pedido a la camarera.', ask: { jp: 'ご{注文|ちゅうもん}は {何|なん}でしたか？', es: '¿Qué ha pedido?', q: 'Repite el pedido: un café frío y dos tartas.', o: ['{冷|つめ}たい コーヒー {一|ひと}つと ケーキ {二|ふた}つです。', '{熱|あつ}い コーヒー {一|ひと}つと ケーキ {二|ふた}つです。', '{冷|つめ}たい コーヒー {二|ふた}つと ケーキ {一|ひと}つです。', '{冷|つめ}たい お{茶|ちゃ} {一|ひと}つと ケーキ {二|ふた}つです。'] }, end: { jp: '{完璧|かんぺき}です！ ここで {働|はたら}きませんか？', es: '¡Perfecto! ¿No quieres trabajar aquí?' } },
    ] },
  { id: 'turista', map: 'shinjuku', giver: 'turista', title: 'El andén correcto', reward: 'Postal de Hakone',
    offer: { jp: '{箱根|はこね}へ {行|い}きたいですが、{何番線|なんばんせん}か {分|わ}かりません。{駅員|えきいん}さんに {聞|き}いて くれませんか？', es: 'Quiero ir a Hakone, pero no sé de qué vía sale. ¿Se lo preguntas al empleado de la estación?', q: '¿Qué quiere saber?', o: ['De qué vía sale el tren a Hakone', 'Cuánto cuesta el tren a Hakone', 'Dónde hay un hotel en Hakone', 'A qué hora abre la estación'] },
    steps: [
      { at: 'ekiin', hint: 'Pregunta al jefe de estación, delante de la estación.', ask: { jp: '{箱根|はこね}は {二番線|にばんせん}です。{次|つぎ}の {電車|でんしゃ}は {三時|さんじ} {十五分|じゅうごふん}に {出|で}ます。', es: 'Hakone, vía dos. El próximo tren sale a las tres y cuarto.', q: '¿De dónde y cuándo sale?', o: ['Vía 2, a las 3:15', 'Vía 3, a las 2:15', 'Vía 2, a las 3:50', 'Vía 5, a las 3:15'] } },
      { at: 'turista', hint: 'Cuéntaselo a quien va a Hakone.', ask: { jp: 'どうでしたか？', es: '¿Qué tal ha ido?', q: 'Dile la vía y la hora.', o: ['{二番線|にばんせん}で、{三時|さんじ} {十五分|じゅうごふん}です。', '{三番線|さんばんせん}で、{二時|にじ} {十五分|じゅうごふん}です。', '{二番線|にばんせん}で、{五時|ごじ} {十三分|じゅうさんぷん}です。', '{二階|にかい}で、{三千|さんぜん}{円|えん}です。'] }, end: { jp: '{間|ま}に{合|あ}います！ ありがとうございました！', es: '¡Llego a tiempo! ¡Muchas gracias!' } },
    ] },
  { id: 'oficinista', map: 'shinjuku', giver: 'oficinista', title: 'Las tarjetas olvidadas', reward: 'Tarjeta de visita con tu nombre',
    offer: { jp: 'ラーメン{屋|や}に {名刺|めいし}を {忘|わす}れて しまいました。{会議|かいぎ}の {前|まえ}に {取|と}って きて くれませんか？', es: 'Me he dejado las tarjetas de visita en el local de ramen. ¿Podrías traérmelas antes de la reunión?', q: '¿Qué ha olvidado y dónde?', o: ['Las tarjetas de visita, en el local de ramen', 'Las tarjetas de visita, en la sala de reuniones', 'La cartera, en el local de ramen', 'El móvil, en la estación'] },
    steps: [
      { at: 'ramen', hint: 'El local de ramen está en 歌舞伎町, pasado el arco rojo.', ask: { jp: '{名刺|めいし}ですか？ ああ、{椅子|いす}の {下|した}に ありましたよ。', es: '¿Unas tarjetas? Ah, sí, estaban debajo de la silla.', q: '¿Dónde estaban las tarjetas?', o: ['Debajo de la silla', 'Encima de la mesa', 'Encima de la silla', 'Detrás de la puerta'] } },
      { at: 'oficinista', hint: 'Llévale las tarjetas al oficinista.', end: { jp: 'おかげで {会議|かいぎ}に {間|ま}に{合|あ}います。{本当|ほんとう}に {助|たす}かりました。', es: 'Gracias a ti llego a la reunión. De verdad, me has salvado.' } },
    ] },
];
