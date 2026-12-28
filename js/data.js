'use strict';
// ============================================================
//  DATOS DE APRENDIZAJE — Kotoba no Tabi (言葉の旅)
//  Marcado japonés: {漢字|かな} => furigana (ruby)
// ============================================================

const LEVELS = [
  { name: 'Principiante (desde cero)', tag: 'Kana' },
  { name: 'Básico', tag: 'N5' },
  { name: 'Elemental', tag: 'N4' },
  { name: 'Intermedio', tag: 'N3' },
  { name: 'Avanzado', tag: 'N2' },
  { name: 'Maestría', tag: 'N1' },
];

// ---------- HISTORIA: la carta de la abuela (un fragmento por examen aprobado) ----------
const STORY = [
  { who: 'Sakura', es: 'Así que has venido a Japón con esta carta de tu abuela... Déjame verla.' },
  { who: 'Sakura', es: 'De joven recorrió todo el país, y te lo cuenta aquí. Pero está escrita en un japonés cada vez más difícil: para leerla entera hace falta el <b>N1</b>, el nivel más alto del examen oficial (日本語能力試験, JLPT).' },
  { who: 'Sakura', es: 'Ese será tu objetivo: seguir sus pasos por todo Japón y aprobar los exámenes, del N5 al <b>N1</b>. Con cada aprobado podrás leer un fragmento más.' },
  { who: 'Sakura', es: 'Ella escribió además un <b>cuaderno de viaje</b>, pero sus páginas están repartidas por el país. Las guardan los <b>cronistas</b>, en templos, castillos y museos: te las darán si entiendes la historia de cada lugar. La primera es <b>Kiku</b>, junto al Sensō-ji. Búscala: lleva un <b>!</b> rojo encima.' },
];
const LETTER = [
  { jp: 'わたしの だいすきな まごへ。', es: 'Para mi nieto o nieta, a quien tanto quiero.' },
  { jp: '{私|わたし}は {若|わか}い とき、{日本|にほん}を {旅行|りょこう}しました。とても {楽|たの}しかったです。', es: 'De joven viajé por Japón. Fue muy divertido.' },
  { jp: '{浅草|あさくさ}で {買|か}った {切符|きっぷ}を、{今|いま}でも {大切|たいせつ}に しています。', es: 'Todavía guardo con cariño el billete que compré en Asakusa.' },
  { jp: '{言葉|ことば}が {分|わ}からなくても、{町|まち}の {人々|ひとびと}は いつも {優|やさ}しく {助|たす}けてくれました。', es: 'Aunque no entendía el idioma, la gente siempre me ayudó con amabilidad.' },
  { jp: '{言葉|ことば}を {学|まな}ぶにつれて、{私|わたし}の {世界|せかい}は {少|すこ}しずつ {広|ひろ}がっていきました。', es: 'A medida que aprendía el idioma, mi mundo se fue ensanchando poco a poco.' },
  { jp: 'この {手紙|てがみ}を {自力|じりき}で {読|よ}めた あなたの {努力|どりょく}は、{称賛|しょうさん}に {値|あたい}します。さあ、{今度|こんど}は あなたの {旅|たび}を {聞|き}かせてください。', es: 'Que hayas podido leer esta carta por ti mismo o misma merece toda mi admiración. Ahora te toca a ti: cuéntame tu viaje.' },
];

const RANKS = ['Turista', 'Viajero', 'Peregrino', 'Explorador', 'Erudito', 'Sensei'];

const REGIONS = {
  asakusa: { name: 'Asakusa', jp: '{浅草|あさくさ}', pref: 'Tokio', order: 0 },
  ueno:      { name: 'Tokio · Ueno', jp: '{上野|うえの}', pref: 'Tokio', order: .2, city: 'asakusa' },
  akihabara: { name: 'Tokio · Akihabara', jp: '{秋葉原|あきはばら}', pref: 'Tokio', order: .4, city: 'asakusa' },
  shibuya:   { name: 'Tokio · Shibuya', jp: '{渋谷|しぶや}', pref: 'Tokio', order: .6, city: 'asakusa' },
  shinjuku:  { name: 'Tokio · Shinjuku', jp: '{新宿|しんじゅく}', pref: 'Tokio', order: .8, city: 'asakusa' },
  tokaido: { name: 'Ruta Tōkaidō', jp: '{東海道|とうかいどう}', pref: 'Shizuoka · vista al Fuji', order: 1 },
  kyoto:   { name: 'Kioto · Fushimi Inari', jp: '{伏見稲荷|ふしみいなり}', pref: 'Kioto', order: 2 },
  osaka:   { name: 'Osaka · Dōtonbori', jp: '{道頓堀|どうとんぼり}', pref: 'Osaka', order: 3 },
  hiroshima: { name: 'Hiroshima · Parque de la Paz', jp: '{広島|ひろしま}', pref: 'Hiroshima', order: 4 },
  miyajima:  { name: 'Miyajima · Itsukushima', jp: '{宮島|みやじま}', pref: 'Hiroshima · isla sagrada', order: 5 },
};

Object.assign(REGIONS, REGIONS_JAPON);

const N_A_S = 'sapporo hakodate aomori hiraizumi sendai nikko asakusa yokohama kamakura hakone tokaido kanazawa shirakawa takayama nagoya ise kyoto nara koyasan osaka kobe himeji izumo hiroshima miyajima matsuyama fukuoka nagasaki kumamoto yakushima naha'.split(' '); // de norte a sur
// Puntos del mapa de Japón (small: sin rótulo, para que no se pisen)
const WORLD = [
  ['sapporo', 'Sapporo', '札幌', 190, 22], ['sendai', 'Sendai', '仙台', 178, 72], ['nikko', 'Nikkō', '日光', 165, 86, 1], ['asakusa', 'Tokio (12 barrios)', '東京', 166, 96], ['kamakura', 'Kamakura', '鎌倉', 163, 103, 1],
  ['tokaido', 'Tōkaidō · Fuji', '東海道', 152, 102, 1], ['kanazawa', 'Kanazawa', '金沢', 135, 92], ['shirakawa', 'Shirakawa-gō', '白川郷', 139, 97, 1], ['takayama', 'Takayama', '高山', 145, 95, 1], ['nagoya', 'Nagoya', '名古屋', 139, 104],
  ['kyoto', 'Kioto (3 zonas)', '京都', 126, 106, 0, 9], ['nara', 'Nara', '奈良', 126, 113, 1], ['osaka', 'Osaka (2 zonas)', '大阪', 119, 112, 1], ['hiroshima', 'Hiroshima', '広島', 98, 112], ['miyajima', 'Miyajima', '宮島', 92, 118, 1], ['fukuoka', 'Fukuoka', '福岡', 70, 124], ['naha', 'Okinawa', '沖縄', 30, 150],
  ['yokohama', 'Yokohama', '横浜', 168, 101, 1], ['hakone', 'Hakone', '箱根', 158, 104, 1], ['ise', 'Ise', '伊勢', 134, 112, 1], ['kobe', 'Kobe', '神戸', 113, 113, 1], ['himeji', 'Himeji', '姫路', 107, 111, 1], ['matsuyama', 'Matsuyama', '松山', 107, 126, 1], ['nagasaki', 'Nagasaki', '長崎', 63, 133], ['hakodate', 'Hakodate', '函館', 178, 34],
  ['aomori', 'Aomori', '青森', 180, 48], ['hiraizumi', 'Hiraizumi', '平泉', 181, 62, 1], ['koyasan', 'Kōya-san', '高野山', 122, 119, 1], ['izumo', 'Izumo', '出雲', 104, 107, 1], ['kumamoto', 'Kumamoto', '熊本', 74, 131, 1], ['yakushima', 'Yakushima', '屋久島', 74, 156, 1],
].map(([id, name, jp, x, y, small, dy = 0]) => ({ id, name, jp, x, y, small, dy }))
  .sort((a, b) => N_A_S.indexOf(a.id) - N_A_S.indexOf(b.id));

const STAMPS = [
  { id: 'ueno', kanji: '上野', name: 'Estación de Ueno', place: 'Ueno, Tokio', eki: true },
  { id: 'akihabara', kanji: '秋葉原', name: 'Estación de Akihabara', place: 'Akihabara, Tokio', eki: true },
  { id: 'shibuya', kanji: '渋谷', name: 'Estación de Shibuya', place: 'Shibuya, Tokio', eki: true },
  { id: 'shinjuku', kanji: '新宿', name: 'Estación de Shinjuku', place: 'Shinjuku, Tokio', eki: true },
  { id: 'asakusa', kanji: '浅草寺', name: 'Sensō-ji', place: 'Asakusa, Tokio' },
  { id: 'kyoto', kanji: '稲荷', name: 'Fushimi Inari', place: 'Kioto' },
  { id: 'osaka', kanji: '道頓堀', name: 'Dōtonbori', place: 'Osaka' },
  { id: 'hiroshima', kanji: '厳島', name: 'Itsukushima', place: 'Miyajima, Hiroshima' },
  ...STAMPS_JAPON,
];

