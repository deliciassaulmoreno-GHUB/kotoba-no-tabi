'use strict';
// ============================================================
//  HISTORIAS CORTAS para leer mucho y fácil, elegidas según las palabras que ya sabe cada jugador
//  Mismo formato que js/lecturas.js, con tipo #H. Las palabras van separadas por espacios: así se reconocen en el diccionario.
//  Añadir siempre al final de cada nivel: el orden da el identificador (H1_1…) que guarda la partida.
//  S.reads[id]: mejor resultado, como en las demás lecturas
// ============================================================
const CUENTOS_TEXT = `
@1
#H // {赤|あか}い {傘|かさ} // El paraguas rojo
{朝|あさ}から {雨|あめ}です。{私|わたし}は {赤|あか}い {傘|かさ}を {持|も}って、{駅|えき}へ {行|い}きました。 // Llueve desde por la mañana. Cogí mi paraguas rojo y fui a la estación.
{駅|えき}の {前|まえ}に、{小|ちい}さい {女|おんな}の {子|こ}が いました。{傘|かさ}が ありません。 // Delante de la estación había una niña pequeña. No tenía paraguas.
「どうぞ。{使|つか}って ください。」{私|わたし}は {傘|かさ}を {女|おんな}の {子|こ}に あげました。 // «Toma, úsalo.» Le di mi paraguas.
{夕方|ゆうがた}、{仕事|しごと}が {終|お}わりました。まだ {雨|あめ}です。{私|わたし}は {傘|かさ}が ありません。 // Por la tarde acabé de trabajar. Seguía lloviendo y yo no tenía paraguas.
{駅|えき}の {前|まえ}に、{朝|あさ}の {女|おんな}の {子|こ}が いました。{赤|あか}い {傘|かさ}を {持|も}って います。 // Delante de la estación estaba la niña de la mañana. Llevaba el paraguas rojo.
「ありがとう ございました。」{女|おんな}の {子|こ}の {隣|となり}に、お{母|かあ}さんも いました。 // «Muchas gracias.» A su lado estaba también su madre.
{三人|さんにん}で {一緒|いっしょ}に {帰|かえ}りました。{家|いえ}は、{私|わたし}の {家|いえ}の {隣|となり}でした。 // Volvimos los tres juntos. Su casa estaba al lado de la mía.
?{女|おんな}の {子|こ}は、{朝|あさ} どうして {困|こま}って いましたか。 // {傘|かさ}が ありませんでしたから // お{母|かあ}さんが いましたから // {電車|でんしゃ}が {来|き}ませんでしたから // {学校|がっこう}が {休|やす}みでしたから // 傘が ありません: llovía y no tenía paraguas.
?{夕方|ゆうがた}、{女|おんな}の {子|こ}は {何|なに}を しましたか。 // {傘|かさ}を {返|かえ}しに {来|き}ました // {傘|かさ}を {買|か}いに {来|き}ました // {一人|ひとり}で {家|いえ}に {帰|かえ}りました // {仕事|しごと}を しました // Esperaba en la estación con el paraguas rojo y dio las gracias.
?{最後|さいご}に、{何|なに}が わかりましたか。 // {女|おんな}の {子|こ}の {家|いえ}が {近|ちか}い こと // {女|おんな}の {子|こ}の {名前|なまえ} // {傘|かさ}が {高|たか}い こと // {駅|えき}が {遠|とお}い こと // 家は、私の 家の 隣でした: eran vecinos.
#H // {猫|ねこ}の {名前|なまえ} // El nombre del gato
{私|わたし}の {家|いえ}に、{毎日|まいにち} {白|しろ}い {猫|ねこ}が {来|き}ます。{私|わたし}は {猫|ねこ}に {魚|さかな}を あげます。 // A mi casa viene cada día un gato blanco. Yo le doy pescado.
{名前|なまえ}は「ユキ」です。{白|しろ}いですから。 // Se llama «Yuki» (nieve). Porque es blanco.
ある {日|ひ}、{隣|となり}の おじいさんが {言|い}いました。「シロ、ご{飯|はん}ですよ。」 // Un día, el abuelo de al lado dijo: «¡Shiro, a comer!».
ユキが おじいさんの {家|いえ}に {入|はい}りました。「あれ？ ユキの {名前|なまえ}は シロですか。」 // Yuki entró en casa del abuelo. «¿Eh? ¿Yuki se llama Shiro?»
{次|つぎ}の {日|ひ}、{花屋|はなや}の {前|まえ}に ユキが いました。{花屋|はなや}の お{姉|ねえ}さんが {言|い}いました。「ミルク、おはよう。」 // Al día siguiente, Yuki estaba delante de la floristería. La florista dijo: «Buenos días, Milk».
この {猫|ねこ}は、{名前|なまえ}が {三|みっ}つ あります。{朝|あさ}ご{飯|はん}も {三|みっ}つ {食|た}べます。 // Este gato tiene tres nombres. Y también desayuna tres veces.
だから、とても {大|おお}きいです。 // Por eso está tan grande.
?{隣|となり}の おじいさんは、{猫|ねこ}を {何|なん}と {呼|よ}びますか。 // シロ // ユキ // ミルク // {猫|ねこ}さん // «シロ、ご飯ですよ»: el abuelo lo llama Shiro.
?{猫|ねこ}は どうして {大|おお}きいですか。 // たくさん {食|た}べますから // {白|しろ}いですから // {名前|なまえ}が いいですから // よく {寝|ね}ますから // 朝ご飯も 三つ 食べます: desayuna en tres casas.
?「ユキ」と {呼|よ}ぶ {人|ひと}は {誰|だれ}ですか。 // 「{私|わたし}」です // おじいさんです // {花屋|はなや}の お{姉|ねえ}さんです // {魚屋|さかなや}の {人|ひと}です // Yuki es el nombre que le puso quien cuenta la historia.
#H // {海|うみ}へ {行|い}く {電車|でんしゃ} // El tren que va al mar
{月曜日|げつようび}の {朝|あさ}です。{田中|たなか}さんは とても {眠|ねむ}いです。 // Es lunes por la mañana. Tanaka tiene mucho sueño.
{駅|えき}で {電車|でんしゃ}に {乗|の}りました。{座|すわ}って、すぐ {寝|ね}ました。 // Subió al tren en la estación. Se sentó y se durmió enseguida.
{起|お}きました。{窓|まど}の {外|そと}は {青|あお}いです。「あれ？ {海|うみ}です！」 // Se despertó. Por la ventana todo era azul. «¿Eh? ¡Es el mar!»
{電車|でんしゃ}を {間違|まちが}えました。{会社|かいしゃ}は {反対|はんたい}です。{田中|たなか}さんは {電話|でんわ}を しました。 // Se había equivocado de tren. La empresa estaba en dirección contraria. Tanaka llamó por teléfono.
「すみません。{今|いま}、{海|うみ}に います。」 // «Perdone, ahora mismo estoy en el mar.»
{電話|でんわ}の {人|ひと}が {言|い}いました。「{田中|たなか}さん、{今日|きょう}は {休|やす}みですよ。」 // La persona del teléfono dijo: «Tanaka, hoy es fiesta».
{田中|たなか}さんは {笑|わら}いました。{靴|くつ}を {脱|ぬ}いで、{海|うみ}へ {歩|ある}きました。いい {日|ひ}です。 // Tanaka se rio. Se quitó los zapatos y caminó hacia el mar. Un buen día.
?{田中|たなか}さんは どうして {海|うみ}に {行|い}きましたか。 // {電車|でんしゃ}を {間違|まちが}えましたから // {海|うみ}が {好|す}きですから // {会社|かいしゃ}が {海|うみ}に ありますから // {友|とも}だちが いましたから // 電車を 間違えました.
?{会社|かいしゃ}は {今日|きょう} どうですか。 // {休|やす}みです // とても {忙|いそが}しいです // {海|うみ}に あります // {九時|くじ}からです // «今日は 休みですよ».
?{最後|さいご}に、{田中|たなか}さんは どんな {気持|きも}ちですか。 // {楽|たの}しいです // {怖|こわ}いです // {寒|さむ}いです // {痛|いた}いです // Se ríe, se quita los zapatos y piensa que es un buen día.
#H // {隣|となり}の ピアノ // El piano de al lado
{私|わたし}の {隣|となり}の {部屋|へや}に、{若|わか}い {男|おとこ}の {人|ひと}が {住|す}んで います。 // En la habitación de al lado vive un chico joven.
{毎晩|まいばん} {八時|はちじ}に ピアノを {弾|ひ}きます。でも、あまり {上手|じょうず}じゃ ありません。 // Cada noche a las ocho toca el piano. Pero no se le da muy bien.
いつも {同|おな}じ {歌|うた}です。{私|わたし}は {少|すこ}し うるさいと {思|おも}いました。 // Siempre es la misma canción. A mí me parecía un poco molesto.
{三月|さんがつ}、{男|おとこ}の {人|ひと}は ピアノが とても {上手|じょうず}に なりました。{私|わたし}は {毎晩|まいばん} {窓|まど}を {開|あ}けて {聞|き}きました。 // En marzo ya tocaba muy bien. Yo abría la ventana cada noche para escucharlo.
{四月|しがつ}、ピアノの {音|おと}が ありません。{部屋|へや}は {静|しず}かです。 // En abril no se oye el piano. La habitación está en silencio.
ドアの {前|まえ}に {手紙|てがみ}が ありました。「{妹|いもうと}の {結婚|けっこん}の パーティーで {弾|ひ}きました。うるさくて、すみませんでした。」 // Delante de mi puerta había una carta: «He tocado en la fiesta de la boda de mi hermana. Perdón por el ruido».
{私|わたし}は {手紙|てがみ}を {書|か}きました。「もう {一度|いちど}、{聞|き}きたいです。」 // Yo le escribí una carta: «Me gustaría oírlo otra vez».
{今晩|こんばん} {八時|はちじ}、ピアノの {音|おと}が {聞|き}こえます。 // Esta noche, a las ocho, se oye el piano.
?{男|おとこ}の {人|ひと}は どうして {毎晩|まいばん} ピアノを {弾|ひ}きましたか。 // {妹|いもうと}の パーティーで {弾|ひ}きたかったですから // ピアノの {先生|せんせい}ですから // {隣|となり}の {人|ひと}が {好|す}きですから // {眠|ねむ}くないですから // La carta lo explica: 妹の 結婚の パーティーで 弾きました.
?{三月|さんがつ}、「{私|わたし}」は どうして {窓|まど}を {開|あ}けましたか。 // ピアノを {聞|き}きたかったですから // {部屋|へや}が {暑|あつ}かったですから // {手紙|てがみ}を {読|よ}みたかったですから // {猫|ねこ}が {来|き}ましたから // 毎晩 窓を 開けて 聞きました: ya le gustaba.
?「{私|わたし}」は {手紙|てがみ}に {何|なに}を {書|か}きましたか。 // また ピアノを {弾|ひ}いて ください // {静|しず}かに して ください // パーティーに {行|い}きたいです // {部屋|へや}を {見|み}せて ください // «もう 一度、聞きたいです»: le pide que vuelva a tocar.
#H // おばあさんの カレー // El curry de la abuela
{私|わたし}は おばあさんの カレーが {大好|だいす}きです。とても おいしいです。 // Me encanta el curry de mi abuela. Está buenísimo.
{今日|きょう}は {自分|じぶん}で {作|つく}ります。{肉|にく}と {野菜|やさい}を {買|か}いました。 // Hoy lo hago yo. He comprado carne y verduras.
でも、おばあさんの {味|あじ}じゃ ありません。{塩|しお}を {入|い}れました。だめです。{砂糖|さとう}を {入|い}れました。もっと だめです。 // Pero no sabe como el de mi abuela. Le puse sal. Nada. Le puse azúcar. Peor.
おばあさんに {電話|でんわ}を しました。「カレーに {何|なに}を {入|い}れますか。」 // Llamé a mi abuela. «¿Qué le echas al curry?»
おばあさんは {笑|わら}いました。「{何|なに}も {入|い}れませんよ。スーパーの カレーです。{箱|はこ}の {後|うし}ろを {読|よ}んで、{作|つく}ります。」 // Mi abuela se rio. «No le echo nada. Es curry del supermercado. Leo la parte de atrás de la caja y lo hago.»
「でも、{一人|ひとり}で {食|た}べませんよ。いつも あなたと {食|た}べますから、おいしいです。」 // «Pero no lo como sola. Está rico porque siempre lo como contigo.»
{日曜日|にちようび}、{私|わたし}は カレーを {持|も}って、おばあさんの {家|いえ}へ {行|い}きました。 // El domingo cogí mi curry y fui a casa de mi abuela.
{二人|ふたり}で {食|た}べました。おばあさんの {味|あじ}でした。 // Comimos las dos juntas. Sabía como el de la abuela.
?おばあさんは カレーに {何|なに}を {入|い}れますか。 // {特別|とくべつ}な {物|もの}は {入|い}れません // {塩|しお}を たくさん {入|い}れます // {砂糖|さとう}を {入|い}れます // {魚|さかな}を {入|い}れます // «何も 入れませんよ»: es curry normal, del supermercado.
?おばあさんの カレーは どうして おいしいですか。 // {二人|ふたり}で {食|た}べますから // とても {高|たか}いですから // {新|あたら}しい {野菜|やさい}ですから // おばあさんは {先生|せんせい}ですから // «いつも あなたと 食べますから».
?{日曜日|にちようび}に {何|なに}を しましたか。 // おばあさんと カレーを {食|た}べました // スーパーへ {行|い}きました // おばあさんに {電話|でんわ}を しました // {一人|ひとり}で カレーを {食|た}べました // La llamada fue antes; el domingo comieron las dos juntas.
#H // {三時|さんじ}の お{客|きゃく}さん // El cliente de las tres
{私|わたし}は {喫茶店|きっさてん}で {働|はたら}いて います。{毎日|まいにち} {三時|さんじ}に、おじいさんが {一人|ひとり}で {来|き}ます。 // Trabajo en una cafetería. Cada día, a las tres, viene un abuelo solo.
いつも {窓|まど}の {近|ちか}くに {座|すわ}ります。そして、コーヒーを {二|ふた}つ {頼|たの}みます。 // Siempre se sienta cerca de la ventana. Y pide dos cafés.
でも、{一|ひと}つだけ {飲|の}みます。もう {一|ひと}つは、{前|まえ}の いすの {方|ほう}に {置|お}きます。 // Pero solo se bebe uno. El otro lo pone delante de la silla de enfrente.
{誰|だれ}も {来|き}ません。{私|わたし}は {少|すこ}し {寂|さび}しいと {思|おも}いました。 // No viene nadie. A mí me daba un poco de pena.
ある {日|ひ}、{三時|さんじ}に おばあさんが {来|き}ました。{大|おお}きい かばんを {持|も}って います。 // Un día, a las tres, vino una abuela con una maleta grande.
「ただいま。{長|なが}い {旅行|りょこう}でした。」おばあさんは おじいさんの {前|まえ}に {座|すわ}りました。 // «Ya he vuelto. Ha sido un viaje largo.» Se sentó delante de él.
「コーヒーが {冷|つめ}たいですね。」「{一か月|いっかげつ} {待|ま}ちましたから。」{二人|ふたり}は {笑|わら}いました。 // «El café está frío.» «Es que llevo un mes esperando.» Los dos se rieron.
{私|わたし}は {温|あたた}かい コーヒーを {二|ふた}つ {持|も}って {行|い}きました。 // Yo les llevé dos cafés calientes.
?おじいさんは {毎日|まいにち} コーヒーを いくつ {飲|の}みますか。 // {一|ひと}つ // {二|ふた}つ // {三|みっ}つ // {飲|の}みません // Pide dos, pero 一つだけ 飲みます.
?おばあさんは {今|いま}まで どこに いましたか。 // {旅行|りょこう}を して いました // {病院|びょういん}に いました // {家|いえ}で {寝|ね}て いました // {喫茶店|きっさてん}で {働|はたら}いて いました // «長い 旅行でした».
?おじいさんは どのくらい {待|ま}ちましたか。 // {一か月|いっかげつ} // {三時間|さんじかん} // {一日|いちにち} // {一年|いちねん} // «一か月 待ちましたから».
#H // {古|ふる}い {写真|しゃしん} // La foto antigua
{古|ふる}い {本|ほん}を {買|か}いました。{本|ほん}の {中|なか}に、{写真|しゃしん}が {一枚|いちまい} ありました。 // Compré un libro viejo. Dentro había una foto.
{写真|しゃしん}の {中|なか}に、{若|わか}い {男|おとこ}の {人|ひと}と {女|おんな}の {人|ひと}が います。{後|うし}ろに {大|おお}きい {木|き}と {橋|はし}が あります。 // En ella hay un chico y una chica jóvenes. Detrás se ven un árbol grande y un puente.
「この {橋|はし}を {知|し}って います。{私|わたし}の {町|まち}の {橋|はし}です。」 // «Conozco este puente. Es el de mi ciudad.»
{私|わたし}は {写真|しゃしん}を {持|も}って、{橋|はし}へ {行|い}きました。{木|き}は {今|いま}も あります。 // Cogí la foto y fui al puente. El árbol sigue allí.
{木|き}の {下|した}に おばあさんが {座|すわ}って いました。「すみません。この {人|ひと}を {知|し}って いますか。」 // Bajo el árbol había una abuela sentada. «Perdone, ¿conoce a esta persona?»
おばあさんは {写真|しゃしん}を {見|み}ました。「{私|わたし}です。{五十年|ごじゅうねん} {前|まえ}の {写真|しゃしん}です。」 // La abuela miró la foto. «Soy yo. Es una foto de hace cincuenta años.»
「この {男|おとこ}の {人|ひと}は？」「{今|いま}、アイスクリームを {買|か}って います。」 // «¿Y este hombre?» «Ahora mismo está comprando helado.»
おじいさんが {来|き}ました。{私|わたし}は {二人|ふたり}の {写真|しゃしん}を {撮|と}りました。{同|おな}じ {木|き}の {前|まえ}で。 // Llegó un abuelo. Les hice una foto a los dos. Delante del mismo árbol.
?{写真|しゃしん}は どこに ありましたか。 // {本|ほん}の {中|なか} // {木|き}の {下|した} // {橋|はし}の {上|うえ} // おばあさんの {家|いえ} // 本の 中に、写真が 一枚 ありました.
?{写真|しゃしん}の {女|おんな}の {人|ひと}は {誰|だれ}ですか。 // {木|き}の {下|した}の おばあさん // 「{私|わたし}」の お{母|かあ}さん // {本屋|ほんや}の {人|ひと} // {誰|だれ}も {知|し}りません // «私です。五十年 前の 写真です».
?「{私|わたし}」は {最後|さいご}に {何|なに}を しましたか。 // {二人|ふたり}の {写真|しゃしん}を {撮|と}りました // アイスクリームを {買|か}いました // {本|ほん}を {売|う}りました // {橋|はし}を {作|つく}りました // 二人の 写真を 撮りました.
#H // {同|おな}じ プレゼント // El mismo regalo
{明日|あした}は お{父|とう}さんの {誕生日|たんじょうび}です。{私|わたし}は デパートへ プレゼントを {買|か}いに {行|い}きました。 // Mañana es el cumpleaños de papá. Fui a los grandes almacenes a comprarle un regalo.
お{父|とう}さんは {青|あお}が {好|す}きです。だから、{青|あお}い ネクタイを {買|か}いました。 // A papá le gusta el azul. Así que le compré una corbata azul.
{次|つぎ}の {日|ひ}、{家族|かぞく}で ご{飯|はん}を {食|た}べました。{兄|あに}が {言|い}いました。「お{父|とう}さん、どうぞ。」 // Al día siguiente comimos en familia. Mi hermano mayor dijo: «Toma, papá».
{青|あお}い ネクタイでした。{私|わたし}の プレゼントと {同|おな}じです。 // Era una corbata azul. Igual que mi regalo.
お{母|かあ}さんも {箱|はこ}を {出|だ}しました。{青|あお}い ネクタイでした。みんな {笑|わら}いました。 // Mamá también sacó una caja. Era una corbata azul. Todos nos reímos.
お{父|とう}さんは {少|すこ}し {困|こま}って、{言|い}いました。「ありがとう。でも、{会社|かいしゃ}は {先週|せんしゅう}で {終|お}わりましたよ。」 // Papá, un poco apurado, dijo: «Gracias. Pero la semana pasada terminé en la empresa…».
{今|いま}、お{父|とう}さんは {毎朝|まいあさ} {犬|いぬ}と {散歩|さんぽ}を します。 // Ahora papá sale a pasear con el perro cada mañana.
{青|あお}い ネクタイを して います。{犬|いぬ}も {青|あお}い ネクタイを して います。 // Lleva una corbata azul. El perro también lleva una corbata azul.
?{誰|だれ}が ネクタイを {買|か}いましたか。 // {私|わたし}と {兄|あに}と お{母|かあ}さん // {私|わたし}だけ // {兄|あに}と お{父|とう}さん // お{母|かあ}さんだけ // Tres personas, tres corbatas iguales.
?お{父|とう}さんは どうして {困|こま}りましたか。 // もう {会社|かいしゃ}へ {行|い}きませんから // {青|あお}が {好|す}きじゃ ありませんから // ネクタイが {高|たか}いですから // {誕生日|たんじょうび}じゃ ありませんから // «会社は 先週で 終わりましたよ»: ya no trabaja y no necesita corbata.
?{犬|いぬ}は {何|なに}を して いますか。 // ネクタイ // {帽子|ぼうし} // {靴|くつ} // {眼鏡|めがね} // 犬も 青い ネクタイを して います.
#H // {夜|よる}の {学校|がっこう} // El colegio de noche
{夜|よる}の {九時|くじ}です。{私|わたし}は {学校|がっこう}に {宿題|しゅくだい}を {忘|わす}れました。{友|とも}だちの ケンと {一緒|いっしょ}に {行|い}きました。 // Son las nueve de la noche. Me había dejado los deberes en el colegio. Fui con mi amigo Ken.
{学校|がっこう}は {暗|くら}くて、とても {静|しず}かです。{少|すこ}し {怖|こわ}いです。 // El colegio está oscuro y muy silencioso. Da un poco de miedo.
「ねえ、{二階|にかい}の {電気|でんき}が ついて いますよ。」ケンが {言|い}いました。 // «Oye, la luz del segundo piso está encendida», dijo Ken.
{私|わたし}たちは ゆっくり {階段|かいだん}を {上|のぼ}りました。{教室|きょうしつ}から {声|こえ}が {聞|き}こえます。 // Subimos despacio las escaleras. Del aula salía una voz.
「{私|わたし}は…… {魚|さかな}を…… {食|た}べます……。」 // «Yo… como… pescado…»
ドアを {開|あ}けました。{体育|たいいく}の {山田|やまだ} {先生|せんせい}が いました。{一人|ひとり}で {英語|えいご}を {勉強|べんきょう}して います。 // Abrimos la puerta. Era Yamada, el profesor de gimnasia. Estaba estudiando inglés solo.
「{来月|らいげつ}、アメリカへ {行|い}きます。でも、{英語|えいご}が {下手|へた}ですから……。」 // «El mes que viene voy a Estados Unidos. Pero mi inglés es malo…»
{次|つぎ}の {日|ひ}から、{私|わたし}たちと {先生|せんせい}は {一緒|いっしょ}に {英語|えいご}を {勉強|べんきょう}しました。 // Desde el día siguiente, el profesor y nosotros estudiamos inglés juntos.
?「{私|わたし}」は どうして {夜|よる} {学校|がっこう}へ {行|い}きましたか。 // {宿題|しゅくだい}が {学校|がっこう}に ありますから // {先生|せんせい}に {会|あ}いたいですから // {英語|えいご}を {勉強|べんきょう}しますから // {家|いえ}が {暗|くら}いですから // 学校に 宿題を 忘れました.
?{教室|きょうしつ}に {誰|だれ}が いましたか。 // {体育|たいいく}の {先生|せんせい} // {英語|えいご}の {先生|せんせい} // アメリカの {人|ひと} // {誰|だれ}も いませんでした // 体育の 山田 先生が いました.
?{先生|せんせい}は どうして {勉強|べんきょう}して いましたか。 // アメリカへ {行|い}きますから // {宿題|しゅくだい}が ありますから // {魚|さかな}が {好|す}きですから // {来月|らいげつ} テストが ありますから // «来月、アメリカへ 行きます».
#H // {青|あお}い {自転車|じてんしゃ} // La bicicleta azul
{私|わたし}の {自転車|じてんしゃ}は {古|ふる}いです。{色|いろ}は {青|あお}です。{十年|じゅうねん} {乗|の}りました。 // Mi bicicleta es vieja y azul. La he usado diez años.
{昨日|きのう}、{自転車|じてんしゃ}が ありませんでした。{駅|えき}の {前|まえ}に {置|お}きましたが、ありません。 // Ayer no estaba. La dejé delante de la estación, pero no está.
{交番|こうばん}へ {行|い}きました。お{巡|まわ}りさんは「{探|さが}しますね」と {言|い}いました。 // Fui al puesto de policía. El agente dijo: «La buscaremos».
{今日|きょう}、{駅|えき}の {前|まえ}に {私|わたし}の {自転車|じてんしゃ}が ありました！ でも、{前|まえ}より とても きれいです。 // ¡Hoy mi bicicleta estaba delante de la estación! Pero está mucho más limpia que antes.
{自転車|じてんしゃ}の {上|うえ}に {手紙|てがみ}が あります。「ごめんなさい。{間違|まちが}えました。{私|わたし}の {自転車|じてんしゃ}も {青|あお}いです。」 // Encima hay una carta: «Lo siento, me equivoqué. Mi bicicleta también es azul».
「{洗|あら}って、{直|なお}しました。{私|わたし}は {自転車屋|じてんしゃや}ですから。」 // «La he lavado y arreglado. Es que tengo una tienda de bicicletas.»
{私|わたし}は {少|すこ}し {考|かんが}えました。そして、{時計|とけい}を {見|み}ました。 // Lo pensé un poco. Y miré mi reloj.
この {時計|とけい}も {古|ふる}いです。{時計屋|とけいや}さんも、{間違|まちが}えませんか。 // Este reloj también es viejo. ¿No se equivocará también un relojero?
?{自転車|じてんしゃ}は どうして ありませんでしたか。 // {誰|だれ}かが {間違|まちが}えて {乗|の}りましたから // お{巡|まわ}りさんが {持|も}って {行|い}きましたから // {家|いえ}に ありましたから // {売|う}りましたから // «ごめんなさい。間違えました».
?{自転車|じてんしゃ}は、{今|いま} どうですか。 // {前|まえ}より きれいです // {前|まえ}より {古|ふる}いです // {色|いろ}が {赤|あか}いです // まだ ありません // 前より とても きれいです: la lavaron y arreglaron.
?「{私|わたし}」は {最後|さいご}に {何|なに}を {直|なお}したいですか。 // {時計|とけい} // {自転車|じてんしゃ} // {手紙|てがみ} // かばん // Bromea: ojalá un relojero también «se equivocara» y le arreglara el reloj.
#H // {雪|ゆき}の {日|ひ}の {友|とも}だち // Un amigo del día de nieve
{私|わたし}は リサです。{先月|せんげつ}、{北海道|ほっかいどう}に {来|き}ました。{友|とも}だちは まだ いません。 // Soy Lisa. El mes pasado vine a Hokkaidō. Todavía no tengo amigos.
{今日|きょう}は {雪|ゆき}です。{私|わたし}は {初|はじ}めて {雪|ゆき}を {見|み}ました。{白|しろ}くて、とても きれいです。 // Hoy nieva. Es la primera vez que veo nieve. Es blanca y preciosa.
{家|いえ}の {前|まえ}で {小|ちい}さい {雪|ゆき}だるまを {作|つく}りました。{目|め}は {黒|くろ}い ボタンです。 // Delante de casa hice un muñeco de nieve pequeño. Los ojos son botones negros.
「{一人|ひとり}で {寒|さむ}いですね。」{私|わたし}は {雪|ゆき}だるまに {言|い}いました。 // «Solito tendrás frío», le dije.
{次|つぎ}の {朝|あさ}、{外|そと}を {見|み}ました。{雪|ゆき}だるまが {二|ふた}つ あります！ {隣|となり}の {雪|ゆき}だるまは {赤|あか}い {帽子|ぼうし}を かぶって います。 // A la mañana siguiente miré fuera. ¡Había dos muñecos! El de al lado llevaba un gorro rojo.
{誰|だれ}が {作|つく}りましたか。{道|みち}に {小|ちい}さい {足|あし}の {跡|あと}が あります。{向|む}かいの {家|いえ}まで {続|つづ}いて います。 // ¿Quién lo ha hecho? En el camino hay huellas pequeñas. Llegan hasta la casa de enfrente.
{窓|まど}に {女|おんな}の {子|こ}が いました。{私|わたし}に {手|て}を {振|ふ}りました。 // En la ventana había una niña. Me saludó con la mano.
その {日|ひ}から、{私|わたし}は {寒|さむ}くないです。 // Desde aquel día ya no tengo frío.
?リサさんは {前|まえ}に {雪|ゆき}を {見|み}た ことが ありましたか。 // いいえ、{初|はじ}めてです // はい、{毎年|まいとし} {見|み}ました // はい、{一度|いちど} {見|み}ました // はい、{国|くに}で {見|み}ました // 初めて 雪を 見ました.
?{二|ふた}つ{目|め}の {雪|ゆき}だるまは {誰|だれ}が {作|つく}りましたか。 // {向|む}かいの {家|いえ}の {女|おんな}の {子|こ} // リサさん // リサさんの お{母|かあ}さん // {学校|がっこう}の {先生|せんせい} // Las huellas pequeñas llevan a la casa de enfrente.
?「{私|わたし}は {寒|さむ}くないです」は、どんな {意味|いみ}ですか。 // {友|とも}だちが できました // {春|はる}に なりました // {新|あたら}しい コートを {買|か}いました // {国|くに}へ {帰|かえ}りました // No habla del tiempo: ya no se siente sola.
#H // パン{屋|や}の {犬|いぬ} // El perro de la panadería
{駅|えき}の {近|ちか}くに {小|ちい}さい パン{屋|や}が あります。{店|みせ}の {前|まえ}に、いつも {茶色|ちゃいろ}の {犬|いぬ}が います。 // Cerca de la estación hay una panadería pequeña. Delante siempre hay un perro marrón.
{犬|いぬ}の {名前|なまえ}は「パン」です。パンは {仕事|しごと}が あります。 // El perro se llama «Pan». Pan tiene un trabajo.
お{客|きゃく}さんが {来|き}ます。パンは「ワン」と {言|い}います。{店|みせ}の {人|ひと}が {出|で}て {来|き}ます。 // Llega un cliente. Pan dice «guau». Sale la dependienta.
{私|わたし}は {毎朝|まいあさ} ここで パンを {一|ひと}つ {買|か}います。パンは いつも {元気|げんき}です。 // Yo compro aquí un pan cada mañana. Pan siempre está contento.
{今朝|けさ}、パンは「ワン、ワン、ワン」と {三回|さんかい} {言|い}いました。{私|わたし}は {一人|ひとり}です。 // Esta mañana Pan dijo «guau» tres veces. Yo iba solo.
「どうしましたか。」{私|わたし}は {後|うし}ろを {見|み}ました。{私|わたし}の {財布|さいふ}が {道|みち}に ありました。 // «¿Qué pasa?» Miré hacia atrás. Mi cartera estaba en la calle.
「パン、ありがとう！」{私|わたし}は パンを {二|ふた}つ {買|か}いました。 // «¡Gracias, Pan!» Compré dos panes.
{一|ひと}つは {私|わたし}の パン、もう {一|ひと}つは パンの パンです。 // Uno es mi pan y el otro, el pan de Pan.
?「パン」の {仕事|しごと}は {何|なん}ですか。 // お{客|きゃく}さんが {来|き}た とき、「ワン」と {言|い}います // パンを {作|つく}ります // お{金|かね}を もらいます // {道|みち}を {教|おし}えます // Avisa de que ha llegado un cliente.
?{今朝|けさ}、パンは どうして {三回|さんかい} {言|い}いましたか。 // {財布|さいふ}が {道|みち}に ありましたから // お{客|きゃく}さんが {三人|さんにん} いましたから // パンを {食|た}べたかったですから // {店|みせ}が {休|やす}みでしたから // Avisaba de que se le había caído la cartera.
?「{私|わたし}」は どうして パンを {二|ふた}つ {買|か}いましたか。 // {一|ひと}つを {犬|いぬ}に あげますから // とても おなかが すいて いましたから // {友|とも}だちが {来|き}ますから // {安|やす}かったですから // もう 一つは パンの パンです: el segundo es para el perro.
@2
#H // {忘|わす}れ{物|もの}の {部屋|へや} // La oficina de objetos perdidos
{大|おお}きな {駅|えき}の {地下|ちか}に、{忘|わす}れ{物|もの}の {部屋|へや}が ある。{木村|きむら}さんは そこで {二十年|にじゅうねん} {働|はたら}いて いる。 // En el sótano de una gran estación hay una oficina de objetos perdidos. Kimura lleva veinte años trabajando allí.
{傘|かさ}、{帽子|ぼうし}、{携帯電話|けいたいでんわ}。{毎日|まいにち} いろいろな {物|もの}が {届|とど}く。でも、{取|と}りに {来|く}る {人|ひと}は {半分|はんぶん}ぐらいだ。 // Paraguas, gorros, móviles… Cada día llegan cosas de todo tipo. Pero solo viene a buscarlas la mitad de la gente.
ある {日|ひ}、{小|ちい}さな {男|おとこ}の {子|こ}が {来|き}て、「すみません、{僕|ぼく}の {元気|げんき}は ありますか」と {聞|き}いた。 // Un día vino un niño y preguntó: «Perdone, ¿tienen aquí mi ánimo?».
「{元気|げんき}？」「お{母|かあ}さんが、『{元気|げんき}を どこかに {忘|わす}れて きたの？』と {言|い}ったんです。だから {探|さが}して いるんです。」 // «¿Tu ánimo?» «Mamá me ha dicho: “¿Te has dejado el ánimo en alguna parte?”. Por eso lo estoy buscando.»
{木村|きむら}さんは {笑|わら}わなかった。{紙|かみ}と ペンを {出|だ}して、まじめに {質問|しつもん}した。「いつ {無|な}くしましたか。」「{先週|せんしゅう}です。{友|とも}だちが {引|ひ}っ{越|こ}してから。」 // Kimura no se rio. Sacó papel y bolígrafo y preguntó muy en serio: «¿Cuándo lo perdiste?». «La semana pasada. Desde que se mudó mi amigo.»
「そうですか。{今|いま}は ここに ありませんが、{見|み}つかったら {連絡|れんらく}します。{友|とも}だちの {住所|じゅうしょ}は わかりますか。」 // «Ya veo. Ahora mismo no está aquí, pero si aparece te aviso. ¿Sabes la dirección de tu amigo?»
{木村|きむら}さんは {男|おとこ}の {子|こ}に はがきを {一枚|いちまい} あげた。「{手紙|てがみ}を {書|か}いて みて ください。{元気|げんき}は、よく {手紙|てがみ}と {一緒|いっしょ}に {戻|もど}って きますから。」 // Kimura le dio una postal. «Prueba a escribirle. El ánimo suele volver junto con las cartas.»
{二週間後|にしゅうかんご}、{男|おとこ}の {子|こ}が {走|はし}って きた。「おじさん、{返事|へんじ}が {来|き}ました！」 // Dos semanas después, el niño llegó corriendo. «¡Señor, me ha contestado!»
{木村|きむら}さんは ノートに {書|か}いた。「{忘|わす}れ{物|もの}、{一|ひと}つ。{無事|ぶじ}に {返|かえ}しました。」 // Kimura escribió en su cuaderno: «Un objeto perdido. Devuelto sin problemas».
?{男|おとこ}の {子|こ}は どうして {元気|げんき}が なかったのですか。 // {友|とも}だちが {引|ひ}っ{越|こ}したから // お{母|かあ}さんに {怒|おこ}られたから // {携帯電話|けいたいでんわ}を {無|な}くしたから // {病気|びょうき}に なったから // «友だちが 引っ越してから».
?{木村|きむら}さんは {男|おとこ}の {子|こ}に {何|なに}を {勧|すす}めましたか。 // {友|とも}だちに {手紙|てがみ}を {書|か}く こと // {友|とも}だちの {家|いえ}へ {行|い}く こと // {新|あたら}しい {友|とも}だちを {作|つく}る こと // {駅|えき}で {待|ま}つ こと // Le dio una postal: «手紙を 書いて みて ください».
?「{忘|わす}れ{物|もの}、{一|ひと}つ。{返|かえ}しました」の「{忘|わす}れ{物|もの}」は {何|なん}ですか。 // {男|おとこ}の {子|こ}の {元気|げんき} // {男|おとこ}の {子|こ}の はがき // {木村|きむら}さんの ノート // {友|とも}だちの {傘|かさ} // El niño había recuperado el ánimo, que era lo que venía a buscar.
#H // {父|ちち}の お{弁当|べんとう} // La fiambrera de papá
{母|はは}が {入院|にゅういん}した。{一か月|いっかげつ}の {間|あいだ}、{父|ちち}が {私|わたし}の お{弁当|べんとう}を {作|つく}る ことに なった。 // Ingresaron a mi madre. Durante un mes, mi padre iba a prepararme la comida para llevar.
{父|ちち}は {料理|りょうり}を した ことが ない。{最初|さいしょ}の {日|ひ}、お{弁当|べんとう}を {開|あ}けると、ご{飯|はん}の {上|うえ}に バナナが {一本|いっぽん} あった。 // Mi padre no había cocinado nunca. El primer día, al abrir la fiambrera, había un plátano encima del arroz.
{友|とも}だちに {見|み}られて、とても {恥|は}ずかしかった。{家|いえ}に {帰|かえ}って、「もう {作|つく}らなくても いい」と {父|ちち}に {言|い}って しまった。 // Mis amigas lo vieron y me dio mucha vergüenza. Al volver a casa le solté: «No hace falta que me la hagas más».
{父|ちち}は {何|なに}も {言|い}わなかった。でも、{次|つぎ}の {朝|あさ}も お{弁当|べんとう}は テーブルの {上|うえ}に あった。{今度|こんど}は {黒|くろ}い {卵焼|たまごや}きだった。 // Mi padre no dijo nada. Pero a la mañana siguiente la fiambrera volvía a estar en la mesa. Esta vez, con una tortilla negra.
{夜中|よなか}に {水|みず}を {飲|の}みに {行|い}くと、{台所|だいどころ}に {電気|でんき}が ついて いた。{父|ちち}が {本|ほん}を {見|み}ながら、{卵|たまご}を {焼|や}く {練習|れんしゅう}を して いた。{指|ゆび}に ばんそうこうを {三|みっ}つ {貼|は}って いた。 // De madrugada fui a beber agua y la luz de la cocina estaba encendida. Mi padre, mirando un libro, practicaba la tortilla. Llevaba tres tiritas en los dedos.
{私|わたし}は {静|しず}かに {部屋|へや}に {戻|もど}った。{次|つぎ}の {日|ひ}から、お{弁当|べんとう}を {全部|ぜんぶ} {食|た}べる ことに した。 // Volví a mi cuarto sin hacer ruido. Desde el día siguiente decidí comérmelo todo.
{少|すこ}しずつ、{父|ちち}の {卵焼|たまごや}きは {黄色|きいろ}く なって いった。{母|はは}が {帰|かえ}って くる {日|ひ}には、とても きれいだった。 // Poco a poco, sus tortillas se fueron volviendo amarillas. El día que volvió mi madre, eran preciosas.
{母|はは}は {今|いま}、{元気|げんき}だ。でも、{金曜日|きんようび}の お{弁当|べんとう}だけは、{今|いま}でも {父|ちち}が {作|つく}って いる。{私|わたし}が {頼|たの}んだのだ。 // Mi madre ya está bien. Pero la comida de los viernes la sigue haciendo mi padre. Se lo pedí yo.
?「{私|わたし}」は どうして {恥|は}ずかしかったのですか。 // お{弁当|べんとう}が {変|へん}だったから // お{弁当|べんとう}を {忘|わす}れたから // {父|ちち}が {学校|がっこう}に {来|き}たから // {友|とも}だちが {食|た}べたから // Arroz con un plátano encima… y lo vieron sus amigas.
?「{私|わたし}」は どうして お{弁当|べんとう}を {全部|ぜんぶ} {食|た}べる ことに しましたか。 // {父|ちち}が {夜中|よなか}に {練習|れんしゅう}して いるのを {見|み}たから // {卵焼|たまごや}きが おいしく なったから // {母|はは}に {言|い}われたから // おなかが すいて いたから // Lo vio practicar de madrugada, con tiritas en los dedos.
?{今|いま}、{金曜日|きんようび}の お{弁当|べんとう}は {誰|だれ}が {作|つく}りますか。 // {父|ちち} // {母|はは} // {私|わたし} // {友|とも}だち // 今でも 父が 作って いる: se lo pidió la hija.
#H // {雨|あめ}の {日|ひ}の タクシー // El taxi del día de lluvia
{小林|こばやし}さんは タクシーの {運転手|うんてんしゅ}だ。{強|つよ}い {雨|あめ}の {夜|よる}、{若|わか}い {女性|じょせい}が {手|て}を {上|あ}げて いた。 // Kobayashi es taxista. Una noche de lluvia fuerte, una chica joven levantó la mano.
「{空港|くうこう}まで お{願|ねが}いします。{急|いそ}いで ください。」{女性|じょせい}は {荷物|にもつ}を {持|も}って いなかった。 // «Al aeropuerto, por favor. Dese prisa.» La chica no llevaba equipaje.
「ご{旅行|りょこう}ですか。」「いいえ。{友|とも}だちが {今夜|こんや}、{外国|がいこく}へ {行|い}くんです。{昨日|きのう} けんかを して しまって……{謝|あやま}りたいんです。」 // «¿Se va de viaje?» «No. Una amiga se marcha esta noche al extranjero. Ayer nos peleamos y… quiero pedirle perdón.»
{道|みち}は {込|こ}んで いた。{飛行機|ひこうき}の {時間|じかん}まで、あと {四十分|よんじゅっぷん}しか ない。{小林|こばやし}さんは {細|ほそ}い {道|みち}に {入|はい}った。「{私|わたし}に {任|まか}せて ください。」 // Había atasco. Solo faltaban cuarenta minutos para el vuelo. Kobayashi se metió por una calle estrecha. «Déjemelo a mí.»
{空港|くうこう}に {着|つ}いたのは、{出発|しゅっぱつ}の {十五分|じゅうごふん} {前|まえ}だった。{女性|じょせい}は お{金|かね}を {払|はら}って、{走|はし}って いった。 // Llegaron quince minutos antes de la salida. La chica pagó y salió corriendo.
{小林|こばやし}さんは {少|すこ}し {心配|しんぱい}だったので、{空港|くうこう}の {前|まえ}で {待|ま}って いた。{三十分後|さんじゅっぷんご}、{女性|じょせい}が {出|で}て きた。{泣|な}いて いた。 // Como Kobayashi estaba algo preocupado, esperó delante del aeropuerto. Media hora después salió la chica. Estaba llorando.
「{会|あ}えなかったんですか。」「いいえ、{会|あ}えました。{雨|あめ}で {飛行機|ひこうき}が {遅|おく}れたんです。{友|とも}だちも、{私|わたし}に {電話|でんわ}しようと {思|おも}って いたそうです。」 // «¿No la ha visto?» «Sí que la he visto. El avión se ha retrasado por la lluvia. Dice que ella también pensaba llamarme.»
{小林|こばやし}さんは {空|そら}を {見|み}て、「いい {雨|あめ}ですね」と {言|い}った。 // Kobayashi miró al cielo y dijo: «Qué buena lluvia, ¿verdad?».
?{女性|じょせい}は {何|なに}を しに {空港|くうこう}へ {行|い}きましたか。 // {友|とも}だちに {謝|あやま}りに // {外国|がいこく}へ {行|い}くために // {荷物|にもつ}を {取|と}りに // {仕事|しごと}を しに // Se había peleado con su amiga: «謝りたいんです».
?{小林|こばやし}さんは どうして {細|ほそ}い {道|みち}に {入|はい}りましたか。 // {大|おお}きい {道|みち}が {込|こ}んで いたから // {道|みち}を {間違|まちが}えたから // {家|いえ}が {近|ちか}かったから // {雨|あめ}が {止|や}んだから // 道は 込んで いた y quedaba poco tiempo.
?{小林|こばやし}さんは どうして「いい {雨|あめ}」と {言|い}いましたか。 // {雨|あめ}で {飛行機|ひこうき}が {遅|おく}れて、{二人|ふたり}が {会|あ}えたから // {雨|あめ}の {日|ひ}は お{客|きゃく}さんが {多|おお}いから // {雨|あめ}が {好|す}きな {人|ひと}だから // もう {雨|あめ}が {止|や}んだから // Gracias al retraso por la lluvia pudieron verse.
#H // {駅|えき}の {猫|ねこ} // La gata de la estación
{山|やま}の {中|なか}に、とても {小|ちい}さな {駅|えき}が あった。{乗|の}る {人|ひと}が {少|すく}ないので、{来年|らいねん}の {春|はる}に {無|な}くなる ことに なって いた。 // En las montañas había una estación muy pequeña. Como la usaba poca gente, iban a cerrarla la primavera siguiente.
{駅|えき}で {働|はたら}いて いるのは、{森|もり}さん {一人|ひとり}だけだ。{冬|ふゆ}の {朝|あさ}、いすの {下|した}で {黒|くろ}い {猫|ねこ}が {寝|ね}て いた。 // En la estación solo trabajaba Mori. Una mañana de invierno, había una gata negra durmiendo debajo de un banco.
{森|もり}さんは {猫|ねこ}に ミルクを やって、{古|ふる}い {帽子|ぼうし}を かぶせて みた。{猫|ねこ}は {怒|おこ}らないで、ホームに {座|すわ}って いた。 // Mori le dio leche y probó a ponerle una gorra vieja. La gata no se enfadó y se quedó sentada en el andén.
その {様子|ようす}を、{旅行|りょこう}に {来|き}て いた {学生|がくせい}が {写真|しゃしん}に {撮|と}った。{写真|しゃしん}は インターネットで {何万人|なんまんにん}にも {見|み}られた。 // Un estudiante que estaba de viaje le hizo una foto. En internet la vieron decenas de miles de personas.
{週末|しゅうまつ}に なると、{猫|ねこ}に {会|あ}うために {大勢|おおぜい}の {人|ひと}が {電車|でんしゃ}で {来|く}るように なった。{駅|えき}の {前|まえ}には、{小|ちい}さな {店|みせ}も できた。 // Los fines de semana empezó a venir mucha gente en tren para ver a la gata. Delante de la estación abrieron incluso una tiendecita.
{春|はる}に なった。{会社|かいしゃ}の {人|ひと}が {来|き}て、{森|もり}さんに {言|い}った。「{駅|えき}は {続|つづ}ける ことに しました。」 // Llegó la primavera. Vino alguien de la compañía y le dijo a Mori: «Hemos decidido mantener la estación».
{森|もり}さんは {喜|よろこ}んで {猫|ねこ}を {探|さが}した。{猫|ねこ}は いすの {下|した}で {寝|ね}て いた。{隣|となり}に、{小|ちい}さな {黒|くろ}い {猫|ねこ}が {三匹|さんびき} いた。 // Mori, contentísimo, fue a buscar a la gata. Dormía debajo del banco. A su lado había tres gatitos negros.
「{帽子|ぼうし}が {足|た}りないなあ」と {森|もり}さんは {笑|わら}った。 // «Me van a faltar gorras», se rio Mori.
?{駅|えき}は どうして {無|な}くなる はずでしたか。 // {使|つか}う {人|ひと}が {少|すく}なかったから // とても {古|ふる}かったから // {森|もり}さんが {辞|や}めたから // {猫|ねこ}が いたから // 乗る 人が 少ないので.
?{人|ひと}が {大勢|おおぜい} {来|く}るように なったのは、どうしてですか。 // {猫|ねこ}の {写真|しゃしん}が {有名|ゆうめい}に なったから // {新|あたら}しい {電車|でんしゃ}が できたから // {学生|がくせい}が {店|みせ}を {開|ひら}いたから // {駅|えき}が {大|おお}きく なったから // La foto se hizo famosa en internet.
?{森|もり}さんは どうして「{帽子|ぼうし}が {足|た}りない」と {言|い}いましたか。 // {猫|ねこ}が {増|ふ}えたから // お{客|きゃく}さんが {帽子|ぼうし}を {買|か}ったから // {帽子|ぼうし}を {無|な}くしたから // {寒|さむ}く なったから // Han nacido tres gatitos: ahora harían falta más gorras de jefe de estación.
#H // {二十年前|にじゅうねんまえ}の {手紙|てがみ} // Una carta de hace veinte años
{引|ひ}っ{越|こ}しの {準備|じゅんび}を して いる とき、{机|つくえ}の {引|ひ}き{出|だ}しの {奥|おく}から {一通|いっつう}の {手紙|てがみ}が {出|で}て きた。 // Mientras preparaba la mudanza, del fondo del cajón de la mesa salió una carta.
「{三十歳|さんじゅっさい}の {私|わたし}へ」と {書|か}いて ある。{十歳|じゅっさい}の {時|とき}、{学校|がっこう}の {授業|じゅぎょう}で {書|か}いた {手紙|てがみ}だった。{今日|きょう}、{私|わたし}は ちょうど {三十歳|さんじゅっさい}だ。 // Pone: «Para mí, a los treinta años». La escribí a los diez, en una clase del colegio. Hoy tengo justo treinta.
「{三十歳|さんじゅっさい}の {私|わたし}、{元気|げんき}ですか。もう {宇宙|うちゅう}へ {行|い}きましたか。{犬|いぬ}を {飼|か}って いますか。」 // «¿Qué tal estás, yo de treinta años? ¿Ya has ido al espacio? ¿Tienes un perro?»
{私|わたし}は {笑|わら}って しまった。{宇宙|うちゅう}へは {行|い}って いない。{普通|ふつう}の {会社|かいしゃ}で、{毎日|まいにち} パソコンを {使|つか}って いる。{犬|いぬ}も いない。 // Se me escapó la risa. Al espacio no he ido. Trabajo con un ordenador en una empresa normal. Tampoco tengo perro.
{手紙|てがみ}は まだ {続|つづ}いて いた。「もし {夢|ゆめ}が かなって いなくても、{大丈夫|だいじょうぶ}です。{私|わたし}は まだ {十歳|じゅっさい}だから、{待|ま}って いますね。」 // La carta seguía: «Si el sueño no se ha cumplido, no pasa nada. Yo solo tengo diez años, así que te espero».
{私|わたし}は {長|なが}い {間|あいだ}、その {一行|いちぎょう}を {見|み}て いた。 // Me quedé mucho rato mirando esa línea.
{新|あたら}しい {部屋|へや}は {前|まえ}より {狭|せま}いが、ペットを {飼|か}っても いい。{来週|らいしゅう}の {土曜日|どようび}、{犬|いぬ}を {見|み}に {行|い}く {予定|よてい}だ。 // El piso nuevo es más pequeño que el anterior, pero se admiten mascotas. El sábado que viene voy a ver perros.
{宇宙|うちゅう}は、その {次|つぎ}だ。 // El espacio va después.
?この {手紙|てがみ}は {誰|だれ}が {書|か}きましたか。 // {十歳|じゅっさい}の {時|とき}の「{私|わたし}」 // {学校|がっこう}の {先生|せんせい} // {前|まえ}に {住|す}んで いた {人|ひと} // {三十歳|さんじゅっさい}の {友|とも}だち // Se la escribió a sí misma en clase, a los diez años.
?{十歳|じゅっさい}の「{私|わたし}」の {夢|ゆめ}は {何|なん}でしたか。 // {宇宙|うちゅう}へ {行|い}く こと // {会社|かいしゃ}で {働|はたら}く こと // {手紙|てがみ}を {書|か}く こと // {広|ひろ}い {家|いえ}に {住|す}む こと // «もう 宇宙へ 行きましたか».
?「{私|わたし}」は {来週|らいしゅう} {何|なに}を する つもりですか。 // {犬|いぬ}を {見|み}に {行|い}く // {引|ひ}っ{越|こ}しを {止|や}める // {会社|かいしゃ}を {辞|や}める // {学校|がっこう}へ {行|い}く // 来週の 土曜日、犬を 見に 行く 予定だ.
#H // {一人多|ひとりおお}い {写真|しゃしん} // Una persona de más en la foto
{大学|だいがく}の {友|とも}だち {四人|よにん}で、{古|ふる}い {旅館|りょかん}に {泊|と}まった。{夕食|ゆうしょく}の {後|あと}、{部屋|へや}で {写真|しゃしん}を {撮|と}った。 // Cuatro amigos de la universidad nos alojamos en un ryokan antiguo. Después de cenar nos hicimos una foto en la habitación.
カメラを {棚|たな}の {上|うえ}に {置|お}いて、ボタンを {押|お}した。みんなで {急|いそ}いで {並|なら}んだ。 // Pusimos la cámara en una estantería y apretamos el botón. Corrimos a colocarnos.
{撮|と}った {写真|しゃしん}を {見|み}て、{誰|だれ}も {声|こえ}が {出|で}なかった。{写真|しゃしん}には {五人|ごにん} いたのだ。 // Al ver la foto, nadie pudo decir palabra. En la foto éramos cinco.
{一番|いちばん} {後|うし}ろに、{着物|きもの}の おばあさんが {立|た}って いる。にこにこ {笑|わら}って いる。 // Al fondo del todo hay una anciana en kimono. Está sonriendo.
「この {旅館|りょかん}、{出|で}るのかな……」と {中村|なかむら}が {小|ちい}さい {声|こえ}で {言|い}った。その {夜|よる}は {怖|こわ}くて、{電気|でんき}を つけた まま {寝|ね}た。 // «¿Habrá fantasmas en este ryokan…?», dijo Nakamura en voz baja. Esa noche, del miedo, dormimos con la luz encendida.
{次|つぎ}の {朝|あさ}、{受付|うけつけ}で {旅館|りょかん}の {人|ひと}に {写真|しゃしん}を {見|み}せた。すると、その {人|ひと}は {困|こま}った {顔|かお}で {頭|あたま}を {下|さ}げた。 // A la mañana siguiente, en recepción, le enseñamos la foto a un empleado. Puso cara de apuro y se inclinó.
「{申|もう}し{訳|わけ} ありません。{私|わたし}の {祖母|そぼ}です。{布団|ふとん}を {敷|し}きに {行|い}くと、いつも お{客様|きゃくさま}の {写真|しゃしん}に {入|はい}って しまうんです。」 // «Lo siento muchísimo. Es mi abuela. Cuando va a extender los futones, siempre se cuela en las fotos de los clientes.»
{後|うし}ろの ドアから、{昨日|きのう}の おばあさんが {顔|かお}を {出|だ}した。「よく {撮|と}れて いた？ {一枚|いちまい} ちょうだいね。」 // Por la puerta de atrás se asomó la anciana. «¿He salido bien? Dadme una copia, ¿eh?»
?{四人|よにん}は どうして {驚|おどろ}きましたか。 // {写真|しゃしん}に {知|し}らない {人|ひと}が いたから // カメラが {壊|こわ}れたから // {写真|しゃしん}が {撮|と}れて いなかったから // {旅館|りょかん}が {古|ふる}かったから // Eran cuatro y en la foto salían cinco.
?おばあさんは {誰|だれ}でしたか。 // {旅館|りょかん}の {人|ひと}の {祖母|そぼ} // {中村|なかむら}さんの {祖母|そぼ} // {隣|となり}の {部屋|へや}の お{客|きゃく}さん // {昔|むかし} {死|し}んだ {人|ひと} // «私の 祖母です»: nada de fantasmas.
?おばあさんは どうして {部屋|へや}に いましたか。 // {布団|ふとん}を {敷|し}きに {来|き}たから // {写真|しゃしん}を {撮|と}りに {来|き}たから // {夕食|ゆうしょく}を {食|た}べに {来|き}たから // {部屋|へや}を {間違|まちが}えたから // 布団を 敷きに 行くと…
#H // {閉|し}まらない {店|みせ} // La tienda que no cierra
{町|まち}の {角|かど}に、{小|ちい}さな {本屋|ほんや}が ある。{他|ほか}の {店|みせ}は {七時|しちじ}に {閉|し}まるのに、この {店|みせ}だけは {十時|じゅうじ}まで {明|あか}るい。 // En una esquina de la ciudad hay una librería pequeña. Las demás tiendas cierran a las siete, pero esta sigue iluminada hasta las diez.
お{客|きゃく}さんは ほとんど いない。アルバイトの {大学生|だいがくせい}、ゆいは {不思議|ふしぎ}に {思|おも}って、{店長|てんちょう}に {聞|き}いた。「どうして {早|はや}く {閉|し}めないんですか。」 // Casi no hay clientes. A Yui, la universitaria que trabaja allí por horas, le extrañaba y le preguntó al encargado: «¿Por qué no cerramos antes?».
{店長|てんちょう}は「まあ、もう {少|すこ}し」と {言|い}って、{窓|まど}の {外|そと}を {見|み}るだけだった。 // El encargado solo dijo: «Bueno, un poco más», y miró por la ventana.
ある {晩|ばん}、{中学生|ちゅうがくせい}の {女|おんな}の {子|こ}が {店|みせ}の {前|まえ}を {通|とお}った。{塾|じゅく}の {帰|かえ}りらしい。{女|おんな}の {子|こ}は {店|みせ}の {光|ひかり}を {見|み}ると、{安心|あんしん}したように {歩|ある}き{出|だ}した。 // Una noche pasó por delante una chica de secundaria. Parecía volver de la academia. Al ver la luz de la tienda, echó a andar como aliviada.
{九時半|くじはん}に もう {一人|ひとり}、{十時前|じゅうじまえ}に もう {一人|ひとり}。みんな {一人|ひとり}で {歩|ある}いて いる。この {道|みち}には、{他|ほか}に {明|あか}るい {所|ところ}が ないのだ。 // A las nueve y media, otra. Antes de las diez, otra más. Todas iban solas. En esa calle no hay ningún otro sitio con luz.
{最後|さいご}の {子|こ}が {通|とお}ると、{店長|てんちょう}は {立|た}ち{上|あ}がった。「さあ、{閉|し}めようか。」 // Cuando pasó la última, el encargado se levantó. «Venga, cerramos.»
ゆいは {何|なに}も {聞|き}かなかった。{次|つぎ}の {日|ひ}、{店|みせ}の {前|まえ}に もう {一|ひと}つ ライトを {置|お}いた。 // Yui no preguntó nada. Al día siguiente puso otra lámpara delante de la tienda.
?ゆいは {何|なに}を {不思議|ふしぎ}に {思|おも}いましたか。 // お{客|きゃく}さんが いないのに、{遅|おそ}くまで {開|あ}いて いる こと // {店長|てんちょう}が {本|ほん}を {読|よ}まない こと // {本|ほん}が とても {安|やす}い こと // {店|みせ}が {早|はや}く {閉|し}まる こと // Casi sin clientes, y abierta hasta las diez.
?{店長|てんちょう}は どうして {十時|じゅうじ}まで {店|みせ}を {開|あ}けて いますか。 // {夜|よる} {帰|かえ}る {子|こ}どもたちの {道|みち}を {明|あか}るく したいから // {本|ほん}が たくさん {売|う}れるから // {家|いえ}に {帰|かえ}りたくないから // アルバイトの {人|ひと}が {遅|おそ}く {来|く}るから // Espera a que pase la última: es la única luz de la calle.
?ゆいが ライトを {置|お}いたのは、どうしてですか。 // {店長|てんちょう}の {気持|きも}ちが わかったから // {店長|てんちょう}に {頼|たの}まれたから // {店|みせ}の {中|なか}が {暗|くら}かったから // {女|おんな}の {子|こ}に {言|い}われたから // No preguntó nada: lo entendió y quiso ayudar.
#H // {天気|てんき}を {当|あ}てる おじいさん // El abuelo que acierta el tiempo
{私|わたし}の {村|むら}に、{天気|てんき}を {必|かなら}ず {当|あ}てる おじいさんが いる。{名前|なまえ}は {川田|かわだ}さんだ。 // En mi pueblo hay un abuelo que siempre acierta el tiempo. Se llama Kawada.
テレビの {天気|てんき}{予報|よほう}が「{晴|は}れ」と {言|い}っても、{川田|かわだ}さんが「{明日|あした}は {雨|あめ}だ」と {言|い}えば、{本当|ほんとう}に {雨|あめ}が {降|ふ}る。 // Aunque la tele diga «sol», si Kawada dice «mañana llueve», llueve de verdad.
{私|わたし}は {新聞|しんぶん}の {記者|きしゃ}だ。{理由|りゆう}が {知|し}りたくて、{川田|かわだ}さんの {家|いえ}を {訪|たず}ねた。「{空|そら}の {色|いろ}を {見|み}るんですか。{風|かぜ}ですか。」 // Soy periodista. Quería saber el porqué y fui a su casa. «¿Mira el color del cielo? ¿El viento?»
{川田|かわだ}さんは {首|くび}を {振|ふ}った。「いや、{膝|ひざ}だ。{雨|あめ}の {前|まえ}の {日|ひ}は、{膝|ひざ}が {痛|いた}く なるんだ。」 // Kawada negó con la cabeza. «No, la rodilla. El día antes de llover me duele.»
{記事|きじ}が {新聞|しんぶん}に {出|で}ると、{親切|しんせつ}な {医者|いしゃ}が {村|むら}まで {来|き}て、{川田|かわだ}さんの {膝|ひざ}を {治|なお}して くれた。 // Cuando salió el artículo, un médico muy amable vino hasta el pueblo y le curó la rodilla.
{川田|かわだ}さんは {走|はし}れる ほど {元気|げんき}に なった。でも、{天気|てんき}は {全然|ぜんぜん} {当|あ}たらなく なった。 // Kawada se puso tan bien que podía correr. Pero dejó de acertar el tiempo por completo.
{村|むら}の {人|ひと}たちは {少|すこ}し {困|こま}ったが、{怒|おこ}る {人|ひと}は いなかった。{川田|かわだ}さんが {毎日|まいにち} {楽|たの}しそうに {歩|ある}いて いるからだ。 // La gente del pueblo lo notó un poco, pero nadie se enfadó. Es que cada día se le ve pasear tan feliz…
{昨日|きのう}、{川田|かわだ}さんの {奥|おく}さんに {会|あ}った。「{心配|しんぱい}しないで。{最近|さいきん}、{私|わたし}の {腰|こし}が {痛|いた}いの。{明日|あした}は {雨|あめ}よ。」 // Ayer me encontré con su mujer. «No os preocupéis. Últimamente me duele a mí la espalda. Mañana llueve.»
?{川田|かわだ}さんは どうして {天気|てんき}が わかりましたか。 // {雨|あめ}の {前|まえ}に {膝|ひざ}が {痛|いた}く なったから // {空|そら}の {色|いろ}を {見|み}て いたから // テレビを よく {見|み}て いたから // {新聞|しんぶん}を {読|よ}んで いたから // «雨の 前の 日は、膝が 痛く なるんだ».
?{膝|ひざ}が {治|なお}って、{何|なに}が {変|か}わりましたか。 // {天気|てんき}が {当|あ}たらなく なった // {歩|ある}けなく なった // {村|むら}の {人|ひと}が {怒|おこ}った // {医者|いしゃ}に なった // 天気は 全然 当たらなく なった.
?これからは、{誰|だれ}が {天気|てんき}を {当|あ}てそうですか。 // {川田|かわだ}さんの {奥|おく}さん // {記者|きしゃ}の「{私|わたし}」 // {親切|しんせつ}な {医者|いしゃ} // テレビの {人|ひと} // Ahora le duele la espalda a ella: «明日は 雨よ».
#H // {空|あ}いて いる {席|せき} // El asiento libre
{毎朝|まいあさ}、{私|わたし}は {同|おな}じ バスの {同|おな}じ {席|せき}に {座|すわ}る。{隣|となり}には、いつも {同|おな}じ おじいさんが {座|すわ}る。 // Cada mañana me siento en el mismo sitio del mismo autobús. A mi lado se sienta siempre el mismo abuelo.
{私|わたし}たちは {話|はな}した ことが ない。{会|あ}うと {少|すこ}し {頭|あたま}を {下|さ}げる。それだけだ。 // Nunca hemos hablado. Al vernos inclinamos un poco la cabeza. Nada más.
ある {朝|あさ}、おじいさんが {乗|の}って こなかった。{次|つぎ}の {日|ひ}も、その {次|つぎ}の {日|ひ}も、{隣|となり}の {席|せき}は {空|あ}いて いた。 // Una mañana, el abuelo no subió. Ni al día siguiente, ni al otro: el asiento de al lado seguía vacío.
{名前|なまえ}も {知|し}らない {人|ひと}なのに、{心配|しんぱい}で {仕事|しごと}に {集中|しゅうちゅう}できなかった。どうして {一度|いちど}も {話|はな}さなかったのだろう。 // No sabía ni su nombre y, sin embargo, de la preocupación no me concentraba en el trabajo. ¿Por qué no habíamos hablado ni una vez?
{一週間後|いっしゅうかんご}、おじいさんは バスに {乗|の}って きた。{私|わたし}は {思|おも}わず {大|おお}きな {声|こえ}で {言|い}った。「おはよう ございます！ お{元気|げんき}でしたか。」 // Una semana después, el abuelo subió al autobús. Sin querer, dije en voz alta: «¡Buenos días! ¿Ha estado bien?».
おじいさんは びっくりして、それから {笑|わら}った。「{孫|まご}が {生|う}まれたので、{娘|むすめ}の {家|いえ}に {行|い}って いたんです。{見|み}ますか。」 // El abuelo se sorprendió y luego sonrió. «Ha nacido mi nieto y estaba en casa de mi hija. ¿Quiere verlo?»
{携帯電話|けいたいでんわ}の {中|なか}に、{赤|あか}ちゃんの {写真|しゃしん}が {百枚|ひゃくまい}ぐらい あった。{私|わたし}は {降|お}りる バス{停|てい}を {二|ふた}つも {過|す}ぎて しまった。 // En el móvil había unas cien fotos del bebé. Me pasé dos paradas de la mía.
{会社|かいしゃ}には {遅|おく}れたが、とても いい {朝|あさ}だった。 // Llegué tarde al trabajo, pero fue una mañana estupenda.
?「{私|わたし}」と おじいさんは、{前|まえ}は どんな {関係|かんけい}でしたか。 // {顔|かお}は {知|し}って いるが、{話|はな}した ことは なかった // {同|おな}じ {会社|かいしゃ}で {働|はたら}いて いた // {家族|かぞく}だった // {毎日|まいにち} {長|なが}く {話|はな}して いた // 話した ことが ない: solo se saludaban con la cabeza.
?おじいさんは どうして {一週間|いっしゅうかん} バスに {乗|の}りませんでしたか。 // {孫|まご}に {会|あ}いに {行|い}って いたから // {病気|びょうき}で {入院|にゅういん}して いたから // {会社|かいしゃ}を {辞|や}めたから // バスが {嫌|きら}いに なったから // «孫が 生まれたので、娘の 家に 行って いたんです».
?「{私|わたし}」は どうして {会社|かいしゃ}に {遅|おく}れましたか。 // {写真|しゃしん}を {見|み}て いて、{降|お}りなかったから // {朝|あさ} {起|お}きられなかったから // バスが {来|こ}なかったから // おじいさんを {探|さが}して いたから // Viendo las fotos se pasó dos paradas.
#H // {最後|さいご}の {授業|じゅぎょう} // La última clase
{島|しま}の {小学校|しょうがっこう}には、{生徒|せいと}が {一人|ひとり}しか いない。{六年生|ろくねんせい}の カイだ。カイが {卒業|そつぎょう}したら、{学校|がっこう}は {閉|し}まる。 // En el colegio de la isla solo queda un alumno: Kai, de sexto. Cuando se gradúe, el colegio cerrará.
{先生|せんせい}も {一人|ひとり}だ。{石井|いしい} {先生|せんせい}は {最後|さいご}の {授業|じゅぎょう}で、「{今日|きょう}は カイが {先生|せんせい}です」と {言|い}った。 // También hay un solo profesor. En la última clase, Ishii dijo: «Hoy el profesor eres tú, Kai».
カイは {困|こま}ったが、{少|すこ}し {考|かんが}えて、{先生|せんせい}を {外|そと}へ {連|つ}れて いった。{海|うみ}の {前|まえ}で {止|と}まって、{魚|さかな}の {名前|なまえ}を {一|ひと}つずつ {教|おし}えた。 // Kai no sabía qué hacer, pero lo pensó y se llevó al profesor afuera. Se detuvo frente al mar y le enseñó los nombres de los peces, uno a uno.
{風|かぜ}の {読|よ}み{方|かた}、{船|ふね}の {音|おと}の {違|ちが}い、{月|つき}と {海|うみ}の {関係|かんけい}。{先生|せんせい}は {六年間|ろくねんかん} この {島|しま}に いたのに、{知|し}らない ことばかりだった。 // Cómo leer el viento, en qué se distinguen los barcos por el ruido, la relación de la luna y el mar… El profesor llevaba seis años en la isla y casi nada de eso lo sabía.
「{誰|だれ}に {習|なら}ったの？」「おじいちゃんと、{島|しま}の みんなに。」 // «¿Quién te lo ha enseñado?» «Mi abuelo y toda la gente de la isla.»
{先生|せんせい}は ノートを {閉|と}じて、{言|い}った。「{学校|がっこう}は {今日|きょう}で {終|お}わりますが、{授業|じゅぎょう}は {終|お}わりませんね。」 // El profesor cerró el cuaderno y dijo: «El colegio se acaba hoy, pero las clases no».
{春|はる}、カイは {船|ふね}で {中学校|ちゅうがっこう}へ {通|かよ}い{始|はじ}めた。{石井|いしい} {先生|せんせい}は {島|しま}に {残|のこ}った。{今|いま}は カイの おじいちゃんの {生徒|せいと}だ。 // En primavera, Kai empezó a ir en barco al instituto. Ishii se quedó en la isla. Ahora es alumno del abuelo de Kai.
?{学校|がっこう}は どうして {閉|し}まりますか。 // {生徒|せいと}が いなく なるから // {先生|せんせい}が {辞|や}めるから // {建物|たてもの}が {古|ふる}いから // {船|ふね}が {来|こ}ないから // Solo queda Kai, y se gradúa.
?{最後|さいご}の {授業|じゅぎょう}では、{誰|だれ}が {教|おし}えましたか。 // カイ // {石井|いしい} {先生|せんせい} // おじいちゃん // {島|しま}の みんな // «今日は 海が 先生です».
?{石井|いしい} {先生|せんせい}は {今|いま}、{何|なに}を して いますか。 // {島|しま}に {残|のこ}って、おじいちゃんに {習|なら}って いる // {中学校|ちゅうがっこう}で {教|おし}えて いる // {船|ふね}を {運転|うんてん}して いる // {町|まち}に {帰|かえ}って {休|やす}んで いる // 今は 海の おじいちゃんの 生徒だ.
#H // {間違|まちが}い{電話|でんわ} // Una llamada equivocada
{日曜日|にちようび}の {夜|よる}、{電話|でんわ}が {鳴|な}った。「もしもし、たかし？ お{母|かあ}さんだけど、ちゃんと {食|た}べてる？」 // Un domingo por la noche sonó el teléfono. «¿Takashi? Soy mamá. ¿Estás comiendo bien?»
{私|わたし}は たかしでは ない。「{違|ちが}います」と {言|い}おうと したが、{声|こえ}が とても {優|やさ}しかったので、つい「うん、{食|た}べてるよ」と {答|こた}えて しまった。 // Yo no soy Takashi. Iba a decir «se equivoca», pero la voz era tan dulce que se me escapó: «Sí, sí que como».
{女|おんな}の {人|ひと}は {嬉|うれ}しそうに、{畑|はたけ}の {野菜|やさい}の ことや {犬|いぬ}の ことを {話|はな}した。{十分|じゅっぷん}ぐらい {話|はな}して、「また {来週|らいしゅう}ね」と {電話|でんわ}は {切|き}れた。 // La mujer, contenta, me habló de las verduras del huerto y del perro. Hablamos unos diez minutos y colgó con un «hasta la semana que viene».
{次|つぎ}の {日曜日|にちようび}、{私|わたし}は {本当|ほんとう}の ことを {話|はな}して {謝|あやま}ろうと {決|き}めて いた。また {電話|でんわ}が {鳴|な}った。 // El domingo siguiente había decidido decirle la verdad y pedirle perdón. El teléfono volvió a sonar.
「あの、すみません。{実|じつ}は {私|わたし}、たかしさんでは ないんです。」{電話|でんわ}の {向|む}こうで、{小|ちい}さな {笑|わら}い{声|ごえ}が した。 // «Verá, perdone. En realidad no soy Takashi.» Al otro lado se oyó una risita.
「{知|し}って いましたよ。たかしは もっと {声|こえ}が {低|ひく}いもの。でも、あなたも {一人|ひとり}で ご{飯|はん}を {食|た}べて いるんじゃないかと {思|おも}って。」 // «Ya lo sabía. Takashi tiene la voz más grave. Pero pensé que quizá usted también estaría cenando sin compañía.»
その {通|とお}りだった。{私|わたし}は {何|なに}も {言|い}えなかった。 // Así era. No pude decir nada.
{次|つぎ}の {日|ひ}、{私|わたし}は {久|ひさ}しぶりに {自分|じぶん}の {母|はは}に {電話|でんわ}を かけた。「もしもし、お{母|かあ}さん？ ちゃんと {食|た}べてる？」 // Al día siguiente, después de mucho tiempo, llamé a mi propia madre. «¿Mamá? ¿Estás comiendo bien?»
?「{私|わたし}」は {最初|さいしょ} どうして「{違|ちが}います」と {言|い}いませんでしたか。 // {声|こえ}が {優|やさ}しかったから // {名前|なまえ}が たかしだから // {母|はは}の {声|こえ}だったから // すぐに {切|き}れたから // 声が とても 優しかったので.
?{女|おんな}の {人|ひと}は どうして {間違|まちが}いだと わかりましたか。 // たかしの {声|こえ}は もっと {低|ひく}いから // 「{私|わたし}」が {名前|なまえ}を {言|い}ったから // {番号|ばんごう}を {見|み}たから // たかしが {隣|となり}に いたから // «たかしは もっと 声が 低いもの».
?「{私|わたし}」は {次|つぎ}の {日|ひ} {何|なに}を しましたか。 // {自分|じぶん}の {母|はは}に {電話|でんわ}した // たかしさんに {会|あ}った // {女|おんな}の {人|ひと}に {謝|あやま}った // {畑|はたけ}へ {行|い}った // 自分の 母に 電話を かけた.
#H // {山|やま}の {上|うえ}の {約束|やくそく} // La promesa de la cima
{祖父|そふ}は {毎年|まいとし} {秋|あき}に、{同|おな}じ {山|やま}に {登|のぼ}る。{今年|ことし}は {足|あし}が {悪|わる}いので、{私|わたし}が {代|か}わりに {登|のぼ}る ことに なった。 // Mi abuelo sube cada otoño a la misma montaña. Este año tiene mal la pierna, así que me tocó subir en su lugar.
「{頂上|ちょうじょう}に {着|つ}いたら、この {箱|はこ}を {開|あ}けて くれ」と {祖父|そふ}は {言|い}った。{小|ちい}さいが、{少|すこ}し {重|おも}い {箱|はこ}だった。 // «Cuando llegues a la cima, abre esta caja», me dijo. Era pequeña, pero pesaba un poco.
{道|みち}は {思|おも}ったより {急|きゅう}で、{途中|とちゅう}で {何度|なんど}も {休|やす}んだ。{祖父|そふ}は {八|はち}{十歳|じゅっさい}に なっても、ここを {登|のぼ}って いたのだ。 // El camino era más empinado de lo que pensaba y descansé varias veces. ¡Y mi abuelo lo subía a los ochenta años!
{頂上|ちょうじょう}には、{知|し}らない おじいさんが {座|すわ}って いた。{私|わたし}を {見|み}ると、「{山本|やまもと}の お{孫|まご}さんかい？」と {聞|き}いた。 // En la cima había sentado un señor mayor que no conocía. Al verme preguntó: «¿No serás de la familia de Yamamoto, su nieto?».
{箱|はこ}を {開|あ}けると、{将棋|しょうぎ}の {駒|こま}と、{手紙|てがみ}が {入|はい}って いた。「{今年|ことし}は {孫|まご}が {相手|あいて}だ。{優|やさ}しく して やって くれ。」 // Abrí la caja: había piezas de shōgi y una carta. «Este año tu rival es mi nieto. No seas muy duro con él.»
{二人|ふたり}は {若|わか}い {時|とき}に ここで {出会|であ}って、{毎年|まいとし} {一回|いっかい}だけ {将棋|しょうぎ}を する {約束|やくそく}を したのだと いう。もう {五十年|ごじゅうねん}も {続|つづ}いて いる。 // Al parecer, se conocieron allí de jóvenes y prometieron jugar una sola partida de shōgi al año. Llevan ya cincuenta.
{私|わたし}は {十分|じゅっぷん}で {負|ま}けた。おじいさんは {嬉|うれ}しそうに {笑|わら}って、「{来年|らいねん}は {三人|さんにん}で やろう」と {言|い}った。 // Perdí en diez minutos. El señor se rio encantado y dijo: «El año que viene jugamos los tres».
{山|やま}を {下|お}りながら、{私|わたし}は {将棋|しょうぎ}の {本|ほん}を {買|か}おうと {思|おも}った。 // Mientras bajaba, pensé en comprarme un libro de shōgi.
?{今年|ことし}、{祖父|そふ}は どうして {山|やま}に {登|のぼ}りませんでしたか。 // {足|あし}が {悪|わる}かったから // {仕事|しごと}が あったから // {天気|てんき}が {悪|わる}かったから // {約束|やくそく}を {忘|わす}れたから // 今年は 足が 悪いので.
?{祖父|そふ}と {山|やま}の おじいさんの {約束|やくそく}は {何|なん}ですか。 // {一年|いちねん}に {一回|いっかい}、{山|やま}で {将棋|しょうぎ}を する こと // {一年|いちねん}に {一回|いっかい}、{手紙|てがみ}を {書|か}く こと // {孫|まご}と {山|やま}に {登|のぼ}る こと // {箱|はこ}を {交換|こうかん}する こと // 毎年 一回だけ 将棋を する 約束.
?「{私|わたし}」は どうして {将棋|しょうぎ}の {本|ほん}を {買|か}おうと {思|おも}いましたか。 // {来年|らいねん}までに {上手|じょうず}に なりたいから // {祖父|そふ}に あげたいから // {山|やま}で {読|よ}みたいから // おじいさんに {頼|たの}まれたから // Perdió en diez minutos y el año que viene jugarán los tres.
`;
const CUENTOS = [];
loadTexts(CUENTOS_TEXT, CUENTOS);
CUENTOS.forEach(t => { t.k = 'L'; t.story = true; });

