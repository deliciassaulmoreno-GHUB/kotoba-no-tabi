'use strict';
// ============================================================
//  AMPLIACIÓN DE VOCABULARIO COMÚN, N5 a N2
//  Mismo formato que vocab.js; «@* nivel» = se reparte entre todos los lugares (data.js)
// ============================================================
const VOCAB_TEXT_COMUN = `
@* 1
生徒|せいと|alumno/a (de escuela)|この {学校|がっこう}の {生徒|せいと}は {三百人|さんびゃくにん}です。|Esta escuela tiene trescientos alumnos.
兄弟|きょうだい|hermanos|{兄弟|きょうだい}は {三人|さんにん}です。|Somos tres hermanos.
奥さん|おくさん|esposa (de otro)|{山田|やまだ}さんの {奥|おく}さんは {先生|せんせい}です。|La esposa de Yamada es profesora.
自分|じぶん|uno mismo|{自分|じぶん}で ご{飯|はん}を {作|つく}ります。|Me hago la comida yo mismo.
大勢|おおぜい|mucha gente|{駅|えき}に {人|ひと}が {大勢|おおぜい} います。|Hay mucha gente en la estación.
外国|がいこく|país extranjero|{外国|がいこく}の {友|とも}だちに {手紙|てがみ}を {書|か}きます。|Escribo una carta a un amigo del extranjero.
交番|こうばん|puesto de policía|{駅|えき}の {前|まえ}に {交番|こうばん}が あります。|Delante de la estación hay un puesto de policía.
八百屋|やおや|verdulería|{八百屋|やおや}で {野菜|やさい}を {買|か}います。|Compro verdura en la verdulería.
本屋|ほんや|librería|{本屋|ほんや}で {辞書|じしょ}を {買|か}いました。|Compré un diccionario en la librería.
今晩|こんばん|esta noche|{今晩|こんばん} {電話|でんわ}します。|Te llamo esta noche.
毎晩|まいばん|todas las noches|{毎晩|まいばん} {本|ほん}を {読|よ}みます。|Leo un libro cada noche.
毎週|まいしゅう|todas las semanas|{毎週|まいしゅう} {日曜日|にちようび}に テニスを します。|Juego al tenis todos los domingos.
毎月|まいつき|todos los meses|{毎月|まいつき} {母|はは}に {手紙|てがみ}を {書|か}きます。|Escribo a mi madre todos los meses.
毎年|まいとし|todos los años|{毎年|まいとし} {夏|なつ}に {海|うみ}へ {行|い}きます。|Voy al mar todos los veranos.
時間|じかん|tiempo; hora(s)|{今日|きょう}は {時間|じかん}が ありません。|Hoy no tengo tiempo.
夏休み|なつやすみ|vacaciones de verano|{夏休|なつやす}みに {京都|きょうと}へ {行|い}きます。|En las vacaciones de verano voy a Kioto.
病気|びょうき|enfermedad|{病気|びょうき}で {学校|がっこう}を {休|やす}みました。|Falté a clase por enfermedad.
風邪|かぜ|resfriado|{風邪|かぜ}の {薬|くすり}を ください。|Deme medicina para el resfriado.
台所|だいどころ|cocina (lugar)|{母|はは}は {台所|だいどころ}に います。|Mi madre está en la cocina.
冷蔵庫|れいぞうこ|frigorífico|{牛乳|ぎゅうにゅう}は {冷蔵庫|れいぞうこ}の {中|なか}です。|La leche está dentro del frigorífico.
葉書|はがき|postal|{京都|きょうと}で {葉書|はがき}を {買|か}いました。|Compré una postal en Kioto.
作文|さくぶん|redacción|{日本語|にほんご}で {作文|さくぶん}を {書|か}きます。|Escribo una redacción en japonés.
字|じ|letra, carácter|{先生|せんせい}の {字|じ}は きれいです。|La letra del profesor es bonita.
紅茶|こうちゃ|té negro|{紅茶|こうちゃ}に {砂糖|さとう}を {入|い}れます。|Le pongo azúcar al té.
茶色|ちゃいろ|marrón|{茶色|ちゃいろ}の {靴|くつ}を {買|か}いました。|Compré unos zapatos marrones.
首|くび|cuello|きりんは {首|くび}が {長|なが}いです。|La jirafa tiene el cuello largo.
背|せ|estatura; espalda|{兄|あに}は {背|せ}が {高|たか}いです。|Mi hermano mayor es alto.
お腹|おなか|barriga, tripa|お{腹|なか}が {痛|いた}いです。|Me duele la barriga.
広い|ひろい|amplio, espacioso|この {公園|こうえん}は とても {広|ひろ}いです。|Este parque es muy amplio.
狭い|せまい|estrecho, pequeño|{私|わたし}の {部屋|へや}は {狭|せま}いです。|Mi habitación es pequeña.
低い|ひくい|bajo|この {椅子|いす}は {低|ひく}いです。|Esta silla es baja.
丸い|まるい|redondo|{丸|まる}い {時計|とけい}が あります。|Hay un reloj redondo.
汚い|きたない|sucio|{手|て}が {汚|きたな}いですよ。|Tienes las manos sucias.
まずい||que sabe mal|この スープは まずいです。|Esta sopa está mala.
本当|ほんとう|verdad|それは {本当|ほんとう}ですか。|¿Eso es verdad?
一番|いちばん|el más, el número uno|{果物|くだもの}の {中|なか}で りんごが {一番|いちばん} {好|す}きです。|De las frutas, la que más me gusta es la manzana.
呼ぶ|よぶ|llamar|{駅|えき}で タクシーを {呼|よ}びました。|Llamé un taxi en la estación.
置く|おく|poner, dejar|{机|つくえ}の {上|うえ}に {本|ほん}を {置|お}きます。|Dejo el libro sobre la mesa.
押す|おす|empujar, pulsar|{赤|あか}い ボタンを {押|お}して ください。|Pulse el botón rojo.
飛ぶ|とぶ|volar|{鳥|とり}が {空|そら}を {飛|と}びます。|El pájaro vuela por el cielo.
降る|ふる|caer (lluvia, nieve)|{明日|あした}は {雨|あめ}が {降|ふ}ります。|Mañana lloverá.
並ぶ|ならぶ|ponerse en fila|{店|みせ}の {前|まえ}に {人|ひと}が {並|なら}んで います。|Hay gente en fila delante de la tienda.
消す|けす|apagar, borrar|{寝|ね}る {前|まえ}に {電気|でんき}を {消|け}します。|Apago la luz antes de dormir.
つける||encender|{暗|くら}いですから、{電気|でんき}を つけて ください。|Está oscuro; encienda la luz, por favor.
返す|かえす|devolver|{図書館|としょかん}に {本|ほん}を {返|かえ}します。|Devuelvo el libro a la biblioteca.
渡す|わたす|entregar (en mano)|{先生|せんせい}に {宿題|しゅくだい}を {渡|わた}します。|Entrego los deberes al profesor.
出す|だす|sacar; enviar|かばんから {本|ほん}を {出|だ}します。|Saco un libro de la cartera.
出かける|でかける|salir (de casa)|{父|ちち}は {毎朝|まいあさ} {早|はや}く {出|で}かけます。|Mi padre sale temprano todas las mañanas.
できる||poder, saber hacer|{妹|いもうと}は {料理|りょうり}が できます。|Mi hermana pequeña sabe cocinar.
要る|いる|necesitarse|お{金|かね}が {要|い}ります。|Hace falta dinero.
履く|はく|ponerse (calzado, pantalón)|{黒|くろ}い {靴|くつ}を {履|は}きます。|Me pongo los zapatos negros.
まっすぐ||recto, derecho|この {道|みち}を まっすぐ {行|い}って ください。|Siga recto por esta calle.
もっと||más|もっと ゆっくり {話|はな}して ください。|Hable más despacio, por favor.
ちょうど||justo, exactamente|{今|いま} ちょうど {九時|くじ}です。|Ahora son las nueve en punto.
テーブル||mesa|テーブルの {上|うえ}に {花|はな}が あります。|Hay flores sobre la mesa.
ベッド||cama|ベッドで {寝|ね}ます。|Duermo en una cama.
シャワー||ducha|{朝|あさ} シャワーを {浴|あ}びます。|Me ducho por la mañana.
ジュース||zumo|{冷|つめ}たい ジュースを {飲|の}みます。|Bebo un zumo frío.
ビール||cerveza|{父|ちち}は ビールが {好|す}きです。|A mi padre le gusta la cerveza.
コップ||vaso|コップに {水|みず}を {入|い}れます。|Echo agua en el vaso.
スプーン||cuchara|スプーンで カレーを {食|た}べます。|Como el curry con cuchara.
何歳|なんさい|cuántos años (edad)|お{母|かあ}さんは {何歳|なんさい}ですか。|¿Cuántos años tiene tu madre?
@* 2
以上|いじょう|o más, más de|{十八歳|じゅうはっさい}{以上|いじょう}の {人|ひと}だけ {入|い}れます。|Solo pueden entrar mayores de dieciocho años.
以下|いか|o menos, menos de|{千円|せんえん}{以下|いか}の {店|みせ}を {探|さが}して います。|Busco un sitio de mil yenes o menos.
区役所|くやくしょ|oficina municipal de distrito|{区役所|くやくしょ}で {住所|じゅうしょ}を {変|か}えました。|Cambié mi dirección en la oficina del distrito.
県|けん|prefectura|{長野県|ながのけん}は {山|やま}が {多|おお}い。|La prefectura de Nagano tiene muchas montañas.
住所|じゅうしょ|dirección, señas|ここに {名前|なまえ}と {住所|じゅうしょ}を {書|か}いて ください。|Escriba aquí su nombre y dirección.
近所|きんじょ|vecindario|{近所|きんじょ}に {新|あたら}しい {店|みせ}が できた。|Han abierto una tienda nueva en el vecindario.
途中|とちゅう|a mitad de camino|{学校|がっこう}へ {行|い}く {途中|とちゅう}で {雨|あめ}が {降|ふ}った。|Llovió de camino a la escuela.
場合|ばあい|caso|{地震|じしん}の {場合|ばあい}は {机|つくえ}の {下|した}に {入|はい}って ください。|En caso de terremoto, métase bajo la mesa.
機会|きかい|ocasión, oportunidad|{日本人|にほんじん}と {話|はな}す {機会|きかい}が {少|すく}ない。|Tengo pocas ocasiones de hablar con japoneses.
都合|つごう|conveniencia, disponibilidad|{明日|あした}は {都合|つごう}が {悪|わる}い。|Mañana no me viene bien.
用事|ようじ|asunto, recado|{用事|ようじ}が あるので、{先|さき}に {帰|かえ}ります。|Tengo un asunto, así que me voy antes.
用意|ようい|preparativos, disposición|{食事|しょくじ}の {用意|ようい}が できた。|La comida está lista.
心配|しんぱい|preocupación|{母|はは}の {病気|びょうき}が {心配|しんぱい}だ。|Me preocupa la enfermedad de mi madre.
安心|あんしん|tranquilidad, alivio|{元気|げんき}な {声|こえ}を {聞|き}いて {安心|あんしん}した。|Me tranquilizó oír su voz animada.
失礼|しつれい|descortesía|{人|ひと}の {顔|かお}を じっと {見|み}るのは {失礼|しつれい}だ。|Es descortés mirar fijamente a la gente.
遠慮|えんりょ|reserva, reparo|どうぞ {遠慮|えんりょ}しないで {食|た}べて ください。|Coma sin reparo, por favor.
招待|しょうたい|invitación|{友|とも}だちを {誕生日|たんじょうび}に {招待|しょうたい}した。|Invité a mis amigos a mi cumpleaños.
運動|うんどう|ejercicio físico|{毎朝|まいあさ} {公園|こうえん}で {運動|うんどう}する。|Hago ejercicio en el parque cada mañana.
試合|しあい|partido, combate|{明日|あした}は {大切|たいせつ}な {試合|しあい}が ある。|Mañana hay un partido importante.
具合|ぐあい|estado, condición|{今日|きょう}は {体|からだ}の {具合|ぐあい}が {悪|わる}い。|Hoy no me encuentro bien.
怪我|けが|herida|{弟|おとうと}が {足|あし}に {怪我|けが}を した。|Mi hermano pequeño se hizo una herida en el pie.
入院|にゅういん|ingreso en el hospital|{祖父|そふ}が {先週|せんしゅう} {入院|にゅういん}した。|Mi abuelo ingresó la semana pasada en el hospital.
退院|たいいん|alta hospitalaria|{来週|らいしゅう} {退院|たいいん}できる そうだ。|Dicen que la semana que viene le dan el alta.
お見舞い|おみまい|visita a un enfermo|{病院|びょういん}へ お{見舞|みま}いに {行|い}く。|Voy al hospital a visitar a un enfermo.
熱|ねつ|fiebre; calor|{熱|ねつ}が あるので {会社|かいしゃ}を {休|やす}む。|Tengo fiebre, así que no voy al trabajo.
力|ちから|fuerza|{弟|おとうと}は {力|ちから}が {強|つよ}い。|Mi hermano pequeño tiene mucha fuerza.
寝坊|ねぼう|quedarse dormido|{寝坊|ねぼう}して {電車|でんしゃ}に {遅|おく}れた。|Me quedé dormido y perdí el tren.
水道|すいどう|agua corriente|{水道|すいどう}の {水|みず}が {冷|つめ}たい。|El agua del grifo está fría.
引き出し|ひきだし|cajón|{鍵|かぎ}は {机|つくえ}の {引き出|ひきだ}しに ある。|La llave está en el cajón de la mesa.
社長|しゃちょう|presidente de empresa|{社長|しゃちょう}の {話|はなし}は いつも {長|なが}い。|Los discursos del presidente siempre son largos.
部長|ぶちょう|jefe de departamento|{部長|ぶちょう}は {今|いま} {会議中|かいぎちゅう}です。|El jefe del departamento está reunido.
公務員|こうむいん|funcionario|{兄|あに}は {公務員|こうむいん}に なった。|Mi hermano mayor se hizo funcionario.
看護師|かんごし|enfermero/a|{看護師|かんごし}が {優|やさ}しく {手伝|てつだ}って くれた。|La enfermera me ayudó con amabilidad.
歯医者|はいしゃ|dentista|{明日|あした} {歯医者|はいしゃ}に {行|い}かなければ ならない。|Mañana tengo que ir al dentista.
高校生|こうこうせい|estudiante de instituto|{娘|むすめ}は {高校生|こうこうせい}に なった。|Mi hija ya va al instituto.
小学校|しょうがっこう|escuela primaria|{家|いえ}の {近|ちか}くに {小学校|しょうがっこう}が ある。|Hay una escuela primaria cerca de casa.
親|おや|padres, progenitor|{親|おや}に {本当|ほんとう}の ことを {話|はな}した。|Les conté la verdad a mis padres.
家内|かない|mi esposa|{家内|かない}は {今|いま} {出|で}かけて います。|Mi esposa ha salido.
お宅|おたく|su casa (cortés)|{明日|あした} {先生|せんせい}の お{宅|たく}へ {行|い}く。|Mañana voy a casa del profesor.
昼間|ひるま|durante el día|{昼間|ひるま}は {仕事|しごと}で {家|いえ}に いない。|De día no estoy en casa por el trabajo.
今度|こんど|la próxima vez|{今度|こんど} {一緒|いっしょ}に {食事|しょくじ}を しましょう。|La próxima vez comamos juntos.
今夜|こんや|esta noche (formal)|{今夜|こんや}は {星|ほし}が よく {見|み}える。|Esta noche se ven bien las estrellas.
明後日|あさって|pasado mañana|{明後日|あさって}から {旅行|りょこう}に {行|い}く。|Pasado mañana me voy de viaje.
一昨日|おととい|anteayer|{一昨日|おととい} {京都|きょうと}に {着|つ}いた。|Llegué a Kioto anteayer.
久しぶり|ひさしぶり|después de mucho tiempo|{久|ひさ}しぶりに {友|とも}だちに {会|あ}った。|Vi a un amigo después de mucho tiempo.
急に|きゅうに|de repente, bruscamente|{急|きゅう}に {空|そら}が {暗|くら}く なった。|De repente el cielo se oscureció.
特に|とくに|en especial|{果物|くだもの}の {中|なか}で {特|とく}に {梨|なし}が {好|す}きだ。|De la fruta, me gusta en especial la pera japonesa.
非常に|ひじょうに|sumamente|この {問題|もんだい}は {非常|ひじょう}に {難|むずか}しい。|Este problema es sumamente difícil.
例えば|たとえば|por ejemplo|{赤|あか}い {果物|くだもの}、{例|たと}えば りんごが {好|す}きだ。|Me gusta la fruta roja, por ejemplo la manzana.
ほとんど||casi todo|{仕事|しごと}は ほとんど {終|お}わった。|El trabajo está casi terminado.
もちろん||por supuesto|もちろん {私|わたし}も {行|い}きます。|Por supuesto que yo también voy.
しばらく||durante un rato|ここで しばらく {待|ま}って ください。|Espere aquí un rato, por favor.
そろそろ||ya va siendo hora de|そろそろ {帰|かえ}りましょう。|Ya va siendo hora de volver.
はっきり||con claridad|{山|やま}が はっきり {見|み}える。|Se ve la montaña con claridad.
しっかり||con firmeza, bien|{朝ご飯|あさごはん}を しっかり {食|た}べる。|Desayunar bien.
代わりに|かわりに|en lugar de|{父|ちち}の {代|か}わりに {私|わたし}が {行|い}った。|Fui yo en lugar de mi padre.
無理|むり|imposible, excesivo|{今日中|きょうじゅう}に {終|お}わらせるのは {無理|むり}だ。|Es imposible terminarlo hoy.
変|へん|raro, extraño|この {牛乳|ぎゅうにゅう}は {変|へん}な {味|あじ}が する。|Esta leche sabe rara.
大事|だいじ|importante, preciado|これは {祖母|そぼ}から もらった {大事|だいじ}な {時計|とけい}だ。|Es un reloj valioso que me dio mi abuela.
ひどい||terrible, cruel|{昨日|きのう}は ひどい {雨|あめ}だった。|Ayer cayó una lluvia terrible.
連れる|つれる|llevar consigo a alguien|{子|こ}どもを {連|つ}れて {動物園|どうぶつえん}へ {行|い}く。|Voy al zoo llevando a mi hijo.
倒れる|たおれる|caerse, desplomarse|{台風|たいふう}で {木|き}が {倒|たお}れた。|El tifón derribó un árbol.
割れる|われる|romperse (cristal, plato)|{地震|じしん}で {皿|さら}が {割|わ}れた。|Se rompieron platos por el terremoto.
汚れる|よごれる|ensuciarse|{雨|あめ}で {靴|くつ}が {汚|よご}れた。|Se me ensuciaron los zapatos con la lluvia.
乾く|かわく|secarse|{今日|きょう}は {服|ふく}が すぐ {乾|かわ}く。|Hoy la ropa se seca enseguida.
濡れる|ぬれる|mojarse|{傘|かさ}が なくて {濡|ぬ}れて しまった。|No tenía paraguas y me mojé.
落とす|おとす|dejar caer, perder|{駅|えき}で {財布|さいふ}を {落|お}とした。|Se me cayó la cartera en la estación.
止める|とめる|parar, detener|{家|いえ}の {前|まえ}に {車|くるま}を {止|と}める。|Paro el coche delante de casa.
決まる|きまる|decidirse|{旅行|りょこう}の {日|ひ}が {決|き}まった。|Ya está decidido el día del viaje.
変える|かえる|cambiar (algo)|{電車|でんしゃ}の {時間|じかん}を {変|か}えた。|Cambié la hora del tren.
上がる|あがる|subir|{野菜|やさい}の {値段|ねだん}が {上|あ}がった。|Ha subido el precio de la verdura.
下がる|さがる|bajar, disminuir|{薬|くすり}を {飲|の}んだら {熱|ねつ}が {下|さ}がった。|Tomé la medicina y me bajó la fiebre.
起こす|おこす|despertar (a alguien)|{明日|あした} {六時|ろくじ}に {起|お}こして ください。|Despiérteme mañana a las seis, por favor.
過ぎる|すぎる|pasar, exceder|{約束|やくそく}の {時間|じかん}を {過|す}ぎて いる。|Ya ha pasado la hora acordada.
謝る|あやまる|pedir perdón|{遅|おく}れた ことを {友|とも}だちに {謝|あやま}った。|Le pedí perdón a mi amigo por llegar tarde.
治る|なおる|curarse|{風邪|かぜ}は もう {治|なお}りました。|Ya se me ha curado el resfriado.
包帯|ほうたい|venda|{足|あし}に {包帯|ほうたい}を {巻|ま}く。|Vendarse el pie.
アルバイト||trabajo por horas|{夏休|なつやす}みに アルバイトを する。|Trabajo por horas en las vacaciones de verano.
ガラス||vidrio|{窓|まど}の ガラスが {割|わ}れた。|Se rompió el cristal de la ventana.
@* 3
数える|かぞえる|contar (números)|{子|こ}どもが {星|ほし}を {数|かぞ}えて いる。|El niño está contando las estrellas.
数字|すうじ|cifra, número|{数字|すうじ}を {漢字|かんじ}で {書|か}く。|Escribir las cifras en kanji.
勝つ|かつ|ganar, vencer|{試合|しあい}に {勝|か}って {嬉|うれ}しい。|Estoy contento de haber ganado el partido.
負ける|まける|perder (un partido)|{昨日|きのう}の {試合|しあい}は {負|ま}けて しまった。|Perdimos el partido de ayer.
与党|よとう|partido en el poder|{与党|よとう}の {意見|いけん}と {野党|やとう}の {意見|いけん}が {違|ちが}う。|El partido en el poder y la oposición opinan distinto.
制度|せいど|sistema, régimen|{新|あたら}しい {教育制度|きょういくせいど}が {始|はじ}まる。|Empieza un nuevo sistema educativo.
総理大臣|そうりだいじん|primer ministro|{総理大臣|そうりだいじん}が テレビで {話|はな}した。|El primer ministro habló por televisión.
委員会|いいんかい|comité|{委員会|いいんかい}は {計画|けいかく}に {賛成|さんせい}した。|El comité aprobó el plan.
警官|けいかん|agente de policía|{警官|けいかん}に {道|みち}を {尋|たず}ねた。|Le pregunté el camino a un policía.
関係|かんけい|relación|{天気|てんき}と {気分|きぶん}は {関係|かんけい}が ある。|El tiempo y el ánimo guardan relación.
革命|かくめい|revolución|{革命|かくめい}で {国|くに}が {変|か}わった。|El país cambió con la revolución.
勢い|いきおい|ímpetu, fuerza|{水|みず}が {勢|いきお}いよく {流|なが}れる。|El agua corre con fuerza.
位置|いち|posición, ubicación|{地図|ちず}で {店|みせ}の {位置|いち}を {確|たし}かめる。|Comprobar en el mapa la ubicación de la tienda.
疑う|うたがう|dudar, sospechar|{警察|けいさつ}は その {男|おとこ}を {疑|うたが}って いる。|La policía sospecha de ese hombre.
与える|あたえる|dar, conceder|{動物|どうぶつ}に {餌|えさ}を {与|あた}えないで ください。|No dé comida a los animales.
役割|やくわり|papel, función|{家族|かぞく}の {中|なか}で それぞれ {役割|やくわり}が ある。|En la familia cada uno tiene su papel.
役に立つ|やくにたつ|ser útil|この {辞書|じしょ}は とても {役に立|やくにた}つ。|Este diccionario es muy útil.
身長|しんちょう|altura (de una persona)|{半年|はんとし}で {身長|しんちょう}が {伸|の}びた。|He crecido en medio año.
規則|きそく|regla, norma|{学校|がっこう}の {規則|きそく}を {守|まも}る。|Respetar las normas de la escuela.
副作用|ふくさよう|efecto secundario|この {薬|くすり}は {副作用|ふくさよう}が {少|すく}ない。|Este medicamento tiene pocos efectos secundarios.
計算|けいさん|cálculo|{弟|おとうと}は {計算|けいさん}が {速|はや}い。|Mi hermano pequeño calcula rápido.
述べる|のべる|exponer, expresar|{会議|かいぎ}で {自分|じぶん}の {意見|いけん}を {述|の}べる。|Expresar la propia opinión en la reunión.
九州|きゅうしゅう|Kyūshū|{九州|きゅうしゅう}は {温泉|おんせん}で {有名|ゆうめい}だ。|Kyūshū es famosa por sus aguas termales.
例|れい|ejemplo|{例|れい}を {見|み}て {答|こた}えを {書|か}く。|Escribir la respuesta siguiendo el ejemplo.
期限|きげん|plazo|{宿題|しゅくだい}の {期限|きげん}は {明日|あした}だ。|El plazo de los deberes es mañana.
限る|かぎる|limitar(se)|{入場|にゅうじょう}は {会員|かいいん}に {限|かぎ}る。|La entrada se limita a los socios.
欧米|おうべい|Europa y América|{欧米|おうべい}の {文化|ぶんか}を {研究|けんきゅう}する。|Investigar la cultura de Europa y América.
賞|しょう|premio|{彼|かれ}の {小説|しょうせつ}が {賞|しょう}を {取|と}った。|Su novela ganó un premio.
個人|こじん|individuo|{個人|こじん}の {情報|じょうほう}を {守|まも}る。|Proteger la información personal.
週末|しゅうまつ|fin de semana|{週末|しゅうまつ}は {家|いえ}で {過|す}ごす。|Paso el fin de semana en casa.
脳|のう|cerebro|よく {眠|ねむ}ると {脳|のう}が {休|やす}まる。|Dormir bien descansa el cerebro.
含む|ふくむ|contener, incluir|{料金|りょうきん}は {朝ご飯|あさごはん}を {含|ふく}む。|El precio incluye el desayuno.
量|りょう|cantidad|{塩|しお}の {量|りょう}を {減|へ}らす。|Reducir la cantidad de sal.
仲良し|なかよし|amigos íntimos|{二人|ふたり}は {子|こ}どもの {頃|ころ}から {仲良|なかよ}しだ。|Los dos son íntimos amigos desde niños.
改良|かいりょう|mejora (técnica)|{米|こめ}の {種|たね}を {改良|かいりょう}する。|Mejorar las semillas de arroz.
針|はり|aguja|{時計|とけい}の {針|はり}が {止|と}まって いる。|Las agujas del reloj están paradas.
管理|かんり|gestión, control|{健康|けんこう}の {管理|かんり}は {大切|たいせつ}だ。|Es importante controlar la salud.
直接|ちょくせつ|directamente|{本人|ほんにん}に {直接|ちょくせつ} {聞|き}いて ください。|Pregúnteselo directamente a la persona.
効果|こうか|efecto, eficacia|この {薬|くすり}は {効果|こうか}が ある。|Esta medicina hace efecto.
処理|しょり|tratamiento, gestión|ごみの {処理|しょり}が {問題|もんだい}に なって いる。|El tratamiento de la basura se ha vuelto un problema.
反省|はんせい|reflexión sobre los errores|{失敗|しっぱい}を {反省|はんせい}して {次|つぎ}に {生|い}かす。|Reflexionar sobre el error y aprovecharlo la próxima vez.
復旧|ふっきゅう|restablecimiento|{電車|でんしゃ}の {復旧|ふっきゅう}に {時間|じかん}が かかる。|El tren tarda en restablecerse.
否定|ひてい|negación|{彼|かれ}は {噂|うわさ}を {否定|ひてい}した。|Él desmintió el rumor.
井戸|いど|pozo|{庭|にわ}の {井戸|いど}から {水|みず}を {運|はこ}ぶ。|Llevar agua del pozo del jardín.
戸棚|とだな|armario, alacena|{戸棚|とだな}に {皿|さら}を {片付|かたづ}ける。|Guardar los platos en la alacena.
殺人|さつじん|asesinato|{警察|けいさつ}が {殺人事件|さつじんじけん}を {調|しら}べる。|La policía investiga un caso de asesinato.
捜査|そうさ|investigación policial|{事件|じけん}の {捜査|そうさ}が {続|つづ}いて いる。|Continúa la investigación del caso.
完成|かんせい|finalización|{新|あたら}しい {橋|はし}が {完成|かんせい}した。|Se ha terminado el nuevo puente.
超える|こえる|superar (una cifra)|{気温|きおん}が {三十度|さんじゅうど}を {超|こ}えた。|La temperatura superó los treinta grados.
捕まえる|つかまえる|atrapar|{警官|けいかん}が {泥棒|どろぼう}を {捕|つか}まえた。|El policía atrapó al ladrón.
採用|さいよう|contratación, adopción|{会社|かいしゃ}が {若|わか}い {人|ひと}を {採用|さいよう}する。|La empresa contrata a gente joven.
拡大|かくだい|ampliación|{画面|がめん}の {地図|ちず}を {拡大|かくだい}する。|Ampliar el mapa de la pantalla.
販売|はんばい|venta|{切符|きっぷ}の {販売|はんばい}は {十時|じゅうじ}からだ。|La venta de billetes empieza a las diez.
幅|はば|anchura|この {道|みち}は {幅|はば}が {狭|せま}い。|Este camino es estrecho.
一般|いっぱん|general, común|{庭園|ていえん}は {一般|いっぱん}に {公開|こうかい}されて いる。|El jardín está abierto al público en general.
貿易|ぼうえき|comercio exterior|{父|ちち}は {貿易|ぼうえき}の {会社|かいしゃ}で {働|はたら}いて いる。|Mi padre trabaja en una empresa de comercio exterior.
諸国|しょこく|varios países|アジア{諸国|しょこく}を {旅行|りょこう}する。|Viajar por los países de Asia.
演劇|えんげき|teatro (arte)|{大学|だいがく}で {演劇|えんげき}を {学|まな}ぶ。|Estudiar teatro en la universidad.
運河|うんが|canal|{小樽|おたる}の {運河|うんが}は {夜|よる}が {美|うつく}しい。|El canal de Otaru es bonito de noche.
適当|てきとう|adecuado; a la ligera|{適当|てきとう}な {言葉|ことば}を {選|えら}ぶ。|Elegir la palabra adecuada.
夫婦|ふうふ|matrimonio (pareja)|{隣|となり}の {夫婦|ふうふ}は {仲|なか}が いい。|El matrimonio de al lado se lleva bien.
種類|しゅるい|tipo, clase|{桜|さくら}には {多|おお}くの {種類|しゅるい}が ある。|Hay muchos tipos de cerezo.
児童|じどう|niños (de primaria)|{児童|じどう}が {列|れつ}を {作|つく}って {歩|ある}く。|Los niños caminan en fila.
逆|ぎゃく|contrario, inverso|{駅|えき}とは {逆|ぎゃく}の {方向|ほうこう}に {歩|ある}いた。|Caminé en dirección contraria a la estación.
暴力|ぼうりょく|violencia|どんな {理由|りゆう}でも {暴力|ぼうりょく}は {許|ゆる}されない。|La violencia no se permite por ningún motivo.
背中|せなか|espalda|{祖父|そふ}の {背中|せなか}を {押|お}す。|Empujo la espalda de mi abuelo.
頼む|たのむ|pedir, encargar|{友|とも}だちに {手伝|てつだ}いを {頼|たの}む。|Pedir ayuda a un amigo.
信頼|しんらい|confianza|{部下|ぶか}に {信頼|しんらい}される {上司|じょうし}。|Un jefe en quien confían sus subordinados.
倍|ばい|doble|{値段|ねだん}が {倍|ばい}に なった。|El precio se ha duplicado.
平均|へいきん|media, promedio|クラスの {平均|へいきん}は {七十点|ななじゅってん}だ。|La media de la clase es de setenta puntos.
億|おく|cien millones|{日本|にほん}の {人口|じんこう}は {一億人|いちおくにん}を {超|こ}える。|La población de Japón supera los cien millones.
警察署|けいさつしょ|comisaría|{財布|さいふ}を {警察署|けいさつしょ}に {届|とど}けた。|Entregué la cartera en la comisaría.
停電|ていでん|apagón|{台風|たいふう}で {停電|ていでん}に なった。|Hubo un apagón por el tifón.
大陸|たいりく|continente|{船|ふね}で {大陸|たいりく}に {渡|わた}る。|Cruzar al continente en barco.
熱帯|ねったい|trópico|{熱帯|ねったい}の {植物|しょくぶつ}を {育|そだ}てる。|Cultivar plantas tropicales.
羽|はね|pluma; ala|{白|しろ}い {鳥|とり}の {羽|はね}を {拾|ひろ}った。|Recogí una pluma de un pájaro blanco.
普通|ふつう|normal, corriente|{普通|ふつう}の {電車|でんしゃ}は {急行|きゅうこう}より {遅|おそ}い。|El tren ordinario es más lento que el expreso.
改善|かいぜん|mejora|{生活|せいかつ}を {改善|かいぜん}する。|Mejorar la forma de vida.
結婚|けっこん|matrimonio, boda|{姉|あね}は {来月|らいげつ} {結婚|けっこん}する。|Mi hermana mayor se casa el mes que viene.
厚い|あつい|grueso (libro, tela)|{厚|あつ}い {本|ほん}を {一日|いちにち}で {読|よ}んだ。|Leí un libro grueso en un día.
年齢|ねんれい|edad|{年齢|ねんれい}を {聞|き}くのは {失礼|しつれい}だ。|Es de mala educación preguntar la edad.
高級|こうきゅう|de lujo|{銀座|ぎんざ}には {高級|こうきゅう}な {店|みせ}が {多|おお}い。|En Ginza hay muchas tiendas de lujo.
出版|しゅっぱん|publicación|{彼|かれ}は {詩|し}の {本|ほん}を {出版|しゅっぱん}した。|Publicó un libro de poemas.
通勤|つうきん|ir al trabajo|{毎日|まいにち} {電車|でんしゃ}で {通勤|つうきん}する。|Voy al trabajo en tren todos los días.
血|ち|sangre|{指|ゆび}から {血|ち}が {出|で}て いる。|Me sale sangre del dedo.
週刊誌|しゅうかんし|revista semanal|{駅|えき}の {売店|ばいてん}で {週刊誌|しゅうかんし}を {買|か}う。|Comprar una revista semanal en el quiosco de la estación.
雑誌|ざっし|revista|{雑誌|ざっし}に {店|みせ}の {写真|しゃしん}が {載|の}った。|Salió una foto de la tienda en una revista.
変更|へんこう|cambio, modificación|{予定|よてい}の {変更|へんこう}を {連絡|れんらく}する。|Avisar de un cambio de planes.
犯人|はんにん|culpable, criminal|{犯人|はんにん}は まだ {逃|に}げて いる。|El culpable sigue huido.
宇宙|うちゅう|universo, espacio|{宇宙|うちゅう}から {地球|ちきゅう}を {眺|なが}める。|Contemplar la Tierra desde el espacio.
戻る|もどる|volver, regresar|{忘|わす}れ{物|もの}を {取|と}りに {家|いえ}へ {戻|もど}る。|Volver a casa a por algo olvidado.
巨大|きょだい|gigantesco|{巨大|きょだい}な {船|ふね}が {港|みなと}に {入|はい}った。|Un barco gigantesco entró en el puerto.
触る|さわる|tocar|{作品|さくひん}に {触|さわ}らないで ください。|No toque las obras.
依頼|いらい|encargo, petición|{調査|ちょうさ}を {専門家|せんもんか}に {依頼|いらい}する。|Encargar la investigación a un experto.
枚数|まいすう|número de hojas|{切手|きって}の {枚数|まいすう}を {数|かぞ}える。|Contar el número de sellos.
お互い|おたがい|mutuamente|{困|こま}った {時|とき}は お{互|たが}いに {助|たす}け{合|あ}う。|En los apuros nos ayudamos mutuamente.
恵まれる|めぐまれる|verse favorecido con|この {町|まち}は {自然|しぜん}に {恵|めぐ}まれて いる。|Este pueblo goza de una naturaleza privilegiada.
君|きみ|tú (familiar)|{君|きみ}の {意見|いけん}を {聞|き}かせて ほしい。|Quiero oír tu opinión.
駐車場|ちゅうしゃじょう|aparcamiento|{駐車場|ちゅうしゃじょう}は {店|みせ}の {裏|うら}に ある。|El aparcamiento está detrás de la tienda.
雇う|やとう|contratar, emplear|{店|みせ}で {学生|がくせい}を {雇|やと}う。|Contratar a un estudiante en la tienda.
暮らす|くらす|vivir, pasar la vida|{田舎|いなか}で {静|しず}かに {暮|く}らす。|Vivir tranquilo en el campo.
預ける|あずける|dejar en depósito|{駅|えき}で {荷物|にもつ}を {預|あず}ける。|Dejar el equipaje en la estación.
心臓|しんぞう|corazón (órgano)|{走|はし}ると {心臓|しんぞう}が {速|はや}く {動|うご}く。|Al correr el corazón late rápido.
照らす|てらす|iluminar|{月|つき}が {海|うみ}を {照|て}らす。|La luna ilumina el mar.
秒|びょう|segundo (tiempo)|{信号|しんごう}は {三十秒|さんじゅうびょう}で {変|か}わる。|El semáforo cambia en treinta segundos.
歯|は|diente|{寝|ね}る {前|まえ}に {歯|は}を {磨|みが}く。|Lavarse los dientes antes de dormir.
童話|どうわ|cuento infantil|{子|こ}どもに {童話|どうわ}を {読|よ}む。|Leerle un cuento a un niño.
毛糸|けいと|lana de tejer|{毛糸|けいと}で {手袋|てぶくろ}を {編|あ}む。|Tejer unos guantes de lana.
衣服|いふく|ropa, vestimenta|{濡|ぬ}れた {衣服|いふく}を {乾|かわ}かす。|Secar la ropa mojada.
炭|すみ|carbón vegetal|{炭|すみ}で {魚|さかな}を {焼|や}く。|Asar pescado al carbón.
印刷|いんさつ|impresión (en papel)|{資料|しりょう}を {印刷|いんさつ}して {配|くば}る。|Imprimir los documentos y repartirlos.
お湯|おゆ|agua caliente|お{湯|ゆ}を {沸|わ}かして お{茶|ちゃ}を {入|い}れる。|Hervir agua y preparar té.
箱|はこ|caja|{箱|はこ}の {中|なか}に {菓子|かし}が ある。|Hay dulces en la caja.
孫|まご|nieto/a|{孫|まご}の {写真|しゃしん}を {飾|かざ}る。|Poner una foto del nieto.
糸|いと|hilo|{針|はり}に {糸|いと}を {通|とお}す。|Enhebrar una aguja.
小麦|こむぎ|trigo|{小麦|こむぎ}の {粉|こな}で パンを {作|つく}る。|Hacer pan con harina de trigo.
冷房|れいぼう|aire acondicionado|{暑|あつ}いので {冷房|れいぼう}を つけた。|Puse el aire acondicionado porque hacía calor.
暖房|だんぼう|calefacción|{冬|ふゆ}は {暖房|だんぼう}が ないと {眠|ねむ}れない。|En invierno no puedo dormir sin calefacción.
購入|こうにゅう|compra (formal)|{切符|きっぷ}は {駅|えき}で {購入|こうにゅう}できる。|Los billetes se pueden comprar en la estación.
無駄|むだ|inútil, desperdicio|{時間|じかん}を {無駄|むだ}に しない。|No desperdiciar el tiempo.
迷惑|めいわく|molestia|{電車|でんしゃ}で {騒|さわ}ぐと {迷惑|めいわく}に なる。|Alborotar en el tren molesta a los demás.
既に|すでに|ya (formal)|{列車|れっしゃ}は {既|すで}に {出発|しゅっぱつ}した。|El tren ya ha salido.
書類|しょるい|documentos, papeles
選手|せんしゅ|jugador/a, deportista
姉妹|しまい|hermanas
叩く|たたく|golpear
全員|ぜんいん|todos los miembros
地面|じめん|suelo, superficie
調子|ちょうし|estado, tono
任せる|まかせる|confiar, dejar en manos de
渇く|かわく|tener sed
手術|しゅじゅつ|operación quirúrgica
少年|しょうねん|muchacho
新入生|しんにゅうせい|alumno/a de nuevo ingreso
敵|てき|enemigo
悩む|なやむ|angustiarse, preocuparse
得る|える|obtener
亀|かめ|tortuga
態度|たいど|actitud
教師|きょうし|docente
読書|どくしょ|lectura
僕|ぼく|yo (masculino)|{僕|ぼく}の {夢|ゆめ}は {医者|いしゃ}に なる ことだ。|Mi sueño es ser médico.
文句|もんく|queja|{食事|しょくじ}に {文句|もんく}を {言|い}う。|Quejarse de la comida.
縦|たて|vertical, a lo largo|{日本語|にほんご}を {縦|たて}に {書|か}く。|Escribir japonés en vertical.
可能性|かのうせい|posibilidad
味方|みかた|aliado
整理|せいり|ordenación
塾|じゅく|academia de refuerzo|{夜|よる}は {塾|じゅく}に {通|かよ}う。|Voy a una academia por la noche.
真剣|しんけん|serio, en serio|{真剣|しんけん}に {将来|しょうらい}を {考|かんが}える。|Pensar en serio en el futuro.
社員|しゃいん|empleado
年末|ねんまつ|fin de año|{年末|ねんまつ}は {仕事|しごと}が {忙|いそが}しい。|A fin de año hay mucho trabajo.
墓|はか|tumba|{先祖|せんぞ}の {墓|はか}に {参|まい}る。|Visitar la tumba de los antepasados.
条件|じょうけん|condición
囲む|かこむ|rodear
穴|あな|agujero|{地面|じめん}に {穴|あな}を {掘|ほ}る。|Cavar un agujero en el suelo.
掘る|ほる|cavar
受け取る|うけとる|recibir, cobrar
鬼|おに|ogro, demonio|{節分|せつぶん}に {鬼|おに}を {追い払|おいはら}う。|En Setsubun se ahuyenta a los demonios.
訪問|ほうもん|visita
貼る|はる|pegar
検査|けんさ|análisis, examen
地方|ちほう|región|{地方|ちほう}の {小|ちい}さな {町|まち}で {暮|く}らす。|Vivir en un pueblo pequeño de provincias.
開発|かいはつ|desarrollo
確認|かくにん|comprobación
張る|はる|tensar, extender
煙|けむり|humo
桃|もも|melocotón|{岡山|おかやま}の {桃|もも}は {甘|あま}い。|Los melocotones de Okayama son dulces.
組織|そしき|organización
破れる|やぶれる|romperse, rasgarse
慌てる|あわてる|apurarse, aturdirse|{慌|あわ}てて {家|いえ}を {出|で}る。|Salir de casa a toda prisa.
舌|した|lengua|{熱|あつ}い {茶|ちゃ}で {舌|した}を {火傷|やけど}する。|Quemarse la lengua con té caliente.
見直す|みなおす|revisar
愛|あい|amor
謎|なぞ|enigma, misterio
泡|あわ|burbuja, espuma|{石鹸|せっけん}の {泡|あわ}で {手|て}を {洗|あら}う。|Lavarse las manos con la espuma del jabón.
判断|はんだん|juicio, decisión
理科|りか|ciencias (asignatura)
食後|しょくご|después de comer
正確|せいかく|exacto
発見|はっけん|descubrimiento
戦う|たたかう|luchar
引っ越す|ひっこす|mudarse
干す|ほす|tender, secar
宝|たから|tesoro
餅|もち|mochi, pastel de arroz
刺す|さす|pinchar
政治家|せいじか|político/a
国民|こくみん|ciudadanía
虹|にじ|arcoíris|{雨上|あめあ}がりに {虹|にじ}が {出|で}る。|Tras la lluvia sale el arcoíris.
蚊|か|mosquito|{蚊|か}に {刺|さ}されて かゆい。|Me ha picado un mosquito y me escuece.
運命|うんめい|destino
瓶|びん|botella
抜く|ぬく|sacar, quitar
製品|せいひん|producto|{新|あたら}しい {製品|せいひん}を {売|う}る。|Vender un producto nuevo.
球|たま|bola, balón
名人|めいじん|maestro, virtuoso
嘘|うそ|mentira
労働|ろうどう|trabajo, labor
親戚|しんせき|parientes|{正月|しょうがつ}に {親戚|しんせき}が {集|あつ}まる。|En Año Nuevo se reúnen los parientes.
正月|しょうがつ|Año Nuevo
美術|びじゅつ|bellas artes|{美術|びじゅつ}の {授業|じゅぎょう}で {絵|え}を {描|えが}く。|Pintar en la clase de arte.
薬局|やっきょく|farmacia
@* 4
氏名|しめい|nombre y apellidos|{書類|しょるい}に {氏名|しめい}を {記入|きにゅう}する。|Escribir nombre y apellidos en el documento.
藤|ふじ|glicinia|{五月|ごがつ}に {藤|ふじ}の {花|はな}が {咲|さ}く。|La glicinia florece en mayo.
裁判|さいばん|juicio|{裁判|さいばん}で {証言|しょうげん}を する。|Testificar en un juicio.
視線|しせん|mirada|{人々|ひとびと}の {視線|しせん}を {感|かん}じる。|Sentir las miradas de la gente.
無視|むし|ignorar, hacer caso omiso|{信号|しんごう}を {無視|むし}しては いけない。|No hay que saltarse los semáforos.
衛生|えいせい|higiene|{台所|だいどころ}の {衛生|えいせい}に {気|き}を つける。|Cuidar la higiene de la cocina.
監督|かんとく|director, entrenador|{監督|かんとく}が {選手|せんしゅ}を {励|はげ}ます。|El entrenador anima a los jugadores.
審査|しんさ|examen, evaluación|{作品|さくひん}の {審査|しんさ}に {一週間|いっしゅうかん} かかる。|La evaluación de las obras lleva una semana.
韓国|かんこく|Corea del Sur|{韓国|かんこく}から {観光客|かんこうきゃく}が {来|く}る。|Vienen turistas de Corea del Sur.
大衆|たいしゅう|las masas, el gran público|{映画|えいが}は {大衆|たいしゅう}の {娯楽|ごらく}だ。|El cine es el entretenimiento de las masas.
福岡|ふくおか|Fukuoka|{福岡|ふくおか}の {屋台|やたい}で ラーメンを {食|た}べる。|Comer ramen en un puesto de Fukuoka.
松|まつ|pino|{海岸|かいがん}に {松|まつ}の {林|はやし}が {続|つづ}く。|Los pinares se suceden en la costa.
佐賀|さが|Saga|{佐賀|さが}は {陶器|とうき}で {知|し}られて いる。|Saga es conocida por su cerámica.
投票|とうひょう|votación|{日曜日|にちようび}に {投票|とうひょう}に {行|い}く。|El domingo voy a votar.
推測|すいそく|suposición, conjetura|それは {推測|すいそく}に {過|す}ぎない。|No es más que una conjetura.
検討|けんとう|estudio, consideración|{計画|けいかく}を もう{一度|いちど} {検討|けんとう}する。|Estudiar de nuevo el plan.
長崎|ながさき|Nagasaki|{長崎|ながさき}は {坂|さか}の {多|おお}い {町|まち}だ。|Nagasaki es una ciudad con muchas cuestas.
昭和|しょうわ|era Shōwa (1926-1989)|{昭和|しょうわ}の {時代|じだい}を {懐|なつ}かしむ。|Recordar con nostalgia la era Shōwa.
筋肉|きんにく|músculo|{運動|うんどう}で {筋肉|きんにく}を {鍛|きた}える。|Fortalecer los músculos con ejercicio.
秘密|ひみつ|secreto|これは {二人|ふたり}だけの {秘密|ひみつ}だ。|Este es un secreto entre los dos.
我慢|がまん|aguante, paciencia|{痛|いた}みを {我慢|がまん}する。|Aguantar el dolor.
奈良|なら|Nara|{奈良|なら}の {大仏|だいぶつ}を {見|み}に {行|い}く。|Ir a ver el Gran Buda de Nara.
郡|ぐん|distrito rural|この {村|むら}は {郡|ぐん}の {北|きた}に ある。|Este pueblo está al norte del distrito.
埼玉|さいたま|Saitama|{埼玉|さいたま}は {東京|とうきょう}の {北|きた}に ある。|Saitama está al norte de Tokio.
贈り物|おくりもの|regalo, obsequio|{贈り物|おくりもの}を きれいに {包|つつ}む。|Envolver bonito un regalo.
操作|そうさ|manejo (de un aparato)|{機械|きかい}の {操作|そうさ}を {覚|おぼ}える。|Aprender el manejo de la máquina.
詰める|つめる|llenar, meter apretado|{箱|はこ}に {本|ほん}を {詰|つ}める。|Llenar una caja de libros.
双子|ふたご|gemelos|{双子|ふたご}の {姉妹|しまい}は よく {似|に}て いる。|Las hermanas gemelas se parecen mucho.
単純|たんじゅん|simple, sencillo|{単純|たんじゅん}な {間違|まちが}いを する。|Cometer un error simple.
盗む|ぬすむ|robar|{誰|だれ}かに {自転車|じてんしゃ}を {盗|ぬす}まれた。|Alguien me robó la bicicleta.
吸う|すう|aspirar; fumar|{朝|あさ}の {空気|くうき}を {吸|す}う。|Respirar el aire de la mañana.
年賀状|ねんがじょう|tarjeta de Año Nuevo|{友人|ゆうじん}に {年賀状|ねんがじょう}を {書|か}く。|Escribir una tarjeta de Año Nuevo a un amigo.
翌日|よくじつ|día siguiente|{祭|まつ}りの {翌日|よくじつ}は {静|しず}かだった。|El día siguiente a la fiesta fue tranquilo.
沖縄|おきなわ|Okinawa|{沖縄|おきなわ}の {海|うみ}は {透明|とうめい}だ。|El mar de Okinawa es transparente.
透明|とうめい|transparente
制御|せいぎょ|control (técnico)|{機械|きかい}を {電気|でんき}で {制御|せいぎょ}する。|Controlar la máquina con electricidad.
道徳|どうとく|moral, ética|{学校|がっこう}で {道徳|どうとく}を {教|おし}える。|Enseñar ética en la escuela.
里|さと|aldea, tierra natal|{山|やま}から {里|さと}へ {下|お}りる。|Bajar del monte a la aldea.
熊|くま|oso|{山|やま}で {熊|くま}に {出会|であ}った。|Me encontré con un oso en el monte.
倉庫|そうこ|almacén|{商品|しょうひん}を {倉庫|そうこ}に {運|はこ}ぶ。|Llevar la mercancía al almacén.
合唱|がっしょう|canto coral|{学校|がっこう}の {合唱|がっしょう}の {練習|れんしゅう}に {出|で}る。|Ir al ensayo del coro de la escuela.
封筒|ふうとう|sobre|{手紙|てがみ}を {封筒|ふうとう}に {入|い}れる。|Meter la carta en un sobre.
胸|むね|pecho|{感動|かんどう}で {胸|むね}が いっぱいに なる。|Se me llena el pecho de emoción.
誤解|ごかい|malentendido|{誤解|ごかい}を {解|と}くために {話し合|はなしあ}う。|Hablar para deshacer un malentendido.
賢い|かしこい|inteligente, listo|この {犬|いぬ}は {賢|かしこ}い。|Este perro es listo.
腕|うで|brazo|{重|おも}い {荷物|にもつ}で {腕|うで}が {痛|いた}い。|Me duele el brazo por el equipaje pesado.
旗|はた|bandera|{風|かぜ}に {旗|はた}が {揺|ゆ}れる。|La bandera ondea al viento.
詩|し|poema|{海|うみ}に ついての {詩|し}を {書|か}く。|Escribir un poema sobre el mar.
茨城|いばらき|Ibaraki|{茨城|いばらき}の {納豆|なっとう}は {有名|ゆうめい}だ。|El nattō de Ibaraki es famoso.
納豆|なっとう|nattō (soja fermentada)
新潟|にいがた|Niigata|{新潟|にいがた}は {米|こめ}の {産地|さんち}だ。|Niigata es tierra de arroz.
産地|さんち|lugar de producción
液体|えきたい|líquido|この {液体|えきたい}は {水|みず}より {重|おも}い。|Este líquido es más pesado que el agua.
貧しい|まずしい|pobre|{貧|まず}しい {家|いえ}に {生|う}まれた。|Nació en una familia pobre.
肩|かた|hombro|{母|はは}の {肩|かた}を {叩|たた}く。|Darle golpecitos en los hombros a mi madre.
零度|れいど|cero grados|{気温|きおん}が {零度|れいど}まで {下|さ}がる。|La temperatura baja hasta los cero grados.
幼い|おさない|de corta edad, infantil|{幼|おさな}い {頃|ころ}の {記憶|きおく}が {残|のこ}る。|Quedan recuerdos de la infancia.
乾杯|かんぱい|brindis|{全員|ぜんいん}で {乾杯|かんぱい}する。|Brindar todos juntos.
皆|みな|todos|{皆|みな}が {笑|わら}って いる。|Todos se ríen.
柔軟|じゅうなん|flexible|{柔軟|じゅうなん}に {考|かんが}える。|Pensar con flexibilidad.
矢印|やじるし|flecha (señal)|{矢印|やじるし}の {方向|ほうこう}に {進|すす}む。|Avanzar en la dirección de la flecha.
恋人|こいびと|novio/a, pareja|{恋人|こいびと}と {夜景|やけい}を {眺|なが}める。|Contemplar la vista nocturna con la pareja.
腰|こし|cintura, zona lumbar|{腰|こし}を {曲|ま}げて {挨拶|あいさつ}する。|Saludar inclinando la cintura.
山梨|やまなし|Yamanashi|{山梨|やまなし}から {富士山|ふじさん}が {見|み}える。|Desde Yamanashi se ve el monte Fuji.
鉱山|こうざん|mina|{昔|むかし}の {鉱山|こうざん}を {見学|けんがく}する。|Visitar una antigua mina.
見学|けんがく|visita de estudio
一匹|いっぴき|un animal (pequeño)|{庭|にわ}に {猫|ねこ}が {一匹|いっぴき} いる。|Hay un gato en el jardín.
一軒家|いっけんや|casa unifamiliar|{郊外|こうがい}の {一軒家|いっけんや}で {暮|く}らす。|Vivir en una casa a las afueras.
毒|どく|veneno|この {植物|しょくぶつ}には {毒|どく}が ある。|Esta planta es venenosa.
栃木|とちぎ|Tochigi|{日光|にっこう}は {栃木|とちぎ}に ある。|Nikkō está en Tochigi.
岐阜|ぎふ|Gifu|{岐阜|ぎふ}の {山村|さんそん}を {訪|おとず}れる。|Visitar una aldea de montaña de Gifu.
直径|ちょっけい|diámetro|{直径|ちょっけい} {二|に}メートルの {鐘|かね}。|Una campana de dos metros de diámetro.
棒|ぼう|palo, vara|{棒|ぼう}で {地面|じめん}に {絵|え}を {描|えが}く。|Dibujar en el suelo con un palo.
手帳|てちょう|agenda|{予定|よてい}を {手帳|てちょう}に {書|か}く。|Apuntar los planes en la agenda.
木綿|もめん|algodón|{木綿|もめん}の シャツは {涼|すず}しい。|Las camisas de algodón son frescas.
汗|あせ|sudor|{汗|あせ}を {拭|ふ}いて {水|みず}を {飲|の}む。|Secarse el sudor y beber agua.
召し上がる|めしあがる|comer, beber (honorífico)|どうぞ {召し上|めしあ}がって ください。|Sírvase, por favor.
脂|あぶら|grasa (animal)|この {肉|にく}は {脂|あぶら}が {多|おお}い。|Esta carne tiene mucha grasa.
肌|はだ|piel|{冬|ふゆ}は {肌|はだ}が {乾燥|かんそう}する。|En invierno la piel se reseca.
滋賀|しが|Shiga|{滋賀|しが}には {大|おお}きな {湖|みずうみ}が ある。|En Shiga hay un gran lago.
鈍い|にぶい|sordo, lento, romo|{腰|こし}に {鈍|にぶ}い {痛|いた}みが ある。|Tengo un dolor sordo en la zona lumbar.
巣|す|nido|{鳥|とり}が {木|き}に {巣|す}を {作|つく}る。|El pájaro hace un nido en el árbol.
泥|どろ|barro|{雨|あめ}の {後|あと}、{道|みち}が {泥|どろ}に なった。|Tras la lluvia el camino se embarró.
泥棒|どろぼう|ladrón|{夜中|よなか}に {泥棒|どろぼう}が {入|はい}った。|De madrugada entró un ladrón.
隅|すみ|rincón|{部屋|へや}の {隅|すみ}に {花|はな}を {置|お}く。|Poner flores en un rincón de la habitación.
偶然|ぐうぜん|casualidad|{駅|えき}で {偶然|ぐうぜん} {先生|せんせい}に {会|あ}った。|Me encontré por casualidad con el profesor en la estación.
磨く|みがく|pulir, cepillar|{靴|くつ}を {磨|みが}く。|Lustrar los zapatos.
姓|せい|apellido|{結婚|けっこん}して {姓|せい}が {変|か}わる。|Cambiar de apellido al casarse.
粒|つぶ|grano, gota|{米|こめ}を {一粒|ひとつぶ}も {残|のこ}さない。|No dejar ni un grano de arroz.
歌詞|かし|letra de canción|{歌詞|かし}の {意味|いみ}を {考|かんが}える。|Pensar en el significado de la letra.
偉い|えらい|admirable, importante|{毎日|まいにち} {練習|れんしゅう}する とは {偉|えら}い。|Es admirable que practique a diario.
胃|い|estómago|{食|た}べ{過|す}ぎて {胃|い}が {痛|いた}い。|Me duele el estómago por comer demasiado.
腸|ちょう|intestino|{腸|ちょう}の {調子|ちょうし}を {整|ととの}える。|Regular el intestino.
皮膚|ひふ|piel (medicina)|{薬|くすり}を {皮膚|ひふ}に {塗|ぬ}る。|Aplicar la pomada en la piel.
芽|め|brote|{春|はる}に なると {芽|め}が {出|で}る。|En primavera salen los brotes.
洗濯|せんたく|colada|{天気|てんき}が いいので {洗濯|せんたく}を する。|Hago la colada porque hace buen tiempo.
沸かす|わかす|hervir (agua)|{湯|ゆ}を {沸|わ}かす。|Hervir agua.
灰色|はいいろ|gris|{灰色|はいいろ}の {空|そら}から {雪|ゆき}が {降|ふ}る。|Cae nieve de un cielo gris.
愛媛|えひめ|Ehime|{愛媛|えひめ}の みかんは {甘|あま}い。|Las mandarinas de Ehime son dulces.
小舟|こぶね|barca|{小舟|こぶね}で {島|しま}に {渡|わた}る。|Cruzar a la isla en barca.
刀|かたな|espada japonesa|{武士|ぶし}が {刀|かたな}を {抜|ぬ}く。|El samurái desenvaina la espada.
弓|ゆみ|arco (arma)|{弓|ゆみ}で {的|まと}を {狙|ねら}う。|Apuntar al blanco con el arco.
憎む|にくむ|odiar|{罪|つみ}を {憎|にく}んで {人|ひと}を {憎|にく}まず。|Odiar el delito y no a la persona.
肯定|こうてい|afirmación|{彼|かれ}は {質問|しつもん}に {肯定|こうてい}も {否定|ひてい}も しない。|Ni afirma ni niega la pregunta.
乾燥|かんそう|sequedad|{空気|くうき}が {乾燥|かんそう}して いる。|El aire está seco.
家畜|かちく|ganado|{家畜|かちく}に {水|みず}を やる。|Dar agua al ganado.
坊さん|ぼうさん|monje budista (coloquial)|お{寺|てら}の {坊|ぼう}さんが {鐘|かね}を {鳴|な}らす。|El monje del templo toca la campana.
赤ん坊|あかんぼう|bebé, criatura|{赤ん坊|あかんぼう}が {笑|わら}った。|El bebé se ha reído.
羊|ひつじ|oveja|{牧場|ぼくじょう}で {羊|ひつじ}を {飼|か}う。|Criar ovejas en una granja.
挟む|はさむ|poner entre dos cosas|パンに {肉|にく}を {挟|はさ}む。|Poner carne entre el pan.
曇る|くもる|nublarse|{午後|ごご}から {曇|くも}る でしょう。|Por la tarde se nublará.
俺|おれ|yo (masc. informal)|{俺|おれ}に {任|まか}せて くれ。|Déjamelo a mí.
袖|そで|manga|{着物|きもの}の {袖|そで}が {長|なが}い。|La manga del kimono es larga.
この頃|このごろ|últimamente, estos días|この{頃|ごろ} よく {眠|ねむ}れない。|Últimamente no duermo bien.
水滴|すいてき|gota de agua|{窓|まど}に {水滴|すいてき}が つく。|Se forman gotas de agua en la ventana.
爪|つめ|uña|{爪|つめ}を {短|みじか}く {切|き}る。|Cortarse las uñas.
鍵|かぎ|llave|{玄関|げんかん}の {鍵|かぎ}を {閉|し}める。|Echar la llave de la entrada.
枕|まくら|almohada|{枕|まくら}が {高|たか}くて {眠|ねむ}れない。|La almohada es alta y no puedo dormir.
天丼|てんどん|bol de arroz con tempura|{浅草|あさくさ}で {天丼|てんどん}を {食|た}べる。|Comer un tendon en Asakusa.
眉|まゆ|ceja|{驚|おどろ}いて {眉|まゆ}を {上|あ}げる。|Levantar las cejas de sorpresa.
伺う|うかがう|preguntar, visitar (humilde)|{明日|あした} {三時|さんじ}に {伺|うかが}います。|Pasaré a verle mañana a las tres.
蜂蜜|はちみつ|miel|パンに {蜂蜜|はちみつ}を {塗|ぬ}る。|Untar miel en el pan.
膝|ひざ|rodilla|{転|ころ}んで {膝|ひざ}を {打|う}った。|Me caí y me golpeé la rodilla.
喉|のど|garganta|{喉|のど}が {渇|かわ}いた。|Tengo sed.
拭く|ふく|limpiar con un paño|{布|ぬの}で {机|つくえ}を {拭|ふ}く。|Limpiar la mesa con un paño.
肘|ひじ|codo|{机|つくえ}に {肘|ひじ}を つく。|Apoyar el codo en la mesa.
掛け算|かけざん|multiplicación|{子|こ}どもが {掛け算|かけざん}を {覚|おぼ}える。|El niño aprende a multiplicar.
揺れる|ゆれる|temblar, balancearse|{地震|じしん}で {家|いえ}が {揺|ゆ}れた。|La casa tembló por el terremoto.
扱う|あつかう|tratar, manejar|{古|ふる}い {器|うつわ}を {丁寧|ていねい}に {扱|あつか}う。|Tratar con cuidado una vasija antigua.
伴う|ともなう|conllevar, acompañar|{手術|しゅじゅつ}には {危険|きけん}が {伴|ともな}う。|La operación conlleva riesgos.
冒険|ぼうけん|aventura|{少年|しょうねん}が {冒険|ぼうけん}の {旅|たび}に {出|で}る。|El muchacho sale a la aventura.
先輩|せんぱい|compañero mayor, veterano|{先輩|せんぱい}に {仕事|しごと}を {教|おそ}わる。|Aprender el trabajo de un veterano.
歓迎|かんげい|bienvenida|{新入生|しんにゅうせい}を {歓迎|かんげい}する。|Dar la bienvenida a los nuevos alumnos.
尻尾|しっぽ|cola, rabo|{犬|いぬ}が {尻尾|しっぽ}を {振|ふ}る。|El perro mueve la cola.
叱る|しかる|regañar|{母|はは}に {叱|しか}られた。|Mi madre me regañó.
臭い|くさい|maloliente|{魚|さかな}が {腐|くさ}って {臭|くさ}い。|El pescado se pudrió y huele mal.
徐々に|じょじょに|poco a poco|{病気|びょうき}が {徐々|じょじょ}に {回復|かいふく}する。|Recuperarse poco a poco de la enfermedad.
飽きる|あきる|hartarse, aburrirse|{同|おな}じ {料理|りょうり}に {飽|あ}きた。|Me he hartado de la misma comida.
太鼓|たいこ|tambor japonés|{祭|まつ}りで {太鼓|たいこ}を {叩|たた}く。|Tocar el tambor en la fiesta.
及ぶ|およぶ|alcanzar, extenderse a|{被害|ひがい}は {広|ひろ}い {地域|ちいき}に {及|およ}んだ。|Los daños alcanzaron una amplia zona.
維持|いじ|mantenimiento, conservación|{健康|けんこう}を {維持|いじ}する。|Mantener la salud.
抵抗|ていこう|resistencia|{敵|てき}の {攻撃|こうげき}に {抵抗|ていこう}する。|Resistir el ataque enemigo.
狙う|ねらう|apuntar, tener como objetivo|{優勝|ゆうしょう}を {狙|ねら}う。|Aspirar al campeonato.
葬式|そうしき|funeral|{祖父|そふ}の {葬式|そうしき}に {参列|さんれつ}する。|Asistir al funeral de mi abuelo.
逮捕|たいほ|detención, arresto|{容疑者|ようぎしゃ}が {逮捕|たいほ}された。|Detuvieron al sospechoso.
迫る|せまる|acercarse, apremiar|{締め切|しめき}りが {迫|せま}る。|Se acerca la fecha límite.
締め切り|しめきり|fecha límite
発言|はつげん|declaración, intervención
禁じる|きんじる|prohibir
上昇|じょうしょう|subida, ascenso
選択|せんたく|elección, opción|{難|むずか}しい {選択|せんたく}を {迫|せま}られる。|Verse obligado a una elección difícil.
選択肢|せんたくし|opciones, alternativas|{選択肢|せんたくし}から {答|こた}えを {選|えら}ぶ。|Elegir la respuesta entre las opciones.
拒否|きょひ|rechazo, negativa|{要求|ようきゅう}を {拒否|きょひ}する。|Rechazar una exigencia.
要求|ようきゅう|exigencia
事項|じこう|asunto, punto|{注意事項|ちゅういじこう}を よく {読|よ}む。|Leer bien las advertencias.
活躍|かつやく|actuación destacada|{国際的|こくさいてき}に {活躍|かつやく}する {俳優|はいゆう}。|Un actor que destaca en el ámbito internacional.
周囲|しゅうい|alrededores, entorno
予算|よさん|presupuesto
規制|きせい|regulación, restricción
提案|ていあん|propuesta
奪う|うばう|arrebatar, quitar|{事故|じこ}が {多|おお}くの {命|いのち}を {奪|うば}った。|El accidente se cobró muchas vidas.
分析|ぶんせき|análisis|{資料|しりょう}を {詳|くわ}しく {分析|ぶんせき}する。|Analizar los datos en detalle.
譲る|ゆずる|ceder|お{年寄|としよ}りに {席|せき}を {譲|ゆず}る。|Ceder el asiento a una persona mayor.
記す|しるす|anotar, escribir
合意|ごうい|acuerdo
控える|ひかえる|abstenerse, moderar|お{酒|さけ}を {控|ひか}える。|Moderar el consumo de alcohol.
構える|かまえる|ponerse en posición, preparar
診断|しんだん|diagnóstico|{医師|いし}の {診断|しんだん}を {受|う}ける。|Recibir el diagnóstico del médico.
掛け軸|かけじく|rollo decorativo|{茶室|ちゃしつ}に {掛け軸|かけじく}を {飾|かざ}る。|Decorar la sala de té con un rollo.
親孝行|おやこうこう|devoción filial|{旅行|りょこう}に {誘|さそ}って {親孝行|おやこうこう}を する。|Cuidar de los padres llevándolos de viaje.
対立|たいりつ|enfrentamiento
推薦|すいせん|recomendación|{先生|せんせい}の {推薦|すいせん}で {進学|しんがく}する。|Seguir los estudios por recomendación del profesor.
後輩|こうはい|compañero menor
専攻|せんこう|especialidad universitaria
検索|けんさく|búsqueda (de datos)|{言葉|ことば}の {意味|いみ}を {検索|けんさく}する。|Buscar el significado de una palabra.
誠実|せいじつ|sincero, honrado|{誠実|せいじつ}な {態度|たいど}で {謝|あやま}る。|Disculparse con actitud sincera.
襲う|おそう|atacar, azotar|{津波|つなみ}が {町|まち}を {襲|おそ}った。|El tsunami azotó la ciudad.
保つ|たもつ|mantener, conservar
川辺|かわべ|ribera
詳細|しょうさい|detalles|{詳細|しょうさい}は {後日|ごじつ} {知|し}らせる。|Los detalles se comunicarán más adelante.
後日|ごじつ|otro día, más adelante
雑草|ざっそう|mala hierba
網|あみ|red|{漁師|りょうし}が {網|あみ}を {引|ひ}く。|El pescador recoge la red.
翼|つばさ|ala|{鷹|たか}が {翼|つばさ}を {広|ひろ}げる。|El halcón despliega las alas.
尽くす|つくす|entregarse, agotar|{最善|さいぜん}を {尽|つ}くす。|Hacer todo lo posible.
炎|ほのお|llama|{炎|ほのお}が {夜空|よぞら}を {照|て}らす。|Las llamas iluminan el cielo nocturno.
夜空|よぞら|cielo nocturno
疲労|ひろう|cansancio
誇り|ほこり|orgullo|{自分|じぶん}の {仕事|しごと}に {誇|ほこ}りを {持|も}つ。|Estar orgulloso del propio trabajo.
歌舞伎|かぶき|kabuki
古代|こだい|antigüedad
役人|やくにん|funcionario público
絞る|しぼる|exprimir, escurrir|レモンを {絞|しぼ}る。|Exprimir un limón.
耐える|たえる|soportar, resistir|{厳|きび}しい {寒|さむ}さに {耐|た}える。|Soportar un frío severo.
将棋|しょうぎ|shōgi, ajedrez japonés|{祖父|そふ}と {将棋|しょうぎ}を {指|さ}す。|Jugar al shōgi con mi abuelo.
医療|いりょう|asistencia médica
論じる|ろんじる|debatir, tratar
食卓|しょくたく|mesa de comer|{家族|かぞく}で {食卓|しょくたく}を {囲|かこ}む。|Sentarse en familia a la mesa.
蓄える|たくわえる|almacenar, ahorrar
名簿|めいぼ|lista de nombres|{会員|かいいん}の {名簿|めいぼ}を {作|つく}る。|Hacer la lista de socios.
会員|かいいん|socio
素材|そざい|material
自慢|じまん|orgullo, presunción|{息子|むすこ}を {自慢|じまん}する。|Presumir de hijo.
間隔|かんかく|intervalo|{五分間隔|ごふんかんかく}で {電車|でんしゃ}が {来|く}る。|Los trenes llegan a intervalos de cinco minutos.
満たす|みたす|llenar, satisfacer
登場|とうじょう|aparición en escena
鑑賞|かんしょう|apreciación (de arte)|{美術館|びじゅつかん}で {絵|え}を {鑑賞|かんしょう}する。|Apreciar cuadros en un museo.
受け付ける|うけつける|admitir, aceptar
原稿|げんこう|manuscrito|{原稿|げんこう}を {編集者|へんしゅうしゃ}に {渡|わた}す。|Entregar el manuscrito al editor.
防災|ぼうさい|prevención de desastres
恩|おん|favor recibido, gratitud|{恩|おん}を {忘|わす}れない。|No olvidar los favores recibidos.
退屈|たいくつ|aburrido, tedioso|{退屈|たいくつ}な {会議|かいぎ}が {続|つづ}く。|La aburrida reunión continúa.
国会|こっかい|parlamento
奨学金|しょうがくきん|beca|{奨学金|しょうがくきん}を {得|え}て {留学|りゅうがく}する。|Estudiar en el extranjero con una beca.
謙虚|けんきょ|humilde, modesto|{謙虚|けんきょ}に {批判|ひはん}を {聞|き}く。|Escuchar las críticas con humildad.
悔しい|くやしい|frustrante, que da rabia|{一点差|いってんさ}で {負|ま}けて {悔|くや}しい。|Da rabia perder por un punto.
沼|ぬま|pantano|{沼|ぬま}に {蓮|はす}の {花|はな}が {咲|さ}く。|En el pantano florecen los lotos.
鯨|くじら|ballena|{沖|おき}で {鯨|くじら}が {潮|しお}を {吹|ふ}く。|La ballena lanza su chorro mar adentro.
被る|かぶる|ponerse en la cabeza
詐欺|さぎ|estafa|{高齢者|こうれいしゃ}を {狙|ねら}う {詐欺|さぎ}が {増|ふ}える。|Aumentan las estafas a personas mayores.
興奮|こうふん|excitación|{観客|かんきゃく}が {興奮|こうふん}して {叫|さけ}ぶ。|El público grita excitado.
花瓶|かびん|florero|{花瓶|かびん}に {菊|きく}を {生|い}ける。|Poner crisantemos en el florero.
地獄|じごく|infierno|{別府|べっぷ}の {地獄|じごく}を {巡|めぐ}る。|Recorrer los «infiernos» de Beppu.
缶詰|かんづめ|conserva, lata|{魚|さかな}の {缶詰|かんづめ}を {開|あ}ける。|Abrir una lata de pescado.
言い訳|いいわけ|excusa
記念品|きねんひん|recuerdo conmemorativo
花嫁|はなよめ|novia (en la boda)|{花嫁|はなよめ}が {白|しろ}い {着物|きもの}を {着|き}る。|La novia viste un kimono blanco.
嘆く|なげく|lamentarse|{不運|ふうん}を {嘆|なげ}く。|Lamentarse de la mala suerte.
清潔|せいけつ|limpio, aseado|{台所|だいどころ}を {清潔|せいけつ}に {保|たも}つ。|Mantener limpia la cocina.
砂漠|さばく|desierto|{砂漠|さばく}では {水|みず}が {貴重|きちょう}だ。|En el desierto el agua es preciosa.
邪魔|じゃま|estorbo|{仕事|しごと}の {邪魔|じゃま}を しない。|No estorbar en el trabajo.
履歴書|りれきしょ|currículum|{履歴書|りれきしょ}に {写真|しゃしん}を {貼|は}る。|Pegar una foto en el currículum.
怪しい|あやしい|sospechoso|{怪|あや}しい {男|おとこ}が {店|みせ}を {覗|のぞ}く。|Un hombre sospechoso espía la tienda.
虎|とら|tigre|{屏風|びょうぶ}に {虎|とら}を {描|えが}く。|Pintar un tigre en un biombo.
睡眠|すいみん|sueño, dormir
宴会|えんかい|banquete|{旅館|りょかん}で {宴会|えんかい}を {開|ひら}く。|Dar un banquete en el ryokan.
磁石|じしゃく|imán|{磁石|じしゃく}に {鉄|てつ}が つく。|El hierro se pega al imán.
訂正|ていせい|corrección|{誤|あやま}りを {訂正|ていせい}する。|Corregir un error.
誤り|あやまり|error
血液|けつえき|sangre (medicina)
寮|りょう|residencia, colegio mayor|{大学|だいがく}の {寮|りょう}で {暮|く}らす。|Vivir en la residencia de la universidad.
蛇|へび|serpiente|{草|くさ}むらに {蛇|へび}が いる。|Hay una serpiente entre la hierba.
柿|かき|caqui|{庭|にわ}の {柿|かき}が {熟|じゅく}す。|Madura el caqui del jardín.
恐れ|おそれ|temor, riesgo
炊く|たく|cocer (arroz)|{朝早|あさはや}く ご{飯|はん}を {炊|た}く。|Cocer el arroz temprano por la mañana.
塩分|えんぶん|contenido de sal
紳士|しんし|caballero|{帽子|ぼうし}を {被|かぶ}った {紳士|しんし}が {会釈|えしゃく}する。|Un caballero con sombrero hace una leve reverencia.
砕く|くだく|romper en pedazos
硬貨|こうか|moneda
扇子|せんす|abanico plegable|{扇子|せんす}で {顔|かお}を {扇|あお}ぐ。|Abanicarse la cara.
金魚|きんぎょ|pez de colores
森林|しんりん|bosque, masa forestal
制限|せいげん|límite, restricción
制服|せいふく|uniforme
蔵|くら|almacén, bodega
主題|しゅだい|tema
作成|さくせい|elaboración (de documentos)
勇敢|ゆうかん|valiente|{勇敢|ゆうかん}な {兵士|へいし}を {称|たた}える。|Alabar al soldado valiente.
兵士|へいし|soldado
大豆|だいず|soja
扉|とびら|puerta, hoja|{重|おも}い {扉|とびら}を {開|あ}ける。|Abrir una puerta pesada.
疑い|うたがい|duda, sospecha
又は|または|o bien|{電話|でんわ} {又|また}は {手紙|てがみ}で {連絡|れんらく}する。|Avisar por teléfono o bien por carta.
訪ねる|たずねる|visitar
恨む|うらむ|guardar rencor|{裏切|うらぎ}った {友|とも}を {恨|うら}む。|Guardar rencor al amigo que traicionó.
裏切る|うらぎる|traicionar
対応|たいおう|respuesta, actuación
名作|めいさく|obra maestra
点検|てんけん|revisión
無罪|むざい|inocencia
演奏|えんそう|interpretación musical
傑作|けっさく|obra maestra, joya|{映画史|えいがし}に {残|のこ}る {傑作|けっさく}だ。|Es una joya de la historia del cine.
廃止|はいし|abolición, supresión
侍|さむらい|samurái|{侍|さむらい}が {主君|しゅくん}に {仕|つか}える。|El samurái sirve a su señor.
仕える|つかえる|servir
癖|くせ|manía, hábito|{爪|つめ}を {噛|か}む {癖|くせ}が ある。|Tiene la manía de morderse las uñas.
塀|へい|tapia, muro|{塀|へい}の {上|うえ}で {猫|ねこ}が {眠|ねむ}る。|Un gato duerme sobre la tapia.
唇|くちびる|labio|{寒|さむ}さで {唇|くちびる}が {青|あお}い。|Tiene los labios morados de frío.
深める|ふかめる|profundizar
幽霊|ゆうれい|fantasma|{古|ふる}い {屋敷|やしき}に {幽霊|ゆうれい}が {出|で}る。|En la vieja mansión aparece un fantasma.
俳句|はいく|haiku
見守る|みまもる|velar por, observar
労働者|ろうどうしゃ|trabajador, obrero
象|ぞう|elefante (en kanji)
命じる|めいじる|ordenar
見つめる|みつめる|mirar fijamente
日本酒|にほんしゅ|sake
消防士|しょうぼうし|bombero
悪化|あっか|empeoramiento
知事|ちじ|gobernador
部下|ぶか|subordinado
改革|かいかく|reforma
鶏肉|とりにく|carne de pollo
金属|きんぞく|metal
受け止める|うけとめる|encajar, asumir
憧れる|あこがれる|anhelar, admirar|{都会|とかい}の {生活|せいかつ}に {憧|あこが}れる。|Anhelar la vida de la ciudad.
請求|せいきゅう|solicitud, reclamación
現場|げんば|lugar de los hechos
頂戴|ちょうだい|recibir (humilde); dame|{結構|けっこう}な {品|しな}を {頂戴|ちょうだい}した。|He recibido un magnífico obsequio.
改める|あらためる|corregir, renovar
蹴る|ける|dar una patada|{少年|しょうねん}が {球|たま}を {蹴|け}る。|El muchacho da una patada al balón.
蓋|ふた|tapa|{鍋|なべ}に {蓋|ふた}を する。|Tapar la olla.
芋|いも|tubérculo, patata|{秋|あき}に {芋|いも}を {掘|ほ}る。|Desenterrar patatas en otoño.
昔話|むかしばなし|cuento tradicional
語る|かたる|narrar
煎餅|せんべい|galleta de arroz|{煎餅|せんべい}を {焼|や}く {匂|にお}いが する。|Huele a galletas de arroz tostándose.
貯める|ためる|ahorrar
嗅ぐ|かぐ|oler|{花|はな}の {香|かお}りを {嗅|か}ぐ。|Oler el perfume de una flor.
宛名|あてな|destinatario|{封筒|ふうとう}に {宛名|あてな}を {書|か}く。|Escribir el destinatario en el sobre.
抑える|おさえる|contener
国王|こくおう|rey, monarca
模型|もけい|maqueta, modelo
残り|のこり|resto
隙間|すきま|rendija, hueco|{戸|と}の {隙間|すきま}から {風|かぜ}が {入|はい}る。|Entra aire por la rendija de la puerta.
羨ましい|うらやましい|envidiable|{自由|じゆう}な {生活|せいかつ}が {羨|うらや}ましい。|Me da envidia una vida libre.
潰す|つぶす|aplastar; pasar (el rato)|{喫茶店|きっさてん}で {時間|じかん}を {潰|つぶ}す。|Pasar el rato en una cafetería.
溺れる|おぼれる|ahogarse|{川|かわ}で {溺|おぼ}れた {子|こ}を {助|たす}ける。|Salvar a un niño que se ahogaba en el río.
足首|あしくび|tobillo
女優|じょゆう|actriz
世間|せけん|la gente, la sociedad
完璧|かんぺき|perfecto|{完璧|かんぺき}な {答|こた}えは ない。|No hay respuesta perfecta.
高める|たかめる|elevar
脂肪|しぼう|grasa corporal|{運動|うんどう}で {脂肪|しぼう}を {減|へ}らす。|Reducir la grasa con ejercicio.
`;