// ---------- KANA (hiragana) ----------
// [fila, sílabas, romaji, región]; un número tras el romaji distingue homófonas (ぢ = ji2)
const KANA_ROWS = [
  ['a', 'あいうえお', 'a i u e o', 'asakusa'],
  ['ka', 'かきくけこ', 'ka ki ku ke ko', 'asakusa'],
  ['sa', 'さしすせそ', 'sa shi su se so', 'tokaido'],
  ['ta', 'たちつてと', 'ta chi tsu te to', 'tokaido'],
  ['na', 'なにぬねの', 'na ni nu ne no', 'kyoto'],
  ['ha', 'はひふへほ', 'ha hi fu he ho', 'kyoto'],
  ['ma', 'まみむめも', 'ma mi mu me mo', 'osaka'],
  ['ya', 'やゆよ', 'ya yu yo', 'osaka'],
  ['ra', 'らりるれろ', 'ra ri ru re ro', 'osaka'],
  ['wa', 'わをん', 'wa wo n', 'osaka'],
  // con dakuten (゛) y handakuten (゜)
  ['ga', 'がぎぐげご', 'ga gi gu ge go', 'asakusa'],
  ['za', 'ざじずぜぞ', 'za ji zu ze zo', 'tokaido'],
  ['da', 'だぢづでど', 'da ji2 zu2 de do', 'tokaido'],
  ['ba', 'ばびぶべぼ', 'ba bi bu be bo', 'kyoto'],
  ['pa', 'ぱぴぷぺぽ', 'pa pi pu pe po', 'kyoto'],
  // combinaciones con ゃ ゅ ょ pequeñas
  ['kya', 'きゃ きゅ きょ', 'kya kyu kyo', 'osaka'],
  ['sha', 'しゃ しゅ しょ', 'sha shu sho', 'osaka'],
  ['cha', 'ちゃ ちゅ ちょ', 'cha chu cho', 'osaka'],
  ['nya', 'にゃ にゅ にょ', 'nya nyu nyo', 'osaka'],
  ['hya', 'ひゃ ひゅ ひょ', 'hya hyu hyo', 'osaka'],
  ['mya', 'みゃ みゅ みょ', 'mya myu myo', 'osaka'],
  ['rya', 'りゃ りゅ りょ', 'rya ryu ryo', 'osaka'],
  ['gya', 'ぎゃ ぎゅ ぎょ', 'gya gyu gyo', 'osaka'],
  ['ja', 'じゃ じゅ じょ', 'ja ju jo', 'osaka'],
  ['bya', 'びゃ びゅ びょ', 'bya byu byo', 'osaka'],
  ['pya', 'ぴゃ ぴゅ ぴょ', 'pya pyu pyo', 'osaka'],
  ['tsu', 'っ', 'xtsu', 'osaka'],
];
// ---------- KANA (katakana: palabras extranjeras) ----------
const KATA_ROWS = [
  ['K-a', 'アイウエオ', 'a i u e o', 'hiroshima'],
  ['K-ka', 'カキクケコ', 'ka ki ku ke ko', 'hiroshima'],
  ['K-sa', 'サシスセソ', 'sa shi su se so', 'hiroshima'],
  ['K-ta', 'タチツテト', 'ta chi tsu te to', 'hiroshima'],
  ['K-na', 'ナニヌネノ', 'na ni nu ne no', 'hiroshima'],
  ['K-ha', 'ハヒフヘホ', 'ha hi fu he ho', 'miyajima'],
  ['K-ma', 'マミムメモ', 'ma mi mu me mo', 'miyajima'],
  ['K-ya', 'ヤユヨ', 'ya yu yo', 'miyajima'],
  ['K-ra', 'ラリルレロ', 'ra ri ru re ro', 'miyajima'],
  ['K-wa', 'ワヲン', 'wa wo n', 'miyajima'],
  ['K-ga', 'ガギグゲゴ', 'ga gi gu ge go', 'hiroshima'],
  ['K-za', 'ザジズゼゾ', 'za ji zu ze zo', 'hiroshima'],
  ['K-da', 'ダデド', 'da de do', 'hiroshima'],
  ['K-ba', 'バビブベボ', 'ba bi bu be bo', 'miyajima'],
  ['K-pa', 'パピプペポ', 'pa pi pu pe po', 'miyajima'],
  ['K-kya', 'キャ キュ キョ', 'kya kyu kyo', 'miyajima'],
  ['K-sha', 'シャ シュ ショ', 'sha shu sho', 'miyajima'],
  ['K-cha', 'チャ チュ チョ', 'cha chu cho', 'miyajima'],
  ['K-nya', 'ニャ ニュ ニョ', 'nya nyu nyo', 'miyajima'],
  ['K-hya', 'ヒャ ヒュ ヒョ', 'hya hyu hyo', 'miyajima'],
  ['K-mya', 'ミャ ミュ ミョ', 'mya myu myo', 'miyajima'],
  ['K-rya', 'リャ リュ リョ', 'rya ryu ryo', 'miyajima'],
  ['K-gya', 'ギャ ギュ ギョ', 'gya gyu gyo', 'miyajima'],
  ['K-ja', 'ジャ ジュ ジョ', 'ja ju jo', 'miyajima'],
  ['K-bya', 'ビャ ビュ ビョ', 'bya byu byo', 'miyajima'],
  ['K-pya', 'ピャ ピュ ピョ', 'pya pyu pyo', 'miyajima'],
  // sonidos extranjeros
  ['K-fa', 'ファ フィ フェ フォ ウィ', 'fa fi fe fo wi', 'miyajima'],
  ['K-ti', 'ティ ディ シェ チェ ジェ', 'ti di she che je', 'miyajima'],
  ['K-tsu', 'ッー', 'xtsu xbar', 'miyajima'],
];
// Signos que no suenan solos: se preguntan dentro de una palabra
// qs: [palabra, significado, lectura correcta, ...falsas]
const KANA_MARKS = {
  k_xtsu: { romaji: '(pausa)', es: 'pausa breve: dobla la consonante que sigue', ex: 'きって', exEs: 'kitte = sello. Sin っ, きて (kite) es «ven».',
    qs: [['きって', 'sello', 'kitte', 'kite', 'kitsute', 'kiitte'], ['がっこう', 'escuela', 'gakkō', 'gakō', 'gatsukō', 'gankō'], ['ざっし', 'revista', 'zasshi', 'zashi', 'zatsushi', 'zanshi'], ['きっぷ', 'billete', 'kippu', 'kipu', 'kitsupu', 'kinpu'], ['にっき', 'diario', 'nikki', 'niki', 'nitsuki', 'ninki']] },
  kt_xtsu: { romaji: '(pausa)', es: 'pausa breve: dobla la consonante que sigue', ex: 'ベッド', exEs: 'beddo = cama',
    qs: [['ベッド', 'cama', 'beddo', 'bedo', 'betsudo', 'bendo'], ['コップ', 'vaso', 'koppu', 'kopu', 'kotsupu', 'konpu'], ['サッカー', 'fútbol', 'sakkā', 'sakā', 'satsukā', 'sankā'], ['ポケット', 'bolsillo', 'poketto', 'poketo', 'poketsuto', 'pokento']] },
  kt_xbar: { romaji: '(vocal larga)', es: 'alarga la vocal anterior', ex: 'ビール', exEs: 'bīru = cerveza. Sin ー, ビル (biru) es «edificio».',
    qs: [['ビール', 'cerveza', 'bīru', 'biru', 'birū', 'birru'], ['ケーキ', 'pastel', 'kēki', 'keki', 'kekī', 'kekki'], ['コーヒー', 'café', 'kōhī', 'kohi', 'kohhi', 'kōhi'], ['カレー', 'curry', 'karē', 'kare', 'kāre', 'karre']] },
};