// ---------- Palabras del diccionario que hay en un texto ----------
// Cada trozo entre espacios empieza por una palabra: se busca la entrada más larga que encaje en escritura y lectura.
// Palabras de las historias que no son entradas del diccionario: se explican al tocarlas, pero no se estudian aparte
const STORY_GLOSS = `日|ひ|día;弾く|ひく|tocar (un instrumento);みんな|みんな|todos;温かい|あたたかい|caliente, templado;上る|のぼる|subir;巡りさん|まわりさん|agente de policía (お巡りさん);北海道|ほっかいどう|Hokkaidō, la gran isla del norte;今朝|けさ|esta mañana;物|もの|cosa;弁当|べんとう|comida para llevar;無くす|なくす|perder;無くなる|なくなる|desaparecer;間|あいだ|durante, entre;時|とき|cuando, momento;後|あと|después;角|かど|esquina;他|ほか|otro, los demás;店長|てんちょう|encargado de la tienda;空く|あく|quedar libre;下りる|おりる|bajar;孫さん|まごさん|nieto (お孫さん, con respeto);客様|きゃくさま|cliente (お客様, muy formal);所|ところ|lugar;月|つき|luna;かぶる|かぶる|llevar en la cabeza;けんか|けんか|pelea, discusión;びっくり|びっくり|susto, sorpresa;ばんそうこう|ばんそうこう|tirita;にこにこ|にこにこ|sonriente;ホーム|ホーム|andén;ペット|ペット|mascota;はがき|はがき|postal;ライト|ライト|lámpara, luz;インターネット|インターネット|internet;まじめに|まじめに|en serio;かなう|かなう|cumplirse (un sueño);ちょうだい|ちょうだい|dame (familiar);おじいちゃん|おじいちゃん|abuelito;つい|つい|sin querer, sin pensar;ミルク|ミルク|leche;ユキ|ユキ|nombre: «Nieve»;シロ|シロ|nombre: «Blanco»;ケン|ケン|Ken (nombre);リサ|リサ|Lisa (nombre);カイ|カイ|Kai (nombre);ゆい|ゆい|Yui (nombre);たかし|たかし|Takashi (nombre);田中さん|たなかさん|Tanaka (apellido);木村さん|きむらさん|Kimura (apellido);小林さん|こばやしさん|Kobayashi (apellido);森さん|もりさん|Mori (apellido);川田さん|かわださん|Kawada (apellido);山田|やまだ|Yamada (apellido);中村|なかむら|Nakamura (apellido);石井|いしい|Ishii (apellido);山本|やまもと|Yamamoto (apellido);三人|さんにん|tres personas;四人|よにん|cuatro personas;五人|ごにん|cinco personas;一回|いっかい|una vez;三回|さんかい|tres veces;四月|しがつ|abril;一本|いっぽん|uno (cosas largas);一通|いっつう|una (carta);一か月|いっかげつ|un mes;一週間後|いっしゅうかんご|una semana después;二週間後|にしゅうかんご|dos semanas después;十歳|じゅっさい|diez años;三十歳|さんじゅっさい|treinta años;何万人|なんまんにん|decenas de miles de personas;十分|じゅっぷん|diez minutos;六年生|ろくねんせい|alumno de sexto;九時|くじ|las nueve;七時|しちじ|las siete;九時半|くじはん|las nueve y media;八時|はちじ|las ocho;三時|さんじ|las tres;一枚|いちまい|uno (cosas planas);一度|いちど|una vez;花屋|はなや|floristería;卵焼き|たまごやき|tortilla japonesa;三月|さんがつ|marzo;三十分後|さんじゅっぷんご|media hora después;十五分|じゅうごふん|quince minutos;四十分|よんじゅっぷん|cuarenta minutos;十年|じゅうねん|diez años;二十年|にじゅうねん|veinte años;五十年|ごじゅうねん|cincuenta años;百枚|ひゃくまい|cien (cosas planas);六年間|ろくねんかん|durante seis años;鳴る|なる|sonar;いす|いす|silla;アメリカ|アメリカ|Estados Unidos;ワン|ワン|guau;おじさん|おじさん|señor (de mediana edad)`;
const KANA_ONLY = /^[ぁ-んァ-ヶー]+$/, ROWS = { う: 'わいうえおっ', く: 'かきくけこい', ぐ: 'がぎぐげごい', す: 'さしすせそ', つ: 'たちつてとっ', ぬ: 'なにぬねのん', ぶ: 'ばびぶべぼん', む: 'まみむめもん', る: 'らりるれろっ', い: 'いくかけさそな' };
const ICHIDAN = /[いきぎしじちにひびみりえけげせぜてでねへべめれ]る$/;
let WORD_IX = null;
function storyIndex() {
  if (WORD_IX) return WORD_IX; WORD_IX = {};
  const gloss = (STORY_GLOSS + ';' + STORY_GLOSS2).split(';').map(l => l.split('|')).filter(g => !VOCAB.some(e => e.jp === g[0] && e.kana === g[1])).map(([jp, kana, es]) => ({ id: 'x_' + jp, cat: 'gloss', jp, kana, es, lvl: 0 }));
  for (const e of [...VOCAB, ...gloss]) {
    const add = (jp, kana, next) => (WORD_IX[jp[0]] = WORD_IX[jp[0]] || []).push({ e, jp, kana, next });
    const end = e.kana.slice(-1), kj = !KANA_ONLY.test(e.jp), conj = e.jp.slice(-1) === end && ROWS[end] && /^[^ァ-ヶ]+$/.test(e.jp);
    if (/来る$/.test(e.jp)) for (const r of 'くきこ') add(e.jp.slice(0, -1), e.kana.slice(0, -2) + r, '');
    else if (conj && e.jp.length > (kj ? 1 : 2)) { if (!kj) add(e.jp, e.kana); add(e.jp.slice(0, -1), e.kana.slice(0, -1), end === 'る' && ICHIDAN.test(e.kana) ? '' : ROWS[end] + (e.jp === '行く' ? 'っ' : '')); }
    else add(e.jp, e.kana);
    if (/..*する$/.test(e.jp) && e.jp.length > 2) add(e.jp.slice(0, -2), e.kana.slice(0, -2), 'さしすせ');
  }
  return WORD_IX;
}
// Lo que puede ir detrás de una palabra escrita solo en kana sin que sea otra distinta
const AFTER_KANA = /^($|[、。！？」』…]|は|が|を|に|で|と|も|の|へ|や|か|な|だ|し|ね|よ|まで|から|より|ぐらい|だけ|さん|たち)/, FALSE_STEM = /^(いた|たか|しま(?!っ))/, NO_ENTRY = /^(しまった|ある|いる)$/;
const bareOf = c => c.replace(/^[「『（]+/, '');
function wordAt(chunk) {
  const c = bareOf(chunk), p = c.replace(/\{([^|}]+)\|[^}]+\}/g, '$1'), r = c.replace(/\{[^|}]+\|([^}]+)\}/g, '$1');
  let best = null;
  for (const w of storyIndex()[p[0]] || []) {
    if (!p.startsWith(w.jp) || !r.startsWith(w.kana)) continue;
    const rest = p.slice(w.jp.length), stem = w.next !== undefined;
    if (NO_ENTRY.test(w.jp) || (!stem && w.jp.length === 1 && /^[一-龯]/.test(rest))) continue;      // 三月 no es 三
    if (stem ? (w.next && !w.next.includes(rest[0] || '-')) || (!w.next && !(w.jp.length > 1 ? /^[ぁ-ん、。]/ : /^[ぁ-ん]/).test(rest)) : /^(ま[しすせ]|たい|ながら)/.test(rest)) continue;
    if (!r.slice(w.kana.length).startsWith(rest.match(/^[ぁ-ん]*/)[0])) continue;      // 話した no es 話 (はなし)
    if (!stem && /[^ぁ-ん]し$/.test(w.jp) && /^[たて]/.test(rest)) continue;      // 流した viene de 流す, no de 流し
    if (KANA_ONLY.test(w.jp) && (stem ? FALSE_STEM.test(p) : !AFTER_KANA.test(rest))) continue;
    if (!best || w.jp.length > best.jp.length || (w.jp.length === best.jp.length && w.e.lvl < best.e.lvl)) best = w;
  }
  return best ? best.e : /^[おご]\{/.test(c) ? wordAt(c.slice(1)) : null;
}
const chunksIn = jp => jp.split(/([ 　]+|(?<=[、。！？…」』])(?=[^、。！？…」』 　])|(?=[「『]))/).filter(Boolean);
const storyWords = t => t.ws || (t.ws = [...new Set(t.ls.flatMap(l => chunksIn(l.raw || l.jp).map(wordAt)).filter(e => e && e.cat === 'word'))]);

