'use strict';
// ============================================================
//  VOCABULARIO N3 (mismo formato que vocab.js)
// ============================================================
const VOCAB_TEXT_3 = `
@asakusa 3
職人|しょくにん|artesano/a|{職人|しょくにん}が {手|て}で {提灯|ちょうちん}を {作|つく}る。|Un artesano hace farolillos a mano.
芸術|げいじゅつ|arte|{日本|にほん}の {芸術|げいじゅつ}を {学|まな}ぶ。|Estudiar el arte japonés.
作品|さくひん|obra (artística)|{有名|ゆうめい}な {作品|さくひん}が {並|なら}んでいる。|Hay expuestas obras famosas.
才能|さいのう|talento|{彼|かれ}には {音楽|おんがく}の {才能|さいのう}が ある。|Él tiene talento para la música.
観客|かんきゃく|público, espectadores|{観客|かんきゃく}が {拍手|はくしゅ}した。|El público aplaudió.
拍手|はくしゅ|aplauso
舞台|ぶたい|escenario|{舞台|ぶたい}に {立|た}つと {緊張|きんちょう}する。|Me pongo nervioso al salir al escenario.
緊張|きんちょう|nerviosismo, tensión
行事|ぎょうじ|acto, celebración anual|お{寺|てら}の {行事|ぎょうじ}に {参加|さんか}する。|Participar en un acto del templo.
参加|さんか|participación
地元|じもと|la zona de uno, local|{地元|じもと}の {人|ひと}に {道|みち}を {聞|き}いた。|Pregunté el camino a alguien de la zona.
住民|じゅうみん|vecinos, residentes|{住民|じゅうみん}が {町|まち}を {守|まも}っている。|Los vecinos cuidan del barrio.
都会|とかい|gran ciudad|{都会|とかい}の {生活|せいかつ}は {忙|いそが}しい。|La vida en la gran ciudad es ajetreada.
郊外|こうがい|afueras|{郊外|こうがい}に {家|いえ}を {買|か}った。|Compré una casa en las afueras.
通訳|つうやく|interpretación; intérprete|{会議|かいぎ}で {通訳|つうやく}を する。|Hacer de intérprete en una reunión.
会話|かいわ|conversación|{日本語|にほんご}で {会話|かいわ}を {楽|たの}しむ。|Disfrutar de una conversación en japonés.
単語|たんご|vocablo|{毎日|まいにち} {単語|たんご}を {十個|じゅっこ} {覚|おぼ}える。|Aprender diez vocablos al día.
表現|ひょうげん|expresión|この {表現|ひょうげん}は {自然|しぜん}だ。|Esta expresión suena natural.
文章|ぶんしょう|texto, redacción|{長|なが}い {文章|ぶんしょう}を {読|よ}む。|Leer un texto largo.
知識|ちしき|conocimientos|{本|ほん}から {知識|ちしき}を {得|え}る。|Obtener conocimientos de los libros.
教育|きょういく|educación|{教育|きょういく}は {国|くに}の {未来|みらい}だ。|La educación es el futuro del país.
目標|もくひょう|objetivo, meta|{目標|もくひょう}は N1の {合格|ごうかく}だ。|Mi meta es aprobar el N1.
努力|どりょく|esfuerzo|{努力|どりょく}すれば、{必|かなら}ず {伸|の}びる。|Si te esfuerzas, seguro que progresas.
成績|せいせき|calificaciones|{成績|せいせき}が {上|あ}がった。|Han mejorado mis notas.
成功|せいこう|éxito|{実験|じっけん}は {成功|せいこう}した。|El experimento fue un éxito.
失敗|しっぱい|fracaso, fallo|{失敗|しっぱい}しても {大丈夫|だいじょうぶ}だ。|No pasa nada por fallar.
実力|じつりょく|capacidad real|{実力|じつりょく}を {試|ため}す。|Poner a prueba la propia capacidad.
自信|じしん|confianza en uno mismo|{発音|はつおん}に {自信|じしん}が ある。|Tengo confianza en mi pronunciación.
記憶|きおく|memoria|{子|こ}どもの ころの {記憶|きおく}|Los recuerdos de la infancia
理解|りかい|comprensión|{文化|ぶんか}を {理解|りかい}する。|Comprender una cultura.
想像|そうぞう|imaginación|{昔|むかし}の {町|まち}を {想像|そうぞう}する。|Imaginar la ciudad de antaño.
相談|そうだん|consulta, pedir consejo|{先生|せんせい}に {相談|そうだん}した。|Le pedí consejo al profesor.
指示|しじ|instrucciones, indicación|{先生|せんせい}の {指示|しじ}に {従|したが}う。|Seguir las instrucciones del profesor.
許可|きょか|permiso|{撮影|さつえい}の {許可|きょか}を {取|と}る。|Obtener permiso para grabar.
禁止|きんし|prohibición|ここは {撮影|さつえい}{禁止|きんし}です。|Aquí está prohibido hacer fotos.
撮影|さつえい|filmación, fotografía
入場料|にゅうじょうりょう|precio de entrada|{入場料|にゅうじょうりょう}は {無料|むりょう}です。|La entrada es gratuita.
無料|むりょう|gratis
受付|うけつけ|recepción, mostrador|{受付|うけつけ}で {名前|なまえ}を {書|か}く。|Escribir el nombre en recepción.
済ませる|すませる|dejar terminado|{宿題|しゅくだい}を {早|はや}く {済|す}ませる。|Terminar pronto los deberes.
伸びる|のびる|alargarse; progresar
学ぶ|まなぶ|aprender, estudiar a fondo
尋ねる|たずねる|preguntar (formal)|{警察|けいさつ}に {道|みち}を {尋|たず}ねる。|Preguntar el camino a la policía.
話し合う|はなしあう|debatir, tratar un tema|{家族|かぞく}で {話|はな}し{合|あ}う。|Hablarlo en familia.
認める|みとめる|reconocer, admitir|{間違|まちが}いを {認|みと}める。|Admitir un error.
申し込む|もうしこむ|inscribirse, solicitar|{試験|しけん}に {申|もう}し{込|こ}む。|Inscribirse en el examen.
@tokaido 3
太陽|たいよう|sol (astro)|{太陽|たいよう}が {昇|のぼ}る。|Sale el sol.
昇る|のぼる|elevarse, salir (el sol)
地球|ちきゅう|la Tierra|{地球|ちきゅう}の {環境|かんきょう}を {守|まも}る。|Proteger el medio ambiente de la Tierra.
環境|かんきょう|medio ambiente, entorno
気温|きおん|temperatura (del aire)|{気温|きおん}が {下|さ}がった。|Bajó la temperatura.
湿度|しつど|humedad|{夏|なつ}は {湿度|しつど}が {高|たか}い。|En verano la humedad es alta.
嵐|あらし|tormenta|{嵐|あらし}の {前|まえ}は {静|しず}かだ。|Antes de la tormenta hay calma.
霧|きり|niebla|{霧|きり}で {山|やま}が {見|み}えない。|No se ve la montaña por la niebla.
噴火|ふんか|erupción|{富士山|ふじさん}は {昔|むかし} {噴火|ふんか}した。|El Fuji entró en erupción hace tiempo.
火山|かざん|volcán|{富士山|ふじさん}は {火山|かざん}だ。|El monte Fuji es un volcán.
谷|たに|valle|{谷|たに}に {川|かわ}が {流|なが}れている。|Por el valle corre un río.
流れる|ながれる|fluir, correr (agua)
岩|いわ|roca|{大|おお}きな {岩|いわ}に {登|のぼ}る。|Subirse a una gran roca.
土|つち|tierra, suelo|{土|つち}に {種|たね}を まく。|Sembrar semillas en la tierra.
種|たね|semilla
畑|はたけ|campo de cultivo|{茶|ちゃ}の {畑|はたけ}が {広|ひろ}がっている。|Se extienden los campos de té.
田んぼ|たんぼ|arrozal|{田|た}んぼに {水|みず}を {入|い}れる。|Inundar el arrozal.
農業|のうぎょう|agricultura|{農業|のうぎょう}で {暮|く}らす。|Vivir de la agricultura.
広がる|ひろがる|extenderse
空き地|あきち|solar, terreno vacío|{空|あ}き{地|ち}で {遊|あそ}ぶ。|Jugar en un descampado.
風景|ふうけい|panorama|{窓|まど}から {風景|ふうけい}を {見|み}る。|Mirar el panorama por la ventana.
方向|ほうこう|dirección, sentido|{反対|はんたい}の {方向|ほうこう}に {進|すす}む。|Avanzar en dirección contraria.
反対|はんたい|contrario; oposición
進む|すすむ|avanzar
標識|ひょうしき|señal (de tráfico)|{道|みち}の {標識|ひょうしき}を {確|たし}かめる。|Comprobar la señal del camino.
確かめる|たしかめる|comprobar
速度|そくど|velocidad|{速度|そくど}を {落|お}とす。|Reducir la velocidad.
渋滞|じゅうたい|atasco|{渋滞|じゅうたい}で {一時間|いちじかん} {遅|おく}れた。|Me retrasé una hora por el atasco.
通行|つうこう|circulación, paso|この {道|みち}は {通行|つうこう}できない。|No se puede pasar por este camino.
徒歩|とほ|a pie|{駅|えき}から {徒歩|とほ}{五分|ごふん}です。|Está a cinco minutos a pie de la estación.
体力|たいりょく|resistencia física|{登山|とざん}には {体力|たいりょく}が {必要|ひつよう}だ。|Para el montañismo hace falta resistencia.
登山|とざん|montañismo
疲れる|つかれる|cansarse|{一日中|いちにちじゅう} {歩|ある}いて {疲|つか}れた。|Me cansé de caminar todo el día.
休憩|きゅうけい|descanso, pausa|{十分|じゅっぷん} {休憩|きゅうけい}しましょう。|Hagamos una pausa de diez minutos.
眺め|ながめ|vista (desde un lugar)|{上|うえ}からの {眺|なが}めは {最高|さいこう}だ。|La vista desde arriba es inmejorable.
最高|さいこう|lo mejor, máximo
宿|やど|alojamiento|{今夜|こんや}の {宿|やど}を {探|さが}す。|Buscar alojamiento para esta noche.
旅人|たびびと|viajero/a|{昔|むかし}の {旅人|たびびと}は ここで {休|やす}んだ。|Los viajeros de antaño descansaban aquí.
迷う|まよう|perderse; dudar|{道|みち}に {迷|まよ}った。|Me perdí.
避ける|さける|evitar|{危|あぶ}ない {道|みち}を {避|さ}ける。|Evitar los caminos peligrosos.
滑る|すべる|resbalar|{雪|ゆき}で {滑|すべ}った。|Resbalé con la nieve.
転ぶ|ころぶ|caerse (al andar)|{坂|さか}で {転|ころ}んだ。|Me caí en la cuesta.
越える|こえる|traspasar, superar|{山|やま}を {越|こ}えて {隣|となり}の {町|まち}へ {行|い}く。|Cruzar la montaña hasta la ciudad vecina.
近づく|ちかづく|acercarse|{台風|たいふう}が {近|ちか}づいている。|Se acerca un tifón.
離れる|はなれる|alejarse, separarse de|{村|むら}から {離|はな}れた {所|ところ}|Un lugar apartado de la aldea
激しい|はげしい|intenso, violento|{激|はげ}しい {雨|あめ}が {降|ふ}っている。|Cae una lluvia intensa.
穏やか|おだやか|apacible|{穏|おだ}やかな {天気|てんき}が {続|つづ}く。|Sigue el tiempo apacible.
@kyoto 3
仏像|ぶつぞう|estatua budista|{古|ふる}い {仏像|ぶつぞう}を {見|み}に {行|い}く。|Ir a ver una antigua estatua budista.
宗教|しゅうきょう|religión|{宗教|しゅうきょう}の {歴史|れきし}を {調|しら}べる。|Investigar la historia de las religiones.
時代|じだい|época|{江戸|えど}{時代|じだい}の {建物|たてもの}が {残|のこ}っている。|Se conservan edificios de la época Edo.
世紀|せいき|siglo|{八世紀|はっせいき}に {建|た}てられた {寺|てら}|Un templo construido en el siglo VIII
残る|のこる|quedar, permanecer
城|しろ|castillo|{城|しろ}の {周|まわ}りを {歩|ある}く。|Pasear alrededor del castillo.
王|おう|rey|{王|おう}の {命令|めいれい}に {従|したが}う。|Obedecer la orden del rey.
命令|めいれい|orden, mandato
従う|したがう|obedecer, seguir
貴族|きぞく|nobleza, aristócrata|{貴族|きぞく}の {生活|せいかつ}を {描|えが}いた {絵|え}|Un cuadro que retrata la vida de la nobleza
描く|えがく|dibujar, retratar
茶道|さどう|ceremonia del té|{茶道|さどう}の {作法|さほう}を {習|なら}う。|Aprender los modales de la ceremonia del té.
作法|さほう|etiqueta, modales
着替える|きがえる|cambiarse de ropa|{着物|きもの}に {着替|きが}える。|Ponerse un kimono.
模様|もよう|estampado, dibujo decorativo|{花|はな}の {模様|もよう}の {着物|きもの}|Un kimono con estampado de flores
布|ぬの|tela|{布|ぬの}を {赤|あか}く {染|そ}める。|Teñir la tela de rojo.
染める|そめる|teñir
絹|きぬ|seda|この {着物|きもの}は {絹|きぬ}で できている。|Este kimono es de seda.
道具|どうぐ|utensilio, herramienta|{茶道|さどう}の {道具|どうぐ}を {並|なら}べる。|Colocar los utensilios de la ceremonia del té.
材料|ざいりょう|material, ingrediente|{材料|ざいりょう}を {買|か}いに {行|い}く。|Ir a comprar los ingredientes.
木造|もくぞう|construcción de madera|{木造|もくぞう}の {家|いえ}に {住|す}む。|Vivir en una casa de madera.
屋根|やね|tejado|{屋根|やね}に {雪|ゆき}が {積|つ}もった。|Se acumuló nieve en el tejado.
積もる|つもる|acumularse
柱|はしら|columna, pilar|{太|ふと}い {柱|はしら}が {屋根|やね}を {支|ささ}えている。|Gruesos pilares sostienen el tejado.
支える|ささえる|sostener, apoyar
床|ゆか|piso, suelo de una casa|{床|ゆか}を きれいに {掃|は}く。|Barrer bien el suelo.
階段|かいだん|escalera|{石|いし}の {階段|かいだん}を {上|のぼ}る。|Subir la escalera de piedra.
廊下|ろうか|pasillo|{廊下|ろうか}を {走|はし}っては いけない。|No se corre por el pasillo.
玄関|げんかん|entrada de una casa|{玄関|げんかん}で {靴|くつ}を {脱|ぬ}ぐ。|Quitarse los zapatos en la entrada.
脱ぐ|ぬぐ|quitarse (ropa, zapatos)
内側|うちがわ|lado interior|{門|もん}の {内側|うちがわ}で {待|ま}つ。|Esperar en la parte interior de la puerta.
中央|ちゅうおう|centro|{庭|にわ}の {中央|ちゅうおう}に {池|いけ}が ある。|En el centro del jardín hay un estanque.
周り|まわり|alrededores
影|かげ|sombra, silueta|{木|き}の {影|かげ}が {長|なが}く なった。|La sombra del árbol se ha alargado.
香り|かおり|aroma|お{茶|ちゃ}の いい {香|かお}りが する。|Huele bien, a té.
伝説|でんせつ|leyenda|この {山|やま}には {狐|きつね}の {伝説|でんせつ}が ある。|En esta montaña hay una leyenda de zorros.
幸せ|しあわせ|felicidad|{家族|かぞく}の {幸|しあわ}せを {願|ねが}う。|Desear la felicidad de la familia.
運|うん|suerte|{今年|ことし}は {運|うん}が いい。|Este año tengo buena suerte.
感謝|かんしゃ|gratitud|{両親|りょうしん}に {感謝|かんしゃ}している。|Estoy agradecido a mis padres.
尊敬|そんけい|respeto, admiración|{先生|せんせい}を {尊敬|そんけい}している。|Admiro a mi profesor.
平等|びょうどう|igualdad|{人|ひと}は みんな {平等|びょうどう}だ。|Todas las personas son iguales.
落ち着く|おちつく|calmarse, estar sereno|{静|しず}かな {庭|にわ}に いると {落|お}ち{着|つ}く。|Me calmo en un jardín tranquilo.
眠る|ねむる|quedarse dormido, dormir|{赤|あか}ちゃんが {眠|ねむ}っている。|El bebé duerme.
隠れる|かくれる|esconderse|{月|つき}が {雲|くも}に {隠|かく}れた。|La luna se escondió tras las nubes.
枯れる|かれる|marchitarse|{水|みず}を やらないと {花|はな}が {枯|か}れる。|Si no se riegan, las flores se marchitan.
細かい|こまかい|minucioso, menudo|{細|こま}かい {模様|もよう}を {描|えが}く。|Dibujar un estampado minucioso.
滑らか|なめらか|liso, suave al tacto|{絹|きぬ}は とても {滑|なめ}らかだ。|La seda es muy suave.
@osaka 3
客|きゃく|cliente|{店|みせ}は {客|きゃく}で いっぱいだ。|La tienda está llena de clientes.
商品|しょうひん|mercancía, producto|{新|あたら}しい {商品|しょうひん}を {並|なら}べる。|Colocar los productos nuevos.
価格|かかく|precio (formal)|{商品|しょうひん}の {価格|かかく}を {比|くら}べる。|Comparar el precio de los productos.
税金|ぜいきん|impuestos|{税金|ぜいきん}を {払|はら}う。|Pagar impuestos.
給料|きゅうりょう|sueldo|{給料|きゅうりょう}が {上|あ}がった。|Me han subido el sueldo.
貯金|ちょきん|ahorros|{旅行|りょこう}の ために {貯金|ちょきん}する。|Ahorrar para un viaje.
現金|げんきん|dinero en efectivo|{現金|げんきん}で {払|はら}います。|Pago en efectivo.
財産|ざいさん|patrimonio, fortuna|{商売|しょうばい}で {財産|ざいさん}を {作|つく}った。|Hizo fortuna con el comercio.
宣伝|せんでん|publicidad|テレビで {店|みせ}を {宣伝|せんでん}する。|Anunciar la tienda en televisión.
広告|こうこく|anuncio|{駅|えき}に {大|おお}きな {広告|こうこく}が ある。|En la estación hay un gran anuncio.
流行|りゅうこう|moda, tendencia|{今年|ことし}の {流行|りゅうこう}の {色|いろ}|El color de moda de este año
開店|かいてん|apertura (de una tienda)|{十時|じゅうじ}に {開店|かいてん}します。|Abrimos a las diez.
営業|えいぎょう|actividad comercial, estar abierto|{営業|えいぎょう}{時間|じかん}は {九時|くじ}までです。|El horario comercial es hasta las nueve.
満員|まんいん|lleno, aforo completo|{満員|まんいん}{電車|でんしゃ}で {通|かよ}う。|Ir al trabajo en trenes abarrotados.
通う|かよう|ir con regularidad
食欲|しょくよく|apetito|いい {匂|にお}いで {食欲|しょくよく}が {出|で}る。|El buen olor abre el apetito.
栄養|えいよう|nutrición|{野菜|やさい}は {栄養|えいよう}が ある。|La verdura es nutritiva.
油|あぶら|aceite|{油|あぶら}で {揚|あ}げる。|Freír en aceite.
揚げる|あげる|freír
粉|こな|harina, polvo|{粉|こな}と {水|みず}を {混|ま}ぜる。|Mezclar harina y agua.
混ぜる|まぜる|mezclar
鍋|なべ|olla|{鍋|なべ}で {野菜|やさい}を {煮|に}る。|Cocer verduras en la olla.
煮る|にる|cocer, guisar
蒸す|むす|cocer al vapor|{魚|さかな}を {蒸|む}す。|Cocinar pescado al vapor.
味見|あじみ|cata, probar el sabor|スープを {味見|あじみ}する。|Probar la sopa.
腹|はら|barriga|{腹|はら}が {減|へ}った。|Tengo hambre.
減る|へる|disminuir
増える|ふえる|aumentar|{観光客|かんこうきゃく}が {増|ふ}えた。|Han aumentado los turistas.
観光客|かんこうきゃく|turista
笑顔|えがお|cara sonriente|{店員|てんいん}は {笑顔|えがお}で {迎|むか}えた。|El dependiente nos recibió con una sonrisa.
性格|せいかく|carácter|{明|あか}るい {性格|せいかく}の {人|ひと}|Una persona de carácter alegre
仲間|なかま|compañero, del grupo|{仲間|なかま}と {店|みせ}を {開|ひら}いた。|Abrí una tienda con unos compañeros.
友情|ゆうじょう|amistad|{二人|ふたり}の {友情|ゆうじょう}は {続|つづ}いた。|Su amistad perduró.
噂|うわさ|rumor|あの {店|みせ}の {噂|うわさ}を {聞|き}いた。|Oí rumores sobre esa tienda.
騒ぐ|さわぐ|alborotar|{夜中|よなか}に {騒|さわ}がないで ください。|No alborote a medianoche.
夜中|よなか|medianoche, plena noche
騙す|だます|engañar|{客|きゃく}を {騙|だま}しては いけない。|No hay que engañar a los clientes.
叫ぶ|さけぶ|gritar|{大|おお}きな {声|こえ}で {叫|さけ}ぶ。|Gritar en voz alta.
試す|ためす|probar, intentar|{新|あたら}しい {味|あじ}を {試|ため}す。|Probar un sabor nuevo.
交換|こうかん|intercambio|プレゼントを {交換|こうかん}する。|Intercambiar regalos.
配る|くばる|repartir|{店|みせ}の {前|まえ}で {広告|こうこく}を {配|くば}る。|Repartir publicidad delante de la tienda.
包む|つつむ|envolver|プレゼントを {紙|かみ}で {包|つつ}む。|Envolver un regalo en papel.
派手|はで|llamativo|{派手|はで}な {服|ふく}を {着|き}る。|Llevar ropa llamativa.
地味|じみ|discreto, sobrio|{地味|じみ}な {色|いろ}が {好|す}きだ。|Me gustan los colores discretos.
得意|とくい|punto fuerte, que se da bien|{料理|りょうり}が {得意|とくい}だ。|Se me da bien cocinar.
苦手|にがて|punto débil, que se da mal|{人前|ひとまえ}で {話|はな}すのが {苦手|にがて}だ。|Se me da mal hablar en público.
@hiroshima 3
爆弾|ばくだん|bomba|{町|まち}に {爆弾|ばくだん}が {落|お}とされた。|Lanzaron una bomba sobre la ciudad.
被害|ひがい|daños|{戦争|せんそう}の {被害|ひがい}を {伝|つた}える。|Dar a conocer los daños de la guerra.
破壊|はかい|destrucción|{多|おお}くの {建物|たてもの}が {破壊|はかい}された。|Muchos edificios fueron destruidos.
命|いのち|vida (de un ser)|{命|いのち}を {大切|たいせつ}に する。|Valorar la vida.
死ぬ|しぬ|morir|{多|おお}くの {人|ひと}が {死|し}んだ。|Murieron muchas personas.
死亡|しぼう|muerte, defunción|{事故|じこ}で {三人|さんにん}が {死亡|しぼう}した。|Tres personas murieron en el accidente.
苦しい|くるしい|penoso, sofocante|{息|いき}が {苦|くる}しい。|Me cuesta respirar.
息|いき|aliento, respiración
涙|なみだ|lágrima|{涙|なみだ}が {止|と}まらない。|No puedo parar de llorar.
悲しみ|かなしみ|tristeza|{悲|かな}しみを {乗|の}り{越|こ}える。|Superar la tristeza.
乗り越える|のりこえる|superar (una dificultad)|{苦|くる}しい {時代|じだい}を {乗|の}り{越|こ}えた。|Superaron una época penosa.
希望|きぼう|esperanza|{希望|きぼう}を {持|も}ち{続|つづ}ける。|Mantener la esperanza.
協力|きょうりょく|cooperación|みんなで {協力|きょうりょく}する。|Cooperar entre todos.
責任|せきにん|responsabilidad|{責任|せきにん}を {取|と}る。|Asumir la responsabilidad.
権利|けんり|derecho (facultad)|{教育|きょういく}を {受|う}ける {権利|けんり}|El derecho a recibir educación
受ける|うける|recibir; hacer (un examen)
法律|ほうりつ|ley|{法律|ほうりつ}を {守|まも}る。|Cumplir la ley.
政府|せいふ|gobierno|{政府|せいふ}が {計画|けいかく}を {発表|はっぴょう}した。|El gobierno anunció un plan.
発表|はっぴょう|anuncio, presentación pública
選挙|せんきょ|elecciones|{来月|らいげつ} {選挙|せんきょ}が ある。|El mes que viene hay elecciones.
大統領|だいとうりょう|presidente (de un país)|{大統領|だいとうりょう}が {広島|ひろしま}を {訪|おとず}れた。|El presidente visitó Hiroshima.
外交|がいこう|diplomacia|{外交|がいこう}で {問題|もんだい}を {解決|かいけつ}する。|Resolver un problema por la vía diplomática.
解決|かいけつ|solución
演説|えんぜつ|discurso|{平和|へいわ}に ついて {演説|えんぜつ}する。|Pronunciar un discurso sobre la paz.
記事|きじ|artículo (de prensa)|{新聞|しんぶん}の {記事|きじ}を {読|よ}む。|Leer un artículo del periódico.
情報|じょうほう|información|{正|ただ}しい {情報|じょうほう}を {集|あつ}める。|Reunir información correcta.
事件|じけん|suceso, caso|{大|おお}きな {事件|じけん}が {起|お}きた。|Ocurrió un gran suceso.
状況|じょうきょう|situación, circunstancias|{今|いま}の {状況|じょうきょう}を {説明|せつめい}する。|Explicar la situación actual.
影響|えいきょう|influencia, efecto|{天気|てんき}は {気分|きぶん}に {影響|えいきょう}する。|El tiempo influye en el ánimo.
結果|けっか|resultado|{試験|しけん}の {結果|けっか}を {待|ま}つ。|Esperar el resultado del examen.
目的|もくてき|propósito|{旅|たび}の {目的|もくてき}は {何|なん}ですか。|¿Cuál es el propósito de tu viaje?
技術|ぎじゅつ|técnica, tecnología|{日本|にほん}の {技術|ぎじゅつ}は {高|たか}い。|La tecnología japonesa es avanzada.
機械|きかい|máquina|{工場|こうじょう}の {機械|きかい}が {動|うご}く。|Las máquinas de la fábrica funcionan.
動く|うごく|moverse, funcionar
産業|さんぎょう|industria|{自動車|じどうしゃ}は {大切|たいせつ}な {産業|さんぎょう}だ。|El automóvil es una industria importante.
発展|はってん|desarrollo, progreso|{町|まち}は {大|おお}きく {発展|はってん}した。|La ciudad se desarrolló mucho.
資料|しりょう|documentación, datos|{資料館|しりょうかん}で {資料|しりょう}を {見|み}る。|Ver los documentos en el museo.
展示|てんじ|exposición|{当時|とうじ}の {写真|しゃしん}が {展示|てんじ}されている。|Se exponen fotos de aquella época.
当時|とうじ|en aquella época
世代|せだい|generación|{若|わか}い {世代|せだい}に {伝|つた}える。|Transmitir a la generación joven.
若い|わかい|joven
交差点|こうさてん|cruce, intersección|{交差点|こうさてん}で {止|と}まる。|Detenerse en el cruce.
移動|いどう|desplazamiento, traslado|バスで {移動|いどう}する。|Desplazarse en autobús.
燃える|もえる|arder|{火|ひ}が {燃|も}え{続|つづ}けている。|El fuego sigue ardiendo.
争う|あらそう|pelear, disputar|{国|くに}と {国|くに}が {争|あらそ}う。|Los países se enfrentan entre sí.
許す|ゆるす|perdonar, permitir|{相手|あいて}を {許|ゆる}す。|Perdonar al otro.
相手|あいて|la otra persona; rival
救う|すくう|salvar (de un peligro)|{医者|いしゃ}が {命|いのち}を {救|すく}った。|El médico salvó una vida.
失う|うしなう|perder (algo valioso)|{家族|かぞく}を {失|うしな}った。|Perdió a su familia.
@miyajima 3
海水|かいすい|agua de mar|{海水|かいすい}は {塩辛|しおから}い。|El agua de mar es salada.
潮|しお|marea|{潮|しお}が {満|み}ちて きた。|Está subiendo la marea.
満ちる|みちる|llenarse, subir (la marea)
沖|おき|mar adentro|{沖|おき}に {船|ふね}が {見|み}える。|Se ve un barco mar adentro.
浜辺|はまべ|orilla, playa|{浜辺|はまべ}で {貝|かい}を {拾|ひろ}う。|Recoger conchas en la orilla.
貝|かい|concha, marisco
拾う|ひろう|recoger (del suelo)
砂|すな|arena|{砂|すな}の {上|うえ}を {歩|ある}く。|Caminar sobre la arena.
底|そこ|fondo|{海|うみ}の {底|そこ}に {沈|しず}む。|Hundirse hasta el fondo del mar.
漁師|りょうし|pescador/a|{漁師|りょうし}は {朝|あさ} {早|はや}く {出|で}かける。|Los pescadores salen temprano.
乗客|じょうきゃく|pasajero/a|{乗客|じょうきゃく}が {船|ふね}を {降|お}りる。|Los pasajeros bajan del barco.
往復|おうふく|ida y vuelta|{往復|おうふく}の {切符|きっぷ}を {買|か}う。|Comprar un billete de ida y vuelta.
片道|かたみち|solo ida|{片道|かたみち}は {二百円|にひゃくえん}です。|La ida cuesta doscientos yenes.
時刻表|じこくひょう|horario (de transportes)|{船|ふね}の {時刻表|じこくひょう}を {見|み}る。|Mirar el horario del barco.
待合室|まちあいしつ|sala de espera|{待合室|まちあいしつ}で {座|すわ}って {待|ま}つ。|Esperar sentado en la sala de espera.
日帰り|ひがえり|excursión de un día|{日帰|ひがえ}りで {島|しま}へ {行|い}く。|Ir a la isla y volver en el día.
宿泊|しゅくはく|alojamiento, pernoctación|{宿泊|しゅくはく}の {料金|りょうきん}を {払|はら}う。|Pagar el precio del alojamiento.
料金|りょうきん|tarifa
滞在|たいざい|estancia|{島|しま}に {三日|みっか} {滞在|たいざい}する。|Quedarse tres días en la isla.
体験|たいけん|vivencia, probar en persona|{日本|にほん}の {文化|ぶんか}を {体験|たいけん}する。|Vivir la cultura japonesa en primera persona.
感動|かんどう|emoción profunda|{美|うつく}しい {景色|けしき}に {感動|かんどう}した。|Me emocionó el hermoso paisaje.
印象|いんしょう|impresión|{島|しま}の {第一|だいいち}{印象|いんしょう}は よかった。|La primera impresión de la isla fue buena.
不思議|ふしぎ|misterioso, extraño|{不思議|ふしぎ}な {夢|ゆめ}を {見|み}た。|Tuve un sueño extraño.
野生|やせい|salvaje|{野生|やせい}の {鹿|しか}が {歩|ある}いている。|Hay ciervos salvajes paseando.
餌|えさ|comida para animales|{鹿|しか}に {餌|えさ}を やらないで ください。|No dé de comer a los ciervos.
角|つの|cuerno, asta|{鹿|しか}の {角|つの}は {硬|かた}い。|Las astas del ciervo son duras.
追いかける|おいかける|perseguir|{鹿|しか}が {子|こ}どもを {追|お}いかける。|Un ciervo persigue a un niño.
逃げる|にげる|huir|{猫|ねこ}が {逃|に}げた。|El gato se escapó.
枝|えだ|rama|{鳥|とり}が {枝|えだ}に {止|と}まった。|Un pájaro se posó en la rama.
夕日|ゆうひ|sol poniente|{夕日|ゆうひ}が {海|うみ}に {沈|しず}む。|El sol se pone en el mar.
輝く|かがやく|resplandecer|{海|うみ}が {夕日|ゆうひ}に {輝|かがや}く。|El mar resplandece al atardecer.
映る|うつる|reflejarse|{鳥居|とりい}が {水|みず}に {映|うつ}る。|El torii se refleja en el agua.
現れる|あらわれる|aparecer|{潮|しお}が {引|ひ}くと、{道|みち}が {現|あらわ}れる。|Al bajar la marea aparece un camino.
引く|ひく|tirar de; bajar (la marea)|{潮|しお}が {引|ひ}いて いる。|La marea está bajando.
消える|きえる|desaparecer, apagarse|{明|あ}かりが {消|き}えた。|Se apagó la luz.
過ごす|すごす|pasar (un rato, unas vacaciones)|{島|しま}で {休日|きゅうじつ}を {過|す}ごす。|Pasar el día libre en la isla.
休日|きゅうじつ|día no laborable
味わう|あじわう|saborear|{新鮮|しんせん}な {牡蠣|かき}を {味|あじ}わう。|Saborear ostras frescas.
新鮮|しんせん|fresco (alimentos)
懐かしい|なつかしい|que trae recuerdos, añorado|{懐|なつ}かしい {歌|うた}を {聞|き}いた。|Oí una canción que me trajo recuerdos.
別れ|わかれ|despedida|{別|わか}れの {時|とき}が {来|き}た。|Llegó la hora de la despedida.
再び|ふたたび|de nuevo|{再|ふたた}び ここに {来|き}たい。|Quiero volver aquí de nuevo.
突然|とつぜん|de repente|{突然|とつぜん} {雨|あめ}が {降|ふ}り{出|だ}した。|De repente empezó a llover.
次第に|しだいに|poco a poco, gradualmente|{次第|しだい}に {暗|くら}く なった。|Fue oscureciendo poco a poco.
やがて||al poco tiempo, pronto|やがて {朝|あさ}に なった。|Al cabo de un rato amaneció.
永遠|えいえん|eternidad|この {景色|けしき}を {永遠|えいえん}に {忘|わす}れない。|Nunca olvidaré este paisaje.
`;