// ---------- VOCABULARIO ----------
// [id, japonés, lectura, romaji, español, nivel(0-5), región, ejemplo jp, ejemplo es]
const VOCAB_RAW = [
  // --- Asakusa (Tokio) ---
  ['w_konnichiwa', 'こんにちは', 'こんにちは', 'konnichiwa', 'hola / buenas tardes', 0, 'asakusa', '{先生|せんせい}、こんにちは！', '¡Hola, profesora!'],
  ['w_ohayou', 'おはようございます', 'おはようございます', 'ohayō gozaimasu', 'buenos días', 0, 'asakusa', 'みなさん、おはようございます。', 'Buenos días a todos.'],
  ['w_arigatou', 'ありがとう', 'ありがとう', 'arigatō', 'gracias', 0, 'asakusa', 'ありがとうございます！', '¡Muchas gracias!'],
  ['w_sumimasen', 'すみません', 'すみません', 'sumimasen', 'perdón / disculpe', 0, 'asakusa', 'すみません、{駅|えき}は どこですか。', 'Disculpe, ¿dónde está la estación?'],
  ['w_hai', 'はい', 'はい', 'hai', 'sí', 0, 'asakusa', 'はい、そうです。', 'Sí, así es.'],
  ['w_iie', 'いいえ', 'いいえ', 'iie', 'no', 0, 'asakusa', 'いいえ、ちがいます。', 'No, no es así.'],
  ['w_ichi', '一', 'いち', 'ichi', 'uno (1)', 0, 'asakusa', '{一|ひと}つ ください。', 'Uno, por favor.'],
  ['w_ni', '二', 'に', 'ni', 'dos (2)', 0, 'asakusa', '', ''],
  ['w_san', '三', 'さん', 'san', 'tres (3)', 0, 'asakusa', '', ''],
  ['w_watashi', '私', 'わたし', 'watashi', 'yo', 1, 'asakusa', '{私|わたし}は {学生|がくせい}です。', 'Yo soy estudiante.'],
  ['w_hito', '人', 'ひと', 'hito', 'persona', 1, 'asakusa', '{人|ひと}が {多|おお}いですね。', 'Hay mucha gente, ¿eh?'],
  ['w_tera', '寺', 'てら', 'tera', 'templo budista', 1, 'asakusa', '{浅草寺|せんそうじ}は {古|ふる}い お{寺|てら}です。', 'Sensō-ji es un templo antiguo.'],
  ['w_mon', '門', 'もん', 'mon', 'puerta / portal', 1, 'asakusa', '{大|おお}きい {門|もん}ですね。', 'Qué puerta tan grande.'],
  ['w_mise', '店', 'みせ', 'mise', 'tienda', 1, 'asakusa', 'この {店|みせ}は {安|やす}いです。', 'Esta tienda es barata.'],
  ['w_tokyo', '東京', 'とうきょう', 'Tōkyō', 'Tokio', 1, 'asakusa', '{東京|とうきょう}に {住|す}んでいます。', 'Vivo en Tokio.'],
  ['w_gakusei', '学生', 'がくせい', 'gakusei', 'estudiante', 1, 'asakusa', '', ''],
  ['w_sensei', '先生', 'せんせい', 'sensei', 'profesor/a, maestro/a', 1, 'asakusa', 'さくら{先生|せんせい}は やさしいです。', 'La profesora Sakura es amable.'],
  ['w_namae', '名前', 'なまえ', 'namae', 'nombre', 1, 'asakusa', 'お{名前|なまえ}は？', '¿Cómo te llamas?'],
  ['w_kaminari', '雷', 'かみなり', 'kaminari', 'trueno', 2, 'asakusa', '{雷門|かみなりもん}は {有名|ゆうめい}です。', 'Kaminarimon es famosa.'],
  ['w_kankou', '観光', 'かんこう', 'kankō', 'turismo', 2, 'asakusa', '{浅草|あさくさ}で {観光|かんこう}します。', 'Hago turismo en Asakusa.'],
  ['w_nigiyaka', '賑やか', 'にぎやか', 'nigiyaka', 'animado, bullicioso', 2, 'asakusa', '{仲見世|なかみせ}は {賑|にぎ}やかです。', 'Nakamise es muy animada.'],
  ['w_shoutengai', '商店街', 'しょうてんがい', 'shōtengai', 'calle comercial', 3, 'asakusa', '', ''],
  ['w_dentou', '伝統', 'でんとう', 'dentō', 'tradición', 3, 'asakusa', '{伝統的|でんとうてき}な お{祭|まつ}り', 'Un festival tradicional'],
  ['w_sanpai', '参拝', 'さんぱい', 'sanpai', 'visitar un templo para rezar', 3, 'asakusa', '{朝|あさ} {早|はや}く {参拝|さんぱい}した。', 'Fui a rezar al templo temprano.'],
  ['w_keidai', '境内', 'けいだい', 'keidai', 'recinto de un templo/santuario', 4, 'asakusa', '{境内|けいだい}は {禁煙|きんえん}です。', 'Prohibido fumar en el recinto.'],

  // --- Tōkaidō (ruta, monte Fuji) ---
  ['w_yama', '山', 'やま', 'yama', 'montaña', 1, 'tokaido', '{山|やま}に {登|のぼ}ります。', 'Subo a la montaña.'],
  ['w_kawa', '川', 'かわ', 'kawa', 'río', 1, 'tokaido', '{川|かわ}に {魚|さかな}が います。', 'Hay peces en el río.'],
  ['w_ki', '木', 'き', 'ki', 'árbol', 1, 'tokaido', '{大|おお}きい {木|き}ですね。', 'Qué árbol tan grande.'],
  ['w_hana', '花', 'はな', 'hana', 'flor', 1, 'tokaido', '{花|はな}が きれいです。', 'Las flores son bonitas.'],
  ['w_sora', '空', 'そら', 'sora', 'cielo', 1, 'tokaido', '{空|そら}が {青|あお}いです。', 'El cielo es azul.'],
  ['w_ame', '雨', 'あめ', 'ame', 'lluvia', 1, 'tokaido', '{雨|あめ}が {降|ふ}っています。', 'Está lloviendo.'],
  ['w_michi', '道', 'みち', 'michi', 'camino', 1, 'tokaido', 'この {道|みち}は {長|なが}いです。', 'Este camino es largo.'],
  ['w_fujisan', '富士山', 'ふじさん', 'Fujisan', 'monte Fuji', 1, 'tokaido', '{富士山|ふじさん}が {見|み}えます！', '¡Se ve el monte Fuji!'],
  ['w_tori', '鳥', 'とり', 'tori', 'pájaro', 1, 'tokaido', '', ''],
  ['w_sakana', '魚', 'さかな', 'sakana', 'pez / pescado', 1, 'tokaido', '', ''],
  ['w_inu', '犬', 'いぬ', 'inu', 'perro', 0, 'tokaido', '{犬|いぬ}が {好|す}きです。', 'Me gustan los perros.'],
  ['w_neko', '猫', 'ねこ', 'neko', 'gato', 0, 'tokaido', '{猫|ねこ}が ねています。', 'El gato está durmiendo.'],
  ['w_ookii', '大きい', 'おおきい', 'ōkii', 'grande', 1, 'tokaido', '', ''],
  ['w_chiisai', '小さい', 'ちいさい', 'chiisai', 'pequeño', 1, 'tokaido', '', ''],
  ['w_keshiki', '景色', 'けしき', 'keshiki', 'paisaje, vista', 2, 'tokaido', 'いい {景色|けしき}ですね。', 'Qué buena vista.'],
  ['w_tabi', '旅', 'たび', 'tabi', 'viaje', 2, 'tokaido', '{言葉|ことば}の {旅|たび}', 'El viaje de las palabras'],
  ['w_shizen', '自然', 'しぜん', 'shizen', 'naturaleza', 2, 'tokaido', '', ''],
  ['w_keiken', '経験', 'けいけん', 'keiken', 'experiencia', 3, 'tokaido', 'いい {経験|けいけん}に なった。', 'Fue una buena experiencia.'],
  ['w_choujou', '頂上', 'ちょうじょう', 'chōjō', 'cima, cumbre', 3, 'tokaido', '{頂上|ちょうじょう}まで あと {少|すこ}し！', '¡Falta poco para la cima!'],
  ['w_kiken', '危険', 'きけん', 'kiken', 'peligro', 3, 'tokaido', '', ''],
  ['w_kewashii', '険しい', 'けわしい', 'kewashii', 'escarpado, empinado', 4, 'tokaido', '{険|けわ}しい {山道|やまみち}', 'Un sendero escarpado'],

  // --- Kioto (Fushimi Inari) ---
  ['w_kyoto', '京都', 'きょうと', 'Kyōto', 'Kioto', 1, 'kyoto', '', ''],
  ['w_jinja', '神社', 'じんじゃ', 'jinja', 'santuario sintoísta', 1, 'kyoto', '{神社|じんじゃ}で {祈|いの}ります。', 'Rezo en el santuario.'],
  ['w_ocha', 'お茶', 'おちゃ', 'ocha', 'té', 1, 'kyoto', 'お{茶|ちゃ}を どうぞ。', 'Tome té, por favor.'],
  ['w_kimono', '着物', 'きもの', 'kimono', 'kimono', 1, 'kyoto', '', ''],
  ['w_furui', '古い', 'ふるい', 'furui', 'viejo, antiguo', 1, 'kyoto', '{古|ふる}い {町|まち}です。', 'Es una ciudad antigua.'],
  ['w_shizuka', '静か', 'しずか', 'shizuka', 'tranquilo, silencioso', 1, 'kyoto', '{静|しず}かな {朝|あさ}', 'Una mañana tranquila'],
  ['w_miru', '見る', 'みる', 'miru', 'ver, mirar', 1, 'kyoto', '{鳥居|とりい}を {見|み}ます。', 'Miro los torii.'],
  ['w_iku', '行く', 'いく', 'iku', 'ir', 1, 'kyoto', '{京都|きょうと}へ {行|い}きます。', 'Voy a Kioto.'],
  ['w_nomu', '飲む', 'のむ', 'nomu', 'beber', 1, 'kyoto', 'お{茶|ちゃ}を {飲|の}みます。', 'Bebo té.'],
  ['w_akai', '赤い', 'あかい', 'akai', 'rojo', 1, 'kyoto', '{赤|あか}い {鳥居|とりい}', 'Un torii rojo'],
  ['w_shashin', '写真', 'しゃしん', 'shashin', 'foto', 1, 'kyoto', '{写真|しゃしん}を {撮|と}ります。', 'Hago una foto.'],
  ['w_torii', '鳥居', 'とりい', 'torii', 'torii (portal de santuario)', 2, 'kyoto', '', ''],
  ['w_kitsune', '狐', 'きつね', 'kitsune', 'zorro', 2, 'kyoto', '{狐|きつね}は {神様|かみさま}の {使|つか}いです。', 'El zorro es el mensajero del dios.'],
  ['w_utsukushii', '美しい', 'うつくしい', 'utsukushii', 'hermoso', 2, 'kyoto', '', ''],
  ['w_noboru', '登る', 'のぼる', 'noboru', 'subir, escalar', 2, 'kyoto', '{稲荷山|いなりやま}に {登|のぼ}る。', 'Subir al monte Inari.'],
  ['w_rekishi', '歴史', 'れきし', 'rekishi', 'historia', 2, 'kyoto', '{京都|きょうと}は {歴史|れきし}が {長|なが}い。', 'Kioto tiene una larga historia.'],
  ['w_inoru', '祈る', 'いのる', 'inoru', 'rezar', 3, 'kyoto', '', ''],
  ['w_funiki', '雰囲気', 'ふんいき', 'fun\'iki', 'ambiente, atmósfera', 3, 'kyoto', 'いい {雰囲気|ふんいき}ですね。', 'Qué buen ambiente.'],
  ['w_hounou', '奉納', 'ほうのう', 'hōnō', 'ofrenda (a un santuario)', 4, 'kyoto', '{鳥居|とりい}を {奉納|ほうのう}する。', 'Donar un torii como ofrenda.'],

  // --- Osaka (Dōtonbori) ---
  ['w_oishii', 'おいしい', 'おいしい', 'oishii', 'delicioso', 0, 'osaka', 'これは おいしい！', '¡Esto está delicioso!'],
  ['w_takoyaki', 'たこ焼き', 'たこやき', 'takoyaki', 'bolitas de pulpo', 1, 'osaka', '', ''],
  ['w_okonomiyaki', 'お好み焼き', 'おこのみやき', 'okonomiyaki', 'tortita japonesa a la plancha', 1, 'osaka', '', ''],
  ['w_taberu', '食べる', 'たべる', 'taberu', 'comer', 1, 'osaka', 'たこ{焼|や}きを {食|た}べます。', 'Como takoyaki.'],
  ['w_takai', '高い', 'たかい', 'takai', 'caro / alto', 1, 'osaka', '', ''],
  ['w_yasui', '安い', 'やすい', 'yasui', 'barato', 1, 'osaka', '', ''],
  ['w_ikura', 'いくら', 'いくら', 'ikura', '¿cuánto (cuesta)?', 1, 'osaka', 'これは いくらですか。', '¿Cuánto cuesta esto?'],
  ['w_en', '円', 'えん', 'en', 'yen (moneda)', 1, 'osaka', '{五百円|ごひゃくえん}です。', 'Son 500 yenes.'],
  ['w_osaka', '大阪', 'おおさか', 'Ōsaka', 'Osaka', 1, 'osaka', '', ''],
  ['w_mizu', '水', 'みず', 'mizu', 'agua', 1, 'osaka', 'お{水|みず}を ください。', 'Agua, por favor.'],
  ['w_suki', '好き', 'すき', 'suki', 'que gusta', 1, 'osaka', 'たこ{焼|や}きが {好|す}きです。', 'Me gusta el takoyaki.'],
  ['w_kau', '買う', 'かう', 'kau', 'comprar', 1, 'osaka', '', ''],
  ['w_okane', 'お金', 'おかね', 'okane', 'dinero', 1, 'osaka', '', ''],
  ['w_tabemono', '食べ物', 'たべもの', 'tabemono', 'comida', 1, 'osaka', '', ''],
  ['w_hashi', '橋', 'はし', 'hashi', 'puente', 2, 'osaka', '{戎橋|えびすばし}で {会|あ}いましょう。', 'Quedemos en el puente Ebisu.'],
  ['w_nedan', '値段', 'ねだん', 'nedan', 'precio', 2, 'osaka', '', ''],
  ['w_ninki', '人気', 'にんき', 'ninki', 'popularidad', 2, 'osaka', '{人気|にんき}の {店|みせ}', 'Una tienda popular'],
  ['w_kanban', '看板', 'かんばん', 'kanban', 'letrero, cartel', 3, 'osaka', '', ''],
  ['w_meibutsu', '名物', 'めいぶつ', 'meibutsu', 'especialidad local', 3, 'osaka', 'たこ{焼|や}きは {大阪|おおさか}の {名物|めいぶつ}だ。', 'El takoyaki es la especialidad de Osaka.'],
  ['w_yatai', '屋台', 'やたい', 'yatai', 'puesto callejero de comida', 3, 'osaka', '', ''],
  ['w_kuidaore', '食い倒れ', 'くいだおれ', 'kuidaore', 'arruinarse comiendo (lema de Osaka)', 4, 'osaka', '{大阪|おおさか}は {食|く}い{倒|だお}れの {町|まち}。', 'Osaka, la ciudad donde te arruinas comiendo.'],
  // Hiroshima
  ['w_heiwa', '平和', 'へいわ', 'heiwa', 'paz', 1, 'hiroshima', '{平和|へいわ}が いちばん {大切|たいせつ}です。', 'La paz es lo más importante.'],
  ['w_densha', '電車', 'でんしゃ', 'densha', 'tren', 1, 'hiroshima', '{電車|でんしゃ}で {行|い}きます。', 'Voy en tren.'],
  ['w_tsuru', '鶴', 'つる', 'tsuru', 'grulla', 2, 'hiroshima', '{紙|かみ}で {鶴|つる}を {折|お}ります。', 'Doblo una grulla de papel.'],
  ['w_origami', '折り紙', 'おりがみ', 'origami', 'papiroflexia', 1, 'hiroshima', '', ''],
  ['w_kodomo', '子ども', 'こども', 'kodomo', 'niño, niña', 1, 'hiroshima', '', ''],
  ['w_tomodachi', '友だち', 'ともだち', 'tomodachi', 'amigo, amiga', 0, 'hiroshima', 'ともだちと あそびます。', 'Juego con mis amigos.'],
  ['w_kamera', 'カメラ', 'カメラ', 'kamera', 'cámara de fotos', 0, 'hiroshima', '', ''],
  ['w_terebi', 'テレビ', 'テレビ', 'terebi', 'televisión', 0, 'hiroshima', '', ''],
  ['w_koohii', 'コーヒー', 'コーヒー', 'kōhī', 'café', 0, 'hiroshima', 'コーヒーを ください。', 'Un café, por favor.'],
  ['w_basu', 'バス', 'バス', 'basu', 'autobús', 0, 'hiroshima', '', ''],
  ['w_takushii', 'タクシー', 'タクシー', 'takushī', 'taxi', 0, 'hiroshima', '', ''],
  ['w_hoteru', 'ホテル', 'ホテル', 'hoteru', 'hotel', 0, 'hiroshima', '', ''],
  ['w_aisu', 'アイス', 'アイス', 'aisu', 'helado', 0, 'hiroshima', '', ''],
  ['w_mirai', '未来', 'みらい', 'mirai', 'futuro', 2, 'hiroshima', '', ''],
  ['w_wasureru', '忘れる', 'わすれる', 'wasureru', 'olvidar', 2, 'hiroshima', 'この {日|ひ}を {忘|わす}れない。', 'No olvidaré este día.'],
  ['w_negai', '願い', 'ねがい', 'negai', 'deseo, plegaria', 3, 'hiroshima', '', ''],
  ['w_kinen', '記念', 'きねん', 'kinen', 'conmemoración, recuerdo', 3, 'hiroshima', '{記念|きねん}に {写真|しゃしん}を {撮|と}ろう。', 'Hagamos una foto de recuerdo.'],
  ['w_romen', '路面電車', 'ろめんでんしゃ', 'romen densha', 'tranvía', 3, 'hiroshima', '', ''],
  ['w_sekaiisan', '世界遺産', 'せかいいさん', 'sekai isan', 'Patrimonio de la Humanidad', 3, 'hiroshima', '{原爆|げんばく}ドームは {世界遺産|せかいいさん}です。', 'La Cúpula de la Bomba Atómica es Patrimonio de la Humanidad.'],
  ['w_heiwakinen', '平和記念', 'へいわきねん', 'heiwa kinen', 'conmemoración de la paz', 3, 'hiroshima', '', ''],
  ['w_gisei', '犠牲', 'ぎせい', 'gisei', 'víctima, sacrificio', 4, 'hiroshima', '', ''],
  ['w_fukkou', '復興', 'ふっこう', 'fukkō', 'reconstrucción, resurgir', 4, 'hiroshima', '{広島|ひろしま}は {見事|みごと}に {復興|ふっこう}した。', 'Hiroshima resurgió de forma admirable.'],
  // Miyajima
  ['w_shika', '鹿', 'しか', 'shika', 'ciervo', 1, 'miyajima', '{鹿|しか}に {紙|かみ}を あげないで。', 'No les des papel a los ciervos.'],
  ['w_shima', '島', 'しま', 'shima', 'isla', 1, 'miyajima', '', ''],
  ['w_umi', '海', 'うみ', 'umi', 'mar', 0, 'miyajima', 'うみが きれいです。', 'El mar es bonito.'],
  ['w_fune', '船', 'ふね', 'fune', 'barco', 1, 'miyajima', '{船|ふね}で {島|しま}へ {行|い}きます。', 'Voy a la isla en barco.'],
  ['w_kirei', 'きれい', 'きれい', 'kirei', 'bonito; limpio', 0, 'miyajima', '', ''],
  ['w_momiji', 'もみじ', 'もみじ', 'momiji', 'arce japonés (hojas rojas)', 0, 'miyajima', '', ''],
  ['w_kaki', '牡蠣', 'かき', 'kaki', 'ostra', 2, 'miyajima', '{広島|ひろしま}の {牡蠣|かき}は {有名|ゆうめい}です。', 'Las ostras de Hiroshima son famosas.'],
  ['w_yuumei', '有名', 'ゆうめい', 'yūmei', 'famoso', 2, 'miyajima', '', ''],
  ['w_kouyou', '紅葉', 'こうよう', 'kōyō', 'hojas rojas de otoño', 3, 'miyajima', '', ''],
  ['w_manchou', '満潮', 'まんちょう', 'manchō', 'marea alta', 3, 'miyajima', '{満潮|まんちょう}の とき、{鳥居|とりい}は {海|うみ}に {浮|う}かんで {見|み}える。', 'Con la marea alta, el torii parece flotar en el mar.'],
  ['w_kanchou', '干潮', 'かんちょう', 'kanchō', 'marea baja', 3, 'miyajima', '', ''],
  ['w_ukabu', '浮かぶ', 'うかぶ', 'ukabu', 'flotar', 3, 'miyajima', '', ''],
  ['w_shinsei', '神聖', 'しんせい', 'shinsei', 'sagrado', 4, 'miyajima', '{宮島|みやじま}は {神聖|しんせい}な {島|しま}とされる。', 'Miyajima se considera una isla sagrada.'],
  ['w_ogosoka', '厳か', 'おごそか', 'ogosoka', 'solemne, majestuoso', 4, 'miyajima', '', ''],
  // N2 y N1: palabras avanzadas de cada región
  ['w_otozureru', '訪れる', 'おとずれる', 'otozureru', 'visitar (un lugar)', 4, 'asakusa', '{毎年|まいとし}、{多|おお}くの {人|ひと}が ここを {訪|おとず}れる。', 'Cada año visita este lugar mucha gente.'],
  ['w_gyouretsu', '行列', 'ぎょうれつ', 'gyōretsu', 'cola, fila de gente', 4, 'asakusa', '', ''],
  ['w_yuisho', '由緒', 'ゆいしょ', 'yuisho', 'historia ilustre, abolengo', 5, 'asakusa', '{浅草寺|せんそうじ}は {由緒|ゆいしょ}ある {寺|てら}だ。', 'Sensō-ji es un templo de historia ilustre.'],
  ['w_fuzei', '風情', 'ふぜい', 'fuzei', 'encanto evocador', 5, 'asakusa', '', ''],
  ['w_nigiwau', '賑わう', 'にぎわう', 'nigiwau', 'estar animado, bullir de gente', 5, 'asakusa', '{仲見世通|なかみせどお}りは {観光客|かんこうきゃく}で {賑|にぎ}わっている。', 'La calle Nakamise bulle de turistas.'],
  ['w_yakuyoke', '厄除け', 'やくよけ', 'yakuyoke', 'protección contra la mala suerte', 5, 'asakusa', '', ''],
  ['w_tasai', '多彩', 'たさい', 'tasai', 'variado, colorido', 5, 'asakusa', '', ''],
  ['w_nagameru', '眺める', 'ながめる', 'nagameru', 'contemplar', 4, 'tokaido', '', ''],
  ['w_kyori', '距離', 'きょり', 'kyori', 'distancia', 4, 'tokaido', '', ''],
  ['w_fumoto', '麓', 'ふもと', 'fumoto', 'pie de una montaña', 5, 'tokaido', '{富士山|ふじさん}の {麓|ふもと}に {湖|みずうみ}がある。', 'Al pie del monte Fuji hay lagos.'],
  ['w_saegiru', '遮る', 'さえぎる', 'saegiru', 'tapar, interrumpir', 5, 'tokaido', '{雲|くも}が {視界|しかい}を {遮|さえぎ}った。', 'Las nubes taparon la vista.'],
  ['w_zekkei', '絶景', 'ぜっけい', 'zekkei', 'vista espectacular', 5, 'tokaido', '{頂上|ちょうじょう}からの {眺|なが}めは まさに {絶景|ぜっけい}だ。', 'La vista desde la cumbre es realmente espectacular.'],
  ['w_omomuki', '趣', 'おもむき', 'omomuki', 'gusto, atmósfera refinada', 5, 'tokaido', '', ''],
  ['w_hateshinai', '果てしない', 'はてしない', 'hateshinai', 'interminable', 5, 'tokaido', '', ''],
  ['w_teien', '庭園', 'ていえん', 'teien', 'jardín (paisajístico)', 4, 'kyoto', '', ''],
  ['w_kichou', '貴重', 'きちょう', 'kichō', 'valioso, preciado', 4, 'kyoto', '', ''],
  ['w_miyabi', '雅', 'みやび', 'miyabi', 'elegancia cortesana', 5, 'kyoto', '', ''],
  ['w_keishou', '継承', 'けいしょう', 'keishō', 'sucesión, herencia (de una tradición, un cargo)', 5, 'kyoto', '{伝統|でんとう}を {次|つぎ}の {世代|せだい}に {継承|けいしょう}する。', 'Transmitir la tradición a la siguiente generación.'],
  ['w_shuufuku', '修復', 'しゅうふく', 'shūfuku', 'restauración', 5, 'kyoto', '', ''],
  ['w_seijaku', '静寂', 'せいじゃく', 'seijaku', 'silencio, quietud', 5, 'kyoto', '{寺|てら}は {静寂|せいじゃく}に {包|つつ}まれていた。', 'El templo estaba envuelto en silencio.'],
  ['w_iki', '粋', 'いき', 'iki', 'elegante con naturalidad', 5, 'kyoto', '', ''],
  ['w_shoubai', '商売', 'しょうばい', 'shōbai', 'negocio, comercio', 4, 'osaka', '', ''],
  ['w_kakki', '活気', 'かっき', 'kakki', 'vitalidad, animación', 4, 'osaka', '', ''],
  ['w_shinise', '老舗', 'しにせ', 'shinise', 'comercio con mucha solera', 5, 'osaka', '{創業|そうぎょう}{百年|ひゃくねん}の {老舗|しにせ}です。', 'Es un comercio con cien años de historia.'],
  ['w_hanjou', '繁盛', 'はんじょう', 'hanjō', 'prosperidad (de un negocio)', 5, 'osaka', '{店|みせ}は {大|おお}いに {繁盛|はんじょう}している。', 'El negocio prospera mucho.'],
  ['w_shomin', '庶民', 'しょみん', 'shomin', 'gente común, el pueblo', 5, 'osaka', '', ''],
  ['w_yuuzuu', '融通', 'ゆうずう', 'yūzū', 'flexibilidad, adaptabilidad', 5, 'osaka', '', ''],
  ['w_kokkei', '滑稽', 'こっけい', 'kokkei', 'cómico, ridículo', 5, 'osaka', '', ''],
  ['w_shien', '支援', 'しえん', 'shien', 'apoyo, ayuda', 4, 'hiroshima', '', ''],
  ['w_uttaeru', '訴える', 'うったえる', 'uttaeru', 'apelar, denunciar', 4, 'hiroshima', '', ''],
  ['w_sanka', '惨禍', 'さんか', 'sanka', 'catástrofe, estragos', 5, 'hiroshima', '', ''],
  ['w_haikyo', '廃墟', 'はいきょ', 'haikyo', 'ruinas', 5, 'hiroshima', '', ''],
  ['w_tsuitou', '追悼', 'ついとう', 'tsuitō', 'homenaje a los fallecidos', 5, 'hiroshima', '{犠牲者|ぎせいしゃ}を {追悼|ついとう}する。', 'Rendir homenaje a las víctimas.'],
  ['w_chikau', '誓う', 'ちかう', 'chikau', 'jurar, prometer', 5, 'hiroshima', '{平和|へいわ}を {守|まも}ると {誓|ちか}った。', 'Juró proteger la paz.'],
  ['w_ishizue', '礎', 'いしずえ', 'ishizue', 'cimiento, base', 5, 'hiroshima', '{平和|へいわ}の {礎|いしずえ}を {築|きず}く。', 'Poner los cimientos de la paz.'],
  ['w_shizumu', '沈む', 'しずむ', 'shizumu', 'hundirse; ponerse (el sol)', 4, 'miyajima', '{日|ひ}が {海|うみ}に {沈|しず}む。', 'El sol se pone en el mar.'],
  ['w_yutaka', '豊か', 'ゆたか', 'yutaka', 'abundante, rico', 4, 'miyajima', '', ''],
  ['w_shinpi', '神秘', 'しんぴ', 'shinpi', 'misterio', 5, 'miyajima', '', ''],
  ['w_kanman', '干満', 'かんまん', 'kanman', 'subida y bajada de la marea', 5, 'miyajima', '', ''],
  ['w_suuhai', '崇拝', 'すうはい', 'sūhai', 'veneración, culto', 5, 'miyajima', '', ''],
  ['w_tadayou', '漂う', 'ただよう', 'tadayou', 'flotar a la deriva; impregnar el aire', 5, 'miyajima', '{荘厳|そうごん}な {雰囲気|ふんいき}が {漂|ただよ}っている。', 'Se respira un ambiente solemne.'],
  ['w_sougon', '荘厳', 'そうごん', 'sōgon', 'solemne y grandioso', 5, 'miyajima', '', ''],
];

