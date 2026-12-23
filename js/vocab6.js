'use strict';
// ============================================================
//  GRAN AMPLIACIÓN DE VOCABULARIO, N5 a N2
//  Mismo formato que vocab.js; «@* nivel» = se reparte entre todos los lugares y
//  «^palabra» = comparte la frase de ejemplo de esa otra palabra (data.js)
// ============================================================
const VOCAB_TEXT_COMUN_2 = `
@* 1
気|き|ánimo, espíritu|^足元
子|こ|niño, hijo (breve)|^いじめる
高校|こうこう|instituto de bachillerato|{高校|こうこう}で {野球部|やきゅうぶ}に {入|はい}る。|Entro en el club de béisbol del instituto.
今月|こんげつ|este mes|{今月|こんげつ}は {支出|ししゅつ}が {多|おお}い。|Este mes hay muchos gastos.
来月|らいげつ|el mes que viene|^実は
先月|せんげつ|el mes pasado|^中学校
中学校|ちゅうがっこう|escuela secundaria|{先月|せんげつ}、{中学校|ちゅうがっこう}の {先生|せんせい}に {会|あ}いました。|El mes pasado me encontré con un profesor del colegio.
年|とし|año, edad|^しわ
大人|おとな|adulto|^遊園地
名|な|nombre (en compuestos)|あなたの {名|な}を ここに {書|か}いて ください。|Escriba aquí su nombre.
入学|にゅうがく|ingreso en la escuela|{大学|だいがく}の {入学|にゅうがく} {試験|しけん}は {大変|たいへん}です。|El examen de ingreso a la universidad es duro.
青|あお|color azul|{強|し}いて {言|い}えば {青|あお}が いい。|Si tengo que elegir, el azul.
黒|くろ|color negro|{白|しろ}と {黒|くろ}の {対照|たいしょう}が {美|うつく}しい。|El contraste entre blanco y negro es bello.
白|しろ|color blanco|^黒
酒|さけ|sake, alcohol|^果実
楽しみ|たのしみ|ilusión, ganas|^楽しい
一緒|いっしょ|juntos|^一緒に
大変|たいへん|duro, tremendo|^入学
週|しゅう|semana (en compuestos)|^土曜
絵画|かいが|pintura, cuadro artístico|{母|はは}は {絵画|かいが}の {教室|きょうしつ}に {通|かよ}っています。|Mi madre va a clases de pintura.
土曜|どよう|sábado (breve)|この {週|しゅう}は {土曜|どよう}も {日曜|にちよう}も {仕事|しごと}です。|Esta semana trabajo tanto el sábado como el domingo.
友|とも|amigo (literario)|^絵葉書
遊び|あそび|juego, diversión|^そのうち
曜日|ようび|día de la semana|^勘違い
日曜|にちよう|domingo (breve)|^土曜
金曜|きんよう|viernes (breve)|{金曜|きんよう}の {夜|よる}は {外食|がいしょく}します。|Los viernes por la noche como fuera.
女の子|おんなのこ|niña, chica|{女の子|おんなのこ}が {二人|ふたり}、{男の子|おとこのこ}が {三人|さんにん} います。|Hay dos niñas y tres niños.
男の子|おとこのこ|niño, chico|^女の子
二階|にかい|primer piso (la planta 2 en Japón)|{私|わたし}の {部屋|へや}は {二階|にかい}です。|Mi habitación está en la planta de arriba.
右手|みぎて|mano derecha|^左手
両手|りょうて|ambas manos|{両手|りょうて}を きれいに {洗|あら}いなさい。|Lávate bien las dos manos.
大好き|だいすき|encantar, gustar mucho|{少女|しょうじょ}は {草花|くさばな}が {大好|だいす}きだ。|A la niña le encantan las flores y las plantas.
皆さん|みなさん|todos ustedes|^皆
国語|こくご|lengua (japonesa), asignatura|{国語|こくご}の テキストは {二|に}{十|じゅっ} ページです。|El libro de lengua tiene veinte páginas.
外国語|がいこくご|lengua extranjera|{高校|こうこう}と {大学|だいがく}の {間|あいだ}に {外国語|がいこくご}を {勉強|べんきょう}しました。|Estudié una lengua extranjera entre el instituto y la universidad.
朝食|ちょうしょく|desayuno (formal)|{朝食|ちょうしょく}は パンと バターと ミルクです。|El desayuno es pan, mantequilla y leche.
昼食|ちゅうしょく|almuerzo (formal)|{昼食|ちゅうしょく}は {各自|かくじ}で {用意|ようい}する。|Cada uno prepara su almuerzo.
夕食|ゆうしょく|cena (formal)|{夕食|ゆうしょく}に {焼肉|やきにく}を {食|た}べました。|Cené carne a la parrilla.
飯|めし|arroz cocido, comida (coloquial)|{男|おとこ}たちは {飯|めし}を {食|た}べて、また {働|はたら}いた。|Los hombres comieron y volvieron a trabajar.
晩|ばん|noche (hasta acostarse)|^晩ご飯
四つ|よっつ|cuatro (cosas)|{土地|とち}を {四|よっ}つの {区画|くかく}に {分|わ}ける。|Divido el terreno en cuatro parcelas.
五つ|いつつ|cinco (cosas)|{箸置|はしお}きを {五|いつ}つ {並|なら}べる。|Coloco cinco reposapalillos.
根|ね|raíz|この {木|き}は {根|ね}が {長|なが}いです。|Este árbol tiene las raíces largas.
匹|ひき|contador de animales pequeños|{犬|いぬ} {二|に} {匹|ひき}と {散歩|さんぽ}します。|Paseo con dos perros.
帰り|かえり|vuelta, regreso|^六日
終わり|おわり|fin, final|^だいたい
嫌|いや|desagradable, no querer|{嫌|いや}な ことは {忘|わす}れましょう。|Olvidemos las cosas desagradables.
踊り|おどり|baile|^踊る
駅前|えきまえ|delante de la estación|^集合
教会|きょうかい|iglesia|^クリスマス
真ん中|まんなか|centro, en medio|{町|まち}の {真ん中|まんなか}に {川|かわ}が あります。|En el centro de la ciudad hay un río.
新年|しんねん|año nuevo|{新年|しんねん}、おめでとう。|¡Feliz año nuevo!
筆|ふで|pincel|{筆|ふで}で {字|じ}を {書|か}きます。|Escribo letras con pincel.
花火|はなび|fuegos artificiales|{夏|なつ}は {花火|はなび}を {見|み}に {行|い}きます。|En verano voy a ver los fuegos artificiales.
外出|がいしゅつ|salida (de casa)|{母|はは}は {外出|がいしゅつ}しています。|Mi madre ha salido.
外食|がいしょく|comer fuera|^金曜
寒さ|さむさ|frío (sensación)|^感覚
左手|ひだりて|mano izquierda|{右手|みぎて}で {書|か}いて、{左手|ひだりて}で {食|た}べます。|Escribo con la derecha y como con la izquierda.
月曜|げつよう|lunes (breve)|{月曜|げつよう}から {水曜|すいよう}まで {学校|がっこう}は {休|やす}みです。|No hay clase de lunes a miércoles.
水曜|すいよう|miércoles (breve)|^月曜
木曜|もくよう|jueves (breve)|{木曜|もくよう}に {毛布|もうふ}を {洗|あら}いました。|El jueves lavé la manta.
毛布|もうふ|manta|^木曜
雀|すずめ|gorrión|{庭|にわ}に {雀|すずめ}が {来|き}ました。|Ha venido un gorrión al jardín.
土産|みやげ|recuerdo (de un viaje)|{甥|おい}と {姪|めい}に お{土産|みやげ}を {買|か}う。|Compro regalos para mi sobrino y mi sobrina.
洋服|ようふく|ropa occidental|^官吏
黄色|きいろ|color amarillo|^黄色い
緑色|みどりいろ|color verde|{緑色|みどりいろ}の {消|け}しゴムを {買|か}いました。|Compré una goma de borrar verde.
消しゴム|けしゴム|goma de borrar|^緑色
手伝い|てつだい|ayuda (en tareas)|^お手伝い
週間|しゅうかん|semana (duración)|{一|いっ} {週間|しゅうかん}は {七日|なのか}です。|Una semana tiene siete días.
駐車|ちゅうしゃ|aparcamiento|ここは {駐車|ちゅうしゃ} {禁止|きんし}です。|Aquí está prohibido aparcar.
七つ|ななつ|siete (cosas)|りんごを {七|なな}つ ください。|Deme siete manzanas.
青空|あおぞら|cielo azul|{青空|あおぞら}に {白|しろ}い {鳥|とり}が {飛|と}んでいる。|Un pájaro blanco vuela por el cielo azul.
真っ赤|まっか|rojo intenso|{真っ赤|まっか}な トマトと きゅうりの サラダ。|Una ensalada de tomates bien rojos y pepino.
真っ白|まっしろ|blanco puro|{山|やま}は {雪|ゆき}で {真っ白|まっしろ}です。|La montaña está blanquísima de nieve.
洗濯機|せんたくき|lavadora|{洗濯機|せんたくき}に タオルを {入|い}れます。|Meto las toallas en la lavadora.
豚|ぶた|cerdo|{豚|ぶた}は きれいな {動物|どうぶつ}です。|El cerdo es un animal limpio.
腕時計|うでどけい|reloj de pulsera|{父|ちち}に {腕時計|うでどけい}を もらいました。|Mi padre me regaló un reloj de pulsera.
生き物|いきもの|ser vivo|{海|うみ}には いろいろな {生き物|いきもの}が います。|En el mar hay toda clase de seres vivos.
刺身|さしみ|sashimi, pescado crudo|^イカ
多分|たぶん|quizá, probablemente|{多分|たぶん}、あしたは {雨|あめ}でしょう。|Probablemente mañana llueva.
だいたい||más o menos, en general|{宿題|しゅくだい}は だいたい {終|お}わりました。|Los deberes están más o menos terminados.
病人|びょうにん|enfermo|{病人|びょうにん}に おかゆを {作|つく}ります。|Preparo gachas para el enfermo.
水着|みずぎ|bañador|{水着|みずぎ}と タオルを {持|も}って プールへ {行|い}く。|Voy a la piscina con el bañador y la toalla.
左側|ひだりがわ|lado izquierdo|{道|みち}の {左側|ひだりがわ}に {本屋|ほんや}、{右側|みぎがわ}に {花屋|はなや}が ある。|A la izquierda de la calle hay una librería y a la derecha una floristería.
右側|みぎがわ|lado derecho|^左側
両側|りょうがわ|ambos lados|{川|かわ}の {両側|りょうがわ}に {桜|さくら}が あります。|Hay cerezos a ambos lados del río.
向こう|むこう|allí, el otro lado|{川|かわ}の {向こう側|むこうがわ}に {村|むら}が ある。|Al otro lado del río hay un pueblo.
素敵|すてき|precioso, estupendo|{素敵|すてき}な ドレスですね。|¡Qué vestido tan bonito!
王様|おうさま|rey (respetuoso)|{昔|むかし}、この {国|くに}に {王様|おうさま}が いました。|Hace mucho había un rey en este país.
引っ越し|ひっこし|mudanza|{引っ越|ひっこ}しで {家具|かぐ}を {買|か}いました。|Compré muebles por la mudanza.
麦|むぎ|trigo, cebada|この パンは {麦|むぎ}から {作|つく}ります。|Este pan se hace de trigo.
遊園地|ゆうえんち|parque de atracciones|{大人|おとな}も {子|こ}どもも この {遊園地|ゆうえんち}が {大好|だいす}きです。|A mayores y pequeños les encanta este parque de atracciones.
だいぶ||bastante|{日本語|にほんご}が だいぶ {上手|じょうず}に なりました。|Tu japonés ha mejorado bastante.
一杯|いっぱい|una taza, un vaso|^ご飯
運動会|うんどうかい|festival deportivo escolar|あしたは {学校|がっこう}の {運動会|うんどうかい}です。|Mañana es el festival deportivo del colegio.
口紅|くちべに|pintalabios|{姉|あね}は {赤|あか}い {口紅|くちべに}を {買|か}いました。|Mi hermana se compró un pintalabios rojo.
絵の具|えのぐ|pintura (material)|{絵の具|えのぐ}で {三日月|みかづき}を かきました。|Pinté una luna creciente con acuarelas.
ただ||gratis; solo|この お{茶|ちゃ}は ただです。|Este té es gratis.
豚肉|ぶたにく|carne de cerdo|{牛肉|ぎゅうにく}は {豚肉|ぶたにく}より {高|たか}い。|La ternera es más cara que el cerdo.
大雪|おおゆき|gran nevada|{大雪|おおゆき}で {電車|でんしゃ}が {止|と}まりました。|El tren se paró por la gran nevada.
上着|うわぎ|chaqueta, prenda de abrigo|^ハンカチ
お手伝い|おてつだい|ayuda, asistente doméstico|お{手伝|てつだ}いを しましょうか。|¿Te ayudo?
火曜|かよう|martes (breve)|^昼休み
昼休み|ひるやすみ|descanso de mediodía|{火曜|かよう}の {昼休|ひるやす}みに {会|あ}いましょう。|Veámonos el martes en el descanso de mediodía.
小鳥|ことり|pajarito|{小鳥|ことり}の {声|こえ}が {聞|き}こえます。|Se oye el canto de los pajaritos.
おる||estar (humilde)|{父|ちち}は {今|いま}、{家|いえ}に おります。|Mi padre está en casa ahora.
黒板|こくばん|pizarra|{先生|せんせい}は {黒板|こくばん}に {漢字|かんじ}を {書|か}きました。|El profesor escribió un kanji en la pizarra.
曇り|くもり|nublado|^曇る
九つ|ここのつ|nueve (cosas)|{卵|たまご}が {九|ここの}つ あります。|Hay nueve huevos.
大根|だいこん|rábano japonés|{大根|だいこん}と ねぎを {小|ちい}さく {切|き}ります。|Corto en trocitos el rábano y la cebolleta.
大通り|おおどおり|avenida, calle principal|{大通|おおどお}りで バイクが {止|と}まっています。|Hay una moto parada en la avenida.
歯ブラシ|はブラシ|cepillo de dientes|{歯|は}ブラシと タオルは バッグの {中|なか}です。|El cepillo de dientes y la toalla están en el bolso.
お前|おまえ|tú (muy informal)|お{前|まえ}、どこへ {行|い}く？|Tú, ¿adónde vas?
風呂|ふろ|baño, bañera|^さっぱり
夕暮れ|ゆうぐれ|anochecer|{夕暮|ゆうぐ}れの {空|そら}は ピンクです。|El cielo del anochecer es rosa.
昨夜|ゆうべ|anoche|{昨夜|ゆうべ}は よく {寝|ね}ました。|Anoche dormí bien.
焼肉|やきにく|carne a la parrilla|^夕食
母さん|かあさん|mamá|^お母さん
兄さん|にいさん|hermano mayor (trato familiar)|{兄|にい}さんと {姉|ねえ}さんは {東京|とうきょう}に います。|Mi hermano y mi hermana mayores están en Tokio.
姉さん|ねえさん|hermana mayor (trato familiar)|^兄さん
かわいそう||pobrecito, dar pena|かわいそうな {子犬|こいぬ}を {助|たす}けました。|Ayudé a un pobre perrito.
だめ||no vale, no se puede|^タバコ
たいてい||generalmente|{休|やす}みの {日|ひ}は たいてい {家|いえ}に います。|Los días libres suelo estar en casa.
遠足|えんそく|excursión escolar|{遠足|えんそく}で おにぎりを {食|た}べました。|En la excursión comimos bolas de arroz.
奥様|おくさま|señora (respetuoso)|{奥様|おくさま}は お{元気|げんき}ですか。|¿Qué tal está su señora?
飲み水|のみみず|agua potable|これは {飲み水|のみみず}では ありません。|Esto no es agua potable.
笑い声|わらいごえ|risas|となりの {部屋|へや}から {笑い声|わらいごえ}が します。|Se oyen risas en la habitación de al lado.
読み方|よみかた|cómo se lee|この {漢字|かんじ}の {読み方|よみかた}を {教|おし}えて ください。|Dígame cómo se lee este kanji.
乗り物|のりもの|vehículo, medio de transporte|{子|こ}どもは {乗り物|のりもの}が {好|す}きです。|A los niños les gustan los vehículos.
虫歯|むしば|caries|{甘|あま}い ものは {虫歯|むしば}に なります。|Los dulces producen caries.
昼寝|ひるね|siesta|ソファで {昼寝|ひるね}を しました。|Me eché la siesta en el sofá.
半日|はんにち|medio día|{半日|はんにち}だけ {働|はたら}きます。|Solo trabajo medio día.
また||otra vez, de nuevo|また {来週|らいしゅう} {会|あ}いましょう。|Nos vemos otra vez la semana que viene.
顔色|かおいろ|color de la cara, semblante|{顔色|かおいろ}が {悪|わる}いですね。|Tienes mala cara.
便所|べんじょ|retrete, aseo (informal)|{便所|べんじょ}は あちらです。|El retrete está por allí.
聞こえる|きこえる|oírse|^小鳥
割る|わる|romper, dividir|^管
再来年|さらいねん|dentro de dos años|{再来年|さらいねん}、{大学|だいがく}に {入|はい}ります。|Entraré en la universidad dentro de dos años.
四角い|しかくい|cuadrado (adjetivo)|{四角|しかく}い {箱|はこ}に チョコレートが あります。|Hay chocolate en la caja cuadrada.
晴れる|はれる|despejarse|^見込み
大嫌い|だいきらい|odiar, no soportar|{私|わたし}は {虫|むし}が {大嫌|だいきら}いです。|Odio los bichos.
違う|ちがう|ser distinto, no ser así|^話し言葉
座布団|ざぶとん|cojín para el suelo|{座布団|ざぶとん}に すわって ください。|Siéntese en el cojín.
本棚|ほんだな|estantería|^アルバム
焼き鳥|やきとり|brocheta de pollo|{焼き鳥|やきとり}と ビールを ください。|Póngame unas brochetas de pollo y una cerveza.
絵葉書|えはがき|postal|{友|とも}だちに {絵葉書|えはがき}を {送|おく}りました。|Envié una postal a un amigo.
手洗い|てあらい|lavado de manos, aseo|{手洗|てあら}いは {大切|たいせつ}です。|Lavarse las manos es importante.
洗面所|せんめんじょ|lavabo|{洗面所|せんめんじょ}の {電気|でんき}の スイッチは ここです。|El interruptor de la luz del lavabo está aquí.
水色|みずいろ|azul celeste|{水色|みずいろ}の セーターを {着|き}ています。|Llevo un jersey azul celeste.
冬休み|ふゆやすみ|vacaciones de invierno|{冬休|ふゆやす}みに スキーと スケートを します。|En las vacaciones de invierno hago esquí y patinaje.
夕焼け|ゆうやけ|puesta de sol roja|{海|うみ}の {夕焼|ゆうや}けは きれいです。|La puesta de sol en el mar es bonita.
冷める|さめる|enfriarse (la comida)|スープが {冷|さ}めますよ。|Se te va a enfriar la sopa.
下駄|げた|sandalias de madera|{下駄|げた}で {歩|ある}くのは {難|むずか}しい。|Es difícil andar con sandalias de madera.
迷子|まいご|niño perdido|デパートで {子|こ}どもが {迷子|まいご}に なりました。|Un niño se perdió en los grandes almacenes.
かわいい||mono, bonito|^かわいそう
父さん|とうさん|papá|^お父さん
石鹸|せっけん|jabón|^泡
うさぎ||conejo|うさぎは にんじんが {好|す}きです。|A los conejos les gustan las zanahorias.
カタカナ||katakana|^ひらがな
ひらがな||hiragana|カタカナと ひらがなを {覚|おぼ}えました。|Me aprendí el katakana y el hiragana.
忘れ物|わすれもの|objeto olvidado|{忘れ物|わすれもの}は ありませんか。|¿No te olvidas nada?
かえる||rana|かえるが {池|いけ}に {飛|と}びました。|La rana saltó al estanque.
なる||llegar a ser, convertirse|{春|はる}に なると、{暖|あたた}かくなる。|Cuando llega la primavera, hace más calor.
足し算|たしざん|suma|{足し算|たしざん}は {簡単|かんたん}です。|Sumar es fácil.
早起き|はやおき|madrugar|{早起|はやお}きは {体|からだ}に いいです。|Madrugar es bueno para la salud.
車椅子|くるまいす|silla de ruedas|{車椅子|くるまいす}で バスに {乗|の}ります。|Subo al autobús en silla de ruedas.
縫う|ぬう|coser|^ワンピース
蝉|せみ|cigarra|{夏|なつ}は {蝉|せみ}の {声|こえ}が します。|En verano se oyen las cigarras.
寿司|すし|sushi|^天ぷら
ゴミ||basura|^バケツ
釘|くぎ|clavo|{壁|かべ}に {釘|くぎ}が あります。|Hay un clavo en la pared.
割り箸|わりばし|palillos desechables|{割り箸|わりばし}と フォークと、どちらを {使|つか}いますか。|¿Usa palillos o tenedor?
ネズミ||ratón, rata|{台所|だいどころ}に ネズミが いる。|Hay un ratón en la cocina.
くも||araña|くもの {足|あし}は {八本|はっぽん}です。|La araña tiene ocho patas.
折る|おる|doblar, romper|{真四角|ましかく}な {紙|かみ}を {折|お}る。|Doblo un papel perfectamente cuadrado.
乗り降り|のりおり|subir y bajar (de un vehículo)|バスの {乗り降|のりお}りは ゆっくり どうぞ。|Suba y baje del autobús con calma, por favor.
危ない|あぶない|peligroso|^歩道
私たち|わたしたち|nosotros|{私|わたし}たちの チームが {勝|か}った。|Ganó nuestro equipo.
だんだん||poco a poco|だんだん {寒|さむ}く なります。|Poco a poco va haciendo más frío.
タバコ||tabaco|ここで タバコを {吸|す}っては だめです。|Aquí no se puede fumar tabaco.
おまわりさん||policía (de barrio)|おまわりさんに {道|みち}を {聞|き}きました。|Pregunté el camino a un policía.
足す|たす|sumar, añadir|^足りる
夕飯|ゆうはん|cena|^カレーライス
落し物|おとしもの|objeto perdido|{駅|えき}で {落し物|おとしもの}を しました。|Perdí algo en la estación.
ひも||cordón, cuerda|{赤|あか}い ひもを ください。|Deme un cordón rojo.
入れ物|いれもの|recipiente, envase|{入れ物|いれもの}に ありが いる。|Hay hormigas en el recipiente.
あり||hormiga|^入れ物
のり||alga nori|おにぎりに のりを {付|つ}けます。|Le pongo alga nori a la bola de arroz.
目薬|めぐすり|colirio|{毎日|まいにち} {目薬|めぐすり}を {使|つか}っています。|Uso colirio todos los días.
薬指|くすりゆび|dedo anular|{中指|なかゆび}と {薬指|くすりゆび}が {痛|いた}いです。|Me duelen los dedos corazón y anular.
中指|なかゆび|dedo corazón|^薬指
左利き|ひだりきき|zurdo|{弟|おとうと}は {左利|ひだりき}きです。|Mi hermano pequeño es zurdo.
葉っぱ|はっぱ|hoja (coloquial)|^葉
なし||sin, no hay|{砂糖|さとう}なしの コーヒーを ください。|Un café sin azúcar, por favor.
三日月|みかづき|luna creciente|^絵の具
仕方がない|しかたがない|no hay más remedio|バスが ないから、{仕方|しかた}がない。|Como no hay autobús, no queda otra.
喧嘩|けんか|pelea, riña|{弟|おとうと}と {喧嘩|けんか}を しました。|Me peleé con mi hermano pequeño.
ずいぶん||bastante, mucho|ずいぶん {大|おお}きく なりましたね。|¡Cuánto has crecido!
上げる|あげる|subir, levantar|^凧
閉まる|しまる|cerrarse|^シャッター
昨晩|さくばん|anoche (formal)|{昨晩|さくばん}、にぎり{寿司|ずし}を {食|た}べました。|Anoche comí sushi.
飴|あめ|caramelo|おばあさんが {飴|あめ}を くれました。|La abuela me dio un caramelo.
器用|きよう|mañoso, hábil|{姉|あね}は {手|て}が {器用|きよう}です。|Mi hermana es muy mañosa.
指す|さす|señalar, jugar al shōgi|{時計|とけい}の {針|はり}が {十二|じゅうに}を {指|さ}す。|Las agujas del reloj señalan las doce.
植える|うえる|plantar|^植木
降りしきる|ふりしきる|llover sin parar|^雨
にぎり寿司|にぎりずし|sushi moldeado a mano|^昨晩
酸っぱい|すっぱい|ácido, agrio|この みかんは {酸|す}っぱいです。|Esta mandarina está ácida.
かかる||tardar, costar, colgar|^どのくらい
おにぎり||bola de arroz|^遠足
お帰りなさい|おかえりなさい|bienvenido a casa|ただいま。— お{帰|かえ}りなさい。|¡Ya estoy en casa! — ¡Bienvenido!
お兄さん|おにいさん|hermano mayor (de otro), joven|お{兄|にい}さんと お{姉|ねえ}さんは お{元気|げんき}ですか。|¿Están bien tu hermano y tu hermana?
お姉さん|おねえさん|hermana mayor (de otro), señorita|^お兄さん
お手洗い|おてあらい|aseo, servicio|すみません、お{手洗|てあら}いは どこですか。|Perdone, ¿dónde está el aseo?
おしまい||se acabó, fin|{今日|きょう}の {授業|じゅぎょう}は これで おしまいです。|Aquí termina la clase de hoy.
おしゃれ||elegante, a la moda|おしゃれな コートですね。|Qué abrigo tan elegante.
おしゃべり||charla; hablador|{友|とも}だちと おしゃべりを します。|Charlo con los amigos.
いらっしゃいませ||bienvenido (en tiendas)|いらっしゃいませ。こちらへ どうぞ。|Bienvenido. Por aquí, por favor.
どういたしまして||de nada|どうもありがとう。— どういたしまして。|Muchas gracias. — De nada.
こちら||aquí, por aquí (cortés)|^いらっしゃいませ
そちら||ahí (cortés)|そちらは {何時|なんじ}ですか。|¿Qué hora es ahí?
どちら||cuál de los dos, dónde (cortés)|^天ぷら
どなた||quién (cortés)|あの {方|ほう}は どなたですか。|¿Quién es aquella persona?
これから||a partir de ahora|これから {映画|えいが}を {見|み}ます。|Ahora voy a ver una película.
こんな||un… como este|^すいか
そんな||un… como ese|そんな ことは {知|し}りません。|No sé nada de eso.
あんな||un… como aquel|あんな {高|たか}い {山|やま}に {登|のぼ}るんですか。|¿Vas a subir a una montaña tan alta?
どんな||qué tipo de|^楽器
そう||así, sí|はい、そう {思|おも}います。|Sí, así lo creo.
それ||eso|それは {私|わたし}の ペンです。|Eso es mi bolígrafo.
それで||por eso, así que|{熱|ねつ}が ある。それで {会社|かいしゃ}を {休|やす}んだ。|Tengo fiebre. Por eso no fui a trabajar.
それでは||entonces, bueno pues|それでは、{始|はじ}めましょう。|Bueno, empecemos.
それに||además|{安|やす}いです。それに おいしいです。|Es barato y, además, está rico.
だから||por eso|{雨|あめ}です。だから {家|いえ}に います。|Llueve. Por eso me quedo en casa.
では||bueno, entonces|では、また あした。|Bueno, hasta mañana.
じゃ||bueno, entonces (coloquial)|じゃ、{行|い}きましょう。|Venga, vamos.
すると||entonces, y en eso|{窓|まど}を {開|あ}けた。すると、{鳥|とり}が {入|はい}ってきた。|Abrí la ventana y, entonces, entró un pájaro.
もしもし||¿diga? (teléfono)|もしもし、{田|た}{中|なか}さんですか。|¿Diga? ¿Es Tanaka?
ちょっと||un poco, un momento|ちょっと どいて ください。|Apártate un poco.
どうぞ||adelante, por favor|^乗り降り
どうも||gracias; de algún modo|どうも すみません。|Lo siento mucho.
どこか||algún sitio|どこかで コーラを {飲|の}みませんか。|¿Tomamos una cola en algún sitio?
ようこそ||bienvenido|ようこそ、{日本|にほん}へ。|Bienvenido a Japón.
やる||hacer (informal)|{日曜日|にちようび}は サッカーを やる。|Los domingos juego al fútbol.
より||más que, desde|{肉|にく}より {魚|さかな}の ほうが {好|す}きです。|Me gusta más el pescado que la carne.
一人で|ひとりで|solo, por uno mismo|^人間
じゃがいも||patata|じゃがいもと かぼちゃと なすを {買|か}う。|Compro patatas, calabaza y berenjenas.
ぶどう||uva|^いちご
きのこ||seta|{秋|あき}は きのこが おいしいです。|En otoño las setas están ricas.
なす||berenjena|^じゃがいも
イカ||calamar|マグロと イカの {刺身|さしみ}が {好|す}きです。|Me gusta el sashimi de atún y calamar.
さじ||cuchara|さじで スープを {飲|の}みます。|Tomo la sopa con cuchara.
たんす||cómoda, armario|{服|ふく}を たんすに {入|い}れます。|Meto la ropa en la cómoda.
じっと||quieto, fijamente|^失礼
いろいろ||varios, de todo|^生き物
きちんと||correctamente, en orden|{部屋|へや}を きちんと {片付|かたづ}けなさい。|Ordena bien la habitación.
ちゃんと||como es debido|ちゃんと {薬|くすり}を {飲|の}みましたか。|¿Te has tomado la medicina como es debido?
やっぱり||como pensaba, al final|やっぱり {家|いえ}が {一番|いちばん}ですね。|Al final, como en casa en ningún sitio.
もし||si (condicional)|もし {雨|あめ}なら、{行|い}きません。|Si llueve, no voy.
アイスクリーム||helado|デザートは アイスクリームです。|El postre es helado.
アパート||apartamento, piso|^エアコン
アルバム||álbum|{本棚|ほんだな}に アルバムが あります。|En la estantería hay un álbum.
エアコン||aire acondicionado|アパートに エアコンが ありません。|En el apartamento no hay aire acondicionado.
エスカレーター||escalera mecánica|エスカレーターで {三階|さんがい}へ {行|い}きます。|Subo al tercer piso por la escalera mecánica.
オートバイ||motocicleta|オートバイに ガソリンを {入|い}れます。|Le pongo gasolina a la motocicleta.
オレンジ||naranja|オレンジと バナナと パイナップルが あります。|Hay naranjas, plátanos y piña.
カーテン||cortina|ドアの {前|まえ}に カーテンが あります。|Delante de la puerta hay una cortina.
カード||tarjeta|カードで {支払|しはら}うことが できます。|Se puede pagar con tarjeta.
カップ||taza con asa|カップと グラスを {洗|あら}いました。|Lavé las tazas y los vasos.
カメラマン||fotógrafo, cámara|カメラマンが {写真|しゃしん}を とります。|El fotógrafo hace fotos.
カラオケ||karaoke|{友|とも}だちと カラオケに {行|い}きました。|Fui al karaoke con amigos.
カレンダー||calendario|{新|あたら}しい カレンダーを {買|か}いました。|Compré un calendario nuevo.
ガソリン||gasolina|^オートバイ
ガソリンスタンド||gasolinera|ガソリンスタンドは どこですか。|¿Dónde está la gasolinera?
ガス||gas|ガスの {火|ひ}を {消|け}して ください。|Apaga el gas.
ギター||guitarra|ギターと ピアノと バイオリン。|Guitarra, piano y violín.
キロ||kilo, kilómetro|{駅|えき}まで {二|に} キロです。|Hay dos kilómetros hasta la estación.
キログラム||kilogramo|お{米|こめ}を {五|ご} キログラム ください。|Deme cinco kilogramos de arroz.
キロメートル||kilómetro (completo)|{富士山|ふじさん}まで {百|ひゃっ} キロメートルです。|Hay cien kilómetros hasta el monte Fuji.
クラス||clase, grupo|^女子
クリスマス||Navidad|クリスマスに {教会|きょうかい}へ {行|い}きます。|En Navidad voy a la iglesia.
グラム||gramo|{肉|にく}を {三百|さんびゃく} グラム ください。|Póngame trescientos gramos de carne.
グラス||vaso de cristal, copa|^カップ
グループ||grupo (de personas)|^ビデオ
コート||abrigo|^おしゃれ
コーラ||refresco de cola|^どこか
コピー||copia, fotocopia|この ページを コピーして ください。|Fotocopie esta página.
コンサート||concierto|コンサートの {後|あと}で パーティーが あります。|Después del concierto hay una fiesta.
コンピュータ||ordenador|コンピュータに データを {入|い}れる。|Introduzco los datos en el ordenador.
サービス||servicio, atención gratis|この コーヒーは サービスです。|Este café es gentileza de la casa.
サッカー||fútbol|^やる
サラダ||ensalada|^真っ赤
サンドイッチ||sándwich|サンドイッチと ハンバーガーを ください。|Un sándwich y una hamburguesa, por favor.
シャッター||obturador, persiana metálica|{店|みせ}の シャッターが {閉|し}まっています。|La persiana de la tienda está bajada.
スーツ||traje|スーツに ネクタイを します。|Me pongo corbata con el traje.
スーパーマーケット||supermercado|スーパーマーケットで チーズを {買|か}います。|Compro queso en el supermercado.
スープ||sopa|^冷める
スイッチ||interruptor|^洗面所
スキー||esquí|^冬休み
スケート||patinaje|^冬休み
スポーツ||deporte|{好|す}きな スポーツは {何|なに}ですか。|¿Qué deporte te gusta?
スリッパ||zapatillas de casa|スリッパを はいて ください。|Póngase las zapatillas.
ストーブ||estufa|ストーブの そばは {暖|あたた}かいです。|Junto a la estufa se está calentito.
セーター||jersey|^水色
センチ||centímetro|{高|たか}さは {十|じゅっ} センチです。|Mide diez centímetros de alto.
センチメートル||centímetro (completo)|{長|なが}さは {二|に} センチメートルです。|Mide dos centímetros de largo.
ソース||salsa|とんかつに ソースと レモンを かけます。|Al cerdo empanado le echo salsa y limón.
ソファ||sofá|^昼寝
タオル||toalla|^洗濯機
ダンス||baile moderno|ダンスの {音楽|おんがく}は テープで {聞|き}きます。|La música del baile la oímos en cinta.
チーズ||queso|^スーパーマーケット
チョコレート||chocolate|^四角い
テープ||cinta|^ダンス
テーマ||tema|{今日|きょう}の テーマは {旅行|りょこう}です。|El tema de hoy es los viajes.
テキスト||libro de texto|^国語
テニス||tenis|{大学院生|だいがくいんせい}に なって、テニスを {始|はじ}めた。|Al entrar en el posgrado empecé a jugar al tenis.
デート||cita romántica|{土曜日|どようび}に デートを します。|El sábado tengo una cita.
デザート||postre|^アイスクリーム
トイレットペーパー||papel higiénico|トイレットペーパーが ありません。|No hay papel higiénico.
トマト||tomate|^真っ赤
トラック||camión|{大|おお}きい トラックが {走|はし}っています。|Pasa un camión grande.
ドライブ||paseo en coche|{週末|しゅうまつ}は {海|うみ}へ ドライブに {行|い}きます。|El fin de semana vamos en coche al mar.
ドラマ||serie de televisión|この ドラマは おもしろいです。|Esta serie es interesante.
ドレス||vestido de gala|^素敵
ナイフ||cuchillo|ナイフと フォークで {食|た}べます。|Como con cuchillo y tenedor.
ネクタイ||corbata|^スーツ
ネックレス||collar|{母|はは}に ネックレスを あげました。|Le regalé un collar a mi madre.
ノック||llamar a la puerta|ドアを ノックして ください。|Llame a la puerta.
ハンカチ||pañuelo|{上着|うわぎ}の ポケットに ハンカチが ある。|Tengo un pañuelo en el bolsillo de la chaqueta.
ハンバーガー||hamburguesa|^サンドイッチ
バイオリン||violín|^ギター
バイク||moto|^大通り
バイト||trabajo por horas|^書店
バス停|バスてい|parada de bus|バス{停|てい}で バスを {待|ま}ちます。|Espero en la parada de autobús.
バスケットボール||baloncesto|バスケットボールと バレーボールを します。|Juego al baloncesto y al voleibol.
バター||mantequilla|^朝食
バッグ||bolso|^歯ブラシ
バナナ||plátano|^オレンジ
バレーボール||voleibol|^バスケットボール
パーティー||fiesta|^コンサート
パイナップル||piña|^オレンジ
パジャマ||pijama|パジャマで {朝|あさ}ごはんを {食|た}べます。|Desayuno en pijama.
パスポート||pasaporte (extranjerismo)|パスポートと ビザを {忘|わす}れないで ください。|No olvide el pasaporte y el visado.
パトカー||coche de policía|パトカーが {来|き}ました。|Ha venido un coche de policía.
パパ||papi|パパと ママと ピクニックに {行|い}きます。|Voy de pícnic con papá y mamá.
ママ||mami|^パパ
パンツ||pantalones, calzoncillos|この パンツは {長|なが}いです。|Estos pantalones son largos.
ビザ||visado|^パスポート
ビデオ||vídeo|グループで ビデオを {見|み}ます。|Vemos un vídeo en grupo.
ピアノ||piano|^ギター
ピクニック||pícnic|^パパ
ピンク||rosa (color)|^夕暮れ
ピンポン||pimpón|{温泉|おんせん}で ピンポンを しました。|Jugamos al pimpón en el balneario.
フォーク||tenedor|^割り箸
フィルム||película fotográfica|{古|ふる}い カメラに フィルムを {入|い}れます。|Pongo película en una cámara antigua.
プール||piscina|^水着
ページ||página|^国語
ベルト||cinturón|ズボンに ベルトを します。|Me pongo cinturón en el pantalón.
ベンチ||banco para sentarse|^ホーム
ホーム||andén|ホームの ベンチに すわって います。|Estoy sentado en un banco del andén.
ボール||pelota|{犬|いぬ}が ボールで {遊|あそ}んでいます。|El perro juega con una pelota.
ボールペン||bolígrafo|ボールペンで メモを {書|か}きます。|Escribo una nota con el bolígrafo.
ポケット||bolsillo|^ハンカチ
ポスト||buzón|{手紙|てがみ}を ポストに {入|い}れました。|Eché la carta al buzón.
マッチ||cerilla|マッチで {火|ひ}を つけます。|Enciendo fuego con una cerilla.
マフラー||bufanda|マフラーと マスクを して {出|で}かけます。|Salgo con bufanda y mascarilla.
マラソン||maratón|{兄|あに}は {毎年|まいとし} マラソンに {出|で}ます。|Mi hermano corre un maratón todos los años.
ミルク||leche (para café, bebé)|^朝食
メートル法|メートルほう|sistema métrico|{日本|にほん}は メートル{法|ほう}を {使|つか}います。|Japón usa el sistema métrico.
メモ||nota, apunte|^ボールペン
メニュー||menú, carta|メニューを {見|み}せて ください。|Enséñeme la carta, por favor.
ラジオ||radio|^レコード
レコード||disco de vinilo|ラジオで {古|ふる}い レコードを {聞|き}きました。|Oí un disco antiguo por la radio.
レストラン街|レストランがい|calle de restaurantes|この レストラン{街|がい}は {人|ひと}が {多|おお}いです。|En esta calle de restaurantes hay mucha gente.
レポート||informe, trabajo escrito|コンピュータで レポートを {書|か}きます。|Escribo el informe en el ordenador.
レモン||limón|^ソース
ワイシャツ||camisa de vestir|ワイシャツに ワインを こぼした。|Me derramé vino en la camisa.
ワイン||vino|ワインで {酔っ払|よっぱら}った。|Me emborraché con vino.
ワンピース||vestido|{母|はは}は ミシンで ワンピースを {縫|ぬ}います。|Mi madre cose un vestido a máquina.
バケツ||cubo|ゴミは この バケツに {入|い}れて ください。|Tire la basura en este cubo.
マスク||mascarilla|^マフラー
開く|あく|abrirse|^すると
他に|ほかに|además, aparte|{他|ほか}に {何|なに}か ありますか。|¿Alguna cosa más?
九日|ここのか|día 9, nueve días|{八日|ようか}と {九日|ここのか}は {忙|いそが}しいです。|El 8 y el 9 estoy ocupado.
五日|いつか|día 5, cinco días|{四日|よっか}と {五日|いつか}に {京都|きょうと}へ {行|い}きます。|El 4 y el 5 voy a Kioto.
三日|みっか|día 3, tres días|^一日
四日|よっか|día 4, cuatro días|^五日
二日|ふつか|día 2, dos días|{今日|きょう}は {二日|ふつか}、あしたは {三日|みっか}です。|Hoy es día 2 y mañana, 3.
八日|ようか|día 8, ocho días|^九日
六日|むいか|día 6, seis días|{六日|むいか}か {七日|なのか}に {帰|かえ}ります。|Volveré el 6 o el 7.
十日|とおか|día 10, diez días|{十日|とおか}に {給料|きゅうりょう}を もらいます。|El día 10 cobro el sueldo.
七日|なのか|día 7, siete días|^六日
一日|ついたち|día 1 del mes|{一日|ついたち}から {三日|みっか}まで {休|やす}みです。|Estaré de vacaciones del 1 al 3.
二十日|はつか|día 20, veinte días|{二十日|はつか}は {母|はは}の {誕生日|たんじょうび}です。|El 20 es el cumpleaños de mi madre.
玉ねぎ|たまねぎ|cebolla|{豚肉|ぶたにく}と にんじんと {玉|たま}ねぎを {買|か}います。|Compro carne de cerdo, zanahoria y cebolla.
くれる||darme (a mí)|{八百屋|やおや}が りんごを おまけして くれた。|El verdulero me regaló una manzana.
ご主人|ごしゅじん|marido (de otra persona)|ご{主人|しゅじん}は お{元気|げんき}ですか。|¿Cómo está su marido?
ごめん||perdón (informal)|ごめん、{待|ま}った？|Perdona, ¿has esperado mucho?
ごめんください||¿se puede? (al llamar)|ごめんください。だれか いますか。|¡Hola! ¿Hay alguien?
おめでとう||felicidades|^新年
再来月|さらいげつ|dentro de dos meses|{再来月|さらいげつ}、{国|くに}へ {帰|かえ}ります。|Vuelvo a mi país dentro de dos meses.
再来週|さらいしゅう|dentro de dos semanas|{再来週|さらいしゅう}から {夏休|なつやす}みです。|Las vacaciones de verano empiezan dentro de dos semanas.
こしょう||pimienta|こしょうを {少|すこ}し {入|い}れます。|Echo un poco de pimienta.
のち||después (tiempo)|あしたは {晴|はれ}れのち {雨|あめ}です。|Mañana hará sol y después lloverá.
者|もの|persona (humilde)|^嘲る
いとこ||primo|いとこと {海|うみ}へ {行|い}きました。|Fui al mar con mi primo.
ところ||lugar, sitio|きれいな ところですね。|Es un sitio bonito.
初めて|はじめて|por primera vez|^すいか
にんじん||zanahoria|^玉ねぎ
すいか||sandía|こんな {大|おお}きい すいかは {初|はじ}めてです。|Es la primera vez que veo una sandía tan grande.
まず||primero, ante todo|まず {手|て}を {洗|あら}いましょう。|Primero lavémonos las manos.
早く|はやく|rápido, temprano|^翌朝
大学生|だいがくせい|estudiante universitario|^お嬢さん
大晦日|おおみそか|31 de diciembre|{大晦日|おおみそか}に そばを {食|た}べます。|En Nochevieja se come soba.
大声|おおごえ|voz alta|{酔っ払|よっぱら}いが {大声|おおごえ}を {出|だ}す。|Un borracho da voces.
うちわ||abanico redondo|{夏|なつ}は うちわを {使|つか}います。|En verano uso un abanico.
天ぷら|てんぷら|tempura|{寿司|すし}と {天|てん}ぷらと、どちらが {好|す}きですか。|¿Qué te gusta más, el sushi o la tempura?
とんかつ||cerdo empanado|{昼|ひる}は とんかつを {食|た}べました。|A mediodía comí cerdo empanado.
ねぎ||cebolleta, puerro|^大根
すき焼き|すきやき|sukiyaki, guiso de ternera|{今夜|こんや}は すき{焼|や}きです。うどんも {入|い}れましょう。|Esta noche hay sukiyaki. Pongamos también fideos.
はんこ||sello personal (uso diario)|ここに はんこを お{願|ねが}いします。|Ponga aquí su sello, por favor.
風呂場|ふろば|zona del baño|{風呂場|ふろば}は あちらです。|El baño está por allí.
保育園|ほいくえん|guardería (infantil)|{娘|むすめ}は {保育園|ほいくえん}に {通|かよ}っています。|Mi hija va a la guardería.
しかし||sin embargo, pero|{高|たか}いです。しかし、いい ものです。|Es caro. Sin embargo, es bueno.
マグロ||atún|^イカ
みかん||mandarina|^酸っぱい
なくなる||desaparecer, acabarse|{財布|さいふ}が なくなりました。|Ha desaparecido mi cartera.
ただいま||ya estoy en casa|^お帰りなさい
裸足|はだし|descalzo|{裸足|はだし}で {歩|ある}くのは {気持|きも}ちが いい。|Da gusto andar descalzo.
いちご||fresa|ぶどうと いちごと、どちらが {好|す}きですか。|¿Qué te gusta más, las uvas o las fresas?
はさみ||tijeras|はさみで {紙|かみ}を {切|き}ります。|Corto el papel con tijeras.
うどん||fideos gruesos, udon|^すき焼き
きりん||jirafa|{動物園|どうぶつえん}で きりんを {見|み}ました。|Vi una jirafa en el zoo.
なぜ||por qué|なぜ {来|こ}なかったんですか。|¿Por qué no viniste?
いつでも||en cualquier momento|いつでも {電話|でんわ}して ください。|Llámame cuando quieras.
いる||estar (seres vivos)|^ネズミ
この||este|この {本|ほん}は {私|わたし}のです。|Este libro es mío.
二人前|ににんまえ|dos raciones|ラーメンを {二人前|ににんまえ} ください。|Dos raciones de ramen, por favor.
かぼちゃ||calabaza|^じゃがいも
八つ|やっつ|ocho (cosas)|^六つ
六つ|むっつ|seis (cosas)|{息子|むすこ}は {八|やっ}つ、{娘|むすめ}は {六|むっ}つです。|Mi hijo tiene ocho años y mi hija seis.
綺麗|きれい|bonito, limpio|{部屋|へや}が とても {綺麗|きれい}です。|La habitación está muy limpia.
きゅうり||pepino|^真っ赤
おやつ||merienda|{子|こ}どもの おやつを {作|つく}ります。|Preparo la merienda de los niños.
かなり||bastante, considerablemente|{今日|きょう}は かなり {寒|さむ}いです。|Hoy hace bastante frío.
すべて||todo|すべての {店|みせ}が {休|やす}みです。|Todas las tiendas están cerradas.
なかなか||bastante; no… fácilmente|バスが なかなか {来|き}ません。|El autobús no acaba de llegar.
二十歳|はたち|veinte años (edad)|{二十歳|はたち}から お{酒|さけ}が {飲|の}める。|A partir de los veinte años se puede beber alcohol.
ほうれん草|ほうれんそう|espinaca|ほうれん{草|そう}は {体|からだ}に いいです。|Las espinacas son buenas para la salud.
真っ黒|まっくろ|negro intenso|{手|て}が {真っ黒|まっくろ}ですよ。|Tienes las manos negras.
カレーライス||arroz con curri|{夕飯|ゆうはん}は カレーライスです。|La cena es arroz con curri.
アイスコーヒー||café con hielo|アイスコーヒーを {一|ひと}つ お{願|ねが}いします。|Un café con hielo, por favor.
本当に|ほんとうに|de verdad|^本当
あちこち||aquí y allá, por todas partes|{町|まち}の あちこちに {花|はな}が あります。|Hay flores por toda la ciudad.
あのね||oye, verás|あのね、いい {話|はなし}が あるの。|Oye, tengo una buena noticia.
お休み|おやすみ|buenas noches; descanso|もう {寝|ね}ます。お{休|やす}みなさい。|Ya me acuesto. Buenas noches.
どうもありがとう||muchas gracias|^どういたしまして
お医者さん|おいしゃさん|médico (amable)|お{医者|いしゃ}さんに {行|い}きなさい。|Ve al médico.
お帰り|おかえり|hola, bienvenido (en casa)|^お帰りなさい
おかわり||repetir plato|ごはんの おかわりは いかがですか。|¿Quiere más arroz?
おはよう||buenos días (informal)|おはよう。よく {寝|ね}た？|Buenos días. ¿Has dormido bien?
お坊さん|おぼうさん|monje budista|お{寺|てら}の お{坊|ぼう}さんと {話|はな}しました。|Hablé con el monje del templo.
これ||esto|これは いくらですか。|¿Cuánto cuesta esto?
さよなら||adiós|さよなら、{元気|げんき}でね。|Adiós, cuídate.
じいさん||abuelo, anciano|じいさんと ばあさんは {仲|なか}が いい。|El abuelo y la abuela se llevan bien.
ばあさん||abuela, anciana|^じいさん
けれど||pero, aunque|{小|ちい}さいけれど、いい {部屋|へや}です。|Es pequeña, pero es una buena habitación.
とんぼ||libélula|とんぼが {飛|と}んでいます。|Vuelan libélulas.
@* 2
以内|いない|dentro de, como mucho|{一時間|いちじかん}{以内|いない}に {帰|かえ}ります。|Vuelvo en menos de una hora.
大学院|だいがくいん|escuela de posgrado|{大学院|だいがくいん}で {化学|かがく}を {勉強|べんきょう}しています。|Estudio Química en la escuela de posgrado.
家庭|かてい|hogar, vida familiar|{明|あか}るい {家庭|かてい}を {作|つく}りたい。|Quiero formar un hogar alegre.
関心|かんしん|interés (por un tema)|{教授|きょうじゅ}は {西洋|せいよう}の {絵本|えほん}に {関心|かんしん}が ある。|Al profesor le interesan los libros ilustrados occidentales.
教授|きょうじゅ|catedrático, profesor universitario|^関心
会場|かいじょう|local, recinto del acto|^夫人
火|ひ|fuego|^ガス
昨年|さくねん|el año pasado (formal)|{一昨年|おととし}は {京都|きょうと}、{昨年|さくねん}は {奈良|なら}へ {行|い}きました。|Hace dos años fui a Kioto y el año pasado a Nara.
一昨年|おととし|hace dos años|^昨年
今回|こんかい|esta vez|{今回|こんかい}の {会合|かいごう}は {都内|とない}で あります。|Esta vez la reunión es en Tokio.
国内|こくない|dentro del país|この {車|くるま}は {国内|こくない}で {生産|せいさん}しています。|Este coche se produce en el país.
市内|しない|dentro de la ciudad|{市内|しない}の {住宅|じゅうたく}は {家賃|やちん}が {高|たか}い。|Los alquileres de la ciudad son caros.
首相|しゅしょう|primer ministro|{首相|しゅしょう}は {国外|こくがい}へ {出発|しゅっぱつ}した。|El primer ministro salió hacia el extranjero.
住宅|じゅうたく|vivienda|^市内
女性|じょせい|mujer (formal)|^男性
男性|だんせい|hombre (formal)|{男性|だんせい}も {女性|じょせい}も {参加|さんか}できます。|Pueden participar tanto hombres como mujeres.
女子|じょし|chica, femenino (en deportes)|この クラスは {女子|じょし}が {多|おお}いです。|En esta clase hay muchas chicas.
男子|だんし|chico, masculino (en deportes)|{男子|だんし}と {女子|じょし}の {試合|しあい}は {次回|じかい}です。|El partido masculino y el femenino serán la próxima vez.
人間|にんげん|ser humano|{人間|にんげん}は {一人|ひとり}では {生|い}きられない。|El ser humano no puede vivir solo.
生産|せいさん|producción|^国内
代表|だいひょう|representante|{彼|かれ}は クラスの {代表|だいひょう}です。|Él es el representante de la clase.
中心|ちゅうしん|centro|^市役所
長男|ちょうなん|hijo mayor|{長男|ちょうなん}は {会社員|かいしゃいん}、{次男|じなん}は {中学生|ちゅうがくせい}です。|El mayor es empleado y el segundo va al instituto.
長女|ちょうじょ|hija mayor|{長女|ちょうじょ}は {小学生|しょうがくせい}です。|La hija mayor va a primaria.
都内|とない|dentro de Tokio|^今回
時期|じき|época, momento|{今|いま}は {桜|さくら}の {時期|じき}です。|Ahora es época de cerezos en flor.
中学|ちゅうがく|secundaria (breve)|{中学|ちゅうがく}と {高等学校|こうとうがっこう}で {野球|やきゅう}を しました。|Jugué al béisbol en el colegio y en el instituto.
中学生|ちゅうがくせい|estudiante de secundaria|^長男
小学生|しょうがくせい|alumno de primaria|^長女
野球|やきゅう|béisbol|^中学
父親|ちちおや|padre (papel de padre)|{父親|ちちおや}と {母親|ははおや}が {学校|がっこう}へ {来|き}た。|Vinieron a la escuela el padre y la madre.
母親|ははおや|madre (papel de madre)|^父親
主婦|しゅふ|ama de casa|{母|はは}は {主婦|しゅふ}です。|Mi madre es ama de casa.
婦人|ふじん|señora, dama|この {店|みせ}は {婦人|ふじん}の {服|ふく}を {売|う}っています。|Esta tienda vende ropa de señora.
夫人|ふじん|esposa (de alguien, formal)|{市長|しちょう}と {夫人|ふじん}が {会場|かいじょう}に {着|つ}いた。|Llegaron al recinto el alcalde y su esposa.
市長|しちょう|alcalde|^夫人
支店|してん|sucursal|{会社|かいしゃ}の {支店|してん}が {大阪|おおさか}に あります。|La empresa tiene una sucursal en Osaka.
校長|こうちょう|director de escuela|^公平
書店|しょてん|librería (formal)|{書店|しょてん}で バイトを しています。|Trabajo por horas en una librería.
食品|しょくひん|producto alimenticio|^食料
食料|しょくりょう|alimentos, víveres|{食品|しょくひん}と {食料|しょくりょう}を {家|いえ}に {置|お}いておく。|Guardo alimentos y víveres en casa.
場面|ばめん|escena|{残酷|ざんこく}な {場面|ばめん}を {見|み}る。|Veo una escena cruel.
話題|わだい|tema de conversación|^斬新
受験|じゅけん|presentarse a un examen|{来年|らいねん}、{大学|だいがく}を {受験|じゅけん}します。|El año que viene me examino para entrar en la universidad.
入試|にゅうし|examen de ingreso|{入試|にゅうし}の {日時|にちじ}を {教|おし}えて ください。|Dígame la fecha y la hora del examen de ingreso.
予選|よせん|eliminatoria|{予選|よせん}は {正午|しょうご}に {開始|かいし}します。|La eliminatoria empieza a mediodía.
会合|かいごう|reunión, encuentro|^今回
開始|かいし|comienzo|^予選
運転手|うんてんしゅ|conductor, chófer|{運転手|うんてんしゅ}さんは {日中|にっちゅう} ずっと {働|はたら}きます。|El conductor trabaja todo el día.
何度|なんど|cuántas veces|{何度|なんど}も {電話|でんわ}しました。|Llamé muchas veces.
体育|たいいく|educación física|{体育|たいいく}の {時間|じかん}に {体操|たいそう}を します。|En educación física hacemos gimnasia.
鉄道|てつどう|ferrocarril|{日本|にほん}は {鉄道|てつどう}が {便利|べんり}です。|En Japón el ferrocarril es muy práctico.
乗用車|じょうようしゃ|turismo, coche de pasajeros|{乗用車|じょうようしゃ}が {二|に}{台|だい} {止|と}まっている。|Hay dos turismos parados.
下車|げしゃ|bajarse (del tren, bus)|{次|つぎ}の {駅|えき}で {下車|げしゃ}して ください。|Bájese en la próxima estación.
百貨店|ひゃっかてん|grandes almacenes|{百貨店|ひゃっかてん}で {婚約|こんやく}の {指輪|ゆびわ}を {買|か}った。|Compré el anillo de compromiso en unos grandes almacenes.
化学|かがく|química|^大学院
教科書|きょうかしょ|libro de texto|^数学
設定|せってい|ajuste, configuración|エアコンの {温度|おんど}を {設定|せってい}する。|Ajusto la temperatura del aire acondicionado.
席|せき|asiento|^番目
線|せん|línea|{紙|かみ}に {線|せん}を {引|ひ}いて ください。|Trace una línea en el papel.
青年|せいねん|joven (de unos 20 años)|^地上
地上|ちじょう|sobre el suelo, superficie|{青年|せいねん}は {地上|ちじょう}に {下|お}りた。|El joven bajó a tierra.
地下|ちか|subterráneo|{人質|ひとじち}を {地下|ちか}に {監禁|かんきん}する。|Encierran al rehén en el sótano.
代わり|かわり|sustituto, reemplazo|^代わりに
週刊|しゅうかん|semanal (publicación)|{週刊|しゅうかん}の {雑誌|ざっし}を {買|か}いました。|Compré una revista semanal.
支払い|しはらい|pago|^末日
値上げ|ねあげ|subida de precio|{電車|でんしゃ}の {値上|ねあ}げに {怒|いか}りを {感|かん}じる。|Siento indignación por la subida del tren.
割合|わりあい|proporción|{学生|がくせい}の {割合|わりあい}が {大|おお}きい。|La proporción de estudiantes es grande.
笑い|わらい|risa|{笑|わら}いは {活力|かつりょく}の {源|みなもと}だ。|La risa es fuente de energía.
暮らし|くらし|vida cotidiana|{質素|しっそ}な {暮|く}らしを する。|Llevo una vida sencilla.
怒り|いかり|ira, enfado|^値上げ
生きる|いきる|vivir, estar vivo|^人間
人々|ひとびと|la gente, las personas|^飢える
話し合い|はなしあい|conversación, diálogo|{家族|かぞく}で {話し合|はなしあ}いを する。|Lo hablamos en familia.
楽団|がくだん|orquesta, banda|^平日
感じ|かんじ|sensación, impresión|^値上げ
考え|かんがえ|idea, pensamiento|^つぶる
思い|おもい|sentimiento, pensamiento|^ええ
動き|うごき|movimiento|^素早い
流れ|ながれ|corriente, flujo|^ロック
取っ手|とって|asa, tirador|かばんの {取っ手|とって}が {外|はず}れました。|Se ha soltado el asa del bolso.
そば||al lado|^ストーブ
互い|たがい|el uno al otro, mutuo|^歩み寄る
以前|いぜん|antes, anteriormente|{以前|いぜん}、ここに {書店|しょてん}が ありました。|Antes había aquí una librería.
正午|しょうご|mediodía|^予選
場|ば|lugar, ocasión|^社交
当然|とうぜん|natural, lógico|それは {当然|とうぜん}です。|Eso es lógico.
年寄り|としより|persona mayor|^いたわる
半年|はんとし|medio año|^身長
一家|いっか|toda la familia|{一家|いっか} {四人|よにん}で {旅行|りょこう}します。|Viajamos los cuatro de la familia.
少女|しょうじょ|niña, muchacha|^大好き
仕方|しかた|modo de hacer|^仕方がない
残す|のこす|dejar, no terminar|^子孫
申し込み|もうしこみ|solicitud, inscripción|{申し込|もうしこ}みは {郵便|ゆうびん}で お{願|ねが}いします。|La solicitud, por correo, por favor.
郵便|ゆうびん|correo postal|^申し込み
喜び|よろこび|alegría|^喜ぶ
まもなく||dentro de poco|まもなく {特急|とっきゅう}が {発車|はっしゃ}します。|En breve saldrá el tren exprés.
広場|ひろば|plaza|^集合
柔道|じゅうどう|judo|^空手
主人|しゅじん|marido, dueño|^ご主人
傷|きず|herida, rasguño|^消毒
痛み|いたみ|dolor|^すっと
留学生|りゅうがくせい|estudiante extranjero|^空手
取る|とる|coger, tomar|^教員
終える|おえる|terminar (algo)|^中級
重さ|おもさ|peso|{荷物|にもつ}の {重|おも}さが {超過|ちょうか}する。|El equipaje excede el peso.
殺す|ころす|matar|{虫|むし}を {殺|ころ}さないで ください。|No mate a los bichos.
次回|じかい|la próxima vez|^男子
小型|こがた|tamaño pequeño, compacto|{小型|こがた}の {船|ふね}で {貨物|かもつ}を {運|はこ}ぶ。|Se transporta la carga en un barco pequeño.
温度|おんど|temperatura (de algo)|^設定
貨物|かもつ|mercancía, carga|^小型
通り|とおり|calle; tal como|^飲食店
日記|にっき|diario (escrito)|{毎晩|まいばん} {日記|にっき}を {書|か}きます。|Todas las noches escribo el diario.
弁当|べんとう|comida para llevar|{公園|こうえん}で {弁当|べんとう}を {食|た}べました。|Comí el almuerzo en el parque.
長さ|ながさ|longitud|^物差し
天井|てんじょう|techo|この {部屋|へや}は {天井|てんじょう}が {高|たか}い。|Esta habitación tiene el techo alto.
間違い|まちがい|error|この {答|こた}えは {間違|まちが}いです。|Esta respuesta es un error.
技|わざ|técnica, destreza|^次元
連休|れんきゅう|puente, días festivos seguidos|{連休|れんきゅう}に {帰省|きせい}します。|En el puente vuelvo a casa de mis padres.
一言|ひとこと|una palabra, comentario breve|{社長|しゃちょう}から {一言|ひとこと} お{願|ねが}いします。|Unas palabras del presidente, por favor.
絵本|えほん|libro ilustrado infantil|^関心
家具|かぐ|mueble|^引っ越し
牛肉|ぎゅうにく|carne de ternera|^豚肉
結構|けっこう|bastante, está bien (no, gracias)|^頂戴
元日|がんじつ|día de Año Nuevo|{元日|がんじつ}に {国旗|こっき}を {出|だ}します。|El 1 de enero sacamos la bandera.
厚さ|あつさ|grosor|^厚い
広さ|ひろさ|amplitud, superficie|^畑
暑さ|あつさ|calor (sensación)|{暑|あつ}さで もう バテた。|El calor me ha dejado sin fuerzas.
国旗|こっき|bandera nacional|^元日
座席|ざせき|asiento (en vehículo, sala)|バスの {座席|ざせき}に {座|すわ}ります。|Me siento en el asiento del autobús.
支払う|しはらう|pagar (formal)|^末日
車内|しゃない|dentro del vehículo|{車内|しゃない}で {電話|でんわ}しないで ください。|No hable por teléfono dentro del vagón.
寺院|じいん|templo (formal)|{京都|きょうと}には {古|ふる}い {寺院|じいん}が {多|おお}い。|En Kioto hay muchos templos antiguos.
祝い|いわい|celebración, regalo de felicitación|{祝|いわ}いの {日|ひ}に {赤飯|せきはん}を {炊|た}く。|En días festivos se cuece arroz con judías rojas.
階|かい|piso, planta|その {部屋|へや}は {五|ご}{階|かい}に あります。|Esa sala está en el quinto piso.
西洋|せいよう|Occidente|^関心
日付|ひづけ|fecha|{手紙|てがみ}に {日付|ひづけ}を {書|か}きます。|Escribo la fecha en la carta.
夕刊|ゆうかん|periódico de la tarde|{朝刊|ちょうかん}と {夕刊|ゆうかん}を {読|よ}みます。|Leo el diario de la mañana y el de la tarde.
朝刊|ちょうかん|periódico de la mañana|^夕刊
身分|みぶん|identidad, condición social|{身分|みぶん}の {分|わ}かる ものは ありますか。|¿Tiene algo que acredite su identidad?
氷|こおり|hielo|^カチカチ
皿洗い|さらあらい|lavar los platos|{父|ちち}が {皿洗|さらあら}いを します。|Mi padre friega los platos.
板|いた|tabla|{板|いた}に {釘|くぎ}を {打|う}つ。|Clavar un clavo en una tabla.
数学|すうがく|matemáticas|{数学|すうがく}の {教科書|きょうかしょ}を {忘|わす}れました。|Se me olvidó el libro de Matemáticas.
図書|としょ|libros (de biblioteca)|{図書|としょ}の {係|かかり}に なる。|Seré el encargado de los libros.
言い方|いいかた|manera de decir|その {言い方|いいかた}は よくない。|Esa forma de decirlo no está bien.
使い|つかい|recado, uso|^敬語
合う|あう|encajar, coincidir|^富
集合|しゅうごう|reunirse, punto de encuentro|{駅前|えきまえ}の {広場|ひろば}に {集合|しゅうごう}しましょう。|Reunámonos en la plaza de la estación.
足元|あしもと|a los pies, por donde se pisa|{足元|あしもと}に {気|き}を つけて ください。|Cuidado con dónde pisa.
今まで|いままで|hasta ahora|^今
様々|さまざま|diversos, varios|^解釈
続々|ぞくぞく|uno tras otro|{客|きゃく}が {続々|ぞくぞく}と {入社式|にゅうしゃしき}に {来|く}る。|Los invitados van llegando uno tras otro a la ceremonia de ingreso.
手作り|てづくり|hecho a mano|この {小物|こもの}は {手作|てづく}りです。|Este objeto está hecho a mano.
何でも|なんでも|cualquier cosa, todo|{子|こ}どもは {何|なん}でも {欲|ほ}しがる。|Los niños lo quieren todo.
世の中|よのなか|el mundo, la sociedad|{世の中|よのなか}には いろいろな {人|ひと}が いる。|En el mundo hay gente de todo tipo.
父母|ふぼ|padre y madre (formal)|{父母|ふぼ}に {感謝|かんしゃ}します。|Doy las gracias a mis padres.
暮れ|くれ|final del año, atardecer|^妻
役所|やくしょ|oficina pública, ayuntamiento|^出生
毛|け|pelo, lana|{犬|いぬ}の {毛|け}が {服|ふく}に {付|つ}いた。|Se me ha pegado pelo de perro a la ropa.
茶|ちゃ|té (color, planta)|^差し上げる
湯|ゆ|agua caliente|^やかん
進学|しんがく|pasar a estudios superiores|^推薦
水泳|すいえい|natación|{水泳|すいえい}は {体|からだ}に いい。|Nadar es bueno para la salud.
出来事|できごと|suceso, acontecimiento|{楽|たの}しい {出来事|できごと}を {思い出|おもいだ}す。|Recuerdo un suceso divertido.
家事|かじ|tareas del hogar|{夫|おっと}も {家事|かじ}を します。|Mi marido también hace las tareas de casa.
外科|げか|cirugía|{外科|げか}と {小児科|しょうにか}は {二階|にかい}です。|Cirugía y Pediatría están en el segundo piso.
家賃|やちん|alquiler (de la vivienda)|^市内
楽器|がっき|instrumento musical|どんな {楽器|がっき}が できますか。|¿Qué instrumento sabes tocar?
体操|たいそう|gimnasia|^体育
都立|とりつ|metropolitano, de Tokio|{都立|とりつ}の {高校|こうこう}に {通|かよ}っています。|Voy a un instituto metropolitano.
漁船|ぎょせん|barco de pesca|{漁船|ぎょせん}が {朝早|あさはや}く {海|うみ}へ {出|で}る。|Los pesqueros salen al mar temprano.
良い|よい|bueno (forma cuidada)|{今日|きょう}は {天気|てんき}が {良|よ}い。|Hoy hace buen tiempo.
科目|かもく|asignatura|^算数
知り合い|しりあい|conocido (persona)|{彼|かれ}とは パーティーで {知り合|しりあ}い、{親友|しんゆう}に なった。|Lo conocí en una fiesta y nos hicimos muy amigos.
続き|つづき|continuación|{引き続|ひきつづ}き {次|つぎ}の {番組|ばんぐみ}です。|A continuación, el siguiente programa.
平日|へいじつ|día laborable|{楽団|がくだん}の {練習|れんしゅう}は {平日|へいじつ}です。|Los ensayos de la orquesta son en días laborables.
服装|ふくそう|forma de vestir|{会社|かいしゃ}では {服装|ふくそう}に {気|き}を つけます。|En la empresa cuido la forma de vestir.
学年|がくねん|curso escolar|{学年|がくねん}の {終|お}わりに {修学旅行|しゅうがくりょこう}が ある。|A final de curso hay un viaje de estudios.
帰宅|きたく|vuelta a casa|{帰宅|きたく}は たいてい {八時|はちじ}です。|Suelo volver a casa a las ocho.
救急車|きゅうきゅうしゃ|ambulancia|{救急車|きゅうきゅうしゃ}で {病院|びょういん}へ {運|はこ}ばれた。|Lo llevaron al hospital en ambulancia.
市役所|しやくしょ|ayuntamiento|{町|まち}の {中心|ちゅうしん}に {市役所|しやくしょ}が あります。|En el centro de la ciudad está el ayuntamiento.
祝日|しゅくじつ|día festivo nacional|あしたは {祝日|しゅくじつ}で {休|やす}みです。|Mañana es fiesta y no se trabaja.
断る|ことわる|rechazar, negarse|^きっぱり
特急|とっきゅう|tren exprés limitado|^まもなく
日時|にちじ|fecha y hora|^入試
表紙|ひょうし|portada|{教科書|きょうかしょ}の {表紙|ひょうし}に {名前|なまえ}を {書|か}く。|Escribo mi nombre en la portada del libro.
冷凍|れいとう|congelado|{冷凍|れいとう}の {食品|しょくひん}は {便利|べんり}です。|Los alimentos congelados son prácticos.
握手|あくしゅ|apretón de manos|{二人|ふたり}は {握手|あくしゅ}を しました。|Los dos se dieron la mano.
安売り|やすうり|venta con descuento|スーパーで {卵|たまご}の {安売|やすう}りが ある。|Hay oferta de huevos en el súper.
祈り|いのり|oración, plegaria|{神主|かんぬし}が {祈|いの}りを {捧|ささ}げる。|El sacerdote sintoísta ofrece una plegaria.
婚約|こんやく|compromiso matrimonial|^百貨店
飾り|かざり|adorno|{木|き}に {飾|かざ}りを {吊|つ}るす。|Cuelgo adornos en el árbol.
食物|しょくもつ|comida, alimento|{体|からだ}に いい {食物|しょくもつ}を とりましょう。|Tomemos alimentos sanos.
真っ暗|まっくら|completamente oscuro|{外|そと}は もう {真っ暗|まっくら}です。|Fuera ya está completamente oscuro.
頭痛|ずつう|dolor de cabeza|^寒気
配達|はいたつ|reparto a domicilio|{牛乳|ぎゅうにゅう}を {配達|はいたつ}して もらいます。|Me traen la leche a casa.
美人|びじん|mujer guapa|あの {女優|じょゆう}は {美人|びじん}です。|Esa actriz es guapa.
宝石|ほうせき|joya|{宝石|ほうせき}の {店|みせ}に {入|はい}った。|Entré en una joyería.
留守|るす|ausencia de casa|{留守|るす}の {間|あいだ}、{隣|となり}の {人|ひと}に {頼|たの}みます。|Durante mi ausencia se lo encargo al vecino.
外側|そとがわ|parte de fuera|{窓|まど}の {外側|そとがわ}に {草花|くさばな}を {置|お}く。|Pongo plantas por la parte de fuera de la ventana.
乗せる|のせる|subir, llevar (en vehículo)|^タクシー
見舞い|みまい|visita a un enfermo|^お見舞い
居間|いま|sala de estar|{家族|かぞく}は {居間|いま}に います。|La familia está en la sala de estar.
歯科|しか|dentista, odontología|{歯科|しか}へ {行|い}くのが {怖|こわ}い。|Me da miedo ir al dentista.
車庫|しゃこ|garaje|{車庫|しゃこ}に {外車|がいしゃ}が ある。|En el garaje hay un coche extranjero.
出勤|しゅっきん|ir al trabajo|{毎朝|まいあさ} {八時|はちじ}に {出勤|しゅっきん}します。|Todas las mañanas voy al trabajo a las ocho.
食器|しょっき|vajilla|{食器|しょっき}を {棚|たな}に {置|お}きます。|Coloco la vajilla en la estantería.
速さ|はやさ|velocidad, rapidez|{速|はや}さを {競|きそ}う。|Compiten en velocidad.
歩道|ほどう|acera|{歩道|ほどう}を {歩|ある}きましょう。{車道|しゃどう}は {危|あぶ}ない。|Vayamos por la acera. La calzada es peligrosa.
片手|かたて|una mano|{片手|かたて}で {荷物|にもつ}を {持|も}つ。|Llevo el equipaje con una mano.
宝くじ|たからくじ|lotería|^海賊
皆様|みなさま|señoras y señores|{皆様|みなさま}、こちらへ どうぞ。|Señoras y señores, por aquí.
移す|うつす|trasladar, contagiar|^窓際
果実|かじつ|fruto|{果実|かじつ}の {酒|さけ}を {作|つく}る。|Hago licor de frutas.
花束|はなたば|ramo de flores|{先生|せんせい}に {花束|はなたば}を {渡|わた}しました。|Le entregué un ramo de flores a la profesora.
公民館|こうみんかん|centro cívico|{公民館|こうみんかん}で {生け花|いけばな}を {習|なら}います。|Aprendo ikebana en el centro cívico.
気楽|きらく|despreocupado|{一人暮|ひとりぐ}らしは {気楽|きらく}です。|Vivir solo es cómodo.
三角|さんかく|triángulo|{三角|さんかく}の おにぎりを {作|つく}る。|Hago bolas de arroz triangulares.
出入り|でいり|entradas y salidas|この {店|みせ}は {人|ひと}の {出入|でい}りが {多|おお}い。|En esta tienda entra y sale mucha gente.
手本|てほん|modelo, ejemplo|{先生|せんせい}の {字|じ}を {手本|てほん}に します。|Tomo como modelo la letra del profesor.
草原|そうげん|pradera|{馬|うま}が {草原|そうげん}を {走|はし}る。|Los caballos corren por la pradera.
病室|びょうしつ|habitación de hospital|{病室|びょうしつ}で {静|しず}かに して ください。|Guarde silencio en la habitación del hospital.
梅雨|つゆ|época de lluvias|{梅雨|つゆ}の {間|あいだ}は じめじめします。|Durante la época de lluvias todo está húmedo.
翌朝|よくあさ|la mañana siguiente|{翌朝|よくあさ}、{早|はや}く {出|で}かけた。|A la mañana siguiente salí temprano.
空き|あき|libre, hueco|^空き地
外す|はずす|quitar, desabrochar|{眼鏡|めがね}を {外|はず}して ください。|Quítese las gafas.
街角|まちかど|esquina|{街角|まちかど}の {花屋|はなや}で ばらを {買|か}った。|Compré rosas en la floristería de la esquina.
見物|けんぶつ|visita, ver (espectáculo)|{町|まち}を {見物|けんぶつ}して {歩|ある}く。|Recorro la ciudad visitándola.
修学旅行|しゅうがくりょこう|viaje de estudios|^学年
書物|しょもつ|libro (formal)|{古|ふる}い {書物|しょもつ}が {本棚|ほんだな}に ある。|Hay libros antiguos en la estantería.
寝室|しんしつ|dormitorio|{寝室|しんしつ}の {電球|でんきゅう}が {切|き}れた。|Se ha fundido la bombilla del dormitorio.
真夏|まなつ|pleno verano|{真夏|まなつ}の {海|うみ}は {人|ひと}が {多|おお}い。|En pleno verano hay mucha gente en la playa.
親友|しんゆう|mejor amigo|^知り合い
身の回り|みのまわり|efectos personales|{身の回|みのまわ}りの {物|もの}を {小包|こづつみ}で {送|おく}る。|Envío mis efectos personales en un paquete.
水族館|すいぞくかん|acuario|{水族館|すいぞくかん}で {白鳥|はくちょう}の ような {鳥|とり}を {見|み}た。|En el acuario vi un ave parecida a un cisne.
題|だい|título|{作文|さくぶん}に {題|だい}を つける。|Le pongo título a la redacción.
題名|だいめい|título (de una obra)|{映画|えいが}の {題名|だいめい}を {忘|わす}れた。|He olvidado el título de la película.
電報|でんぽう|telegrama|{昔|むかし}は {電報|でんぽう}を {打|う}ちました。|Antes se mandaban telegramas.
悪口|わるぐち|hablar mal de alguien|{人|ひと}の {悪口|わるぐち}を {言|い}っては いけない。|No hay que hablar mal de los demás.
夜明け|よあけ|amanecer|{夜明|よあ}けに {出発|しゅっぱつ}します。|Partimos al amanecer.
頼み|たのみ|petición, favor|^留守
わた||algodón|{布団|ふとん}に わたを {入|い}れる。|Relleno el futón de algodón.
一口|ひとくち|un bocado, un sorbo|{一口|ひとくち} {食|た}べて みて。|Prueba un bocado.
思い出す|おもいだす|recordar, acordarse|^出来事
支度|したく|preparativos|{旅行|りょこう}の {支度|したく}は できましたか。|¿Están listos los preparativos del viaje?
高等学校|こうとうがっこう|instituto (nombre completo)|^中学
小児科|しょうにか|pediatría|^外科
乗車|じょうしゃ|subir al tren o autobús|ご{乗車|じょうしゃ} ありがとうございます。|Gracias por viajar con nosotros.
通帳|つうちょう|cartilla del banco|{通帳|つうちょう}を {銀行|ぎんこう}に {忘|わす}れた。|Me dejé la cartilla en el banco.
白鳥|はくちょう|cisne|^水族館
美女|びじょ|bella mujer|『{美女|びじょ}と {野獣|やじゅう}』を {見|み}ました。|Vi «La bella y la bestia».
留守番|るすばん|quedarse al cuidado de la casa|{子|こ}どもが {留守番|るすばん}を している。|El niño se ha quedado al cuidado de la casa.
少々|しょうしょう|un poco (formal)|{少々|しょうしょう} お{待|ま}ちください。|Espere un momento, por favor.
なんで||por qué (coloquial)|なんで {泣|な}いているの？|¿Por qué lloras?
我が家|わがや|mi casa, mi familia|{我が家|わがや}へ ようこそ。|Bienvenidos a nuestra casa.
迎え|むかえ|ir a recoger a alguien|^駅長
合図|あいず|señal, seña|{手|て}で {合図|あいず}を しました。|Hice una señal con la mano.
受話器|じゅわき|auricular|{受話器|じゅわき}を {耳|みみ}に {当|あ}てる。|Me pongo el auricular en la oreja.
呼びかける|よびかける|llamar, dirigirse a|^呼ぶ
売店|ばいてん|quiosco, puesto|^週刊誌
白髪|しらが|canas|おふくろは {白髪|しらが}が {増|ふ}えた。|A mi madre le han salido más canas.
追いつく|おいつく|alcanzar (a alguien)|^追いかける
下宿|げしゅく|pensión, alojamiento|{学生|がくせい}の とき、{下宿|げしゅく}していました。|De estudiante vivía en una pensión.
火花|ひばな|chispa|{電線|でんせん}から {火花|ひばな}が {出|で}た。|Saltaron chispas del cable.
花びら|はなびら|pétalo|{花|はな}びらが ひらひら {落|お}ちる。|Los pétalos caen revoloteando.
乾電池|かんでんち|pila|{乾電池|かんでんち}を {取り替|とりか}える。|Cambio la pila.
校庭|こうてい|patio de la escuela|{校庭|こうてい}で ボールを けります。|Doy patadas al balón en el patio.
算数|さんすう|aritmética, matemáticas (primaria)|{好|す}きな {科目|かもく}は {算数|さんすう}です。|Mi asignatura favorita es Matemáticas.
写る|うつる|salir en la foto|{写真|しゃしん}に {小鳥|ことり}が {写|うつ}っている。|En la foto sale un pajarito.
小麦粉|こむぎこ|harina de trigo|{小麦粉|こむぎこ}と {卵|たまご}で ケーキを {作|つく}る。|Hago un pastel con harina y huevos.
植物園|しょくぶつえん|jardín botánico|{植物園|しょくぶつえん}の {中庭|なかにわ}は きれいだ。|El patio del jardín botánico es bonito.
申し上げる|もうしあげる|decir (humilde)|お{礼|れい}を {申し上|もうしあ}げます。|Le expreso mi agradecimiento.
中庭|なかにわ|patio interior|^植物園
昼過ぎ|ひるすぎ|primera hora de la tarde|{昼過|ひるす}ぎに {小雨|こさめ}が {降|お}りました。|A primera hora de la tarde cayó una llovizna.
田植え|たうえ|plantación del arroz|{六月|ろくがつ}に {田植|たう}えを します。|En junio se planta el arroz.
伝言|でんごん|recado|{伝言|でんごん}を お{願|ねが}いします。|¿Puede darle un recado?
積む|つむ|apilar, cargar|^どんどん
知り合う|しりあう|conocerse|{二人|ふたり}は {大学|だいがく}で {知り合|しりあ}った。|Los dos se conocieron en la universidad.
手のひら|てのひら|palma de la mano|^洗う
問い合わせる|といあわせる|consultar, preguntar|{電話|でんわ}で {問い合|といあ}わせて ください。|Consúltelo por teléfono.
余る|あまる|sobrar|{料理|りょうり}が {余|あま}りました。|Ha sobrado comida.
叫び|さけび|grito|^叫ぶ
駅員|えきいん|empleado de estación|{駅員|えきいん}さんに {乗り換|のりか}えを {聞|き}く。|Pregunto el transbordo al empleado de la estación.
くださる||darme (respetuoso)|{切符|きっぷ}を {二枚|にまい} ください。|Deme dos billetes.
何百|なんびゃく|cientos|{何百|なんびゃく}{人|にん}も {集|あつ}まった。|Se reunieron cientos de personas.
海辺|うみべ|orilla del mar|{海辺|うみべ}で {砂|すな}の {城|しろ}を {作|つく}る。|Hago un castillo de arena en la orilla del mar.
外人|がいじん|extranjero (puede ofender; mejor 外国人)|この {町|まち}には {外人|がいじん}が {多|おお}い。|En esta ciudad hay muchos extranjeros.
帰省|きせい|volver a casa de los padres|^連休
曲がり角|まがりかど|esquina, recodo|{曲がり角|まがりかど}に ポストが あります。|En la esquina hay un buzón.
くり||castaña|{秋|あき}に くりを {拾|ひろ}います。|En otoño recogemos castañas.
見合い|みあい|cita matrimonial concertada|{両親|りょうしん}は {見合|みあ}いで {結婚|けっこん}した。|Mis padres se casaron por un matrimonio concertado.
借り|かり|deuda, préstamo recibido|^マンション
できるだけ||en lo posible|できるだけ {早|はや}く {来|き}て ください。|Ven lo antes posible.
さらに||además, aún más|{雨|あめ}が さらに {強|つよ}く なった。|La lluvia arreció aún más.
始発|しはつ|primer tren del día|{始発|しはつ}の {電車|でんしゃ}は {五時|ごじ}です。|El primer tren sale a las cinco.
茶の間|ちゃのま|sala de estar familiar|{家族|かぞく}が {茶の間|ちゃのま}に {集|あつ}まる。|La familia se reúne en la sala de estar.
動かす|うごかす|mover|^機械
欲しい|ほしい|querer (tener algo)|{新|あたら}しい {靴|くつ}が {欲|ほ}しい。|Quiero unos zapatos nuevos.
注ぐ|そそぐ|verter, echar|コップに {水|みず}を {注|そそ}ぐ。|Echo agua en el vaso.
出入り口|でいりぐち|entrada y salida (puerta)|{出入り口|でいりぐち}に {人|ひと}が {立|た}っている。|Hay alguien de pie en la entrada.
なんだか||no sé por qué, algo|なんだか {眠|ねむ}いです。|No sé por qué, pero tengo sueño.
手首|てくび|muñeca (del brazo)|{手首|てくび}と {小指|こゆび}が {痛|いた}い。|Me duelen la muñeca y el meñique.
小雨|こさめ|llovizna|^昼過ぎ
大家|おおや|casero|{大家|おおや}さんは {親切|しんせつ}です。|El casero es amable.
古本|ふるほん|libro de segunda mano|{古本|ふるほん}を {三|さん}{冊|さつ} {買|か}いました。|Compré tres libros de segunda mano.
頼る|たよる|depender de, apoyarse en|{友|とも}だちを {頼|たよ}って {東京|とうきょう}へ {来|き}た。|Vine a Tokio contando con un amigo.
出会う|であう|encontrarse con|^熊
町中|まちなか|en la ciudad, entre las calles|{町中|まちなか}を {歩|ある}いて {探|さが}しました。|Lo busqué andando por la ciudad.
外れ|はずれ|afueras, fallo, sin premio|^取っ手
外車|がいしゃ|coche extranjero|^車庫
かける||colgar, poner|^アイロン
空手|からて|kárate|{留学生|りゅうがくせい}が {柔道|じゅうどう}と {空手|からて}を {習|なら}っている。|Los estudiantes extranjeros aprenden yudo y kárate.
見本|みほん|muestra|{見本|みほん}を {見|み}せて ください。|Enséñeme una muestra.
減らす|へらす|reducir|{作業|さぎょう}の {工程|こうてい}を {減|へ}らす。|Reducen los pasos del proceso.
好物|こうぶつ|comida favorita|{父|ちち}の {好物|こうぶつ}は くりご{飯|はん}です。|El plato favorito de mi padre es el arroz con castañas.
電柱|でんちゅう|poste eléctrico|{車|くるま}が {電柱|でんちゅう}に ぶつかった。|El coche chocó contra un poste.
物差し|ものさし|regla (para medir)|{物差|ものさ}しで {長|なが}さを はかる。|Mido el largo con la regla.
万年筆|まんねんひつ|pluma estilográfica|{万年筆|まんねんひつ}で {手紙|てがみ}を {書|か}く。|Escribo la carta con pluma.
乗り換え|のりかえ|transbordo|^駅員
普段着|ふだんぎ|ropa de diario|{普段着|ふだんぎ}で {来|き}て ください。|Ven con ropa de diario.
欲しがる|ほしがる|querer, codiciar (otra persona)|^何でも
育つ|そだつ|crecer, criarse|^高地
つばめ||golondrina|{春|はる}に つばめが {来|き}ます。|En primavera llegan las golondrinas.
草花|くさばな|flores y plantas|^外側
電球|でんきゅう|bombilla|^寝室
当番|とうばん|turno de servicio|{今週|こんしゅう}は {掃除|そうじ}の {当番|とうばん}です。|Esta semana me toca el turno de limpieza.
手すり|てすり|barandilla|^洗う
カラス||cuervo|カラスが ゴミを {食|た}べている。|Los cuervos se están comiendo la basura.
雨天|うてん|tiempo lluvioso|{雨天|うてん}の {場合|ばあい}は {中止|ちゅうし}です。|En caso de lluvia se cancela.
何千|なんぜん|miles|{空|そら}に {何千|なんぜん}もの {星|ほし}が ある。|En el cielo hay miles de estrellas.
酒屋|さかや|tienda de licores|{酒屋|さかや}で ビールを {買|か}う。|Compro cerveza en la tienda de licores.
出来上がり|できあがり|terminado, listo|もう すぐ {出来上|できあ}がりです。|Enseguida está listo.
小指|こゆび|dedo meñique|^手首
真夜中|まよなか|plena noche|{真夜中|まよなか}に {足音|あしおと}が した。|En plena noche se oyeron pasos.
早口|はやくち|hablar rápido|{彼|かれ}は {早口|はやくち}で、{分|わ}かりにくい。|Habla muy rápido y no se le entiende bien.
足音|あしおと|ruido de pasos|^真夜中
落ち葉|おちば|hojas caídas|{庭|にわ}の {落ち葉|おちば}を {集|あつ}める。|Recojo las hojas caídas del jardín.
小包|こづつみ|paquete postal|^身の回り
家出|いえで|fugarse de casa|{犬|いぬ}が {家出|いえで}を しました。|El perro se escapó de casa.
残暑|ざんしょ|calor de final de verano|{九月|くがつ}に なっても {残暑|ざんしょ}が {厳|きび}しい。|Aunque sea septiembre, el calor sigue fuerte.
悲しむ|かなしむ|entristecerse|^悲しい
預かる|あずかる|guardar (algo de otro)|^預ける
かご||cesta|かごに {果物|くだもの}を {入|い}れる。|Pongo fruta en la cesta.
たびたび||a menudo, repetidamente|{彼|かれ}は たびたび {日本|にほん}へ {行|い}く。|Él va a Japón a menudo.
外れる|はずれる|salirse, no acertar|^取っ手
呼び出す|よびだす|hacer venir, llamar|{先生|せんせい}に {呼び出|よびだ}されました。|El profesor me hizo llamar.
車道|しゃどう|calzada|^歩道
終点|しゅうてん|última parada|{終点|しゅうてん}まで {寝|ね}て しまった。|Me quedé dormido hasta la última parada.
祝う|いわう|celebrar, felicitar|^祝い
地下道|ちかどう|paso subterráneo|{地下道|ちかどう}を {通|とお}って ください。|Vaya por el paso subterráneo.
物置|ものおき|trastero|{使|つか}わない ものは {物置|ものおき}に ある。|Lo que no se usa está en el trastero.
閉じる|とじる|cerrar|{反射的|はんしゃてき}に {目|め}を {閉|と}じる。|Cierro los ojos por reflejo.
末日|まつじつ|último día|{月|つき}の {末日|まつじつ}に {支払|しはら}いが ある。|El último día del mes hay que pagar.
冷える|ひえる|enfriarse|{夜|よる}は {冷|ひ}えますね。|Por la noche refresca, ¿eh?
冷やす|ひやす|enfriar|ビールを {冷|ひ}やして おきます。|Pongo la cerveza a enfriar.
温まる|あたたまる|calentarse|^温める
写す|うつす|copiar, fotografiar|ノートを {写|うつ}させて ください。|Déjame copiar tus apuntes.
替える|かえる|cambiar, sustituir|{円|えん}を ドルに {替|か}える。|Cambio yenes por dólares.
近道|ちかみち|atajo|この {道|みち}は {近道|ちかみち}です。|Este camino es un atajo.
山登り|やまのぼり|montañismo|{父|ちち}の {趣味|しゅみ}は {山登|やまのぼ}りです。|La afición de mi padre es el montañismo.
食パン|しょくパン|pan de molde|^一斤
ひよこ||pollito|ひよこが {五|ご}{匹|ひき} {生|う}まれた。|Nacieron cinco pollitos.
着替え|きがえ|muda, cambiarse de ropa|^更衣室
通り過ぎる|とおりすぎる|pasar de largo|{家|いえ}の {前|まえ}を {通り過|とおりす}ぎた。|Pasé de largo por delante de casa.
発車|はっしゃ|salida (de un tren)|^まもなく
品切れ|しなぎれ|agotado|その {本|ほん}は {品切|しなぎ}れです。|Ese libro está agotado.
裏口|うらぐち|puerta trasera|{店|みせ}の {裏口|うらぐち}から {入|はい}る。|Entro por la puerta trasera de la tienda.
悪者|わるもの|malo, villano|{映画|えいが}の {悪者|わるもの}が {倒|たお}れた。|Cayó el malo de la película.
歌声|うたごえ|voz al cantar|{美|うつく}しい {歌声|うたごえ}が {聞|き}こえる。|Se oye una voz preciosa cantando.
丼|どんぶり|cuenco grande, plato sobre arroz|{昼|ひる}は {丼|どんぶり}を {食|た}べます。|A mediodía como un cuenco de arroz.
真っ最中|まっさいちゅう|en pleno, en lo mejor de|{今|いま}は {試験|しけん}の {真っ最中|まっさいちゅう}です。|Estamos en plenos exámenes.
年月日|ねんがっぴ|fecha (año, mes y día)|ここに {年月日|ねんがっぴ}を {書|か}きます。|Aquí se escribe la fecha.
枯葉|かれは|hoja seca|{北風|きたかぜ}が {枯葉|かれは}を {運|はこ}ぶ。|El viento del norte arrastra las hojas secas.
北風|きたかぜ|viento del norte|^枯葉
生け花|いけばな|arreglo floral, ikebana|^公民館
末っ子|すえっこ|hijo menor|{彼女|かのじょ}は {三人|さんにん}{兄弟|きょうだい}の {末っ子|すえっこ}です。|Es la pequeña de tres hermanos.
日当たり|ひあたり|exposición al sol|この {部屋|へや}は {日当|ひあ}たりが いい。|A esta habitación le da bien el sol.
お守り|おまもり|amuleto|{神社|じんじゃ}で お{守|まも}りを {買|か}った。|Compré un amuleto en el santuario.
以外|いがい|excepto, aparte de|{日曜日|にちようび}{以外|いがい}は {開|ひら}いています。|Abre todos los días excepto el domingo.
運動場|うんどうじょう|campo de deportes|{運動場|うんどうじょう}で {朝|あさ}の {体操|たいそう}を する。|Hacemos gimnasia matinal en el campo de deportes.
急病|きゅうびょう|enfermedad repentina|{社長|しゃちょう}は {急病|きゅうびょう}で {休|やす}みです。|El presidente no viene por una enfermedad repentina.
質屋|しちや|casa de empeños|{質屋|しちや}に {腕時計|うでどけい}を {持|も}っていく。|Llevo el reloj a la casa de empeños.
針金|はりがね|alambre|{針金|はりがね}を {曲|ま}げて かごを {作|つく}る。|Hago una cesta doblando alambre.
朝顔|あさがお|campanilla (flor)|{夏|なつ}の {朝|あさ}、{朝顔|あさがお}が {咲|さ}く。|En las mañanas de verano florecen las campanillas.
鉄橋|てっきょう|puente de hierro|{町|まち}の {外|はず}れに {鉄橋|てっきょう}が ある。|A las afueras de la ciudad hay un puente de hierro.
包み|つつみ|paquete, envoltorio|^包む
満月|まんげつ|luna llena|{今夜|こんや}は {満月|まんげつ}です。|Esta noche hay luna llena.
無口|むくち|callado|{父|ちち}は {無口|むくち}な {人|ひと}です。|Mi padre es un hombre callado.
増やす|ふやす|aumentar (algo)|^増える
長生き|ながいき|vida larga|{祖母|そぼ}は {長生|ながい}きした。|Mi abuela vivió muchos años.
空っぽ|からっぽ|vacío|{冷蔵庫|れいぞうこ}は {空|から}っぽです。|La nevera está vacía.
敬語|けいご|lenguaje honorífico|お{客|きゃく}{様|さま}には {敬語|けいご}を {使|つか}います。|Con los clientes se usa el lenguaje honorífico.
散る|ちる|caer (hojas, pétalos)|{桜|さくら}の {花|はな}が {散|ち}りました。|Se cayeron las flores del cerezo.
もっぱら||exclusivamente|{休日|きゅうじつ}は もっぱら {読書|どくしょ}です。|Los días libres me dedico solo a leer.
短所|たんしょ|defecto, punto flaco|{短気|たんき}な ところが {私|わたし}の {短所|たんしょ}です。|Mi defecto es que tengo mal genio.
ほど||tanto como, unos|{今年|ことし}は {去年|きょねん}ほど {寒|さむ}くない。|Este año no hace tanto frío como el pasado.
ばら||rosa (flor)|^街角
置物|おきもの|adorno, figura decorativa|{棚|たな}の {上|うえ}に {猫|ねこ}の {置物|おきもの}が ある。|Sobre el estante hay un gato de adorno.
手品|てじな|truco de magia|おじさんは {手品|てじな}が {上手|じょうず}です。|A mi tío se le dan bien los trucos de magia.
転がる|ころがる|rodar|{玉|たま}が コロコロ {転|ころ}がる。|La bolita rueda.
転がす|ころがす|hacer rodar|{玉|たま}を {床|ゆか}に {転|ころ}がす。|Hago rodar la bola por el suelo.
あちら||allí (cortés)|^便所
名札|なふだ|placa con el nombre|{胸|むね}に {名札|なふだ}を つけて ください。|Póngase la placa con su nombre en el pecho.
こぶ||chichón|{頭|あたま}を {打|う}って、こぶが できた。|Me di en la cabeza y me salió un chichón.
例える|たとえる|comparar, poner un ejemplo|^例えば
真っ青|まっさお|muy pálido, azul intenso|{彼|かれ}は {真っ青|まっさお}な {顔|かお}を していた。|Estaba muy pálido.
横書き|よこがき|escritura horizontal|この {本|ほん}は {横書|よこが}きです。|Este libro está escrito en horizontal.
似る|にる|parecerse a|^双子
眠気|ねむけ|somnolencia|コーヒーを {飲|の}むと {眠気|ねむけ}が {消|き}える。|Con un café se me quita el sueño.
顔立ち|かおだち|facciones|{優|やさ}しい {顔立|かおだ}ちの {人|ひと}です。|Es una persona de facciones dulces.
平気|へいき|tan tranquilo, no importar|{暗|くら}い {道|みち}でも {平気|へいき}です。|No me importa ir por calles oscuras.
目次|もくじ|índice (de contenidos)|{本|ほん}の {目次|もくじ}を {見|み}る。|Miro el índice del libro.
冷蔵|れいぞう|refrigeración|{肉|にく}は {冷蔵|れいぞう}で {送|おく}ります。|La carne se envía refrigerada.
離す|はなす|separar, soltar|{二位|にい}を {引き離|ひきはな}して {勝|か}つ。|Gana sacando ventaja al segundo.
生む|うむ|dar a luz, producir|^ひよこ
力持ち|ちからもち|forzudo|{兄|あに}は {力持|ちからも}ちです。|Mi hermano es muy forzudo.
四角|しかく|cuadrado, cuadrilátero|^四角い
気づく|きづく|darse cuenta|{錯誤|さくご}に {気|き}づく。|Me doy cuenta del error.
つまむ||coger con los dedos, picar|{塩|しお}を {少|すこ}し つまんで {入|い}れる。|Echo un pellizco de sal.
話し言葉|はなしことば|lengua hablada|{話し言葉|はなしことば}と {書き言葉|かきことば}は {違|ちが}います。|La lengua hablada y la escrita son distintas.
お世辞|おせじ|cumplido, halago|お{世辞|せじ}が {上手|じょうず}ですね。|Qué bien se te dan los halagos.
紀元|きげん|era (cristiana)|{紀元|きげん} {五|ご}{百年|ひゃくねん}ごろの {話|はなし}です。|Es una historia de hacia el año 500 de nuestra era.
差し上げる|さしあげる|ofrecer (humilde)|お{客|きゃく}{様|さま}に お{茶|ちゃ}を {差し上|さしあ}げる。|Ofrezco té a los invitados.
暗記|あんき|memorización|{漢字|かんじ}を {暗記|あんき}します。|Memorizo kanji.
ところどころ||aquí y allá|{壁|かべ}の {色|いろ}が ところどころ {違|ちが}う。|El color de la pared varía aquí y allá.
間違う|まちがう|equivocarse|^どうやら
身軽|みがる|ligero, sin cargas|{身軽|みがる}な {服|ふく}で {出|で}かける。|Salgo con ropa ligera.
下品|げひん|grosero, vulgar|{下品|げひん}な {言葉|ことば}を {使|つか}わないで。|No digas groserías.
毎度|まいど|cada vez, siempre|{毎度|まいど} ありがとうございます。|Gracias por su compra, como siempre.
もともと||en origen, desde siempre|この {家|いえ}は もともと {店|みせ}でした。|Esta casa era en origen una tienda.
間食|かんしょく|picar entre horas|{間食|かんしょく}を やめました。|He dejado de picar entre horas.
なんて||qué…, eso de|なんて {大|おお}きな {犬|いぬ}だろう。|¡Qué perro tan grande!
月見|つきみ|contemplar la luna|{月見|つきみ}を しながら お{茶|ちゃ}を {飲|の}む。|Tomamos té contemplando la luna.
次男|じなん|segundo hijo varón|^長男
着せる|きせる|vestir (a alguien)|^黒い
泊める|とめる|alojar|^旅館
話しかける|はなしかける|dirigir la palabra|{思い切|おもいき}って {話|はな}しかけた。|Me atreví a hablarle.
手ぬぐい|てぬぐい|toalla fina de algodón|^洗う
混じる|まじる|mezclarse|^粉
横切る|よこぎる|cruzar, atravesar|{猫|ねこ}が {道|みち}を {横切|よこぎ}った。|Un gato cruzó la calle.
回り道|まわりみち|rodeo|{回り道|まわりみち}を して {帰|かえ}りました。|Volví dando un rodeo.
曲げる|まげる|doblar, curvar|^針金
細長い|ほそながい|largo y estrecho|{細長|ほそなが}い {紙|かみ}を {使|つか}います。|Se usa un papel largo y estrecho.
参る|まいる|ir, venir (humilde)|{神社|じんじゃ}に お{参|まい}りする。|Visito el santuario.
つもり||intención|{来年|らいねん} {結婚|けっこん}する つもりです。|Tengo intención de casarme el año que viene.
貸し出す|かしだす|prestar|{図書|としょ}を {貸し出|かしだ}す {仕事|しごと}です。|Es un trabajo de prestar libros.
早まる|はやまる|adelantarse|^参拝
早速|さっそく|enseguida, sin demora|{早速|さっそく} {始|はじ}めましょう。|Empecemos enseguida.
日暮れ|ひぐれ|atardecer|{日暮|ひぐ}れまでに {帰|かえ}りなさい。|Vuelve antes de que anochezca.
耳元|みみもと|al oído|{耳元|みみもと}で {小|ちい}さく {話|はな}す。|Le hablo bajito al oído.
一人一人|ひとりひとり|cada persona|{一人一人|ひとりひとり} {名前|なまえ}を {呼|よ}びます。|Llamo a cada uno por su nombre.
意地悪|いじわる|malicioso, mala idea|{意地悪|いじわる}な {質問|しつもん}ですね。|Qué pregunta tan malintencionada.
下書き|したがき|borrador|{作文|さくぶん}の {下書|したが}きを する。|Hago el borrador de la redacción.
更衣室|こういしつ|vestuario|{更衣室|こういしつ}で {着替|きが}えて ください。|Cámbiese en el vestuario.
いきなり||de repente, sin avisar|{男|おとこ}が いきなり {入|はい}ってきた。|Un hombre entró de repente.
自習|じしゅう|estudio autónomo|{図書館|としょかん}で {自習|じしゅう}する。|Estudio por mi cuenta en la biblioteca.
初雪|はつゆき|primera nevada|{今朝|けさ}、{初雪|はつゆき}が {降|ふ}った。|Esta mañana cayó la primera nevada.
男らしい|おとこらしい|varonil|^男
女らしい|おんならしい|femenino, propio de mujer|^女
鳴らす|ならす|hacer sonar|{毎朝|まいあさ} {寺|てら}の {鐘|かね}を {鳴|な}らす。|Cada mañana hacen sonar la campana del templo.
ある||haber, cierto (alguno)|{彼|かれ}は {運動|うんどう}の {才能|さいのう}が ある。|Tiene talento para el deporte.
映す|うつす|reflejar, proyectar|{歌|うた}は {世相|せそう}を {映|うつ}す。|Las canciones reflejan la sociedad.
正座|せいざ|sentarse sobre los talones|{正座|せいざ}は {足|あし}が {痛|いた}く なる。|Sentarse sobre los talones acaba doliendo.
移る|うつる|trasladarse, contagiarse|{友|とも}だちに {風邪|かぜ}が {移|うつ}った。|Le pegué el resfriado a un amigo.
済む|すむ|acabar, bastar|^済ませる
辞める|やめる|dejar (un trabajo)|{会社|かいしゃ}を {辞|や}めました。|Dejé la empresa.
停留所|ていりゅうじょ|parada de autobús|{停留所|ていりゅうじょ}で {立ち止|たちど}まる。|Me detengo en la parada.
立ち止まる|たちどまる|detenerse|^停留所
青白い|あおじろい|pálido|{青白|あおじろ}い {月|つき}が {出|で}ている。|Ha salido una luna pálida.
ありがたい||ser de agradecer|{手伝|てつだ}って くれて、ありがたい。|Te agradezco que me ayudes.
夕立|ゆうだち|chaparrón de tarde|{夕立|ゆうだち}が {来|き}そうです。|Parece que viene un chaparrón.
気に入る|きにいる|gustar, agradar|この {部屋|へや}が {気に入|きにい}りました。|Me gusta esta habitación.
教わる|おそわる|aprender de alguien|{仕事|しごと}の いろはを {教|おそ}わる。|Aprendo el abecé del trabajo.
しみ||mancha|シャツの しみが {落|お}ちない。|La mancha de la camisa no sale.
待ち合わせる|まちあわせる|quedar con alguien|{駅|えき}で {待ち合|まちあ}わせましょう。|Quedemos en la estación.
はず||debería, se supone|{彼|かれ}は もう {着|つ}いた はずです。|Ya debería haber llegado.
立ち上がる|たちあがる|levantarse, ponerse de pie|いすから {立ち上|たちあ}がる。|Me levanto de la silla.
入室|にゅうしつ|entrar en la sala|{静|しず}かに {入室|にゅうしつ}して ください。|Entren en silencio.
まぶた||párpado|まぶたが {重|おも}く なってきた。|Se me cierran los párpados.
帰す|かえす|mandar a casa|{生徒|せいと}を {早|はや}く {家|いえ}へ {帰|かえ}す。|Mando a los alumnos pronto a casa.
小文字|こもじ|minúscula|{小文字|こもじ}で {書|か}いて ください。|Escríbalo en minúsculas.
生意気|なまいき|descarado, impertinente|{生意気|なまいき}な {子|こ}どもですね。|Qué niño tan descarado.
ない||no haber|^大した
ばか||tonto|ばかな ことを {言|い}わないで。|No digas tonterías.
洗い物|あらいもの|cosas para fregar|{夕飯|ゆうはん}の {洗い物|あらいもの}が たくさん ある。|Hay muchos platos de la cena por fregar.
明年|みょうねん|el próximo año (formal)|{明年|みょうねん}も よろしく お{願|ねが}いします。|Cuento con usted también el próximo año.
起き上がる|おきあがる|incorporarse|{病人|びょうにん}が ベッドから {起き上|おきあ}がる。|El enfermo se incorpora en la cama.
言い出す|いいだす|empezar a decir, proponer|{妹|いもうと}が {突然|とつぜん} {帰|かえ}ると {言い出|いいだ}した。|De pronto mi hermana dijo que se iba.
短気|たんき|irascible|^短所
しわ||arruga|{年|とし}を とって しわが {増|ふ}えた。|Con la edad me han salido más arrugas.
あっさり||ligero, sin más|あっさりした {料理|りょうり}が {好|す}きです。|Me gusta la comida ligera.
いけない||no se debe, malo|^悪口
うっかり||sin darse cuenta, despiste|うっかり {財布|さいふ}を {忘|わす}れました。|Me olvidé la cartera por despiste.
うろうろ||dar vueltas sin rumbo|{知|し}らない {男|おとこ}が うろうろしている。|Hay un desconocido dando vueltas.
うとうと||adormilarse|{電車|でんしゃ}で うとうとしました。|Me adormilé en el tren.
ええ||sí (suave)|ええ、{私|わたし}も そう {思|おも}います。|Sí, yo también lo creo.
おや||¡vaya!|おや、もう こんな {時間|じかん}だ。|¡Vaya, ya es esta hora!
おなら||pedo|おなかが {張|は}って、おならが {出|で}る。|Tengo el vientre hinchado y se me escapan pedos.
おしぼり||toallita húmeda|おしぼりで {手|て}を ふく。|Me limpio las manos con la toallita.
おふくろ||mi madre (coloquial)|^白髪
おでこ||frente (cara)|{熱|ねつ}を {見|み}るため、おでこを さわる。|Le toco la frente para ver si tiene fiebre.
かしこまりました||entendido, enseguida (al cliente)|かしこまりました。すぐ お{持|も}ちします。|Entendido. Enseguida se lo traigo.
かもしれない||quizá, puede que|あしたは {雪|ゆき}かもしれない。|Mañana puede que nieve.
がっかり||decepcionado|{試合|しあい}に {負|ま}けて がっかりした。|Me decepcionó perder el partido.
がらがら声|がらがらごえ|voz ronca|{風邪|かぜ}で がらがら{声|ごえ}です。|Tengo la voz ronca del resfriado.
きつい||apretado, duro|この {靴|くつ}は {少|すこ}し きついです。|Estos zapatos me aprietan un poco.
キラキラ||brillando, centelleante|{星|ほし}が キラキラ {光|ひか}っている。|Las estrellas brillan centelleantes.
ぎりぎり||justo, por los pelos|ぎりぎり {電車|でんしゃ}に {間に合|まにあ}った。|Cogí el tren por los pelos.
くしゃみ||estornudo|くしゃみが {止|と}まりません。|No paro de estornudar.
くすぐったい||que hace cosquillas|{足|あし}の {裏|うら}が くすぐったい。|Me hacen cosquillas en la planta del pie.
くたびれる||estar agotado|{一日中|いちにちじゅう} {歩|ある}いて くたびれた。|Estoy agotado de andar todo el día.
くっつく||pegarse|ご{飯|はん}が {指|ゆび}に くっつく。|El arroz se me pega a los dedos.
くっつける||pegar, juntar|{机|つくえ}と {机|つくえ}を くっつける。|Junto las mesas.
くるくる||dando vueltas|こまが くるくる {回|まわ}る。|La peonza gira y gira.
ぐっすり||profundamente (dormir)|{赤|あか}ちゃんは ぐっすり {寝|ね}ている。|El bebé duerme profundamente.
ぐるぐる||girando y girando|{犬|いぬ}が {庭|にわ}を ぐるぐる {走|はし}る。|El perro da vueltas por el jardín.
こっそり||a escondidas|{弟|おとうと}は こっそり お{菓子|かし}を {食|た}べた。|Mi hermano se comió los dulces a escondidas.
こんなに||tanto (como esto)|こんなに {暑|あつ}い {日|ひ}は {初|はじ}めてだ。|Nunca había hecho un día tan caluroso.
ゴロゴロ||rodar, holgazanear, tronar|{休|やす}みの {日|ひ}は {家|いえ}で ゴロゴロする。|Los días libres holgazaneo en casa.
さあ||¡venga!, bueno…|さあ、{出|で}かけましょう。|¡Venga, salgamos!
さっき||hace un momento|さっき {地震|じしん}が ありましたね。|Hace un momento ha habido un terremoto, ¿no?
さっさと||rápido, sin entretenerse|さっさと {宿題|しゅくだい}を しなさい。|Haz los deberes sin entretenerte.
さっぱり||refrescante; en absoluto|お{風呂|ふろ}に {入|はい}って さっぱりした。|Me di un baño y me quedé como nuevo.
さん||señor, señora|{駅員|えきいん}さん、{切符|きっぷ}が ありません。|Señor, no tengo el billete.
しばしば||a menudo (formal)|この {川|かわ}は しばしば {氾濫|はんらん}する。|Este río se desborda a menudo.
しまった||¡oh, no!|^終点
しゃがむ||agacharse|{道|みち}に しゃがんで {花|はな}を {見|み}る。|Me agacho en el camino a mirar una flor.
しゃっくり||hipo|しゃっくりが {止|と}まらない。|No se me pasa el hipo.
しょっちゅう||constantemente|{兄|あに}は しょっちゅう {遅|おく}れる。|Mi hermano llega tarde constantemente.
じめじめ||húmedo, pegajoso|{梅雨|つゆ}は {空気|くうき}が じめじめする。|En la época de lluvias el aire está húmedo.
すっかり||por completo|すっかり {暗|くら}く なりました。|Ha oscurecido por completo.
すっきり||despejado, a gusto|{寝|ね}たら {頭|あたま}が すっきりした。|Dormí y se me despejó la cabeza.
すやすや||dormir plácidamente|{赤|あか}ちゃんが すやすや {寝|ね}ている。|El bebé duerme plácidamente.
せっかち||impaciente|{父|ちち}は せっかちで、{待|ま}てない。|Mi padre es impaciente y no sabe esperar.
そっと||suavemente, sin ruido|ドアを そっと {閉|し}めた。|Cerré la puerta con suavidad.
その上|そのうえ|además, encima|{安|やす}くて、その{上|うえ} おいしい。|Es barato y, encima, está bueno.
そのうち||dentro de un tiempo|そのうち {遊|あそ}びに {行|い}きます。|Un día de estos iré a verte.
それとも||o bien|お{茶|ちゃ}、それとも コーヒー？|¿Té o café?
それほど||no tanto|それほど {高|たか}く ありません。|No es tan caro.
たっぷり||en abundancia|{時間|じかん}は たっぷり あります。|Hay tiempo de sobra.
だるい||sin fuerzas, pesado|{風邪|かぜ}で {体|からだ}が だるい。|Estoy sin fuerzas por el resfriado.
ちっとも||ni un poco|この {映画|えいが}は ちっとも おもしろくない。|Esta película no tiene ni pizca de gracia.
ちゃん||sufijo cariñoso|^ちゃんと
ですから||por eso (cortés)|{危険|きけん}です。ですから {入|はい}らないで ください。|Es peligroso. Por eso, no entre.
でかい||enorme (coloquial)|でかい {魚|さかな}が とれた。|He pescado un pez enorme.
とんでもない||ni hablar, qué va|お{金|かね}なんて、とんでもない。|¿Dinero? ¡Ni hablar!
とんとん||dar golpecitos|{母|はは}の {肩|かた}を とんとん たたく。|Le doy golpecitos en los hombros a mi madre.
ところが||sin embargo|{急|いそ}いだ。ところが {店|みせ}は {閉|し}まっていた。|Me di prisa. Sin embargo, la tienda estaba cerrada.
どうせ||total, de todos modos|どうせ {間に合|まにあ}わないよ。|Total, no vamos a llegar.
どうにか||de alguna manera|どうにか {宿題|しゅくだい}が {終|お}わった。|De alguna manera acabé los deberes.
どうやら||por lo visto|どうやら {道|みち}を {間違|まちが}えたようだ。|Por lo visto me he equivocado de camino.
ドキドキ||latir fuerte el corazón|{胸|むね}が ドキドキする。|Me late fuerte el corazón.
どのくらい||cuánto, cuánto tiempo|{駅|えき}まで どのくらい かかりますか。|¿Cuánto se tarda hasta la estación?
どんどん||sin parar, cada vez más|{雪|ゆき}が どんどん {積|つ}もる。|La nieve se acumula sin parar.
どんなに||por mucho que, cuánto|どんなに {忙|いそが}しくても {朝食|ちょうしょく}は {食|た}べる。|Por muy ocupado que esté, desayuno.
なぜなら||porque, es que|{行|い}けません。なぜなら、{仕事|しごと}が あるからです。|No puedo ir, porque tengo trabajo.
ニコニコ||sonriente|{店|みせ}の {人|ひと}は いつも ニコニコしている。|La gente de la tienda siempre está sonriente.
ニヤニヤ||sonrisita burlona|{兄|あに}は {手紙|てがみ}を {見|み}て ニヤニヤした。|Mi hermano miró la carta con una sonrisita.
のんびり||tranquilamente, relajado|{温泉|おんせん}で のんびりする。|Me relajo en el balneario.
のろのろ||muy despacio|{車|くるま}が のろのろ {動|うご}く。|Los coches avanzan muy despacio.
はらぺこ||muerto de hambre|{昼|ひる}を {食|た}べず、はらぺこだ。|No he almorzado y estoy muerto de hambre.
バラバラ||disperso, hecho pedazos|{紙|かみ}が バラバラに なった。|Los papeles quedaron desparramados.
ピカピカ||reluciente|{床|ゆか}を {磨|みが}いて ピカピカに する。|Friego el suelo hasta dejarlo reluciente.
ぴったり||justo, a la medida|この {靴|くつ}は {足|あし}に ぴったりだ。|Estos zapatos me quedan perfectos.
ふらふら||tambaleándose|{熱|ねつ}が あって、ふらふらする。|Tengo fiebre y me tambaleo.
ふわふわ||esponjoso|ふわふわの パンが {好|す}きです。|Me gusta el pan esponjoso.
ぶつかる||chocar|^電柱
ぶつぶつ||refunfuñar; granitos|{一人|ひとり}で ぶつぶつ {言|い}っている。|Está refunfuñando solo.
ぶらぶら||pasear sin rumbo|{町|まち}を ぶらぶら {歩|ある}く。|Paseo sin rumbo por la ciudad.
ぶら下がる|ぶらさがる|estar colgado|{猿|さる}が {木|き}に ぶら{下|さ}がっている。|El mono está colgado del árbol.
ぶら下げる|ぶらさげる|colgar|{腰|こし}に かぎを ぶら{下|さ}げる。|Llevo la llave colgada de la cintura.
ペコペコ||tener mucha hambre|おなかが ペコペコです。|Tengo un hambre que me muero.
ペラペラ||con soltura (un idioma)|{彼女|かのじょ}は {英語|えいご}が ペラペラです。|Ella habla inglés con soltura.
ほら||¡mira!|ほら、{富士山|ふじさん}が {見|み}えるよ。|¡Mira, se ve el monte Fuji!
ぼんやり||distraído, borroso|{窓|まど}の {外|そと}を ぼんやり {見|み}る。|Miro distraído por la ventana.
ボロボロ||hecho polvo, andrajoso|この {辞書|じしょ}は もう ボロボロだ。|Este diccionario ya está hecho polvo.
まあ||bueno, más o menos|まあ、いいでしょう。|Bueno, está bien.
まあまあ||regular, así así|テストは まあまあでした。|El examen me fue regular.
もしかしたら||a lo mejor|もしかしたら {留守|るす}かもしれない。|A lo mejor no está en casa.
もしかすると||tal vez|もしかすると {遅|おく}れます。|Tal vez llegue tarde.
やってくる||venir, llegar|{春|はる}が やってくる。|Llega la primavera.
よこす||enviar(me), pasar|{友|とも}だちが {荷物|にもつ}を よこした。|Un amigo me envió un paquete.
よだれ||baba|{赤|あか}ちゃんの よだれを ふく。|Le limpio la baba al bebé.
らしい||parece que, típico de|あの {二人|ふたり}は {結婚|けっこん}するらしい。|Parece que esos dos se casan.
わくわく||ilusionado|{旅行|りょこう}の {前|まえ}は わくわくする。|Antes de un viaje me siento ilusionado.
わがまま||caprichoso, egoísta|わがままを {言|い}っては いけません。|No hay que ser caprichoso.
アイデア||idea|いい アイデアが あります。|Tengo una buena idea.
アイロン||plancha|シャツに アイロンを かける。|Plancho la camisa.
アクセント||acento|この {言葉|ことば}の アクセントは {難|むずか}しい。|El acento de esta palabra es difícil.
アドバイス||consejo (extranjerismo)|{先輩|せんぱい}に アドバイスを もらった。|Un compañero mayor me dio un consejo.
アナウンサー||locutor|アナウンサーが ニュースを {読|よ}む。|El locutor lee las noticias.
キリスト教|キリストきょう|cristianismo|キリスト{教|きょう}の {教会|きょうかい}が ある。|Hay una iglesia cristiana.
ローマ字|ローマじ|letras latinas, romaji|{名前|なまえ}を ローマ{字|じ}で {書|か}きます。|Escribo mi nombre en letras latinas.
一休み|ひとやすみ|pequeño descanso|ここで {一休|ひとやす}みしましょう。|Descansemos aquí un poco.
一日中|いちにちじゅう|todo el día|^くたびれる
一年中|いちねんじゅう|todo el año|この {島|しま}は {一年中|いちねんじゅう} {暖|あたた}かい。|En esta isla hace calor todo el año.
飲食店|いんしょくてん|local de comidas|{飲食店|いんしょくてん}が {並|なら}ぶ {通|とお}りです。|Es una calle llena de locales de comida.
遠く|とおく|lejos, lugar lejano|^投げる
いつの間にか|いつのまにか|sin darse cuenta (del tiempo)|いつの{間|ま}にか {雨|あめ}が やんだ。|Sin darme cuenta, dejó de llover.
音読み|おんよみ|lectura on (de un kanji)|この {漢字|かんじ}の {音読|おんよ}みは {何|なに}ですか。|¿Cuál es la lectura on de este kanji?
休める|やすめる|dejar descansar|^昼
近く|ちかく|cerca|^国境
銀紙|ぎんがみ|papel de plata|チョコレートを {銀紙|ぎんがみ}で {包|つつ}む。|Envuelvo el chocolate en papel de plata.
くず||desperdicio, basura|くずは ゴミ{箱|ばこ}に {入|い}れます。|Los desperdicios se tiran a la papelera.
ご||prefijo de cortesía|ご {家族|かぞく}は お{元気|げんき}ですか。|¿Está bien su familia?
おせち料理|おせちりょうり|comida de Año Nuevo|{正月|しょうがつ}に おせち{料理|りょうり}を {食|た}べる。|En Año Nuevo comemos osechi.
お中元|おちゅうげん|regalo de verano|お{中元|ちゅうげん}に ビールを {送|おく}る。|Mando cerveza como regalo de verano.
口答え|くちごたえ|replicar, contestar mal|{親|おや}に {口答|くちごた}えを しては いけない。|No se debe contestar mal a los padres.
今にも|いまにも|a punto de|^今
作り話|つくりばなし|cuento inventado|それは {作り話|つくりばなし}でしょう。|Eso te lo has inventado, ¿no?
思いつき|おもいつき|ocurrencia|^思う
止む|やむ|cesar (lluvia, viento)|{雨|あめ}が やっと {止|や}む。|Por fin deja de llover.
持っていく|もっていく|llevarse (cosas)|^質屋
重たい|おもたい|pesado|^かばん
図書室|としょしつ|sala de lectura|{図書室|としょしつ}は {静|しず}かです。|La sala de lectura está en silencio.
切れる|きれる|cortarse, caducar|^寝室
先ほど|さきほど|hace un rato (formal)|^用事
前書き|まえがき|prefacio|{本|ほん}の {前書|まえが}きを {読|よ}みました。|Leí el prefacio del libro.
ようやく||por fin, a duras penas|ようやく {春|はる}に なった。|Por fin llegó la primavera.
かく||rascar|{頭|あたま}を かく くせが ある。|Tiene la manía de rascarse la cabeza.
送別会|そうべつかい|fiesta de despedida|{先生|せんせい}の {送別会|そうべつかい}を {開|ひら}きます。|Hacemos una fiesta de despedida al profesor.
大きさ|おおきさ|tamaño|^標準
大した|たいした|gran cosa, importante|{大|たい}した けがでは ない。|No es una herida importante.
大して|たいして|no muy (con negación)|この {店|みせ}は {大|たい}して {高|たか}くない。|Esta tienda no es muy cara.
大急ぎ|おおいそぎ|a toda prisa|{大急|おおいそ}ぎで {駅|えき}へ {走|はし}った。|Corrí a toda prisa a la estación.
大便|だいべん|heces|{大便|だいべん}を {検査|けんさ}します。|Se analizan las heces.
知らせ|しらせ|noticia, aviso|^おろおろ
知らせる|しらせる|avisar|^おろおろ
町外れ|まちはずれ|afueras del pueblo|{家|いえ}は {町外|まちはず}れに あります。|Mi casa está a las afueras del pueblo.
長話|ながばなし|conversación larga|{校長先生|こうちょうせんせい}の {話|はなし}は {長話|ながばなし}に なる。|Las charlas del director siempre se alargan.
とうとう||al final, por fin|とうとう {雪|ゆき}が {降|ふ}り{出|だ}した。|Al final empezó a nevar.
同音|どうおん|mismo sonido|「{橋|はし}」と「{箸|はし}」は {同音|どうおん}です。|«Puente» y «palillos» suenan igual.
こま||peonza|^くるくる
日の入り|ひのいり|puesta de sol|{冬|ふゆ}は {日の入|ひのい}りが {早|はや}い。|En invierno el sol se pone pronto.
売り切れ|うりきれ|agotado (en tienda)|{切符|きっぷ}は {一日|いちにち}で {売り切|うりき}れた。|Las entradas se agotaron en un día.
売り切れる|うりきれる|agotarse (en tienda)|この パンは もう {売り切|うりき}れです。|Este pan ya se ha agotado.
売れる|うれる|venderse|パンは たちまち {売|う}れた。|El pan se vendió en un instante.
はえ||mosca|はえが {飛|と}んでいる。|Hay una mosca volando.
むく||pelar (fruta)|りんごの {皮|かわ}を むく。|Pelo la manzana.
もっとも||razonable; ahora bien|あなたの {怒|いか}りは もっともです。|Es natural que estés enfadado.
よそ見|よそみ|mirar a otro lado|よそ{見|み}を しないで {運転|うんてん}する。|Conducir sin apartar la vista.
立ち読み|たちよみ|leer en la tienda sin comprar|{本屋|ほんや}で {立ち読|たちよ}みを する。|Leo en la librería sin comprar.
立てる|たてる|poner de pie, hacer (un plan)|^プラン
ほこり||polvo (suciedad)|{棚|たな}に ほこりが たまる。|Se acumula polvo en el estante.
ほうき||escoba|ほうきで {庭|にわ}を {掃|は}く。|Barro el jardín con la escoba.
すり||carterista|{電車|でんしゃ}の {中|なか}で すりに {注意|ちゅうい}。|Cuidado con los carteristas en el tren.
くじ||sorteo, papeleta|くじで テレビが {当|あ}たった。|Me tocó un televisor en un sorteo.
行き止まり|いきどまり|callejón sin salida|この {道|みち}は {行き止|いきど}まりです。|Esta calle no tiene salida.
側|がわ|lado, parte|{窓|まど}の {側|がわ}に {座|すわ}りたい。|Quiero sentarme en el lado de la ventana.
朝飯|あさめし|desayuno (coloquial)|もう {朝飯|あさめし}は {食|く}った？|¿Ya has desayunado?
天の川|あまのがわ|Vía Láctea|{夏|なつ}の {夜|よる}、{天の川|あまのがわ}が {見|み}える。|En las noches de verano se ve la Vía Láctea.
よそ行き|よそゆき|ropa de salir|よそ{行|ゆ}きの {服|ふく}を {着|き}る。|Me pongo la ropa de salir.
あざ||moratón|{転|ころ}んで、{足|あし}に あざが できた。|Me caí y me salió un moratón en la pierna.
あだ名|あだな|apodo|{子|こ}どもの ころ、あだ{名|な}が あった。|De niño tenía un apodo.
下ろす|おろす|bajar, sacar dinero|^キャッシュカード
気をつける|きをつける|tener cuidado|^足元
明々後日|しあさって|dentro de tres días|{明々後日|しあさって}は {友|とも}だちが {来|く}る。|Dentro de tres días viene un amigo.
どく||apartarse|^ちょっと
住まい|すまい|vivienda, residencia|{仮|かり}の {住|す}まいで {暮|く}らす。|Vivo en una vivienda provisional.
はみ出す|はみだす|sobresalir|{字|じ}が {紙|かみ}から はみ{出|だ}した。|Las letras se salieron del papel.
ひげ||barba, bigote|{父|ちち}は ひげを そった。|Mi padre se afeitó la barba.
やかん||hervidor|やかんで お{湯|ゆ}を {沸|わ}かす。|Hiervo agua en el hervidor.
生まれ|うまれ|nacimiento, origen|^ひよこ
かつら||peluca|かつらを かぶって {踊|おど}る。|Bailo con una peluca puesta.
お気に入り|おきにいり|favorito|この {店|みせ}が {私|わたし}の お{気に入|きにい}りです。|Esta tienda es mi favorita.
夏バテ|なつバテ|agotamiento por el calor|{夏|なつ}バテで {食|た}べられない。|El calor me ha quitado el apetito.
見た目|みため|aspecto, apariencia|{見た目|みため}は {悪|わる}いが、おいしい。|Tiene mal aspecto, pero está rico.
ちり紙|ちりがみ|pañuelo de papel tosco|ちり{紙|がみ}を {持|も}っていますか。|¿Tienes un pañuelo de papel?
つぐ||servir (bebida)|お{客|きゃく}さんに お{酒|さけ}を つぐ。|Le sirvo sake al invitado.
よし||¡bien!, vale|よし、やって みよう。|¡Venga, vamos a intentarlo!
まく||esparcir, sembrar|{袖|そで}を まくって {皿|さら}を {洗|あら}う。|Friego los platos remangado.
早々|そうそう|nada más, pronto|{帰|かえ}って {早々|そうそう}、{寝|ね}て しまった。|Nada más volver me quedé dormido.
回り|まわり|alrededor, vuelta|^回る
お||prefijo honorífico|^おや
寒気|さむけ|escalofrío|{頭痛|ずつう}が して、{寒気|さむけ}も します。|Me duele la cabeza y tengo escalofríos.
会長|かいちょう|presidente (de asociación)|^本社
今後|こんご|de ahora en adelante|{今後|こんご}も {新|あら}たな {本|ほん}を {書|か}きます。|Seguiré escribiendo nuevos libros.
新た|あらた|nuevo (formal)|^今後
大会|たいかい|torneo, gran asamblea|^国立
大手|おおて|gran empresa del sector|{大手|おおて}の {会社|かいしゃ}に {入社|にゅうしゃ}しました。|Entré en una gran empresa.
本社|ほんしゃ|sede central|{会長|かいちょう}は {本社|ほんしゃ}に います。|El presidente está en la sede central.
一時|いちじ|por un momento, temporalmente|{雨|あめ}が {一時|いちじ} {強|つよ}く {降|ふ}った。|Por un momento llovió con fuerza.
後半|こうはん|segunda mitad|{前半|ぜんはん}は {負|ま}けたが、{後半|こうはん}に {勝|か}った。|En la primera parte perdíamos, pero ganamos en la segunda.
前半|ぜんはん|primera mitad|^後半
国立|こくりつ|nacional, estatal|{国立|こくりつ}の {競技場|きょうぎじょう}で {大会|たいかい}が ある。|Hay un campeonato en el estadio nacional.
新人|しんじん|novato, cara nueva|^社会人
男女|だんじょ|hombres y mujeres|{男女|だんじょ} {二人|ふたり}が {走|はし}ってきた。|Vinieron corriendo un hombre y una mujer.
南北|なんぼく|norte y sur|{京都|きょうと}は {南北|なんぼく}と {東西|とうざい}に {道|みち}が ある。|En Kioto las calles van de norte a sur y de este a oeste.
本人|ほんにん|la propia persona|^直接
少なくとも|すくなくとも|al menos|^少ない
私立|しりつ|privado (escuela)|{私立|しりつ}の {学校|がっこう}が {大半|たいはん}です。|La mayoría son escuelas privadas.
大半|たいはん|la mayor parte|^私立
天|てん|cielo, firmamento|{鳥|とり}が {天|てん}を {舞|ま}う。|El ave surca el cielo.
東西|とうざい|este y oeste|^南北
半|はん|medio, mitad (y media)|{今|いま}は {三時|さんじ} {半|はん}です。|Son las tres y media.
本来|ほんらい|originalmente, de por sí|この {祭|まつ}りは {本来|ほんらい} {秋|あき}の ものです。|Esta fiesta es originariamente de otoño.
先に|さきに|antes, de antemano|{先|さき}に {失敬|しっけい}する。|Con permiso, me voy antes.
電子|でんし|electrón, electrónico|{電子|でんし}の {辞書|じしょ}を {使|つか}う。|Uso un diccionario electrónico.
日中|にっちゅう|durante el día|{日中|にっちゅう}は {暖|あたた}かいが、{夜|よる}は {寒|さむ}い。|De día hace calor, pero de noche frío.
入社|にゅうしゃ|entrada en una empresa|^大手
社会人|しゃかいじん|adulto que trabaja|{新人|しんじん}の {社会人|しゃかいじん}は {大変|たいへん}だ。|La vida del recién incorporado al trabajo es dura.
上下|じょうげ|arriba y abajo|{旗|はた}を {上下|じょうげ}に {振|ふ}る。|Agito la bandera arriba y abajo.
大気|たいき|atmósfera, aire|{山|やま}の {大気|たいき}は きれいだ。|El aire de la montaña es puro.
分ける|わける|dividir, repartir|いい {豆|まめ}を {選|え}り{分|わ}ける。|Selecciono las judías buenas.
わが国|わがくに|nuestro país|わが{国|くに}の {国土|こくど}は {狭|せま}い。|El territorio de nuestro país es pequeño.
何より|なにより|más que nada|^する
言語|げんご|lenguaje, idioma|^習得
国外|こくがい|fuera del país|{国外|こくがい}でも {有名|ゆうめい}です。|También es famoso en el extranjero.
国土|こくど|territorio nacional|^わが国
左右|さゆう|izquierda y derecha|{道|みち}を {渡|わた}る {前|まえ}に {左右|さゆう}を {見|み}る。|Miro a los dos lados antes de cruzar.
小川|おがわ|arroyo|{小川|おがわ}で {魚|さかな}を とる。|Pesco en el arroyo.
上空|じょうくう|en el cielo, por encima|{飛行機|ひこうき}が {町|まち}の {上空|じょうくう}を {飛|と}ぶ。|El avión vuela sobre la ciudad.
先日|せんじつ|el otro día|{先日|せんじつ}は ありがとうございました。|Gracias por lo del otro día.
前後|ぜんご|antes y después, alrededor de|{車|くるま}の {前後|ぜんご}に {注意|ちゅうい}する。|Atención delante y detrás del coche.
大いに|おおいに|mucho, enormemente|^門
一生|いっしょう|toda la vida|{一生|いっしょう} {忘|わす}れません。|No lo olvidaré en toda la vida.
出生|しゅっしょう|nacimiento (registro)|{出生|しゅっしょう}の {届|とどけ}を {役所|やくしょ}に {出|だ}す。|Presento la inscripción de nacimiento en el ayuntamiento.
年々|ねんねん|año tras año|{年々|ねんねん} {子|こ}どもが {減|へ}っている。|Cada año hay menos niños.
今や|いまや|ahora ya|^今
@* 3
お互い様|おたがいさま|estamos en las mismas|{困|こま}った ときは お{互い様|たがいさま}です。|Hoy por ti, mañana por mí.
医師|いし|médico (formal)|{医師|いし}が {診療|しんりょう}を {始|はじ}める。|El médico empieza la consulta.
店舗|てんぽ|local comercial|{駅前|えきまえ}に {新|あたら}しい {店舗|てんぽ}が できた。|Han abierto un nuevo local delante de la estación.
悩み|なやみ|preocupación, problema personal|{現代|げんだい}の {若者|わかもの}の {悩|なや}み。|Las preocupaciones de los jóvenes de hoy.
相撲|すもう|sumo|テレビで {相撲|すもう}を {見|み}る。|Veo sumo en la televisión.
老人|ろうじん|anciano|^別荘
丘|おか|colina|^別荘
端|はし|borde, extremo|{机|つくえ}の {端|はし}に {缶|かん}を {置|お}いた。|Puse la lata en el borde de la mesa.
幼稚園|ようちえん|jardín de infancia|{娘|むすめ}は {幼稚園|ようちえん}に {通|かよ}う。|Mi hija va al parvulario.
禁煙|きんえん|prohibido fumar|^境内
独身|どくしん|soltero|{彼|かれ}は まだ {独身|どくしん}だ。|Él sigue soltero.
別荘|べっそう|casa de vacaciones|{老人|ろうじん}が {丘|おか}の {上|うえ}の {別荘|べっそう}に {住|す}んでいる。|Un anciano vive en la villa de lo alto de la colina.
皮|かわ|piel, cáscara|^むく
釣り|つり|pesca (con caña)|{人造|じんぞう}の {湖|みずうみ}で {釣|つ}りを する。|Pesco en un lago artificial.
缶|かん|lata|^端
岸|きし|orilla|{川|かわ}の {岸|きし}に {舟|ふね}が ある。|Hay una barca en la orilla del río.
縦書き|たてがき|escritura vertical|{新聞|しんぶん}は {縦書|たてが}きです。|El periódico está escrito en vertical.
辞典|じてん|diccionario|{辞典|じてん}で {言葉|ことば}を {調|しら}べる。|Busco la palabra en el diccionario.
途中下車|とちゅうげしゃ|bajarse a mitad de trayecto|{途中下車|とちゅうげしゃ}して {温泉|おんせん}に {寄|よ}った。|Me bajé a mitad de trayecto para ir a un balneario.
入浴|にゅうよく|baño (bañarse)|{入浴|にゅうよく}の {後|あと}、{水分|すいぶん}を とる。|Después del baño bebo líquido.
笛|ふえ|flauta, silbato|{笛|ふえ}の {音|おと}で {子|こ}どもが {飛び出|とびだ}した。|Al sonar el silbato, el niño salió disparado.
飛び出す|とびだす|salir disparado|^笛
小遣い|こづかい|paga, dinero de bolsillo|{小遣|こづか}いを ためて {文房具|ぶんぼうぐ}を {買|か}う。|Ahorro la paga y compro material de papelería.
踏切|ふみきり|paso a nivel|{踏切|ふみきり}で {電車|でんしゃ}を {待|ま}つ。|Espero en el paso a nivel a que pase el tren.
芝生|しばふ|césped|{芝生|しばふ}に {寝転|ねころ}んで {本|ほん}を {読|よ}む。|Leo tumbado en el césped.
飛行場|ひこうじょう|aeródromo|{飛行場|ひこうじょう}に ジェット{機|き}が {並|なら}ぶ。|En el aeródromo hay varios aviones a reacción.
砂浜|すなはま|playa de arena|{砂浜|すなはま}を {裸足|はだし}で {歩|ある}く。|Camino descalzo por la playa.
敷き布団|しきぶとん|futón de abajo, colchón|{敷き布団|しきぶとん}と シーツを {干|ほ}す。|Tiendo el futón y la sábana.
機嫌|きげん|humor, estado de ánimo|{今日|きょう}は {父|ちち}の {機嫌|きげん}が いい。|Hoy mi padre está de buen humor.
驚かす|おどろかす|asustar, sorprender|{魔術|まじゅつ}で {人|ひと}を {驚|おどろ}かす。|Asombra a la gente con magia.
嫌う|きらう|odiar, detestar|^軽薄
墓参り|はかまいり|visita a la tumba|{夏休|なつやす}みに {墓参|はかまい}りを した。|En vacaciones visité la tumba familiar.
締め切る|しめきる|cerrar el plazo|^迫る
占い|うらない|adivinación, horóscopo|{占|うらな}いは {全然|ぜんぜん} {信|しん}じない。|No creo nada en los horóscopos.
全然|ぜんぜん|en absoluto|^占い
浴衣|ゆかた|kimono de verano|{浴衣|ゆかた}を {着|き}て、{盆踊|ぼんおど}りに {行|い}く。|Voy al baile de Bon en kimono de verano.
使い捨て|つかいすて|desechable|{使い捨|つかいす}ての カメラを {買|か}う。|Compro una cámara desechable.
詰まる|つまる|atascarse, llenarse|{血管|けっかん}が {詰|つ}まる。|Se obstruyen los vasos sanguíneos.
蝶|ちょう|mariposa|{珍|めずら}しい {蝶|ちょう}を {見|み}つけた。|Encontré una mariposa rara.
貧乏|びんぼう|pobre, sin dinero|{昔|むかし}は {貧乏|びんぼう}だった。|Antes éramos pobres.
膨らむ|ふくらむ|hincharse, inflarse|つぼみが {膨|ふく}らんできた。|Los capullos se han ido hinchando.
乱暴|らんぼう|violento, brusco|ドアを {乱暴|らんぼう}に {閉|し}めるな。|No des esos portazos.
和服|わふく|ropa japonesa, kimono|{和服|わふく}の {裾|すそ}を {踏|ふ}んで しまった。|Me pisé el bajo del kimono.
和室|わしつ|habitación de estilo japonés|{和室|わしつ}には {床の間|とこのま}と {障子|しょうじ}が ある。|La habitación japonesa tiene alcoba y puertas de papel.
和食|わしょく|comida japonesa|{和食|わしょく}も {洋食|ようしょく}も {好|す}きだ。|Me gusta tanto la comida japonesa como la occidental.
洋食|ようしょく|comida occidental|^和食
凧|たこ|cometa|{公園|こうえん}で {凧|たこ}を {上|あ}げる。|Vuelo una cometa en el parque.
汽車|きしゃ|tren de vapor|{汽車|きしゃ}の {汽笛|きてき}が {聞|き}こえる。|Se oye el silbato del tren de vapor.
壊す|こわす|romper, estropear|^ダイナマイト
お年玉|おとしだま|dinero de regalo de Año Nuevo|{祖父|そふ}から お{年玉|としだま}を もらった。|Mi abuelo me dio dinero de Año Nuevo.
消毒|しょうどく|desinfección|{傷|きず}を アルコールで {消毒|しょうどく}する。|Desinfecto la herida con alcohol.
吹雪|ふぶき|ventisca|{吹雪|ふぶき}で {山小屋|やまごや}に {着|つ}けない。|Con la ventisca no podemos llegar al refugio.
調味料|ちょうみりょう|condimento|{調味料|ちょうみりょう}は {棚|たな}の コーナーに ある。|Los condimentos están en el rincón del estante.
定期券|ていきけん|abono de transporte|{定期券|ていきけん}を {改札口|かいさつぐち}で {見|み}せる。|Enseño el abono en los torniquetes.
踏む|ふむ|pisar|^和服
髪の毛|かみのけ|pelo, cabello|{美容院|びよういん}で {髪の毛|かみのけ}を {切|き}る。|Me corto el pelo en la peluquería.
両替|りょうがえ|cambio de moneda|{空港|くうこう}で {両替|りょうがえ}を した。|Cambié dinero en el aeropuerto.
引っ張る|ひっぱる|tirar de|{腕|うで}を つかんで {引っ張|ひっぱ}る。|Lo agarro del brazo y tiro.
揺る|ゆる|mecer, sacudir|^そよ風
慣れ|なれ|costumbre, práctica|^生活
床の間|とこのま|alcoba decorativa japonesa|^和室
順序|じゅんじょ|orden, secuencia|{順序|じゅんじょ}よく {並|なら}んで ください。|Pónganse en orden, por favor.
退治|たいじ|exterminar, acabar con|{桃太郎|ももたろう}が {鬼|おに}を {退治|たいじ}する。|Momotarō vence a los ogros.
日用品|にちようひん|artículos de uso diario|{日用品|にちようひん}を まとめて {買|か}う。|Compro de una vez los artículos de uso diario.
発熱|はつねつ|tener fiebre|{発熱|はつねつ}と {咳|せき}が {続|つづ}く。|Siguen la fiebre y la tos.
忘年会|ぼうねんかい|fiesta de fin de año|{忘年会|ぼうねんかい}の {会費|かいひ}を {払|はら}う。|Pago la cuota de la fiesta de fin de año.
無駄遣い|むだづかい|derroche|{無駄遣|むだづか}いは もう やめる。|Se acabó el derrochar.
三角形|さんかくけい|triángulo (figura)|{三角形|さんかくけい}と {正方形|せいほうけい}を かく。|Dibujo un triángulo y un cuadrado.
灰皿|はいざら|cenicero|{灰皿|はいざら}は どこにも ない。|No hay ceniceros por ningún lado.
鉄棒|てつぼう|barra fija|{校庭|こうてい}の {鉄棒|てつぼう}で {逆立|さかだ}ちを する。|Hago el pino en la barra del patio.
縄|なわ|cuerda|{荷物|にもつ}を {縄|なわ}で しばる。|Ato el equipaje con una cuerda.
柔らか|やわらか|blando, suave|^ほっぺた
鳩|はと|paloma|{鳩|はと}は {平和|へいわ}の しるしだ。|La paloma es símbolo de la paz.
文房具|ぶんぼうぐ|artículos de papelería|^小遣い
掃除機|そうじき|aspiradora|{掃除機|そうじき}の {音|おと}が うるさい。|La aspiradora hace mucho ruido.
日焼け|ひやけ|bronceado, quemadura solar|{日焼|ひや}けで {背中|せなか}が {痛|いた}い。|Me duele la espalda quemada por el sol.
定食|ていしょく|menú del día|{今日|きょう}の {定食|ていしょく}は フライです。|El menú de hoy es fritura.
締める|しめる|atar, apretar|シートベルトを {締|し}める。|Me abrocho el cinturón.
倒す|たおす|derribar|{風|かぜ}が {看板|かんばん}を {倒|たお}す。|El viento tira el letrero.
言葉遣い|ことばづかい|manera de hablar|{言葉遣|ことばづか}いに {注意|ちゅうい}しなさい。|Cuida tu manera de hablar.
取り消す|とりけす|anular, retirar|ホテルの {予約|よやく}を {取り消|とりけ}す。|Anulo la reserva del hotel.
百科事典|ひゃっかじてん|enciclopedia|{百科事典|ひゃっかじてん}で {調|しら}べた。|Lo consulté en la enciclopedia.
片側|かたがわ|un solo lado|{道|みち}の {片側|かたがわ}に {店|みせ}が {並|なら}ぶ。|A un lado de la calle se alinean tiendas.
引き出す|ひきだす|sacar, retirar dinero|^漁る
蛇口|じゃぐち|grifo|{蛇口|じゃぐち}から {水|みず}が もれる。|Gotea agua del grifo.
小豆|あずき|judía roja (azuki)|{小豆|あずき}で あんこを {作|つく}る。|Hago pasta dulce con judías rojas.
電灯|でんとう|luz eléctrica|{電灯|でんとう}を つけても {薄暗|うすぐら}い。|Aun con la luz encendida está en penumbra.
道端|みちばた|borde del camino|{道端|みちばた}に {花|はな}が {咲|さ}いている。|Hay flores al borde del camino.
薄暗い|うすぐらい|en penumbra|^電灯
蝶々|ちょうちょう|mariposa (coloquial)|{蝶々|ちょうちょう}が {花|はな}の {上|うえ}で {休|やす}む。|Una mariposa descansa sobre la flor.
画用紙|がようし|papel de dibujo|{画用紙|がようし}に クレヨンで かく。|Dibujo con ceras en papel de dibujo.
海水浴|かいすいよく|baño en el mar|{家族|かぞく}で {海水浴|かいすいよく}に {行|い}く。|Vamos en familia a bañarnos al mar.
好き嫌い|すききらい|gustos, manías con la comida|{食べ物|たべもの}の {好き嫌|すききら}いが {多|おお}い。|Es muy maniático con la comida.
障子|しょうじ|puerta corredera de papel|^和室
扇風機|せんぷうき|ventilador|{扇風機|せんぷうき}と クーラーを つける。|Enciendo el ventilador y el aire acondicionado.
美容院|びよういん|peluquería|^髪の毛
辛口|からくち|seco, picante (sabor)|{辛口|からくち}の カレーを {頼|たの}む。|Pido un curri picante.
蛍光灯|けいこうとう|fluorescente|{蛍光灯|けいこうとう}が {切|き}れている。|Está fundido el fluorescente.
居眠り|いねむり|dar una cabezada|{授業中|じゅぎょうちゅう}に {居眠|いねむ}りを した。|Di una cabezada en clase.
強調|きょうちょう|énfasis|{先生|せんせい}は {要点|ようてん}を {強調|きょうちょう}した。|El profesor subrayó los puntos esenciales.
窓際|まどぎわ|junto a la ventana|{机|つくえ}を {窓際|まどぎわ}に {移|うつ}す。|Traslado la mesa junto a la ventana.
飛ばす|とばす|hacer volar, saltarse|ハイウェイを {飛|と}ばす。|Voy a toda velocidad por la autopista.
要点|ようてん|punto esencial|^強調
苗字|みょうじ|apellido|{苗字|みょうじ}と {名前|なまえ}を {書|か}く。|Escribo apellido y nombre.
初恋|はつこい|primer amor|{初恋|はつこい}の {人|ひと}に {会|あ}いたい。|Quiero ver a mi primer amor.
後悔|こうかい|arrepentimiento|{今更|いまさら} {後悔|こうかい}しても {遅|おそ}い。|A estas alturas es tarde para arrepentirse.
炊事|すいじ|cocinar, tareas de cocina|{炊事|すいじ}は {当番|とうばん}{制|せい}です。|Cocinamos por turnos.
バラ園|バラえん|rosaleda|バラ{園|えん}は {五月|ごがつ}が きれいだ。|La rosaleda está preciosa en mayo.
編み物|あみもの|labor de punto|{祖母|そぼ}は {編み物|あみもの}が {好|す}きだ。|A mi abuela le gusta hacer punto.
梅干し|うめぼし|ciruela encurtida|おにぎりに {梅干|うめぼ}しを {入|い}れる。|Meto una ciruela encurtida en la bola de arroz.
櫛|くし|peine|{櫛|くし}で {髪|かみ}を とかす。|Me peino con el peine.
稽古|けいこ|práctica, ensayo|^剣道
乗車券|じょうしゃけん|billete de transporte|{乗車券|じょうしゃけん}を {買|か}い{忘|わす}れた。|Se me olvidó comprar el billete.
杖|つえ|bastón|{祖父|そふ}は {杖|つえ}を ついて {歩|ある}く。|Mi abuelo camina con bastón.
占う|うらなう|adivinar el futuro|カードで {恋|こい}を {占|うらな}う。|Leo el amor en las cartas.
誰か|だれか|alguien|{電話|でんわ}を {発明|はつめい}したのは {誰|だれ}か。|¿Quién inventó el teléfono?
怒鳴る|どなる|gritar, vociferar|{父|ちち}に {怒鳴|どな}られた。|Mi padre me gritó.
用心|ようじん|precaución|すりに {用心|ようじん}する。|Tomo precauciones contra los carteristas.
時間割|じかんわり|horario de clases|{新学期|しんがっき}の {時間割|じかんわり}を {見|み}る。|Miro el horario del nuevo trimestre.
正方形|せいほうけい|cuadrado (figura)|^三角形
焼きそば|やきそば|fideos fritos|^食べる
上達|じょうたつ|progresar (en una habilidad)|{英語|えいご}が {上達|じょうたつ}した。|Mi inglés ha mejorado.
原っぱ|はらっぱ|descampado|{子|こ}どもが {原|はら}っぱで {遊|あそ}ぶ。|Los niños juegan en el descampado.
袴|はかま|hakama, falda pantalón|{袴|はかま}を はいて {卒業式|そつぎょうしき}に {出|で}る。|Voy a la graduación con hakama.
洋間|ようま|habitación occidental|{洋間|ようま}に カーペットを {敷|し}く。|Pongo una alfombra en la habitación occidental.
独り言|ひとりごと|hablar solo|{独り言|ひとりごと}を {言|い}う くせが ある。|Tengo la costumbre de hablar solo.
訳す|やくす|traducir|{手紙|てがみ}を {英語|えいご}に {訳|やく}す。|Traduzco la carta al inglés.
肌着|はだぎ|ropa interior|{冬|ふゆ}の {肌着|はだぎ}は {暖|あたた}かい。|La ropa interior de invierno abriga.
目覚める|めざめる|despertarse|{鳥|とり}の {声|こえ}で {目覚|めざ}める。|Me despierto con el canto de los pájaros.
偶数|ぐうすう|número par|{偶数|ぐうすう}と {奇数|きすう}を {分|わ}ける。|Separo los pares de los impares.
奇数|きすう|número impar|^偶数
坊ちゃん|ぼっちゃん|niño, hijo (de otro)|{坊|ぼっ}ちゃんは {大|おお}きく なりましたね。|Qué mayor está ya su hijo.
口笛|くちぶえ|silbido|{口笛|くちぶえ}で メロディーを {吹|ふ}く。|Silbo una melodía.
酔っ払う|よっぱらう|emborracharse|^わめく
酔っ払い|よっぱらい|borracho|^わめく
裾|すそ|bajo (de la ropa)|^和服
薄める|うすめる|diluir, aclarar|^味付け
風鈴|ふうりん|campanilla de viento|{風鈴|ふうりん}の {音|おと}が {涼|すず}しい。|El sonido de la campanilla refresca.
目覚まし時計|めざましどけい|despertador|{目覚まし時計|めざましどけい}が {鳴|な}らなかった。|No sonó el despertador.
目覚まし|めざまし|despertador (breve)|{目覚|めざ}ましを {六時|ろくじ}に かける。|Pongo el despertador a las seis.
自炊|じすい|cocinar uno mismo|{毎晩|まいばん} {自炊|じすい}している。|Cocino yo mismo todas las noches.
暮れ方|くれがた|al anochecer|{年|とし}の {暮れ方|くれがた}に {雪|ゆき}が {降|ふ}った。|Al final del año nevó.
定規|じょうぎ|regla (de dibujo)|{定規|じょうぎ}で まっすぐ {線|せん}を {引|ひ}く。|Trazo una línea recta con la regla.
恋する|こいする|enamorarse|{彼女|かのじょ}は {恋|こい}する {乙女|おとめ}だ。|Es una joven enamorada.
風邪薬|かぜぐすり|medicina para el resfriado|{風邪薬|かぜぐすり}を {飲|の}んで {早寝|はやね}する。|Tomo la medicina del resfriado y me acuesto pronto.
裏返す|うらがえす|dar la vuelta|{魚|さかな}を {裏返|うらがえ}して {焼|や}く。|Doy la vuelta al pescado y sigo asándolo.
甘える|あまえる|mimarse, buscar cariño|^甘い
蒸し暑い|むしあつい|bochornoso|{日本|にほん}の {夏|なつ}は {蒸し暑|むしあつ}い。|El verano japonés es bochornoso.
水筒|すいとう|cantimplora|{水筒|すいとう}に お{茶|ちゃ}を {入|い}れる。|Lleno de té la cantimplora.
速達|そくたつ|correo urgente|{書類|しょるい}を {速達|そくたつ}で {送|おく}る。|Envío los documentos por correo urgente.
体温計|たいおんけい|termómetro|{体温計|たいおんけい}で {熱|ねつ}を はかる。|Me tomo la temperatura con el termómetro.
非常口|ひじょうぐち|salida de emergencia|{非常口|ひじょうぐち}を {確|たし}かめる。|Compruebo la salida de emergencia.
鳴る|なる|sonar|^目覚まし時計
零|れい|cero|{零|れい}から やり{直|なお}す。|Vuelvo a empezar de cero.
申し訳ない|もうしわけない|lo siento mucho|{遅|おく}れて {申し訳|もうしわけ}ない。|Siento llegar tarde.
甥|おい|sobrino|^土産
姪|めい|sobrina|^土産
酔う|よう|emborracharse, marearse|{船|ふね}に {乗|の}ると {酔|よ}う。|Me mareo cuando voy en barco.
丁目|ちょうめ|manzana, sector (dirección)|{銀座|ぎんざ} {四|よん}{丁目|ちょうめ}で {降|お}りる。|Me bajo en Ginza 4-chōme.
飛び込む|とびこむ|zambullirse, lanzarse|{海|うみ}に {飛び込|とびこ}んだ。|Me lancé al mar.
汚す|よごす|ensuciar|^汚れる
咳|せき|tos|^発熱
休講|きゅうこう|clase suspendida|{先生|せんせい}が {病気|びょうき}で {休講|きゅうこう}に なった。|Se suspendió la clase porque el profesor está enfermo.
固まる|かたまる|endurecerse|^基礎
耳鼻科|じびか|otorrinolaringología|{耳鼻科|じびか}で {薬|くすり}を もらう。|En el otorrino me dan una medicina.
洗面器|せんめんき|palangana|{洗面器|せんめんき}に お{湯|ゆ}を くむ。|Lleno la palangana de agua caliente.
混ざる|まざる|mezclarse (en un todo)|^粉
乾かす|かわかす|secar|^乾く
丸める|まるめる|hacer una bola, redondear|{甘|あま}い {言葉|ことば}で {丸め込|まるめこ}む。|Lo engatusa con palabras dulces.
差す|さす|abrir (el paraguas), dar la luz|{月|つき}の {光線|こうせん}が {差|さ}す。|Entra un rayo de luna.
肌色|はだいろ|color carne|{肌色|はだいろ}の ストッキングを はく。|Me pongo medias color carne.
番地|ばんち|número de la casa|{番地|ばんち}が {分|わ}からない。|No sé el número de la casa.
荷造り|にづくり|hacer el equipaje|{旅行|りょこう}の {荷造|にづく}りを する。|Hago el equipaje para el viaje.
箸置き|はしおき|reposapalillos|^五つ
宿屋|やどや|posada|{古|ふる}い {宿屋|やどや}に {泊|と}まった。|Me alojé en una posada antigua.
書き直す|かきなおす|reescribir|{作文|さくぶん}を {書き直|かきなお}す。|Reescribo la redacción.
振る|ふる|agitar, mover|^日の丸
真似|まね|imitación|{鳥|とり}の {声|こえ}を {真似|まね}る。|Imito el canto de un pájaro.
追い越す|おいこす|adelantar (a otro)|{車|くるま}が バスを {追い越|おいこ}した。|El coche adelantó al autobús.
拝む|おがむ|rezar, venerar|{神社|じんじゃ}で {神様|かみさま}を {拝|おが}む。|Rezo a los dioses en el santuario.
最中|さいちゅう|en medio de, en pleno|{食事|しょくじ}の {最中|さいちゅう}に {電話|でんわ}が {鳴|な}った。|En plena comida sonó el teléfono.
伸ばす|のばす|estirar, alargar|{写真|しゃしん}を {大|おお}きく {引き伸|ひきの}ばす。|Amplío la foto.
化け物|ばけもの|monstruo|{化け物|ばけもの}が {出|で}る {話|はなし}は {怖|こわ}い。|Las historias de monstruos dan miedo.
逆立ち|さかだち|hacer el pino|^鉄棒
受かる|うかる|aprobar (un examen)|{難関|なんかん}の {大学|だいがく}に {受|う}かる。|Entro en una universidad muy difícil.
上等|じょうとう|de primera calidad|これは {上等|じょうとう}な ウイスキーだ。|Este whisky es de primera.
寝顔|ねがお|cara dormida|{赤|あか}ちゃんの {寝顔|ねがお}は かわいい。|El bebé está monísimo dormido.
組み立てる|くみたてる|montar, ensamblar|{本棚|ほんだな}を {組み立|くみた}てる。|Monto la estantería.
早退|そうたい|salir antes de hora|{熱|ねつ}が {出|で}て {早退|そうたい}した。|Me dio fiebre y salí antes.
痛む|いたむ|doler|^すっと
薄着|うすぎ|ir poco abrigado|こんな {日|ひ}に {薄着|うすぎ}では {寒|さむ}いよ。|Con tan poca ropa vas a pasar frío hoy.
夜更かし|よふかし|trasnochar|{夜更|よふ}かしは {体|からだ}に {悪|わる}い。|Trasnochar es malo para la salud.
道順|みちじゅん|itinerario, cómo llegar|ホテルまでの {道順|みちじゅん}を {聞|き}く。|Pregunto cómo llegar al hotel.
引っ込む|ひっこむ|retirarse, meterse|{猫|ねこ}が {家|いえ}の {中|なか}に {引っ込|ひっこ}んだ。|El gato se metió dentro de casa.
人違い|ひとちがい|confundir a una persona|{人違|ひとちが}いを して しまった。|Confundí a esa persona con otra.
片付く|かたづく|quedar ordenado|^きちんと
捕まる|つかまる|ser capturado|^脱税
輪ゴム|わゴム|goma elástica|{袋|ふくろ}を {輪|わ}ゴムで {止|と}める。|Cierro la bolsa con una goma.
寄る|よる|acercarse, pasar por|{買い物|かいもの}の ついでに {寄|よ}る。|Me paso aprovechando la compra.
着席|ちゃくせき|tomar asiento|{皆様|みなさま}、{着席|ちゃくせき}して ください。|Tomen asiento, por favor.
放す|はなす|soltar|{鳥|とり}を {空|そら}に {放|はな}す。|Suelto el pájaro al cielo.
燃やす|もやす|quemar|^燃える
付き合う|つきあう|salir con, acompañar|{彼|かれ}とは {長|なが}く {付き合|つきあ}っている。|Llevo mucho tiempo saliendo con él.
寝転ぶ|ねころぶ|tumbarse|^芝生
早寝|はやね|acostarse temprano|^風邪薬
陸橋|りっきょう|puente elevado, paso superior|{陸橋|りっきょう}を {渡|わた}って {駅|えき}へ {行|い}く。|Cruzo el puente elevado hasta la estación.
雨具|あまぐ|ropa y paraguas de lluvia|{雨具|あまぐ}を {忘|わす}れずに。|No olvides la ropa de lluvia.
散らかる|ちらかる|estar desordenado|{部屋|へや}が {散|ち}らかっている。|La habitación está desordenada.
湿る|しめる|humedecerse|{雨|あめ}で {靴|くつ}が {湿|しめ}っている。|Los zapatos están húmedos por la lluvia.
大盛り|おおもり|ración grande|ご{飯|はん}を {大盛|おおも}りで {頼|たの}む。|Pido ración grande de arroz.
込む|こむ|estar lleno de gente|^ゴールデンウィーク
寄り道|よりみち|desviarse por el camino|{寄り道|よりみち}しないで {帰|かえ}りなさい。|Vuelve sin entretenerte por el camino.
弱虫|よわむし|cobarde, blandengue|{弱虫|よわむし}と {言|い}われて {泣|な}いた。|Lloró porque lo llamaron cobarde.
寝かす|ねかす|acostar a (un niño)|^寝る
増す|ます|aumentar, crecer|{雨|あめ}で {川|かわ}の {水|みず}が {増|ま}す。|El río crece con la lluvia.
内気|うちき|tímido|{妹|いもうと}は {内気|うちき}な {性格|せいかく}だ。|Mi hermana es tímida.
枚|まい|contador de cosas planas|{皿|さら}を {三|さん} {枚|まい} ください。|Deme tres platos.
洋室|ようしつ|habitación occidental (hotel)|{洋室|ようしつ}の ダブルを {予約|よやく}する。|Reservo una habitación occidental doble.
雨降り|あめふり|lluvia, día lluvioso|{雨降|あめふ}りの {日|ひ}は {眠|ねむ}い。|Los días de lluvia dan sueño.
立て札|たてふだ|cartel, letrero|{公園|こうえん}に {立て札|たてふだ}が ある。|En el parque hay un cartel.
お手伝いさん|おてつだいさん|asistenta|お{手伝|てつだ}いさんを {雇|やと}う。|Contrato a una asistenta.
やり方|やりかた|manera de hacer|この やり{方|かた}は {早|はや}い。|Esta manera de hacerlo es rápida.
アルコール||alcohol|^消毒
アンケート||encuesta|アンケートに {答|こた}える。|Contesto a una encuesta.
イメージ||imagen (mental)|{店|みせ}の イメージを {変|か}える。|Cambio la imagen de la tienda.
イヤリング||pendiente|イヤリングを {片方|かたほう} なくした。|Perdí un pendiente.
インク||tinta|プリンタの インクが {切|き}れた。|Se acabó la tinta de la impresora.
インスタント||instantáneo|インスタントの ラーメンを {食|た}べる。|Como fideos instantáneos.
インタビュー||entrevista (periodística)|{記者|きしゃ}が スターに インタビューする。|El periodista entrevista a la estrella.
インフルエンザ||gripe|インフルエンザが {流行|はや}っている。|Hay epidemia de gripe.
ウール||lana (tejido)|ウールの セーターは {暖|あたた}かい。|Los jerséis de lana abrigan.
ウイスキー||whisky|^上等
エンジン||motor|エンジンの {音|おと}が おかしい。|El motor hace un ruido raro.
オーケストラ||orquesta|オーケストラが クラシックを {演奏|えんそう}する。|La orquesta toca música clásica.
オープン||apertura, abierto|{店|みせ}は {十時|じゅうじ}に オープンします。|La tienda abre a las diez.
オリンピック||Juegos Olímpicos|オリンピックの チャンピオンに なる。|Me convertiré en campeón olímpico.
カーブ||curva (de la carretera)|この {先|さき}は {急|きゅう}な カーブです。|Más adelante hay una curva cerrada.
カーペット||alfombra|^洋間
カセット||casete|カセットに {音楽|おんがく}を {録音|ろくおん}する。|Grabo música en casete.
カセットテープ||cinta de casete|{古|ふる}い カセットテープを {捨|す}てる。|Tiro cintas de casete viejas.
カタログ||catálogo|カタログで ソファを {選|えら}ぶ。|Elijo un sofá en el catálogo.
カップル||pareja (de novios)|{若|わか}い カップルが ベンチに いる。|Hay una pareja joven en el banco.
カバー||funda, cubierta|ソファに カバーを かける。|Le pongo una funda al sofá.
カラー||color (en compuestos)|カラーの {写真|しゃしん}を {印刷|いんさつ}する。|Imprimo fotos en color.
カロリー||caloría|ケーキは カロリーが {高|たか}い。|El pastel tiene muchas calorías.
カンニング||copiar en un examen|カンニングは {絶対|ぜったい}に いけない。|No se debe copiar nunca en un examen.
ガールフレンド||novia, amiga|ガールフレンドと ジャズを {聞|き}く。|Escucho jazz con mi novia.
ガイド||guía|ガイドの {説明|せつめい}を {聞|き}く。|Escucho la explicación del guía.
ガレージ||garaje|ガレージに {車|くるま}を {入|い}れる。|Meto el coche en el garaje.
キー||llave, tecla|パソコンの キーを {押|お}す。|Pulso una tecla del ordenador.
キス||beso|{母|はは}が {赤|あか}ちゃんに キスする。|La madre besa al bebé.
キッチン||cocina (estancia)|キッチンで ジャムを {作|つく}る。|Hago mermelada en la cocina.
キャッシュカード||tarjeta de cajero|キャッシュカードで お{金|かね}を {下|お}ろす。|Saco dinero con la tarjeta.
キャベツ||repollo|フライパンで キャベツと ハムを {炒|いた}める。|Salteo repollo y jamón en la sartén.
キャンセル||cancelación|{予約|よやく}を キャンセルした。|Cancelé la reserva.
キャンパス||campus|{大学|だいがく}の キャンパスは {広|ひろ}い。|El campus es grande.
キャンプ||acampada|{山|やま}で キャンプを して、テントで {寝|ね}る。|Acampamos en el monte y dormimos en tienda.
クーラー||aire acondicionado (frío)|^扇風機
クイズ||concurso, adivinanza|クイズの {答|こた}えが {分|わ}からない。|No sé la respuesta del concurso.
クッキー||galleta|クッキーと ビスケットを {焼|や}く。|Horneo galletas.
クラシック||música clásica|^オーケストラ
クリーニング||tintorería, limpieza en seco|コートを クリーニングに {出|だ}す。|Llevo el abrigo a la tintorería.
クリーム||crema, nata|コーヒーに クリームを {入|い}れる。|Le pongo nata al café.
グラウンド||campo de juego|{選手|せんしゅ}が グラウンドを {走|はし}る。|Los jugadores corren por el campo.
グラフ||gráfica|{売り上|うりあ}げを グラフに する。|Hago una gráfica de las ventas.
グリーン||verde (en compuestos)|グリーンの リボンを {付|つ}ける。|Pongo un lazo verde.
ケース||estuche, caso|{眼鏡|めがね}を ケースに しまう。|Guardo las gafas en el estuche.
コース||curso, recorrido|ハイキングの コースを {決|き}める。|Decido la ruta de senderismo.
コーチ||entrenador|コーチと {選手|せんしゅ}が ミーティングを する。|El entrenador y los jugadores se reúnen.
コーナー||rincón, sección|^調味料
コイン||moneda (pieza)|コインを ロッカーに {入|い}れる。|Meto una moneda en la taquilla.
コック||cocinero|ホテルの コックに なりたい。|Quiero ser cocinero de hotel.
コットン||algodón (tejido)|コットンの シャツは {涼|すず}しい。|Las camisas de algodón son frescas.
コマーシャル||anuncio de televisión|コマーシャルに スターが {出|で}る。|En el anuncio sale una estrella.
コンクール||concurso (artístico)|ピアノの コンクールに {出|で}る。|Participo en un concurso de piano.
コンクリート||hormigón|コンクリートの {壁|かべ}を {塗|ぬ}る。|Pinto el muro de hormigón.
コンセント||enchufe de pared|コンセントが {足|た}りない。|Faltan enchufes.
コンテスト||certamen|スピーチの コンテストで {勝|か}つ。|Gano un certamen de oratoria.
ゴール||meta, gol|ゴールまで あと {百|ひゃく} メートルだ。|Quedan cien metros para la meta.
ゴールデンウィーク||puente de mayo, Golden Week|ゴールデンウィークは {道|みち}が {込|こ}む。|En la Golden Week hay mucho tráfico.
ゴム||goma|^輪ゴム
ゴルフ||golf|ゴルフの {練習|れんしゅう}を する。|Practico golf.
サークル||club (de aficionados)|{大学|だいがく}で テニスの サークルに {入|はい}る。|Entro en el club de tenis de la universidad.
サイレン||sirena|パトカーの サイレンが {聞|き}こえる。|Se oye la sirena del coche patrulla.
サイン||firma, autógrafo|{選手|せんしゅ}に サインを もらう。|Consigo el autógrafo de un jugador.
サボる||saltarse (clase, trabajo)|{今日|きょう}は {学校|がっこう}を サボるつもりだ。|Hoy pienso saltarme las clases.
サラリーマン||oficinista asalariado|サラリーマンは ラッシュアワーが つらい。|Para los oficinistas la hora punta es dura.
サングラス||gafas de sol|{海|うみ}では サングラスを かける。|En el mar llevo gafas de sol.
シーズン||temporada|{野球|やきゅう}の シーズンが {始|はじ}まる。|Empieza la temporada de béisbol.
シーツ||sábana|^敷き布団
シャープペンシル||portaminas|シャープペンシルで {書|か}く。|Escribo con portaminas.
ショッピング||ir de compras|{週末|しゅうまつ}は ショッピングを {楽|たの}しむ。|El fin de semana disfruto yendo de compras.
シリーズ||serie (colección)|この シリーズは {全部|ぜんぶ} {読|よ}んだ。|He leído toda esta serie.
シングル||individual (habitación)|ホテルの シングルに {泊|と}まる。|Me alojo en una habitación individual.
ジーパン||vaqueros|ジーパンと スニーカーで {行|い}く。|Voy con vaqueros y zapatillas.
ジェット機|ジェットき|avión a reacción|^飛行場
ジャズ||jazz|^ガールフレンド
ジャム||mermelada|^キッチン
ジャンプ||salto|{猫|ねこ}が {高|たか}く ジャンプした。|El gato dio un gran salto.
ジョギング||footing|{毎朝|まいあさ} ジョギングを する。|Hago footing todas las mañanas.
スケジュール||horario, agenda|スケジュールが {変|か}わった。|Ha cambiado la agenda.
スター||estrella (famoso)|^インタビュー
スタート||salida, comienzo|レースが スタートした。|Ha empezado la carrera.
スタイル||estilo, figura|モデルは スタイルが いい。|La modelo tiene buena figura.
スタンド||puesto, lámpara de mesa|{机|つくえ}に スタンドを {置|お}く。|Pongo una lámpara en la mesa.
ステージ||escenario|ステージで マイクを {持|も}つ。|Sujeto el micrófono en el escenario.
スピーチ||discurso|{結婚式|けっこんしき}で スピーチを する。|Doy un discurso en la boda.
スピード||velocidad|スピードを {落|お}として ください。|Reduzca la velocidad.
セット||juego, conjunto|ハンバーガーの セットを {頼|たの}む。|Pido un menú de hamburguesa.
タイプ||tipo, clase|{好|す}きな タイプの {人|ひと}は？|¿Qué tipo de persona te gusta?
タイヤ||neumático|タイヤが パンクした。|Se me ha pinchado una rueda.
ダイヤ||diamante; horario de trenes|{雪|ゆき}で {電車|でんしゃ}の ダイヤが {乱|みだ}れる。|La nieve altera el horario de los trenes.
ダイヤモンド||diamante (piedra)|ダイヤモンドの {指輪|ゆびわ}を もらう。|Recibo un anillo de diamantes.
ダイヤル||dial, marcar|ラジオの ダイヤルを {回|まわ}す。|Giro el dial de la radio.
ダブル||doble (habitación)|^洋室
チーム||equipo|^対決
チキン||pollo (plato)|ランチは チキンに する。|Para almorzar tomaré pollo.
チャンス||oportunidad|いい チャンスを のがした。|Perdí una buena oportunidad.
チャンネル||canal (televisión)|テレビの チャンネルを {変|か}える。|Cambio de canal.
チャンピオン||campeón|^オリンピック
チューリップ||tulipán|{庭|にわ}に チューリップが {咲|さ}く。|Florecen tulipanes en el jardín.
チョーク||tiza|{先生|せんせい}が {黒板|こくばん}に チョークで {書|か}く。|El profesor escribe con tiza en la pizarra.
ティッシュ||pañuelo de papel|ティッシュで {鼻|はな}を かむ。|Me sueno con un pañuelo de papel.
テント||tienda de campaña|^キャンプ
データ||datos|^送信
デザイン||diseño|この {服|ふく}は デザインが いい。|Esta ropa tiene un buen diseño.
トースト||tostada|{朝|あさ}は トーストと ジャムだ。|Por la mañana, tostadas con mermelada.
トランプ||baraja de cartas|トランプで {遊|あそ}ぶ。|Juego a las cartas.
トレーニング||entrenamiento|{毎日|まいにち} トレーニングする。|Entreno todos los días.
トンネル||túnel|{電車|でんしゃ}が トンネルに {入|はい}る。|El tren entra en el túnel.
ドーナツ||rosquilla, donut|ドーナツと フルーツを {食|た}べる。|Como rosquillas y fruta.
ドライ||seco|ドライな ワインが {好|す}きだ。|Me gusta el vino seco.
ドル||dólar|^替える
ナンバー||número, matrícula|{車|くるま}の ナンバーを {覚|おぼ}える。|Memorizo la matrícula del coche.
ノーベル賞|ノーベルしょう|premio Nobel|ノーベル{賞|しょう}を {受|う}ける。|Recibir el premio Nobel.
ハイキング||senderismo|^コース
ハム||jamón cocido|^キャベツ
ハンサム||guapo|{彼|かれ}は {背|せ}が {高|たか}くて ハンサムだ。|Él es alto y guapo.
ハンドバッグ||bolso de mano|ハンドバッグに レンズが {入|はい}っている。|En el bolso llevo una lente.
ハンドル||volante, manillar|{車|くるま}の ハンドルを {右|みぎ}に {切|き}る。|Giro el volante a la derecha.
バーゲン||rebajas|バーゲンで ブラウスを {買|か}った。|Compré una blusa en las rebajas.
バッジ||insignia|{胸|むね}に バッジを {付|つ}ける。|Me pongo una insignia en el pecho.
バット||bate|バットで ボールを {打|う}つ。|Golpeo la pelota con el bate.
バレエ||ballet|{娘|むすめ}は バレエを {習|なら}っている。|Mi hija aprende ballet.
パート||trabajo a tiempo parcial|{母|はは}は スーパーの パートだ。|Mi madre trabaja por horas en un súper.
パーセント||por ciento|{二|に}{十|じゅっ} パーセント {安|やす}く なる。|Se rebaja un veinte por ciento.
パイロット||piloto|パイロットが ヘリコプターに {乗|の}る。|El piloto sube al helicóptero.
パチンコ||pachinko (juego)|パチンコで お{金|かね}を {使|つか}った。|Me gasté el dinero en el pachinko.
パンク||pinchazo|^タイヤ
パンフレット||folleto|{美術館|びじゅつかん}の パンフレットを もらう。|Cojo un folleto del museo.
ヒント||pista, indicio|{問題|もんだい}の ヒントを ください。|Dame una pista del problema.
ビジネス||negocios|ビジネスで {海外|かいがい}へ {行|い}く。|Voy al extranjero por negocios.
ビジネスマン||hombre de negocios|ビジネスマンが {朝|あさ}の {電車|でんしゃ}に {乗|の}る。|Los hombres de negocios toman el tren de la mañana.
ビスケット||galleta (seca)|^クッキー
ビタミン||vitamina|レモンには ビタミンが {多|おお}い。|El limón tiene mucha vitamina.
ビデオテープ||cinta de vídeo|ビデオテープを {巻|ま}き{戻|もど}す。|Rebobino la cinta de vídeo.
ビニール||plástico (fino)|ビニールの {袋|ふくろ}に {入|い}れる。|Lo meto en una bolsa de plástico.
ファックス||fax|{地図|ちず}を ファックスで {送|おく}る。|Envío el mapa por fax.
ファッション||moda|パリは ファッションの {町|まち}だ。|París es la ciudad de la moda.
ファン||aficionado, ventilador|ラグビーの ファンに なった。|Me hice aficionado al rugby.
フライパン||sartén|^キャベツ
フルーツ||fruta (extranjerismo)|^ドーナツ
フロント||recepción (de hotel)|ホテルの フロントで {聞|き}く。|Pregunto en la recepción del hotel.
ブラウス||blusa|^バーゲン
ブレーキ||freno|{自転車|じてんしゃ}の ブレーキを かける。|Freno la bicicleta.
プラスチック||plástico|プラスチックを {分|わ}けて {捨|す}てる。|Tiro el plástico por separado.
プラン||plan|{旅行|りょこう}の プランを {立|た}てる。|Hago el plan del viaje.
プリント||hoja impresa, fotocopia|{先生|せんせい}が プリントを {配|くば}る。|El profesor reparte unas hojas.
プロ||profesional|^歌手
プログラム||programa|コンサートの プログラムを {見|み}る。|Miro el programa del concierto.
プロポーズ||proposición de matrimonio|{彼|かれ}は {海|うみ}で プロポーズした。|Me pidió matrimonio en el mar.
ヘリコプター||helicóptero|^パイロット
ベスト||lo mejor, chaleco|{試験|しけん}で ベストを つくす。|Doy lo mejor de mí en el examen.
ベランダ||balcón, terraza|ベランダに {花|はな}を {置|お}く。|Pongo flores en el balcón.
ベル||timbre, campanilla|{授業|じゅぎょう}の ベルが {鳴|な}った。|Sonó el timbre de la clase.
ペース||ritmo|{自分|じぶん}の ペースで {走|はし}る。|Corro a mi ritmo.
ホール||salón, vestíbulo|{市|し}の ホールで {音楽会|おんがくかい}が ある。|Hay un concierto en el salón municipal.
ボーイフレンド||novio, amigo|{姉|あね}の ボーイフレンドに {会|あ}った。|Conocí al novio de mi hermana.
ボーナス||paga extra|{冬|ふゆ}の ボーナスが {出|で}た。|Nos han dado la paga de invierno.
ポスター||cartel|{壁|かべ}に ポスターを はる。|Pego un cartel en la pared.
ポット||termo, jarra|ポットに お{湯|ゆ}が ある。|Hay agua caliente en el termo.
マーク||marca, señal|この マークは {何|なに}ですか。|¿Qué es esta marca?
マイク||micrófono|^ステージ
マイナス||menos, negativo|プラスと マイナスを {間違|まちが}えた。|Confundí el más con el menos.
プラス||más, positivo|^マイナス
マナー||modales, etiqueta|{食事|しょくじ}の マナーを {習|なら}う。|Aprendo modales de mesa.
マヨネーズ||mayonesa|サンドイッチに マヨネーズを ぬる。|Unto mayonesa en el sándwich.
マンション||piso (edificio moderno)|{駅前|えきまえ}の マンションを {借|か}りる。|Alquilo un piso junto a la estación.
ミーティング||reunión (de trabajo)|^コーチ
ミシン||máquina de coser|^ワンピース
ミス||fallo, error|{小|ちい}さな ミスを した。|Cometí un pequeño fallo.
ミリ||milímetro|{長|なが}さは {五|ご} ミリです。|Mide cinco milímetros.
メッセージ||mensaje|{友|とも}だちに メッセージを {送|おく}る。|Le mando un mensaje a un amigo.
メロディー||melodía|^口笛
メンバー||miembro|バンドの メンバーを {集|あつ}める。|Reúno a los miembros del grupo.
モデル||modelo|^スタイル
ユーモア||humor|{彼|かれ}は ユーモアが ある。|Él tiene sentido del humor.
ヨット||velero|{海|うみ}に {白|しろ}い ヨットが {浮|う}かぶ。|Flotan veleros blancos en el mar.
ライター||mechero|ライターで {火|ひ}を つける。|Enciendo con el mechero.
ラグビー||rugby|^ファン
ラケット||raqueta|テニスの ラケットを {買|か}う。|Compro una raqueta de tenis.
ラッシュアワー||hora punta|^サラリーマン
ランチ||almuerzo|^チキン
ランニング||correr|{毎朝|まいあさ} ランニングを する。|Salgo a correr cada mañana.
リスト||lista|{買い物|かいもの}の リストを {作|つく}る。|Hago la lista de la compra.
リズム||ritmo (musical)|{音楽|おんがく}の リズムで {踊|おど}る。|Bailo al ritmo de la música.
リットル||litro|{牛乳|ぎゅうにゅう}を {一|いち} リットル {飲|の}む。|Bebo un litro de leche.
リボン||lazo, cinta|^グリーン
リモコン||mando a distancia|テレビの リモコンが ない。|No encuentro el mando de la tele.
ルール||regla (norma)|ゲームの ルールを {守|まも}る。|Respeto las reglas del juego.
レインコート||impermeable (abrigo)|{雨|あめ}の {日|ひ}は レインコートを {着|き}る。|Los días de lluvia llevo impermeable.
レシート||recibo de compra|レシートを もらう。|Pido el recibo.
レベル||nivel|{日本語|にほんご}の レベルが {上|あ}がる。|Sube mi nivel de japonés.
レンズ||lente|^ハンドバッグ
レントゲン||radiografía|{病院|びょういん}で レントゲンを とる。|Me hacen una radiografía en el hospital.
ロープ||cuerda, soga|ロープを {強|つよ}く {引っ張|ひっぱ}る。|Tiro con fuerza de la cuerda.
ロケット||cohete|ロケットが {月|つき}へ {飛|と}ぶ。|El cohete vuela a la Luna.
ロッカー||taquilla|^コイン
ロック||rock; bloqueo|ホテルの ロビーで ロックが {流|なが}れる。|En el vestíbulo del hotel suena rock.
ロビー||vestíbulo|^ロック
ロマンチック||romántico|{海辺|うみべ}の レストランは ロマンチックだ。|El restaurante junto al mar es romántico.
いたずら||travesura|{子|こ}どもの いたずらに {困|こま}る。|Me traen de cabeza las travesuras del niño.
ぬるい||templado, tibio|お{風呂|ふろ}が もう ぬるい。|El baño ya está tibio.
くだらない||tonto, sin valor|くだらない {番組|ばんぐみ}ですね。|Qué programa tan tonto.
いつまでも||para siempre|いつまでも {元気|げんき}で いて ください。|Que siga siempre con salud.
いつ頃|いつごろ|hacia cuándo|いつ{頃|ごろ} {日本|にほん}へ {来|き}ましたか。|¿Hacia cuándo viniste a Japón?
こたつ||mesa con brasero|こたつで みかんを {食|た}べる。|Como mandarinas en el kotatsu.
いじめる||acosar, maltratar|{弱|よわ}い {子|こ}を いじめるな。|No acoses a los débiles.
改札口|かいさつぐち|torniquetes de la estación|^定期券
からし||mostaza|おでんに からしを つける。|Le pongo mostaza al oden.
なさる||hacer (respetuoso)|お{飲み物|のみもの}は {何|なに}に なさいますか。|¿Qué desea beber?
やかましい||ruidoso|{工事|こうじ}の {音|おと}が やかましい。|El ruido de la obra es molesto.
くつろぐ||ponerse cómodo|{家|いえ}で くつろぐ {時間|じかん}が {好|す}きだ。|Me gusta relajarme en casa.
まるで||como si, igual que|まるで {夢|ゆめ}の ようだ。|Es como un sueño.
よろしい||bien, de acuerdo (cortés)|^明年
よろしく||encantado, saludos|^明年
客間|きゃくま|sala de visitas|お{客|きゃく}さんを {客間|きゃくま}に {通|とお}す。|Paso al invitado a la sala de visitas.
急用|きゅうよう|asunto urgente|{急用|きゅうよう}が できて {行|い}けない。|Me ha surgido un asunto urgente y no puedo ir.
おっしゃる||decir (respetuoso)|{先生|せんせい}が そう おっしゃいました。|Lo dijo el profesor.
とうもろこし||maíz|とうもろこしを ゆでる。|Cuezo maíz.
勤める|つとめる|trabajar en|{父|ちち}は {銀行|ぎんこう}に {勤|つと}めている。|Mi padre trabaja en un banco.
近頃|ちかごろ|últimamente|{近頃|ちかごろ}、よく {眠|ねむ}れない。|Últimamente no duermo bien.
傾ける|かたむける|inclinar (algo)|^傾く
つながる||estar conectado|{電話|でんわ}が つながらない。|No hay conexión telefónica.
つながり||conexión, vínculo|{家族|かぞく}の つながりを {大切|たいせつ}に する。|Valoro el vínculo familiar.
つなぐ||unir, conectar|{二人|ふたり}は {手|て}を つなぐ。|Los dos se dan la mano.
欠ける|かける|faltar, desportillarse|{皿|さら}の ふちが {欠|か}けた。|Se ha desportillado el plato.
あくび||bostezo|{退屈|たいくつ}で あくびが {出|で}る。|Bostezo de aburrimiento.
めくる||pasar (página), levantar|{本|ほん}の ページを めくる。|Paso las páginas del libro.
ことわざ||refrán|{日本|にほん}の ことわざを {覚|おぼ}える。|Aprendo refranes japoneses.
個|こ|contador de cosas pequeñas|りんごを {三|さん}{個|こ} {買|か}う。|Compro tres manzanas.
あぐら||sentarse con las piernas cruzadas|{畳|たたみ}の {上|うえ}で あぐらを かく。|Me siento con las piernas cruzadas en el tatami.
またぐ||pasar por encima de|{水|みず}たまりを またぐ。|Paso por encima de un charco.
おかげさまで||gracias a usted (cortesía)|おかげさまで {元気|げんき}に なりました。|Ya estoy bien, gracias.
お歳暮|おせいぼ|regalo de fin de año (cortés)|お{歳暮|せいぼ}に ハムを {送|おく}る。|Mando jamón como regalo de fin de año.
厚着|あつぎ|ir muy abrigado|{冬|ふゆ}は {厚着|あつぎ}を する。|En invierno me abrigo mucho.
向く|むく|mirar hacia, ser apto para|^向かい
向ける|むける|dirigir hacia|^ミセス
いい加減|いいかげん|poco serio; ya basta|いい{加減|かげん}な {返事|へんじ}を するな。|No des respuestas a la ligera.
航空券|こうくうけん|billete de avión|{航空券|こうくうけん}を ネットで {買|か}う。|Compro el billete de avión por internet.
たちまち||en un instante|^売れる
今頃|いまごろ|a estas horas|{今頃|いまごろ} {母|はは}は {空港|くうこう}だろう。|A estas horas mi madre estará en el aeropuerto.
今更|いまさら|a estas alturas|^後悔
さつまいも||batata, boniato|さつまいもを {焼|や}く。|Aso boniatos.
参考書|さんこうしょ|libro de consulta|{参考書|さんこうしょ}で {文法|ぶんぽう}を {学|まな}ぶ。|Aprendo gramática con un libro de consulta.
わさび||wasabi, rábano picante|{刺身|さしみ}に わさびを つける。|Le pongo wasabi al sashimi.
散らかす|ちらかす|desordenar|{子|こ}どもが おもちゃを {散|ち}らかす。|El niño deja los juguetes desordenados.
しまう||guardar; acabar por|^和服
四つ角|よつかど|esquina de cuatro calles|{四つ角|よつかど}を {右|みぎ}に {曲|ま}がる。|Giro a la derecha en la esquina.
指差す|ゆびさす|señalar con el dedo|{子|こ}どもが {空|そら}を {指差|ゆびさ}す。|El niño señala el cielo con el dedo.
似顔絵|にがおえ|retrato, caricatura|{友|とも}だちの {似顔絵|にがおえ}を かく。|Dibujo un retrato de un amigo.
字引|じびき|diccionario (anticuado)|{祖父|そふ}は {字引|じびき}を {使|つか}う。|Mi abuelo usa un diccionario viejo.
次女|じじょ|segunda hija|{次女|じじょ}が {生|う}まれた。|Nació mi segunda hija.
とっくに||hace ya mucho|{電車|でんしゃ}は とっくに {出|で}た。|El tren salió hace ya mucho.
わかめ||alga wakame|わかめの {味噌汁|みそしる}を {飲|の}む。|Tomo sopa de miso con wakame.
取れる|とれる|desprenderse, conseguirse|^許可
でたらめ||disparate, al azar|でたらめな ことを {言|い}う。|Dice disparates.
ところで||por cierto|ところで、{田|た}{中|なか}さんは お{元気|げんき}？|Por cierto, ¿qué tal está Tanaka?
床屋|とこや|barbería|{床屋|とこや}で {髪|かみ}を {短|みじか}く する。|Me corto el pelo en la barbería.
照れる|てれる|sentir vergüenza (tímido)|^照らす
乗り越す|のりこす|pasarse de parada|{眠|ねむ}って いて {駅|えき}を {乗り越|のりこ}した。|Me dormí y me pasé de estación.
場違い|ばちがい|fuera de lugar|{私|わたし}は ここでは {場違|ばちが}いだ。|Aquí estoy fuera de lugar.
たたむ||doblar, plegar|^とんとん
触れる|ふれる|tocar, rozar|{展示品|てんじひん}に {触|ふ}れないで ください。|No toque los objetos expuestos.
寝言|ねごと|hablar en sueños|{弟|おとうと}が {寝言|ねごと}を {言|い}った。|Mi hermano habló en sueños.
ふりがな||lectura en kana sobre el kanji|{漢字|かんじ}に ふりがなを つける。|Le pongo furigana a los kanji.
振り向く|ふりむく|volverse, mirar atrás|{名前|なまえ}を {呼|よ}ばれて {振り向|ふりむ}く。|Me vuelvo al oír mi nombre.
新学期|しんがっき|nuevo curso o trimestre|^時間割
深さ|ふかさ|profundidad (medida)|^深い
まさか||¡no puede ser!|まさか {本当|ほんとう}だとは {思|おも}わなかった。|Jamás pensé que fuera verdad.
真似る|まねる|imitar|{人|ひと}の {真似|まね}を するな。|No copies a los demás.
震える|ふるえる|temblar|{寒|さむ}くて {手|て}が {震|ふる}える。|Me tiemblan las manos de frío.
ついに||por fin, finalmente|^達する
なるべく||en lo posible, a poder ser|なるべく {野菜|やさい}を {食|た}べる。|Procuro comer verdura.
あいにく||por desgracia, justamente|あいにく {部屋|へや}は {満室|まんしつ}です。|Por desgracia, estamos completos.
組み合わせる|くみあわせる|combinar|{色|いろ}を うまく {組み合|くみあ}わせる。|Combino bien los colores.
そのまま||tal cual está|そのまま {待|ま}って ください。|Espere tal como está.
それでも||aun así|{雨|あめ}が {降|ふ}った。それでも {行|い}った。|Llovía. Aun así, fui.
それなら||en ese caso|{忙|いそが}しいの？ それなら {手伝|てつだ}うよ。|¿Estás ocupado? En ese caso, te ayudo.
そこで||así que, entonces|{道|みち}に {迷|まよ}った。そこで {人|ひと}に {聞|き}いた。|Me perdí. Así que pregunté a alguien.
わざと||a propósito|わざと {負|ま}けて あげた。|Me dejé ganar a propósito.
おとなしい||tranquilo, dócil|この {犬|いぬ}は おとなしい。|Este perro es tranquilo.
弾く|はじく|hacer rebotar, repeler|この {布|ぬの}は {水|みず}を {弾|はじ}く。|Esta tela repele el agua.
のれん||cortinilla de la tienda|のれんを くぐって {店|みせ}に {入|はい}る。|Entro en la tienda pasando la cortinilla.
仲直り|なかなおり|hacer las paces|{友|とも}だちと {仲直|なかなお}りした。|Hice las paces con mi amigo.
しゃべる||charlar, hablar|{授業中|じゅぎょうちゅう}に しゃべるな。|No hables en clase.
長袖|ながそで|manga larga|{長袖|ながそで}と {半袖|はんそで}を {持|も}っていく。|Me llevo manga larga y manga corta.
通す|とおす|dejar pasar, hacer pasar|^客間
つかむ||agarrar|^引っ張る
はしご||escalera de mano|はしごで {屋根|やね}に {上|のぼ}る。|Subo al tejado por la escalera.
かみそり||navaja de afeitar|かみそりで ひげを そる。|Me afeito con navaja.
てっぺん||cima, coronilla|{山|やま}の てっぺんまで {登|のぼ}る。|Subo hasta la cima del monte.
まとめる||reunir, resumir|{荷物|にもつ}を {一|ひと}つに まとめる。|Reúno el equipaje en un bulto.
つく||encenderse|^ため息
電話帳|でんわちょう|guía telefónica|{電話帳|でんわちょう}で {番号|ばんごう}を {探|さが}す。|Busco el número en la guía.
とにかく||en cualquier caso|とにかく やって みよう。|En cualquier caso, probemos.
突き当たり|つきあたり|fondo (de la calle)|{廊下|ろうか}の {突き当|つきあ}たりが トイレだ。|El baño está al fondo del pasillo.
届く|とどく|llegar (un envío), alcanzar|^速達便
どうしても||cueste lo que cueste|どうしても {日本|にほん}へ {行|い}きたい。|Quiero ir a Japón cueste lo que cueste.
猫背|ねこぜ|encorvado|{猫背|ねこぜ}を {直|なお}したい。|Quiero corregir mi postura encorvada.
年頃|としごろ|edad de, edad casadera|{娘|むすめ}も もう {年頃|としごろ}だ。|Mi hija ya tiene edad de casarse.
はげる||quedarse calvo, desconcharse|{父|ちち}の {頭|あたま}が はげてきた。|Mi padre se está quedando calvo.
半袖|はんそで|manga corta|^長袖
番目|ばんめ|enésimo (ordinal)|{前|まえ}から {三|さん}{番目|ばんめ}の {席|せき}だ。|Es el tercer asiento desde delante.
ふと||de repente, por casualidad|ふと {昔|むかし}を {思い出|おもいだ}した。|De pronto recordé el pasado.
不動産屋|ふどうさんや|agencia inmobiliaria|{不動産屋|ふどうさんや}で {部屋|へや}を {探|さが}す。|Busco piso en la inmobiliaria.
浮く|うく|flotar|^ヨット
おんぶ||llevar a cuestas a un niño|{子|こ}どもを おんぶして {歩|ある}く。|Ando con el niño a cuestas.
部|ぶ|sección, club|{夏|なつ}に {部|ぶ}の {合宿|がっしゅく}が ある。|En verano hay concentración del club.
ものすごい||tremendo|ものすごい {風|かぜ}が {吹|ふ}く。|Sopla un viento tremendo.
しかも||y además|{安|やす}くて、しかも おいしい。|Es barato y, además, rico.
抱っこ|だっこ|llevar en brazos|{赤|あか}ちゃんを {抱|だ}っこする。|Llevo al bebé en brazos.
ほっぺた||mejilla (coloquial)|{赤|あか}ちゃんの ほっぺたは {柔|やわ}らかい。|Las mejillas del bebé son blanditas.
本箱|ほんばこ|librería (mueble)|{本箱|ほんばこ}を {壁|かべ}に {置|お}く。|Pongo la librería contra la pared.
およそ||aproximadamente (medida)|{駅|えき}まで およそ {一|いち} キロだ。|Hay aproximadamente un kilómetro a la estación.
ごとに||cada (intervalo)|{十分|じゅっぷん}ごとに バスが {来|く}る。|Viene un autobús cada diez minutos.
眠たい|ねむたい|soñoliento|^眠い
なくす||perder (algo)|^イヤリング
明晩|みょうばん|mañana por la noche|{明晩|みょうばん}、お{電話|でんわ}します。|Le llamo mañana por la noche.
めちゃくちゃ||absurdo, destrozado|{風|かぜ}で {髪|かみ}が めちゃくちゃだ。|El viento me ha destrozado el pelo.
めんどくさい||qué pereza, latoso|{掃除|そうじ}は めんどくさい。|Qué pereza limpiar.
にきび||acné|{顔|かお}に にきびが できた。|Me ha salido un grano en la cara.
予備校|よびこう|academia preuniversitaria|{予備校|よびこう}に {通|かよ}って {受験|じゅけん}する。|Voy a una academia para el examen de ingreso.
頼りない|たよりない|poco fiable|{頼|たよ}りない {返事|へんじ}だった。|Fue una respuesta poco fiable.
流行る|はやる|estar de moda|{今|いま}、この {歌|うた}が {流行|はや}っている。|Esta canción está de moda.
さすが||como era de esperar de|さすが プロですね。|Se nota que es un profesional.
たまる||acumularse|^たまたま
涼む|すずむ|tomar el fresco|{木|き}の {下|した}で {涼|すず}む。|Tomo el fresco bajo el árbol.
例題|れいだい|ejercicio de ejemplo|{例題|れいだい}を {一|ひと}つ {解|と}く。|Resuelvo un ejercicio de ejemplo.
冷ます|さます|dejar enfriar|お{茶|ちゃ}を {冷|さ}まして {飲|の}む。|Dejo enfriar el té antes de beberlo.
こぼす||derramar|^ワイシャツ
ろうそく||vela|ケーキに ろうそくを {立|た}てる。|Pongo velas en la tarta.
うつむく||agachar la cabeza|{叱|しか}られて うつむく。|Agacho la cabeza al ser regañado.
つぶやく||murmurar|{小|ちい}さな {声|こえ}で つぶやく。|Murmuro en voz baja.
とっさに||en un acto reflejo|とっさに {頭|あたま}を {守|まも}った。|Instintivamente me protegí la cabeza.
くちばし||pico (de ave)|{鳥|とり}が くちばしで {魚|さかな}を とる。|El ave pesca con el pico.
ささやく||susurrar|{耳元|みみもと}で ささやく。|Susurro al oído.
おごる||invitar (pagar)|{今日|きょう}は {私|わたし}が おごるよ。|Hoy invito yo.
いずれ||tarde o temprano|いずれ {分|わ}かる {日|ひ}が {来|く}る。|Tarde o temprano lo entenderás.
はめる||encajar, ponerse (anillo)|{指輪|ゆびわ}を {指|ゆび}に はめる。|Me pongo el anillo en el dedo.
ふざける||hacer el tonto|{授業中|じゅぎょうちゅう}に ふざけるな。|No hagas el tonto en clase.
もむ||masajear|{母|はは}の {肩|かた}を もむ。|Le masajeo los hombros a mi madre.
からかう||tomar el pelo|{友|とも}だちに からかわれた。|Mis amigos me tomaron el pelo.
うっとうしい||agobiante, molesto|{毎日|まいにち} {雨|あめ}で うっとうしい。|Tanta lluvia agobia.
こんろ||hornillo|こんろに {鍋|なべ}を かける。|Pongo la olla en el hornillo.
ずるい||tramposo, astuto|{一人|ひとり}だけ {休|やす}むのは ずるい。|No es justo que solo descanses tú.
かゆい||que pica|{目|め}が かゆくて {眼科|がんか}へ {行|い}く。|Me pican los ojos y voy al oftalmólogo.
しびれる||dormirse (una pierna)|{正座|せいざ}して {足|あし}が しびれた。|Se me durmieron las piernas de estar arrodillado.
めまい||mareo, vértigo|{急|きゅう}に {立|た}つと めまいが する。|Me mareo si me levanto de golpe.
にらむ||mirar con furia|{先生|せんせい}に にらまれた。|El profesor me miró con cara de pocos amigos.
やや||ligeramente, algo|{今日|きょう}は やや {暖|あたた}かい。|Hoy hace algo más de calor.
へそ||ombligo|へそを {冷|ひ}やしては いけない。|No hay que enfriarse la barriga.
かかと||talón|{靴|くつ}が {小|ちい}さくて かかとが {痛|いた}い。|Me aprietan los zapatos y me duele el talón.
つまずく||tropezar|{石|いし}に つまずいて {転|ころ}んだ。|Tropecé con una piedra y me caí.
えくぼ||hoyuelo|{笑|わら}うと えくぼが できる。|Al reír se le hace un hoyuelo.
ぶらんこ||columpio|{公園|こうえん}の ぶらんこに {乗|の}る。|Monto en el columpio del parque.
カビ||moho|パンに カビが {生|は}えた。|Le salió moho al pan.
いびき||ronquido|{父|ちち}の いびきが うるさい。|Los ronquidos de mi padre molestan.
うがい||hacer gárgaras|{外|そと}から {帰|かえ}ったら うがいを する。|Al volver de la calle hago gárgaras.
傾く|かたむく|inclinarse|{地震|じしん}で {塔|とう}が {傾|かたむ}く。|La torre se inclina con el terremoto.
ころ||época, cuando|^あだ名
鼻紙|はながみ|pañuelo de papel fino|{鼻紙|はながみ}を {一枚|いちまい} ください。|Dame un pañuelo.
まま||tal como, sin cambiar|{靴|くつ}の まま {入|はい}って ください。|Entre con los zapatos puestos.
さて||bien, pues|さて、そろそろ {帰|かえ}ろう。|Bueno, vámonos ya.
つぶる||cerrar (los ojos)|{目|め}を つぶって {考|かんが}える。|Pienso con los ojos cerrados.
アジ||jurel|アジを {焼|や}いて {食|た}べます。|Me como un jurel a la plancha.
いわし||sardina|いわしは {安|やす}くて おいしい。|La sardina es barata y rica.
温める|あたためる|calentar|{緑茶|りょくちゃ}は {体|からだ}を {温|あたた}める。|El té verde calienta el cuerpo.
アホ||idiota|アホな ことを するな。|No hagas idioteces.
いただく||recibir, comer (humilde)|{先生|せんせい}から {本|ほん}を いただいた。|Recibí un libro del profesor.
いよいよ||por fin, ya|いよいよ {明日|あした}は {試験|しけん}だ。|Por fin mañana es el examen.
いらいら||irritado|バスが {来|こ}なくて いらいらする。|Me pone de los nervios que no venga el autobús.
仮名|かな|kana (silabario)|{仮名|かな}は {二|に}{種類|しゅるい} あります。|Hay dos tipos de kana.
かるた||cartas tradicionales japonesas|{正月|しょうがつ}に かるたで {遊|あそ}ぶ。|En Año Nuevo jugamos a las cartas karuta.
効く|きく|surtir efecto|この {薬|くすり}は よく {効|き}く。|Esta medicina hace efecto.
せっかく||ya que, con tanto esfuerzo|^せっかち
それぞれ||cada uno respectivamente|^役割
そろばん||ábaco|そろばんで {計算|けいさん}する。|Calculo con el ábaco.
タコ||pulpo|タコの {足|あし}は {八本|はっぽん}だ。|El pulpo tiene ocho patas.
立ち入り禁止|たちいりきんし|prohibida la entrada|ここは {立ち入り禁止|たちいりきんし}です。|Prohibida la entrada aquí.
たまたま||por casualidad|{駅|えき}で たまたま {友|とも}だちに {会|あ}った。|Me encontré por casualidad con un amigo en la estación.
ため息|ためいき|suspiro|テストを {見|み}て ため{息|いき}を つく。|Suspiro al ver el examen.
次々に|つぎつぎに|uno tras otro|{客|きゃく}が {次々|つぎつぎ}に {帰|かえ}った。|Los clientes se fueron uno tras otro.
包み紙|つつみがみ|papel de envolver|きれいな {包み紙|つつみがみ}を とっておく。|Guardo el papel de envolver bonito.
連れて行く|つれていく|llevar (a alguien)|{犬|いぬ}を {海|うみ}へ {連れて行|つれてい}く。|Llevo al perro al mar.
連れてくる|つれてくる|traer (a alguien)|^連れる
とりあえず||de momento, para empezar|とりあえず ビールを ください。|Para empezar, una cerveza.
なぞなぞ||adivinanza|なぞなぞを {出|だ}して {遊|あそ}ぶ。|Jugamos a las adivinanzas.
なんとなく||sin saber por qué|なんとなく {寂|さび}しい。|Me siento solo sin saber por qué.
のんき||despreocupado, tranquilo|{兄|あに}は のんきな {性格|せいかく}だ。|Mi hermano es de carácter despreocupado.
引き算|ひきざん|resta|{引き算|ひきざん}と {割り算|わりざん}を {習|なら}う。|Aprendo a restar y a dividir.
割り算|わりざん|división (matemática)|^引き算
人差し指|ひとさしゆび|dedo índice|{人差し指|ひとさしゆび}で ボタンを {押|お}す。|Pulso el botón con el índice.
ひとまず||por el momento|ひとまず {休|やす}みましょう。|Descansemos por el momento.
ますます||cada vez más|{風|かぜ}が ますます {強|つよ}く なる。|El viento es cada vez más fuerte.
まな板|まないた|tabla de cortar|まな{板|いた}の {上|うえ}で {魚|さかな}を {切|き}る。|Corto el pescado sobre la tabla.
真ん丸|まんまる|perfectamente redondo|{真ん丸|まんまる}な {月|つき}が {出|で}た。|Salió una luna perfectamente redonda.
向こう側|むこうがわ|el otro lado|^向こう
もったいない||qué desperdicio|{捨|す}てるのは もったいない。|Es una pena tirarlo.
やきもち||celos|{彼女|かのじょ}は すぐ やきもちを やく。|Ella se pone celosa enseguida.
やり直す|やりなおす|volver a hacer|{最初|さいしょ}から やり{直|なお}す。|Vuelvo a empezar desde el principio.
よほど||mucho, muy|よほど {疲|つか}れて いたのだろう。|Debía de estar muy cansado.
夜更け|よふけ|altas horas de la noche|{夜更|よふ}けまで {起|お}きていた。|Estuve despierto hasta altas horas.
沸く|わく|hervir (agua)|^やかん
わざわざ||expresamente, molestarse en|わざわざ {来|き}て くれて ありがとう。|Gracias por molestarte en venir.
めでたい||digno de celebración|{結婚|けっこん}とは めでたい {話|はなし}だ。|Una boda es una noticia para celebrar.
いじめ||acoso escolar|いじめは {許|ゆる}せない。|El acoso es inadmisible.
いろんな||toda clase de|いろんな {国|くに}の {人|ひと}と {話|はな}す。|Hablo con gente de muchos países.
絶対に|ぜったいに|sin falta, jamás|^カンニング
速達便|そくたつびん|envío urgente|{速達便|そくたつびん}で {荷物|にもつ}が {届|とど}く。|El paquete llega por envío urgente.
ちぎれる||romperse, desgarrarse|{雲|くも}が ちぎれて {飛|と}んで いく。|Las nubes se deshilachan y se van.
爪切り|つめきり|cortaúñas|{爪切|つめき}りで {爪|つめ}を {切|き}る。|Me corto las uñas con el cortaúñas.
ガラス戸|ガラスど|puerta de cristal|ガラス{戸|ど}を {静|しず}かに {開|あ}ける。|Abro despacio la puerta de cristal.
セロテープ||cinta adhesiva|{紙|かみ}を セロテープで はる。|Pego el papel con cinta adhesiva.
泣き顔|なきがお|cara de llanto|{妹|いもうと}の {泣き顔|なきがお}を {見|み}た。|Vi la cara de llanto de mi hermana.
寝過ごす|ねすごす|quedarse dormido|{寝過|ねす}ごして {遅刻|ちこく}した。|Me quedé dormido y llegué tarde.
腹いっぱい|はらいっぱい|con la barriga llena|^腹
一晩中|ひとばんじゅう|toda la noche|{一晩中|ひとばんじゅう} {雨|あめ}が {降|ふ}った。|Llovió toda la noche.
ブラシ||cepillo|^歯ブラシ
プロ野球|プロやきゅう|béisbol profesional|{父|ちち}は プロ{野球|やきゅう}が {好|す}きだ。|A mi padre le gusta el béisbol profesional.
道草|みちくさ|entretenerse por el camino|{学校|がっこう}の {帰|かえ}りに {道草|みちくさ}を する。|Me entretengo al volver de la escuela.
滅多に|めったに|casi nunca|{彼|かれ}は {滅多|めった}に {怒|おこ}らない。|Él casi nunca se enfada.
もしも||si por casualidad|もしも {羽|はね}が あったら {飛|と}びたい。|Si tuviera alas, volaría.
湯のみ|ゆのみ|taza de té japonesa|^お湯
寝ぼける|ねぼける|estar medio dormido|^寝る
あれこれ||esto y lo otro|あれこれ {考|かんが}えて {眠|ねむ}れない。|No duermo pensando en esto y lo otro.
そのもの||en sí mismo|{彼|かれ}は {健康|けんこう} そのものだ。|Él es la salud en persona.
ちりとり||recogedor|ちりとりに ごみを {集|あつ}める。|Junto la basura en el recogedor.
いけません||no se puede (cortés)|^わがまま
おかしな||raro, gracioso|おかしな {話|はなし}を {聞|き}いた。|Oí una historia rara.
ひく||atropellar|{車|くるま}が {猫|ねこ}を ひく ところだった。|Un coche estuvo a punto de atropellar a un gato.
指切り|ゆびきり|promesa con los meñiques|{娘|むすめ}と {指切|ゆびき}りを した。|Hice una promesa de meñique con mi hija.
たまに||de vez en cuando|たまに {映画|えいが}を {見|み}る。|De vez en cuando veo una película.
おまけ||regalo extra, rebaja|{一|ひと}つ {買|か}うと、おまけが {付|つ}く。|Si compras uno, te dan un regalo.
だって||es que, incluso|だって、{眠|ねむ}いんだもん。|Es que tengo sueño.
ぶつける||golpear contra|{頭|あたま}を {棚|たな}に ぶつける。|Me golpeo la cabeza con el estante.
やはり||tal como pensaba (formal)|やはり {彼|かれ}が {正|ただ}しかった。|Tal como pensaba, él tenía razón.
はぐれる||perderse, separarse del grupo|{祭|まつ}りで {友|とも}だちと はぐれた。|Perdí a mis amigos en la fiesta.
身体|からだ|cuerpo|{身体|からだ}を {大切|たいせつ}に して ください。|Cuide su cuerpo.
亡くす|なくす|perder (a un ser querido)|{戦争|せんそう}で {父|ちち}を {亡|な}くす。|Pierdo a mi padre en la guerra.
直る|なおる|arreglarse|{失敗|しっぱい}から {立ち直|たちなお}る。|Me recupero del fracaso.
治す|なおす|curar|{温泉|おんせん}で {病気|びょうき}を {治|なお}す。|Me curo en las aguas termales.
以来|いらい|desde entonces|{卒業|そつぎょう}{以来|いらい}、{会|あ}って いない。|No nos vemos desde la graduación.
委員|いいん|miembro de un comité|{国会|こっかい}の {議員|ぎいん}が {委員|いいん}に なる。|El diputado pasa a ser miembro del comité.
違反|いはん|infracción|{違反|いはん}を {取り締|とりし}まる。|Controlan las infracciones.
一部|いちぶ|una parte|^会談
一方|いっぽう|por otra parte, un lado|{人口|じんこう}は {減|へ}る {一方|いっぽう}だ。|La población no hace más que disminuir.
可能|かのう|posible|{部分的|ぶぶんてき}には {可能|かのう}だ。|En parte es posible.
会談|かいだん|conversaciones, conferencia|{一部|いちぶ}の {記者|きしゃ}が {会談|かいだん}を {見|み}た。|Algunos periodistas presenciaron la reunión.
改正|かいせい|enmienda, reforma (de una ley)|^連邦
活動|かつどう|actividad|^関連
関連|かんれん|relación, conexión|{国際的|こくさいてき}な {活動|かつどう}に {関連|かんれん}する {仕事|しごと}。|Un trabajo relacionado con actividades internacionales.
危機|きき|crisis|その {国|くに}は {危機|きき}に ある。|Ese país está en crisis.
機関|きかん|organismo, órgano|{国連|こくれん}の {機関|きかん}で {働|はたら}く。|Trabajo en un organismo de la ONU.
機能|きのう|función|{新|あたら}しい {機能|きのう}が ある。|Tiene una función nueva.
記者|きしゃ|periodista|^インタビュー
議員|ぎいん|parlamentario, diputado|^委員
議会|ぎかい|parlamento, asamblea|^議長
議長|ぎちょう|presidente de la asamblea|{議長|ぎちょう}が {議会|ぎかい}を {開|ひら}く。|El presidente abre el parlamento.
業界|ぎょうかい|sector, industria|^業者
業者|ぎょうしゃ|empresario del sector, proveedor|この {業界|ぎょうかい}には {業者|ぎょうしゃ}が {多|おお}い。|En este sector hay muchas empresas.
見方|みかた|modo de ver, punto de vista|{見方|みかた}を {変|か}えて みよう。|Cambiemos de punto de vista.
現在|げんざい|en la actualidad|{現在|げんざい}、{現地|げんち}は {雨|あめ}です。|Ahora mismo allí está lloviendo.
現実|げんじつ|realidad|{夢|ゆめ}と {現実|げんじつ}は {違|ちが}う。|El sueño y la realidad son distintos.
現地|げんち|el lugar, sobre el terreno|^現在
いわば||por así decirlo|{彼|かれ}は いわば {町|まち}の {顔|かお}だ。|Él es, por así decir, la cara del pueblo.
交流|こうりゅう|intercambio|^国家
光|ひかり|luz|^海上
行動|こうどう|acción, comportamiento|^自身
国家|こっか|Estado, nación|{国家|こっか}と {国家|こっか}の {交流|こうりゅう}を {深|ふか}める。|Se profundizan los intercambios entre Estados.
国連|こくれん|Naciones Unidas|^機関
最終|さいしゅう|último, final|{今日|きょう}が {最終|さいしゅう}の {日|ひ}です。|Hoy es el último día.
最大|さいだい|máximo|これは {世界|せかい} {最大|さいだい}の {船|ふね}だ。|Este es el barco más grande del mundo.
作業|さぎょう|tarea, trabajo|^単調
支持|しじ|apoyo, respaldo|{市長|しちょう}を {支持|しじ}する {事情|じじょう}が ある。|Tengo mis motivos para apoyar al alcalde.
事実|じじつ|hecho, realidad|^基づく
事情|じじょう|circunstancias|^支持
自身|じしん|uno mismo, propio|{自身|じしん}で {考|かんが}えて {行動|こうどう}する。|Pienso por mí mismo y actúo.
自宅|じたく|domicilio propio|{自宅|じたく}の {周辺|しゅうへん}を {散歩|さんぽ}する。|Paseo por los alrededores de mi casa.
周辺|しゅうへん|alrededores, periferia|^自宅
州|しゅう|estado, provincia|アメリカの {州|しゅう}は {五十|ごじゅう} ある。|En Estados Unidos hay cincuenta estados.
出身|しゅっしん|procedencia, origen|{彼|かれ}は {北海道|ほっかいどう}の {出身|しゅっしん}だ。|Él es de Hokkaidō.
初|はつ|primer, primera vez (prefijo)|{初|はつ}の {海外|かいがい} {旅行|りょこう}。|El primer viaje al extranjero.
職員|しょくいん|empleado, personal|{市|し}の {職員|しょくいん}に なる。|Ser empleado municipal.
体制|たいせい|sistema, régimen|{子|こ}どもを {対象|たいしょう}に した {体制|たいせい}。|Un sistema orientado a los niños.
対象|たいしょう|objeto, destinatario|^体制
台|だい|soporte, unidad (máquinas)|{台|だい}の {上|うえ}に {立|た}つ。|Me subo a la tarima.
団体|だんたい|grupo, organización|{団体|だんたい}で {見学|けんがく}する。|Hacemos la visita en grupo.
段階|だんかい|fase, etapa|まだ {計画|けいかく}の {段階|だんかい}だ。|Aún está en fase de proyecto.
通信|つうしん|comunicación|{通信|つうしん}の {当局|とうきょく}が {調|しら}べる。|Lo investigan las autoridades de comunicaciones.
当局|とうきょく|las autoridades|^通信
当初|とうしょ|al principio|{当初|とうしょ}の {方針|ほうしん}を {守|まも}る。|Mantenemos la línea inicial.
同時|どうじ|al mismo tiempo|{二人|ふたり}は {同時|どうじ}に {答|こた}えた。|Los dos contestaron a la vez.
年間|ねんかん|al año, anual|{年間|ねんかん} {百|ひゃく}{冊|さつ} {読|よ}む。|Leo cien libros al año.
背景|はいけい|fondo, trasfondo|{事件|じけん}の {背景|はいけい}を {調|しら}べる。|Investigo el trasfondo del caso.
部分|ぶぶん|parte, porción|{体|からだ}の {部分|ぶぶん}を {使|つか}う {慣用句|かんようく}。|Frases hechas con partes del cuerpo.
分野|ぶんや|campo, ámbito|この {分野|ぶんや}に {詳|くわ}しい。|Conoce bien este campo.
方針|ほうしん|línea de actuación, política|^当初
本部|ほんぶ|cuartel general, sede|{本部|ほんぶ}に {連絡|れんらく}する。|Aviso a la sede central.
民間|みんかん|sector privado, civil|{民間|みんかん}の {会社|かいしゃ}に {勤|つと}める。|Trabajo en una empresa privada.
明らか|あきらか|claro, evidente|{答|こた}えは {明|あき}らかだ。|La respuesta es evidente.
立場|たちば|posición, situación|{相手|あいて}の {立場|たちば}で {考|かんが}える。|Me pongo en el lugar del otro.
連続|れんぞく|continuidad, seguido|{三年|さんねん} {連続|れんぞく}で {勝|か}った。|Ganó tres años consecutivos.
信|しん|fe, confianza|{信|しん}を {得|え}るには {時間|じかん}が かかる。|Ganarse la confianza lleva tiempo.
銀|ぎん|plata|{決勝|けっしょう}で {負|ま}けて {銀|ぎん}の メダルだった。|Perdió en la final y se llevó la plata.
総合|そうごう|conjunto, global|{総合|そうごう}の {成績|せいせき}が {発表|はっぴょう}された。|Se anunciaron los resultados globales.
見通し|みとおし|perspectiva, previsión|この {先|さき}の {見通|みとお}しは {明|あか}るい。|Las perspectivas son buenas.
民族|みんぞく|etnia, pueblo|{民族|みんぞく}の {代表|だいひょう}が {集会|しゅうかい}に {出|で}る。|Los representantes de las etnias acuden al mitin.
意識|いしき|conciencia|{昔|むかし}の {映像|えいぞう}を {見|み}て {意識|いしき}が {変|か}わった。|Al ver imágenes antiguas me cambió la conciencia.
違い|ちがい|diferencia|^口語
医学|いがく|medicina (ciencia)|^急速
映像|えいぞう|imagen, vídeo|^意識
解散|かいさん|disolución, dispersarse|その グループは {去年|きょねん} {解散|かいさん}した。|El grupo se disolvió el año pasado.
回答|かいとう|respuesta (a una consulta)|{確実|かくじつ}な {回答|かいとう}を {待|ま}つ。|Espero una respuesta segura.
確実|かくじつ|seguro, cierto|^回答
学部|がくぶ|facultad|{理学|りがく}と {医学|いがく}の {学部|がくぶ}が ある。|Hay facultades de Ciencias y de Medicina.
疑問|ぎもん|duda, interrogante|{一|ひと}つ {疑問|ぎもん}が ある。|Tengo una duda.
劇場|げきじょう|teatro|^公演
決勝|けっしょう|final (deporte)|^銀
結局|けっきょく|al final, después de todo|{結局|けっきょく}、{誰|だれ}も {来|こ}なかった。|Al final no vino nadie.
現代|げんだい|época actual|^悩み
公演|こうえん|función, representación|{劇場|げきじょう}の {公演|こうえん}は {満席|まんせき}だ。|La función del teatro está llena.
公開|こうかい|hacer público, estreno|{近日|きんじつ} {公開|こうかい}の {映画|えいが}。|Una película de próximo estreno.
行方|ゆくえ|paradero|{犬|いぬ}の {行方|ゆくえ}が {分|わ}からない。|No se sabe el paradero del perro.
国境|こっきょう|frontera|{国境|こっきょう}の {近|ちか}くに {多様|たよう}な {民族|みんぞく}が {住|す}む。|Cerca de la frontera viven etnias diversas.
差|さ|diferencia, distancia|^貧富
作家|さっか|escritor|^エッセイ
思わず|おもわず|sin querer, sin pensarlo|^思う
実験|じっけん|experimento|^日誌
実現|じつげん|realización, hacer realidad|{夢|ゆめ}が {実現|じつげん}した。|El sueño se hizo realidad.
首都|しゅと|capital|{首都|しゅと}、すなわち {東京|とうきょう}だ。|La capital, es decir, Tokio.
集会|しゅうかい|asamblea, mitin|^民族
集団|しゅうだん|grupo, colectivo|{集団|しゅうだん}で {登校|とうこう}する。|Van a la escuela en grupo.
出場|しゅつじょう|participación (en competición)|{大会|たいかい}に {出場|しゅつじょう}して {勝利|しょうり}した。|Participó en el campeonato y ganó.
処分|しょぶん|deshacerse de, sanción|{古|ふる}い {書類|しょるい}を {処分|しょぶん}する。|Me deshago de documentos viejos.
勝利|しょうり|victoria|^出場
深刻|しんこく|grave, serio|{失業|しつぎょう}は {深刻|しんこく}な {問題|もんだい}だ。|El paro es un problema grave.
身|み|cuerpo, uno mismo|^身なり
進出|しんしゅつ|expansión, abrirse camino|{海外|かいがい}へ {進出|しんしゅつ}する {企業|きぎょう}。|Una empresa que se expande al extranjero.
人事|じんじ|asuntos de personal|{春|はる}に {人事|じんじ}の {異動|いどう}が ある。|En primavera hay cambios de personal.
人物|じんぶつ|personaje, persona|^歴史的
成果|せいか|fruto, resultado|{勉強|べんきょう}の {成果|せいか}が {出|で}た。|El estudio ha dado frutos.
成立|せいりつ|formación, quedar establecido|{新|あたら}しい {法律|ほうりつ}が {成立|せいりつ}した。|Se aprobó una nueva ley.
先進国|せんしんこく|país desarrollado|{先進国|せんしんこく}の {代表|だいひょう}が {集|あつ}まる。|Se reúnen los representantes de los países desarrollados.
前回|ぜんかい|la vez anterior|{前回|ぜんかい}と {同様|どうよう}に {行|おこな}う。|Se hace igual que la vez anterior.
組合|くみあい|sindicato, cooperativa|^多数
多数|たすう|gran número, mayoría|{組合|くみあい}の {多数|たすう}が {反発|はんぱつ}した。|La mayoría del sindicato se opuso.
大使|たいし|embajador|{日本|にほん}の {大使|たいし}に {会|あ}う。|Me reúno con el embajador de Japón.
中間|ちゅうかん|intermedio, punto medio|{中間|ちゅうかん}の {成績|せいせき}を {見|み}せる。|Enseño las notas de mitad de curso.
停止|ていし|parada, suspensión|{運転|うんてん}を {停止|ていし}する。|Se detiene el funcionamiento.
党|とう|partido político|{党|とう}の {幹部|かんぶ}が {汚職|おしょく}で {起訴|きそ}された。|Procesaron por corrupción a un dirigente del partido.
統合|とうごう|integración, fusión|{二|ふた}つの {学校|がっこう}を {統合|とうごう}する。|Se unifican dos escuelas.
同様|どうよう|igual, del mismo modo|^前回
内部|ないぶ|interior, parte interna|{箱|はこ}の {内部|ないぶ}を {調|しら}べる。|Examino el interior de la caja.
認識|にんしき|reconocimiento, conciencia|{問題|もんだい}を {正|ただ}しく {認識|にんしき}する。|Reconocer bien el problema.
発行|はっこう|publicación, emisión|{切手|きって}を {発行|はっこう}する。|Se emiten sellos.
反発|はんぱつ|rechazo, oposición|^多数
彼ら|かれら|ellos|いかにも {彼|かれ}らしい {話|はなし}だ。|Es algo realmente típico de él.
表情|ひょうじょう|expresión de la cara|{彼女|かのじょ}は {不安|ふあん}な {表情|ひょうじょう}だ。|Ella tiene cara de preocupación.
不安|ふあん|inquietud, inseguridad|^表情
不足|ふそく|falta, escasez|^補う
不動産|ふどうさん|bienes inmuebles|{不動産|ふどうさん}の {売買|ばいばい}を する。|Compraventa de inmuebles.
不満|ふまん|insatisfacción, queja|{給料|きゅうりょう}に {不満|ふまん}が ある。|Estoy descontento con el sueldo.
不明|ふめい|desconocido, poco claro|{原因|げんいん}は {不明|ふめい}です。|La causa se desconoce.
文学|ぶんがく|literatura|{近代|きんだい}の {文学|ぶんがく}を {学|まな}ぶ。|Estudio literatura moderna.
明確|めいかく|preciso, nítido|{目的|もくてき}を {明確|めいかく}に する。|Dejar claro el objetivo.
有効|ゆうこう|válido, eficaz|{切符|きっぷ}は {三日|みっか}{間|かん} {有効|ゆうこう}です。|El billete es válido tres días.
様子|ようす|aspecto, situación|{子|こ}どもの {様子|ようす}を {見|み}る。|Observo cómo está el niño.
数|かず|número, cantidad|{参加者|さんかしゃ}の {数|かず}を {数|かぞ}える。|Cuento el número de participantes.
文書|ぶんしょ|documento|{文書|ぶんしょ}で {連絡|れんらく}する。|Aviso por escrito.
相互|そうご|mutuo, recíproco|{相互|そうご}に {助け合|たすけあ}う。|Ayudarse mutuamente.
手続き|てつづき|trámite|^入国
歌手|かしゅ|cantante|プロの {歌手|かしゅ}に なりたい。|Quiero ser cantante profesional.
学者|がくしゃ|erudito, académico|^学習
学習|がくしゅう|aprendizaje|{学者|がくしゃ}が {学習|がくしゅう}の {方法|ほうほう}を {話|はな}す。|El experto habla de métodos de aprendizaje.
活発|かっぱつ|activo, enérgico|{活発|かっぱつ}な {子|こ}どもだ。|Es un niño muy activo.
帰国|きこく|regreso al país|{留学生|りゅうがくせい}が {帰国|きこく}した。|El estudiante volvió a su país.
急|きゅう|repentino, urgente|^カーブ
急速|きゅうそく|rápido (progreso)|{医学|いがく}の {進歩|しんぽ}は {急速|きゅうそく}だ。|El progreso de la medicina es rápido.
近代|きんだい|época moderna|^文学
劇|げき|obra de teatro|^学園
決して|けっして|jamás, de ningún modo|{決|けっ}して あきらめない {決意|けつい}だ。|Estoy decidido a no rendirme jamás.
決意|けつい|determinación|^決して
現象|げんしょう|fenómeno|{珍|めずら}しい {自然|しぜん}の {現象|げんしょう}。|Un fenómeno natural poco común.
向上|こうじょう|mejora, progreso|{英語|えいご}の {力|ちから}が {向上|こうじょう}した。|Mejoró mi nivel de inglés.
高齢|こうれい|edad avanzada|{高齢|こうれい}の {親子|おやこ}が {暮|く}らす。|Viven juntos padres e hijos ya mayores.
合同|ごうどう|conjunto, combinado|{二|ふた}つの クラスが {合同|ごうどう}で {練習|れんしゅう}する。|Las dos clases practican juntas.
再開|さいかい|reanudación|{試合|しあい}が {再開|さいかい}した。|Se reanudó el partido.
最低|さいてい|mínimo, lo peor|{今月|こんげつ}の {気温|きおん}は {最低|さいてい}だった。|La temperatura de este mes fue la más baja.
思想|しそう|pensamiento, ideología|{自由|じゆう}の {思想|しそう}を {広|ひろ}める。|Difundir la idea de libertad.
支配|しはい|dominio, control|{昔|むかし}は {王|おう}が {国|くに}を {支配|しはい}した。|Antiguamente el rey dominaba el país.
資格|しかく|título, cualificación|^教員
失業|しつぎょう|desempleo|^深刻
実は|じつは|en realidad, la verdad es que|{実|じつ}は、{来月|らいげつ} {引っ越|ひっこ}します。|En realidad, me mudo el mes que viene.
実行|じっこう|ejecución, llevar a cabo|{計画|けいかく}を {実行|じっこう}する {手段|しゅだん}を {考|かんが}える。|Pienso en los medios para ejecutar el plan.
手段|しゅだん|medio, recurso|^実行
重大|じゅうだい|grave, serio|{重大|じゅうだい}な ミスを した。|Cometí un error grave.
出演|しゅつえん|actuación (en escena)|{人気|にんき}の {役者|やくしゃ}が {出演|しゅつえん}する。|Actúa un actor famoso.
少数|しょうすう|minoría, número reducido|{少数|しょうすう}の {意見|いけん}も {聞|き}く。|Se escucha también a la minoría.
章|しょう|capítulo|この {本|ほん}は {十|じゅっ}{章|しょう} ある。|Este libro tiene diez capítulos.
職業|しょくぎょう|profesión|{職業|しょくぎょう}は {公務員|こうむいん}です。|Mi profesión es funcionario.
職場|しょくば|lugar de trabajo|{職場|しょくば}は {都心|としん}に ある。|Mi lugar de trabajo está en el centro.
制作|せいさく|producción (obra, programa)|{映画|えいが}の {制作|せいさく}に {三年|さんねん} かかった。|La producción de la película llevó tres años.
生命|せいめい|vida (biológica)|{生命|せいめい}の {歴史|れきし}を {学|まな}ぶ。|Estudio la historia de la vida.
争い|あらそい|disputa, conflicto|^無意味
相場|そうば|precio de mercado|{家賃|やちん}の {相場|そうば}を {調|しら}べる。|Miro los precios de mercado de los alquileres.
相当|そうとう|considerablemente, equivalente|{準備|じゅんび}に {相当|そうとう} {時間|じかん}が かかる。|La preparación lleva bastante tiempo.
多様|たよう|diverso, variado|^国境
代理|だいり|sustitución, representante|{社長|しゃちょう}の {代理|だいり}で {出席|しゅっせき}する。|Asisto en representación del presidente.
大臣|だいじん|ministro|^談話
大量|たいりょう|gran cantidad|{木材|もくざい}を {大量|たいりょう}に {使|つか}う。|Se usa madera en grandes cantidades.
単位|たんい|unidad, crédito académico|^重量
地|ち|tierra, lugar|^空き地
地位|ちい|posición social, rango|{社会的|しゃかいてき}な {地位|ちい}が {高|たか}い。|Tiene una posición social alta.
注目|ちゅうもく|atención, fijarse en|{世界|せかい}が {注目|ちゅうもく}する {選手|せんしゅ}。|Un deportista en quien se fija el mundo.
追加|ついか|adición, añadido|{料理|りょうり}を {追加|ついか}で {頼|たの}む。|Pido más platos.
低下|ていか|descenso, bajada|{気温|きおん}の {低下|ていか}に {注意|ちゅうい}する。|Atención al descenso de temperatura.
農家|のうか|familia de agricultores, granja|{農家|のうか}の {人|ひと}から {米|こめ}を {買|か}う。|Compro arroz a los agricultores.
売買|ばいばい|compraventa|^不動産
発生|はっせい|aparición, producirse|{駅|えき}の {付近|ふきん}で {火事|かじ}が {発生|はっせい}した。|Se declaró un incendio cerca de la estación.
発売|はつばい|salida a la venta|{新|あたら}しい {車|くるま}が {発売|はつばい}された。|Salió a la venta un coche nuevo.
付近|ふきん|cercanías|^発生
物質|ぶっしつ|materia, sustancia|{空気|くうき}{中|ちゅう}の {物質|ぶっしつ}を {調|しら}べる。|Se analizan las sustancias del aire.
文字|もじ|letra, carácter|{大|おお}きい {文字|もじ}で {書|か}く。|Escribo con letras grandes.
複数|ふくすう|varios, plural|{複数|ふくすう}の {答|こた}えが ある。|Hay varias respuestas.
本格的|ほんかくてき|en toda regla, auténtico|{本格的|ほんかくてき}な {夏|なつ}が {始|はじ}まる。|Empieza el verano de verdad.
管|くだ|tubo, conducto|{水|みず}の {管|くだ}が {割|わ}れた。|Se rompió el tubo del agua.
交代|こうたい|relevo, turno|{運転|うんてん}を {友|とも}だちと {交代|こうたい}する。|Me turno con un amigo al volante.
仕組み|しくみ|mecanismo, cómo funciona|{機械|きかい}の {仕組|しく}みを {学|まな}ぶ。|Aprendo el mecanismo de la máquina.
伸び|のび|crecimiento, estiramiento|^努力
見込み|みこみ|perspectiva, probabilidad|{明日|あした}は {晴|は}れる {見込|みこ}みだ。|Se prevé que mañana despeje.
依然|いぜん|aún, igual que antes|{景気|けいき}は {依然|いぜん} {悪|わる}い。|La economía sigue mal.
意外|いがい|inesperado, sorprendente|{結果|けっか}は {意外|いがい}だった。|El resultado fue inesperado.
移転|いてん|traslado|{会社|かいしゃ}が {移転|いてん}した。|La empresa se trasladó.
一切|いっさい|en absoluto, todo|{酒|さけ}は {一切|いっさい} {飲|の}まない。|No bebo nada de alcohol.
一体|いったい|(qué) demonios, un solo cuerpo|{一体|いったい} {何|なに}が あったの？|¿Pero qué ha pasado?
解説|かいせつ|comentario explicativo|{作者|さくしゃ}が {作品|さくひん}を {解説|かいせつ}する。|El autor comenta su obra.
改造|かいぞう|remodelación, modificación|{古|ふる}い {家|いえ}を {改造|かいぞう}する。|Reformo una casa vieja.
海上|かいじょう|en el mar|{海上|かいじょう}に {一種|いっしゅ}の {光|ひかり}が {見|み}えた。|Se vio una especie de luz en el mar.
感情|かんじょう|emoción, sentimiento|{感情|かんじょう}を {言葉|ことば}に する。|Pongo en palabras mis sentimientos.
感想|かんそう|impresiones, opinión|{本|ほん}の {感想|かんそう}を {書|か}く。|Escribo mis impresiones del libro.
強力|きょうりょく|potente|{強力|きょうりょく}な {味方|みかた}が いる。|Tengo un aliado potente.
空間|くうかん|espacio|{広|ひろ}い {空間|くうかん}を {作|つく}る。|Creo un espacio amplio.
限界|げんかい|límite|もう {体力|たいりょく}の {限界|げんかい}だ。|He llegado al límite de mis fuerzas.
個性|こせい|personalidad, individualidad|{生徒|せいと}の {個性|こせい}を {大切|たいせつ}に する。|Se valora la personalidad de los alumnos.
作曲|さっきょく|composición musical|{彼|かれ}は {作曲|さっきょく}も する。|Él también compone música.
支出|ししゅつ|gasto, desembolso|{収入|しゅうにゅう}と {支出|ししゅつ}が {釣り合|つりあ}う。|Los ingresos y los gastos se equilibran.
自動|じどう|automático|ドアは {自動|じどう}で {開|ひら}く。|La puerta se abre automáticamente.
質|しつ|calidad|{量|りょう}より {質|しつ}が {大事|だいじ}だ。|Importa más la calidad que la cantidad.
重点|じゅうてん|énfasis, punto clave|{基礎|きそ}に {重点|じゅうてん}を {置|お}く。|Se pone el énfasis en la base.
初日|しょにち|primer día|{大会|たいかい}の {初日|しょにち}は {満員|まんいん}だ。|El primer día del torneo está lleno.
署名|しょめい|firma|ここに {署名|しょめい}して ください。|Firme aquí.
商業|しょうぎょう|comercio|{商業|しょうぎょう}の {町|まち}として {栄|さか}えた。|Prosperó como ciudad comercial.
賞金|しょうきん|premio en metálico|{優勝|ゆうしょう}の {賞金|しょうきん}を もらう。|Recibe el premio en metálico por la victoria.
心理|しんり|psicología, estado mental|{人間|にんげん}の {心理|しんり}を {研究|けんきゅう}する。|Investigo la psicología humana.
人類|じんるい|humanidad|{人類|じんるい}の {歴史|れきし}は {長|なが}い。|La historia de la humanidad es larga.
正|せい|correcto, positivo|{正|せい}の {数|すう}と {負|ふ}の {数|すう}。|Números positivos y negativos.
説得|せっとく|persuasión|{両親|りょうしん}を {説得|せっとく}する。|Convenzo a mis padres.
増税|ぞうぜい|subida de impuestos|^農民
対決|たいけつ|enfrentamiento|{強|つよ}い チームと {対決|たいけつ}する。|Nos enfrentamos a un equipo fuerte.
知人|ちじん|conocido|{知人|ちじん}に {仕事|しごと}を {頼|たの}む。|Le pido un trabajo a un conocido.
地帯|ちたい|zona, franja|{砂漠|さばく}の {地帯|ちたい}が {広|ひろ}がる。|Se extiende una zona desértica.
遅れ|おくれ|retraso|^申し訳ない
適切|てきせつ|adecuado, apropiado|{適切|てきせつ}な {言葉|ことば}を {選|えら}ぶ。|Elijo la palabra adecuada.
鉄|てつ|hierro|^変形
同一|どういつ|idéntico, el mismo|{二人|ふたり}は {同一|どういつ}の {人物|じんぶつ}だ。|Son la misma persona.
読者|どくしゃ|lector|{読者|どくしゃ}から {手紙|てがみ}が {来|く}る。|Llegan cartas de los lectores.
入場|にゅうじょう|entrada, acceso|{規定|きてい}に より {入場|にゅうじょう}できない。|Según el reglamento, no puede entrar.
農村|のうそん|pueblo agrícola|{農村|のうそん}で {育児|いくじ}を する。|Crío a mis hijos en un pueblo agrícola.
農民|のうみん|campesino|{増税|ぞうぜい}に {反対|はんたい}する {農民|のうみん}。|Campesinos en contra de la subida de impuestos.
爆発|ばくはつ|explosión|^出血
発想|はっそう|idea, ocurrencia|おもしろい {発想|はっそう}だ。|Es una idea original.
標準|ひょうじゅん|estándar|{標準|ひょうじゅん}の {大|おお}きさは これです。|El tamaño estándar es este.
復活|ふっかつ|resurrección, vuelta|{祭|まつ}りが {十年|じゅうねん}ぶりに {復活|ふっかつ}した。|La fiesta se recuperó tras diez años.
別に|べつに|no especialmente, aparte|{別|べつ}に {用|よう}は ない。|No es nada en especial.
野|の|campo, llano|{野|の}の {花|はな}を つむ。|Recojo flores del campo.
役|やく|papel, función|{主人公|しゅじんこう}の {役|やく}を する。|Hago el papel de protagonista.
学園|がくえん|centro educativo, campus|{学園|がくえん}で {劇|げき}を する。|Representamos una obra en el colegio.
格好|かっこう|aspecto, pinta|{変|へん}な {格好|かっこう}で {出|で}かけるな。|No salgas con esas pintas.
実情|じつじょう|la situación verdadera|{会社|かいしゃ}の {実情|じつじょう}を {話|はな}す。|Cuento la situación real de la empresa.
先頭|せんとう|cabeza, primer puesto|{列|れつ}の {先頭|せんとう}に {立|た}つ。|Me pongo a la cabeza de la fila.
中身|なかみ|contenido, lo de dentro|かばんの {中身|なかみ}は {本|ほん}だ。|El contenido de la bolsa son libros.
有利|ゆうり|ventajoso|{背|せ}が {高|たか}い {人|ひと}が {有利|ゆうり}だ。|Las personas altas tienen ventaja.
勝ち|かち|victoria (triunfo)|^勝つ
悪|あく|el mal|{善|ぜん}と {悪|あく}を {知|し}る。|Conocer el bien y el mal.
意図|いと|intención, propósito|{質問|しつもん}の {意図|いと}が {分|わ}からない。|No entiendo la intención de la pregunta.
育児|いくじ|crianza de los hijos|^農村
一種|いっしゅ|una especie de|^海上
一段|いちだん|un escalón, aún más|{一段|いちだん}と {寒|さむ}く なった。|Hace todavía más frío.
なんとか||de algún modo, a duras penas|なんとか {間に合|まにあ}った。|De alguna manera llegué a tiempo.
回数|かいすう|número de veces|{会|あ}う {回数|かいすう}が {減|へ}った。|Nos vemos menos veces.
急激|きゅうげき|brusco, drástico|{気温|きおん}が {急激|きゅうげき}に {上|あ}がる。|La temperatura sube bruscamente.
給与|きゅうよ|sueldo, retribución|{給与|きゅうよ}は {月末|げつまつ}に {出|で}る。|El salario se paga a fin de mes.
型|かた|tipo, molde|{新|あたら}しい {型|かた}の {電車|でんしゃ}。|Un tren de nuevo modelo.
芸能|げいのう|artes del espectáculo|{芸能|げいのう}の {仕事|しごと}を する。|Trabajo en el mundo del espectáculo.
互いに|たがいに|mutuamente|^歩み寄る
公表|こうひょう|publicación, hacer público|{数字|すうじ}を {公表|こうひょう}する。|Se hacen públicas las cifras.
公立|こうりつ|público (escuela, hospital)|{公立|こうりつ}の {学校|がっこう}に {通|かよ}う。|Voy a una escuela pública.
国産|こくさん|producto nacional|{国産|こくさん}の {牛肉|ぎゅうにく}を {買|か}う。|Compro ternera nacional.
最悪|さいあく|lo peor, pésimo|{今日|きょう}は {最悪|さいあく}の {日|ひ}だ。|Hoy es el peor día.
札|ふだ|letrero, etiqueta|{値段|ねだん}の {札|ふだ}を {見|み}る。|Miro la etiqueta del precio.
示す|しめす|mostrar, indicar|^数値
室内|しつない|dentro de la habitación, interior|{室内|しつない}で {遊|あそ}ぶ。|Jugamos dentro de casa.
借金|しゃっきん|deuda, préstamo|^返る
出産|しゅっさん|parto|{姉|あね}が {無事|ぶじ}に {出産|しゅっさん}した。|Mi hermana dio a luz sin problemas.
所有|しょゆう|posesión, propiedad|{父|ちち}が {所有|しょゆう}する {土地|とち}。|Un terreno que posee mi padre.
商店|しょうてん|comercio, tienda|{商店|しょうてん}が {並|なら}ぶ {通|とお}り。|Una calle con comercios.
なお||además, todavía más|なお、{雨|あめ}の {場合|ばあい}は {中止|ちゅうし}です。|Asimismo, en caso de lluvia se cancela.
申告|しんこく|declaración (fiscal, aduana)|{税金|ぜいきん}を {申告|しんこく}する。|Declaro los impuestos.
親子|おやこ|padres e hijos|^高齢
人種|じんしゅ|raza|いろいろな {人種|じんしゅ}が {暮|く}らす。|Conviven varias razas.
世帯|せたい|unidad familiar|この {町|まち}は {三千|さんぜん} {世帯|せたい}だ。|En este pueblo hay tres mil hogares.
接触|せっしょく|contacto|{車|くるま}と {自転車|じてんしゃ}が {接触|せっしょく}した。|Un coche y una bici se rozaron.
前向き|まえむき|positivo, mirando adelante|{前向|まえむ}きに {考|かんが}えよう。|Pensemos en positivo.
善|ぜん|el bien|^悪
早朝|そうちょう|primera hora de la mañana|{早朝|そうちょう}に {散歩|さんぽ}する。|Paseo de madrugada.
体重|たいじゅう|peso corporal|{体重|たいじゅう}が {五|ご} キロ {増|ふ}えた。|He engordado cinco kilos.
地点|ちてん|punto, lugar|{事故|じこ}の {地点|ちてん}は ここだ。|Aquí es el punto del accidente.
着実|ちゃくじつ|constante, paso a paso|{着実|ちゃくじつ}に {進歩|しんぽ}している。|Progresa paso a paso.
追う|おう|perseguir|^無礼
点|てん|punto, nota|テストで {九|きゅう}{十|じゅっ}{点|てん} {取|と}った。|Saqué un noventa en el examen.
都心|としん|centro de la ciudad|^職場
当日|とうじつ|el día en cuestión|{当日|とうじつ}、{受付|うけつけ}に {来|き}て ください。|Venga a recepción ese mismo día.
能|のう|teatro nō, capacidad|{今夜|こんや}は {能|のう}を {見|み}に {行|い}く。|Esta noche voy a ver teatro nō.
発電|はつでん|generación eléctrica|{風|かぜ}で {発電|はつでん}する。|Se genera electricidad con el viento.
必ずしも|かならずしも|no necesariamente|^必ず
仏教|ぶっきょう|budismo|{仏教|ぶっきょう}は インドで {生|う}まれた。|El budismo nació en la India.
文明|ぶんめい|civilización|{古代|こだい}の {文明|ぶんめい}を {学|まな}ぶ。|Estudio civilizaciones antiguas.
本音|ほんね|lo que de verdad se piensa|{友|とも}だちに {本音|ほんね}を {話|はな}す。|Le digo a mi amigo lo que pienso de verdad.
満足|まんぞく|satisfacción|{今|いま}の {生活|せいかつ}に {満足|まんぞく}している。|Estoy satisfecho con mi vida.
理想|りそう|ideal|{理想|りそう}の {家|いえ}を {建|た}てる。|Construyo la casa ideal.
陸|りく|tierra firme|{船|ふね}が {陸|りく}に {近|ちか}づく。|El barco se acerca a tierra.
陸上|りくじょう|atletismo, en tierra|{陸上|りくじょう}の {選手|せんしゅ}だった。|Era atleta.
輪|わ|anillo, círculo|{指|ゆび}で {輪|わ}を {作|つく}る。|Hago un círculo con los dedos.
例外|れいがい|excepción|これは {例外|れいがい}です。|Esto es una excepción.
例年|れいねん|cada año, año normal|{今年|ことし}は {例年|れいねん}より {暑|あつ}い。|Este año hace más calor que otros.
歴史的|れきしてき|histórico|{彼|かれ}は {歴史的|れきしてき}な {人物|じんぶつ}だ。|Él es un personaje histórico.
出版社|しゅっぱんしゃ|editorial|{出版社|しゅっぱんしゃ}に {勤|つと}める。|Trabajo en una editorial.
必死|ひっし|desesperado, con todas las fuerzas|{必死|ひっし}に {走|はし}った。|Corrí desesperadamente.
平成|へいせい|era Heisei (1989-2019)|{平成|へいせい} {元年|がんねん}に {生|う}まれた。|Nací en el primer año de Heisei.
思い切って|おもいきって|con decisión, atreviéndose|^話しかける
実に|じつに|verdaderamente|{実|じつ}に {楽|たの}しい {一日|いちにち}だった。|Fue un día realmente divertido.
以後|いご|desde ahora, después de|{五時|ごじ}{以後|いご}は {家|いえ}に いる。|Estoy en casa después de las cinco.
違法|いほう|ilegal|{違法|いほう}な コピーを {売|う}るな。|No vendas copias ilegales.
過ぎ|すぎ|pasado (de una hora, edad)|^幾日
かすみ||bruma|{春|はる}の {山|やま}に かすみが かかる。|La bruma cubre las montañas en primavera.
外部|がいぶ|exterior, ajeno|{外部|がいぶ}の {人|ひと}は {入|い}れない。|No puede entrar gente de fuera.
学科|がっか|asignatura, departamento|{英語|えいご}の {学科|がっか}に {入|はい}る。|Entro en el departamento de inglés.
気配|けはい|señal, indicio, presencia|{秋|あき}の {気配|けはい}が する。|Se nota la llegada del otoño.
給食|きゅうしょく|comedor escolar|{学校|がっこう}の {給食|きゅうしょく}は おいしい。|La comida del colegio está rica.
教員|きょういん|docente|{教員|きょういん}の {資格|しかく}を {取|と}る。|Saco el título de profesor.
努める|つとめる|esforzarse por|{問題|もんだい}の {解決|かいけつ}に {努|つと}める。|Me esfuerzo por resolver el problema.
警告|けいこく|advertencia|{医者|いしゃ}に {警告|けいこく}された。|El médico me advirtió.
光景|こうけい|escena, espectáculo|{山|やま}の {美|うつく}しい {光景|こうけい}。|Un bello panorama de montaña.
高速|こうそく|alta velocidad|{高速|こうそく}の バスで {大阪|おおさか}へ {行|い}く。|Voy a Osaka en autobús exprés.
高度|こうど|altitud, avanzado|{高度|こうど} {一万|いちまん} メートルを {飛|と}ぶ。|Vuela a diez mil metros de altitud.
高等|こうとう|superior, avanzado|{高等|こうとう}な {技術|ぎじゅつ}を {学|まな}ぶ。|Aprendo una técnica avanzada.
作者|さくしゃ|autor (de una obra)|^解説
死体|したい|cuerpo sin vida|{死体|したい}が {見|み}つかった。|Encontraron un cadáver.
自殺|じさつ|suicidio|{自殺|じさつ}を {防|ふせ}ぐ {活動|かつどう}。|Actividades para prevenir el suicidio.
種目|しゅもく|modalidad, prueba deportiva|{得意|とくい}な {種目|しゅもく}は {水泳|すいえい}だ。|Mi modalidad fuerte es la natación.
女王|じょおう|reina|イギリスの {女王|じょおう}。|La reina de Inglaterra.
前進|ぜんしん|avance|{船|ふね}が {前進|ぜんしん}する。|El barco avanza.
総数|そうすう|número total|{学生|がくせい}の {総数|そうすう}は {千|せん}{人|にん}だ。|El total de estudiantes es de mil.
単なる|たんなる|mero, simple|{単|たん}なる {風邪|かぜ}です。|Es un simple resfriado.
単に|たんに|simplemente|{単|たん}に {眠|ねむ}いだけだ。|Simplemente tengo sueño.
知恵|ちえ|sabiduría, ingenio|みんなで {知恵|ちえ}を {出|だ}す。|Entre todos ponemos ideas.
知的|ちてき|intelectual|{彼女|かのじょ}は {知的|ちてき}な {人|ひと}だ。|Ella es una persona intelectual.
通過|つうか|paso, pasar sin parar|{電車|でんしゃ}が {駅|えき}を {通過|つうか}する。|El tren pasa por la estación sin parar.
登校|とうこう|ir a la escuela|^集団
冬季|とうき|temporada de invierno|{冬季|とうき}は {店|みせ}が {休|やす}みだ。|En invierno la tienda cierra.
当たり前|あたりまえ|lo normal, evidente|{助|たす}けるのは {当たり前|あたりまえ}だ。|Ayudar es lo normal.
当分|とうぶん|por el momento, una temporada|{当分|とうぶん} {雨|あめ}は {降|ふ}らない。|No lloverá por una temporada.
働き|はたらき|trabajo, función|^運転手
動機|どうき|motivo, motivación|{旅行|りょこう}の {動機|どうき}を {聞|き}く。|Pregunto el motivo del viaje.
同意|どうい|consentimiento|{父|ちち}は {結婚|けっこん}に {同意|どうい}した。|Mi padre dio su consentimiento a la boda.
特集|とくしゅう|reportaje especial|{雑誌|ざっし}の {特集|とくしゅう}を {読|よ}む。|Leo el especial de la revista.
突破|とっぱ|superación, romper (barrera)|{人口|じんこう}が {一億|いちおく}を {突破|とっぱ}した。|La población superó los cien millones.
二重|にじゅう|doble|{窓|まど}を {二重|にじゅう}に する。|Pongo doble ventana.
発|はつ|salida de, disparo (contador)|{六時|ろくじ}{発|はつ}の {電車|でんしゃ}に {乗|の}る。|Tomo el tren de las seis.
発電所|はつでんしょ|central eléctrica|{新|あたら}しい {発電所|はつでんしょ}が できた。|Hay una nueva central eléctrica.
悲劇|ひげき|tragedia|その {恋|こい}は {悲劇|ひげき}だった。|Aquel amor fue una tragedia.
表|ひょう|tabla, lista|{表|ひょう}を {見|み}て {答|こた}える。|Contesto mirando la tabla.
不良|ふりょう|defectuoso, gamberro|{機械|きかい}の {調子|ちょうし}が {不良|ふりょう}だ。|La máquina funciona mal.
付き合い|つきあい|trato, relación|{仕事|しごと}の {付き合|つきあ}いで {酒|さけ}を {飲|の}む。|Bebo por compromisos de trabajo.
富|とみ|riqueza|{富|とみ}を {分|わ}け{合|あ}う。|Compartir la riqueza.
複合|ふくごう|compuesto, combinado|{映画館|えいがかん}や {店|みせ}が {入|はい}った {複合|ふくごう}{施設|しせつ}。|Un complejo con cine y tiendas.
夜間|やかん|horario nocturno|{夜間|やかん}は {裏口|うらぐち}から {入|はい}る。|De noche se entra por la puerta trasera.
離婚|りこん|divorcio|{両親|りょうしん}が {離婚|りこん}した。|Mis padres se divorciaron.
人数|にんずう|número de personas|{人数|にんずう}を {数|かぞ}えて ください。|Cuente cuántos somos.
果たして|はたして|¿realmente…?, como se esperaba|^果てしない
根本|こんぽん|raíz, fundamento|{根本|こんぽん}から {直|なお}す。|Lo arreglo de raíz.
ほんの||solo, apenas|ほんの {少|すこ}し {足|た}りない。|Falta solo un poquito.
一流|いちりゅう|primera categoría|{一流|いちりゅう}の ホテルに {泊|と}まる。|Me alojo en un hotel de primera.
印|しるし|marca, señal|{地図|ちず}に {印|しるし}を つける。|Hago una marca en el mapa.
音声|おんせい|voz, sonido|{音声|おんせい}を {聞|き}いて {答|こた}える。|Contesto tras oír el audio.
下げる|さげる|bajar (algo)|^重心
可|か|aceptable, permitido|ペット{可|か}の アパート。|Un piso que admite mascotas.
画像|がぞう|imagen digital|{画像|がぞう}を メールで {送|おく}る。|Envío la imagen por correo.
回転|かいてん|giro, rotación|{地球|ちきゅう}の {回転|かいてん}は {速|はや}い。|La rotación de la Tierra es rápida.
階級|かいきゅう|clase social, rango|{昔|むかし}は {階級|かいきゅう}が あった。|Antes había clases sociales.
記述|きじゅつ|descripción escrita|{本|ほん}の {記述|きじゅつ}を {確|たし}かめる。|Compruebo lo que dice el libro.
休業|きゅうぎょう|cierre temporal del negocio|{店|みせ}は {臨時|りんじ}に {休業|きゅうぎょう}する。|La tienda cierra temporalmente.
ともに||juntos, a la vez|{家族|かぞく}と ともに {暮|く}らす。|Vivo junto a mi familia.
区間|くかん|tramo|この {区間|くかん}は {工事中|こうじちゅう}だ。|Este tramo está en obras.
苦情|くじょう|queja, reclamación|{客|きゃく}から {苦情|くじょう}が {来|き}た。|Llegó una queja de un cliente.
空中|くうちゅう|en el aire|{鳥|とり}が {空中|くうちゅう}で {止|と}まる。|El pájaro se queda quieto en el aire.
空白|くうはく|espacio en blanco, vacío|{解答|かいとう}の {空白|くうはく}を うめる。|Relleno los espacios en blanco.
減速|げんそく|reducir la velocidad|カーブの {前|まえ}で {減速|げんそく}する。|Reduzco la velocidad antes de la curva.
限度|げんど|límite, tope|{我慢|がまん}にも {限度|げんど}が ある。|La paciencia tiene un límite.
公正|こうせい|justo, equitativo|{公正|こうせい}な {判断|はんだん}を する。|Juzgar con equidad.
合宿|がっしゅく|concentración (deportiva, de estudio)|^部
国道|こくどう|carretera nacional|{国道|こくどう}は {車|くるま}が {多|おお}い。|En la carretera nacional hay muchos coches.
使命|しめい|misión|{命|いのち}を {守|まも}る {使命|しめい}が ある。|Tiene la misión de proteger vidas.
持ち込む|もちこむ|llevar dentro, introducir|{飲み物|のみもの}は {持ち込|もちこ}めません。|No se pueden traer bebidas.
時速|じそく|velocidad por hora|{時速|じそく} {百|ひゃっ} キロで {走|はし}る。|Corre a cien por hora.
重量|じゅうりょう|peso (de una carga)|{重量|じゅうりょう}の {単位|たんい}は {何|なに}ですか。|¿Cuál es la unidad de peso?
真実|しんじつ|verdad|{真実|しんじつ}は {一|ひと}つだ。|La verdad es una.
進行|しんこう|avance, marcha|{会議|かいぎ}を {進行|しんこう}する。|Conduzco la reunión.
進歩|しんぽ|progreso|^急速
数量|すうりょう|cantidad|{数量|すうりょう}を {確|たし}かめる。|Compruebo la cantidad.
成人|せいじん|mayor de edad|{今|いま}は {十八歳|じゅうはっさい}で {成人|せいじん}に なる。|Ahora se es mayor de edad a los dieciocho.
成分|せいぶん|componente, ingrediente|{水|みず}の {成分|せいぶん}を {調|しら}べる。|Analizo los componentes del agua.
青春|せいしゅん|juventud (etapa)|{青春|せいしゅん}の {思い出|おもいで}。|Recuerdos de juventud.
多少|たしょう|un poco, más o menos|{多少|たしょう} {高|たか}くても {買|か}う。|Lo compro aunque sea algo más caro.
談話|だんわ|charla, declaración|{大臣|だいじん}の {談話|だんわ}を {聞|き}く。|Escucho las declaraciones del ministro.
仲|なか|relación (entre personas)|^じいさん
通知|つうち|aviso, notificación|{合格|ごうかく}の {通知|つうち}が {来|き}た。|Llegó la notificación de aprobado.
通話|つうわ|llamada, conversación telefónica|{通話|つうわ}は {一分|いっぷん} {十|じゅう}{円|えん}です。|La llamada cuesta diez yenes el minuto.
天然|てんねん|natural|{天然|てんねん}の {魚|さかな}は {高|たか}い。|El pescado salvaje es caro.
当たり|あたり|acierto, premio|^受話器
特色|とくしょく|característica, rasgo|この {町|まち}の {特色|とくしょく}は {祭|まつ}りだ。|Lo característico de este pueblo es la fiesta.
入国|にゅうこく|entrada en un país|{入国|にゅうこく}の {手続|てつづ}きを する。|Hago los trámites de entrada al país.
年代|ねんだい|época, generación|{八十|はちじゅう} {年代|ねんだい}の {音楽|おんがく}。|Música de los años ochenta.
敗北|はいぼく|derrota (formal)|{試合|しあい}は {敗北|はいぼく}に {終|お}わった。|El partido acabó en derrota.
半ば|なかば|la mitad, mediados|{四月|しがつ}の {半|なか}ばに {咲|さ}く。|Florece a mediados de abril.
疲れ|つかれ|cansancio|^よほど
普段|ふだん|normalmente|{普段|ふだん}は {早|はや}く {寝|ね}る。|Normalmente me acuesto pronto.
木材|もくざい|madera (material)|^大量
目前|もくぜん|inminente, ante los ojos|{試験|しけん}は {目前|もくぜん}だ。|El examen está a la vuelta de la esquina.
問い|とい|pregunta (formal)|テストの {問|と}いに {答|こた}える。|Respondo a las preguntas del examen.
役者|やくしゃ|actor|^出演
有無|うむ|existencia o no|{経験|けいけん}の {有無|うむ}は {問|と}わない。|No importa si hay experiencia o no.
有料|ゆうりょう|de pago|{駐車場|ちゅうしゃじょう}は {有料|ゆうりょう}です。|El aparcamiento es de pago.
国々|くにぐに|países|{国々|くにぐに}の {旗|はた}が {並|なら}ぶ。|Se alinean las banderas de los países.
個々|ここ|cada uno, individual|{個々|ここ}の {意見|いけん}を {聞|き}く。|Escucho la opinión de cada uno.
手当|てあて|tratamiento, paga extra|{傷|きず}の {手当|てあて}を する。|Curo la herida.
届|とどけ|notificación escrita|^出生
広げる|ひろげる|extender, ampliar|^畑
代々|だいだい|de generación en generación|{代々|だいだい} {続|つづ}く {店|みせ}。|Una tienda que pasa de generación en generación.
呼びかけ|よびかけ|llamamiento|^呼ぶ
始まり|はじまり|principio, origen|^始まる
持ち|もち|durabilidad, a cargo de|^かしこまりました
衣料|いりょう|ropa, prendas|{夏|なつ}の {衣料|いりょう}を {売|う}る。|Vender ropa de verano.
一帯|いったい|toda la zona|この {一帯|いったい}は {住宅地|じゅうたくち}だ。|Toda esta zona es residencial.
王子|おうじ|príncipe|{国|くに}の {王子|おうじ}に {会|あ}う。|Conozco al príncipe del país.
下り|くだり|bajada, tren que sale de Tokio|{下|くだ}りの {電車|でんしゃ}に {乗|の}る。|Tomo el tren que sale de Tokio.
上り|のぼり|subida, tren hacia Tokio|^階段
過失|かしつ|negligencia, fallo|{私|わたし}の {過失|かしつ}です。|Es culpa mía.
活力|かつりょく|vitalidad|{町|まち}に {活力|かつりょく}が ある。|La ciudad tiene vitalidad.
急増|きゅうぞう|aumento repentino|{外国|がいこく}の {客|きゃく}が {急増|きゅうぞう}した。|Aumentaron de golpe los clientes extranjeros.
境|さかい|límite, linde|{生死|せいし}の {境|さかい}を さまよう。|Debatirse entre la vida y la muerte.
苦しみ|くるしみ|sufrimiento|^苦しい
月刊|げっかん|mensual (publicación)|{月刊|げっかん}の {雑誌|ざっし}を {読|よ}む。|Leo una revista mensual.
見出し|みだし|titular|{新聞|しんぶん}の {見出|みだ}しを {読|よ}む。|Leo los titulares del periódico.
見送り|みおくり|despedida|^見送る
見舞う|みまう|visitar a un enfermo|^お見舞い
好み|このみ|gusto, preferencia|^お好み焼き
高まる|たかまる|aumentar, elevarse|{政治|せいじ}への {不信|ふしん}が {高|たか}まる。|Crece la desconfianza en la política.
合わせる|あわせる|juntar, ajustar|^ピント
司会|しかい|presentador, moderador|{結婚式|けっこんしき}の {司会|しかい}を する。|Hago de presentador en la boda.
思考|しこう|pensamiento, razonamiento|{論理的|ろんりてき}な {思考|しこう}を する。|Pienso con lógica.
実感|じっかん|sentir de verdad|{春|はる}を {実感|じっかん}する。|Siento de verdad la primavera.
手前|てまえ|este lado, antes de|{角|かど}の {手前|てまえ}で {止|と}まる。|Me paro antes de la esquina.
受け入れる|うけいれる|aceptar, acoger|{意見|いけん}を {受け入|うけい}れる。|Acepto la opinión.
受信|じゅしん|recepción (de señal)|{電波|でんぱ}を {受信|じゅしん}する。|Se recibe la señal.
住宅地|じゅうたくち|zona residencial|^一帯
照明|しょうめい|iluminación|{舞台|ぶたい}の {照明|しょうめい}が つく。|Se encienden las luces del escenario.
上陸|じょうりく|desembarco, tocar tierra|{台風|たいふう}が {九州|きゅうしゅう}に {上陸|じょうりく}した。|El tifón tocó tierra en Kyūshū.
親類|しんるい|pariente|{親類|しんるい}が {集|あつ}まる。|Se reúnen los parientes.
身元|みもと|identidad (de alguien)|{男|おとこ}の {身元|みもと}が {分|わ}かった。|Se supo la identidad del hombre.
図|ず|figura, diagrama|^人体
性能|せいのう|rendimiento, prestaciones|{車|くるま}の {性能|せいのう}を {比|くら}べる。|Comparo las prestaciones de los coches.
増大|ぞうだい|aumento, crecimiento|ごみの {量|りょう}が {増大|ぞうだい}する。|Aumenta la cantidad de basura.
速やか|すみやか|rápido, sin demora|{速|すみ}やかに {外|そと}へ {出|で}て ください。|Salgan sin demora.
大部分|だいぶぶん|la mayor parte de|{客|きゃく}の {大部分|だいぶぶん}は {学生|がくせい}だ。|La mayor parte de los clientes son estudiantes.
団地|だんち|bloque de viviendas|{郊外|こうがい}の {団地|だんち}に {住|す}む。|Vivo en un bloque de las afueras.
着陸|ちゃくりく|aterrizaje|{飛行機|ひこうき}が {無事|ぶじ}に {着陸|ちゃくりく}した。|El avión aterrizó sin problemas.
中年|ちゅうねん|mediana edad|{中年|ちゅうねん}の {男性|だんせい}が {立|た}っている。|Hay un hombre de mediana edad de pie.
読み|よみ|lectura (de un kanji)|^夕刊
日の丸|ひのまる|bandera de Japón, el sol naciente|{日の丸|ひのまる}の {旗|はた}を {振|ふ}る。|Agito la bandera del sol naciente.
配置|はいち|colocación, distribución|{家具|かぐ}の {配置|はいち}を {変|か}える。|Cambio la distribución de los muebles.
売り物|うりもの|artículo en venta|この {店|みせ}の {売り物|うりもの}は {味|あじ}だ。|El punto fuerte de este local es el sabor.
悲観|ひかん|pesimismo|{悲観|ひかん}しても {始|はじ}まらない。|Con ser pesimista no se arregla nada.
品種|ひんしゅ|variedad|りんごの {品種|ひんしゅ}は {多|おお}い。|Hay muchas variedades de manzana.
不幸|ふこう|infelicidad, desgracia|{不幸|ふこう}な {事故|じこ}が あった。|Hubo un accidente desgraciado.
不利|ふり|desventaja|{不利|ふり}な {条件|じょうけん}で {戦|たたか}う。|Luchar en condiciones desfavorables.
幅広い|はばひろい|amplio, variado|{幅広|はばひろ}い {年代|ねんだい}に {人気|にんき}が ある。|Gusta a un público de todas las edades.
目安|めやす|referencia, criterio|{費用|ひよう}の {目安|めやす}を {聞|き}く。|Pido un coste orientativo.
流す|ながす|dejar correr, tirar agua|^ばい菌
本文|ほんぶん|cuerpo del texto|{本文|ほんぶん}を よく {読|よ}む。|Leo bien el texto.
重み|おもみ|peso, importancia|^かばん
貸出|かしだし|préstamo (de libros, dinero)|{本|ほん}の {貸出|かしだし}は {二週間|にしゅうかん}です。|El préstamo de libros es de dos semanas.
向かい|むかい|enfrente|{川|かわ}を {隔|へだ}てて {向|む}かい{合|あ}う。|Están frente a frente separados por el río.
ため||para, a causa de|^正義
何と|なんと|qué, cómo (exclamación)|^食べ物
加速|かそく|aceleración|{車|くるま}が {加速|かそく}する。|El coche acelera.
科学者|かがくしゃ|científico|{科学者|かがくしゃ}が {海底|かいてい}を {調|しら}べる。|Los científicos investigan el fondo del mar.
回|かい|vez (contador)|{週|しゅう}に {三|さん} {回|かい} {泳|およ}ぎます。|Nado tres veces por semana.
海底|かいてい|fondo del mar|^科学者
角度|かくど|ángulo|{角度|かくど}を {変|か}えて {見|み}る。|Lo miro desde otro ángulo.
学歴|がくれき|estudios, formación académica|{学歴|がくれき}より {経験|けいけん}が {大切|たいせつ}だ。|Importa más la experiencia que los títulos.
感じる|かんじる|sentir|^値上げ
境界|きょうかい|frontera, demarcación|{隣|となり}の {家|いえ}との {境界|きょうかい}。|El límite con la casa vecina.
強める|つよめる|reforzar, intensificar|{地域|ちいき}の {連帯|れんたい}を {強|つよ}める。|Reforzar la solidaridad vecinal.
局|きょく|oficina, emisora|{薬|くすり}の {局|きょく}に {電話|でんわ}を する。|Llamo a la oficina de medicamentos.
金持ち|かねもち|rico|あの {人|ひと}は {金持|かねも}ちだ。|Esa persona es rica.
クラブ||club|{写真|しゃしん}の クラブに {入|はい}る。|Me apunto al club de fotografía.
区|く|distrito, barrio|{東京|とうきょう}の {区|く}に {住|す}む。|Vivo en un distrito de Tokio.
警報|けいほう|alarma, alerta|{津波|つなみ}の {警報|けいほう}が {出|で}た。|Hay alerta de tsunami.
広大|こうだい|inmenso|{広大|こうだい}な {大地|だいち}が {続|つづ}く。|Se extiende una tierra inmensa.
手軽|てがる|sencillo, a mano|{手軽|てがる}に {作|つく}れる {料理|りょうり}。|Un plato fácil de hacer.
手足|てあし|manos y pies, extremidades|{手足|てあし}が {冷|つめ}たい。|Tengo fríos los pies y las manos.
出血|しゅっけつ|hemorragia|ガスの {爆発|ばくはつ}で {出血|しゅっけつ}した。|Sangró a causa de una explosión de gas.
小屋|こや|cabaña, caseta|{山|やま}の {小屋|こや}で {休|やす}む。|Descanso en la cabaña del monte.
大地|だいち|la tierra, el suelo|^広大
物理|ぶつり|física|{大学|だいがく}で {物理|ぶつり}を {学|まな}ぶ。|Estudio Física en la universidad.
分子|ぶんし|molécula|{水|みず}の {分子|ぶんし}は {小|ちい}さい。|La molécula de agua es pequeña.
本気|ほんき|en serio|{今度|こんど}は {本気|ほんき}だ。|Esta vez va en serio.
集まり|あつまり|reunión, encuentro|^市民
何とも|なんとも|en absoluto, de verdad|^食べ物
気軽|きがる|sin complicaciones|{気軽|きがる}に {声|こえ}を かけて ください。|Avíseme sin compromiso.
強風|きょうふう|viento fuerte|{強風|きょうふう}で {木|き}が {倒|たお}れた。|El viento fuerte derribó un árbol.
区別|くべつ|distinción|{二|ふた}つの {色|いろ}を {区別|くべつ}する。|Distingo los dos colores.
語学|ごがく|estudio de idiomas|{彼|かれ}は {語学|ごがく}が {得意|とくい}だ。|Se le dan bien los idiomas.
好意|こうい|simpatía, buena voluntad|{彼女|かのじょ}に {好意|こうい}を {持|も}つ。|Le tengo simpatía.
合間|あいま|rato libre, intervalo|{仕事|しごと}の {合間|あいま}に {休|やす}む。|Descanso en los ratos libres del trabajo.
手間|てま|tiempo y esfuerzo|この {料理|りょうり}は {手間|てま}が かかる。|Este plato da mucho trabajo.
手元|てもと|a mano, al alcance|{辞書|じしょ}を {手元|てもと}に {置|お}く。|Tengo el diccionario a mano.
真理|しんり|verdad (universal)|{真理|しんり}を {求|もと}める {学者|がくしゃ}。|Un sabio que busca la verdad.
人体|じんたい|cuerpo humano|{人体|じんたい}の {図|ず}を {見|み}る。|Miro un dibujo del cuerpo humano.
きり||solo, desde|{二人|ふたり}きりで {話|はな}す。|Hablamos los dos solos.
送金|そうきん|envío de dinero|{家族|かぞく}に {送金|そうきん}する。|Mando dinero a mi familia.
地理|ちり|geografía|{日本|にほん}の {地理|ちり}に {詳|くわ}しい。|Conoce bien la geografía de Japón.
天国|てんごく|paraíso|{祖母|そぼ}は {天国|てんごく}に いる。|Mi abuela está en el cielo.
聞き手|ききて|oyente|{彼|かれ}は {聞き手|ききて}が うまい。|Sabe escuchar.
野外|やがい|al aire libre|{野外|やがい}で {音楽|おんがく}を {聞|き}く。|Escucho música al aire libre.
薬品|やくひん|producto químico, medicamento|{薬品|やくひん}の においが する。|Huele a medicamentos.
いちいち||uno por uno, a cada cosa|いちいち {文句|もんく}を {言|い}うな。|No te quejes por todo.
早める|はやめる|adelantar, acelerar|^参拝
別々|べつべつ|por separado|{二人|ふたり}は {別々|べつべつ}に {帰|かえ}った。|Se fueron cada uno por su lado.
分かれる|わかれる|dividirse, bifurcarse|{紅白|こうはく}に {分|わ}かれて {競|きそ}う。|Compiten divididos en rojos y blancos.
意地|いじ|obstinación, orgullo|{意地|いじ}を {張|は}って {謝|あやま}らない。|Se empeña en no pedir perdón.
英文|えいぶん|texto en inglés|{英文|えいぶん}を {声|こえ}に {出|だ}して {読|よ}む。|Leo el texto inglés en voz alta.
何ら|なんら|nada en absoluto|^食べ物
好ましい|このましい|deseable, agradable|^お好み焼き
合理|ごうり|racionalidad|{合理|ごうり}の {精神|せいしん}を {学|まな}ぶ。|Aprendo el espíritu racional.
水分|すいぶん|agua, humedad|^入浴
度合い|どあい|grado, medida|{危険|きけん}の {度合|どあ}いを {見|み}る。|Miro el grado de peligro.
肉体|にくたい|cuerpo, carne|{肉体|にくたい}が {疲|つか}れている。|Tengo el cuerpo cansado.
日光|にっこう|luz del sol|^栃木
理学|りがく|ciencias|^学部
出国|しゅっこく|salida del país|{犯人|はんにん}は もう {出国|しゅっこく}した。|El culpable ya salió del país.
堂々|どうどう|con aplomo, majestuoso|^卑屈
生き生き|いきいき|lleno de vida|{子|こ}どもの {目|め}が {生き生|いきい}きしている。|Los ojos del niño están llenos de vida.
屋外|おくがい|exterior, al aire libre|{屋外|おくがい}の プールで {泳|およ}ぐ。|Nado en la piscina exterior.
教え|おしえ|enseñanza|^入試
区分|くぶん|división, clasificación|{土地|とち}を {区分|くぶん}する。|Dividir el terreno.
思いやり|おもいやり|consideración con los demás|^思う
親しむ|したしむ|familiarizarse, aficionarse|^親しい
水中|すいちゅう|bajo el agua|{水中|すいちゅう}で {目|め}を {開|あ}ける。|Abro los ojos bajo el agua.
生地|きじ|tela, masa|パンの {生地|きじ}を こねる。|Amaso la masa del pan.
先着|せんちゃく|por orden de llegada|{先着|せんちゃく} {百|ひゃく}{名|めい}に プレゼント。|Regalo para los cien primeros.
大小|だいしょう|grandes y pequeños, tamaño|{大小|だいしょう}の {石|いし}を {並|なら}べる。|Coloco piedras grandes y pequeñas.
注|ちゅう|nota aclaratoria|{本|ほん}の {下|した}に {注|ちゅう}が ある。|Al pie de la página hay una nota.
動作|どうさ|movimiento, gesto|{動作|どうさ}が {遅|おそ}い。|Sus movimientos son lentos.
入手|にゅうしゅ|conseguir, obtener|{珍|めずら}しい {本|ほん}を {入手|にゅうしゅ}した。|Conseguí un libro raro.
年始|ねんし|principio de año|{年始|ねんし}の {挨拶|あいさつ}に {行|い}く。|Voy a felicitar el año.
行き|いき|ida, con destino a|^どうしても
生かす|いかす|aprovechar, sacar partido|^反省
仕上げ|しあげ|acabado, toque final|{絵|え}の {仕上|しあ}げを する。|Doy el toque final al cuadro.
手がかり|てがかり|pista|^洗う
何十|なんじゅう|decenas|{何十|なんじゅう}{年|ねん}も {前|まえ}の {話|はなし}。|Una historia de hace décadas.
楽|らく|cómodo, fácil|{新|あたら}しい {仕事|しごと}は {楽|らく}だ。|El trabajo nuevo es cómodo.
物事|ものごと|las cosas|{物事|ものごと}を よく {考|かんが}える。|Pienso bien las cosas.
便り|たより|noticias, carta|{友|とも}から {便|たよ}りが {届|とど}いた。|Llegaron noticias de un amigo.
前売り|まえうり|venta anticipada|{前売|まえう}りの {券|けん}を {買|か}う。|Compro la entrada anticipada.
ごく||extremadamente|ごく {普通|ふつう}の {家庭|かてい}だ。|Es una familia de lo más normal.
したがって||por consiguiente|したがって、{中止|ちゅうし}と します。|Por consiguiente, se cancela.
出世|しゅっせ|éxito profesional|{彼|かれ}は {出世|しゅっせ}が {早|はや}い。|Ha ascendido rápido.
真っ先|まっさき|lo primero, a la cabeza|{真っ先|まっさき}に {逃|に}げた。|Fue el primero en huir.
大金|たいきん|mucho dinero|{大金|たいきん}を {拾|ひろ}った。|Me encontré mucho dinero.
天体|てんたい|cuerpo celeste|{望遠鏡|ぼうえんきょう}で {天体|てんたい}を {見|み}る。|Observo los astros con el telescopio.
不気味|ぶきみ|inquietante, siniestro|{不気味|ぶきみ}な {音|おと}が する。|Se oye un ruido inquietante.
風船|ふうせん|globo|{赤|あか}い {風船|ふうせん}が {飛|と}ぶ。|Vuela un globo rojo.
まし||mejor que, preferible|{行|い}くより {寝|ね}た ほうが ましだ。|Prefiero dormir a ir.
何事|なにごと|qué cosa, todo|^肝心
火星|かせい|Marte|{火星|かせい}へ {行|い}く {計画|けいかく}。|Un plan para ir a Marte.
火薬|かやく|pólvora|{花火|はなび}は {火薬|かやく}で {作|つく}る。|Los fuegos artificiales se hacen con pólvora.
回す|まわす|girar, hacer pasar|^ダイヤル
外見|がいけん|apariencia|{人|ひと}は {外見|がいけん}では {分|わ}からない。|No se conoce a nadie por su apariencia.
起こる|おこる|ocurrir|^客席
おそらく||probablemente (formal)|おそらく {彼|かれ}は {来|こ}ない。|Probablemente no venga.
高地|こうち|tierras altas|{高地|こうち}では {作物|さくもつ}が {育|そだ}たない。|En las tierras altas no crecen los cultivos.
作物|さくもつ|cultivo, cosecha|^高地
正体|しょうたい|verdadera identidad|{男|おとこ}の {正体|しょうたい}が {分|わ}かった。|Se descubrió la verdadera identidad del hombre.
長所|ちょうしょ|virtud, punto fuerte|{長所|ちょうしょ}を のばす。|Potenciar los puntos fuertes.
年上|としうえ|mayor (en edad)|{夫|おっと}は {三|みっ}つ {年上|としうえ}だ。|Mi marido es tres años mayor.
年下|としした|menor (en edad)|{年下|としした}の {友|とも}だちが いる。|Tengo un amigo más joven.
物体|ぶったい|objeto, cuerpo|{空|そら}に {不思議|ふしぎ}な {物体|ぶったい}が {見|み}える。|Se ve un objeto extraño en el cielo.
分別|ふんべつ|sensatez, juicio|ごみの {分別|ふんべつ}を する。|Separo la basura.
明かり|あかり|luz, iluminación|{手探|てさぐ}りで {明|あ}かりを つける。|Enciendo la luz a tientas.
心地|ここち|sensación, humor|{風|かぜ}が {心地|ここち}よい。|El viento es agradable.
一人前|いちにんまえ|una ración, ser adulto competente|{寿司|すし}を {一人前|いちにんまえ} {頼|たの}む。|Pido una ración de sushi.
気質|きしつ|temperamento|{彼|かれ}は {芸術家|げいじゅつか}の {気質|きしつ}だ。|Tiene temperamento de artista.
ぐるり||alrededor, dando la vuelta|{池|いけ}を ぐるりと {回|まわ}る。|Doy la vuelta al estanque.
年中|ねんじゅう|todo el año|{祖父|そふ}は {年中|ねんじゅう} {元気|げんき}だ。|Mi abuelo está sano todo el año.
売り出す|うりだす|poner a la venta|{新|あたら}しい {商品|しょうひん}を {売り出|うりだ}す。|Se pone a la venta un producto nuevo.
万一|まんいち|por si acaso, en el peor caso|{万一|まんいち}の ときは {電話|でんわ}を。|Si pasara algo, llama.
ほぼ||casi, prácticamente|{作品|さくひん}は ほぼ {完成|かんせい}した。|La obra está casi terminada.
半月|はんつき|medio mes, quince días|{半月|はんつき}も {雨|あめ}が {続|つづ}く。|Llueve desde hace medio mes.
少なからず|すくなからず|no poco|^少ない
親しみ|したしみ|familiaridad, simpatía|^親しい
ふれあい||contacto humano|{動物|どうぶつ}との ふれあい。|El contacto con los animales.
下水|げすい|aguas residuales|{下水|げすい}の {工事|こうじ}を する。|Hacen obras en el alcantarillado.
言い回し|いいまわし|expresión, giro|{古|ふる}い {言い回|いいまわ}しだ。|Es una expresión antigua.
好む|このむ|gustar de, preferir|{祖母|そぼ}は {静|しず}かな {音楽|おんがく}を {好|この}む。|Mi abuela prefiere la música tranquila.
弱気|よわき|desánimo, falta de confianza|{試合|しあい}の {前|まえ}に {弱気|よわき}に なる。|Me desanimo antes del partido.
始め|はじめ|comienzo|^医師
人出|ひとで|afluencia de gente|{祭|まつ}りで {人出|ひとで}が {多|おお}い。|Hay mucha gente por la fiesta.
生理|せいり|fisiología, menstruación|{生理|せいり}で おなかが {痛|いた}い。|Me duele la barriga por la regla.
地質|ちしつ|geología, terreno|この {辺|へん}の {地質|ちしつ}は {弱|よわ}い。|El terreno de esta zona es blando.
昼夜|ちゅうや|día y noche|{昼夜|ちゅうや}の {温度|おんど}が {違|ちが}う。|La temperatura cambia del día a la noche.
年月|としつき|meses y años, tiempo|{長|なが}い {年月|としつき}が たった。|Pasaron muchos años.
元来|がんらい|originariamente|{彼|かれ}は {元来|がんらい} {体|からだ}が {弱|よわ}い。|Es de constitución débil.
上京|じょうきょう|irse a Tokio|{十八|じゅうはち}で {上京|じょうきょう}した。|Me fui a Tokio a los dieciocho.
生長|せいちょう|crecimiento (plantas)|{植物|しょくぶつ}の {生長|せいちょう}を {記録|きろく}する。|Anoto el crecimiento de la planta.
赤道|せきどう|ecuador|{赤道|せきどう}の {近|ちか}くは {暑|あつ}い。|Cerca del ecuador hace calor.
入金|にゅうきん|ingreso de dinero|{口座|こうざ}に {入金|にゅうきん}する。|Ingreso dinero en la cuenta.
不合理|ふごうり|irracional|{不合理|ふごうり}な {規則|きそく}が {多|おお}い。|Hay muchas normas irracionales.
金色|きんいろ|dorado|{金色|きんいろ}の {仏像|ぶつぞう}を {見|み}る。|Veo un buda dorado.
人目|ひとめ|miradas ajenas|{人目|ひとめ}を {気|き}に する。|Me importa lo que piensen los demás.
思い切り|おもいきり|con todas las fuerzas|{思い切|おもいき}り {泣|な}いた。|Lloré con todas mis fuerzas.
一見|いっけん|a primera vista|{一見|いっけん} {普通|ふつう}の {店|みせ}だ。|A primera vista es una tienda normal.
一目|ひとめ|un vistazo|{一目|ひとめ}で {分|わ}かった。|Lo supe de un vistazo.
使い道|つかいみち|uso, en qué gastarlo|お{金|かね}の {使い道|つかいみち}を {考|かんが}える。|Pienso en qué gastar el dinero.
出題|しゅつだい|poner preguntas de examen|{先生|せんせい}が {問題|もんだい}を {出題|しゅつだい}する。|El profesor pone las preguntas.
体長|たいちょう|longitud del cuerpo|{魚|さかな}の {体長|たいちょう}は {二|に} メートル。|El pez mide dos metros.
貸し|かし|préstamo, favor pendiente|^ペン
昼前|ひるまえ|antes de mediodía|{昼前|ひるまえ}に {着|つ}きます。|Llego antes de mediodía.
重心|じゅうしん|centro de gravedad|{体|からだ}の {重心|じゅうしん}を {下|さ}げる。|Bajo el centro de gravedad.
本年|ほんねん|este año (formal)|{本年|ほんねん}も お{世話|せわ}に なりました。|Gracias por todo este año.
問答|もんどう|preguntas y respuestas|{先生|せんせい}と {問答|もんどう}を する。|Intercambio preguntas y respuestas con el profesor.
大げさ|おおげさ|exagerado|^門
弱み|よわみ|punto débil|{弱|よわ}みに つけ{込|こ}む。|Se aprovecha de la debilidad.
強み|つよみ|punto fuerte|^風
間に合わせる|まにあわせる|tener a tiempo, apañarse|{明日|あした}までに {間に合|まにあ}わせる。|Lo tendré a tiempo para mañana.
一同|いちどう|todos los presentes|{職員|しょくいん} {一同|いちどう} お{待|ま}ちして います。|Todo el personal le espera.
会食|かいしょく|comida en grupo|{友人|ゆうじん}と {会食|かいしょく}する。|Como con unos amigos.
人名|じんめい|nombre de persona|{人名|じんめい}と {地名|ちめい}を {覚|おぼ}える。|Memorizo nombres de personas y lugares.
生み出す|うみだす|crear, producir|{新|あたら}しい {文化|ぶんか}を {生み出|うみだ}す。|Crear una cultura nueva.
生年月日|せいねんがっぴ|fecha de nacimiento|{生年月日|せいねんがっぴ}を {書|か}く。|Escribo la fecha de nacimiento.
本心|ほんしん|verdadera intención, corazón|{本心|ほんしん}を かくす。|Oculto lo que de verdad pienso.
がん||cáncer|{早|はや}く がんを {見|み}つける。|Detectar pronto el cáncer.
後回し|あとまわし|dejar para después|{宿題|しゅくだい}を {後回|あとまわ}しに する。|Dejo los deberes para después.
高低|こうてい|altibajos, altura|{土地|とち}の {高低|こうてい}を はかる。|Mido los desniveles del terreno.
今に|いまに|algún día, pronto|^今
晴天|せいてん|buen tiempo|{今日|きょう}は {晴天|せいてん}に めぐまれた。|Hoy hemos tenido buen tiempo.
長持ち|ながもち|durar mucho|この {電池|でんち}は {長持|ながも}ちする。|Esta pila dura mucho.
土手|どて|terraplén, dique|{川|かわ}の {土手|どて}を {歩|ある}く。|Camino por el terraplén del río.
特質|とくしつ|característica propia|{金属|きんぞく}の {特質|とくしつ}を {調|しら}べる。|Estudio las propiedades del metal.
日食|にっしょく|eclipse solar|{昼|ひる}に {日食|にっしょく}が {見|み}えた。|A mediodía se vio un eclipse solar.
名高い|なだかい|famoso|{名高|なだか}い {画家|がか}の {絵|え}。|Un cuadro de un pintor famoso.
名声|めいせい|fama, renombre|{世界的|せかいてき}な {名声|めいせい}を {得|え}る。|Lograr fama mundial.
万事|ばんじ|todo, todas las cosas|{万事|ばんじ} うまく いった。|Todo salió bien.
日にち|ひにち|fecha, días|^忘れる
悪人|あくにん|malvado|{彼|かれ}は {悪人|あくにん}では ない。|Él no es malvado.
何しろ|なにしろ|en todo caso, es que|^する
仕送り|しおくり|envío de dinero a la familia|{親|おや}から {仕送|しおく}りを もらう。|Mis padres me mandan dinero.
試し|ためし|prueba, intento|^実力
道理|どうり|razón, lógica|{怒|おこ}るのも {道理|どうり}だ。|Es lógico que se enfade.
読み書き|よみかき|leer y escribir|{読み書|よみか}きを {習|なら}う。|Aprendo a leer y escribir.
旅立つ|たびだつ|partir de viaje|{一人|ひとり}で {旅立|たびだ}つ。|Parto solo de viaje.
子牛|こうし|ternero|{牧場|ぼくじょう}で {子牛|こうし}が {生|う}まれた。|Nació un ternero en la granja.
外来語|がいらいご|extranjerismo|{外来語|がいらいご}は カタカナで {書|か}く。|Los extranjerismos se escriben en katakana.
月光|げっこう|luz de luna|{月光|げっこう}が {庭|にわ}を {照|て}らす。|La luz de la luna ilumina el jardín.
月日|つきひ|tiempo, días y meses|{月日|つきひ}が たつのは {早|はや}い。|El tiempo pasa deprisa.
弱まる|よわまる|debilitarse|{台風|たいふう}の {勢力|せいりょく}が {弱|よわ}まる。|La tormenta pierde fuerza.
下見|したみ|inspección previa|{旅行|りょこう}の {下見|したみ}を する。|Hago una inspección previa del viaje.
休校|きゅうこう|cierre de la escuela|{台風|たいふう}で {休校|きゅうこう}に なった。|Cerraron la escuela por el tifón.
五十音|ごじゅうおん|silabario japonés|{五十音|ごじゅうおん}を {覚|おぼ}える。|Aprendo el silabario.
試みる|こころみる|intentar|{新|あたら}しい {方法|ほうほう}を {試|こころ}みる。|Pruebo un método nuevo.
自首|じしゅ|entregarse a la policía|{犯人|はんにん}が {自首|じしゅ}した。|El culpable se entregó.
写生|しゃせい|dibujo del natural|{公園|こうえん}で {写生|しゃせい}する。|Dibujo del natural en el parque.
弱める|よわめる|debilitar|^弱い
肉食|にくしょく|carnívoro|ライオンは {肉食|にくしょく}だ。|El león es carnívoro.
病む|やむ|enfermar, padecer|{心|こころ}を {病|や}む {人|ひと}を {助|たす}ける。|Ayudar a quien sufre psicológicamente.
不意|ふい|imprevisto|{不意|ふい}の {客|きゃく}に おどろく。|Me sorprende una visita inesperada.
低音|ていおん|sonido grave|{低音|ていおん}と {高音|こうおん}が {美|うつく}しい。|Son bonitos los graves y los agudos.
高音|こうおん|sonido agudo|^低音
早春|そうしゅん|principio de primavera|{早春|そうしゅん}の {花|はな}が {咲|さ}く。|Se abren las flores de principios de primavera.
悪意|あくい|mala intención|{彼|かれ}に {悪意|あくい}は ない。|No tiene mala intención.
外気|がいき|aire exterior|{外気|がいき}が {冷|つめ}たい。|El aire de fuera está frío.
気体|きたい|gas|{酸素|さんそ}は {気体|きたい}だ。|El oxígeno es un gas.
起立|きりつ|ponerse en pie|{全員|ぜんいん}、{起立|きりつ}！|¡Todos en pie!
人だかり|ひとだかり|corro de gente|^人
青ざめる|あおざめる|palidecer|^空
着色|ちゃくしょく|coloración|{菓子|かし}に {着色|ちゃくしょく}する。|Se colorean los dulces.
不都合|ふつごう|inconveniente|{特|とく}に {不都合|ふつごう}は ない。|No hay ningún inconveniente.
売り手|うりて|vendedor|{売り手|うりて}と {買い手|かいて}。|Vendedor y comprador.
持ち物|もちもの|pertenencias|{持ち物|もちもの}を {確|たし}かめる。|Compruebo mis cosas.
口語|こうご|lengua coloquial|{口語|こうご}と {文語|ぶんご}の {違|ちが}い。|La diferencia entre lengua coloquial y literaria.
好都合|こうつごう|conveniente, oportuno|その {日|ひ}は {好都合|こうつごう}だ。|Ese día me viene bien.
弱音|よわね|queja, quejarse|{弱音|よわね}を はくな。|No te quejes.
手分け|てわけ|repartirse el trabajo|{仕事|しごと}を {手分|てわ}けする。|Nos repartimos el trabajo.
送別|そうべつ|despedida|{友|とも}だちの {送別|そうべつ}の {会|かい}。|La reunión de despedida de un amigo.
年長|ねんちょう|de más edad|{彼|かれ}は {私|わたし}より {年長|ねんちょう}だ。|Él es mayor que yo.
不注意|ふちゅうい|descuido|{不注意|ふちゅうい}で {事故|じこ}が {起|お}きた。|El accidente fue por descuido.
物足りない|ものたりない|que sabe a poco|この {味|あじ}は {物足|ものた}りない。|A este sabor le falta algo.
立ち話|たちばなし|charla de pie|{道|みち}で {立ち話|たちばなし}を する。|Charlo de pie en la calle.
日に日に|ひにひに|día a día|{日に日|ひにひ}に {暖|あたた}かく なる。|Cada día hace más calor.
気がかり|きがかり|preocupación|^衛生
大まか|おおまか|general, a grandes rasgos|^門
前もって|まえもって|de antemano|^ホテル
気まぐれ|きまぐれ|caprichoso|^衛生
長らく|ながらく|largo tiempo|^道
駅長|えきちょう|jefe de estación|{駅長|えきちょう}が {客|きゃく}を {迎|むか}える。|El jefe de estación recibe a los viajeros.
生まれつき|うまれつき|de nacimiento|^娘
目上|めうえ|superior, mayor en rango|{目上|めうえ}の {人|ひと}に あいさつする。|Saludo a los superiores.
行き来|ゆきき|ir y venir|{車|くるま}の {行き来|ゆきき}が {多|おお}い。|Hay mucho tráfico de coches.
見分け|みわけ|distinguir, diferenciar|{双子|ふたご}は {見分|みわ}けが つかない。|A los gemelos no se los distingue.
見せびらかす|みせびらかす|presumir de, lucir|^富士山
気前|きまえ|generosidad|おじは {気前|きまえ}が いい。|Mi tío es generoso.
生ぬるい|なまぬるい|tibio, demasiado blando|{生|なま}ぬるい ビールは まずい。|La cerveza tibia está mala.
水入らず|みずいらず|en la intimidad familiar|{家族|かぞく} {水入|みずい}らずで {過|す}ごす。|Pasamos el tiempo en la intimidad familiar.
月食|げっしょく|eclipse lunar|{昨夜|さくや}、{月食|げっしょく}を {見|み}た。|Anoche vi un eclipse lunar.
何分|なにぶん|al fin y al cabo|{何分|なにぶん} {初|はじ}めてなので {不安|ふあん}だ。|Al fin y al cabo es la primera vez y estoy inquieto.
分母|ぶんぼ|denominador|{分数|ぶんすう}の {分母|ぶんぼ}を そろえる。|Igualo los denominadores.
出来上がる|できあがる|quedar terminado|^出来上がり
見下ろす|みおろす|mirar desde arriba|{塔|とう}から {町|まち}を {見下|みお}ろす。|Miro la ciudad desde la torre.
見下す|みくだす|despreciar|{人|ひと}を {見下|みくだ}しては いけない。|No hay que despreciar a nadie.
口出し|くちだし|entrometerse|{人|ひと}の {話|はなし}に {口出|くちだ}しするな。|No te metas en conversaciones ajenas.
名月|めいげつ|luna de otoño|{秋|あき}の {名月|めいげつ}を {楽|たの}しむ。|Disfruto de la luna de otoño.
目つき|めつき|mirada|^目
後書き|あとがき|epílogo|{本|ほん}の {後書|あとが}きを {読|よ}む。|Leo el epílogo del libro.
生やす|はやす|dejar crecer|^植物
土足|どそく|con los zapatos puestos|{土足|どそく}で {入|はい}るな。|No entres con zapatos.
ひび||grieta fina|{茶|ちゃ}わんに ひびが {入|はい}った。|El cuenco se ha agrietado.
安っぽい|やすっぽい|que parece barato|^店
一気に|いっきに|de una vez|{水|みず}を {一気|いっき}に {飲|の}む。|Me bebo el agua de un trago.
一足|いっそく|un par (de zapatos)|{靴下|くつした}を {一足|いっそく} {買|か}う。|Compro un par de calcetines.
いったん||una vez, por ahora|いったん {家|いえ}へ {帰|かえ}る。|De momento vuelvo a casa.
よる||depender de, deberse a|{天気|てんき}に よる。|Depende del tiempo.
何気なく|なにげなく|sin intención especial|{何気|なにげ}なく {外|そと}を {見|み}た。|Miré fuera sin intención especial.
何かと|なにかと|de una u otra forma|^する
会|かい|reunión, asociación|^送別
間|ま|intervalo, pausa|^いつの間にか
気まま|きまま|a su aire|^衛生
すくう||recoger con cuchara|{手|て}で {水|みず}を すくう。|Cojo agua con las manos.
見出す|みいだす|descubrir, hallar|{新|あたら}しい {意味|いみ}を {見出|みいだ}す。|Encuentro un nuevo significado.
口ごもる|くちごもる|balbucear|^口
時には|ときには|a veces|^別れ
小人|こびと|enano, duende|{森|もり}の {小人|こびと}の {話|はなし}。|Un cuento de enanitos del bosque.
少しも|すこしも|ni lo más mínimo|^頂上
生きがい|いきがい|razón de vivir|^反省
たいそう||muy (anticuado)|たいそう {立派|りっぱ}な {家|いえ}だ。|Es una casa muy señorial.
たち||sufijo de plural|{子|こ}どもたちが {遊|あそ}ぶ。|Los niños juegan.
分|ぶん|parte, porción|^立て替える
母国語|ぼこくご|lengua materna|{母国語|ぼこくご}で {話|はな}す。|Hablo en mi lengua materna.
あくる日|あくるひ|al día siguiente|あくる{日|ひ}、{雪|ゆき}が {積|つ}もった。|Al día siguiente había cuajado la nieve.
めいめい||cada cual, individualmente|めいめいが {弁当|べんとう}を {持|も}つ。|Cada cual lleva su almuerzo.
なまり||acento regional|{祖父|そふ}の {話|はなし}には なまりが ある。|Mi abuelo tiene acento al hablar.
口々に|くちぐちに|todos a una, cada uno|{客|きゃく}が {口々|くちぐち}に ほめた。|Los clientes lo elogiaron a coro.
よう||como, manera|^まるで
うたう||proclamar|{平和|へいわ}を うたう {憲法|けんぽう}。|Una constitución que proclama la paz.
せい||culpa, por culpa de|{雨|あめ}の せいで {遅|おく}れた。|Me retrasé por culpa de la lluvia.
耳より|みみより|que vale la pena oír|^耳
一行|いっこう|comitiva, grupo|{社長|しゃちょう}の {一行|いっこう}が {着|つ}いた。|Llegó la comitiva del presidente.
いや||no, bueno|いや、{違|ちが}います。|No, no es así.
@* 4
原因究明|げんいんきゅうめい|investigación de la causa|{原因究明|げんいんきゅうめい}を {急|いそ}ぐ。|Se apresuran a esclarecer la causa.
覚める|さめる|despertarse, volver en sí|{夜中|よなか}に {目|め}が {覚|さ}める。|Me despierto en plena noche.
渋い|しぶい|áspero, sobrio|この お{茶|ちゃ}は {渋|しぶ}い。|Este té es áspero.
寝巻き|ねまき|pijama, ropa de dormir|{寝巻|ねま}きに {着替|きが}える。|Me pongo el pijama.
嫌がる|いやがる|mostrar rechazo|{猫|ねこ}が {風呂|ふろ}を {嫌|いや}がる。|El gato rechaza el baño.
覚ます|さます|despertar (a uno), espabilar|{大|おお}きな {音|おと}で {目|め}を {覚|さ}ます。|Me despierto por un ruido fuerte.
憧れ|あこがれ|admiración, sueño|^憧れる
投げる|なげる|lanzar|ボールを {遠|とお}くへ {投|な}げる。|Lanzo la pelota lejos.
威張る|いばる|darse importancia|{人|ひと}に {威張|いば}るな。|No te des aires.
唐辛子|とうがらし|guindilla|{唐辛子|とうがらし}を {入|い}れた {餃子|ギョーザ}。|Empanadillas con guindilla.
餃子|ギョーザ|empanadilla china, gyōza|^唐辛子
初夢|はつゆめ|primer sueño del año|{初夢|はつゆめ}に {富士山|ふじさん}が {出|で}た。|En el primer sueño del año salió el monte Fuji.
便箋|びんせん|papel de carta|{便箋|びんせん}に {手紙|てがみ}を {書|か}く。|Escribo la carta en papel de cartas.
騒がしい|さわがしい|ruidoso|^騒ぐ
塩辛い|しおからい|salado|^海水
その他|そのほか|otros, lo demás|その{他|ほか}の {質問|しつもん}は ありますか。|¿Alguna otra pregunta?
嘘つき|うそつき|mentiroso|^軽蔑
煙い|けむい|lleno de humo|{部屋|へや}が {煙|けむ}い。|La habitación está llena de humo.
何遍|なんべん|cuántas veces (coloquial)|{何遍|なんべん} {言|い}っても {分|わ}からない。|Por más veces que lo digo, no lo entiende.
可愛がる|かわいがる|mimar, querer mucho|{祖母|そぼ}は {猫|ねこ}を {可愛|かわい}がる。|Mi abuela mima al gato.
可愛らしい|かわいらしい|encantador, mono|{可愛|かわい}らしい {人形|にんぎょう}だ。|Es una muñeca encantadora.
暇つぶし|ひまつぶし|pasatiempo|^暇
滑走路|かっそうろ|pista de aterrizaje|{飛行機|ひこうき}が {滑走路|かっそうろ}に {入|はい}る。|El avión entra en la pista.
叶う|かなう|cumplirse (un sueño)|^願い
叶える|かなえる|hacer realidad|^願い
換気扇|かんきせん|extractor de aire|{換気扇|かんきせん}を {回|まわ}す。|Enciendo el extractor.
掲示板|けいじばん|tablón de anuncios|{掲示板|けいじばん}に {紙|かみ}を はる。|Pego un papel en el tablón.
元旦|がんたん|mañana de Año Nuevo|{元旦|がんたん}に {神社|じんじゃ}へ {行|い}く。|El 1 de enero voy al santuario.
ご無沙汰|ごぶさた|largo tiempo sin contacto|ご{無沙汰|ぶさた}しています。|Cuánto tiempo sin saber de usted.
錆びる|さびる|oxidarse|{自転車|じてんしゃ}が {錆|さ}びる。|La bicicleta se oxida.
煮える|にえる|cocerse, estar cocido|^鍋
縮める|ちぢめる|acortar, encoger|ズボンの {丈|たけ}を {縮|ちぢ}める。|Acorto el pantalón.
消防車|しょうぼうしゃ|coche de bomberos|{消防署|しょうぼうしょ}から {消防車|しょうぼうしゃ}が {出|で}る。|Sale el camión del parque de bomberos.
消防署|しょうぼうしょ|parque de bomberos|^消防車
焼き芋|やきいも|boniato asado|{冬|ふゆ}は {焼き芋|やきいも}が うまい。|En invierno el boniato asado está rico.
焼ける|やける|quemarse, asarse|{餅|もち}が {焼|や}けて {膨|ふく}れる。|El mochi se hincha al asarse.
常用漢字|じょうようかんじ|kanji de uso común|{常用漢字|じょうようかんじ}を {全部|ぜんぶ} {覚|おぼ}える。|Aprendo todos los kanji de uso común.
瀬戸物|せともの|loza, porcelana|{瀬戸物|せともの}の {皿|さら}を {割|わ}った。|Rompí un plato de loza.
清書|せいしょ|pasar a limpio|{作文|さくぶん}を {清書|せいしょ}する。|Paso a limpio la redacción.
尖る|とがる|ser puntiagudo|{鉛筆|えんぴつ}の {先|さき}が {尖|とが}っている。|La punta del lápiz está afilada.
栓抜き|せんぬき|abrebotellas|{栓抜|せんぬ}きで びんを {開|あ}ける。|Abro la botella con el abrebotellas.
送り仮名|おくりがな|kana final de un kanji|{送り仮名|おくりがな}を まちがえた。|Me equivoqué en el okurigana.
揃う|そろう|reunirse todos, estar completo|{全員|ぜんいん}が {揃|そろ}った。|Ya están todos.
揃える|そろえる|juntar, igualar|{靴|くつ}を {揃|そろ}えて {置|お}く。|Coloco los zapatos juntos.
潰れる|つぶれる|aplastarse, quebrar|^潰す
吊るす|つるす|colgar, suspender|^飾り
内緒|ないしょ|secreto|これは {内緒|ないしょ}の {話|はなし}だ。|Esto es un secreto.
濡らす|ぬらす|mojar|^濡れる
猫舌|ねこじた|que no aguanta lo muy caliente|{私|わたし}は {猫舌|ねこじた}だ。|No aguanto la comida muy caliente.
覗く|のぞく|asomarse, espiar|^怪しい
這う|はう|gatear, arrastrarse|{赤|あか}ちゃんが {床|ゆか}を {這|は}う。|El bebé gatea por el suelo.
布巾|ふきん|paño de cocina|{布巾|ふきん}で {皿|さら}を ふく。|Seco los platos con el paño.
敷く|しく|extender (futón)|^ござ
風呂屋|ふろや|casa de baños|{風呂屋|ふろや}の {煙突|えんとつ}が {見|み}える。|Se ve la chimenea de la casa de baños.
風呂敷|ふろしき|paño para envolver|{箱|はこ}を {風呂敷|ふろしき}で {包|つつ}む。|Envuelvo la caja con un pañuelo furoshiki.
味噌汁|みそしる|sopa de miso|^わかめ
免許証|めんきょしょう|permiso de conducir|{車|くるま}の {免許証|めんきょしょう}を {見|み}せる。|Enseño el carné de conducir.
儲ける|もうける|ganar dinero|^儲かる
溜める|ためる|acumular, ahorrar|{毎月|まいつき} お{金|かね}を {溜|た}める。|Ahorro cada mes.
漏る|もる|gotear, filtrarse|{屋根|やね}から {雨|あめ}が {漏|も}る。|Gotea lluvia del tejado.
老ける|ふける|envejecer (de aspecto)|{父|ちち}は {急|きゅう}に {老|ふ}けた。|Mi padre ha envejecido de golpe.
洒落る|しゃれる|ser elegante|{洒落|しゃれ}た {店|みせ}で {食事|しょくじ}する。|Como en un local elegante.
舐める|なめる|lamer|{犬|いぬ}が {手|て}を {舐|な}める。|El perro me lame la mano.
茹でる|ゆでる|hervir|^麺
頷く|うなずく|asentir con la cabeza|{彼|かれ}は {黙|だま}って {頷|うなず}いた。|Asintió en silencio.
上唇|うわくちびる|labio superior|{上唇|うわくちびる}と {下唇|したくちびる}が {切|き}れた。|Se me cortaron los labios.
下唇|したくちびる|labio inferior|^上唇
剃る|そる|afeitar|{毎朝|まいあさ} ひげを {剃|そ}る。|Me afeito cada mañana.
宛先|あてさき|destinatario, dirección|{封筒|ふうとう}に {宛先|あてさき}を {書|か}く。|Escribo el destinatario en el sobre.
陰|かげ|sombra, detrás|{陰|かげ}で {悪口|わるぐち}を {言|い}う。|Habla mal a escondidas.
ご馳走|ごちそう|banquete, invitar a comer|ご{馳走|ちそう}を いただく。|Disfruto de un banquete.
絨毯|じゅうたん|alfombra (gruesa)|{赤|あか}い {絨毯|じゅうたん}を {歩|ある}く。|Camino por la alfombra roja.
匂う|におう|oler|{香水|こうすい}の {強|つよ}い {匂|にお}いは {不快|ふかい}だ。|El olor fuerte a perfume es desagradable.
塞ぐ|ふさぐ|tapar, obstruir|{穴|あな}を {石|いし}で {塞|ふさ}ぐ。|Tapo el agujero con una piedra.
吠える|ほえる|ladrar|^猛獣
漏れる|もれる|filtrarse, escaparse|{秘密|ひみつ}が {漏|も}れた。|Se filtró el secreto.
蕎麦屋|そばや|restaurante de soba|{蕎麦屋|そばや}で {昼|ひる}を {食|た}べる。|Almuerzo en el restaurante de soba.
口喧嘩|くちげんか|discusión, bronca|{夫婦|ふうふ}で {口喧嘩|くちげんか}を する。|Los esposos discuten.
診療所|しんりょうじょ|consultorio médico|{村|むら}の {診療所|しんりょうじょ}へ {行|い}く。|Voy al consultorio del pueblo.
是非とも|ぜひとも|por favor, como sea|{是非|ぜひ}とも おいで ください。|No deje de venir, por favor.
挽肉|ひきにく|carne picada|{挽肉|ひきにく}で ハンバーグを {作|つく}る。|Hago hamburguesas con carne picada.
申し訳ありません|もうしわけありません|lo siento muchísimo|{遅|おそ}く なって {申し訳|もうしわけ}ありません。|Siento muchísimo el retraso.
びしょ濡れ|びしょぬれ|empapado del todo|{雨|あめ}で びしょ{濡|ぬ}れに なった。|La lluvia me dejó empapado.
金槌|かなづち|martillo; que no sabe nadar|{金槌|かなづち}で {釘|くぎ}を {打|う}つ。|Clavo con el martillo.
載る|のる|aparecer publicado|{新聞|しんぶん}に {実名|じつめい}が {載|の}る。|Sale el nombre real en el periódico.
援助|えんじょ|ayuda, asistencia|{国|くに}は {被害者|ひがいしゃ}を {援助|えんじょ}する {義務|ぎむ}が ある。|El Estado tiene la obligación de ayudar a los afectados.
過去|かこ|pasado|^基本
基本|きほん|base, lo fundamental|{過去|かこ}の {失敗|しっぱい}から {学|まな}ぶのが {基本|きほん}だ。|Lo básico es aprender de los errores del pasado.
期間|きかん|periodo, plazo|{契約|けいやく}の {期間|きかん}を {延長|えんちょう}する。|Se prorroga la duración del contrato.
期待|きたい|expectativa|{結果|けっか}は {期待|きたい}{以上|いじょう}だった。|El resultado superó las expectativas.
規模|きぼ|escala, dimensión|{会社|かいしゃ}は {規模|きぼ}を {拡張|かくちょう}した。|La empresa amplió su tamaño.
強化|きょうか|refuerzo|{筋|すじ}の {力|ちから}を {強化|きょうか}する。|Fortalezco los músculos.
筋|すじ|músculo, argumento, lógica|^強化
金融|きんゆう|finanzas|{金融|きんゆう}の {専門家|せんもんか}に {相談|そうだん}する。|Consulto a un experto en finanzas.
決定|けってい|decisión|^日程
原則|げんそく|principio, regla general|{原則|げんそく}として {変更|へんこう}は できない。|Por norma no se puede cambiar.
候補|こうほ|candidato|{彼|かれ}は {市長|しちょう}の {候補|こうほ}だ。|Él es candidato a alcalde.
姿勢|しせい|postura, actitud|{正|ただ}しい {姿勢|しせい}で {座|すわ}る。|Me siento con la postura correcta.
指導|しどう|orientación, dirección|{先生|せんせい}の {指導|しどう}で {実習|じっしゅう}を {行|おこな}う。|Hacemos las prácticas bajo la dirección del profesor.
施設|しせつ|instalación, centro|^複合
事務|じむ|trabajo de oficina|{事務所|じむしょ}で {事務|じむ}の {仕事|しごと}を する。|Hago trabajo administrativo en la oficina.
事務所|じむしょ|oficina, despacho|^事務
実施|じっし|puesta en práctica|{調査|ちょうさ}は {来月|らいげつ} {実施|じっし}される。|La encuesta se realizará el mes que viene.
従来|じゅうらい|hasta ahora, convencional|{従来|じゅうらい}の {装置|そうち}より {性質|せいしつ}が いい。|Tiene mejores propiedades que los aparatos convencionales.
重要|じゅうよう|importante, esencial|^推進
状態|じょうたい|estado, condición|{体|からだ}の {状態|じょうたい}を {調節|ちょうせつ}する。|Regulo el estado de mi cuerpo.
推進|すいしん|impulso, promoción|{重要|じゅうよう}な {計画|けいかく}を {積極的|せっきょくてき}に {推進|すいしん}する。|Impulsan activamente un plan importante.
積極的|せっきょくてき|activo, con iniciativa|^推進
調べ|しらべ|investigación, averiguación|^火災
調整|ちょうせい|ajuste, coordinación|{予定|よてい}を {調整|ちょうせい}する。|Ajusto el programa.
程度|ていど|grado, nivel|ある {程度|ていど} {内容|ないよう}が {分|わ}かった。|Entendí el contenido hasta cierto punto.
内容|ないよう|contenido|^程度
部門|ぶもん|sección, departamento|{新|あたら}しい {部門|ぶもん}の {課長|かちょう}に なる。|Paso a ser jefe de sección de un nuevo departamento.
民主|みんしゅ|democrático (en compuestos)|{民主|みんしゅ} {主義|しゅぎ}の {国|くに}に {住|す}む。|Vivo en un país democrático.
優勝|ゆうしょう|campeonato, victoria final|^万歳
全国|ぜんこく|todo el país|{犯罪|はんざい}は {全国|ぜんこく}で {減少|げんしょう}した。|La delincuencia bajó en todo el país.
基準|きじゅん|criterio, norma|{安全|あんぜん}の {基準|きじゅん}を {定|さだ}める。|Se fijan los criterios de seguridad.
共同|きょうどう|conjunto, en común|{友人|ゆうじん}と {共同|きょうどう}で {店|みせ}を {経営|けいえい}する。|Llevo una tienda a medias con un amigo.
事態|じたい|situación, estado de cosas|{緊急|きんきゅう}の {事態|じたい}が {起|お}きた。|Se produjo una situación de emergencia.
戦後|せんご|posguerra|{戦後|せんご}、{生活|せいかつ}が {安定|あんてい}した。|Después de la guerra la vida se estabilizó.
安定|あんてい|estabilidad|^戦後
延長|えんちょう|prórroga, prolongación|^期間
課長|かちょう|jefe de sección|^部門
開催|かいさい|celebración (de un acto)|ここで {国際|こくさい} {競技|きょうぎ}の {大会|たいかい}を {開催|かいさい}する。|Aquí se celebra una competición internacional.
開放|かいほう|apertura, abrir al público|{校庭|こうてい}を {市民|しみん}に {開放|かいほう}する。|Abren el patio a los ciudadanos.
核|かく|núcleo, nuclear|^共通
競技|きょうぎ|competición deportiva|^開催
共通|きょうつう|común, compartido|{核|かく}の {問題|もんだい}は {世界|せかい} {共通|きょうつう}だ。|El problema nuclear es común a todo el mundo.
緊急|きんきゅう|urgencia, emergencia|^事態
結論|けつろん|conclusión|{長|なが}い {討論|とうろん}の {後|あと}、{結論|けつろん}が {出|で}た。|Tras un largo debate se llegó a una conclusión.
公共|こうきょう|público, de todos|{公共|こうきょう}の {場所|ばしょ}で {喫煙|きつえん}しない。|No se fuma en lugares públicos.
公式|こうしき|oficial, fórmula|これは {公式|こうしき}の {記録|きろく}だ。|Este es el récord oficial.
工業|こうぎょう|industria|{工業|こうぎょう}が {盛|さか}んな {地域|ちいき}だ。|Es una zona de industria floreciente.
航空|こうくう|aviación|{航空|こうくう}の {会社|かいしゃ}で {働|はたら}く。|Trabajo en una compañía aérea.
国際的|こくさいてき|internacional|^関連
国籍|こくせき|nacionalidad|{日本|にほん}の {国籍|こくせき}を {取得|しゅとく}した。|Obtuvo la nacionalidad japonesa.
混乱|こんらん|confusión, caos|{駅|えき}は {一時|いちじ} {混乱|こんらん}した。|La estación fue un caos por un rato.
作戦|さくせん|estrategia, operación|{新|あたら}しい {作戦|さくせん}を {考|かんが}える。|Pienso una nueva estrategia.
使用|しよう|uso|この {部屋|へや}は {使用|しよう} {禁止|きんし}だ。|Está prohibido usar esta sala.
自治|じち|autogobierno|{町|まち}の {自治|じち}に {参加|さんか}する。|Participo en el autogobierno del pueblo.
実際|じっさい|en la práctica, realmente|{実際|じっさい}に {見|み}て {驚|おどろ}いた。|Me sorprendió al verlo en realidad.
主義|しゅぎ|principio, -ismo|{私|わたし}は {無理|むり}を しない {主義|しゅぎ}だ。|Tengo por principio no forzarme.
主要|しゅよう|principal|{国|くに}の {主要|しゅよう}な {産業|さんぎょう}。|La principal industria del país.
取材|しゅざい|cobertura periodística, documentarse|{記者|きしゃ}が {事件|じけん}を {取材|しゅざい}する。|El periodista investiga el caso.
収入|しゅうにゅう|ingresos|^消費
就任|しゅうにん|toma de posesión|{大臣|だいじん}に {就任|しゅうにん}した。|Tomó posesión como ministro.
修正|しゅうせい|corrección, modificación|{原稿|げんこう}を {修正|しゅうせい}する。|Corrijo el manuscrito.
消費|しょうひ|consumo|{収入|しゅうにゅう}が {減|へ}って {消費|しょうひ}も {減|へ}る。|Bajan los ingresos y baja el consumo.
障害|しょうがい|obstáculo, discapacidad|{目|め}に {障害|しょうがい}が ある。|Tiene una discapacidad visual.
正式|せいしき|formal, oficial|^名称
正常|せいじょう|normal|{機械|きかい}は {正常|せいじょう}に {動|うご}いている。|La máquina funciona con normalidad.
設置|せっち|instalación, colocación|{窓口|まどぐち}を {二|ふた}つ {設置|せっち}する。|Se instalan dos ventanillas.
専門|せんもん|especialidad|^用語
前提|ぜんてい|premisa|{信用|しんよう}が {取引|とりひき}の {前提|ぜんてい}だ。|La confianza es la premisa de los negocios.
狙い|ねらい|objetivo, intención|^弓
早期|そうき|fase temprana|{病気|びょうき}の {早期|そうき} {発見|はっけん}。|La detección temprana de la enfermedad.
装置|そうち|aparato, dispositivo|^従来
存在|そんざい|existencia|{神|かみ}は {存在|そんざい}するだろうか。|¿Existirá Dios?
担当|たんとう|encargado, a cargo de|この クラスの {担当|たんとう}は {私|わたし}です。|El encargado de esta clase soy yo.
長期|ちょうき|largo plazo|{長期|ちょうき}の {休|やす}みを {取|と}る。|Me tomo unas largas vacaciones.
直後|ちょくご|justo después|{地震|じしん}の {直後|ちょくご}に {停電|ていでん}した。|Justo después del terremoto se fue la luz.
直前|ちょくぜん|justo antes|{試験|しけん}の {直前|ちょくぜん}まで {勉強|べんきょう}する。|Estudio hasta justo antes del examen.
通常|つうじょう|habitualmente, ordinario|{通常|つうじょう}は {九時|くじ}に {開|ひら}く。|Normalmente abre a las nueve.
導入|どうにゅう|introducción, implantación|^先端
独自|どくじ|propio, original|{独自|どくじ}の {方法|ほうほう}で {測定|そくてい}する。|Lo mide con un método propio.
独立|どくりつ|independencia|{国|くに}が {独立|どくりつ}した。|El país se independizó.
日程|にってい|programa, calendario|{会議|かいぎ}で {日程|にってい}を {決定|けってい}した。|En la reunión se decidió el calendario.
秘書|ひしょ|secretario|{社長|しゃちょう}の {秘書|ひしょ}に なった。|Me hice secretario del presidente.
費用|ひよう|gastos, coste|^負担
非常|ひじょう|emergencia, extremo|^非常に
負担|ふたん|carga, coste|{費用|ひよう}は {会社|かいしゃ}が {負担|ふたん}する。|Los gastos corren a cargo de la empresa.
武器|ぶき|arma|{武器|ぶき}を {捨|す}てて {出|で}てこい。|¡Tira el arma y sal!
弁護士|べんごし|abogado|{弁護士|べんごし}に {相続|そうぞく}の {相談|そうだん}を する。|Consulto con un abogado sobre la herencia.
保険|ほけん|seguro|{保険|ほけん}に {加入|かにゅう}する。|Contrato un seguro.
防止|ぼうし|prevención|{事故|じこ}を {防止|ぼうし}する {処置|しょち}を とる。|Se toman medidas para prevenir accidentes.
輸送|ゆそう|transporte (de mercancías)|{荷物|にもつ}を {船|ふね}で {輸送|ゆそう}する。|Se transporta la carga en barco.
要請|ようせい|petición formal|{県|けん}が {国|くに}に {援助|えんじょ}を {要請|ようせい}した。|La prefectura solicitó ayuda al Estado.
利用|りよう|utilización, aprovechamiento|{駅|えき}を {利用|りよう}する {客|きゃく}が {多|おお}い。|Muchos viajeros utilizan la estación.
臨時|りんじ|provisional, extraordinario|^休業
編集|へんしゅう|edición|{雑誌|ざっし}の {編集|へんしゅう}を している。|Trabajo en la redacción de una revista.
我々|われわれ|nosotros (formal)|{我々|われわれ}は {平和|へいわ}を {望|のぞ}む。|Nosotros deseamos la paz.
圧力|あつりょく|presión|{水|みず}の {圧力|あつりょく}を {測|はか}る。|Mido la presión del agua.
為替|かわせ|cambio de divisas|{今日|きょう}の {為替|かわせ}は {一|いち} ドル {百円|ひゃくえん}だ。|El cambio de hoy es de cien yenes por dólar.
一層|いっそう|todavía más|{一層|いっそう}の {努力|どりょく}が {必要|ひつよう}だ。|Hace falta aún más esfuerzo.
一定|いってい|fijo, determinado|{一定|いってい}の {速|はや}さで {歩|ある}く。|Camino a velocidad constante.
応援|おうえん|animar, apoyo|{母校|ぼこう}の {選手|せんしゅ}を {応援|おうえん}する。|Animo a los jugadores de mi antigua escuela.
応募|おうぼ|solicitud, presentarse a|^求人
価値|かち|valor|この {絵|え}は {価値|かち}が ある。|Este cuadro tiene valor.
過程|かてい|proceso|{製作|せいさく}の {過程|かてい}を {見学|けんがく}する。|Visito el proceso de fabricación.
額|がく|importe, marco|{損失|そんしつ}の {額|がく}は {大|おお}きい。|El importe de las pérdidas es grande.
株|かぶ|acción (bolsa)|{株|かぶ}の {値|ね}が {下|さ}がった。|Bajó el precio de las acciones.
感覚|かんかく|sentido, sensación|{寒|さむ}さで {指|ゆび}の {感覚|かんかく}が ない。|Del frío no me siento los dedos.
感染|かんせん|contagio|{病気|びょうき}に {感染|かんせん}した。|Se contagió de la enfermedad.
義務|ぎむ|obligación, deber|^援助
勤務|きんむ|servicio, trabajo (en una empresa)|{彼|かれ}は {夜|よる} {勤務|きんむ}している。|Él trabaja de noche.
金額|きんがく|importe, suma|^合計
継続|けいぞく|continuación|{練習|れんしゅう}を {継続|けいぞく}する。|Sigo con los ejercicios.
警戒|けいかい|vigilancia, precaución|{警官|けいかん}が {入口|いりぐち}を {警戒|けいかい}する。|La policía vigila la entrada.
構成|こうせい|composición, estructura|{文|ぶん}の {構成|こうせい}を {考|かんが}える。|Pienso la estructura del texto.
講師|こうし|conferenciante, profesor contratado|{大学|だいがく}の {講師|こうし}を {務|つと}める。|Trabajo de profesor asociado en la universidad.
合計|ごうけい|total, suma|{合計|ごうけい}の {金額|きんがく}を {書|か}く。|Escribo el importe total.
従業員|じゅうぎょういん|empleado, trabajador|{従業員|じゅうぎょういん}を {二人|ふたり} {雇|やと}う。|Contrato a dos empleados.
勝負|しょうぶ|partida, duelo|{勝負|しょうぶ}は {引き分|ひきわ}けだった。|El partido quedó en empate.
信用|しんよう|crédito, confianza|^前提
申請|しんせい|solicitud (oficial)|{年金|ねんきん}を {申請|しんせい}する。|Solicito la pensión.
神|かみ|dios|^存在
正義|せいぎ|justicia|{正義|せいぎ}の ために {戦|たたか}う。|Luchar por la justicia.
設計|せっけい|diseño, planos|{家|いえ}を {設計|せっけい}する。|Diseño una casa.
設立|せつりつ|fundación, creación|{会社|かいしゃ}を {設立|せつりつ}する。|Fundo una empresa.
全力|ぜんりょく|todas las fuerzas|{全力|ぜんりょく}で {走|はし}り、{勝敗|しょうはい}を {決|き}める。|Corremos con todas las fuerzas para decidir quién gana.
促進|そくしん|fomento|{輸出|ゆしゅつ}を {促進|そくしん}する {政策|せいさく}。|Una política para fomentar las exportaciones.
損失|そんしつ|pérdida|^額
誕生|たんじょう|nacimiento|{子|こ}どもの {誕生|たんじょう}を {祝|いわ}う。|Celebramos el nacimiento del niño.
著者|ちょしゃ|autor|{著者|ちょしゃ}は {若|わか}い {詩人|しじん}だ。|El autor es un poeta joven.
定期|ていき|periódico, regular|{定期|ていき}の {検査|けんさ}を {受|う}ける。|Paso la revisión periódica.
提供|ていきょう|ofrecimiento, facilitar|{情報|じょうほう}を {提供|ていきょう}する。|Facilito información.
登録|とうろく|registro, inscripción|{会員|かいいん}として {登録|とうろく}する。|Me registro como socio.
同士|どうし|entre iguales|{友|とも}だち{同士|どうし}で {助け合|たすけあ}う。|Los amigos se ayudan entre sí.
反応|はんのう|reacción|{薬|くすり}に {反応|はんのう}する。|Reacciona al medicamento.
犯罪|はんざい|delito, crimen|^全国
補助|ほじょ|ayuda, subsidio|{母|はは}が {家計|かけい}を {補助|ほじょ}する。|Mi madre ayuda a la economía familiar.
優先|ゆうせん|prioridad|{子|こ}どもを {優先|ゆうせん}して {助|たす}ける。|Se rescata primero a los niños.
戦い|たたかい|batalla, lucha|{戦|たたか}いの {前夜|ぜんや}。|La víspera de la batalla.
保証|ほしょう|garantía|{品質|ひんしつ}を {保証|ほしょう}する。|Garantizamos la calidad.
回収|かいしゅう|recogida, recuperación|{空|あ}き{缶|かん}を {回収|かいしゅう}する。|Se recogen las latas vacías.
裁判所|さいばんしょ|tribunal, juzgado|^判定
重視|じゅうし|dar importancia|{学歴|がくれき}より {人格|じんかく}を {重視|じゅうし}する。|Se da más importancia al carácter que a los títulos.
順調|じゅんちょう|favorable, sin contratiempos|{工事|こうじ}は {順調|じゅんちょう}に {進|すす}んでいる。|Las obras avanzan sin contratiempos.
正面|しょうめん|frente, parte delantera|{駅|えき}の {正面|しょうめん}に {銅|どう}の {像|ぞう}が ある。|Frente a la estación hay una estatua de cobre.
製作|せいさく|fabricación|^過程
絶対|ぜったい|absoluto, sin falta|^カンニング
窓口|まどぐち|ventanilla|^設置
短期|たんき|corto plazo|{短期|たんき}の {留学|りゅうがく}を する。|Hago una estancia corta en el extranjero.
著書|ちょしょ|libro (de un autor)|{有名|ゆうめい}な {学者|がくしゃ}の {著書|ちょしょ}を {読|よ}む。|Leo una obra de un sabio famoso.
賃金|ちんぎん|salario|{賃金|ちんぎん}を {要求|ようきゅう}する。|Exigen el salario.
適用|てきよう|aplicación (de una norma)|この {規則|きそく}は {全員|ぜんいん}に {適用|てきよう}される。|Esta norma se aplica a todos.
統計|とうけい|estadística|{人口|じんこう}の {統計|とうけい}を とる。|Se elabora la estadística de población.
表面|ひょうめん|superficie|{月|つき}の {表面|ひょうめん}の {写真|しゃしん}。|Una foto de la superficie de la Luna.
変動|へんどう|fluctuación|{野菜|やさい}の {値|ね}が {変動|へんどう}する。|El precio de la verdura fluctúa.
募集|ぼしゅう|convocatoria, reclutamiento|{新|あたら}しい {社員|しゃいん}を {募集|ぼしゅう}する。|Se buscan nuevos empleados.
面積|めんせき|área, superficie|{部屋|へや}の {面積|めんせき}を {計算|けいさん}する。|Calculo la superficie de la habitación.
予備|よび|reserva, repuesto|{予備|よび}の {鍵|かぎ}を {預|あず}ける。|Dejo una llave de repuesto.
要素|ようそ|elemento, factor|{音楽|おんがく}の {大切|たいせつ}な {要素|ようそ}。|Un elemento importante de la música.
要望|ようぼう|petición, demanda|{住民|じゅうみん}の {要望|ようぼう}に {応|おう}じる。|Se atiende la petición de los vecinos.
列車|れっしゃ|tren (de larga distancia)|^既に
専用|せんよう|uso exclusivo|{社長|しゃちょう} {専用|せんよう}の {車|くるま}。|Un coche para uso exclusivo del presidente.
経済的|けいざいてき|económico|{経済的|けいざいてき}に {余裕|よゆう}が ない。|No tengo holgura económica.
引退|いんたい|retirada (de la vida activa)|{選手|せんしゅ}が {引退|いんたい}した。|El jugador se retiró.
加工|かこう|procesamiento, manufactura|{魚|さかな}を {加工|かこう}する {工場|こうじょう}。|Una fábrica que procesa pescado.
火災|かさい|incendio (formal)|{火災|かさい}の {原因|げんいん}を {調|しら}べる。|Se investiga la causa del incendio.
海洋|かいよう|océano|{海洋|かいよう}の {生物|せいぶつ}を {研究|けんきゅう}する。|Investigo los seres del océano.
強盗|ごうとう|robo con violencia, atracador|{銀行|ぎんこう}に {強盗|ごうとう}が {入|はい}った。|Entró un atracador en el banco.
軍人|ぐんじん|militar, soldado|{祖父|そふ}は {軍人|ぐんじん}だった。|Mi abuelo era militar.
経過|けいか|transcurso, evolución|{手術|しゅじゅつ}{後|ご}の {経過|けいか}は {良好|りょうこう}だ。|La evolución tras la operación es buena.
呼吸|こきゅう|respiración|{深|ふか}く {呼吸|こきゅう}を する。|Respiro hondo.
工夫|くふう|ingenio, idea para mejorar|{料理|りょうり}の {工夫|くふう}を する。|Le echo imaginación a la cocina.
主役|しゅやく|protagonista|{映画|えいが}の {主役|しゅやく}を {演|えん}じる。|Interpreto al protagonista de la película.
取得|しゅとく|obtención, adquisición|^国籍
順位|じゅんい|puesto, clasificación|テストの {順位|じゅんい}が {上|あ}がった。|Subí en la clasificación del examen.
審判|しんぱん|árbitro, juicio|{審判|しんぱん}が {反則|はんそく}を とった。|El árbitro pitó falta.
神経|しんけい|nervio|{彼|かれ}は {神経|しんけい}が {太|ふと}い。|Él tiene nervios de acero.
人工|じんこう|artificial|{人工|じんこう}の {雪|ゆき}で スキーを する。|Se esquía con nieve artificial.
数値|すうち|valor numérico|{数値|すうち}を {記号|きごう}で {示|しめ}す。|Se indican los valores con símbolos.
戦前|せんぜん|antes de la guerra|{戦前|せんぜん}の {写真|しゃしん}を {見|み}つけた。|Encontré una foto de antes de la guerra.
訴え|うったえ|queja, demanda|^棄却
贈る|おくる|regalar, obsequiar|{友|とも}だちに {花|はな}を {贈|おく}る。|Le regalo flores a un amigo.
側面|そくめん|aspecto, lado|{物事|ものごと}には {良|よ}い {側面|そくめん}も ある。|Las cosas también tienen un lado bueno.
損|そん|pérdida, desventaja|{安|やす}く {売|う}って {損|そん}を した。|Vendí barato y salí perdiendo.
達成|たっせい|logro, consecución|{目標|もくひょう}を {達成|たっせい}する。|Alcanzo el objetivo.
中継|ちゅうけい|retransmisión|{試合|しあい}を テレビで {中継|ちゅうけい}する。|Se retransmite el partido por televisión.
直ちに|ただちに|inmediatamente|{直|ただ}ちに {避難|ひなん}して ください。|Evacúen de inmediato.
討論|とうろん|debate|^結論
判定|はんてい|dictamen, decisión arbitral|{裁判所|さいばんしょ}が {判定|はんてい}を {下|くだ}した。|El tribunal emitió el veredicto.
不安定|ふあんてい|inestable|{天候|てんこう}が {不安定|ふあんてい}だ。|El tiempo está inestable.
負け|まけ|derrota|{予想|よそう}に {反|はん}して {負|ま}けた。|Perdió, en contra de lo previsto.
豊富|ほうふ|abundante|この {国|くに}は {資源|しげん}が {豊富|ほうふ}だ。|Este país es rico en recursos.
翌年|よくねん|el año siguiente|{翌年|よくねん}、{著名|ちょめい}な {賞|しょう}を {受|う}けた。|Al año siguiente recibió un premio célebre.
理論|りろん|teoría|{科学|かがく}の {理論|りろん}を {学|まな}ぶ。|Aprendo teoría científica.
冷静|れいせい|sereno, con calma|{何|なに}が あっても {冷静|れいせい}だ。|Pase lo que pase mantiene la calma.
礼|れい|reverencia, agradecimiento|^申し上げる
収集|しゅうしゅう|colección, recopilación|{古|ふる}い {切手|きって}を {収集|しゅうしゅう}する。|Colecciono sellos antiguos.
割り|わり|proporción, diez por ciento|^割れる
路上|ろじょう|en la calle, en la calzada|{路上|ろじょう}で {歌|うた}う {若者|わかもの}。|Un joven que canta en la calle.
応じる|おうじる|responder a, acceder|^要望
温暖|おんだん|templado, cálido (clima)|{温暖|おんだん}な {気候|きこう}の {土地|とち}に {移住|いじゅう}する。|Me voy a vivir a una zona de clima templado.
街頭|がいとう|en las calles|{街頭|がいとう}で アンケートを とる。|Hago una encuesta en la calle.
活用|かつよう|aprovechamiento|{経験|けいけん}を {活用|かつよう}する。|Aprovecho la experiencia.
居住|きょじゅう|residencia|この {区域|くいき}には {外国人|がいこくじん}が {居住|きょじゅう}する。|En esta zona residen extranjeros.
恐怖|きょうふ|terror|{高|たか}い {所|ところ}に {恐怖|きょうふ}を {感|かん}じる。|Siento terror a las alturas.
区域|くいき|zona delimitada|^居住
限定|げんてい|limitación, edición limitada|{百|ひゃっ}{個|こ} {限定|げんてい}の {商品|しょうひん}。|Un artículo limitado a cien unidades.
後期|こうき|segundo periodo|{前期|ぜんき}と {後期|こうき}の {試験|しけん}が ある。|Hay exámenes en el primer y el segundo semestre.
前期|ぜんき|primer periodo|^後期
詩人|しじん|poeta|^著者
実用|じつよう|uso práctico|この {道具|どうぐ}は {実用|じつよう}に {向|む}く。|Esta herramienta es práctica.
謝罪|しゃざい|disculpa formal|{市長|しちょう}が {市民|しみん}に {謝罪|しゃざい}した。|El alcalde pidió perdón a los ciudadanos.
主に|おもに|principalmente|{客|きゃく}は {主|おも}に {学生|がくせい}です。|Los clientes son principalmente estudiantes.
順|じゅん|orden, turno|^丙
初期|しょき|etapa inicial|{病気|びょうき}の {初期|しょき}の {症状|しょうじょう}。|Los síntomas iniciales de la enfermedad.
助手|じょしゅ|ayudante|{医者|いしゃ}の {助手|じょしゅ}を する。|Trabajo de ayudante de un médico.
証明|しょうめい|demostración, prueba|{学生|がくせい}である ことを {証明|しょうめい}する。|Acredito que soy estudiante.
進路|しんろ|rumbo, futuro académico|{卒業後|そつぎょうご}の {進路|しんろ}に {迷|まよ}う。|Dudo sobre qué hacer tras graduarme.
水面|すいめん|superficie del agua|{水面|すいめん}に {月|つき}が {映|うつ}る。|La luna se refleja en la superficie del agua.
節|ふし|nudo, articulación|{木|き}の {節|ふし}に {触|さわ}る。|Toco el nudo de la madera.
分割|ぶんかつ|división en partes|{代金|だいきん}を {分割|ぶんかつ}で {払|はら}う。|Pago a plazos.
放る|ほうる|lanzar, dejar de lado|{仕事|しごと}を {途中|とちゅう}で {放|ほう}る。|Deja el trabajo a medias.
方面|ほうめん|dirección, zona|{各|かく} {方面|ほうめん}から {反論|はんろん}が {来|き}た。|Llegaron réplicas de todos lados.
未定|みてい|por decidir|{次|つぎ}の {会議|かいぎ}は {未定|みてい}だ。|La próxima reunión está por decidir.
無線|むせん|inalámbrico|{無線|むせん}で {連絡|れんらく}を とる。|Me comunico por radio.
目玉|めだま|globo ocular, atracción principal|{番組|ばんぐみ}の {目玉|めだま}は {音楽|おんがく}だ。|El plato fuerte del programa es la música.
矢|や|flecha|{矢|や}が {的|まと}に {当|あ}たる。|La flecha da en el blanco.
余地|よち|margen, espacio|{相談|そうだん}の {余地|よち}は ない。|No hay margen para hablarlo.
恋|こい|amor romántico|^切ない
銅|どう|cobre|^正面
値下げ|ねさげ|rebaja de precio|{商品|しょうひん}を {値下|ねさ}げする。|Se rebaja el artículo.
衣装|いしょう|vestuario, traje|{舞台|ぶたい}の {衣装|いしょう}を {作|つく}る。|Hago el vestuario de la obra.
近郊|きんこう|afueras|{東京|とうきょう}の {近郊|きんこう}に {住|す}む。|Vivo en las cercanías de Tokio.
計|けい|total, plan|{旅行|りょこう}の {計|けい}を {立|た}てる。|Trazo el plan del viaje.
原料|げんりょう|materia prima|{原料|げんりょう}は {米|こめ}と {水素|すいそ}だけだ。|La materia prima es solo arroz e hidrógeno.
正直|しょうじき|honrado, sincero|{正直|しょうじき}に {話|はな}しなさい。|Habla con sinceridad.
生存|せいぞん|supervivencia|{生存|せいぞん}の {確率|かくりつ}は {低|ひく}い。|La probabilidad de supervivencia es baja.
素直|すなお|dócil, sincero|{素直|すなお}に {助言|じょげん}を {聞|き}く。|Escucho el consejo con docilidad.
相変わらず|あいかわらず|como siempre|{彼|かれ}は {相変|あいか}わらず {忙|いそが}しい。|Sigue tan ocupado como siempre.
貧困|ひんこん|pobreza|{貧困|ひんこん}の ない {社会|しゃかい}を {作|つく}る。|Crear una sociedad sin pobreza.
不可欠|ふかけつ|imprescindible|{水|みず}は {生|い}きる ために {不可欠|ふかけつ}だ。|El agua es indispensable para vivir.
不自由|ふじゆう|incómodo, con limitaciones|{足|あし}が {不自由|ふじゆう}な {人|ひと}を {助|たす}ける。|Ayudo a una persona con problemas en las piernas.
面接|めんせつ|entrevista (de trabajo)|{明日|あした}は {会社|かいしゃ}の {面接|めんせつ}だ。|Mañana tengo la entrevista de trabajo.
予報|よほう|pronóstico|{天気|てんき} {予報|よほう}を {見|み}る。|Veo la previsión del tiempo.
幼児|ようじ|niño pequeño|{幼児|ようじ}の {発達|はったつ}を {調|しら}べる。|Se estudia el desarrollo de los niños pequeños.
用語|ようご|término, terminología|{専門|せんもん}の {用語|ようご}を {定義|ていぎ}する。|Defino los términos técnicos.
用紙|ようし|formulario, papel|{用紙|ようし}に {記入|きにゅう}して ください。|Rellene el impreso.
養成|ようせい|formación (de personal)|{看護師|かんごし}を {養成|ようせい}する {学校|がっこう}。|Una escuela que forma enfermeros.
幹|みき|tronco|{木|き}の {幹|みき}に {虫|むし}が いる。|Hay un bicho en el tronco del árbol.
重傷|じゅうしょう|herida grave|{一人|ひとり}が {重傷|じゅうしょう}、{二人|ふたり}が {軽傷|けいしょう}だ。|Hay un herido grave y dos leves.
軽傷|けいしょう|herida leve|^重傷
値|あたい|valor, precio|{命|いのち}の {値|あたい}は {計|はか}れない。|El valor de la vida no se puede medir.
取り消し|とりけし|cancelación, anulación|{予約|よやく}の {取り消|とりけ}しが できない。|No se puede cancelar la reserva.
不要|ふよう|innecesario|^削除
化石|かせき|fósil|{博物館|はくぶつかん}で {化石|かせき}を {見|み}た。|Vi fósiles en el museo.
会費|かいひ|cuota de socio|^忘年会
求人|きゅうじん|oferta de empleo|{求人|きゅうじん}に {応募|おうぼ}する。|Me presento a una oferta de empleo.
強引|ごういん|a la fuerza, avasallador|{彼|かれ}の やり{方|かた}は {強引|ごういん}だ。|Su manera de actuar es avasalladora.
教養|きょうよう|cultura, formación|{教養|きょうよう}の ある {人|ひと}に なりたい。|Quiero ser una persona culta.
証書|しょうしょ|certificado|{証書|しょうしょ}に {署名|しょめい}する。|Firmo el certificado.
情熱|じょうねつ|pasión|{仕事|しごと}に {情熱|じょうねつ}を {持|も}つ。|Tengo pasión por el trabajo.
神話|しんわ|mitología, mito|{日本|にほん}の {神話|しんわ}を {読|よ}む。|Leo mitología japonesa.
絶好|ぜっこう|inmejorable|{今日|きょう}は {絶好|ぜっこう}の {行楽|こうらく}{日|び}だ。|Hoy es un día inmejorable para salir.
測定|そくてい|medición|^独自
中華|ちゅうか|chino (comida)|{横浜|よこはま}の {中華|ちゅうか}の {店|みせ}に {行|い}く。|Voy a un restaurante chino de Yokohama.
賃貸|ちんたい|arrendamiento|{賃貸|ちんたい}の {部屋|へや}を {解約|かいやく}する。|Rescindo el alquiler del piso.
天候|てんこう|estado del tiempo|^不安定
日頃|ひごろ|habitualmente, día a día|{日頃|ひごろ}から {健康|けんこう}に {注意|ちゅうい}する。|Cuido la salud a diario.
評論|ひょうろん|crítica, comentario|{映画|えいが}の {評論|ひょうろん}を {書|か}く。|Escribo crítica de cine.
領域|りょういき|dominio, territorio|{国|くに}の {領域|りょういき}を {守|まも}る。|Defender el territorio del país.
列|れつ|fila|^先頭
住居|じゅうきょ|residencia, vivienda|{住居|じゅうきょ}を {移|うつ}す。|Cambio de domicilio.
偉大|いだい|grande, grandioso|{彼|かれ}は {偉大|いだい}な {音楽家|おんがくか}だ。|Él es un gran músico.
一応|いちおう|por si acaso, más o menos|{一応|いちおう} {確認|かくにん}して ください。|Compruébelo por si acaso.
家計|かけい|economía doméstica|^補助
期日|きじつ|fecha límite|{期日|きじつ}までに {必|かなら}ず {返|かえ}す。|Lo devuelvo sin falta antes del plazo.
厳重|げんじゅう|estricto, severo|{荷物|にもつ}の {検査|けんさ}は {厳重|げんじゅう}だ。|El control de equipaje es riguroso.
性別|せいべつ|sexo, género|{性別|せいべつ}と {年齢|ねんれい}を {記入|きにゅう}する。|Anoto sexo y edad.
盛り|さかり|apogeo, ración|^漁業
接近|せっきん|acercamiento|{台風|たいふう}が {接近|せっきん}している。|Se aproxima un tifón.
素人|しろうと|aficionado, profano|{私|わたし}は まだ {素人|しろうと}です。|Todavía soy un aficionado.
注射|ちゅうしゃ|inyección|{医者|いしゃ}が {注射|ちゅうしゃ}を {打|う}つ。|El médico pone una inyección.
調和|ちょうわ|armonía|{家具|かぐ}と {壁|かべ}の {色|いろ}が {調和|ちょうわ}する。|Los muebles y la pared armonizan.
定義|ていぎ|definición|^用語
的確|てきかく|preciso, certero|{的確|てきかく}な {指示|しじ}を {出|だ}す。|Doy instrucciones certeras.
同級生|どうきゅうせい|compañero de clase|{同級生|どうきゅうせい}と {同窓会|どうそうかい}で {会|あ}う。|Veo a mis compañeros en la reunión de antiguos alumnos.
難問|なんもん|problema difícil|この {難問|なんもん}は {解|と}けない。|No sé resolver este difícil problema.
熱意|ねつい|entusiasmo|{彼|かれ}の {熱意|ねつい}に {感心|かんしん}した。|Me admiró su entusiasmo.
熱気|ねっき|aire caliente, entusiasmo|{会場|かいじょう}は {熱気|ねっき}に {満|み}ちていた。|El recinto rebosaba entusiasmo.
破産|はさん|bancarrota|{会社|かいしゃ}が {破産|はさん}した。|La empresa quebró.
革|かわ|cuero|{革|かわ}の かばんを {買|か}う。|Compro un bolso de cuero.
文字通り|もじどおり|literalmente|{彼|かれ}は {文字通|もじどお}り {天才|てんさい}だ。|Él es literalmente un genio.
美|び|belleza|^創造
無事|ぶじ|sano y salvo|^出産
目撃|もくげき|presenciar|{事故|じこ}を {目撃|もくげき}した。|Presencié el accidente.
様式|ようしき|estilo, formato|{建物|たてもの}の {様式|ようしき}が {古|ふる}い。|El estilo del edificio es antiguo.
用途|ようと|uso, aplicación|この {布|ぬの}は {用途|ようと}が {広|ひろ}い。|Esta tela tiene muchos usos.
録音|ろくおん|grabación de sonido|^カセット
引き続き|ひきつづき|a continuación, siguiendo|^続き
横断|おうだん|cruce, travesía|{道路|どうろ}を {横断|おうだん}する。|Cruzo la carretera.
課程|かてい|programa de estudios|{大学|だいがく}の {課程|かてい}を {修了|しゅうりょう}した。|Terminó los estudios universitarios.
確率|かくりつ|probabilidad|^生存
活字|かつじ|letra impresa|{活字|かつじ}の {小|ちい}さい {本|ほん}は {読|よ}みにくい。|Los libros de letra pequeña cuestan de leer.
感心|かんしん|admiración|^熱意
喜劇|きげき|comedia|この {喜劇|きげき}は {楽|たの}しい。|Esta comedia es divertida.
客観的|きゃっかんてき|objetivo|{客観的|きゃっかんてき}な {描写|びょうしゃ}が うまい。|Se le da bien la descripción objetiva.
吸収|きゅうしゅう|absorción|この {布|ぬの}は {水|みず}を {吸収|きゅうしゅう}する。|Este tejido absorbe el agua.
均等|きんとう|igualdad, a partes iguales|{菓子|かし}を {均等|きんとう}に {分|わ}ける。|Reparto los dulces a partes iguales.
幻|まぼろし|ilusión, visión|{幻|まぼろし}を {見|み}た ようだった。|Fue como ver una ilusión.
公平|こうへい|imparcial, equitativo|{講堂|こうどう}で {校長|こうちょう}が {公平|こうへい}に {賞|しょう}を {配|くば}る。|En el salón de actos el director reparte los premios con equidad.
講堂|こうどう|salón de actos|^公平
合理的|ごうりてき|racional|{合理的|ごうりてき}な やり{方|かた}だ。|Es un método racional.
最適|さいてき|óptimo|この {部屋|へや}は {勉強|べんきょう}に {最適|さいてき}だ。|Esta habitación es óptima para estudiar.
四季|しき|las cuatro estaciones|{日本|にほん}には {四季|しき}が ある。|Japón tiene cuatro estaciones.
市街|しがい|zona urbana|{丘|おか}から {市街|しがい}を {眺|なが}める。|Contemplo la ciudad desde la colina.
次元|じげん|dimensión|{彼|かれ}の {技|わざ}は {次元|じげん}が {違|ちが}う。|Su técnica es de otra dimensión.
処置|しょち|medida, tratamiento|^防止
勝敗|しょうはい|victoria o derrota|^全力
消滅|しょうめつ|desaparición, extinción|{恐竜|きょうりゅう}は {消滅|しょうめつ}した。|Los dinosaurios se extinguieron.
上級|じょうきゅう|nivel avanzado|{上級|じょうきゅう}の {日本語|にほんご}を {学|まな}ぶ。|Estudio japonés avanzado.
情|じょう|sentimiento, compasión|{彼|かれ}は {情|じょう}に {厚|あつ}い。|Él es muy compasivo.
心身|しんしん|cuerpo y mente|{温泉|おんせん}は {心身|しんしん}に いい。|Las aguas termales son buenas para cuerpo y mente.
人格|じんかく|carácter, personalidad|^重視
性質|せいしつ|naturaleza, propiedad|^従来
接する|せっする|tener trato, tocar|^訃報
線路|せんろ|vía del tren|{線路|せんろ}に {物|もの}を {落|お}とす。|Se me cae algo a la vía.
相違|そうい|diferencia, discrepancia|{二人|ふたり}の {意見|いけん}に {相違|そうい}が ある。|Hay diferencias entre sus opiniones.
相続|そうぞく|herencia|^弁護士
対等|たいとう|en pie de igualdad|{夫婦|ふうふ}は {対等|たいとう}な {関係|かんけい}だ。|Los esposos están en pie de igualdad.
単一|たんいつ|único, uniforme|{単一|たんいつ}の {通貨|つうか}を {使|つか}う。|Se usa una moneda única.
団結|だんけつ|unión, solidaridad|チームが {団結|だんけつ}して {戦|たたか}う。|El equipo lucha unido.
著名|ちょめい|célebre|^翌年
通学|つうがく|ir a clase (trayecto)|{電車|でんしゃ}で {通学|つうがく}している。|Voy a clase en tren.
定価|ていか|precio fijo|{定価|ていか}の {半額|はんがく}で {売|う}る。|Se vende a mitad de precio.
点数|てんすう|puntuación|テストの {点数|てんすう}を {気|き}に する。|Me preocupa la puntuación del examen.
当てる|あてる|acertar, aplicar|^受話器
同情|どうじょう|compasión, lástima|{犬|いぬ}の {話|はなし}に {同情|どうじょう}した。|Me dio pena la historia del perro.
入門|にゅうもん|introducción, iniciación|{茶道|さどう}に {入門|にゅうもん}する。|Me inicio en la ceremonia del té.
農場|のうじょう|granja|{農場|のうじょう}で {牛|うし}を {飼|か}う。|Crían vacas en la granja.
反論|はんろん|réplica, objeción|^方面
分配|ぶんぱい|distribución|{利益|りえき}を {社員|しゃいん}に {分配|ぶんぱい}する。|Reparten las ganancias entre los empleados.
辺|へん|zona, lado (geometría)|^地質
保管|ほかん|custodia, guardar|{医薬品|いやくひん}を {保管|ほかん}する。|Guardan los medicamentos.
保護者|ほごしゃ|tutor legal, padres|{保護者|ほごしゃ}の {面会|めんかい}は {午後|ごご}です。|La visita de los padres es por la tarde.
望み|のぞみ|esperanza, deseo|まだ {望|のぞ}みは ある。|Aún hay esperanza.
無人|むじん|sin nadie, deshabitado|{無人|むじん}の {島|しま}に {到達|とうたつ}する。|Llego a una isla deshabitada.
面会|めんかい|visita (a alguien)|^保護者
役目|やくめ|cometido, deber|{私|わたし}の {役目|やくめ}は {終|お}わった。|Mi cometido ha terminado.
利息|りそく|interés (del dinero)|{銀行|ぎんこう}の {利息|りそく}は {低|ひく}い。|El interés bancario es bajo.
良好|りょうこう|bueno, satisfactorio|^経過
日数|にっすう|número de días|{完成|かんせい}までの {日数|にっすう}を {数|かぞ}える。|Cuento los días que faltan para acabar.
係|かかり|encargado de|^遺失物
時折|ときおり|de vez en cuando|{時折|ときおり} {我|わ}が {子|こ}を {思|おも}う。|De vez en cuando pienso en mi hijo.
我が|わが|mi, nuestro (literario)|^時折
移住|いじゅう|migración, ir a vivir a otro lugar|^温暖
一等|いっとう|primera clase, primer premio|くじで {一等|いっとう}が {当|あ}たる。|Me toca el primer premio.
音響|おんきょう|sonido, acústica|この ホールは {音響|おんきょう}が いい。|Esta sala tiene buena acústica.
回路|かいろ|circuito|{電気|でんき}の {回路|かいろ}を {調|しら}べる。|Examino el circuito eléctrico.
拡張|かくちょう|ampliación|^規模
学力|がくりょく|nivel académico|{学力|がくりょく}が {落|お}ちた。|Ha bajado el nivel académico.
器具|きぐ|utensilio, aparato|{台所|だいどころ}の {器具|きぐ}を {洗|あら}う。|Lavo los utensilios de cocina.
規律|きりつ|disciplina|この {寮|りょう}は {規律|きりつ}が {厳|きび}しい。|En esta residencia hay mucha disciplina.
客観|きゃっかん|objetividad|{客観|きゃっかん}と {主観|しゅかん}は {違|ちが}う。|Objetividad y subjetividad son distintas.
苦痛|くつう|dolor, sufrimiento|{待|ま}つのは {苦痛|くつう}だ。|Esperar es un sufrimiento.
群|ぐん|grupo, manada|{鳥|とり}の {群|ぐん}が {沖合|おきあい}へ {飛|と}ぶ。|Una bandada vuela hacia alta mar.
結び|むすび|nudo, conclusión|^契約
限り|かぎり|límite, mientras|{人|ひと}の {欲望|よくぼう}は {限|かぎ}りない。|Los deseos humanos no tienen límite.
行進|こうしん|desfile, marcha|{楽団|がくだん}が {街|まち}を {行進|こうしん}する。|La banda desfila por la ciudad.
高温|こうおん|alta temperatura|{高温|こうおん}に {注意|ちゅうい}。|Cuidado con las altas temperaturas.
高価|こうか|caro (formal)|{高価|こうか}な {衣類|いるい}を {買|か}う。|Compro ropa cara.
高原|こうげん|altiplano|{高原|こうげん}の {夏|なつ}は {涼|すず}しい。|En el altiplano el verano es fresco.
号|ごう|número (de tren, revista)|{雑誌|ざっし}の {五月|ごがつ}{号|ごう}を {買|か}う。|Compro el número de mayo.
催し|もよおし|evento|^催す
再度|さいど|otra vez (formal)|{再度|さいど} お{電話|でんわ}ください。|Vuelva a llamar.
四方|しほう|los cuatro costados|{四方|しほう}を {山|やま}に {囲|かこ}まれる。|Está rodeado de montes por los cuatro costados.
子孫|しそん|descendientes|{子孫|しそん}に {自然|しぜん}を {残|のこ}す。|Dejar la naturaleza a los descendientes.
市販|しはん|a la venta en tiendas|{市販|しはん}の {薬|くすり}を {飲|の}む。|Tomo un medicamento de venta libre.
辞退|じたい|declinar, renunciar|{彼|かれ}は {招待|しょうたい}を {辞退|じたい}した。|Declinó la invitación.
失望|しつぼう|decepción|{結果|けっか}に {失望|しつぼう}した。|Me decepcionó el resultado.
実習|じっしゅう|prácticas|^指導
出現|しゅつげん|aparición|{怪獣|かいじゅう}が {突然|とつぜん} {出現|しゅつげん}した。|De pronto apareció un monstruo.
順番|じゅんばん|turno|{順番|じゅんばん}を {待|ま}つ。|Espero mi turno.
消息|しょうそく|noticias (de alguien)|{兄|あに}から {消息|しょうそく}が ない。|No hay noticias de mi hermano.
上流|じょうりゅう|curso alto, clase alta|{川|かわ}の {上流|じょうりゅう}と {下流|かりゅう}。|El curso alto y el bajo del río.
振動|しんどう|vibración|{電車|でんしゃ}の {振動|しんどう}で {起|お}きた。|Me despertó la vibración del tren.
身内|みうち|parientes cercanos|{身内|みうち}だけで {祝|いわ}う。|Lo celebramos solo con la familia.
水素|すいそ|hidrógeno|^原料
善意|ぜんい|buena intención|{彼|かれ}の {善意|ぜんい}を {信|しん}じる。|Creo en su buena intención.
中断|ちゅうだん|interrupción|{雨|あめ}で {試合|しあい}が {中断|ちゅうだん}した。|El partido se interrumpió por la lluvia.
中途|ちゅうと|a medio camino|{学校|がっこう}を {中途|ちゅうと}で やめる。|Dejo la escuela a medio camino.
定着|ていちゃく|arraigo, fijación|{新|あたら}しい {習慣|しゅうかん}が {定着|ていちゃく}した。|El nuevo hábito arraigó.
天才|てんさい|genio|^文字通り
転勤|てんきん|traslado laboral|{父|ちち}の {転勤|てんきん}で {引|ひ}っ{越|こ}す。|Nos mudamos por el traslado de mi padre.
田園|でんえん|campo, zona rural|{静|しず}かな {田園|でんえん}に {住|す}む。|Vivo en el campo tranquilo.
土台|どだい|base, cimientos|{家|いえ}の {土台|どだい}を {作|つく}る。|Se hacen los cimientos de la casa.
内科|ないか|medicina interna|{内科|ないか}で {診察|しんさつ}を {受|う}ける。|Me visitan en medicina interna.
発達|はったつ|desarrollo|^幼児
版画|はんが|grabado, xilografía|{江戸時代|えどじだい}の {版画|はんが}を {集|あつ}める。|Colecciono grabados de la era Edo.
悲鳴|ひめい|grito, chillido|{夜中|よなか}に {悲鳴|ひめい}が {聞|き}こえた。|En plena noche se oyó un grito.
筆者|ひっしゃ|el autor (del texto)|{筆者|ひっしゃ}の {考|かんが}えを まとめる。|Resumo la idea del autor.
不自然|ふしぜん|poco natural|この {訳|わけ}は {不自然|ふしぜん}だ。|Esta traducción suena poco natural.
並び|ならび|fila, hilera|^棚
無言|むごん|mudo, sin palabras|{彼|かれ}は {無言|むごん}で {座|すわ}った。|Se sentó sin decir palabra.
無断|むだん|sin permiso|{無断|むだん}で {写真|しゃしん}を とるな。|No hagas fotos sin permiso.
洋画|ようが|película occidental|{洋画|ようが}を {字幕|じまく}で {見|み}る。|Veo una película extranjera con subtítulos.
欲|よく|deseo, codicia|{欲|よく}には {際限|さいげん}が ない。|La codicia no tiene límites.
落語|らくご|rakugo (relato cómico)|{寄席|よせ}で {落語|らくご}を {聞|き}く。|Escucho rakugo en el teatro.
永久|えいきゅう|eterno, permanente|{永久|えいきゅう}の {平和|へいわ}を {願|ねが}う。|Deseo la paz eterna.
沖合|おきあい|mar adentro|^群
満点|まんてん|puntuación máxima|{漢字|かんじ}の テストで {満点|まんてん}を {取|と}る。|Saco la máxima nota en kanji.
持ち主|もちぬし|dueño|{傘|かさ}の {持ち主|もちぬし}を {探|さが}す。|Busco al dueño del paraguas.
遺伝|いでん|herencia genética|この {病気|びょうき}は {遺伝|いでん}する。|Esta enfermedad se hereda.
引き分け|ひきわけ|empate|^勝負
隠す|かくす|esconder|^隠れる
奥行き|おくゆき|profundidad, fondo|{奥行|おくゆ}きの ある {部屋|へや}。|Una habitación con profundidad.
屋内|おくない|interior, bajo techo|{屋内|おくない}で {競技|きょうぎ}を する。|Se compite bajo techo.
科|か|departamento, familia (biología)|^刑罰
火力|かりょく|potencia del fuego|{火力|かりょく}を {弱|よわ}く する。|Bajo el fuego.
解約|かいやく|anulación de contrato|^賃貸
確信|かくしん|convicción|{彼|かれ}は {無罪|むざい}だと {確信|かくしん}する。|Estoy convencido de que es inocente.
楽観的|らっかんてき|optimista|{楽観的|らっかんてき}に {考|かんが}える。|Pienso con optimismo.
感激|かんげき|emoción profunda|{友|とも}の {言葉|ことば}に {感激|かんげき}した。|Me emocionaron las palabras de mi amigo.
感触|かんしょく|tacto, impresión|{柔|やわ}らかい {感触|かんしょく}の {生地|きじ}。|Una tela de tacto suave.
間接|かんせつ|indirecto|{間接|かんせつ}の {照明|しょうめい}を {使|つか}う。|Uso iluminación indirecta.
傾斜|けいしゃ|inclinación|{急|きゅう}な {傾斜|けいしゃ}を {登|のぼ}る。|Subo por una pendiente fuerte.
敬意|けいい|respeto|{先生|せんせい}に {敬意|けいい}を {表|あらわ}す。|Muestro respeto al profesor.
欠点|けってん|defecto, punto débil|{誰|だれ}にでも {欠点|けってん}は ある。|Todo el mundo tiene defectos.
現に|げんに|de hecho|{現|げん}に {効果|こうか}が {出|で}ている。|De hecho, está haciendo efecto.
骨折|こっせつ|fractura|スキーで {足|あし}を {骨折|こっせつ}した。|Me rompí la pierna esquiando.
重力|じゅうりょく|gravedad|{月|つき}は {重力|じゅうりょく}が {小|ちい}さい。|La Luna tiene poca gravedad.
消化|しょうか|digestión|おかゆは {消化|しょうか}に いい。|Las gachas son fáciles de digerir.
精密|せいみつ|de precisión|{精密|せいみつ}な {機械|きかい}を {作|つく}る。|Fabrican máquinas de precisión.
大多数|だいたすう|la gran mayoría|{大多数|だいたすう}が {賛成|さんせい}した。|La gran mayoría estuvo a favor.
大方|おおかた|en su mayor parte|{仕事|しごと}は {大方|おおかた} {終|お}わった。|El trabajo está casi acabado.
恥|はじ|vergüenza|{人前|ひとまえ}で {恥|はじ}を かく。|Paso vergüenza en público.
直線|ちょくせん|línea recta|{二|に}{点|てん}を {直線|ちょくせん}で {結|むす}ぶ。|Uno dos puntos con una recta.
適応|てきおう|adaptación|{新|あたら}しい {環境|かんきょう}に {適応|てきおう}する。|Me adapto al nuevo entorno.
同居|どうきょ|convivencia|{祖父母|そふぼ}と {同居|どうきょ}している。|Vivo con mis abuelos.
得|とく|beneficio, provecho|{早|はや}く {買|か}うと {得|とく}だ。|Sale a cuenta comprar pronto.
破片|はへん|fragmento|ガラスの {破片|はへん}を {拾|ひろ}う。|Recojo los trozos de cristal.
配布|はいふ|distribución, reparto|{駅前|えきまえ}で ちらしを {配布|はいふ}する。|Reparto folletos ante la estación.
付加|ふか|añadido|{新|あたら}しい {機能|きのう}を {付加|ふか}する。|Se añade una función nueva.
負傷|ふしょう|resultar herido|{負傷|ふしょう}した {選手|せんしゅ}を {運|はこ}ぶ。|Llevan al jugador herido.
文化的|ぶんかてき|cultural|{文化的|ぶんかてき}な {生活|せいかつ}を {送|おく}る。|Llevo una vida cultural.
暮れる|くれる|anochecer, acabar (el año)|{年|とし}の {暮|く}れ{方|かた}は {忙|いそが}しい。|A final de año hay mucho ajetreo.
方|ほう|dirección, lado|^どなた
望む|のぞむ|desear, esperar|^我々
無数|むすう|innumerables|{空|そら}に {無数|むすう}の {星|ほし}が ある。|Hay innumerables estrellas en el cielo.
無責任|むせきにん|irresponsable|{無責任|むせきにん}な {発言|はつげん}だ。|Es una declaración irresponsable.
郵送|ゆうそう|envío por correo|{書類|しょるい}を {郵送|ゆうそう}する。|Envío los documentos por correo.
余計|よけい|de más, innecesario|{余計|よけい}な ことを {言|い}うな。|No digas cosas innecesarias.
要するに|ようするに|en resumen|{要|よう}するに {反対|はんたい}なんだね。|En resumen, estás en contra.
要領|ようりょう|maña, lo esencial|{彼|かれ}は {要領|ようりょう}が いい。|Él tiene maña.
落ち込む|おちこむ|desanimarse, caer|{試験|しけん}に {落|お}ちて {落ち込|おちこ}む。|Me desanimo por suspender.
連中|れんちゅう|esa gente, la panda|あの {連中|れんちゅう}とは {話|はな}さない。|No hablo con esa gente.
録画|ろくが|grabación de vídeo|{番組|ばんぐみ}を {録画|ろくが}する。|Grabo el programa.
願望|がんぼう|anhelo|{長年|ながねん}の {願望|がんぼう}が かなう。|Se cumple un anhelo de años.
助言|じょげん|consejo|^素直
並|なみ|normal, corriente|{牛丼|ぎゅうどん}の {並|なみ}を {頼|たの}む。|Pido un gyūdon normal.
値上がり|ねあがり|encarecimiento|{野菜|やさい}の {値上|ねあ}がりが {続|つづ}く。|Sigue encareciéndose la verdura.
衣類|いるい|prendas de vestir|^高価
育ち|そだち|crianza, crecimiento|^育てる
園芸|えんげい|jardinería|{祖母|そぼ}は {園芸|えんげい}が {趣味|しゅみ}だ。|La afición de mi abuela es la jardinería.
応答|おうとう|respuesta, contestar|{呼|よ}んでも {応答|おうとう}が ない。|Llamo pero no hay respuesta.
荷|に|carga, bulto|{船|ふね}に {荷|に}を {積|つ}む。|Cargan el barco.
海面|かいめん|nivel del mar|{海面|かいめん}が {上|あ}がっている。|Está subiendo el nivel del mar.
気力|きりょく|energía, ánimo|もう {走|はし}る {気力|きりょく}が ない。|No me quedan ánimos para correr.
休養|きゅうよう|reposo|{医者|いしゃ}に {休養|きゅうよう}を すすめられた。|El médico me recomendó reposo.
月給|げっきゅう|salario mensual|{月給|げっきゅう}は {二|に}{十万|じゅうまん}{円|えん}だ。|Cobro doscientos mil yenes al mes.
原子|げんし|átomo|{原子|げんし}は とても {小|ちい}さい。|Los átomos son muy pequeños.
効力|こうりょく|efecto, validez|{契約|けいやく}の {効力|こうりょく}が なくなる。|El contrato pierde validez.
口実|こうじつ|excusa, pretexto|{病気|びょうき}を {口実|こうじつ}に {休|やす}む。|Falto con la excusa de una enfermedad.
策|さく|plan, medida|{何|なに}か いい {策|さく}は ないか。|¿No hay ninguna buena medida?
産物|さんぶつ|producto (de un lugar)|この {地方|ちほう}の {産物|さんぶつ}を {売|う}る。|Venden productos de la región.
自営|じえい|trabajo por cuenta propia|{父|ちち}は {自営|じえい}の {大工|だいく}だ。|Mi padre es carpintero autónomo.
主として|しゅとして|principalmente (formal)|{客|きゃく}は {主|しゅ}として {女性|じょせい}だ。|La clientela es principalmente femenina.
消火|しょうか|extinguir un fuego|{火|ひ}を {消火|しょうか}する。|Extinguen el fuego.
静止|せいし|quietud, reposo|{静止|せいし}した {物体|ぶったい}を {描|えが}く。|Dibujo un objeto inmóvil.
素早い|すばやい|rápido, ágil|{猫|ねこ}の {動|うご}きは {素早|すばや}い。|Los movimientos del gato son rápidos.
待機|たいき|estar a la espera|{車|くるま}の {中|なか}で {待機|たいき}する。|Espero en el coche.
超過|ちょうか|exceso|^重さ
通路|つうろ|pasillo, paso|{通路|つうろ}に {荷物|にもつ}を {置|お}くな。|No pongas bultos en el pasillo.
半径|はんけい|radio|{円|えん}の {半径|はんけい}を {測|はか}る。|Mido el radio del círculo.
描写|びょうしゃ|descripción|^客観的
不景気|ふけいき|recesión, mala racha|{不景気|ふけいき}で {店|みせ}が {閉|し}まる。|Cierran tiendas por la recesión.
不公平|ふこうへい|injusto, desigual|{不公平|ふこうへい}な {扱|あつか}いだ。|Es un trato injusto.
負う|おう|cargar con, sufrir|{重|おも}い けがを {負|お}う。|Sufro una herida grave.
分布|ぶんぷ|distribución (geográfica)|{植物|しょくぶつ}の {分布|ぶんぷ}を {調|しら}べる。|Estudio la distribución de las plantas.
望遠鏡|ぼうえんきょう|telescopio|^天体
未婚|みこん|soltero (estado)|{未婚|みこん}の {女性|じょせい}が {増|ふ}えた。|Hay más mujeres solteras.
未知|みち|desconocido, ignoto|{宇宙|うちゅう}は {未知|みち}の {世界|せかい}だ。|El espacio es un mundo desconocido.
密度|みつど|densidad|{人口|じんこう}の {密度|みつど}が {高|たか}い。|La densidad de población es alta.
目当て|めあて|objetivo, lo que se busca|{賞金|しょうきん}が {目当|めあ}てだ。|Va detrás del premio.
欲求|よっきゅう|deseo, necesidad|{睡眠|すいみん}は {自然|しぜん}な {欲求|よっきゅう}だ。|Dormir es una necesidad natural.
最上|さいじょう|lo mejor, lo más alto|{最上|さいじょう}の {部屋|へや}を {予約|よやく}する。|Reservo la mejor habitación.
ご存知|ごぞんじ|que usted conoce|{彼|かれ}を ご{存知|ぞんじ}ですか。|¿Lo conoce usted?
反映|はんえい|reflejo|{民意|みんい}が {政治|せいじ}に {反映|はんえい}する。|La voluntad popular se refleja en la política.
一周|いっしゅう|una vuelta|{池|いけ}を {一周|いっしゅう}する。|Doy una vuelta al estanque.
以降|いこう|a partir de|{六時|ろくじ}{以降|いこう}は {静|しず}かに。|A partir de las seis, silencio.
応接|おうせつ|recibir visitas|{応接|おうせつ}の {間|あいだ}に {客|きゃく}を {通|とお}す。|Paso al cliente a la sala de visitas.
応対|おうたい|atención, trato (al cliente)|{客|きゃく}への {応対|おうたい}が うまい。|Atiende bien a los clientes.
下降|かこう|descenso|{飛行機|ひこうき}が {下降|かこう}する。|El avión desciende.
下流|かりゅう|curso bajo|^上流
外観|がいかん|aspecto exterior|{城|しろ}の {外観|がいかん}は {美|うつく}しい。|El exterior del castillo es bello.
危うい|あやうい|peligroso, en riesgo|{危|あや}うく {転|ころ}ぶ ところだった。|Por poco me caigo.
危うく|あやうく|por poco, casi|{会社|かいしゃ}の {将来|しょうらい}が {危|あや}うい。|El futuro de la empresa peligra.
記号|きごう|símbolo, signo|^数値
客席|きゃくせき|asientos del público|{客席|きゃくせき}から {拍手|はくしゅ}が {起|お}こる。|Suenan aplausos entre el público.
客室|きゃくしつ|habitación de hotel|{客室|きゃくしつ}に {荷物|にもつ}を {運|はこ}ぶ。|Llevo el equipaje a la habitación.
救い|すくい|salvación|^救う
勤め|つとめ|trabajo, empleo|^メーカー
銀河|ぎんが|galaxia|{銀河|ぎんが}の {写真|しゃしん}を とる。|Fotografío la galaxia.
交互|こうご|alternativamente|{左右|さゆう}の {足|あし}を {交互|こうご}に {出|だ}す。|Adelanto los pies alternativamente.
再会|さいかい|reencuentro|{十年|じゅうねん}ぶりに {再会|さいかい}した。|Nos reencontramos tras diez años.
最小|さいしょう|mínimo, el más pequeño|{世界|せかい} {最小|さいしょう}の {鳥|とり}。|El ave más pequeña del mundo.
視力|しりょく|vista, agudeza visual|{視力|しりょく}の {検査|けんさ}を する。|Me revisan la vista.
時差|じさ|diferencia horaria|{日本|にほん}との {時差|じさ}は {八|はち}{時間|じかん}だ。|Hay ocho horas de diferencia con Japón.
主食|しゅしょく|alimento básico|{日本人|にほんじん}の {主食|しゅしょく}は {米|こめ}だ。|El alimento básico de los japoneses es el arroz.
受け取り|うけとり|recepción, recibo|^賄賂
受身|うけみ|pasiva, actitud pasiva|{受身|うけみ}の {文|ぶん}を {作|つく}る。|Hago frases en pasiva.
進化|しんか|evolución|{人類|じんるい}は {長|なが}い {間|あいだ} {進化|しんか}した。|El ser humano evolucionó durante mucho tiempo.
想定|そうてい|suposición, supuesto|{大地震|おおじしん}を {想定|そうてい}して {訓練|くんれん}する。|Nos entrenamos suponiendo un gran terremoto.
体温|たいおん|temperatura corporal|{体温|たいおん}が {三|さん}{十八|じゅうはち}{度|ど} ある。|Tengo 38 de temperatura.
仲良く|なかよく|en armonía|{隣人|りんじん}と {仲良|なかよ}く する。|Me llevo bien con mis vecinos.
到達|とうたつ|llegada, alcanzar|^無人
頭脳|ずのう|cerebro, inteligencia|{頭脳|ずのう}を {使|つか}う {仕事|しごと}。|Un trabajo que exige cerebro.
入力|にゅうりょく|introducir datos|パソコンに {文字|もじ}を {入力|にゅうりょく}する。|Tecleo el texto en el ordenador.
破る|やぶる|romper, incumplir|{彼|かれ}は {約束|やくそく}を {破|やぶ}る。|Él incumple las promesas.
不能|ふのう|imposible, incapaz|{再起|さいき} {不能|ふのう}の けが。|Una lesión irrecuperable.
分類|ぶんるい|clasificación|{本|ほん}を {種類|しゅるい}で {分類|ぶんるい}する。|Clasifico los libros por tipo.
兵隊|へいたい|soldado, tropa|{兵隊|へいたい}が {並|なら}んで {歩|ある}く。|Los soldados caminan en fila.
無限|むげん|infinito|{可能性|かのうせい}は {無限|むげん}だ。|Las posibilidades son infinitas.
落ち着き|おちつき|calma, serenidad|{町|まち}が {落ち着|おちつ}きを {取り戻|とりもど}す。|La ciudad recupera la calma.
流し|ながし|fregadero|^谷
旅費|りょひ|gastos de viaje|{旅費|りょひ}を {計算|けいさん}する。|Calculo los gastos de viaje.
良心|りょうしん|conciencia (moral)|{良心|りょうしん}に {従|したが}う。|Sigo mi conciencia.
力強い|ちからづよい|enérgico, vigoroso|{力強|ちからづよ}い {声|こえ}で {歌|うた}う。|Canta con voz enérgica.
類似|るいじ|parecido, similitud|{類似|るいじ}の {品|しな}に ご{注意|ちゅうい}ください。|Cuidado con las imitaciones.
書留|かきとめ|correo certificado|{大事|だいじ}な {手紙|てがみ}を {書留|かきとめ}で {送|おく}る。|Mando la carta importante certificada.
群衆|ぐんしゅう|multitud|{群衆|ぐんしゅう}が {広場|ひろば}を {埋|う}める。|La multitud llena la plaza.
少量|しょうりょう|pequeña cantidad|{少量|しょうりょう}の {塩|しお}と {多量|たりょう}の {水|みず}。|Un poco de sal y mucha agua.
多量|たりょう|gran cantidad (sustancia)|^少量
日差し|ひざし|rayos de sol|{春|はる}の {日差|ひざ}しは {柔|やわ}らかい。|El sol de primavera es suave.
割り当て|わりあて|asignación, cuota|{仕事|しごと}の {割り当|わりあ}てを {決|き}める。|Decido el reparto del trabajo.
低温|ていおん|baja temperatura|{牛乳|ぎゅうにゅう}を {低温|ていおん}で {保存|ほぞん}する。|Conservo la leche a baja temperatura.
行き過ぎ|いきすぎ|exceso, pasarse|それは {行き過|いきす}ぎだ。|Eso es pasarse.
案外|あんがい|contra lo esperado|{試験|しけん}は {案外|あんがい} {易|やさ}しかった。|El examen fue más fácil de lo esperado.
記入|きにゅう|rellenar (un formulario)|^用紙
月末|げつまつ|fin de mes|{支払|しはら}いは {月末|げつまつ}までです。|El pago es hasta fin de mes.
交通費|こうつうひ|gastos de transporte|{交通費|こうつうひ}は {会社|かいしゃ}が {払|はら}う。|La empresa paga el transporte.
幸い|さいわい|afortunadamente|{幸|さいわ}い けがは なかった。|Por suerte no hubo heridos.
始末|しまつ|arreglo, desenlace|ごみの {始末|しまつ}を する。|Me ocupo de la basura.
周期|しゅうき|ciclo|{景気|けいき}には {周期|しゅうき}が ある。|La economía tiene ciclos.
初夏|しょか|principio del verano|{初夏|しょか}の {風|かぜ}が {心地|ここち}よい。|La brisa de principios de verano es agradable.
除外|じょがい|exclusión|{未成年|みせいねん}は {除外|じょがい}する。|Se excluye a los menores.
勝手|かって|a su antojo, egoísta|{勝手|かって}に {決|き}めるな。|No decidas por tu cuenta.
水平|すいへい|horizontal, nivel|{板|いた}を {水平|すいへい}に {置|お}く。|Pongo la tabla en horizontal.
成り立つ|なりたつ|componerse, sostenerse|{会社|かいしゃ}は {客|きゃく}が いて {成り立|なりた}つ。|Una empresa se sostiene gracias a sus clientes.
接続|せつぞく|conexión|パソコンを ネットに {接続|せつぞく}する。|Conecto el ordenador a internet.
前方|ぜんぽう|parte delantera, al frente|{前方|ぜんぽう}に {山|やま}が {見|み}える。|Al frente se ve un monte.
対照|たいしょう|contraste|^黒
単調|たんちょう|monótono|{単調|たんちょう}な {作業|さぎょう}が {続|つづ}く。|Sigue el trabajo monótono.
調節|ちょうせつ|regulación|^状態
定める|さだめる|establecer, fijar|^基準
電流|でんりゅう|corriente eléctrica|{電流|でんりゅう}が {流|なが}れる。|Pasa la corriente eléctrica.
灯油|とうゆ|queroseno|{灯油|とうゆ}の ストーブを {使|つか}う。|Uso una estufa de queroseno.
当て|あて|expectativa, fiarse de|^受話器
内臓|ないぞう|vísceras|{魚|さかな}の {内臓|ないぞう}を {取|と}る。|Le quito las vísceras al pescado.
反|はん|anti-, contra|{反|はん} {戦争|せんそう}の {集会|しゅうかい}が ある。|Hay un acto contra la guerra.
反則|はんそく|falta, infracción (deporte)|^審判
不合格|ふごうかく|suspenso, no apto|{検査|けんさ}で {不合格|ふごうかく}に なる。|No pasa la inspección.
封|ふう|sello, cierre (de sobre)|{手紙|てがみ}の {封|ふう}を {切|き}る。|Abro el sobre de la carta.
分解|ぶんかい|descomposición, desmontar|{時計|とけい}を {分解|ぶんかい}する。|Desmonto el reloj.
平面|へいめん|plano|{平面|へいめん}の {図|ず}を {描|えが}く。|Dibujo un plano.
並びに|ならびに|así como|^棚
法則|ほうそく|ley (científica)|{自然|しぜん}の {法則|ほうそく}に {従|したが}う。|Sigue las leyes de la naturaleza.
無関係|むかんけい|sin relación|{私|わたし}は その {話|はなし}と {無関係|むかんけい}だ。|No tengo nada que ver con eso.
予感|よかん|presentimiento|{悪|わる}い {予感|よかん}が する。|Tengo un mal presentimiento.
万能|ばんのう|omnipotente, para todo|{彼|かれ}は スポーツ {万能|ばんのう}だ。|Se le dan bien todos los deportes.
恐れる|おそれる|temer|^窒息
成り行き|なりゆき|curso de los hechos|{試合|しあい}の {成り行|なりゆ}きを {見守|みまも}る。|Sigo el curso del partido.
引き上げる|ひきあげる|subir, retirar|{税金|ぜいきん}を {引き上|ひきあ}げる。|Suben los impuestos.
引き下げる|ひきさげる|bajar, reducir|{家賃|やちん}を {引き下|ひきさ}げる。|Bajan el alquiler.
未成年|みせいねん|menor de edad|^除外
喜ばす|よろこばす|alegrar (a alguien)|^喜ぶ
水害|すいがい|daños por inundación|{水害|すいがい}で {橋|はし}が {落|お}ちた。|El puente cayó por la inundación.
震度|しんど|intensidad sísmica|{震度|しんど} {五|ご}の {地震|じしん}。|Un terremoto de intensidad 5.
貧富|ひんぷ|ricos y pobres|{貧富|ひんぷ}の {差|さ}が {広|ひろ}がる。|Crece la brecha entre ricos y pobres.
養子|ようし|hijo adoptivo|{養子|ようし}を {迎|むか}える。|Adopto un hijo.
夏季|かき|temporada de verano|{夏季|かき}は {八時|はちじ}に {開店|かいてん}する。|En verano se abre a las ocho.
円満|えんまん|armonioso|{円満|えんまん}な {夫婦|ふうふ}の {話|はなし}を {引用|いんよう}する。|Cito la historia de un matrimonio armonioso.
解答|かいとう|solución (de un ejercicio)|^空白
学期|がっき|trimestre, semestre|{学期|がっき}の {途中|とちゅう}で {退学|たいがく}を {決心|けっしん}した。|A mitad de curso decidió dejar los estudios.
決心|けっしん|decisión, resolución|^学期
結末|けつまつ|final, desenlace|{小説|しょうせつ}の {結末|けつまつ}に {驚|おどろ}いた。|Me sorprendió el final de la novela.
香水|こうすい|perfume|^匂う
次第|しだい|según, en cuanto|^次第に
深まる|ふかまる|profundizarse|{日韓|にっかん}の {交流|こうりゅう}が {深|ふか}まる。|Se estrecha el intercambio entre Japón y Corea.
正解|せいかい|respuesta correcta|{正解|せいかい}は {三番|さんばん}です。|La respuesta correcta es la tres.
祖先|そせん|antepasados|{祖先|そせん}の {墓|はか}に {花|はな}を {置|お}く。|Pongo flores en la tumba de mis antepasados.
素質|そしつ|aptitud, madera de|{彼|かれ}は {歌手|かしゅ}の {素質|そしつ}が ある。|Tiene madera de cantante.
組む|くむ|formar pareja, cruzar, montar|{友|とも}だちと チームを {組|く}む。|Formo equipo con un amigo.
体格|たいかく|complexión física|{体格|たいかく}の いい {選手|せんしゅ}が {並|なら}ぶ。|Se alinean jugadores fornidos.
退学|たいがく|dejar la escuela|^学期
大喜び|おおよろこび|gran alegría|{合格|ごうかく}の {通知|つうち}に {大喜|おおよろこ}びした。|Me alegré muchísimo con el aprobado.
同窓会|どうそうかい|reunión de antiguos alumnos|^同級生
発明|はつめい|invento|^誰か
舞う|まう|danzar, revolotear|{蝶|ちょう}が {花|はな}の {間|あいだ}を {舞|ま}う。|Las mariposas revolotean entre las flores.
片方|かたほう|uno de los dos|^イヤリング
放題|ほうだい|a voluntad, sin límite|この {店|みせ}は {飲|の}み{放題|ほうだい}だ。|En este local se bebe sin límite.
豊作|ほうさく|buena cosecha|{今年|ことし}は {米|こめ}が {豊作|ほうさく}だ。|Este año hay buena cosecha de arroz.
眠り|ねむり|sueño, dormir|^眠い
無関心|むかんしん|indiferencia|{政治|せいじ}に {無関心|むかんしん}な {人|ひと}が {多|おお}い。|Mucha gente es indiferente a la política.
目的地|もくてきち|lugar de destino|{飛行機|ひこうき}が {離陸|りりく}し、{目的地|もくてきち}へ {向|む}かう。|El avión despega y va hacia su destino.
役場|やくば|ayuntamiento (pueblo)|{村|むら}の {役場|やくば}で {申請|しんせい}する。|Lo solicito en el ayuntamiento del pueblo.
離陸|りりく|despegue|^目的地
損なう|そこなう|dañar, perjudicar|{酒|さけ}は {健康|けんこう}を {損|そこ}なう。|El alcohol daña la salud.
引用|いんよう|cita (de un texto)|^円満
害|がい|daño, perjuicio|^虞
学費|がくひ|gastos de estudios|^食費
苦しめる|くるしめる|hacer sufrir|^苦しい
軽快|けいかい|ligero, ágil|{軽快|けいかい}な リズムで {歩|ある}く。|Camino a un ritmo ligero.
結合|けつごう|unión, enlace|{二|ふた}つの {分子|ぶんし}が {結合|けつごう}する。|Se unen dos moléculas.
券|けん|billete, vale|^前売り
軒|のき|alero|^雨宿り
光線|こうせん|rayo de luz|^差す
差し引き|さしひき|deducción, saldo|{差し引|さしひ}き {千円|せんえん}の {赤字|あかじ}だ。|El saldo es de mil yenes en rojo.
質量|しつりょう|masa|{物|もの}の {質量|しつりょう}を {計算|けいさん}する。|Calculo la masa de un objeto.
実物|じつぶつ|objeto real|{実物|じつぶつ}は {写真|しゃしん}より {大|おお}きい。|El objeto real es más grande que en la foto.
車輪|しゃりん|rueda|{自転車|じてんしゃ}の {車輪|しゃりん}を {直|なお}す。|Arreglo la rueda de la bicicleta.
手配|てはい|preparativos, gestión|タクシーを {手配|てはい}する。|Me encargo de pedir un taxi.
上半身|じょうはんしん|parte superior del cuerpo|{上半身|じょうはんしん}だけ {裸|はだか}に なる。|Se desnuda solo de cintura para arriba.
食費|しょくひ|gasto en comida|{一年間|いちねんかん}の {学費|がくひ}と {食費|しょくひ}。|Los gastos anuales de estudios y comida.
深み|ふかみ|profundidad|^深い
性急|せいきゅう|impaciente, precipitado|{性急|せいきゅう}な {判断|はんだん}は よくない。|No es bueno juzgar con precipitación.
生死|せいし|vida y muerte|^境
増減|ぞうげん|aumento y disminución|{人口|じんこう}の {増減|ぞうげん}を {図表|ずひょう}に する。|Hago un gráfico de los cambios de población.
代名詞|だいめいし|pronombre|{代名詞|だいめいし}の {使|つか}い{方|かた}を {学|まな}ぶ。|Aprendo a usar los pronombres.
通行止め|つうこうどめ|prohibido el paso|{工事|こうじ}で {通行止|つうこうど}めだ。|Está cortado el paso por obras.
停車|ていしゃ|parada (de un vehículo)|{各駅|かくえき}に {停車|ていしゃ}する {電車|でんしゃ}。|Un tren que para en todas las estaciones.
電線|でんせん|cable eléctrico|^火花
答案|とうあん|hoja de examen|{答案|とうあん}に {名前|なまえ}を {書|か}き{忘|わす}れた。|Olvidé poner el nombre en el examen.
同感|どうかん|estar de acuerdo|あなたの {意見|いけん}に {同感|どうかん}だ。|Coincido con tu opinión.
反感|はんかん|antipatía|{彼|かれ}の {態度|たいど}に {反感|はんかん}を {持|も}つ。|Me cae mal su actitud.
反射|はんしゃ|reflexión, reflejo|{光|ひかり}が {鏡|かがみ}に {反射|はんしゃ}する。|La luz se refleja en el espejo.
不快|ふかい|desagradable|^匂う
返信|へんしん|respuesta (carta, correo)|{早|はや}い {返信|へんしん}に {感謝|かんしゃ}する。|Agradezco la pronta respuesta.
本能|ほんのう|instinto|{鳥|とり}は {本能|ほんのう}で {南|みなみ}へ {飛|と}ぶ。|Las aves vuelan al sur por instinto.
無意識|むいしき|inconsciente|{無意識|むいしき}に {爪|つめ}を かむ。|Me muerdo las uñas sin darme cuenta.
無理やり|むりやり|a la fuerza|^無理
目録|もくろく|catálogo|{美術館|びじゅつかん}で {油絵|あぶらえ}の {目録|もくろく}を {買|か}う。|Compro el catálogo de óleos en el museo.
油絵|あぶらえ|pintura al óleo|^目録
予告|よこく|aviso previo|{映画|えいが}の {予告|よこく}を {見|み}る。|Veo el tráiler de la película.
落下|らっか|caída|{石|いし}が {落下|らっか}する {危険|きけん}が ある。|Hay peligro de caída de piedras.
理性|りせい|razón|{怒|いか}りで {理性|りせい}を {失|うしな}う。|Pierdo la razón de rabia.
連れ|つれ|acompañante|^供
宝物|たからもの|tesoro|この {指輪|ゆびわ}は {母|はは}の {宝物|たからもの}だ。|Este anillo es el tesoro de mi madre.
植木|うえき|árbol de jardín, planta en maceta|{庭|にわ}に {種々|しゅじゅ}の {植木|うえき}を {植|う}える。|Planto varios árboles en el jardín.
種々|しゅじゅ|varios, de todo tipo|^植木
建つ|たつ|construirse, alzarse|^理想
縄張り|なわばり|territorio (de alguien)|{猫|ねこ}にも {縄張|なわば}りが ある。|Los gatos también tienen su territorio.
見積もり|みつもり|presupuesto|{工事|こうじ}の {見積|みつ}もりを {出|だ}す。|Doy el presupuesto de la obra.
引きずる|ひきずる|arrastrar|{荷物|にもつ}を ずるずる {引|ひ}きずる。|Arrastro el bulto.
回想|かいそう|recuerdo, evocación|{学生時代|がくせいじだい}を {回想|かいそう}する。|Rememoro mi época de estudiante.
換気|かんき|ventilación|{窓|まど}を {開|あ}けて {換気|かんき}する。|Abro la ventana para ventilar.
献立|こんだて|menú|{今週|こんしゅう}の {献立|こんだて}を {考|かんが}える。|Pienso el menú de la semana.
原始|げんし|primitivo|{原始|げんし}の {人間|にんげん}の {生活|せいかつ}。|La vida del hombre primitivo.
公衆|こうしゅう|público, la gente|{公衆|こうしゅう}の {前|まえ}で {口論|こうろん}する。|Discuten en público.
口論|こうろん|discusión, riña|^公衆
根性|こんじょう|agallas, carácter|{彼|かれ}は {根性|こんじょう}が ある。|Él tiene agallas.
歳暮|せいぼ|regalo de fin de año|^お歳暮
歯車|はぐるま|engranaje|{時計|とけい}の {歯車|はぐるま}が {動|うご}く。|Se mueven los engranajes del reloj.
推理|すいり|deducción|{推理|すいり}の {小説|しょうせつ}が {好|す}きだ。|Me gustan las novelas de misterio.
成年|せいねん|mayoría de edad|{成年|せいねん}に {達|たっ}する。|Alcanzar la mayoría de edad.
送信|そうしん|envío (mensaje)|データを {送信|そうしん}する。|Envío los datos.
束|たば|manojo, fajo|お{札|さつ}の {束|たば}を {数|かぞ}える。|Cuento el fajo de billetes.
体型|たいけい|figura, tipo|スマートな {体型|たいけい}の モデル。|Una modelo de figura esbelta.
値下がり|ねさがり|bajada de precio|{石油|せきゆ}の {値下|ねさ}がりを {待|ま}つ。|Espero a que baje el petróleo.
筒|つつ|tubo, cilindro|{筒|つつ}に {地図|ちず}を {入|い}れる。|Meto el mapa en un tubo.
能率|のうりつ|rendimiento, eficiencia|{仕事|しごと}の {能率|のうりつ}を {上|あ}げる。|Mejoro el rendimiento del trabajo.
筆記|ひっき|tomar notas, escrito|{筆記|ひっき}の {試験|しけん}で {不可|ふか}に なる。|Suspendo el examen escrito.
不可|ふか|no permitido, no apto|^筆記
粉末|ふんまつ|polvo|{粉末|ふんまつ}の {薬|くすり}を {飲|の}む。|Tomo una medicina en polvo.
民話|みんわ|cuento popular|{村|むら}の {民話|みんわ}を {集|あつ}める。|Recopilo cuentos populares del pueblo.
予期|よき|previsión, esperar|{予期|よき}しない {幸運|こううん}に {恵|めぐ}まれた。|Tuve una suerte inesperada.
重複|ちょうふく|duplicación|{名簿|めいぼ}に {重複|ちょうふく}が ある。|Hay duplicados en la lista.
幸運|こううん|buena suerte|^予期
残らず|のこらず|sin dejar nada, todos|^時代
引き取る|ひきとる|recoger, hacerse cargo|{駅|えき}で {荷物|にもつ}を {引き取|ひきと}る。|Recojo el equipaje en la estación.
液|えき|líquido|{透明|とうめい}な {液|えき}が {筒|つつ}から {出|で}る。|Sale un líquido transparente del tubo.
快速|かいそく|rápido (tren)|{快速|かいそく}の {電車|でんしゃ}は {止|と}まらない。|El tren rápido no para.
格|かく|categoría, rango|{店|みせ}の {格|かく}が {違|ちが}う。|Son locales de distinta categoría.
格別|かくべつ|excepcional|{今年|ことし}の {暑|あつ}さは {格別|かくべつ}だ。|El calor de este año es excepcional.
願書|がんしょ|solicitud, instancia|{大学|だいがく}に {願書|がんしょ}を {出|だ}す。|Presento la solicitud a la universidad.
曲線|きょくせん|curva|なめらかな {曲線|きょくせん}を {描|えが}く。|Dibujo una curva suave.
見当|けんとう|estimación, idea aproximada|{金額|きんがく}の {見当|けんとう}が つかない。|No tengo ni idea de la cantidad.
鉱物|こうぶつ|mineral|{山|やま}で {珍|めずら}しい {鉱物|こうぶつ}を とる。|Extraen un mineral raro del monte.
告白|こくはく|confesión, declararse|{好|す}きな {人|ひと}に {告白|こくはく}する。|Me declaro a la persona que me gusta.
湿気|しっけ|humedad|{湿気|しっけ}で {本|ほん}が {傷|いた}む。|La humedad estropea los libros.
出迎え|でむかえ|recibimiento|{空港|くうこう}まで {出迎|でむか}えに {行|い}く。|Voy a recibirlo al aeropuerto.
ついで||de paso, ocasión|ついでに {牛乳|ぎゅうにゅう}も {買|か}って。|De paso, compra leche.
新刊|しんかん|novedad editorial|{新刊|しんかん}の {小説|しょうせつ}を {読|よ}む。|Leo una novela recién publicada.
水力|すいりょく|energía hidráulica|{水力|すいりょく}で {電気|でんき}を {作|つく}る。|Se produce electricidad con agua.
盛る|もる|servir, colmar|{楕円形|だえんけい}の {皿|さら}に {盛|も}る。|Lo sirvo en un plato ovalado.
盛大|せいだい|grandioso, a lo grande|{盛大|せいだい}な パーティーを {開|ひら}く。|Celebran una fiesta por todo lo alto.
憎しみ|にくしみ|odio|^憎む
対比|たいひ|comparación, contraste|{二|ふた}つの {絵|え}を {対比|たいひ}する。|Comparo los dos cuadros.
断然|だんぜん|con diferencia, sin duda|こちらの ほうが {断然|だんぜん} いい。|Este es mejor con diferencia.
知能|ちのう|inteligencia|{猿|さる}は {知能|ちのう}が {高|たか}い。|El mono tiene mucha inteligencia.
直通|ちょくつう|directo (tren, línea)|{東京|とうきょう}へ {直通|ちょくつう}の {電車|でんしゃ}。|Un tren directo a Tokio.
通夜|つや|velatorio|{祖父|そふ}の {通夜|つや}に {出|で}る。|Asisto al velatorio de mi abuelo.
適度|てきど|moderado, adecuado|{適度|てきど}な {運動|うんどう}を する。|Hago ejercicio moderado.
日向|ひなた|lugar soleado|{猫|ねこ}が {日向|ひなた}で {寝|ね}ている。|El gato duerme al sol.
配列|はいれつ|disposición, orden|{席|せき}の {配列|はいれつ}を {変|か}える。|Cambio la disposición de los asientos.
半減|はんげん|reducción a la mitad|{売り上|うりあ}げが {半減|はんげん}した。|Las ventas se redujeron a la mitad.
必然|ひつぜん|inevitable, necesidad|{歴史|れきし}の {必然|ひつぜん}だった。|Era inevitable en la historia.
標本|ひょうほん|espécimen, muestra|{昆虫|こんちゅう}の {標本|ひょうほん}を {作|つく}る。|Hago una colección de insectos.
表裏|ひょうり|las dos caras|{紙|かみ}の {表裏|ひょうり}を {確|たし}かめる。|Compruebo las dos caras del papel.
不規則|ふきそく|irregular|{不規則|ふきそく}な {生活|せいかつ}を やめる。|Dejo la vida irregular.
不通|ふつう|cortado, sin comunicación|{雪|ゆき}で {鉄道|てつどう}が {不通|ふつう}に なる。|El tren queda cortado por la nieve.
不愉快|ふゆかい|desagradable, molesto|{不愉快|ふゆかい}な {思|おも}いを した。|Pasé un mal rato.
浮かべる|うかべる|hacer flotar, esbozar|^微笑
風向き|かざむき|dirección del viento|{風向|かざむ}きが {変|か}わった。|Cambió la dirección del viento.
放置|ほうち|dejar abandonado|{自転車|じてんしゃ}を {放置|ほうち}するな。|No dejes la bici abandonada.
望ましい|のぞましい|deseable|{早|はや}い {解決|かいけつ}が {望|のぞ}ましい。|Es deseable una pronta solución.
有能|ゆうのう|competente, capaz|{彼|かれ}は {有能|ゆうのう}な {社員|しゃいん}だ。|Él es un empleado competente.
裏返し|うらがえし|del revés|^裏返す
来客|らいきゃく|visita, invitado|{今日|きょう}は {来客|らいきゃく}が {多|おお}い。|Hoy hay muchas visitas.
万歳|ばんざい|¡viva!|{優勝|ゆうしょう}だ、{万歳|ばんざい}！|¡Hemos ganado, viva!
王女|おうじょ|princesa|{国|くに}の {王女|おうじょ}が {結婚|けっこん}した。|Se casó la princesa del país.
加減|かげん|grado, ajuste, estado|^いい加減
家主|やぬし|dueño de la casa|{家主|やぬし}に {家賃|やちん}を {払|はら}う。|Pago el alquiler al dueño.
害虫|がいちゅう|insecto dañino|{害虫|がいちゅう}を {退治|たいじ}する。|Acabo con los insectos dañinos.
機関車|きかんしゃ|locomotora|{古|ふる}い {機関車|きかんしゃ}が {走|はし}る。|Circula una locomotora antigua.
吸い込む|すいこむ|aspirar, inhalar|{新鮮|しんせん}な {空気|くうき}を {吸い込|すいこ}む。|Aspiro aire fresco.
恐ろしい|おそろしい|terrible, espantoso|^窒息
勤勉|きんべん|trabajador, aplicado|{日本人|にほんじん}は {勤勉|きんべん}だと いう。|Dicen que los japoneses son trabajadores.
広まる|ひろまる|difundirse|^畑
高熱|こうねつ|fiebre alta|{高熱|こうねつ}で {二日|ふつか} {寝込|ねこ}んだ。|Pasé dos días en cama con fiebre alta.
災い|わざわい|desgracia, calamidad|{口|くち}は {災|わざわ}いの もと。|Por la boca muere el pez.
雑音|ざつおん|ruido, interferencias|{電話|でんわ}に {雑音|ざつおん}が {入|はい}る。|Hay interferencias en el teléfono.
雑談|ざつだん|charla informal|{仕事|しごと}の {前|まえ}に {雑談|ざつだん}する。|Charlamos antes de trabajar.
正門|せいもん|puerta principal|{大学|だいがく}の {正門|せいもん}で {会|あ}う。|Nos vemos en la puerta principal de la universidad.
雪崩|なだれ|avalancha|{雪崩|なだれ}で {道|みち}が ふさがる。|Un alud corta el camino.
代用|だいよう|sustituto|バターの {代用|だいよう}に {油|あぶら}を {使|つか}う。|Uso aceite como sustituto de la mantequilla.
断片|だんぺん|fragmento, retazo|{記憶|きおく}の {断片|だんぺん}を つなぐ。|Uno fragmentos de memoria.
中級|ちゅうきゅう|nivel intermedio|{中級|ちゅうきゅう}の {文法|ぶんぽう}を {終|お}えた。|Acabé la gramática intermedia.
伝わる|つたわる|transmitirse|^鉄砲
やつ||tipo, tío (vulgar)|おもしろい やつだ。|Es un tipo divertido.
当人|とうにん|el interesado|{当人|とうにん}に {直接|ちょくせつ} {聞|き}く。|Se lo pregunto directamente al interesado.
動力|どうりょく|fuerza motriz|{昔|むかし}は {水|みず}が {動力|どうりょく}だった。|Antes la fuerza motriz era el agua.
同姓|どうせい|mismo apellido|{彼|かれ}とは {同姓|どうせい}だが、{他人|たにん}だ。|Tenemos el mismo apellido, pero no somos familia.
日課|にっか|rutina diaria|{犬|いぬ}の {散歩|さんぽ}が {日課|にっか}だ。|Pasear al perro es mi rutina.
抜け出す|ぬけだす|escaparse, escabullirse|{会議|かいぎ}を {抜け出|ぬけだ}す。|Me escabullo de la reunión.
標語|ひょうご|eslogan|{交通安全|こうつうあんぜん}の {標語|ひょうご}を {作|つく}る。|Creo un eslogan de seguridad vial.
貧血|ひんけつ|anemia|{貧血|ひんけつ}で {倒|たお}れた。|Se desmayó por anemia.
文科|ぶんか|letras (rama)|{文科|ぶんか}の {学生|がくせい}に なる。|Seré estudiante de letras.
文脈|ぶんみゃく|contexto|{文脈|ぶんみゃく}から {意味|いみ}を {考|かんが}える。|Deduzco el significado por el contexto.
変換|へんかん|conversión|かなを {漢字|かんじ}に {変換|へんかん}する。|Convierto kana en kanji.
辺り|あたり|alrededores, por ahí|{辺|あた}りは もう {暗|くら}い。|Alrededor ya está oscuro.
返答|へんとう|contestación|{手紙|てがみ}の {返答|へんとう}を {待|ま}つ。|Espero contestación a la carta.
脈|みゃく|pulso, vena|{医者|いしゃ}が {脈|みゃく}を とる。|El médico me toma el pulso.
有毒|ゆうどく|venenoso|この きのこは {有毒|ゆうどく}だ。|Esta seta es venenosa.
冷水|れいすい|agua fría|{冷水|れいすい}で {顔|かお}を {洗|あら}う。|Me lavo la cara con agua fría.
払い|はらい|pago, cuenta|^払う
加わる|くわわる|unirse, añadirse|{新|あたら}しい {仲間|なかま}が {加|くわ}わる。|Se une un nuevo compañero.
疑わしい|うたがわしい|dudoso|^疑う
逆効果|ぎゃくこうか|efecto contrario|{叱|しか}るのは {逆効果|ぎゃくこうか}だ。|Regañar es contraproducente.
後ろ向き|うしろむき|de espaldas, actitud negativa|{後ろ向|うしろむ}きな {考|かんが}えを やめる。|Dejo de pensar en negativo.
誤差|ごさ|margen de error|{計算|けいさん}に {誤差|ごさ}が {出|で}た。|Salió un margen de error en el cálculo.
根気|こんき|perseverancia|{根気|こんき}よく {練習|れんしゅう}する。|Practico con perseverancia.
材木|ざいもく|madera de construcción|{家|いえ}の {材木|ざいもく}を {運|はこ}ぶ。|Llevan la madera para la casa.
実費|じっぴ|coste real|{交通費|こうつうひ}は {実費|じっぴ}で {払|はら}う。|El transporte se paga a coste real.
取り込む|とりこむ|recoger, asimilar|{洗濯物|せんたくもの}を {取り込|とりこ}む。|Recojo la ropa tendida.
修士|しゅうし|máster|{修士|しゅうし}の {論文|ろんぶん}を {書|か}く。|Escribo la tesis de máster.
書き方|かきかた|forma de escribir|{手紙|てがみ}の {書き方|かきかた}を {習|なら}う。|Aprendo a escribir cartas.
申す|もうす|decir, llamarse (humilde)|^申し込む
装う|よそおう|fingir, vestirse|{平気|へいき}を {装|よそお}う。|Finjo que no me importa.
多忙|たぼう|muy ocupado|{多忙|たぼう}な {毎日|まいにち}を {送|おく}る。|Llevo una vida muy ocupada.
体裁|ていさい|apariencia, formato|{書類|しょるい}の {体裁|ていさい}を {整|ととの}える。|Arreglo el formato del documento.
仲人|なこうど|casamentero|{上司|じょうし}に {仲人|なこうど}を {頼|たの}む。|Le pido al jefe que haga de casamentero.
日誌|にっし|diario de trabajo|{実験|じっけん}の {日誌|にっし}を つける。|Llevo un diario de los experimentos.
不順|ふじゅん|irregular, inestable (clima)|{天候|てんこう} {不順|ふじゅん}で {野菜|やさい}が {高|たか}い。|La verdura está cara por el tiempo inestable.
風力|ふうりょく|energía eólica|{風力|ふうりょく}で {発電|はつでん}する。|Se genera electricidad eólica.
並行|へいこう|en paralelo, simultáneo|{二|ふた}つの {仕事|しごと}を {並行|へいこう}して {進|すす}める。|Llevo dos trabajos en paralelo.
放つ|はなつ|soltar, despedir|{花|はな}が {甘|あま}い {香|かお}りを {放|はな}つ。|La flor desprende un aroma dulce.
命中|めいちゅう|dar en el blanco|{矢|や}が {的|まと}に {命中|めいちゅう}した。|La flecha dio en el blanco.
有限|ゆうげん|limitado, finito|{石油|せきゆ}は {有限|ゆうげん}な {資源|しげん}だ。|El petróleo es un recurso limitado.
陽気|ようき|alegre; tiempo (clima)|{陽気|ようき}な {歌|うた}を {歌|うた}う。|Canto una canción alegre.
論理的|ろんりてき|lógico|^思考
腕前|うでまえ|destreza, habilidad|{料理|りょうり}の {腕前|うでまえ}を {見|み}せる。|Demuestro mi mano en la cocina.
寄贈|きぞう|donación|{学校|がっこう}に {本|ほん}を {寄贈|きぞう}する。|Dono libros a la escuela.
年表|ねんぴょう|cronología|{歴史|れきし}の {年表|ねんぴょう}を {覚|おぼ}える。|Memorizo la cronología histórica.
予言|よげん|profecía|{予言|よげん}が {当|あ}たった。|Se cumplió la profecía.
効き目|ききめ|efecto (de un remedio)|この {薬|くすり}は {効き目|ききめ}が ある。|Esta medicina hace efecto.
逆さ|さかさ|al revés, boca abajo|{瓶|びん}を {逆|さか}さに する。|Pongo la botella boca abajo.
根っこ|ねっこ|raíz (coloquial)|{草|くさ}を {根|ね}っこから {抜|ぬ}く。|Arranco la hierba de raíz.
平行|へいこう|paralelo|{二本|にほん}の {線|せん}は {平行|へいこう}だ。|Las dos líneas son paralelas.
囲い|かこい|cerco, valla|{庭|にわ}の {囲|かこ}いを {直|なお}す。|Arreglo la valla del jardín.
演ずる|えんずる|interpretar (un papel)|{悪役|あくやく}を {演|えん}ずる。|Interpreto al malo.
快い|こころよい|agradable|{快|こころよ}い {風|かぜ}が {吹|ふ}く。|Sopla una brisa agradable.
快晴|かいせい|cielo despejado|{明日|あした}は {快晴|かいせい}に なる。|Mañana estará despejado.
看病|かんびょう|cuidar a un enfermo|{母|はは}の {看病|かんびょう}を する。|Cuido a mi madre enferma.
苦心|くしん|esfuerzo, desvelo|{父|ちち}の {苦心|くしん}の {作|さく}だ。|Es fruto del esfuerzo de mi padre.
航空便|こうくうびん|correo aéreo|{手紙|てがみ}を {航空便|こうくうびん}で {送|おく}る。|Mando la carta por avión.
収まる|おさまる|calmarse, caber|{怒|いか}りが {収|おさ}まる。|Se calma la ira.
初歩|しょほ|primeros pasos, nociones|{将棋|しょうぎ}を {初歩|しょほ}から {学|まな}ぶ。|Aprendo shōgi desde lo más básico.
水蒸気|すいじょうき|vapor de agua|{鍋|なべ}から {水蒸気|すいじょうき}が {出|で}る。|Sale vapor de la olla.
説教|せっきょう|sermón|{父|ちち}の {説教|せっきょう}は {長|なが}い。|Los sermones de mi padre son largos.
続出|ぞくしゅつ|sucederse, aparecer uno tras otro|けが{人|にん}が {続出|ぞくしゅつ}した。|Hubo un herido tras otro.
断じて|だんじて|rotundamente|うそでは {断|だん}じて ない。|Rotundamente no es mentira.
断水|だんすい|corte de agua|{工事|こうじ}で {断水|だんすい}する。|Cortan el agua por obras.
断定|だんてい|afirmación tajante|{原因|げんいん}は まだ {断定|だんてい}できない。|Aún no se puede afirmar la causa.
追い出す|おいだす|echar, expulsar|{野良犬|のらいぬ}を {庭|にわ}から {追い出|おいだ}す。|Echo al perro callejero del jardín.
逃れる|のがれる|escapar, librarse|{危険|きけん}から {逃|のが}れる。|Escapo del peligro.
熱湯|ねっとう|agua hirviendo|{熱湯|ねっとう}で やけどを した。|Me quemé con agua hirviendo.
年賀|ねんが|felicitación de Año Nuevo|{年賀|ねんが}の はがきを {書|か}く。|Escribo postales de Año Nuevo.
服用|ふくよう|tomar (medicamento)|{食後|しょくご}に {服用|ふくよう}する {薬|くすり}。|Una medicina que se toma tras comer.
分量|ぶんりょう|cantidad, dosis|{砂糖|さとう}の {分量|ぶんりょう}を {量|はか}る。|Mido la cantidad de azúcar.
聞き取り|ききとり|comprensión oral|{聞き取|ききと}りの {試験|しけん}を {受|う}ける。|Hago el examen de comprensión oral.
洋酒|ようしゅ|licor occidental|{棚|たな}に {洋酒|ようしゅ}が {並|なら}ぶ。|En el estante hay licores occidentales.
用いる|もちいる|utilizar|{辞書|じしょ}を {用|もち}いて {訳|やく}す。|Traduzco usando el diccionario.
人影|ひとかげ|silueta, figura humana|{窓|まど}に {人影|ひとかげ}が {見|み}えた。|Se vio una silueta en la ventana.
休息|きゅうそく|descanso|{十分|じゅっぷん}{間|かん}の {休息|きゅうそく}を とる。|Me tomo diez minutos de descanso.
禁物|きんもつ|cosa prohibida, tabú|{病人|びょうにん}に {酒|さけ}は {禁物|きんもつ}だ。|El alcohol está prohibido para un enfermo.
空想|くうそう|fantasía, imaginación|{子|こ}どもは {空想|くうそう}が {好|す}きだ。|A los niños les gusta la fantasía.
のびのび||libremente, a sus anchas|{田舎|いなか}で のびのび {育|そだ}つ。|Crece a sus anchas en el campo.
心得|こころえ|conocimientos, normas|{茶道|さどう}の {心得|こころえ}が ある。|Tengo nociones de ceremonia del té.
先入観|せんにゅうかん|prejuicio|{先入観|せんにゅうかん}を {捨|す}てる。|Me quito los prejuicios.
背骨|せぼね|columna vertebral|{背骨|せぼね}を まっすぐに する。|Pongo recta la columna.
白衣|はくい|bata blanca|{医者|いしゃ}の {白衣|はくい}は {清潔|せいけつ}だ。|La bata del médico está limpia.
発育|はついく|desarrollo físico|{赤|あか}ちゃんの {発育|はついく}が いい。|El bebé se desarrolla bien.
暴れる|あばれる|alborotar, forcejear|^陰謀
戻す|もどす|devolver, poner en su sitio|^ビデオテープ
ありのまま||tal como es|ありのまま {話|はな}して ほしい。|Quiero que me lo cuentes tal como es.
有様|ありさま|estado, situación|ひどい {有様|ありさま}だった。|Era un estado lamentable.
前払い|まえばらい|pago por adelantado|{代金|だいきん}は {前払|まえばら}いです。|Se paga por adelantado.
加える|くわえる|añadir|{塩|しお}を {少|すこ}し {加|くわ}える。|Añado un poco de sal.
丸み|まるみ|redondez|^丸い
採集|さいしゅう|recolección|{昆虫|こんちゅう}を {採集|さいしゅう}する。|Recolecto insectos.
社交|しゃこう|vida social|{社交|しゃこう}の {場|ば}に {出|で}る。|Voy a actos sociales.
初級|しょきゅう|nivel elemental|{初級|しょきゅう}の クラスに {入|はい}る。|Entro en la clase elemental.
身近|みぢか|cercano, familiar|{身近|みぢか}な {例|れい}を あげる。|Pongo un ejemplo cercano.
星座|せいざ|constelación|{冬|ふゆ}の {星座|せいざ}を {探|さが}す。|Busco las constelaciones de invierno.
いたす||hacer (humilde)|^ご馳走
同性|どうせい|mismo sexo|{同性|どうせい}の {友|とも}だちに {相談|そうだん}する。|Lo hablo con un amigo de mi mismo sexo.
発送|はっそう|envío|{商品|しょうひん}を {発送|はっそう}する。|Envío la mercancía.
反する|はんする|ir en contra de|{期待|きたい}に {反|はん}する {結果|けっか}だった。|El resultado fue contrario a lo esperado.
浮気|うわき|infidelidad|{夫|おっと}の {浮気|うわき}を {許|ゆる}す。|Perdono la infidelidad de mi marido.
明け方|あけがた|al amanecer|{明け方|あけがた}に {目|め}が {覚|さ}めた。|Me desperté al amanecer.
草木|くさき|plantas y árboles|{山|やま}の {草木|くさき}を {守|まも}る。|Proteger las plantas del monte.
まれ||raro, poco frecuente|これは まれな {病気|びょうき}だ。|Es una enfermedad rara.
決まり|きまり|regla, norma|^決める
そもそも||para empezar, en origen|そもそも なぜ {行|い}ったの？|Para empezar, ¿por qué fuiste?
一昔|ひとむかし|una década, hace tiempo|{一昔|ひとむかし} {前|まえ}の {流行|りゅうこう}だ。|Es una moda de hace una década.
押し付ける|おしつける|imponer, apretar contra|{仕事|しごと}を {人|ひと}に {押し付|おしつ}ける。|Le endosa el trabajo a otro.
横顔|よこがお|perfil|{彼女|かのじょ}の {横顔|よこがお}は {美|うつく}しい。|Tiene un bonito perfil.
温帯|おんたい|zona templada|{日本|にほん}は {温帯|おんたい}に ある。|Japón está en la zona templada.
改めて|あらためて|de nuevo, en otra ocasión|^怠惰
人通り|ひとどおり|tránsito de gente|{夜|よる}は {人通|ひとどお}りが {少|すく}ない。|De noche pasa poca gente.
弾む|はずむ|rebotar, animarse|{友|とも}との {会話|かいわ}が {弾|はず}む。|La conversación con mi amigo se anima.
文通|ぶんつう|correspondencia por carta|{外国|がいこく}の {友|とも}と {文通|ぶんつう}する。|Me escribo con un amigo extranjero.
方位|ほうい|punto cardinal|{地図|ちず}で {方位|ほうい}を {確|たし}かめる。|Compruebo la orientación en el mapa.
痛ましい|いたましい|doloroso, trágico|^頭
衣食住|いしょくじゅう|vestido, comida y vivienda|{衣食住|いしょくじゅう}に {困|こま}らない。|No me falta lo básico para vivir.
見違える|みちがえる|no reconocer, estar irreconocible|{町|まち}が {見違|みちが}えるほど {変|か}わった。|La ciudad está irreconocible.
現住所|げんじゅうしょ|domicilio actual|{現住所|げんじゅうしょ}を {記|しる}す。|Anoto mi domicilio actual.
現像|げんぞう|revelado (fotografía)|フィルムを {現像|げんぞう}する。|Revelo la película.
混同|こんどう|confundir dos cosas|{夢|ゆめ}と {現実|げんじつ}を {混同|こんどう}する。|Confundir sueño y realidad.
歳末|さいまつ|fin de año|{歳末|さいまつ}は どの {店|みせ}も {込|こ}む。|A fin de año se llenan las tiendas.
三流|さんりゅう|de tercera, mediocre|{三流|さんりゅう}の {映画|えいが}だった。|Fue una película mediocre.
手遅れ|ておくれ|demasiado tarde|{今|いま}からでは {手遅|ておく}れだ。|Ya es demasiado tarde.
図表|ずひょう|gráfico|^増減
探究|たんきゅう|indagación, estudio profundo|{真理|しんり}を {探究|たんきゅう}する。|Indago en busca de la verdad.
とうてい||de ninguna manera, imposible|{一人|ひとり}では とうてい {無理|むり}だ。|Para uno solo es imposible.
富む|とむ|abundar en|この {国|くに}は {資源|しげん}に {富|と}む。|Este país abunda en recursos.
捕る|とる|capturar, atrapar|{網|あみ}で {魚|さかな}を {捕|と}る。|Pesco con red.
無知|むち|ignorancia|{自分|じぶん}の {無知|むち}を {恥|は}じる。|Me avergüenzo de mi ignorancia.
入れ歯|いれば|dentadura postiza|{祖父|そふ}は {入れ歯|いれば}だ。|Mi abuelo lleva dentadura postiza.
遠方|えんぽう|lugar lejano|{遠方|えんぽう}から {客|きゃく}が {来|き}た。|Vino un invitado de lejos.
海産物|かいさんぶつ|productos marinos|{港|みなと}で {海産物|かいさんぶつ}を {買|か}う。|Compro productos del mar en el puerto.
空腹|くうふく|hambre, estómago vacío|{空腹|くうふく}で {眠|ねむ}れない。|No puedo dormir del hambre.
決め付ける|きめつける|dar por sentado|{犯人|はんにん}だと {決め付|きめつ}けるな。|No des por sentado que es el culpable.
時報|じほう|señal horaria|ラジオの {時報|じほう}が {鳴|な}る。|Suena la señal horaria de la radio.
祝電|しゅくでん|telegrama de felicitación|{友|とも}に {祝電|しゅくでん}を {打|う}つ。|Mando un telegrama de felicitación.
体積|たいせき|volumen (medida)|{箱|はこ}の {体積|たいせき}を {求|もと}める。|Calculo el volumen de la caja.
台無し|だいなし|echado a perder|{雨|あめ}で {旅行|りょこう}が {台無|だいな}しだ。|La lluvia arruinó el viaje.
中性|ちゅうせい|neutro|{中性|ちゅうせい}の {洗剤|せんざい}を {使|つか}う。|Uso detergente neutro.
避暑|ひしょ|veranear en lugar fresco|{夏|なつ}は {高原|こうげん}へ {避暑|ひしょ}に {行|い}く。|En verano voy al altiplano huyendo del calor.
方角|ほうがく|dirección, orientación|{方角|ほうがく}が {分|わ}からない。|No sé en qué dirección es.
名付ける|なづける|poner nombre|{子犬|こいぬ}を ポチと {名付|なづ}ける。|Llamo Pochi al cachorro.
裏表|うらおもて|cara y revés|{彼|かれ}は {裏表|うらおもて}の ない {人|ひと}だ。|Es una persona sin dobleces.
塩水|しおみず|agua salada|{野菜|やさい}を {塩水|しおみず}に つける。|Dejo la verdura en agua salada.
口数|くちかず|cuánto se habla, número de bocas|{彼|かれ}は {口数|くちかず}が {少|すく}ない。|Él habla poco.
尊い|とうとい|valioso, venerable|{命|いのち}は {尊|とうと}い。|La vida es valiosa.
感ずる|かんずる|sentir (formal)|^神秘
海流|かいりゅう|corriente marina|{海流|かいりゅう}が {船|ふね}を {運|はこ}ぶ。|La corriente marina arrastra el barco.
泣き声|なきごえ|llanto|{子|こ}どもの {泣き声|なきごえ}が する。|Se oye llorar a un niño.
見渡す|みわたす|contemplar, abarcar con la vista|{丘|おか}から {海|うみ}を {見渡|みわた}す。|Contemplo el mar desde la colina.
減点|げんてん|quitar puntos|{漢字|かんじ}の ミスで {減点|げんてん}された。|Me quitaron puntos por un fallo de kanji.
済ます|すます|terminar, arreglárselas|^済ませる
追突|ついとつ|choque por detrás|トラックに {追突|ついとつ}された。|Un camión me dio por detrás.
複写|ふくしゃ|copia, duplicado|{書類|しょるい}を {複写|ふくしゃ}する。|Hago copia de los documentos.
流行歌|りゅうこうか|canción de moda|{古|ふる}い {流行歌|りゅうこうか}を {歌|うた}う。|Canto una canción que estuvo de moda.
連想|れんそう|asociación de ideas|{桜|さくら}から {春|はる}を {連想|れんそう}する。|El cerezo me hace pensar en la primavera.
例え|たとえ|ejemplo, símil|^例えば
たとえ||aunque, incluso si|たとえ {負|ま}けても {悔|く}いは ない。|Aunque pierda, no me arrepiento.
とりわけ||sobre todo, en especial|{果物|くだもの}、とりわけ {桃|もも}が {好|す}きだ。|Me gusta la fruta, sobre todo el melocotón.
越す|こす|sobrepasar, mudarse|^転勤
演じる|えんじる|actuar, interpretar|^主役
果たす|はたす|cumplir, llevar a cabo|^職務
漢文|かんぶん|chino clásico|{漢文|かんぶん}と {漢語|かんご}を {学|まな}ぶ。|Estudio chino clásico y palabras de origen chino.
漢語|かんご|palabra de origen chino|^漢文
ささやか||modesto, pequeño|ささやかな {贈り物|おくりもの}です。|Es un regalo modesto.
実話|じつわ|historia real|この {映画|えいが}は {実話|じつわ}だ。|Esta película es una historia real.
秋風|あきかぜ|viento de otoño|{秋風|あきかぜ}が {吹|ふ}き{始|はじ}めた。|Empezó a soplar el viento de otoño.
心当たり|こころあたり|idea, pista|{犯人|はんにん}に {心当|こころあ}たりが ある。|Tengo una idea de quién fue.
逃げ出す|にげだす|echar a correr, huir|{猿|さる}が おりから {逃げ出|にげだ}した。|El mono se escapó de la jaula.
不平|ふへい|queja, descontento|{不平|ふへい}ばかり {言|い}う。|No hace más que quejarse.
はちまき||cinta para la frente|{頭|あたま}に はちまきを しめる。|Me ato una cinta a la frente.
害する|がいする|perjudicar, dañar|^虞
横文字|よこもじ|escritura occidental|{横文字|よこもじ}の {看板|かんばん}が {多|おお}い。|Hay muchos rótulos en letras occidentales.
見物人|けんぶつにん|espectador, curioso|{祭|まつ}りの {見物人|けんぶつにん}が {多|おお}い。|Hay muchos espectadores en la fiesta.
手数|てすう|molestia, trabajo|お{手数|てすう}を かけます。|Perdone la molestia.
信ずる|しんずる|creer (formal)|^信じる
人殺し|ひとごろし|asesino, asesinato|{人殺|ひとごろ}しの {話|はなし}は {怖|こわ}い。|Las historias de asesinos dan miedo.
善悪|ぜんあく|el bien y el mal|{善悪|ぜんあく}の {区別|くべつ}が つく。|Distingue el bien del mal.
待ち遠しい|まちどおしい|esperado con impaciencia|{夏休|なつやす}みが {待ち遠|まちどお}しい。|Estoy deseando que lleguen las vacaciones.
点火|てんか|encendido|ガスに {点火|てんか}する。|Enciendo el gas.
閉じこもる|とじこもる|encerrarse|^目
無能|むのう|incompetente|{無能|むのう}な {上司|じょうし}に {悩|なや}む。|Sufro a un jefe incompetente.
野性|やせい|naturaleza salvaje|{野性|やせい}の {猿|さる}が {出|で}る。|Aparecen monos salvajes.
替わる|かわる|ser sustituido|^替え玉
散々|さんざん|terriblemente, muy mal|{今日|きょう}は {散々|さんざん}な {日|ひ}だった。|Hoy ha sido un día horrible.
言い換える|いいかえる|decir con otras palabras|{易|やさ}しい {言葉|ことば}に {言い換|いいか}える。|Lo digo con palabras más fáciles.
無害|むがい|inofensivo|この {虫|むし}は {無害|むがい}だ。|Este bicho es inofensivo.
遠ざかる|とおざかる|alejarse|^遠い
願う|ねがう|desear, rogar|^永久
見合わせる|みあわせる|suspender, mirarse|{雨|あめ}で {出発|しゅっぱつ}を {見合|みあ}わせる。|Aplazamos la salida por la lluvia.
交わる|まじわる|cruzarse, relacionarse|{二本|にほん}の {道|みち}が {交|まじ}わる。|Se cruzan dos caminos.
交差|こうさ|cruce, intersección|{線路|せんろ}と {道|みち}が {交差|こうさ}する。|La vía y el camino se cruzan.
広める|ひろめる|difundir|^思想
いたるところ||por todas partes|{町|まち}の いたるところに {花|はな}が ある。|Hay flores por toda la ciudad.
照る|てる|brillar (el sol)|^月光
食い止める|くいとめる|frenar, contener|{病気|びょうき}の {広|ひろ}がりを {食い止|くいと}める。|Frenar la expansión de la enfermedad.
身の上|みのうえ|circunstancias personales|{彼|かれ}の {身の上|みのうえ}を {聞|き}く。|Escucho la historia de su vida.
適量|てきりょう|cantidad adecuada|{塩|しお}を {適量|てきりょう} {入|い}れる。|Echo sal al gusto.
突っ込む|つっこむ|meter, profundizar|ポケットに {手|て}を {突っ込|つっこ}む。|Me meto las manos en los bolsillos.
絡む|からむ|enredarse, tener que ver|{糸|いと}が {絡|から}んで {切|き}れた。|El hilo se enredó y se rompió.
裏通り|うらどおり|calle trasera|{表通|おもてどお}りから {裏通|うらどお}りに {入|はい}る。|De la calle principal me meto por una trasera.
表通り|おもてどおり|calle principal|^裏通り
冷やかす|ひやかす|burlarse, mirar sin comprar|{友|とも}だちに {冷|ひ}やかされた。|Mis amigos se burlaron de mí.
行き違い|いきちがい|cruzarse sin verse, malentendido|{行き違|いきちが}いで {会|あ}えなかった。|Nos cruzamos y no nos vimos.
若々しい|わかわかしい|juvenil|{祖母|そぼ}は {若々|わかわか}しい。|Mi abuela se conserva joven.
つまり||es decir|{母|はは}の {妹|いもうと}、つまり おばだ。|La hermana de mi madre, es decir, mi tía.
悪事|あくじ|mala acción|{悪事|あくじ}を {働|はたら}く。|Comete fechorías.
顔つき|かおつき|expresión, cara|^顔
久しい|ひさしい|hace mucho tiempo|^久しぶり
終着駅|しゅうちゃくえき|estación terminal|{終着駅|しゅうちゃくえき}で {降|お}りる。|Me bajo en la estación terminal.
情け|なさけ|compasión, clemencia|{人|ひと}の {情|なさ}けに {助|たす}けられる。|Me salva la compasión de la gente.
真心|まごころ|sinceridad, de corazón|{真心|まごころ}を こめて {作|つく}る。|Lo hago de corazón.
暴風雨|ぼうふうう|tempestad|{暴風雨|ぼうふうう}で {船|ふね}が {出|で}ない。|Con la tempestad no salen barcos.
無意味|むいみ|sin sentido|{無意味|むいみ}な {争|あらそ}いだ。|Es una pelea sin sentido.
無色|むしょく|incoloro|{水|みず}は {無色|むしょく}だ。|El agua es incolora.
草食|そうしょく|herbívoro|{牛|うし}は {草食|そうしょく}の {動物|どうぶつ}だ。|La vaca es un animal herbívoro.
禁ずる|きんずる|prohibir (formal)|^憲法
禁酒|きんしゅ|dejar el alcohol|{父|ちち}は {禁酒|きんしゅ}している。|Mi padre ha dejado el alcohol.
作り上げる|つくりあげる|crear, terminar de hacer|{一人|ひとり}で {店|みせ}を {作り上|つくりあ}げた。|Creó la tienda él solo.
似合い|にあい|que pega, bien avenidos|^似合う
赤飯|せきはん|arroz con judías rojas (festivo)|^祝い
湯気|ゆげ|vapor, vaho|{鍋|なべ}から {湯気|ゆげ}が {立|た}つ。|Sale vaho de la olla.
逃がす|にがす|dejar escapar|^逃げる
二流|にりゅう|de segunda categoría|{彼|かれ}は {二流|にりゅう}の {選手|せんしゅ}だ。|Es un jugador de segunda.
物音|ものおと|ruido|{夜中|よなか}に {物音|ものおと}が した。|Se oyó un ruido por la noche.
見習い|みならい|aprendiz|{大工|だいく}の {見習|みなら}いに なる。|Entro de aprendiz de carpintero.
対する|たいする|frente a, respecto a|^訴訟
苦笑い|にがわらい|sonrisa forzada|{失敗|しっぱい}して {苦笑|にがわら}いする。|Fallo y sonrío con resignación.
差し出す|さしだす|tender, presentar|{名刺|めいし}を {差し出|さしだ}す。|Tiendo mi tarjeta.
実る|みのる|dar fruto|{不断|ふだん}の {努力|どりょく}が {実|みの}る。|El esfuerzo constante da fruto.
申し出る|もうしでる|ofrecerse, solicitar|{手伝|てつだ}いを {申し出|もうしで}る。|Me ofrezco a ayudar.
冬眠|とうみん|hibernación|{熊|くま}は {冬眠|とうみん}する。|Los osos hibernan.
犯す|おかす|cometer (un delito)|{罪|つみ}を {犯|おか}す。|Cometer un delito.
文語|ぶんご|lengua literaria|^口語
平方|へいほう|al cuadrado (superficie)|{十|じゅっ} {平方|へいほう} メートルの {部屋|へや}。|Una habitación de diez metros cuadrados.
命ずる|めいずる|ordenar, mandar|^謹慎
話し込む|はなしこむ|charlar largo rato|{友|とも}と {夜遅|よるおそ}くまで {話し込|はなしこ}む。|Charlo con un amigo hasta tarde.
恐る恐る|おそるおそる|con temor, tímidamente|{恐る恐|おそるおそ}る {扉|とびら}を {開|あ}けた。|Abrí la puerta con temor.
暗示|あんじ|insinuación, sugestión|その {夢|ゆめ}は {何|なに}かを {暗示|あんじ}する。|Ese sueño insinúa algo.
雨戸|あまど|contraventana|{台風|たいふう}の {前|まえ}に {雨戸|あまど}を {閉|し}める。|Cierro las contraventanas antes del tifón.
見苦しい|みぐるしい|feo de ver, indecoroso|{見苦|みぐる}しい {言い訳|いいわけ}は やめろ。|Déjate de excusas lamentables.
差し支える|さしつかえる|causar inconveniente|{差し支|さしつか}えなければ お{名前|なまえ}を。|Si no tiene inconveniente, su nombre.
差し支え|さしつかえ|inconveniente|{飲|の}みすぎると {仕事|しごと}に {差し支|さしつか}える。|Beber demasiado afecta al trabajo.
船便|ふなびん|correo marítimo|{荷物|にもつ}を {船便|ふなびん}で {送|おく}る。|Mando el paquete por barco.
前触れ|まえぶれ|presagio, aviso|これは {地震|じしん}の {前触|まえぶ}れだ。|Esto es presagio de un terremoto.
息切れ|いきぎれ|quedarse sin aliento|{階段|かいだん}で {息切|いきぎ}れした。|Me quedé sin aliento en la escalera.
大文字|おおもじ|mayúscula|{名前|なまえ}は {大文字|おおもじ}で {書|か}く。|El nombre se escribe en mayúsculas.
適する|てきする|ser adecuado|この {土地|とち}は {米|べい}{作|づく}りに {適|てき}する。|Esta tierra es apta para el arroz.
当たる|あたる|acertar, chocar, corresponder|^矢
不得意|ふとくい|punto flaco, no dársele bien|{私|わたし}は {料理|りょうり}が {不得意|ふとくい}だ。|No se me da bien cocinar.
見ず知らず|みずしらず|completo desconocido|{見ず知|みずし}らずの {人|ひと}に {助|たす}けられた。|Me ayudó un completo desconocido.
逃げ道|にげみち|escapatoria|もう {逃げ道|にげみち}は ない。|Ya no hay escapatoria.
お参り|おまいり|visita a un templo|^参る
表す|あらわす|expresar, representar|^敬意
春分|しゅんぶん|equinoccio de primavera|{春分|しゅんぶん}と {秋分|しゅうぶん}は {祝日|しゅくじつ}だ。|Los equinoccios son festivos.
秋分|しゅうぶん|equinoccio de otoño|^春分
八つ当たり|やつあたり|pagarlo con otros|{弟|おとうと}に {八つ当|やつあ}たりする。|La pago con mi hermano.
名案|めいあん|buena idea|それは {名案|めいあん}だ。|Esa es una buena idea.
そよ風|そよかぜ|brisa suave|そよ{風|かぜ}が {木|こ}の{葉|は}を {揺|ゆ}らす。|La brisa mece las hojas.
横道|よこみち|calle lateral, desvío|{話|はなし}が {横道|よこみち}に それる。|La conversación se desvía.
楽天的|らくてんてき|optimista, despreocupado|{彼|かれ}は {楽天的|らくてんてき}な {性格|せいかく}だ。|Es de carácter optimista.
食い違う|くいちがう|discrepar|{二人|ふたり}の {話|はなし}が {食い違|くいちが}う。|Sus versiones no coinciden.
迷信|めいしん|superstición|それは ただの {迷信|めいしん}だ。|Eso es pura superstición.
冷え込む|ひえこむ|refrescar mucho|{今夜|こんや}は {冷え込|ひえこ}むそうだ。|Dicen que esta noche refrescará mucho.
木枯らし|こがらし|viento frío de invierno|{木枯|こが}らしが {吹|ふ}く {季節|きせつ}。|La estación del viento frío.
表札|ひょうさつ|placa en la puerta|{門|もん}に {表札|ひょうさつ}を {出|だ}す。|Pongo la placa en la puerta.
話し声|はなしごえ|voces, gente hablando|{廊下|ろうか}から {話し声|はなしごえ}が する。|Se oye hablar en el pasillo.
関する|かんする|relativo a|{環境|かんきょう}に {関|かん}する {本|ほん}。|Un libro sobre el medio ambiente.
合わす|あわす|juntar, combinar|^ピント
思い切る|おもいきる|decidirse, renunciar|^思い切り
似せる|にせる|imitar|^双子
授ける|さずける|otorgar|^爵位
春夏秋冬|しゅんかしゅうとう|primavera, verano, otoño e invierno|{春夏秋冬|しゅんかしゅうとう}の {花|はな}を {植|う}える。|Planto flores de las cuatro estaciones.
心がけ|こころがけ|actitud, disposición|^心
心がける|こころがける|procurar, tener presente|^心
行き渡る|いきわたる|llegar a todos|お{茶|ちゃ}が {全員|ぜんいん}に {行き渡|いきわた}る。|El té llega a todos.
枯れ木|かれき|árbol seco|{枯れ木|かれき}に {雪|ゆき}が {積|つ}もる。|La nieve se posa en los árboles secos.
丸々|まるまる|por completo, rechoncho|{丸々|まるまる} {一|いっ}か{月|げつ} {休|やす}んだ。|Descansé un mes entero.
無性に|むしょうに|irresistiblemente|{無性|むしょう}に {甘|あま}い {物|もの}が {食|た}べたい。|Me muero por algo dulce.
一通り|ひととおり|en líneas generales, por encima|{書類|しょるい}に {一通|ひととお}り {目|め}を {通|とお}す。|Echo un vistazo general a los papeles.
次いで|ついで|a continuación|{次|つ}いで {社長|しゃちょう}が {挨拶|あいさつ}した。|A continuación habló el presidente.
小数点|しょうすうてん|coma decimal|{小数点|しょうすうてん}の {位置|いち}を まちがえる。|Me equivoco con la coma decimal.
心強い|こころづよい|tranquilizador|{君|きみ}が いると {心強|こころづよ}い。|Contigo me siento más seguro.
身なり|みなり|aspecto, indumentaria|{身|み}なりを {整|ととの}える。|Me arreglo la ropa.
探る|さぐる|tantear, sondear|^発端
突き当たる|つきあたる|llegar al fondo, chocar|^突き当たり
落第|らくだい|suspender, repetir curso|{大学|だいがく}{受験|じゅけん}に {落第|らくだい}した。|Suspendí el acceso a la universidad.
受け持ち|うけもち|a cargo de|{私|わたし}の {受け持|うけも}ちは {一|いっ}{組|くみ}だ。|Tengo a mi cargo el grupo 1.
受け持つ|うけもつ|encargarse de (una clase)|{新|あたら}しい クラスを {受け持|うけも}つ。|Me encargo de una nueva clase.
見過ごす|みすごす|pasar por alto|{小|ちい}さな {変化|へんか}を {見過|みす}ごす。|Paso por alto un pequeño cambio.
囲う|かこう|cercar, rodear|{正|ただ}しい {答|こた}えを {丸|まる}で {囲|かこ}う。|Rodeo con un círculo la respuesta correcta.
逆らう|さからう|oponerse, contrariar|{親|おや}に {逆|さか}らう {年頃|としごろ}だ。|Está en la edad de llevar la contraria.
のこぎり||sierra|のこぎりで {木|き}を {切|き}る。|Corto madera con la sierra.
近づける|ちかづける|acercar|{可燃物|かねんぶつ}を {火|ひ}に {近|ちか}づけるな。|No acerques combustibles al fuego.
見晴らし|みはらし|vista, panorámica|この {丘|おか}は {見晴|みは}らしが いい。|Esta colina tiene buenas vistas.
見落とす|みおとす|no advertir, pasar por alto|まちがいを {見落|みお}とした。|No vi el error.
乗り出す|のりだす|embarcarse en, asomarse|{窓|まど}から {体|からだ}を {乗り出|のりだ}す。|Me asomo por la ventana.
しみる||calar, escocer|^しみ
伝う|つたう|deslizarse por|^マスコミ
例文|れいぶん|frase de ejemplo|{辞書|じしょ}の {例文|れいぶん}を {写|うつ}す。|Copio las frases de ejemplo del diccionario.
連なる|つらなる|extenderse en fila|{山|やま}が {遠|とお}くまで {連|つら}なる。|Las montañas se extienden a lo lejos.
束ねる|たばねる|atar en un haz|{髪|かみ}を ひもで {束|たば}ねる。|Me recojo el pelo con un cordón.
貸し切り|かしきり|reservado en exclusiva|{今夜|こんや}は {店|みせ}が {貸し切|かしき}りだ。|Esta noche el local está reservado.
長続き|ながつづき|durar, tener continuidad|{何|なに}を しても {長続|ながつづ}きしない。|No le dura nada de lo que empieza.
等しい|ひとしい|igual, equivalente|{長|なが}さの {等|ひと}しい {二本|にほん}の {線|せん}。|Dos líneas de igual longitud.
平たい|ひらたい|plano, llano|{平|ひら}たい {石|いし}を {拾|ひろ}う。|Cojo una piedra plana.
役立つ|やくだつ|ser útil|この {本|ほん}は {役立|やくだ}つ。|Este libro es útil.
思いつく|おもいつく|ocurrírsele|^思う
意気地|いくじ|coraje, amor propio|{彼|かれ}は {意気地|いくじ}が ない。|No tiene agallas.
横たわる|よこたわる|tumbarse, yacer|{草|くさ}の {上|うえ}に {横|よこ}たわる。|Me tumbo en la hierba.
月夜|つきよ|noche de luna|{月夜|つきよ}の {海|うみ}は {静|しず}かだ。|El mar en noche de luna está en calma.
仕上げる|しあげる|terminar, rematar|^仕上げ
不親切|ふしんせつ|poco amable|{店員|てんいん}が {不親切|ふしんせつ}だった。|El dependiente fue poco amable.
無茶|むちゃ|disparatado, temerario|{無茶|むちゃ}な {運転|うんてん}を するな。|No conduzcas a lo loco.
利口|りこう|listo, inteligente|{利口|りこう}な {犬|いぬ}だが、{強情|ごうじょう}だ。|Es un perro listo, pero testarudo.
強情|ごうじょう|testarudo|^利口
研ぐ|とぐ|afilar, lavar (arroz)|{包丁|ほうちょう}を {研|と}ぐ。|Afilo el cuchillo.
散らばる|ちらばる|estar esparcido|{床|ゆか}に {本|ほん}が {散|ち}らばる。|Hay libros esparcidos por el suelo.
始終|しじゅう|todo el tiempo|{彼|かれ}は {始終|しじゅう} {笑|わら}っている。|Está siempre riendo.
弱る|よわる|debilitarse, estar en apuros|{暑|あつ}さで {体|からだ}が {弱|よわ}る。|El calor debilita el cuerpo.
触れ合う|ふれあう|tocarse, relacionarse|{自然|しぜん}と {触れ合|ふれあ}う。|Estoy en contacto con la naturaleza.
人見知り|ひとみしり|timidez con extraños|{娘|むすめ}は {人見知|ひとみし}りする。|Mi hija es tímida con los extraños.
前置き|まえおき|preámbulo|{前置|まえお}きが {長|なが}すぎる。|El preámbulo es demasiado largo.
すなわち||es decir, o sea|^首都
明かす|あかす|revelar, pasar (la noche)|{秘密|ひみつ}を {友|とも}に {明|あ}かす。|Revelo el secreto a un amigo.
頼もしい|たのもしい|que inspira confianza|^頼む
小便|しょうべん|orina|{犬|いぬ}が {道|みち}で {小便|しょうべん}を する。|El perro orina en la calle.
着々|ちゃくちゃく|paso a paso|{工事|こうじ}は {着々|ちゃくちゃく}と {進|すす}む。|Las obras avanzan paso a paso.
強まる|つよまる|intensificarse|^風
重なる|かさなる|superponerse, coincidir|^幾度
まさに||precisamente|^絶景
物好き|ものずき|curioso, excéntrico|こんな {物|もの}を {買|か}うとは {物好|ものず}きだ。|Hay que ser raro para comprar esto.
区切る|くぎる|dividir, separar|{部屋|へや}を カーテンで {区切|くぎ}る。|Separo la habitación con una cortina.
口止め|くちどめ|pedir que se guarde silencio|{秘密|ひみつ}だと {口止|くちど}めされた。|Me pidieron que guardara el secreto.
仕立てる|したてる|confeccionar|{着物|きもの}を {仕立|した}てる。|Confecciono un kimono.
正す|ただす|corregir, rectificar|^姿勢
あらすじ||argumento, sinopsis|{劇|げき}の あらすじを {話|はな}す。|Cuento el argumento de la obra.
軽はずみ|かるはずみ|irreflexivo|^軽い
思いがけない|おもいがけない|inesperado|^思う
見習う|みならう|tomar ejemplo de|{先輩|せんぱい}を {見習|みなら}って {働|はたら}く。|Trabajo siguiendo el ejemplo de los mayores.
タンパク質|タンパクしつ|proteína|{豆|まめ}には タンパク{質|しつ}が {多|おお}い。|Las legumbres tienen mucha proteína.
明朝|みょうちょう|mañana por la mañana|{明朝|みょうちょう} {九時|くじ}に {伺|うかが}います。|Iré mañana a las nueve de la mañana.
あべこべ||al revés|{靴|くつ}を {左右|さゆう} あべこべに はく。|Me pongo los zapatos al revés.
あやふや||vago, dudoso|あやふやな {返事|へんじ}を するな。|No des respuestas dudosas.
あら||¡anda!, oh|あら、{雨|あめ}が {降|ふ}ってきた。|¡Anda, se ha puesto a llover!
いやいや||a regañadientes|いやいや {仕事|しごと}を する。|Trabajo a regañadientes.
いかにも||realmente, muy|^彼ら
いざこざ||roces, problemas|{隣|となり}と いざこざが ある。|Tengo roces con el vecino.
いそいそ||con alegría, animado|{娘|むすめ}は いそいそと {出|で}かけた。|Mi hija salió toda contenta.
うずうず||morirse de ganas|{早|はや}く {走|はし}りたくて うずうずする。|Me muero de ganas de correr.
うねり||ondulación|{海|うみ}の うねりが {大|おお}きい。|Hay mucho oleaje.
オドオド||temeroso, cohibido|{子犬|こいぬ}が オドオドした {目|め}で {見|み}る。|El cachorro mira con ojos temerosos.
おろおろ||aturdido|{急|きゅう}な {知|し}らせに おろおろする。|Me aturdo con la noticia repentina.
カチカチ||duro; tictac|{池|いけ}の {氷|こおり}が カチカチだ。|El hielo del estanque está duro.
カッと||montar en cólera|{彼|かれ}は すぐ カッと なる。|Enseguida monta en cólera.
かなわない||no poder con, no igualar|{彼|かれ}の {強|つよ}さには かなわない。|No puedo con su fuerza.
からり||seco y crujiente|{天|てん}ぷらが からりと {揚|あ}がる。|La tempura queda crujiente.
か弱い|かよわい|frágil, débil|か{弱|よわ}い {声|こえ}で {助|たす}けを {呼|よ}ぶ。|Pide ayuda con voz débil.
がさがさ||áspero, crujir|{冬|ふゆ}は {手|て}が がさがさに なる。|En invierno se me ponen ásperas las manos.
ガタガタ||traqueteo, desvencijado|{古|ふる}い {窓|まど}が ガタガタ {鳴|な}る。|La ventana vieja traquetea.
がっしり||robusto|がっしりした {体|からだ}の {男|おとこ}。|Un hombre de cuerpo robusto.
がっちり||firme, tacaño|{二人|ふたり}は がっちり {握手|あくしゅ}した。|Se dieron un firme apretón de manos.
がぶがぶ||beber a grandes tragos|{水|みず}を がぶがぶ {飲|の}む。|Bebo agua a grandes tragos.
がやがや||bullicio de voces|{教室|きょうしつ}が がやがや うるさい。|Hay bullicio en el aula.
きっちり||exacto, ajustado|{毎日|まいにち} きっちり {五時|ごじ}に {帰|かえ}る。|Se va a las cinco en punto cada día.
きっぱり||tajantemente|{誘|さそ}いを きっぱり {断|ことわ}る。|Rechazo la invitación tajantemente.
キョロキョロ||mirar a todos lados|{町|まち}を キョロキョロ {見回|みまわ}す。|Miro a todos lados por la ciudad.
ぎこちない||torpe, poco natural|ぎこちない {笑顔|えがお}を {見|み}せる。|Muestra una sonrisa forzada.
ぎっしり||repleto|{箱|はこ}に りんごが ぎっしりだ。|La caja está repleta de manzanas.
ぎゅうぎゅう||apretujado|{電車|でんしゃ}は ぎゅうぎゅうだった。|El tren iba abarrotado.
ぎょっと||sobresaltarse|{急|きゅう}な {音|おと}に ぎょっと した。|Me sobresaltó un ruido repentino.
ギラギラ||resplandor deslumbrante|{夏|なつ}の {太陽|たいよう}が ギラギラ {光|ひか}る。|El sol de verano deslumbra.
くしゃくしゃ||arrugado|シャツが くしゃくしゃだ。|La camisa está arrugada.
くすぐる||hacer cosquillas|^くすぐったい
くたくた||rendido, molido|{仕事|しごと}で くたくたに なる。|Acabo molido del trabajo.
くどくど||repetir una y otra vez|{母|はは}は くどくど {注意|ちゅうい}する。|Mi madre me repite las cosas una y otra vez.
くまなく||por todos los rincones|{町|まち}を くまなく {探|さが}す。|Busco por todos los rincones de la ciudad.
くよくよ||darle vueltas, preocuparse|{小|ちい}さな ことで くよくよ するな。|No te preocupes por pequeñeces.
ぐずぐず||remolonear|ぐずぐず しないで {早|はや}く。|No remolonees, rápido.
ぐったり||exhausto|{暑|あつ}さで ぐったり している。|Está exhausto por el calor.
グラグラ||inestable, tambaleante|{地震|じしん}で {棚|たな}が グラグラ {揺|ゆ}れる。|El estante se tambalea con el terremoto.
けじめ||distinción clara, límite|{仕事|しごと}と {遊|あそ}びの けじめを つける。|Separo trabajo y diversión.
こそこそ||furtivamente|こそこそ {話|はな}すのは よくない。|No está bien hablar a escondidas.
こだわる||obsesionarse, ser exigente con|{彼|かれ}は {味|あじ}に こだわる。|Es muy exigente con el sabor.
コツコツ||con constancia, poco a poco|{毎日|まいにち} コツコツ {勉強|べんきょう}する。|Estudio cada día con constancia.
ことごとく||todos sin excepción|{計画|けいかく}は ことごとく {失敗|しっぱい}した。|Todos los planes fracasaron.
コロコロ||rodar ligero|^転がる
さっと||con rapidez|シャワーを さっと {浴|あ}びる。|Me ducho rápido.
さらさら||suave, fluido|さらさらの {髪|かみ}を なでる。|Le acaricio el pelo suave.
ざっと||por encima, aproximadamente|{費用|ひよう}は ざっと {百万|ひゃくまん}{円|えん}だ。|El coste es de un millón, más o menos.
ザラザラ||rugoso|{砂|すな}で {床|ゆか}が ザラザラだ。|El suelo está rugoso de arena.
ざわざわ||murmullo de gente|{会場|かいじょう}が ざわざわ している。|Hay murmullos en la sala.
しきりに||insistentemente|{電話|でんわ}が しきりに {鳴|な}る。|El teléfono suena insistentemente.
しくじる||meter la pata|{大事|だいじ}な {仕事|しごと}を しくじる。|Meto la pata en un trabajo importante.
しつこい||pesado, insistente|しつこい セールスマンだ。|Es un vendedor muy pesado.
しとしと||llover suavemente|{雨|あめ}が しとしと {降|ふ}る。|Cae una lluvia suave.
しょんぼり||cabizbajo|{負|ま}けて しょんぼり {帰|かえ}る。|Vuelve cabizbajo tras perder.
じっくり||con calma, a fondo|{話|はなし}を じっくり {聞|き}く。|Escucho con calma.
じゃぶじゃぶ||chapoteando|{川|かわ}で じゃぶじゃぶ {遊|あそ}ぶ。|Juegan chapoteando en el río.
すっと||de un tirón, con alivio|{薬|くすり}で {痛|いた}みが すっと {消|き}えた。|Con la medicina el dolor se fue de golpe.
スラスラ||con fluidez|{難|むずか}しい {字|じ}も スラスラ {読|よ}む。|Lee con fluidez incluso letras difíciles.
すれすれ||rozando|{鳥|とり}が {水面|すいめん} すれすれに {飛|と}ぶ。|El ave vuela rozando el agua.
ズキズキ||dolor punzante|{傷|きず}が ズキズキ {痛|いた}む。|La herida me da punzadas.
ズバリ||sin rodeos|{答|こた}えを ズバリ {言|い}う。|Digo la respuesta sin rodeos.
ずらす||desplazar, aplazar|{会議|かいぎ}の {時間|じかん}を ずらす。|Muevo la hora de la reunión.
ずるずる||arrastrando|^引きずる
ずれる||desviarse, no coincidir|{写真|しゃしん}の {位置|いち}が ずれる。|La foto se descoloca.
せかせか||con prisas|{彼|かれ}は いつも せかせか {歩|ある}く。|Siempre anda con prisas.
せがむ||insistir pidiendo|{子|こ}どもが おもちゃを せがむ。|El niño insiste en que quiere un juguete.
せめて||al menos|せめて {電話|でんわ}ぐらい して。|Al menos llama.
そして||y, y entonces|{朝|あさ}が {来|き}た。そして {鳥|とり}が {鳴|な}いた。|Llegó la mañana y cantaron los pájaros.
そそっかしい||atolondrado|そそっかしくて よく {転|ころ}ぶ。|Es atolondrado y se cae a menudo.
そわそわ||inquieto, nervioso|{発表|はっぴょう}の {前|まえ}は そわそわ する。|Antes de los resultados estoy inquieto.
ぞろぞろ||en tropel|{店|みせ}から {客|きゃく}が ぞろぞろ {出|で}る。|Los clientes salen en tropel.
ぞんざい||descuidado, brusco|ぞんざいな {言葉|ことば}を {使|つか}う。|Usa palabras bruscas.
たった||tan solo|たった {一人|ひとり}で {旅|たび}を する。|Viajo completamente solo.
たらたら||gotear, sin acabar|{汗|あせ}が たらたら {流|なが}れる。|El sudor cae a goterones.
だぶだぶ||demasiado holgado|{父|ちち}の {服|ふく}は {私|わたし}には だぶだぶだ。|La ropa de mi padre me queda enorme.
だらけ||lleno de|{部屋|へや}が ごみだらけだ。|El cuarto está lleno de basura.
だらしない||desaliñado|だらしない {服装|ふくそう}を {直|なお}す。|Me arreglo la ropa desaliñada.
だらだら||con desgana, sin fin|{休日|きゅうじつ}を だらだら {過|す}ごす。|Paso el festivo sin hacer nada.
ちぐはぐ||desparejado, incoherente|ちぐはぐな {靴下|くつした}を はく。|Llevo calcetines desparejados.
ちょくちょく||de vez en cuando (coloquial)|{彼|かれ}は ちょくちょく {店|みせ}に {来|く}る。|Viene a la tienda de vez en cuando.
ちょっぴり||un poquito|ちょっぴり {寂|さび}しい。|Me siento un poquito solo.
ちらちら||parpadear, a ratos|{雪|ゆき}が ちらちら {降|ふ}り{出|だ}した。|Empezaron a caer unos copos.
つい||sin querer, hace nada|つい {食|た}べすぎて しまう。|Como demasiado sin querer.
ついでに||de paso|^ついで
つるつる||liso, resbaladizo|{床|ゆか}が つるつる {滑|すべ}る。|El suelo resbala.
てくてく||caminar a buen paso|{駅|えき}まで てくてく {歩|ある}く。|Voy andando hasta la estación.
てっきり||estaba seguro de que|てっきり {休|やす}みだと {思|おも}った。|Estaba seguro de que era fiesta.
とんだ||menudo, terrible|とんだ {失敗|しっぱい}を した。|Cometí un error terrible.
ドキッと||llevarse un susto|{名前|なまえ}を {呼|よ}ばれて ドキッと した。|Me dio un vuelco el corazón cuando me llamaron.
どしどし||sin reservas, en cantidad|どしどし {応募|おうぼ}して ください。|Apúntense sin reservas.
ドタバタ||alboroto, carreras|{朝|あさ}は いつも ドタバタ する。|Por las mañanas siempre voy a la carrera.
どろどろ||viscoso, embarrado|{靴|くつ}が {泥|どろ}で どろどろだ。|Los zapatos están llenos de barro.
なぜならば||pues, debido a que|{中止|ちゅうし}だ。なぜならば {雨|あめ}だからだ。|Se cancela, pues llueve.
にこやか||risueño|にこやかに {客|きゃく}を {迎|むか}える。|Recibo al cliente risueño.
ヌルヌル||resbaladizo, viscoso|{魚|さかな}の {体|からだ}は ヌルヌル する。|El cuerpo del pez es viscoso.
はびこる||proliferar (lo malo)|{庭|にわ}に {雑草|ざっそう}が はびこる。|Las malas hierbas invaden el jardín.
バテる||quedarse sin fuerzas|{夏|なつ}は すぐに バテる。|En verano me agoto enseguida.
パッと||de golpe, en un instante|{電気|でんき}が パッと ついた。|La luz se encendió de golpe.
ひしひし||sentir intensamente|{寒|さむ}さを ひしひしと {感|かん}じる。|Siento el frío intensamente.
ヒソヒソ||cuchicheando|{二人|ふたり}で ヒソヒソ {話|はな}す。|Hablan los dos cuchicheando.
ひたすら||únicamente, con empeño|ひたすら {走|はし}り{続|つづ}ける。|Sigo corriendo sin pensar en más.
ひっそり||silencioso, discreto|{村|むら}は ひっそり している。|El pueblo está en silencio.
ひらひら||revoloteando|^花びら
ビクビク||con miedo|{叱|しか}られないかと ビクビク する。|Tengo miedo de que me riñan.
びしょびしょ||empapado|{雨|あめ}で {服|ふく}が びしょびしょだ。|La ropa está empapada.
びっしょり||calado hasta los huesos|{汗|あせ}で びっしょりに なる。|Acabo empapado de sudor.
びっしり||apretado, sin huecos|{予定|よてい}が びっしり {入|はい}っている。|Tengo la agenda repleta.
ビリビリ||calambre; rasgar|{手紙|てがみ}を ビリビリ {破|やぶ}る。|Rompo la carta en pedazos.
ぴょんぴょん||dando saltitos|うさぎが ぴょんぴょん はねる。|El conejo da saltitos.
ピリピリ||picor; tenso|{舌|した}が ピリピリ する。|Me pica la lengua.
ぴんぴん||lleno de salud|{祖父|そふ}は まだ ぴんぴん している。|Mi abuelo sigue lleno de salud.
ふわり||flotando suavemente|{風船|ふうせん}が ふわりと {浮|う}く。|El globo flota suavemente.
ぶかぶか||que queda grande|{靴|くつ}が ぶかぶかで {歩|ある}けない。|Los zapatos me vienen grandes y no puedo andar.
ぶっきらぼう||seco, brusco|ぶっきらぼうに {答|こた}える。|Responde con sequedad.
ぶるぶる||temblar|{寒|さむ}くて ぶるぶる {震|ふる}える。|Tiemblo de frío.
ヘトヘト||muerto de cansancio|{一日|いちにち} {歩|ある}いて ヘトヘトだ。|Estoy muerto de andar todo el día.
ベタベタ||pegajoso|{手|て}が {汗|あせ}で ベタベタ する。|Tengo las manos pegajosas de sudor.
ぼけ||chochez, despiste|{祖母|そぼ}に {少|すこ}し ぼけが {出|で}た。|Mi abuela empieza a chochear.
ぼやける||verse borroso|{涙|なみだ}で {字|じ}が ぼやける。|Con las lágrimas veo borrosas las letras.
ぽかぽか||calentito|{日向|ひなた}は ぽかぽか {暖|あたた}かい。|Al sol se está calentito.
ぽかん||boquiabierto|{口|くち}を ぽかんと {開|あ}ける。|Se queda boquiabierto.
ポタポタ||gota a gota|{水|みず}が ポタポタ {落|お}ちる。|El agua cae gota a gota.
まごまご||desorientado|{改札口|かいさつぐち}で まごまご する。|Me quedo desorientado en los torniquetes.
みすみす||ante sus propias narices|みすみす チャンスを {逃|のが}した。|Dejé escapar la oportunidad ante mis narices.
ムカムカ||náuseas; rabia|{胸|むね}が ムカムカ する。|Tengo náuseas.
むっつり||huraño, callado|{父|ちち}は むっつり {黙|だま}っている。|Mi padre está huraño y callado.
メキメキ||a ojos vistas (progresar)|{英語|えいご}が メキメキ {上達|じょうたつ}する。|Mi inglés mejora a ojos vistas.
めく||tener aire de|{日|ひ}ごとに {春|はる}めく。|Cada día parece más primavera.
めっきり||notablemente|めっきり {寒|さむ}く なった。|Ha refrescado notablemente.
もがく||forcejear, debatirse|{水|みず}の {中|なか}で もがく。|Forcejeo en el agua.
もてなし||hospitalidad|{温|あたた}かい もてなしを {受|う}ける。|Recibo una cálida hospitalidad.
ヤクザ||mafioso japonés|{映画|えいが}に ヤクザが {出|で}る。|En la película salen yakuzas.
ややこしい||complicado, lioso|{手続|てつづ}きが ややこしい。|Los trámites son complicados.
やりくり||arreglárselas (con dinero)|{家計|かけい}の やりくりが {大変|たいへん}だ。|Cuesta cuadrar el presupuesto de casa.
やりとり||intercambio|{手紙|てがみ}の やりとりを する。|Intercambiamos cartas.
やれやれ||¡uf!, menos mal|やれやれ、やっと {終|お}わった。|¡Uf!, por fin se acabó.
ゆとり||holgura, desahogo|{心|こころ}に ゆとりを {持|も}つ。|Tengo el ánimo desahogado.
ゆらゆら||balanceándose|ろうそくの {火|ひ}が ゆらゆら {揺|ゆ}れる。|La llama de la vela oscila.
ヨチヨチ||andar tambaleante (bebé)|{赤|あか}ちゃんが ヨチヨチ {歩|ある}く。|El bebé da sus primeros pasos.
よろめく||tambalearse|{疲|つか}れて よろめく。|Me tambaleo de cansancio.
よろよろ||con paso inseguro|{老人|ろうじん}が よろよろ {歩|ある}く。|El anciano anda con paso inseguro.
ワイワイ||bulliciosamente|みんなで ワイワイ {食|た}べる。|Comemos todos con mucho bullicio.
アイドル||ídolo juvenil|アイドルの スタイルを まねる。|Imito el estilo de un ídolo.
アウト||fuera, eliminado|{三回|さんかい} {失敗|しっぱい}すると アウトだ。|A los tres fallos, eliminado.
アスファルト||asfalto|アスファルトの {道|みち}は {暑|あつ}い。|El asfalto da mucho calor.
アップ||subida, primer plano|{給料|きゅうりょう}が アップした。|Me subieron el sueldo.
アピール||hacer valer, llamamiento|{自分|じぶん}の {長所|ちょうしょ}を アピールする。|Hago valer mis puntos fuertes.
アマチュア||amateur|アマチュアの スポーツ{選手|せんしゅ}。|Un deportista amateur.
アリバイ||coartada|{彼|かれ}には アリバイが ある。|Tiene coartada.
アルファベット||alfabeto|アルファベットを {覚|おぼ}える。|Aprendo el alfabeto.
アルミ||aluminio (breve)|アルミの {缶|かん}は アルミニウムだ。|Las latas son de aluminio.
アルミニウム||aluminio|^アルミ
アレルギー||alergia|{卵|たまご}の アレルギーが ある。|Tengo alergia al huevo.
アンダーライン||subrayado|{大切|たいせつ}な {所|ところ}に アンダーラインを {引|ひ}く。|Subrayo lo importante.
アンテナ||antena|{屋根|やね}に アンテナを {立|た}てる。|Pongo una antena en el tejado.
インチキ||trampa, timo|その {商売|しょうばい}は インチキだ。|Ese negocio es un timo.
インテリア||decoración de interiores|{部屋|へや}の インテリアを {変|か}える。|Cambio la decoración del cuarto.
イントネーション||entonación|{質問|しつもん}の イントネーション。|La entonación de una pregunta.
インフレ||inflación|インフレで {物価|ぶっか}が {上|あ}がる。|Suben los precios por la inflación.
ウィークエンド||fin de semana (extranjerismo)|ウィークエンドは {湖|みずうみ}で {過|す}ごす。|Paso el fin de semana en el lago.
ウイルス||virus|パソコンが ウイルスに {感染|かんせん}した。|El ordenador tiene un virus.
ウエスト||cintura|ウエストが {細|ほそ}く なった。|He perdido cintura.
エイズ||sida|エイズの {薬|くすり}を {研究|けんきゅう}する。|Investigan fármacos contra el sida.
エチケット||etiqueta social|{電車|でんしゃ}での エチケットを {守|まも}る。|Respeto la etiqueta en el tren.
エッセイ||ensayo|{作家|さっか}の エッセイを {読|よ}む。|Leo un ensayo del escritor.
エネルギー||energía|{太陽|たいよう}の エネルギーを {使|つか}う。|Se usa la energía del sol.
オートメーション||automatización|{工場|こうじょう}の オートメーション。|La automatización de la fábrica.
オルガン||órgano (instrumento)|{教会|きょうかい}の オルガンが {鳴|な}る。|Suena el órgano de la iglesia.
カーネーション||clavel|{母|はは}の{日|ひ}に カーネーションを {贈|おく}る。|Regalo claveles el Día de la Madre.
カサカサ||seco, crujir de hojas|{唇|くちびる}が カサカサに {乾|かわ}く。|Se me resecan los labios.
カトリック||católico|カトリックと プロテスタント。|Católicos y protestantes.
カルチャー||cultura (extranjerismo)|カルチャー センターに {通|かよ}う。|Voy a un centro cultural.
ガード||protección, guardia|{両手|りょうて}で {顔|かお}を ガードする。|Me protejo la cara con las manos.
ガンガン||dolor de cabeza martilleante|{頭|あたま}が ガンガン する。|Me martillea la cabeza.
キリスト||Cristo|^キリスト教
コード||cable, código|{電気|でんき}の コードを つなぐ。|Conecto el cable eléctrico.
コミュニケーション||comunicación|{家族|かぞく}の コミュニケーション。|La comunicación en la familia.
コンプレックス||complejo|{声|こえ}に コンプレックスが ある。|Tengo complejo de mi voz.
シート||asiento, lámina|{車|くるま}の シートに {座|すわ}る。|Me siento en el asiento del coche.
システム||sistema|{新|あたら}しい システムを {使|つか}う。|Uso un sistema nuevo.
シナリオ||guion|ドラマの シナリオを {書|か}く。|Escribo el guion de una serie.
シューズ||zapatillas deportivas|{走|はし}る ための シューズ。|Zapatillas para correr.
ショック||conmoción, golpe|その {知|し}らせは ショックだった。|La noticia fue un golpe.
シンボル||símbolo|{鳩|はと}は {平和|へいわ}の シンボルだ。|La paloma es el símbolo de la paz.
シンポジウム||simposio|{大学|だいがく}で シンポジウムを {開|ひら}く。|Celebran un simposio en la universidad.
ジャーナリスト||periodista|ジャーナリストに なって ジャーナリズムを {学|まな}ぶ。|Me hago periodista y aprendo periodismo.
ジャーナリズム||periodismo|^ジャーナリスト
ジャパン||Japón (en nombres)|{英会話|えいかいわ}の スクールは ジャパン ビルに ある。|La academia de inglés está en el edificio Japan.
スクール||escuela (en nombres)|^ジャパン
スタジオ||estudio (de grabación)|スタジオに スタッフが {集|あつ}まる。|El equipo se reúne en el estudio.
スタッフ||personal, equipo|^スタジオ
スチュワーデス||azafata|{昔|むかし}は スチュワーデスと {呼|よ}んだ。|Antes se las llamaba «azafatas».
ステレオ||estéreo|ステレオの スピーカー。|Los altavoces del estéreo.
スト||huelga (breve)|ストで {電車|でんしゃ}が {止|と}まる。|Se paran los trenes por la huelga.
ストライキ||huelga|{組合|くみあい}が ストライキを する。|El sindicato hace huelga.
ストップ||parar, stop|{車|くるま}が {急|きゅう}に ストップした。|El coche paró de golpe.
ストレス||estrés|{仕事|しごと}で ストレスが たまる。|Acumulo estrés en el trabajo.
スパイ||espía|スパイの スリルの ある {映画|えいが}。|Una película de espías llena de suspense.
スピーカー||altavoz|^ステレオ
スプレー||espray|{髪|かみ}に スプレーを かける。|Me echo laca en espray.
スペシャル||especial|{今夜|こんや}の スペシャルを {見|み}る。|Veo el especial de esta noche.
スマート||esbelto, elegante|^体型
スムーズ||fluido, sin problemas|{話|はなし}が スムーズに {進|すす}む。|La conversación fluye sin problemas.
スモッグ||esmog|{町|まち}が スモッグに おおわれる。|La ciudad está cubierta de esmog.
スライド||diapositiva|スライドを {見|み}せて {説明|せつめい}する。|Explico con diapositivas.
スリップ||resbalón, patinazo|{雪道|ゆきみち}で {車|くるま}が スリップする。|El coche patina en la nieve.
スリル||emoción, suspense|^スパイ
セールスマン||vendedor|^しつこい
セックス||sexo|{本|ほん}の テーマは セックスだ。|El tema del libro es el sexo.
セメント||cemento|セメントに {水|みず}を {混|ま}ぜる。|Mezclo agua con el cemento.
セルフサービス||autoservicio|この {店|みせ}は セルフサービスだ。|Este local es autoservicio.
センス||gusto, sentido|{服|ふく}の センスが いい。|Tiene buen gusto para la ropa.
センター||centro (instalación)|{町|まち}の センターで {会|あ}う。|Nos vemos en el centro de la ciudad.
ソフト||blando; programa|{新|あたら}しい ソフトを {入|い}れる。|Instalo un programa nuevo.
ターミナル||terminal|バスの ターミナルで {待|ま}つ。|Espero en la terminal de autobuses.
タイプライター||máquina de escribir|{古|ふる}い タイプライターで {打|う}つ。|Escribo con una máquina antigua.
タイミング||momento justo|{話|はな}す タイミングを {待|ま}つ。|Espero el momento justo para hablar.
タイム||tiempo (deporte)|{百|ひゃく} メートルの タイムを {計|はか}る。|Cronometro los cien metros.
タウン||ciudad (en nombres)|この タウンには {店|みせ}が {多|おお}い。|En esta zona hay muchas tiendas.
タッチ||toque|{画面|がめん}に タッチする。|Toco la pantalla.
タレント||famoso de televisión|テレビの タレントに なる。|Hacerse famoso en la tele.
タンカー||petrolero|タンカーが {石油|せきゆ}を {運|はこ}ぶ。|El petrolero transporta petróleo.
ダース||docena|{鉛筆|えんぴつ}を {一|いち} ダース {買|か}う。|Compro una docena de lápices.
ダイナマイト||dinamita|{岩|いわ}を ダイナマイトで {壊|こわ}す。|Rompen la roca con dinamita.
ダウン||bajada, caer enfermo|{風邪|かぜ}で ダウンした。|Caí enfermo por un resfriado.
ダム||presa|{山|やま}に {大|おお}きな ダムが ある。|Hay una gran presa en el monte.
チェーン||cadena|{自転車|じてんしゃ}の チェーンが {外|はず}れた。|Se salió la cadena de la bici.
チェンジ||cambio|{席|せき}を チェンジする。|Cambiamos de asiento.
チャック||cremallera|かばんの チャックを {開|あ}ける。|Abro la cremallera de la bolsa.
テクニック||técnica|{絵|え}の テクニックを {学|まな}ぶ。|Aprendo técnicas de pintura.
テクノロジー||tecnología|{新|あたら}しい テクノロジーを {使|つか}う。|Uso tecnología nueva.
テンポ||tempo, ritmo|テンポの {速|はや}い {曲|きょく}。|Una pieza de ritmo rápido.
ディスコ||discoteca|{若|わか}い {頃|ころ}は ディスコで {踊|おど}った。|De joven bailaba en la discoteca.
デマ||bulo|デマに だまされるな。|No te dejes engañar por bulos.
デモ||manifestación|{広場|ひろば}で デモが ある。|Hay una manifestación en la plaza.
トップ||cabeza, primero|クラスで トップの {成績|せいせき}だ。|Tiene las mejores notas de clase.
トラブル||problema, avería|{機械|きかい}に トラブルが {起|お}きた。|Hubo una avería en la máquina.
ドキュメント||documento|{事件|じけん}の ドキュメントを {見|み}る。|Veo un documental del caso.
ドクター||doctor|スーパー ドクターが {手術|しゅじゅつ}する。|Opera un doctor excepcional.
ドット||punto (gráfico)|{画面|がめん}の ドットを {数|かぞ}える。|Cuento los puntos de la pantalla.
ドリル||taladro, ejercicios|{壁|かべ}に ドリルで {穴|あな}を {開|あ}ける。|Hago un agujero con el taladro.
ナイロン||nailon|ナイロンの {靴下|くつした}は {丈夫|じょうぶ}だ。|Los calcetines de nailon son resistentes.
ニュアンス||matiz|{言葉|ことば}の ニュアンスを つかむ。|Capto el matiz de la palabra.
ネーム||nombre (extranjerismo)|ペンに ネームを {入|い}れる。|Grabo el nombre en el bolígrafo.
ネオン||neón|{夜|よる}の {町|まち}の ネオン。|Los neones de la ciudad de noche.
ネットワーク||red|{会社|かいしゃ}の ネットワークを {作|つく}る。|Creo la red de la empresa.
ノイローゼ||neurosis|{働|はたら}きすぎて ノイローゼに なる。|Trabajar tanto me provoca neurosis.
ノンフィクション||no ficción|ノンフィクションより フィクションが {好|す}きだ。|Prefiero la ficción a la no ficción.
ハード||duro, exigente|ハードな {練習|れんしゅう}に {耐|た}える。|Aguanto un entrenamiento duro.
ハードウェア||hardware|ハードウェアを {新|あたら}しく する。|Renuevo el hardware.
ハイ||alto (en compuestos)|ハイ レベルな {試合|しあい}だった。|Fue un partido de alto nivel.
ハイウェイ||autopista|^飛ばす
ハウス||casa, invernadero|ハウスで トマトを {育|そだ}てる。|Cultivo tomates en invernadero.
ハット||sombrero|ハットを かぶった {紳士|しんし}。|Un caballero con sombrero.
ハラハラ||estar en vilo|{試合|しあい}を ハラハラ しながら {見|み}る。|Veo el partido en vilo.
バイブル||Biblia (extranjerismo)|この {本|ほん}は {私|わたし}の バイブルだ。|Este libro es mi biblia.
バザー||mercadillo benéfico|{学校|がっこう}の バザーで {皿|さら}を {買|か}う。|Compro platos en el mercadillo escolar.
バスケット||cesta, baloncesto|{果物|くだもの}を バスケットに {入|い}れる。|Pongo la fruta en la cesta.
バック||fondo, marcha atrás|{車|くるま}を バックさせる。|Doy marcha atrás con el coche.
バランス||equilibrio|{片足|かたあし}で バランスを とる。|Mantengo el equilibrio sobre un pie.
バレー||voleibol (breve)|{母|はは}は バレーの {選手|せんしゅ}だった。|Mi madre jugaba al voleibol.
バレル||barril|{石油|せきゆ} {一|いち} バレルの {値段|ねだん}。|El precio del barril de petróleo.
ばね||muelle|ばねで ドアが {閉|し}まる。|La puerta se cierra con un muelle.
パイプ||tubería, pipa|{水|みず}が パイプを {流|なが}れる。|El agua corre por la tubería.
パターン||patrón|いつもの パターンだ。|Es el patrón de siempre.
パチパチ||chisporroteo, aplauso|{手|て}を パチパチ たたく。|Aplaudo.
パンティー||bragas|{女性用|じょせいよう}の パンティーを {売|う}る。|Venden bragas.
ヒット||éxito|その {歌|うた}は {大|だい} ヒットした。|La canción fue un gran éxito.
ビーチ||playa (extranjerismo)|ハワイの ビーチで {泳|およ}ぐ。|Nado en una playa de Hawái.
ビラ||octavilla|{駅前|えきまえ}で ビラを {配|くば}る。|Reparto octavillas ante la estación.
ピーク||pico, punto máximo|{暑|あつ}さの ピークは {八月|はちがつ}だ。|El pico del calor es en agosto.
ピストル||pistola|ピストルの {音|おと}が した。|Se oyó un disparo de pistola.
ピリオド||punto final|{文|ぶん}の {終|お}わりに ピリオドを {打|う}つ。|Pongo un punto al final de la frase.
ピン||alfiler, pasador|{髪|かみ}を ピンで とめる。|Me sujeto el pelo con una horquilla.
ピント||enfoque|カメラの ピントを {合|あ}わせる。|Enfoco la cámara.
ファースト||primero|ファースト クラスに {乗|の}る。|Viajo en primera clase.
ファスナー||cremallera (prenda)|スカートの ファスナーを {上|あ}げる。|Me subo la cremallera de la falda.
フィクション||ficción|^ノンフィクション
ブーム||auge, moda pasajera|{健康食品|けんこうしょくひん}の ブームだ。|Hay un auge de la comida sana.
プライド||orgullo|{仕事|しごと}に プライドを {持|も}つ。|Siento orgullo por mi trabajo.
プラットホーム||andén (completo)|プラットホームで {電車|でんしゃ}を {待|ま}つ。|Espero el tren en el andén.
プロテスタント||protestante|^カトリック
プンプン||enfadado; oler fuerte|{姉|あね}は プンプン {怒|おこ}っている。|Mi hermana está muy enfadada.
ベテラン||veterano|ベテランの {運転手|うんてんしゅ}。|Un conductor veterano.
ペンチ||alicates|ペンチで {針金|はりがね}を {切|き}る。|Corto el alambre con alicates.
ボーイ||botones, camarero|ホテルの ボーイが {荷物|にもつ}を {運|はこ}ぶ。|El botones lleva el equipaje.
ぼやぼや||distraído, atontado|ぼやぼや していると {遅|おく}れるよ。|Si te quedas atontado llegarás tarde.
ボリューム||volumen, cantidad|ボリュームを {下|さ}げて。|Baja el volumen.
マーケット||mercado|{海外|かいがい}の マーケットを {調|しら}べる。|Estudio el mercado extranjero.
マクロ||macro|マクロと ミクロの {経済|けいざい}。|Macroeconomía y microeconomía.
マスコミ||medios de comunicación|マスコミが {事件|じけん}を {伝|つた}える。|Los medios informan del caso.
マネー||dinero (extranjerismo)|{電子|でんし} マネーで {払|はら}う。|Pago con dinero electrónico.
マネージャー||gerente, representante|{店|みせ}の マネージャーを {呼|よ}ぶ。|Llamo al gerente de la tienda.
マンホール||alcantarilla|マンホールの ふたを {閉|し}める。|Cierro la tapa de la alcantarilla.
ミクロ||microscópico|^マクロ
ミサイル||misil|ミサイルが {発射|はっしゃ}された。|Se lanzó un misil.
ミスプリント||error de imprenta|{本|ほん}に ミスプリントが ある。|Hay una errata en el libro.
ミセス||mujer casada|ミセス {向|む}けの {雑誌|ざっし}。|Una revista para señoras.
ミックス||mezcla|{二|ふた}つの {味|あじ}を ミックスする。|Mezclo dos sabores.
ミニ||mini|ミニ スカートを はく。|Llevo minifalda.
ミュージック||música (extranjerismo)|ブラック ミュージックを {聞|き}く。|Escucho música negra.
ミリメートル||milímetro (completo)|{雨|あめ}が {三十|さんじゅう} ミリメートル {降|ふ}った。|Cayeron treinta milímetros de lluvia.
ムード||ambiente|{店|みせ}の ムードが いい。|El local tiene buen ambiente.
メーカー||fabricante|{自動車|じどうしゃ}の メーカーに {勤|つと}める。|Trabajo en un fabricante de coches.
メーター||contador, medidor|ガスの メーターを {見|み}る。|Miro el contador del gas.
メカニズム||mecanismo|{心|こころ}の メカニズムを {調|しら}べる。|Se estudia el mecanismo de la mente.
メディア||medios|メディアの {力|ちから}は {大|おお}きい。|Los medios tienen mucho poder.
モーター||motor eléctrico|モーターが {止|と}まった。|Se paró el motor.
モダン||moderno|モダンな {家具|かぐ}を そろえる。|Compro muebles modernos.
モノ||cosa, objeto (enfático)|これは いい モノだ。|Esto es cosa buena.
ラッシュ||aglomeración|{朝|あさ}の ラッシュを {避|さ}ける。|Evito la hora punta de la mañana.
リード||llevar ventaja|{青|あお}チームが {二|に}{点|てん} リードする。|El equipo azul gana de dos puntos.
リクエスト||petición|{曲|きょく}を リクエストする。|Pido una canción.
ルーム||habitación (en compuestos)|ルーム サービスを {頼|たの}む。|Pido servicio de habitaciones.
レギュラー||titular, habitual|{彼|かれ}は チームの レギュラーだ。|Él es titular del equipo.
レクリエーション||recreo|{会社|かいしゃ}の レクリエーション。|Actividades recreativas de la empresa.
レジャー||ocio|{週末|しゅうまつ}の レジャーを {楽|たの}しむ。|Disfruto del ocio del fin de semana.
レンタル||alquiler (de objetos)|{自転車|じてんしゃ}を レンタルする。|Alquilo una bici.
ローン||préstamo bancario|{家|いえ}の ローンを {払|はら}う。|Pago la hipoteca.
ワープロ||procesador de textos|{昔|むかし}は ワープロを {使|つか}った。|Antes usaba un procesador de textos.
ワット||vatio|{六十|ろくじゅう} ワットの {電球|でんきゅう}。|Una bombilla de sesenta vatios.
悪寒|おかん|escalofríos|{熱|ねつ}と {悪寒|おかん}が ある。|Tengo fiebre y escalofríos.
悪気|わるぎ|mala intención|{悪気|わるぎ}は なかった。|No tenía mala intención.
もって||con, mediante|^本日
しおれる||marchitarse|{水|みず}を やらないと {花|はな}が しおれる。|Sin agua, las flores se marchitan.
ひととき||un rato|{楽|たの}しい ひとときを {過|す}ごす。|Paso un rato agradable.
一心に|いっしんに|con toda el alma|{一心|いっしん}に {祈|いの}る。|Rezo con toda el alma.
そらす||desviar|{目|め}を そらすな。|No apartes la vista.
飲料水|いんりょうすい|agua potable (formal)|{飲料水|いんりょうすい}を {確保|かくほ}する。|Aseguro agua potable.
ぬくもり||calidez|{手|て}の ぬくもりを {感|かん}じる。|Siento la calidez de su mano.
音読|おんどく|lectura en voz alta (estudio)|{毎日|まいにち} {本|ほん}を {音読|おんどく}する。|Leo en voz alta cada día.
どれどれ||a ver, a ver|どれどれ、{見|み}せて ごらん。|A ver, enséñame.
にわかに||repentinamente|にわかに {空|そら}が {暗|くら}く なった。|De pronto se oscureció el cielo.
ほどける||desatarse|{靴|くつ}の ひもが ほどける。|Se me desata el cordón.
あたかも||como si (formal)|あたかも {雪|ゆき}の ように {白|しろ}い。|Es blanco como si fuera nieve.
くくる||atar, amarrar|{雑誌|ざっし}を ひもで くくる。|Ato las revistas con cuerda.
わめく||gritar, vocear|{酔っ払|よっぱら}いが {大声|おおごえ}で わめく。|Un borracho grita a voces.
たまらない||insoportable, irresistible|{暑|あつ}くて たまらない。|Hace un calor insoportable.
あえて||atreverse a|あえて {危険|きけん}な {道|みち}を {選|えら}ぶ。|Elijo a propósito el camino peligroso.
まるっきり||completamente (no)|{理由|りゆう}が まるっきり {分|わ}からない。|No entiendo en absoluto el motivo.
たくらむ||tramar|{男|おとこ}が {何|なに}か たくらむ {目|め}を した。|El hombre puso cara de tramar algo.
かえって||al contrario, más bien|{薬|くすり}で かえって {悪|わる}く なった。|Con la medicina, al contrario, empeoré.
のぼせる||marearse (por el baño), obsesionarse|{長|ちょう}{風呂|ふろ}で のぼせる。|Me mareo de tanto rato en el baño.
急かす|せかす|meter prisa|{仕事|しごと}を {急|せ}かす。|Meto prisa con el trabajo.
ねだる||pedir con mimos|{子|こ}どもが お{菓子|かし}を ねだる。|El niño pide dulces.
まして||y no digamos, mucho menos|{大人|おとな}も {無理|むり}だ。まして {子|こ}どもには。|Ni un adulto puede; mucho menos un niño.
近日|きんじつ|próximamente|^公開
かけら||pedacito|パンの かけらを {拾|ひろ}う。|Recojo un pedacito de pan.
いやらしい||desagradable, obsceno|いやらしい {目|め}で {見|み}るな。|No me mires así de lascivo.
げんこつ||puño|げんこつで {机|つくえ}を たたく。|Golpeo la mesa con el puño.
まくる||remangarse|^まく
みっともない||vergonzoso, impresentable|みっともない {格好|かっこう}を するな。|No vayas con esa pinta vergonzosa.
もとより||por supuesto, desde el principio|{苦労|くろう}は もとより {承知|しょうち}の {上|うえ}だ。|Ya sabía de sobra que sería duro.
くれぐれも||sinceramente, encarecidamente|くれぐれも お{大事|だいじ}に。|Cuídese mucho, de verdad.
ごまかす||engañar, disimular|{笑|わら}って ごまかす。|Disimulo riéndome.
ほくろ||lunar (en la piel)|{口元|くちもと}に ほくろが ある。|Tiene un lunar junto a la boca.
ボケる||chochear, estar borroso|{祖父|そふ}は {少|すこ}し ボケてきた。|Mi abuelo empieza a chochear.
そそのかす||incitar, tentar|{友|とも}を そそのかして {学校|がっこう}を {休|やす}む。|Incita a su amigo a faltar a clase.
さしあたり||por ahora|さしあたり これで {十分|じゅうぶん}だ。|Por ahora con esto basta.
もはや||ya (no)|もはや {打|う}つ {手|て}は ない。|Ya no hay nada que hacer.
思いとどまる|おもいとどまる|desistir, contenerse|^思う
よす||dejar de hacer|{冗談|じょうだん}は よして くれ。|Déjate de bromas.
持てる|もてる|tener éxito, poder sostener|{好感|こうかん}の {持|も}てる {青年|せいねん}。|Un joven que cae bien.
もてなす||agasajar|^もてなし
やけ||desesperación, arrebato|{失恋|しつれん}して やけに なる。|Tras el desengaño se entrega a la desesperación.
うぬぼれる||ser engreído|{彼|かれ}は {少|すこ}し うぬぼれて いる。|Él es un poco engreído.
もしくは||o bien (formal)|{電話|でんわ} もしくは {手紙|てがみ}で {知|し}らせる。|Aviso por teléfono o bien por carta.
たかる||apiñarse, sablear|{菓子|かし}に ありが たかる。|Las hormigas se apiñan en el dulce.
重んずる|おもんずる|dar importancia a|^かばん
しとやか||recatado, fino|しとやかに お{辞儀|じぎ}を する。|Hace una reverencia con recato.
いわゆる||lo que se llama, así llamado|これが いわゆる {流行|りゅうこう}だ。|Esto es lo que llaman moda.
なおさら||aún más si cabe|{雨|あめ}だと なおさら {寂|さび}しい。|Si llueve, aún es más triste.
ぶり||tras (tiempo), manera de|{三年|さんねん}ぶりに {国|くに}へ {帰|かえ}る。|Vuelvo a mi país tras tres años.
真|しん|verdadero, auténtico|{真|しん}の {友|とも}は {少|すく}ない。|Los amigos de verdad son pocos.
みずみずしい||fresco, lozano|みずみずしい {桃|もも}を {食|た}べる。|Me como un melocotón jugoso.
もろい||quebradizo|この {岩|いわ}は もろい。|Esta roca es quebradiza.
石頭|いしあたま|cabeza dura|{父|ちち}は {石頭|いしあたま}で {困|こま}る。|Mi padre es un cabezota.
切ない|せつない|desgarrador, triste|{切|せつ}ない {恋|こい}の {物語|ものがたり}。|Una triste historia de amor.
切れ|きれ|trozo, corte|^上唇
ちぎる||arrancar, trocear|^ちぎれる
ひらめく||tener una inspiración|いい {案|あん}が ひらめいた。|Se me ocurrió una buena idea.
おろそか||descuidado, negligente|{学業|がくぎょう}が おろそかに なる。|Descuido los estudios.
まばら||disperso, ralo|{客|きゃく}は まばらだった。|Había pocos clientes dispersos.
はしゃぐ||estar alborozado|{子|こ}どもが {雪|ゆき}に はしゃぐ。|Los niños se alborotan con la nieve.
ふさわしい||apropiado, digno|{彼|かれ}は {代表|だいひょう}に ふさわしい。|Él es digno de ser representante.
ざわめく||alborotarse, murmurar|{会場|かいじょう}が ざわめいた。|La sala se llenó de murmullos.
つかの間|つかのま|un breve instante|つかの{間|ま}の {幸|しあわ}せだった。|Fue una felicidad fugaz.
体つき|からだつき|complexión, tipo|^体
ほころびる||descoserse, abrirse|{袖口|そでぐち}が ほころびる。|Se descose el puño.
知れる|しれる|llegar a saberse|{気心|きごころ}の {知|し}れた {仲間|なかま}。|Compañeros de confianza.
たるむ||aflojarse, relajarse|ロープが たるんで いる。|La cuerda está floja.
ちくしょう||¡maldita sea!|ちくしょう、また {負|ま}けた。|¡Maldita sea, he vuelto a perder!
しぼむ||marchitarse, desinflarse|{風船|ふうせん}が しぼんで しまった。|El globo se ha desinflado.
のどか||apacible, plácido|のどかな {村|むら}の {風景|ふうけい}。|El paisaje apacible de un pueblo.
はかどる||avanzar bien (trabajo)|{静|しず}かだと {仕事|しごと}が はかどる。|En silencio el trabajo cunde.
じかに||directamente|{地面|じめん}に じかに {座|すわ}る。|Me siento directamente en el suelo.
つじつま||coherencia|{話|はなし}の つじつまが {合|あ}わない。|La historia no cuadra.
ほどなく||al poco tiempo|ほどなく {雨|あめ}が やんだ。|Al poco tiempo dejó de llover.
まとめ||resumen|{授業|じゅぎょう}の まとめを {書|か}く。|Escribo el resumen de la clase.
まとまる||unificarse, concretarse|やっと {話|はなし}が まとまった。|Por fin se cerró el acuerdo.
ともかく||dejando aparte|{味|あじ}は ともかく、{量|りょう}は {多|おお}い。|Dejando aparte el sabor, la cantidad es grande.
とかく||tender a|^櫛
あてはまる||ser aplicable|この {規則|きそく}は {彼|かれ}にも あてはまる。|Esta norma también se le aplica a él.
ひとりでに||por sí solo|ドアが ひとりでに {開|ひら}いた。|La puerta se abrió sola.
トン||tonelada|{二|に} トンの {荷|に}を {運|はこ}ぶ。|Lleva una carga de dos toneladas.
のろま||lento, zoquete|のろまな {亀|かめ}が {勝|か}った。|Ganó la lenta tortuga.
いかに||cómo, hasta qué punto|^彼ら
ひねる||girar, retorcer|{蛇口|じゃぐち}を ひねる。|Giro el grifo.
かばう||proteger, encubrir|^革
かぶせる||cubrir con|{種|たね}に {土|つち}を かぶせる。|Cubro la semilla con tierra.
ウキウキ||alegre, animado|{旅行|りょこう}の {前|まえ}は ウキウキ する。|Antes de un viaje estoy alegre.
父兄|ふけい|padres y tutores|{父兄|ふけい}が {教室|きょうしつ}に {集|あつ}まる。|Los padres se reúnen en el aula.
ひがむ||estar resentido|{弟|おとうと}は すぐに ひがむ。|Mi hermano enseguida se resiente.
わきまえる||saber distinguir, saber estar|{礼儀|れいぎ}を わきまえる。|Sé guardar las formas.
歩行者|ほこうしゃ|peatón|{歩行者|ほこうしゃ}を {優先|ゆうせん}する。|Los peatones tienen preferencia.
さする||frotar suavemente|^さすが
むやみに||sin ton ni son|むやみに {木|き}を {切|き}るな。|No cortes árboles sin ton ni son.
むちゃくちゃ||descabellado|むちゃくちゃな {話|はなし}だ。|Es una historia descabellada.
あくる||siguiente (día, año)|^あくび
めちゃめちゃ||destrozado, un desastre|{台風|たいふう}で {畑|はたけ}が めちゃめちゃだ。|El tifón destrozó el campo.
綿|めん|algodón (tela)|{綿|めん}の {下着|したぎ}を {着|き}る。|Llevo ropa interior de algodón.
メンツ||prestigio, componentes|{父|ちち}は メンツを {気|き}に する。|A mi padre le importa el prestigio.
めど||perspectiva, previsión|{仕事|しごと}の めどが {立|た}つ。|Ya se ve el final del trabajo.
もっともらしい||plausible|もっともらしい うそだ。|Es una mentira plausible.
やたら||a troche y moche|{今日|きょう}は やたら のどが {渇|かわ}く。|Hoy tengo muchísima sed.
なだめる||apaciguar|{泣|な}く {子|こ}を なだめる。|Calmo al niño que llora.
ありふれた||corriente, común|ありふれた {話|はなし}に すぎない。|No es más que una historia corriente.
かねて||desde hace tiempo|かねて {計画|けいかく}した {旅|たび}に {出|で}る。|Hago el viaje que planeaba hace tiempo.
あらかじめ||con antelación|あらかじめ {電話|でんわ}で {予約|よやく}する。|Reservo antes por teléfono.
たやすい||sencillo, fácil|{言|い}うのは たやすい。|Decirlo es fácil.
れんが||ladrillo|れんがの {家|いえ}に {住|す}む。|Vivo en una casa de ladrillo.
いたわる||tratar con cuidado|お{年寄|としよ}りを いたわる。|Cuido con cariño a los mayores.
いじる||toquetear|^いじめる
わら||paja|わらで {屋根|やね}を {作|つく}る。|Hacen el tejado de paja.
もぐ||arrancar (fruta)|{木|き}から {柿|かき}を もぐ。|Arranco un caqui del árbol.
わんぱく||travieso|わんぱくな {子|こ}どもたち。|Unos niños traviesos.
ほのめかす||insinuar|{辞任|じにん}を ほのめかす。|Insinúa que dimitirá.
もたれる||apoyarse; sentar pesado|{壁|かべ}に もたれて {立|た}つ。|Estoy de pie apoyado en la pared.
さぞ||sin duda, seguramente|さぞ {疲|つか}れたでしょう。|Seguro que está cansado.
おびただしい||innumerable, enorme|おびただしい {数|かず}の {鳥|とり}。|Una cantidad enorme de pájaros.
しなやか||flexible, ágil|しなやかな {体|からだ}で {踊|おど}る。|Baila con un cuerpo flexible.
うろつく||merodear|{男|おとこ}が {家|いえ}の {前|まえ}を うろつく。|Un hombre merodea ante la casa.
こしらえる||preparar, fabricar|{木|き}の {箱|はこ}を こしらえる。|Fabrico una caja de madera.
もめる||haber discusiones|{遺産|いさん}の ことで もめる。|Discuten por la herencia.
ぼかす||difuminar, hablar vagamente|{答|こた}えを ぼかす。|Respondo con vaguedad.
にじむ||correrse (tinta), traslucirse|{紙|かみ}に インクが にじむ。|La tinta se corre en el papel.
ろくに||apenas, como es debido|{忙|いそが}しくて ろくに {寝|ね}ていない。|Con tanto trabajo apenas duermo.
すね||espinilla|すねを {机|つくえ}に ぶつけた。|Me di en la espinilla con la mesa.
ござ||estera|{縁側|えんがわ}に ござを {敷|し}く。|Pongo una estera en la galería.
バラ色|バラいろ|color rosado|バラ{色|いろ}の {未来|みらい}を {夢見|ゆめみ}る。|Sueño con un futuro de color de rosa.
くどい||reiterativo, pesado|^くどくど
けなす||criticar, menospreciar|{人|ひと}の {作品|さくひん}を けなす。|Critica la obra ajena.
もたらす||acarrear, traer|{台風|たいふう}が {被害|ひがい}を もたらす。|El tifón causa daños.
ひざまずく||arrodillarse|{神|かみ}の {前|まえ}に ひざまずく。|Me arrodillo ante Dios.
うずくまる||acurrucarse|{痛|いた}くて {道|みち}に うずくまる。|Me acurruco en la calle de dolor.
ためらう||dudar, vacilar|{買|か}うのを ためらう。|Dudo si comprarlo.
しつけ||educación, disciplina|{犬|いぬ}の しつけは {難|むずか}しい。|Educar a un perro es difícil.
たくましい||fuerte, robusto|たくましい {腕|うで}の {男|おとこ}。|Un hombre de brazos robustos.
なびく||ondear, plegarse a|{旗|はた}が {風|かぜ}に なびく。|La bandera ondea al viento.
それる||desviarse (del rumbo)|^行き過ぎ
かつて||antaño, antes|かつて ここに {城|しろ}が あった。|Antaño hubo aquí un castillo.
面|めん|superficie, máscara|{能|のう}の {面|めん}を つける。|Me pongo la máscara de nō.
あらゆる||todo tipo de, todos|あらゆる {手段|しゅだん}を {試|ため}す。|Pruebo todos los medios.
あるいは||o, o bien|{賛成|さんせい}か、あるいは {反対|はんたい}か。|¿A favor, o en contra?
顔なじみ|かおなじみ|conocido, cara familiar|^顔
かすか||tenue, débil|かすかな {音|おと}が {聞|き}こえた。|Se oyó un leve ruido.
こもる||encerrarse, llenarse de|{部屋|へや}に こもって {本|ほん}を {読|よ}む。|Leo encerrado en mi cuarto.
さらう||dragar; repasar|^さらさら
好き好き|すきずき|cuestión de gustos|{服|ふく}は {人|ひと}の {好き好|すきず}きだ。|La ropa es cuestión de gustos.
せいぜい||como mucho, a lo sumo|せいぜい {三千|さんぜん}{円|えん}だろう。|Serán tres mil yenes a lo sumo.
つやつや||lustroso|つやつや した {髪|かみ}だ。|Es un pelo lustroso.
とびきり||extraordinario|とびきり {新鮮|しんせん}な {魚|さかな}。|Pescado fresquísimo.
にわか||repentino|にわか {雨|あめ}に あう。|Me pilla un chubasco repentino.
ねばねば||pegajoso, viscoso|{納豆|なっとう}は ねばねば する。|El nattō es pegajoso.
ひばり||alondra|{空高|そらたか}く ひばりが {鳴|な}く。|Canta la alondra en lo alto.
ふさがる||estar ocupado, taponarse|^雪崩
またがる||montar a horcajadas, extenderse|{馬|うま}に またがる。|Monto a caballo.
まちまち||diversos, desiguales|{形|かたち}は まちまちだ。|Las formas son diversas.
みなす||considerar como|{返事|へんじ}が なければ {賛成|さんせい}と みなす。|Si no responde, se considera a favor.
むしろ||más bien|{休|やす}むより むしろ {働|はたら}きたい。|Más que descansar, quiero trabajar.
ゆりかご||cuna|{赤ん坊|あかんぼう}が ゆりかごで {眠|ねむ}る。|El bebé duerme en la cuna.
一度に|いちどに|a la vez, de una vez|^言う
いっぺんに||todo a la vez|いっぺんに {全部|ぜんぶ}は {運|はこ}べない。|No puedo llevarlo todo a la vez.
貸間|かしま|habitación de alquiler|{学生|がくせい}に {貸間|かしま}を {貸|か}す。|Alquilo una habitación a estudiantes.
さす||verter, echar gotas|^さすが
知らず知らず|しらずしらず|sin darse cuenta|{知らず知|しらずし}らず {涙|なみだ}が {出|で}た。|Se me saltaron las lágrimas sin darme cuenta.
すまない||perdón, lo siento|{迷惑|めいわく}を かけて すまない。|Perdona las molestias.
ちんぷんかんぷん||no entender ni jota|{数式|すうしき}は ちんぷんかんぷんだ。|Las fórmulas me suenan a chino.
都市ガス|としガス|gas ciudad|{台所|だいどころ}は {都市|とし}ガスを {使|つか}う。|La cocina usa gas ciudad.
あんこ||pasta dulce de judías|^小豆
あん||relleno dulce de judías|^あんな
いささか||un tanto (formal)|いささか {疲|つか}れた。|Estoy un tanto cansado.
イスラム教|イスラムきょう|islam|イスラム{教|きょう}の {寺院|じいん}を {訪|たず}ねる。|Visito una mezquita.
とぼける||hacerse el tonto|{彼|かれ}は とぼけた {顔|かお}を した。|Se hizo el tonto.
なぜか||por alguna razón|なぜか {眠|ねむ}れない。|Por alguna razón no puedo dormir.
はしたない||indecoroso, ordinario|はしたない まねを するな。|No seas ordinario.
はたき||plumero|はたきで ほこりを {払|はら}う。|Quito el polvo con el plumero.
はねる||rebotar, atropellar|^ぴょんぴょん
はらむ||entrañar, estar preñada|^はらぺこ
不意に|ふいに|de improviso|{後|うし}ろから {不意|ふい}に {呼|よ}ばれた。|Me llamaron de improviso por detrás.
歩行者天国|ほこうしゃてんごく|calle peatonal|{日曜|にちよう}は {歩行者天国|ほこうしゃてんごく}に なる。|El domingo la calle se hace peatonal.
ボヤ||conato de incendio|{台所|だいどころ}で ボヤが {出|で}た。|Hubo un conato de incendio en la cocina.
まんざら||no del todo (malo)|まんざら うそでも ない。|No es del todo mentira.
みるみる||en un abrir y cerrar de ojos|みるみる {顔|かお}が {赤|あか}く なった。|Se puso rojo en un momento.
もつれる||enredarse|{足|あし}が もつれて {転|ころ}ぶ。|Se me enredan los pies y me caigo.
よくも||¡cómo te atreves!|よくも だましたな。|¡Cómo te atreves a engañarme!
ろくな||decente (con negación)|ろくな {仕事|しごと}が ない。|No hay ningún trabajo decente.
間に合わせ|まにあわせ|apaño provisional|^間に合わせる
あながち||no necesariamente|あながち まちがいでは ない。|No es necesariamente un error.
うやむや||impreciso, sin aclarar|{話|はなし}が うやむやに {終|お}わる。|El asunto acaba sin aclararse.
あの世|あのよ|el más allá|{祖父|そふ}は あの{世|よ}へ {行|い}った。|Mi abuelo se fue al más allá.
がらん||desierto, vacío|{夜|よる}の {駅|えき}は がらんと している。|La estación de noche está desierta.
そうして||y así, entonces|そうして {二人|ふたり}は {結婚|けっこん}した。|Y así se casaron.
にもかかわらず||a pesar de|{雨|あめ} にもかかわらず {客|きゃく}が {来|き}た。|A pesar de la lluvia vino gente.
やりきれない||insoportable|{暑|あつ}くて やりきれない。|Este calor es insoportable.
コレラ||cólera|{昔|むかし}、コレラが {流行|りゅうこう}した。|Hace tiempo hubo una epidemia de cólera.
ムッと||ofenderse; aire viciado|{彼|かれ}の {言葉|ことば}に ムッと した。|Me ofendieron sus palabras.
いっそ||mejor aún, antes bien|いっそ {死|し}んで しまいたい。|Casi preferiría morirme.
おろか||ni que decir tiene|{歩|ある}く ことは おろか {立|た}てない。|No puede ni ponerse en pie, y menos andar.
空地|あきち|solar vacío|{空地|あきち}で {子|こ}どもが {遊|あそ}ぶ。|Los niños juegan en el solar.
ひな||polluelo|{鳥|とり}の ひなが かえる。|Nacen los polluelos.
インキ||tinta (de imprenta)|{赤|あか}い インキで {印|しるし}を つける。|Marco con tinta roja.
会見|かいけん|rueda de prensa, entrevista|{両国|りょうこく}の {首相|しゅしょう}が {共同|きょうどう}で {会見|かいけん}した。|Ambos primeros ministros comparecieron juntos.
前年|ぜんねん|el año anterior|{円高|えんだか}で {輸出|ゆしゅつ}が {前年|ぜんねん}より {減|へ}る。|Con el yen fuerte se exporta menos que el año anterior.
円高|えんだか|yen fuerte|^前年
大国|たいこく|gran potencia|^協議
学会|がっかい|sociedad académica, congreso|{学会|がっかい}で {学長|がくちょう}が {発表|はっぴょう}する。|El rector expone en el congreso.
白書|はくしょ|libro blanco, informe oficial|{円安|えんやす}の {影響|えいきょう}を {白書|はくしょ}に まとめる。|El libro blanco recoge el efecto del yen débil.
本名|ほんみょう|nombre verdadero|{彼|かれ}の {本名|ほんみょう}を {知|し}らない。|No sé su nombre verdadero.
本店|ほんてん|tienda principal|{銀行|ぎんこう}の {本店|ほんてん}は {南西|なんせい}に ある。|La sede del banco está al suroeste.
名目|めいもく|pretexto, nominal|{名目|めいもく}だけの {社長|しゃちょう}だ。|Es presidente solo de nombre.
学長|がくちょう|rector|^学会
中立|ちゅうりつ|neutralidad|{中立|ちゅうりつ}の {立場|たちば}を {守|まも}る。|Mantiene una postura neutral.
南西|なんせい|suroeste|^本店
北東|ほくとう|noreste|{台風|たいふう}は {北東|ほくとう}から {北西|ほくせい}へ {進|すす}む。|El tifón va del nordeste al noroeste.
円安|えんやす|yen débil|^白書
書道|しょどう|caligrafía|{書道|しょどう}の {教室|きょうしつ}に {通|かよ}う。|Voy a clases de caligrafía.
本国|ほんごく|país de origen|{本国|ほんごく}に {帰|かえ}る。|Vuelve a su país de origen.
北西|ほくせい|noroeste|^北東
南東|なんとう|sureste|{南東|なんとう}の {風|かぜ}が {吹|ふ}く。|Sopla viento del sureste.
週休|しゅうきゅう|descanso semanal|{会社|かいしゃ}は {週休|しゅうきゅう} {二日|ふつか}だ。|En la empresa hay dos días de descanso semanal.
一円|いちえん|toda la región|{関東|かんとう} {一円|いちえん}に {雪|ゆき}が {降|ふ}る。|Nieva en toda la región de Kantō.
生前|せいぜん|en vida|{祖父|そふ}が {生前|せいぜん} {愛|あい}した {庭|にわ}。|El jardín que mi abuelo amó en vida.
目下|もっか|en este momento|{目下|もっか}、{原因|げんいん}を {調査中|ちょうさちゅう}だ。|En este momento se investiga la causa.
`;
