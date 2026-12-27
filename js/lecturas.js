'use strict';
// ============================================================
//  LECTURA Y ESCUCHA: textos (L) y diálogos (E) con preguntas, como en el JLPT
//  @nivel · #tipo // título // título en español · [quién: ]japonés // español
//  ?pregunta // correcta // mala // mala // mala // explicación
//  Añadir siempre al final de cada tipo y nivel: el orden da el identificador que guarda la partida.
// ============================================================
const LECTURAS_TEXT = `
@1
#L // {私|わたし}の{家族|かぞく} // Mi familia
{私|わたし}の {家族|かぞく}は {四人|よにん}です。{父|ちち}と {母|はは}と {妹|いもうと}が います。 // Somos cuatro en mi familia. Tengo a mi padre, a mi madre y a mi hermana pequeña.
{父|ちち}は {銀行|ぎんこう}で {働|はたら}いて います。{母|はは}は {英語|えいご}の {先生|せんせい}です。 // Mi padre trabaja en un banco. Mi madre es profesora de inglés.
{妹|いもうと}は {十歳|じゅっさい}です。{犬|いぬ}が {大好|だいす}きです。 // Mi hermana tiene diez años. Le encantan los perros.
{日曜日|にちようび}に みんなで {公園|こうえん}へ {行|い}きます。とても {楽|たの}しいです。 // Los domingos vamos todos al parque. Es muy divertido.
?お{母|かあ}さんの {仕事|しごと}は {何|なん}ですか。 // {英語|えいご}の {先生|せんせい} // {銀行|ぎんこう}の {人|ひと} // {医者|いしゃ} // {店|みせ}の {人|ひと} // «母は 英語の 先生です»: la madre es profesora de inglés. Quien trabaja en el banco es el padre.
?{日曜日|にちようび}に {何|なに}を しますか。 // {公園|こうえん}へ {行|い}きます // {銀行|ぎんこう}へ {行|い}きます // {英語|えいご}を {勉強|べんきょう}します // {家|いえ}で {寝|ね}ます // Los domingos van todos juntos al parque (公園).
#L // {浅草|あさくさ}の {朝|あさ} // La mañana en Asakusa
{今日|きょう}は {朝|あさ} {六時|ろくじ}に {起|お}きました。そして、{浅草|あさくさ}の お{寺|てら}へ {行|い}きました。 // Hoy me he levantado a las seis de la mañana. Después he ido al templo de Asakusa.
{朝|あさ}の お{寺|てら}は とても {静|しず}かでした。{人|ひと}が {少|すく}なかったです。 // Por la mañana el templo estaba muy tranquilo. Había poca gente.
{八時|はちじ}に {小|ちい}さい {店|みせ}で パンを {食|た}べて、コーヒーを {飲|の}みました。 // A las ocho he comido pan y he tomado café en una tienda pequeña.
{昼|ひる}は {人|ひと}が たくさん {来|き}ます。だから、{私|わたし}は {朝|あさ}の {浅草|あさくさ}が {好|す}きです。 // A mediodía viene mucha gente. Por eso me gusta Asakusa por la mañana.
?{朝|あさ}の お{寺|てら}は どうでしたか。 // {静|しず}かでした // にぎやかでした // とても {暑|あつ}かったです // {休|やす}みでした // «とても 静かでした»: estaba muy tranquilo porque había poca gente.
?この {人|ひと}は {八時|はちじ}に {何|なに}を しましたか。 // {朝|あさ}ごはんを {食|た}べました // お{寺|てら}へ {行|い}きました // {起|お}きました // {昼|ひる}ごはんを {食|た}べました // A las ocho comió pan con café: es el desayuno (朝ごはん). A las seis se había levantado.
#L // ケンさんへの メモ // Una nota para Ken
ケンさんへ。{今日|きょう}は {一緒|いっしょ}に {晩|ばん}ごはんを {食|た}べませんか。 // Para Ken: ¿cenamos juntos hoy?
{駅|えき}の {前|まえ}に {新|あたら}しい {魚|さかな}の {店|みせ}が あります。{安|やす}くて おいしいです。 // Delante de la estación hay un restaurante de pescado nuevo. Es barato y está bueno.
{私|わたし}は {六時|ろくじ}まで {仕事|しごと}が あります。{七時|しちじ}に {駅|えき}で {会|あ}いましょう。 // Yo trabajo hasta las seis. Quedemos a las siete en la estación.
{五時|ごじ}までに {電話|でんわ}を ください。ゆみより。 // Llámame antes de las cinco. De Yumi.
?{二人|ふたり}は {何時|なんじ}に {会|あ}いますか。 // {七時|しちじ} // {五時|ごじ} // {六時|ろくじ} // {八時|はちじ} // «七時に 駅で 会いましょう». A las cinco hay que haber llamado y a las seis acaba el trabajo.
?ケンさんは はじめに {何|なに}を しますか。 // ゆみさんに {電話|でんわ}を します // {駅|えき}へ {行|い}きます // {魚|さかな}を {買|か}います // {店|みせ}で {待|ま}ちます // Yumi le pide que llame antes de las cinco: es lo primero que tiene que hacer.
#L // {図書館|としょかん}の お{知|し}らせ // Aviso de la biblioteca
{図書館|としょかん}は {朝|あさ} {九時|くじ}から {夜|よる} {七時|しちじ}までです。{月曜日|げつようび}は {休|やす}みです。 // La biblioteca abre de nueve de la mañana a siete de la tarde. Los lunes cierra.
{本|ほん}は {五|ご}{冊|さつ}まで {借|か}りる ことが できます。{二週間|にしゅうかん} {借|か}りる ことが できます。 // Se pueden llevar prestados hasta cinco libros, durante dos semanas.
{図書館|としょかん}の {中|なか}で {食|た}べないで ください。{水|みず}は {飲|の}んでも いいです。 // No coma dentro de la biblioteca. Agua sí se puede beber.
{電話|でんわ}は {外|そと}で お{願|ねが}いします。 // Para hablar por teléfono, salga fuera, por favor.
?{図書館|としょかん}の {中|なか}で {何|なに}を しても いいですか。 // {水|みず}を {飲|の}みます // パンを {食|た}べます // {電話|でんわ}を します // お{弁当|べんとう}を {食|た}べます // «水は 飲んでも いいです». Comer está prohibido y el teléfono, solo fuera.
?{図書館|としょかん}が {休|やす}みの {日|ひ}は いつですか。 // {月曜日|げつようび} // {日曜日|にちようび} // {土曜日|どようび} // {金曜日|きんようび} // «月曜日は 休みです»: cierra los lunes.
#L // {私|わたし}の {部屋|へや} // Mi habitación
{私|わたし}の {部屋|へや}は {二階|にかい}に あります。{広|ひろ}くないですが、{明|あか}るいです。 // Mi habitación está en el piso de arriba. No es amplia, pero es luminosa.
{窓|まど}の {前|まえ}に {机|つくえ}が あります。{机|つくえ}の {上|うえ}に {本|ほん}と {写真|しゃしん}が あります。 // Delante de la ventana hay una mesa. Encima de la mesa hay libros y una foto.
ベッドの {下|した}に {大|おお}きい {箱|はこ}が あります。{箱|はこ}の {中|なか}に {冬|ふゆ}の {服|ふく}が {入|はい}って います。 // Debajo de la cama hay una caja grande. Dentro está la ropa de invierno.
テレビは ありません。{夜|よる}は {音楽|おんがく}を {聞|き}きます。 // No hay televisión. Por la noche escucho música.
?この {部屋|へや}は どんな {部屋|へや}ですか。 // {狭|せま}いですが、{明|あか}るい {部屋|へや}です // {広|ひろ}くて {明|あか}るい {部屋|へや}です // {広|ひろ}いですが、{暗|くら}い {部屋|へや}です // {狭|せま}くて {暗|くら}い {部屋|へや}です // «広くないですが、明るいです»: no es amplia (o sea, 狭い), pero tiene luz.
?{冬|ふゆ}の {服|ふく}は どこに ありますか。 // ベッドの {下|した} // {机|つくえ}の {上|うえ} // {窓|まど}の {前|まえ} // テレビの {下|した} // Está en la caja que hay debajo de la cama (ベッドの 下).
#L // {京都|きょうと}の {旅行|りょこう} // Un viaje a Kioto
{先週|せんしゅう}、{友|とも}だちと {京都|きょうと}へ {行|い}きました。{東京|とうきょう}から {新幹線|しんかんせん}で {行|い}きました。 // La semana pasada fui a Kioto con un amigo. Fuimos desde Tokio en Shinkansen.
{一日|いちにち}{目|め}は {雨|あめ}でした。だから、{美術館|びじゅつかん}で {絵|え}を {見|み}ました。 // El primer día llovió. Por eso vimos cuadros en un museo.
{二日|ふつか}{目|め}は {天気|てんき}が よかったです。{赤|あか}い {鳥居|とりい}を {見|み}て、{山|やま}に {登|のぼ}りました。 // El segundo día hizo buen tiempo. Vimos los torii rojos y subimos a la montaña.
{足|あし}が {痛|いた}かったですが、とても きれいでした。{来年|らいねん}も {行|い}きたいです。 // Me dolían los pies, pero era precioso. El año que viene también quiero ir.
?{一日|いちにち}{目|め}、どうして {美術館|びじゅつかん}へ {行|い}きましたか。 // {雨|あめ}が {降|ふ}ったから // {足|あし}が {痛|いた}かったから // {山|やま}が {高|たか}かったから // {絵|え}が {安|やす}かったから // «一日目は 雨でした。だから…»: fueron al museo porque llovía.
?{二日|ふつか}{目|め}に {何|なに}を しましたか。 // {山|やま}に {登|のぼ}りました // {絵|え}を {見|み}ました // {新幹線|しんかんせん}に {乗|の}りました // {家|いえ}に {帰|かえ}りました // El segundo día vieron los torii y subieron a la montaña (山に 登りました).
#L // {好|す}きな {食べ物|たべもの} // Mi comida favorita
{私|わたし}は ラーメンが {一番|いちばん} {好|す}きです。{毎週|まいしゅう} {土曜日|どようび}に {食|た}べます。 // Lo que más me gusta es el ramen. Lo como todos los sábados.
{姉|あね}は {肉|にく}が {嫌|きら}いですから、いつも そばを {食|た}べます。 // A mi hermana mayor no le gusta la carne, así que siempre come soba.
{兄|あに}は {料理|りょうり}が {上手|じょうず}です。{時々|ときどき} カレーを {作|つく}ります。{少|すこ}し {辛|から}いですが、おいしいです。 // Mi hermano mayor cocina bien. A veces hace curry. Pica un poco, pero está rico.
{私|わたし}は {料理|りょうり}が できません。{今|いま}、{兄|あに}に {習|なら}って います。 // Yo no sé cocinar. Ahora estoy aprendiendo con mi hermano.
?お{姉|ねえ}さんは どうして そばを {食|た}べますか。 // {肉|にく}が {好|す}きじゃないから // そばが {安|やす}いから // ラーメンが {辛|から}いから // {料理|りょうり}が {上手|じょうず}だから // «姉は 肉が 嫌いですから»: 嫌い es lo mismo que 好きじゃない.
?この {人|ひと}は {今|いま}、{何|なに}を {習|なら}って いますか。 // {料理|りょうり} // {英語|えいご} // {音楽|おんがく} // {写真|しゃしん} // No sabe cocinar y lo está aprendiendo con su hermano: 料理.
#L // {道|みち}の {案内|あんない} // Cómo llegar
{私|わたし}の {家|いえ}は {駅|えき}から {近|ちか}いです。{歩|ある}いて {十分|じゅっぷん}です。 // Mi casa está cerca de la estación. Son diez minutos a pie.
{駅|えき}を {出|で}て、まっすぐ {行|い}って ください。{二|ふた}つ{目|め}の {角|かど}を {右|みぎ}に {曲|ま}がって ください。 // Salga de la estación y siga recto. En la segunda esquina gire a la derecha.
{左|ひだり}に {花屋|はなや}が あります。{私|わたし}の {家|いえ}は {花屋|はなや}の {隣|となり}です。 // A la izquierda hay una floristería. Mi casa está al lado de la floristería.
{青|あお}い ドアの {家|いえ}です。{車|くるま}は {家|いえ}の {前|まえ}に {止|と}めないで ください。 // Es la casa de la puerta azul. Por favor, no aparque delante de la casa.
?{二|ふた}つ{目|め}の {角|かど}で どうしますか。 // {右|みぎ}に {曲|ま}がります // {左|ひだり}に {曲|ま}がります // まっすぐ {行|い}きます // {車|くるま}を {止|と}めます // «二つ目の 角を 右に 曲がって ください»: en la segunda esquina, a la derecha.
?この {人|ひと}の {家|いえ}は どこですか。 // {花屋|はなや}の {隣|となり} // {駅|えき}の {隣|となり} // {花屋|はなや}の {後|うし}ろ // {学校|がっこう}の {前|まえ} // «私の 家は 花屋の 隣です»: al lado de la floristería.
#E // {喫茶店|きっさてん}で // En la cafetería
Camarera: いらっしゃいませ。{何|なに}に しますか。 // Bienvenido. ¿Qué va a tomar?
Ken: コーヒーを {一|ひと}つ お{願|ねが}いします。ケーキも ありますか。 // Un café, por favor. ¿Tienen también pasteles?
Camarera: すみません、ケーキは もう ありません。サンドイッチは あります。 // Lo siento, ya no quedan pasteles. Tenemos sándwiches.
Ken: じゃあ、サンドイッチも ください。 // Entonces, deme también un sándwich.
Camarera: はい。{全部|ぜんぶ}で {八百|はっぴゃく}{円|えん}です。 // Muy bien. Son ochocientos yenes en total.
?{男の子|おとこのこ}は {何|なに}を {頼|たの}みましたか。 // コーヒーと サンドイッチ // コーヒーと ケーキ // コーヒーだけ // ケーキと サンドイッチ // Ya no quedaban pasteles, así que pidió café y sándwich.
?{全部|ぜんぶ}で いくらですか。 // {八百|はっぴゃく}{円|えん} // {三百|さんびゃく}{円|えん} // {六|ろっ}{百|ぴゃく}{円|えん} // {千円|せんえん} // «全部で 八百円です»: ochocientos yenes.
#E // {週末|しゅうまつ}の {予定|よてい} // Planes para el fin de semana
Yumi: ケンさん、{土曜日|どようび}は {暇|ひま}ですか。 // Ken, ¿estás libre el sábado?
Ken: {土曜日|どようび}は アルバイトが あります。{日曜日|にちようび}は {暇|ひま}ですよ。 // El sábado trabajo. El domingo sí estoy libre.
Yumi: じゃあ、{日曜日|にちようび}に {映画|えいが}を {見|み}に {行|い}きませんか。 // Entonces, ¿vamos al cine el domingo?
Ken: いいですね。{何時|なんじ}に {会|あ}いますか。 // ¡Qué bien! ¿A qué hora quedamos?
Yumi: {映画|えいが}は {二|に}{時|じ}からですから、{一時|いちじ}{半|はん}に {会|あ}いましょう。 // La película empieza a las dos, así que quedemos a la una y media.
?{二人|ふたり}は いつ {映画|えいが}を {見|み}ますか。 // {日曜日|にちようび} // {土曜日|どようび} // {金曜日|きんようび} // {月曜日|げつようび} // El sábado Ken trabaja; van el domingo (日曜日).
?{二人|ふたり}は {何時|なんじ}に {会|あ}いますか。 // {一時|いちじ}{半|はん} // {二|に}{時|じ} // {一時|いちじ} // {二|に}{時|じ}{半|はん} // La película es a las dos, pero quedan a la una y media (一時半).
#E // かばんは どこ？ // ¿Dónde está el bolso?
Mai: お{母|かあ}さん、{私|わたし}の {赤|あか}い かばんは どこ？ // Mamá, ¿dónde está mi bolso rojo?
Madre de Mai: {机|つくえ}の {上|うえ}に ありませんか。 // ¿No está encima de la mesa?
Mai: ないよ。いすの {下|した}にも ない。 // No está. Debajo de la silla tampoco.
Madre de Mai: あ、{玄関|げんかん}に ありますよ。{昨日|きのう}、{傘|かさ}と {一緒|いっしょ}に {置|お}きましたね。 // Ah, está en la entrada. Ayer lo dejaste junto al paraguas, ¿no?
Mai: あった！ありがとう。{行|い}って きます！ // ¡Aquí está! Gracias. ¡Me voy!
?かばんは どこに ありましたか。 // {玄関|げんかん} // {机|つくえ}の {上|うえ} // いすの {下|した} // {車|くるま}の {中|なか} // La madre recuerda que está en la entrada (玄関), con el paraguas.
?かばんは {何色|なにいろ}ですか。 // {赤|あか} // {青|あお} // {白|しろ} // {黒|くろ} // Mai pregunta por su «赤い かばん»: rojo.
#E // {切符|きっぷ}{売り場|うりば}で // En la taquilla
Viajero: すみません、{奈良|なら}まで いくらですか。 // Perdone, ¿cuánto cuesta hasta Nara?
Taquillera: {七|なな}{百円|ひゃくえん}です。 // Setecientos yenes.
Viajero: {次|つぎ}の {電車|でんしゃ}は {何時|なんじ}ですか。 // ¿A qué hora sale el próximo tren?
Taquillera: {十時|じゅうじ}{十五分|じゅうごふん}です。{三番|さんばん}{線|せん}から {出|で}ます。 // A las diez y cuarto. Sale de la vía tres.
Viajero: わかりました。{大人|おとな} {二枚|にまい} お{願|ねが}いします。 // Entendido. Dos de adulto, por favor.
?{電車|でんしゃ}は {何|なん}{番線|ばんせん}から {出|で}ますか。 // {三番|さんばん}{線|せん} // {一番|いちばん}{線|せん} // {二番線|にばんせん} // {七|なな}{番線|ばんせん} // «三番線から 出ます»: vía tres.
?この {人|ひと}は いくら {払|はら}いますか。 // {千|せん}{四|よん}{百円|ひゃくえん} // {七|なな}{百円|ひゃくえん} // {千円|せんえん} // {二|に}{千円|せんえん} // Compra dos billetes de 700 yenes: 700 × 2 = 1.400.
#E // {天気|てんき}の {話|はなし} // Hablando del tiempo
Sakura: おはよう ございます。{今日|きょう}は {寒|さむ}いですね。 // Buenos días. Qué frío hace hoy, ¿verdad?
Abuelo: {寒|さむ}いね。{昨日|きのう}は {暖|あたた}かかったけどね。 // Sí que hace frío. Y eso que ayer hacía bueno.
Sakura: {午後|ごご}から {雪|ゆき}が {降|お}りますよ。 // Por la tarde va a nevar.
Abuelo: そうか。じゃあ、{散歩|さんぽ}は {午前|ごぜん}{中|ちゅう}に {行|い}くよ。 // ¿Ah, sí? Entonces iré a pasear por la mañana.
Sakura: {気|き}を つけて くださいね。 // Tenga cuidado.
?{昨日|きのう}の {天気|てんき}は どうでしたか。 // {暖|あたた}かかったです // {寒|さむ}かったです // {雪|ゆき}でした // {雨|あめ}でした // «昨日は 暖かかった»: ayer hizo bueno; el frío es de hoy.
?おじいさんは いつ {散歩|さんぽ}に {行|い}きますか。 // {午前|ごぜん} // {午後|ごご} // {夜|よる} // {明日|あした} // Como por la tarde nevará, irá por la mañana (午前中).
#E // {誕生日|たんじょうび}の プレゼント // El regalo de cumpleaños
Takumi: {明日|あした}は {母|はは}の {誕生日|たんじょうび}です。{何|なに}が いいと {思|おも}いますか。 // Mañana es el cumpleaños de mi madre. ¿Qué crees que le gustaría?
Sakura: お{母|かあ}さんは {何|なに}が {好|す}きですか。 // ¿Qué le gusta a tu madre?
Takumi: {花|はな}が {好|す}きです。でも、{去年|きょねん}も {花|はな}を あげました。 // Le gustan las flores. Pero el año pasado también le regalé flores.
Sakura: じゃあ、{花|はな}の {絵|え}の ハンカチは どうですか。 // Entonces, ¿qué tal un pañuelo con un dibujo de flores?
Takumi: いいですね。それに します。 // ¡Buena idea! Eso haré.
?{男の子|おとこのこ}は {何|なに}を あげますか。 // ハンカチ // {花|はな} // {絵|え} // {本|ほん} // Sakura propone un pañuelo con flores dibujadas y él dice «それに します».
?{去年|きょねん}は {何|なに}を あげましたか。 // {花|はな} // ハンカチ // ケーキ // かばん // «去年も 花を あげました»: el año pasado, flores.
#E // {病院|びょういん}で // En el médico
Médico: どう しましたか。 // ¿Qué le pasa?
Paciente: {昨日|きのう}から {頭|あたま}が {痛|いた}いです。 // Me duele la cabeza desde ayer.
Médico: {熱|ねつ}は ありますか。 // ¿Tiene fiebre?
Paciente: いいえ、{熱|ねつ}は ありません。でも、{夜|よる} {寝|ね}る ことが できませんでした。 // No, fiebre no. Pero no he podido dormir por la noche.
Médico: この {薬|くすり}を {一日|いちにち}に {三回|さんかい}、ご{飯|はん}の {後|あと}で {飲|の}んで ください。 // Tómese esta medicina tres veces al día, después de comer.
?この {人|ひと}は どこが {痛|いた}いですか。 // {頭|あたま} // おなか // {足|あし} // {目|め} // «頭が 痛いです»: la cabeza.
?{薬|くすり}は いつ {飲|の}みますか。 // ご{飯|はん}の {後|あと} // ご{飯|はん}の {前|まえ} // {寝|ね}る {前|まえ} // {朝|あさ}だけ // «ご飯の 後で»: después de las comidas, tres veces al día.
#E // {駅|えき}の アナウンス // Aviso en la estación
Megafonía: まもなく {二番線|にばんせん}に {電車|でんしゃ}が まいります。 // En breves momentos llegará un tren a la vía dos.
Megafonía: この {電車|でんしゃ}は {上|うえ}{野|の}、{東京|とうきょう}、{品|しな}{川|がわ}に {止|と}まります。{新|しん}{橋|ばし}には {止|と}まりません。 // Este tren para en Ueno, Tokio y Shinagawa. No para en Shinbashi.
Megafonía: {新|しん}{橋|ばし}へ {行|い}く {方|かた}は、{次|つぎ}の {電車|でんしゃ}に {乗|の}って ください。 // Quienes vayan a Shinbashi, tomen el siguiente tren.
Megafonía: {危|あぶ}ないですから、{黄色|きいろ}い {線|せん}の {内側|うちがわ}で お{待|ま}ち ください。 // Por seguridad, esperen por detrás de la línea amarilla.
?この {電車|でんしゃ}が {止|と}まらない {駅|えき}は どこですか。 // {新|しん}{橋|ばし} // {上|うえ}{野|の} // {東京|とうきょう} // {品|しな}{川|がわ} // «新橋には 止まりません»: en Shinbashi no para.
?{新|しん}{橋|ばし}へ {行|い}く {人|ひと}は どうしますか。 // {次|つぎ}の {電車|でんしゃ}に {乗|の}ります // この {電車|でんしゃ}に {乗|の}ります // {三番|さんばん}{線|せん}へ {行|い}きます // {上|うえ}{野|の}で {降|お}ります // «次の 電車に 乗って ください»: tienen que esperar al siguiente.
@2
#L // {日本|にほん}の {電車|でんしゃ} // Los trenes en Japón
{日本|にほん}へ {来|き}た とき、{電車|でんしゃ}の {中|なか}が とても {静|しず}かなので、びっくりしました。 // Cuando llegué a Japón me sorprendió lo silenciosos que son los trenes por dentro.
{電話|でんわ}で {話|はな}している {人|ひと}は いません。{寝|ね}ている {人|ひと}や、{本|ほん}を {読|よ}んでいる {人|ひと}が {多|おお}いです。 // Nadie habla por teléfono. Muchos duermen o leen.
{私|わたし}の {国|くに}では、{知|し}らない {人|ひと}とも よく {話|はな}します。だから、{最初|さいしょ}は {少|すこ}し さびしいと {思|おも}いました。 // En mi país hablamos mucho incluso con desconocidos. Por eso al principio me pareció un poco triste.
でも、{今|いま}は この {静|しず}かな {時間|じかん}が {好|す}きに なりました。{毎朝|まいあさ}、{電車|でんしゃ}の {中|なか}で {漢字|かんじ}を {覚|おぼ}えています。 // Pero ahora me ha llegado a gustar este rato de silencio. Cada mañana memorizo kanji en el tren.
?この {人|ひと}は どうして びっくりしましたか。 // {電車|でんしゃ}の {中|なか}が {静|しず}かだったから // {電車|でんしゃ}に {人|ひと}が {多|おお}かったから // みんなが {電話|でんわ}で {話|はな}していたから // {電車|でんしゃ}が {速|はや}かったから // «電車の 中が とても 静かなので、びっくりしました».
?この {人|ひと}は {今|いま}、{静|しず}かな {電車|でんしゃ}を どう {思|おも}っていますか。 // {好|す}きだと {思|おも}っています // さびしいと {思|おも}っています // つまらないと {思|おも}っています // {怖|こわ}いと {思|おも}っています // Al principio le parecía triste, pero «今は … 好きに なりました».
#L // ごみの {出|だ}し{方|かた} // Cómo sacar la basura
{新|あたら}しく {引っ越|ひっこ}して きた {方|かた}へ。ごみは {決|き}まった {日|ひ}の {朝|あさ}、{八時|はちじ}までに {出|だ}して ください。 // A los nuevos vecinos: saquen la basura la mañana del día fijado, antes de las ocho.
{燃|も}える ごみは {火曜日|かようび}と {金曜日|きんようび}、{瓶|びん}と {缶|かん}は {水曜日|すいようび}です。 // La basura orgánica y combustible es martes y viernes; las botellas y latas, el miércoles.
{前|まえ}の {日|ひ}の {夜|よる}に {出|だ}すと、{猫|ねこ}や カラスが {袋|ふくろ}を {破|やぶ}って しまいます。 // Si se saca la noche anterior, los gatos y los cuervos rompen las bolsas.
{大|おお}きい ごみを {捨|す}てたい ときは、{市役所|しやくしょ}に {電話|でんわ}しなければ なりません。 // Para tirar trastos grandes hay que llamar al ayuntamiento.
?どうして {夜|よる}に ごみを {出|だ}しては いけませんか。 // {動物|どうぶつ}が {袋|ふくろ}を {破|やぶ}るから // {夜|よる}は {危|あぶ}ないから // {音|おと}が うるさいから // {市役所|しやくしょ}が {休|やす}みだから // Gatos y cuervos rompen las bolsas (袋を 破って しまいます).
?{古|ふる}い ベッドを {捨|す}てたい とき、はじめに {何|なに}を しますか。 // {市役所|しやくしょ}に {電話|でんわ}します // {火曜日|かようび}の {朝|あさ}に {出|だ}します // {水曜日|すいようび}に {出|だ}します // {袋|ふくろ}に {入|い}れます // Una cama es un «大きい ごみ»: hay que llamar al ayuntamiento.
#L // {祖母|そぼ}の {手紙|てがみ} // Una carta de la abuela
お{元気|げんき}ですか。こちらは もう {桜|さくら}が {咲|さ}き{始|はじ}めました。 // ¿Cómo estás? Aquí ya han empezado a florecer los cerezos.
{先週|せんしゅう}、{駅|えき}の {階段|かいだん}で {転|ころ}んで、{足|あし}を けがして しまいました。でも、{心配|しんぱい}しないで ください。 // La semana pasada me caí en las escaleras de la estación y me hice daño en el pie. Pero no te preocupes.
{隣|となり}の {田|た}{中|なか}さんが {毎日|まいにち} {買い物|かいもの}を {手伝|てつだ}って くれるので、{困|こま}っていません。 // El señor Tanaka, el vecino, me ayuda cada día con la compra, así que no me falta de nada.
{夏休|なつやす}みに {遊|あそ}びに {来|き}て くれたら、うれしいです。{好|す}きな {料理|りょうり}を たくさん {作|つく}って {待|ま}っています。 // Me alegraría que vinieras en las vacaciones de verano. Te esperaré con mucha de tu comida favorita.
?おばあさんは どうして {困|こま}っていませんか。 // {隣|となり}の {人|ひと}が {手伝|てつだ}って くれるから // けがが もう {治|なお}ったから // {駅|えき}が {近|ちか}いから // {孫|まご}が {来|き}て くれたから // El vecino le ayuda con la compra: «買い物を 手伝って くれるので».
?おばあさんが {一番|いちばん} {伝|つた}えたい ことは {何|なん}ですか。 // {夏休|なつやす}みに {会|あ}いたい // {花|はな}を {送|おく}って ほしい // {病院|びょういん}へ {来|き}て ほしい // {買い物|かいもの}を して ほしい // Termina diciendo que le haría ilusión recibir la visita en verano.
#L // {自転車|じてんしゃ}を {借|か}りる // Alquilar una bicicleta
{京都|きょうと}では、{自転車|じてんしゃ}を {借|か}りて {町|まち}を {回|まわ}る {人|ひと}が {増|ふ}えています。 // En Kioto cada vez más gente alquila una bicicleta para recorrer la ciudad.
{一日|いちにち} {千円|せんえん}ぐらいで、バスより {自由|じゆう}に いろいろな {所|ところ}へ {行|い}けます。 // Por unos mil yenes al día se puede ir a muchos sitios con más libertad que en autobús.
しかし、{店|みせ}や お{寺|てら}の {前|まえ}に {止|と}めると、{持|も}って {行|い}かれる ことが あります。 // Sin embargo, si se aparca delante de tiendas o templos, a veces se la llevan.
{必|かなら}ず {駐|ちゅう}{輪|りん}{場|じょう}に {止|と}めて ください。それから、{歩道|ほどう}では ゆっくり {走|はし}りましょう。 // Aparque siempre en un aparcamiento de bicicletas. Y en la acera circule despacio.
?{自転車|じてんしゃ}の いい {点|てん}は {何|なん}ですか。 // {自由|じゆう}に {移動|いどう}できる こと // どこにでも {止|と}められる こと // お{金|かね}が いらない こと // {歩道|ほどう}で {速|はや}く {走|はし}れる こと // «バスより 自由に いろいろな 所へ 行けます»: la ventaja es la libertad.
?{自転車|じてんしゃ}は どこに {止|と}めなければ なりませんか。 // {駐|ちゅう}{輪|りん}{場|じょう} // お{寺|てら}の {前|まえ} // {店|みせ}の {前|まえ} // バス{停|てい} // «必ず 駐輪場に 止めて ください».
#L // アルバイトの {募集|ぼしゅう} // Se busca personal
{浅草|あさくさ}の お{菓子|かし}{屋|や}で {一緒|いっしょ}に {働|はたら}きませんか。 // ¿Quieres trabajar con nosotros en una tienda de dulces de Asakusa?
{土曜日|どようび}と {日曜日|にちようび}に {働|はたら}ける {人|ひと}を {探|さが}しています。{時間|じかん}は {十時|じゅうじ}から {五時|ごじ}までです。 // Buscamos a alguien que pueda trabajar sábados y domingos, de diez a cinco.
{経験|けいけん}は なくても {大丈夫|だいじょうぶ}です。{外国|がいこく}の お{客|きゃく}さんが {多|おお}いので、{英語|えいご}が {話|はな}せる {人|ひと}は {歓迎|かんげい}します。 // No hace falta experiencia. Como hay muchos clientes extranjeros, agradecemos que se hable inglés.
{興味|きょうみ}が ある {人|ひと}は、{写真|しゃしん}を {持|も}って {店|みせ}に {来|き}て ください。{電話|でんわ}では {受け付|うけつ}けて いません。 // Los interesados, venid a la tienda con una foto. No atendemos por teléfono.
?この {店|みせ}で {働|はたら}く ために {必要|ひつよう}な ことは {何|なん}ですか。 // {週末|しゅうまつ}に {働|はたら}ける こと // お{菓子|かし}を {作|つく}った {経験|けいけん} // {毎日|まいにち} {働|はたら}ける こと // {日本人|にほんじん}である こと // Buscan a quien pueda trabajar sábado y domingo; la experiencia no hace falta.
?{働|はたら}きたい {人|ひと}は どうしますか。 // {写真|しゃしん}を {持|も}って {店|みせ}へ {行|い}く // {店|みせ}に {電話|でんわ}を する // {英語|えいご}で {手紙|てがみ}を {書|か}く // お{菓子|かし}を {作|つく}って {送|おく}る // Hay que ir en persona con una foto; no atienden por teléfono.
#L // {温泉|おんせん}の {入|い}り{方|がた} // Cómo entrar en un onsen
{温泉|おんせん}に {入|はい}る {前|まえ}に、まず {体|からだ}を きれいに {洗|あら}います。 // Antes de entrar en el onsen, primero hay que lavarse bien.
タオルを お{湯|ゆ}の {中|なか}に {入|い}れては いけません。{頭|あたま}の {上|うえ}に {載|の}せる {人|ひと}が {多|おお}いです。 // No se debe meter la toalla en el agua. Mucha gente se la pone sobre la cabeza.
お{酒|さけ}を {飲|の}んだ {後|あと}は {危|あぶ}ないので、{入|はい}らない ほうが いいです。 // Después de beber alcohol es peligroso, así que es mejor no entrar.
{長|なが}く {入|はい}りすぎると、{気分|きぶん}が {悪|わる}く なる ことも あります。{出|で}たら、{水|みず}を {飲|の}みましょう。 // Si se está demasiado tiempo, puede uno marearse. Al salir, conviene beber agua.
?{温泉|おんせん}に {入|はい}る {前|まえ}に {何|なに}を しなければ なりませんか。 // {体|からだ}を {洗|あら}う // {水|みず}を {飲|の}む // お{酒|さけ}を {飲|の}む // タオルを お{湯|ゆ}に {入|い}れる // «入る 前に、まず 体を きれいに 洗います».
?{文|ぶん}と {合|あ}っている ものは どれですか。 // お{酒|さけ}の {後|あと}は {入|はい}らない ほうが いい // {長|なが}く {入|はい}るほど {体|からだ}に いい // タオルは お{湯|ゆ}の {中|なか}に {入|い}れる // {出|で}た {後|あと}は {水|みず}を {飲|の}んでは いけない // Tras beber alcohol es peligroso. Lo demás contradice el texto.
#L // {忘れ物|わすれもの} // Un objeto olvidado
{昨日|きのう}、バスの {中|なか}に かさを {忘|わす}れました。{友|とも}だちに もらった {大切|たいせつ}な かさです。 // Ayer me olvidé el paraguas en el autobús. Es un paraguas importante, regalo de un amigo.
すぐに バスの {会社|かいしゃ}に {電話|でんわ}しましたが、「まだ {届|とど}いて いません」と {言|い}われました。 // Llamé enseguida a la empresa de autobuses, pero me dijeron que aún no había llegado.
あきらめて いたら、{今朝|けさ} {電話|でんわ}が ありました。{小学生|しょうがくせい}が {運転手|うんてんしゅ}さんに {渡|わた}して くれた そうです。 // Cuando ya lo daba por perdido, esta mañana me han llamado. Dicen que un niño se lo entregó al conductor.
{名前|なまえ}も わからない その {子|こ}に、「ありがとう」と {言|い}いたいです。 // Me gustaría darle las gracias a ese niño, del que ni siquiera sé el nombre.
?かさを {見|み}つけたのは だれですか。 // {小学生|しょうがくせい} // {運転手|うんてんしゅ} // {友|とも}だち // {会社|かいしゃ}の {人|ひと} // «小学生が 運転手さんに 渡して くれた»: lo encontró un niño y se lo dio al conductor.
?この {人|ひと}は {今|いま}、どんな {気持|きも}ちですか。 // うれしくて、お{礼|れい}を {言|い}いたい // {怒|おこ}っている // まだ {心配|しんぱい}している // かさを {買|か}いたい // Quiere decirle «ありがとう» al niño: お礼 es agradecimiento.
#L // {富士山|ふじさん}に {登|のぼ}る // Subir al monte Fuji
{富士山|ふじさん}に {登|のぼ}れるのは、{普通|ふつう} {七|しち}{月|がつ}から {九月|くがつ}の {初|はじ}めまでです。 // Normalmente se puede subir al monte Fuji de julio a principios de septiembre.
{夏|なつ}でも {山|やま}の {上|うえ}は とても {寒|さむ}いので、{冬|ふゆ}の {上着|うわぎ}を {持|も}って {行|い}った ほうが いいです。 // Incluso en verano arriba hace mucho frío, así que conviene llevar un abrigo de invierno.
{夜|よる}に {登|のぼ}り{始|はじ}めて、{上|うえ}で {朝日|あさひ}を {見|み}る {人|ひと}も いますが、{途中|とちゅう}の {山小屋|やまごや}で {休|やす}まないと {危険|きけん}です。 // Hay quien empieza a subir de noche para ver amanecer arriba, pero es peligroso si no se descansa en un refugio.
{疲|つか}れたら、{無理|むり}を しないで {下|お}りる ことも {大切|たいせつ}です。 // Si te cansas, también es importante no forzar y bajar.
?{夏|なつ}に {登|のぼ}る {人|ひと}は {何|なに}を {持|も}って {行|い}った ほうが いいですか。 // {暖|あたた}かい {服|ふく} // {軽|かる}い {傘|かさ} // {泳|およ}ぐ {服|ふく} // {大|おお}きい {地図|ちず} // Arriba hace frío incluso en verano: hace falta un abrigo.
?この {文|ぶん}で {一番|いちばん} {言|い}いたい ことは {何|なん}ですか。 // {準備|じゅんび}を して、{無理|むり}を しない こと // {冬|ふゆ}に {登|のぼ}る ほうが いい こと // {夜|よる}は {絶対|ぜったい}に {登|のぼ}れない こと // {朝日|あさひ}を {見|み}なければ ならない こと // El texto aconseja prepararse bien, descansar y no forzar.
#E // {道|みち}に {迷|まよ}った // Me he perdido
Turista: すみません。{美術館|びじゅつかん}へ {行|い}きたいんですが、{道|みち}に {迷|まよ}って しまいました。 // Perdone. Quiero ir al museo, pero me he perdido.
Oficinista: {美術館|びじゅつかん}なら、{反対|はんたい}ですよ。この {道|みち}を {戻|もど}って、{信号|しんごう}を {左|ひだり}に {曲|ま}がって ください。 // ¿El museo? Es en dirección contraria. Vuelva por esta calle y gire a la izquierda en el semáforo.
Turista: {歩|ある}いて どのくらい かかりますか。 // ¿Cuánto se tarda a pie?
Oficinista: {二|に}{十分|じゅっぷん}ぐらいですね。でも、{今日|きょう}は {休|やす}みだと {思|おも}いますよ。 // Unos veinte minutos. Pero creo que hoy está cerrado.
Turista: えっ、そうなんですか。じゃあ、{明日|あした}に します。 // ¿Ah, sí? Entonces lo dejo para mañana.
?{女|おんな}の {人|ひと}は これから どうしますか。 // {今日|きょう}は {美術館|びじゅつかん}へ {行|い}かない // {信号|しんごう}を {左|ひだり}に {曲|ま}がる // {二|に}{十分|じゅっぷん} {歩|ある}く // バスに {乗|の}る // Al saber que está cerrado dice «明日に します»: hoy ya no va.
?{美術館|びじゅつかん}は どこに ありますか。 // {来|き}た {道|みち}を {戻|もど}った ほう // この {道|みち}を まっすぐ {行|い}った ほう // {駅|えき}の {隣|となり} // {信号|しんごう}の {右|みぎ} // Está en dirección contraria (反対): hay que volver atrás.
#E // レストランの {予約|よやく} // Reservar en un restaurante
Camarera: はい、レストラン「さくら」です。 // Restaurante Sakura, dígame.
Oficinista: {金曜日|きんようび}の {夜|よる}、{七時|しちじ}に {四人|よにん}で {予約|よやく}したいんですが。 // Quería reservar para cuatro el viernes a las siete de la tarde.
Camarera: {申し訳|もうしわけ}ありません。{七時|しちじ}は いっぱいです。{八時|はちじ}なら {空|あ}いています。 // Lo siento mucho. A las siete está completo. A las ocho sí hay sitio.
Oficinista: そうですか。じゃあ、{八時|はちじ}で お{願|ねが}いします。あ、{一人|ひとり} {増|ふ}えるかも しれません。 // Vaya. Entonces a las ocho, por favor. Ah, quizá venga una persona más.
Camarera: わかりました。では、{五人|ごにん}の {席|せき}を {用意|ようい}して おきます。 // Entendido. Entonces dejaremos preparada una mesa para cinco.
?{何時|なんじ}に {予約|よやく}しましたか。 // {八時|はちじ} // {七時|しちじ} // {六時|ろくじ} // {九時|くじ} // A las siete estaba lleno; reservan a las ocho.
?{店|みせ}は {何|なん}{人|にん}の {席|せき}を {用意|ようい}しますか。 // {五人|ごにん} // {四人|よにん} // {三人|さんにん} // {八|はち}{人|にん} // Son cuatro, pero quizá venga alguien más: «五人の 席を 用意して おきます».
#E // テストの {前|まえ} // Antes del examen
Yumi: {明日|あした}の テスト、もう {勉強|べんきょう}した？ // ¿Ya has estudiado para el examen de mañana?
Ken: {漢字|かんじ}は {覚|おぼ}えたけど、{文法|ぶんぽう}が {全然|ぜんぜん} わからないんだ。 // Los kanji me los sé, pero de gramática no entiendo nada.
Yumi: じゃあ、{放|ほう}{課|か}{後|ご}、{図書館|としょかん}で {教|おし}えて あげようか。 // ¿Quieres que te la explique en la biblioteca después de clase?
Ken: {本当|ほんとう}？{助|たす}かるよ。でも、{図書館|としょかん}は {話|はな}せないから、{教室|きょうしつ}の ほうが いいんじゃない？ // ¿De verdad? Me salvas. Pero en la biblioteca no se puede hablar, ¿no sería mejor el aula?
Yumi: そうだね。じゃあ、{四|よ}{時|じ}に {教室|きょうしつ}で。 // Es verdad. Pues a las cuatro en el aula.
?{二人|ふたり}は どこで {勉強|べんきょう}しますか。 // {教室|きょうしつ} // {図書館|としょかん} // {喫茶店|きっさてん} // ケンの {家|いえ} // En la biblioteca no se puede hablar, así que eligen el aula (教室).
?ケンは {何|なに}が わかりませんか。 // {文法|ぶんぽう} // {漢字|かんじ} // {英語|えいご} // {場所|ばしょ} // «文法が 全然 わからないんだ». Los kanji ya se los sabe.
#E // {電話|でんわ}の {伝言|でんごん} // Un recado por teléfono
Compañera de oficina: はい、{山田|やまだ}{商|しょう}{事|じ}です。 // Yamada Shōji, dígame.
Viajero: {木|き}{村|むら}と {申|もう}しますが、{田|た}{中|なか}さんは いらっしゃいますか。 // Me llamo Kimura. ¿Está el señor Tanaka?
Compañera de oficina: {田|た}{中|なか}は {今|いま}、{出|で}かけて おります。{三時|さんじ}ごろ {戻|もど}る {予定|よてい}です。 // Tanaka ha salido. Tiene previsto volver sobre las tres.
Viajero: では、{明日|あした}の {会議|かいぎ}が {十時|じゅうじ}から {十一時|じゅういちじ}に {変|か}わったと {伝|つた}えて いただけますか。 // Entonces, ¿podría decirle que la reunión de mañana ha cambiado de las diez a las once?
Compañera de oficina: {十一時|じゅういちじ}ですね。わかりました。{伝|つた}えて おきます。 // A las once, ¿verdad? Entendido. Se lo diré.
?{明日|あした}の {会議|かいぎ}は {何時|なんじ}からですか。 // {十一時|じゅういちじ} // {十時|じゅうじ} // {三時|さんじ} // {九時|くじ} // Ha cambiado «十時から 十一時に»: ahora es a las once.
?{田|た}{中|なか}さんは {今|いま}、どこに いますか。 // {会社|かいしゃ}の {外|そと} // {会議|かいぎ}{室|しつ} // {家|いえ} // {木|き}{村|むら}さんの {前|まえ} // «出かけて おります»: ha salido y volverá sobre las tres.
#E // {服|ふく}の {店|みせ}で // En la tienda de ropa
Clienta: この シャツ、すてきですね。{着|き}て みても いいですか。 // Esta camisa es preciosa. ¿Puedo probármela?
Vendedora de moda: はい、どうぞ。いかがですか。 // Claro, adelante. ¿Qué tal?
Clienta: {色|いろ}は いいんですが、{少|すこ}し {大|おお}きいです。もっと {小|ちい}さい サイズは ありますか。 // El color está bien, pero me queda un poco grande. ¿Hay una talla más pequeña?
Vendedora de moda: {小|ちい}さい サイズは {白|しろ}しか {残|のこ}って いないんです。 // De la talla pequeña solo queda en blanco.
Clienta: {白|しろ}は すぐ {汚|よご}れるから……。{今日|きょう}は やめて おきます。 // El blanco se ensucia enseguida... Hoy lo voy a dejar.
?{女|おんな}の {人|ひと}は どうしましたか。 // {何|なに}も {買|か}わなかった // {白|しろ}い シャツを {買|か}った // {大|おお}きい シャツを {買|か}った // {別|べつ}の {店|みせ}で {買|か}った // «今日は やめて おきます»: al final no compra nada.
?はじめの シャツは {何|なに}が よくなかったですか。 // {大|おお}きさ // {色|いろ} // {値段|ねだん} // {形|かたち} // El color le gustaba, pero le quedaba grande: el problema es la talla (大きさ).
#E // {飛行機|ひこうき}の {中|なか}で // En el avión
Auxiliar de vuelo: お{客|きゃく}{様|さま}に お{知|し}らせします。{那|な}{覇|は}の {天気|てんき}が {悪|わる}いため、{到着|とうちゃく}が {三|さん}{十分|じゅっぷん}ほど {遅|おく}れる {予定|よてい}です。 // Informamos a los pasajeros: debido al mal tiempo en Naha, la llegada se retrasará unos treinta minutos.
Auxiliar de vuelo: これから {少|すこ}し {揺|ゆ}れますので、{席|せき}に {座|すわ}って、シートベルトを {締|し}めて ください。 // A partir de ahora habrá algo de turbulencias: siéntense y abróchense el cinturón.
Auxiliar de vuelo: {飲み物|のみもの}の サービスは、{揺|ゆ}れが {終|お}わってから {始|はじ}めます。 // El servicio de bebidas comenzará cuando acaben las turbulencias.
Auxiliar de vuelo: お{手洗|てあら}いも、しばらく {使|つか}えません。ご{協力|きょうりょく} お{願|ねが}いいたします。 // Los aseos tampoco se podrán usar durante un rato. Gracias por su colaboración.
?どうして {遅|おく}れますか。 // {天気|てんき}が {悪|わる}いから // {飛行機|ひこうき}が {壊|こわ}れたから // お{客|きゃく}{様|さま}が {遅|おく}れたから // {飲み物|のみもの}が ないから // «那覇の 天気が 悪いため»: por el mal tiempo.
?お{客|きゃく}{様|さま}は {今|いま}、{何|なに}を しなければ なりませんか。 // {席|せき}に {座|すわ}る // {飲み物|のみもの}を {頼|たの}む // お{手洗|てあら}いに {行|い}く // {荷物|にもつ}を {下|お}ろす // Hay que sentarse y abrocharse el cinturón.
#E // ペットの {猫|ねこ} // El gato
Aya: {見|み}て、うちの {猫|ねこ}。{先月|せんげつ} {生|う}まれたばかりなんだ。 // Mira, mi gato. Nació el mes pasado.
Nana: かわいい！{名前|なまえ}は {何|なに}？ // ¡Qué mono! ¿Cómo se llama?
Aya: 「ゆき」。{黒|くろ}い {猫|ねこ}だけど、{雪|ゆき}の {日|ひ}に {生|う}まれたから。 // «Yuki». Es negro, pero nació un día de nieve.
Nana: いいなあ。{私|わたし}も {飼|か}いたいけど、うちの アパートは {動物|どうぶつ}が だめなの。 // Qué envidia. Yo también querría uno, pero en mi apartamento no admiten animales.
Aya: じゃあ、いつでも {遊|あそ}びに {来|き}てよ。 // Pues ven a jugar con él cuando quieras.
?どうして {猫|ねこ}の {名前|なまえ}は「ゆき」ですか。 // {雪|ゆき}の {日|ひ}に {生|う}まれたから // {体|からだ}が {白|しろ}いから // {雪|ゆき}が {好|す}きだから // {友|とも}だちが つけたから // El gato es negro; se llama Yuki porque nació un día de nieve.
?ナナさんは どうして {猫|ねこ}を {飼|か}いませんか。 // アパートで {飼|か}えないから // {猫|ねこ}が {嫌|きら}いだから // お{金|かね}が ないから // {忙|いそが}しいから // «うちの アパートは 動物が だめなの»: no admiten animales.
#E // {引っ越|ひっこ}しの {手伝|てつだ}い // Ayudar en la mudanza
Ryō: {来週|らいしゅう}の {日曜日|にちようび}、{引っ越|ひっこ}しを するんだけど、{手伝|てつだ}って くれない？ // El domingo que viene me mudo, ¿me ayudas?
Haru: いいよ。{何時|なんじ}に {行|い}けば いい？ // Vale. ¿A qué hora voy?
Ryō: トラックが {九時|くじ}に {来|く}るから、{八時|はちじ}{半|はん}ごろ {来|き}て くれると {助|たす}かる。 // El camión llega a las nueve, así que me vendría bien que vinieras sobre las ocho y media.
Haru: わかった。{箱|はこ}は {足|た}りている？ // De acuerdo. ¿Tienes cajas suficientes?
Ryō: {箱|はこ}は あるけど、テープが ないんだ。{買|か}って {来|き}て もらえる？ // Cajas sí, pero no tengo cinta. ¿Puedes comprarla y traerla?
?ハルは {何|なに}を {持|も}って {行|い}きますか。 // テープ // {箱|はこ} // トラック // お{弁当|べんとう} // Hay cajas de sobra; lo que falta es la cinta (テープ).
?トラックは {何時|なんじ}に {来|き}ますか。 // {九時|くじ} // {八時|はちじ}{半|はん} // {八時|はちじ} // {十時|じゅうじ} // «トラックが 九時に 来るから». A las 8:30 tiene que llegar Haru.
@3
#L // {朝|あさ}{市|いち}の{楽|たの}しみ // El placer del mercado matinal
{飛騨|ひだ}{高|たか}{山|やま}では、{毎朝|まいあさ}、{川|かわ}のそばに{市|いち}が{立|た}つ。{農家|のうか}の{人|ひと}が、とれたばかりの{野菜|やさい}や{手作|てづく}りの{漬物|つけもの}を{並|なら}べて{売|う}っている。 // En Hida-Takayama, cada mañana se monta un mercado junto al río. Los agricultores venden verduras recién cogidas y encurtidos caseros.
スーパーのほうが{種類|しゅるい}は{多|おお}いし、{値段|ねだん}もそれほど{変|か}わらない。それでも、{地元|じもと}の{人|ひと}は{市|いち}に{通|かよ}い{続|つづ}けている。 // En el supermercado hay más variedad y el precio tampoco cambia tanto. Aun así, la gente del lugar sigue yendo al mercado.
{理由|りゆう}を{聞|き}いてみると、「おばあちゃんたちと{話|はな}すのが{楽|たの}しみだから」という{答|こた}えが{返|かえ}ってきた。 // Al preguntar el motivo, me respondieron: «Porque me hace ilusión charlar con las abuelas».
{料理|りょうり}の{仕方|しかた}を{教|おそ}わったり、{孫|まご}の{話|はなし}を{聞|き}いたりする。{市|いち}は、{買い物|かいもの}だけの{場所|ばしょ}ではないようだ。 // Aprenden recetas o escuchan historias de los nietos. Parece que el mercado no es solo un sitio para comprar.
?{地元|じもと}の{人|ひと}が{市|いち}に{通|かよ}う{理由|りゆう}は{何|なに}か。 // {店|みせ}の{人|ひと}との{会話|かいわ}が{楽|たの}しいから // {値段|ねだん}がとても{安|やす}いから // {種類|しゅるい}がスーパーより{多|おお}いから // {孫|まご}に{会|あ}えるから // «おばあちゃんたちと話すのが楽しみだから»: van por la conversación, no por precio ni variedad.
?この{文章|ぶんしょう}で{一番|いちばん}{言|い}いたいことは{何|なに}か。 // {市|いち}は{人|ひと}と{人|ひと}がつながる{場所|ばしょ}でもある // スーパーはなくなったほうがいい // {市|いち}の{野菜|やさい}は{体|からだ}にいい // {料理|りょうり}は{習|なら}わなければならない // La última frase lo resume: el mercado no es solo un lugar para comprar.
#L // {予約|よやく}{変更|へんこう}のお{願|ねが}い // Petición de cambio de reserva
ホテルみどり　ご{担当|たんとう}{者|しゃ}{様|さま}。{来月|らいげつ}{五日|いつか}から{二|に}{泊|はく}で{予約|よやく}している{山|やま}{本|もと}と{申|もう}します。 // Hotel Midori, a la persona responsable: me llamo Yamamoto y tengo una reserva de dos noches a partir del día cinco del mes que viene.
{仕事|しごと}の{都合|つごう}で、{到着|とうちゃく}が{一日|いちにち}{遅|おく}れることになりました。{六日|むいか}からの{一|いっ}{泊|ぱく}に{変更|へんこう}していただけないでしょうか。 // Por motivos de trabajo llegaré un día más tarde. ¿Podrían cambiarla a una sola noche, a partir del día seis?
もし{変更|へんこう}に{料金|りょうきん}がかかる{場合|ばあい}は、その{金額|きんがく}も{教|おし}えてください。 // Si el cambio tiene algún coste, díganme también el importe.
なお、{夕食|ゆうしょく}は{必要|ひつよう}ありませんが、{朝食|ちょうしょく}は{予約|よやく}したとおりお{願|ねが}いいたします。 // Por otra parte, no necesito cena, pero mantengan el desayuno tal como estaba reservado.
?{山|やま}{本|もと}さんはどうしてほしいと{言|い}っているか。 // {六日|むいか}から{一|いっ}{泊|ぱく}にしてほしい // {五日|いつか}から{一|いっ}{泊|ぱく}にしてほしい // {六日|むいか}から{二|に}{泊|はく}にしてほしい // {予約|よやく}を{取り消|とりけ}してほしい // «六日からの一泊に変更して»: una noche desde el día seis.
?{食事|しょくじ}について{正|ただ}しいものはどれか。 // {朝食|ちょうしょく}だけ{食|た}べる // {夕食|ゆうしょく}だけ{食|た}べる // どちらも{食|た}べる // どちらも{食|た}べない // La cena no hace falta; el desayuno, como estaba reservado.
#L // スマホを{置|お}いて{歩|ある}く // Pasear sin el móvil
{先月|せんげつ}から、{週|しゅう}に{一度|いちど}、スマートフォンを{家|いえ}に{置|お}いて{散歩|さんぽ}することにしている。 // Desde el mes pasado me he propuesto salir a pasear una vez por semana dejando el móvil en casa.
{初|はじ}めは{不安|ふあん}だった。{道|みち}に{迷|まよ}ったらどうしよう、{大事|だいじ}な{連絡|れんらく}が{来|き}たらどうしよう、と{考|かんが}えてばかりいた。 // Al principio me daba inquietud. No hacía más que pensar: ¿y si me pierdo?, ¿y si me llega un mensaje importante?
ところが、{三回|さんかい}{目|め}になると、{今|いま}まで{気|き}がつかなかったものが{目|め}に{入|はい}るようになった。 // Pero a la tercera vez empecé a ver cosas en las que nunca me había fijado.
{古|ふる}い{看板|かんばん}、{庭|にわ}の{花|はな}、{豆腐|とうふ}{屋|や}のにおい。{毎日|まいにち}{通|かよ}っている{道|みち}なのに、{知|し}らない{町|まち}を{歩|ある}いているようだった。 // Letreros viejos, flores de los jardines, el olor de la tienda de tofu. Era la calle de todos los días y, sin embargo, parecía que paseaba por una ciudad desconocida.
?{初|はじ}めのころ、この{人|ひと}はどんな{気持|きも}ちだったか。 // いろいろなことが{心配|しんぱい}だった // とても{楽|たの}しかった // {道|みち}に{迷|まよ}って{困|こま}った // {退屈|たいくつ}でしかたがなかった // «初めは不安だった»: le preocupaba perderse o perder un mensaje, aunque no llegó a ocurrir.
?「{知|し}らない{町|まち}を{歩|ある}いているようだった」のはなぜか。 // {普段|ふだん}{見|み}ていないものに{気|き}がついたから // {初|はじ}めての{道|みち}を{歩|ある}いたから // {町|まち}が{急|きゅう}に{変|か}わったから // {地図|ちず}を{持|も}っていなかったから // Es la calle de siempre (毎日通っている道), pero ahora se fijaba en cosas nuevas.
#L // お{辞儀|じぎ}の{角度|かくど} // El ángulo de la reverencia
{日本|にほん}の{会社|かいしゃ}では、{新|あたら}しく{入|はい}った{社員|しゃいん}に、お{辞儀|じぎ}の{仕方|しかた}を{教|おし}えることが{多|おお}い。 // En muchas empresas japonesas se enseña a los empleados nuevos cómo hacer la reverencia.
{廊下|ろうか}で{人|ひと}とすれ{違|ちが}うときは{軽|かる}く、お{客|きゃく}{様|さま}を{迎|むか}えるときはもう{少|すこ}し{深|ふか}く、{謝|あやま}るときは{一番|いちばん}{深|ふか}く{頭|あたま}を{下|さ}げる。 // Al cruzarse con alguien en el pasillo, leve; al recibir a un cliente, algo más profunda; y al disculparse, la más profunda.
しかし、{角度|かくど}さえ{正|ただ}しければいいというわけではない。 // Sin embargo, no basta con que el ángulo sea correcto.
{相手|あいて}の{顔|かお}を{見|み}ずに{急|いそ}いで{頭|あたま}を{下|さ}げても、{気持|きも}ちは{伝|つた}わらない。{大切|たいせつ}なのは{形|かたち}より{心|こころ}だと、ある{先輩|せんぱい}は{話|はな}していた。 // Si se inclina la cabeza deprisa y sin mirar al otro, el sentimiento no llega. Un compañero veterano decía que importa más el corazón que la forma.
?{一番|いちばん}{深|ふか}くお{辞儀|じぎ}をするのはどんなときか。 // {謝|あやま}るとき // お{客|きゃく}{様|さま}を{迎|むか}えるとき // {廊下|ろうか}で{会|あ}ったとき // {会社|かいしゃ}に{入|はい}ったとき // «謝るときは一番深く頭を下げる».
?{先輩|せんぱい}が{言|い}いたいことは{何|なに}か。 // {気持|きも}ちを{込|こ}めることが{大事|だいじ}だ // {角度|かくど}を{正確|せいかく}に{覚|おぼ}えるべきだ // お{辞儀|じぎ}はもう{必要|ひつよう}ない // {早|はや}くお{辞儀|じぎ}をしたほうがいい // «大切なのは形より心»: lo importante es la intención, no la forma.
#L // {空|あ}き{家|や}をカフェに // De casa vacía a cafetería
{私|わたし}の{町|まち}では{若|わか}い{人|ひと}が{減|へ}り、だれも{住|す}んでいない{家|いえ}が{増|ふ}えている。 // En mi pueblo hay cada vez menos jóvenes y más casas en las que no vive nadie.
{三年|さんねん}{前|まえ}、{東京|とうきょう}から{来|き}た{夫婦|ふうふ}が、その{一|ひと}つを{直|なお}して{小|ちい}さなカフェを{始|はじ}めた。 // Hace tres años, un matrimonio llegado de Tokio arregló una de ellas y abrió una pequeña cafetería.
{最初|さいしょ}は「こんな{所|ところ}に{客|きゃく}が{来|く}るはずがない」と{言|い}われたそうだ。だが、{古|ふる}い{家|いえ}の{雰囲気|ふんいき}が{人気|にんき}になり、{今|いま}では{遠|とお}くからも{人|ひと}が{訪|おとず}れる。 // Cuentan que al principio les decían: «Aquí es imposible que vengan clientes». Pero el ambiente de la casa antigua gustó y ahora viene gente hasta de lejos.
{去年|きょねん}は、{隣|となり}の{空|あ}き{家|や}にパン{屋|や}もできた。{町|まち}は{少|すこ}しずつにぎやかさを{取り戻|とりもど}している。 // El año pasado abrió además una panadería en la casa vacía de al lado. El pueblo va recuperando poco a poco la animación.
?カフェを{始|はじ}めるとき、{町|まち}の{人|ひと}はどう{思|おも}っていたか。 // {客|きゃく}は{来|こ}ないだろう // きっと{人気|にんき}が{出|で}るだろう // パン{屋|や}のほうがいい // {家|いえ}を{壊|こわ}すべきだ // «こんな所に客が来るはずがない»: creían que no iría nadie.
?カフェが{人気|にんき}になった{理由|りゆう}は{何|なに}か。 // {古|ふる}い{家|いえ}の{雰囲気|ふんいき}がよかったから // {東京|とうきょう}から{近|ちか}かったから // パンがおいしかったから // {値段|ねだん}が{安|やす}かったから // «古い家の雰囲気が人気になり»: gustó el ambiente de la casa antigua.
#L // {睡眠|すいみん}と{記憶|きおく} // El sueño y la memoria
{試験|しけん}の{前|まえ}の{日|ひ}、{寝|ね}ないで{勉強|べんきょう}する{学生|がくせい}は{少|すく}なくない。しかし、これはあまりいい{方法|ほうほう}ではないようだ。 // No son pocos los estudiantes que la víspera de un examen estudian sin dormir. Pero parece que no es muy buen método.
{人|ひと}は{寝|ね}ている{間|あいだ}に、{昼間|ひるま}{覚|おぼ}えたことを{頭|あたま}の{中|なか}で{整理|せいり}していると{言|い}われている。 // Se dice que, mientras dormimos, ordenamos en la cabeza lo que hemos aprendido durante el día.
つまり、{寝|ね}る{時間|じかん}を{減|へ}らすと、せっかく{覚|おぼ}えたことが{残|のこ}りにくくなるのだ。 // Es decir, si se reduce el tiempo de sueño, lo que tanto ha costado memorizar se queda peor.
{一度|いちど}にたくさん{覚|おぼ}えるより、{毎日|まいにち}{少|すこ}しずつ{勉強|べんきょう}して、よく{寝|ね}るほうが{効果|こうか}がある。 // Es más eficaz estudiar un poco cada día y dormir bien que memorizar mucho de una vez.
?{寝|ね}ないで{勉強|べんきょう}するのがよくないのはなぜか。 // {覚|おぼ}えたことが{残|のこ}りにくいから // {試験|しけん}に{遅|おく}れるから // {病気|びょうき}になるから // {昼間|ひるま}に{寝|ね}てしまうから // «寝る時間を減らすと、せっかく覚えたことが残りにくくなる».
?この{文章|ぶんしょう}がすすめている{勉強|べんきょう}の{仕方|しかた}はどれか。 // {毎日|まいにち}{少|すこ}しずつ{勉強|べんきょう}して、よく{寝|ね}る // {試験|しけん}の{前|まえ}の{日|ひ}にまとめて{覚|おぼ}える // {寝|ね}る{前|まえ}だけ{勉強|べんきょう}する // {昼間|ひるま}は{勉強|べんきょう}しない // La última frase da la recomendación: un poco cada día y dormir bien.
#L // {落|お}とし{物|もの}の{多|おお}い{駅|えき} // La estación de los objetos perdidos
{東京|とうきょう}の{大|おお}きな{駅|えき}には、{毎日|まいにち}たくさんの{落|お}とし{物|もの}が{届|とど}く。{多|おお}いのは{傘|かさ}、{財布|さいふ}、そして{鍵|かぎ}だという。 // A las grandes estaciones de Tokio llegan cada día muchos objetos perdidos. Dicen que los más frecuentes son paraguas, carteras y llaves.
{財布|さいふ}の{多|おお}くは{持ち主|もちぬし}に{返|かえ}るが、{傘|かさ}はほとんど{取|と}りに{来|こ}ない。 // La mayoría de las carteras vuelve a su dueño, pero casi nadie va a recoger los paraguas.
{安|やす}く{買|か}えるので、{探|さが}すより{新|あたら}しいのを{買|か}ったほうが{早|はや}いと{考|かんが}える{人|ひと}が{多|おお}いのだろう。 // Como se compran baratos, muchos deben de pensar que es más rápido comprar otro que buscarlo.
{便利|べんり}な{世の中|よのなか}になったが、{物|もの}を{大切|たいせつ}にする{気持|きも}ちまで{忘|わす}れてしまったとしたら、{少|すこ}し{残念|ざんねん}だ。 // El mundo se ha vuelto cómodo, pero si con ello hemos olvidado hasta el cariño por las cosas, es un poco triste.
?{傘|かさ}を{取|と}りに{来|く}る{人|ひと}が{少|すく}ないのはなぜだと{言|い}っているか。 // {新|あたら}しいのを{買|か}うほうが{簡単|かんたん}だから // {駅|えき}が{遠|とお}いから // {傘|かさ}が{壊|こわ}れているから // {届|とど}いたことを{知|し}らないから // «探すより新しいのを買ったほうが早い».
?この{文章|ぶんしょう}を{書|か}いた{人|ひと}は{何|なに}を{残念|ざんねん}だと{思|おも}っているか。 // {物|もの}を{大事|だいじ}にしなくなったこと // {財布|さいふ}が{返|かえ}らないこと // {傘|かさ}の{値段|ねだん}が{高|たか}いこと // {駅|えき}が{不便|ふべん}なこと // Lamenta que se haya olvidado «物を大切にする気持ち».
#L // {雪|ゆき}の{家|いえ} // Las casas de la nieve
{白川郷|しらかわごう}の{家|いえ}は、{屋根|やね}がとても{急|きゅう}な{形|かたち}をしている。{冬|ふゆ}に{二|に}メートル{近|ちか}い{雪|ゆき}が{積|つ}もることもあるからだ。 // Las casas de Shirakawa-gō tienen los tejados muy inclinados. Es porque en invierno puede acumularse casi dos metros de nieve.
{屋根|やね}が{急|きゅう}なら、{雪|ゆき}が{自然|しぜん}に{落|お}ちやすく、{重|おも}さで{家|いえ}が{壊|こわ}れる{心配|しんぱい}も{少|すく}ない。 // Si el tejado es empinado, la nieve cae sola con más facilidad y hay menos riesgo de que el peso hunda la casa.
{屋根|やね}は{草|くさ}でできていて、{三十年|さんじゅうねん}ほどで{新|あたら}しくしなければならない。 // Los tejados son de hierba seca y hay que renovarlos cada unos treinta años.
この{仕事|しごと}は{一|いっ}{軒|けん}の{家族|かぞく}だけではできないので、{昔|むかし}から{村中|むらじゅう}の{人|ひと}が{集|あつ}まって{手伝|てつだ}ってきた。 // Como una sola familia no puede hacer ese trabajo, desde siempre se ha reunido todo el pueblo para ayudar.
?{屋根|やね}が{急|きゅう}なのはなぜか。 // {雪|ゆき}が{落|お}ちやすいように // {草|くさ}が{乾|かわ}きやすいように // {家|いえ}が{大|おお}きく{見|み}えるように // {早|はや}く{作|つく}れるように // Con el tejado inclinado, la nieve cae y el peso no daña la casa.
?{屋根|やね}を{新|あたら}しくする{仕事|しごと}について{正|ただ}しいものはどれか。 // {村|むら}の{人|ひと}が{協力|きょうりょく}して{行|おこな}う // {家族|かぞく}だけで{行|おこな}う // {毎年|まいとし}{行|おこな}う // {冬|ふゆ}の{間|あいだ}に{行|おこな}う // «村中の人が集まって手伝ってきた»: todo el pueblo colabora.
#E // {会議|かいぎ}の{準備|じゅんび} // Preparar la reunión
Oficinista: {明日|あした}の{会議|かいぎ}の{資料|しりょう}、もうコピーした？ // ¿Ya has fotocopiado los documentos de la reunión de mañana?
Compañera de oficina: いえ、まだです。{部長|ぶちょう}が{数字|すうじ}を{直|なお}したいとおっしゃっていたので、{待|ま}っているところです。 // No, aún no. El director dijo que quería corregir unas cifras, así que estoy esperando.
Oficinista: そうか。じゃあ、{先|さき}に{会議|かいぎ}{室|しつ}を{予約|よやく}しておいてくれる？ // Ya. Entonces, ¿puedes ir reservando la sala?
Compañera de oficina: それはもう{済|す}ませました。お{茶|ちゃ}も{頼|たの}んであります。 // Eso ya está hecho. También he pedido el té.
Oficinista: さすがだね。じゃあ、{直|なお}した{資料|しりょう}が{来|き}たら、すぐ{二十|にじゅう}{部|ぶ}お{願|ねが}い。 // No esperaba menos de ti. Pues cuando lleguen los documentos corregidos, haz enseguida veinte copias.
?{女|おんな}の{人|ひと}はこの{後|あと}、{何|なに}をするか。 // {資料|しりょう}を{待|ま}ってコピーする // {会議|かいぎ}{室|しつ}を{予約|よやく}する // お{茶|ちゃ}を{頼|たの}む // {数字|すうじ}を{直|なお}す // La sala y el té ya están; falta esperar los documentos y copiarlos.
?{資料|しりょう}がまだできていないのはなぜか。 // {部長|ぶちょう}が{数字|すうじ}を{直|なお}すから // コピー{機|き}が{壊|こわ}れたから // {会議|かいぎ}{室|しつ}がないから // {女|おんな}の{人|ひと}が{忘|わす}れたから // «部長が数字を直したいとおっしゃっていた».
#E // ジムに{入|はい}る // Apuntarse al gimnasio
Recepcionista: こちらのジムには、{毎日|まいにち}{使|つか}える{会員|かいいん}と、{平日|へいじつ}だけの{会員|かいいん}がございます。 // En este gimnasio hay socios de todos los días y socios solo de entre semana.
Corredor: {値段|ねだん}はどのくらい{違|ちが}いますか。 // ¿Cuánta diferencia de precio hay?
Recepcionista: {毎日|まいにち}の{会員|かいいん}は{月|つき}{八|はっ}{千円|せんえん}、{平日|へいじつ}だけなら{五|ご}{千円|せんえん}です。 // Todos los días son ocho mil yenes al mes; solo entre semana, cinco mil.
Corredor: {平日|へいじつ}は{残業|ざんぎょう}が{多|おお}くて、{週末|しゅうまつ}しか{来|こ}られそうにないんですよね。 // Entre semana hago muchas horas extra y me parece que solo podré venir los fines de semana.
Recepcionista: でしたら、{一|いっ}{回|かい}ごとに{千円|せんえん}{払|はら}う{方法|ほうほう}もございます。{月|つき}に{四|よん}{回|かい}か{五|ご}{回|かい}なら、そのほうがお{得|とく}ですよ。 // En ese caso también puede pagar mil yenes por visita. Si viene cuatro o cinco veces al mes, le sale mejor.
Corredor: なるほど。じゃあ、それでやってみます。 // Ya veo. Pues voy a probar así.
?{男|おとこ}の{人|ひと}はどうすることにしたか。 // {一|いっ}{回|かい}ごとに{払|はら}う // {毎日|まいにち}の{会員|かいいん}になる // {平日|へいじつ}の{会員|かいいん}になる // ジムに{入|はい}らない // «じゃあ、それでやってみます»: elige pagar por visita.
?{男|おとこ}の{人|ひと}が{平日|へいじつ}に{来|こ}られないのはなぜか。 // {仕事|しごと}が{忙|いそが}しいから // {家|いえ}が{遠|とお}いから // {値段|ねだん}が{高|たか}いから // {込|こ}んでいるから // «平日は残業が多くて»: hace muchas horas extra.
#E // {遅|おく}れた{理由|りゆう} // El motivo del retraso
Yumi: {遅|おそ}い！もう{三|さん}{十分|じゅっぷん}も{待|ま}ったんだけど。 // ¡Qué tarde! Llevo ya media hora esperando.
Kōta: ごめん。{電車|でんしゃ}が{止|と}まっちゃって。 // Perdona. Se paró el tren.
Yumi: それなら{電話|でんわ}してくれればよかったのに。 // Pues podías haberme llamado.
Kōta: それが、{携帯|けいたい}を{家|いえ}に{忘|わす}れてきたんだよ。{慌|あわ}てて{出|で}てきたから。 // Es que me he dejado el móvil en casa. Salí con prisas.
Yumi: もう、しょうがないなあ。{映画|えいが}、{始|はじ}まっちゃったから、{先|さき}にご{飯|はん}にしよう。 // Ay, qué le vamos a hacer. La película ya ha empezado, así que comamos primero.
Kōta: うん。おごるよ。 // Sí. Invito yo.
?{男の子|おとこのこ}が{連絡|れんらく}しなかったのはなぜか。 // {携帯|けいたい}を{持|も}っていなかったから // {電車|でんしゃ}の{中|なか}だったから // {電池|でんち}がなくなったから // {番号|ばんごう}を{知|し}らなかったから // «携帯を家に忘れてきた»: se dejó el móvil en casa.
?{二人|ふたり}はこれから{何|なに}をするか。 // {食事|しょくじ}をする // {映画|えいが}を{見|み}る // {家|いえ}に{帰|かえ}る // {電話|でんわ}をかける // La película ya ha empezado: «先にご飯にしよう».
#E // {留守番|るすばん}{電話|でんわ} // Mensaje en el contestador
Dependienta: {本|ほん}{田|だ}{様|さま}のお{電話|でんわ}でしょうか。さくら{書店|しょてん}でございます。 // ¿Es el teléfono del señor Honda? Le llamamos de la librería Sakura.
Dependienta: ご{注文|ちゅうもん}いただいた{三|さん}{冊|さつ}のうち、{二|に}{冊|さつ}が{本日|ほんじつ}{届|とど}きました。 // De los tres libros que encargó, hoy han llegado dos.
Dependienta: {残|のこ}りの{一|いっ}{冊|さつ}は、{来週|らいしゅう}の{水曜日|すいようび}になる{見込|みこ}みです。 // El que falta está previsto para el miércoles de la semana que viene.
Dependienta: {先|さき}に{二|に}{冊|さつ}だけお{渡|わた}しすることも、そろってからお{渡|わた}しすることもできます。 // Podemos entregarle ya los dos o esperar a tenerlos todos.
Dependienta: どちらがよろしいか、お{手数|てすう}ですが、お{電話|でんわ}でお{知|し}らせください。 // Le rogamos que nos diga por teléfono qué prefiere.
?{店|みせ}の{人|ひと}は{何|なに}をしてほしいと{言|い}っているか。 // どうするか{電話|でんわ}で{知|し}らせてほしい // {今日|きょう}、{本|ほん}を{取|と}りに{来|き}てほしい // {水曜日|すいようび}まで{待|ま}ってほしい // お{金|かね}を{先|さき}に{払|はら}ってほしい // Pide que llame para decir si quiere los dos ya o los tres juntos.
?{今|いま}、{店|みせ}に{何|なん}{冊|さつ}{届|とど}いているか。 // {二|に}{冊|さつ} // {一|いっ}{冊|さつ} // {三|さん}{冊|さつ} // まだ{届|とど}いていない // «三冊のうち、二冊が本日届きました».
#E // {旅館|りょかん}の{相談|そうだん} // Eligiendo alojamiento
Novia: {旅行|りょこう}の{宿|やど}、どうする？{駅前|えきまえ}のホテルなら{便利|べんり}だけど。 // ¿Qué hacemos con el alojamiento del viaje? El hotel de la estación es cómodo.
Novio: {便利|べんり}だけど、{温泉|おんせん}がないんだよね。せっかくだから、{山|やま}の{旅館|りょかん}にしない？ // Es cómodo, pero no tiene onsen. Ya que vamos, ¿por qué no el ryokan de la montaña?
Novia: でも、バスが{一日|いちにち}に{四|よん}{本|ほん}しかないって{書|か}いてあるよ。 // Pero pone que solo hay cuatro autobuses al día.
Novio: {頼|たの}めば{駅|えき}まで{迎|むか}えに{来|き}てくれるらしいよ。 // Por lo visto, si lo pides, te vienen a buscar a la estación.
Novia: それなら{安心|あんしん}だね。{少|すこ}し{高|たか}いけど、そっちにしよう。 // Entonces me quedo tranquila. Es un poco más caro, pero vamos a ese.
?{二人|ふたり}はどこに{泊|ぱく}まるか。 // {山|やま}の{旅館|りょかん} // {駅前|えきまえ}のホテル // {友|とも}だちの{家|いえ} // {海|うみ}の{近|ちか}くの{旅館|りょかん} // Al saber que van a buscarles, ella acepta: «そっちにしよう».
?{女|おんな}の{人|ひと}が{初|はじ}めに{心配|しんぱい}していたことは{何|なに}か。 // {交通|こうつう}が{不便|ふべん}なこと // {値段|ねだん}が{高|たか}いこと // {部屋|へや}が{狭|せま}いこと // {食事|しょくじ}がないこと // Le preocupaba que solo hubiera cuatro autobuses al día.
#E // {料理|りょうり}{教室|きょうしつ} // Clase de cocina
Cocinera: {今日|きょう}は{親子|おやこ}{丼|どん}を{作|つく}ります。まず、{玉|たま}ねぎと{鶏肉|とりにく}を{切|き}ってください。 // Hoy haremos oyakodon. Primero corten la cebolla y el pollo.
Cocinera: {次|つぎ}に、だしとしょうゆを{火|ひ}にかけて、{玉|たま}ねぎから{先|さき}に{入|い}れます。 // Después pongan al fuego el caldo y la salsa de soja, y echen primero la cebolla.
Cocinera: {玉|たま}ねぎがやわらかくなったら、{鶏肉|とりにく}を{入|い}れて{五分|ごふん}ほど{煮|に}ます。 // Cuando la cebolla esté blanda, añadan el pollo y cuezan unos cinco minutos.
Cocinera: {卵|たまご}は{最後|さいご}です。{入|い}れたらすぐに{火|ひ}を{止|と}めるのがこつですよ。 // El huevo va al final. El truco es apagar el fuego nada más echarlo.
?{一番|いちばん}{先|さき}に{鍋|なべ}に{入|い}れる{材料|ざいりょう}は{何|なに}か。 // {玉|たま}ねぎ // {鶏肉|とりにく} // {卵|たまご} // ご{飯|はん} // «玉ねぎから先に入れます»: entre los ingredientes, primero la cebolla.
?{卵|たまご}について、{先生|せんせい}は{何|なん}と{言|い}っているか。 // {入|い}れたらすぐ{火|ひ}を{止|と}める // {五分|ごふん}ほど{煮|に}る // {初|はじ}めに{入|い}れる // よく{焼|や}いてから{入|い}れる // «入れたらすぐに火を止めるのがこつ».
#E // {館|かん}{内|ない}{放送|ほうそう} // Aviso en los grandes almacenes
Megafonía: {本日|ほんじつ}もご{来|らい}{店|てん}いただき、ありがとうございます。{迷子|まいご}のお{知|し}らせをいたします。 // Gracias por visitarnos hoy. Les informamos de un niño perdido.
Megafonía: {青|あお}い{帽子|ぼうし}をかぶった、{四|よん}{歳|さい}ぐらいの{男|おとこ}のお{子|こ}{様|さま}が、お{母|かあ}{様|さま}を{待|ま}っていらっしゃいます。 // Un niño de unos cuatro años con una gorra azul está esperando a su madre.
Megafonía: お{心当|こころあ}たりの{方|かた}は、{一|いっ}{階|かい}の{受付|うけつけ}までお{越|こ}しください。 // Si alguien lo reconoce, acuda a la recepción de la planta baja.
Megafonía: なお、{七|なな}{階|かい}の{催|もよお}し{会場|かいじょう}では、{北海道|ほっかいどう}の{物産展|ぶっさんてん}を{開|ひら}いております。 // Además, en la sala de exposiciones de la séptima planta hay una feria de productos de Hokkaidō.
?{子|こ}どもはどこにいるか。 // {一|いっ}{階|かい}の{受付|うけつけ} // {七|なな}{階|かい}の{会場|かいじょう} // {駐車場|ちゅうしゃじょう} // {屋上|おくじょう} // Se pide que acudan a la recepción de la planta baja (一階の受付).
?{子|こ}どもについて{正|ただ}しいものはどれか。 // {青|あお}い{帽子|ぼうし}をかぶっている // {七|なな}{歳|さい}の{男の子|おとこのこ}だ // {一人|ひとり}で{帰|かえ}った // {女の子|おんなのこ}だ // «青い帽子をかぶった、四歳ぐらいの男のお子様».
#E // {隣|となり}の{工事|こうじ} // Las obras de al lado
Vecina: {隣|となり}のビルの{工事|こうじ}、いつまで{続|つづ}くんでしょうね。 // ¿Hasta cuándo durarán las obras del edificio de al lado?
Jubilado: {今月|こんげつ}で{終|お}わると{聞|き}いていたけど、{来月|らいげつ}の{半|なか}ばまで{延|の}びたそうですよ。 // Había oído que acababan este mes, pero dicen que se alargan hasta mediados del que viene.
Vecina: えっ、また{延|の}びたんですか。うちは{赤|あか}ちゃんが{昼寝|ひるね}できなくて{困|こま}っているんです。 // ¿Qué? ¿Otra vez? En casa el bebé no puede dormir la siesta y es un problema.
Jubilado: {一度|いちど}、{工事|こうじ}の{会社|かいしゃ}に{相談|そうだん}してみたらどうです？ // ¿Y si lo habla con la empresa de las obras?
Vecina: そうですね。せめて{昼|ひる}の{一時間|いちじかん}だけでも{静|しず}かにしてもらえないか、{聞|き}いてみます。 // Sí. Preguntaré si pueden estar en silencio al menos una hora a mediodía.
?{女|おんな}の{人|ひと}は{工事|こうじ}の{会社|かいしゃ}に{何|なに}を{頼|たの}むつもりか。 // {昼|ひる}に{少|すこ}しの{間|あいだ}、{静|しず}かにすること // {工事|こうじ}をすぐやめること // {夜|よる}に{工事|こうじ}をすること // お{金|かね}を{払|はら}うこと // «せめて昼の一時間だけでも静かに»: al menos una hora de silencio.
?{工事|こうじ}はいつ{終|お}わる{予定|よてい}か。 // {来月|らいげつ}の{半|なか}ば // {今月|こんげつ}の{終|お}わり // {来週|らいしゅう} // {来年|らいねん} // «来月の半ばまで延びた».
@4
#L // {待|ま}つという{贅沢|ぜいたく} // El lujo de esperar
{注文|ちゅうもん}した{品物|しなもの}が{翌日|よくじつ}には{届|とど}く{時代|じだい}である。{待|ま}つことは、いつの{間|ま}にか「{無駄|むだ}」と{見|み}なされるようになった。 // Vivimos en una época en la que lo que pedimos llega al día siguiente. Sin darnos cuenta, esperar ha pasado a considerarse «una pérdida de tiempo».
だが、{京都|きょうと}の{老舗|しにせ}の{和|わ}{菓|が}{子|し}{屋|や}の{主人|しゅじん}は、あえて{予約|よやく}を{受|う}けてから{作|つく}り{始|はじ}めるという。 // Sin embargo, el dueño de una antigua confitería de Kioto dice que empieza a elaborar los dulces, a propósito, solo cuando recibe el encargo.
「{出来上|できあ}がるまでの{間|あいだ}、お{客|きゃく}さんはどんな{味|あじ}だろうと{想像|そうぞう}する。その{時間|じかん}も{菓子|かし}の{一部|いちぶ}なんです」と{主人|しゅじん}は{語|かた}る。 // «Mientras no están listos, el cliente imagina a qué sabrán. Ese tiempo también forma parte del dulce», cuenta el dueño.
{効率|こうりつ}を{求|もと}めるあまり、{私|わたし}たちは{楽|たの}しみまで{省|はぶ}いてしまったのかもしれない。 // Quizá, de tanto buscar la eficiencia, nos hemos ahorrado hasta el disfrute.
?{主人|しゅじん}が{予約|よやく}を{受|う}けてから{作|つく}るのはなぜか。 // {待|ま}つ{時間|じかん}も{楽|たの}しんでほしいから // {材料|ざいりょう}が{手|て}に{入|はい}りにくいから // {作|つく}る{人|ひと}が{足|た}りないから // {値段|ねだん}を{高|たか}くしたいから // «その時間も菓子の一部なんです»: la espera forma parte del dulce.
?{筆者|ひっしゃ}の{考|かんが}えに{最|もっと}も{近|ちか}いものはどれか。 // {効率|こうりつ}だけを{追|お}うと{失|うしな}うものもある // {品物|しなもの}は{早|はや}く{届|とど}くほどよい // {老舗|しにせ}も{効率|こうりつ}を{上|あ}げるべきだ // {予約|よやく}の{制度|せいど}は{不便|ふべん}だ // «効率を求めるあまり、…楽しみまで省いてしまった»: la prisa también nos quita algo.
?「{無駄|むだ}」と{見|み}なされるようになったものは{何|なに}か。 // {待|ま}つこと // {注文|ちゅうもん}すること // {想像|そうぞう}すること // {予約|よやく}すること // «待つことは、…「無駄」と見なされるようになった».
#L // {敬語|けいご}は{壁|かべ}か{橋|はし}か // El lenguaje honorífico: ¿muro o puente?
{敬語|けいご}は{難|むずか}しいばかりで、{人|ひと}との{間|あいだ}に{距離|きょり}を{作|つく}るだけだという{意見|いけん}がある。 // Hay quien opina que el lenguaje honorífico solo es difícil y no hace más que crear distancia entre las personas.
{確|たし}かに、{親|した}しい{友人|ゆうじん}に{急|きゅう}に{敬語|けいご}を{使|つか}われたら、{怒|おこ}っているのかと{不安|ふあん}になるだろう。 // Es cierto que, si un amigo íntimo nos hablara de pronto con honoríficos, nos preguntaríamos con inquietud si está enfadado.
しかし、{初|しょ}{対|たい}{面|めん}の{相手|あいて}や{意見|いけん}の{合|あ}わない{相手|あいて}と{話|はな}すとき、{敬語|けいご}があるからこそ{冷静|れいせい}に{話し合|はなしあ}える{場合|ばあい}も{多|おお}い。 // Pero al hablar con alguien a quien acabamos de conocer, o con quien no coincidimos, muchas veces podemos dialogar con calma precisamente gracias a él.
{適度|てきど}な{距離|きょり}は、{人|ひと}を{遠|とお}ざけるためではなく、{互|たが}いを{傷|きず}つけずに{近|ちか}づくために{必要|ひつよう}なのではないだろうか。 // ¿No será que una distancia adecuada hace falta no para alejar a la gente, sino para acercarse sin hacerse daño?
?{筆者|ひっしゃ}は{敬語|けいご}をどのようなものと{考|かんが}えているか。 // {安全|あんぜん}に{人|ひと}と{近|ちか}づくためのもの // {人|ひと}を{遠|とお}ざけるためのもの // {友人|ゆうじん}にだけ{使|つか}うべきもの // なくしたほうがいいもの // La última frase lo dice: la distancia adecuada sirve para «互いを傷つけずに近づく».
?{親|した}しい{友人|ゆうじん}に{急|きゅう}に{敬語|けいご}を{使|つか}われるとどう{感|かん}じるか。 // {怒|おこ}っているのかと{心配|しんぱい}になる // {大切|たいせつ}にされていると{喜|よろこ}ぶ // {冷静|れいせい}に{話|はな}せるようになる // {難|むずか}しくて{理解|りかい}できない // «怒っているのかと不安になるだろう».
?{敬語|けいご}が{役に立|やくにた}つ{例|れい}として{挙|あ}げられているのはどれか。 // {意見|いけん}が{違|ちが}う{人|ひと}と{話|はな}すとき // {家族|かぞく}と{食事|しょくじ}をするとき // {手紙|てがみ}を{読|よ}むとき // {親友|しんゆう}と{遊|あそ}ぶとき // «初対面の相手や意見の合わない相手と話すとき».
#L // {住民|じゅうみん}{説明|せつめい}{会|かい}のご{案内|あんない} // Convocatoria de reunión vecinal
{住民|じゅうみん}の{皆様|みなさま}へ。{中央|ちゅうおう}{公園|こうえん}の{改|かい}{修|しゅう}{工事|こうじ}に{伴|ともな}い、{下|か}{記|き}のとおり{説明|せつめい}{会|かい}を{開催|かいさい}いたします。 // A todos los vecinos: con motivo de las obras de reforma del Parque Central, celebraremos una reunión informativa según se indica a continuación.
{日時|にちじ}は{十|じゅう}{月|がつ}{十二|じゅうに}{日|にち}、{午後|ごご}{六時|ろくじ}{半|はん}から。{会場|かいじょう}は{市民|しみん}センターの{二階|にかい}です。{参加|さんか}にあたって{事|じ}{前|ぜん}の{申し込|もうしこ}みは{不要|ふよう}です。 // Será el 12 de octubre a partir de las 18:30, en la planta de arriba del centro cívico. No es necesario inscribirse para asistir.
{駐車場|ちゅうしゃじょう}には{限|かぎ}りがありますので、できるだけ{公共|こうきょう}の{交通|こうつう}{機関|きかん}をご{利用|りよう}ください。 // El aparcamiento es limitado, por lo que rogamos que utilicen en lo posible el transporte público.
{当日|とうじつ}お{越|こ}しになれない{方|かた}は、{二十日|はつか}までに、{書|しょ}{面|めん}またはメールでご{意見|いけん}をお{寄|よ}せください。{後日|ごじつ}、{回答|かいとう}を{市|し}の{掲示板|けいじばん}に{掲載|けいさい}いたします。 // Quienes no puedan acudir pueden enviar su opinión por escrito o por correo electrónico hasta el día 20. Más adelante publicaremos las respuestas en el tablón municipal.
?{説明|せつめい}{会|かい}に{参加|さんか}したい{人|ひと}はどうすればよいか。 // {直接|ちょくせつ}{会場|かいじょう}に{行|い}く // メールで{申し込|もうしこ}む // {書|しょ}{面|めん}で{申し込|もうしこ}む // {市|し}に{電話|でんわ}をする // «事前の申し込みは不要です»: basta con ir.
?{参加|さんか}できない{人|ひと}ができることは{何|なに}か。 // {期限|きげん}までに{意見|いけん}を{送|おく}る // {別|べつ}の{日|ひ}の{説明|せつめい}{会|かい}に{出|で}る // {後|あと}で{会場|かいじょう}に{電話|でんわ}する // {掲示板|けいじばん}に{意見|いけん}を{書|か}く // Pueden enviar su opinión por escrito o por correo antes del día 20.
?{交通|こうつう}について{何|なん}と{言|い}っているか。 // なるべく{電車|でんしゃ}やバスで{来|き}てほしい // {車|くるま}で{来|き}てもまったく{問題|もんだい}ない // {自転車|じてんしゃ}は{禁止|きんし}されている // {駅|えき}から{送迎|そうげい}がある // El aparcamiento es limitado: piden usar transporte público.
#L // {失敗|しっぱい}を{集|あつ}める{会社|かいしゃ} // La empresa que colecciona fracasos
ある{食品|しょくひん}{会社|がいしゃ}には、{売|う}れなかった{商品|しょうひん}だけを{並|なら}べた{部屋|へや}がある。{社員|しゃいん}の{間|あいだ}では「{反省|はんせい}{室|しつ}」と{呼|よ}ばれているそうだ。 // En cierta empresa de alimentación hay una sala con solo los productos que no se vendieron. Los empleados la llaman «la sala de la reflexión».
もっとも、その{目的|もくてき}は{担当|たんとう}{者|しゃ}を{責|せ}めることではない。なぜ{失敗|しっぱい}したのかを、{部|ぶ}{署|しょ}を{越|こ}えて{話し合|はなしあ}うためである。 // Eso sí, su objetivo no es culpar a los responsables, sino debatir entre departamentos por qué fracasaron.
{実際|じっさい}、{十年|じゅうねん}{前|まえ}に{失敗|しっぱい}した{飲み物|のみもの}の{技術|ぎじゅつ}が、{昨年|さくねん}{大|だい}ヒットした{菓子|かし}に{生|い}かされたという。 // De hecho, la técnica de una bebida que fracasó hace diez años se aprovechó en un dulce que el año pasado fue un gran éxito.
{失敗|しっぱい}を{隠|かく}す{組織|そしき}は{同|おな}じ{失敗|しっぱい}を{繰り返|くりかえ}す。それに{対|たい}し、{失敗|しっぱい}を{見|み}える{所|ところ}に{置|お}く{組織|そしき}は、そこから{学|まな}ぶことができる。 // La organización que oculta los fracasos los repite. En cambio, la que los deja a la vista puede aprender de ellos.
?「{反省|はんせい}{室|しつ}」の{目的|もくてき}は{何|なに}か。 // {失敗|しっぱい}の{理由|りゆう}をみんなで{考|かんが}えること // {担当|たんとう}{者|しゃ}に{責任|せきにん}を{取|と}らせること // {古|ふる}い{商品|しょうひん}を{安|やす}く{売|う}ること // {客|きゃく}に{商品|しょうひん}を{紹介|しょうかい}すること // «なぜ失敗したのかを、部署を越えて話し合うため».
?{飲み物|のみもの}の{例|れい}は{何|なに}を{示|しめ}しているか。 // {失敗|しっぱい}が{後|あと}で{役に立|やくにた}つこともある // {飲み物|のみもの}は{菓子|かし}より{売|う}れにくい // {十年|じゅうねん}{前|まえ}の{商品|しょうひん}は{売|う}れない // {技術|ぎじゅつ}より{宣伝|せんでん}が{大切|たいせつ}だ // La técnica de una bebida fallida sirvió después para un éxito.
?{筆者|ひっしゃ}によると、{失敗|しっぱい}を{隠|かく}す{組織|そしき}はどうなるか。 // {同|おな}じ{失敗|しっぱい}を{繰り返|くりかえ}す // {早|はや}く{成長|せいちょう}する // {社員|しゃいん}が{増|ふ}える // {新|あたら}しい{技術|ぎじゅつ}が{生|う}まれる // «失敗を隠す組織は同じ失敗を繰り返す».
#L // {方言|ほうげん}の{力|ちから} // La fuerza del dialecto
{大阪|おおさか}{出身|しゅっしん}の{医師|いし}から、こんな{話|はな}を{聞|き}いた。{東京|とうきょう}の{病院|びょういん}に{勤|つと}め{始|はじ}めた{当初|とうしょ}は、{標準|ひょうじゅん}{語|ご}で{患者|かんじゃ}に{接|せっ}していたという。 // Un médico de Osaka me contó lo siguiente: cuando empezó a trabajar en un hospital de Tokio, trataba a los pacientes en japonés estándar.
ところがある{日|ひ}、{痛|いた}みに{苦|くる}しむお{年寄|としよ}りに、{思|おも}わず{大阪|おおさか}{弁|べん}で「しんどいなあ」と{声|こえ}をかけた。 // Pero un día, sin querer, le dijo a un anciano que sufría dolores, en dialecto de Osaka: «Shindoi naa» (qué mal se pasa, ¿eh?).
すると、それまで{口数|くちかず}の{少|すく}なかった{患者|かんじゃ}が、{家族|かぞく}のことや{不安|ふあん}に{思|おも}っていることを{話|はな}し{始|はじ}めたのである。 // Entonces el paciente, que hasta ese momento casi no hablaba, empezó a contarle cosas de su familia y lo que le preocupaba.
{正確|せいかく}さにおいては{標準|ひょうじゅん}{語|ご}が{勝|まさ}るとしても、{体温|たいおん}が{伝|つた}わるのは{方言|ほうげん}のほうなのかもしれない。 // Aunque el estándar gane en precisión, quizá sea el dialecto el que transmite calor humano.
?{患者|かんじゃ}が{話|はな}し{始|はじ}めたのはなぜだと{考|かんが}えられるか。 // {医師|いし}の{言葉|ことば}に{温|あたた}かさを{感|かん}じたから // {患者|かんじゃ}も{大阪|おおさか}の{出身|しゅっしん}だったから // {痛|いた}みがなくなったから // {家族|かぞく}が{見舞|みま}いに{来|き}たから // El dialecto transmitió cercanía («体温が伝わる»). El texto no dice que el paciente fuera de Osaka.
?「{体温|たいおん}が{伝|つた}わる」とはどういう{意味|いみ}か。 // {人間|にんげん}らしい{気持|きも}ちが{届|とど}く // {熱|ねつ}があることがわかる // {正確|せいかく}に{意味|いみ}がわかる // {声|こえ}が{大|おお}きく{聞|き}こえる // Es una metáfora: el calor humano, no la temperatura.
?{医師|いし}は{初|はじ}め、{患者|かんじゃ}にどう{接|せっ}していたか。 // {標準|ひょうじゅん}{語|ご}で{話|はな}していた // {大阪|おおさか}{弁|べん}で{話|はな}していた // ほとんど{話|はな}さなかった // {家族|かぞく}を{通|とお}して{話|はな}していた // «当初は、標準語で患者に接していた».
#L // {観光客|かんこうきゃく}が{増|ふ}えすぎると // Cuando hay demasiados turistas
{観光客|かんこうきゃく}の{増加|ぞうか}は{地域|ちいき}の{経済|けいざい}を{支|ささ}える{一方|いっぽう}で、{住民|じゅうみん}の{生活|せいかつ}に{影響|えいきょう}を{及|およ}ぼすこともある。 // El aumento del turismo sostiene la economía local, pero también puede afectar a la vida de los vecinos.
ある{古都|こと}では、{路線|ろせん}バスが{旅行|りょこう}{者|しゃ}で{混雑|こんざつ}し、{通|つう}{院|いん}するお{年寄|としよ}りが{乗|の}れないという{事態|じたい}が{生|しょう}じた。 // En una antigua capital, los autobuses se llenaron de viajeros hasta el punto de que los ancianos que iban al médico no podían subir.
そこで{市|し}は、{主|おも}な{名所|めいしょ}だけに{止|と}まる{観光客|かんこうきゃく}{向|む}けの{急行|きゅうこう}バスを{走|はし}らせることにした。{料金|りょうきん}は{高|たか}めに{設定|せってい}されている。 // Por eso el ayuntamiento puso en marcha un autobús exprés para turistas que solo para en los lugares principales, con un precio más alto.
{旅行|りょこう}{者|しゃ}は{早|はや}く{目的地|もくてきち}に{着|つ}け、{住民|じゅうみん}は{普段|ふだん}どおり{路線|ろせん}バスを{利用|りよう}できる。{双|そう}{方|ほう}に{利益|りえき}のある{工夫|くふう}だと{言|い}えよう。 // Los viajeros llegan antes a su destino y los vecinos pueden usar los autobuses como siempre. Puede decirse que es una solución que beneficia a ambas partes.
?{住民|じゅうみん}にとってどんな{問題|もんだい}があったか。 // バスが{込|こ}んで{利用|りよう}できなかった // バスの{料金|りょうきん}が{高|たか}くなった // {名所|めいしょ}に{入|はい}れなくなった // {病院|びょういん}が{遠|とお}くに{移|うつ}った // Los autobuses iban llenos y los ancianos no podían subir.
?{急行|きゅうこう}バスについて{正|ただ}しいものはどれか。 // {止|と}まる{場所|ばしょ}が{限|かぎ}られている // {普通|ふつう}のバスより{安|やす}い // {住民|じゅうみん}だけが{乗|の}れる // {病院|びょういん}の{前|まえ}にも{止|と}まる // «主な名所だけに止まる»: paradas limitadas y precio más alto.
?{筆者|ひっしゃ}は{市|し}の{対策|たいさく}をどう{評価|ひょうか}しているか。 // {旅行|りょこう}{者|しゃ}にも{住民|じゅうみん}にもよい // {旅行|りょこう}{者|しゃ}に{不公平|ふこうへい}だ // あまり{効果|こうか}がない // {費用|ひよう}がかかりすぎる // «双方に利益のある工夫»: beneficia a ambas partes.
#L // {読|よ}まない{本|ほん}を{買|か}う // Comprar libros que no se leen
{買|か}ったまま{読|よ}まずに{積|つ}んである{本|ほん}のことを「{積|つ}ん{読|どく}」という。{私|わたし}の{部屋|へや}にも、そうした{本|ほん}が{山|やま}のようにある。 // A los libros comprados que se quedan apilados sin leer se les llama «tsundoku». En mi habitación también hay montañas de ellos.
{以前|いぜん}は、それを{見|み}るたびに{後|うし}ろめたい{気持|きも}ちになったものだ。 // Antes, cada vez que los veía, me sentía culpable.
だが{最近|さいきん}、{考|かんが}えが{変|か}わった。{本棚|ほんだな}は、{自分|じぶん}が{何|なに}に{興味|きょうみ}を{持|も}ってきたかを{示|しめ}す{地図|ちず}のようなものではないか。 // Pero últimamente he cambiado de idea. ¿No es la estantería una especie de mapa de lo que nos ha ido interesando?
{読|よ}んでいない{本|ほん}は、まだ{訪|おとず}れていない{町|まち}である。いつか{行|い}けると{思|おも}うだけで、{日々|ひび}が{少|すこ}し{豊|ゆた}かになる。 // Los libros sin leer son ciudades aún sin visitar. Solo con pensar que algún día podré ir, los días se vuelven un poco más ricos.
?{以前|いぜん}、{筆者|ひっしゃ}は{読|よ}んでいない{本|ほん}を{見|み}てどう{感|かん}じたか。 // {悪|わる}いことをしているように{感|かん}じた // うれしくてたまらなかった // すぐに{捨|す}てたいと{思|おも}った // {何|なに}も{感|かん}じなかった // 後ろめたい = sentirse culpable.
?「まだ{訪|おとず}れていない{町|まち}」とは{何|なん}のたとえか。 // {読|よ}んでいない{本|ほん} // {将来|しょうらい}の{旅行|りょこう}{先|さき} // {古|ふる}い{本屋|ほんや} // {自分|じぶん}の{部屋|へや} // «読んでいない本は、まだ訪れていない町である».
?{現在|げんざい}の{筆者|ひっしゃ}の{気持|きも}ちに{近|ちか}いものはどれか。 // {読|よ}んでいない{本|ほん}があるのも{悪|わる}くない // {早|はや}く{全部|ぜんぶ}{読|よ}まなければならない // もう{本|ほん}を{買|か}うべきではない // {地図|ちず}の{本|ほん}を{集|あつ}めたい // Ahora piensa que esos libros enriquecen sus días.
#L // {木|き}を{植|う}える{漁師|りょうし} // Los pescadores que plantan árboles
{海|うみ}の{仕事|しごと}をする{漁師|りょうし}たちが、{山|やま}に{木|き}を{植|う}えている。{一見|いっけん}、{不思議|ふしぎ}な{光景|こうけい}である。 // Unos pescadores, gente que trabaja en el mar, están plantando árboles en la montaña. A primera vista es una escena extraña.
きっかけは、{貝|かい}が{以前|いぜん}のように{育|そだ}たなくなったことだった。{原因|げんいん}を{調|しら}べていくうちに、{川|かわ}の{上流|じょうりゅう}の{森|もり}が{荒|あ}れていることがわかった。 // Todo empezó cuando el marisco dejó de crecer como antes. Al ir investigando la causa, descubrieron que el bosque de la parte alta del río estaba degradado.
{豊|ゆた}かな{森|もり}から{流|なが}れ{出|で}る{栄養|えいよう}が、{川|かわ}を{通|とお}って{海|うみ}の{生き物|いきもの}を{育|そだ}てていたのである。 // Los nutrientes que salían de un bosque rico alimentaban, a través del río, a los seres del mar.
{目|め}の{前|まえ}の{海|うみ}だけを{見|み}ていては、{海|うみ}は{守|まも}れない。{漁師|りょうし}たちの{活動|かつどう}はそのことを{教|おし}えてくれる。 // Si solo se mira el mar que se tiene delante, no se puede proteger el mar. Eso nos enseña la labor de los pescadores.
?{漁師|りょうし}が{木|き}を{植|う}え{始|はじ}めたきっかけは{何|なに}か。 // {貝|かい}が{育|そだ}たなくなったこと // {海|うみ}で{働|はたら}けなくなったこと // {木|き}の{値段|ねだん}が{上|あ}がったこと // {川|かわ}の{水|みず}がなくなったこと // «貝が以前のように育たなくなったことだった».
?{森|もり}と{海|うみ}はどのような{関係|かんけい}にあるか。 // {森|もり}の{栄養|えいよう}が{海|うみ}の{生き物|いきもの}を{育|そだ}てる // {海|うみ}の{塩|しお}が{森|もり}を{育|そだ}てる // {森|もり}が{増|ふ}えると{海|うみ}が{狭|せま}くなる // {関係|かんけい}はほとんどない // Los nutrientes del bosque llegan al mar por el río.
?{筆者|ひっしゃ}が{伝|つた}えたいことは{何|なに}か。 // {広|ひろ}い{視野|しや}で{物事|ものごと}を{見|み}る{必要|ひつよう}がある // {漁師|りょうし}は{山|やま}で{暮|く}らすべきだ // {森|もり}の{木|き}を{切|き}ってはいけない // {貝|かい}を{食|た}べすぎてはいけない // No basta con mirar «目の前の海だけ»: hay que ver el conjunto.
#E // {企画|きかく}の{相談|そうだん} // Hablando de un proyecto
Compañera de oficina: {課長|かちょう}、{新商品|しんしょうひん}の{企画|きかく}{書|しょ}、{見|み}ていただけましたか。 // Jefe, ¿ha podido ver la propuesta del nuevo producto?
Jefe: ああ、{読|よ}んだよ。{発想|はっそう}は{面白|おもしろ}い。ただ、だれに{売|う}りたいのかがはっきりしないな。 // Ah, sí, la he leído. La idea es interesante. Solo que no queda claro a quién se lo queremos vender.
Compañera de oficina: {若|わか}い{女性|じょせい}を{考|かんが}えていたんですが、{書|か}いたほうがよかったですね。 // Pensaba en mujeres jóvenes; tendría que haberlo escrito.
Jefe: それに、{値段|ねだん}の{根拠|こんきょ}も{弱|よわ}い。{他社|たしゃ}の{商品|しょうひん}と{比|くら}べた{表|ひょう}を{付|つ}けたらどうだ。 // Además, el precio está poco justificado. ¿Y si añades una tabla comparándolo con productos de otras empresas?
Compañera de oficina: わかりました。{金曜|きんよう}の{会議|かいぎ}に{間に合|まにあ}うように{直|なお}します。 // Entendido. Lo corregiré a tiempo para la reunión del viernes.
Jefe: いや、{会議|かいぎ}は{来週|らいしゅう}に{延|の}びたから、{慌|あわ}てなくていいよ。 // No, la reunión se ha pospuesto a la semana que viene, así que sin prisas.
?{課長|かちょう}は{企画|きかく}{書|しょ}のどこを{評価|ひょうか}しているか。 // {発想|はっそう} // {値段|ねだん} // {表|ひょう}の{見|み}やすさ // {対象|たいしょう}となる{客|きゃく} // «発想は面白い»: valora la idea.
?{女|おんな}の{人|ひと}はこれから{何|なに}をするか。 // {比較|ひかく}の{表|ひょう}を{加|くわ}える // {新|あたら}しい{企画|きかく}を{考|かんが}える // {会議|かいぎ}の{日|ひ}を{変|か}える // {他社|たしゃ}に{電話|でんわ}をする // Tiene que añadir la tabla comparativa y el público al que se dirige.
#E // {講義|こうぎ}の{始|はじ}まり // Comienzo de una clase
Profesor: {今日|きょう}は、{江戸時代|えどじだい}の{町|まち}の{暮|く}らしについてお{話|はな}しします。 // Hoy hablaré de la vida en las ciudades de la época Edo.
Profesor: {当時|とうじ}の{江戸|えど}は{火事|かじ}が{多|おお}く、{人々|ひとびと}は{大|おお}きな{家具|かぐ}をあまり{持|も}ちませんでした。 // En aquella época había muchos incendios en Edo y la gente no tenía muchos muebles grandes.
Profesor: その{代|か}わり、{布団|ふとん}や{着物|きもの}、{鍋|なべ}まで、{必要|ひつよう}なときだけ{借|か}りる{商売|しょうばい}が{発達|はったつ}したのです。 // En su lugar prosperó el negocio de alquilar solo cuando hacía falta: futones, kimonos y hasta ollas.
Profesor: {物|もの}を{持|も}たずに{共有|きょうゆう}する。これは、{現代|げんだい}の{私|わたし}たちの{暮|く}らし{方|かた}にも{通|つう}じるものがありますね。 // Compartir en lugar de poseer: tiene algo en común con nuestra forma de vivir actual, ¿verdad?
Profesor: では、{当時|とうじ}どんな{物|もの}が、いくらぐらいで{貸し出|かしだ}されていたのか、{資料|しりょう}を{見|み}てみましょう。 // Bien, veamos en los documentos qué cosas se alquilaban y por cuánto.
?{江戸|えど}の{人|ひと}が{家具|かぐ}をあまり{持|も}たなかったのはなぜか。 // {火事|かじ}が{多|おお}かったから // {家賃|やちん}が{高|たか}かったから // {木|き}が{足|た}りなかったから // {旅行|りょこう}が{多|おお}かったから // «江戸は火事が多く、…大きな家具をあまり持ちませんでした».
?{先生|せんせい}はこの{後|あと}、{何|なに}について{話|はな}すか。 // {貸し出|かしだ}された{物|もの}とその{値段|ねだん} // {火事|かじ}の{原因|げんいん} // {現代|げんだい}の{家具|かぐ} // {着物|きもの}の{作|つく}り{方|かた} // «どんな物が、いくらぐらいで貸し出されていたのか».
#E // {転|てん}{職|しょく}の{悩|なや}み // Dudas sobre cambiar de trabajo
Ryō: {実|じつ}は、{会社|かいしゃ}を{辞|や}めようか{迷|まよ}ってるんだ。 // La verdad es que dudo si dejar la empresa.
Nana: え、どうして？{給料|きゅうりょう}もいいって{言|い}ってたじゃない。 // ¿Eh? ¿Por qué? Si decías que además pagaban bien.
Ryō: {給料|きゅうりょう}に{不満|ふまん}はないし、{人間|にんげん}{関係|かんけい}も{悪|わる}くないんだ。ただ、{毎日|まいにち}{同|おな}じ{作業|さぎょう}の{繰り返|くりかえ}しで、{成長|せいちょう}している{気|き}がしなくて。 // Con el sueldo no tengo queja y el ambiente no es malo. Pero es repetir lo mismo cada día y no siento que esté creciendo.
Nana: だったら、{辞|や}める{前|まえ}に、{別|べつ}の{部|ぶ}{署|しょ}に{移|うつ}れないか{聞|き}いてみたら？ // Pues antes de irte, ¿por qué no preguntas si puedes pasar a otro departamento?
Ryō: ああ、その{手|て}があったか。{来週|らいしゅう}、{上司|じょうし}に{話|はな}してみるよ。 // Ah, no se me había ocurrido. La semana que viene hablaré con mi jefe.
?{男|おとこ}の{人|ひと}が{会社|かいしゃ}を{辞|や}めたいと{思|おも}った{理由|りゆう}は{何|なに}か。 // {仕事|しごと}に{成長|せいちょう}が{感|かん}じられない // {給料|きゅうりょう}が{安|やす}い // {上司|じょうし}と{合|あ}わない // {残業|ざんぎょう}が{多|おお}い // «成長している気がしなくて»: siente que no progresa.
?{男|おとこ}の{人|ひと}はまず{何|なに}をすることにしたか。 // {部|ぶ}{署|しょ}を{移|うつ}れるか{聞|き}く // すぐに{会社|かいしゃ}を{辞|や}める // {新|あたら}しい{会社|かいしゃ}を{探|さが}す // {給料|きゅうりょう}を{上|あ}げてもらう // «その手があったか»: acepta la idea de Nana.
#E // ラジオの{天気予報|てんきよほう} // El tiempo en la radio
Locutora: {続|つづ}いて、お{天気|てんき}です。{大型|おおがた}の{台風|たいふう}が、{明日|あした}の{夜|よる}、{九州|きゅうしゅう}に{近|ちか}づく{見込|みこ}みです。 // Pasamos al tiempo. Se prevé que un gran tifón se acerque a Kyūshū mañana por la noche.
Locutora: {九州|きゅうしゅう}では、{明日|あした}の{昼過|ひるす}ぎから{風|かぜ}が{強|つよ}まり、{海|うみ}は{大|おお}{荒|あ}れとなるでしょう。 // En Kyūshū el viento arreciará desde primera hora de la tarde y habrá muy mala mar.
Locutora: {関東|かんとう}{地方|ちほう}は、{明日|あした}いっぱいは{晴|は}れますが、あさってには{雨|あめ}が{降|ふ}り{出|だ}すおそれがあります。 // En la región de Kantō lucirá el sol todo el día de mañana, pero pasado mañana podría empezar a llover.
Locutora: {飛行機|ひこうき}や{新幹線|しんかんせん}に{遅|おく}れが{出|で}ることも{考|かんが}えられます。お{出|で}かけの{方|かた}は、{最新|さいしん}の{情報|じょうほう}をご{確認|かくにん}ください。 // También podría haber retrasos en aviones y Shinkansen. Si van a viajar, consulten la información más reciente.
?{明日|あした}の{関東|かんとう}{地方|ちほう}の{天気|てんき}はどうなるか。 // {晴|はれ}れる // {雨|あめ}が{降|ふ}る // {風|かぜ}が{強|つよ}くなる // {台風|たいふう}が{来|く}る // «関東地方は、明日いっぱいは晴れますが»: mañana, sol; la lluvia, pasado mañana.
?{出|で}かける{人|ひと}は{何|なに}をするように{言|い}われているか。 // {新|あたら}しい{情報|じょうほう}を{調|しら}べる // {旅行|りょこう}をやめる // {傘|かさ}を{持|も}って{行|い}く // {早|はや}く{家|いえ}を{出|で}る // «最新の情報をご確認ください».
#E // {美術館|びじゅつかん}の{音声|おんせい}{案内|あんない} // Audioguía del museo
Audioguía: こちらは、{十九|じゅうきゅう}{世紀|せいき}に{描|えが}かれた{富士山|ふじさん}の{版画|はんが}です。 // Aquí tenemos un grabado del monte Fuji del siglo XIX.
Audioguía: {注目|ちゅうもく}していただきたいのは、{山|やま}そのものより、{手前|てまえ}で{働|はたら}く{人々|ひとびと}の{表情|ひょうじょう}です。 // Me gustaría que se fijaran, más que en la montaña en sí, en las expresiones de la gente que trabaja en primer plano.
Audioguía: {版画|はんが}は{大量|たいりょう}に{刷|す}ることができたため、{当時|とうじ}の{庶民|しょみん}でも{気軽|きがる}に{買|か}うことができました。 // Como los grabados podían imprimirse en grandes cantidades, hasta la gente corriente de la época podía comprarlos sin problema.
Audioguía: いわば、{今|いま}の{絵|え}はがきやポスターのような{存在|そんざい}だったのです。 // Eran, por así decirlo, como las postales y los pósteres de hoy.
Audioguía: {次|つぎ}の{部屋|へや}では、{実際|じっさい}に{使|つか}われた{木|き}の{板|いた}をご{覧|らん}いただけます。 // En la sala siguiente podrán ver las planchas de madera que se usaron de verdad.
?どこに{注目|ちゅうもく}してほしいと{言|い}っているか。 // {働|はたら}く{人|ひと}の{顔|かお} // {富士山|ふじさん}の{形|かたち} // {空|そら}の{色|いろ} // {木|き}の{板|いた} // «手前で働く人々の表情»: las expresiones de los trabajadores.
?{当時|とうじ}の{版画|はんが}について{正|ただ}しいものはどれか。 // {普通|ふつう}の{人|ひと}にも{買|か}えた // {一枚|いちまい}しか{作|つく}られなかった // とても{高価|こうか}だった // {絵|え}はがきとして{送|おく}られた // Se imprimían muchos, así que la gente corriente podía comprarlos.
#E // {修理|しゅうり}の{電話|でんわ} // Llamada al servicio técnico
Operadora: はい、サポートセンターです。 // Centro de asistencia, dígame.
Cliente mayor: {先月|せんげつ}{買|か}った{掃除機|そうじき}が、{急|きゅう}に{動|うご}かなくなったんだが。 // La aspiradora que compré el mes pasado ha dejado de funcionar de repente.
Operadora: ご{不便|ふべん}をおかけして{申し訳|もうしわけ}ございません。{充電|じゅうでん}のランプはついていますか。 // Lamentamos las molestias. ¿Está encendida la luz de carga?
Cliente mayor: ついてるよ。{電池|でんち}じゃないと{思|おも}うけどね。 // Sí. No creo que sea la batería.
Operadora: では、{一度|いちど}、{中|なか}のフィルターを{外|はず}して、ほこりがたまっていないかご{確認|かくにん}いただけますか。 // Entonces, ¿podría quitar el filtro y comprobar si hay polvo acumulado?
Cliente mayor: どれどれ……。ああ、{真っ白|まっしろ}だ。これが{原因|げんいん}か。 // A ver, a ver... ¡Ah, está blanco del todo! Así que era esto.
Operadora: {水|みず}で{洗|あら}って、{完全|かんぜん}に{乾|かわ}かしてからお{使|つか}いください。それでも{動|うご}かない{場合|ばあい}は、{無料|むりょう}で{修理|しゅうり}いたします。 // Lávelo con agua y úselo cuando esté completamente seco. Si aun así no funciona, se lo repararemos gratis.
?{掃除機|そうじき}が{動|うご}かなくなった{原因|げんいん}は{何|なん}だと{考|かんが}えられるか。 // フィルターの{汚|よご}れ // {電池|でんち}の{故障|こしょう} // ランプの{故障|こしょう} // {水|みず}がかかったこと // El filtro estaba lleno de polvo: «真っ白だ。これが原因か».
?{男|おとこ}の{人|ひと}はこの{後|あと}、まず{何|なに}をするか。 // フィルターを{洗|あら}う // {掃除機|そうじき}を{送|おく}る // {新|あたら}しい{掃除機|そうじき}を{買|か}う // {電池|でんち}を{交換|こうかん}する // Tiene que lavar el filtro y dejarlo secar.
#E // {留学|りゅうがく}の{体験|たいけん}{談|だん} // Experiencia de estudios en el extranjero
Reportera: {留学|りゅうがく}して{一番|いちばん}{大変|たいへん}だったことは{何|なん}ですか。 // ¿Qué fue lo más duro de estudiar en el extranjero?
Estudiante: {言葉|ことば}だと{思|おも}われがちなんですが、{実|じつ}は{食事|しょくじ}だったんです。{毎日|まいにち}{同|どう}じ{物|ぶつ}ばかりで、{体調|たいちょう}を{崩|くず}してしまって。 // Suele pensarse que el idioma, pero en realidad fue la comida. Siempre lo mismo, y acabé enfermando.
Reportera: それをどうやって{乗り越|のりこ}えたんですか。 // ¿Y cómo lo superó?
Estudiante: {寮|りょう}の{友達|ともだち}と、{週|しゅう}に{一|いっ}{回|かい}、{自分|じぶん}の{国|くに}の{料理|りょうり}を{作|つく}り{合|あ}うことにしたんです。 // Los amigos de la residencia y yo decidimos cocinar una vez por semana platos de nuestros países.
Estudiante: {体|からだ}も{元気|げんき}になりましたし、{何|なに}より、{自然|しぜん}に{会話|かいわ}が{増|ふ}えて、{言葉|ことば}も{上達|じょうたつ}しました。 // Recuperé la salud y, sobre todo, empezamos a hablar más de forma natural y mejoré con el idioma.
?{留学|りゅうがく}で{一番|いちばん}{大変|たいへん}だったことは{何|なに}か。 // {食べ物|たべもの} // {言葉|ことば} // {友達|ともだち}を{作|つく}ること // お{金|かね} // Lo que se suele creer es el idioma, pero «実は食事だったんです».
?{料理|りょうり}の{会|かい}を{始|はじ}めた{結果|けっか}、どうなったか。 // {会話|かいわ}の{力|ちから}も{伸|の}びた // {体調|たいちょう}を{崩|くず}した // {寮|りょう}を{出|で}ることになった // {料理人|りょうりにん}になった // «自然に会話が増えて、言葉も上達しました».
#E // {遅|おく}れる{新幹線|しんかんせん} // El Shinkansen con retraso
Megafonía: お{客|きゃく}{様|さま}にお{知|し}らせいたします。{強風|きょうふう}の{影響|えいきょう}により、{東海道|とうかいどう}{新幹線|しんかんせん}は{現在|げんざい}、{運転|うんてん}を{見合|みあ}わせております。 // Informamos a los viajeros: debido al fuerte viento, el Tōkaidō Shinkansen tiene suspendida la circulación.
Megafonía: {運転|うんてん}{再開|さいかい}は、{午後|ごご}{四|よ}{時|じ}ごろを{予定|よてい}しております。 // Está previsto reanudar el servicio sobre las cuatro de la tarde.
Oficinista: {四|よ}{時|じ}か。{五時|ごじ}からの{大阪|おおさか}の{会議|かいぎ}には、とても{間に合|まにあ}わないな。 // A las cuatro... Imposible llegar a la reunión de Osaka de las cinco.
Compañera de oficina: {先方|せんぽう}に{連絡|れんらく}して、オンラインに{切|き}り{替|か}えてもらいましょうか。 // ¿Llamo al cliente y pedimos hacerla por internet?
Oficinista: そうしよう。{駅|えき}の{近|ちか}くで、{静|しず}かに{話|はな}せる{場所|ばしょ}を{探|さが}してくれる？{連絡|れんらく}は{私|わたし}がするから。 // Hagámoslo. ¿Buscas un sitio tranquilo para hablar cerca de la estación? De avisar me encargo yo.
?{新幹線|しんかんせん}が{止|と}まっている{原因|げんいん}は{何|なに}か。 // {強|つよ}い{風|かぜ} // {大雪|おおゆき} // {地震|じしん} // {車両|しゃりょう}の{故障|こしょう} // «強風の影響により»: por el fuerte viento.
?{女|おんな}の{人|ひと}はこの{後|あと}、{何|なに}をするか。 // {話|はなし}ができる{場所|ばしょ}を{探|さが}す // {大阪|おおさか}へ{行|い}く // {相手|あいて}に{電話|でんわ}する // {切符|きっぷ}を{払い戻|はらいもど}す // De llamar se ocupa él («連絡は私がするから»); ella busca el sitio.
@5
#L // {余|よ}{白|はく}を{読|よ}む // Leer los espacios en blanco
{水|すい}{墨|ぼく}{画|が}を{前|まえ}にして、{何|なに}も{描|えが}かれていない{部分|ぶぶん}の{広|ひろ}さに{戸惑|とまど}う{人|ひと}は{少|すく}なくない。{描|えが}き{残|のこ}しではないかとさえ{思|おも}える。 // No son pocos los que, ante una pintura a tinta, se desconciertan por la amplitud de lo que no está pintado. Hasta parece que haya quedado inacabada.
しかし、その{余|よ}{白|はく}は、{霧|きり}にもなれば{水面|すいめん}にもなる。{見|み}る{者|もの}の{想像|そうぞう}{力|りょく}に{委|ゆだ}ねられた、いわば{開|ひら}かれた{空間|くうかん}なのだ。 // Sin embargo, ese vacío puede ser niebla o superficie de agua. Es, por así decirlo, un espacio abierto confiado a la imaginación de quien mira.
{言葉|ことば}についても{同|おな}じことが{言|い}えよう。すべてを{説明|せつめい}し{尽|つ}くした{文章|ぶんしょう}は、{親切|しんせつ}ではあっても、{読|よ}み{手|て}の{立|た}ち{入|い}る{隙|すき}がない。 // Lo mismo puede decirse de las palabras. Un texto que lo explica todo puede ser amable, pero no deja al lector resquicio por el que entrar.
{情報|じょうほう}の{量|りょう}をもって{豊|ゆた}かさを{測|はか}る{風潮|ふうちょう}の{中|なか}にあって、あえて{語|かた}らないという{選択|せんたく}の{重|おも}みを、{私|わたし}たちは{見直|みなお}すべきではないか。 // En una época que mide la riqueza por la cantidad de información, ¿no deberíamos reconsiderar el peso de elegir, a propósito, no decir?
?{筆者|ひっしゃ}は{水|すい}{墨|ぼく}{画|が}の{余|よ}{白|はく}をどうとらえているか。 // {見|み}る{人|ひと}が{自由|じゆう}に{想像|そうぞう}できる{空間|くうかん} // {画家|がか}が{描|えが}き{忘|わす}れた{部分|ぶぶん} // {霧|きり}だけを{表|あらわ}す{部分|ぶぶん} // {絵|え}の{価値|かち}を{下|さ}げるもの // «見る者の想像力に委ねられた、…開かれた空間».
?「{読|よ}み{手|て}の{立|た}ち{入|い}る{隙|すき}がない」とはどういうことか。 // {読|よ}む{人|ひと}が{考|かんが}える{余地|よち}がない // {文章|ぶんしょう}が{難|むずか}しすぎて{読|よ}めない // {読|よ}む{人|ひと}への{配慮|はいりょ}が{足|た}りない // {文字|もじ}が{小|ちい}さくて{見|み}えない // Si todo está explicado, al lector no le queda nada que imaginar.
?{筆者|ひっしゃ}の{主張|しゅちょう}として{最|もっと}も{適切|てきせつ}なものはどれか。 // {語|かた}らないことの{価値|かち}を{見直|みなお}すべきだ // {情報|じょうほう}は{多|おお}ければ{多|おお}いほどよい // {文章|ぶんしょう}は{親切|しんせつ}に{書|か}くべきだ // {水|すい}{墨|ぼく}{画|が}をもっと{学|まな}ぶべきだ // Lo dice al final: «あえて語らないという選択の重みを…見直すべき».
#L // {専門家|せんもんか}と{素人|しろうと} // Expertos y profanos
{専門家|せんもんか}の{判断|はんだん}は{常|つね}に{正|ただ}しいとは{限|かぎ}らない。{知識|ちしき}が{豊富|ほうふ}であるがゆえに、かえって{見落|みお}とすものがあるからだ。 // El juicio de los expertos no siempre es acertado, porque precisamente por saber mucho hay cosas que se les escapan.
ある{工場|こうじょう}で、{長年|ながねん}{原因|げんいん}のわからなかった{不|ふ}{具合|ぐあい}を{見|み}つけたのは、{入社|にゅうしゃ}したばかりの{若者|わかもの}だった。 // En una fábrica, quien descubrió un defecto cuya causa se desconocía desde hacía años fue un joven recién llegado.
{彼|かれ}は「なぜこの{順番|じゅんばん}で{作業|さぎょう}するのですか」と{尋|たず}ねたにすぎない。だが、その{問|と}いに{答|こた}えられる{者|もの}は{一人|ひとり}もいなかった。 // Él se limitó a preguntar: «¿Por qué se trabaja en este orden?». Pero nadie supo responder.
{慣|な}れは{仕事|しごと}を{速|はや}くする{反面|はんめん}、{疑|うたが}う{力|ちから}を{奪|うば}う。{素人|しろうと}の{素朴|そぼく}な{問|と}いを{笑|わら}わずに{受け止|うけと}められるかどうかに、{組織|そしき}の{力|ちから}が{問|と}われている。 // La costumbre agiliza el trabajo, pero a cambio nos quita la capacidad de dudar. La fuerza de una organización se demuestra en si sabe acoger sin reírse la pregunta ingenua del profano.
?{若者|わかもの}が{不|ふ}{具合|ぐあい}を{見|み}つけられたのはなぜか。 // {当たり前|あたりまえ}とされていたことを{疑|うたが}ったから // {専門|せんもん}{的|てき}な{知識|ちしき}が{豊富|ほうふ}だったから // {長年|ながねん}その{工場|こうじょう}で{働|はたら}いていたから // {先輩|せんぱい}に{答|こた}えを{教|おそ}わったから // Preguntó por el orden del trabajo, que nadie se cuestionaba.
?{筆者|ひっしゃ}は「{慣|な}れ」についてどう{述|の}べているか。 // {長所|ちょうしょ}もあるが、{疑|うたが}う{力|ちから}を{失|うしな}わせる // {仕事|しごと}を{遅|おそ}くするだけのものだ // {専門家|せんもんか}には{必要|ひつよう}のないものだ // {若者|わかもの}ほど{慣|な}れるのが{早|はや}い // «仕事を速くする反面、疑う力を奪う»: una ventaja y un inconveniente.
?{組織|そしき}にとって{大切|たいせつ}なことは{何|なん}だと{言|い}っているか。 // {単純|たんじゅん}な{質問|しつもん}にも{耳|みみ}を{傾|かたむ}けること // {専門家|せんもんか}だけに{判断|はんだん}を{任|まか}せること // {作業|さぎょう}の{順番|じゅんばん}を{変|か}えないこと // {若者|わかもの}を{多|おお}く{採用|さいよう}すること // «素朴な問いを笑わずに受け止められるかどうか».
#L // {祭|まつ}りの{担|にな}い{手|て} // Quienes sostienen la fiesta
{過疎|かそ}{化|か}が{進|すす}む{山|やま}あいの{集落|しゅうらく}で、{三百年|さんびゃくねん}{続|つづ}いた{祭|まつ}りが{存|そん}{続|ぞく}の{危機|きき}にあった。みこしを{担|かつ}ぐ{若者|わかもの}がいないのである。 // En una aldea de montaña cada vez más despoblada, una fiesta de trescientos años estaba en peligro de desaparecer: no quedaban jóvenes para llevar el mikoshi.
{外部|がいぶ}から{参加者|さんかしゃ}を{募|つの}る{案|あん}が{出|で}たとき、{長|ちょう}{老|ろう}たちは「よそ{者|もの}に{任|まか}せるくらいなら、やめたほうがましだ」と{反対|はんたい}した。 // Cuando se propuso buscar participantes de fuera, los ancianos se opusieron: «Antes que dejarla en manos de forasteros, mejor suprimirla».
それを{覆|くつがえ}したのは、{村|むら}で{最|さい}{高齢|こうれい}の{女性|じょせい}の{一言|ひとこと}だった。「{昔|むかし}は{女|おんな}も{担|かつ}げなかった。{祭|まつ}りはずっと{変|か}わってきたんだよ」。 // Lo que les hizo cambiar fue una frase de la mujer más anciana del pueblo: «Antes tampoco podíamos llevarlo las mujeres. La fiesta siempre ha ido cambiando».
{今年|ことし}、みこしは{県|けん}{外|がい}の{学生|がくせい}と{村人|むらびと}の{肩|かた}に{担|かつ}がれて{坂|さか}を{上|のぼ}った。{伝統|でんとう}を{守|まも}るとは、{形|かたち}を{固定|こてい}することではないのだろう。 // Este año el mikoshi subió la cuesta a hombros de estudiantes de otras prefecturas y gente del pueblo. Proteger la tradición no debe de consistir en dejar fija su forma.
?{長|ちょう}{老|ろう}たちが{初|はじ}めに{反対|はんたい}したのはなぜか。 // {村|むら}の{外|そと}の{人|ひと}に{任|まか}せたくなかったから // {祭|まつ}りに{費用|ひよう}がかかりすぎるから // {女性|じょせい}の{参加|さんか}を{認|みと}めたくなかったから // {若者|わかもの}が{危険|きけん}な{目|め}にあうから // «よそ者に任せるくらいなら、やめたほうがまし».
?{最|さい}{高齢|こうれい}の{女性|じょせい}の{発言|はつげん}の{意図|いと}は{何|なに}か。 // {祭|まつ}りはこれまでも{変化|へんか}してきたと{伝|つた}えること // {祭|まつ}りをやめるべきだと{訴|うった}えること // {女性|じょせい}だけでみこしを{担|かつ}ぎたいと{頼|たの}むこと // {昔|むかし}の{祭|まつ}りに{戻|もど}すよう{求|もと}めること // Recuerda que la fiesta ya había cambiado antes, por ejemplo al admitir a las mujeres.
?{筆者|ひっしゃ}は{伝統|でんとう}を{守|まも}ることをどう{考|かんが}えているか。 // {形|かたち}を{変|か}えながら{続|つづ}けていくことでもある // {昔|むかし}の{形|かたち}をそのまま{残|のこ}すことである // {村人|むらびと}だけで{行|おこな}うことである // {外部|がいぶ}の{人|ひと}に{任|まか}せきることである // «形を固定することではないのだろう».
#L // {記録|きろく}と{記憶|きおく} // Registro y recuerdo
{旅先|たびさき}で、{景色|けしき}を{見|み}るより{先|さき}にカメラを{構|かま}えている{自分|じぶん}に{気|き}づき、{苦笑|くしょう}したことがある。 // Una vez, de viaje, me sorprendí apuntando con la cámara antes de mirar el paisaje, y no pude evitar una sonrisa amarga.
{写真|しゃしん}は{確|たし}かに{正確|せいかく}である。だが、{写|うつ}した{瞬間|しゅんかん}に{安心|あんしん}してしまい、{目|め}の{前|まえ}のものを{味|あじ}わわずに{立ち去|たちさ}ることになりかねない。 // La fotografía es sin duda exacta. Pero al disparar nos quedamos tranquilos y corremos el riesgo de irnos sin haber saboreado lo que teníamos delante.
{一方|いっぽう}、{記憶|きおく}は{時|とき}とともに{薄|うす}れ、ゆがみもする。それでも、{風|かぜ}の{冷|つめ}たさや、{隣|となり}にいた{人|ひと}の{笑い声|わらいごえ}を{留|とど}めているのは{記憶|きおく}のほうだ。 // El recuerdo, en cambio, se desvanece y hasta se deforma con el tiempo. Y aun así, es él quien conserva el frío del viento o la risa de quien estaba al lado.
{正確|せいかく}な{記録|きろく}と{不確|ふたし}かな{記憶|きおく}。{後者|こうしゃ}をあてにならないと{切り捨|きりす}てる{気|き}には、どうしてもなれない。 // El registro exacto y el recuerdo incierto. Por más que lo intento, no soy capaz de descartar el segundo por poco fiable.
?{筆者|ひっしゃ}が{苦笑|くしょう}したのはなぜか。 // {景色|けしき}を{見|み}ずに{撮|と}ろうとしていたから // カメラが{壊|こわ}れていたから // {写真|しゃしん}が{下手|へた}だったから // {景色|けしき}が{期待|きたい}{外|はず}れだったから // Se dio cuenta de que preparaba la cámara antes de mirar.
?{写真|しゃしん}の{問題|もんだい}{点|てん}として{挙|あ}げられているのは{何|なに}か。 // {撮|と}っただけで{満足|まんぞく}してしまうこと // {色|いろ}が{正確|せいかく}に{写|うつ}らないこと // {時間|じかん}がたつとゆがむこと // {人|ひと}の{顔|かお}が{写|うつ}らないこと // «写した瞬間に安心してしまい、…味わわずに立ち去る».
?「{後者|こうしゃ}」とは{何|なに}を{指|さ}すか。 // {記憶|きおく} // {記録|きろく} // {写真|しゃしん} // {旅行|りょこう} // De «正確な記録と不確かな記憶», el segundo es el recuerdo (記憶).
#L // {便利|べんり}さの{代償|だいしょう} // El precio de la comodidad
{自動|じどう}{翻訳|ほんやく}の{進歩|しんぽ}は{目覚|めざ}ましい。{外国語|がいこくご}を{学|まな}ぶ{意味|いみ}はもはや{失|うしな}われたと{言|い}い{切|き}る{者|もの}さえいる。 // El avance de la traducción automática es asombroso. Incluso hay quien afirma que aprender idiomas ya no tiene sentido.
なるほど、{道|みち}を{尋|たず}ねたり、{商品|しょうひん}の{説明|せつめい}を{読|よ}んだりするぶんには、{機械|きかい}に{頼|たよ}って{差し支|さしつか}えあるまい。 // Ciertamente, para preguntar una dirección o leer la descripción de un producto no habrá inconveniente en confiar en la máquina.
とはいえ、{言語|げんご}を{学|まな}ぶことは、{単|たん}に{言葉|ことば}を{置|お}き{換|か}える{技術|ぎじゅつ}を{身|み}につけることにとどまらない。 // Con todo, aprender una lengua no se limita a adquirir la técnica de sustituir unas palabras por otras.
「{木漏れ日|こもれび}」という{語|かたり}を{知|し}ったその{日|ひ}から、{私|わたし}の{目|め}には、{葉|は}の{間|あいだ}から{差|さ}す{光|ひかり}が{一|ひと}つのまとまりとして{映|うつ}るようになった。 // Desde el día en que conocí la palabra «komorebi», la luz que se filtra entre las hojas aparece ante mis ojos como una sola cosa.
{言葉|ことば}を{覚|おぼ}えるとは、{世界|せかい}の{見|み}え{方|かた}が{増|ふ}えることなのだ。それは、いかに{優|すぐ}れた{機械|きかい}といえども、{代|か}わりに{経験|けいけん}してはくれない。 // Aprender palabras es ganar formas de ver el mundo. Y eso ninguna máquina, por excelente que sea, puede vivirlo por nosotros.
?{筆者|ひっしゃ}は{自動|じどう}{翻訳|ほんやく}についてどう{考|かんが}えているか。 // {実用的|じつようてき}な{場面|ばめん}では{使|つか}ってもよい // {決|けっ}して{使|つか}うべきではない // {外国語|がいこくご}{学習|がくしゅう}を{不要|ふよう}にした // まだ{役に立|やくにた}つ{段階|だんかい}ではない // «機械に頼って差し支えあるまい»: para usos prácticos no hay problema.
?「{木漏れ日|こもれび}」の{例|れい}は{何|なに}を{説明|せつめい}するためのものか。 // {言葉|ことば}が{物|もの}の{見方|みかた}を{変|か}えること // {日本語|にほんご}の{発音|はつおん}が{難|むずか}しいこと // {翻訳|ほんやく}には{誤|あやま}りが{多|おお}いこと // {自然|しぜん}が{減|へ}っていること // Al conocer la palabra, empezó a percibir esa luz como una unidad.
?{筆者|ひっしゃ}によると、{機械|きかい}にできないことは{何|なに}か。 // {学|まな}ぶ{人|ひと}に{代|か}わって{経験|けいけん}すること // {言葉|ことば}を{別|べつ}の{言葉|ことば}に{置|お}き{換|か}えること // {商品|しょうひん}の{説明|せつめい}を{訳|やく}すこと // {道|みち}の{聞|き}き{方|かた}を{教|おし}えること // «代わりに経験してはくれない».
#L // {謝罪|しゃざい}の{作法|さほう} // El arte de disculparse
{不|ふ}{祥|しょう}{事|じ}のたびに、{企業|きぎょう}の{幹部|かんぶ}が{並|なら}んで{頭|あたま}を{下|さ}げる{映像|えいぞう}が{流|なが}れる。もはや{見|み}{慣|な}れた{光景|こうけい}と{言|い}ってよい。 // Con cada escándalo se emiten imágenes de los directivos inclinando la cabeza en fila. Puede decirse que es ya una escena habitual.
しかし、{深々|ふかぶか}とした{礼|れい}とは{裏|うら}{腹|はら}に、「{誤解|ごかい}を{招|まね}いたのであれば{遺憾|いかん}である」といった{言い回|いいまわ}しが{多|た}{用|よう}される。 // Pero, en contraste con esas profundas reverencias, abundan giros como «si hemos dado lugar a malentendidos, lo lamentamos».
この{表現|ひょうげん}は、{過|あやま}ちを{認|みと}めているようでいて、その{実|み}、{受|う}け{手|て}の{誤解|ごかい}のせいにしているに{等|ひと}しい。 // Esa expresión parece reconocer el error, pero en realidad equivale a culpar al malentendido de quien la recibe.
{何|なに}を{誤|あやま}り、{今後|こんご}どう{改|あらた}めるのか。それを{自|みずか}らの{言葉|ことば}で{語|かた}らない{限|かぎ}り、いくら{頭|あたま}を{下|さ}げたところで{信頼|しんらい}は{戻|もど}らない。 // ¿En qué se ha errado y cómo se corregirá? Mientras no lo digan con sus propias palabras, la confianza no volverá por mucho que inclinen la cabeza.
?{筆者|ひっしゃ}は「{誤解|ごかい}を{招|まね}いたのであれば{遺憾|いかん}である」という{表現|ひょうげん}をどう{見|み}ているか。 // {責任|せきにん}を{相手|あいて}に{押|お}しつけている // {誠意|せいい}が{十分|じゅうぶん}に{伝|つた}わる // {丁寧|ていねい}で{模範|もはん}{的|てき}である // {意味|いみ}が{難|むずか}しくて{伝|つた}わらない // «受け手の誤解のせいにしているに等しい».
?{信頼|しんらい}を{取り戻|とりもど}すために{必要|ひつよう}なことは{何|なに}か。 // {誤|あやま}りと{改善|かいぜん}{策|さく}を{自分|じぶん}の{言葉|ことば}で{述|の}べること // より{深|ふか}く{頭|あたま}を{下|さ}げること // {映像|えいぞう}を{流|なが}さないようにすること // {幹部|かんぶ}を{全員|ぜんいん}{交代|こうたい}させること // «それを自らの言葉で語らない限り、…信頼は戻らない».
?「{裏|うら}{腹|はら}に」の{意味|いみ}に{最|もっと}も{近|ちか}いものはどれか。 // {反対|はんたい}に // {同時|どうじ}に // {当然|とうぜん} // {一緒|いっしょ}に // 〜とは裏腹に = «al contrario de». La reverencia y las palabras no concuerdan.
#L // {都市|とし}の{闇|やみ} // La oscuridad de la ciudad
{夜|よる}の{東京|とうきょう}を{上空|じょうくう}から{眺|なが}めると、{光|ひかり}の{海|うみ}が{果|は}てしなく{広|ひろ}がっている。{繁栄|はんえい}の{象徴|しょうちょう}と{受け取|うけと}る{向|む}きもあろう。 // Al contemplar Tokio de noche desde el cielo, un mar de luz se extiende sin fin. Habrá quien lo tome como símbolo de prosperidad.
だが、{過剰|かじょう}な{照明|しょうめい}は{星空|ほしぞら}を{奪|うば}うばかりか、{渡|わた}り{鳥|どり}の{方向|ほうこう}{感覚|かんかく}を{狂|くる}わせ、{人|ひと}の{眠|ねむ}りをも{浅|あさ}くすると{指摘|してき}されている。 // Pero se señala que el exceso de iluminación no solo nos roba el cielo estrellado, sino que desorienta a las aves migratorias y hace más ligero el sueño humano.
{防|ぼう}{犯|はん}のために{明|あ}かりは{欠|か}かせないという{反論|はんろん}もある。もっともな{意見|いけん}だが、{明|あか}るさと{安全|あんぜん}は{必|かなら}ずしも{比例|ひれい}しない。 // También se objeta que la luz es imprescindible para la seguridad. Es una opinión razonable, pero claridad y seguridad no siempre van en proporción.
まぶしい{光|ひかり}は{濃|こ}い{影|かげ}を{生|う}み、かえって{人|ひと}の{姿|すがた}を{見|み}えにくくすることもあるからだ。{必要|ひつよう}な{場所|ばしょ}を、{必要|ひつよう}なだけ{照|て}らす。その{知恵|ちえ}が{求|もと}められている。 // Porque una luz deslumbrante crea sombras densas y a veces dificulta ver a las personas. Iluminar donde hace falta y solo lo que hace falta: esa es la sensatez que se necesita.
?{過剰|かじょう}な{照明|しょうめい}の{影響|えいきょう}として{挙|あ}げられていないものはどれか。 // {電気|でんき}{料金|りょうきん}が{上|あ}がること // {星|ほし}が{見|み}えなくなること // {鳥|とり}が{方向|ほうこう}を{誤|あやま}ること // {眠|ねむ}りが{浅|あさ}くなること // El texto habla de estrellas, aves y sueño, pero no del coste de la luz.
?「{明|あか}るさと{安全|あんぜん}は{必|かなら}ずしも{比例|ひれい}しない」のはなぜか。 // {強|つよ}い{光|ひかり}が{見|み}えにくい{影|かげ}を{作|つく}るから // {明|あ}かりはすぐ{壊|こわ}れるから // {犯罪|はんざい}は{昼|ひる}に{多|おお}いから // {鳥|とり}が{光|ひかり}に{集|あつ}まるから // «まぶしい光は濃い影を生み、…人の姿を見えにくくする».
?{筆者|ひっしゃ}の{立場|たちば}に{最|もっと}も{近|ちか}いものはどれか。 // {照明|しょうめい}は{適切|てきせつ}な{量|りょう}に{抑|おさ}えるべきだ // {夜|よる}の{照明|しょうめい}はすべて{消|け}すべきだ // {町|まち}をさらに{明|あか}るくすべきだ // {照明|しょうめい}の{問題|もんだい}は{防|ぼう}{犯|はん}と{関係|かんけい}がない // «必要な場所を、必要なだけ照らす»: ni todo ni nada.
#L // {職人|しょくにん}の{手|て} // Las manos del artesano
{木工|もっこう}{職人|しょくにん}の{祖父|そふ}は、{弟子|でし}に{技術|ぎじゅつ}を{言葉|ことば}で{教|おし}えることをほとんどしなかった。「{見|み}て{盗|ぬす}め」が{口癖|くちぐせ}だった。 // Mi abuelo, ebanista, casi nunca enseñaba la técnica a sus aprendices con palabras. «Mira y róbalo» era su muletilla.
{幼|おさな}い{私|わたし}には、{不親切|ふしんせつ}の{極|きわ}みとしか{思|おも}えなかった。{教|おし}えれば{早|はや}く{覚|おぼ}えるものを、なぜ{遠|とお}{回|まわ}りさせるのか。 // A mí, de niño, me parecía el colmo de la desconsideración. Si explicándolo aprenderían antes, ¿por qué hacerles dar un rodeo?
{後|こう}{年|ねん}、{自分|じぶん}でかんなを{握|にぎ}ってみて、ようやく{得|とく}{心|しん}がいった。{刃|は}の{当|あ}たる{角度|かくど}も{力|ちから}の{抜|ぬ}き{具合|ぐあい}も、{木|き}によって、{日|ひ}によって{違|ちが}うのである。 // Años después, al empuñar yo mismo el cepillo, por fin lo entendí. El ángulo de la cuchilla y cuánto aflojar la fuerza cambian según la madera y según el día.
{言葉|ことば}にした{途端|とたん}にこぼれ{落|お}ちてしまうものがある。{祖父|そふ}は{教|おし}えなかったのではない。{言葉|ことば}では{教|おし}えられないと{知|し}っていたのだ。 // Hay cosas que se escapan en cuanto se ponen en palabras. No es que mi abuelo no enseñara: sabía que con palabras no se podía enseñar.
?{幼|おさな}いころ、{筆者|ひっしゃ}は{祖父|そふ}の{教|おし}え{方|かた}をどう{思|おも}っていたか。 // {弟子|でし}に{対|たい}して{冷|つめ}たい // とても{効率|こうりつ}がよい // {言葉|ことば}が{難|むずか}しすぎる // {弟子|でし}に{甘|あま}すぎる // «不親切の極みとしか思えなかった»: le parecía desconsiderado.
?{筆者|ひっしゃ}が{祖父|そふ}を{理解|りかい}したきっかけは{何|なに}か。 // {自分|じぶん}で{道具|どうぐ}を{使|つか}ってみたこと // {祖父|そふ}から{手紙|てがみ}をもらったこと // {弟子|でし}の{話|はなし}を{聞|き}いたこと // {本|ほん}で{技術|ぎじゅつ}を{学|まな}んだこと // «自分でかんなを握ってみて、ようやく得心がいった».
?{祖父|そふ}が{言葉|ことば}で{教|おし}えなかった{本当|ほんとう}の{理由|りゆう}は{何|なに}か。 // {技術|ぎじゅつ}は{言葉|ことば}では{伝|つた}えきれないから // {弟子|でし}を{信用|しんよう}していなかったから // {話|はな}すのが{苦手|にがて}だったから // {技術|ぎじゅつ}を{秘密|ひみつ}にしたかったから // «言葉では教えられないと知っていたのだ».
#E // {取引|とりひき}{先|さき}との{交渉|こうしょう} // Negociación con un cliente
Cliente: {今回|こんかい}のお{見積|みつ}もりですが、{率直|そっちょく}に{申し上|もうしあ}げて、{予算|よさん}を{一割|いちわり}ほど{上|うわ}{回|まわ}っておりまして。 // Sobre este presupuesto, si le soy franco, supera el nuestro en torno a un diez por ciento.
Proveedora: {原|げん}{材料|ざいりょう}の{高騰|こうとう}もあり、{単|たん}{価|か}を{下|さ}げるのは{正直|しょうじき}なところ{厳|きび}しい{状況|じょうきょう}です。 // Con la subida de las materias primas, la verdad es que nos resulta difícil bajar el precio unitario.
Cliente: では、{納|のう}{期|き}を{一|いっ}か{月|げつ}{延|の}ばすという{条件|じょうけん}ではいかがでしょう。{急|いそ}ぎの{案|あん}{件|けん}ではありませんので。 // ¿Y con la condición de ampliar un mes el plazo de entrega? No es un encargo urgente.
Proveedora: なるほど、それでしたら{人|じん}{件|けん}{費|ひ}を{抑|おさ}えられます。{五|ご}{分|ぶ}{程度|ていど}なら{歩み寄|あゆみよ}れるかと{存|ぞん}じます。 // Ya veo, así podríamos contener los costes de personal. Creo que podríamos acercarnos en torno a un cinco por ciento.
Cliente: {残|のこ}りはこちらで{調整|ちょうせい}いたします。その{線|せん}で{社|しゃ}に{持|も}ち{帰|かえ}らせてください。 // El resto lo ajustaremos nosotros. Permítame llevar la propuesta a la empresa en esos términos.
?{値下|ねさ}げを{可能|かのう}にした{条件|じょうけん}は{何|なに}か。 // {納|のう}{期|き}を{延|の}ばすこと // {注文|ちゅうもん}の{数|かず}を{増|ふ}やすこと // {材料|ざいりょう}を{変|か}えること // {前払|まえばら}いにすること // Con un mes más de plazo bajan los costes de personal.
?{男|おとこ}の{人|ひと}はこの{後|あと}、どうするか。 // {会社|かいしゃ}で{検討|けんとう}する // その{場|ば}で{契約|けいやく}する // {他|ほか}の{会社|かいしゃ}に{頼|たの}む // {計画|けいかく}を{中止|ちゅうし}する // «社に持ち帰らせてください»: lo consultará en su empresa.
#E // {講演|こうえん}「{聞|き}く{力|ちから}」 // Conferencia: saber escuchar
Conferenciante: {聞|き}き{上手|じょうず}と{言|い}われる{人|ひと}は、{相|あい}づちがうまい{人|ひと}だと{思|おも}われがちです。 // Se suele creer que quien sabe escuchar es quien sabe asentir bien.
Conferenciante: ところが、{相談|そうだん}に{来|き}た{方|かた}に{後|あと}から{伺|うかが}うと、{心|こころ}に{残|のこ}ったのは、{相手|あいて}が{黙|だま}っていた{時間|じかん}だとおっしゃるんですね。 // Sin embargo, cuando pregunto después a quienes han venido a pedir consejo, me dicen que lo que recuerdan es el rato en que el otro estuvo callado.
Conferenciante: {沈黙|ちんもく}は{気|き}まずいものです。つい{何|なに}か{言|い}って{埋|う}めたくなる。でも、そこで{待|ま}ってもらえると、{人|ひと}は{自分|じぶん}の{本当|ほんとう}の{言葉|ことば}を{探|さが}し{始|はじ}めるのです。 // El silencio es incómodo y uno tiende a llenarlo diciendo algo. Pero, si alguien nos espera ahí, empezamos a buscar nuestras verdaderas palabras.
Conferenciante: {聞|き}く{力|ちから}とは、つまるところ、{待|ま}つ{力|ちから}ではないでしょうか。 // La capacidad de escuchar, a fin de cuentas, ¿no será la capacidad de esperar?
?{相談|そうだん}に{来|き}た{人|ひと}の{心|こころ}に{残|のこ}ったものは{何|なに}か。 // {相手|あいて}が{黙|だま}って{待|ま}っていた{時間|じかん} // {相手|あいて}の{上手|じょうず}な{相|あい}づち // {相手|あいて}の{的確|てきかく}な{助言|じょげん} // {相手|あいて}の{優|やさ}しい{笑顔|えがお} // «心に残ったのは、相手が黙っていた時間».
?{話|はなし}の{要点|ようてん}は{何|なに}か。 // {沈黙|ちんもく}を{待|ま}てることが{聞|き}く{力|ちから}だ // {相|あい}づちを{練習|れんしゅう}するべきだ // {沈黙|ちんもく}はできるだけ{避|さ}けるべきだ // {相談|そうだん}には{早|はや}く{答|こた}えるべきだ // «聞く力とは、つまるところ、待つ力».
#E // {古民家|こみんか}の{保存|ほぞん} // Conservar una casa antigua
Arquitecta: この{古民家|こみんか}、{市|し}が{取|と}り{壊|こわ}す{方針|ほうしん}だそうですね。 // Dicen que el ayuntamiento tiene intención de derribar esta casa antigua.
Historiador: ええ。{耐|たい}{震|しん}{工事|こうじ}に{費用|ひよう}がかかりすぎるというのが{市|し}の{言|い}い{分|ぶん}です。 // Sí. El ayuntamiento alega que la obra antisísmica cuesta demasiado.
Arquitecta: {一度|いちど}に{全部|ぜんぶ}{直|なお}そうとするから{高|たか}くなるんです。{使|つか}う{部分|ぶぶん}から{段階|だんかい}{的|てき}に{補強|ほきょう}すれば、{費用|ひよう}はかなり{抑|おさ}えられますよ。 // Sale caro porque quieren arreglarlo todo de una vez. Si se refuerza por fases, empezando por lo que se use, el coste baja bastante.
Historiador: それは{心強|こころづよ}い。ただ、{使い道|つかいみち}が{決|き}まらないことには、{市|し}も{首|くび}を{縦|たて}に{振|ふ}らないでしょう。 // Eso me anima. Pero mientras no se decida para qué se usará, el ayuntamiento no dará el sí.
Arquitecta: でしたら、まず{住民|じゅうみん}の{方|かた}に{使|つか}い{方|かた}の{案|あん}を{募|つの}りませんか。{図|ず}{面|めん}は{私|わたし}が{用意|ようい}します。 // Entonces, ¿por qué no pedimos primero ideas de uso a los vecinos? De los planos me encargo yo.
?{市|し}が{取|と}り{壊|こわ}そうとしている{理由|りゆう}は{何|なに}か。 // {補強|ほきょう}の{費用|ひよう}が{高|たか}いこと // {住民|じゅうみん}が{反対|はんたい}していること // {新|あたら}しい{道路|どうろ}を{作|つく}ること // {所有|しょゆう}{者|しゃ}がいないこと // «耐震工事に費用がかかりすぎる».
?{二人|ふたり}はまず{何|なに}をすることにしたか。 // {住民|じゅうみん}から{活用|かつよう}の{案|あん}を{集|あつ}める // すぐに{補強|ほきょう}{工事|こうじ}を{始|はじ}める // {市|し}に{費用|ひよう}を{払|はら}う // {建物|たてもの}を{別|べつ}の{場所|ばしょ}に{移|うつ}す // «まず住民の方に使い方の案を募りませんか».
#E // ニュース{解説|かいせつ} // Análisis de la actualidad
Presentadora: {地方|ちほう}の{書店|しょてん}が{相|あい}{次|つ}いで{姿|すがた}を{消|け}しています。{背景|はいけい}には{何|なに}があるのでしょうか。 // Las librerías de provincias desaparecen una tras otra. ¿Qué hay detrás?
Experto: {通信|つうしん}{販売|はんばい}の{普及|ふきゅう}が{主|おも}な{原因|げんいん}とされますが、それだけでは{説明|せつめい}がつきません。{雑誌|ざっし}の{売り上|うりあ}げの{落ち込|おちこ}みが{実|じつ}は{大|おお}きいんです。 // Se considera causa principal la venta por internet, pero no basta para explicarlo. La caída de ventas de las revistas pesa mucho en realidad.
Presentadora: {雑誌|ざっし}ですか。 // ¿Las revistas?
Experto: {小|ちい}さな{書店|しょてん}ほど、{毎週|まいしゅう}{売|う}れる{雑誌|ざっし}の{利益|りえき}で{本|ほん}を{並|なら}べてきました。その{土台|どだい}が{崩|くず}れたわけです。 // Cuanto más pequeña la librería, más dependía del beneficio semanal de las revistas para poder tener libros. Esa base se ha hundido.
Presentadora: {生|い}き{残|のこ}る{道|みち}はありますか。 // ¿Hay forma de sobrevivir?
Experto: {喫茶|きっさ}や{催|もよお}しを{組み合|くみあ}わせ、{本|ほん}と{出会|であ}う{場所|ばしょ}そのものを{価値|かち}にする{店|みせ}が、{少|すこ}しずつ{成果|せいか}を{上|あ}げています。 // Las que combinan cafetería y actividades y convierten en valor el propio lugar donde se descubren libros van obteniendo resultados poco a poco.
?{専門家|せんもんか}が{特|とく}に{強調|きょうちょう}している{原因|げんいん}は{何|なに}か。 // {雑誌|ざっし}が{売|う}れなくなったこと // {通信|つうしん}{販売|はんばい}が{広|ひろ}がったこと // {本|ほん}の{値段|ねだん}が{上|あ}がったこと // {読書|どくしょ}をする{人|ひと}が{増|ふ}えたこと // La venta por internet influye, pero él subraya «雑誌の売り上げの落ち込み».
?{成果|せいか}を{上|あ}げているのはどのような{書店|しょてん}か。 // {場所|ばしょ}としての{魅力|みりょく}を{高|たか}めた{店|みせ} // {雑誌|ざっし}を{増|ふ}やした{店|みせ} // {値引|ねび}きをした{店|みせ} // {店|みせ}を{閉|と}じて{通信|つうしん}{販売|はんばい}にした{店|みせ} // «本と出会う場所そのものを価値にする店».
#E // {大学|だいがく}の{研究|けんきゅう}{室|しつ}で // En el despacho de la universidad
Estudiante de Historia: {先生|せんせい}、{論文|ろんぶん}の{構成|こうせい}を{見|み}ていただけますか。 // Profesora, ¿podría ver la estructura de mi trabajo?
Profesora: {着|ちゃく}{眼|がん}{点|てん}は{悪|わる}くないですね。ただ、{資料|しりょう}の{紹介|しょうかい}に{紙|し}{幅|ふく}を{割|さ}きすぎて、あなた{自身|じしん}の{主張|しゅちょう}が{埋|うず}もれています。 // El enfoque no está mal. Pero dedica tanto espacio a presentar las fuentes que su propia tesis queda enterrada.
Estudiante de Historia: {資料|しりょう}が{面白|おもしろ}くて、つい{全部|ぜんぶ}{入|い}れたくなってしまって。 // Las fuentes son tan interesantes que me entran ganas de meterlas todas.
Profesora: {気持|きも}ちはわかりますが、{何|なに}を{捨|す}てるかで{論文|ろんぶん}の{質|しつ}は{決|き}まります。{結論|けつろん}に{関|かか}わらないものは、{思い切|おもいき}って{削|けず}りなさい。 // Le entiendo, pero la calidad de un trabajo la decide lo que se descarta. Elimine sin miedo lo que no tenga que ver con la conclusión.
Estudiante de Historia: はい。{結論|けつろん}から{逆|ぎゃく}にたどって、{必要|ひつよう}な{資料|しりょう}を{選|えら}び{直|なお}してみます。 // Sí. Partiré de la conclusión hacia atrás y volveré a elegir las fuentes necesarias.
?{先生|せんせい}が{指摘|してき}した{問題|もんだい}{点|てん}は{何|なに}か。 // {自分|じぶん}の{主張|しゅちょう}が{目立|めだ}たないこと // {資料|しりょう}が{足|た}りないこと // {着|ちゃく}{眼|がん}{点|てん}が{古|ふる}いこと // {結論|けつろん}が{間違|まちが}っていること // «あなた自身の主張が埋もれています».
?{学生|がくせい}はこれから{何|なに}をするか。 // {結論|けつろん}に{必要|ひつよう}な{資料|しりょう}だけを{残|のこ}す // {新|あたら}しい{資料|しりょう}を{探|さが}しに{行|い}く // {論文|ろんぶん}のテーマを{変|か}える // {資料|しりょう}をすべて{紹介|しょうかい}する // «結論から逆にたどって、必要な資料を選び直してみます».
#E // {落語家|らくごか}へのインタビュー // Entrevista a un narrador de rakugo
Reportera: {同|おな}じ{話|はなし}を{何|なん}{百|びゃっ}{回|かい}も{演|えん}じて、{飽|あ}きることはありませんか。 // Después de contar la misma historia cientos de veces, ¿no se aburre?
Narrador de rakugo: それがないんですよ。お{客|きゃく}{様|さま}が{違|ちが}えば、{間|あいだ}の{取|と}り{方|かた}も{笑|わら}いの{起|お}こる{所|ところ}も{変|か}わりますから。 // Pues no. Si el público es distinto, cambian las pausas y el momento en que surge la risa.
Reportera: うまくいかない{日|ひ}もあるのでしょうか。 // ¿Hay días en que no sale bien?
Narrador de rakugo: しょっちゅうです。{若|わか}いころは{客|きゃく}のせいにしていましたがね。{今|いま}は、{受|う}けない{日|ひ}こそ{勉強|べんきょう}だと{思|おも}っています。 // Constantemente. De joven le echaba la culpa al público. Ahora pienso que los días sin risas son los que enseñan.
Narrador de rakugo: {話|はなし}は{私|わたし}のものじゃない。お{客|きゃく}{様|さま}と{一緒|いっしょ}に、その{晩|ばん}だけのものを{作|つく}っているんです。 // Las historias no son mías. Junto con el público, creamos algo que solo existe esa noche.
?この{人|ひと}が{飽|あ}きないのはなぜか。 // {客|きゃく}によって{毎|まい}{回|かい}{違|ちが}うものになるから // {新|あたら}しい{話|はなし}を{次々|つぎつぎ}に{作|つく}るから // {演|えん}じる{回数|かいすう}が{少|すく}ないから // {客|きゃく}がいつも{笑|わら}ってくれるから // «お客様が違えば、間の取り方も笑いの起こる所も変わります».
?うまくいかない{日|ひ}について、{今|いま}はどう{考|かんが}えているか。 // {学|まな}ぶための{機会|きかい}だ // {客|きゃく}に{責任|せきにん}がある // {仕事|しごと}をやめる{理由|りゆう}になる // めったにないことだ // «受けない日こそ勉強だ». Lo de culpar al público era de joven.
#E // {避難|ひなん}{訓練|くんれん}の{放送|ほうそう} // Megafonía de un simulacro
Megafonía: ただいまより、{地震|じしん}を{想定|そうてい}した{避難|ひなん}{訓練|くんれん}を{実施|じっし}いたします。{実際|じっさい}の{災害|さいがい}ではございません。 // A continuación realizaremos un simulacro de evacuación por terremoto. No se trata de una emergencia real.
Megafonía: {係|かかり}{員|いん}の{指示|しじ}があるまで、{頭|あたま}を{保護|ほご}し、その{場|ば}で{待機|たいき}してください。{慌|あわ}てて{出口|でぐち}に{向|む}かうのは{大変|たいへん}{危険|きけん}です。 // Hasta que el personal lo indique, protéjanse la cabeza y esperen donde están. Es muy peligroso precipitarse hacia la salida.
Megafonía: {避難|ひなん}の{際|さい}はエレベーターを{使用|しよう}せず、{階段|かいだん}をご{利用|りよう}ください。 // Al evacuar, no usen los ascensores: utilicen las escaleras.
Megafonía: お{体|からだ}の{不自由|ふじゆう}な{方|かた}には{係|かかり}{員|いん}が{付き添|つきそ}います。お{近|ちか}くの{方|かた}は、お{手伝|てつだ}いが{必要|ひつよう}な{方|かた}がいらっしゃいましたら、{係|かかり}{員|いん}までお{声|こえ}がけください。 // El personal acompañará a las personas con movilidad reducida. Si ven cerca a alguien que necesite ayuda, avisen al personal.
?{放送|ほうそう}を{聞|き}いた{人|ひと}は、まず{何|なに}をすべきか。 // {頭|あたま}を{守|まも}ってその{場|ば}で{待|ま}つ // すぐに{出口|でぐち}へ{向|む}かう // エレベーターで{下|お}りる // {係|かかり}{員|いん}に{電話|でんわ}をする // «頭を保護し、その場で待機してください».
?{助|たす}けが{必要|ひつよう}な{人|ひと}を{見|み}つけたらどうするか。 // {係|かかり}{員|いん}に{知|し}らせる // {自分|じぶん}で{外|そと}に{運|はこ}ぶ // {階段|かいだん}で{待|ま}たせる // {放送|ほうそう}を{待|ま}つ // «係員までお声がけください».
#E // {地方|ちほう}{移住|いじゅう}の{本音|ほんね} // La verdad sobre mudarse al campo
Yumi: {田舎|いなか}に{移|うつ}って{一年|いちねん}だよね。{憧|あこが}れの{暮|く}らし、どう？ // Ya llevas un año en el campo, ¿no? ¿Qué tal la vida soñada?
Aya: {正直|しょうじき}、{最初|さいしょ}の{半年|はんとし}は{後悔|こうかい}の{連続|れんぞく}だったよ。{虫|むし}は{出|で}るし、{車|くるま}がないと{買い物|かいもの}もままならないし。 // Si te soy sincera, el primer semestre fue un arrepentimiento tras otro. Que si los bichos, que si sin coche no podía ni hacer la compra...
Yumi: じゃあ、{戻|もど}ってくるつもり？ // Entonces, ¿piensas volver?
Aya: それがね、{雪|ゆき}の{日|ひ}に{隣|となり}のおじいさんが{黙|だま}って{雪|ゆき}かきをしてくれてて。あれで{気持|きも}ちが{変|か}わった。 // Pues mira, un día de nieve el anciano de al lado me estuvo quitando la nieve sin decir nada. Aquello me hizo cambiar.
Aya: {不便|ふべん}な{分|ぶん}、{人|ひと}に{頼|たよ}るしかないでしょう。それが{煩|わずら}わしくもあり、ありがたくもあるんだよね。 // Como es incómodo, no te queda otra que apoyarte en la gente. Y eso es a la vez un fastidio y una bendición.
Yumi: なるほどね。{移住|いじゅう}を{考|かんが}えている{友達|ともだち}にも{聞|き}かせたい{話|わ}だなあ。 // Ya veo. Me gustaría que lo oyera una amiga mía que está pensando en mudarse.
?{気持|きも}ちが{変|か}わったきっかけは{何|なに}か。 // {近所|きんじょ}の{人|ひと}の{親切|しんせつ} // {車|くるま}を{買|か}ったこと // {虫|むし}が{減|へ}ったこと // {仕事|しごと}が{見|み}つかったこと // El vecino le quitó la nieve sin decir nada.
?{田舎|いなか}の{人|ひと}{付|づ}き{合|あ}いをどう{感|かん}じているか。 // {面倒|めんどう}だがありがたい // {煩|わずら}わしいだけだ // {期待|きたい}したほど{親|した}しくない // {都会|とかい}と{変|か}わらない // «煩わしくもあり、ありがたくもある»: las dos cosas a la vez.
`;
const LECTURAS = [];
const loadTexts = (src, list = LECTURAS) => src.trim().split('\n').reduce((lvl, line) => {
  if (line[0] === '@') return +line.slice(1);
  const p = line.replace(/^[#?]/, '').split(' // '), t = list[list.length - 1];
  if (line[0] === '#') list.push({ id: p[0] + lvl + '_' + (list.filter(o => o.k === p[0] && o.lvl === lvl).length + 1), k: p[0], lvl, title: p[1], es: p[2], ls: [], qs: [], cat: 'texto' });
  else if (line[0] === '?') t.qs.push({ q: p[0], o: p.slice(1, 5), why: p[5] });
  else { const m = p[0].match(/^([^:{]+): (.*)$/); t.ls.push({ who: m ? m[1] : null, jp: m ? m[2] : p[0], es: p[1] }); }
  return lvl;
}, 1);
loadTexts(LECTURAS_TEXT);