// ---------- GRAMÁTICA ----------
// q: frase con hueco ＿ ; o: opciones (la primera es la correcta)
const GRAMMAR_RAW = [
  // Asakusa
  { id: 'g_wa_desu', title: 'A は B です', region: 'asakusa', lvl: 0,
    explain: '«A es B». は (se pronuncia «wa») marca el tema de la frase y です la hace cortés.',
    ex: '{私|わたし}は {学生|がくせい}です。', exEs: 'Yo soy estudiante.',
    qs: [{ q: 'わたし＿ がくせいです。', o: ['は', 'を', 'に', 'で'] }, { q: 'これ＿ おてらです。', o: ['は', 'を', 'へ', 'と'] }] },
  { id: 'g_no', title: 'A の B', region: 'asakusa', lvl: 0,
    explain: 'の une dos sustantivos: «el B de A» (posesión o pertenencia).',
    ex: '{私|わたし}の {名前|なまえ}は ユキです。', exEs: 'Mi nombre es Yuki.',
    qs: [{ q: 'わたし＿ なまえは ユキです。', o: ['の', 'は', 'が', 'を'] }, { q: 'とうきょう＿ おてら (un templo de Tokio)', o: ['の', 'を', 'に', 'か'] }] },
  { id: 'g_ka', title: '〜か (pregunta)', region: 'asakusa', lvl: 0,
    explain: 'Añadir か al final convierte la frase en una pregunta. No hace falta «¿?».',
    ex: '{学生|がくせい}ですか。', exEs: '¿Eres estudiante?',
    qs: [{ q: 'せんせいです＿。(¿Es usted profesor/a?)', o: ['か', 'よ', 'を', 'の'] }] },
  // Tōkaidō
  { id: 'g_aru_iru', title: 'あります / います', region: 'tokaido', lvl: 1,
    explain: '«Hay / estar». あります para cosas y plantas; います para personas y animales.',
    ex: '{川|かわ}に {魚|さかな}が います。', exEs: 'Hay peces en el río.',
    qs: [{ q: 'あそこに ねこが ＿。', o: ['います', 'あります', 'です', 'ます'] }, { q: 'やまに きが ＿。', o: ['あります', 'います', 'です', 'いきます'] }] },
  { id: 'g_ni_place', title: '(lugar) に あります/います', region: 'tokaido', lvl: 1,
    explain: 'に indica DÓNDE está algo o alguien.',
    ex: '{山|やま}に {鳥|とり}が います。', exEs: 'Hay pájaros en la montaña.',
    qs: [{ q: 'かわ＿ さかなが います。', o: ['に', 'を', 'が', 'の'] }] },
  { id: 'g_kosoado', title: 'これ・それ・あれ', region: 'tokaido', lvl: 1,
    explain: 'これ = esto (cerca de mí) · それ = eso (cerca de ti) · あれ = aquello (lejos de los dos).',
    ex: 'あれは {富士山|ふじさん}です。', exEs: 'Aquello es el monte Fuji.',
    qs: [{ q: '(el Fuji, a lo lejos) ＿は ふじさんです。', o: ['あれ', 'これ', 'それ', 'どれ'] }, { q: '(en tu mano) ＿は なんですか。', o: ['これ', 'あれ', 'どこ', 'だれ'] }] },
  // Kioto
  { id: 'g_masu', title: 'Verbo + ます / ません', region: 'kyoto', lvl: 1,
    explain: 'Forma cortés del verbo en presente/futuro: のむ → のみます. Negativo: のみません.',
    ex: 'お{茶|ちゃ}を {飲|の}みます。', exEs: 'Bebo té.',
    qs: [{ q: 'まいにち おちゃを ＿。(Bebo té cada día)', o: ['のみます', 'のむます', 'のみです', 'のみました'] }, { q: 'コーヒーは ＿。(No bebo café)', o: ['のみません', 'のみます', 'のむません', 'のみました'] }] },
  { id: 'g_wo', title: 'を (objeto directo)', region: 'kyoto', lvl: 1,
    explain: 'を marca lo que recibe la acción del verbo. Se pronuncia «o».',
    ex: '{写真|しゃしん}を {撮|と}ります。', exEs: 'Hago una foto.',
    qs: [{ q: 'しゃしん＿ とります。', o: ['を', 'に', 'が', 'へ'] }, { q: 'おちゃ＿ のみます。', o: ['を', 'で', 'は', 'に'] }] },
  { id: 'g_de', title: 'で (lugar de la acción)', region: 'kyoto', lvl: 1,
    explain: 'で indica DÓNDE se realiza una acción.',
    ex: '{神社|じんじゃ}で {写真|しゃしん}を {撮|と}ります。', exEs: 'Hago fotos en el santuario.',
    qs: [{ q: 'じんじゃ＿ しゃしんを とります。', o: ['で', 'を', 'が', 'の'] }] },
  { id: 'g_mashita', title: '〜ました (pasado)', region: 'kyoto', lvl: 1,
    explain: 'Pasado cortés: ます → ました. Negativo en pasado: ませんでした.',
    ex: 'きのう {京都|きょうと}に {行|い}きました。', exEs: 'Ayer fui a Kioto.',
    qs: [{ q: 'きのう きょうとに ＿。(Ayer fui a Kioto)', o: ['いきました', 'いきます', 'いきません', 'いくました'] }] },
  { id: 'g_temoii', title: '〜てもいいですか', region: 'kyoto', lvl: 2,
    explain: 'Para pedir permiso: forma て + もいいですか → «¿Puedo...?»',
    ex: '{写真|しゃしん}を {撮|と}っても いいですか。', exEs: '¿Puedo hacer una foto?',
    qs: [{ q: 'しゃしんを とって＿ いいですか。', o: ['も', 'は', 'を', 'に'] }] },
  { id: 'g_koto_aru', title: '〜たことがある', region: 'kyoto', lvl: 3,
    explain: 'Expresa experiencia: «haber hecho algo alguna vez». Forma た + ことがある.',
    ex: '{京都|きょうと}に {行|い}ったことが あります。', exEs: 'He estado en Kioto (alguna vez).',
    qs: [{ q: 'きょうとに いった＿が あります。', o: ['こと', 'もの', 'の', 'ところ'] }] },
  { id: 'g_nagara', title: '〜ながら', region: 'kyoto', lvl: 3,
    explain: 'Dos acciones a la vez: raíz del verbo + ながら = «mientras...».',
    ex: 'お{茶|ちゃ}を {飲|の}みながら {話|はな}します。', exEs: 'Hablamos mientras bebemos té.',
    qs: [{ q: 'おちゃを のみ＿ はなします。', o: ['ながら', 'ので', 'たり', 'から'] }] },
  // Osaka
  { id: 'g_tai', title: '〜たい (querer hacer)', region: 'osaka', lvl: 1,
    explain: 'Raíz del verbo (la forma ます sin ます) + たい = «quiero...». たべます → たべたい.',
    ex: 'たこ{焼|や}きが {食|た}べたいです。', exEs: 'Quiero comer takoyaki.',
    qs: [{ q: 'たこやきを ＿です。(Quiero comer takoyaki)', o: ['たべたい', 'たべます', 'たべる', 'たべた'] }] },
  { id: 'g_kudasai', title: '〜てください', region: 'osaka', lvl: 1,
    explain: 'Petición cortés: forma て del verbo + ください = «por favor, haz...».',
    ex: 'ちょっと {待|ま}って ください。', exEs: 'Espere un momento, por favor.',
    qs: [{ q: 'ちょっと ＿ ください。(Espere un momento)', o: ['まって', 'まち', 'まつ', 'まった'] }] },
  { id: 'g_ga_suki', title: '(algo) が 好きです', region: 'osaka', lvl: 1,
    explain: 'Para decir lo que te gusta: (cosa) が すきです.',
    ex: 'お{好|この}み{焼|や}きが {好|す}きです。', exEs: 'Me gusta el okonomiyaki.',
    qs: [{ q: 'わたしは おこのみやき＿ すきです。', o: ['が', 'を', 'で', 'に'] }] },
  { id: 'g_kunai', title: 'Adjetivo い → くない', region: 'osaka', lvl: 1,
    explain: 'Negativo de los adjetivos -い: se quita い y se añade くない. たかい → たかくない.',
    ex: 'この {店|みせ}は {高|たか}くないです。', exEs: 'Esta tienda no es cara.',
    qs: [{ q: 'この たこやきは たか＿です。(No es caro)', o: ['くない', 'いない', 'じゃない', 'くなかった'] }] },
  { id: 'g_sou', title: '〜そうだ (parece)', region: 'osaka', lvl: 2,
    explain: 'Raíz + そう: «parece que...» por lo que se ve.',
    ex: 'おいしそうですね！', exEs: '¡Qué buena pinta!',
    qs: [{ q: 'あめが ふり＿です。(Parece que va a llover)', o: ['そう', 'よう', 'らしい', 'みたい'] }] },
  { id: 'g_bakari', title: '〜てばかり', region: 'osaka', lvl: 3,
    explain: 'Forma て + ばかり: «no hacer más que...» (a menudo con queja).',
    ex: '{大阪|おおさか}では {食|た}べてばかりいる。', exEs: 'En Osaka no hago más que comer.',
    qs: [{ q: 'おおさかでは たべて＿ います。', o: ['ばかり', 'だけ', 'しか', 'まで'] }] },
  { id: 'g_wake', title: '〜わけにはいかない', region: 'osaka', lvl: 4,
    explain: '«No puedo permitirme...» por razones sociales o morales.',
    ex: '{明日|あした}は {試験|しけん}だから、{遊|あそ}ぶわけにはいかない。', exEs: 'Mañana hay examen, así que no puedo ponerme a jugar.',
    qs: [{ q: 'しあいの まえに たべすぎる＿には いかない。', o: ['わけ', 'こと', 'もの', 'はず'] }] },
  // Hiroshima
  { id: 'g_mashou', title: '〜ましょう', region: 'hiroshima', lvl: 1,
    explain: '«Hagamos...». Se forma con la raíz de la forma ます + ましょう. Con か al final es una invitación: «¿...?»',
    ex: 'いっしょに {鶴|つる}を {折|お}りましょう。', exEs: 'Doblemos grullas juntos.',
    qs: [{ q: 'いっしょに たべ＿。(¡Comamos juntos!)', o: ['ましょう', 'ました', 'ません', 'たい'] }, { q: 'バスで いき＿か。(¿Vamos en autobús?)', o: ['ましょう', 'ません', 'ました', 'たい'] }] },
  { id: 'g_te_iru', title: '〜ています', region: 'hiroshima', lvl: 1,
    explain: 'Forma て + います: acción en curso («estoy ...ndo») o un estado que continúa.',
    ex: '{子|こ}どもが {鶴|つる}を {折|お}っています。', exEs: 'Los niños están doblando grullas.',
    qs: [{ q: 'いま コーヒーを のんで＿。', o: ['います', 'あります', 'でした', 'ください'] }] },
  { id: 'g_toki', title: '〜とき', region: 'hiroshima', lvl: 2,
    explain: '«Cuando...». Va detrás de un verbo, adjetivo-い, adjetivo-な + な o sustantivo + の.',
    ex: '{子|こ}どもの とき、{広島|ひろしま}に {住|す}んでいました。', exEs: 'De niño vivía en Hiroshima.',
    qs: [{ q: 'こども＿ とき、ここに すんでいました。', o: ['の', 'な', 'が', 'を'] }] },
  { id: 'g_you_ni', title: '〜ように', region: 'hiroshima', lvl: 3,
    explain: 'Expresa un deseo o propósito: «para que...». 〜ますように al final es una plegaria: «ojalá...».',
    ex: '{平和|へいわ}が {続|つづ}きますように。', exEs: 'Ojalá la paz dure para siempre.',
    qs: [{ q: 'せかいが へいわに なります＿。', o: ['ように', 'ために', 'そうに', 'ばかり'] }] },
  { id: 'g_ni_yotte', title: '〜によって', region: 'hiroshima', lvl: 4,
    explain: '«Por (agente), mediante, según». Frecuente en textos formales y en pasiva.',
    ex: 'この {町|まち}は {人々|ひとびと}の {努力|どりょく}によって {復興|ふっこう}した。', exEs: 'Esta ciudad resurgió gracias al esfuerzo de la gente.',
    qs: [{ q: 'まちは ひとびとの どりょく＿ ふっこうした。', o: ['によって', 'について', 'にとって', 'として'] }] },
  // Miyajima
  { id: 'g_tari', title: '〜たり〜たりする', region: 'miyajima', lvl: 2,
    explain: 'Enumera acciones de ejemplo: «hacer cosas como... y ...». Forma た + り.',
    ex: '{島|しま}で {鹿|しか}を {見|み}たり、{牡蠣|かき}を {食|た}べたり しました。', exEs: 'En la isla vi ciervos, comí ostras, etc.',
    qs: [{ q: 'しかを みた＿、かきを たべたり しました。', o: ['り', 'ら', 'て', 'し'] }] },
  { id: 'g_kata', title: '〜かた (modo de hacer)', region: 'miyajima', lvl: 2,
    explain: 'Raíz de la forma ます + 方 (かた): «la manera de...».',
    ex: '{鶴|つる}の {折|お}り{方|かた}を {教|おし}えて ください。', exEs: 'Enséñame a doblar grullas, por favor.',
    qs: [{ q: 'この かんじの よみ＿を おしえて ください。', o: ['かた', 'こと', 'もの', 'ところ'] }] },
  { id: 'g_rareru', title: 'Pasiva 〜られる', region: 'miyajima', lvl: 3,
    explain: 'La pasiva: verbos -る → られる; verbos -う → -あれる (よむ → よまれる). «Ser ...do».',
    ex: '{厳島神社|いつくしまじんじゃ}は {世界遺産|せかいいさん}に {登録|とうろく}されました。', exEs: 'El santuario de Itsukushima fue inscrito como Patrimonio de la Humanidad.',
    qs: [{ q: 'この じんじゃは おおくの ひとに しら＿います。(es conocido)', o: ['れて', 'せて', 'って', 'いて'] }] },
  { id: 'g_to_sareru', title: '〜とされる', region: 'miyajima', lvl: 4,
    explain: '«Se considera que...», «se dice que...». Registro escrito y formal.',
    ex: '{宮島|みやじま}は {神|かみ}の {島|しま}とされている。', exEs: 'Miyajima es considerada la isla de los dioses.',
    qs: [{ q: 'みやじまは かみの しま＿ されている。', o: ['と', 'に', 'を', 'で'] }] },
  // N1
  { id: 'g_naradeha', title: '〜ならでは', region: 'asakusa', lvl: 5,
    explain: '«Propio y exclusivo de...». Elogia algo que solo se encuentra en ese lugar o persona.',
    ex: 'この {賑|にぎ}わいは {浅草|あさくさ}ならではの ものだ。', exEs: 'Esta animación es algo propio de Asakusa.',
    qs: [{ q: 'この にぎわいは あさくさ＿の ものだ。', o: ['ならでは', 'なりに', 'なしに', 'ながら'] }] },
  { id: 'g_monotomo', title: '〜をものともせず', region: 'tokaido', lvl: 5,
    explain: '«Sin dejarse amilanar por...». Superar con valentía una dificultad. No se usa para hablar de uno mismo.',
    ex: '{嵐|あらし}をものともせず、{彼|かれ}は {登|のぼ}り{続|つづ}けた。', exEs: 'Siguió subiendo sin amilanarse ante la tormenta.',
    qs: [{ q: 'あらし＿、かれは のぼりつづけた。(sin amilanarse)', o: ['をものともせず', 'をもとに', 'をきっかけに', 'をこめて'] }] },
  { id: 'g_iedomo', title: '〜といえども', region: 'kyoto', lvl: 5,
    explain: '«Incluso siendo...», «por más que sea...». Concesión en registro formal.',
    ex: '{専門家|せんもんか}といえども、{間違|まちが}えることは ある。', exEs: 'Incluso los expertos se equivocan a veces.',
    qs: [{ q: 'せんもんか＿、まちがえることは ある。', o: ['といえども', 'とともに', 'とあって', 'というより'] }] },
  { id: 'g_koshita', title: '〜に越したことはない', region: 'osaka', lvl: 5,
    explain: '«Lo mejor es...», «nada mejor que...». Indica lo deseable, aunque no sea imprescindible.',
    ex: '{値段|ねだん}は {安|やす}いに{越|こ}したことはない。', exEs: 'Cuanto más barato, mejor.',
    qs: [{ q: 'ねだんは やすい＿ことはない。', o: ['にこした', 'にそった', 'にかけた', 'におうじた'] }] },
  { id: 'g_yamanai', title: '〜てやまない', region: 'hiroshima', lvl: 5,
    explain: 'Forma て + やまない: un sentimiento que no cesa. «Desear, amar o respetar de todo corazón».',
    ex: '{世界|せかい}の {平和|へいわ}を {願|ねが}ってやまない。', exEs: 'Deseo de todo corazón la paz mundial.',
    qs: [{ q: 'せかいの へいわを ねがって＿。(de todo corazón)', o: ['やまない', 'おかない', 'すまない', 'かなわない'] }] },
  { id: 'g_ataisuru', title: '〜に{値|あたい}する', region: 'miyajima', lvl: 5,
    explain: '«Merece...», «es digno de...». Va tras un sustantivo o un verbo en forma diccionario.',
    ex: 'あなたの {努力|どりょく}は {称賛|しょうさん}に {値|あたい}する。', exEs: 'Tu esfuerzo merece admiración.',
    qs: [{ q: 'あなたの どりょくは しょうさんに ＿。(merece)', o: ['あたいする', 'すぎない', 'ほかならない', 'さきだつ'] }] },
];

