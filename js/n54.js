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
`;
loadTexts(N54_TEXT);
// avisos en los que buscar un dato (情報検索): tienen sitio propio en el simulacro
for (const id of ['L1_9', 'L1_17', 'L1_18', 'L2_11', 'L2_19', 'L2_20']) LECTURAS.find(t => t.id === id).sub = 'info';
// estructuras que el examen ya pide en N5 y N4
for (const [lvl, ids] of [[1, ['g_koto_aru', 'g_nagara']], [2, ['g_you_ni_naru', 'g_you_ni_suru', 'g_hodo']]]) for (const id of ids) GRAMMAR.find(g => g.id === id).lvl = lvl;