// ---------- Qué historia toca ----------
// Conocida: respondida bien alguna vez, o de un nivel ya superado
const knowsWord = e => { const k = S.known[e.id]; return k && (k.m > 0 || k.ko) ? k.m > 0 : e.lvl < S.level; };
const storyNew = t => storyWords(t).filter(e => !S.known[e.id] && e.lvl >= S.level);
const storyPct = t => { const w = storyWords(t); return w.filter(knowsWord).length / w.length; };
// Primero las que no se han leído, y entre ellas las que se entienden casi enteras pero enseñan algo (alrededor del 95%)
function storyList() {
  const read = t => (t.id in (S.reads || {}) ? 1 : 0);
  return CUENTOS.filter(t => t.lvl <= Math.max(1, S.level)).map(t => ({ t, pct: storyPct(t) })).sort((a, b) => read(a.t) - read(b.t) || Math.abs(a.pct - .95) - Math.abs(b.pct - .95));
}
async function storyMenu() {
  if (S.level < 1) return say({ who: 'Sakura', es: 'Primero aprende el hiragana y el katakana. Al llegar a <b>N5</b> podrás leer historias.' });
  for (;;) {
    let l = storyList();
    if (S.level >= 3) {                                  // son muchas: primero el nivel, con la que mejor viene ahora arriba
      const top = l.find(x => x.t.lvl >= S.level - 1), lv = [...new Set(l.map(x => x.t.lvl))].sort((a, b) => b - a), of = n => l.filter(x => x.t.lvl === n);
      const c = await choose([`⭐ ${jpHTML(top.t.title)}<small><b>Para ti ahora</b> · ${LEVELS[top.t.lvl].tag} · ${esc(top.t.es)}<br>Conoces el ${Math.round(top.pct * 100)}%</small>`, ...lv.map(n => `📗 Historias de ${LEVELS[n].tag}<small>${of(n).filter(x => x.t.id in (S.reads || {})).length} de ${of(n).length} leídas</small>`), 'Volver'], { cls: 'menu' });
      if (c === 0) { await doStory(top.t); continue; }
      if (c < 0 || c > lv.length) return;
      l = of(lv[c - 1]);
    }
    const c = await choose([...l.map(({ t, pct }, i) => { const w = storyNew(t).length; return `${t.id in (S.reads || {}) ? (textOk(t) ? '✅' : '📝') : i ? '📗' : '⭐'} ${jpHTML(t.title)}<small>${i || t.id in (S.reads || {}) ? '' : S.level >= 3 ? '<b>Empieza por esta</b> · ' : '<b>Para ti ahora</b> · '}${LEVELS[t.lvl].tag} · ${esc(t.es)}<br>Conoces el ${Math.round(pct * 100)}%${w ? ` · ${w} ${w === 1 ? 'nueva' : 'nuevas'}` : ''}</small>`; }), 'Volver'], { cls: 'menu texts' });
    if (!l[c]) { if (S.level >= 3) continue; return; }
    await doStory(l[c].t);
  }
}

