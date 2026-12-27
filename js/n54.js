'use strict';
// ============================================================
//  Ampliación de N5 y N4: lecturas, avisos y diálogos
//  Mismo formato que js/lecturas.js. Lo nuevo, siempre al final.
// ============================================================
const N54_TEXT = `
@1
#L // {私|わたし}の {自転車|じてんしゃ} // Mi bicicleta
{私|わたし}の {自転車|じてんしゃ}は {青|あお}いです。{去年|きょねん}の {誕生日|たんじょうび}に、{祖父|そふ}に もらいました。 // Mi bicicleta es azul. Me la regaló mi abuelo el año pasado por mi cumpleaños.
{毎日|まいにち} この {自転車|じてんしゃ}で {駅|えき}まで {行|い}きます。{駅|えき}からは {電車|でんしゃ}に {乗|の}ります。 // Cada día voy con ella hasta la estación. Desde allí cojo el tren.
{昨日|きのう}は {雨|あめ}でしたから、{駅|えき}まで バスで {行|い}きました。バスは {人|ひと}が {多|おお}くて、{大変|たいへん}でした。 // Ayer llovía, así que fui a la estación en autobús. Iba lleno y fue un agobio.
?{自転車|じてんしゃ}は {誰|だれ}に もらいましたか。 // おじいさん // お{父|とう}さん // お{兄|にい}さん // {友|とも}だち // 祖父に もらいました: 祖父 es mi abuelo; el de otro, おじいさん.
?{昨日|きのう}は {駅|えき}まで {何|なん}で {行|い}きましたか。 // バス // {自転車|じてんしゃ} // {電車|でんしゃ} // {歩|ある}いて // Llovía: «駅まで バスで 行きました».
#L // {母|はは}への メモ // Una nota para mamá
お{母|かあ}さんへ。{友|とも}だちの {家|いえ}で {宿題|しゅくだい}を します。{五時|ごじ}に {帰|かえ}ります。 // Mamá: voy a hacer los deberes en casa de una amiga. Vuelvo a las cinco.
{冷蔵庫|れいぞうこ}の ケーキを {一|ひと}つ {食|た}べました。とても おいしかったです。 // Me he comido uno de los pasteles de la nevera. Estaba muy rico.
{犬|いぬ}の {散歩|さんぽ}は まだです。{帰|かえ}ってから、{私|わたし}が {行|い}きます。 // Aún no he sacado al perro. Lo saco yo cuando vuelva.
?この {人|ひと}は、{今|いま}から {何|なに}を しますか。 // {友|とも}だちと {宿題|しゅくだい}を します // {犬|いぬ}と {散歩|さんぽ}を します // ケーキを {食|た}べます // {買|か}い{物|もの}に {行|い}きます // 友だちの 家で 宿題を します.
?まだ して いない ことは {何|なん}ですか。 // {犬|いぬ}の {散歩|さんぽ} // ケーキを {食|た}べる こと // メモを {書|か}く こと // {冷蔵庫|れいぞうこ}を {開|あ}ける こと // 犬の 散歩は まだです.
#L // {日本|にほん}の {家|いえ} // La casa japonesa
{先月|せんげつ}、{日本人|にほんじん}の {友|とも}だちの {家|いえ}に {初|はじ}めて {行|い}きました。{私|わたし}の {国|くに}の {家|いえ}と {違|ちが}いますから、とても {面白|おもしろ}かったです。 // El mes pasado fui por primera vez a casa de una amiga japonesa. Es distinta de las casas de mi país, así que fue muy interesante.
まず、{入口|いりぐち}で {靴|くつ}を {脱|ぬ}ぎました。{友|とも}だちの お{母|かあ}さんが「スリッパを どうぞ」と {言|い}いました。でも、{畳|たたみ}の {部屋|へや}では、スリッパも {脱|ぬ}ぎます。{私|わたし}は {知|し}りませんでしたから、スリッパで {入|はい}りました。{友|とも}だちは {笑|わら}って、{教|おし}えて くれました。 // Primero me descalcé en la entrada. Su madre me ofreció unas zapatillas. Pero en la habitación de tatami también se quitan. Como no lo sabía, entré con ellas. Mi amiga se rio y me lo explicó.
それから、みんなで {晩|ばん}ご{飯|はん}を {食|た}べました。テーブルが {低|ひく}くて、いすは ありませんでした。{足|あし}が {少|すこ}し {痛|いた}かったですが、ご{飯|はん}は とても おいしかったです。 // Luego cenamos todos juntos. La mesa era baja y no había sillas. Me dolieron un poco las piernas, pero la cena estaba buenísima.
{来月|らいげつ}は、{友|とも}だちが {私|わたし}の {家|いえ}に {来|き}ます。{私|わたし}の {国|くに}の {料理|りょうり}を {作|つく}りたいです。 // El mes que viene mi amiga vendrá a mi casa. Quiero preparar comida de mi país.
?{友|とも}だちは どうして {笑|わら}いましたか。 // この {人|ひと}が スリッパで {畳|たたみ}の {部屋|へや}に {入|い}りましたから // この {人|ひと}が {靴|くつ}を {脱|ぬ}ぎましたから // この {人|ひと}の {足|あし}が {痛|いた}かったですから // テーブルが {低|ひく}かったですから // En el tatami también se quitan las zapatillas.
?{晩|ばん}ご{飯|はん}は どうでしたか。 // おいしかったですが、{足|あし}が {痛|いた}く なりました // おいしく なかったです // いすに {座|すわ}って {食|た}べました // この {人|ひと}が {作|つく}りました // 足が 少し 痛かったですが、ご飯は とても おいしかったです.
?{来月|らいげつ}、この {人|ひと}は {何|なに}を しますか。 // {家|いえ}で {料理|りょうり}を {作|つく}ります // {国|くに}へ {帰|かえ}ります // {友|とも}だちの {家|いえ}に {行|い}きます // スリッパを {買|か}います // 私の 国の 料理を 作りたいです.
#L // {祖母|そぼ}と {電話|でんわ} // El teléfono y mi abuela
{祖母|そぼ}は {北海道|ほっかいどう}に {一人|ひとり}で {住|す}んで います。{八|はち}{十歳|じゅっさい}ですが、とても {元気|げんき}です。{毎日|まいにち} {畑|はたけ}で {野菜|やさい}を {作|つく}って います。 // Mi abuela vive sola en Hokkaidō. Tiene ochenta años, pero está muy bien. Cada día cultiva verduras en su huerto.
{私|わたし}は {毎週|まいしゅう} {日曜日|にちようび}の {夜|よる}、{祖母|そぼ}に {電話|でんわ}を します。{前|まえ}は {声|こえ}だけでしたが、{去年|きょねん} {祖母|そぼ}は {新|あたら}しい {電話|でんわ}を {買|か}いました。{今|いま}は {顔|かお}を {見|み}ながら {話|はな}します。 // Todos los domingos por la noche la llamo. Antes solo oíamos la voz, pero el año pasado se compró un teléfono nuevo. Ahora hablamos viéndonos la cara.
{初|はじ}めは {難|むずか}しかったです。{祖母|そぼ}の {顔|かお}は {見|み}えないで、いつも {天井|てんじょう}が {見|み}えました。{今|いま}は とても {上手|じょうず}です。{先週|せんしゅう}は、{畑|はたけ}の {大|おお}きい かぼちゃを {見|み}せて くれました。 // Al principio fue difícil. No se le veía la cara, siempre se veía el techo. Ahora lo hace muy bien. La semana pasada me enseñó una calabaza enorme del huerto.
{冬休|ふゆやす}みに {北海道|ほっかいどう}へ {行|い}きます。{祖母|そぼ}と {一緒|いっしょ}に、その かぼちゃで スープを {作|つく}ります。 // En las vacaciones de invierno iré a Hokkaidō. Haremos juntas una sopa con esa calabaza.
?この {人|ひと}は いつ {祖母|そぼ}に {電話|でんわ}を しますか。 // {日曜日|にちようび}の {夜|よる} // {毎晩|まいばん} // {土曜日|どようび}の {夜|よる} // {日曜日|にちようび}の {朝|あさ} // 毎週 日曜日の 夜.
?{初|はじ}めは、{何|なに}が {難|むずか}しかったですか。 // {顔|かお}を {見|み}せる こと // {電話|でんわ}を {買|か}う こと // {野菜|やさい}を {作|つく}る こと // {大|おお}きい {声|こえ}で {話|はな}す こと // 祖母の 顔は 見えないで、いつも 天井が 見えました.
?{冬休|ふゆやす}みに {何|なに}を しますか。 // {祖母|そぼ}と スープを {作|つく}ります // {新|あたら}しい {電話|でんわ}を {買|か}います // {祖母|そぼ}と {畑|はたけ}で {働|はたら}きます // {祖母|そぼ}を {東京|とうきょう}に {呼|よ}びます // 祖母と 一緒に、その かぼちゃで スープを 作ります.
#L // スポーツ{教室|きょうしつ}の お{知|し}らせ // Clases de deporte
【さくら{町|まち} スポーツ{教室|きょうしつ}】{四月|しがつ}から {新|あたら}しい {教室|きょうしつ}が {始|はじ}まります。 // Clases de deporte de Sakura-chō. En abril empiezan nuevos cursos.
◆{水泳|すいえい}：{月曜日|げつようび} {夜|よる} {七時|しちじ}から {八時|はちじ}まで。{一|いっ}か{月|げつ} {四千円|よんせんえん}。◆テニス：{水曜日|すいようび} {午前|ごぜん} {十時|じゅうじ}から {十一時|じゅういちじ}まで。{一|いっ}か{月|げつ} {三千円|さんぜんえん}。 // Natación: lunes, de 19 a 20 h, 4.000 yenes al mes. Tenis: miércoles, de 10 a 11 h, 3.000 yenes al mes.
◆ダンス：{土曜日|どようび} {午後|ごご} {二時|にじ}から {三時|さんじ}まで。{一|いっ}か{月|げつ} {三千円|さんぜんえん}。◆サッカー（{小学生|しょうがくせい}だけ）：{日曜日|にちようび} {午前|ごぜん} {九時|くじ}から {十時|じゅうじ}まで。{一|いっ}か{月|げつ} {二|に}{千円|せんえん}。 // Baile: sábados, de 14 a 15 h, 3.000 yenes al mes. Fútbol (solo niños de primaria): domingos, de 9 a 10 h, 2.000 yenes al mes.
{初|はじ}めての {人|ひと}は {一回|いっかい} {無料|むりょう}です。{三月|さんがつ} {二十五日|にじゅうごにち}までに、{電話|でんわ}で {名前|なまえ}を {言|い}って ください。 // La primera clase es gratis para los nuevos. Llamad y dad vuestro nombre antes del 25 de marzo.
?{田中|たなか}さんは {会社員|かいしゃいん}です。{月曜日|げつようび}から {金曜日|きんようび}まで、{毎日|まいにち} {夜|よる} {八時|はちじ}まで {仕事|しごと}を します。どの {教室|きょうしつ}に {行|い}く ことが できますか。 // ダンス // {水泳|すいえい} // テニス // サッカー // Trabaja toda la semana hasta las ocho: queda el sábado. El fútbol es solo para niños.
?{教室|きょうしつ}に {行|い}きたい {人|ひと}は、{初|はじ}めに {何|なに}を しますか。 // {電話|でんわ}を します // お{金|かね}を {送|おく}ります // {名前|なまえ}を {書|か}きに {行|い}きます // メールを {書|か}きます // 電話で 名前を 言って ください.
#L // アパートの お{知|し}らせ // Pisos en alquiler
【アパートを {探|さが}して いる {学生|がくせい}の {皆|みな}さんへ】{大学|だいがく}の {近|ちか}くの {部屋|へや}を {紹介|しょうかい}します。 // Para estudiantes que buscan piso: habitaciones cerca de la universidad.
Ａ：{大学|だいがく}まで {歩|ある}いて {五分|ごふん}。{一|いっ}か{月|げつ} {五万円|ごまんえん}。お{風呂|ふろ}が ありません。Ｂ：{大学|だいがく}まで {自転車|じてんしゃ}で {十分|じゅっぷん}。{一|いっ}か{月|げつ} {四|よん}{万|まん}{円|えん}。お{風呂|ふろ}が あります。ペットは だめです。 // A: a 5 minutos a pie. 50.000 yenes al mes. Sin baño. B: a 10 minutos en bici. 40.000 yenes al mes. Con baño. No se admiten mascotas.
Ｃ：{大学|だいがく}まで バスで {十五分|じゅうごふん}。{一|いっ}か{月|げつ} {四|よん}{万|まん}{五千円|ごせんえん}。お{風呂|ふろ}が あります。{猫|ねこ}と {住|す}む ことが できます。Ｄ：{大学|だいがく}まで {歩|ある}いて {三分|さんぷん}。{一|いっ}か{月|げつ} {七|なな}{万|まん}{円|えん}。お{風呂|ふろ}が あります。{猫|ねこ}も {犬|いぬ}も {大丈夫|だいじょうぶ}です。 // C: a 15 minutos en autobús. 45.000 yenes al mes. Con baño. Se admiten gatos. D: a 3 minutos a pie. 70.000 yenes al mes. Con baño. Se admiten gatos y perros.
{部屋|へや}を {見|み}たい {人|ひと}は、{土曜日|どようび}の {午前|ごぜん}に {事務所|じむしょ}へ {来|き}て ください。{日曜日|にちようび}は {休|やす}みです。 // Quien quiera ver las habitaciones, que venga a la oficina el sábado por la mañana. Los domingos cerramos.
?リンさんは {猫|ねこ}が います。お{風呂|ふろ}が ある {部屋|へや}が いいです。お{金|かね}は {一|いっ}か{月|げつ} {五万円|ごまんえん}までです。どの {部屋|へや}が いいですか。 // Ｃ // Ａ // Ｂ // Ｄ // Gato, baño y como mucho 50.000 yenes: C. D también admite gatos, pero cuesta 70.000.
?{部屋|へや}を {見|み}たいです。いつ {行|い}きますか。 // {土曜日|どようび}の {十時|じゅうじ} // {土曜日|どようび}の {三時|さんじ} // {日曜日|にちようび}の {十時|じゅうじ} // {月曜日|げつようび}の {夜|よる} // 土曜日の 午前.
@2
#L // {図書館|としょかん}からの メール // Un correo de la biblioteca
{田中|たなか}{様|さま}。{予約|よやく}なさった {本|ほん}「{日本|にほん}の {庭|にわ}」が {届|とど}きました。 // Sr. Tanaka: ha llegado el libro que reservó, «Jardines de Japón».
{来週|らいしゅう}の {金曜日|きんようび}までに、{一階|いっかい}の {受付|うけつけ}へ {取|と}りに {来|き}て ください。それを {過|す}ぎると、{次|つぎ}に {待|ま}って いる {方|かた}に お{貸|か}しします。 // Venga a recogerlo a la recepción de la planta baja antes del próximo viernes. Pasada esa fecha, se lo prestaremos a la siguiente persona en espera.
なお、{前|まえ}に お{借|か}りに なった {本|ほん}が {一|いっ}{冊|さつ}、まだ {返|かえ}って いません。{返|かえ}して いただかないと、{新|あたら}しい {本|ほん}は お{貸|か}しできませんので、{一緒|いっしょ}に お{持|も}ち ください。 // Además, falta por devolver un libro que se llevó antes. Si no lo devuelve no podremos prestarle otro, así que tráigalo también.
?{田中|たなか}さんは、{図書館|としょかん}へ {何|なに}を {持|も}って いかなければ なりませんか。 // {前|まえ}に {借|か}りた {本|ほん} // 「{日本|にほん}の {庭|にわ}」 // {本|ほん}の お{金|かね} // {予約|よやく}の メール // 返して いただかないと、新しい 本は お貸しできません.
?{来週|らいしゅう}の {金曜日|きんようび}を {過|す}ぎると、どう なりますか。 // ほかの {人|ひと}が {本|ほん}を {借|か}ります // お{金|かね}を {払|はら}わなければ なりません // {図書館|としょかん}が {休|やす}みに なります // {本|ほん}が {家|いえ}に {届|とど}きます // 次に 待って いる 方に お貸しします.
#L // {朝|あさ}の {散歩|さんぽ} // El paseo de la mañana
{医者|いしゃ}に「もっと {運動|うんどう}した ほうが いい」と {言|い}われて、{毎朝|まいあさ} {三十分|さんじゅっぷん} {歩|ある}く ことに した。 // El médico me dijo que me convenía hacer más ejercicio, así que decidí caminar media hora cada mañana.
{初|はじ}めは {早|はや}く {起|お}きるのが つらくて、{何度|なんど}も やめようと {思|おも}った。でも、{歩|ある}いて いる うちに、{知|し}らなかった {店|みせ}や、きれいな {花|はな}の {咲|さ}く {庭|にわ}を {見|み}つけた。 // Al principio me costaba madrugar y pensé en dejarlo muchas veces. Pero caminando descubrí tiendas que no conocía y un jardín lleno de flores.
{今|いま}では、{雨|あめ}の {日|ひ}に {歩|ある}けないと、なんだか {残念|ざんねん}な {気持|きも}ちに なる。{体|からだ}の ために {始|はじ}めたのに、{今|いま}は {楽|たの}しいから {続|つづ}けて いる。 // Ahora, si llueve y no puedo salir, me da pena. Empecé por la salud, pero sigo porque me gusta.
?この {人|ひと}は どうして {歩|ある}き{始|はじ}めましたか。 // {医者|いしゃ}に {言|い}われたから // {花|はな}が {好|す}きだから // {店|みせ}を {探|さが}して いたから // {早|はや}く {起|お}きられるから // 医者に「もっと 運動した ほうが いい」と 言われて.
?{今|いま}は どうして {続|つづ}けて いますか。 // {歩|ある}くのが {楽|たの}しいから // {体|からだ}が まだ {悪|わる}いから // {医者|いしゃ}が {怒|おこ}るから // {雨|あめ}の {日|ひ}が {好|す}きだから // 今は 楽しいから 続けて いる.
#L // エレベーターの {工事|こうじ} // Obras en el ascensor
マンションに お{住|す}まいの {皆様|みなさま}へ。{来週|らいしゅう}の {火曜日|かようび}、エレベーターの {工事|こうじ}を {行|おこな}います。 // A los vecinos del edificio: el martes que viene se harán obras en el ascensor.
{時間|じかん}は {午前|ごぜん} {九時|くじ}から {午後|ごご} {四時|よじ}までです。その {間|あいだ}、エレベーターは {使|つか}えません。{階段|かいだん}を ご{利用|りよう} ください。{工事|こうじ}の {音|おと}が {大|おお}きく なる ことが あります。 // Será de 9 a 16 h. Durante ese tiempo no se podrá usar. Utilicen las escaleras. Puede haber ruido.
{重|おも}い {荷物|にもつ}が {届|とど}く {予定|よてい}の {方|かた}は、{別|べつ}の {日|ひ}に {変|か}えて もらって ください。ご{迷惑|めいわく}を おかけしますが、よろしく お{願|ねが}いいたします。 // Quien espere paquetes pesados, que pida que se los lleven otro día. Disculpen las molestias.
?{火曜日|かようび}の {午後|ごご} {二時|にじ}に、{住|す}んで いる {人|ひと}は どう しますか。 // {階段|かいだん}を {使|つか}います // エレベーターを {使|つか}います // {外|そと}に {出|で}ては いけません // {工事|こうじ}を {手伝|てつだ}います // Hasta las cuatro no funciona: 階段を ご利用 ください.
?{火曜日|かようび}に {大|おお}きい {荷物|にもつ}が {届|とど}く {人|ひと}は、どう した ほうが いいですか。 // {届|とど}く {日|ひ}を {変|か}えて もらう // {階段|かいだん}の {下|した}に {置|お}いて もらう // {工事|こうじ}の {人|ひと}に {運|はこ}んで もらう // {朝|あさ} {九時|くじ}に {届|とど}けて もらう // 別の 日に 変えて もらって ください.
#L // {弟|おとうと}の {夢|ゆめ} // El sueño de mi hermano
{弟|おとうと}は {小|ちい}さい ころから {電車|でんしゃ}が {大好|だいす}きで、{将来|しょうらい}は {運転手|うんてんしゅ}に なると {言|い}って いました。 // A mi hermano le encantan los trenes desde pequeño, y siempre decía que sería conductor.
ところが、{高校生|こうこうせい}に なってから、{目|め}が {悪|わる}く なって しまいました。{弟|おとうと}は とても がっかりして、しばらく {電車|でんしゃ}の {話|はなし}を しませんでした。 // Pero en el instituto empezó a perder vista. Se llevó un chasco enorme y durante un tiempo no volvió a hablar de trenes.
{先週|せんしゅう}、{弟|おとうと}が {急|きゅう}に「{電車|でんしゃ}を {作|つく}る {会社|かいしゃ}に {入|い}りたい」と {言|い}いました。{久|ひさ}しぶりに、{弟|おとうと}の うれしそうな {顔|かお}を {見|み}ました。 // La semana pasada, de pronto, dijo que quería entrar en una empresa que fabrica trenes. Hacía mucho que no lo veía tan contento.
?{弟|おとうと}は どうして がっかりしましたか。 // {運転手|うんてんしゅ}に なれないと {思|おも}ったから // {電車|でんしゃ}が {嫌|きら}いに なったから // {高校|こうこう}に {入|い}れなかったから // {会社|かいしゃ}に {入|い}れなかったから // Tenía mala vista y quería ser conductor.
?{弟|おとうと}は {今|いま}、{何|なに}を したいと {思|おも}って いますか。 // {電車|でんしゃ}を {作|つく}りたい // {電車|でんしゃ}を {運転|うんてん}したい // {目|め}の {医者|いしゃ}に なりたい // {電車|でんしゃ}の {写真|しゃしん}を {撮|と}りたい // 電車を 作る 会社に 入りたい.
#L // {間違|まちが}えた バス // El autobús equivocado
{去年|きょねん}の {秋|あき}、{一人|ひとり}で {京都|きょうと}を {旅行|りょこう}した ときの ことです。お{寺|てら}へ {行|い}く バスに {乗|の}ったつもりでしたが、{三十分|さんじゅっぷん} たっても {着|つ}きません。{窓|まど}の {外|そと}には、{田|た}んぼと {山|やま}しか {見|み}えなく なりました。{反対|はんたい}の {方|ほう}へ {行|い}く バスに {乗|の}って しまったのです。 // Fue el otoño pasado, viajando solo por Kioto. Creía haber cogido el autobús del templo, pero a la media hora no llegaba. Por la ventana ya solo se veían arrozales y montañas. Había cogido el que iba en dirección contraria.
{最後|さいご}の {停留所|ていりゅうじょ}で {降|お}りると、{次|つぎ}の バスは {一時間半後|いちじかんはんご}でした。{困|こま}って いると、{畑|はたけ}で {働|はたら}いて いた おじいさんが「お{茶|ちゃ}でも {飲|の}んで いきなさい」と {声|こえ}を かけて くれました。 // Bajé en la última parada y el siguiente autobús tardaría hora y media. No sabía qué hacer, y un anciano que trabajaba en el campo me dijo: «Anda, pasa a tomar un té».
おじいさんの {家|いえ}で、お{茶|ちゃ}と {柿|かき}を いただきました。おじいさんは、{昔|むかし} この {村|むら}には {学校|がっこう}が あって、{子|こ}どもが {百人|ひゃくにん}も いたと {話|はな}して くれました。{今|いま}は、いちばん {若|わか}い {人|ひと}が {六|ろく}{十歳|じゅっさい}だそうです。 // En su casa me dio té y caquis. Me contó que antes en el pueblo había una escuela con cien niños. Ahora, dice, el más joven tiene sesenta años.
{結局|けっきょく}、その {日|ひ}、お{寺|てら}は {見|み}られませんでした。でも、{京都|きょうと}の {旅行|りょこう}で いちばん よく {覚|おぼ}えて いるのは、あの {柿|かき}の {味|あじ}です。{今年|ことし}の {秋|あき}は、{間違|まちが}えないで、あの バスに {乗|の}ろうと {思|おも}って います。 // Al final ese día no pude ver el templo. Pero lo que más recuerdo del viaje es el sabor de aquel caqui. Este otoño pienso coger aquel autobús, y esta vez no por error.
?この {人|ひと}は どうして {遠|とお}くまで {行|い}って しまいましたか。 // {反対|はんたい}の {方|ほう}へ {行|い}く バスに {乗|の}ったから // バスの {中|なか}で {寝|ね}て いたから // お{寺|てら}が {山|やま}の {中|なか}に あったから // おじいさんに {会|あ}いたかったから // 反対の 方へ 行く バスに 乗って しまった.
?おじいさんの {村|むら}は、{今|いま} どう なって いますか。 // お{年寄|としよ}りだけに なった // {子|こ}どもが {増|ふ}えた // {新|あたら}しい {学校|がっこう}が できた // だれも {住|す}んで いない // いちばん 若い 人が 六十歳だそうです.
?{旅行|りょこう}で いちばん {心|こころ}に {残|のこ}って いるのは {何|なん}ですか。 // {村|むら}で {食|た}べた {柿|かき} // {京都|きょうと}の お{寺|てら} // バスの {窓|まど}から {見|み}た {山|やま} // {昔|むかし}の {学校|がっこう}の {写真|しゃしん} // いちばん よく 覚えて いるのは、あの 柿の 味です.
?「{間違|まちが}えないで、あの バスに {乗|の}ろう」とは、どういう {意味|いみ}ですか。 // もう {一度|いちど} あの {村|むら}へ {行|い}きたい // {今度|こんど}は お{寺|てら}へ {行|い}きたい // バスには もう {乗|の}りたくない // {新|あたら}しい バスを {探|さが}したい // Aquel autobús lleva al pueblo del anciano: esta vez quiere ir a propósito.
#L // {箸|はし}の {使|つか}い{方|かた} // Aprender a usar los palillos
{私|わたし}が {日本|にほん}に {来|き}て いちばん {練習|れんしゅう}したのは、{漢字|かんじ}では なくて、{箸|はし}の {使|つか}い{方|かた}です。{初|はじ}めは {豆|まめ}を {一|ひと}つ {取|と}るのに {一分|いっぷん}も かかりました。{食堂|しょくどう}の {人|ひと}が フォークを {持|も}って きて くれる ことも ありましたが、{私|わたし}は いつも {断|ことわ}って いました。 // Lo que más he practicado desde que vine a Japón no son los kanji, sino los palillos. Al principio tardaba un minuto entero en coger una judía. A veces en el comedor me traían un tenedor, pero yo siempre lo rechazaba.
{半年|はんとし} たって、やっと {上手|じょうず}に {使|つか}えるように なりました。すると、{今度|こんど}は {日本人|にほんじん}の {友|とも}だちに「{箸|はし}で {食|た}べ{物|もの}を {渡|わた}しては いけないよ」と {注意|ちゅうい}されました。{箸|はし}から {箸|はし}へ {渡|わた}すのは、お{葬式|そうしき}の ときに する ことだからです。 // Al cabo de medio año por fin los manejaba bien. Entonces una amiga japonesa me avisó: «No se pasa la comida de palillos a palillos». Es algo que se hace en los funerales.
ご{飯|はん}に {箸|はし}を {立|た}てるのも、{同|おな}じ {理由|りゆう}で だめだそうです。{使|つか}い{方|かた}が {上手|じょうず}に なるだけでは {足|た}りなくて、その {後|うし}ろに ある {考|かんが}え{方|かた}も {知|し}らなければ ならないのだと {思|おも}いました。 // Clavar los palillos en el arroz tampoco se puede, por el mismo motivo. Pensé que no basta con saber usarlos: hay que conocer la idea que hay detrás.
{言葉|ことば}も {同|おな}じかもしれません。{正|ただ}しい {文|ぶん}が {作|つく}れても、いつ、だれに {言|い}うかを {知|し}らないと、{相手|あいて}を {困|こま}らせて しまいます。{箸|はし}も {言葉|ことば}も、まだまだ {練習中|れんしゅうちゅう}です。 // Quizá con la lengua pase igual. Aunque hagas frases correctas, si no sabes cuándo ni a quién decirlas, pones al otro en un apuro. Con los palillos y con la lengua sigo practicando.
?{食堂|しょくどう}の {人|ひと}が フォークを {持|も}って きた とき、この {人|ひと}は どう しましたか。 // {使|つか}わなかった // {喜|よろこ}んで {使|つか}った // {箸|はし}と {一緒|いっしょ}に {使|つか}った // {友|とも}だちに {渡|わた}した // 私は いつも 断って いました.
?{箸|はし}から {箸|はし}へ {食|た}べ{物|もの}を {渡|わた}しては いけないのは どうしてですか。 // お{葬式|そうしき}で する ことだから // {食|た}べ{物|もの}が {落|お}ちるから // {時間|じかん}が かかるから // {箸|はし}が {汚|よご}れるから // お葬式の ときに する ことだからです.
?この {人|ひと}は、{言葉|ことば}に ついて どう {思|おも}って いますか。 // {使|つか}う {場面|ばめん}も {知|し}らなければ ならない // {正|ただ}しい {文|ぶん}が {作|つく}れれば {十分|じゅうぶん}だ // {箸|はし}より ずっと {簡単|かんたん}だ // {漢字|かんじ}を いちばん {練習|れんしゅう}するべきだ // いつ、だれに 言うかを 知らないと、相手を 困らせて しまいます.
?この {人|ひと}は {今|いま}、{箸|はし}の {使|つか}い{方|かた}を どう {思|おも}って いますか。 // まだ {練習|れんしゅう}が {必要|ひつよう}だ // もう {完全|かんぜん}に できる // {覚|おぼ}える {意味|いみ}が ない // {日本人|にほんじん}より {上手|じょうず}だ // まだまだ 練習中です.
#L // {夏|なつ}の {体験|たいけん}{教室|きょうしつ} // Talleres de verano
【{夏|なつ}の {体験|たいけん}{教室|きょうしつ}の ご{案内|あんない}】{市民|しみん}センターでは、{八月|はちがつ}に {四|よっ}つの {教室|きょうしつ}を {開|ひら}きます。 // Talleres de verano: el Centro Cívico organiza cuatro talleres en agosto.
①お{皿|さら}を {作|つく}る {教室|きょうしつ}：{八月|はちがつ} {三日|みっか}（{土|ど}）{十時|じゅうじ}から {十|じゅう}{二時|にじ}。{材料代|ざいりょうだい} {二|に}{千円|せんえん}。{作|つく}った お{皿|さら}は、{一|いっ}か{月後|げつご}に {取|と}りに {来|き}て ください。②そば{作|つく}り：{八月|はちがつ} {十日|とおか}（{土|ど}）{十時|じゅうじ}から {一時|いちじ}。{材料代|ざいりょうだい} {千|せん}{五百円|ごひゃくえん}。{作|つく}った そばは、その {場|ば}で {食|た}べられます。 // 1. Hacer un plato: sábado 3 de agosto, de 10 a 12 h. Material: 2.000 yenes. El plato se recoge al cabo de un mes. 2. Hacer soba: sábado 10, de 10 a 13 h. Material: 1.500 yenes. Se come allí mismo.
③{浴衣|ゆかた}の {着方|きかた}：{八月|はちがつ} {十|じゅう}{四日|よっか}（{水|みず}）{六時|ろくじ}から {七時半|しちじはん}。{無料|むりょう}。{浴衣|ゆかた}は {自分|じぶん}で {持|も}って きて ください。④{写真|しゃしん}の {撮|と}り{方|かた}：{八月|はちがつ} {二十日|はつか}（{火|か}）{七時|しちじ}から {九時|くじ}。{五百円|ごひゃくえん}。カメラが ない {方|かた}には お{貸|か}しします。 // 3. Cómo ponerse el yukata: miércoles 14, de 18 a 19:30 h. Gratis. Traer yukata propio. 4. Fotografía: martes 20, de 19 a 21 h. 500 yenes. Prestamos cámara a quien no tenga.
【{申|もう}し{込|こ}み】{七月|しちがつ} {二十五日|にじゅうごにち}までに、{電話|でんわ}か {窓口|まどぐち}で お{申|もう}し{込|こ}み ください。{小学生|しょうがくせい}は、{大人|おとな}と {一緒|いっしょ}なら ①と ②に {参加|さんか}できます。③と ④は {中学生|ちゅうがくせい}からです。 // Inscripción: antes del 25 de julio, por teléfono o en ventanilla. Los niños de primaria pueden ir a los talleres 1 y 2 con un adulto. Los talleres 3 y 4 son a partir de secundaria.
{申|もう}し{込|こ}みの {後|あと}で {来|こ}られなく なった {場合|ばあい}は、{三日前|みっかまえ}までに ご{連絡|れんらく} ください。その {後|あと}は、{材料代|ざいりょうだい}を いただきます。 // Si después no puede asistir, avise al menos tres días antes. Pasado ese plazo se cobrará el material.
?{小学生|しょうがくせい}の {娘|むすめ}と {一緒|いっしょ}に {参加|さんか}して、{作|つく}った {物|もの}を その {日|ひ}に {食|た}べたいです。どの {教室|きょうしつ}が いいですか。 // ②の {教室|きょうしつ} // ①の {教室|きょうしつ} // ③の {教室|きょうしつ} // ④の {教室|きょうしつ} // 作った そばは、その 場で 食べられます, y los niños pueden ir con un adulto.
?{会社員|かいしゃいん}の {森|もり}さんは、{平日|へいじつ}の {夜|よる} {七時|しちじ}からなら {行|い}けます。{何|なに}も {持|も}って いません。どの {教室|きょうしつ}に {参加|さんか}できますか。 // ④の {教室|きょうしつ} // ③の {教室|きょうしつ} // ②の {教室|きょうしつ} // ①の {教室|きょうしつ} // El de yukata empieza a las seis; el de fotografía, a las siete, y prestan cámara.
?{八月|はちがつ} {八日|ようか}に、②の {教室|きょうしつ}に {行|い}けなく なったと {電話|でんわ}しました。どう なりますか。 // {千|せん}{五百円|ごひゃくえん} {払|はら}わなければ ならない // {何|なに}も {払|はら}わなくても いい // {別|べつ}の {日|ひ}に {参加|さんか}できる // {五百円|ごひゃくえん} {払|はら}わなければ ならない // El 8 faltan solo dos días para el 10: hay que pagar el material.
#L // {市民|しみん}プールの ご{利用|りよう}{案内|あんない} // Normas de la piscina municipal
【{市民|しみん}プールの ご{利用|りよう}{案内|あんない}】{時間|じかん}：{午前|ごぜん} {九時|くじ}から {午後|ごご} {九時|くじ}まで（{土日|どにち}は {午後|ごご} {六時|ろくじ}まで）。{休|やす}み：{毎週|まいしゅう} {月曜日|げつようび}。{月曜日|げつようび}が {祝日|しゅくじつ}の {場合|ばあい}は、{次|つぎ}の {日|ひ}が {休|やす}みに なります。 // Piscina municipal. Horario: de 9 a 21 h (sábados y domingos, hasta las 18 h). Cierra los lunes; si el lunes es festivo, cierra al día siguiente.
【{料金|りょうきん}】{大人|おとな} {六百円|ろっぴゃくえん}、{子|こ}ども {三百円|さんびゃくえん}、{六十|ろくじゅう}{五歳|ごさい}{以上|いじょう}の {方|かた} {四|よん}{百円|ひゃくえん}。{午後|ごご} {五時|ごじ}からは、{全員|ぜんいん} {半分|はんぶん}の {料金|りょうきん}に なります。{十回|じゅっかい}{券|けん}は {大人|おとな} {五千円|ごせんえん}です。 // Precios: adultos 600 yenes, niños 300, mayores de 65 años 400. A partir de las 17 h, mitad de precio para todos. Bono de diez entradas para adultos: 5.000 yenes.
【お{願|ねが}い】{泳|およ}ぐ ときは {必|かなら}ず {帽子|ぼうし}を かぶって ください。{帽子|ぼうし}は {受付|うけつけ}で {二百円|にひゃくえん}で {買|か}えます。{眼鏡|めがね}、{時計|とけい}、{指輪|ゆびわ}は {外|はず}して ください。 // Por favor: es obligatorio nadar con gorro. Se venden en recepción por 200 yenes. Quítense las gafas, el reloj y los anillos.
{小学校|しょうがっこう} {三年生|さんねんせい}までの お{子|こ}さんは、{大人|おとな}と {一緒|いっしょ}に {入|はい}って ください。お{酒|さけ}を {飲|の}んだ {方|かた}は ご{利用|りよう} いただけません。 // Los niños de hasta tercero de primaria deben entrar con un adulto. No se permite la entrada a quien haya bebido alcohol.
?{水曜日|すいようび}の {午後|ごご} {六時|ろくじ}に、{大人|おとな} {一人|ひとり}で {行|い}きます。{帽子|ぼうし}は {持|も}って いません。{全部|ぜんぶ}で いくら {払|はら}いますか。 // {五百円|ごひゃくえん} // {六百円|ろっぴゃくえん} // {八百円|はっぴゃくえん} // {三百円|さんびゃくえん} // Desde las cinco, mitad: 300. Más el gorro, 200: 500 yenes.
?{月曜日|げつようび}が {祝日|しゅくじつ}の {週|しゅう}は、いつ プールが {休|やす}みですか。 // {火曜日|かようび} // {月曜日|げつようび} // {土曜日|どようび} // {日曜日|にちようび} // 次の 日が 休みに なります.
?プールを {使|つか}えないのは だれですか。 // お{酒|さけ}を {飲|の}んだ {人|ひと} // {七|なな}{十歳|じゅっさい}の {人|ひと} // {一人|ひとり}で {来|き}た {大人|おとな} // {小学校|しょうがっこう} {五年生|ごねんせい}の {子|こ}ども // お酒を 飲んだ 方は ご利用 いただけません.
@1
#E // {傘|かさ}を {買|か}う // Comprar un paraguas
Clienta: すみません、{傘|かさ}は ありますか。 // Perdone, ¿tienen paraguas?
Dependiente: はい。{黒|くろ}いのは {千円|せんえん}、{赤|あか}いのは {八百円|はっぴゃくえん}です。 // Sí. El negro cuesta mil yenes y el rojo, ochocientos.
Clienta: {赤|あか}いのは {少|すこ}し {小|ちい}さいですね。{大|おお}きいのが いいです。 // El rojo es un poco pequeño. Prefiero uno grande.
Dependiente: では、こちらの {黒|くろ}いのを どうぞ。 // Entonces, este negro.
Clienta: はい、それを ください。 // Sí, me lo llevo.
?{女|おんな}の {人|ひと}は いくら {払|はら}いますか。 // {千円|せんえん} // {八百円|はっぴゃくえん} // {千|せん}{八百円|はっぴゃくえん} // {二百円|にひゃくえん} // Se lleva el negro: 千円.
?{赤|あか}い {傘|かさ}は どうして {買|か}いませんでしたか。 // {小|ちい}さいですから // {高|たか}いですから // {色|いろ}が {嫌|きら}いですから // {古|ふる}いですから // 赤いのは 少し 小さいですね.
#E // {明日|あした}の {約束|やくそく} // La cita de mañana
Haru: {明日|あした}、{何時|なんじ}に {会|あ}いましょうか。 // ¿A qué hora quedamos mañana?
Aya: {映画|えいが}は {二時|にじ}からですね。{一時|いちじ}は どうですか。 // La peli es a las dos, ¿no? ¿Qué tal a la una?
Haru: {一緒|いっしょ}に {昼|ひる}ご{飯|はん}も {食|た}べませんか。 // ¿Y si comemos también juntos?
Aya: いいですね。じゃあ、{十|じゅう}{二時|にじ}に {駅|えき}の {前|まえ}で {会|あ}いましょう。 // Buena idea. Entonces, a las doce delante de la estación.
?{二人|ふたり}は {何時|なんじ}に {会|あ}いますか。 // {十|じゅう}{二時|にじ} // {一時|いちじ} // {二時|にじ} // {十一時|じゅういちじ} // Primero dicen la una, pero quieren comer juntos: 十二時.
?{二人|ふたり}は {会|あ}ってから、{初|はじ}めに {何|なに}を しますか。 // {昼|ひる}ご{飯|はん}を {食|た}べます // {映画|えいが}を {見|み}ます // {買|か}い{物|もの}を します // {電車|でんしゃ}に {乗|の}ります // La película es a las dos; antes, comen.
#E // {私|わたし}の {兄|あに} // Mi hermano mayor
Ken: この {写真|しゃしん}の {人|ひと}は {誰|だれ}ですか。 // ¿Quién es el de esta foto?
Mai: {兄|あに}です。{帽子|ぼうし}を かぶって いるのが {兄|あに}で、{隣|となり}が {兄|あに}の {友|とも}だちです。 // Mi hermano. El de la gorra es él, y al lado está su amigo.
Ken: {背|せ}が {高|たか}いですね。{学生|がくせい}ですか。 // Qué alto. ¿Es estudiante?
Mai: いいえ、{去年|きょねん}から {病院|びょういん}で {働|はたら}いて います。 // No, trabaja en un hospital desde el año pasado.
?お{兄|にい}さんは どの {人|ひと}ですか。 // {帽子|ぼうし}の {人|ひと} // {帽子|ぼうし}の {人|ひと}の {隣|となり}の {人|ひと} // {眼鏡|めがね}の {人|ひと} // {背|せ}が {低|ひく}い {人|ひと} // 帽子を かぶって いるのが 兄.
?お{兄|にい}さんは {今|いま}、{何|なに}を して いますか。 // {病院|びょういん}で {働|はたら}いて います // {大学|だいがく}で {勉強|べんきょう}して います // {写真|しゃしん}を {撮|と}って います // {病院|びょういん}で {寝|ね}て います // 去年から 病院で 働いて います.
#E // {教室|きょうしつ}の {机|つくえ} // Las mesas del aula
Profesora: {明日|あした}は {試験|しけん}ですから、{机|つくえ}を {並|なら}べましょう。 // Mañana hay examen, así que vamos a colocar las mesas.
Estudiante: はい。いくつ {要|い}りますか。 // Vale. ¿Cuántas hacen falta?
Profesora: {学生|がくせい}は {二|に}{十人|じゅうにん}です。{今|いま}、ここに {十五|じゅうご} ありますね。 // Son veinte alumnos. Ahora aquí hay quince, ¿no?
Estudiante: じゃあ、{隣|となり}の {教室|きょうしつ}から {五|いつ}つ {持|も}って きます。 // Entonces traigo cinco del aula de al lado.
?{学生|がくせい}は {机|つくえ}を いくつ {持|も}って きますか。 // {五|いつ}つ // {十五|じゅうご} // {二十|にじゅう} // {十|じゅう} // Hacen falta veinte y hay quince.
?{明日|あした}、{何|なに}が ありますか。 // {試験|しけん} // パーティー // {掃除|そうじ} // {旅行|りょこう} // 明日は 試験ですから.
#E // デパートの お{知|し}らせ // Aviso en los grandes almacenes
Megafonía: いらっしゃいませ。{今日|きょう}は ありがとう ございます。 // Bienvenidos y gracias por su visita.
Megafonía: {今日|きょう}は {六階|ろっかい}の レストランが {休|やす}みです。お{食事|しょくじ}は {地下|ちか} {一階|いっかい}の {食堂|しょくどう}を ご{利用|りよう} ください。 // Hoy el restaurante de la sexta planta está cerrado. Para comer, utilicen el comedor del primer sótano.
Megafonía: また、{三階|さんがい}で {子|こ}どもの {服|ふく}が {安|やす}く なって います。{夜|よる} {八時|はちじ}までです。どうぞ {三階|さんがい}へ。 // Además, en la tercera planta la ropa infantil está rebajada hasta las ocho de la tarde. ¡Visítenla!
?{今日|きょう}、ご{飯|はん}を {食|た}べたい {人|ひと}は どこへ {行|い}きますか。 // {地下|ちか} {一階|いっかい} // {六階|ろっかい} // {三階|さんがい} // {一階|いっかい} // El restaurante de la sexta está cerrado: 地下 一階の 食堂.
?{三階|さんがい}で {安|やす}いのは {何|なん}ですか。 // {子|こ}どもの {服|ふく} // {女|おんな}の {人|ひと}の {服|ふく} // {靴|くつ} // {食|た}べ{物|もの} // 三階で 子どもの 服が 安く なって います.
#E // {猫|ねこ}が いない // El gato no está
Hija: お{父|とう}さん、{猫|ねこ}が いない！ // ¡Papá, el gato no está!
Padre: ベッドの {下|さ}は {見|み}た？ // ¿Has mirado debajo de la cama?
Hija: {見|み}たけど、いなかった。{台所|だいどころ}にも いないよ。 // Sí, pero no estaba. En la cocina tampoco.
Padre: あ、{洗濯物|せんたくもの}の {箱|はこ}の {中|なか}で {寝|ね}て いるよ。{暖|あたた}かいからね。 // Ah, está durmiendo en el cesto de la ropa. Como está calentito…
?{猫|ねこ}は どこに いましたか。 // {箱|はこ}の {中|なか} // ベッドの {下|した} // {台所|だいどころ} // {庭|にわ} // 洗濯物の 箱の 中で 寝て いるよ.
?{猫|ねこ}は どうして そこに いましたか。 // {暖|あたた}かいですから // {静|しず}かですから // ご{飯|はん}が ありますから // {狭|せま}いですから // 暖かいからね.
#E // {誕生日|たんじょうび}の レストラン // Un restaurante para el cumpleaños
Yumi: {来週|らいしゅう}、{母|はは}の {誕生日|たんじょうび}です。{家族|かぞく} {五人|ごにん}で ご{飯|はん}を {食|た}べに {行|い}きたいですが、いい {店|みせ}を {知|し}って いますか。 // La semana que viene es el cumpleaños de mi madre. Queremos ir a comer los cinco. ¿Conoces algún sitio bueno?
Ken: {駅|えき}の {前|まえ}の すし{屋|や}は どうですか。おいしいですよ。 // ¿Qué tal el restaurante de sushi de delante de la estación? Está muy bueno.
Yumi: すしは いいですね。でも、{妹|いもうと}は {魚|さかな}が {嫌|きら}いなんです。 // El sushi está bien, pero a mi hermana pequeña no le gusta el pescado.
Ken: じゃあ、{公園|こうえん}の {隣|となり}の そば{屋|や}は？ {静|しず}かで、{庭|にわ}が きれいです。{天|てん}ぷらも ありますよ。 // ¿Y el restaurante de soba de al lado del parque? Es tranquilo y tiene un jardín precioso. También hay tempura.
Yumi: {母|はは}は {庭|にわ}が {好|す}きですから、{喜|よろこ}びます。{高|たか}いですか。 // A mi madre le gustan los jardines, le encantará. ¿Es caro?
Ken: いいえ、{一人|ひとり} {千|せん}{五百円|ごひゃくえん}ぐらいです。でも、{水曜日|すいようび}は {休|やす}みですよ。 // No, unos mil quinientos yenes por persona. Pero los miércoles cierran.
Yumi: {誕生日|たんじょうび}は {木曜日|もくようび}ですから、{大丈夫|だいじょうぶ}です。{今日|きょう}、{電話|でんわ}で {予約|よやく}します。ありがとう！ // El cumpleaños es el jueves, así que perfecto. Hoy llamo para reservar. ¡Gracias!
?ゆみさんは どの {店|みせ}に {行|い}きますか。 // そば{屋|や} // すし{屋|や} // {駅|えき}の {前|まえ}の {店|みせ} // {魚|さかな}の {店|みせ} // A la hermana no le gusta el pescado; eligen el de soba, junto al parque.
?お{母|かあ}さんは {何|なに}が {好|す}きですか。 // {庭|にわ} // {魚|さかな} // {天|てん}ぷら // {静|しず}かな {音楽|おんがく} // 母は 庭が 好きですから、喜びます.
?ゆみさんは、{今日|きょう} {何|なに}を しますか。 // {店|みせ}に {電話|でんわ}を します // そばを {食|た}べます // {公園|こうえん}へ {行|い}きます // プレゼントを {買|か}います // 今日、電話で 予約します.
#E // {電車|でんしゃ}の {忘|わす}れ{物|もの} // Un olvido en el tren
Turista: すみません。{電車|でんしゃ}の {中|なか}に {荷物|にもつ}を {忘|わす}れました。 // Perdone, me he dejado una cosa en el tren.
Jefe de estación: どんな {荷物|にもつ}ですか。 // ¿Qué es?
Turista: {小|ちい}さい {白|しろ}い かばんです。{中|なか}に {本|ほん}と {眼鏡|めがね}が あります。 // Un bolso blanco pequeño. Dentro hay un libro y unas gafas.
Jefe de estación: {財布|さいふ}や {電話|でんわ}は ありませんか。 // ¿Y la cartera o el teléfono?
Turista: それは ポケットに ありますから、{大丈夫|だいじょうぶ}です。 // Los llevo en el bolsillo, así que no hay problema.
Jefe de estación: よかったです。{何時|なんじ}の {電車|でんしゃ}に {乗|の}りましたか。 // Menos mal. ¿En qué tren ha venido?
Turista: {十時|じゅうじ}{十五分|じゅうごふん}の {電車|でんしゃ}です。{前|まえ}から {二|に}{番目|ばんめ}の {車|くるま}に {乗|の}りました。 // En el de las diez y cuarto. Iba en el segundo vagón.
Jefe de estación: {少|すこ}し {待|ま}って ください。……ありました。{次|つぎ}の {駅|えき}の {人|ひと}が {持|も}って います。{取|と}りに {行|い}く ことが できますか。 // Espere un momento… Ha aparecido. Lo tiene el personal de la estación siguiente. ¿Puede ir a buscarlo?
Turista: はい、すぐ {行|い}きます。ありがとう ございました！ // Sí, voy ahora mismo. ¡Muchas gracias!
?かばんの {中|なか}に {何|なに}が ありますか。 // {本|ほん}と {眼鏡|めがね} // {財布|さいふ}と {電話|でんわ} // {本|ほん}と {財布|さいふ} // {眼鏡|めがね}と {電話|でんわ} // La cartera y el teléfono están en el bolsillo.
?かばんは {今|いま} どこに ありますか。 // {次|つぎ}の {駅|えき} // {電車|でんしゃ}の {中|なか} // この {駅|えき} // ポケットの {中|なか} // 次の 駅の 人が 持って います.
?この {人|ひと}は これから どう しますか。 // {次|つぎ}の {駅|えき}へ {行|い}きます // ここで {待|ま}ちます // {電話|でんわ}を します // {家|いえ}へ {帰|かえ}ります // 取りに 行く: ir a recogerlo.
#E // {日本語|にほんご}の {勉強|べんきょう} // Cómo estudiar japonés
Mai: ケンさんは {日本語|にほんご}が {上手|じょうず}ですね。{毎日|まいにち} どのくらい {勉強|べんきょう}しますか。 // Hablas muy bien japonés, Ken. ¿Cuánto estudias al día?
Ken: {前|まえ}は {三時間|さんじかん} しましたが、{今|いま}は {一時間|いちじかん}ぐらいです。{仕事|しごと}が {忙|いそが}しいですから。 // Antes estudiaba tres horas; ahora, una más o menos. Es que tengo mucho trabajo.
Mai: どうやって {勉強|べんきょう}しますか。{本|ほん}を {読|よ}みますか。 // ¿Y cómo estudias? ¿Lees libros?
Ken: {本|ほん}も {読|よ}みますが、{朝|あさ} {電車|でんしゃ}で {日本|にほん}の {歌|うた}を {聞|き}きます。{好|す}きな {歌|うた}の {言葉|ことば}は、すぐに {覚|おぼ}えますよ。 // También leo, pero por la mañana, en el tren, escucho canciones japonesas. Las palabras de las canciones que te gustan se aprenden enseguida.
Mai: {楽|たの}しそうですね。{漢字|かんじ}は？ // Suena divertido. ¿Y los kanji?
Ken: {漢字|かんじ}は {難|むずか}しいです。{毎晩|まいばん}、{寝|ね}る {前|まえ}に {五|いつ}つ {書|か}きます。{朝|あさ}、もう {一度|いちど} {見|み}ます。 // Los kanji son difíciles. Todas las noches escribo cinco antes de dormir. Por la mañana los repaso.
Mai: {私|わたし}は スペイン{語|ご}を {勉強|べんきょう}したいです。{私|わたし}も {歌|うた}から {始|はじ}めます！ // Yo quiero estudiar español. ¡También empezaré por las canciones!
?ケンさんは {今|いま}、{毎日|まいにち} どのくらい {勉強|べんきょう}しますか。 // {一時間|いちじかん}ぐらい // {三時間|さんじかん}ぐらい // {五時間|ごじかん}ぐらい // {三十分|さんじゅっぷん}ぐらい // 前は 三時間 しましたが、今は 一時間ぐらいです.
?ケンさんは いつ {漢字|かんじ}を {書|か}きますか。 // {寝|ね}る {前|まえ} // {朝|あさ} {起|お}きてから // {電車|でんしゃ}の {中|なか}で // {仕事|しごと}の {後|あと}で // 毎晩、寝る 前に 五つ 書きます.
?マイさんは これから {何|なに}を しますか。 // スペイン{語|ご}の {歌|うた}を {聞|き}きます // {漢字|かんじ}を {五|いつ}つ {書|か}きます // {日本|にほん}の {歌|うた}を {歌|うた}います // {日本語|にほんご}の {本|ほん}を {読|よ}みます // 私も 歌から 始めます: quiere aprender español con canciones.
#E // {山|やま}へ {行|い}く {日|ひ} // La excursión a la montaña
Profesor: {皆|みな}さん、{来週|らいしゅう}の {金曜日|きんようび}は {山|やま}へ {行|い}きます。よく {聞|き}いて ください。 // Chicos, el viernes que viene vamos a la montaña. Escuchad bien.
Profesor: {朝|あさ} {七時半|しちじはん}に {学校|がっこう}に {来|き}て ください。{八時|はちじ}に バスが {出|で}ます。{遅|おく}れないで ください。 // Venid a la escuela a las siete y media. El autobús sale a las ocho. No lleguéis tarde.
Profesor: お{弁当|べんとう}と {飲|の}み{物|もの}を {持|も}って きて ください。お{菓子|かし}は いいですが、ゲームは だめです。{山|やま}は {寒|さむ}いですから、{上着|うわぎ}も {要|い}ります。 // Traed comida y bebida. Podéis traer dulces, pero no videojuegos. En la montaña hace frío, así que también hace falta una chaqueta.
Estudiante: {先生|せんせい}、{雨|あめ}の {日|ひ}は どう しますか。 // Profesor, ¿y si llueve?
Profesor: {雨|あめ}の {日|ひ}は、{山|やま}へ {行|い}きません。{学校|がっこう}で いつもの {勉強|べんきょう}を します。お{弁当|べんとう}は {持|も}って きて くださいね。 // Si llueve no iremos. Tendremos clase normal en la escuela. Pero traed la comida igualmente.
Estudiante: はい、わかりました。 // Vale, entendido.
?{学生|がくせい}は {何時|なんじ}に {学校|がっこう}に {来|き}ますか。 // {七時半|しちじはん} // {八時|はちじ} // {八時|はちじ}{半|はん} // {七時|しちじ} // El autobús sale a las ocho, pero hay que estar a las siete y media.
?{持|も}って きては いけない {物|もの}は {何|なん}ですか。 // ゲーム // お{菓子|かし} // {上着|うわぎ} // {飲|の}み{物|もの} // ゲームは だめです.
?{雨|あめ}の {日|ひ}は どう しますか。 // {学校|がっこう}で {勉強|べんきょう}します // {家|いえ}で {休|やす}みます // バスで {山|やま}へ {行|い}きます // {次|つぎ}の {日|ひ}に {山|やま}へ {行|い}きます // 学校で いつもの 勉強を します.
@2
#E // {熱|ねつ}が ある // Con fiebre
Oficinista: おはよう ございます。あのう、{今朝|けさ}から {熱|ねつ}が あって、{会社|かいしゃ}を {休|やす}ませて いただきたいんですが。 // Buenos días. Verá, tengo fiebre desde esta mañana y quería pedirle el día libre.
Jefe: それは いけないね。{今日|きょう}の {会議|かいぎ}の {資料|しりょう}は どう なって いる？ // Vaya. ¿Cómo está la documentación de la reunión de hoy?
Oficinista: {昨日|きのう} {作|つく}って、{机|つくえ}の {上|うえ}に {置|お}いて あります。 // La preparé ayer; está encima de mi mesa.
Jefe: じゃあ、だれかに コピーして もらうよ。{病院|びょういん}へ {行|い}って、ゆっくり {休|やす}みなさい。 // Entonces pediré a alguien que haga las copias. Ve al médico y descansa.
?{男|おとこ}の {人|ひと}は どうして {電話|でんわ}を しましたか。 // {会社|かいしゃ}を {休|やす}みたいから // {会議|かいぎ}に {遅|おく}れるから // {資料|しりょう}を なくしたから // コピーを {頼|たの}みたいから // 休ませて いただきたい: pedir permiso para faltar.
?{会議|かいぎ}の {資料|しりょう}は どう なって いますか。 // もう できて いる // まだ {作|つく}って いない // もう コピーして ある // {家|いえ}に {忘|わす}れて きた // 昨日 作って、机の 上に 置いて あります. Las copias aún no están hechas.
#E // {自転車|じてんしゃ}が {壊|こわ}れた // La bici se ha roto
Haru: この {自転車|じてんしゃ}、{直|なお}りますか。{後|うし}ろの タイヤが {動|うご}かないんです。 // ¿Tiene arreglo esta bici? La rueda de atrás no gira.
Aprendiz: ああ、これは {部品|ぶひん}を {換|か}えないと だめですね。{明日|あした}の {夕方|ゆうがた}なら できます。 // Ah, hay que cambiar una pieza. Mañana por la tarde podría estar.
Haru: {明日|あした}の {朝|あさ}、{使|つか}いたいんですが……。 // Es que la quería usar mañana por la mañana…
Aprendiz: それなら、{代|か}わりの {自転車|じてんしゃ}を お{貸|か}ししますよ。お{金|かね}は {要|い}りません。 // En ese caso le presto otra. Es gratis.
Haru: {助|たす}かります。じゃあ、お{願|ねが}いします。 // Qué bien. Pues se la dejo.
?{明日|あした}の {朝|あさ}、{男|おとこ}の {人|ひと}は どう しますか。 // {店|みせ}の {自転車|じてんしゃ}を {使|つか}う // {自分|じぶん}の {自転車|じてんしゃ}を {使|つか}う // {新|あたら}しい {自転車|じてんしゃ}を {買|か}う // {歩|ある}いて {出|で}かける // 代わりの 自転車を お貸しします.
?{自転車|じてんしゃ}は いつ {直|なお}りますか。 // {明日|あした}の {夕方|ゆうがた} // {今日|きょう}の {夕方|ゆうがた} // {明日|あした}の {朝|あさ} // あさって // 明日の 夕方なら できます.
#E // {新|あたら}しい {店員|てんいん} // La nueva dependienta
Encargada: ナナさん、{仕事|しごと}には もう {慣|な}れましたか。 // Nana, ¿ya te has acostumbrado al trabajo?
Nana: はい。でも、{電話|でんわ}で {注文|ちゅうもん}を {聞|き}くのが まだ {難|むずか}しいです。お{客|きゃく}{様|さま}の {名前|なまえ}が {聞|き}き{取|と}れなくて。 // Sí, pero aún me cuesta tomar pedidos por teléfono. No entiendo bien los nombres.
Encargada: {最初|さいしょ}は みんな そうですよ。わからない ときは、「{漢字|かんじ}は どう {書|か}きますか」と {聞|き}くと いいですよ。 // Al principio le pasa a todo el mundo. Cuando no lo entiendas, pregunta: «¿Con qué kanji se escribe?».
Nana: なるほど。そう すれば、{失礼|しつれい}では ありませんね。 // Ah, claro. Así no resulto maleducada.
?ナナさんは {何|なに}が {難|むずか}しいと {言|い}って いますか。 // {電話|でんわ}で {名前|なまえ}を {聞|き}き{取|と}る こと // {漢字|かんじ}を {書|か}く こと // お{客|きゃく}{様|さま}に {料理|りょうり}を {運|はこ}ぶ こと // {店|みせ}の {人|ひと}の {名前|なまえ}を {覚|おぼ}える こと // お客様の 名前が 聞き取れなくて.
?{名前|なまえ}が わからない とき、どう しますか。 // {漢字|かんじ}の {書|か}き{方|かた}を {聞|き}く // {店長|てんちょう}に {電話|でんわ}を {渡|わた}す // あとで かけ{直|なお}す // {何|なに}も {聞|き}かない // 「漢字は どう 書きますか」と 聞くと いい.
#E // {花見|はなみ}の {場所|ばしょ} // Un sitio para ver los cerezos
Compañera de oficina: {花見|はなみ}の {場所|ばしょ}、どこに しましょうか。{去年|きょねん}の {川|かわ}の そばは {風|かぜ}が {強|つよ}かったですよね。 // ¿Dónde hacemos lo de ver los cerezos? El año pasado, junto al río, hacía mucho viento.
Oficinista: {中央|ちゅうおう}{公園|こうえん}は どうですか。{広|ひろ}いですよ。 // ¿Qué tal el Parque Central? Es amplio.
Compañera de oficina: あそこは お{酒|さけ}が {飲|の}めなく なったそうです。 // Dicen que ya no se puede beber alcohol allí.
Oficinista: そうですか。じゃあ、お{寺|てら}の {裏|うら}の {山|やま}は？ {駅|えき}から {少|すこ}し {遠|とお}いですが、すいて いますよ。 // ¿Sí? ¿Y el monte de detrás del templo? Está algo lejos de la estación, pero hay poca gente.
Compañera de oficina: いいですね。{歩|ある}くのも {楽|たの}しいですし。 // Me gusta. Además, el paseo es agradable.
?{花見|はなみ}は どこで しますか。 // お{寺|てら}の {裏|うら}の {山|やま} // {川|かわ}の そば // {中央|ちゅうおう}{公園|こうえん} // {駅|えき}の {前|まえ} // Al río le sobra viento y en el parque no se puede beber.
?{中央|ちゅうおう}{公園|こうえん}に しないのは どうしてですか。 // お{酒|さけ}が {飲|の}めないから // {風|かぜ}が {強|つよ}いから // {駅|えき}から {遠|とお}いから // {人|ひと}が {多|おお}いから // お酒が 飲めなく なったそうです.
#E // {天気予報|てんきよほう} // El tiempo
Locutora: {明日|あした}の {天気|てんき}です。{朝|あさ}の うちは {晴|は}れますが、{昼過|ひるす}ぎから {雲|くも}が {多|おお}く なり、{夕方|ゆうがた}には {雨|あめ}が {降|ふ}り{出|だ}すでしょう。 // El tiempo para mañana. Por la mañana hará sol, pero después de mediodía aumentarán las nubes y al atardecer empezará a llover.
Locutora: {夜|よる}は {風|かぜ}も {強|つよ}く なりますので、お{出|で}かけの {方|かた}は お{気|き}を つけ ください。{気温|きおん}は {今日|きょう}より {五|ご}{度|ど}ほど {低|ひく}く なりそうです。 // Por la noche también arreciará el viento, así que tengan cuidado si salen. La temperatura será unos cinco grados más baja que hoy.
Locutora: {洗濯|せんたく}は {午前中|ごぜんちゅう}に {済|す}ませるのが よさそうです。{雨|あめ}は あさっての {朝|あさ}には やむでしょう。 // Conviene hacer la colada por la mañana. La lluvia parará pasado mañana por la mañana.
?{明日|あした}の {天気|てんき}は どう なりますか。 // {晴|は}れてから、{夕方|ゆうがた} {雨|あめ}に なる // {朝|あさ}から {雨|あめ}が {降|ふ}る // {雨|あめ}の {後|あと}、{晴|は}れる // {一日中|いちにちじゅう} {晴|は}れる // Sol, nubes y al atardecer, lluvia.
?{明日|あした}の {気温|きおん}は どうですか。 // {今日|きょう}より {低|ひく}い // {今日|きょう}より {高|たか}い // {今日|きょう}と {同|おな}じ // {朝|あさ}だけ {高|たか}い // 今日より 五度ほど 低く なりそうです.
#E // {隣|となり}の {赤|あか}ちゃん // El bebé de al lado
Vecina: {毎晩|まいばん}、{子|こ}どもが {泣|な}いて、すみません。うるさいでしょう。 // Perdone, el niño llora todas las noches. Le molestará, ¿verdad?
Jubilado: いや、わたしは {耳|みみ}が {遠|とお}くてね。{何|なに}も {聞|き}こえないんですよ。 // Qué va, yo estoy medio sordo. No oigo nada.
Vecina: そう {言|い}って くださると、{安心|あんしん}します。 // Me tranquiliza que me lo diga.
Jubilado: {赤|あか}ちゃんは {泣|な}くのが {仕事|しごと}ですから。それより、あなたは {眠|ねむ}れて いますか。{困|こま}ったら、いつでも {言|い}って ください。 // El trabajo de un bebé es llorar. Y usted, ¿consigue dormir? Si necesita algo, dígamelo cuando quiera.
?{女|おんな}の {人|ひと}は どうして {謝|あやま}りましたか。 // {子|こ}どもの {声|こえ}が うるさいと {思|おも}ったから // {夜|よる} {遅|おそ}く {来|き}たから // {約束|やくそく}を {忘|わす}れたから // {荷物|にもつ}を {間違|まちが}えたから // 毎晩、子どもが 泣いて、すみません.
?{男|おとこ}の {人|ひと}は どう {思|おも}って いますか。 // {気|き}に しないで ほしい // {静|しず}かに して ほしい // {引|ひ}っ{越|こ}して ほしい // {毎晩|まいばん} {来|き}て ほしい // Dice que no oye nada para que ella no se preocupe.
#E // {祭|まつ}りの {仕事|しごと} // Los trabajos de la fiesta
Encargada: {皆|みな}さん、{土曜日|どようび}の {祭|まつ}りの {仕事|しごと}を {決|き}めましょう。まず、いすを {並|なら}べる {人|ひと}が {要|い}ります。 // Vamos a repartir el trabajo para la fiesta del sábado. Primero, hace falta gente para colocar las sillas.
Ryō: {僕|ぼく}が やります。{友|とも}だちも {二人|ふたり} {呼|よ}べますよ。 // Lo hago yo. Puedo llamar también a dos amigos.
Encargada: {助|たす}かります。{朝|あさ} {八時|はちじ}に {来|こ}られますか。 // Gracias. ¿Podéis venir a las ocho?
Ryō: {八時|はちじ}は ちょっと……。{授業|じゅぎょう}が あるので、{十時|じゅうじ}なら {大丈夫|だいじょうぶ}です。 // A las ocho… Es que tengo clase. A las diez, sí.
Encargada: {始|はじ}まるのは {十一時|じゅういちじ}だから、{十時|じゅうじ}でも {間|ま}に{合|あ}いますね。では、お{願|ねが}いします。 // Empieza a las once, así que a las diez llegamos a tiempo. Pues cuento con vosotros.
Sakura: {私|わたし}は {飲|の}み{物|もの}を {売|う}りましょうか。{去年|きょねん}も やったので。 // ¿Vendo yo las bebidas? El año pasado también lo hice.
Encargada: {飲|の}み{物|もの}は {田中|たなか}さんに お{願|ねが}いして あるんです。さくらさんは、{子|こ}どもたちに {折|お}り{紙|がみ}を {教|おし}えて もらえませんか。 // De las bebidas ya se encarga Tanaka. Sakura, ¿podrías enseñar papiroflexia a los niños?
Sakura: {折|お}り{紙|がみ}ですか。{久|ひさ}しぶりだから、{家|いえ}で {練習|れんしゅう}して おきます。 // ¿Papiroflexia? Hace mucho que no hago, así que practicaré en casa.
Encargada: {紙|かみ}は こちらで {用意|ようい}します。{雨|あめ}が {降|ふ}ったら、{体育|たいいく}{館|かん}で やりますから、{金曜日|きんようび}の {夜|よる}に {電話|でんわ}しますね。 // El papel lo ponemos nosotros. Si llueve lo haremos en el gimnasio; os llamo el viernes por la noche.
?りょうさんは {土曜日|どようび}、{何時|なんじ}に {来|き}ますか。 // {十時|じゅうじ} // {八時|はちじ} // {十一時|じゅういちじ} // {九時|くじ} // A las ocho tiene clase: 十時なら 大丈夫です.
?さくらさんの {仕事|しごと}は {何|なん}ですか。 // {折|お}り{紙|がみ}を {教|おし}える // {飲|の}み{物|もの}を {売|う}る // いすを {並|なら}べる // {紙|かみ}を {買|か}う // Las bebidas ya las lleva Tanaka.
?さくらさんは {祭|まつ}りの {前|まえ}に {何|なに}を しますか。 // {折|お}り{紙|がみ}の {練習|れんしゅう}を する // {紙|かみ}を {用意|ようい}する // {田中|たなか}さんに {電話|でんわ}する // {体育|たいいく}{館|かん}を {掃除|そうじ}する // 家で 練習して おきます. El papel lo ponen ellos.
#E // {部屋|へや}を {探|さが}す // Buscando piso
Corredor: いらっしゃいませ。どんな {部屋|へや}を お{探|さが}しですか。 // Bienvenida. ¿Qué tipo de piso busca?
Clienta: {駅|えき}から {歩|ある}いて {十分|じゅっぷん}{以内|いない}で、{家賃|やちん}は {七|なな}{万|まん}{円|えん}までが いいんですが。 // A no más de diez minutos a pie de la estación y de hasta setenta mil yenes.
Corredor: それなら、こちらは いかがでしょう。{駅|えき}から {五分|ごふん}で、{六|ろく}{万|まん}{八千円|はっせんえん}です。ただ、{一階|いっかい}なので、{少|すこ}し {暗|くら}いです。 // Entonces, ¿qué le parece este? A cinco minutos y por sesenta y ocho mil. Eso sí, es un bajo y es algo oscuro.
Clienta: {一階|いっかい}は ちょっと {心配|しんぱい}です。{一人|ひとり}で {住|す}むので。 // Un bajo me da un poco de miedo. Voy a vivir sola.
Corredor: では、こちらは {三階|さんがい}で、とても {明|あか}るいです。{駅|えき}から {八分|はっぷん}、{七|なな}{万|まん}{三千円|さんぜんえん}です。 // Pues este es un tercero, muy luminoso. A ocho minutos, setenta y tres mil.
Clienta: {三千円|さんぜんえん} {高|たか}いんですね……。でも、この {台所|だいどころ}、{広|ひろ}くて {使|つか}いやすそう。 // Tres mil yenes más… Pero esta cocina parece amplia y cómoda.
Corredor: {実|じつ}は、{来月|らいげつ}まで {待|ま}って いただければ、{七|なな}{万|まん}{円|えん}に {下|さ}がるかもしれません。でも、{人気|にんき}が あるので、その {前|まえ}に {決|き}まって しまう ことも あります。 // La verdad es que, si espera al mes que viene, quizá baje a setenta mil. Pero gusta mucho y puede que se lo quiten antes.
Clienta: うーん、なくなったら {残念|ざんねん}ですから、{今日|きょう} {決|き}めます。{中|なか}を {見|み}せて いただけますか。 // Mmm, me daría pena perderlo, así que lo decido hoy. ¿Me lo puede enseñar?
Corredor: もちろんです。すぐ ご{案内|あんない}します。 // Por supuesto. La acompaño ahora mismo.
?{女|おんな}の {人|ひと}が {一階|いっかい}の {部屋|へや}を やめたのは どうしてですか。 // {一人|ひとり}で {住|す}むのに {心配|しんぱい}だから // {駅|えき}から {遠|とお}いから // {家賃|やちん}が {高|たか}すぎるから // {台所|だいどころ}が {狭|せま}いから // 一階は ちょっと 心配です。一人で 住むので.
?{女|おんな}の {人|ひと}が {選|えら}んだ {部屋|へや}の {家賃|やちん}は いくらですか。 // {七|なな}{万|まん}{三千円|さんぜんえん} // {七|なな}{万|まん}{円|えん} // {六|ろく}{万|まん}{八千円|はっせんえん} // {三千円|さんぜんえん} // No espera a la posible rebaja: lo coge al precio de hoy.
?{女|おんな}の {人|ひと}は この {後|あと} すぐ {何|なに}を しますか。 // {部屋|へや}を {見|み}に {行|い}く // お{金|かね}を {払|はら}う // {来月|らいげつ}まで {待|ま}つ // {別|べつ}の {店|みせ}へ {行|い}く // 中を 見せて いただけますか — すぐ ご案内します.
#E // {書道|しょどう}の {先生|せんせい} // El maestro de caligrafía
Reportera: {今日|きょう}は、{子|こ}どもたちに {書道|しょどう}を {教|おし}えて いる {先生|せんせい}に お{話|はなし}を {伺|うかが}います。{先生|せんせい}は、いつから {書道|しょどう}を なさって いるんですか。 // Hoy hablamos con un maestro que enseña caligrafía a niños. ¿Desde cuándo la practica usted?
Profesor: {六|むっ}つの ときからです。でも、{好|す}きで {始|はじ}めたのでは ないんですよ。じっと {座|すわ}って いられない {子|こ}どもだったので、{心配|しんぱい}した {母|はは}に {無理|むり}に {行|い}かされたんです。 // Desde los seis años. Pero no empecé por gusto. Era un niño que no paraba quieto y mi madre, preocupada, me obligó a ir.
Reportera: そうだったんですか。いつ {好|す}きに なったんですか。 // ¡No me diga! ¿Y cuándo le empezó a gustar?
Profesor: {十歳|じゅっさい}の とき、{下手|へた}な {字|じ}を {先生|せんせい}に {褒|ほ}められたんです。「{元気|げんき}な {字|じ}だね」と。{上手|じょうず}だとは {言|い}われませんでしたが、うれしくてね。 // A los diez años el maestro elogió una letra mía muy fea. «Es una letra con energía», me dijo. No dijo que fuera buena, pero me hizo ilusión.
Reportera: それで、{先生|せんせい}に なろうと {思|おも}われたんですか。 // ¿Y por eso decidió ser maestro?
Profesor: いえ、{大学|だいがく}を {出|で}てからは、{銀行|ぎんこう}で {三十年|さんじゅうねん} {働|はたら}きました。{仕事|しごと}を やめてから、この {教室|きょうしつ}を {開|ひら}いたんです。 // No, después de la universidad trabajé treinta años en un banco. Abrí esta escuela al jubilarme.
Reportera: {教|おし}える とき、{大切|たいせつ}に して いる ことは {何|なん}ですか。 // ¿Qué es lo más importante para usted al enseñar?
Profesor: {直|なお}しすぎない ことです。{字|じ}には その {子|こ}の {今|いま}が {出|で}ますから。きれいな {字|じ}は、あとから いくらでも {習|なら}えます。 // No corregir demasiado. En la letra se ve cómo está ese niño ahora. La letra bonita ya se aprenderá después.
?{先生|せんせい}は どうして {書道|しょどう}を {始|はじ}めましたか。 // {母|はは}に {行|い}かされたから // {字|じ}が {上手|じょうず}だったから // {先生|せんせい}に {褒|ほ}められたから // {銀行|ぎんこう}で {必要|ひつよう}だったから // 母に 無理に 行かされたんです.
?{先生|せんせい}は いつ {教室|きょうしつ}を {開|ひら}きましたか。 // {銀行|ぎんこう}を やめた {後|あと} // {大学|だいがく}を {出|で}て すぐ // {十歳|じゅっさい}の とき // {銀行|ぎんこう}に {入|はい}る {前|まえ} // 仕事を やめてから、この 教室を 開いたんです.
?{先生|せんせい}が {教|おし}える とき、{大切|たいせつ}に して いる ことは {何|なん}ですか。 // {直|なお}しすぎない こと // きれいな {字|じ}を {書|か}かせる こと // じっと {座|すわ}らせる こと // {毎日|まいにち} {練習|れんしゅう}させる こと // 直しすぎない ことです.
#E // バスツアーの {案内|あんない} // En el autobús turístico
Guía voluntario: {皆様|みなさま}、おはよう ございます。{本日|ほんじつ}の {予定|よてい}を ご{案内|あんない}します。この {後|あと}、{十時|じゅうじ}に {美術館|びじゅつかん}に {着|つ}きます。{見学|けんがく}の {時間|じかん}は {一時間|いちじかん}{半|はん}です。 // Buenos días a todos. Les explico el plan de hoy. A las diez llegamos al museo. La visita dura hora y media.
Guía voluntario: {美術館|びじゅつかん}の {中|なか}では {写真|しゃしん}を {撮|と}る ことが できません。{大|おお}きい {荷物|にもつ}は、バスに {置|お}いて いって かまいません。 // En el museo no se pueden hacer fotos. El equipaje grande lo pueden dejar en el autobús.
Guía voluntario: お{昼|ひる}は、{湖|みずうみ}の そばの レストランで {魚|さかな}{料理|りょうり}を {召|め}し{上|あ}がって いただきます。{魚|さかな}が {苦手|にがて}な {方|かた}には {肉|にく}{料理|りょうり}も ございますので、{今|いま}、{私|わたし}に おっしゃって ください。 // Comeremos pescado en un restaurante junto al lago. Para quien no le guste hay carne; díganmelo ahora.
Turista: すみません、{私|わたし}は {肉|にく}{料理|りょうり}を お{願|ねが}いします。それから、{午後|ごご}は {船|ふね}に {乗|の}ると {聞|き}きましたが。 // Perdone, yo querría carne. Y me habían dicho que por la tarde íbamos en barco.
Guía voluntario: はい、その {予定|よてい}でしたが、{今日|きょう}は {風|かぜ}が {強|つよ}くて、{船|ふね}が {出|で}ないそうです。{代|か}わりに、{山|やま}の {上|うえ}の {神社|じんじゃ}へ ご{案内|あんない}します。{町|まち}が よく {見|み}えますよ。 // Sí, ese era el plan, pero hoy hay mucho viento y el barco no sale. En su lugar iremos al santuario de lo alto del monte. Se ve toda la ciudad.
Turista: そうですか。{残念|ざんねん}ですけど、{神社|じんじゃ}も {楽|たの}しみです。 // Ya veo. Es una pena, pero el santuario también me apetece.
Guía voluntario: ホテルには {五時|ごじ}{半|はん}ごろ {着|つ}く {予定|よてい}です。では、まもなく {美術館|びじゅつかん}です。{切符|きっぷ}を {配|くば}りますので、なくさないように して ください。 // Llegaremos al hotel sobre las cinco y media. Bueno, ya estamos cerca del museo. Voy a repartir las entradas; no las pierdan.
?{美術館|びじゅつかん}で しては いけない ことは {何|なん}ですか。 // {写真|しゃしん}を {撮|と}る こと // {荷物|にもつ}を バスに {置|お}く こと // {一時間|いちじかん} {見学|けんがく}する こと // {切符|きっぷ}を {見|み}せる こと // 写真を 撮る ことが できません.
?{午後|ごご}の {予定|よてい}は どうして {変|か}わりましたか。 // {風|かぜ}が {強|つよ}いから // {時間|じかん}が {足|た}りないから // {雨|あめ}が {降|ふ}って いるから // {客|きゃく}が {頼|たの}んだから // 風が 強くて、船が 出ないそうです.
?この {後|あと} すぐ、{案内|あんない}の {人|ひと}は {何|なに}を しますか。 // {切符|きっぷ}を {渡|わた}す // {神社|じんじゃ}へ {行|い}く // {昼|ひる}ご{飯|はん}を {配|くば}る // {写真|しゃしん}を {撮|と}る // 切符を 配りますので.
@1
#L // {私|わたし}の {先生|せんせい} // Mi profesora
{私|わたし}の {日本語|にほんご}の {先生|せんせい}は {山本|やまもと}{先生|せんせい}です。{背|せ}が {高|たか}くて、{髪|かみ}が {短|みじか}いです。いつも {元気|げんき}で、{声|こえ}が {大|おお}きいです。 // Mi profesora de japonés es la señora Yamamoto. Es alta y lleva el pelo corto. Siempre está animada y habla fuerte.
{先生|せんせい}の {授業|じゅぎょう}は {面白|おもしろ}いです。{毎週|まいしゅう} {金曜日|きんようび}に、みんなで {日本|にほん}の {歌|うた}を {歌|うた}います。{私|わたし}は {歌|うた}が {下手|へた}ですが、{金曜日|きんようび}が {一番|いちばん} {好|す}きです。 // Sus clases son divertidas. Todos los viernes cantamos canciones japonesas. Canto mal, pero el viernes es mi día favorito.
?{山本|やまもと}{先生|せんせい}は どんな {人|ひと}ですか。 // {背|せ}が {高|たか}くて、{元気|げんき}な {人|ひと} // {背|せ}が {低|ひく}くて、{静|しず}かな {人|ひと} // {髪|かみ}が {長|なが}くて、{元気|げんき}な {人|ひと} // {声|こえ}が {小|ちい}さくて、{背|せ}が {高|たか}い {人|ひと} // {背|せ}が {高|たか}くて、{髪|かみ}が {短|みじか}い; いつも {元気|げんき}.
?この {人|ひと}は どうして {金曜日|きんようび}が {好|す}きですか。 // {歌|うた}を {歌|うた}いますから // {歌|うた}が {上手|じょうず}ですから // {学校|がっこう}が {休|やす}みですから // {先生|せんせい}に {会|あ}いませんから // Los viernes cantan, y le gusta aunque cante mal.
#L // ユミさんへの メモ // Una nota para Yumi
ユミさん、{昨日|きのう}は {傘|かさ}を ありがとう。ユミさんの {机|つくえ}の {横|よこ}に {置|お}きました。 // Yumi, gracias por el paraguas de ayer. Lo he dejado al lado de tu mesa.
{机|つくえ}の {上|うえ}の お{菓子|かし}は、{京都|きょうと}の お{土産|みやげ}です。どうぞ {食|た}べて ください。それから、{今晩|こんばん} {電話|でんわ}を ください。{日曜日|にちようび}の {映画|えいが}の {時間|じかん}を {決|き}めましょう。アヤ // Los dulces de la mesa son un recuerdo de Kioto. Cómetelos. Y llámame esta noche: decidamos la hora de la película del domingo. Aya.
?{傘|かさ}は どこに ありますか。 // {机|つくえ}の {横|よこ} // {机|つくえ}の {上|うえ} // {机|つくえ}の {下|した} // アヤさんの {家|いえ} // 傘 está 机の 横; encima están los dulces.
?ユミさんは {今晩|こんばん} {何|なに}を しますか。 // アヤさんに {電話|でんわ}を します // アヤさんと {映画|えいが}を {見|み}ます // {京都|きょうと}へ {行|い}きます // お{菓子|かし}を {買|か}います // 今晩 電話を ください. La película es el domingo.
#L // {初|はじ}めての {買|か}い{物|もの} // La primera compra
{私|わたし}は {先月|せんげつ} {日本|にほん}に {来|き}ました。{日本語|にほんご}は まだ あまり {上手|じょうず}では ありません。{先週|せんしゅう}の {土曜日|どようび}、{一人|ひとり}で スーパーへ {行|い}きました。カレーを {作|つく}りたかったですから、{肉|にく}と {野菜|やさい}を {探|さが}しました。 // Llegué a Japón el mes pasado y aún no hablo muy bien. El sábado fui solo al súper. Quería hacer curri, así que busqué carne y verduras.
{野菜|やさい}は すぐ わかりました。でも、{肉|にく}は {難|むずか}しかったです。{牛肉|ぎゅうにく}と {豚肉|ぶたにく}は {色|いろ}が {少|すこ}し {違|ちが}いますが、{漢字|かんじ}が {読|よ}めませんでした。{店|みせ}の {人|ひと}に「これは {何|なに}の {肉|にく}ですか」と {聞|き}きました。{店|みせ}の {人|ひと}は {絵|え}を {描|えが}いて、{教|おし}えて くれました。とても かわいい {豚|ぶた}の {絵|え}でした。 // Las verduras las reconocí enseguida, pero la carne fue difícil. La de ternera y la de cerdo tienen un color algo distinto, pero no sabía leer los kanji. Le pregunté a un empleado de qué era y me lo explicó con un dibujo: un cerdo muy mono.
{家|いえ}に {帰|かえ}って、カレーを {作|つく}りました。{少|すこ}し {辛|から}かったですが、おいしかったです。その {絵|え}は、{今|いま} {私|わたし}の {部屋|へや}に あります。{毎日|まいにち} {絵|え}を {見|み}て、「{豚|ぶた}」の {漢字|かんじ}を {覚|おぼ}えました。{来週|らいしゅう}は {魚|さかな}の {漢字|かんじ}を {勉強|べんきょう}したいです。 // Al volver hice el curri. Picaba un poco, pero estaba rico. El dibujo está ahora en mi habitación. Mirándolo cada día aprendí el kanji de «cerdo». La semana que viene quiero estudiar los kanji de los pescados.
?この {人|ひと}は どうして {肉|にく}を {買|か}う とき {困|こま}りましたか。 // {漢字|かんじ}が わかりませんでしたから // {肉|にく}が ありませんでしたから // お{金|かね}が ありませんでしたから // {店|みせ}の {人|ひと}が いませんでしたから // {漢字|かんじ}が {読|よ}めませんでした.
?{店|みせ}の {人|ひと}は {何|なに}を しましたか。 // {豚|ぶた}の {絵|え}を {描|えが}きました // カレーを {作|つく}りました // {野菜|やさい}を {探|さが}しました // {漢字|かんじ}を {書|か}きました // {絵|え}を {描|えが}いて、{教|おし}えて くれました.
?{今|いま}、この {人|ひと}の {部屋|へや}に {何|なに}が ありますか。 // {店|みせ}の {人|ひと}の {絵|え} // {豚|ぶた}の {写真|しゃしん} // {魚|さかな}の {本|ほん} // {漢字|かんじ}の {辞書|じしょ} // その {絵|え}は、{今|いま} {私|わたし}の {部屋|へや}に あります.
#L // {食堂|しょくどう}の メニュー // El menú del comedor
【あおば{食堂|しょくどう} {今週|こんしゅう}の {昼|ひる}ご{飯|はん}】{十一時|じゅういちじ}から {二時|にじ}まで // Comedor Aoba. Comidas de esta semana. De 11 a 14 h.
{月曜日|げつようび}：{魚|さかな} {六百円|ろっぴゃくえん}。{火曜日|かようび}：{肉|にく}の カレー {五百円|ごひゃくえん}。{水曜日|すいようび}：{休|やす}み。{木曜日|もくようび}：とり{肉|にく} {六百|ろっぴゃく}{五十円|ごじゅうえん}。{金曜日|きんようび}：うどん {四|よん}{百円|ひゃくえん}。 // Lunes: pescado, 600 yenes. Martes: curri de carne, 500. Miércoles: cerrado. Jueves: pollo, 650. Viernes: udon, 400.
{飲|の}み{物|もの}は {百円|ひゃくえん}です。{学生|がくせい}は {飲|の}み{物|もの}が {無料|むりょう}です。 // La bebida cuesta 100 yenes. Para estudiantes es gratis.
?リーさんは {会社員|かいしゃいん}です。{火曜日|かようび}に {昼|ひる}ご{飯|はん}と {飲|の}み{物|もの}を {頼|たの}みます。いくらですか。 // {六百円|ろっぴゃくえん} // {五百円|ごひゃくえん} // {四|よん}{百円|ひゃくえん} // {七百円|ななひゃくえん} // Curri, 500, más bebida, 100. Solo es gratis para estudiantes.
?{肉|にく}も {魚|さかな}も {食|た}べない {人|ひと}は、{何|なん}{曜日|ようび}が いいですか。 // {金曜日|きんようび} // {月曜日|げつようび} // {木曜日|もくようび} // {水曜日|すいようび} // El viernes hay udon; el miércoles está cerrado.
#L // バスの {時間|じかん} // El horario del autobús
【{駅|えき}から {動物園|どうぶつえん}へ {行|い}く バス】 // Autobús de la estación al zoo
{月曜日|げつようび}から {金曜日|きんようび}：{九時|くじ}、{十一時|じゅういちじ}、{一時|いちじ}、{三時|さんじ}。{土曜日|どようび}と {日曜日|にちようび}：{九時|くじ}、{十時|じゅうじ}、{十一時|じゅういちじ}、{十|じゅう}{二時|にじ}、{一時|いちじ}、{二時|にじ}、{三時|さんじ}。 // De lunes a viernes: 9, 11, 13 y 15 h. Sábados y domingos: cada hora, de 9 a 15 h.
{駅|えき}から {動物園|どうぶつえん}まで {三十分|さんじゅっぷん}です。{大人|おとな}は {二百円|にひゃくえん}、{子|こ}どもは {百円|ひゃくえん}です。{動物園|どうぶつえん}は {月曜日|げつようび}が {休|やす}みです。 // De la estación al zoo hay 30 minutos. Adultos, 200 yenes; niños, 100. El zoo cierra los lunes.
?{日曜日|にちようび}の {十一時|じゅういちじ}に {動物園|どうぶつえん}の {前|まえ}で {友|とも}だちに {会|あ}います。{駅|えき}で {何時|なんじ}の バスに {乗|の}りますか。 // {十時|じゅうじ} // {十一時|じゅういちじ} // {九時|くじ}{半|はん} // {十|じゅう}{二時|にじ} // Tarda 30 minutos: con el de las diez se llega a las diez y media.
?お{母|かあ}さんと {子|こ}ども {二人|ふたり}で {動物園|どうぶつえん}へ {行|い}きます。バスは {全部|ぜんぶ}で いくらですか。 // {四|よん}{百円|ひゃくえん} // {三百円|さんびゃくえん} // {五百円|ごひゃくえん} // {六百円|ろっぴゃくえん} // Una adulta, 200, y dos niños, 100 cada uno.
#L // {部屋|へや}の {使|つか}い{方|かた} // Cómo usar las salas
【さくら{会館|かいかん}】{部屋|へや}を {使|つか}いたい {人|ひと}は、{前|まえ}の {日|ひ}までに {電話|でんわ}で {予約|よやく}して ください。 // Centro Sakura. Para usar una sala, reservad por teléfono como tarde el día anterior.
{一番|いちばん}の {部屋|へや}：{十人|じゅうにん}まで。{一時間|いちじかん} {三百円|さんびゃくえん}。{二|に}{番|ばん}の {部屋|へや}：{二|に}{十人|じゅうにん}まで。{一時間|いちじかん} {五百円|ごひゃくえん}。ピアノが あります。{三番|さんばん}の {部屋|へや}：{五人|ごにん}まで。{一時間|いちじかん} {二百円|にひゃくえん}。 // Sala 1: hasta 10 personas, 300 yenes la hora. Sala 2: hasta 20, 500 la hora, con piano. Sala 3: hasta 5, 200 la hora.
{食|た}べ{物|もの}は だめです。{飲|の}み{物|もの}は {大丈夫|だいじょうぶ}です。 // No se puede comer. Beber, sí.
?{八人|はちにん}で {英語|えいご}の {勉強|べんきょう}を します。{安|やす}い {部屋|へや}が いいです。どの {部屋|へや}を {使|つか}いますか。 // {一番|いちばん}の {部屋|へや} // {二|に}{番|ばん}の {部屋|へや} // {三番|さんばん}の {部屋|へや} // {二|に}{番|ばん}か {三番|さんばん}の {部屋|へや} // La 3 es más barata, pero solo caben cinco.
?{土曜日|どようび}に {部屋|へや}を {使|つか}いたいです。いつまでに {電話|でんわ}を しますか。 // {金曜日|きんようび} // {土曜日|どようび}の {朝|あさ} // {日曜日|にちようび} // {一週間|いっしゅうかん} {前|まえ} // 前の 日までに: el día anterior como muy tarde.
#E // {郵便局|ゆうびんきょく}で // En correos
Clienta: すみません、この {荷物|にもつ}を {大阪|おおさか}へ {送|おく}りたいです。 // Perdone, quiero enviar este paquete a Osaka.
Dependiente: はい。{八百|はっぴゃく}{円|えん}です。{明日|あした}の {午後|ごご}に {着|つ}きます。 // Sí. Son ochocientos yenes. Llega mañana por la tarde.
Clienta: {切手|きって}も {二枚|にまい} ください。{百円|ひゃくえん}のです。 // Deme también dos sellos. De cien yenes.
Dependiente: はい、{全部|ぜんぶ}で {千円|せんえん}です。 // Muy bien, mil yenes en total.
?{女|おんな}の {人|ひと}は {全部|ぜんぶ}で いくら {払|はら}いますか。 // {千円|せんえん} // {八百円|はっぴゃくえん} // {九百円|きゅうひゃくえん} // {二百円|にひゃくえん} // 800 del paquete y dos sellos de 100.
?{荷物|にもつ}は いつ {着|つ}きますか。 // {明日|あした}の {午後|ごご} // {今日|きょう}の {午後|ごご} // {明日|あした}の {朝|あさ} // あさって // {明日|あした}の {午後|ごご}に {着|つ}きます.
#E // {犬|いぬ}の {散歩|さんぽ} // Pasear al perro
Mai: ハルさん、おはよう。{毎日|まいにち} {犬|いぬ}と {散歩|さんぽ}しますか。 // Buenos días, Haru. ¿Sales a pasear con el perro todos los días?
Haru: はい。{朝|あさ}は {私|わたし}が {行|い}きます。{夜|よる}は {父|ちち}が {行|い}きます。 // Sí. Por la mañana voy yo y por la noche, mi padre.
Mai: {雨|あめ}の {日|ひ}も {行|い}きますか。 // ¿También cuando llueve?
Haru: はい、{行|い}きます。でも、{雪|ゆき}の {日|ひ}は {行|い}きません。{犬|いぬ}が {寒|さむ}いですから。 // Sí. Pero cuando nieva, no: el perro pasa frío.
?{夜|よる}は だれが {犬|いぬ}と {散歩|さんぽ}しますか。 // ハルさんの お{父|とう}さん // ハルさん // マイさん // ハルさんの お{母|かあ}さん // {夜|よる}は {父|ちち}が {行|い}きます.
?{散歩|さんぽ}に {行|い}かないのは どんな {日|ひ}ですか。 // {雪|ゆき}の {日|ひ} // {雨|あめ}の {日|ひ} // {暑|あつ}い {日|ひ} // {風|かぜ}の {日|ひ} // Con lluvia sí salen; con nieve, no.
#E // {新|あたら}しい {携帯|けいたい}{電話|でんわ} // El móvil nuevo
Yumi: ケンさん、それは {新|あたら}しい {携帯|けいたい}{電話|でんわ}ですか。 // Ken, ¿ese móvil es nuevo?
Ken: はい、{先週|せんしゅう} {買|か}いました。{前|まえ}のは {川|かわ}に {落|お}としました。 // Sí, lo compré la semana pasada. El otro se me cayó al río.
Yumi: えっ、{大変|たいへん}でしたね。その {白|しろ}いの、きれいですね。 // ¡Vaya! Este blanco es bonito.
Ken: ありがとう。{黒|くろ}いのが {欲|ほ}しかったですが、{店|みせ}に ありませんでした。 // Gracias. Yo quería uno negro, pero no había en la tienda.
?ケンさんは どうして {新|あたら}しい {携帯|けいたい}{電話|でんわ}を {買|か}いましたか。 // {前|まえ}のを {川|かわ}に {落|お}としましたから // {前|まえ}のは {古|ふる}かったですから // {白|しろ}いのが {欲|ほ}しかったですから // {友|とも}だちに あげましたから // {前|まえ}のは {川|かわ}に {落|お}としました.
?{新|あたら}しい {携帯|けいたい}{電話|でんわ}は {何色|なにいろ}ですか。 // {白|しろ} // {黒|くろ} // {青|あお} // {赤|あか} // Quería el negro, pero no había: es blanco.
#E // {昼休|ひるやす}み // La hora de comer
Compañera de oficina: {田中|たなか}さん、{今日|きょう}は お{弁当|べんとう}ですか。 // Tanaka, ¿hoy ha traído comida de casa?
Oficinista: いいえ、{今日|きょう}は {時間|じかん}が ありませんでしたから、{作|つく}りませんでした。 // No, hoy no tuve tiempo de hacerla.
Compañera de oficina: じゃあ、{一緒|いっしょ}に {外|そと}で {食|た}べませんか。{駅|えき}の {前|まえ}に {新|あたら}しい そばの {店|みせ}が ありますよ。 // ¿Y si comemos fuera juntos? Hay un sitio nuevo de soba delante de la estación.
Oficinista: いいですね。でも、{銀行|ぎんこう}へ {行|い}きますから、{少|すこ}し {待|ま}って ください。 // Buena idea. Pero tengo que ir al banco, espéreme un momento.
?{二人|ふたり}は {昼|ひる}ご{飯|はん}に {何|なに}を {食|た}べますか。 // そば // お{弁当|べんとう} // パン // すし // Van al sitio nuevo de そば.
?{男|おとこ}の {人|ひと}は {昼|ひる}ご{飯|はん}の {前|まえ}に どこへ {行|い}きますか。 // {銀行|ぎんこう} // {駅|えき} // {家|いえ} // {郵便局|ゆうびんきょく} // {銀行|ぎんこう}へ {行|い}きますから、{少|すこ}し {待|ま}って ください.
#E // {妹|いもうと}の {写真|しゃしん} // La foto de mi hermana
Aya: これは ハルさんの {妹|いもうと}さんですか。{帽子|ぼうし}の {人|ひと}ですか。 // ¿Esta es tu hermana, Haru? ¿La del sombrero?
Haru: いいえ、{帽子|ぼうし}の {人|ひと}は {友|とも}だちです。{妹|いもうと}は その {右|みぎ}の、{眼鏡|めがね}の {人|ひと}です。 // No, la del sombrero es una amiga. Mi hermana es la de su derecha, la de las gafas.
Aya: ああ、この {人|ひと}ですね。{学生|がくせい}ですか。 // Ah, esta. ¿Es estudiante?
Haru: いいえ、{病院|びょういん}で {働|はたら}いて います。 // No, trabaja en un hospital.
?ハルさんの {妹|いもうと}は どの {人|ひと}ですか。 // {眼鏡|めがね}を かけて いる {人|ひと} // {帽子|ぼうし}を かぶって いる {人|ひと} // {右|みぎ}に いる {男|おとこ}の {人|ひと} // {写真|しゃしん}に いない // {眼鏡|めがね}の {人|ひと}です.
?{妹|いもうと}さんの {仕事|しごと}は どこですか。 // {病院|びょういん} // {学校|がっこう} // {銀行|ぎんこう} // {店|みせ} // {病院|びょういん}で {働|はたら}いて います.
#E // {明日|あした}の テスト // El examen de mañana
Profesora: {明日|あした}は {漢字|かんじ}の テストです。{九時|くじ}から {始|はじ}めます。 // Mañana hay examen de kanji. Empezamos a las nueve.
Estudiante: {先生|せんせい}、{辞書|じしょ}を {使|つか}っても いいですか。 // Profesora, ¿se puede usar el diccionario?
Profesora: いいえ、だめです。{鉛筆|えんぴつ}と {消|け}しゴムだけ {持|も}って きて ください。 // No. Traed solo lápiz y goma.
Estudiante: {何|なん}ページから {何|なん}ページまでですか。 // ¿De qué página a qué página entra?
Profesora: {十|じゅっ}ページから {二十|にじゅっ}ページまでです。 // De la diez a la veinte.
?{明日|あした}、{学生|がくせい}は {何|なに}を {持|も}って いきますか。 // {鉛筆|えんぴつ}と {消|け}しゴム // {鉛筆|えんぴつ}と {辞書|じしょ} // {消|け}しゴムと {辞書|じしょ} // {辞書|じしょ}と {本|ほん} // El diccionario no se puede usar.
?テストは {何時|なんじ}からですか。 // {九時|くじ} // {十時|じゅうじ} // {八時|はちじ} // {十一時|じゅういちじ} // 九時から 始めます. 十 es la página.
#E // {友|とも}だちの {国|くに} // El país de un amigo
Nana: リンさんの {国|くに}は {今|いま}、{寒|さむ}いですか。 // Lin, ¿en tu país hace frío ahora?
Turista: いいえ、{今|いま}は {夏|なつ}です。とても {暑|あつ}いです。 // No, ahora es verano. Hace mucho calor.
Nana: そうですか。{日本|にほん}は {冬|ふゆ}ですから、{反対|はんたい}ですね。 // ¿Sí? En Japón es invierno: al revés.
Turista: はい。だから、{雪|ゆき}を {初|はじ}めて {見|み}ました。とても きれいでした。 // Sí. Por eso he visto la nieve por primera vez. Era preciosa.
?リンさんの {国|くに}は {今|いま}、どうですか。 // {暑|あつ}いです // {寒|さむ}いです // {雪|ゆき}が {降|ふ}って います // {涼|すず}しいです // {今|いま}は {夏|なつ}です。とても {暑|あつ}いです.
?リンさんは {日本|にほん}で {初|はじ}めて {何|なに}を しましたか。 // {雪|ゆき}を {見|み}ました // {海|うみ}で {泳|およ}ぎました // {桜|さくら}を {見|み}ました // {山|やま}に {登|のぼ}りました // {雪|ゆき}を {初|はじ}めて {見|み}ました.
#E // カレーを {作|つく}る // Hacer curri
Madre de Mai: {今晩|こんばん}は カレーです。{冷蔵庫|れいぞうこ}に {何|なに}が ありますか。 // Esta noche hay curri. ¿Qué hay en la nevera?
Mai: {肉|にく}と にんじんが あります。{玉|たま}ねぎも あります。 // Hay carne y zanahorias. También cebollas.
Madre de Mai: じゃがいもは？ // ¿Y patatas?
Mai: ありません。{昨日|きのう} {全部|ぜんぶ} {食|た}べました。{私|わたし}が {買|か}って きます。 // No hay. Ayer nos las comimos todas. Voy yo a comprarlas.
Madre de Mai: ありがとう。{牛乳|ぎゅうにゅう}も お{願|ねが}いします。 // Gracias. Trae también leche.
?マイさんは {今|いま}から {何|なに}を {買|か}いますか。 // じゃがいもと {牛乳|ぎゅうにゅう} // {肉|にく}と にんじん // {玉|たま}ねぎと {牛乳|ぎゅうにゅう} // じゃがいもと {肉|にく} // No hay patatas, y la madre pide además leche.
?{昨日|きのう}、{何|なに}を {全部|ぜんぶ} {食|た}べましたか。 // じゃがいも // カレー // にんじん // {玉|たま}ねぎ // Las patatas: {昨日|きのう} {全部|ぜんぶ} {食|た}べました.
#E // バス{停|てい}で // En la parada
Turista: すみません、この バスは {美術館|びじゅつかん}へ {行|い}きますか。 // Perdone, ¿este autobús va al museo?
Vecina: いいえ、これは {病院|びょういん}へ {行|い}く バスです。{美術館|びじゅつかん}は {五番|ごばん}の バスですよ。 // No, este va al hospital. Para el museo es el número cinco.
Turista: {五番|ごばん}の バスは どこから {乗|の}りますか。 // ¿Dónde se coge el cinco?
Vecina: {道|みち}の {向|む}こうです。あの {本屋|ほんや}の {前|まえ}です。 // Al otro lado de la calle, delante de esa librería.
?{旅行|りょこう}の {人|ひと}は {何番|なんばん}の バスに {乗|の}りますか。 // {五番|ごばん} // {四番|よんばん} // {九番|きゅうばん} // {一番|いちばん} // {美術館|びじゅつかん}は {五番|ごばん}の バスです.
?どこで {乗|の}りますか。 // {本屋|ほんや}の {前|まえ} // {病院|びょういん}の {前|まえ} // {美術館|びじゅつかん}の {前|まえ} // {駅|えき}の {前|まえ} // {道|みち}の {向|む}こう、{本屋|ほんや}の {前|まえ}.
#E // {休|やす}みの {日|ひ} // Los días libres
Compañera de oficina: {山田|やまだ}さんは {休|やす}みの {日|ひ}、いつも {何|なに}を しますか。 // Yamada, ¿qué hace en sus días libres?
Oficinista: そうですね。{前|まえ}は よく {山|やま}に {登|のぼ}りましたが、{今|いま}は {子|こ}どもと {公園|こうえん}で {遊|あそ}びます。 // Pues antes iba mucho a la montaña, pero ahora juego con mi hija en el parque.
Compañera de oficina: お{子|こ}さんは {何歳|なんさい}ですか。 // ¿Qué edad tiene?
Oficinista: {三歳|さんさい}です。{私|わたし}より {元気|げんき}ですから、{夜|よる}は とても {疲|つか}れます。 // Tres. Tiene más energía que yo, así que por la noche acabo agotado.
?{男|おとこ}の {人|ひと}は {今|いま}、{休|やす}みの {日|ひ}に {何|なに}を しますか。 // {子|こ}どもと {遊|あそ}びます // {山|やま}に {登|のぼ}ります // {家|いえ}で {寝|ね}ます // {仕事|しごと}を します // Lo de la montaña era antes.
?{子|こ}どもは {何歳|なんさい}ですか。 // {三歳|さんさい} // {四歳|よんさい} // {五歳|ごさい} // {八歳|はっさい} // {三歳|さんさい}です.
#E // ホテルの {受付|うけつけ} // En la recepción
Recepcionista: いらっしゃいませ。お{部屋|へや}は {六階|ろっかい}の {六〇五|ろくまるご}です。 // Bienvenida. Su habitación es la 605, en la sexta planta.
Clienta: {朝|あさ}ご{飯|はん}は {何時|なんじ}からですか。 // ¿A qué hora es el desayuno?
Recepcionista: {七時|しちじ}から {九時|くじ}{半|はん}までです。{一階|いっかい}の レストランで どうぞ。 // De siete a nueve y media, en el restaurante de la planta baja.
Clienta: {明日|あした}は {六時|ろくじ}に {出|で}ますから、{朝|あさ}ご{飯|はん}は {食|た}べません。 // Mañana salgo a las seis, así que no desayunaré.
Recepcionista: では、お{弁当|べんとう}を {作|つく}りましょうか。 // ¿Le preparamos algo para llevar?
Clienta: ありがとうございます。お{願|ねが}いします。 // Gracias. Sí, por favor.
?お{客|きゃく}さんは {明日|あした} {何時|なんじ}に ホテルを {出|で}ますか。 // {六時|ろくじ} // {七時|しちじ} // {九時|くじ}{半|はん} // {五時|ごじ} // {六時|ろくじ}に {出|で}ます.
?お{客|きゃく}さんは {明日|あした}の {朝|あさ}ご{飯|はん}を どう しますか。 // お{弁当|べんとう}を もらいます // レストランで {食|た}べます // {部屋|へや}で {作|つく}ります // {店|みせ}で {買|か}います // El hotel le prepara un お弁当.
#E // {駅|えき}の お{知|し}らせ // Aviso en la estación
Megafonía: {電車|でんしゃ}が {遅|おく}れて います。{十時|じゅうじ}の {東京|とうきょう}{行|ゆ}きは、{十時|じゅうじ}{二十分|にじゅっぷん}に {来|き}ます。 // El tren lleva retraso. El de las diez a Tokio llegará a las diez y veinte.
Viajero: すみません、{東京|とうきょう}へ {早|はや}く {行|い}きたいです。ほかの {電車|でんしゃ}は ありますか。 // Perdone, quiero llegar pronto a Tokio. ¿Hay otro tren?
Jefe de estación: {三番|さんばん}{線|せん}の {電車|でんしゃ}が {十時|じゅうじ}{十分|じゅっぷん}に {出|で}ます。それが {早|はや}いですよ。 // El de la vía tres sale a las diez y diez. Ese es más rápido.
Viajero: じゃあ、それに {乗|の}ります。ありがとうございます。 // Entonces cojo ese. Gracias.
?{男|おとこ}の {人|ひと}は {何時|なんじ}の {電車|でんしゃ}に {乗|の}りますか。 // {十時|じゅうじ}{十分|じゅっぷん} // {十時|じゅうじ} // {十時|じゅうじ}{二十分|にじゅっぷん} // {十時|じゅうじ}{三十分|さんじゅっぷん} // Coge el de la vía 3, que sale antes que el retrasado.
?{電車|でんしゃ}は {何|なん}{番線|ばんせん}から {出|で}ますか。 // {三番|さんばん}{線|せん} // {一番|いちばん}{線|せん} // {二番線|にばんせん} // {四番|よんばん}{線|せん} // {三番|さんばん}{線|せん}の {電車|でんしゃ}.
#E // {夏休|なつやす}みの {旅行|りょこう} // El viaje de verano
Ken: ユミさん、{夏休|なつやす}みは どこへ {行|い}きますか。 // Yumi, ¿adónde vas en verano?
Yumi: {沖縄|おきなわ}へ {行|い}きたいです。でも、{飛行機|ひこうき}が {高|たか}いですね。{八月|はちがつ}は {六万円|ろくまんえん}です。 // Quiero ir a Okinawa, pero el avión es caro. En agosto son sesenta mil yenes.
Ken: {七月|しちがつ}は どうですか。 // ¿Y en julio?
Yumi: {七月|しちがつ}は {四|よん}{万|まん}{円|えん}です。でも、{七月|しちがつ}は {学校|がっこう}が ありますから、だめです。 // En julio, cuarenta mil. Pero tengo clase, no puedo.
Ken: {九月|くがつ}の {初|はじ}めは {学校|がっこう}が ありませんよ。{海|うみ}も まだ {暖|あたた}かいです。 // A principios de septiembre no hay clase. Y el mar aún está templado.
Yumi: そうですね。{九月|くがつ}は {三|さん}{万|まん}{円|えん}です。じゃあ、{九月|くがつ}に します。ケンさんも {一緒|いっしょ}に {行|い}きませんか。 // Es verdad. En septiembre son treinta mil. Pues voy en septiembre. ¿Te vienes?
Ken: {行|い}きたいですが、{九月|くがつ}は {国|くに}へ {帰|かえ}ります。{沖縄|おきなわ}の {写真|しゃしん}を たくさん {見|み}せて ください。 // Me gustaría, pero en septiembre vuelvo a mi país. Enséñame muchas fotos de Okinawa.
?ユミさんは いつ {沖縄|おきなわ}へ {行|い}きますか。 // {九月|くがつ} // {七月|しちがつ} // {八月|はちがつ} // {十月|じゅうがつ} // {九月|くがつ}に します.
?ユミさんの {飛行機|ひこうき}は いくらですか。 // {三|さん}{万|まん}{円|えん} // {四|よん}{万|まん}{円|えん} // {六万円|ろくまんえん} // {九万円|きゅうまんえん} // Septiembre: treinta mil.
?ケンさんは どうして {一緒|いっしょ}に {行|い}きませんか。 // {国|くに}へ {帰|かえ}りますから // {学校|がっこう}が ありますから // お{金|かね}が ありませんから // {海|うみ}が {嫌|きら}いですから // {九月|くがつ}は {国|くに}へ {帰|かえ}ります.
#E // {私|わたし}の {町|まち}を {案内|あんない}する // Enseñar mi ciudad
Aya: {明日|あした}、アメリカから {友|とも}だちが {来|き}ます。どこへ {行|い}くのが いいですか。 // Mañana viene una amiga de Estados Unidos. ¿Adónde la llevo?
Haru: お{寺|てら}は どうですか。{静|しず}かで きれいですよ。 // ¿Qué tal un templo? Son tranquilos y bonitos.
Aya: {去年|きょねん} {京都|きょうと}で お{寺|てら}を たくさん {見|み}ました。ほかの {所|ところ}が いいです。 // El año pasado ya vio muchos en Kioto. Mejor otro sitio.
Haru: じゃあ、{朝|あさ}の {市場|いちば}は どうですか。おいしい {魚|さかな}が {食|た}べられます。 // ¿Y el mercado por la mañana? Se come buen pescado.
Aya: いいですね。{友|とも}だちは {魚|さかな}が {大好|だいす}きです。でも、{市場|いちば}は {何時|なんじ}からですか。 // ¡Buena idea! Le encanta el pescado. Pero ¿a qué hora abre?
Haru: {五時|ごじ}からですが、{八時|はちじ}ごろ {行|い}くのが いいです。{店|みせ}が {全部|ぜんぶ} {開|あ}いて いますから。 // A las cinco, pero lo mejor es ir sobre las ocho, cuando ya están abiertos todos los puestos.
Aya: ありがとう。{午後|ごご}は {川|かわ}の {近|ちか}くを {散歩|さんぽ}して、{写真|しゃしん}を {撮|と}ります。 // Gracias. Por la tarde pasearemos junto al río y haremos fotos.
?アヤさんは {明日|あした}の {朝|あさ}、{友|とも}だちと どこへ {行|い}きますか。 // {市場|いちば} // お{寺|てら} // {川|かわ} // {京都|きょうと} // Los templos ya los vio; al río van por la tarde.
?{何時|なんじ}ごろ {行|い}きますか。 // {八時|はちじ} // {五時|ごじ} // {十時|じゅうじ} // {一時|いちじ} // Abre a las cinco, pero 八時ごろが いい.
?どうして お{寺|てら}へ {行|い}きませんか。 // {友|とも}だちが {去年|きょねん} たくさん {見|み}ましたから // お{寺|てら}は {遠|とお}いですから // お{寺|てら}は {休|やす}みですから // {友|とも}だちが {魚|さかな}を {食|た}べませんから // {去年|きょねん} {京都|きょうと}で たくさん {見|み}ました.
#E // {音楽|おんがく}の {先生|せんせい} // El profesor de música
Reportera: {先生|せんせい}は いつから ピアノを {弾|ひ}いて いますか。 // ¿Desde cuándo toca el piano?
Profesor: {十歳|じゅっさい}からです。{母|はは}が ピアノの {先生|せんせい}でした。でも、{子|こ}どもの ときは {練習|れんしゅう}が {嫌|きら}いで、{外|そと}で {野球|やきゅう}を して いました。 // Desde los diez años. Mi madre era profesora. Pero de niño odiaba practicar y me iba a jugar al béisbol.
Reportera: いつ {好|す}きに なりましたか。 // ¿Cuándo empezó a gustarle?
Profesor: {高校生|こうこうせい}の ときです。{友|とも}だちが {歌|うた}を {歌|うた}って、{私|わたし}が ピアノを {弾|ひ}きました。とても {楽|たの}しかったです。 // En bachillerato. Una amiga cantaba y yo tocaba. Era muy divertido.
Reportera: その お{友|とも}だちは {今|いま}、{何|なに}を して いますか。 // ¿Y qué hace ahora esa amiga?
Profesor: {私|わたし}の {妻|つま}です。{今|いま}も {日曜日|にちようび}に、{二人|ふたり}で {歌|うた}を {歌|うた}います。 // Es mi mujer. Aún cantamos juntos los domingos.
?{先生|せんせい}は {子|こ}どもの とき、{何|なに}が {好|す}きでしたか。 // {野球|やきゅう} // ピアノの {練習|れんしゅう} // {歌|うた} // {勉強|べんきょう} // {練習|れんしゅう}が {嫌|きら}いで、{野球|やきゅう}を して いました.
?いつ ピアノが {好|す}きに なりましたか。 // {高校生|こうこうせい}の とき // {十歳|じゅっさい}の とき // {大学生|だいがくせい}の とき // {先生|せんせい}に なってから // {高校生|こうこうせい}の ときです.
?{先生|せんせい}の {奥|おく}さんは どんな {人|ひと}ですか。 // {高校|こうこう}の {友|とも}だち // ピアノの {先生|せんせい} // {野球|やきゅう}の {友|とも}だち // {学生|がくせい} // La amiga que cantaba es ahora su mujer.
#E // {掃除|そうじ}の {日|ひ} // Día de limpieza
Padre: {明日|あした}は みんなで {家|いえ}を {掃除|そうじ}しましょう。 // Mañana limpiamos la casa entre todos.
Hija: えっ、{明日|あした}は {友|とも}だちと {映画|えいが}を {見|み}ます。 // ¿Qué? Mañana voy al cine con unos amigos.
Padre: {映画|えいが}は {何時|なんじ}からですか。 // ¿A qué hora es la película?
Hija: {三時|さんじ}からです。{昼|ひる}ご{飯|はん}の {後|あと}で {出|で}かけます。 // A las tres. Salgo después de comer.
Padre: じゃあ、{午前|ごぜん}{中|ちゅう}に {掃除|そうじ}しましょう。お{父|とう}さんは {台所|だいどころ}と お{風呂|ふろ}を します。 // Entonces limpiamos por la mañana. Yo hago la cocina y el baño.
Hija: {私|わたし}は {自分|じぶん}の {部屋|へや}と {玄関|げんかん}を します。お{母|かあ}さんは？ // Yo, mi habitación y la entrada. ¿Y mamá?
Padre: お{母|かあ}さんは {仕事|しごと}ですから、{昼|ひる}に {帰|かえ}ります。{昼|ひる}ご{飯|はん}は {三人|さんにん}で {外|そと}で {食|た}べましょう。 // Mamá trabaja y vuelve a mediodía. Comeremos fuera los tres.
Hija: いいですね。じゃあ、{早|はや}く {起|お}きます。 // ¡Bien! Pues me levantaré pronto.
?{女|おんな}の {子|こ}は どこを {掃除|そうじ}しますか。 // {自分|じぶん}の {部屋|へや}と {玄関|げんかん} // {台所|だいどころ}と お{風呂|ふろ} // {自分|じぶん}の {部屋|へや}と {台所|だいどころ} // {玄関|げんかん}と お{風呂|ふろ} // {自分|じぶん}の {部屋|へや}と {玄関|げんかん}を します.
?{掃除|そうじ}は いつ しますか。 // {明日|あした}の {午前|ごぜん} // {明日|あした}の {午後|ごご} // {今日|きょう}の {夜|よる} // あさって // {午前|ごぜん}{中|ちゅう}に {掃除|そうじ}しましょう.
?お{母|かあ}さんは {明日|あした}の {朝|あさ}、{何|なに}を しますか。 // {仕事|しごと}を します // {掃除|そうじ}を します // {昼|ひる}ご{飯|はん}を {作|つく}ります // {映画|えいが}を {見|み}ます // お{母|かあ}さんは {仕事|しごと}です.
@2
#L // {隣|となり}の {席|せき}の {人|ひと} // La persona de al lado
{先週|せんしゅう}、{京都|きょうと}へ {行|い}く {新幹線|しんかんせん}で、{隣|となり}に {若|わか}い {男|おとこ}の {人|ひと}が {座|すわ}りました。{大|おお}きい {荷物|にもつ}を {持|も}って いたので、{棚|たな}に {上|あ}げるのを {手伝|てつだ}って あげました。 // La semana pasada, en el Shinkansen a Kioto, se sentó a mi lado un chico joven. Llevaba un bulto grande y le ayudé a subirlo a la balda.
しばらく {話|はな}して いたら、その {人|ひと}は {私|わたし}の {息子|むすこ}と {同|おな}じ {大学|だいがく}の {学生|がくせい}だという ことが わかりました。{息子|むすこ}の ことも {知|し}って いました。「いつも ノートを {見|み}せて もらって います」と {笑|わら}って いました。{世界|せかい}は {狭|せま}いですね。 // Charlando supe que estudiaba en la misma universidad que mi hijo. Hasta lo conocía: «Siempre me deja sus apuntes», dijo riendo. ¡Qué pequeño es el mundo!
?この {人|ひと}は {新幹線|しんかんせん}で {何|なに}を しましたか。 // {荷物|にもつ}を {上|あ}げるのを {手伝|てつだ}った // ノートを {見|み}せて もらった // {息子|むすこ}と {話|はな}した // {席|せき}を {替|か}わった // {棚|たな}に {上|あ}げるのを {手伝|てつだ}って あげました.
?「{世界|せかい}は {狭|せま}いですね」と {言|い}ったのは どうしてですか。 // {隣|となり}の {人|ひと}が {息子|むすこ}の {知|し}り{合|あ}いだったから // {新幹線|しんかんせん}の {席|せき}が {狭|せま}かったから // {荷物|にもつ}が {大|おお}きかったから // {京都|きょうと}が {近|ちか}かったから // El desconocido resultó conocer a su hijo.
#L // {会社|かいしゃ}の {昼休|ひるやす}み // La pausa de la comida
{皆|みな}さん、{昼休|ひるやす}みの ことで お{願|ねが}いが あります。{最近|さいきん}、{一階|いっかい}の {休憩|きゅうけい}{室|しつ}が とても {込|こ}んで います。{十|じゅう}{二時|にじ}に みんなが {一度|いちど}に {来|く}るからです。 // Os pido una cosa sobre la pausa de la comida. Últimamente la sala de descanso está llenísima, porque todos vais a la vez a las doce.
{来週|らいしゅう}から、{二階|にかい}の {会議室|かいぎしつ}も {使|つか}える ように しました。また、{昼休|ひるやす}みを {十|じゅう}{二時|にじ}からと {一時|いちじ}からの {二回|にかい}に {分|わ}けます。どちらに するか、{金曜日|きんようび}までに {私|わたし}に メールで {知|し}らせて ください。 // Desde la semana que viene también podréis usar la sala de reuniones del segundo piso. Además, habrá dos turnos: a las doce y a la una. Decidme por correo antes del viernes cuál preferís.
?{何|なに}が {問題|もんだい}でしたか。 // {休憩|きゅうけい}{室|しつ}に {人|ひと}が {多|おお}すぎる こと // {会議|かいぎ}{室|しつ}が {狭|せま}い こと // {昼休|ひるやす}みが {短|みじか}い こと // メールが {届|とど}かない こと // とても {込|こ}んで います.
?{読|よ}んだ {人|ひと}は {金曜日|きんようび}までに {何|なに}を しなければ なりませんか。 // {昼休|ひるやす}みの {時間|じかん}を {選|えら}んで、{連絡|れんらく}する // {会議|かいぎ}{室|しつ}を {予約|よやく}する // {休憩|きゅうけい}{室|しつ}を {掃除|そうじ}する // {二階|にかい}で {昼|ひる}ご{飯|はん}を {食|た}べる // どちらに するか… メールで {知|し}らせて ください.
#L // {自転車|じてんしゃ}で {通|かよ}う // Al trabajo en bici
{先月|せんげつ}から、{会社|かいしゃ}へ {自転車|じてんしゃ}で {通|かよ}って います。{電車|でんしゃ}だと {二十分|にじゅっぷん}ですが、{自転車|じてんしゃ}だと {四十分|よんじゅっぷん} かかります。{友|とも}だちには「どうして わざわざ？」と {言|い}われます。 // Desde el mes pasado voy a trabajar en bici. En tren son veinte minutos y en bici, cuarenta. Mis amigos me preguntan por qué me complico.
{電車|でんしゃ}が {嫌|きら}いに なったわけでは ありません。{医者|いしゃ}に もっと {運動|うんどう}しなさいと {言|い}われたのです。{初|はじ}めは {疲|つか}れましたが、{今|いま}は {朝|あさ}の {川|かわ}の {道|みち}を {走|はし}るのが {楽|たの}しみに なりました。{雨|あめ}の {日|ひ}だけは、{電車|でんしゃ}に {乗|の}って います。 // No es que haya dejado de gustarme el tren: el médico me dijo que hiciera más ejercicio. Al principio me cansaba, pero ahora me encanta ir por la mañana junto al río. Solo cojo el tren cuando llueve.
?この {人|ひと}が {自転車|じてんしゃ}で {通|かよ}い{始|はじ}めたのは どうしてですか。 // {運動|うんどう}する ように {言|い}われたから // {電車|でんしゃ}より {早|はや}いから // {電車|でんしゃ}が {嫌|きら}いだから // {友|とも}だちに {勧|すす}められたから // {医者|いしゃ}に もっと {運動|うんどう}しなさいと {言|い}われた.
?この {人|ひと}は {今|いま}、{自転車|じてんしゃ}を どう {思|おも}って いますか。 // {川|かわ}の {道|みち}を {走|はし}るのが {楽|たの}しい // {疲|つか}れるので やめたい // {雨|あめ}の {日|ひ}も {乗|の}りたい // {時間|じかん}が かかるので {困|こま}る // {楽|たの}しみに なりました.
#L // ガラスの コップ // El vaso de cristal
{子|こ}どもの とき、{祖父|そふ}が {大切|たいせつ}に して いた ガラスの コップを {割|わ}って しまった ことが あります。{怖|こわ}くて、すぐに {言|い}えませんでした。{割|わ}れた コップは {箱|はこ}に {入|い}れて、{隠|かく}しました。 // De niño rompí un vaso de cristal que mi abuelo apreciaba mucho. Me dio miedo y no se lo dije. Escondí los trozos en una caja.
{次|つぎ}の {朝|あさ}、{祖父|そふ}は {何|なに}も {聞|き}かないで、「けがは なかったか」と だけ {言|い}いました。{私|わたし}は {泣|な}きながら {謝|あやま}りました。{今|いま}でも ガラスの コップを {見|み}ると、{祖父|そふ}の {優|やさ}しい {声|こえ}を {思|おも}い{出|だ}します。 // A la mañana siguiente mi abuelo no me preguntó nada; solo dijo: «¿No te hiciste daño?». Me disculpé llorando. Aún hoy, cuando veo un vaso de cristal, me acuerdo de su voz amable.
?コップを {割|わ}った {後|あと}、この {人|ひと}は どう しましたか。 // すぐに {言|い}わないで、{箱|はこ}に {隠|かく}した // すぐに {祖父|そふ}に {謝|あやま}った // {新|あたら}しい コップを {買|か}った // {祖母|そぼ}に {相談|そうだん}した // {怖|こわ}くて、すぐに {言|い}えませんでした.
?{祖父|そふ}が {一番|いちばん} {心配|しんぱい}したのは {何|なん}ですか。 // {子|こ}どもの けが // {割|わ}れた コップ // {新|あたら}しい コップの {値段|ねだん} // {子|こ}どもの うそ // Solo preguntó: けがは なかったか.
#L // {眠|ねむ}れない {夜|よる} // Noches sin dormir
{夜|よる}、なかなか {眠|ねむ}れない {人|ひと}が {増|ふ}えて います。{寝|ね}る {前|まえ}に {携帯|けいたい}{電話|でんわ}を {見|み}る ことが {原因|げんいん}の {一|ひと}つだと {言|い}われて います。{画面|がめん}の {光|ひかり}が {明|あか}るくて、{体|からだ}が まだ {昼|ひる}だと {思|おも}って しまうのです。 // Cada vez a más gente le cuesta dormir. Dicen que una de las causas es mirar el móvil antes de acostarse: la luz de la pantalla es fuerte y el cuerpo cree que aún es de día.
よく {眠|ねむ}りたければ、{寝|ね}る {一時間|いちじかん} {前|まえ}には {携帯|けいたい}{電話|でんわ}を {使|つか}うのを やめましょう。{代|か}わりに、{温|あたた}かい {牛乳|ぎゅうにゅう}を {飲|の}んだり、{軽|かる}い {本|ほん}を {読|よ}んだり すると いいでしょう。{寝|ね}る {部屋|へや}に {携帯|けいたい}{電話|でんわ}を {置|お}かないのも いい {方法|ほうほう}です。 // Para dormir bien, deja el móvil una hora antes. En su lugar, toma leche caliente o lee algo ligero. Tampoco es mala idea dejar el móvil fuera del dormitorio.
?{携帯|けいたい}{電話|でんわ}を {見|み}ると、どうして {眠|ねむ}れなく なりますか。 // {光|ひかり}で、{体|からだ}が {昼|ひる}だと {思|おも}うから // {大|おお}きい {音|おと}が するから // {目|め}が {痛|いた}く なるから // {友|とも}だちから {電話|でんわ}が {来|く}るから // {体|からだ}が まだ {昼|ひる}だと {思|おも}って しまう.
?この {文章|ぶんしょう}で {勧|すす}めて いない ことは {何|なん}ですか。 // {寝|ね}る すぐ {前|まえ}まで {画面|がめん}を {見|み}る // {温|あたた}かい {牛乳|ぎゅうにゅう}を {飲|の}む // {軽|かる}い {本|ほん}を {読|よ}む // {携帯|けいたい}{電話|でんわ}を {別|べつ}の {部屋|へや}に {置|お}く // Hay que dejarlo una hora antes.
#L // {駅|えき}の ピアノ // El piano de la estación
{私|わたし}の {町|まち}の {駅|えき}には、だれでも {弾|ひ}ける ピアノが {置|お}いて あります。{古|ふる}く なった {小学校|しょうがっこう}が {閉|し}まった とき、もう {使|つか}わない ピアノを もらったそうです。 // En la estación de mi ciudad hay un piano que puede tocar cualquiera. Dicen que se lo quedaron al cerrar una vieja escuela de primaria.
{毎朝|まいあさ} {弾|ひ}いて いるのは、{近|ちか}くの パン{屋|や}の ご{主人|しゅじん}です。{上手|じょうず}とは {言|い}えませんが、{同|おな}じ {曲|きょく}を {毎日|まいにち} {練習|れんしゅう}して いるので、{少|すこ}しずつ よく なって います。{急|いそ}いで いる {人|ひと}も、{最後|さいご}の ところまで {弾|ひ}けると、{立|た}ち{止|ど}まって {手|て}を たたきます。 // Quien toca cada mañana es el dueño de una panadería cercana. No se puede decir que sea bueno, pero practica siempre la misma pieza y va mejorando. Cuando llega hasta el final, hasta los que tienen prisa se paran a aplaudir.
?この ピアノは、{前|まえ}は どこに ありましたか。 // {小学校|しょうがっこう} // パン{屋|や} // {駅|えき}の {事務所|じむしょ} // {作者|さくしゃ}の {家|いえ} // {小学校|しょうがっこう}が {閉|し}まった とき… もらったそうです.
?パン{屋|や}の ご{主人|しゅじん}に ついて、{正|ただ}しいのは どれですか。 // {毎日|まいにち} {練習|れんしゅう}して、{前|まえ}より {上手|じょうず}に なった // {初|はじ}めから とても {上手|じょうず}だった // {毎日|まいにち} {違|ちが}う {曲|きょく}を {弾|ひ}いて いる // {急|いそ}いで いる ときは {弾|ひ}かない // {少|すこ}しずつ よく なって います.
#L // {祖父|そふ}の {畑|はたけ} // El huerto de mi abuelo
{祖父|そふ}は {六十五歳|ろくじゅうごさい}まで {市役所|しやくしょ}で {働|はたら}いて いました。{仕事|しごと}を やめた {後|あと}、{何|なに}を すれば いいか わからなくて、{毎日|まいにち} テレビばかり {見|み}て いたそうです。{心配|しんぱい}した {祖母|そぼ}が「{家|いえ}の {後|うし}ろの {畑|はたけ}で {何|なに}か {作|つく}ったら どう？」と {言|い}いました。 // Mi abuelo trabajó en el ayuntamiento hasta los sesenta y cinco. Al jubilarse no sabía qué hacer y se pasaba el día viendo la tele. Mi abuela, preocupada, le dijo: «¿Y si plantas algo en el huerto de detrás de casa?».
{初|はじ}めの {年|とし}は {失敗|しっぱい}ばかりでした。トマトは {鳥|とり}に {食|た}べられて、きゅうりは {雨|あめ}で だめに なりました。{祖父|そふ}は {悔|くや}しくて、{図書館|としょかん}で {本|ほん}を {借|か}りて {勉強|べんきょう}しました。{隣|となり}の {農家|のうか}の {人|ひと}にも、{土|つち}の {作|つく}り{方|かた}を {教|おし}えて もらいました。 // El primer año todo le salió mal. Los tomates se los comieron los pájaros y los pepinos se estropearon con la lluvia. Le dio rabia y estudió con libros de la biblioteca. Un vecino agricultor le enseñó a preparar la tierra.
{三年後|さんねんご}、{祖父|そふ}の {野菜|やさい}は とても おいしく なりました。{食|た}べきれないので、{近所|きんじょ}の {人|ひと}たちに {配|くば}り{始|はじ}めました。すると、{近所|きんじょ}の {人|ひと}たちが お{礼|れい}に {魚|さかな}や {果物|くだもの}を {持|も}って きて くれる ように なりました。{静|しず}かだった {家|いえ}が、いつも にぎやかに なりました。 // Tres años después sus verduras estaban buenísimas. Como no podían comérselo todo, empezó a repartir entre los vecinos. Y ellos, para agradecérselo, le traían pescado o fruta. Una casa que era silenciosa se llenó de gente.
{祖父|そふ}は「{畑|はたけ}で {野菜|やさい}を {作|つく}って いるけれど、{本当|ほんとう}に {育|そだ}てたのは {友|とも}だちかもしれない」と {言|い}います。{私|わたし}も {夏休|なつやす}みに なると、{祖父|そふ}の {畑|はたけ}を {手伝|てつだ}いに {行|い}きます。 // Mi abuelo dice: «En el huerto cultivo verduras, pero quizá lo que de verdad he criado son amigos». Yo también voy a ayudarle todos los veranos.
?{祖父|そふ}が {畑|はたけ}を {始|はじ}めたのは どうしてですか。 // {祖母|そぼ}に {勧|すす}められたから // {野菜|やさい}が {好|す}きだったから // {市役所|しやくしょ}で {頼|たの}まれたから // {近所|きんじょ}の {人|ひと}に {誘|さそ}われたから // {祖母|そぼ}が「…{何|なに}か {作|つく}ったら どう？」と {言|い}いました.
?{初|はじ}めの {年|とし}、{失敗|しっぱい}した {後|あと}で、{祖父|そふ}は どう しましたか。 // {本|ほん}や {近所|きんじょ}の {人|ひと}から {習|なら}った // {畑|はたけ}を やめた // テレビを {見|み}て {勉強|べんきょう}した // {野菜|やさい}を {店|みせ}で {買|か}った // {図書館|としょかん}で {本|ほん}を {借|か}りて; {農家|のうか}の {人|ひと}にも {教|おし}えて もらいました.
?「{本当|ほんとう}に {育|そだ}てたのは {友|とも}だち」とは、どういう {意味|いみ}ですか。 // {野菜|やさい}を {配|くば}って、{友|とも}だちが {増|ふ}えた // {友|とも}だちと {一緒|いっしょ}に {野菜|やさい}を {作|つく}った // {友|とも}だちの {子|こ}どもを {育|そだ}てた // {友|とも}だちに {野菜|やさい}を {売|う}った // Repartiendo verduras hizo amigos.
#L // {写真|しゃしん}の コンクール // Concurso de fotos
【みどり{市|し} {写真|しゃしん}コンクール】テーマは「{私|わたし}の {好|す}きな {町|まち}」です。みどり{市|し}で {撮|と}った {写真|しゃしん}を {送|おく}って ください。 // Concurso de fotos de la ciudad de Midori. Tema: «La ciudad que me gusta». Enviad fotos hechas en Midori.
◆だれでも {参加|さんか}できます。{一人|ひとり} {三枚|さんまい}まで。◆{九月|くがつ} {三十日|さんじゅうにち}までに {市役所|しやくしょ}に {届|とど}く ように、{郵便|ゆうびん}で {送|おく}って ください。メールでは {受|う}け{付|つ}けて いません。 // Puede participar cualquiera, con tres fotos como máximo. Enviadlas por correo postal para que lleguen al ayuntamiento antes del 30 de septiembre. No se aceptan por correo electrónico.
◆{写真|しゃしん}の {裏|うら}に、{名前|なまえ}と {電話番号|でんわばんごう}と {撮|と}った {場所|ばしょ}を {書|か}いて ください。◆{送|おく}った {写真|しゃしん}は お{返|かえ}しできません。◆{十八歳|じゅうはっさい} {以下|いか}の {人|ひと}は、「{子|こ}どもの {部|ぶ}」に なります。 // Escribid detrás el nombre, el teléfono y el lugar. No se devuelven las fotos. Los menores de 18 años inclusive van en la categoría infantil.
{一番|いちばん}に {選|えら}ばれた {人|ひと}には {三|さん}{万|まん}{円|えん}、{子|こ}どもの {部|ぶ}の {一番|いちばん}の {人|ひと}には カメラを {差|さ}し{上|あ}げます。{十一月|じゅういちがつ}に {市|し}の {図書館|としょかん}で、{選|えら}ばれた {写真|しゃしん}を {見|み}る ことが できます。 // El primer premio son 30.000 yenes; el infantil, una cámara. En noviembre las fotos elegidas se podrán ver en la biblioteca municipal.
?{十六歳|じゅうろくさい}の {高校生|こうこうせい}が {一番|いちばん}に なったら、{何|なに}が もらえますか。 // カメラ // {三|さん}{万|まん}{円|えん} // カメラと {三|さん}{万|まん}{円|えん} // {写真|しゃしん}の {本|ほん} // Con 16 años participa en 子どもの 部.
?{参加|さんか}したい {人|ひと}は どう しなければ なりませんか。 // {写真|しゃしん}の {裏|うら}に {名前|なまえ}などを {書|か}いて、{郵便|ゆうびん}で {送|おく}る // {写真|しゃしん}を {五枚|ごまい} {送|おく}る // メールで {写真|しゃしん}を {送|おく}る // {図書館|としょかん}に {写真|しゃしん}を {持|も}って いく // Solo por correo postal y hasta tres fotos.
#L // {病院|びょういん}の {案内|あんない} // Información de la clínica
【ひまわり{病院|びょういん}の ご{案内|あんない}】{受付|うけつけ}は、{午前|ごぜん} {九時|くじ}から {十一時|じゅういちじ}{半|はん}までと、{午後|ごご} {二時|にじ}から {五時|ごじ}までです。 // Clínica Himawari. Admisión: de 9 a 11.30 y de 14 a 17 h.
{内科|ないか}：{月曜日|げつようび}から {土曜日|どようび}まで。ただし、{土曜日|どようび}は {午前|ごぜん}だけ。{小児科|しょうにか}：{月曜日|げつようび}、{水曜日|すいようび}、{金曜日|きんようび}。{歯科|しか}：{火曜日|かようび}と {木曜日|もくようび}。{歯科|しか}は {予約|よやく}が {必要|ひつよう}です。{日曜日|にちようび}と {祝日|しゅくじつ}は {休|やす}みです。 // Medicina general: de lunes a sábado; el sábado, solo por la mañana. Pediatría: lunes, miércoles y viernes. Dentista: martes y jueves, con cita. Domingos y festivos, cerrado.
{初|はじ}めての {方|かた}は、{保険証|ほけんしょう}を {持|も}って きて ください。{十分|じゅっぷん} {早|はや}く {来|き}て、{紙|かみ}に {名前|なまえ}や {住所|じゅうしょ}を {書|か}いて いただきます。{熱|ねつ}が ある {方|かた}は、{中|なか}に {入|はい}る {前|まえ}に {電話|でんわ}を して ください。 // Si es su primera visita, traiga la tarjeta del seguro y venga diez minutos antes para rellenar un papel. Si tiene fiebre, llame antes de entrar.
?{土曜日|どようび}の {午後|ごご} {三時|さんじ}に おなかが {痛|いた}く なりました。この {病院|びょういん}で {診|み}て もらえますか。 // もらえない。{土曜日|どようび}は {午前|ごぜん}だけだから // もらえる。{内科|ないか}は {土曜日|どようび}も あるから // もらえる。{電話|でんわ}を すれば いいから // もらえない。{予約|よやく}が {必要|ひつよう}だから // 内科 atiende el sábado solo por la mañana.
?{熱|ねつ}が ある {人|ひと}は、{初|はじ}めに {何|なに}を しますか。 // {病院|びょういん}に {電話|でんわ}を する // {紙|かみ}に {名前|なまえ}を {書|か}く // {受付|うけつけ}で {待|ま}つ // {歯科|しか}を {予約|よやく}する // {中|なか}に {入|はい}る {前|まえ}に {電話|でんわ}を して ください.
#L // {映画館|えいがかん}の {料金|りょうきん} // Precios del cine
【シネマさくら {料金|りょうきん}】{大人|おとな} {千|せん}{八百円|はっぴゃくえん}、{大学生|だいがくせい} {千|せん}{五百円|ごひゃくえん}、{高校生|こうこうせい} {以下|いか} {千円|せんえん}、{六|ろく}{十歳|じゅっさい} {以上|いじょう}の {方|かた} {千|せん}{二百円|にひゃくえん}。 // Cine Sakura. Adultos, 1.800 yenes; universitarios, 1.500; hasta bachillerato, 1.000; mayores de 60, 1.200.
◆{毎月|まいつき} {一日|ついたち}は、だれでも {千|せん}{百円|ひゃくえん}です。◆{水曜日|すいようび}は「{二人|ふたり}の {日|ひ}」。{二人|ふたり}で {来|く}ると、{一人|ひとり} {千|せん}{二百円|にひゃくえん}に なります。◆{夜|よる} {八時|はちじ}から {始|はじ}まる {映画|えいが}は、{大人|おとな}と {大学生|だいがくせい}は {千|せん}{三百円|さんびゃくえん}です。 // El día 1 de cada mes: 1.100 yenes para todos. Miércoles, «día de dos»: viniendo dos, 1.200 cada uno. Sesiones desde las 20 h: 1.300 para adultos y universitarios.
{学生|がくせい}の {方|かた}は、{学生証|がくせいしょう}を {見|み}せて ください。{映画|えいが}が {始|はじ}まって から {三十分|さんじゅっぷん}を {過|す}ぎると、{中|なか}に {入|い}れません。 // Los estudiantes deben enseñar el carné. No se puede entrar pasados 30 minutos desde el comienzo.
?{三十歳|さんじゅっさい}の {会社員|かいしゃいん}が、{水曜日|すいようび}に {友|とも}だちと {二人|ふたり}で {夜|よる} {七時|しちじ}の {映画|えいが}を {見|み}ます。{一人|ひとり} いくらですか。 // {千|せん}{二百円|にひゃくえん} // {千|せん}{八百円|はっぴゃくえん} // {千|せん}{三百円|さんびゃくえん} // {千|せん}{百円|ひゃくえん} // Miércoles y dos personas: 1.200. La tarifa de noche empieza a las ocho.
?{映画館|えいがかん}で {学生証|がくせいしょう}が {必要|ひつよう}なのは だれですか。 // {大学生|だいがくせい} // {会社員|かいしゃいん} // {六|ろく}{十歳|じゅっさい}の {人|ひと} // {遅|おく}れて {来|き}た {人|ひと} // {学生|がくせい}の {方|かた}は、{学生証|がくせいしょう}を {見|み}せて ください.
#E // {歯医者|はいしゃ}の {予約|よやく} // Cita con el dentista
Recepcionista: はい、みどり{歯科|しか}です。 // Clínica dental Midori, dígame.
Paciente: {今日|きょう} {四時|よじ}に {予約|よやく}して いるんですが、{仕事|しごと}が {終|お}わりそうに ないんです。 // Tengo cita hoy a las cuatro, pero no creo que acabe a tiempo en el trabajo.
Recepcionista: {今日|きょう}は もう いっぱいですが、{明日|あした}の {五時|ごじ}{半|はん}なら {空|あ}いて います。 // Hoy ya está completo, pero mañana a las cinco y media hay hueco.
Paciente: {明日|あした}は {都合|つごう}が {悪|わる}くて……。あさっては どうですか。 // Mañana no me va bien… ¿Y pasado?
Recepcionista: あさっては {午前中|ごぜんちゅう}だけですが、{十時|じゅうじ}は いかがですか。 // Pasado solo por la mañana. ¿Qué tal a las diez?
Paciente: では、それで お{願|ねが}いします。 // Pues a esa hora, por favor.
?{電話|でんわ}を した {人|ひと}は いつ {歯医者|はいしゃ}へ {行|い}きますか。 // あさっての {十時|じゅうじ} // {今日|きょう}の {四時|よじ} // {明日|あした}の {五時|ごじ}{半|はん} // あさっての {五時|ごじ}{半|はん} // Mañana no puede; acepta pasado a las diez.
?どうして {予約|よやく}を {変|か}えましたか。 // {仕事|しごと}が {終|お}わらないから // {歯|は}が {痛|いた}くないから // {道|みち}が {込|こ}んで いるから // {予約|よやく}を {忘|わす}れたから // {仕事|しごと}が {終|お}わりそうに ない.
#E // {壊|こわ}れた パソコン // El ordenador estropeado
Oficinista: パソコンの {音|おと}が {出|で}なく なって しまったんだけど。 // Se me ha ido el sonido del ordenador.
Compañera de oficina: {線|せん}が {抜|ぬ}けて いるんじゃ ない？ // ¿No estará suelto el cable?
Oficinista: それは さっき {見|み}た。{電源|でんげん}を {入|い}れ{直|なお}しても だめだった。 // Eso ya lo miré. Y reiniciarlo tampoco funcionó.
Compañera de oficina: じゃあ、{受付|うけつけ}の {森|もり}さんに {聞|き}いて みたら？ {前|まえ}に {直|なお}して もらった ことが あるよ。 // Pues pregúntale a Mori, de recepción. Una vez me lo arregló a mí.
Oficinista: そうか。{昼休|ひるやす}みが {終|お}わったら {行|い}って みる。 // Vale. Iré cuando acabe la pausa.
?パソコンは どう なりましたか。 // {音|おと}が {出|で}ない // {電源|でんげん}が {入|はい}らない // {線|せん}が {切|き}れた // {画面|がめん}が {消|き}えた // {音|おと}が {出|で}なく なって しまった.
?{男|おとこ}の {人|ひと}は この {後|あと}、どう しますか。 // {森|もり}さんに {相談|そうだん}する // {線|せん}を {確|たし}かめる // {新|あたら}しい パソコンを {買|か}う // もう {一度|いちど} {電源|でんげん}を {入|い}れる // El cable y el reinicio ya los probó.
#E // ごみの {日|ひ} // El día de la basura
Vecina: あの、すみません。{今日|きょう}は {燃|も}える ごみの {日|ひ}じゃ ありませんよ。 // Perdone, hoy no toca la basura orgánica.
Viajero: えっ、{火曜日|かようび}じゃ ないんですか。{先週|せんしゅう} {引|ひ}っ{越|こ}して きた ばかりで……。 // ¿Cómo? ¿No es los martes? Es que me mudé la semana pasada…
Vecina: {火曜日|かようび}は {瓶|びん}と {缶|かん}です。{燃|も}える ごみは {月曜日|げつようび}と {木曜日|もくようび}ですよ。 // Los martes son botellas y latas. La orgánica, lunes y jueves.
Viajero: {知|し}りませんでした。じゃあ、これは {持|も}って {帰|かえ}ります。 // No lo sabía. Entonces me la llevo a casa.
Vecina: {後|あと}で、ごみの {出|だ}し{方|かた}の {紙|かみ}を {持|も}って いって あげますね。 // Luego le llevo la hoja con las normas.
Viajero: {助|たす}かります。ありがとうございます。 // Me viene muy bien. Gracias.
?{今日|きょう}は {何|なん}{曜日|ようび}ですか。 // {火曜日|かようび} // {月曜日|げつようび} // {木曜日|もくようび} // {水曜日|すいようび} // Él creía que el martes tocaba, y hoy es martes.
?{男|おとこ}の {人|ひと}は この ごみを いつ {出|だ}せば いいですか。 // {木曜日|もくようび} // {火曜日|かようび} // {今日|きょう}の {夜|よる} // {金曜日|きんようび} // Próximo día de 燃える ごみ: el jueves.
#E // {映画|えいが}の {感想|かんそう} // ¿Qué tal la película?
Nana: {昨日|きのう}の {映画|えいが}、どうだった？ // ¿Qué tal la película de ayer?
Ryō: うーん、{有名|ゆうめい}な {俳優|はいゆう}が {出|で}て いたから {期待|きたい}して いたんだけど、{話|はなし}が {長|なが}すぎて、{途中|とちゅう}で {眠|ねむ}く なって しまった。 // Mmm, como salía un actor famoso esperaba más, pero era larguísima y me entró sueño a la mitad.
Nana: そうなんだ。じゃあ、{見|み}に {行|い}くのは やめようかな。 // Vaya. Entonces igual no voy a verla.
Ryō: でも、{音楽|おんがく}は {本当|ほんとう}に すばらしかったよ。{帰|かえ}りに CDを {買|か}ったぐらい。 // Pero la música era una maravilla. Hasta me compré el CD al salir.
Nana: へえ。それ、{今度|こんど} {貸|か}して。 // ¿Sí? Pues déjamelo un día.
?{男|おとこ}の {人|ひと}は {映画|えいが}の {何|なに}が よかったと {言|い}って いますか。 // {音楽|おんがく} // {俳優|はいゆう} // {話|はなし} // {長|なが}さ // {音楽|おんがく}は {本当|ほんとう}に すばらしかった.
?{女|おんな}の {人|ひと}は {何|なに}を {頼|たの}みましたか。 // CDを {貸|か}す こと // {映画|えいが}に {一緒|いっしょ}に {行|い}く こと // CDを {買|か}う こと // {映画|えいが}の {話|はなし}を する こと // それ、{今度|こんど} {貸|か}して.
#E // {猫|ねこ}の {世話|せわ} // Cuidar del gato
Aya: {来週|らいしゅう} {三日|みっか}{間|かん} {旅行|りょこう}に {行|い}くんだけど、うちの {猫|ねこ}の {世話|せわ}を お{願|ねが}いできないかな。 // La semana que viene me voy tres días de viaje. ¿Podrías cuidar de mi gato?
Haru: いいよ。うちに {連|つ}れて くる？ // Claro. ¿Me lo traes a casa?
Aya: {知|し}らない {所|ところ}だと {怖|こわ}がるから、うちに {来|き}て もらえると {助|たす}かる。{一日|いちにち} {一|いっ}{回|かい}、えさと {水|みず}を {替|か}えて くれれば {大丈夫|だいじょうぶ}。 // En sitios desconocidos se asusta. Mejor si vienes tú. Basta con cambiarle la comida y el agua una vez al día.
Haru: わかった。かぎは どう する？ // Vale. ¿Y la llave?
Aya: {出|で}かける {前|まえ}の {日|ひ}に {渡|わた}しに {行|い}くね。 // Te la llevo el día antes de salir.
?{男|おとこ}の {人|ひと}は どこで {猫|ねこ}の {世話|せわ}を しますか。 // {女|おんな}の {人|ひと}の {家|いえ} // {自分|じぶん}の {家|いえ} // {旅行|りょこう}の {場所|ばしょ} // {動物|どうぶつ}{病院|びょういん} // En sitios nuevos el gato se asusta.
?{女|おんな}の {人|ひと}は {旅行|りょこう}の {前|まえ}の {日|ひ}に {何|なに}を しますか。 // かぎを {渡|わた}す // {猫|ねこ}を {連|つ}れて いく // えさを {買|か}う // {水|みず}を {替|か}える // {前|まえ}の {日|ひ}に {渡|わた}しに {行|い}く.
#E // {料理|りょうり}の コツ // El truco de la cocina
Hija: お{父|とう}さんの {卵|たまご}{焼|や}き、どうして こんなに おいしいの？ // Papá, ¿por qué te sale tan rica la tortilla?
Padre: {火|ひ}を {弱|よわ}く して、ゆっくり {焼|や}くんだよ。それから、{牛乳|ぎゅうにゅう}を {少|すこ}し {入|い}れる。 // La hago despacio, a fuego bajo. Y le echo un poco de leche.
Hija: {砂糖|さとう}じゃ なくて？ {甘|あま}いから、{砂糖|さとう}だと {思|おも}って いた。 // ¿No es azúcar? Como está dulce, creía que era eso.
Padre: {砂糖|さとう}を {入|い}れると、すぐ {焦|こ}げて しまうんだ。 // Con azúcar se quema enseguida.
Hija: じゃあ、{明日|あした}の お{弁当|べんとう}は {私|わたし}が {作|つく}って みる。 // Pues mañana hago yo la comida para llevar.
?お{父|とう}さんは {卵|たまご}{焼|や}きに {何|なに}を {入|い}れますか。 // {牛乳|ぎゅうにゅう} // {砂糖|さとう} // {塩|しお} // {水|みず} // {牛乳|ぎゅうにゅう}を {少|すこ}し {入|い}れる.
?{砂糖|さとう}を {入|い}れないのは どうしてですか。 // {焦|こ}げやすいから // {甘|あま}すぎるから // {高|たか}いから // {娘|むすめ}が {嫌|きら}いだから // すぐ {焦|こ}げて しまう.
#E // {遅|おく}れた {荷物|にもつ} // Un paquete que no llega
Clienta: {昨日|きのう} {届|とど}くはずだった {荷物|にもつ}が、まだ {来|こ}ないんですが。 // Ayer tenía que llegar un paquete y aún no ha venido.
Dependiente: {申|もう}し{訳|わけ}ございません。{番号|ばんごう}を {教|おし}えて いただけますか。……{大雪|おおゆき}で {道|みち}が {通|とお}れなく なって いて、{遅|おく}れて おります。 // Lo siento mucho. ¿Me dice el número?… Va con retraso porque la nieve ha cortado la carretera.
Clienta: いつごろに なりそうですか。{明日|あした} {使|つか}いたいんです。 // ¿Cuándo cree que llegará? Lo necesito para mañana.
Dependiente: {今晩|こんばん} {九時|くじ}までには {必|かなら}ず お{届|とど}けします。 // Se lo llevamos sin falta esta noche antes de las nueve.
Clienta: わかりました。では、{家|いえ}で {待|ま}って います。 // De acuerdo. Pues espero en casa.
?{荷物|にもつ}は どうして {遅|おく}れて いますか。 // {雪|ゆき}で {道|みち}が {通|とお}れないから // {番号|ばんごう}が {違|ちが}ったから // {家|いえ}に だれも いなかったから // {荷物|にもつ}が なくなったから // {大雪|おおゆき}で {道|みち}が {通|とお}れなく なって いて.
?{荷物|にもつ}は いつ {届|とど}きますか。 // {今日|きょう}の {夜|よる} // {明日|あした}の {朝|あさ} // {昨日|きのう} // {明日|あした}の {夜|よる} // {今晩|こんばん} {九時|くじ}までに.
#E // {図書館|としょかん}の カード // El carné de la biblioteca
Takumi: {本|ほん}を {借|か}りたいんですが、カードを なくして しまいました。 // Quiero llevarme un libro, pero he perdido el carné.
Librera: {新|あたら}しく {作|つく}れますよ。{名前|なまえ}と {住所|じゅうしょ}が わかる ものを お{持|も}ちですか。 // Se puede hacer otro. ¿Tiene algo donde consten su nombre y dirección?
Takumi: {学生証|がくせいしょう}なら ありますが、{住所|じゅうしょ}が {書|か}いて ありません。 // Tengo el carné de estudiante, pero no pone la dirección.
Librera: それですと、{保険証|ほけんしょう}などが {必要|ひつよう}なんです。 // Entonces haría falta la tarjeta del seguro o algo así.
Takumi: {家|いえ}に あります。{近|ちか}いので、{取|と}って きます。{何時|なんじ}まで {開|あ}いて いますか。 // La tengo en casa. Vivo cerca, voy a por ella. ¿Hasta qué hora abren?
Librera: {今日|きょう}は {七時|しちじ}までです。 // Hoy, hasta las siete.
?{男|おとこ}の {人|ひと}は この {後|あと} すぐ {何|なに}を しますか。 // {家|いえ}に {帰|かえ}る // {本|ほん}を {借|か}りる // カードを {探|さが}す // {学校|がっこう}へ {行|い}く // 取って きます: va a casa a por la tarjeta.
?{学生証|がくせいしょう}では どうして だめですか。 // {住所|じゅうしょ}が {書|か}いて ないから // {写真|しゃしん}が ないから // {古|ふる}いから // {名前|なまえ}が {違|ちが}うから // {住所|じゅうしょ}が {書|か}いて ありません.
#E // {子|こ}どもの {熱|ねつ} // La niña tiene fiebre
Profesora: もしもし、さくら{保育園|ほいくえん}です。ハナちゃんが {熱|ねつ}を {出|だ}しました。{三|さん}{十八|じゅうはち}{度|ど}です。 // Hola, llamo de la guardería Sakura. Hana tiene fiebre: treinta y ocho.
Jefe: えっ、{朝|あさ}は {元気|げんき}だったのに。すぐ {迎|むか}えに {行|い}きます。 // ¿Cómo? Si esta mañana estaba bien. Voy a buscarla ahora mismo.
Profesora: {今|いま}は {静|しず}かに {寝|ね}て います。お{昼|ひる}は あまり {食|た}べませんでした。 // Ahora duerme tranquila. Al mediodía comió poco.
Jefe: わかりました。ここから {三|さん}{十分|じゅっぷん}ぐらいです。{帰|かえ}りに {病院|びょういん}へ {連|つ}れて いきます。 // Entendido. Estoy a una media hora. A la vuelta la llevaré al médico.
?{保育園|ほいくえん}の {先生|せんせい}は どうして {電話|でんわ}を しましたか。 // {子|こ}どもが {熱|ねつ}を {出|だ}したから // {子|こ}どもが けがを したから // お{父|とう}さんが {遅|おく}れて いるから // {子|こ}どもが {泣|な}いて いるから // {熱|ねつ}を {出|だ}しました.
?{男|おとこ}の {人|ひと}は {保育園|ほいくえん}の {後|あと}で、どこへ {行|い}きますか。 // {病院|びょういん} // {会社|かいしゃ} // {家|いえ} // {薬屋|くすりや} // {帰|かえ}りに {病院|びょういん}へ {連|つ}れて いきます.
#E // {花屋|はなや}で // En la floristería
Oficinista: {母|はは}の {誕生日|たんじょうび}に {花|はな}を あげたいんですが、どれが いいでしょうか。 // Quiero regalarle flores a mi madre por su cumpleaños. ¿Cuáles me aconseja?
Dependienta: お{母様|かあさま}は、どんな {色|いろ}が お{好|す}きですか。 // ¿Qué colores le gustan?
Oficinista: {黄色|きいろ}が {好|す}きです。でも、{切|き}った {花|はな}は すぐ {枯|か}れるから {悲|かな}しいと {言|い}って いました。 // El amarillo. Pero dice que las flores cortadas le dan pena porque se marchitan enseguida.
Dependienta: では、こちらの {鉢|はち}の {花|はな}は いかがですか。{黄色|きいろ}で、{毎年|まいとし} {咲|さ}きますよ。 // Entonces, ¿qué le parece esta en maceta? Es amarilla y florece cada año.
Oficinista: それは {喜|よろこ}びそうです。それに します。 // Eso le va a gustar. Me la llevo.
?{男|おとこ}の {人|ひと}は {何|なに}を {買|か}いますか。 // {鉢|はち}の {黄色|きいろ}い {花|はな} // {切|き}った {黄色|きいろ}い {花|はな} // {鉢|はち}の {赤|あか}い {花|はな} // {切|き}った {白|しろ}い {花|はな} // En maceta y amarilla.
?お{母|かあ}さんは どうして {切|き}った {花|はな}が {好|す}きでは ありませんか。 // すぐに {枯|か}れるから // {高|たか}いから // {色|いろ}が {嫌|きら}いだから // {世話|せわ}が {大変|たいへん}だから // すぐ {枯|か}れるから {悲|かな}しい.
#E // {会議|かいぎ}の {準備|じゅんび} // Preparar la reunión
Jefe: {明日|あした}の {会議|かいぎ}の {準備|じゅんび}は できて いますか。 // ¿Está lista la reunión de mañana?
Compañera de oficina: はい、{部屋|へや}は {予約|よやく}して あります。{資料|しりょう}も もう コピーして おきました。 // Sí, la sala está reservada y los documentos ya están fotocopiados.
Jefe: {人数|にんずう}が {二人|ふたり} {増|ふ}えたんです。いすは {足|た}りますか。 // Se han apuntado dos personas más. ¿Llegan las sillas?
Compañera de oficina: いすは {十分|じゅうぶん} ありますが、{資料|しりょう}が {二部|にぶ} {足|た}りなく なりますね。すぐ します。 // Sillas hay de sobra, pero faltarán dos copias. Las hago ahora mismo.
Jefe: お{願|ねが}いします。{飲|の}み{物|もの}は {私|わたし}が {頼|たの}んで おきます。 // Por favor. De las bebidas me encargo yo.
?{女|おんな}の {人|ひと}は この {後|あと} すぐ {何|なに}を しますか。 // {資料|しりょう}を コピーする // {部屋|へや}を {予約|よやく}する // いすを {運|はこ}ぶ // {飲|の}み{物|もの}を {頼|たの}む // Faltan dos copias: すぐ します.
?{飲|の}み{物|もの}は だれが {頼|たの}みますか。 // {男|おとこ}の {人|ひと} // {女|おんな}の {人|ひと} // {新|あたら}しく {来|く}る {人|ひと} // {店|みせ}の {人|ひと} // {飲|の}み{物|もの}は {私|わたし}が {頼|たの}んで おきます.
#E // {道|みち}の {工事|こうじ} // Obras en la calle
Conductor: お{客|きゃく}さん、この {先|さき}は {工事|こうじ}を して いて、{車|くるま}が {進|すす}まないんですよ。 // Señora, más adelante hay obras y los coches no avanzan.
Clienta: {困|こま}りました。{二時|にじ}の {新幹線|しんかんせん}に {乗|の}らなければ ならないんです。 // Vaya. Tengo que coger el Shinkansen de las dos.
Conductor: {橋|はし}の ほうから {回|まわ}れば、{少|すこ}し {遠|とお}く なりますが、{十五分|じゅうごふん}で {着|つ}けます。 // Si damos la vuelta por el puente es más largo, pero llegamos en quince minutos.
Clienta: {今|いま} {一時|いちじ}{半|はん}ですよね。では、そちらから お{願|ねが}いします。 // Ahora es la una y media, ¿no? Pues vaya por ahí, por favor.
?{二人|ふたり}は どの {道|みち}で {行|い}きますか。 // {橋|はし}を {通|とお}る {道|みち} // {工事|こうじ}を して いる {道|みち} // {一番|いちばん} {近|ちか}い {道|みち} // {歩|ある}く {道|みち} // {橋|はし}の ほうから {回|まわ}れば….
?{駅|えき}には {何時|なんじ}ごろ {着|つ}きますか。 // {一時|いちじ}{四十五分|よんじゅうごふん} // {一時|いちじ}{半|はん} // {二時|にじ} // {二時|にじ}{十五分|じゅうごふん} // La una y media más quince minutos.
#E // {留学|りゅうがく}の {相談|そうだん} // Estudiar en el extranjero
Estudiante: {先生|せんせい}、{留学|りゅうがく}の ことで ご{相談|そうだん}が あるんですが。 // Profesor, quería consultarle algo sobre estudiar fuera.
Profesor: いいですよ。どこへ {行|い}きたいんですか。 // Claro. ¿Adónde quiere ir?
Estudiante: カナダです。{英語|えいご}を {勉強|べんきょう}しながら、{自然|しぜん}の ことも {学|まな}びたいんです。でも、{一年|いちねん} {行|い}くか {半年|はんとし}に するか、{迷|まよ}って います。 // A Canadá. Quiero estudiar inglés y también aprender sobre la naturaleza. Pero dudo entre un año o medio.
Profesor: {半年|はんとし}だと、{慣|な}れた ころに {帰|かえ}る ことに なりますよ。{私|わたし}の {学生|がくせい}も、みんな もっと いたかったと {言|い}います。 // Con medio año, vuelves justo cuando te has acostumbrado. Todos mis alumnos dicen que les habría gustado quedarse más.
Estudiante: そうですか。{両親|りょうしん}は、お{金|かね}の ことを {心配|しんぱい}して いるんです。 // Ya veo. A mis padres les preocupa el dinero.
Profesor: {大学|だいがく}から お{金|かね}が {出|で}る {制度|せいど}が ありますよ。{来月|らいげつ}の {十日|とおか}までに {申|もう}し{込|こ}めば {間|ま}に{合|あ}います。 // La universidad da becas. Si lo solicita antes del día diez del mes que viene, llega a tiempo.
Estudiante: {知|し}りませんでした。それが もらえれば、{一年|いちねん} {行|い}けそうです。 // No lo sabía. Si me la dan, creo que podré ir un año.
Profesor: まず、{国際|こくさい}センターで {紙|かみ}を もらって きて ください。{私|わたし}が {手紙|てがみ}を {書|か}いて あげますから。 // Primero, recoja el impreso en el Centro Internacional. Yo le escribiré la carta.
?{学生|がくせい}は {何|なに}を {迷|まよ}って いましたか。 // {留学|りゅうがく}の {長|なが}さ // {留学|りゅうがく}する {国|くに} // {勉強|べんきょう}する こと // {住|す}む {所|ところ} // {一年|いちねん} {行|い}くか {半年|はんとし}に するか.
?{先生|せんせい}は {半年|はんとし}の {留学|りゅうがく}を どう {思|おも}って いますか。 // {短|みじか}すぎる // ちょうど いい // お{金|かね}が かかる // {学生|がくせい}に {人気|にんき}が ある // {慣|な}れた ころに {帰|かえ}る ことに なる.
?{学生|がくせい}は {初|はじ}めに {何|なに}を しますか。 // {国際|こくさい}センターへ {行|い}く // {手紙|てがみ}を {書|か}く // {両親|りょうしん}に お{金|かね}を {借|か}りる // カナダの {大学|だいがく}に {電話|でんわ}する // まず、{国際|こくさい}センターで {紙|かみ}を もらって….
#E // {古|ふる}い {喫茶店|きっさてん} // La cafetería antigua
Reportera: {今日|きょう}は、{五十年|ごじゅうねん} {続|つづ}いて いる {喫茶店|きっさてん}に {来|き}て います。ご{主人|しゅじん}、お{店|みせ}は どうやって {始|はじ}まったんですか。 // Hoy estamos en una cafetería con cincuenta años de historia. ¿Cómo empezó?
Jubilado: {父|ちち}が {始|はじ}めた {店|みせ}です。{私|わたし}は {若|わか}い ころ、{店|みせ}を {継|つ}ぐ つもりは なくて、{東京|とうきょう}で {会社員|かいしゃいん}を して いました。 // La abrió mi padre. De joven no pensaba heredarla; trabajaba en una empresa en Tokio.
Reportera: それが、どうして {戻|もど}って こられたんですか。 // ¿Y por qué volvió?
Jubilado: {父|ちち}が {病気|びょうき}に なって、{一|いっ}か{月|げつ}だけ {手伝|てつだ}うつもりで {帰|かえ}ったんです。そうしたら、{毎日|まいにち} {来|き}て くれる お{客|きゃく}さんが「やめないで」と {言|い}って くれましてね。 // Mi padre enfermó y vine a ayudar solo un mes. Pero los clientes de todos los días me pidieron que no cerrara.
Reportera: メニューは、{昔|むかし}から {変|か}わって いないそうですね。 // Dicen que la carta no ha cambiado.
Jubilado: コーヒーと トーストは {同|おな}じです。でも、{若|わか}い {人|ひと}にも {来|き}て ほしいので、{去年|きょねん}から プリンを {始|はじ}めました。{今|いま}では、それが {一番|いちばん} {人気|にんき}です。 // El café y las tostadas son los mismos. Pero quiero que venga gente joven y el año pasado empecé con los flanes. Ahora es lo que más se vende.
Reportera: これからの {夢|ゆめ}は {何|なん}ですか。 // ¿Qué sueño le queda?
Jubilado: {孫|まご}が、この {店|みせ}を やりたいと {言|い}って いるんです。それまで {元気|げんき}に {続|つづ}けたいですね。 // Mi nieta dice que quiere llevar la cafetería. Me gustaría seguir con salud hasta entonces.
?ご{主人|しゅじん}は どうして {店|みせ}に {戻|もど}りましたか。 // {父|ちち}が {病気|びょうき}に なったから // {会社|かいしゃ}を やめさせられたから // {店|みせ}を {継|つ}ぎたかったから // {孫|まご}に {頼|たの}まれたから // {父|ちち}が {病気|びょうき}に なって… {帰|かえ}った.
?{今|いま}、{一番|いちばん} {人気|にんき}が あるのは {何|なん}ですか。 // プリン // コーヒー // トースト // ケーキ // {去年|きょねん}から プリンを {始|はじ}めました… {一番|いちばん} {人気|にんき}.
?ご{主人|しゅじん}は {店|みせ}を どう したいと {思|おも}って いますか。 // {孫|まご}が {継|つ}ぐまで {続|つづ}けたい // {来年|らいねん} やめたい // {東京|とうきょう}に {出|だ}したい // お{客|きゃく}さんに {売|う}りたい // それまで {元気|げんき}に {続|つづ}けたい.
#E // {引|ひ}っ{越|こ}しの {日|ひ} // El día de la mudanza
Yumi: {引|ひ}っ{越|こ}し、{来週|らいしゅう}の {土曜日|どようび}だよね。{何|なに}か {手伝|てつだ}おうか。 // La mudanza es el sábado que viene, ¿no? ¿Te ayudo en algo?
Ryō: ありがとう。でも、{大|おお}きい {家具|かぐ}は {会社|かいしゃ}の {人|ひと}が {運|はこ}んで くれるから {大丈夫|だいじょうぶ}。 // Gracias, pero los muebles grandes los lleva la empresa.
Yumi: じゃあ、{本|ほん}や {食器|しょっき}を {箱|はこ}に {入|い}れるのは？ // ¿Y meter los libros y la vajilla en cajas?
Ryō: {本|ほん}は もう {終|お}わったんだ。{食器|しょっき}が まだで、{割|わ}れそうで {怖|こわ}いんだよ。 // Los libros ya están. La vajilla no; me da miedo romper algo.
Yumi: {食器|しょっき}なら {任|まか}せて。{前|まえ}に {店|みせ}で {働|はたら}いて いたから、{包|つつ}み{方|かた}を {知|し}って いるよ。{金曜日|きんようび}の {夜|よる}に {行|い}くね。{新聞紙|しんぶんし}は ある？ // Déjame a mí la vajilla. Trabajé en una tienda y sé envolverla. Voy el viernes por la noche. ¿Tienes papel de periódico?
Ryō: {新聞|しんぶん}は {取|と}って いないんだ。{買|か}って おくよ。 // No recibo el periódico. Ya compraré.
Yumi: うちに たくさん あるから、{持|も}って いく。その {代|か}わり、{新|あたら}しい {部屋|へや}に {最初|さいしょ}に {呼|よ}んでね。 // Yo tengo mucho en casa, lo llevo. A cambio, invítame la primera a la casa nueva.
Ryō: もちろん。おいしい ものを {作|つく}って {待|ま}って いるよ。 // Claro. Te espero con algo rico.
?{女|おんな}の {人|ひと}は {何|なに}を {手伝|てつだ}いますか。 // {食器|しょっき}を {包|つつ}む // {本|ほん}を {箱|はこ}に {入|い}れる // {家具|かぐ}を {運|はこ}ぶ // {料理|りょうり}を {作|つく}る // {食器|しょっき}なら {任|まか}せて.
?{新聞紙|しんぶんし}は どう しますか。 // {女|おんな}の {人|ひと}が {持|も}って くる // {男|おとこ}の {人|ひと}が {買|か}う // {会社|かいしゃ}の {人|ひと}が {用意|ようい}する // {使|つか}わない // うちに たくさん あるから、{持|も}って いく.
?{女|おんな}の {人|ひと}は いつ {手伝|てつだ}いに {来|き}ますか。 // {金曜日|きんようび}の {夜|よる} // {土曜日|どようび}の {朝|あさ} // {日曜日|にちようび} // {木曜日|もくようび}の {夜|よる} // {金曜日|きんようび}の {夜|よる}に {行|い}くね.
#E // {水族館|すいぞくかん}の {案内|あんない} // En el acuario
Megafonía: {皆様|みなさま}、{本日|ほんじつ}は みなと{水族館|すいぞくかん}に お{越|こ}しいただき、ありがとうございます。{本日|ほんじつ}の {予定|よてい}を お{知|し}らせします。 // Bienvenidos al acuario Minato. Les informamos del programa de hoy.
Megafonía: イルカの ショーは、{十一時|じゅういちじ}と {二時|にじ}の {二回|にかい}です。いつもは {四時|よじ}にも ございますが、{本日|ほんじつ}は イルカの {体|からだ}の {検査|けんさ}の ため、お{休|やす}みです。 // El espectáculo de delfines es a las once y a las dos. El habitual de las cuatro no se hace hoy por la revisión médica de los animales.
Megafonía: ペンギンの {散歩|さんぽ}は、{一時|いちじ}に {入口|いりぐち}の {前|まえ}で {始|はじ}まります。{写真|しゃしん}を {撮|と}っても かまいませんが、{触|さわ}らないで ください。 // El paseo de los pingüinos empieza a la una, delante de la entrada. Se pueden hacer fotos, pero no tocarlos.
Hija: ペンギンも イルカも {見|み}たい。{今|いま}、{何時|なんじ}？ // Quiero ver los pingüinos y los delfines. ¿Qué hora es?
Padre: {十|じゅう}{二時|にじ}だよ。{先|さき}に お{昼|ひる}を {食|た}べて、ペンギンを {見|み}てから、イルカを {見|み}よう。 // Las doce. Comemos primero, vemos los pingüinos y luego los delfines.
Hija: じゃあ、イルカは {前|まえ}の ほうに {座|すわ}りたい。 // ¡Pues en los delfines quiero sentarme delante!
Padre: {前|まえ}の {席|せき}は {水|みず}が かかるよ。{濡|ぬ}れても いい {服|ふく}じゃ ないから、{真|ま}ん{中|なか}に しよう。 // Delante salpica. No llevamos ropa para mojarnos; mejor en medio.
?{今日|きょう}、{四時|よじ}の ショーが ないのは どうしてですか。 // イルカの {検査|けんさ}が あるから // お{客|きゃく}さんが {少|すく}ないから // {水|みず}が {冷|つめ}たいから // ペンギンの {散歩|さんぽ}が あるから // イルカの {体|からだ}の {検査|けんさ}の ため.
?{二人|ふたり}は {何時|なんじ}の イルカの ショーを {見|み}ますか。 // {二時|にじ} // {十一時|じゅういちじ} // {一時|いちじ} // {四時|よじ} // Son las doce: a la una, pingüinos; a las dos, delfines.
?どうして {真|ま}ん{中|なか}の {席|せき}に しますか。 // {前|まえ}だと {濡|ぬ}れるから // {前|まえ}は いっぱいだから // {真|ま}ん{中|なか}が {安|やす}いから // {後|うし}ろは {見|み}えないから // {前|まえ}の {席|せき}は {水|みず}が かかる.
@1
#E // パーティーの {準備|じゅんび} // Preparar la fiesta
Yumi: {土曜日|どようび}の パーティー、{何|なに}を {買|か}いましょうか。 // ¿Qué compramos para la fiesta del sábado?
Ken: {飲|の}み{物|もの}と {果物|くだもの}を {買|か}いましょう。{料理|りょうり}は アヤさんが {作|つく}ります。 // Bebidas y fruta. La comida la hace Aya.
Yumi: {何人|なんにん} {来|き}ますか。 // ¿Cuántos vienen?
Ken: {十人|じゅうにん}です。でも、マイさんは {仕事|しごと}が ありますから、{九時|くじ}に {来|き}ます。 // Diez. Pero Mai trabaja y llega a las nueve.
Yumi: ケーキは どう しますか。{私|わたし}が {作|つく}りましょうか。 // ¿Y la tarta? ¿La hago yo?
Ken: いいえ、ケーキは {駅|えき}の {前|まえ}の {店|みせ}で {買|か}います。もう {電話|でんわ}で {頼|たの}みました。 // No, la compramos en la tienda de delante de la estación. Ya la encargué por teléfono.
Yumi: そうですか。じゃあ、{私|わたし}は {音楽|おんがく}を {持|も}って いきます。 // Ah, muy bien. Entonces yo llevo la música.
Ken: ありがとう。{土曜日|どようび}の {五時|ごじ}に {家|いえ}へ {来|き}て ください。{一緒|いっしょ}に {部屋|へや}を {掃除|そうじ}しましょう。 // Gracias. Ven a mi casa el sábado a las cinco. Limpiamos juntos la habitación.
?ケーキは どう しますか。 // {店|みせ}で {買|か}います // ユミさんが {作|つく}ります // アヤさんが {作|つく}ります // マイさんが {持|も}って きます // {駅|えき}の {前|まえ}の {店|みせ}で {買|か}います.
?ユミさんは パーティーに {何|なに}を {持|も}って いきますか。 // {音楽|おんがく} // ケーキ // {果物|くだもの} // {料理|りょうり} // {私|わたし}は {音楽|おんがく}を {持|も}って いきます.
?{二人|ふたり}は {土曜日|どようび}の {五時|ごじ}に {何|なに}を しますか。 // {部屋|へや}の {掃除|そうじ}を します // {買|か}い{物|もの}を します // {料理|りょうり}を {作|つく}ります // {駅|えき}へ {行|い}きます // {一緒|いっしょ}に {部屋|へや}を {掃除|そうじ}しましょう.
#E // {自転車|じてんしゃ}か {電車|でんしゃ}か // ¿Bici o tren?
Profesora: リンさんは どうやって {学校|がっこう}へ {来|き}ますか。 // Lin, ¿cómo vienes a la escuela?
Estudiante: {前|まえ}は {電車|でんしゃ}で {来|き}ましたが、{今|いま}は {自転車|じてんしゃ}で {来|き}ます。{家|いえ}から {二十五分|にじゅうごふん}です。 // Antes venía en tren, pero ahora vengo en bici. Son veinticinco minutos desde casa.
Profesora: {電車|でんしゃ}は {何分|なんぷん}でしたか。 // ¿Y en tren cuánto era?
Estudiante: {十五分|じゅうごふん}です。{電車|でんしゃ}の ほうが {早|はや}いですが、{朝|あさ}は {人|ひと}が とても {多|おお}いです。だから、{自転車|じてんしゃ}が {好|す}きです。 // Quince. El tren es más rápido, pero por la mañana va llenísimo. Por eso prefiero la bici.
Profesora: {雨|あめ}の {日|ひ}は どう しますか。 // ¿Y cuando llueve?
Estudiante: {雨|あめ}の {日|ひ}は バスに {乗|の}ります。バスは {遅|おそ}いですから、{早|はや}く {起|お}きます。 // Cojo el autobús. Como es lento, me levanto antes.
Profesora: {大変|たいへん}ですね。{車|くるま}に {気|き}を つけて ください。 // ¡Qué esfuerzo! Ten cuidado con los coches.
Estudiante: はい、ありがとう ございます。{明日|あした}は {天気|てんき}が いいですから、{自転車|じてんしゃ}で {来|き}ます。 // Sí, gracias. Mañana hará buen tiempo, así que vendré en bici.
?リンさんは どうして {電車|でんしゃ}に {乗|の}りませんか。 // {人|ひと}が {多|おお}いですから // {遅|おそ}いですから // {高|たか}いですから // {駅|えき}が {遠|とお}いですから // {朝|あさ}は {人|ひと}が とても {多|おお}いです.
?{自転車|じてんしゃ}で {何分|なんぷん}ですか。 // {二十五分|にじゅうごふん} // {十五分|じゅうごふん} // {二十分|にじゅっぷん} // {五分|ごふん} // En tren, quince; en bici, veinticinco.
?{雨|あめ}の {日|ひ}は {何|なん}で {学校|がっこう}へ {来|き}ますか。 // バス // {自転車|じてんしゃ} // {電車|でんしゃ} // {車|くるま} // {雨|あめ}の {日|ひ}は バスに {乗|の}ります.
@2
#E // {町|まち}の {日本語|にほんご}{教室|きょうしつ} // La clase de japonés del barrio
Encargada: はじめまして。この {教室|きょうしつ}は、{町|まち}の {人|ひと}たちが ボランティアで {教|おし}えて いるんですよ。 // Encantada. En esta clase enseñan voluntarios del barrio.
Turista: そうなんですか。{授業|じゅぎょう}は {週|しゅう}に {何|なん}{回|かい} ありますか。 // ¿Ah, sí? ¿Cuántas veces por semana hay clase?
Encargada: {火曜日|かようび}の {夜|よる}と {土曜日|どようび}の {朝|あさ}です。どちらか {一回|いっかい}だけでも かまいません。 // Los martes por la noche y los sábados por la mañana. Puede venir solo a una.
Turista: {夜|よる}は {仕事|しごと}が あるので、{土曜日|どようび}に {来|き}たいと {思|おも}います。{実|じつ}は、{会話|かいわ}は {少|すこ}し できるんですが、{漢字|かんじ}が ほとんど {読|よ}めなくて……。 // Por la noche trabajo, así que querría venir los sábados. La verdad es que hablo un poco, pero casi no sé leer kanji…
Encargada: それなら、{漢字|かんじ}の クラスが ちょうど {来週|らいしゅう}から {始|はじ}まります。{本|ほん}は {貸|か}して あげますから、{買|か}わなくても いいですよ。 // Pues la clase de kanji empieza justo la semana que viene. Le prestamos el libro; no hace falta que lo compre.
Turista: {助|たす}かります。お{金|かね}は いくらですか。 // ¡Qué bien! ¿Cuánto cuesta?
Encargada: {一回|いっかい} {百円|ひゃくえん}です。お{茶|ちゃ}の お{金|かね}なんです。{授業|じゅぎょう}の {後|あと}で、みんなで お{茶|ちゃ}を {飲|の}みながら {話|はな}すんですよ。 // Cien yenes por clase. Es para el té: después charlamos todos tomando algo.
Turista: {楽|たの}しそうですね。{友|とも}だちを {連|つ}れて きても いいですか。 // Suena divertido. ¿Puedo traer a una amiga?
Encargada: もちろんです。ただ、いすを {用意|ようい}するので、{前|まえ}の {日|ひ}までに {電話|でんわ}を ください。 // Claro. Pero llámenos el día antes, para preparar la silla.
?{習|なら}いに {来|き}た {人|ひと}は どうして {土曜日|どようび}に {来|き}ますか。 // {夜|よる}は {働|はたら}いて いるから // {火曜日|かようび}は {教室|きょうしつ}が {休|やす}みだから // {友|とも}だちが {土曜日|どようび}に {来|く}るから // {朝|あさ}の ほうが {安|やす}いから // {夜|よる}は {仕事|しごと}が あるので.
?{一回|いっかい} {百円|ひゃくえん}は、{何|なに}の お{金|かね}ですか。 // お{茶|ちゃ} // {本|ほん} // いす // {先生|せんせい}の {給料|きゅうりょう} // お{茶|ちゃ}の お{金|かね}なんです.
?{友|とも}だちを {連|つ}れて きたい とき、どう しなければ なりませんか。 // {前|まえ}の {日|ひ}までに {電話|でんわ}する // {本|ほん}を {買|か}って おく // お{茶|ちゃ}を {持|も}って いく // {早|はや}く {来|き}て、いすを {並|なら}べる // {前|まえ}の {日|ひ}までに {電話|でんわ}を ください.
`;
loadTexts(N54_TEXT);
// avisos en los que buscar un dato (情報検索): tienen sitio propio en el simulacro
for (const id of ['L1_9', 'L1_17', 'L1_18', 'L2_11', 'L2_19', 'L2_20', 'L1_22', 'L1_23', 'L1_24', 'L2_28', 'L2_29', 'L2_30']) LECTURAS.find(t => t.id === id).sub = 'info';
// estructuras que el examen ya pide en N5 y N4
for (const [lvl, ids] of [[1, ['g_koto_aru', 'g_nagara']], [2, ['g_you_ni_naru', 'g_you_ni_suru', 'g_hodo']]]) for (const id of ids) GRAMMAR.find(g => g.id === id).lvl = lvl;
