'use strict';
// ============================================================
//  MAPAS — escenarios reales de Japón
//  Aquí: textos, personajes y lógica. La planta de cada sitio
//  (terreno, edificios, posiciones y salidas) está en layouts.js
// ============================================================

const MAPS = {
  // ---------------------------------------------------------- ASAKUSA
  asakusa: {
    region: 'asakusa',
    water: 'El río 隅田川 (Sumida-gawa) atraviesa el este de Tokio.',
    yokai: ['chochin', 'tanuki'],
    exits: [{ to: 'tokaido', req: 'stamp_asakusa', reqMsg: ['¡Alto! Primero consigue el sello 御朱印 del templo 浅草寺 (al norte).'] }],
    signs: { plano: ['Asakusa · {浅草|あさくさ} (Tokio)', '↑ 雷門 · Templo 浅草寺 (Sensō-ji)  ·  → Río 隅田川  ·  ↓ Ruta 東海道 (Tōkaidō)', '← Estación 浅草駅: metro a todo Tokio y tren a 日光 (Nikkō)', '← Andando por la avenida, hacia el oeste: 上野 (Ueno), y desde allí al resto de barrios de Tokio'] },
    doors: {
      metro: { train: true },
      ryokan: { heal: true, place: 'el ryokan 旅館', who: 'Okami' },
      escuela: { name: 'Estudiante', lines: [{ who: 'Estudiante', jp: '{私|わたし}は {学生|がくせい}です。', es: 'Soy estudiante.' }, 'Esta es la escuela de la profesora Sakura.'], teach: ['w_watashi', 'w_gakusei', 'w_sensei', 'w_namae'], after: ['¡Estudia mucho! がんばって！ (¡Ánimo!)'] },
      dulces: { name: 'Pastelero', lines: [{ who: 'Pastelero', jp: '{人形焼|にんぎょうやき}は いかがですか？', es: '¿Quiere ningyō-yaki? Son pastelitos rellenos de judía roja.' }, 'Se hacen en Asakusa desde la era Meiji.'] },
      ryusei: { name: 'Monje Ryūsei', look: 'monk', battle: { flag: 'stamp_asakusa', stamp: 'asakusa', hp: 5, region: 'asakusa', grammar: ['g_wa_desu', 'g_no', 'g_ka', 'g_naradeha'] },
        lines: ['Soy Ryūsei, monje del templo 浅草寺 (Sensō-ji).', 'Para recibir el 御朱印 (goshuin, el sello del templo) debes demostrar lo que has aprendido.'],
        win: ['¡Excelente! Aquí tienes el sello de Sensō-ji.', 'Ahora puedes seguir por la ruta 東海道 (Tōkaidō) hacia Kioto, al sur.'] },
    },
    npcs: [
      { id: 'sakura', name: 'Sakura', look: 'sakura', x: 9, y: 15, dir: 'right',
        lines: [{ who: 'Sakura', jp: '{浅草|あさくさ}へ ようこそ！', es: '¡Bienvenido/a a Asakusa!' }, 'Habla con la gente: te enseñarán palabras nuevas. En la hierba alta del jardín se esconden los 妖怪 (yōkai).', 'Cuando estés listo/a, desafía al monje del templo para conseguir tu primer sello.', 'Y si quieres conocer más Tokio, toma el metro en la estación, al oeste de esta avenida: Ueno te espera.'],
        teach: ['w_konnichiwa', 'w_ohayou', 'w_arigatou'],
        after: [{ who: 'Sakura', jp: 'がんばって！', es: '¡Ánimo! Abre el menú (X) para ver tu diccionario cuando quieras.' }] },
      { id: 'monk1', name: 'Monje', look: 'monk', x: 13, y: 5, dir: 'down',
        lines: [{ who: 'Monje', jp: 'ようこそ、お{寺|てら}へ。', es: 'Bienvenido/a al templo.' }, 'Sensō-ji es el templo más antiguo de Tokio: se fundó en el año 645.'],
        teach: ['w_tera', 'w_mon', 'w_sanpai', 'w_keidai'] },
      { id: 'shop1', name: 'Tendera', look: 'lady', x: 5, y: 8, dir: 'right',
        lines: [{ who: 'Tendera', jp: 'いらっしゃいませ！', es: '¡Bienvenido! (lo que se dice al entrar en una tienda)' }, 'Esta calle es 仲見世通り (Nakamise-dōri): tiendas de recuerdos desde hace siglos.'],
        teach: ['w_mise', 'w_hito', 'w_nigiyaka', 'w_shoutengai'] },
      { id: 'kid1', name: 'Niño', look: 'kid', x: 15, y: 11, dir: 'left',
        lines: [{ who: 'Niño', jp: 'いち、に、さん！', es: '¡Uno, dos, tres!' }, 'Estoy contando los farolillos del templo.'],
        teach: ['w_ichi', 'w_ni', 'w_san'] },
      { id: 'guide', name: 'Guía', look: 'tourist', x: 12, y: 14, dir: 'down',
        lines: ['Esta es la puerta 雷門 (Kaminarimon), la «Puerta del Trueno».', '¡Su gran farol rojo pesa unos 700 kilos!'],
        teach: ['w_kaminari', 'w_tokyo', 'w_kankou', 'w_dentou'] },
      { id: 'girl1', name: 'Turista', look: 'girl', x: 20, y: 4, dir: 'left',
        lines: [{ who: 'Turista', jp: 'すみません！', es: '¡Perdona!' }, '«すみません» sirve para pedir perdón, dar las gracias y llamar a alguien. ¡Muy útil!'],
        teach: ['w_sumimasen', 'w_hai', 'w_iie'] },
      { id: 'oldman1', name: 'Abuelo', look: 'oldman', x: 19, y: 15, dir: 'left',
        lines: [{ who: 'Abuelo', jp: 'ひらがなを しっていますか？', es: '¿Conoces el hiragana?' }, 'Es el primer alfabeto japonés: cada carácter es una sílaba. ¡Empieza por estos!'],
        teach: ['row:a', 'row:ka', 'row:ga'], after: ['Ya conoces estas sílabas. ¡Muy bien! En el camino aprenderás más.'] },
      { id: 'guard1', name: 'Guardia', look: 'guard', x: 14, y: 17, dir: 'left',
        lines: ['Este camino lleva a la ruta 東海道 (Tōkaidō), hacia Kioto.', 'Solo dejo pasar a quien tenga el sello del templo 浅草寺.'],
        flagLines: { stamp_asakusa: ['¡Tienes el sello! Buen viaje por el 東海道.'] } },
    ],
  },

  // ---------------------------------------------------------- TŌKAIDŌ
  tokaido: {
    region: 'tokaido',
    water: 'Al sur está la bahía de 駿河 (Suruga); en Hakone, el lago 芦ノ湖 (Ashi). El 富士川 (Fujikawa) baja de las montañas.',
    yokai: ['kappa', 'tanuki', 'tengu', 'karakasa'],
    exits: [
      { to: 'asakusa' },
      { to: 'kyoto' },
    ],
    signs: { ruta: ['Ruta {東海道|とうかいどう} (Tōkaidō)', 'La antigua carretera entre Edo (Tokio) y Kioto. ¡Cuidado con los yōkai de la hierba alta!'] },
    doors: { chaya: { heal: true, place: 'la casa de té 茶屋 (chaya)', who: 'Dueña del chaya' } },
    npcs: [
      { id: 'traveler', name: 'Viajero', look: 'traveler', x: 11, y: 5, dir: 'left',
        lines: [{ who: 'Viajero', jp: 'あれは {富士山|ふじさん}です！', es: '¡Aquello es el monte Fuji!' }, 'Con 3.776 metros es la montaña más alta de Japón.'],
        teach: ['w_fujisan', 'w_yama', 'w_keshiki', 'w_choujou'] },
      { id: 'kanakid', name: 'Niña', look: 'girl', x: 4, y: 10, dir: 'right',
        lines: [{ who: 'Niña', jp: 'さ、し、す、せ、そ！', es: '¡Estoy practicando el hiragana!' }, '¿Repasamos juntos?'],
        teach: ['row:sa', 'row:ta', 'row:za', 'row:da'], after: ['¡Ya te las sabes! すごい！ (¡Genial!)'] },
      { id: 'fisher', name: 'Pescador', look: 'fisher', x: 6, y: 13, dir: 'up',
        lines: [{ who: 'Pescador', jp: '{川|かわ}に {魚|さかな}が います。', es: 'Hay peces en el río.' }, 'Pero cuidado: dicen que aquí vive un 河童 (kappa).'],
        teach: ['w_kawa', 'w_sakana', 'w_tori', 'w_shizen'] },
      { id: 'doglover', name: 'Señora', look: 'lady', x: 16, y: 13, dir: 'down',
        lines: [{ who: 'Señora', jp: '{犬|いぬ}と {猫|ねこ}、どちらが {好|す}きですか？', es: '¿Qué te gusta más, los perros o los gatos?' }],
        teach: ['w_inu', 'w_neko', 'w_keiken'] },
      { id: 'kenta', name: 'Kenta', look: 'rival', x: 8, y: 21, dir: 'up',
        battle: { flag: 'beat_kenta', hp: 4, region: 'tokaido', grammar: ['g_aru_iru', 'g_ni_place', 'g_kosoado', 'g_monotomo'] },
        lines: ['¡Eh! Soy Kenta. Yo también estoy aprendiendo japonés.', '¡Veamos quién sabe más!'],
        win: ['¡Uf, se te da genial! Nos vemos en Kioto.'] },
      { id: 'flowergirl', name: 'Chica', look: 'maiko2', x: 14, y: 22, dir: 'left',
        lines: [{ who: 'Chica', jp: '{花|はな}が きれいですね。', es: 'Las flores son bonitas, ¿verdad?' }],
        teach: ['w_hana', 'w_ki', 'w_ookii', 'w_chiisai'] },
      { id: 'pilgrim', name: 'Peregrino', look: 'monk', x: 12, y: 26, dir: 'down',
        lines: [{ who: 'Peregrino', jp: '{雨|あめ}が {降|ふ}りそうですね。', es: 'Parece que va a llover.' }, 'Antiguamente los viajeros tardaban dos semanas en recorrer este camino a pie.'],
        teach: ['w_sora', 'w_ame', 'w_michi', 'w_tabi', 'w_kiken', 'w_kewashii'] },
    ],
  },

  // ---------------------------------------------------------- KIOTO
  kyoto: {
    region: 'kyoto',
    water: 'El río 鴨川 (Kamo-gawa) cruza Kioto de norte a sur.',
    yokai: ['kitsune', 'karakasa', 'tanuki'],
    exits: [
      { to: 'tokaido' },
      { to: 'osaka', req: 'stamp_kyoto', reqMsg: ['El camino a Osaka está abierto solo para quien tenga el sello de 伏見稲荷 (Fushimi Inari).'] },
    ],
    signs: {},
    doors: { metro: { train: true },
      ryokan: { heal: true, place: 'la casa de té de Gion', who: 'Okami' },
      yatsuhashi: { name: 'Dulcero', lines: [{ who: 'Dulcero', jp: '{八|や}ツ{橋|はし}は いかがですか？', es: '¿Quiere yatsuhashi? Es el dulce típico de Kioto, con canela.' }] },
      kimono: { name: 'Tienda de kimonos', lines: ['En Kioto puedes alquilar un kimono para pasear por las calles antiguas.'] },
      familia: { name: 'Familia', lines: [{ who: 'Familia', jp: 'こんばんは！', es: '¡Buenas noches! (saludo de la tarde-noche)' }] },
    },
    npcs: [
      { id: 'aoi', name: 'Miko Aoi', look: 'miko', battle: { flag: 'stamp_kyoto', stamp: 'kyoto', hp: 6, region: 'kyoto', grammar: ['g_masu', 'g_wo', 'g_de', 'g_mashita', 'g_temoii', 'g_koto_aru', 'g_nagara', 'g_iedomo'] },
        lines: ['Soy Aoi, 巫女 (miko) del gran santuario de Inari.', 'El zorro guardián me ha dicho que vienes a por el sello. ¡Demuéstrame tu japonés!'],
        win: ['Los zorros de Inari te sonríen. Toma el sello de 伏見稲荷.', 'El camino a Osaka, por el puente del suroeste, ya está abierto para ti.'] },
      { id: 'oldlady', name: 'Abuela', look: 'oldlady', x: 10, y: 4, dir: 'left',
        lines: [{ who: 'Abuela', jp: '{京都|きょうと}へ ようこそ。', es: 'Bienvenido/a a Kioto.' }, 'Kioto fue la capital de Japón durante más de mil años (794–1868).'],
        teach: ['w_kyoto', 'w_furui', 'w_shizuka', 'w_rekishi'] },
      { id: 'photo', name: 'Fotógrafo', look: 'tourist', x: 3, y: 9, dir: 'right',
        lines: [{ who: 'Fotógrafo', jp: '{写真|しゃしん}を {撮|と}っても いいですか？', es: '¿Puedo hacerte una foto?' }],
        teach: ['w_shashin'] },
      { id: 'maiko', name: 'Maiko', look: 'maiko', x: 6, y: 10, dir: 'down',
        lines: [{ who: 'Maiko', jp: '{着物|きもの}は {美|うつく}しいでしょう？', es: 'El kimono es precioso, ¿verdad?' }, 'Soy maiko, aprendiz de geiko. Estudio danza y música tradicional.'],
        teach: ['w_kimono', 'w_utsukushii', 'w_funiki'] },
      { id: 'teaman', name: 'Maestro de té', look: 'oldman', x: 11, y: 14, dir: 'left',
        lines: [{ who: 'Maestro de té', jp: 'お{茶|ちゃ}を {飲|の}みますか？', es: '¿Bebes té?' }, 'El 抹茶 (matcha), té verde en polvo, se usa en la ceremonia del té.'],
        teach: ['w_ocha', 'w_nomu', 'w_miru'] },
      { id: 'kid3', name: 'Niño', look: 'kid', x: 13, y: 17, dir: 'up',
        lines: [{ who: 'Niño', jp: '{鳥居|とりい}は {赤|あか}いね！', es: '¡Los torii son rojos!' }, '¡Vamos a subir! El monte Inari tiene caminos llenos de torii.'],
        teach: ['w_akai', 'w_iku', 'w_noboru', 'row:na', 'row:ha', 'row:ba', 'row:pa'] },
      { id: 'priest', name: 'Sacerdote', look: 'priest', x: 19, y: 15, dir: 'left',
        lines: [{ who: 'Sacerdote', jp: 'ここは {伏見稲荷大社|ふしみいなりたいしゃ}です。', es: 'Esto es el santuario Fushimi Inari Taisha.' }, 'Hay unos diez mil torii, donados por personas y empresas. El zorro es el mensajero del dios Inari.'],
        teach: ['w_jinja', 'w_torii', 'w_kitsune', 'w_inoru', 'w_hounou'] },
      { id: 'guard2', name: 'Guardia', look: 'guard', x: 9, y: 17, dir: 'left',
        lines: ['Este puente lleva a Osaka.', 'Primero consigue el sello del santuario 伏見稲荷 (al este, subiendo por el túnel de torii).'],
        flagLines: { stamp_kyoto: ['¡Adelante, a Osaka! ¡Prepara el estómago!'] } },
    ],
  },

  // ---------------------------------------------------------- OSAKA
  osaka: {
    region: 'osaka',
    water: 'El canal de 道頓堀 (Dōtonbori), lleno de luces de neón por la noche.',
    yokai: [],
    exits: [
      { to: 'kyoto' },
      { to: 'hiroshima', req: 'stamp_osaka', reqMsg: ['El tren bala (新幹線) a 広島 (Hiroshima) solo admite a quien tenga el sello de 道頓堀. ¡Busca al Chef Tetsu!'] },
    ],
    signs: { dotonbori: ['{道頓堀|どうとんぼり} Dōtonbori (Osaka)', 'Famoso por su comida callejera, sus luces de neón y el cartel del corredor de Glico.'] },
    doors: { metro: { train: true },
      ryokan: { heal: true, place: 'el ryokan de Namba', who: 'Okami' },
      takoyaki: { name: 'Takoyakería', lines: [{ who: 'Cocinero', jp: 'おおきに！', es: '¡Gracias! (así se dice «gracias» en dialecto de Osaka, 大阪弁)' }] },
      kushikatsu: { name: 'Kushikatsu', lines: ['Restaurante de kushikatsu (brochetas fritas).', 'Cartel: 「ソースの {二度漬|にどづ}け {禁止|きんし}」 — ¡Prohibido mojar dos veces en la salsa!'] },
      tienda: { name: 'Tienda', lines: [{ who: 'Tendero', jp: 'まいど！', es: '¡Hola! (saludo típico de los comerciantes de Osaka)' }] },
      tetsu: { name: 'Chef Tetsu', look: 'chef', battle: { flag: 'stamp_osaka', stamp: 'osaka', hp: 7, region: 'osaka', grammar: ['g_tai', 'g_kudasai', 'g_ga_suki', 'g_kunai', 'g_sou', 'g_bakari', 'g_wake', 'g_koshita'] },
        lines: ['¡Soy Tetsu, el mejor cocinero de Dōtonbori!', 'En Osaka se dice 食い倒れ (kuidaore): comer hasta arruinarse. ¡Pero antes, un duelo de japonés!'],
        win: ['¡Increíble! Te has ganado el sello de 道頓堀.', 'El tren bala (新幹線) hacia 広島 (Hiroshima) ya te espera: baja por la avenida 御堂筋 (Midōsuji).'] },
    },
    npcs: [
      { id: 'vendor', name: 'Vendedor', look: 'chef', x: 7, y: 4, dir: 'down',
        lines: [{ who: 'Vendedor', jp: 'たこ{焼|や}き、おいしいよ！', es: '¡Takoyaki, están buenísimos!' }, 'En Osaka se habla 大阪弁 (dialecto de Osaka): decimos «おおきに» en vez de «ありがとう».'],
        teach: ['w_takoyaki', 'w_oishii', 'w_tabemono', 'w_yatai'] },
      { id: 'osakagirl', name: 'Chica', look: 'girl', x: 3, y: 8, dir: 'right',
        lines: [{ who: 'Chica', jp: 'あの {看板|かんばん}を {見|み}て！', es: '¡Mira ese cartel!' }, 'El corredor de Glico brilla en Dōtonbori desde 1935. ¡Este puente es el 戎橋 (Ebisubashi)!'],
        teach: ['w_osaka', 'w_hashi', 'w_kanban', 'w_ninki', 'w_mizu'] },
      { id: 'merchant', name: 'Comerciante', look: 'oldman', x: 15, y: 9, dir: 'left',
        lines: [{ who: 'Comerciante', jp: 'これは いくらですか？', es: '¿Cuánto cuesta esto?' }, '¡En Osaka hay que saber regatear!'],
        teach: ['w_ikura', 'w_en', 'w_takai', 'w_yasui', 'w_kau', 'w_okane', 'w_nedan'] },
      { id: 'comic', name: 'Cómico', look: 'rival', x: 10, y: 12, dir: 'down',
        lines: [{ who: 'Cómico', jp: '{食|た}べるのが {大好|だいす}きです！', es: '¡Me encanta comer!' }, 'Osaka es la cuna del 漫才 (manzai), la comedia a dúo.'],
        teach: ['w_taberu', 'w_suki', 'w_okonomiyaki', 'w_meibutsu', 'w_kuidaore'] },
      { id: 'tourist2', name: 'Mochilera', look: 'tourist', x: 18, y: 13, dir: 'left',
        lines: ['¡Estoy terminando de aprender el hiragana! Me faltan las últimas filas.'],
        teach: ['row:ma', 'row:ya', 'row:ra', 'row:wa', 'row:tsu', 'row:kya', 'row:sha', 'row:cha', 'row:nya', 'row:hya', 'row:mya', 'row:rya', 'row:gya', 'row:ja', 'row:bya', 'row:pya'], after: ['¡Ya sabes todo el hiragana! Lo siguiente será el katakana.'] },
    ],
  },

  // ---------------------------------------------------------- HIROSHIMA
  hiroshima: {
    region: 'hiroshima',
    water: 'El río 元安川 (Motoyasu-gawa). Cada 6 de agosto se sueltan farolillos flotantes (灯籠流し) por la paz.',
    yokai: ['kodama', 'tanuki'],
    exits: [
      { to: 'osaka' },
      { to: 'miyajima', req: 'beat_kenta2', reqMsg: ['Kenta te cierra el paso hacia el muelle del ferry: «¡Primero un duelo!»'] },
    ],
    signs: {
      ciudad: ['{広島|ひろしま} Hiroshima', 'Ciudad de la paz, en el delta del río Ōta. Su tranvía (路面電車) recorre las calles desde 1912.'],
      cupula: ['{原爆|げんばく}ドーム · Cúpula de la Bomba Atómica', 'Uno de los pocos edificios que quedaron en pie el 6 de agosto de 1945. Hoy es Patrimonio de la Humanidad y símbolo de paz.'],
      grullas: ['{原爆|げんばく}の{子|こ}の{像|ぞう} · Monumento a los Niños por la Paz', 'Cada año llegan millones de grullas de papel (折り鶴) de todo el mundo.'],
    },
    doors: { metro: { train: true },
      ryokan: { heal: true, place: 'el ryokan de Hiroshima', who: 'Okami' },
      recuerdos: { name: 'Tienda de recuerdos', lines: [{ who: 'Dependienta', jp: 'もみじまんじゅうは いかがですか？', es: '¿Quiere momiji manjū? Pastelitos con forma de hoja de arce, típicos de Miyajima.' }] },
      okonomi: { name: 'Okonomimura', lines: ['お好み村 (Okonomimura): un edificio entero de puestos de okonomiyaki.', { who: 'Cocinera', jp: '{広島|ひろしま}{風|ふう}は そばが {入|はい}って いるよ！', es: '¡El estilo Hiroshima lleva fideos dentro!' }] },
    },
    npcs: [
      { id: 'katagirl', name: 'Estudiante', look: 'girl', x: 13, y: 3, dir: 'left',
        lines: [{ who: 'Estudiante', jp: 'カタカナを {知|し}っていますか？', es: '¿Conoces el katakana?' }, 'Es el segundo silabario. Se usa para palabras extranjeras: コーヒー (kōhī, café), テレビ (terebi, tele)...', 'Una raya larga «ー» alarga la vocal anterior.'],
        teach: ['row:K-a', 'row:K-ka', 'row:K-sa', 'row:K-ta', 'row:K-na', 'row:K-ga', 'row:K-za', 'row:K-da'], after: ['La otra mitad del katakana te la enseñarán en Miyajima.'] },
      { id: 'conductor', name: 'Conductor', look: 'guard', x: 4, y: 3, dir: 'down',
        lines: [{ who: 'Conductor', jp: '{路面電車|ろめんでんしゃ}に {乗|の}りましょう！', es: '¡Subamos al tranvía!' }, 'Algunos tranvías de Hiroshima sobrevivieron a 1945 y todavía circulan.'],
        teach: ['w_densha', 'w_basu', 'w_takushii', 'w_hoteru', 'w_romen'] },
      { id: 'cafehiro', name: 'Camarera', look: 'lady', x: 17, y: 7, dir: 'left',
        lines: [{ who: 'Camarera', jp: 'コーヒーと アイス、どちらが いいですか？', es: '¿Prefieres café o helado?' }],
        teach: ['w_koohii', 'w_aisu', 'w_kamera', 'w_terebi', 'w_tomodachi'] },
      { id: 'cranekid', name: 'Niño', look: 'kid', x: 16, y: 11, dir: 'down',
        lines: [{ who: 'Niño', jp: '{鶴|つる}を {折|お}って いるんだ。', es: 'Estoy doblando grullas.' }, 'Sadako Sasaki dobló grullas de papel con la esperanza de curarse. Desde entonces, la grulla es un símbolo de paz.'],
        teach: ['w_tsuru', 'w_origami', 'w_kodomo', 'w_negai'] },
      { id: 'guidehiro', name: 'Guía voluntario', look: 'oldman', x: 12, y: 13, dir: 'left',
        lines: [{ who: 'Guía', jp: 'この {公園|こうえん}は {平和|へいわ}を {祈|いの}る {場所|ばしょ}です。', es: 'Este parque es un lugar para rezar por la paz.' }, 'El arco de piedra es el Cenotafio, y la Llama de la Paz arderá hasta que desaparezca la última arma nuclear.'],
        teach: ['w_heiwa', 'w_wasureru', 'w_mirai', 'w_kinen', 'w_heiwakinen', 'w_sekaiisan', 'w_gisei', 'w_fukkou'] },
      { id: 'kenta2', name: 'Kenta', look: 'rival', x: 7, y: 15, dir: 'up',
        battle: { flag: 'beat_kenta2', hp: 6, region: 'hiroshima', grammar: ['g_mashou', 'g_te_iru', 'g_toki', 'g_you_ni', 'g_ni_yotte', 'g_yamanai'] },
        lines: ['¡Eh, cuánto tiempo! He estado estudiando katakana sin parar.', 'Antes de coger el ferry a Miyajima... ¡un duelo!'],
        win: ['¡Otra vez me ganas! El barco a 宮島 (Miyajima) sale de este muelle. ¡Nos vemos!'] },
    ],
  },

  // ---------------------------------------------------------- MIYAJIMA
  miyajima: {
    region: 'miyajima',
    water: 'El mar interior de Seto (瀬戸内海). Con la marea alta, el santuario parece flotar sobre el agua.',
    yokai: ['kodama', 'umibozu'],
    exits: [
      { to: 'hiroshima' },
      { to: null, req: 'never', reqMsg: ['El sendero del monte 弥山 (Misen) sigue hacia el oeste... Para ir a 福岡 (Fukuoka) toma el Shinkansen en la estación de 広島 (Hiroshima).'] },
    ],
    signs: {
      torii: ['{大鳥居|おおとりい} · El gran torii flotante', 'Mide unos 16 metros y no está clavado al fondo: se sostiene por su propio peso. Con la marea baja se puede llegar andando.'],
      misen: ['{弥山|みせん} Monte Misen', 'Montaña sagrada de la isla. Dicen que el fuego de su templo lleva encendido más de 1200 años.'],
    },
    doors: {
      ryokan: { heal: true, place: 'el ryokan de Miyajima', who: 'Okami' },
      momiji: { name: 'Pastelería', lines: [{ who: 'Pastelero', jp: 'もみじまんじゅう、{焼|や}きたてですよ！', es: '¡Momiji manjū recién hechos!' }, 'Pastelitos con forma de hoja de arce rellenos de anko (pasta dulce de judía roja).'] },
    },
    npcs: [
      { id: 'itsuki', name: 'Kannushi Itsuki', look: 'priest', battle: { flag: 'stamp_hiroshima', stamp: 'hiroshima', hp: 8, region: 'miyajima', grammar: ['g_tari', 'g_kata', 'g_rareru', 'g_to_sareru', 'g_ataisuru', 'g_mashou', 'g_te_iru'] },
        lines: ['Soy Itsuki, 神主 (kannushi), sacerdote del santuario de 厳島 (Itsukushima).', 'Este santuario se construyó sobre el mar porque toda la isla se considera sagrada. ¡Muéstrame tu japonés!'],
        win: ['Los dioses del mar te han escuchado. Toma el sello de 厳島.', '¡Has llegado muy lejos! El viaje seguirá hacia Fukuoka, Hokkaidō y Okinawa.'] },
      { id: 'deer1', name: 'Ciervo', look: 'deer', x: 10, y: 3, dir: 'left',
        lines: ['El ciervo te mira fijamente... ¡y le da un mordisquito a tu mapa de papel!', 'En Miyajima los ciervos (鹿) se consideran mensajeros de los dioses.'] },
      { id: 'deer2', name: 'Ciervo', look: 'deer', x: 3, y: 13, dir: 'right',
        lines: ['El ciervo hace una pequeña reverencia con la cabeza. ¡Qué educado!'] },
      { id: 'ferry', name: 'Marinero', look: 'fisher', x: 14, y: 2, dir: 'left',
        lines: [{ who: 'Marinero', jp: '{宮島|みやじま}へ ようこそ！', es: '¡Bienvenido/a a Miyajima!' }, 'El ferry tarda solo diez minutos desde Hiroshima.'],
        teach: ['w_fune', 'w_shima', 'w_umi', 'w_kirei', 'w_shika'] },
      { id: 'katabackpacker', name: 'Mochilero', look: 'tourist', x: 7, y: 6, dir: 'down',
        lines: ['¿Ya conoces la primera mitad del katakana? ¡Aquí va el resto!'],
        teach: ['row:K-ha', 'row:K-ma', 'row:K-ya', 'row:K-ra', 'row:K-wa', 'row:K-tsu', 'row:K-ba', 'row:K-pa', 'row:K-kya', 'row:K-sha', 'row:K-cha', 'row:K-nya', 'row:K-hya', 'row:K-mya', 'row:K-rya', 'row:K-gya', 'row:K-ja', 'row:K-bya', 'row:K-pya', 'row:K-fa', 'row:K-ti'], after: ['¡Ya sabes todo el katakana! Ahora puedes leer menús de カフェ (kafe, cafetería).'] },
      { id: 'oyster', name: 'Vendedor', look: 'chef', x: 5, y: 10, dir: 'right',
        lines: [{ who: 'Vendedor', jp: '{焼|や}き{牡蠣|がき}、おいしいよ！', es: '¡Ostras a la parrilla, buenísimas!' }],
        teach: ['w_kaki', 'w_yuumei'] },
      { id: 'mikomiya', name: 'Miko', look: 'miko', x: 13, y: 7, dir: 'right',
        lines: [{ who: 'Miko', jp: '{満潮|まんちょう}の とき、{神社|じんじゃ}は {海|うみ}に {浮|う}かびます。', es: 'Con la marea alta, el santuario flota en el mar.' }],
        teach: ['w_manchou', 'w_kanchou', 'w_ukabu', 'w_shinsei', 'w_ogosoka'] },
      { id: 'hiker', name: 'Excursionista', look: 'traveler', x: 15, y: 13, dir: 'left',
        lines: [{ who: 'Excursionista', jp: '{秋|あき}の もみじは とても きれいですよ。', es: 'Los arces en otoño son preciosos.' }, 'En el parque Momijidani el bosque se vuelve rojo en noviembre.'],
        teach: ['w_momiji', 'w_kouyou'] },
    ],
  },
};