// ---------- Leer ----------
// Devuelve las palabras consultadas, o null si se deja a medias
function storyPanel(t) {
  return new Promise(res => {
    const seen = new Set(), news = new Set(storyNew(t)), ws = [];
    const line = l => chunksIn(l.raw || l.jp).map(c => { if (l.raw && !c.trim()) return ''; const e = wordAt(c); if (!e) return jpHTML(c); ws.push(e); return `<span class="sw${news.has(e) ? ' new' : ''}" data-w="${ws.length - 1}">${jpHTML(c)}</span>`; }).join('');
    const el = overlay('panel lread story', `<h2>📗 ${jpHTML(t.title)}</h2><div class="small">${esc(t.es)} · ${textBtn(t)}</div>${t.ls.map(l => `<div class="lt"><div class="ljp">${line(l)}</div></div>`).join('')}<div class="lgo"><button class="btn">Ir a las preguntas</button></div><div class="swinfo"></div><button class="close">✖</button>`);
    const info = el.querySelector('.swinfo'), sp = [...el.querySelectorAll('.sw')]; let at = -1, tm = 0;
    info.innerHTML = `<small>${TOUCH ? 'Toca una palabra' : 'Toca una palabra o usa ◀ ▶'} para ver qué significa.${news.size ? ' Las subrayadas son nuevas.' : ''}</small>`;
    const show = (i, move) => {
      if (sp[at]) sp[at].classList.remove('on');
      at = i; const e = ws[i]; clearTimeout(tm); if (move) tm = setTimeout(() => seen.add(e), 900); else seen.add(e);      // con las flechas se pasa por encima de muchas: cuenta donde te paras
      sp[i].classList.add('on');
      info.innerHTML = `<b>${e.jp}</b>${e.jp !== e.kana ? ` ${e.kana}` : ''} ${S.opts.romaji ? `<span class="ro">${esc(e.romaji || romaji(e.kana))}</span>` : ''} = ${esc(e.es)}`;
      if (move) sp[i].scrollIntoView({ block: 'center' });
    };
    const end = v => { clearTimeout(tm); popModal(m); el.remove(); hush(); sfx('sel'); res(v); };
    const m = { key(k) {
      if (k === 'up' || k === 'down') el.scrollTop += k === 'up' ? -70 : 70;
      else if (k === 'left' || k === 'right') { if (sp.length) show((at + (k === 'left' ? sp.length - (at < 0 ? 0 : 1) : 1)) % sp.length, true); }
      else if (k === 'a') end([...seen]); else if (k === 'b' || k === 'start') end(null);
    } };
    el.addEventListener('click', ev => {
      if (ev.target.closest('.close')) return end(null);
      if (ev.target.closest('.btn')) return end([...seen]);
      const w = ev.target.closest('.sw'); if (w) show(+w.dataset.w);
    });
    pushModal(m);
  });
}
const STORY_ADD = 6;                                    // palabras que se ofrecen al terminar: pocas, para que no se acumulen
async function doStory(t) {
  const seen = await storyPanel(t); if (!seen) return;
  let hits = 0;
  for (let i = 0; i < t.qs.length; i++) {
    const header = `<div class="prog">${LEVELS[t.lvl].tag} · pregunta ${i + 1} de ${t.qs.length}</div>`;
    if ((await askQuestion(textQ(t, i, false), { feedback: true, full: true, header })).ok) hits++;
  }
  const best = (S.reads = S.reads || {})[t.id] || 0;
  if (hits > best) S.xp += 10 * (hits - best);
  S.reads[t.id] = Math.max(best, hits); planNote('L');
  // lo que has tenido que consultar y ya estabas estudiando vuelve antes al repaso, sin perder estrellas
  for (const e of seen) { const k = S.known[e.id]; if (k && k.due > Date.now()) k.due = Date.now(); }
  save();
  await textPanel(t, true, `${hits === t.qs.length ? '✅ ¡Superado!' : '📝 Casi:'} ${hits} de ${t.qs.length}`);
  const add = storyWords(t).filter(e => !S.known[e.id] && (seen.includes(e) || e.lvl >= S.level)).sort((a, b) => seen.includes(b) - seen.includes(a) || a.lvl - b.lvl).slice(0, STORY_ADD);
  if (add.length && await choose(['Sí, añadirlas', 'Ahora no'], { prompt: { who: 'Sakura', es: `¿Añadimos ${add.length === 1 ? 'esta palabra' : 'estas palabras'} a tu diccionario?<br>${add.map(e => `<b>${wordHTML(e)}</b> ${esc(e.es)}`).join(' · ')}` } }) === 0) {
    add.forEach(e => learn(e.id)); sfx('learn'); save(); toast(`📖 ${add.length === 1 ? 'Una palabra nueva' : `${add.length} palabras nuevas`} en tu diccionario`);
  }
  checkRank();
}