// ---------- YŌKAI (encuentros) ----------
const YOKAI = {
  chochin:  { name: 'Chōchin-obake', jp: '提灯お化け', hp: 3, lore: 'Un farolillo de papel que cobró vida tras cien años.' },
  tanuki:   { name: 'Tanuki', jp: '狸', hp: 3, lore: 'Perro mapache bromista que se transforma con una hoja en la cabeza.' },
  kappa:    { name: 'Kappa', jp: '河童', hp: 4, lore: 'Vive en los ríos. ¡Si se le derrama el agua del plato de la cabeza, pierde su fuerza!' },
  tengu:    { name: 'Tengu', jp: '天狗', hp: 4, lore: 'Espíritu de las montañas, de nariz larga y gran orgullo.' },
  karakasa: { name: 'Karakasa', jp: '唐傘お化け', hp: 3, lore: 'Un paraguas viejo con un ojo y una lengua muy larga.' },
  kitsune:  { name: 'Kitsune', jp: '狐', hp: 4, lore: 'Zorro mágico, mensajero del dios Inari.' },
  kodama:   { name: 'Kodama', jp: '木霊', hp: 4, lore: 'Espíritu que vive en los árboles centenarios. Se dice que es el eco de los bosques.' },
  umibozu:  { name: 'Umibōzu', jp: '海坊主', hp: 5, lore: 'Gigante oscuro que surge del mar en las noches tranquilas.' },
};