// Todo lo que ningún personaje enseña en su diálogo se reparte entre los
// habitantes de su región, de fácil a difícil y mezclando palabras, kanji y gramática.
Object.assign(MAPS, MAPS_TOKIO, MAPS_JAPON);
// en japon.js las palabras se citan por su escritura
{ const byJp = {}; VOCAB.forEach(v => { byJp[v.jp] = byJp[v.jp] || v.id; });
  for (const id in MAPS_JAPON) [...MAPS[id].npcs, ...Object.values(MAPS[id].doors)].forEach(n => { if (n.teach) n.teach = n.teach.map(w => { if (!byJp[w]) throw new Error('Palabra desconocida en ' + id + ': ' + w); return byJp[w]; }); }); }
// El vocabulario común se reparte entre todos los lugares: lo del N5, en los primeros del viaje (Tokio y alrededores)
{ const fijo = new Set(Object.values(MAPS).flatMap(m => [...m.npcs, ...Object.values(m.doors)].flatMap(n => (n.teach || []).concat(n.battle?.grammar || []))));
  const cerca = ['tokio', 'harajuku', 'shiba', 'odaiba', 'gotokuji', 'todoroki', 'kichijoji', 'nikko', 'kamakura'], medio = [...cerca, 'nagoya', 'nara', 'arashiyama', 'kinkaku', 'osakajo'], todos = Object.keys(MAPS_JAPON), viejas = ['asakusa', 'tokaido', 'kyoto', 'osaka', 'hiroshima', 'miyajima'], n = [0, 0, 0, 0, 0, 0], d = [0, 0, 0, 0, 0, 0];
  [...VOCAB, ...KANJI, ...GRAMMAR].forEach(e => { if (!e.lvl || fijo.has(e.id) || !viejas.includes(e.region)) return; const k = n[e.lvl]++, a = e.lvl === 1 ? cerca : e.lvl === 2 ? medio : todos; if (k % 10 < 6) e.region = a[d[e.lvl]++ % a.length]; }); }
// gramática de cada maestro nuevo: la de su zona y un repaso de N5 a N3, distinto en cada lugar
Object.keys(MAPS_JAPON).forEach((id, i) => {
  const own = GRAMMAR.filter(g => g.region === id), rep = [1, 1, 2, 2, 3].map((v, j) => { const l = GRAMMAR.filter(g => g.lvl === v); return l[(i * 2 + j) % l.length]; });
  MAPS[id].doors.maestro.battle.grammar = [...new Set([...own, ...rep].map(g => g.id))];
});
for (const id in MAPS) {
  const m = MAPS[id], folk = m.npcs.filter(n => n.teach && !n.battle), taught = new Set(m.npcs.flatMap(n => n.teach || []));
  const rest = [VOCAB, KANJI, GRAMMAR].flatMap(list => {
    const l = list.filter(e => e.region === m.region && !taught.has(e.id));
    return [0, 1, 2, 3, 4, 5].flatMap(v => l.filter(e => e.lvl === v).map((e, i, a) => ({ id: e.id, k: v + i / a.length })));
  });
  rest.sort((a, b) => a.k - b.k).forEach((e, i) => folk[i % folk.length].teach.push(e.id));
}
