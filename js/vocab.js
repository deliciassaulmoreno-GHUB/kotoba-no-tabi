'use strict';
// ============================================================
//  VOCABULARIO N5 y N4
//  @región nivel (1 = N5, 2 = N4)
//  japonés|lectura|español|ejemplo|traducción
//  · lectura vacía: la palabra ya va en kana
//  · sin ejemplo: se busca solo uno de otra entrada que la contenga
//  · el romaji se genera al arrancar
// ============================================================
const VOCAB_TEXT = `
@asakusa 1
あなた||tú, usted|あなたは {学生|がくせい}ですか。|¿Eres estudiante?
彼|かれ|él|{彼|かれ}は {日本人|にほんじん}です。|Él es japonés.
彼女|かのじょ|ella; novia|{彼女|かのじょ}は {医者|いしゃ}です。|Ella es médica.
みなさん||todos ustedes|みなさん、{座|すわ}って ください。|Siéntense todos, por favor.
男|おとこ|hombre|あの {男|おとこ}の {人|ひと}は {誰|だれ}ですか。|¿Quién es aquel hombre?
女|おんな|mujer|{女|おんな}の {人|ひと}が {三人|さんにん} います。|Hay tres mujeres.
家族|かぞく|familia|{家族|かぞく}は {四人|よにん}です。|Somos cuatro en la familia.
父|ちち|mi padre|{父|ちち}は {会社員|かいしゃいん}です。|Mi padre trabaja en una empresa.
母|はは|mi madre|{母|はは}は {料理|りょうり}が {上手|じょうず}です。|Mi madre cocina bien.
お父さん|おとうさん|padre (de otro, o al llamarlo)|お{父|とう}さんは お{元気|げんき}ですか。|¿Está bien tu padre?
お母さん|おかあさん|madre (de otro, o al llamarla)|お{母|かあ}さんに {花|はな}を あげます。|Le regalo flores a mamá.
兄|あに|mi hermano mayor|{兄|あに}は {東京|とうきょう}に います。|Mi hermano mayor está en Tokio.
姉|あね|mi hermana mayor|{姉|あね}と {買|か}い{物|もの}に {行|い}きます。|Voy de compras con mi hermana mayor.
弟|おとうと|hermano menor|{弟|おとうと}は {十歳|じゅっさい}です。|Mi hermano menor tiene diez años.
妹|いもうと|hermana menor|{妹|いもうと}は {犬|いぬ}が {好|す}きです。|A mi hermana menor le gustan los perros.
おじいさん||abuelo; anciano|おじいさんは {毎朝|まいあさ} {散歩|さんぽ}します。|El abuelo pasea cada mañana.
おばあさん||abuela; anciana|おばあさんに {手紙|てがみ}を {書|か}きます。|Escribo una carta a la abuela.
誰|だれ|quién|あの {人|ひと}は {誰|だれ}ですか。|¿Quién es esa persona?
日本人|にほんじん|japonés/a (persona)|{先生|せんせい}は {日本人|にほんじん}です。|El profesor es japonés.
外国人|がいこくじん|extranjero/a|{浅草|あさくさ}は {外国人|がいこくじん}が {多|おお}いです。|En Asakusa hay muchos extranjeros.
医者|いしゃ|médico/a|{医者|いしゃ}に {行|い}きます。|Voy al médico.
会社員|かいしゃいん|empleado/a de empresa|{私|わたし}は {会社員|かいしゃいん}です。|Soy empleado de una empresa.
四|よん|cuatro (4)|{四番|よんばん}の バスに {乗|の}ります。|Tomo el autobús número cuatro.
五|ご|cinco (5)|りんごを {五|いつ}つ {買|か}いました。|Compré cinco manzanas.
六|ろく|seis (6)|{六時|ろくじ}に {起|お}きます。|Me levanto a las seis.
七|なな|siete (7)|{七番|ななばん}の {部屋|へや}です。|Es la habitación número siete.
八|はち|ocho (8)|{学校|がっこう}は {八時|はちじ}からです。|La escuela empieza a las ocho.
九|きゅう|nueve (9)|{九百円|きゅうひゃくえん}です。|Son novecientos yenes.
十|じゅう|diez (10)|{十分|じゅっぷん} {待|ま}ちました。|Esperé diez minutos.
百|ひゃく|cien (100)|{百円|ひゃくえん}の {店|みせ}|Una tienda de todo a cien yenes
千|せん|mil (1.000)|これは {千円|せんえん}です。|Esto cuesta mil yenes.
万|まん|diez mil (10.000)|{一万円|いちまんえん} あります。|Tengo diez mil yenes.
何|なに|qué|これは {何|なん}ですか。|¿Qué es esto?
おやすみなさい||buenas noches (al acostarse)|もう {十時|じゅうじ}です。おやすみなさい。|Ya son las diez. Buenas noches.
こんばんは||buenas noches (al saludar)|{山田|やまだ}さん、こんばんは。|Buenas noches, señor Yamada.
さようなら||adiós|{先生|せんせい}、さようなら。|Adiós, profesora.
はじめまして||encantado/a de conocerte|はじめまして、ユキです。|Encantada, soy Yuki.
お願いします|おねがいします|por favor (al pedir)|お{茶|ちゃ}を お{願|ねが}いします。|Un té, por favor.
いただきます||«buen provecho» (antes de comer)|「いただきます」と {言|い}って {食|た}べます。|Se dice «itadakimasu» y se come.
ごちそうさま||gracias por la comida (al acabar)|ごちそうさまでした。おいしかったです。|Gracias por la comida. Estaba rica.
言葉|ことば|palabra; lenguaje|{新|あたら}しい {言葉|ことば}を {覚|おぼ}えます。|Aprendo palabras nuevas.
日本語|にほんご|idioma japonés|{日本語|にほんご}を {勉強|べんきょう}しています。|Estoy estudiando japonés.
英語|えいご|idioma inglés|{英語|えいご}で {話|はな}します。|Hablo en inglés.
漢字|かんじ|kanji|この {漢字|かんじ}は {難|むずか}しいです。|Este kanji es difícil.
意味|いみ|significado|この {言葉|ことば}の {意味|いみ}は {何|なん}ですか。|¿Qué significa esta palabra?
学校|がっこう|escuela|{学校|がっこう}へ {行|い}きます。|Voy a la escuela.
教室|きょうしつ|aula|{教室|きょうしつ}に {学生|がくせい}が います。|Hay estudiantes en el aula.
大学|だいがく|universidad|{姉|あね}は {大学|だいがく}に {行|い}っています。|Mi hermana va a la universidad.
勉強|べんきょう|estudio|{毎日|まいにち} {勉強|べんきょう}します。|Estudio todos los días.
宿題|しゅくだい|deberes|{宿題|しゅくだい}が たくさん あります。|Tengo muchos deberes.
本|ほん|libro|この {本|ほん}は おもしろいです。|Este libro es interesante.
辞書|じしょ|diccionario|{辞書|じしょ}を {引|ひ}きます。|Consulto el diccionario.
鉛筆|えんぴつ|lápiz|{鉛筆|えんぴつ}で {書|か}いて ください。|Escriba con lápiz, por favor.
紙|かみ|papel|{白|しろ}い {紙|かみ}に {名前|なまえ}を {書|か}きます。|Escribo mi nombre en un papel blanco.
質問|しつもん|pregunta|{質問|しつもん}が あります。|Tengo una pregunta.
答える|こたえる|responder|{質問|しつもん}に {答|こた}えます。|Respondo a la pregunta.
教える|おしえる|enseñar; indicar|{先生|せんせい}が {漢字|かんじ}を {教|おし}えます。|La profesora enseña kanji.
習う|ならう|aprender (de alguien)|さくら{先生|せんせい}に {日本語|にほんご}を {習|なら}います。|Aprendo japonés con la profesora Sakura.
書く|かく|escribir|{手紙|てがみ}を {書|か}きます。|Escribo una carta.
読む|よむ|leer|{毎晩|まいばん} {本|ほん}を {読|よ}みます。|Leo un libro cada noche.
話す|はなす|hablar|ゆっくり {話|はな}して ください。|Hable despacio, por favor.
聞く|きく|escuchar; preguntar|{音楽|おんがく}を {聞|き}きます。|Escucho música.
言う|いう|decir|もう {一度|いちど} {言|い}って ください。|Dígalo otra vez, por favor.
分かる|わかる|entender|{日本語|にほんご}が {少|すこ}し {分|わ}かります。|Entiendo un poco de japonés.
@tokaido 1
今日|きょう|hoy|{今日|きょう}は いい {天気|てんき}です。|Hoy hace buen tiempo.
明日|あした|mañana (el día siguiente)|{明日|あした} {京都|きょうと}へ {行|い}きます。|Mañana voy a Kioto.
昨日|きのう|ayer|{昨日|きのう}は {雨|あめ}でした。|Ayer llovió.
今|いま|ahora|{今|いま} {何時|なんじ}ですか。|¿Qué hora es ahora?
朝|あさ|la mañana|{朝|あさ}ごはんを {食|た}べます。|Desayuno.
昼|ひる|mediodía; día|{昼|ひる}に {少|すこ}し {休|やす}みます。|A mediodía descanso un poco.
夕方|ゆうがた|atardecer|{夕方|ゆうがた}の {空|そら}は きれいです。|El cielo del atardecer es bonito.
夜|よる|noche|{夜|よる}は {静|しず}かです。|La noche es tranquila.
午前|ごぜん|a. m., antes del mediodía|{午前|ごぜん} {九時|くじ}に {会|あ}いましょう。|Quedemos a las nueve de la mañana.
午後|ごご|p. m., la tarde|{午後|ごご}から {雨|あめ}です。|Lloverá desde la tarde.
毎日|まいにち|todos los días|{毎日|まいにち} {歩|ある}きます。|Camino todos los días.
毎朝|まいあさ|cada mañana|{毎朝|まいあさ} {牛乳|ぎゅうにゅう}を {飲|の}みます。|Bebo leche cada mañana.
今週|こんしゅう|esta semana|{今週|こんしゅう}は {忙|いそが}しいです。|Esta semana estoy ocupado.
来週|らいしゅう|la semana que viene|{来週|らいしゅう} テストが あります。|La semana que viene hay un examen.
先週|せんしゅう|la semana pasada|{先週|せんしゅう} {山|やま}に {登|のぼ}りました。|La semana pasada subí a la montaña.
今年|ことし|este año|{今年|ことし} {二十歳|はたち}に なります。|Este año cumplo veinte años.
来年|らいねん|el año que viene|{来年|らいねん} {日本|にほん}へ {行|い}きたいです。|Quiero ir a Japón el año que viene.
去年|きょねん|el año pasado|{去年|きょねん} {日本|にほん}に {来|き}ました。|Vine a Japón el año pasado.
月曜日|げつようび|lunes|{月曜日|げつようび}から {金曜日|きんようび}まで {働|はたら}きます。|Trabajo de lunes a viernes.
火曜日|かようび|martes|{火曜日|かようび}は {休|やす}みです。|El martes es mi día libre.
水曜日|すいようび|miércoles|{水曜日|すいようび}に テストが あります。|El miércoles hay examen.
木曜日|もくようび|jueves|{木曜日|もくようび}の {夜|よる}に {会|あ}います。|Nos vemos el jueves por la noche.
金曜日|きんようび|viernes
土曜日|どようび|sábado|{土曜日|どようび}に {映画|えいが}を {見|み}ます。|El sábado veo una película.
日曜日|にちようび|domingo|{日曜日|にちようび}は {家|いえ}に います。|El domingo estoy en casa.
天気|てんき|tiempo (atmosférico)
晴れ|はれ|tiempo despejado|{明日|あした}は {晴|は}れです。|Mañana estará despejado.
雪|ゆき|nieve|{富士山|ふじさん}に {雪|ゆき}が あります。|Hay nieve en el monte Fuji.
風|かぜ|viento|{今日|きょう}は {風|かぜ}が {強|つよ}いです。|Hoy el viento es fuerte.
暑い|あつい|caluroso|{夏|なつ}は とても {暑|あつ}いです。|El verano es muy caluroso.
寒い|さむい|frío (el tiempo)|{冬|ふゆ}は {寒|さむ}いです。|El invierno es frío.
暖かい|あたたかい|cálido, templado|{春|はる}は {暖|あたた}かいです。|La primavera es templada.
涼しい|すずしい|fresco (el tiempo)|{秋|あき}は {涼|すず}しいです。|El otoño es fresco.
春|はる|primavera|{春|はる}に {桜|さくら}が {咲|さ}きます。|En primavera florecen los cerezos.
夏|なつ|verano|{夏|なつ}に {海|うみ}へ {行|い}きます。|En verano voy al mar.
秋|あき|otoño|{秋|あき}は {山|やま}が {赤|あか}いです。|En otoño las montañas están rojas.
冬|ふゆ|invierno
桜|さくら|cerezo
池|いけ|estanque|{池|いけ}に {魚|さかな}が います。|Hay peces en el estanque.
石|いし|piedra|{石|いし}の {上|うえ}に {座|すわ}ります。|Me siento sobre una piedra.
動物|どうぶつ|animal|どんな {動物|どうぶつ}が {好|す}きですか。|¿Qué animales te gustan?
馬|うま|caballo|{昔|むかし}は {馬|うま}で {旅|たび}を しました。|Antiguamente se viajaba a caballo.
牛|うし|vaca|{牛|うし}が {草|くさ}を {食|た}べています。|La vaca está comiendo hierba.
上|うえ|arriba, encima|{木|き}の {上|うえ}に {鳥|とり}が います。|Hay un pájaro en lo alto del árbol.
下|した|abajo, debajo|{木|き}の {下|した}で {休|やす}みます。|Descanso debajo del árbol.
左|ひだり|izquierda|{次|つぎ}の {道|みち}を {左|ひだり}に {曲|ま}がります。|Se gira a la izquierda en la próxima calle.
右|みぎ|derecha|{右|みぎ}に {富士山|ふじさん}が {見|み}えます。|A la derecha se ve el monte Fuji.
前|まえ|delante; antes|{駅|えき}の {前|まえ}で {待|ま}っています。|Espero delante de la estación.
後ろ|うしろ|detrás|{私|わたし}の {後|うし}ろに {犬|いぬ}が います。|Hay un perro detrás de mí.
中|なか|dentro|かばんの {中|なか}に {本|ほん}が あります。|Hay un libro dentro del bolso.
外|そと|fuera|{外|そと}は {寒|さむ}いです。|Fuera hace frío.
隣|となり|al lado, contiguo|{店|みせ}の {隣|となり}に {銀行|ぎんこう}が あります。|Hay un banco al lado de la tienda.
近い|ちかい|cercano|{駅|えき}は {近|ちか}いですか。|¿Está cerca la estación?
遠い|とおい|lejano|{京都|きょうと}は まだ {遠|とお}いです。|Kioto todavía está lejos.
東|ひがし|este (punto cardinal)|{日|ひ}は {東|ひがし}から {出|で}ます。|El sol sale por el este.
西|にし|oeste|{西|にし}の {空|そら}が {赤|あか}いです。|El cielo del oeste está rojo.
南|みなみ|sur|{南|みなみ}に {海|うみ}が あります。|Al sur está el mar.
北|きた|norte|{北|きた}の {町|まち}は {寒|さむ}いです。|Las ciudades del norte son frías.
歩く|あるく|caminar|{駅|えき}まで {歩|ある}きます。|Camino hasta la estación.
走る|はしる|correr|{犬|いぬ}が {走|はし}っています。|El perro está corriendo.
座る|すわる|sentarse|ここに {座|すわ}っても いいですか。|¿Puedo sentarme aquí?
立つ|たつ|ponerse de pie|{木|き}の {前|まえ}に {立|た}って ください。|Póngase de pie delante del árbol.
休む|やすむ|descansar|{少|すこ}し {休|やす}みましょう。|Descansemos un poco.
待つ|まつ|esperar|ちょっと {待|ま}って ください。|Espere un momento, por favor.
曲がる|まがる|girar, torcer|{右|みぎ}に {曲|ま}がって ください。|Gire a la derecha, por favor.
散歩|さんぽ|paseo|{公園|こうえん}を {散歩|さんぽ}します。|Paseo por el parque.
@kyoto 1
家|いえ|casa|{私|わたし}の {家|いえ}は {小|ちい}さいです。|Mi casa es pequeña.
部屋|へや|habitación|{部屋|へや}を {掃除|そうじ}します。|Limpio la habitación.
町|まち|ciudad, barrio|{京都|きょうと}は きれいな {町|まち}です。|Kioto es una ciudad bonita.
庭|にわ|jardín|お{寺|てら}の {庭|にわ}は {静|しず}かです。|El jardín del templo es tranquilo.
窓|まど|ventana|{窓|まど}を {開|あ}けて ください。|Abra la ventana, por favor.
ドア||puerta (moderna)|ドアを {閉|し}めます。|Cierro la puerta.
椅子|いす|silla|{椅子|いす}に {座|すわ}ります。|Me siento en la silla.
机|つくえ|escritorio|{机|つくえ}の {上|うえ}に {本|ほん}が あります。|Hay un libro sobre el escritorio.
お風呂|おふろ|baño, bañera|{毎晩|まいばん} お{風呂|ふろ}に {入|はい}ります。|Me baño todas las noches.
トイレ||lavabo, aseo|トイレは どこですか。|¿Dónde está el aseo?
傘|かさ|paraguas|{雨|あめ}ですから、{傘|かさ}を {持|も}って {行|い}きます。|Como llueve, me llevo el paraguas.
色|いろ|color|どんな {色|いろ}が {好|す}きですか。|¿Qué color te gusta?
白い|しろい|blanco|{白|しろ}い {狐|きつね}の {像|ぞう}|Una estatua de un zorro blanco
黒い|くろい|negro|{黒|くろ}い {着物|きもの}を {着|き}ています。|Lleva un kimono negro.
青い|あおい|azul|{青|あお}い {空|そら}|El cielo azul
黄色い|きいろい|amarillo|{黄色|きいろ}い {花|はな}が {咲|さ}いています。|Han florecido flores amarillas.
緑|みどり|verde (color)|お{茶|ちゃ}は {緑|みどり}です。|El té es verde.
新しい|あたらしい|nuevo|{新|あたら}しい {靴|くつ}を {買|か}いました。|Compré zapatos nuevos.
長い|ながい|largo|{長|なが}い {道|みち}を {歩|ある}きました。|Caminé por un largo camino.
短い|みじかい|corto|{冬|ふゆ}の {日|ひ}は {短|みじか}いです。|Los días de invierno son cortos.
多い|おおい|numeroso, abundante|{京都|きょうと}は お{寺|てら}が {多|おお}いです。|En Kioto hay muchos templos.
少ない|すくない|escaso, poco|{今日|きょう}は {人|ひと}が {少|すく}ないです。|Hoy hay poca gente.
難しい|むずかしい|difícil
易しい|やさしい|fácil, sencillo|この {本|ほん}は {易|やさ}しいです。|Este libro es fácil.
優しい|やさしい|amable, tierno|{先生|せんせい}は とても {優|やさ}しいです。|La profesora es muy amable.
面白い|おもしろい|interesante, divertido|この {映画|えいが}は {面白|おもしろ}いです。|Esta película es interesante.
つまらない||aburrido|その {話|はなし}は つまらないです。|Esa historia es aburrida.
楽しい|たのしい|ameno, que se disfruta|{旅行|りょこう}は {楽|たの}しいです。|Viajar es muy agradable.
忙しい|いそがしい|ocupado
元気|げんき|sano, con energía|お{元気|げんき}ですか。|¿Qué tal estás?
大切|たいせつ|importante, valioso|{家族|かぞく}は {大切|たいせつ}です。|La familia es importante.
起きる|おきる|levantarse, despertarse
寝る|ねる|dormir, acostarse|{十一時|じゅういちじ}に {寝|ね}ます。|Me acuesto a las once.
する||hacer|{今日|きょう}は {何|なに}を しますか。|¿Qué vas a hacer hoy?
来る|くる|venir|{友|とも}だちが {家|いえ}に {来|き}ます。|Un amigo viene a casa.
帰る|かえる|volver a casa|{六時|ろくじ}に {家|いえ}へ {帰|かえ}ります。|Vuelvo a casa a las seis.
入る|はいる|entrar|{部屋|へや}に {入|はい}ります。|Entro en la habitación.
出る|でる|salir|{八時|はちじ}に {家|いえ}を {出|で}ます。|Salgo de casa a las ocho.
開ける|あける|abrir
閉める|しめる|cerrar
会う|あう|encontrarse, quedar|{友|とも}だちに {会|あ}います。|Me encuentro con un amigo.
撮る|とる|sacar (fotos)
着る|きる|ponerse (ropa)|{着物|きもの}を {着|き}ます。|Me pongo un kimono.
使う|つかう|usar|{箸|はし}を {使|つか}います。|Uso palillos.
作る|つくる|hacer, fabricar|{母|はは}は ケーキを {作|つく}りました。|Mi madre hizo un pastel.
洗う|あらう|lavar|{手|て}を {洗|あら}って ください。|Lávese las manos, por favor.
掃除|そうじ|limpieza
住む|すむ|vivir, residir|{京都|きょうと}に {住|す}んでいます。|Vivo en Kioto.
頭|あたま|cabeza|{頭|あたま}が {痛|いた}いです。|Me duele la cabeza.
顔|かお|cara|{朝|あさ}、{顔|かお}を {洗|あら}います。|Por la mañana me lavo la cara.
目|め|ojo|{目|め}を {閉|と}じて ください。|Cierre los ojos, por favor.
耳|みみ|oreja, oído|{狐|きつね}の {耳|みみ}は {大|おお}きいです。|Las orejas del zorro son grandes.
口|くち|boca|{口|くち}を {開|あ}けて ください。|Abra la boca, por favor.
手|て|mano
足|あし|pie, pierna|たくさん {歩|ある}いて、{足|あし}が {痛|いた}いです。|He caminado mucho y me duelen los pies.
痛い|いたい|doloroso, que duele
体|からだ|cuerpo|お{風呂|ふろ}は {体|からだ}に いいです。|El baño es bueno para el cuerpo.
薬|くすり|medicamento|{薬|くすり}を {飲|の}みます。|Me tomo la medicina.
明るい|あかるい|luminoso, alegre|{明|あか}るい {部屋|へや}が {好|す}きです。|Me gustan las habitaciones luminosas.
暗い|くらい|oscuro|{外|そと}は もう {暗|くら}いです。|Fuera ya está oscuro.
@osaka 1
同じ|おなじ|igual, mismo|{同|おな}じ {物|もの}を ください。|Deme lo mismo, por favor.
半分|はんぶん|la mitad|{半分|はんぶん} {食|た}べますか。|¿Quieres comerte la mitad?
朝ご飯|あさごはん|desayuno|{朝|あさ}ご{飯|はん}は パンです。|Desayuno pan.
昼ご飯|ひるごはん|almuerzo|{昼|ひる}ご{飯|はん}に うどんを {食|た}べました。|Almorcé udon.
晩ご飯|ばんごはん|cena|{晩|ばん}ご{飯|はん}は {何|なん}ですか。|¿Qué hay de cena?
ご飯|ごはん|arroz cocido; comida|ご{飯|はん}を もう {一杯|いっぱい} ください。|Otro cuenco de arroz, por favor.
パン||pan|パンと {卵|たまご}を {食|た}べます。|Como pan y huevos.
肉|にく|carne|{肉|にく}は あまり {食|た}べません。|No como mucha carne.
野菜|やさい|verdura|{野菜|やさい}を たくさん {食|た}べて ください。|Come mucha verdura.
果物|くだもの|fruta|{果物|くだもの}では りんごが {好|す}きです。|De las frutas, me gusta la manzana.
卵|たまご|huevo
りんご||manzana|{赤|あか}い りんごを ください。|Deme una manzana roja, por favor.
牛乳|ぎゅうにゅう|leche
塩|しお|sal|{塩|しお}を {少|すこ}し {入|い}れます。|Se echa un poco de sal.
砂糖|さとう|azúcar|コーヒーに {砂糖|さとう}を {入|い}れますか。|¿Pones azúcar en el café?
お菓子|おかし|dulces, golosinas|{子|こ}どもに お{菓子|かし}を あげます。|Doy golosinas a los niños.
お酒|おさけ|alcohol; sake|{父|ちち}は お{酒|さけ}を {飲|の}みません。|Mi padre no bebe alcohol.
箸|はし|palillos
皿|さら|plato|{皿|さら}を {洗|あら}います。|Lavo los platos.
レストラン||restaurante (occidental)|あの レストランは おいしいです。|En aquel restaurante se come bien.
食堂|しょくどう|comedor, casa de comidas|{学校|がっこう}の {食堂|しょくどう}で {食|た}べます。|Como en el comedor de la escuela.
料理|りょうり|cocina, plato|{大阪|おおさか}の {料理|りょうり}は おいしいです。|La cocina de Osaka es deliciosa.
甘い|あまい|dulce (sabor)|この お{菓子|かし}は {甘|あま}いです。|Este pastelito es dulce.
辛い|からい|picante|カレーは {辛|から}いです。|El curry es picante.
熱い|あつい|caliente (al tacto)|たこ{焼|や}きは とても {熱|あつ}いです。|El takoyaki está muy caliente.
冷たい|つめたい|frío (al tacto)|{冷|つめ}たい {水|みず}を ください。|Deme agua fría, por favor.
買い物|かいもの|compras
売る|うる|vender|この {店|みせ}は {野菜|やさい}を {売|う}っています。|Esta tienda vende verduras.
ください||deme, por favor|たこ{焼|や}きを {二|ふた}つ ください。|Dos raciones de takoyaki, por favor.
服|ふく|ropa|{新|あたら}しい {服|ふく}が ほしいです。|Quiero ropa nueva.
靴|くつ|zapatos|{靴|くつ}を {脱|ぬ}いで ください。|Quítese los zapatos, por favor.
帽子|ぼうし|sombrero, gorra|{帽子|ぼうし}を かぶっています。|Lleva puesto un sombrero.
シャツ||camisa|{白|しろ}い シャツを {着|き}ます。|Me pongo una camisa blanca.
かばん||bolso, maletín|この かばんは {重|おも}いです。|Este bolso pesa mucho.
財布|さいふ|cartera|{財布|さいふ}を {忘|わす}れました。|Me olvidé la cartera.
時計|とけい|reloj|この {時計|とけい}は {高|たか}いです。|Este reloj es caro.
眼鏡|めがね|gafas|{眼鏡|めがね}を かけています。|Lleva gafas.
デパート||grandes almacenes|デパートで {服|ふく}を {買|か}います。|Compro ropa en los grandes almacenes.
一つ|ひとつ|uno/a (cosas)|りんごを {一|ひと}つ ください。|Una manzana, por favor.
二つ|ふたつ|dos (cosas)
三つ|みっつ|tres (cosas)|{卵|たまご}を {三|みっ}つ {使|つか}います。|Uso tres huevos.
一人|ひとり|una persona; solo|{一人|ひとり}で {旅行|りょこう}します。|Viajo solo.
二人|ふたり|dos personas|{二人|ふたり}で {食|た}べましょう。|Comamos los dos.
いくつ||cuántos; qué edad|りんごは いくつ ありますか。|¿Cuántas manzanas hay?
たくさん||mucho, en cantidad
少し|すこし|un poco
全部|ぜんぶ|todo, en total|{全部|ぜんぶ}で {千円|せんえん}です。|En total son mil yenes.
もう一度|もういちど|una vez más
ほしい||que se desea tener|カメラが ほしいです。|Quiero una cámara.
嫌い|きらい|que disgusta|{辛|から}い {料理|りょうり}は {嫌|きら}いです。|No me gusta la comida picante.
上手|じょうず|hábil, que hace bien|{日本語|にほんご}が {上手|じょうず}ですね。|Hablas bien japonés.
下手|へた|torpe, que hace mal|{歌|うた}が {下手|へた}です。|Canto mal.
歌|うた|canción
歌う|うたう|cantar|カラオケで {歌|うた}います。|Canto en el karaoke.
@hiroshima 1
駅|えき|estación
切符|きっぷ|billete (de transporte)|{切符|きっぷ}を {買|か}います。|Compro un billete.
自転車|じてんしゃ|bicicleta|{自転車|じてんしゃ}で {学校|がっこう}へ {行|い}きます。|Voy a la escuela en bicicleta.
車|くるま|coche|{車|くるま}で {来|き}ました。|He venido en coche.
飛行機|ひこうき|avión|{飛行機|ひこうき}で {日本|にほん}に {来|き}ました。|Vine a Japón en avión.
地図|ちず|mapa|{地図|ちず}を {見|み}て ください。|Mire el mapa, por favor.
公園|こうえん|parque
病院|びょういん|hospital|{病院|びょういん}は {駅|えき}の {隣|となり}です。|El hospital está al lado de la estación.
銀行|ぎんこう|banco (dinero)
郵便局|ゆうびんきょく|oficina de correos|{郵便局|ゆうびんきょく}で {切手|きって}を {買|か}います。|Compro sellos en Correos.
図書館|としょかん|biblioteca|{図書館|としょかん}で {勉強|べんきょう}します。|Estudio en la biblioteca.
映画館|えいがかん|cine (el local)|{映画館|えいがかん}の {前|まえ}で {会|あ}いましょう。|Quedemos delante del cine.
会社|かいしゃ|empresa|{会社|かいしゃ}で {働|はたら}いています。|Trabajo en una empresa.
建物|たてもの|edificio|{古|ふる}い {建物|たてもの}が あります。|Hay un edificio antiguo.
映画|えいが|película
音楽|おんがく|música
新聞|しんぶん|periódico|{毎朝|まいあさ} {新聞|しんぶん}を {読|よ}みます。|Leo el periódico cada mañana.
手紙|てがみ|carta
電話|でんわ|teléfono|{友|とも}だちに {電話|でんわ}を かけます。|Llamo por teléfono a un amigo.
仕事|しごと|trabajo|{仕事|しごと}が {終|お}わりました。|Ha terminado el trabajo.
働く|はたらく|trabajar
乗る|のる|subir (a un vehículo)|{電車|でんしゃ}に {乗|の}ります。|Subo al tren.
降りる|おりる|bajar (de un vehículo)|{次|つぎ}の {駅|えき}で {降|お}ります。|Me bajo en la próxima estación.
着く|つく|llegar|{三時|さんじ}に {広島|ひろしま}に {着|つ}きます。|Llego a Hiroshima a las tres.
どこ||dónde
いつ||cuándo|{誕生日|たんじょうび}は いつですか。|¿Cuándo es tu cumpleaños?
どうして||por qué|どうして {泣|な}いていますか。|¿Por qué estás llorando?
どう||cómo, qué tal|{日本|にほん}は どうですか。|¿Qué te parece Japón?
どれ||cuál (de tres o más)|あなたの かばんは どれですか。|¿Cuál es tu bolso?
ここ||aquí
そこ||ahí|そこに {名前|なまえ}を {書|か}いて ください。|Escriba ahí su nombre.
あそこ||allí|あそこに {川|かわ}が あります。|Allí hay un río.
誕生日|たんじょうび|cumpleaños
国|くに|país|お{国|くに}は どちらですか。|¿De qué país es usted?
世界|せかい|mundo|{世界|せかい}の {平和|へいわ}|La paz del mundo
次|つぎ|siguiente
パソコン||ordenador personal|パソコンで {手紙|てがみ}を {書|か}きます。|Escribo una carta con el ordenador.
テスト||examen, prueba
ニュース||noticias|{毎晩|まいばん} ニュースを {見|み}ます。|Veo las noticias cada noche.
プレゼント||regalo|{妹|いもうと}に プレゼントを {買|か}いました。|Compré un regalo para mi hermana.
ペン||bolígrafo|ペンを {貸|か}して ください。|Présteme un bolígrafo, por favor.
ノート||cuaderno|ノートに {漢字|かんじ}を {書|か}きます。|Escribo kanji en el cuaderno.
@miyajima 1
旅行|りょこう|viaje, turismo
休み|やすみ|vacaciones, día libre
荷物|にもつ|equipaje|{荷物|にもつ}が {重|おも}いです。|El equipaje pesa.
泳ぐ|およぐ|nadar|{海|うみ}で {泳|およ}ぎます。|Nado en el mar.
遊ぶ|あそぶ|jugar, divertirse|{子|こ}どもたちが {外|そと}で {遊|あそ}んでいます。|Los niños están jugando fuera.
始まる|はじまる|empezar (algo)|{映画|えいが}は {七時|しちじ}に {始|はじ}まります。|La película empieza a las siete.
終わる|おわる|terminar (algo)
持つ|もつ|tener, llevar en la mano|{重|おも}い {荷物|にもつ}を {持|も}っています。|Llevo un equipaje pesado.
知る|しる|saber, conocer|この {島|しま}を {知|し}っていますか。|¿Conoces esta isla?
思う|おもう|pensar, creer|きれいだと {思|おも}います。|Creo que es bonito.
あげる||dar (a otro)
もらう||recibir|{姉|あね}に {本|ほん}を もらいました。|Recibí un libro de mi hermana.
借りる|かりる|tomar prestado|{図書館|としょかん}で {本|ほん}を {借|か}ります。|Tomo prestado un libro de la biblioteca.
貸す|かす|prestar
見せる|みせる|mostrar|{切符|きっぷ}を {見|み}せて ください。|Muéstreme el billete, por favor.
咲く|さく|florecer
重い|おもい|pesado
軽い|かるい|ligero|この かばんは {軽|かる}いです。|Este bolso es ligero.
強い|つよい|fuerte
弱い|よわい|débil|{私|わたし}は {寒|さむ}さに {弱|よわ}いです。|Soy sensible al frío.
早い|はやい|temprano, pronto|{朝|あさ} {早|はや}く {起|お}きました。|Me levanté temprano.
速い|はやい|rápido|{新幹線|しんかんせん}は {速|はや}いです。|El shinkansen es rápido.
いい||bueno
悪い|わるい|malo|{天気|てんき}が {悪|わる}いです。|Hace mal tiempo.
とても||muy
いつも||siempre|{父|ちち}は いつも {忙|いそが}しいです。|Mi padre siempre está ocupado.
時々|ときどき|a veces|{時々|ときどき} {日本料理|にほんりょうり}を {作|つく}ります。|A veces hago comida japonesa.
よく||a menudo; bien|{弟|おとうと}と よく {遊|あそ}びます。|Juego a menudo con mi hermano.
あまり||no mucho (con negación)
ぜんぜん||en absoluto (con negación)|ぜんぜん {分|わ}かりません。|No entiendo nada.
まだ||todavía
もう||ya|もう {食|た}べましたか。|¿Ya has comido?
すぐ||enseguida|すぐ {行|い}きます。|Voy enseguida.
ゆっくり||despacio, con calma
一緒に|いっしょに|juntos|{一緒|いっしょ}に {行|い}きましょう。|Vayamos juntos.
たぶん||quizás, probablemente|{明日|あした}は たぶん {雨|あめ}です。|Mañana probablemente lloverá.
でも||pero (al empezar frase)|{高|たか}いです。でも、おいしいです。|Es caro. Pero está rico.
それから||y después|{朝|あさ}ご{飯|はん}を {食|た}べます。それから {出|で}かけます。|Desayuno y después salgo.
大丈夫|だいじょうぶ|bien, sin problema|{大丈夫|だいじょうぶ}ですか。|¿Estás bien?
暇|ひま|con tiempo libre|{日曜日|にちようび}は {暇|ひま}です。|El domingo estoy libre.
便利|べんり|práctico, cómodo|{電車|でんしゃ}は {便利|べんり}です。|El tren es práctico.
@asakusa 2
祭り|まつり|festival|{浅草|あさくさ}の {祭|まつ}りは {五月|ごがつ}です。|El festival de Asakusa es en mayo.
お土産|おみやげ|recuerdo, regalo de viaje|{家族|かぞく}に お{土産|みやげ}を {買|か}った。|Compré recuerdos para mi familia.
案内|あんない|guía, orientación|{町|まち}を {案内|あんない}します。|Le enseño la ciudad.
紹介|しょうかい|presentación|{友|とも}だちを {紹介|しょうかい}します。|Te presento a un amigo.
両親|りょうしん|mis padres|{両親|りょうしん}は {田舎|いなか}に {住|す}んでいる。|Mis padres viven en el campo.
夫|おっと|marido|{夫|おっと}は {料理|りょうり}が できる。|Mi marido sabe cocinar.
妻|つま|esposa|{妻|つま}と {二人|ふたり}で {暮|く}らしている。|Vivo con mi esposa.
息子|むすこ|hijo|{息子|むすこ}は {高校生|こうこうせい}です。|Mi hijo es estudiante de bachillerato.
娘|むすめ|hija|{娘|むすめ}が {生|う}まれた。|Ha nacido mi hija.
赤ちゃん|あかちゃん|bebé|{赤|あか}ちゃんが {泣|な}いている。|El bebé está llorando.
お客さん|おきゃくさん|cliente; invitado|お{客|きゃく}さんが {来|く}る{前|まえ}に {掃除|そうじ}する。|Limpio antes de que vengan los invitados.
店員|てんいん|dependiente/a|{店員|てんいん}に {値段|ねだん}を {聞|き}いた。|Pregunté el precio al dependiente.
警察|けいさつ|policía|{警察|けいさつ}に {電話|でんわ}した。|Llamé a la policía.
漫画|まんが|manga, cómic|{漫画|まんが}で {日本語|にほんご}を {覚|おぼ}えた。|Aprendí japonés con el manga.
小説|しょうせつ|novela|{小説|しょうせつ}を {読|よ}むのが {好|す}きだ。|Me gusta leer novelas.
文化|ぶんか|cultura|{日本|にほん}の {文化|ぶんか}に {興味|きょうみ}が ある。|Me interesa la cultura japonesa.
興味|きょうみ|interés
文法|ぶんぽう|gramática|{文法|ぶんぽう}を {説明|せつめい}して ください。|Explíqueme la gramática, por favor.
発音|はつおん|pronunciación|{発音|はつおん}が きれいですね。|Tienes buena pronunciación.
翻訳|ほんやく|traducción|{英語|えいご}に {翻訳|ほんやく}する。|Traducir al inglés.
説明|せつめい|explicación
答え|こたえ|respuesta|{答|こた}えは {一|ひと}つだけだ。|Solo hay una respuesta.
試験|しけん|examen (oficial)|{試験|しけん}に {合格|ごうかく}した。|Aprobé el examen.
合格|ごうかく|aprobado, éxito en un examen
練習|れんしゅう|práctica, ejercicio|{毎日|まいにち} {練習|れんしゅう}すれば、{上手|じょうず}に なる。|Si practicas a diario, mejorarás.
復習|ふくしゅう|repaso|{習|なら}った {言葉|ことば}を {復習|ふくしゅう}する。|Repasar las palabras aprendidas.
予習|よしゅう|preparación de la clase|{明日|あした}の {予習|よしゅう}を した。|Preparé la clase de mañana.
覚える|おぼえる|memorizar, aprender
考える|かんがえる|pensar, reflexionar|よく {考|かんが}えて {答|こた}えて ください。|Piénselo bien antes de responder.
調べる|しらべる|investigar, consultar|{辞書|じしょ}で {意味|いみ}を {調|しら}べる。|Consultar el significado en el diccionario.
間違える|まちがえる|equivocarse|{漢字|かんじ}を {間違|まちが}えた。|Me equivoqué de kanji.
比べる|くらべる|comparar|{二|ふた}つの {値段|ねだん}を {比|くら}べる。|Comparar los dos precios.
伝える|つたえる|transmitir, comunicar|{先生|せんせい}に {伝|つた}えて ください。|Dígaselo al profesor, por favor.
手伝う|てつだう|ayudar (en una tarea)|{母|はは}の {料理|りょうり}を {手伝|てつだ}う。|Ayudar a mi madre a cocinar.
育てる|そだてる|criar, cultivar|{野菜|やさい}を {育|そだ}てている。|Cultivo verduras.
生まれる|うまれる|nacer
@tokaido 2
森|もり|bosque|{森|もり}の {中|なか}は {涼|すず}しい。|Dentro del bosque hace fresco.
林|はやし|arboleda|{家|いえ}の {後|うし}ろに {林|はやし}が ある。|Detrás de la casa hay una arboleda.
湖|みずうみ|lago|{湖|みずうみ}に {山|やま}が {映|うつ}っている。|La montaña se refleja en el lago.
葉|は|hoja|{木|き}の {葉|は}が {落|お}ちた。|Cayeron las hojas del árbol.
草|くさ|hierba
星|ほし|estrella|{空|そら}に {星|ほし}が {光|ひか}っている。|Las estrellas brillan en el cielo.
月|つき|luna|{今夜|こんや}は {月|つき}が きれいだ。|Esta noche la luna está preciosa.
雲|くも|nube|{富士山|ふじさん}に {雲|くも}が かかっている。|Hay nubes sobre el monte Fuji.
台風|たいふう|tifón|{台風|たいふう}で {電車|でんしゃ}が {止|と}まった。|El tren se paró por el tifón.
地震|じしん|terremoto|{昨日|きのう} {地震|じしん}が あった。|Ayer hubo un terremoto.
火事|かじ|incendio|{近所|きんじょ}で {火事|かじ}が あった。|Hubo un incendio en el vecindario.
天気予報|てんきよほう|pronóstico del tiempo|{天気予報|てんきよほう}に よると、{明日|あした}は {雪|ゆき}だ。|Según el pronóstico, mañana nevará.
季節|きせつ|estación del año|{日本|にほん}には {四|よっ}つの {季節|きせつ}が ある。|En Japón hay cuatro estaciones.
虫|むし|insecto|{秋|あき}の {夜|よる}は {虫|むし}が {鳴|な}く。|En las noches de otoño cantan los insectos.
田舎|いなか|campo, zona rural; pueblo natal
村|むら|aldea|{小|ちい}さな {村|むら}に {着|つ}いた。|Llegué a una pequeña aldea.
坂|さか|cuesta|{長|なが}い {坂|さか}を {上|あ}がる。|Subir una larga cuesta.
昔|むかし|antiguamente
将来|しょうらい|futuro (de una persona)|{将来|しょうらい}、{医者|いしゃ}に なりたい。|En el futuro quiero ser médico.
最近|さいきん|últimamente|{最近|さいきん}、{寒|さむ}く なった。|Últimamente ha refrescado.
この間|このあいだ|el otro día|この{間|あいだ}は ありがとう。|Gracias por lo del otro día.
光る|ひかる|brillar
鳴く|なく|cantar, maullar (animales)
泣く|なく|llorar
笑う|わらう|reír, sonreír|{彼女|かのじょ}は いつも {笑|わら}っている。|Ella siempre está sonriendo.
怒る|おこる|enfadarse|{父|ちち}が {怒|おこ}った。|Mi padre se enfadó.
驚く|おどろく|sorprenderse|{大|おお}きい {音|おと}に {驚|おどろ}いた。|Me sorprendió un ruido fuerte.
落ちる|おちる|caerse
折れる|おれる|romperse, partirse|{風|かぜ}で {枝|えだ}が {折|お}れた。|La rama se partió por el viento.
止まる|とまる|detenerse
続く|つづく|continuar|この {道|みち}は {京都|きょうと}まで {続|つづ}く。|Este camino continúa hasta Kioto.
続ける|つづける|seguir haciendo|{勉強|べんきょう}を {続|つづ}ける。|Seguir estudiando.
急ぐ|いそぐ|darse prisa|{急|いそ}がないと、{遅|おく}れるよ。|Si no te das prisa, llegarás tarde.
通る|とおる|pasar por|{森|もり}を {通|とお}って {行|い}く。|Ir atravesando el bosque.
渡る|わたる|cruzar|{橋|はし}を {渡|わた}る。|Cruzar el puente.
変わる|かわる|cambiar|{天気|てんき}が {変|か}わった。|El tiempo ha cambiado.
深い|ふかい|profundo|この {川|かわ}は {深|ふか}い。|Este río es profundo.
浅い|あさい|poco profundo|{浅|あさ}い {所|ところ}で {遊|あそ}ぶ。|Jugar donde cubre poco.
安全|あんぜん|seguro, seguridad|この {道|みち}は {安全|あんぜん}だ。|Este camino es seguro.
@kyoto 2
神様|かみさま|dios, divinidad
お祈り|おいのり|oración, rezo|{神様|かみさま}に お{祈|いの}りを する。|Hacer una oración al dios.
お祝い|おいわい|celebración|{合格|ごうかく}の お{祝|いわ}いを した。|Celebramos el aprobado.
習慣|しゅうかん|costumbre, hábito|{早|はや}く {起|お}きる {習慣|しゅうかん}|El hábito de madrugar
畳|たたみ|tatami|{畳|たたみ}の {部屋|へや}で {寝|ね}る。|Dormir en una habitación de tatami.
布団|ふとん|futón|{布団|ふとん}を {敷|し}いて ください。|Extienda el futón, por favor.
押し入れ|おしいれ|armario empotrado|{布団|ふとん}を {押|お}し{入|い}れに しまう。|Guardar el futón en el armario.
棚|たな|estante|{棚|たな}に {本|ほん}を {並|なら}べる。|Colocar libros en el estante.
壁|かべ|pared|{壁|かべ}に {絵|え}が かかっている。|Hay un cuadro en la pared.
鏡|かがみ|espejo|{鏡|かがみ}の {前|まえ}で {着物|きもの}を {着|き}る。|Ponerse el kimono ante el espejo.
人形|にんぎょう|muñeca|{京都|きょうと}の {人形|にんぎょう}は {有名|ゆうめい}だ。|Las muñecas de Kioto son famosas.
絵|え|dibujo, cuadro
音|おと|sonido, ruido
声|こえ|voz|{大|おお}きい {声|こえ}で {読|よ}む。|Leer en voz alta.
髪|かみ|cabello|{髪|かみ}を {切|き}った。|Me he cortado el pelo.
指|ゆび|dedo|{指|ゆび}を {切|き}ってしまった。|Me he cortado un dedo.
心|こころ|corazón, mente|{静|しず}かな {庭|にわ}は {心|こころ}を {休|やす}める。|Un jardín tranquilo descansa la mente.
気分|きぶん|estado de ánimo|{今日|きょう}は {気分|きぶん}が いい。|Hoy me siento bien.
気持ち|きもち|sentimiento, sensación|{彼|かれ}の {気持|きも}ちが {分|わ}かる。|Entiendo cómo se siente.
丁寧|ていねい|cortés, cuidadoso|{丁寧|ていねい}に {話|はな}す。|Hablar con cortesía.
親切|しんせつ|amable, servicial|{親切|しんせつ}な {人|ひと}が {道|みち}を {教|おし}えてくれた。|Una persona amable me indicó el camino.
真面目|まじめ|serio, aplicado|{真面目|まじめ}に {勉強|べんきょう}する。|Estudiar en serio.
複雑|ふくざつ|complicado|{複雑|ふくざつ}な {問題|もんだい}|Un problema complicado
簡単|かんたん|sencillo, sin complicación|この {料理|りょうり}は {簡単|かんたん}だ。|Este plato es sencillo.
必要|ひつよう|necesario|パスポートが {必要|ひつよう}です。|Es necesario el pasaporte.
特別|とくべつ|especial|{今日|きょう}は {特別|とくべつ}な {日|ひ}だ。|Hoy es un día especial.
素晴らしい|すばらしい|maravilloso|{素晴|すば}らしい {景色|けしき}だ。|Es un paisaje maravilloso.
正しい|ただしい|correcto|{正|ただ}しい {答|こた}えを {選|えら}ぶ。|Elegir la respuesta correcta.
柔らかい|やわらかい|blando, suave|{柔|やわ}らかい {布団|ふとん}で {寝|ね}たい。|Quiero dormir en un futón blando.
硬い|かたい|duro|この {石|いし}は とても {硬|かた}い。|Esta piedra es muy dura.
細い|ほそい|fino, estrecho|{細|ほそ}い {道|みち}を {歩|ある}く。|Caminar por un camino estrecho.
太い|ふとい|grueso|{太|ふと}い {木|き}が ある。|Hay un árbol grueso.
選ぶ|えらぶ|elegir
決める|きめる|decidir|{行|い}く {日|ひ}を {決|き}めた。|He decidido qué día ir.
始める|はじめる|empezar a hacer|{茶道|さどう}を {始|はじ}めた。|He empezado con la ceremonia del té.
並べる|ならべる|poner en fila, colocar
飾る|かざる|decorar|{部屋|へや}に {花|はな}を {飾|かざ}る。|Decorar la habitación con flores.
片付ける|かたづける|ordenar, recoger|{部屋|へや}を {片付|かたづ}ける。|Ordenar la habitación.
建てる|たてる|construir|この {寺|てら}は {千年前|せんねんまえ}に {建|た}てられた。|Este templo se construyó hace mil años.
信じる|しんじる|creer (en)|あなたを {信|しん}じている。|Creo en ti.
褒める|ほめる|elogiar|{先生|せんせい}に {褒|ほ}められた。|El profesor me elogió.
@osaka 2
味|あじ|sabor|この スープは いい {味|あじ}だ。|Esta sopa tiene buen sabor.
匂い|におい|olor|いい {匂|にお}いが する。|Huele bien.
苦い|にがい|amargo|{抹茶|まっちゃ}は {少|すこ}し {苦|にが}い。|El matcha es un poco amargo.
米|こめ|arroz (crudo)|お{米|こめ}を {洗|あら}う。|Lavar el arroz.
味噌|みそ|miso|{味噌|みそ}で スープを {作|つく}る。|Hacer sopa con miso.
醤油|しょうゆ|salsa de soja|{醤油|しょうゆ}を {少|すこ}し かける。|Echar un poco de salsa de soja.
食事|しょくじ|comida (acto de comer)|{一緒|いっしょ}に {食事|しょくじ}を しませんか。|¿Comemos juntos?
飲み物|のみもの|bebida|{飲|の}み{物|もの}は {何|なに}に しますか。|¿Qué quiere de beber?
注文|ちゅうもん|pedido|{注文|ちゅうもん}を お{願|ねが}いします。|Quisiera pedir.
予約|よやく|reserva|レストランを {予約|よやく}した。|He reservado en el restaurante.
会計|かいけい|cuenta (al pagar)|お{会計|かいけい}を お{願|ねが}いします。|La cuenta, por favor.
お釣り|おつり|cambio (dinero)|お{釣|つ}りは {二百円|にひゃくえん}です。|El cambio son doscientos yenes.
割引|わりびき|descuento|{学生|がくせい}は {割引|わりびき}が ある。|Hay descuento para estudiantes.
品物|しなもの|artículo, producto|{安|やす}い {品物|しなもの}が {多|おお}い。|Hay muchos artículos baratos.
売り場|うりば|sección de venta|{靴|くつ}の {売|う}り{場|ば}は {三階|さんがい}です。|La sección de zapatos está en la tercera planta.
スーパー||supermercado|スーパーで {牛乳|ぎゅうにゅう}を {買|か}った。|Compré leche en el supermercado.
コンビニ||tienda abierta 24 horas|コンビニは {夜|よる}も {開|あ}いている。|La tienda de conveniencia abre también de noche.
下着|したぎ|ropa interior|{下着|したぎ}を かばんに {入|い}れた。|Metí la ropa interior en la bolsa.
手袋|てぶくろ|guantes|{寒|さむ}いから、{手袋|てぶくろ}を する。|Me pongo guantes porque hace frío.
指輪|ゆびわ|anillo|{彼女|かのじょ}に {指輪|ゆびわ}を あげた。|Le regalé un anillo a mi novia.
趣味|しゅみ|afición|{趣味|しゅみ}は {料理|りょうり}です。|Mi afición es la cocina.
冗談|じょうだん|broma|{大阪|おおさか}の {人|ひと}は {冗談|じょうだん}が {好|す}きだ。|A la gente de Osaka le gustan las bromas.
番組|ばんぐみ|programa (de televisión)|{面白|おもしろ}い {番組|ばんぐみ}を {見|み}た。|Vi un programa divertido.
うるさい||ruidoso, molesto|{隣|となり}の {部屋|へや}が うるさい。|La habitación de al lado es ruidosa.
眠い|ねむい|con sueño|{昨日|きのう} {寝|ね}なかったので、{眠|ねむ}い。|Tengo sueño porque ayer no dormí.
すごい||increíble, impresionante|すごい {人気|にんき}ですね。|Qué popularidad tan increíble.
恥ずかしい|はずかしい|que da vergüenza|{間違|まちが}えて {恥|は}ずかしかった。|Me dio vergüenza equivocarme.
焼く|やく|asar, hornear|{肉|にく}を {焼|や}く。|Asar carne.
切る|きる|cortar
入れる|いれる|meter, poner dentro
払う|はらう|pagar|カードで {払|はら}っても いいですか。|¿Puedo pagar con tarjeta?
空く|すく|vaciarse|おなかが {空|す}いた。|Tengo hambre.
混む|こむ|llenarse de gente|{週末|しゅうまつ}は {店|みせ}が {混|こ}む。|El fin de semana la tienda se llena.
足りる|たりる|bastar, ser suficiente|お{金|かね}が {足|た}りない。|No me alcanza el dinero.
太る|ふとる|engordar|{食|た}べすぎて {太|ふと}った。|Engordé de comer demasiado.
痩せる|やせる|adelgazar|{少|すこ}し {痩|や}せたね。|Has adelgazado un poco, ¿eh?
踊る|おどる|bailar|{祭|まつ}りで {踊|おど}る。|Bailar en el festival.
似合う|にあう|sentar bien (ropa)|その {帽子|ぼうし}は よく {似合|にあ}う。|Ese sombrero te queda muy bien.
@hiroshima 2
戦争|せんそう|guerra|{戦争|せんそう}の ない {世界|せかい}|Un mundo sin guerra
原因|げんいん|causa|{事故|じこ}の {原因|げんいん}を {調|しら}べる。|Investigar la causa del accidente.
理由|りゆう|razón, motivo|{遅|おく}れた {理由|りゆう}を {話|はな}す。|Explicar el motivo del retraso.
事故|じこ|accidente
政治|せいじ|política|{政治|せいじ}の ニュースを {見|み}る。|Ver noticias de política.
経済|けいざい|economía|{大学|だいがく}で {経済|けいざい}を {勉強|べんきょう}した。|Estudié economía en la universidad.
社会|しゃかい|sociedad|{社会|しゃかい}の {問題|もんだい}を {考|かんが}える。|Reflexionar sobre los problemas de la sociedad.
国際|こくさい|internacional|{国際|こくさい}{会議|かいぎ}が {開|ひら}かれた。|Se celebró un congreso internacional.
会議|かいぎ|reunión, congreso
問題|もんだい|problema
意見|いけん|opinión|あなたの {意見|いけん}を {聞|き}きたい。|Quiero oír tu opinión.
約束|やくそく|promesa; cita|{約束|やくそく}を {守|まも}る。|Cumplir una promesa.
場所|ばしょ|lugar|ここは {大切|たいせつ}な {場所|ばしょ}だ。|Este es un lugar importante.
市民|しみん|ciudadano/a|{市民|しみん}が {集|あつ}まった。|Se reunieron los ciudadanos.
美術館|びじゅつかん|museo de arte|{美術館|びじゅつかん}で {絵|え}を {見|み}る。|Ver cuadros en el museo de arte.
博物館|はくぶつかん|museo (historia, ciencia)|{博物館|はくぶつかん}は {五時|ごじ}に {閉|し}まる。|El museo cierra a las cinco.
空港|くうこう|aeropuerto|{空港|くうこう}まで {迎|むか}えに {行|い}く。|Ir a recoger a alguien al aeropuerto.
新幹線|しんかんせん|shinkansen, tren bala
地下鉄|ちかてつ|metro|{地下鉄|ちかてつ}に {乗|の}り{換|か}える。|Hacer transbordo al metro.
急行|きゅうこう|tren expreso|{急行|きゅうこう}は この {駅|えき}に {止|と}まらない。|El expreso no para en esta estación.
運転|うんてん|conducción|{車|くるま}を {運転|うんてん}する。|Conducir un coche.
交通|こうつう|tráfico, transporte|この {町|まち}は {交通|こうつう}が {便利|べんり}だ。|Esta ciudad tiene buen transporte.
信号|しんごう|semáforo|{信号|しんごう}が {赤|あか}に なった。|El semáforo se puso en rojo.
工場|こうじょう|fábrica|{自動車|じどうしゃ}の {工場|こうじょう}で {働|はたら}く。|Trabajar en una fábrica de coches.
自動車|じどうしゃ|automóvil
研究|けんきゅう|investigación (académica)|{歴史|れきし}を {研究|けんきゅう}している。|Investigo historia.
科学|かがく|ciencia|{科学|かがく}の {授業|じゅぎょう}|La clase de ciencias
授業|じゅぎょう|clase, lección
卒業|そつぎょう|graduación|{大学|だいがく}を {卒業|そつぎょう}した。|Me gradué en la universidad.
留学|りゅうがく|estudios en el extranjero|{日本|にほん}に {留学|りゅうがく}したい。|Quiero estudiar en Japón.
生活|せいかつ|vida cotidiana|{日本|にほん}の {生活|せいかつ}に {慣|な}れた。|Me he acostumbrado a la vida en Japón.
準備|じゅんび|preparativos|{旅行|りょこう}の {準備|じゅんび}を する。|Hacer los preparativos del viaje.
連絡|れんらく|contacto, aviso|{着|つ}いたら {連絡|れんらく}して ください。|Avíseme cuando llegue.
集まる|あつまる|reunirse
集める|あつめる|reunir, coleccionar|{切手|きって}を {集|あつ}めている。|Colecciono sellos.
切手|きって|sello postal
守る|まもる|proteger; cumplir
助ける|たすける|salvar, socorrer|{人|ひと}を {助|たす}ける {仕事|しごと}が したい。|Quiero un trabajo en el que ayude a la gente.
壊れる|こわれる|estropearse, romperse|パソコンが {壊|こわ}れた。|Se ha estropeado el ordenador.
直す|なおす|reparar, corregir|{自転車|じてんしゃ}を {直|なお}す。|Reparar la bicicleta.
亡くなる|なくなる|fallecer|{祖母|そぼ}が {亡|な}くなった。|Falleció mi abuela.
祖母|そぼ|mi abuela
祖父|そふ|mi abuelo|{祖父|そふ}は {広島|ひろしま}で {生|う}まれた。|Mi abuelo nació en Hiroshima.
送る|おくる|enviar|{荷物|にもつ}を {送|おく}る。|Enviar un paquete.
届ける|とどける|entregar|{手紙|てがみ}を {届|とど}ける。|Entregar una carta.
乗り換える|のりかえる|hacer transbordo
遅れる|おくれる|retrasarse
間に合う|まにあう|llegar a tiempo|{電車|でんしゃ}に {間|ま}に{合|あ}った。|Llegué a tiempo al tren.
@miyajima 2
回る|まわる|girar, dar la vuelta|{自転車|じてんしゃ}で {島|しま}を {回|まわ}る。|Dar la vuelta a la isla en bicicleta.
不便|ふべん|incómodo, poco práctico|{車|くるま}が ないと {不便|ふべん}だ。|Sin coche es incómodo.
港|みなと|puerto|{船|ふね}が {港|みなと}に {着|つ}いた。|El barco llegó al puerto.
波|なみ|ola|{今日|きょう}は {波|なみ}が {高|たか}い。|Hoy hay olas altas.
海岸|かいがん|costa, playa|{海岸|かいがん}を {散歩|さんぽ}する。|Pasear por la costa.
空気|くうき|aire|{島|しま}の {空気|くうき}は きれいだ。|El aire de la isla es puro.
旅館|りょかん|ryokan, posada japonesa|{旅館|りょかん}に {泊|と}まる。|Alojarse en un ryokan.
温泉|おんせん|aguas termales|{温泉|おんせん}に {入|はい}りたい。|Quiero bañarme en unas termas.
予定|よてい|plan, previsión|{明日|あした}の {予定|よてい}は {何|なん}ですか。|¿Qué planes tienes para mañana?
計画|けいかく|proyecto, planificación|{旅行|りょこう}の {計画|けいかく}を {立|た}てる。|Planificar un viaje.
経つ|たつ|pasar (el tiempo)|{日本|にほん}に {来|き}てから {一年|いちねん}が {経|た}った。|Ha pasado un año desde que vine a Japón.
思い出|おもいで|recuerdo (vivencia)|いい {思|おも}い{出|で}に なった。|Se convirtió en un buen recuerdo.
夢|ゆめ|sueño (al dormir o ilusión)|{夢|ゆめ}は N1に {合格|ごうかく}する ことです。|Mi sueño es aprobar el N1.
世話|せわ|cuidado, atención|{動物|どうぶつ}の {世話|せわ}を する。|Cuidar de los animales.
お礼|おれい|agradecimiento|お{礼|れい}の {手紙|てがみ}を {書|か}いた。|Escribí una carta de agradecimiento.
嬉しい|うれしい|contento, feliz|また {会|あ}えて {嬉|うれ}しい。|Me alegra volver a verte.
悲しい|かなしい|triste|{悲|かな}しい {話|はなし}を {聞|き}いた。|Escuché una historia triste.
寂しい|さびしい|solitario, que siente soledad|{一人|ひとり}で {寂|さび}しい。|Me siento solo.
怖い|こわい|que da miedo|{夜|よる}の {海|うみ}は {怖|こわ}い。|El mar de noche da miedo.
珍しい|めずらしい|raro, poco común|{珍|めずら}しい {鳥|とり}を {見|み}た。|Vi un pájaro poco común.
残念|ざんねん|lamentable, qué pena|{雨|あめ}で {残念|ざんねん}ですね。|Qué pena que llueva.
自由|じゆう|libertad, libre|{自由|じゆう}に {見|み}て ください。|Miren con libertad.
十分|じゅうぶん|suficiente|{時間|じかん}は {十分|じゅうぶん} ある。|Hay tiempo suficiente.
出発|しゅっぱつ|salida, partida|{出発|しゅっぱつ}は {八時|はちじ}です。|La salida es a las ocho.
到着|とうちゃく|llegada|{船|ふね}の {到着|とうちゃく}が {遅|おく}れた。|Se retrasó la llegada del barco.
泊まる|とまる|alojarse
迎える|むかえる|recibir, ir a buscar|{港|みなと}で {友|とも}だちを {迎|むか}える。|Recibir a un amigo en el puerto.
釣る|つる|pescar|{海|うみ}で {魚|さかな}を {釣|つ}る。|Pescar en el mar.
見つける|みつける|encontrar|きれいな {石|いし}を {見|み}つけた。|Encontré una piedra bonita.
見つかる|みつかる|aparecer, ser encontrado|{財布|さいふ}が {見|み}つかった。|Apareció la cartera.
探す|さがす|buscar|{泊|と}まる {所|ところ}を {探|さが}している。|Busco un sitio donde alojarme.
慣れる|なれる|acostumbrarse
別れる|わかれる|separarse, despedirse|{駅|えき}で {友|とも}だちと {別|わか}れた。|Me despedí de mi amigo en la estación.
喜ぶ|よろこぶ|alegrarse|{両親|りょうしん}が {喜|よろこ}んだ。|Mis padres se alegraron.
楽しむ|たのしむ|disfrutar|{旅|たび}を {楽|たの}しむ。|Disfrutar del viaje.
諦める|あきらめる|rendirse, desistir|{最後|さいご}まで {諦|あきら}めない。|No rendirse hasta el final.
頑張る|がんばる|esforzarse|{最後|さいご}まで {頑張|がんば}ろう！|¡Esforcémonos hasta el final!
最後|さいご|final, último
最初|さいしょ|principio, primero|{最初|さいしょ}は {難|むずか}しかった。|Al principio era difícil.
やっと||por fin|やっと {島|しま}に {着|つ}いた。|Por fin llegué a la isla.
きっと||seguro que|きっと {合格|ごうかく}できる。|Seguro que aprobarás.
必ず|かならず|sin falta|{必|かなら}ず {来|き}て ください。|Venga sin falta.
なるほど||ya veo, claro|なるほど、よく {分|わ}かりました。|Ya veo, lo he entendido bien.
ずっと||todo el tiempo|ここに ずっと いたい。|Quiero quedarme aquí para siempre.
`;