// ---------- Construcción de índices ----------
// Lugares donde se aprende el vocabulario común: lo del N5, al principio del viaje (Tokio y alrededores)
const NEAR_PLACES = ['tokio', 'harajuku', 'shiba', 'odaiba', 'gotokuji', 'todoroki', 'kichijoji', 'nikko', 'kamakura'], MID_PLACES = [...NEAR_PLACES, 'nagoya', 'nara', 'arashiyama', 'kinkaku', 'osakajo'];
const placeTurn = [0, 0, 0, 0, 0, 0], placeOf = l => { const a = l === 1 ? NEAR_PLACES : l === 2 ? MID_PLACES : Object.keys(REGIONS); return a[placeTurn[l]++ % a.length]; };
const ENTRY = {};
const VOCAB = VOCAB_RAW.map(r => ({ id: r[0], jp: r[1], kana: r[2], romaji: r[3], es: r[4], lvl: r[5], region: r[6], ex: r[7], exEs: r[8], cat: 'word' }));
(VOCAB_TEXT.trim() + '\n' + VOCAB_TEXT_3.trim() + '\n' + VOCAB_TEXT_2.trim() + '\n' + VOCAB_TEXT_1.trim() + '\n' + VOCAB_TEXT_TOKIO.trim() + '\n' + VOCAB_TEXT_JAPON.trim() + '\n' + VOCAB_TEXT_JAPON2.trim() + '\n' + VOCAB_TEXT_JAPON3.trim() + '\n' + VOCAB_TEXT_COMUN.trim() + '\n' + VOCAB_TEXT_COMUN_1.trim() + '\n' + VOCAB_TEXT_COMUN_2.trim() + '\n' + VOCAB_TEXT_COMUN_3.trim()).split('\n').reduce((at, line) => {
  if (line[0] === '@') { const [region, l] = line.slice(1).split(' '); return { region, lvl: +l }; }
  const [jp, kana, es, ex = '', exEs = ''] = splitEntry(line), v = { id: 'v_' + jp, jp, kana: kana || jp, romaji: '', es, ...at, ex, exEs, cat: 'word' };
  if (v.region === '*') v.region = placeOf(v.lvl);
  VOCAB.push(v);
  return at;
}, null);
for (const T of [TOKYO_WORDS, JAPON_WORDS]) for (const id in T) T[id].split(' ').forEach(jp => { VOCAB.find(v => v.jp === jp).region = id; });
// los separadores «|» del furigana {漢字|かな} no cuentan
function splitEntry(line) { return line.replace(/\{([^|}]+)\|([^}]+)\}/g, '{$1\u0001$2}').split('|').map(s => s.replace(/\u0001/g, '|')); }
(EXAMPLES_MORE.trim() + '\n' + EXAMPLES_MORE_2.trim()).split('\n').forEach(l => { const [jp, ex, exEs] = splitEntry(l), v = VOCAB.find(v => v.jp === jp); if (v && !v.ex) { v.ex = ex; v.exEs = exEs; } });
// «^palabra»: comparte el ejemplo de esa otra entrada
{ const own = new Map(VOCAB.filter(v => v.ex && v.ex[0] !== '^').map(v => [v.jp, v])); VOCAB.forEach(v => { if (v.ex[0] !== '^') return; const o = own.get(v.ex.slice(1)); v.ex = o ? o.ex : ''; v.exEs = o ? o.exEs : ''; v.lent = !!o; }); }
// ejemplos propios (js/ejemplos.js): mandan sobre los demás, y van después para no cambiar a quien comparte el antiguo
EXAMPLES_OWN.trim().split('\n').forEach(l => { const [jp, ex, exEs] = splitEntry(l), v = VOCAB.find(v => v.jp === jp); v.ex = ex; v.exEs = exEs; v.lent = false; });
// palabras sin ejemplo: se toma prestado el de otra entrada donde aparezcan
const stemOf = v => { let a = v.jp, b = v.kana; while (a.length > 1 && a.slice(-1) === b.slice(-1)) { a = a.slice(0, -1); b = b.slice(0, -1); } return `{${a}|${b}}`; };
VOCAB.filter(v => !v.ex).forEach(v => {
  const re = new RegExp('(^|[ 、「])' + v.jp + '(?![ぁ-んー])'), st = stemOf(v), hit = v.jp === v.kana ? o => re.test(o.ex) : o => o.ex.includes(st);
  const own = VOCAB.filter(o => o.ex && !o.lent && hit(o)), o = own.find(o => o.lvl <= v.lvl + 1) || own.sort((a, b) => a.lvl - b.lvl)[0];
  if (o) { v.ex = o.ex; v.exEs = o.exEs; v.lent = true; }
});
const KANA = [];
[[KANA_ROWS, 'hira', 'k_'], [KATA_ROWS, 'kata', 'kt_']].forEach(([rows, script, pre]) => rows.forEach(([row, chars, roma, region]) => {
  const rs = roma.split(' '), name = script === 'kata' ? 'katakana' : 'sílaba';
  (chars.includes(' ') ? chars.split(' ') : [...chars]).forEach((c, i) => KANA.push({ id: pre + rs[i], jp: c, kana: c, romaji: rs[i].replace(/\d/, ''), es: rs[i] === 'wo' ? (script === 'kata' ? 'katakana «o» (casi no se usa)' : 'sílaba «o» (solo como partícula)') : `${name} «${rs[i].replace(/\d/, '')}»${/\d/.test(rs[i]) ? ' (poco usada)' : ''}`, lvl: 0, region, row, script, cat: 'kana', ...KANA_MARKS[pre + rs[i]] }));
}));
const GRAMMAR = GRAMMAR_RAW.map(g => ({ ...g, cat: 'grammar' }));
for (const key in GRAMMAR_MORE) {
  const [region, l] = key.split(' ');
  GRAMMAR_MORE[key].forEach(([id, title, explain, ex, exEs, ...qs]) => GRAMMAR.push({ id, title, region, lvl: +l, explain, ex, exEs, qs: qs.map(([q, o]) => ({ q, o })), cat: 'grammar' }));
}
// ampliación (js/grammar2.js): cada línea da dos preguntas, la del propio ejemplo y otra, con las mismas opciones
GRAMMAR_TEXT.trim().split('\n').reduce((l, line) => {
  if (line[0] === '@') return +line.slice(1);
  const [id, title, explain, ex, exEs, o, q1, q2] = line.split('|').map(s => s.replace(/¦/g, '|')), opts = o.split('/');
  GRAMMAR.push({ id, title, region: placeOf(l), lvl: l, explain, ex, exEs, qs: [q1, q2].filter(Boolean).map(q => ({ q, o: opts })), cat: 'grammar' });
  return l;
}, 1);
const toHiragana = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const KANJI = [];
KANJI_TEXT.trim().split('\n').reduce((l, line) => {
  if (line[0] === '@') return +line.slice(1);
  const [jp, on, kun, es] = line.split('|'), words = VOCAB.filter(v => v.jp.includes(jp)).sort((a, b) => a.lvl - b.lvl);
  KANJI.push({ id: 'kj_' + jp, jp, on, kun, es, lvl: l, romaji: '', kana: kun ? kun.split(',')[0].replace('.', '') : toHiragana(on.split(',')[0]),
    region: words.length ? words[0].region : 'asakusa', words: words.slice(0, 4), cat: 'kanji' });
  return l;
}, 1);
[...VOCAB, ...KANA, ...KANJI, ...GRAMMAR].forEach(e => { ENTRY[e.id] = e; });