// Ejemplos para palabras que no tenían (jp|ejemplo|traducción)
const EXAMPLES_MORE = `
二|りんごを {二|ふた}つ ください。|Dos manzanas, por favor.
三|{三時|さんじ}に {会|あ}いましょう。|Quedemos a las tres.
お金|お{金|かね}が ありません。|No tengo dinero.
食べ物|{好|す}きな {食|た}べ{物|もの}は {何|なん}ですか。|¿Cuál es tu comida favorita?
たこ焼き|たこ{焼|や}きを {食|た}べます。|Como takoyaki.
お好み焼き|お{好|この}み{焼|や}きは {大阪|おおさか}の {料理|りょうり}です。|El okonomiyaki es un plato de Osaka.
折り紙|{折|お}り{紙|がみ}で {鶴|つる}を {作|つく}ります。|Hago una grulla de origami.
カメラ|この カメラは {高|たか}いです。|Esta cámara es cara.
テレビ|テレビを {見|み}ます。|Veo la televisión.
バス|バスで {行|い}きます。|Voy en autobús.
タクシー|タクシーに {乗|の}ります。|Tomo un taxi.
ホテル|ホテルは {駅|えき}の {前|まえ}です。|El hotel está delante de la estación.
アイス|アイスを {食|た}べませんか。|¿Tomamos un helado?
きれい|{海|うみ}が きれいです。|El mar está precioso.
もみじ|もみじが {赤|あか}いです。|Los arces están rojos.
買い物|デパートで {買|か}い{物|もの}を します。|Hago compras en los grandes almacenes.
もう一度|もう{一度|いちど} お{願|ねが}いします。|Otra vez, por favor.
どこ|トイレは どこですか。|¿Dónde está el aseo?
ここ|ここは {広島|ひろしま}です。|Esto es Hiroshima.
テスト|{明日|あした} テストが あります。|Mañana hay un examen.
あげる|{友|とも}だちに プレゼントを あげます。|Le doy un regalo a un amigo.
次|{次|つぎ}の {駅|えき}は {京都|きょうと}です。|La próxima estación es Kioto.
休み|{夏休|なつやす}みに {日本|にほん}へ {行|い}きます。|En las vacaciones de verano voy a Japón.
島|{小|ちい}さい {島|しま}です。|Es una isla pequeña.
自然|{自然|しぜん}が {多|おお}い {所|ところ}に {住|す}みたい。|Quiero vivir en un lugar con mucha naturaleza.
美しい|{美|うつく}しい {庭|にわ}ですね。|Qué jardín tan hermoso.
未来|{未来|みらい}の ことは {誰|だれ}にも {分|わ}からない。|Nadie conoce el futuro.
乗り換える|{次|つぎ}の {駅|えき}で {乗|の}り{換|か}える。|Hago transbordo en la próxima estación.
願い|{願|ねが}いが {叶|かな}った。|Se cumplió mi deseo.
危険|この {道|みち}は {危険|きけん}だ。|Este camino es peligroso.
商店街|{商店街|しょうてんがい}で {買|か}い{物|もの}を する。|Hacer la compra en la calle comercial.
看板|{大|おお}きな {看板|かんばん}が {目立|めだ}つ。|Destaca un gran letrero.
屋台|{屋台|やたい}で {焼|や}きそばを {食|た}べた。|Comí yakisoba en un puesto callejero.
路面電車|{広島|ひろしま}には {路面電車|ろめんでんしゃ}が {走|はし}っている。|En Hiroshima circulan tranvías.
平和記念|{平和記念|へいわきねん}{公園|こうえん}を {訪|おとず}れた。|Visité el Parque Conmemorativo de la Paz.
紅葉|{紅葉|こうよう}の {季節|きせつ}に なった。|Ha llegado la época de las hojas rojas.
干潮|{干潮|かんちょう}の とき、{鳥居|とりい}まで {歩|ある}ける。|Con la marea baja se puede ir andando hasta el torii.
`;
