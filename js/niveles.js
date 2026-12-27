'use strict';
// ============================================================
//  MISIONES DE NIVEL (N5 a N1): escuchas y lecturas largas, y ejercicios de matices y respuesta rápida
//  Mismo formato que js/lecturas.js (se cargan juntos: aquí siguen los números de identificador).
// ============================================================
const NIVELES_TEXT = `
@1
#E // お{祭|まつ}りの {相談|そうだん} // Preparando la fiesta
Tendera: {土曜日|どようび}は お{祭|まつ}りですね。{何時|なんじ}に {始|はじ}まりますか。 // El sábado es la fiesta, ¿verdad? ¿A qué hora empieza?
Monje: お{祭|まつ}りは {五時|ごじ}からです。でも、{私|わたし}たちは {三時|さんじ}に お{寺|てら}の {前|まえ}で {会|あ}います。 // La fiesta es a partir de las cinco. Pero nosotros quedamos a las tres delante del templo.
Tendera: {三時|さんじ}ですね。{何|なに}を {持|も}って いきますか。 // A las tres, entendido. ¿Qué llevo?
Monje: お{茶|ちゃ}と お{菓子|かし}を お{願|ねが}いします。{飲|の}み{物|もの}は {三十本|さんじゅっぽん}、お{菓子|かし}は {五十個|ごじゅっこ}です。 // Té y dulces, por favor. Treinta bebidas y cincuenta dulces.
Tendera: たくさんですね。いすも {要|い}りますか。 // Cuántos. ¿Hacen falta también sillas?
Monje: いいえ、いすは お{寺|てら}に あります。あ、{雨|あめ}の {日|ひ}は お{寺|てら}の {中|なか}で しますから、{心配|しんぱい}しないで ください。 // No, sillas hay en el templo. Ah, y si llueve lo haremos dentro del templo, así que no se preocupe.
Tendera: よかった。じゃあ、{明日|あした} {友|とも}だちと {一緒|いっしょ}に {買|か}い{物|もの}に {行|い}きます。 // Menos mal. Entonces mañana iré de compras con una amiga.
Monje: ありがとう ございます。{子|こ}どもたちが {喜|よろこ}びますよ。 // Muchas gracias. Los niños se van a alegrar.
?{二人|ふたり}は {土曜日|どようび}の {何時|なんじ}に {会|あ}いますか。 // {三時|さんじ} // {五時|ごじ} // {四時|よじ} // {二時|にじ} // La fiesta empieza a las cinco, pero ellos quedan antes: «三時に お寺の 前で 会います».
?{店|みせ}の {人|ひと}は {何|なに}を {持|も}って いきますか。 // {飲|の}み{物|もの}と お{菓子|かし} // {飲|の}み{物|もの}と いす // お{菓子|かし}と いす // お{菓子|かし}だけ // Té y dulces. Las sillas ya están en el templo (いすは お寺に あります).
?{雨|あめ}の {日|ひ}は どう しますか。 // お{寺|てら}の {中|なか}で します // お{祭|まつ}りは ありません // {日曜日|にちようび}に します // {五時|ごじ}から {外|そと}で します // «雨の 日は お寺の 中で します»: no se suspende, se hace dentro.
#E // {市場|いちば}の {買|か}い{物|もの} // La compra en el mercado
Tendera: いらっしゃいませ。{今日|きょう}は {何|なに}を {買|か}いますか。 // ¡Bienvenida! ¿Qué va a comprar hoy?
Yumi: お{祭|まつ}りの お{菓子|かし}を {五十個|ごじゅっこ} ください。{安|やす}くて おいしい お{菓子|かし}は どれですか。 // Cincuenta dulces para la fiesta, por favor. ¿Cuáles son baratos y ricos?
Tendera: この {赤|あか}い お{菓子|かし}は {一|ひと}つ {百円|ひゃくえん}です。{白|しろ}い お{菓子|かし}は {八十円|はちじゅうえん}です。 // Estos rojos cuestan cien yenes cada uno. Los blancos, ochenta.
Yumi: {子|こ}どもは どちらが {好|す}きですか。 // ¿Cuáles les gustan más a los niños?
Tendera: {赤|あか}い ほうが {甘|あま}いですから、{子|こ}どもは {大好|だいす}きですよ。 // Los rojos son más dulces, así que a los niños les encantan.
Yumi: じゃあ、{赤|あか}いのを {五十個|ごじゅっこ} ください。お{茶|ちゃ}も ありますか。 // Entonces, cincuenta rojos. ¿Tiene también té?
Tendera: すみません、お{茶|ちゃ}は もう ありません。{駅|えき}の {前|まえ}の {大|おお}きい スーパーに ありますよ。 // Lo siento, ya no queda té. Lo hay en el supermercado grande de delante de la estación.
Yumi: わかりました。じゃあ、これから {行|い}きます。あの、{重|おも}いですから、お{菓子|かし}は {後|あと}で {取|と}りに {来|き}ても いいですか。 // Entendido. Pues voy ahora. Oiga, como pesa, ¿puedo venir después a por los dulces?
Tendera: ええ、いいですよ。{店|みせ}は {六時|ろくじ}までです。 // Sí, claro. La tienda está abierta hasta las seis.
?どの お{菓子|かし}を {買|か}いましたか。{全部|ぜんぶ}で いくらですか。 // {赤|あか}い お{菓子|かし}、{五千円|ごせんえん} // {赤|あか}い お{菓子|かし}、{四千円|よんせんえん} // {白|しろ}い お{菓子|かし}、{四千円|よんせんえん} // {白|しろ}い お{菓子|かし}、{五千円|ごせんえん} // Cincuenta rojos a cien yenes: 5000. Los blancos eran los de ochenta.
?この {後|あと}、ゆみさんは はじめに どこへ {行|い}きますか。 // スーパー // {学校|がっこう} // お{寺|てら} // {家|いえ} // Falta el té, que está en el supermercado: «これから 行きます».
?お{菓子|かし}は どうして {今|いま} {持|も}って いきませんか。 // {重|おも}いですから // {高|たか}いですから // {店|みせ}に ありませんから // {明日|あした} {使|つか}いますから // «重いですから、後で 取りに 来ても いいですか».
#E // {駅|えき}で {会|あ}いましょう // Quedamos en la estación
Ken: もしもし、ゆみさん。{今|いま} どこですか。{私|わたし}は {駅|えき}の {前|まえ}に います。 // ¿Yumi? ¿Dónde estás ahora? Yo estoy delante de la estación.
Yumi: え、{私|わたし}も {駅|えき}の {前|まえ}ですよ。ケンさんは {見|み}えません。 // ¿Eh? Yo también estoy delante de la estación. No te veo.
Ken: {私|わたし}の {前|まえ}に {銀行|ぎんこう}と {花屋|はなや}が あります。 // Delante de mí hay un banco y una floristería.
Yumi: {銀行|ぎんこう}？ ああ、そこは {西口|にしぐち}です。お{祭|まつ}りは {東口|ひがしぐち}の ほうですよ。 // ¿Un banco? Ah, eso es la salida oeste. La fiesta está por la salida este.
Ken: すみません。どう {行|い}きますか。 // Perdona. ¿Cómo se va?
Yumi: {駅|えき}の {中|なか}を まっすぐ {歩|ある}いて ください。{長|なが}い {階段|かいだん}を {下|お}りて、{右|みぎ}に {曲|ま}がると、{東口|ひがしぐち}です。 // Cruza la estación todo recto. Baja una escalera larga, gira a la derecha y es la salida este.
Ken: {階段|かいだん}を {下|お}りて、{右|みぎ}ですね。 // Bajo la escalera y a la derecha.
Yumi: はい。{私|わたし}は {大|おお}きい {時計|とけい}の {下|した}で {待|ま}って います。{青|あお}い {帽子|ぼうし}を かぶって います。 // Sí. Te espero debajo del reloj grande. Llevo un gorro azul.
Ken: わかりました。{五分|ごふん}ぐらいで {行|い}きます。 // Entendido. Llego en unos cinco minutos.
?ケンさんは はじめに どこに いましたか。 // {駅|えき}の {西口|にしぐち} // {駅|えき}の {東口|ひがしぐち} // {時計|とけい}の {下|した} // {花屋|はなや}の {中|なか} // Ve un banco y una floristería: Yumi le dice «そこは 西口です».
?{東口|ひがしぐち}へ どう {行|い}きますか。 // {階段|かいだん}を {下|お}りて、{右|みぎ}へ {行|い}きます // {階段|かいだん}を {下|お}りて、{左|ひだり}へ {行|い}きます // {階段|かいだん}を {上|あ}がって、{右|みぎ}へ {行|い}きます // {銀行|ぎんこう}の {前|まえ}を {右|みぎ}へ {行|い}きます // «長い 階段を 下りて、右に 曲がると、東口です».
?ゆみさんは どんな {人|ひと}ですか。 // {青|あお}い {帽子|ぼうし}の {人|ひと} // {青|あお}い シャツの {人|ひと} // {大|おお}きい {時計|とけい}を {持|も}って いる {人|ひと} // {花|はな}を {持|も}って いる {人|ひと} // «青い 帽子を かぶって います». El reloj grande es el de la estación.
#E // お{祭|まつ}りの {夜|よる} // La noche de la fiesta
Yumi: {人|ひと}が {多|おお}いですね！ {疲|つか}れましたか。 // ¡Cuánta gente! ¿Estás cansada?
Mai: ううん、{元気|げんき}！ {私|わたし}、{金魚|きんぎょ}が ほしい。 // ¡No, estoy bien! Quiero un pez de colores.
Madre de Mai: マイ、{金魚|きんぎょ}は だめよ。{家|いえ}に {猫|ねこ}が いるでしょう？ // Mai, un pez no. En casa tenemos gato, ¿recuerdas?
Mai: そうか。じゃあ、{赤|あか}い お{菓子|かし}を {食|た}べたい。 // Es verdad. Entonces quiero comer un dulce rojo.
Yumi: お{寺|てら}の {前|まえ}に ありますよ。{子|こ}どもは お{金|かね}が {要|い}りません。 // Los hay delante del templo. Los niños no pagan.
Madre de Mai: まあ、ありがとう ございます。ゆみさんは もう {何|なに}か {食|た}べましたか。 // Vaya, muchas gracias. Yumi, ¿ya has comido algo?
Yumi: いいえ、まだです。{朝|あさ}から {忙|いそが}しかったですから。 // No, todavía no. He estado ocupada desde la mañana.
Madre de Mai: じゃあ、{三人|さんにん}で {食|た}べましょう。{八時|はちじ}から {花火|はなび}も ありますよ。 // Pues comamos las tres juntas. A las ocho hay también fuegos artificiales.
Yumi: いいですね。{今|いま} {七時半|しちじはん}ですから、{先|さき}に ご{飯|はん}を {食|た}べて、それから {川|かわ}へ {行|い}きましょう。 // Qué bien. Como son las siete y media, primero cenamos y luego vamos al río.
?マイちゃんは どうして {金魚|きんぎょ}を {買|か}いませんか。 // {家|いえ}に {猫|ねこ}が いますから // お{金|かね}が ありませんから // {金魚|きんぎょ}が {嫌|きら}いですから // {店|みせ}が {休|やす}みですから // «家に 猫が いるでしょう？»: el gato se lo comería.
?ゆみさんは {今日|きょう} どうでしたか。 // {忙|いそが}しくて、{何|なに}も {食|た}べませんでした // {元気|げんき}で、たくさん {食|た}べました // {病気|びょうき}で、{寝|ね}て いました // {暇|ひま}で、{花火|はなび}を {見|み}ました // «まだです。朝から 忙しかったですから».
?{三人|さんにん}は これから {何|なに}を しますか。 // ご{飯|はん}を {食|た}べてから、{花火|はなび}を {見|み}ます // {花火|はなび}を {見|み}てから、ご{飯|はん}を {食|た}べます // {家|いえ}へ {帰|かえ}って、{猫|ねこ}と {遊|あそ}びます // {川|かわ}で {金魚|きんぎょ}を {見|み}ます // «先に ご飯を 食べて、それから 川へ 行きましょう». Los fuegos son a las ocho.
#L // {夏|なつ}{祭|まつ}りの お{知|し}らせ // Cartel de la fiesta de verano
{浅草|あさくさ}の {夏|なつ}{祭|まつ}り：{七月|しちがつ} {二十日|はつか}（{土|ど}）{午後|ごご} {五時|ごじ}から {九時|くじ}まで。{場所|ばしょ}は お{寺|てら}の {前|まえ}です。 // Fiesta de verano de Asakusa: sábado 20 de julio, de cinco de la tarde a nueve de la noche. Lugar: delante del templo.
{五時|ごじ}：{子|こ}どもの {歌|うた}　／　{六時|ろくじ}：{踊|おど}り　／　{七時|しちじ}：{音楽|おんがく}　／　{八時|はちじ}：{花火|はなび}（{川|かわ}の {近|ちか}く） // 17:00, canciones infantiles / 18:00, baile / 19:00, música / 20:00, fuegos artificiales (cerca del río)
{食|た}べ{物|もの}の {店|みせ}が {二十|にじゅう} あります。{飲|の}み{物|もの}は {百円|ひゃくえん}、{食|た}べ{物|もの}は {三百円|さんびゃくえん}からです。{小学生|しょうがくせい}までの {子|こ}どもは、お{菓子|かし}を {一|ひと}つ もらう ことが できます。 // Hay veinte puestos de comida. Las bebidas cuestan 100 yenes y la comida, desde 300. Los niños de primaria o menores reciben un dulce gratis.
{踊|おど}りは {誰|だれ}でも できます。{着物|きもの}を {着|き}たい {人|ひと}は、{四時半|よじはん}までに お{寺|てら}へ {来|き}て ください。{着物|きもの}は {五百円|ごひゃくえん}です。 // En el baile puede participar cualquiera. Quien quiera ponerse kimono, que venga al templo antes de las cuatro y media. El kimono cuesta 500 yenes.
{車|くるま}や {自転車|じてんしゃ}で {来|こ}ないで ください。{道|みち}が {狭|せま}いですから、{電車|でんしゃ}で お{願|ねが}いします。ごみは {家|いえ}に {持|も}って {帰|かえ}って ください。 // No vengan en coche ni en bicicleta. Las calles son estrechas, así que vengan en tren. Llévense la basura a casa.
{雨|あめ}の {日|ひ}は、{花火|はなび}だけ ありません。{踊|おど}りと {音楽|おんがく}は お{寺|てら}の {中|なか}で します。 // Si llueve, lo único que se suspende son los fuegos. El baile y la música serán dentro del templo.
?リサさんは {着物|きもの}を {着|き}て、{踊|おど}りたいです。どう しますか。 // {四時半|よじはん}までに お{寺|てら}へ {行|い}きます // {六時|ろくじ}に {川|かわ}へ {行|い}きます // {五時|ごじ}に お{菓子|かし}を もらいます // {七時|しちじ}に お{寺|てら}へ {行|い}きます // El kimono hay que pedirlo «四時半までに», aunque el baile sea a las seis.
?{雨|あめ}の {日|ひ}に {見|み}る ことが できないのは どれですか。 // {花火|はなび} // {踊|おど}り // {音楽|おんがく} // {全部|ぜんぶ} // «雨の 日は、花火だけ ありません».
?してはいけない ことは {何|なに}ですか。 // {車|くるま}で {行|い}く こと // {電車|でんしゃ}で {行|い}く こと // {着物|きもの}を {着|き}る こと // {食|た}べ{物|もの}を {買|か}う こと // «車や 自転車で 来ないで ください»: hay que ir en tren.
#L // ケンさんの メール // Un correo de Ken
ゆみさん、こんにちは。{先週|せんしゅう}は {一緒|いっしょ}に {映画|えいが}を {見|み}て、とても {楽|たの}しかったです。 // Hola, Yumi. La semana pasada lo pasé muy bien viendo la película contigo.
{土曜日|どようび}の お{祭|まつ}りに {友|とも}だちの リサさんも {行|い}きたいと {言|い}って います。リサさんは スペイン{人|じん}で、{先月|せんげつ} {日本|にほん}へ {来|き}ました。 // Mi amiga Lisa también quiere venir a la fiesta del sábado. Es española y llegó a Japón el mes pasado.
{日本語|にほんご}は まだ {少|すこ}ししか わかりませんが、とても {明|あか}るい {人|ひと}です。{日本|にほん}の {音楽|おんがく}が {好|す}きで、{毎日|まいにち} ギターを ひいて います。 // Todavía entiende poco japonés, pero es muy alegre. Le gusta la música japonesa y toca la guitarra todos los días.
リサさんは {魚|さかな}を {食|た}べません。お{祭|まつ}りの {店|みせ}に {肉|にく}や {野菜|やさい}の {料理|りょうり}は ありますか。{知|し}って いたら、{教|おし}えて ください。 // Lisa no come pescado. ¿Hay platos de carne o de verdura en los puestos? Si lo sabes, dímelo.
それから、{私|わたし}は {金曜日|きんようび}の {夜|よる}まで {大阪|おおさか}に いますから、お{菓子|かし}の {買|か}い{物|もの}を {手伝|てつだ}う ことが できません。すみません。 // Además, estaré en Osaka hasta el viernes por la noche, así que no puedo ayudarte con la compra de los dulces. Perdona.
{土曜日|どようび}は {三時|さんじ}に {駅|えき}に {着|つ}きます。リサさんは {四時|よじ}に {来|き}ます。また {電話|でんわ}します。ケン // El sábado llego a la estación a las tres. Lisa viene a las cuatro. Ya te llamaré. Ken
?リサさんは どんな {人|ひと}ですか。 // {明|あか}るくて、ギターを ひく {人|ひと} // {静|しず}かで、{本|ほん}を {読|よ}む {人|ひと} // {日本語|にほんご}が とても {上手|じょうず}な {人|ひと} // {大阪|おおさか}に {住|す}んで いる {人|ひと} // «とても 明るい 人です», y toca la guitarra a diario. Japonés aún sabe poco.
?ケンさんは ゆみさんに {何|なに}を {聞|き}きましたか。 // {肉|にく}や {野菜|やさい}の {料理|りょうり}が あるか // お{祭|まつ}りが {何時|なんじ}に {始|はじ}まるか // {魚|さかな}の {店|みせ}が どこに あるか // {映画|えいが}が おもしろかったか // Lo pregunta porque Lisa no come pescado.
?ケンさんは どうして {買|か}い{物|もの}を {手伝|てつだ}いませんか。 // {大阪|おおさか}に いますから // {映画|えいが}を {見|み}ますから // リサさんに {会|あ}いますから // お{金|かね}が ありませんから // «金曜日の 夜まで 大阪に いますから».
#L // マイの {日記|にっき} // El diario de Mai
{七月|しちがつ} {十八日|じゅうはちにち}（{木|もく}）{晴|は}れ。{今日|きょう}は {学校|がっこう}の {後|あと}で、お{母|かあ}さんと {上野|うえの}の {公園|こうえん}へ {行|い}きました。 // Jueves 18 de julio, soleado. Hoy, después del cole, he ido con mamá al parque de Ueno.
{公園|こうえん}で {小|ちい}さい {男|おとこ}の {子|こ}が {泣|な}いて いました。{名前|なまえ}は ハルくんで、{四歳|よんさい}です。お{父|とう}さんが いませんでした。 // En el parque había un niño pequeño llorando. Se llama Haru y tiene cuatro años. No encontraba a su padre.
{私|わたし}は ハルくんに お{菓子|かし}を あげました。お{母|かあ}さんは {交番|こうばん}へ {行|い}って、おまわりさんに {話|はな}しました。 // Yo le di un dulce a Haru. Mamá fue al puesto de policía y se lo contó al agente.
{私|わたし}は ハルくんと {一緒|いっしょ}に {歌|うた}を {歌|うた}って {待|ま}ちました。ハルくんは もう {泣|な}きませんでした。 // Yo esperé con Haru cantando canciones. Haru ya no lloró más.
{二十分|にじゅっぷん} {後|あと}で、お{父|とう}さんが {走|はし}って {来|き}ました。お{父|とう}さんは トイレに {行|い}って いたと {言|い}いました。 // Veinte minutos después llegó su padre corriendo. Dijo que había ido al baño.
ハルくんの {家|いえ}は {浅草|あさくさ}です。{土曜日|どようび}の お{祭|まつ}りに {来|く}ると {言|い}いました。また {会|あ}いたいです。 // La casa de Haru está en Asakusa. Dijo que vendría a la fiesta del sábado. Quiero volver a verlo.
?ハルくんは どうして {泣|な}いて いましたか。 // お{父|とう}さんが いなかったから // お{菓子|かし}が ほしかったから // {学校|がっこう}が {嫌|きら}いだから // {歌|うた}が {下手|へた}だから // «お父さんが いませんでした»: se había perdido.
?お{母|かあ}さんは {何|なに}を しましたか。 // おまわりさんに {話|はな}しました // お{父|とう}さんに {電話|でんわ}しました // ハルくんと {歌|うた}いました // お{菓子|かし}を {買|か}いました // Fue al 交番. Quien cantó y dio el dulce fue Mai.
?マイちゃんは {土曜日|どようび}に {何|なに}を したいですか。 // お{祭|まつ}りで ハルくんに {会|あ}いたいです // ハルくんの {家|いえ}へ {行|い}きたいです // {上野|うえの}の {公園|こうえん}で {遊|あそ}びたいです // お{父|とう}さんと {歩|ある}きたいです // Haru irá a la fiesta y Mai escribe «また 会いたいです».
#L // {私|わたし}の {町|まち}の お{祭|まつ}り // La fiesta de mi barrio
{私|わたし}は {七十八歳|ななじゅうはっさい}です。{生|う}まれた ときから、ずっと {浅草|あさくさ}に {住|す}んで います。 // Tengo setenta y ocho años. Vivo en Asakusa desde que nací.
{子|こ}どもの とき、お{祭|まつ}りの {日|ひ}が {一番|いちばん} {好|す}きでした。{父|ちち}は {大|おお}きい {太鼓|たいこ}を たたいて、{母|はは}は おいしい ご{飯|はん}を {作|つく}りました。 // De niño, mi día favorito era el de la fiesta. Mi padre tocaba un tambor enorme y mi madre preparaba comida riquísima.
でも、{十年前|じゅうねんまえ}、お{祭|まつ}りは とても {小|ちい}さく なりました。{若|わか}い {人|ひと}が {町|まち}に {少|すく}なく なりましたから。{私|わたし}は {寂|さび}しかったです。 // Pero hace diez años la fiesta se volvió muy pequeña, porque en el barrio quedaban pocos jóvenes. Me daba pena.
{今年|ことし}は {違|ちが}います。{外国|がいこく}から {来|き}た {人|ひと}や、{近|ちか}くの {学生|がくせい}が {手伝|てつだ}いました。みんなで {店|みせ}を {作|つく}って、{道|みち}を {掃除|そうじ}しました。 // Este año es diferente. Han ayudado personas venidas del extranjero y estudiantes de la zona. Entre todos montaron los puestos y limpiaron las calles.
{夜|よる}、{私|わたし}は {父|ちち}の {古|ふる}い {太鼓|たいこ}を たたきました。{若|わか}い {人|ひと}たちは {私|わたし}の {隣|となり}で {踊|おど}りました。 // Por la noche toqué el viejo tambor de mi padre. Los jóvenes bailaron a mi lado.
{来年|らいねん}は、この {太鼓|たいこ}を {学生|がくせい}に {教|おし}えます。お{祭|まつ}りは {古|ふる}い {物|もの}ですが、{毎年|まいとし} {新|あたら}しく なります。 // El año que viene enseñaré a los estudiantes a tocar este tambor. La fiesta es algo antiguo, pero cada año se renueva.
?{十年前|じゅうねんまえ}、お{祭|まつ}りは どうして {小|ちい}さく なりましたか。 // {若|わか}い {人|ひと}が {少|すく}なく なったから // {雨|あめ}が {多|おお}かったから // {太鼓|たいこ}が なかったから // お{金|かね}が {高|たか}かったから // «若い 人が 町に 少なく なりましたから».
?{今年|ことし}の お{祭|まつ}りは どうでしたか。 // いろいろな {人|ひと}が {手伝|てつだ}いました // {外国|がいこく}で ありました // {古|ふる}い {人|ひと}だけで しました // {太鼓|たいこ}は ありませんでした // Ayudaron extranjeros y estudiantes: «みんなで 店を 作って».
?この {人|ひと}は {来年|らいねん} {何|なに}を しますか。 // {学生|がくせい}に {太鼓|たいこ}を {教|おし}えます // {新|あたら}しい {太鼓|たいこ}を {買|か}います // {父|ちち}と {太鼓|たいこ}を たたきます // {外国|がいこく}へ {行|い}きます // «来年は、この 太鼓を 学生に 教えます».
@2
#E // アルバイトの {面接|めんせつ} // La entrevista de trabajo
Camarera: では、{面接|めんせつ}を {始|はじ}めます。どうして この {店|みせ}で {働|はたら}きたいと {思|おも}ったんですか。 // Bien, empecemos la entrevista. ¿Por qué quiere trabajar en este local?
Ken: {前|まえ}から よく {来|き}て いて、{店|みせ}の {人|ひと}が いつも {親切|しんせつ}だったからです。それに、{日本語|にほんご}で お{客|きゃく}さんと {話|はな}す {練習|れんしゅう}も できると {思|おも}いました。 // Porque vengo a menudo desde hace tiempo y el personal siempre ha sido amable. Además, pensé que podría practicar japonés hablando con los clientes.
Camarera: そうですか。{今|いま}まで {働|はたら}いた ことは ありますか。 // Ya veo. ¿Ha trabajado alguna vez?
Ken: {国|くに}では {本屋|ほんや}で {二年|にねん} {働|はたら}いて いました。{喫茶店|きっさてん}は {初|はじ}めてです。 // En mi país trabajé dos años en una librería. En una cafetería es la primera vez.
Camarera: {大丈夫|だいじょうぶ}ですよ。{最初|さいしょ}の {一週間|いっしゅうかん}は {先輩|せんぱい}が {教|おし}えますから。{週|しゅう}に {何日|なんにち} {来|こ}られますか。 // No pasa nada. La primera semana le enseñará un compañero. ¿Cuántos días a la semana puede venir?
Ken: {火曜日|かようび}と {木曜日|もくようび}は {夕方|ゆうがた}まで {授業|じゅぎょう}が あるので、{月曜日|げつようび}、{水曜日|すいようび}、それから {土曜日|どようび}なら {来|こ}られます。 // Los martes y jueves tengo clase hasta la tarde, así que podría venir los lunes, los miércoles y los sábados.
Camarera: {土曜日|どようび}が {一番|いちばん} {忙|いそが}しいので、{助|たす}かります。{朝|あさ} {九時|くじ}からでも いいですか。 // El sábado es cuando más trabajo hay, así que nos viene muy bien. ¿Puede ser desde las nueve de la mañana?
Ken: はい、{大丈夫|だいじょうぶ}です。いつから {始|はじ}めれば いいですか。 // Sí, sin problema. ¿Cuándo empezaría?
Camarera: {来週|らいしゅう}の {月曜日|げつようび}から お{願|ねが}いします。{黒|くろ}い {靴|くつ}だけ {用意|ようい}して おいて ください。シャツは {店|みせ}の ものを {貸|か}します。 // El lunes que viene. Traiga solo unos zapatos negros. La camisa se la prestamos nosotros.
?この {店|みせ}で {働|はたら}きたい {理由|りゆう}は {何|なに}ですか。 // {店|みせ}の {人|ひと}が {親切|しんせつ}で、{日本語|にほんご}の {練習|れんしゅう}も できるから // {家|いえ}から {近|ちか}くて、お{金|かね}が いいから // {前|まえ}に {喫茶店|きっさてん}で {働|はたら}いて いたから // {本|ほん}が たくさん あるから // Da dos razones: el trato y practicar japonés. En cafetería no ha trabajado nunca.
?ケンさんは いつ {働|はたら}きますか。 // {月|げつ}・{水|すい}・{土|ど} // {火|か}・{木|もく}・{土|ど} // {月|げつ}・{水|すい}・{金|きん} // {火|か}・{木|もく} // Martes y jueves tiene clase. Puede lunes, miércoles y sábado.
?ケンさんは {何|なに}を {用意|ようい}しなければ なりませんか。 // {黒|くろ}い {靴|くつ} // {黒|くろ}い シャツ // {店|みせ}の シャツと {靴|くつ} // {何|なに}も {要|い}らない // «黒い 靴だけ 用意して おいて ください». La camisa se la prestan.
#E // {注文|ちゅうもん}の {間違|まちが}い // Un pedido equivocado
Clienta: あの、すみません。{私|わたし}が {頼|たの}んだのは {温|あたた}かい {紅茶|こうちゃ}なんですが、これは コーヒーですよね。 // Perdone. Yo había pedido un té caliente, pero esto es café, ¿no?
Ken: あっ、{申|もう}し{訳|わけ} ございません。すぐに {紅茶|こうちゃ}を お{持|も}ちします。 // Ah, le pido disculpas. Enseguida le traigo el té.
Clienta: それと、ケーキも まだなんです。{三十分|さんじゅっぷん}も {待|ま}って いるんですけど。 // Y la tarta tampoco ha llegado. Llevo media hora esperando.
Ken: {大変|たいへん} {失礼|しつれい}いたしました。{今|いま} {確認|かくにん}して まいります。{少々|しょうしょう} お{待|ま}ちください。 // Lo siento muchísimo. Voy a comprobarlo ahora mismo. Un momento, por favor.
Camarera: ケンさん、どう したの？ // Ken, ¿qué ocurre?
Ken: {三番|さんばん}テーブルと {五番|ごばん}テーブルの {注文|ちゅうもん}を {間違|まちが}えて しまいました。ケーキも {忘|わす}れて いたみたいです。 // He confundido los pedidos de la mesa tres y la cinco. Y parece que también se me había olvidado la tarta.
Camarera: わかった。{紅茶|こうちゃ}は {私|わたし}が {作|つく}るから、ケンさんは ケーキを {先|さき}に {持|も}って いって。{待|ま}たせて しまったから、お{金|かね}は {飲|の}み{物|もの}の {分|ぶん}だけ もらいましょう。 // Vale. El té lo preparo yo; tú lleva primero la tarta. Como la hemos hecho esperar, le cobraremos solo la bebida.
Ken: はい。ありがとう ございます。{次|つぎ}からは {注文|ちゅうもん}を もう {一度|いちど} {言|い}って、お{客|きゃく}さんに {確|たし}かめるように します。 // Sí, gracias. A partir de ahora repetiré el pedido para confirmarlo con el cliente.
Camarera: そうね。{失敗|しっぱい}は {誰|だれ}でも するから、あまり {気|き}に しないで。 // Eso es. Todo el mundo se equivoca, así que no te preocupes demasiado.
?お{客|きゃく}さんは どうして {困|こま}って いますか。 // {飲|の}み{物|もの}が {違|ちが}って、ケーキも {来|こ}ないから // {紅茶|こうちゃ}が {冷|つめ}たかったから // ケーキが おいしくなかったから // {値段|ねだん}が {高|たか}かったから // Pidió té y le trajeron café; y la tarta lleva media hora sin llegar.
?ケンさんは この {後|あと} {最初|さいしょ}に {何|なに}を しますか。 // ケーキを {運|はこ}ぶ // {紅茶|こうちゃ}を {作|つく}る // お{金|かね}を {返|かえ}す // {五番|ごばん}テーブルに {謝|あやま}る // «ケーキを 先に 持って いって». El té lo hace la encargada.
?お{客|きゃく}さんは {何|なに}の お{金|かね}を {払|はら}いますか。 // {紅茶|こうちゃ}だけ // ケーキだけ // {紅茶|こうちゃ}と ケーキ // {何|なに}も {払|はら}わない // «お金は 飲み物の 分だけ»: la tarta no se la cobran.
?ケンさんは これから どう すると {言|い}って いますか。 // {注文|ちゅうもん}を もう {一度|いちど} {言|い}って {確|たし}かめる // {注文|ちゅうもん}を {全部|ぜんぶ} {書|か}く // {先輩|せんぱい}に {注文|ちゅうもん}を {聞|き}いて もらう // もっと {早|はや}く {歩|ある}く // «注文を もう 一度 言って、お客さんに 確かめるように します».
#E // {日帰|ひがえ}り{旅行|りょこう}の {相談|そうだん} // Planeando una excursión
Camarera: {今度|こんど}の {休|やす}みに {店|みせ}の みんなで どこかへ {行|い}かない？ // ¿Y si en las próximas fiestas vamos a algún sitio todos los del café?
Aya: いいね。{海|うみ}は どう？ {鎌倉|かまくら}なら {電車|でんしゃ}で {一時間|いちじかん}ぐらいだよ。 // Qué bien. ¿Y al mar? A Kamakura se tarda como una hora en tren.
Ken: {鎌倉|かまくら}は {先月|せんげつ} {行|い}った ばかりなんです。{山|やま}の ほうは どうですか。{日光|にっこう}とか。 // Es que acabo de ir a Kamakura el mes pasado. ¿Y a la montaña? A Nikkō, por ejemplo.
Camarera: {日光|にっこう}は きれいだけど、{二時間|にじかん}ぐらい かかるよね。{朝|あさ} {早|はや}く {出|で}ないと。 // Nikkō es precioso, pero se tarda unas dos horas, ¿no? Habría que salir temprano.
Aya: {私|わたし}は {早|はや}くても {大丈夫|だいじょうぶ}。{秋|あき}だから、もみじも {見|み}られるし。でも、{天気|てんき}{予報|よほう}では {日曜日|にちようび}は {雨|あめ}だそうだよ。 // A mí no me importa madrugar. Además, como es otoño, se podrán ver los arces rojos. Pero dicen que el domingo va a llover.
Ken: じゃあ、{土曜日|どようび}に しませんか。{店|みせ}は {休|やす}めますか。 // Entonces, ¿lo hacemos el sábado? ¿Podemos librar en el café?
Camarera: {土曜日|どようび}は {店|みせ}が {忙|いそが}しいから {無理|むり}だと {思|おも}う。{月曜日|げつようび}は？ {祝日|しゅくじつ}だけど、{店|みせ}は {休|やす}みだよ。 // El sábado hay mucho trabajo, no creo que se pueda. ¿Y el lunes? Es festivo, pero el café cierra.
Aya: {月曜日|げつようび}なら {晴|は}れるみたい。{決|き}まりだね。{切符|きっぷ}は {私|わたし}が {予約|よやく}して おくよ。 // El lunes parece que hará sol. Decidido. Los billetes los reservo yo.
Ken: ありがとう ございます。じゃあ、{私|わたし}は お{昼|ひる}を {食|た}べる ところを {調|しら}べて おきます。 // Gracias. Entonces yo buscaré un sitio para comer.
?{三人|さんにん}は いつ、どこへ {行|い}きますか。 // {月曜日|げつようび}に {日光|にっこう} // {日曜日|にちようび}に {日光|にっこう} // {土曜日|どようび}に {鎌倉|かまくら} // {月曜日|げつようび}に {鎌倉|かまくら} // El domingo llueve y el sábado hay trabajo. Kamakura se descarta porque Ken acaba de ir.
?{土曜日|どようび}に {行|い}かないのは なぜですか。 // {店|みせ}が {忙|いそが}しいから // {雨|あめ}が {降|ふ}るから // ケンさんに {授業|じゅぎょう}が あるから // {電車|でんしゃ}が {混|こ}むから // «土曜日は 店が 忙しいから 無理だと 思う». La lluvia es el domingo.
?ケンさんは {旅行|りょこう}の {前|まえ}に {何|なに}を しますか。 // {食事|しょくじ}の {場所|ばしょ}を {調|しら}べる // {切符|きっぷ}を {予約|よやく}する // {天気|てんき}を {調|しら}べる // {店|みせ}に {休|やす}みを お{願|ねが}いする // «お昼を 食べる ところを 調べて おきます». Los billetes los reserva Aya.
#E // {送別会|そうべつかい}の スピーチ // El discurso de despedida
Camarera: {今日|きょう}は アヤさんの {最後|さいご}の {日|ひ}です。アヤさん、{一言|ひとこと} お{願|ねが}いします。 // Hoy es el último día de Aya. Aya, unas palabras, por favor.
Aya: はい。{今日|きょう}は {私|わたし}の ために {集|あつ}まって くれて、ありがとう ございます。{泣|な}かないように {練習|れんしゅう}して きました。 // Sí. Gracias por reuniros hoy por mí. He practicado para no llorar.
Aya: {三年前|さんねんまえ}、この {店|みせ}に {入|はい}った ときは、コーヒーの {名前|なまえ}も {知|し}りませんでした。お{皿|さら}を {何枚|なんまい}も {割|わ}って、{毎日|まいにち} やめたいと {思|おも}って いました。 // Hace tres años, cuando entré en este café, no sabía ni los nombres de los cafés. Rompí un montón de platos y cada día pensaba en dejarlo.
Aya: でも、ある {日|ひ}、いつも {一人|ひとり}で {来|く}る おじいさんが 「あなたの {声|こえ}を {聞|き}くと {元気|げんき}に なる」と {言|い}って くれました。それから、{仕事|しごと}が {好|す}きに なりました。 // Pero un día, un anciano que siempre venía solo me dijo: «Cuando oigo tu voz, me animo». Desde entonces me gusta este trabajo.
Aya: {来月|らいげつ}から {福岡|ふくおか}で {小|ちい}さい {店|みせ}を {始|はじ}めます。{父|ちち}が {使|つか}って いた {古|ふる}い {家|いえ}を {自分|じぶん}で {直|なお}しました。 // El mes que viene abro un pequeño local en Fukuoka. He arreglado yo misma una casa vieja que usaba mi padre.
Aya: {不安|ふあん}も ありますが、ここで {覚|おぼ}えた ことを {忘|わす}れなければ、きっと {大丈夫|だいじょうぶ}だと {思|おも}います。 // También tengo miedo, pero si no olvido lo que aprendí aquí, seguro que irá bien.
Aya: {福岡|ふくおか}に {来|く}る ことが あったら、ぜひ {寄|よ}って ください。{最初|さいしょ}の コーヒーは {私|わたし}が ごちそうします。{本当|ほんとう}に お{世話|せわ}に なりました。 // Si alguna vez venís a Fukuoka, pasad a verme. Al primer café invito yo. Gracias de corazón por todo.
?アヤさんは {最初|さいしょ}、{仕事|しごと}を どう {思|おも}って いましたか。 // やめたいと {思|おも}って いた // {楽|たの}しいと {思|おも}って いた // {簡単|かんたん}だと {思|おも}って いた // ずっと {続|つづ}けたいと {思|おも}って いた // «毎日 やめたいと 思って いました»: rompía platos y no conocía los cafés.
?{仕事|しごと}が {好|す}きに なったのは なぜですか。 // お{客|きゃく}さんの {言葉|ことば}が うれしかったから // お{皿|さら}を {割|わ}らなく なったから // コーヒーの {名前|なまえ}を {覚|おぼ}えたから // {父|ちち}に ほめられたから // El anciano le dijo «あなたの 声を 聞くと 元気に なる».
?アヤさんは {来月|らいげつ}から {何|なに}を しますか。 // {福岡|ふくおか}で {自分|じぶん}の {店|みせ}を {開|ひら}く // {福岡|ふくおか}で お{父|とう}さんの {店|みせ}を {手伝|てつだ}う // {古|ふる}い {家|いえ}を {売|う}る // {別|べつ}の {喫茶店|きっさてん}で {働|はたら}く // «福岡で 小さい 店を 始めます». La casa era de su padre, pero el local es suyo.
#L // {新|あたら}しく {働|はたら}く {人|ひと}へ // Normas para el nuevo personal
{来週|らいしゅう}から {一緒|いっしょ}に {働|はたら}く {皆|みな}さんへ。{仕事|しごと}を {始|はじ}める {前|まえ}に、{次|つぎ}の ことを {読|よ}んで おいて ください。 // A quienes empezáis a trabajar con nosotros la semana que viene: antes de empezar, leed lo siguiente.
【{時間|じかん}】{仕事|しごと}が {始|はじ}まる {十分前|じゅっぷんまえ}までに {来|き}て、{着替|きが}えを {済|す}ませて ください。{遅|おく}れそうな ときは、メールでは なく、{必|かなら}ず {店|みせ}に {電話|でんわ}を して ください。 // [Horario] Venid al menos diez minutos antes de empezar y estad ya cambiados. Si vais a llegar tarde, llamad por teléfono al café; no vale un mensaje.
【{休|やす}み】{休|やす}みたい {日|ひ}が ある {人|ひと}は、{二週間前|にしゅうかんまえ}までに {店長|てんちょう}に {伝|つた}えて ください。{急|きゅう}に {熱|ねつ}が {出|で}た ときは、{無理|むり}を しないで、わかった ときに すぐ {連絡|れんらく}して ください。 // [Días libres] Quien quiera librar un día, que se lo diga al encargado con dos semanas de antelación. Si os sube la fiebre de repente, no os forcéis y avisad en cuanto lo sepáis.
【{食事|しょくじ}】{六時間|ろくじかん} {以上|いじょう} {働|はたら}く {日|ひ}は、{四十五分|よんじゅうごふん} {休|やす}む ことが できます。{店|みせ}の {食|た}べ{物|もの}は {半分|はんぶん}の {値段|ねだん}で {買|か}えますが、お{客|きゃく}さんから {見|み}える {場所|ばしょ}で {食|た}べては いけません。 // [Comidas] Los días que trabajéis seis horas o más tenéis cuarenta y cinco minutos de descanso. Podéis comprar la comida del local a mitad de precio, pero no se puede comer donde os vean los clientes.
【お{客|きゃく}さんの {忘|わす}れ{物|もの}】{忘|わす}れ{物|もの}を {見|み}つけたら、{日|ひ}と {時間|じかん}、{席|せき}の {番号|ばんごう}を {紙|かみ}に {書|か}いて、{一緒|いっしょ}に {箱|はこ}に {入|い}れて ください。{財布|さいふ}や {携帯|けいたい}{電話|でんわ}の {場合|ばあい}は、{箱|はこ}に {入|い}れないで、{店長|てんちょう}に {直接|ちょくせつ} {渡|わた}して ください。 // [Objetos olvidados] Si encontráis algo, anotad en un papel el día, la hora y el número de asiento, y metedlo todo en la caja. Si es una cartera o un móvil, no lo metáis en la caja: entregádselo directamente al encargado.
わからない ことが あれば、{一人|ひとり}で {考|かんが}えないで、{誰|だれ}にでも {聞|き}いて ください。{最初|さいしょ}は {誰|だれ}でも {何|なに}も {知|し}らないのが {当|あ}たり{前|まえ}です。 // Si no entendéis algo, no le deis vueltas solos: preguntad a cualquiera. Al principio es normal no saber nada.
?{電車|でんしゃ}が {止|と}まって、{遅|おく}れそうです。どう しますか。 // {店|みせ}に {電話|でんわ}を する // {店長|てんちょう}に メールを {送|おく}る // {先輩|せんぱい}に メールを {送|おく}る // {何|なに}も しないで {急|いそ}ぐ // «メールでは なく、必ず 店に 電話を して ください».
?テーブルの {下|した}に {財布|さいふ}が ありました。どう しますか。 // {店長|てんちょう}に {渡|わた}す // {紙|かみ}を {書|か}いて {箱|はこ}に {入|い}れる // {席|せき}に {置|お}いて おく // お{客|きゃく}さんに {電話|でんわ}する // Las carteras y los móviles son la excepción: se entregan en mano al encargado.
?{来月|らいげつ}の {二十日|はつか}に {休|やす}みたい {人|ひと}は、いつまでに {言|い}わなければ なりませんか。 // {来月|らいげつ}の {六日|むいか} // {来月|らいげつ}の {十三日|じゅうさんにち} // {来月|らいげつ}の {十九日|じゅうくにち} // {来月|らいげつ}の {二十日|はつか} // Dos semanas antes del 20 es el 6 («二週間前までに»).
?{書|か}いて ある ことと {合|あ}って いるのは どれですか。 // {店|みせ}の {食|た}べ{物|もの}を {安|やす}く {買|か}える // お{客|きゃく}さんの {隣|となり}で {食|た}べても いい // {五時間|ごじかん} {働|はたら}く {日|ひ}も {四十五分|よんじゅうごふん} {休|やす}める // {時間|じかん}ちょうどに {来|く}れば いい // Se puede comprar «半分の 値段で». El descanso es a partir de seis horas.
#L // {雨|あめ}の {日|ひ}の {傘|かさ} // El paraguas de un día de lluvia
{先月|せんげつ}の ことです。{仕事|しごと}が {終|お}わって {会社|かいしゃ}を {出|で}ると、{急|きゅう}に {強|つよ}い {雨|あめ}が {降|ふ}り{出|だ}しました。{傘|かさ}を {持|も}って いなかった {私|わたし}は、{近|ちか}くの {喫茶店|きっさてん}に {入|はい}りました。 // Fue el mes pasado. Al salir de la oficina después del trabajo, empezó de repente a llover con fuerza. Como no llevaba paraguas, entré en una cafetería cercana.
{温|あたた}かい コーヒーを {飲|の}みながら {一時間|いちじかん} {待|ま}ちましたが、{雨|あめ}は {弱|よわ}く なりませんでした。その {日|ひ}は {娘|むすめ}の {誕生日|たんじょうび}で、{七時|しちじ}までに ケーキを {取|と}りに {行|い}かなければ なりませんでした。 // Esperé una hora tomando un café caliente, pero la lluvia no amainaba. Aquel día era el cumpleaños de mi hija y tenía que recoger la tarta antes de las siete.
{困|こま}って {外|そと}を {見|み}て いると、{若|わか}い {店員|てんいん}さんが {来|き}て、「これ、{使|つか}って ください」と {自分|じぶん}の {傘|かさ}を {出|だ}しました。{日本語|にほんご}は まだ {上手|じょうず}では ありませんでしたが、{心|こころ}の こもった {声|こえ}でした。 // Mientras miraba apurado hacia fuera, vino un camarero joven y me ofreció su propio paraguas: «Use este, por favor». Su japonés aún no era muy bueno, pero su voz salía del corazón.
「でも、あなたは どう するんですか」と {聞|き}くと、「{私|わたし}は {十時|じゅうじ}まで {仕事|しごと}です。{雨|あめ}は もう {止|や}んで いますよ」と {笑|わら}いました。 // «¿Y usted qué hará?», le pregunté. «Yo trabajo hasta las diez. Para entonces ya habrá parado de llover», dijo riendo.
おかげで、{娘|むすめ}は ケーキを {見|み}て {大喜|おおよろこ}びでした。でも、{夜|よる} {十時|じゅうじ}に {窓|まど}を {開|あ}けると、{雨|あめ}は まだ {降|ふ}って いました。{私|わたし}は {彼|かれ}の ことが {気|き}に なって、よく {眠|ねむ}れませんでした。 // Gracias a él, mi hija se puso contentísima al ver la tarta. Pero a las diez de la noche abrí la ventana y seguía lloviendo. No dormí bien pensando en él.
{次|つぎ}の {日|ひ}、{傘|かさ}と {一緒|いっしょ}に ケーキを {一|ひと}つ {持|も}って、{店|みせ}に {行|い}きました。{彼|かれ}は 「{走|はし}って {帰|かえ}ったので、{速|はや}く {着|つ}きました」と また {笑|わら}いました。{私|わたし}は この {町|まち}が {前|まえ}より {好|す}きに なりました。 // Al día siguiente fui al café con el paraguas y un trozo de tarta. «Como volví corriendo, llegué antes», me dijo riendo otra vez. Ahora me gusta esta ciudad más que antes.
?「{私|わたし}」は なぜ {困|こま}って いましたか。 // ケーキを {取|と}りに {行|い}く {時間|じかん}が あったから // コーヒーの お{金|かね}が なかったから // {会社|かいしゃ}に {傘|かさ}を {忘|わす}れたから // {娘|むすめ}が {病気|びょうき}だったから // Tenía que recoger la tarta «七時までに» y no paraba de llover.
?{店員|てんいん}さんは なぜ {傘|かさ}が {要|い}らないと {言|い}いましたか。 // {帰|かえ}る ころには {雨|あめ}が {止|や}むと {思|おも}ったから // {家|いえ}が {店|みせ}の {隣|となり}だから // {傘|かさ}を {二本|にほん} {持|も}って いたから // {車|くるま}で {帰|かえ}るから // Trabaja hasta las diez y supone que «雨は もう 止んで います».
?「{私|わたし}」が よく {眠|ねむ}れなかったのは なぜですか。 // {店員|てんいん}さんが {濡|ぬ}れたのでは ないかと {心配|しんぱい}したから // {雨|あめ}の {音|おと}が うるさかったから // コーヒーを {飲|の}みすぎたから // {傘|かさ}を なくして しまったから // A las diez seguía lloviendo y él ya no tenía paraguas: «彼の ことが 気に なって».
?この {文章|ぶんしょう}で {一番|いちばん} {言|い}いたい ことは {何|なに}ですか。 // {親切|しんせつ}に されて、{町|まち}が もっと {好|す}きに なった // {傘|かさ}は いつも {持|も}って いた ほうが いい // {喫茶店|きっさてん}の コーヒーは おいしい // {誕生日|たんじょうび}は {早|はや}く {帰|かえ}るべきだ // La última frase lo resume: «この 町が 前より 好きに なりました».
#L // {日光|にっこう}の {一日|いちにち}ツアー // Comparar excursiones a Nikkō
【Aコース】{大人|おとな} {八千円|はっせんえん}、{子|こ}ども {五千円|ごせんえん}。{朝|あさ} {七時|しちじ}に {東京駅|とうきょうえき}を {出|で}て、{夜|よる} {八時|はちじ}に {戻|もど}ります。バスで {行|い}きます。お{昼|ひる}ご{飯|はん}が {付|つ}いて います。 // [Ruta A] Adultos 8000 yenes, niños 5000. Salida de la estación de Tokio a las siete y vuelta a las ocho de la tarde. En autobús. Almuerzo incluido.
Aコースでは、{有名|ゆうめい}な お{宮|みや}と {滝|たき}を {見|み}た {後|あと}、{湖|みずうみ}の {周|まわ}りを {一時間|いちじかん}ほど {歩|ある}きます。{歩|ある}きやすい {靴|くつ}で {来|き}て ください。 // En la ruta A, después de ver el famoso santuario y la cascada, se camina cerca de una hora alrededor del lago. Venid con calzado cómodo.
【Bコース】{大人|おとな}も {子|こ}どもも {一万二千円|いちまんにせんえん}。{朝|あさ} {九時|くじ}に {浅草駅|あさくさえき}を {出|で}て、{夕方|ゆうがた} {六時|ろくじ}に {戻|もど}ります。{特急|とっきゅう}{電車|でんしゃ}で {行|い}きます。{食事|しょくじ}は {付|つ}いて いません。 // [Ruta B] 12 000 yenes, adultos y niños. Salida de la estación de Asakusa a las nueve y vuelta a las seis de la tarde. En tren expreso. Comida no incluida.
Bコースは、お{宮|みや}を {見|み}てから、{温泉|おんせん}に ゆっくり {入|はい}る {旅行|りょこう}です。あまり {歩|ある}かないので、お{年寄|としよ}りにも {人気|にんき}が あります。タオルは {無料|むりょう}で {借|か}りられます。 // La ruta B consiste en ver el santuario y relajarse después en un onsen. Como se camina poco, también gusta a las personas mayores. Las toallas se prestan gratis.
【{申|もう}し{込|こ}み】どちらも {三日前|みっかまえ}までに {電話|でんわ}か インターネットで {予約|よやく}して ください。インターネットなら {五百円|ごひゃくえん} {安|やす}く なります。 // [Reservas] En ambos casos, reservad por teléfono o por internet al menos tres días antes. Por internet sale 500 yenes más barato.
{前|まえ}の {日|ひ}の {午後|ごご} {五時|ごじ}までに やめた {場合|ばあい}は お{金|かね}を {半分|はんぶん} {返|かえ}しますが、その {後|あと}は {返|かえ}す ことが できません。{雨|あめ}でも {出発|しゅっぱつ}しますが、{台風|たいふう}の ときは {中止|ちゅうし}に して、{全部|ぜんぶ} お{返|かえ}しします。 // Si cancelas antes de las cinco de la tarde del día anterior, se devuelve la mitad; después ya no se devuelve nada. Se sale aunque llueva, pero si hay tifón se suspende y se devuelve todo.
?{足|あし}が {弱|よわ}い おばあさんと {行|い}きたいです。{何|なに}を {選|えら}べば いいですか。 // Bコース。あまり {歩|ある}かないから // Aコース。バスだから // Bコース。{安|やす}いから // Aコース。{昼|ひる}ご{飯|はん}が あるから // «あまり 歩かないので、お年寄りにも 人気が あります».
?{大人|おとな} {二人|ふたり}が インターネットで Aコースを {予約|よやく}します。{一人|ひとり}が {五百円|ごひゃくえん} {安|やす}く なる {場合|ばあい}、{全部|ぜんぶ}で いくらですか。 // {一万五千円|いちまんごせんえん} // {一万六千円|いちまんろくせんえん} // {一万五千五百円|いちまんごせんごひゃくえん} // {二万三千円|にまんさんぜんえん} // 8000 − 500 = 7500 por persona; dos personas, 15 000.
?{出発|しゅっぱつ}の {日|ひ}の {朝|あさ}、{熱|ねつ}が {出|で}て {行|い}けなく なりました。お{金|かね}は どう なりますか。 // {返|かえ}して もらえない // {半分|はんぶん} {返|かえ}して もらえる // {全部|ぜんぶ} {返|かえ}して もらえる // {五百円|ごひゃくえん} {返|かえ}して もらえる // La mitad solo se devuelve hasta las cinco del día anterior: «その 後は 返す ことが できません».
?{二|ふた}つの コースで {同|おな}じなのは どれですか。 // お{宮|みや}を {見|み}る こと // {乗|の}り{物|もの} // {戻|もど}る {時間|じかん} // {昼|ひる}ご{飯|はん}が ある こと // Los dos visitan el santuario (お宮). Cambian transporte, horario y comida.
#L // アヤさんへの {手紙|てがみ} // Carta para Aya
アヤさん、お{元気|げんき}ですか。{福岡|ふくおか}の {店|みせ}が {開|ひら}いたと {聞|き}いて、とても うれしく {思|おも}いました。おめでとう ございます。 // Aya, ¿cómo estás? Me alegré mucho al saber que tu local de Fukuoka ya está abierto. ¡Enhorabuena!
{私|わたし}が {初|はじ}めて {店|みせ}に {入|はい}った {日|ひ}の ことを {覚|おぼ}えて いますか。{注文|ちゅうもん}を {間違|まちが}えて、お{客|きゃく}さんを {三十分|さんじゅっぷん}も {待|ま}たせて しまいました。{国|くに}へ {帰|かえ}りたいと {思|おも}うほど、{恥|は}ずかしかったです。 // ¿Recuerdas mis primeros días en el café? Me equivoqué con un pedido e hice esperar media hora a una clienta. Me dio tanta vergüenza que pensé en volver a mi país.
その {夜|よる}、アヤさんは {何|なに}も {言|い}わずに、{自分|じぶん}の {古|ふる}い ノートを {貸|か}して くれました。{開|あ}けて みると、{失敗|しっぱい}した ことが {三年分|さんねんぶん} {書|か}いて ありました。「お{皿|さら}を {七枚|ななまい} {割|わ}った」「{砂糖|さとう}と {塩|しお}を {間違|まちが}えた」…{読|よ}みながら、{笑|わら}って しまいました。 // Aquella noche, sin decir nada, me prestaste un viejo cuaderno tuyo. Al abrirlo vi que tenías apuntados tres años de errores. «He roto siete platos», «He confundido el azúcar con la sal»... Me reí mientras lo leía.
{最後|さいご}の ページには、「{失敗|しっぱい}は {次|つぎ}の {人|ひと}への プレゼント」と {書|か}いて ありました。その {言葉|ことば}を {読|よ}んで、もう {少|すこ}し がんばって みようと {思|おも}ったのです。 // En la última página ponía: «Los errores son un regalo para quien venga detrás». Al leerlo decidí esforzarme un poco más.
{今|いま}、{私|わたし}も {自分|じぶん}の ノートを {書|か}いて います。{来週|らいしゅう}、{新|あたら}しい {人|ひと}が {店|みせ}に {入|はい}るので、{今度|こんど}は {私|わたし}が {貸|か}す {番|ばん}です。 // Ahora yo también escribo mi cuaderno. La semana que viene entra gente nueva, así que esta vez me toca prestarlo a mí.
アヤさんの ノートは、この {手紙|てがみ}と {一緒|いっしょ}に お{返|かえ}しします。{最後|さいご}の ページの {後|あと}に、{私|わたし}の {失敗|しっぱい}も {一|ひと}つ {書|か}いて おきました。{探|さが}して みて ください。ケンより // Te devuelvo tu cuaderno junto con esta carta. Detrás de la última página he apuntado también un error mío. Búscalo. De Ken
?ケンさんは {失敗|しっぱい}した {日|ひ}、どう {思|おも}いましたか。 // {国|くに}へ {帰|かえ}りたいほど {恥|は}ずかしかった // お{客|きゃく}さんが {悪|わる}いと {思|おも}った // アヤさんに {怒|おこ}られて {悲|かな}しかった // {店|みせ}を {変|か}えたいと {思|おも}った // «国へ 帰りたいと 思うほど、恥ずかしかったです».
?アヤさんの ノートには {何|なに}が {書|か}いて ありましたか。 // アヤさんが {失敗|しっぱい}した こと // コーヒーの {作|つく}り{方|かた} // お{客|きゃく}さんの {名前|なまえ} // ケンさんへの {手紙|てがみ} // «失敗した ことが 三年分 書いて ありました».
?「{今度|こんど}は {私|わたし}が {貸|か}す {番|ばん}です」とは、どういう {意味|いみ}ですか。 // {自分|じぶん}の ノートを {新|あたら}しい {人|ひと}に {見|み}せる // アヤさんの ノートを {友|とも}だちに {貸|か}す // {新|あたら}しい {人|ひと}に お{金|かね}を {貸|か}す // アヤさんから また ノートを {借|か}りる // Repite con los nuevos lo que Aya hizo por él, con su propio cuaderno.
?ケンさんは この {手紙|てがみ}と {一緒|いっしょ}に {何|なに}を {送|おく}りますか。 // アヤさんの ノート // {自分|じぶん}の {新|あたら}しい ノート // {福岡|ふくおか}の お{菓子|かし} // {店|みせ}の お{皿|さら} // «アヤさんの ノートは、この 手紙と 一緒に お返しします», con un error de Ken añadido.
@3
#E // {編集|へんしゅう}{会議|かいぎ} // Reunión de redacción
Compañera de oficina: {来月号|らいげつごう}の{特集|とくしゅう}ですが、「{夜|よる}の{町|まち}」というテーマはどうでしょうか。{昼|ひる}の{町|まち}を{紹介|しょうかい}する{雑誌|ざっし}は{多|おお}いですから。 // Sobre el reportaje central del próximo número: ¿qué os parece el tema «La ciudad de noche»? Revistas que presenten la ciudad de día ya hay muchas.
Oficinista: {面白|おもしろ}いと{思|おも}いますが、{居酒屋|いざかや}の{紹介|しょうかい}ばかりになりませんか。{去年|きょねん}もそれで{読者|どくしゃ}に「{広告|こうこく}みたいだ」と{言|い}われましたよね。 // Me parece interesante, pero ¿no acabará siendo solo una guía de tabernas? El año pasado los lectores nos dijeron precisamente que parecía publicidad.
Compañera de oficina: ええ。ですから{今回|こんかい}は、{店|みせ}ではなくて、{夜|よる}{働|はたら}いている{人|ひと}を{取材|しゅざい}したいんです。{駅|えき}の{清掃|せいそう}をする{人|ひと}とか、{朝|あさ}までスープを{作|つく}るラーメン{屋|や}さんとか。 // Sí. Por eso esta vez no quiero entrevistar locales, sino a la gente que trabaja de noche: quienes limpian la estación, el cocinero de ramen que hace el caldo hasta el amanecer...
Oficinista: なるほど、{人|ひと}が{中心|ちゅうしん}ですね。それなら{読|よ}みたくなります。ただ、{夜|よる}の{取材|しゅざい}だと、{写真|しゃしん}が{暗|くら}くなりませんか。 // Ya veo, centrado en las personas. Así sí apetece leerlo. Aunque, si es de noche, ¿no saldrán oscuras las fotos?
Compañera de oficina: {暗|くら}くてもかまいません。むしろ、そのほうが{雰囲気|ふんいき}が{出|で}ると{思|おも}います。{心配|しんぱい}なのは{締|し}め{切|き}りです。{原稿|げんこう}を{二十日|はつか}までに{出|だ}さないと{印刷|いんさつ}に{間|ま}に{合|あ}わないので。 // No importa que queden oscuras; al contrario, creo que así tendrán más ambiente. Lo que me preocupa es el plazo: si no entregamos los textos antes del 20, no llegamos a imprenta.
Oficinista: あと{二週間|にしゅうかん}ですか。じゃあ、{取材|しゅざい}は{今週中|こんしゅうちゅう}に{始|はじ}めたほうがいいですね。{僕|ぼく}が{駅|えき}に{連絡|れんらく}しておきます。 // ¿Quedan dos semanas? Entonces conviene empezar las entrevistas esta misma semana. Yo me pongo en contacto con la estación.
Compañera de oficina: {助|たす}かります。ラーメン{屋|や}さんには、もう{私|わたし}から{話|はな}してあります。{明日|あした}の{夜|よる}{来|き}てもいいそうです。{新人|しんじん}の{記者|きしゃ}さんに{行|い}ってもらいましょう。 // Me viene genial. Con el del ramen ya he hablado yo. Dice que se puede ir mañana por la noche. Que vaya la persona nueva.
?{去年|きょねん}の{特集|とくしゅう}の{問題|もんだい}は{何|なに}だったか。 // {店|みせ}の{宣伝|せんでん}のように{見|み}えた // {写真|しゃしん}が{暗|くら}かった // {締|し}め{切|き}りに{遅|おく}れた // {昼|ひる}の{町|まち}しか{紹介|しょうかい}しなかった // Los lectores dijeron «広告みたいだ»: parecía publicidad de tabernas.
?{今回|こんかい}の{特集|とくしゅう}で{大切|たいせつ}にしたいことは{何|なに}か。 // {夜|よる}{働|はたら}く{人|ひと}を{伝|つた}えること // {安|やす}い{店|みせ}を{紹介|しょうかい}すること // {明|あか}るい{写真|しゃしん}を{使|つか}うこと // {昼|ひる}と{夜|よる}を{比|くら}べること // «店ではなくて、夜働いている人を取材したいんです».
?{男|おとこ}の{人|ひと}はこの{後|あと}{何|なに}をするか。 // {駅|えき}に{連絡|れんらく}する // ラーメン{屋|や}に{連絡|れんらく}する // {原稿|げんこう}を{印刷|いんさつ}する // {写真|しゃしん}を{撮|と}り{直|なお}す // «僕が駅に連絡しておきます». Con el cocinero ya se había hablado.
?{写真|しゃしん}について、{女|おんな}の{人|ひと}はどう{考|かんが}えているか。 // {暗|くら}いほうが{雰囲気|ふんいき}が{出|で}る // {暗|くら}いと{読者|どくしゃ}が{困|こま}る // {昼|ひる}に{撮|と}ったほうがいい // {写真|しゃしん}は{要|い}らない // «むしろ、そのほうが雰囲気が出ると思います».
#E // {一杯|いっぱい}のラーメン // Un cuenco de ramen
Reportera: {今日|きょう}はお{忙|いそが}しいところ、ありがとうございます。このお{店|みせ}は{何年|なんねん}になりますか。 // Gracias por atendernos con lo ocupado que está. ¿Cuántos años tiene este local?
Cocinero de ramen: {今年|ことし}で{三十二年|さんじゅうにねん}だね。{最初|さいしょ}の{五年|ごねん}は{本当|ほんとう}にお{客|きゃく}さんが{来|こ}なくて、{何度|なんど}も{閉|し}めようと{思|おも}ったよ。 // Este año hace treinta y dos. Los cinco primeros no venía casi nadie, y pensé muchas veces en cerrar.
Reportera: それでも{続|つづ}けられたのはどうしてですか。 // ¿Y cómo pudo seguir a pesar de todo?
Cocinero de ramen: ある{晩|ばん}、{疲|つか}れた{顔|かお}の{学生|がくせい}が{来|き}てね。お{金|かね}が{足|た}りないって{言|い}うから、「いつかでいいよ」って{食|た}べさせたんだ。そうしたら{十年後|じゅうねんご}に、スーツを{着|き}て{払|はら}いに{来|き}たんだよ。 // Una noche vino un estudiante con cara de cansado. Dijo que no le llegaba el dinero, así que le di de comer: «Ya me pagarás algún día». Pues diez años después vino a pagarme, vestido de traje.
Reportera: {十年後|じゅうねんご}ですか。すごい{話|はなし}ですね。 // ¡Diez años después! Qué historia.
Cocinero de ramen: うん。{味|あじ}より{先|さき}に、{人|ひと}に{覚|おぼ}えてもらうことが{大事|だいじ}なんだと{気|き}がついた。それからは、{一人|ひとり}で{来|き}たお{客|きゃく}さんには{必|かなら}ず{声|こえ}をかけるようにしている。 // Sí. Me di cuenta de que, antes que el sabor, lo importante es que la gente te recuerde. Desde entonces procuro hablar siempre con quien viene solo.
Reportera: スープは{毎晩|まいばん}{朝|あさ}まで{作|つく}っていらっしゃるそうですね。 // Me han dicho que hace el caldo cada noche hasta el amanecer.
Cocinero de ramen: {八時間|はちじかん}{煮|に}るからね。{機械|きかい}を{使|つか}えば{半分|はんぶん}の{時間|じかん}でできるらしいけど、{火|ひ}を{見|み}ている{時間|じかん}が{好|す}きなんだ。{今日|きょう}あったことを{考|かんが}えながらね。 // Es que cuece ocho horas. Dicen que con una máquina se tarda la mitad, pero me gusta el rato de mirar el fuego, mientras pienso en lo que ha pasado en el día.
Reportera: これからの{夢|ゆめ}はありますか。 // ¿Tiene algún sueño para el futuro?
Cocinero de ramen: {店|みせ}を{大|おお}きくする{気|き}はないよ。{娘|むすめ}が{継|つ}ぐと{言|い}ってくれたから、{味|あじ}じゃなくて、{火|ひ}の{見方|みかた}を{教|おし}えたいね。 // No tengo intención de ampliar el local. Mi hija me ha dicho que seguirá con él, así que quiero enseñarle no el sabor, sino a mirar el fuego.
?{学生|がくせい}の{話|はなし}から、{店|みせ}の{人|ひと}は{何|なに}に{気|き}がついたか。 // {人|ひと}に{覚|おぼ}えてもらうことの{大切|たいせつ}さ // {値段|ねだん}を{安|やす}くする{必要|ひつよう}があること // {味|あじ}が{一番|いちばん}{大事|だいじ}だということ // お{金|かね}は{先|さき}にもらうべきだということ // «味より先に、人に覚えてもらうことが大事なんだ».
?スープを{機械|きかい}で{作|つく}らないのはなぜか。 // {火|ひ}を{見|み}ながら{考|かんが}える{時間|じかん}が{好|す}きだから // {機械|きかい}は{高|たか}すぎるから // {機械|きかい}だとおいしくないから // {娘|むすめ}に{反対|はんたい}されたから // Sabe que tardaría la mitad, pero «火を見ている時間が好きなんだ». Del sabor no dice nada.
?{店|みせ}のこれからについて、どう{考|かんが}えているか。 // {娘|むすめ}に{継|つ}いでもらうつもりだ // {店|みせ}を{増|ふ}やすつもりだ // もうすぐ{閉|し}めるつもりだ // {学生|がくせい}に{任|まか}せるつもりだ // «娘が継ぐと言ってくれたから». Agrandarlo no le interesa.
#E // {時計|とけい}の{話|はなし} // Charla sobre los relojes
Relojera: {今日|きょう}は「{時間|じかん}」についてお{話|はな}しします。{皆|みな}さんは{一日|いちにち}に{何回|なんかい}ぐらい{時計|とけい}を{見|み}ますか。{日本|にほん}の{電車|でんしゃ}は{時間|じかん}に{正確|せいかく}だと{言|い}われますが、{昔|むかし}からそうだったわけではありません。 // Hoy les hablaré del tiempo. ¿Cuántas veces al día miran el reloj? Se dice que los trenes japoneses son puntuales, pero no siempre fue así.
Relojera: {江戸|えど}{時代|じだい}の{人々|ひとびと}は、{太陽|たいよう}が{出|で}てから{沈|しず}むまでを{六|むっ}つに{分|わ}けて{暮|く}らしていました。つまり、{夏|なつ}と{冬|ふゆ}では、{一|ひと}つの{時間|じかん}の{長|なが}さが{違|ちが}ったのです。 // En la época de Edo la gente dividía en seis partes el tiempo entre la salida y la puesta del sol. Es decir, la duración de una hora era distinta en verano y en invierno.
Relojera: {不便|ふべん}だと{思|おも}うかもしれません。しかし、{電気|でんき}のない{時代|じだい}には、{明|あか}るい{間|あいだ}に{働|はたら}くことが{大切|たいせつ}でしたから、むしろ{便利|べんり}だったのです。 // Quizá les parezca incómodo. Sin embargo, en una época sin electricidad lo importante era trabajar mientras había luz, así que en realidad resultaba práctico.
Relojera: {今|いま}のような{時間|じかん}になったのは{明治|めいじ}{時代|じだい}です。{鉄道|てつどう}が{走|はし}り{始|はじ}めると、{駅|えき}によって{時間|じかん}が{違|ちが}っては{困|こま}ります。{学校|がっこう}や{工場|こうじょう}も{増|ふ}えて、みんなが{同|おな}じ{時計|とけい}に{合|あ}わせるようになりました。 // El sistema actual llegó en la era Meiji. Cuando empezó a circular el ferrocarril, no podía ser que cada estación tuviera una hora distinta. También aumentaron las escuelas y las fábricas, y todos empezaron a ajustarse al mismo reloj.
Relojera: {私|わたし}の{店|みせ}には、{百年前|ひゃくねんまえ}の{時計|とけい}を{直|なお}してほしいというお{客|きゃく}さんが{来|き}ます。{一日|いちにち}に{五分|ごふん}も{遅|おく}れる{時計|とけい}です。それでも{使|つか}いたいと{言|い}うのです。 // A mi tienda viene gente que quiere arreglar relojes de hace cien años. Relojes que se atrasan cinco minutos al día. Y aun así quieren usarlos.
Relojera: {時計|とけい}は{時間|じかん}を{知|し}るためだけの{道具|どうぐ}ではありません。{誰|だれ}と{過|す}ごした{時間|じかん}か、それを{思|おも}い{出|だ}すためのものでもある。{私|わたし}はそう{考|かんが}えています。 // El reloj no es solo una herramienta para saber la hora. También sirve para recordar con quién pasamos ese tiempo. Eso es lo que pienso.
?{江戸|えど}{時代|じだい}の{時間|じかん}について、{正|ただ}しいものはどれか。 // {季節|きせつ}によって{長|なが}さが{変|か}わった // {一年中|いちねんじゅう}{同|おな}じ{長|なが}さだった // {駅|えき}によって{違|ちが}った // {工場|こうじょう}の{時計|とけい}で{決|き}めた // Se dividía la luz del día en seis partes: en verano cada parte era más larga.
?{明治|めいじ}{時代|じだい}に{時間|じかん}が{変|か}わった{理由|りゆう}は{何|なに}か。 // {同|おな}じ{時間|じかん}で{動|うご}く{必要|ひつよう}ができたから // {電気|でんき}がなくなったから // {時計|とけい}が{安|やす}くなったから // {太陽|たいよう}が{見|み}えにくくなったから // El tren, las escuelas y las fábricas necesitaban una hora común.
?この{人|ひと}が{一番|いちばん}{言|い}いたいことは{何|なに}か。 // {時計|とけい}は{思|おも}い{出|で}を{伝|つた}えるものでもある // {古|ふる}い{時計|とけい}は{使|つか}わないほうがいい // {時間|じかん}は{必|かなら}ず{守|まも}るべきだ // {江戸|えど}{時代|じだい}の{時間|じかん}に{戻|もど}すべきだ // La conclusión: «誰と過ごした時間か、それを思い出すためのものでもある».
#E // ラジオの{生放送|なまほうそう} // En directo por la radio
Presentadora: {今夜|こんや}は、{話題|わだい}の{特集|とくしゅう}「{夜|よる}の{町|まち}で{働|はたら}く」を{書|か}いた{編集部|へんしゅうぶ}の{方|かた}に{来|き}ていただきました。{反響|はんきょう}が{大|おお}きいそうですね。 // Esta noche nos acompaña alguien de la redacción que ha escrito el comentado reportaje «Trabajar en la ciudad de noche». Parece que está teniendo mucha repercusión.
Compañera de oficina: はい。{手紙|てがみ}やメールが{三百通|さんびゃくつう}{以上|いじょう}{届|とど}きました。{一番|いちばん}{多|おお}かったのは、「{父|ちち}も{夜|よる}の{仕事|しごと}をしていた」という{声|こえ}です。 // Sí. Hemos recibido más de trescientas cartas y correos. Lo que más se repetía era: «Mi padre también trabajaba de noche».
Presentadora: {取材|しゅざい}で{大変|たいへん}だったことは{何|なん}でしょうか。やはり{眠|ねむ}さですか。 // ¿Qué fue lo más duro del trabajo? ¿El sueño, como cabría esperar?
Compañera de oficina: {眠|ねむ}さはすぐに{慣|な}れました。それより、{最初|さいしょ}は{誰|だれ}も{話|はな}してくれなかったんです。「{特別|とくべつ}なことは{何|なに}もしていない」と{言|い}って。 // Al sueño nos acostumbramos enseguida. Lo difícil fue que al principio nadie quería hablar. Decían: «No hago nada especial».
Presentadora: それで、どうなさったんですか。 // ¿Y qué hicieron?
Compañera de oficina: {質問|しつもん}するのをやめて、{一緒|いっしょ}に{働|はたら}かせてもらいました。{駅|えき}の{床|ゆか}を{三晩|みばん}{磨|みが}いたら、{四日目|よっかめ}の{朝|あさ}、{缶|かん}コーヒーをくれて、「{実|じつ}はね」と{話|はな}し{始|はじ}めてくれたんです。 // Dejamos de hacer preguntas y pedimos trabajar con ellos. Después de tres noches fregando el suelo de la estación, la cuarta mañana nos dieron una lata de café y empezaron: «Pues la verdad es que...».
Presentadora: {言葉|ことば}より{先|さき}に、{一緒|いっしょ}に{体|からだ}を{動|うご}かすことだったんですね。{次|つぎ}の{特集|とくしゅう}も{決|き}まっているんですか。 // Antes que las palabras, lo que hacía falta era arrimar el hombro. ¿Ya tienen decidido el próximo reportaje?
Compañera de oficina: {読者|どくしゃ}の{方|かた}から{町|まち}の{写真|しゃしん}を{募集|ぼしゅう}しようと{思|おも}っています。{私|わたし}たちが{選|えら}ぶのではなくて、{読者|どくしゃ}の{目|め}で{見|み}た{町|まち}を{載|の}せたいんです。 // Queremos pedir a los lectores fotos de la ciudad. No elegirlas nosotros, sino publicar la ciudad vista con sus ojos.
?{届|とど}いた{手紙|てがみ}で{一番|いちばん}{多|おお}かったのは、どんな{内容|ないよう}か。 // {家族|かぞく}が{夜|よる}{働|はたら}いていたという{話|はなし} // {写真|しゃしん}が{暗|くら}いという{意見|いけん} // {夜|よる}の{店|みせ}の{紹介|しょうかい} // {仕事|しごと}を{探|さが}しているという{相談|そうだん} // «父も夜の仕事をしていた»という声.
?{取材|しゅざい}で{難|むずか}しかったことは{何|なに}か。 // {人|ひと}が{話|はな}してくれなかったこと // {眠|ねむ}くて{続|つづ}けられなかったこと // {駅|えき}に{入|はい}れなかったこと // {締|し}め{切|き}りが{早|はや}かったこと // Al sueño se acostumbraron enseguida; «最初は誰も話してくれなかったんです».
?どうやって{話|はなし}を{聞|き}くことができたか。 // {同|おな}じ{仕事|しごと}を{一緒|いっしょ}にした // {何度|なんど}も{質問|しつもん}した // コーヒーをごちそうした // {手紙|てがみ}を{送|おく}った // Fregaron el suelo tres noches. El café se lo dieron a ellos, no al revés.
?{次|つぎ}の{特集|とくしゅう}では{何|なに}をするか。 // {読者|どくしゃ}が{撮|と}った{写真|しゃしん}を{載|の}せる // {編集部|へんしゅうぶ}が{町|まち}の{写真|しゃしん}を{選|えら}ぶ // {夜|よる}の{仕事|しごと}をもう{一度|いちど}{紹介|しょうかい}する // {読者|どくしゃ}と{駅|えき}を{掃除|そうじ}する // «読者の目で見た町を載せたいんです».
#L // {終電|しゅうでん}の{後|あと}の{駅|えき} // La estación después del último tren
{午前|ごぜん}{一時|いちじ}、{最後|さいご}の{電車|でんしゃ}が{出|で}ると、{駅|えき}は{急|きゅう}に{静|しず}かになる。しかし、{仕事|しごと}が{終|お}わったわけではない。むしろ、ここからが{始|はじ}まりだという{人|ひと}たちがいる。 // A la una de la madrugada, cuando sale el último tren, la estación se queda de pronto en silencio. Pero eso no significa que el trabajo haya terminado. Al contrario: hay personas para quienes empieza ahora.
{清掃|せいそう}を{担当|たんとう}する{田中|たなか}さん（{五十八歳|ごじゅうはっさい}）は、この{駅|えき}で{二十年|にじゅうねん}{働|はたら}いている。{始発|しはつ}までの{四時間|よじかん}で、{床|ゆか}、{階段|かいだん}、{手|て}すりを{全部|ぜんぶ}きれいにする。{一日|いちにち}に{何十万人|なんじゅうまんにん}もの{人|ひと}が{触|さわ}る{手|て}すりは、{特|とく}に{丁寧|ていねい}に{拭|ふ}くそうだ。 // Tanaka, de 58 años, se encarga de la limpieza y lleva veinte años en esta estación. En las cuatro horas que quedan hasta el primer tren limpia todo: suelos, escaleras y pasamanos. Dice que limpia con especial cuidado los pasamanos, que tocan cientos de miles de personas al día.
「きれいで{当|あ}たり{前|まえ}。{汚|よご}れていたら{怒|おこ}られる。だから、{何|なに}も{言|い}われない{日|ひ}が{一番|いちばん}いい{日|ひ}なんですよ」と{田中|たなか}さんは{笑|わら}う。{誰|だれ}にも{気|き}づかれないことが、この{仕事|しごと}の{成功|せいこう}なのだ。 // «Que esté limpio se da por hecho. Si está sucio, te riñen. Por eso el mejor día es aquel en que nadie te dice nada», ríe Tanaka. En este trabajo, el éxito es que nadie lo note.
ところが、{三年前|さんねんまえ}の{冬|ふゆ}、{忘|わす}れられない{出来事|できごと}があった。{朝|あさ}の{五時|ごじ}、{仕事|しごと}を{終|お}えて{帰|かえ}ろうとした{時|とき}、{始発|しはつ}を{待|ま}つ{高校生|こうこうせい}が「いつもありがとうございます」と{頭|あたま}を{下|さ}げたのだ。 // Sin embargo, hace tres inviernos ocurrió algo inolvidable. A las cinco de la mañana, cuando terminaba y se iba a casa, un estudiante de instituto que esperaba el primer tren le hizo una reverencia: «Gracias por todo, siempre».
{毎朝|まいあさ}{早|はや}く{部活|ぶかつ}に{行|い}く{生徒|せいと}で、{床|ゆか}がまだ{少|すこ}し{濡|ぬ}れているのを{見|み}て、{誰|だれ}かが{掃除|そうじ}しているのだとずっと{思|おも}っていたという。{田中|たなか}さんは{何|なに}も{言|い}えず、ただ{同|おな}じように{頭|あたま}を{下|さ}げた。 // Era un alumno que iba cada mañana temprano a entrenar; al ver el suelo aún algo húmedo, siempre había pensado que alguien lo limpiaba. Tanaka no pudo decir nada: solo inclinó la cabeza igual que él.
{私|わたし}たちは、うまくいっているものにはなかなか{気|き}がつかない。{明日|あした}の{朝|あさ}、{駅|えき}の{手|て}すりに{触|さわ}ったら、{少|すこ}しだけ{夜|よる}のことを{想像|そうぞう}してみてほしい。 // Cuando algo funciona bien, apenas nos damos cuenta. Mañana, cuando toquéis el pasamanos de la estación, imaginad por un momento la noche.
?{田中|たなか}さんにとって「{一番|いちばん}いい{日|ひ}」とは、どんな{日|ひ}か。 // {誰|だれ}にも{何|なに}も{言|い}われない{日|ひ} // お{客|きゃく}さんにほめられる{日|ひ} // {仕事|しごと}が{早|はや}く{終|お}わる{日|ひ} // {駅|えき}が{混|こ}んでいない{日|ひ} // «何も言われない日が一番いい日なんですよ»: nadie se queja porque todo está limpio.
?{高校生|こうこうせい}はどうして{掃除|そうじ}のことに{気|き}づいたのか。 // {床|ゆか}が{少|すこ}し{濡|ぬ}れていたから // {田中|たなか}さんと{知|し}り{合|あ}いだったから // {駅|えき}で{働|はたら}いたことがあるから // {先生|せんせい}から{聞|き}いたから // «床がまだ少し濡れているのを見て».
?{田中|たなか}さんが{何|なに}も{言|い}えなかったのはなぜだと{考|かんが}えられるか。 // {思|おも}いがけない{感謝|かんしゃ}に{心|こころ}を{動|うご}かされたから // {高校生|こうこうせい}の{声|こえ}が{聞|き}こえなかったから // {仕事|しごと}の{失敗|しっぱい}を{怒|おこ}られたから // {急|いそ}いで{帰|かえ}りたかったから // Es «忘れられない出来事»: en un trabajo que nadie nota, alguien le dio las gracias.
?{筆者|ひっしゃ}が{読者|どくしゃ}に{伝|つた}えたいことは{何|なに}か。 // {見|み}えない{仕事|しごと}にも{目|め}を{向|む}けてほしい // {駅|えき}をもっときれいに{使|つか}うべきだ // {夜|よる}{遅|おそ}くまで{働|はたら}くべきではない // {始発|しはつ}に{乗|の}るのは{気持|きも}ちがいい // «うまくいっているものにはなかなか気がつかない»: invita a imaginar a quien trabaja de noche.
#L // {行列|ぎょうれつ}に{並|なら}ぶ{人|ひと} // Hacer cola
{私|わたし}は{長|なが}い{間|あいだ}、{行列|ぎょうれつ}に{並|なら}ぶ{人|ひと}の{気持|きも}ちが{分|わ}からなかった。ラーメン{一杯|いっぱい}のために、{寒|さむ}い{中|なか}で{一時間|いちじかん}も{待|ま}つ。その{間|あいだ}に、ほかの{店|みせ}なら{食|た}べ{終|お}わってしまうではないか。 // Durante mucho tiempo no entendí a la gente que hace cola. Por un cuenco de ramen, esperar una hora con el frío que hace. En ese tiempo, en otro local ya habrías terminado de comer.
{先日|せんじつ}、{取材|しゅざい}のために、{初|はじ}めてその{列|れつ}に{並|なら}ぶことになった。{最初|さいしょ}の{二十分|にじゅっぷん}は、スマートフォンばかり{見|み}ていた。すると、{電池|でんち}が{切|き}れてしまった。{仕方|しかた}なく{顔|かお}を{上|あ}げると、いろいろなものが{見|み}えてきた。 // El otro día, por trabajo, me tocó ponerme en esa cola por primera vez. Los primeros veinte minutos no hice más que mirar el móvil. Entonces se me acabó la batería. No tuve más remedio que levantar la cabeza y empecé a ver muchas cosas.
{前|まえ}の{二人|ふたり}は{久|ひさ}しぶりに{会|あ}った{友人|ゆうじん}らしく、{昔|むかし}の{先生|せんせい}の{話|はなし}で{笑|わら}っていた。{後|うし}ろの{父|ちち}と{息子|むすこ}は、{何|なに}を{注文|ちゅうもん}するか{真剣|しんけん}に{話|はな}し{合|あ}っていた。{店|みせ}からはスープのいいにおいがして、{食|た}べ{終|お}わった{人|ひと}が{満足|まんぞく}そうに{出|で}てくる。 // Las dos personas de delante parecían amigos que se veían después de mucho tiempo, y se reían hablando de un antiguo profesor. El padre y el hijo de detrás discutían muy en serio qué iban a pedir. Del local salía un aroma delicioso a caldo, y quienes habían terminado salían con cara de satisfacción.
{待|ま}っている{時間|じかん}は、{何|なに}もしていない{時間|じかん}ではなかった。{食|た}べる{前|まえ}から、もう{食事|しょくじ}は{始|はじ}まっていたのだ。{実際|じっさい}、その{日|ひ}のラーメンは、これまで{食|た}べた{中|なか}で{一番|いちばん}おいしく{感|かん}じられた。 // El tiempo de espera no era tiempo sin hacer nada. La comida ya había empezado antes de comer. De hecho, el ramen de aquel día me supo mejor que ninguno.
もちろん、{行列|ぎょうれつ}が{好|す}きになったわけではない。{今|いま}でも、できれば{待|ま}ちたくない。ただ、{早|はや}く{手|て}に{入|はい}ることだけが{便利|べんり}なのではないと{思|おも}うようになった。{待|ま}つことで{大|おお}きくなる{楽|たの}しみもあるのである。 // Por supuesto, no es que ahora me encanten las colas. Si puedo, prefiero no esperar. Pero he llegado a pensar que lo bueno no es solo conseguir las cosas rápido: también hay placeres que crecen con la espera.
?{筆者|ひっしゃ}は{以前|いぜん}、{行列|ぎょうれつ}についてどう{思|おも}っていたか。 // {時間|じかん}の{無駄|むだ}だと{思|おも}っていた // {友人|ゆうじん}と{話|はな}せて{楽|たの}しいと{思|おも}っていた // {寒|さむ}い{日|ひ}だけならいいと{思|おも}っていた // {取材|しゅざい}に{必要|ひつよう}だと{思|おも}っていた // En ese tiempo ya habría terminado de comer en otro sitio: le parecía tiempo perdido.
?{筆者|ひっしゃ}が{周|まわ}りを{見|み}るようになったきっかけは{何|なに}か。 // {携帯|けいたい}{電話|でんわ}が{使|つか}えなくなったこと // {前|まえ}の{人|ひと}に{話|はな}しかけられたこと // スープのにおいがしたこと // {列|れつ}が{進|すす}まなかったこと // «電池が切れてしまった»: se quedó sin batería y levantó la cabeza.
?「もう{食事|しょくじ}は{始|はじ}まっていた」とは、どういう{意味|いみ}か。 // {待|ま}つ{間|あいだ}も{食|た}べる{楽|たの}しみの{一部|いちぶ}だった // {並|なら}びながらラーメンを{食|た}べた // {店|みせ}が{予定|よてい}より{早|はや}く{開|あ}いた // ほかの{客|きゃく}が{先|さき}に{食|た}べ{始|はじ}めた // El ambiente, el olor y la espera ya formaban parte del disfrute.
?{今|いま}の{筆者|ひっしゃ}の{考|かんが}えに{最|もっと}も{近|ちか}いものはどれか。 // {待|ま}ちたくはないが、{待|ま}つ{良|よ}さもある // {行列|ぎょうれつ}が{大好|だいす}きになった // {早|はや}く{手|て}に{入|はい}る{店|みせ}が{一番|いちばん}だ // {二度|にど}と{並|なら}びたくない // «好きになったわけではない», pero «待つことで大きくなる楽しみもある».
#L // {手紙|てがみ}かメールか // ¿Carta o correo electrónico?
【Aさんの{意見|いけん}】{私|わたし}は、{大切|たいせつ}なことほど{手紙|てがみ}で{伝|つた}えるべきだと{思|おも}う。{手紙|てがみ}を{書|か}くには{時間|じかん}がかかる。{紙|かみ}を{選|えら}び、{言葉|ことば}を{考|かんが}え、{間違|まちが}えたら{書|か}き{直|なお}す。{相手|あいて}はその{時間|じかん}も{一緒|いっしょ}に{受|う}け{取|と}るのだ。 // [Opinión de A] Creo que cuanto más importante es algo, más debería decirse por carta. Escribir una carta lleva tiempo: eliges el papel, piensas las palabras y, si te equivocas, la reescribes. La otra persona recibe también ese tiempo.
{祖母|そぼ}が{亡|な}くなった{後|あと}、{引|ひ}き{出|だ}しから{私|わたし}が{子|こ}どものころに{書|か}いた{手紙|てがみ}が{出|で}てきた。{三十年|さんじゅうねん}も{大切|たいせつ}にしてくれていたのである。メールだったら、きっと{残|のこ}っていなかっただろう。 // Cuando murió mi abuela, apareció en un cajón la carta que yo le había escrito de niño. La había guardado treinta años. Si hubiera sido un correo, seguramente no habría quedado nada.
【Bさんの{意見|いけん}】{手紙|てがみ}の{良|よ}さは{私|わたし}も{分|わ}かる。だが、{気持|きも}ちを{伝|つた}えるのに{一番|いちばん}{大切|たいせつ}なのは、{方法|ほうほう}ではなくタイミングではないだろうか。 // [Opinión de B] Yo también entiendo lo bueno de las cartas. Pero ¿no será que lo más importante para transmitir un sentimiento no es el medio, sino el momento?
{友人|ゆうじん}が{入院|にゅういん}した{時|とき}、{私|わたし}はきれいな{便|びん}せんを{買|か}ってから{書|か}こうと{思|おも}い、{一週間|いっしゅうかん}も{何|なに}も{送|おく}らなかった。{後|あと}で{友人|ゆうじん}は「{一言|ひとこと}でもメールがほしかった」と{言|い}った。{完璧|かんぺき}な{手紙|てがみ}より、{今|いま}{届|とど}く{短|みじか}い{言葉|ことば}のほうが{人|ひと}を{助|たす}けることもある。 // Cuando ingresaron a un amigo, quise comprar antes un papel bonito y estuve una semana entera sin mandarle nada. Después me dijo: «Me habría gustado aunque fuera un mensaje de una línea». A veces ayuda más una frase corta que llega ahora que una carta perfecta.
それに、{今|いま}はメールも{写真|しゃしん}のように{保存|ほぞん}しておける。{紙|かみ}でなければ{心|こころ}が{伝|つた}わらないとは{言|い}えないと{思|おも}う。 // Además, hoy los correos también se pueden guardar, como las fotos. No creo que pueda decirse que, si no es en papel, el corazón no llega.
?Aさんが{手紙|てがみ}を{勧|すす}める{理由|りゆう}は{何|なに}か。 // かけた{時間|じかん}も{相手|あいて}に{伝|つた}わるから // メールより{早|はや}く{届|とど}くから // {書|か}き{直|なお}さなくてもいいから // {子|こ}どもでも{書|か}けるから // «相手はその時間も一緒に受け取るのだ».
?Bさんが{後悔|こうかい}していることは{何|なに}か。 // {友人|ゆうじん}にすぐ{連絡|れんらく}しなかったこと // {友人|ゆうじん}にメールを{送|おく}ったこと // {高|たか}い{便|びん}せんを{買|か}ったこと // {友人|ゆうじん}からの{手紙|てがみ}を{捨|す}てたこと // Por buscar el papel perfecto pasó una semana sin decir nada.
?AさんとBさんが{同|おな}じように{考|かんが}えていることは{何|なに}か。 // {手紙|てがみ}には{良|よ}いところがある // メールは{保存|ほぞん}できない // {大切|たいせつ}なことは{必|かなら}ず{手紙|てがみ}で{伝|つた}えるべきだ // タイミングが{一番|いちばん}{大切|たいせつ}だ // B empieza reconociéndolo: «手紙の良さは私も分かる».
?メールを{残|のこ}すことについて、{二人|ふたり}の{考|かんが}えはどう{違|ちが}うか。 // Aは{残|のこ}りにくい、Bは{保存|ほぞん}できると{考|かんが}えている // Aは{保存|ほぞん}できる、Bは{残|のこ}りにくいと{考|かんが}えている // {二人|ふたり}とも{残|のこ}らないと{考|かんが}えている // {二人|ふたり}とも{残|のこ}す{必要|ひつよう}はないと{考|かんが}えている // A: «メールだったら、きっと残っていなかった»; B: «保存しておける».
#L // {町|まち}の{写真|しゃしん}コンテスト // Concurso de fotos de la ciudad
【{募集|ぼしゅう}】あなたの{目|め}で{見|み}た{町|まち}の{写真|しゃしん}を{送|おく}ってください。テーマは「{朝|あさ}になる{前|まえ}に」です。{選|えら}ばれた{作品|さくひん}は{来月号|らいげつごう}に{載|の}せ、{一月|いちがつ}に{駅|えき}で{展示|てんじ}します。 // [Convocatoria] Envíanos fotos de la ciudad vista con tus ojos. El tema es «Antes de que amanezca». Las obras elegidas se publicarán en el próximo número y se expondrán en la estación en enero.
【{応募|おうぼ}できる{人|ひと}】{写真|しゃしん}を{仕事|しごと}にしていない{人|ひと}なら、{年齢|ねんれい}や{国籍|こくせき}に{関係|かんけい}なく{応募|おうぼ}できます。{十八歳|じゅうはっさい}{未満|みまん}の{方|かた}は、{保護者|ほごしゃ}の{許可|きょか}が{必要|ひつよう}です。 // [Quién puede participar] Cualquiera que no se dedique profesionalmente a la fotografía, sin importar edad ni nacionalidad. Los menores de dieciocho años necesitan permiso de su padre, madre o tutor.
【{作品|さくひん}】{一人|ひとり}{三枚|さんまい}まで。この{一年|いちねん}の{間|あいだ}に{自分|じぶん}で{撮|と}ったもので、ほかのコンテストに{出|だ}していないものに{限|かぎ}ります。{人|ひと}の{顔|かお}が{分|わ}かる{場合|ばあい}は、{必|かなら}ず{本人|ほんにん}の{許可|きょか}をもらってください。{明|あか}るさの{調整|ちょうせい}はかまいませんが、{写|うつ}っているものを{消|け}したり、{加|くわ}えたりしてはいけません。 // [Obras] Tres por persona como máximo. Solo fotos hechas por uno mismo en el último año y no presentadas a otro concurso. Si se reconoce la cara de alguien, hay que pedirle permiso. Se puede ajustar el brillo, pero no borrar ni añadir elementos.
【{応募|おうぼ}{方法|ほうほう}】ホームページから{送|おく}ってください。{郵便|ゆうびん}では{受|う}け{付|つ}けません。{作品|さくひん}と{一緒|いっしょ}に、{撮|と}った{場所|ばしょ}と、{写真|しゃしん}についての{説明|せつめい}を{百字|ひゃくじ}{以内|いない}で{書|か}いてください。 // [Cómo participar] Envíalas desde la página web. No se admiten por correo postal. Junto con la obra, indica el lugar y una explicación de la foto de cien caracteres como máximo.
【{締|し}め{切|き}り】{十一月|じゅういちがつ}{三十日|さんじゅうにち}（{日|にち}）{午後|ごご}{六時|ろくじ}。{結果|けっか}は{十二月|じゅうにがつ}{十日|とおか}までに、{選|えら}ばれた{方|かた}だけにメールでお{知|し}らせします。なお、{送|おく}っていただいた{写真|しゃしん}はお{返|かえ}しできません。 // [Plazo] Domingo 30 de noviembre, seis de la tarde. El resultado se comunicará por correo antes del 10 de diciembre, solo a las personas elegidas. Las fotos enviadas no se devuelven.
【{賞|しょう}】{最優秀賞|さいゆうしゅうしょう}（{一名|いちめい}）{五万円|ごまんえん}　／　{編集部|へんしゅうぶ}{賞|しょう}（{三名|さんめい}）{一万円|いちまんえん}　／　{参加|さんか}{賞|しょう}（{全員|ぜんいん}）{特製|とくせい}カード // [Premios] Mejor foto (1 persona), 50 000 yenes / Premio de la redacción (3), 10 000 yenes / Premio de participación (todos), postal especial
?{応募|おうぼ}できるのはどの{人|ひと}か。 // {趣味|しゅみ}で{写真|しゃしん}を{撮|と}る{留学生|りゅうがくせい} // {結婚式|けっこんしき}の{写真|しゃしん}を{撮|と}る{仕事|しごと}の{人|ひと} // {親|おや}に{話|はな}していない{高校生|こうこうせい}（{十六歳|じゅうろくさい}） // {五枚|ごまい}{送|おく}りたい{会社員|かいしゃいん} // Quedan fuera los profesionales, los menores sin permiso y quien envíe más de tres.
?してもいいことはどれか。 // {写真|しゃしん}を{少|すこ}し{明|あか}るくする // {後|うし}ろの{看板|かんばん}を{消|け}す // {三年前|さんねんまえ}の{写真|しゃしん}を{出|だ}す // {郵便|ゆうびん}で{送|おく}る // «明るさの調整はかまいません». Borrar elementos, no; y las fotos, del último año.
?{十二月|じゅうにがつ}{十一日|じゅういちにち}になっても{連絡|れんらく}がない。これはどういうことか。 // {選|えら}ばれなかった // {結果|けっか}がまだ{決|き}まっていない // {写真|しゃしん}が{届|とど}いていない // {郵便|ゆうびん}で{知|し}らせが{来|く}る // Solo avisan a los elegidos y como tarde el día 10.
?{写真|しゃしん}と{一緒|いっしょ}に{送|おく}らなければならないものは{何|なに}か。 // {場所|ばしょ}と{短|みじか}い{説明|せつめい} // {本人|ほんにん}の{顔|かお}{写真|しゃしん} // {国籍|こくせき}と{年齢|ねんれい} // {返信|へんしん}{用|よう}の{封筒|ふうとう} // «撮った場所と、写真についての説明を百字以内で».
@4
#E // {商店街|しょうてんがい}の{会議|かいぎ} // La reunión de la galería comercial
Comerciante: {本日|ほんじつ}はお{忙|いそが}しいところ、お{集|あつ}まりいただきありがとうございます。{早速|さっそく}ですが、この{一年|いちねん}でまた{四軒|よんけん}が{店|みせ}を{閉|し}めました。この{商店街|しょうてんがい}も、シャッターが{下|お}りたままの{店|みせ}が{全体|ぜんたい}の{三割|さんわり}を{超|こ}えています。 // Gracias por venir pese a lo ocupados que están. Voy al grano: en este último año han cerrado otros cuatro comercios. En nuestra galería, los locales con la persiana bajada superan ya el treinta por ciento.
Vendedor: {駅前|えきまえ}に{大型店|おおがたてん}ができたせいだと{言|い}う{人|ひと}もいますが、それだけではないと{思|おも}うんですよ。うちの{店|みせ}に{限|かぎ}って{言|い}えば、{客|きゃく}が{減|へ}り{始|はじ}めたのは{大型店|おおがたてん}ができる{二年|にねん}も{前|まえ}からですから。 // Hay quien le echa la culpa al gran centro comercial de delante de la estación, pero no creo que sea solo eso. En lo que respecta a mi puesto, la clientela empezó a bajar dos años antes de que lo abrieran.
Comerciante: では、{何|なに}が{原因|げんいん}だとお{考|かんが}えですか。 // Entonces, ¿a qué cree que se debe?
Vendedor: {店|みせ}の{人間|にんげん}が{年|とし}を{取|と}って、{昔|むかし}からの{客|きゃく}の{顔|かお}しか{見|み}ていなかったんじゃないかと。{若|わか}い{人|ひと}にしてみれば、{入|はい}りにくい{場所|ばしょ}になっていたのかもしれません。 // A que los comerciantes nos hemos hecho mayores y solo mirábamos a los clientes de siempre. Para la gente joven, quizá se había convertido en un sitio donde da reparo entrar.
Chica: あの、よろしいですか。{私|わたし}は{大学|だいがく}で{町|まち}づくりを{勉強|べんきょう}しているんですが、{友人|ゆうじん}に{聞|き}くと、「{商店街|しょうてんがい}が{嫌|きら}いなわけじゃない。ただ、{何|なに}を{買|か}えばいいか{分|わ}からない」と{言|い}うんです。 // Perdonen, ¿puedo? Yo estudio urbanismo en la universidad y, cuando pregunto a mis amigos, dicen: «No es que no nos guste la galería. Es que no sabemos qué comprar».
Comerciante: なるほど。{値段|ねだん}の{問題|もんだい}ではないわけですね。それなら、{安売|やすう}りをしたところで、あまり{効果|こうか}は{期待|きたい}できませんね。 // Ya veo. O sea, que no es cuestión de precio. En ese caso, por mucho que hagamos rebajas, no cabe esperar gran cosa.
Chica: ええ。ですから、{対策|たいさく}を{決|き}めるに{先|さき}{立|た}って、まずアンケートをしてみてはいかがでしょうか。{来|き}ている{人|ひと}だけでなく、{来|こ}ない{人|ひと}にも{聞|き}くんです。 // Eso es. Por eso, antes de decidir las medidas, ¿por qué no hacemos primero una encuesta? Preguntando no solo a quienes vienen, sino también a quienes no vienen.
Vendedor: {来|こ}ない{人|ひと}に、ですか。それは{面白|おもしろ}い。でも、{来|こ}ない{人|ひと}にどうやって{聞|き}くんです？ // ¿A quienes no vienen? Qué interesante. Pero ¿cómo se le pregunta a quien no viene?
Chica: {駅|えき}と{大学|だいがく}で{配|くば}ろうと{思|おも}っています。{友人|ゆうじん}たちも{手伝|てつだ}ってくれるそうです。{一週間|いちしゅうかん}もあれば、{五百人分|ごひゃくにんぶん}ぐらいは{集|あつ}まるはずです。 // Pienso repartirla en la estación y en la universidad. Mis amigos también van a ayudar. En una semana deberíamos reunir unas quinientas respuestas.
Comerciante: {分|わ}かりました。では、{対策|たいさく}の{話|はなし}は{結果|けっか}が{出|で}てからにしましょう。{質問|しつもん}の{内容|ないよう}は、{私|わたし}のほうで{案|あん}を{作|つく}って、{明日中|あしたじゅう}にお{送|おく}りします。 // De acuerdo. Dejemos entonces las medidas para cuando tengamos los resultados. Yo prepararé un borrador de las preguntas y se lo mandaré mañana.
?{客|きゃく}が{減|へ}った{原因|げんいん}について、{大型店|おおがたてん}について{話|はな}した{男|おとこ}の{人|ひと}はどう{考|かんが}えているか。 // {昔|むかし}からの{客|きゃく}だけを{大切|たいせつ}にしてきたこと // {大型店|おおがたてん}の{値段|ねだん}が{安|やす}すぎること // {駅|えき}から{遠|とお}くて{不便|ふべん}なこと // {安売|やすう}りをしなかったこと // «昔からの客の顔しか見ていなかったんじゃないかと». Lo del centro comercial no le convence: la bajada empezó dos años antes.
?{大学生|だいがくせい}の{友人|ゆうじん}は{商店街|しょうてんがい}をどう{思|おも}っているか。 // {何|なに}を{買|か}えばいいか{分|わ}からない // {値段|ねだん}が{高|たか}くて{買|か}えない // {雰囲気|ふんいき}が{嫌|きら}いで{行|い}きたくない // {店|みせ}が{閉|し}まっていて{買|か}えない // «商店街が嫌いなわけじゃない。ただ、何を買えばいいか分からない».
?アンケートはどんな{人|ひと}に{答|こた}えてもらうか。 // {商店街|しょうてんがい}に{来|く}る{人|ひと}と{来|こ}ない{人|ひと}の{両方|りょうほう} // {商店街|しょうてんがい}で{買|か}い{物|もの}をした{人|ひと}だけ // {商店街|しょうてんがい}で{店|みせ}を{開|ひら}いている{人|ひと} // {大型店|おおがたてん}で{働|はたら}いている{人|ひと} // «来ている人だけでなく、来ない人にも聞くんです».
?{商店街|しょうてんがい}の{代表|だいひょう}は、このあとまず{何|なに}をするか。 // {質問|しつもん}の{案|あん}を{作|つく}る // {駅|えき}でアンケートを{配|くば}る // {安売|やすう}りの{準備|じゅんび}をする // {対策|たいさく}を{決|き}める // «質問の内容は、私のほうで案を作って». Repartirla les toca a los estudiantes; las medidas vendrán después.
#E // {専門家|せんもんか}の{助言|じょげん} // El consejo del experto
Comerciante: お{忙|いそが}しいところ{恐|おそ}れ{入|い}ります。アンケートの{結果|けっか}をご{覧|らん}になって、いかがでしたか。 // Disculpe la molestia. ¿Qué le han parecido los resultados de la encuesta?
Experto: {大変|たいへん}{興味深|きょうみぶか}く{拝見|はいけん}しました。ただ、{一|ひと}つ{気|き}になったことがあります。{商店街|しょうてんがい}の{皆|みな}さんは、「{来|こ}ない{理由|りゆう}」ばかりを{読|よ}んでいらっしゃいませんか。 // Los he leído con mucho interés. Solo me ha llamado la atención una cosa: ¿no estarán leyendo ustedes únicamente los motivos por los que la gente no viene?
Comerciante: それはまあ、{悪|わる}いところを{直|なお}さないことには、{客|きゃく}は{増|ふ}えませんから。 // Bueno, es que si no corregimos lo que está mal, la clientela no va a aumentar.
Experto: お{気持|きも}ちは{分|わ}かります。しかし、{私|わたし}はこれまで{三十|さんじゅう}{以上|いじょう}の{商店街|しょうてんがい}を{見|み}てきましたが、{短所|たんしょ}を{直|なお}して{成功|せいこう}した{例|れい}は、{実|じつ}はほとんどないんです。{駐車場|ちゅうしゃじょう}を{作|つく}っても、{大型店|おおがたてん}の{広|ひろ}さにはかないません。 // Le entiendo. Pero he visto más de treinta galerías comerciales, y apenas conozco casos que hayan salido adelante corrigiendo sus defectos. Aunque hagan un aparcamiento, no podrán competir con el tamaño de un gran centro comercial.
Comerciante: では、どうすればいいんでしょうか。 // Entonces, ¿qué deberíamos hacer?
Experto: {八|はち}ページの、{自由|じゆう}に{書|か}いてもらった{欄|らん}を{見|み}てください。「{魚|さかな}の{焼|や}き{方|かた}を{教|おし}えてもらって、{料理|りょうり}が{好|す}きになった」。こういう{声|こえ}が{四十件|よんじゅっけん}{以上|いじょう}あるんです。{大型店|おおがたてん}のアンケートには、まず{出|で}てこない{言葉|ことば}ですよ。 // Mire la página ocho, el apartado de comentarios libres. «Me enseñaron a asar el pescado y le cogí gusto a cocinar». Hay más de cuarenta opiniones como esta. Son palabras que difícilmente aparecerían en la encuesta de un gran centro comercial.
Comerciante: そんなことは、{私|わたし}どもには{当|あ}たり{前|まえ}すぎて、{気|き}にも{留|と}めていませんでした。 // Para nosotros es algo tan normal que ni nos habíamos fijado.
Experto: そこなんです。{当|あ}たり{前|まえ}だと{思|おも}っていることにこそ{価値|かち}がある。{売|う}っているのは{魚|さかな}ではなくて、{魚屋|さかなや}さんの{知識|ちしき}なんですよ。それを{目|め}に{見|み}える{形|かたち}にしてはどうでしょう。 // Ahí está la clave. Precisamente lo que dan por sentado es lo que tiene valor. Lo que venden no es pescado, sino los conocimientos del pescadero. ¿Por qué no darle una forma visible?
Comerciante: たとえば、{店|みせ}の{人間|にんげん}が{教|おし}える{教室|きょうしつ}のようなものですか。 // ¿Por ejemplo, algo así como clases dadas por los propios comerciantes?
Experto: ええ。それも、{大|おお}きな{行事|ぎょうじ}にする{必要|ひつよう}はありません。{十人|じゅうにん}も{集|あつ}まれば{十分|じゅうぶん}です。{無理|むり}をすると{続|つづ}きませんから。{続|つづ}けることが{何|なに}より{大事|だいじ}なんです。 // Sí. Y tampoco hace falta convertirlo en un gran acontecimiento. Con que se junten diez personas, basta. Si se fuerzan, no durará. Y lo más importante es que dure.
?{専門家|せんもんか}は、{商店街|しょうてんがい}の{人|ひと}たちのアンケートの{読|よ}み{方|かた}をどう{思|おも}っているか。 // {悪|わる}い{点|てん}にばかり{注目|ちゅうもく}している // {若|わか}い{人|ひと}の{意見|いけん}を{無視|むし}している // {数字|すうじ}を{細|こま}かく{見|み}すぎている // {自分|じぶん}たちに{都合|つごう}よく{読|よ}んでいる // «「来ない理由」ばかりを読んでいらっしゃいませんか».
?{専門家|せんもんか}によると、{短所|たんしょ}を{直|なお}す{方法|ほうほう}はどうか。 // うまくいった{例|れい}がほとんどない // {時間|じかん}はかかるが{必|かなら}ず{成功|せいこう}する // {三十|さんじゅう}{以上|いじょう}の{商店街|しょうてんがい}で{成功|せいこう}した // {大型店|おおがたてん}にも{勝|か}つことができる // «短所を直して成功した例は、実はほとんどないんです». Treinta son las galerías que ha visto, no los éxitos.
?{専門家|せんもんか}が{考|かんが}えるこの{商店街|しょうてんがい}の{価値|かち}とは{何|なに}か。 // {店|みせ}の{人|ひと}が{持|も}っている{知識|ちしき} // {魚|さかな}の{新鮮|しんせん}さと{安|やす}さ // {広|ひろ}い{駐車場|ちゅうしゃじょう} // {長|なが}い{歴史|れきし}のある{建物|たてもの} // «売っているのは魚ではなくて、魚屋さんの知識なんですよ».
?{教室|きょうしつ}を{開|ひら}くとき、{専門家|せんもんか}が{一番|いちばん}{大切|たいせつ}だと{言|い}っていることは{何|なに}か。 // {小|ちい}さくても{長|なが}く{続|つづ}けること // できるだけ{人|ひと}を{多|おお}く{集|あつ}めること // {有名|ゆうめい}な{先生|せんせい}を{呼|よ}ぶこと // {大型店|おおがたてん}と{協力|きょうりょく}すること // «続けることが何より大事なんです». Con diez personas basta.
#E // {空|あ}き{店舗|てんぽ}を{借|か}りる // Alquilar un local vacío
Chica: {突然|とつぜん}お{電話|でんわ}を{差|さ}し{上|あ}げて{申|もう}し{訳|わけ}ありませんでした。{商店街|しょうてんがい}の、{元|もと}の{傘|かさ}{屋|や}さんのことで、ご{相談|そうだん}がありまして。 // Perdone que la llamara tan de repente. Quería hablar con usted de la antigua paragüería de la galería.
Señora: ああ、あの{店|みせ}ね。{夫|おっと}が{亡|な}くなって、もう{六年|ろくねん}{閉|し}めたままなのよ。{貸|か}してほしいという{話|はなし}はこれまでにも{何度|なんど}かあったけれど、{全部|ぜんぶ}{断|ことわ}ってきたの。 // Ah, esa tienda. Desde que murió mi marido lleva ya seis años cerrada. Me han pedido alquilarla varias veces, pero siempre me he negado.
Chica: {差|さ}し{支|つか}えなければ、{理由|りゆう}を{伺|うかが}ってもよろしいですか。 // Si no es indiscreción, ¿puedo preguntarle por qué?
Señora: お{金|かね}の{問題|もんだい}じゃないの。みんな、{中|なか}を{全部|ぜんぶ}{壊|こわ}して{新|あたら}しくしたいと{言|い}うのよ。{便利|べんり}になるのは{分|わ}かっているけど、{夫|おっと}の{仕事場|しごとば}がなくなってしまうようで、つらくてね。 // No es cuestión de dinero. Todos dicen que quieren tirar el interior y hacerlo nuevo. Ya sé que quedaría más práctico, pero es como si desapareciera el taller de mi marido, y me duele.
Chica: そうでしたか。{実|じつ}は{私|わたし}たち、{壊|こわ}すどころか、あの{作業|さぎょう}{台|だい}をそのまま{使|つか}わせていただきたいと{思|おも}っているんです。 // Ya veo. En realidad, nosotros, lejos de tirar nada, querríamos usar aquel banco de trabajo tal como está.
Señora: まあ、{作業|さぎょう}{台|だい}を？　あんな{古|ふる}いものを、{何|なに}に{使|つか}うの。 // ¡Vaya! ¿El banco de trabajo? ¿Y para qué queréis algo tan viejo?
Chica: {傘|かさ}や{靴|くつ}の{修理|しゅうり}を{習|なら}える{場所|ばしょ}にしたいんです。{月|つき}に{二回|にかい}、{職人|しょくにん}さんに{来|き}ていただいて。{昔|むかし}、ご{主人|しゅじん}に{傘|かさ}を{直|なお}してもらったという{人|ひと}が、アンケートに{何人|なんにん}もいらっしゃいました。 // Queremos que sea un sitio donde aprender a reparar paraguas y zapatos, con un artesano que venga dos veces al mes. En la encuesta había varias personas que contaban que su marido les arregló un paraguas.
Señora: あの{人|ひと}のことを、{覚|おぼ}えていてくれた{人|ひと}がいたのね……。それを{聞|き}いたら、{断|ことわ}るわけにはいかないわ。 // Así que había gente que se acordaba de él... Después de oír eso, no puedo negarme.
Chica: ありがとうございます！　{家賃|やちん}は、{多|おお}くはお{支払|しはら}いできないのですが……。 // ¡Muchísimas gracias! En cuanto al alquiler, no podemos pagar mucho...
Señora: {最初|さいしょ}の{一年|いちねん}は{要|い}らないわ。その{代|か}わり、{一|ひと}つだけ{条|じょう}{件|けん}があるの。{入|い}り{口|ぐち}の{看板|かんばん}は{外|はず}さないでちょうだい。それさえ{守|まも}ってくれれば、あとは{任|まか}せます。 // El primer año no hace falta. A cambio, solo pongo una condición: no quitéis el letrero de la entrada. Con que cumpláis eso, lo demás lo dejo en vuestras manos.
?{女|おんな}の{人|ひと}がこれまで{店|みせ}を{貸|か}さなかったのはなぜか。 // {夫|おっと}の{仕事場|しごとば}を{壊|こわ}されたくなかったから // {家賃|やちん}が{安|やす}すぎたから // {自分|じぶん}で{店|みせ}を{続|つづ}けたかったから // {借|か}りたい{人|ひと}がいなかったから // «中を全部壊して新しくしたいと言うのよ... つらくてね». Peticiones sí había habido, y no era por dinero.
?{学生|がくせい}たちは{店|みせ}をどのように{使|つか}うつもりか。 // {物|もの}の{直|なお}し{方|かた}を{習|なら}う{場所|ばしょ}にする // {新|あたら}しい{傘|かさ}を{売|う}る{店|みせ}にする // {中|なか}を{壊|こわ}して{喫茶店|きっさてん}にする // {古|ふる}い{道具|どうぐ}を{展示|てんじ}する{場所|ばしょ}にする // «傘や靴の修理を習える場所にしたいんです».
?{女|おんな}の{人|ひと}の{気持|きも}ちが{変|か}わったのはなぜか。 // {夫|おっと}を{覚|おぼ}えている{人|ひと}がいると{知|し}ったから // {高|たか}い{家賃|やちん}をもらえると{聞|き}いたから // {職人|しょくにん}が{毎日|まいにち}{来|く}ると{聞|き}いたから // {商店街|しょうてんがい}の{代表|だいひょう}に{頼|たの}まれたから // «あの人のことを、覚えていてくれた人がいたのね……».
?{店|みせ}を{借|か}りる{条|じょう}{件|けん}は{何|なに}か。 // {看板|かんばん}をそのまま{残|のこ}すこと // {一年|いちねん}で{店|みせ}を{返|かえ}すこと // {家賃|やちん}を{毎月|まいつき}{払|はら}うこと // {作業|さぎょう}{台|だい}を{新|あたら}しくすること // «入り口の看板は外さないでちょうだい». El primer año ni siquiera hay alquiler.
#E // {商店街|しょうてんがい}からの{中継|ちゅうけい} // En directo desde la galería
Reportera: こちら{大阪|おおさか}の{商店街|しょうてんがい}です。{平日|へいじつ}の{昼間|ひるま}にもかかわらず、ご{覧|らん}のとおり{大変|たいへん}なにぎわいです。{半年|はんとし}{前|まえ}には{三割|さんわり}{以上|いじょう}の{店|みせ}が{閉|し}まっていたとは、とても{思|おも}えません。 // Les hablamos desde una galería comercial de Osaka. Pese a ser un mediodía entre semana, como pueden ver está abarrotada. Cuesta creer que hace medio año más del treinta por ciento de los locales estuviera cerrado.
Reportera: {人気|にんき}を{集|あつ}めているのが、{店|みせ}の{人|ひと}が{先生|せんせい}になる「{百円|ひゃくえん}{教室|きょうしつ}」です。{魚|さかな}のさばき{方|かた}、{包丁|ほうちょう}の{研|と}ぎ{方|かた}、{値切|ねぎ}り{方|かた}まで、{今月|こんげつ}だけで{二十|にじゅう}もの{教室|きょうしつ}が{開|ひら}かれています。{早速|さっそく}、{先生|せんせい}の{一人|ひとり}に{伺|うかが}います。 // El gran éxito son las «clases a cien yenes», en las que los comerciantes hacen de profesores. Desde limpiar pescado o afilar cuchillos hasta regatear: solo este mes hay nada menos que veinte clases. Vamos a hablar con uno de los profesores.
Vendedor: {最初|さいしょ}は「{俺|おれ}に{教|おし}えられることなんかない」って{断|ことわ}ったんですよ。ところがやってみたら、こっちのほうが{楽|たの}しくなっちゃって。{今|いま}では、{店|みせ}を{閉|し}めた{後|あと}に{話|はな}す{内容|ないよう}を{考|かんが}えるのが{日課|にっか}です。 // Al principio me negué: «Yo no tengo nada que enseñar». Pero, al probar, el que acabó disfrutando fui yo. Ahora, pensar qué voy a contar después de cerrar el puesto es mi rutina diaria.
Reportera: {売|う}り{上|あ}げにも{影響|えいきょう}はありましたか。 // ¿Se ha notado también en las ventas?
Vendedor: {正直|しょうじき}に{言|い}うと、{急|きゅう}に{増|ふ}えたわけじゃありません。ただ、「この{前|まえ}{習|なら}ったとおりに{作|つく}ってみたよ」と{声|こえ}をかけてくれる{人|ひと}が{増|ふ}えました。そういう{人|ひと}は、また{来|き}てくれるんです。 // Si le soy sincero, no es que hayan subido de golpe. Pero cada vez más gente me dice: «Lo hice tal como me enseñaste el otro día». Y esas personas vuelven.
Reportera: {代表|だいひょう}の{方|かた}にもお{話|はなし}を{伺|うかが}いましょう。{成功|せいこう}の{理由|りゆう}は{何|なん}でしょうか。 // Hablemos también con el presidente. ¿Cuál es la clave del éxito?
Comerciante: {成功|せいこう}と{言|い}うにはまだ{早|はや}いですよ。{閉|し}まっている{店|みせ}は、まだ{十軒|じゅっけん}もあります。ただ、{一|ひと}つだけ{言|い}えるのは、{客|きゃく}を{増|ふ}やそうとするのをやめたことですね。 // Es pronto para hablar de éxito. Todavía hay diez locales cerrados. Pero sí puedo decir una cosa: dejamos de intentar aumentar la clientela.
Reportera: {増|ふ}やそうとするのをやめた、とおっしゃいますと？ // ¿Que dejaron de intentarlo? ¿A qué se refiere?
Comerciante: {数|かず}を{追|お}いかけているうちは、{一人|ひとり}{一人|ひとり}の{顔|かお}が{見|み}えていなかったんです。{今日|きょう}{来|き}てくれた{一人|ひとり}に、また{来|き}たいと{思|おも}ってもらう。それだけを{考|かんが}えるようにしたら、いつの{間|ま}にか{人|ひと}が{増|ふ}えていました。 // Mientras perseguíamos las cifras, no veíamos la cara de cada persona. Que quien ha venido hoy quiera volver: empezamos a pensar solo en eso y, sin darnos cuenta, había más gente.
Reportera: {目|め}の{前|まえ}の{一人|ひとり}を{大切|たいせつ}に。{商売|しょうばい}に{限|かぎ}らず、{心|こころ}に{留|と}めておきたい{言葉|ことば}です。{以上|いじょう}、{大阪|おおさか}からお{伝|つた}えしました。 // Cuidar a la persona que tenemos delante. Unas palabras para recordar, y no solo en los negocios. Les hemos informado desde Osaka.
?「{百円|ひゃくえん}{教室|きょうしつ}」とはどんなものか。 // {店|みせ}の{人|ひと}が{自分|じぶん}の{知識|ちしき}や{技術|ぎじゅつ}を{教|おし}える // {大学生|だいがくせい}が{店|みせ}の{人|ひと}に{経営|けいえい}を{教|おし}える // {百円|ひゃくえん}の{品物|しなもの}の{作|つく}り{方|かた}を{教|おし}える // {有名|ゆうめい}な{料理人|りょうりにん}が{魚|さかな}{料理|りょうり}を{教|おし}える // «店の人が先生になる».
?{先生|せんせい}になった{男|おとこ}の{人|ひと}は、{教室|きょうしつ}を{始|はじ}めてどう{変|か}わったか。 // {教|おし}えることを{楽|たの}しむようになった // {売|う}り{上|あ}げが{急|きゅう}に{増|ふ}えて{忙|いそが}しくなった // {店|みせ}を{早|はや}く{閉|し}めて{休|やす}むようになった // {人|ひと}に{習|なら}いに{行|い}くようになった // «こっちのほうが楽しくなっちゃって». De las ventas dice que no subieron de golpe.
?{代表|だいひょう}は{現在|げんざい}の{商店街|しょうてんがい}をどう{見|み}ているか。 // まだ{成功|せいこう}したとは{言|い}えない // もう{何|なに}も{問題|もんだい}はない // {以前|いぜん}より{悪|わる}くなっている // {店|みせ}が{多|おお}すぎて{困|こま}っている // «成功と言うにはまだ早いですよ»: quedan diez locales cerrados.
?{代表|だいひょう}が{大切|たいせつ}だと{考|かんが}えていることは{何|なに}か。 // {来|き}てくれた{人|ひと}にまた{来|き}たいと{思|おも}わせること // {客|きゃく}の{数|かず}を{毎日|まいにち}{正確|せいかく}に{数|かぞ}えること // テレビで{商店街|しょうてんがい}を{宣伝|せんでん}すること // {新|あたら}しい{客|きゃく}をどんどん{呼|よ}ぶこと // Dejaron de perseguir cifras: «今日来てくれた一人に、また来たいと思ってもらう».
#L // アンケートの{結果|けっか} // Los resultados de la encuesta
{商店街|しょうてんがい}では{先月|せんげつ}、{駅|えき}と{大学|だいがく}、そして{商店街|しょうてんがい}の{中|なか}の{三|さん}か{所|しょ}でアンケートを{行|おこな}い、{五百二十人|ごひゃくにじゅうにん}から{回答|かいとう}を{得|え}た。そのうち、「この{一年|いちねん}に{一度|いちど}も{商店街|しょうてんがい}で{買|か}い{物|もの}をしていない」と{答|こた}えた{人|ひと}は{三百人|さんびゃくにん}に{上|のぼ}った。 // El mes pasado la galería realizó una encuesta en tres lugares —la estación, la universidad y la propia galería— y obtuvo respuesta de 520 personas. De ellas, hasta 300 contestaron que no habían comprado allí ni una sola vez en el último año.
{買|か}い{物|もの}をしない{理由|りゆう}として{最|もっと}も{多|おお}かったのは、{予想|よそう}に{反|はん}して「{値段|ねだん}が{高|たか}い」ではなく、「{店|みせ}に{入|はい}りにくい」であった。「{入|はい}ったら{買|か}わなければならない{気|き}がする」「{店|みせ}の{人|ひと}が{知|し}り{合|あ}いとばかり{話|はな}している」といった{意見|いけん}が{目立|めだ}つ。「{値段|ねだん}が{高|たか}い」は{四番目|よんばんめ}にすぎなかった。 // El motivo más citado para no comprar, contra lo previsto, no fue «es caro», sino «da reparo entrar en las tiendas». Destacan opiniones como «siento que si entro tengo que comprar» o «el personal solo habla con sus conocidos». «Es caro» quedó apenas en cuarto lugar.
{一方|いっぽう}、よく{買|か}い{物|もの}をする{人|ひと}に{理由|りゆう}を{尋|たず}ねると、「{店|みせ}の{人|ひと}と{話|はな}せるから」が{一位|いちい}だった。つまり、ある{人|ひと}にとっての{魅力|みりょく}が、{別|べつ}の{人|ひと}にとっては{壁|かべ}になっているわけである。 // En cambio, al preguntar por qué a quienes compran a menudo, la primera respuesta fue «porque puedo hablar con la gente de la tienda». Es decir, lo que para unos es un atractivo, para otros es un muro.
この{結果|けっか}を{受|う}けて、「{店員|てんいん}はあまり{客|きゃく}に{話|はな}しかけないほうがいい」と{考|かんが}えるのは{早|はや}すぎるだろう。{会話|かいわ}を{減|へ}らせば、{確|たし}かに{初|はじ}めての{客|きゃく}は{入|はい}りやすくなるかもしれない。しかしそれでは、{今|いま}{来|き}ている{客|きゃく}が{商店街|しょうてんがい}を{選|えら}ぶ{理由|りゆう}まで{失|うしな}われかねない。 // Sería precipitado concluir de estos resultados que «es mejor que el personal apenas hable a los clientes». Si se reduce la conversación, puede que a los nuevos les resulte más fácil entrar. Pero así se corre el riesgo de perder también la razón por la que los clientes actuales eligen la galería.
{必要|ひつよう}なのは、{会話|かいわ}をなくすことではなく、{初|はじ}めての{人|ひと}にも{会話|かいわ}に{加|くわ}わるきっかけを{作|つく}ることではないか。たとえば、{入|い}り{口|ぐち}に「{見|み}るだけでもどうぞ」と{書|か}くだけで、{入|はい}りやすさはずいぶん{違|ちが}うはずだ。 // ¿No será que lo necesario no es eliminar la conversación, sino crear ocasiones para que también los nuevos se sumen a ella? Con solo escribir en la entrada «Pase, aunque sea solo a mirar», la cosa cambiaría mucho.
なお、{回答者|かいとうしゃ}の{約|やく}{六割|ろくわり}は{三十歳|さんじゅっさい}{未満|みまん}であり、{高齢者|こうれいしゃ}の{意見|いけん}は{十分|じゅうぶん}に{集|あつ}められなかった。{今回|こんかい}の{結果|けっか}だけで{町|まち}{全体|ぜんたい}の{意見|いけん}を{判断|はんだん}することはできない、という{点|てん}にも{注意|ちゅうい}が{必要|ひつよう}である。 // Cabe señalar que cerca del sesenta por ciento de quienes respondieron tenía menos de treinta años, y no se recogió suficientemente la opinión de las personas mayores. Conviene tener presente que estos resultados, por sí solos, no permiten juzgar la opinión de toda la ciudad.
?{買|か}い{物|もの}をしない{理由|りゆう}について、{結果|けっか}はどうだったか。 // {店|みせ}に{入|はい}りにくいという{答|こた}えが{最|もっと}も{多|おお}かった // {値段|ねだん}が{高|たか}いという{答|こた}えが{最|もっと}も{多|おお}かった // {予想|よそう}したとおりの{結果|けっか}になった // {店員|てんいん}が{親切|しんせつ}すぎるという{答|こた}えが{多|おお}かった // «予想に反して「値段が高い」ではなく、「店に入りにくい」であった».
?「{壁|かべ}になっている」とあるが、{何|なに}が{壁|かべ}になっているのか。 // {店|みせ}の{人|ひと}と{客|きゃく}との{会話|かいわ} // {商品|しょうひん}の{値段|ねだん}の{高|たか}さ // {商店街|しょうてんがい}の{場所|ばしょ}の{遠|とお}さ // {客|きゃく}の{年齢|ねんれい}の{違|ちが}い // Lo que atrae a los habituales («店の人と話せるから») es lo que frena a los demás.
?{筆者|ひっしゃ}は、どうすべきだと{考|かんが}えているか。 // {初|はじ}めての{人|ひと}も{話|はなし}に{入|はい}りやすくする // {客|きゃく}にはなるべく{話|はな}しかけない // {知|し}り{合|あ}いの{客|きゃく}だけを{大切|たいせつ}にする // {商品|しょうひん}の{値段|ねだん}をもっと{下|さ}げる // «初めての人にも会話に加わるきっかけを作ることではないか».
?このアンケートの{問題|もんだい}{点|てん}は{何|なに}か。 // {高齢者|こうれいしゃ}の{答|こた}えが{少|すく}なかったこと // {若|わか}い{人|ひと}が{答|こた}えてくれなかったこと // {商店街|しょうてんがい}の{中|なか}だけで{行|い}ったこと // {答|こた}えた{人|ひと}の{数|かず}を{数|かぞ}えていないこと // «高齢者の意見は十分に集められなかった»: el sesenta por ciento tenía menos de treinta años.
#L // {何|なに}も{買|か}わない{客|きゃく} // El cliente que no compra nada
{学生|がくせい}のころ、{私|わたし}は{近所|きんじょ}の{古|ふる}{本屋|ほんや}に{毎日|まいにち}のように{通|かよ}っていた。{通|かよ}っていたといっても、{買|か}うことはめったになかった。{金|かね}がなかったのである。{棚|たな}の{前|まえ}に{立|た}って{一時間|いちじかん}ほど{読|よ}み、{何|なに}も{買|か}わずに{出|で}ていく。{店|みせ}にとって、これほど{迷惑|めいわく}な{客|きゃく}もいなかっただろう。 // De estudiante iba casi a diario a una librería de viejo del barrio. Digo que iba, pero rara vez compraba: no tenía dinero. Me plantaba ante la estantería, leía cosa de una hora y me marchaba sin comprar nada. Para la librería no habría cliente más molesto.
ところが、{店|みせ}の{主人|しゅじん}は{一度|いちど}も{嫌|いや}な{顔|かお}をしなかった。それどころか、ある{日|ひ}、{私|わたし}がいつも{立|た}つ{場所|ばしょ}に、{小|ちい}さないすが{置|お}いてあった。「ほかのお{客|きゃく}さんの{邪魔|じゃま}になるから」と{主人|しゅじん}は{言|い}ったが、その{店|みせ}に{客|きゃく}が{三人|さんにん}{以上|いじょう}いるところなど、{私|わたし}は{見|み}たことがなかった。 // Sin embargo, el dueño no me puso mala cara ni una vez. Es más, un día, en el sitio donde yo me colocaba siempre, había una sillita. «Es que estorbas a los demás clientes», dijo; pero yo jamás había visto en aquella tienda a más de dos personas.
やがて{就職|しゅうしょく}して{町|まち}を{離|はな}れ、{二十年|にじゅうねん}が{過|す}ぎた。{先日|せんじつ}、{久|ひさ}しぶりにその{店|みせ}を{訪|たず}ねると、{主人|しゅじん}はもう{八十|はちじゅう}を{過|す}ぎていたが、{私|わたし}の{顔|かお}を{見|み}るなり、「ああ、いすの{人|ひと}」と{言|い}った。{名前|なまえ}は{一度|いちど}も{名|な}{乗|の}ったことがなかったのに、{覚|おぼ}えていてくれたのだ。 // Con el tiempo encontré trabajo, me fui de la ciudad y pasaron veinte años. El otro día visité la tienda después de mucho tiempo. El dueño pasaba ya de los ochenta, pero nada más verme dijo: «Ah, el de la silla». Nunca le había dicho mi nombre y, aun así, se acordaba.
{私|わたし}はその{日|ひ}、{昔|むかし}{読|よ}んだ{本|ほん}を{何冊|なんさつ}も{買|か}った。{二十年分|にじゅうねんぶん}の{代金|だいきん}を{払|はら}うような{気持|きも}ちだった。すると{主人|しゅじん}は{笑|わら}って{言|い}った。「あなたが{毎日|まいにち}{来|き}てくれたおかげで、{店|みせ}が{空|から}っぽに{見|み}えなかったんだよ」。 // Aquel día compré un montón de los libros que había leído entonces. Era como pagar la cuenta de veinte años. Entonces el dueño se rio y dijo: «Gracias a que venías todos los días, la tienda no parecía vacía».
{買|か}う{人|ひと}だけが{客|きゃく}だと、{私|わたし}たちは{思|おも}いがちだ。しかし、{店|みせ}とは{品物|しなもの}と{金|かね}を{交換|こうかん}するだけの{場所|ばしょ}ではない。そこに{誰|だれ}かがいて、{誰|だれ}かが{来|く}る。その{繰|く}り{返|かえ}しが、{店|みせ}を、そして{町|まち}を{生|い}かしているのではないだろうか。 // Tendemos a pensar que solo es cliente quien compra. Pero una tienda no es únicamente un lugar donde se cambian cosas por dinero. Alguien está allí y alguien viene. ¿No será esa repetición lo que mantiene viva la tienda y, con ella, la ciudad?
?{主人|しゅじん}がいすを{置|お}いた{本当|ほんとう}の{理由|りゆう}は{何|なに}だと{考|かんが}えられるか。 // {筆者|ひっしゃ}に{座|すわ}って{読|よ}ませてやりたかったから // ほかの{客|きゃく}の{邪魔|じゃま}になって{困|こま}っていたから // {本|ほん}を{買|か}わせようと{思|おも}ったから // {自分|じぶん}が{座|すわ}って{休|やす}みたかったから // Lo del estorbo era una excusa: nunca había allí más de dos clientes.
?{主人|しゅじん}が{筆者|ひっしゃ}のことを「いすの{人|ひと}」と{呼|よ}んだのはなぜか。 // {名前|なまえ}を{聞|き}いたことがなかったから // {名前|なまえ}を{忘|わす}れてしまったから // いすを{買|か}ってくれた{客|きゃく}だから // いすを{作|つく}る{仕事|しごと}をしていたから // «名前は一度も名乗ったことがなかったのに».
?{主人|しゅじん}にとって、{筆者|ひっしゃ}はどんな{存在|そんざい}だったか。 // {店|みせ}をにぎやかに{見|み}せてくれる{客|きゃく} // お{金|かね}を{払|はら}わない{困|こま}った{客|きゃく} // {高|たか}い{本|ほん}を{買|か}ってくれる{客|きゃく} // {店|みせ}の{仕事|しごと}を{手伝|てつだ}ってくれる{客|きゃく} // «あなたが毎日来てくれたおかげで、店が空っぽに見えなかったんだよ».
?{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。 // {人|ひと}が{行|い}き{来|き}することが{店|みせ}や{町|まち}を{支|ささ}えている // {本|ほん}を{読|よ}んだら{必|かなら}ず{買|か}うべきだ // {店|みせ}はもっと{客|きゃく}を{選|えら}ぶべきだ // {昔|むかし}の{店|みせ}のほうが{今|いま}の{店|みせ}より{安|やす}かった // «そこに誰かがいて、誰かが来る。その繰り返しが…».
#L // {大型店|おおがたてん}は{敵|てき}か // ¿Es el gran comercio un enemigo?
【Ａ】{駅前|えきまえ}に{大型店|おおがたてん}ができてから、{町|まち}は{便利|べんり}になった。{一|いっ}か{所|しょ}で{何|なん}でもそろい、{雨|あめ}の{日|ひ}でもぬれずに{買|か}い{物|もの}ができる。{小|ちい}さな{子|こ}どもを{連|つ}れた{親|おや}や、{車|くるま}いすを{使|つか}う{人|ひと}にとって、これは{単|たん}なる{便利|べんり}さを{超|こ}えた{意味|いみ}を{持|も}つ。 // [A] Desde que abrió el gran centro comercial de la estación, la ciudad es más cómoda. Se encuentra de todo en un solo lugar y, aunque llueva, se puede comprar sin mojarse. Para quien va con niños pequeños o en silla de ruedas, esto significa mucho más que simple comodidad.
{商店街|しょうてんがい}を{守|まも}れという{声|こえ}もあるが、{客|きゃく}が{選|えら}んだ{結果|けっか}である{以上|いじょう}、{仕方|しかた}がない{面|めん}もあるのではないか。{大切|たいせつ}なのは、{古|ふる}いものを{無理|むり}に{残|のこ}すことではない。{町|まち}に{住|す}む{人|ひと}が{暮|く}らしやすいかどうかである。{商店街|しょうてんがい}も、{変|か}わる{努力|どりょく}をすべきだろう。 // Hay voces que piden proteger la galería, pero, puesto que es el resultado de lo que han elegido los clientes, en parte es inevitable. Lo importante no es conservar a la fuerza lo antiguo, sino que quienes viven en la ciudad vivan bien. También la galería debería esforzarse en cambiar.
【Ｂ】{大型店|おおがたてん}の{便利|べんり}さは、{私|わたし}も{否定|ひてい}しない。{実際|じっさい}、{週|しゅう}に{一度|いちど}は{利用|りよう}している。だが、{大型店|おおがたてん}は{利益|りえき}が{出|で}なくなれば、ある{日|ひ}{突然|とつぜん}なくなるものだ。{隣|となり}の{市|し}では、{開店|かいてん}からわずか{八年|はちねん}で{閉店|へいてん}し、その{時|とき}には{近|ちか}くの{商店街|しょうてんがい}もすでに{消|き}えていた。 // [B] Tampoco yo niego la comodidad de los grandes comercios. De hecho, voy una vez por semana. Pero un gran centro comercial, si deja de dar beneficios, desaparece de un día para otro. En la ciudad vecina cerró a los ocho años de abrir, y para entonces la galería cercana ya había desaparecido.
{後|あと}に{残|のこ}されたのは、{車|くるま}を{運転|うんてん}できない{高齢者|こうれいしゃ}である。{町|まち}の{店|みせ}は、{売|う}り{上|あ}げの{数字|すうじ}だけでは{測|はか}れない{役割|やくわり}を{果|は}たしている。だからこそ、{市|し}は{大型店|おおがたてん}と{商店街|しょうてんがい}が{共|とも}に{続|つづ}けられるよう、{開店|かいてん}の{際|さい}に{条|じょう}{件|けん}をつけるなど、{一定|いってい}の{決|き}まりを{設|もう}けるべきである。 // Los que se quedaron atrás fueron los mayores que no pueden conducir. Las tiendas de barrio cumplen una función que no se mide solo con cifras de ventas. Precisamente por eso, el ayuntamiento debería fijar ciertas normas, por ejemplo poniendo condiciones a la apertura, para que ambos puedan seguir adelante juntos.
?ＡとＢが{共通|きょうつう}して{述|の}べていることは{何|なに}か。 // {大型店|おおがたてん}は{便利|べんり}である // {商店街|しょうてんがい}は{変|か}わるべきだ // {市|し}が{決|き}まりを{作|つく}るべきだ // {大型店|おおがたてん}はすぐに{閉|し}まる // A lo defiende y B lo admite: «大型店の便利さは、私も否定しない».
?{商店街|しょうてんがい}について、Ａはどう{述|の}べているか。 // {客|きゃく}に{選|えら}ばれるように{変|か}わる{努力|どりょく}が{必要|ひつよう}だ // {市|し}がお{金|かね}を{出|だ}して{残|のこ}すべきだ // {大型店|おおがたてん}よりも{暮|く}らしに{役|やく}に{立|た}つ // もう{全部|ぜんぶ}なくなったほうがいい // «商店街も、変わる努力をすべきだろう».
?Ｂが{隣|となり}の{市|し}の{例|れい}を{挙|あ}げたのは{何|なに}のためか。 // {大型店|おおがたてん}に{頼|たよ}りすぎる{危険|きけん}を{示|しめ}すため // {大型店|おおがたてん}の{利益|りえき}の{大|おお}きさを{示|しめ}すため // {商店街|しょうてんがい}の{努力|どりょく}{不足|ふそく}を{示|しめ}すため // {高齢者|こうれいしゃ}の{運転|うんてん}の{危険|きけん}を{示|しめ}すため // Cerró el gran comercio y ya no quedaba galería: los mayores se quedaron sin nada.
?Ｂの{主張|しゅちょう}に{最|もっと}も{近|ちか}いものはどれか。 // {市|し}は{両方|りょうほう}が{続|つづ}けられる{仕組|しく}みを{作|つく}るべきだ // {大型店|おおがたてん}の{利用|りよう}をやめるべきだ // {市|し}は{大型店|おおがたてん}の{開店|かいてん}を{禁止|きんし}すべきだ // {高齢者|こうれいしゃ}は{大型店|おおがたてん}の{近|ちか}くに{住|す}むべきだ // «共に続けられるよう… 一定の決まりを設けるべきである». Prohibir no lo propone; él mismo compra allí.
#L // {出店者|しゅってんしゃ}の{募集|ぼしゅう} // Se buscan comerciantes
【{空|あ}き{店舗|てんぽ}{活用|かつよう}{事業|じぎょう}　{出店者|しゅってんしゃ}{募集|ぼしゅう}のお{知|し}らせ】{商店街|しょうてんがい}では、{空|あ}いている{店舗|てんぽ}で{新|あたら}しく{商売|しょうばい}を{始|はじ}めたい{方|かた}を{募集|ぼしゅう}します。{募集|ぼしゅう}するのは{三|さん}{店舗|てんぽ}で、{期間|きかん}は{四月|しがつ}{一日|ついたち}から{一年間|いちねんかん}です。{審査|しんさ}のうえ、さらに{一年|いちねん}{延長|えんちょう}することができます。 // [Programa de uso de locales vacíos: se buscan comerciantes] La galería busca personas que quieran abrir un negocio en sus locales vacíos. Se ofrecen tres locales, por un año a partir del 1 de abril. Previa evaluación, puede prorrogarse un año más.
■{応募|おうぼ}できる{方|かた}：{十八歳|じゅうはっさい}{以上|いじょう}の{個人|こじん}または{団体|だんたい}。{経験|けいけん}は{問|と}いません。ただし、{週|しゅう}に{四日|よっか}{以上|いじょう}{店|みせ}を{開|あ}けられる{方|かた}に{限|かぎ}ります。{商店街|しょうてんがい}ですでに{店|みせ}を{経営|けいえい}している{方|かた}は{応募|おうぼ}できません。 // ■ Quién puede solicitarlo: personas mayores de 18 años o grupos. No se exige experiencia. No obstante, solo se admite a quien pueda abrir al menos cuatro días por semana. No pueden presentarse quienes ya tengan un comercio en la galería.
■{費用|ひよう}：{家賃|やちん}は{最初|さいしょ}の{三|さん}か{月|げつ}は{無料|むりょう}、{四|よん}か{月|げつ}{目|め}からは{月|つき}{三万円|さんまんえん}です。{電気代|でんきだい}と{水道代|すいどうだい}は{初|はじ}めからご{負担|ふたん}ください。{店内|てんない}の{工事|こうじ}にかかった{費用|ひよう}は、{二十万円|にじゅうまんえん}を{限度|げんど}として{半額|はんがく}を{補助|ほじょ}します。 // ■ Gastos: el alquiler es gratuito los tres primeros meses; a partir del cuarto, 30.000 yenes mensuales. La luz y el agua corren a cargo del comerciante desde el principio. Se subvenciona la mitad del coste de las obras interiores, con un máximo de 200.000 yenes.
■{応募|おうぼ}{方法|ほうほう}：{申込書|もうしこみしょ}と{事業|じぎょう}{計画書|けいかくしょ}を、{一月|いちがつ}{三十一日|さんじゅういちにち}までに{郵送|ゆうそう}してください（{当日|とうじつ}{到着分|とうちゃくぶん}まで{有効|ゆうこう}）。{商店街|しょうてんがい}の{事務所|じむしょ}に{直接|ちょくせつ}お{持|も}ちいただくこともできますが、{水曜日|すいようび}は{休|やす}みです。メールでの{応募|おうぼ}は{受|う}け{付|つ}けておりません。 // ■ Cómo solicitarlo: envíe por correo postal la solicitud y el plan de negocio; deben llegar como muy tarde el 31 de enero. También puede entregarlos en mano en la oficina de la galería, que cierra los miércoles. No se admiten solicitudes por correo electrónico.
■{選考|せんこう}：{書類|しょるい}による{審査|しんさ}を{行|おこな}い、{通過|つうか}した{方|かた}には{二月|にがつ}{十日|とおか}までに{電話|でんわ}でご{連絡|れんらく}します。その{後|ご}、{二月|にがつ}{下旬|げじゅん}に{面接|めんせつ}を{行|おこな}います。{面接|めんせつ}には、{店|みせ}で{扱|あつか}う{予定|よてい}の{商品|しょうひん}の{見本|みほん}、またはその{写真|しゃしん}をお{持|も}ちください。 // ■ Selección: se evaluará la documentación y se avisará por teléfono, antes del 10 de febrero, a quienes la superen. Después, a finales de febrero, se harán las entrevistas. Traiga a la entrevista una muestra, o una fotografía, de los productos que piense vender.
※{応募|おうぼ}に{先|さき}{立|た}ち、{店舗|てんぽ}の{見学会|けんがくかい}を{一月|いちがつ}{十八日|じゅうはちにち}（{土|ど}）に{行|おこな}います。{参加|さんか}は{自由|じゆう}ですが、{前日|ぜんじつ}までに{電話|でんわ}でお{申|もう}し{込|こ}みください。 // ※ Antes del plazo de solicitud, el sábado 18 de enero habrá una visita a los locales. Es voluntaria, pero hay que apuntarse por teléfono como muy tarde el día anterior.
?{次|つぎ}のうち、{応募|おうぼ}できる{人|ひと}は{誰|だれ}か。 // {店|みせ}の{経験|けいけん}がなく、{週|しゅう}に{五日|いつか}{開|あ}けられる{二十歳|はたち}の{学生|がくせい} // {商店街|しょうてんがい}で{魚屋|さかなや}を{経営|けいえい}している{五十歳|ごじゅっさい}の{人|ひと} // {週末|しゅうまつ}の{二日|ふつか}だけ{店|みせ}を{開|あ}けたい{会社員|かいしゃいん} // {週|しゅう}に{六日|むいか}{開|あ}けられる{十七歳|じゅうななさい}の{高校生|こうこうせい} // Mayor de 18, sin exigir experiencia, cuatro días o más y sin comercio ya en la galería.
?{店内|てんない}の{工事|こうじ}に{三十万円|さんじゅうまんえん}かかった{場合|ばあい}、いくら{補助|ほじょ}されるか。 // {十五万円|じゅうごまんえん} // {二十万円|にじゅうまんえん} // {三十万円|さんじゅうまんえん} // {十万円|じゅうまんえん} // La mitad de 300.000 son 150.000, por debajo del máximo de 200.000.
?{応募|おうぼ}の{方法|ほうほう}として{正|ただ}しいものはどれか。 // {木曜日|もくようび}に{事務所|じむしょ}へ{書類|しょるい}を{持|も}っていく // {締|し}め{切|き}りの{日|ひ}にメールで{書類|しょるい}を{送|おく}る // {水曜日|すいようび}に{事務所|じむしょ}へ{書類|しょるい}を{持|も}っていく // {一月|いちがつ}{三十一日|さんじゅういちにち}に{郵便局|ゆうびんきょく}から{書類|しょるい}を{送|おく}る // La oficina cierra los miércoles, por correo electrónico no se admite y lo enviado por correo postal debe LLEGAR el 31.
?{面接|めんせつ}に{持|も}っていかなければならないものは{何|なに}か。 // {売|う}る{予定|よてい}の{商品|しょうひん}か、その{写真|しゃしん} // {店内|てんない}の{工事|こうじ}の{計画|けいかく}{書|しょ} // {最初|さいしょ}の{三|さん}か{月|げつ}{分|わ}の{家賃|やちん} // {見学会|けんがくかい}に{参加|さんか}した{証明|しょうめい} // «店で扱う予定の商品の見本、またはその写真».
@5
#E // {通詞|つうじ}という{仕事|しごと} // El oficio de tsūji
Intérprete de Dejima: {出島|でじま}にようこそ。{本日|ほんじつ}は、{江戸時代|えどじだい}にこの{長崎|ながさき}で{通訳|つうやく}を{務|つと}めた「{通詞|つうじ}」と{呼|よ}ばれる{人々|ひとびと}についてお{話|はな}しします。{通訳|つうやく}と{申|もう}しますと、{言葉|ことば}を{右|みぎ}から{左|ひだり}へ{移|うつ}すだけの{仕事|しごと}だとお{考|かんが}えになるかもしれません。しかし、その{実態|じったい}はそれにとどまるものではありませんでした。 // Bienvenidos a Dejima. Hoy les hablaré de los llamados tsūji, quienes hacían de intérpretes aquí, en Nagasaki, durante la época de Edo. Al oír «intérprete» quizá piensen en un trabajo que solo consiste en pasar palabras de un lado a otro. Sin embargo, la realidad iba mucho más allá.
Intérprete de Dejima: オランダ{通詞|つうじ}は、{代々|だいだい}その{職|しょく}を{受|う}け{継|つ}ぐ{家|いえ}の{者|もの}が{務|つと}めた、{幕府|ばくふ}の{役人|やくにん}でした。{通訳|つうやく}はもとより、{貿易|ぼうえき}の{事務|じむ}から、オランダ{人|じん}が{伝|つた}える{海外|かいがい}の{情報|じょうほう}の{翻訳|ほんやく}に{至|いた}るまで、その{職務|しょくむ}は{実|じつ}に{多岐|たき}にわたりました。 // Los intérpretes de neerlandés eran funcionarios del shogunato, miembros de familias que heredaban el cargo de generación en generación. Sus tareas eran variadísimas: desde interpretar, por supuesto, y llevar la administración del comercio, hasta traducir las noticias del extranjero que traían los neerlandeses.
Intérprete de Dejima: とはいえ、まともな{辞書|じしょ}すらない{時代|じだい}です。{彼|かれ}らは{耳|みみ}を{頼|たよ}りに{言葉|ことば}を{拾|ひろ}い、{子|こ}どものうちから、いわば{体|からだ}に{覚|おぼ}え{込|こ}ませていったのです。 // Ahora bien, hablamos de una época en la que ni siquiera había un diccionario decente. Recogían las palabras de oído y, desde niños, se las grababan, por así decirlo, en el cuerpo.
Intérprete de Dejima: その{中|なか}に、{志筑|しづき}{忠雄|ただお}という{人物|じんぶつ}がいます。{若|わか}くして{通詞|つうじ}の{職|しょく}を{退|しりぞ}いた{後|あと}、オランダ{語|ご}の{書物|しょもつ}と{向|む}き{合|あ}うことに{生涯|しょうがい}を{捧|ささ}げました。{皆|みな}さんが{理科|りか}の{授業|じゅぎょう}で{習|なら}った「{重力|じゅうりょく}」や「{遠心力|えんしんりょく}」という{言葉|ことば}は、この{人|ひと}が{訳|やく}したものだと{言|い}われています。 // Entre ellos hubo un hombre llamado Shizuki Tadao. Tras dejar muy joven el cargo, consagró su vida a los libros en neerlandés. Se dice que palabras que ustedes aprendieron en clase de Ciencias, como «gravedad» o «fuerza centrífuga», son traducciones suyas.
Intérprete de Dejima: ここで{立|た}ち{止|と}まって{考|かんが}えていただきたいのです。{当時|とうじ}の{日本|にほん}には、その{言葉|ことば}がないばかりか、そもそも、そのような{考|かんが}え{方|かた}{自体|じたい}がありませんでした。{存在|そんざい}しないものに、どうして{名前|なまえ}をつけることができたのでしょうか。 // Quisiera que nos detuviéramos aquí a pensar. En el Japón de entonces no solo no existía la palabra: no existía siquiera ese concepto. ¿Cómo pudo ponerle nombre a algo que no existía?
Intérprete de Dejima: おそらく{彼|かれ}は、{言葉|ことば}を{訳|やく}したのではなく、まず{自分|じぶん}の{頭|あたま}の{中|なか}に{世界|せかい}の{新|あたら}しい{見方|みかた}を{作|つく}り、それを{漢字|かんじ}で{組|く}み{立|た}て{直|なお}したのでしょう。{翻訳|ほんやく}とは、{相手|あいて}の{言葉|ことば}を{理解|りかい}することである{以上|いじょう}に、{自分|じぶん}の{言葉|ことば}を{作|つく}り{変|か}えることなのだと、{私|わたし}は{思|おも}わずにはいられません。 // Probablemente no tradujo palabras: primero construyó en su cabeza una nueva forma de ver el mundo y luego la volvió a armar con kanji. No puedo evitar pensar que traducir, más que comprender la lengua del otro, es transformar la propia.
?{通詞|つうじ}の{職務|しょくむ}について、{話|はなし}の{内容|ないよう}と{合|あ}うものはどれか。 // {通訳|つうやく}だけでなく、{貿易|ぼうえき}の{事務|じむ}や{翻訳|ほんやく}も{担|にな}っていた // {通訳|つうやく}だけを{専門|せんもん}に{行|おこな}い、{翻訳|ほんやく}は{禁|きん}じられていた // {試験|しけん}に{合格|ごうかく}した{者|もの}が、{一代|いちだい}{限|かぎ}りで{務|つと}めていた // オランダ{人|じん}が{幕府|ばくふ}に{雇|やと}われて{務|つと}めていた // «通訳はもとより、貿易の事務から… 翻訳に至るまで». El cargo se heredaba (代々受け継ぐ).
?{通詞|つうじ}たちは、どのようにして{言葉|ことば}を{身|み}につけたか。 // {幼|おさな}いころから{耳|みみ}で{聞|き}いて{覚|おぼ}えた // {優|すぐ}れた{辞書|じしょ}を{使|つか}って{独学|どくがく}した // オランダに{留学|りゅうがく}して{学|まな}んだ // {漢字|かんじ}に{置|お}き{換|か}えて{暗記|あんき}した // «耳を頼りに言葉を拾い、子どものうちから…». Diccionarios decentes no había.
?「{重力|じゅうりょく}」という{言葉|ことば}を{訳|やく}す{際|さい}の{難|むずか}しさは{何|なに}だったと{述|の}べているか。 // その{考|かんが}え{方|かた}{自体|じたい}が{日本|にほん}に{存在|そんざい}しなかったこと // {漢字|かんじ}で{書|か}くと{長|なが}くなりすぎること // {幕府|ばくふ}の{許可|きょか}が{得|え}られなかったこと // {同|おな}じ{意味|いみ}の{日本語|にほんご}が{多|おお}すぎたこと // «そのような考え方自体がありませんでした».
?{話|はな}し{手|て}は、{翻訳|ほんやく}をどのようなものだと{考|かんが}えているか。 // {自分|じぶん}の{言葉|ことば}そのものを{新|あたら}しくする{営|いとな}み // {相手|あいて}の{言葉|ことば}をそのまま{移|うつ}す{作業|さぎょう} // {外国|がいこく}の{考|かんが}え{方|かた}を{広|ひろ}める{宣伝|せんでん} // {辞書|じしょ}を{作|つく}るための{準備|じゅんび} // «自分の言葉を作り変えることなのだ».
#E // {沈黙|ちんもく}を{訳|やく}す // Traducir el silencio
Presentadora: {今夜|こんや}は、{文学|ぶんがく}の{翻訳|ほんやく}を{手|て}がけて{三十年|さんじゅうねん}になる{翻訳家|ほんやくか}の{方|かた}をお{迎|むか}えしました。{早速|さっそく}ですが、これまでで{最|もっと}も{訳|やく}しにくかった{言葉|ことば}は{何|なん}でしょうか。 // Esta noche nos acompaña una traductora que lleva treinta años dedicada a la literatura. Vamos directamente: ¿cuál ha sido la palabra más difícil de traducir?
Traductora: よく{聞|き}かれるんですが、{難|むずか}しい{言葉|ことば}というのは、{案外|あんがい}{何|なん}とかなるものなんです。{調|しら}べれば{済|す}みますから。{手|て}に{負|お}えないのは、むしろ「まあ」とか「ちょっと」といった、{誰|だれ}でも{知|し}っている{言葉|ことば}ですね。 // Me lo preguntan mucho, pero las palabras difíciles, curiosamente, acaban saliendo: basta con documentarse. Las que no hay quien maneje son más bien las que conoce todo el mundo, como maa o chotto.
Presentadora: 「ちょっと」が、ですか。{意外|いがい}です。 // ¿Chotto? No me lo esperaba.
Traductora: ええ。{誘|さそ}いを{受|う}けて「{日曜日|にちようび}は、ちょっと……」と{答|こた}えたら、それは「{少|すこ}し」ではなく「{行|い}けない」という{意味|いみ}ですよね。{文字|もじ}になっているのは「ちょっと」だけで、{肝心|かんじん}の{部分|ぶぶん}は{後|あと}の{沈黙|ちんもく}にあるわけです。 // Sí. Si a una invitación contestas «el domingo, chotto...», no significa «un poco», sino «no puedo ir». Lo único escrito es chotto; lo esencial está en el silencio que viene después.
Presentadora: {確|たし}かに。では、その{沈黙|ちんもく}はどう{訳|やく}されるんですか。 // Es verdad. ¿Y cómo se traduce ese silencio?
Traductora: {若|わか}いころは、{親切|しんせつ}のつもりで{全部|ぜんぶ}{説明|せつめい}していました。「{申|もう}し{訳|わけ}ないが、{都合|つごう}が{悪|わる}い」と。{意味|いみ}は{正確|せいかく}なんです。ところがある{日|ひ}、{原|げん}{作者|さくしゃ}の{方|かた}に{言|い}われまして。「あなたの{訳|やく}では、この{人物|じんぶつ}が{急|きゅう}に{正直|しょうじき}{者|もの}になりますね」と。 // De joven lo explicaba todo, creyendo hacer un favor: «Lo siento, pero no me viene bien». El sentido es exacto. Pero un día el autor original me dijo: «En su traducción, este personaje se vuelve de pronto una persona sincera».
Presentadora: ああ、{言|い}いにくくて{言葉|ことば}を{濁|にご}している、その{人柄|ひとがら}が{消|き}えてしまうんですね。 // Ah, claro: se pierde el carácter de alguien a quien le cuesta decirlo y se anda con evasivas.
Traductora: そうなんです。{言|い}われた{時|とき}は{顔|かお}から{火|ひ}が{出|で}る{思|おも}いでした。それ{以来|いらい}、{意味|いみ}よりも{先|さき}に、その{人|ひと}がなぜ{黙|だま}ったのかを{考|かんが}えるようになりました。{訳文|やくぶん}では、{窓|まど}の{外|そと}に{目|め}をやらせることもあります。{原|げん}{文|ぶん}にはない{動作|どうさ}ですから、{批判|ひはん}されるのは{覚悟|かくご}の{上|うえ}で。 // Exacto. Cuando me lo dijo, me moría de vergüenza. Desde entonces, antes que en el sentido, pienso en por qué calló esa persona. A veces, en la traducción, le hago mirar por la ventana. Es un gesto que no está en el original, así que asumo que me van a criticar.
Presentadora: {原|げん}{文|ぶん}にないことを{書|か}くのは、{翻訳|ほんやく}として{許|ゆる}されるものなんでしょうか。 // ¿Se puede admitir en una traducción escribir algo que no está en el original?
Traductora: {意見|いけん}の{分|わ}かれるところです。{私|わたし}{自身|じしん}、いまだに{迷|まよ}います。ただ、{一字|いちじ}{一句|いっく}{忠実|ちゅうじつ}に{訳|やく}して、{人物|じんぶつ}が{別人|べつじん}になってしまうとしたら、それを{忠実|ちゅうじつ}と{呼|よ}べるのかどうか。 // Ahí hay división de opiniones. Yo misma sigo dudando. Pero, si por traducir fielmente letra por letra el personaje se convierte en otro, no sé si a eso se le puede llamar fidelidad.
?{翻訳家|ほんやくか}が{訳|やく}しにくいと{言|い}っているのは、どのような{言葉|ことば}か。 // {誰|だれ}もが{知|し}っている{日常|にちじょう}の{言葉|ことば} // {専門的|せんもんてき}で{難|むずか}しい{言葉|ことば} // {辞書|じしょ}に{載|の}っていない{古|ふる}い{言葉|ことば} // {外国|がいこく}から{入|はい}ってきた{新|あたら}しい{言葉|ことば} // «誰でも知っている言葉ですね». Las difíciles «調べれば済みます».
?{原|げん}{作者|さくしゃ}の「{急|きゅう}に{正直|しょうじき}{者|もの}になりますね」という{言葉|ことば}は、{何|なに}を{指摘|してき}したものか。 // {説明|せつめい}しすぎて{人物|じんぶつ}の{性格|せいかく}が{変|か}わってしまったこと // {意味|いみ}を{間違|まちが}えて{訳|やく}してしまったこと // {人物|じんぶつ}の{台詞|せりふ}を{勝手|かって}に{削|けず}ってしまったこと // {原|げん}{文|ぶん}より{文章|ぶんしょう}が{短|みじか}くなってしまったこと // El sentido era exacto; lo que se perdía era la forma de ser de quien prefiere no decirlo claro.
?{翻訳家|ほんやくか}は、{現在|げんざい}どのように{沈黙|ちんもく}を{訳|やく}しているか。 // {黙|だま}った{理由|りゆう}を{考|かんが}え、{動作|どうさ}で{表|あらわ}すこともある // {必|かなら}ず{言葉|ことば}で{詳|くわ}しく{説明|せつめい}している // {原|げん}{文|ぶん}どおり{何|なに}も{加|くわ}えずに{訳|やく}している // {原|げん}{作者|さくしゃ}に{意味|いみ}を{尋|たず}ねてから{訳|やく}している // «窓の外に目をやらせることもあります».
?{原|げん}{文|ぶん}にないことを{書|か}くことについて、{翻訳家|ほんやくか}はどう{考|かんが}えているか。 // {迷|まよ}いはあるが、{人物|じんぶつ}を{守|まも}るには{必要|ひつよう}な{場合|ばあい}もある // {翻訳|ほんやく}である{以上|いじょう}、{決|けっ}して{許|ゆる}されない // {読者|どくしゃ}が{喜|よろこ}ぶなら、いくら{加|くわ}えてもよい // {批判|ひはん}されたので、もうしないと{決|き}めている // «いまだに迷います»; pero duda de que se pueda llamar fiel a lo que cambia al personaje.
#E // {機械|きかい}は{通訳|つうやく}になれるか // ¿Puede una máquina ser intérprete?
Presentadora: {続|つづ}いては{討論|とうろん}です。{医療|いりょう}の{現場|げんば}でも{翻訳|ほんやく}アプリの{利用|りよう}が{広|ひろ}がっています。{人間|にんげん}の{通訳|つうやく}は、いずれ{要|い}らなくなるのでしょうか。まず、{開発|かいはつ}に{携|たずさ}わっていらっしゃる{立場|たちば}からお{願|ねが}いします。 // Pasamos al debate. También en la sanidad se extiende el uso de aplicaciones de traducción. ¿Dejarán de hacer falta algún día los intérpretes humanos? Empecemos por quien participa en su desarrollo.
Experto: {誤解|ごかい}のないように{申|もう}し{上|あ}げますと、{我々|われわれ}は{人間|にんげん}に{取|と}って{代|か}わるものを{作|つく}ろうとしているわけではありません。ただ、{夜中|よなか}の{三時|さんじ}に、{少数|しょうすう}{言語|げんご}の{通訳者|つうやくしゃ}をすぐに{呼|よ}べる{病院|びょういん}がどれだけあるでしょうか。{選択肢|せんたくし}は「{人間|にんげん}か{機械|きかい}か」ではなく、しばしば「{機械|きかい}か、{何|なに}もないか」なのです。 // Para que no haya malentendidos: no pretendemos crear algo que sustituya a las personas. Pero ¿cuántos hospitales pueden llamar en el acto, a las tres de la madrugada, a un intérprete de una lengua minoritaria? La disyuntiva no es «persona o máquina», sino a menudo «máquina o nada».
Intérprete médica: その{点|てん}に{異論|いろん}はありません。{私|わたし}も{通訳者|つうやくしゃ}として、{受付|うけつけ}や{会計|かいけい}での{利用|りよう}にはむしろ{賛成|さんせい}です。ただ、{診察|しんさつ}{室|しつ}となると{話|はなし}は{別|べつ}です。 // En eso no tengo nada que objetar. Yo, como intérprete, estoy incluso a favor de usarlas en recepción o en caja. Pero la consulta es otra cosa.
Presentadora: と、おっしゃいますと？ // ¿A qué se refiere?
Intérprete médica: {以前|いぜん}、「{大丈夫|だいじょうぶ}です」と{繰|く}り{返|かえ}す{患者|かんじゃ}さんがいました。{言葉|ことば}としては「{問題|もんだい}ない」です。けれども、{手|て}が{震|ふる}えていた。{私|わたし}は{医師|いし}に、「{大丈夫|だいじょうぶ}だとおっしゃっていますが、{怖|こわ}がっておられるようです」と{伝|つた}えました。{結局|けっきょく}、その{方|かた}は{薬代|くすりだい}が{払|はら}えず、{痛|いた}みを{隠|かく}していたのです。 // Una vez tuve un paciente que repetía «daijōbu desu». Las palabras significan «no hay problema». Pero le temblaban las manos. Le dije al médico: «Dice que está bien, pero parece que tiene miedo». Al final resultó que no podía pagar la medicación y ocultaba el dolor.
Experto: {貴重|きちょう}なご{指摘|してき}です。おっしゃるとおり、{今|いま}の{技術|ぎじゅつ}では、{言葉|ことば}と{態度|たいど}の{食|く}い{違|ちが}いまでは{捉|とら}えきれません。ただ、あえて{申|もう}し{上|あ}げれば、それは{通訳|つうやく}の{仕事|しごと}の{範囲|はんい}を{超|こ}えているという{見方|みかた}もあるのではないでしょうか。 // Es una observación valiosa. Como dice, la tecnología actual no llega a captar la contradicción entre las palabras y la actitud. Pero, si me permite, también cabría pensar que eso excede la función de un intérprete.
Intérprete médica: {確|たし}かに、{通訳|つうやく}は{何|なに}も{足|た}さず、{何|なに}も{引|ひ}かないのが{原則|げんそく}です。ですから{私|わたし}も、{訳|やく}と{自分|じぶん}の{印象|いんしょう}とは{必|かなら}ず{分|わ}けて{伝|つた}えます。{判断|はんだん}するのは、あくまでも{医師|いし}ですから。 // Ciertamente, el principio es que el intérprete no añade ni quita nada. Por eso yo separo siempre la traducción de mi impresión. Quien juzga es, en todo caso, el médico.
Experto: なるほど。だとすると、{機械|きかい}にも「{自信|じしん}がない」と{伝|つた}える{機能|きのう}が{必要|ひつよう}かもしれませんね。もっともらしい{誤訳|ごやく}ほど{危険|きけん}なものはありませんから。 // Entiendo. En ese caso, quizá la máquina también necesite una función que diga «no estoy segura». No hay nada más peligroso que un error de traducción que suena verosímil.
Presentadora: {正|ただ}しく{訳|やく}す{力|ちから}だけでなく、{訳|やく}しきれないと{認|みと}める{力|ちから}が{問|と}われているのかもしれません。 // Quizá lo que se nos exige no sea solo la capacidad de traducir bien, sino también la de reconocer que no llegamos a traducirlo todo.
?{開発者|かいはつしゃ}が「{機械|きかい}か、{何|なに}もないか」と{述|の}べたのは、{何|なに}を{言|い}うためか。 // {通訳者|つうやくしゃ}を{呼|よ}べない{場面|ばめん}でこそ{機械|きかい}が{役立|やくだ}つこと // {機械|きかい}が{人間|にんげん}より{正確|せいかく}に{訳|やく}せること // {病院|びょういん}が{機械|きかい}の{導入|どうにゅう}に{反対|はんたい}していること // {通訳者|つうやくしゃ}の{数|かず}がすでに{十分|じゅうぶん}であること // Es el caso de las tres de la madrugada: la alternativa no es una persona, sino nadie.
?{通訳者|つうやくしゃ}は、{翻訳|ほんやく}アプリの{利用|りよう}についてどう{考|かんが}えているか。 // {場面|ばめん}によっては{賛成|さんせい}だが、{診察|しんさつ}では{不|ふ}{十分|じゅうぶん}だ // どんな{場面|ばめん}でも{使|つか}うべきではない // {診察|しんさつ}{室|しつ}でこそ{積極的|せっきょくてき}に{使|つか}うべきだ // {受付|うけつけ}では{人間|にんげん}が{対応|たいおう}すべきだ // «受付や会計での利用にはむしろ賛成です… 診察室となると話は別です».
?{通訳者|つうやくしゃ}が{患者|かんじゃ}について{医師|いし}に{伝|つた}えるとき、{気|き}をつけていることは{何|なに}か。 // {訳|やく}した{内容|ないよう}と{自分|じぶん}の{印象|いんしょう}を{区別|くべつ}すること // {患者|かんじゃ}の{言葉|ことば}を{分|わ}かりやすく{言|い}い{換|か}えること // {自分|じぶん}の{判断|はんだん}で{治療|ちりょう}を{勧|すす}めること // {患者|かんじゃ}の{不安|ふあん}を{医師|いし}に{隠|かく}しておくこと // «訳と自分の印象とは必ず分けて伝えます».
?{開発者|かいはつしゃ}は、{議論|ぎろん}を{通|つう}じて{何|なに}が{必要|ひつよう}だと{考|かんが}えたか。 // {訳|やく}に{自信|じしん}がないことを{知|し}らせる{機能|きのう} // {患者|かんじゃ}の{手|て}の{震|ふる}えを{治|なお}す{機能|きのう} // {医師|いし}の{代|か}わりに{判断|はんだん}する{機能|きのう} // {訳|やく}をもっともらしく{見|み}せる{機能|きのう} // «機械にも「自信がない」と伝える機能が必要かもしれませんね».
#E // {一枚|いちまい}の{写真|しゃしん}の{説明|せつめい} // El pie de una fotografía
Fotógrafo del puente: {展示|てんじ}{会|かい}の{説明文|せつめいぶん}のことで、お{知恵|ちえ}を{拝借|はいしゃく}したいんです。{昔|むかし}の{眼鏡橋|めがねばし}の{写真|しゃしん}なんですが、{日本語|にほんご}で「{変|か}わり{果|は}てた{橋|はし}」と{書|か}いたら、{三|さん}か{国語|こくご}の{訳|やく}がばらばらになってしまって。 // Querría pedirle consejo sobre los textos de la exposición. Es una foto antigua del puente Megane. En japonés puse «el puente, irreconocible», y las traducciones a tres idiomas han salido cada una por su lado.
Voluntaria de la paz: {水害|すいがい}で{半分|はんぶん}{崩|くず}れた{時|とき}の{写真|しゃしん}ですね。{訳|やく}は、それぞれどうなっているんですか。 // La foto de cuando la riada derrumbó la mitad. ¿Y qué dice cada traducción?
Fotógrafo del puente: {英語|えいご}は「{壊|こわ}れた{橋|はし}」、スペイン{語|ご}は「{悲|かな}しい{橋|はし}」、{中国語|ちゅうごくご}は「{姿|すがた}を{変|か}えた{橋|はし}」といったところです。{間違|まちが}いとは{言|い}えないまでも、どれも{何|なに}かが{足|た}りない{気|き}がして。 // En inglés, algo así como «puente roto»; en español, «puente triste»; en chino, «puente que cambió de forma». No es que estén mal, pero a todas parece que les falta algo.
Voluntaria de la paz: それは、{訳|やく}した{人|ひと}のせいというより、{元|もと}の{言葉|ことば}が{欲張|よくば}りだからじゃないかしら。「{変|か}わり{果|は}てた」には、{壊|こわ}れたことも、{悲|かな}しみも、{以前|いぜん}の{姿|すがた}を{知|し}っていることも、{全部|ぜんぶ}{入|はい}っているでしょう。 // ¿No será que, más que culpa de quien traduce, la expresión original es demasiado ambiciosa? «Irreconocible» lo lleva todo dentro: que se rompió, la pena y que conocías su aspecto de antes.
Fotógrafo del puente: {言|い}われてみれば……。じゃあ、{日本語|にほんご}のほうを{直|なお}すべきでしょうか。 // Ahora que lo dice... ¿Debería entonces corregir el japonés?
Voluntaria de la paz: {直|なお}すというより、この{写真|しゃしん}で{何|なに}を{見|み}てほしいのか、もう{一度|いちど}{考|かんが}えてみたらどう？　{橋|はし}が{壊|こわ}れたことなら、{見|み}れば{分|わ}かるもの。 // Más que corregirlo, ¿por qué no vuelve a pensar qué quiere que se vea en esta foto? Que el puente se rompió ya se ve.
Fotógrafo del puente: そうですね……。{実|じつ}は、{写真|しゃしん}の{端|はし}に、{川|かわ}から{石|いし}を{拾|ひろ}い{上|あ}げている{人|ひと}たちが{写|うつ}っているんです。この{橋|はし}は、{流|なが}された{石|いし}をできる{限|かぎ}り{探|さが}し{出|だ}して、{元|もと}どおりに{組|く}み{直|なお}したんですよ。 // Pues... En realidad, en una esquina de la foto se ve a gente sacando piedras del río. Este puente se volvió a montar tal como era, buscando todas las piedras posibles de las que arrastró el agua.
Voluntaria de la paz: それよ。それを{書|か}けばいいのに。「{流|なが}された{石|いし}を、{人々|ひとびと}は{一|ひと}つずつ{拾|ひろ}い{上|あ}げた」。これなら、どの{国|くに}の{言葉|ことば}にしても、ほとんど{同|おな}じ{文|ぶん}になるはずよ。 // ¡Eso es! ¿Por qué no escribe eso? «La gente fue recogiendo, una a una, las piedras que se había llevado el agua». Así, en cualquier idioma saldrá casi la misma frase.
Fotógrafo del puente: {気持|きも}ちを{書|か}かずに、したことだけを{書|か}く。それでいて、かえって{気持|きも}ちが{伝|つた}わりますね。 // No escribir el sentimiento, solo lo que se hizo. Y, aun así, el sentimiento llega mejor.
Voluntaria de la paz: {私|わたし}はここで{長年|ながねん}、{外国|がいこく}の{方|かた}に{町|まち}の{話|はなし}をしてきたけれど、「{悲|かな}しい」と{言|い}って{伝|つた}わったことは{一度|いちど}もないの。{何|なに}があって、{誰|だれ}が{何|なに}をしたか。それを{話|はな}すと、{向|む}こうから「{悲|かな}しい」と{言|い}ってくれるのよ。 // Llevo aquí muchos años hablándoles de la ciudad a los extranjeros, y ni una sola vez he logrado transmitir nada diciendo «es triste». Qué pasó y quién hizo qué: cuando cuentas eso, son ellos los que te dicen «qué triste».
Fotógrafo del puente: {肝|きも}に{銘|めい}じます。ほかの{写真|しゃしん}の{説明|せつめい}も、{今晩|こんばん}{全部|ぜんぶ}{見直|みなお}してみます。 // Lo tendré muy presente. Esta noche revisaré también los textos de las demás fotos.
?{三|みっ}つの{訳|やく}がばらばらになった{原因|げんいん}は{何|なに}だと{女|おんな}の{人|ひと}は{考|かんが}えているか。 // {元|もと}の{言葉|ことば}に{多|おお}くの{意味|いみ}が{含|ふく}まれていること // {訳|やく}した{人|ひと}たちの{実力|じつりょく}が{足|た}りないこと // {写真|しゃしん}に{何|なに}が{写|うつ}っているか{分|わ}かりにくいこと // {橋|はし}の{歴史|れきし}が{外国|がいこく}で{知|し}られていないこと // «元の言葉が欲張りだからじゃないかしら».
?{女|おんな}の{人|ひと}が{勧|すす}めた{説明文|せつめいぶん}の{特徴|とくちょう}は{何|なに}か。 // {人々|ひとびと}の{行動|こうどう}だけを{述|の}べている // {悲|かな}しみを{強|つよ}い{言葉|ことば}で{表|あらわ}している // {橋|はし}の{構造|こうぞう}を{詳|くわ}しく{説明|せつめい}している // {国|くに}ごとに{違|ちが}う{内容|ないよう}を{伝|つた}えている // «気持ちを書かずに、したことだけを書く».
?{女|おんな}の{人|ひと}が{長年|ながねん}の{経験|けいけん}から{学|まな}んだことは{何|なに}か。 // {事実|じじつ}を{語|かた}れば、{感情|かんじょう}は{聞|き}き{手|て}の{中|なか}に{生|う}まれる // {悲|かな}しいと{何度|なんど}も{言|い}えば、{気持|きも}ちは{伝|つた}わる // {外国|がいこく}の{人|ひと}に{町|まち}の{歴史|れきし}を{伝|つた}えるのは{無理|むり}だ // {写真|しゃしん}があれば、{言葉|ことば}は{必要|ひつよう}ない // «それを話すと、向こうから「悲しい」と言ってくれるのよ».
?{男|おとこ}の{人|ひと}は、このあとどうするつもりか。 // ほかの{写真|しゃしん}の{説明文|せつめいぶん}も{書|か}き{直|なお}すか{検討|けんとう}する // {翻訳|ほんやく}を{別|べつ}の{人|ひと}に{頼|たの}み{直|なお}す // {橋|はし}の{写真|しゃしん}を{展示|てんじ}から{外|はず}す // {川|かわ}へ{石|いし}を{拾|ひろ}いに{行|い}く // «ほかの写真の説明も、今晩全部見直してみます».
#L // {名前|なまえ}のない{翻訳者|ほんやくしゃ} // El traductor sin nombre
{千七百七十四年|せんななひゃくななじゅうよねん}、{日本|にほん}{初|はつ}の{本格的|ほんかくてき}な{西洋|せいよう}{医学|いがく}の{翻訳書|ほんやくしょ}『{解体新書|かいたいしんしょ}』が{世|よ}に{出|で}た。その{三年前|さんねんまえ}、{医師|いし}の{杉田|すぎた}{玄白|げんぱく}と{前野|まえの}{良沢|りょうたく}らは、オランダ{語|ご}の{解剖|かいぼう}{書|か}を{手|て}に、{処刑|しょけい}された{罪人|ざいにん}の{解剖|かいぼう}に{立|た}ち{会|あ}っている。{図|ず}の{正確|せいかく}さに{衝撃|しょうげき}を{受|う}けた{彼|かれ}らは、{早|はや}くも{翌日|よくじつ}、{翻訳|ほんやく}に{取|と}りかかったという。 // En 1774 vio la luz el Kaitai Shinsho, la primera traducción japonesa en toda regla de un tratado de medicina occidental. Tres años antes, los médicos Sugita Genpaku, Maeno Ryōtaku y sus compañeros habían asistido, con el libro de anatomía neerlandés en la mano, a la disección de una persona ajusticiada. Impresionados por la exactitud de las láminas, se cuenta que ya al día siguiente se pusieron a traducirlo.
とはいえ、{辞書|じしょ}はなきに{等|ひと}しく、オランダ{語|ご}の{心得|こころえ}があったのは{良沢|りょうたく}ただ{一人|ひとり}、それも{十分|じゅうぶん}とは{言|い}いがたいものだった。{玄白|げんぱく}は{後年|こうねん}、{当時|とうじ}の{心境|しんきょう}を、{櫓|ろ}も{舵|かじ}もない{船|ふね}で{大海|たいかい}に{乗|の}り{出|だ}したようだったと{振|ふ}り{返|かえ}っている。{一日|いちにち}かけて{一行|いちぎょう}も{進|すす}まないことすらあった。 // Sin embargo, no había diccionario digno de tal nombre, y el único con nociones de neerlandés era Ryōtaku; y tampoco puede decirse que fueran suficientes. Genpaku recordaría años después que fue como salir a mar abierto en un barco sin remos ni timón. Había días en que no avanzaban ni una línea.
「{神経|しんけい}」「{軟骨|なんこつ}」といった、{今日|こんにち}では{誰|だれ}もが{口|ぐち}にする{言葉|ことば}は、この{苦闘|くとう}の{中|なか}から{生|う}まれた。もしこの{本|ほん}が{書|か}かれなかったなら、{我々|われわれ}は{痛|いた}みについて{語|かた}る{言葉|ことば}さえ、{今|いま}とは{違|ちが}うものを{使|つか}っていたに{違|ちが}いない。 // Palabras que hoy usa cualquiera, como «nervio» o «cartílago», nacieron de aquella lucha. De no haberse escrito este libro, hasta para hablar del dolor usaríamos sin duda palabras distintas de las de ahora.
ところで、この{本|ほん}には{奇妙|きみょう}な{点|てん}がある。{翻訳|ほんやく}の{中心|ちゅうしん}であったはずの{良沢|りょうたく}の{名|な}が、{訳者|やくしゃ}として{記|しる}されていないのである。{訳文|やくぶん}の{不完全|ふかんぜん}さを{自覚|じかく}していた{良沢|りょうたく}が、{名|な}を{連|つら}ねることを{拒|こば}んだためだと{伝|つた}えられる。 // Por cierto, el libro tiene una particularidad extraña: el nombre de Ryōtaku, que debió de ser el eje de la traducción, no figura entre los traductores. Se cuenta que se negó a que lo incluyeran porque era consciente de lo imperfecta que era la versión.
{一方|いっぽう}の{玄白|げんぱく}は、{誤|あやま}りがあることを{承知|しょうち}の{上|うえ}で{出版|しゅっぱん}を{急|いそ}いだ。{自|みずか}らの{健康|けんこう}に{不安|ふあん}を{抱|かか}えていたこともあろうが、{何|なに}より、{医師|いし}として、{救|すく}えるはずの{命|いのち}を{前|まえ}に{完璧|かんぺき}を{待|ま}つ{余裕|よゆう}はないと{考|かんが}えたのであろう。 // Genpaku, en cambio, se apresuró a publicarla sabiendo que contenía errores. Influiría la preocupación por su propia salud, pero sobre todo debió de pensar, como médico, que ante vidas que se podían salvar no había tiempo para esperar la perfección.
どちらが{正|ただ}しかったのかと{問|と}うのは、おそらく{的|まと}{外|はず}れであろう。{良沢|りょうたく}の{厳|きび}しさなくしては、この{翻訳|ほんやく}は{学問|がくもん}たりえず、{玄白|げんぱく}の{決断|けつだん}なくしては、{誰|だれ}の{手|て}にも{届|とど}かなかった。{世|よ}に{出|で}る{仕事|しごと}の{陰|かげ}には、{往々|おうおう}にして、{名|な}を{残|のこ}した{者|もの}と、{名|な}を{残|のこ}さないことを{選|えら}んだ{者|もの}がいるのである。 // Preguntarse cuál de los dos tenía razón seguramente yerra el tiro. Sin el rigor de Ryōtaku, la traducción no habría llegado a ser ciencia; sin la decisión de Genpaku, no habría llegado a manos de nadie. Tras las obras que ven la luz hay, muchas veces, alguien que dejó su nombre y alguien que eligió no dejarlo.
?「{櫓|ろ}も{舵|かじ}もない{船|ふね}」とあるが、{何|なに}をたとえているか。 // {頼|たよ}るべき{手段|しゅだん}もなく{翻訳|ほんやく}を{始|はじ}めたこと // {船|ふね}で{外国|がいこく}へ{渡|わた}ろうとしたこと // {仲間|なかま}の{意見|いけん}がまとまらなかったこと // {幕府|ばくふ}に{反対|はんたい}されながら{進|すす}めたこと // Sin diccionario y casi sin saber neerlandés: «辞書はなきに等しく…».
?{良沢|りょうたく}の{名|な}が{訳者|やくしゃ}として{記|しる}されていないのはなぜだと{伝|つた}えられているか。 // {訳|やく}が{不完全|ふかんぜん}だと{考|かんが}え、{自|みずか}ら{辞退|じたい}したから // {途中|とちゅう}で{翻訳|ほんやく}の{仕事|しごと}から{離|はな}れたから // {玄白|げんぱく}が{名前|なまえ}を{書|か}き{忘|わす}れたから // オランダ{語|ご}が{全|まった}くできなかったから // «訳文の不完全さを自覚していた良沢が、名を連ねることを拒んだため».
?{玄白|げんぱく}が{出版|しゅっぱん}を{急|いそ}いだ{理由|りゆう}として、{筆者|ひっしゃ}が{最|もっと}も{重視|じゅうし}しているのは{何|なに}か。 // {一刻|いっこく}も{早|はや}く{医療|いりょう}に{役立|やくだ}てたいという{思|おも}い // {訳者|やくしゃ}として{有名|ゆうめい}になりたいという{欲|よく} // {訳文|やくぶん}に{誤|あやま}りはないという{自信|じしん} // {良沢|りょうたく}より{先|さき}に{出|だ}したいという{競争|きょうそう}{心|こころ} // «何より、医師として、救えるはずの命を前に…». De los errores era consciente.
?{筆者|ひっしゃ}は{二人|ふたり}の{姿勢|しせい}についてどう{考|かんが}えているか。 // {異|こと}なる{二|ふた}つの{姿勢|しせい}が{共|とも}に{欠|か}かせなかった // {玄白|げんぱく}の{決断|けつだん}のほうが{優|すぐ}れていた // {良沢|りょうたく}の{厳|きび}しさが{出版|しゅっぱん}の{妨|さまた}げになった // {名|な}を{残|のこ}さなかった{良沢|りょうたく}は{間違|まちが}っていた // «良沢の厳しさなくしては… 玄白の決断なくしては…».
#L // 「{訳|やく}せない」という{言葉|ことば} // La palabra «intraducible»
「{木漏|こも}れ{日|び}」は{外国語|がいこくご}に{訳|やく}せない、とよく{言|い}われる。その{口|くち}ぶりには、どこか{誇|ほこ}らしげな{響|ひび}きがある。{訳|やく}せない{言葉|ことば}を{持|も}つことが、あたかもその{文化|ぶんか}の{深|ふか}さの{証明|しょうめい}であるかのようだ。 // Se dice a menudo que komorebi, la luz que se filtra entre los árboles, no se puede traducir. Y se dice con cierto tono de orgullo, como si tener palabras intraducibles demostrara la profundidad de una cultura.
だが、{少|すこ}し{考|かんが}えてみれば{分|わ}かるとおり、「{木々|きぎ}の{葉|は}の{間|あいだ}から{差|さ}し{込|こ}む{日|ひ}の{光|ひかり}」と{言|い}えば、{意味|いみ}は{過不足|かふそく}なく{伝|つた}わる。{訳|やく}せないのではない。{一語|いちご}では{言|い}えないだけのことだ。そして、{一語|いちご}で{言|い}えない{言葉|ことば}なら、どの{言語|げんご}にも{掃|は}いて{捨|す}てるほどある。 // Pero, si se piensa un poco, con decir «la luz del sol que entra entre las hojas de los árboles» el sentido llega sin que falte ni sobre nada. No es que no se pueda traducir: es que no se puede decir con una sola palabra. Y de esas hay a montones en todas las lenguas.
{私|わたし}が{本当|ほんとう}に{訳|やく}せないと{感|かん}じたのは、もっと{平凡|へいぼん}な{言葉|ことば}だった。{留学|りゅうがく}{先|さき}で{親|した}しくなった{友人|ゆうじん}の{父親|ちちおや}が{亡|な}くなった{時|とき}のことである。{何|なに}か{言|い}わなければと{思|おも}い、「ご{愁傷様|しゅうしょうさま}です」に{当|あ}たる{表現|ひょうげん}を{辞書|じしょ}で{引|ひ}き、{暗記|あんき}して{葬儀|そうぎ}に{臨|のぞ}んだ。 // Lo que sentí de verdad intraducible fue algo mucho más corriente. Ocurrió cuando murió el padre de un amigo que hice estudiando en el extranjero. Pensé que debía decir algo, busqué en el diccionario la expresión equivalente a nuestro pésame, la memoricé y fui al funeral.
ところが、いざ{友人|ゆうじん}を{前|まえ}にすると、{覚|おぼ}えた{一文|いちぶん}がどうしても{口|くち}から{出|で}てこない。{発音|はつおん}に{自信|じしん}がなかったからではない。{借|か}り{物|もの}の{言葉|ことば}を{差|さ}し{出|だ}すことが、ひどく{失礼|しつれい}に{思|おも}えたのだ。{結局|けっきょく}、{私|わたし}は{黙|だま}って{彼|かれ}の{肩|かた}に{手|て}を{置|お}くことしかできなかった。 // Pero, una vez delante de él, la frase aprendida no me salía de ningún modo. No por inseguridad con la pronunciación: ofrecerle unas palabras prestadas me pareció una terrible falta de respeto. Al final solo pude ponerle la mano en el hombro, en silencio.
{何年|なんねん}も{経|た}ってから、その{友人|ゆうじん}が{手紙|てがみ}をくれた。「あの{日|ひ}、たくさんの{人|ひと}がたくさんのことを{言|い}ってくれたが、{覚|おぼ}えているのは{君|きみ}の{手|て}だけだ」。{私|わたし}は{自分|じぶん}の{沈黙|ちんもく}を{語|ご}{学力|がくりょく}の{敗北|はいぼく}だと{思|おも}い{込|こ}んでいたが、どうやらそうではなかったらしい。 // Muchos años después, aquel amigo me escribió: «Ese día mucha gente me dijo muchas cosas, pero lo único que recuerdo es tu mano». Yo daba por hecho que mi silencio había sido una derrota de mi dominio del idioma, pero por lo visto no era así.
{言葉|ことば}を{学|まな}ぶとは、{言|い}えることを{増|ふ}やす{営|いとな}みだと{考|かんが}えられている。それに{異|い}を{唱|とな}えるつもりはない。ただ、{学|まな}べば{学|まな}ぶほど、{言葉|ことば}の{届|とど}かない{場所|ばしょ}があることも{見|み}えてくる。その{境|さかい}{目|め}に{立|た}って、なお{相手|あいて}に{向|む}かって{手|て}を{伸|の}ばそうとすること。それこそが、{訳|やく}すという{行為|こうい}の{出発|しゅっぱつ}{点|てん}なのではあるまいか。 // Se considera que aprender una lengua es ir aumentando lo que se puede decir. No pretendo discutirlo. Pero, cuanto más se aprende, más se ve también que hay lugares a los que las palabras no llegan. Estar en esa frontera y, aun así, intentar tender la mano hacia el otro: ¿no será justamente ese el punto de partida del acto de traducir?
?「{木漏|こも}れ{日|び}」について、{筆者|ひっしゃ}はどう{考|かんが}えているか。 // {一語|いちご}で{言|い}えないだけで、{意味|いみ}は{伝|つた}えられる // {日本|にほん}{文化|ぶんか}の{深|ふか}さを{証明|しょうめい}する{言葉|ことば}である // どの{外国語|がいこくご}にも{訳|やく}すことができない // {外国人|がいこくじん}には{理解|りかい}できない{美|うつく}しさがある // «訳せないのではない。一語では言えないだけのことだ».
?{筆者|ひっしゃ}が{葬儀|そうぎ}で{用意|ようい}した{言葉|ことば}を{言|い}えなかったのはなぜか。 // {借|か}りた{表現|ひょうげん}では{失礼|しつれい}だと{感|かん}じたから // {発音|はつおん}に{自信|じしん}がなかったから // {暗記|あんき}した{文|ぶん}を{忘|わす}れてしまったから // {友人|ゆうじん}が{話|はなし}を{聞|き}こうとしなかったから // «借り物の言葉を差し出すことが、ひどく失礼に思えたのだ». La pronunciación queda descartada.
?{友人|ゆうじん}の{手紙|てがみ}によって、{筆者|ひっしゃ}は{何|なに}に{気|き}づいたか。 // {言葉|ことば}にしなくても{思|おも}いは{伝|つた}わっていたこと // {自分|じぶん}の{語|ご}{学力|がくりょく}が{足|た}りなかったこと // {友人|ゆうじん}が{自分|じぶん}の{沈黙|ちんもく}に{傷|きず}ついていたこと // {多|おお}くの{人|ひと}が{友人|ゆうじん}を{慰|なぐさ}めなかったこと // «覚えているのは君の手だけだ»: el silencio no había sido una derrota.
?{筆者|ひっしゃ}は「{訳|やく}す」ことの{出発|しゅっぱつ}{点|てん}をどこに{見|み}ているか。 // {言葉|ことば}の{限界|げんかい}を{知|し}りつつ、{相手|あいて}に{近|ちか}づこうとすること // {一語|いちご}ずつ{正確|せいかく}に{置|お}き{換|か}える{技術|ぎじゅつ}を{磨|みが}くこと // {言|い}えることをできるだけ{増|ふ}やしていくこと // {訳|やく}せない{言葉|ことば}を{誇|ほこ}りに{思|おも}うこと // «その境目に立って、なお相手に向かって手を伸ばそうとすること».
#L // {翻訳機|ほんやくき}の{時代|じだい}に{学|まな}ぶ // Aprender idiomas en la era del traductor
【Ａ】{翻訳|ほんやく}{技術|ぎじゅつ}の{進歩|しんぽ}は{目覚|めざ}ましく、{旅行|りょこう}や{買|か}い{物|もの}{程度|ていど}なら、もはや{外国語|がいこくご}を{学|まな}ぶまでもない。にもかかわらず、{学校|がっこう}では{依然|いぜん}として、{膨大|ぼうだい}な{時間|じかん}が{単語|たんご}の{暗記|あんき}に{費|つい}やされている。これは、{電卓|でんたく}が{普及|ふきゅう}した{後|あと}も、いつまでも{手|て}{計算|けいさん}をさせているようなものだ。 // [A] El avance de la traducción automática es espectacular y, para viajar o comprar, ya no hace falta estudiar idiomas. Pese a ello, en los colegios se sigue dedicando un tiempo enorme a memorizar vocabulario. Es como poner a hacer cuentas a mano sin fin después de que se generalizara la calculadora.
{誤解|ごかい}しないでいただきたいが、{外国語|がいこくご}{教育|きょういく}が{不要|ふよう}だと{言|い}うのではない。{機械|きかい}に{任|まか}せられる{部分|ぶぶん}は{任|まか}せ、{浮|う}いた{時間|じかん}を、{異|こと}なる{文化|ぶんか}の{人々|ひとびと}と{議論|ぎろん}し、{共|とも}に{何|なに}かを{作|つく}り{上|あ}げる{経験|けいけん}に{充|あ}てるべきだと{言|い}いたいのだ。{道具|どうぐ}が{変|か}わった{以上|いじょう}、{教育|きょういく}の{中身|なかみ}も{変|か}わらざるを{得|え}ない。 // No se me malinterprete: no digo que sobre la enseñanza de idiomas. Lo que digo es que hay que dejarle a la máquina lo que se le pueda dejar y dedicar el tiempo ahorrado a debatir con personas de otras culturas y a crear algo juntos. Si han cambiado las herramientas, también tiene que cambiar el contenido de la enseñanza.
【Ｂ】{翻訳機|ほんやくき}があれば{語学|ごがく}は{要|い}らないという{議論|ぎろん}には、{学|まな}ぶことの{効用|こうよう}を「{用|よう}が{足|た}りるかどうか」だけで{測|はか}る{貧|まず}しさを{感|かん}じる。{私|わたし}は{五十|ごじゅう}を{過|す}ぎて{韓国|かんこく}{語|ご}を{始|はじ}めた。いまだに{注文|ちゅうもん}{一|ひと}つ{満足|まんぞく}にできないが、{町|まち}の{音|おと}がそれまでとは{違|ちが}って{聞|き}こえるようになった。 // [B] En la idea de que con un traductor sobran los idiomas percibo la pobreza de medir la utilidad de aprender solo por «si te sirve para apañarte». Yo empecé con el coreano pasados los cincuenta. Todavía no sé ni pedir bien en un restaurante, pero los sonidos de la ciudad han empezado a sonarme distintos.
{単語|たんご}を{一|ひと}つ{覚|おぼ}えるたびに、{母語|ぼご}で{当|あ}たり{前|まえ}だと{思|おも}っていた{区別|くべつ}が、{当|あ}たり{前|まえ}ではなくなる。{暗記|あんき}は{確|たし}かに{退屈|たいくつ}だ。しかし、あの{遠|とお}{回|まわ}りの{時間|じかん}こそが、{他人|たにん}の{世界|せかい}に{入|はい}っていくための{助走|じょそう}なのである。{効率|こうりつ}を{理由|りゆう}に{削|けず}ってしまえば、{議論|ぎろん}の{場|ば}に{立|た}っても、{結局|けっきょく}は{自分|じぶん}の{物差|ものさ}しで{相手|あいて}を{測|はか}るだけに{終|お}わりかねない。 // Cada vez que aprendes una palabra, una distinción que en tu lengua dabas por evidente deja de serlo. Memorizar es aburrido, es verdad. Pero precisamente ese tiempo de rodeos es la carrerilla para entrar en el mundo de otro. Si lo recortamos en nombre de la eficiencia, corremos el riesgo de que, aun puestos a debatir, acabemos midiendo al otro con nuestra propia vara.
?Ａが「{電卓|でんたく}」の{例|れい}を{挙|あ}げたのは{何|なに}のためか。 // {今|いま}の{教育|きょういく}が{時代|じだい}に{合|あ}っていないと{示|しめ}すため // {計算|けいさん}の{能力|のうりょく}が{低下|ていか}していると{示|しめ}すため // {機械|きかい}は{間違|まちが}いが{多|おお}いと{示|しめ}すため // {暗記|あんき}には{大|おお}きな{価値|かち}があると{示|しめ}すため // «いつまでも手計算をさせているようなものだ»: seguir igual cuando la herramienta ya cambió.
?{外国語|がいこくご}の{学習|がくしゅう}について、ＡとＢに{共通|きょうつう}する{考|かんが}えはどれか。 // {外国語|がいこくご}を{学|まな}ぶことには{意義|いぎ}がある // {単語|たんご}の{暗記|あんき}は{今後|こんご}も{続|つづ}けるべきだ // {翻訳機|ほんやくき}は{使|つか}わないほうがよい // {学校|がっこう}{教育|きょういく}を{直|ただ}ちに{変|か}えるべきだ // A no dice que sobre («不要だと言うのではない») y B la defiende por entero.
?{単語|たんご}の{暗記|あんき}について、ＡとＢはどう{述|の}べているか。 // Ａは{時間|じかん}の{使|つか}い{方|かた}として{疑問|ぎもん}を{示|しめ}し、Ｂは{必要|ひつよう}な{過程|かてい}だとしている // ＡもＢも、{退屈|たいくつ}なので{減|へ}らすべきだとしている // Ａは{議論|ぎろん}の{基礎|きそ}だとし、Ｂは{機械|きかい}に{任|まか}せるべきだとしている // ＡもＢも、{語学|ごがく}の{最|もっと}も{楽|たの}しい{部分|ぶぶん}だとしている // Para B es «助走», la carrerilla; para A, tiempo que se puede ahorrar.
?Ｂが{心配|しんぱい}しているのはどのようなことか。 // {自分|じぶん}の{基準|きじゅん}だけで{他者|たしゃ}を{理解|りかい}したつもりになること // {外国|がいこく}で{注文|ちゅうもん}も{満足|まんぞく}にできなくなること // {翻訳機|ほんやくき}の{値段|ねだん}が{高|たか}くなること // {年|とし}を{取|と}ってから{語学|ごがく}を{始|はじ}める{人|ひと}が{減|へ}ること // «自分の物差しで相手を測るだけに終わりかねない».
#L // ボランティア{通訳|つうやく}の{募集|ぼしゅう} // Se buscan intérpretes voluntarios
【{市民|しみん}{通訳|つうやく}ボランティア　{登録者|とうろくしゃ}{募集|ぼしゅう}{要項|ようこう}】{市|し}では、{外国人|がいこくじん}{住民|じゅうみん}が{行政|ぎょうせい}の{窓口|まどぐち}や{学校|がっこう}、{医療|いりょう}{機関|きかん}{等|とう}を{利用|りよう}する{際|さい}に{同|どう}{行|い}し、{意思|いし}の{疎通|そつう}を{支援|しえん}するボランティアを{募集|ぼしゅう}します。{活動|かつどう}は{無償|むしょう}ですが、{交通費|こうつうひ}は{一日|いちにち}{千円|せんえん}を{上限|じょうげん}に{実費|じっぴ}を{支給|しきゅう}します。 // [Bases para inscribirse como intérprete ciudadano voluntario] El municipio busca voluntarios que acompañen a los residentes extranjeros a ventanillas, escuelas, centros médicos, etc., y les ayuden a comunicarse. La actividad no es remunerada, pero se abonan los gastos reales de transporte, con un máximo de 1.000 yenes al día.
■{登録|とうろく}の{要件|ようけん}：{次|つぎ}のすべてを{満|み}たす{方|かた}。（{一|いち}）{満|まん}{十八歳|じゅうはっさい}{以上|いじょう}で、{市内|しない}に{在住|ざいじゅう}、{在勤|ざいきん}または{在学|ざいがく}していること。（{二|に}）{日本語|にほんご}と、{対象|たいしょう}{言語|げんご}のいずれかで{日常|にちじょう}{会話|かいわ}に{支障|ししょう}がないこと（{国籍|こくせき}は{問|と}いません）。（{三|さん}）{事前|じぜん}{研修|けんしゅう}の{全|ぜん}{日程|にってい}に{参加|さんか}できること。 // ■ Requisitos: cumplir todos los siguientes. (1) Tener 18 años cumplidos y residir, trabajar o estudiar en el municipio. (2) Desenvolverse sin dificultad en conversaciones cotidianas en japonés y en alguno de los idiomas previstos (sin requisito de nacionalidad). (3) Poder asistir a todas las sesiones del curso previo.
■{研修|けんしゅう}：{五月|ごがつ}{十日|とおか}、{十七日|じゅうしちにち}、{二十四日|にじゅうよっか}（いずれも{土曜|どよう}、{午後|ごご}{一時|いちじ}から{四時|よじ}まで）。{医療|いりょう}{機関|きかん}での{活動|かつどう}を{希望|きぼう}する{方|かた}は、{上記|じょうき}に{加|くわ}え、{六月|ろくがつ}{七日|なのか}の{専門|せんもん}{研修|けんしゅう}の{受講|じゅこう}が{必須|ひっす}となります。なお、{過去|かこ}{二年|にねん}{以内|いない}に{本|ほん}{研修|けんしゅう}を{修了|しゅうりょう}した{方|かた}は、{上記|じょうき}{三日間|みっかかん}の{受講|じゅこう}を{免除|めんじょ}します。 // ■ Curso: 10, 17 y 24 de mayo (los tres, sábado, de 13:00 a 16:00). Quien desee colaborar en centros médicos deberá asistir obligatoriamente, además, a la formación especializada del 7 de junio. Quienes hayan completado este curso en los últimos dos años quedan exentos de esas tres sesiones.
■{活動上|かつどうじょう}の{遵守|じゅんしゅ}{事項|じこう}：{活動|かつどう}を{通|つう}じて{知|し}り{得|え}た{個人|こじん}{情報|じょうほう}は、{登録|とうろく}を{抹消|まっしょう}した{後|あと}も{含|ふく}め、{一切|いっさい}{口外|こうがい}してはなりません。また、{通訳|つうやく}の{範囲|はんい}を{超|こ}える{助言|じょげん}や、{利用者|りようしゃ}との{金銭|きんせん}および{物品|ぶっぴん}の{授受|じゅじゅ}は、{理由|りゆう}のいかんを{問|と}わず{禁止|きんし}します。{契約書|けいやくしょ}{等|とう}、{法的|ほうてき}な{効力|こうりょく}を{伴|ともな}う{文書|ぶんしょ}の{翻訳|ほんやく}はお{引|ひ}き{受|う}けできません。 // ■ Normas: no se podrá divulgar en absoluto la información personal conocida durante la actividad, tampoco después de darse de baja. Asimismo, se prohíben, sea cual sea el motivo, los consejos que excedan la interpretación y el intercambio de dinero u objetos con los usuarios. No se aceptan traducciones de documentos con efecto legal, como contratos.
■{申|もう}し{込|こ}み：{四月|しがつ}{二十五日|にじゅうごにち}（{金|きん}）{午後|ごご}{五時|ごじ}までに、{市|し}のホームページから{手続|てつづ}きを{行|い}ってください。{窓口|まどぐち}での{申|もう}し{込|こ}みをご{希望|きぼう}の{場合|ばあい}は、{事前|じぜん}にお{電話|でんわ}ください。{応募|おうぼ}{多数|たすう}の{場合|ばあい}は、{対象|たいしょう}{言語|げんご}の{需要|じゅよう}を{考慮|こうりょ}のうえ{選考|せんこう}し、{結果|けっか}は{五月|ごがつ}{二日|ふつか}までに{全員|ぜんいん}に{通知|つうち}します。 // ■ Inscripción: tramítela en la web municipal antes de las 17:00 del viernes 25 de abril. Si prefiere hacerlo en ventanilla, llame antes por teléfono. Si hay muchas solicitudes, se hará una selección teniendo en cuenta la demanda de cada idioma, y se notificará el resultado a todos antes del 2 de mayo.
?{次|つぎ}のうち、{登録|とうろく}の{要件|ようけん}を{満|み}たしているのは{誰|だれ}か。 // {市外|しがい}に{住|す}み、{市内|しない}の{大学|だいがく}に{通|かよ}う{二十歳|はたち}の{留学生|りゅうがくせい} // {市内|しない}に{住|す}む{十七歳|じゅうななさい}の{高校生|こうこうせい} // {研修|けんしゅう}に{一日|いちにち}だけ{参加|さんか}できない{会社員|かいしゃいん} // {市外|しがい}に{住|す}み、{市外|しがい}で{働|はたら}く{通訳|つうやく}の{専門家|せんもんか} // Basta con vivir, trabajar «o estudiar» (在学) en el municipio; la nacionalidad no importa.
?{昨年|さくねん}この{研修|けんしゅう}を{修了|しゅうりょう}した{人|ひと}が、{病院|びょういん}での{活動|かつどう}を{希望|きぼう}する{場合|ばあい}、どの{研修|けんしゅう}を{受|う}けなければならないか。 // {六月|ろくがつ}{七日|なのか}の{研修|けんしゅう}だけ // {五月|ごがつ}の{三日間|みっかかん}の{研修|けんしゅう}だけ // {五月|ごがつ}と{六月|ろくがつ}のすべての{研修|けんしゅう} // どの{研修|けんしゅう}も{受|う}けなくてよい // Está exento de las tres de mayo, pero la especializada es obligatoria para los centros médicos.
?{活動中|かつどうちゅう}にしてもよいことはどれか。 // {学校|がっこう}の{面談|めんだん}に{同|どう}{行|い}し、{話|はなし}の{内容|ないよう}を{訳|やく}す // お{礼|れい}として{渡|わた}された{菓子|かし}を{受|う}け{取|と}る // {部屋|へや}を{借|か}りる{契約書|けいやくしょ}を{翻訳|ほんやく}する // どの{病院|びょういん}がよいか{自分|じぶん}の{意見|いけん}で{勧|すす}める // Lo demás está prohibido: objetos, documentos legales y consejos.
?{申|もう}し{込|こ}みについて、{正|ただ}しいものはどれか。 // {窓口|まどぐち}で{申|もう}し{込|こ}むには、{先|さき}に{電話|でんわ}をする{必要|ひつよう}がある // {選考|せんこう}の{結果|けっか}は、{選|えら}ばれた{人|ひと}だけに{知|し}らされる // {申|もう}し{込|こ}みが{多|おお}い{場合|ばあい}は、{早|はや}い{者|もの}{順|じゅん}に{決|き}まる // {申|もう}し{込|こ}みは{五月|ごがつ}{二日|ふつか}まで{受|う}け{付|つ}けている // «窓口での申し込みをご希望の場合は、事前にお電話ください».
@4
#E // {引|ひ}っ{越|こ}しの{見積|みつ}もり // Presupuesto de mudanza
Operadora: お{見積|みつ}もりですが、{土日|どにち}は{混|こ}み{合|あ}うため、{平日|へいじつ}より{二|に}{万|まん}{円|えん}ほど{高|たか}くなります。 // Sobre el presupuesto: los fines de semana hay mucha demanda y sale unos veinte mil yenes más caro que entre semana.
Yumi: {平日|へいじつ}は{仕事|しごと}があるので、{休|やす}みを{取|と}らないと{難|むずか}しいですね。 // Entre semana trabajo, así que tendría que pedir fiesta.
Operadora: でしたら、{金曜|きんよう}の{夕方|ゆうがた}からの{便|びん}はいかがでしょう。{平日|へいじつ}{料金|りょうきん}のままで、{翌朝|よくあさ}から{片|かた}づけができますよ。 // En ese caso, ¿qué le parece el viernes por la tarde? Con tarifa de diario, y a la mañana siguiente ya puede ordenar.
Yumi: それなら{半日|はんにち}{休|やす}むだけで{済|す}みますね。そうします。{段|だん}ボール{箱|ばこ}も{料金|りょうきん}に{入|はい}っていますか。 // Así me basta con medio día libre. De acuerdo. ¿Las cajas también van incluidas?
Operadora: {箱|はこ}は{三|さん}{十枚|じゅうまい}まで{無料|むりょう}です。ただし、{使|つか}い{終|お}わった{箱|はこ}の{回収|かいしゅう}は{別|べつ}{料金|りょうきん}になります。 // Hasta treinta cajas son gratis. Eso sí, la recogida de las cajas usadas se cobra aparte.
?{女|おんな}の{人|ひと}は{引|ひ}っ{越|こ}しをいつするか。 // {金曜日|きんようび}の{夕方|ゆうがた} // {金曜日|きんようび}の{朝|あさ} // {土曜日|どようび}の{朝|あさ} // {日曜日|にちようび}の{夕方|ゆうがた} // Tarifa de diario y solo medio día de fiesta: el viernes por la tarde.
?{料金|りょうきん}に{含|ふく}まれていないものは{何|なに}か。 // {使|つか}った{箱|はこ}の{回収|かいしゅう} // {三|さん}{十枚|じゅうまい}の{箱|はこ} // {夕方|ゆうがた}の{作業|さぎょう} // {荷物|にもつ}の{運送|うんそう} // «使い終わった箱の回収は別料金になります».
#E // {検査|けんさ}の{結果|けっか} // Los resultados del análisis
Médico: {検査|けんさ}の{結果|けっか}ですが、{血圧|けつあつ}が{去年|きょねん}より{少|すこ}し{高|たか}くなっていますね。 // Sobre los resultados: la tensión le ha subido un poco respecto al año pasado.
Paciente: {塩分|えんぶん}は{控|ひか}えているつもりなんですが。 // Pues creo que controlo la sal.
Médico: {食事|しょくじ}の{内容|ないよう}より、{食|た}べる{時間|じかん}が{気|き}になります。{夜|よる}{十時|じゅうじ}{過|す}ぎに{召|め}し{上|あ}がることが{多|おお}いようですね。 // Más que lo que come, me preocupa la hora. Veo que a menudo cena después de las diez.
Paciente: {残業|ざんぎょう}が{続|つづ}くと、どうしてもそうなってしまって。 // Cuando se me juntan las horas extra, no puedo evitarlo.
Médico: では、{夕方|ゆうがた}に{軽|かる}く{何|なに}か{食|た}べておいて、{帰宅後|きたくご}は{少|すく}なめにしてください。{薬|くすり}はまだ{必要|ひつよう}ありません。 // Entonces tome algo ligero por la tarde y cene poco al llegar a casa. Todavía no hace falta medicación.
?{医者|いしゃ}は{何|なに}が{問題|もんだい}だと{言|い}っているか。 // {夕食|ゆうしょく}の{時間|じかん}が{遅|おそ}いこと // {塩分|えんぶん}を{取|と}りすぎること // {薬|くすり}を{飲|の}んでいないこと // {食事|しょくじ}の{量|りょう}が{足|た}りないこと // «食事の内容より、食べる時間が気になります».
?{患者|かんじゃ}はこれからどうするか。 // {夕方|ゆうがた}に{少|すこ}し{食|た}べ、{夜|よる}の{食事|しょくじ}を{減|へ}らす // {夕食|ゆうしょく}を{全|まった}く{食|た}べない // {毎日|まいにち}、{薬|くすり}を{飲|の}む // {血圧|けつあつ}をもう{一度|いちど}{測|はか}る // Algo ligero por la tarde y poca cantidad al volver a casa.
#E // {取引|とりひき}{先|さき}からの{伝言|でんごん} // Mensaje de una proveedora
Proveedora: お{世話|せわ}になっております。{明日|あした}の{打|う}ち{合|あ}わせの{件|けん}でお{電話|でんわ}いたしました。 // Buenas tardes. Le llamo por la reunión de mañana.
Proveedora: {二時|にじ}にそちらへ{伺|うかが}う{予定|よてい}でしたが、{前|まえ}の{仕事|しごと}が{長引|ながび}きそうでして、{三十分|さんじゅっぷん}{遅|おく}らせていただけないでしょうか。 // Iba a visitarles a las dos, pero parece que el trabajo anterior se alargará. ¿Podríamos retrasarla media hora?
Proveedora: なお、{見本|みほん}は{本日|ほんじつ}お{送|おく}りしましたので、{先|さき}にご{覧|らん}いただけますと{幸|さいわ}いです。 // Por otra parte, hoy les he enviado las muestras; les agradecería que las vieran antes.
Proveedora: {三時|さんじ}からご{予定|よてい}がある{場合|ばあい}は、{別|べつ}の{日|ひ}に{改|あらた}めますので、{今日中|きょうじゅう}にお{電話|でんわ}をください。 // Si tienen un compromiso a partir de las tres, lo dejamos para otro día: llámenme hoy mismo.
?{女|おんな}の{人|ひと}は{何|なに}を{頼|たの}んでいるか。 // {打|う}ち{合|あ}わせを{遅|おそ}く{始|はじ}めること // {打|う}ち{合|あ}わせの{場所|ばしょ}を{変|か}えること // {見本|みほん}を{送|おく}ってもらうこと // {打|う}ち{合|あ}わせを{中止|ちゅうし}すること // «{三十分|さんじゅっぷん}遅らせていただけないでしょうか».
?どんな{場合|ばあい}に{電話|でんわ}をしなければならないか。 // {三時|さんじ}から{予定|よてい}がある{場合|ばあい} // {見本|みほん}が{届|とど}いた{場合|ばあい} // {二時|にじ}{半|はん}に{会|あ}える{場合|ばあい} // {見本|みほん}を{気|き}に{入|い}った{場合|ばあい} // «三時からご予定がある場合は … 今日中にお電話をください».
#E // なくなる{会議|かいぎ} // La reunión que desaparece
Oficinista: {来月|らいげつ}から{朝|あさ}の{会議|かいぎ}がなくなるって、{本当|ほんとう}ですか。 // ¿Es verdad que a partir del mes que viene no habrá reunión por las mañanas?
Compañera de oficina: ええ。{報告|ほうこく}だけなら、{画面|がめん}で{読|よ}めば{十分|じゅうぶん}だという{声|こえ}が{多|おお}くて。 // Sí. Mucha gente decía que, si solo es informar, basta con leerlo en pantalla.
Oficinista: {助|たす}かります。ただ、{顔|かお}を{合|あ}わせる{機会|きかい}まで{減|へ}るのは、{少|すこ}し{心配|しんぱい}ですね。 // Es un alivio. Aunque me preocupa un poco que también nos veamos menos.
Compañera de oficina: {私|わたし}もそう{言|い}ったの。それで、{週|しゅう}に{一度|いちど}、{昼食|ちゅうしょく}をとりながら{話|はな}す{時間|じかん}を{設|もう}けることになったのよ。 // Eso mismo dije yo. Por eso habrá un rato a la semana para charlar mientras comemos.
Oficinista: それはいいですね。{参加|さんか}は{自由|じゆう}ですか。 // Qué bien. ¿Es voluntario?
Compañera de oficina: もちろん。{仕事|しごと}の{話|はなし}は{抜|ぬ}きで、という{条|じょう}{件|けん}つきでね。 // Claro. Con una condición: nada de hablar de trabajo.
?{朝|あさ}の{会議|かいぎ}がなくなるのはなぜか。 // {報告|ほうこく}は{読|よ}めば{足|た}りるから // {参加|さんか}する{人|ひと}が{少|すく}ないから // {昼食|ちゅうしょく}の{時間|じかん}と{重|かさ}なるから // {社員|しゃいん}の{数|かず}が{減|へ}ったから // «報告だけなら、画面で読めば十分だ».
?{昼食|ちゅうしょく}の{集|あつ}まりについて、{正|ただ}しいものはどれか。 // {仕事|しごと}の{話|はなし}はしない // {全員|ぜんいん}が{必|かなら}ず{参加|さんか}する // {毎日|まいにち}{行|おこな}われる // {報告書|ほうこくしょ}を{読|よ}む // «仕事の話は抜きで», una vez a la semana y voluntario.
@5
#E // {講演|こうえん}「{退屈|たいくつ}のすすめ」 // Conferencia: elogio del aburrimiento
Conferenciante: {私|わたし}たちは、すき{間|ま}の{時間|じかん}まで{何|なに}かでうめようとします。{電車|でんしゃ}を{待|ま}つ{三分|さんぷん}でさえ、{画面|がめん}を{眺|なが}めずにはいられません。 // Intentamos llenar con algo hasta los huecos. Ni en los tres minutos de espera del tren podemos dejar de mirar la pantalla.
Conferenciante: ところが、{私|わたし}{自身|じしん}を{振|ふ}り{返|かえ}ると、よい{案|あん}はたいてい、{何|なに}もしていない{時|とき}に{浮|う}かんでいるのです。 // Sin embargo, si miro atrás, las buenas ideas casi siempre me han venido cuando no hacía nada.
Conferenciante: {頭|あたま}は、{休|やす}んでいるように{見|み}えて、{集|あつ}めた{情報|じょうほう}をひそかに{結|むす}びつけているのでしょう。 // La cabeza parece descansar, pero seguramente está enlazando en secreto la información reunida.
Conferenciante: ですから{私|わたし}は、{退屈|たいくつ}を{悪者|わるもの}{扱|あつか}いする{風潮|ふうちょう}に、あえて{異議|いぎ}を{唱|とな}えたいと{思|おも}います。 // Por eso quiero llevar la contraria, a propósito, a esa moda de tratar el aburrimiento como a un villano.
?{講演者|こうえんしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。 // {退屈|たいくつ}な{時間|じかん}にも{価値|かち}がある // すき{間|ま}の{時間|じかん}を{活用|かつよう}すべきだ // {情報|じょうほう}をもっと{集|あつ}めるべきだ // {待|ま}ち{時間|じかん}を{減|へ}らすべきだ // «退屈を悪者扱いする風潮に、あえて{異議|いぎ}を{唱|とな}えたい».
?{何|なに}もしていない{時|とき}、{頭|あたま}はどうなっていると{考|かんが}えているか。 // {情報|じょうほう}を{結|むす}びつけている // {完全|かんぜん}に{休|やす}んでいる // {情報|じょうほう}を{忘|わす}れようとしている // {新|あたら}しい{情報|じょうほう}を{集|あつ}めている // «集めた情報をひそかに結びつけている». La información ya se había reunido antes.
#E // {町|まち}{工場|こうじょう}の{社長|しゃちょう} // El dueño de un pequeño taller
Reportera: {大手|おおて}からの{注文|ちゅうもん}を{断|ことわ}ったことがあるそうですね。 // Tengo entendido que una vez rechazó un pedido de una gran empresa.
Dueño del taller: ええ。{数|かず}を{優先|ゆうせん}すれば、{品質|ひんしつ}にしわ{寄|よ}せが{来|く}る。それだけは{避|さ}けたかったんです。 // Sí. Si das prioridad a la cantidad, lo paga la calidad. Eso era lo único que quería evitar.
Reportera: {経営|けいえい}の{面|めん}では、{痛手|いたで}だったのではありませんか。 // ¿No fue un golpe para el negocio?
Dueño del taller: {一時|いちじ}は{火|ひ}の{車|くるま}でしたよ。ですが、{断|ことわ}ったことがかえって{評判|ひょうばん}になり、「あそこなら{任|まか}せられる」と{小|ちい}さな{注文|ちゅうもん}が{相次|あいつ}ぎましてね。 // Por un tiempo estuvimos con el agua al cuello. Pero aquel rechazo nos dio buena fama y empezaron a llegar pedidos pequeños: «De ese taller te puedes fiar».
Reportera: {後|あと}を{継|つ}ぐ{人|ひと}には、{何|なに}を{伝|つた}えたいですか。 // ¿Qué le gustaría transmitir a quien le suceda?
Dueño del taller: {技術|ぎじゅつ}は{見|み}て{覚|おぼ}えればいい。{伝|つた}えたいのは、{断|ことわ}る{勇気|ゆうき}のほうです。 // La técnica se aprende mirando. Lo que quiero transmitir es el valor de decir que no.
?{社長|しゃちょう}が{大手|おおて}の{注文|ちゅうもん}を{断|ことわ}ったのはなぜか。 // {品質|ひんしつ}を{落|お}としたくなかったから // {値段|ねだん}が{安|やす}すぎたから // {評判|ひょうばん}を{上|あ}げたかったから // {小|ちい}さな{注文|ちゅうもん}が{多|おお}かったから // «品質にしわ寄せが来る。それだけは避けたかった». La buena fama vino después.
?{後継者|こうけいしゃ}に{最|もっと}も{伝|つた}えたいことは{何|なに}か。 // {引|ひ}き{受|う}けない{勇気|ゆうき} // {細|こま}かい{技術|ぎじゅつ} // {経営|けいえい}の{知識|ちしき} // {大手|おおて}との{付|つ}き{合|あ}い{方|かた} // «伝えたいのは、断る勇気のほうです».
#E // {発売日|はつばいび}をめぐって // La fecha de lanzamiento
Compañera de oficina: {部長|ぶちょう}、{新商品|しんしょうひん}の{発売|はつばい}を{早|はや}めるというお{話|はなし}ですが、いささか{無理|むり}があるかと{存|ぞん}じます。 // Jefe, sobre adelantar el lanzamiento del nuevo producto: me parece algo forzado.
Jefe: {他社|たしゃ}に{先|さき}を{越|こ}されたら、{元|もと}も{子|こ}もないだろう。 // Si la competencia se nos adelanta, no habrá servido de nada.
Compañera de oficina: おっしゃる{通|とお}りです。ただ、{安全|あんぜん}{試験|しけん}を{省|はぶ}いて{万一|まんいち}のことがあれば、{信用|しんよう}は{取|と}り{戻|もど}せません。 // Tiene razón. Pero si nos saltamos las pruebas de seguridad y pasa algo, no recuperaremos la confianza.
Jefe: では、どうしろと{言|い}うんだ。 // Entonces, ¿qué propones?
Compañera de oficina: {発売日|はつばいび}はそのままで、{予約|よやく}の{受付|うけつけ}だけを{先|さき}に{始|はじ}めてはいかがでしょう。{話題|わだい}を{集|あつ}めつつ、{試験|しけん}の{時間|じかん}も{確保|かくほ}できます。 // ¿Y si mantenemos la fecha y abrimos antes solo las reservas? Generamos interés y aseguramos tiempo para las pruebas.
Jefe: なるほど、それなら{出|で}{遅|おく}れることもないな。その{線|せん}で{進|すす}めてくれ。 // Ya veo, así tampoco nos quedamos atrás. Adelante en esa línea.
?{女|おんな}の{人|ひと}が{心配|しんぱい}していることは{何|なに}か。 // {安全|あんぜん}の{確認|かくにん}が{不|ふ}{十分|じゅうぶん}になること // {他社|たしゃ}に{先|さき}を{越|こ}されること // {予約|よやく}が{集|あつ}まらないこと // {発売日|はつばいび}が{遅|おく}れること // Lo de la competencia le preocupa al jefe; a ella, saltarse las pruebas.
?{結局|けっきょく}、どうすることになったか。 // {発売日|はつばいび}は{変|か}えず、{予約|よやく}だけ{早|はや}く{始|はじ}める // {発売日|はつばいび}を{早|はや}める // {安全|あんぜん}{試験|しけん}を{省|はぶ}く // {発売|はつばい}を{取|と}りやめる // «{発売日|はつばいび}はそのままで、予約の受付だけを先に始めては».
#E // {方言|ほうげん}は{今|いま} // Los dialectos, hoy
Presentadora: {最近|さいきん}、{若|わか}い{人|ひと}の{間|あいだ}で{方言|ほうげん}が{見直|みなお}されているそうですね。 // Parece que entre los jóvenes se están revalorizando los dialectos.
Profesora: ええ。かつては「{直|なお}すべきもの」とされ、{都会|とかい}に{出|で}ると{隠|かく}す{人|ひと}も{少|すく}なくありませんでした。 // Sí. Antes se veían como algo que había que corregir, y no pocos los ocultaban al irse a la ciudad.
Presentadora: それが{今|いま}や、{親|した}しみを{表|あらわ}す{手段|しゅだん}になっているわけですね。 // Y ahora se han convertido en una forma de mostrar cercanía.
Profesora: ただ、{手放|てばな}しでは{喜|よろこ}べません。{語尾|ごび}だけをまねて{楽|たの}しむ{一方|いっぽう}で、{土地|とち}の{暮|く}らしに{根|ね}ざした{言葉|ことば}は、{話|はな}し{手|て}とともに{消|き}えつつあるのです。 // Pero no es para alegrarse sin más. Mientras se imitan por diversión las terminaciones, las palabras arraigadas en la vida del lugar van desapareciendo con sus hablantes.
Presentadora: では、{今|いま}、{何|なに}が{必要|ひつよう}でしょうか。 // Entonces, ¿qué hace falta ahora?
Profesora: {流行|りゅうこう}はいずれ{去|さ}ります。お{年寄|としよ}りの{話|はなし}を{録音|ろくおん}しておくことが、{何|なに}より{急|いそ}がれます。 // Las modas acaban pasando. Lo más urgente es grabar lo que cuentan los mayores.
?{専門家|せんもんか}が{心配|しんぱい}していることは{何|なに}か。 // {暮|く}らしに{結|むす}びついた{言葉|ことば}が{消|き}えること // {若者|わかもの}が{方言|ほうげん}を{隠|かく}すこと // {方言|ほうげん}が{都会|とかい}で{流行|りゅうこう}すること // {語尾|ごび}の{使|つか}い{方|かた}が{変|か}わること // «土地の暮らしに根ざした言葉は … 消えつつある». Ocultar el dialecto era cosa de antes.
?{今|いま}、{何|なに}をすべきだと{言|い}っているか。 // {高齢者|こうれいしゃ}の{話|はなし}を{記録|きろく}する // {学校|がっこう}で{方言|ほうげん}を{直|なお}す // {語尾|ごび}を{正|ただ}しく{教|おし}える // {方言|ほうげん}を{流行|りゅうこう}させる // «お年寄りの話を録音しておくことが、何より急がれます».
@1
#E // {図書館|としょかん}で // En la biblioteca
Ken: すみません。この {本|ほん}は {何日|なんにち} {借|か}りる ことが できますか。 // Perdone. ¿Cuántos días puedo llevarme este libro?
Librera: {二週間|にしゅうかん}です。{一人|ひとり} {五|ご}{冊|さつ}まで {借|か}りる ことが できますよ。 // Dos semanas. Cada persona puede llevarse hasta cinco.
Ken: じゃあ、この {三|さん}{冊|さつ}を お{願|ねが}いします。あの、{日曜日|にちようび}も {開|あ}いて いますか。 // Entonces, estos tres, por favor. Esto... ¿abren también los domingos?
Librera: はい、{日曜日|にちようび}は {五時|ごじ}までです。{休|やす}みは {月曜日|げつようび}です。 // Sí, los domingos hasta las cinco. Cerramos los lunes.
?{男|おとこ}の {人|ひと}は {本|ほん}を {何冊|なんさつ} {借|か}りますか。 // {三|さん}{冊|さつ} // {五|ご}{冊|さつ} // {二|に}{冊|さつ} // {一|いっ}{冊|さつ} // Se puede hasta cinco, pero dice «この 三冊を お願いします».
?{図書館|としょかん}の {休|やす}みは いつですか。 // {月曜日|げつようび} // {日曜日|にちようび} // {土曜日|どようび} // {水曜日|すいようび} // «休みは 月曜日です». El domingo cierra a las cinco, pero abre.
#E // {朝|あさ}ご{飯|はん} // El desayuno
Aya: ケンさんは {毎朝|まいあさ} {何|なに}を {食|た}べますか。 // Ken, ¿qué desayunas cada mañana?
Ken: いつも パンと {卵|たまご}です。でも、{今日|きょう}は {時間|じかん}が ありませんでしたから、バナナだけ {食|た}べました。 // Siempre pan y huevos. Pero hoy no tenía tiempo, así que solo he comido un plátano.
Aya: {私|わたし}は ご{飯|はん}と {魚|さかな}です。{母|はは}が {作|つく}ります。 // Yo, arroz y pescado. Lo hace mi madre.
Ken: いいですね。{私|わたし}も {日本|にほん}の {朝|あさ}ご{飯|はん}が {食|た}べたいです。 // Qué bien. Yo también quiero comer un desayuno japonés.
Aya: じゃあ、{日曜日|にちようび}の {朝|あさ}、うちへ {来|き}て ください。 // Pues ven a casa el domingo por la mañana.
?{男|おとこ}の {人|ひと}は {今日|きょう} {何|なに}を {食|た}べましたか。 // バナナ // パンと {卵|たまご} // ご{飯|はん}と {魚|さかな} // {何|なに}も {食|た}べませんでした // «今日は … バナナだけ 食べました». Lo del pan es lo de siempre.
?{男|おとこ}の {人|ひと}は {日曜日|にちようび}に どう しますか。 // {女|おんな}の {人|ひと}の うちへ {行|い}きます // {店|みせ}で {魚|さかな}を {買|か}います // {母|はは}と {料理|りょうり}を します // {一人|ひとり}で パンを {食|た}べます // Le invitan a desayunar: «日曜日の 朝、うちへ 来て ください».
#E // {新|あたら}しい {部屋|へや} // La habitación nueva
Yumi: {新|あたら}しい {部屋|へや}は どうですか。 // ¿Qué tal la habitación nueva?
Ken: {前|まえ}の {部屋|へや}より {広|ひろ}いです。でも、{駅|えき}から ちょっと {遠|とお}いです。 // Es más grande que la de antes. Pero está un poco lejos de la estación.
Yumi: {歩|ある}いて {何分|なんぷん}ですか。 // ¿Cuánto se tarda andando?
Ken: {二十分|にじゅっぷん}です。ですから、{昨日|きのう} {自転車|じてんしゃ}を {買|か}いました。 // Veinte minutos. Por eso ayer me compré una bicicleta.
Yumi: それは {便利|べんり}ですね。{近|ちか}くに {店|みせ}は ありますか。 // Qué práctico. ¿Hay tiendas cerca?
Ken: はい、{隣|となり}が パン{屋|や}です。{毎朝|まいあさ} いい においが します。 // Sí, al lado hay una panadería. Todas las mañanas huele muy bien.
?{新|あたら}しい {部屋|へや}は どんな {部屋|へや}ですか。 // {広|ひろ}いですが、{駅|えき}から {遠|とお}いです // {駅|えき}から {近|ちか}いですが、{狭|せま}いです // {狭|せま}いですが、{静|しず}かです // {広|ひろ}くて、{駅|えき}から {近|ちか}いです // «前の 部屋より 広いです。でも、駅から ちょっと 遠いです».
?{男|おとこ}の {人|ひと}は {昨日|きのう} {何|なに}を {買|か}いましたか。 // {自転車|じてんしゃ} // パン // かばん // {靴|くつ} // «昨日 自転車を 買いました».
#E // {先生|せんせい}の {話|はなし} // Lo que dice la profesora
Profesora: {皆|みな}さん、{明日|あした}は {動物園|どうぶつえん}へ {行|い}きます。{朝|あさ} {九時|くじ}に {学校|がっこう}の {門|もん}の {前|まえ}に {来|き}て ください。 // Escuchad: mañana vamos al zoo. Venid a las nueve delante de la puerta del colegio.
Profesora: お{弁当|べんとう}と {飲|の}み{物|もの}を {持|も}って きて ください。お{菓子|かし}は {持|も}って こないで ください。 // Traed la comida y algo de beber. No traigáis dulces.
Profesora: {雨|あめ}の {日|ひ}は {動物園|どうぶつえん}へ {行|い}きません。{学校|がっこう}で {映画|えいが}を {見|み}ます。 // Si llueve, no iremos al zoo. Veremos una película en el colegio.
?{明日|あした}、{何|なに}を {持|も}って きますか。 // お{弁当|べんとう}と {飲|の}み{物|もの} // お{弁当|べんとう}と お{菓子|かし} // {飲|の}み{物|もの}と お{菓子|かし} // {傘|かさ}と お{菓子|かし} // Los dulces, no: «お菓子は 持って こないで ください».
?{雨|あめ}の {日|ひ}は {何|なに}を しますか。 // {学校|がっこう}で {映画|えいが}を {見|み}ます // {動物園|どうぶつえん}へ {行|い}きます // うちで {休|やす}みます // {門|もん}の {前|まえ}で {待|ま}ちます // «学校で 映画を 見ます».
@2
#E // {忘|わす}れ{物|もの} // Un objeto perdido
Yumi: すみません、{昨日|きのう} この {電車|でんしゃ}に {傘|かさ}を {忘|わす}れて しまったんですが。 // Perdone, ayer me dejé el paraguas en este tren.
Jefe de estación: どんな {傘|かさ}ですか。 // ¿Cómo es?
Yumi: {青|あお}くて、{小|ちい}さい {花|はな}の {絵|え}が ついて います。{長|なが}い {傘|かさ}です。 // Azul, con dibujos de florecitas. Es un paraguas largo.
Jefe de estación: {少々|しょうしょう} お{待|ま}ち ください。……{青|あお}い {傘|かさ}は {二本|にほん} ありますが、{花|はな}の {絵|え}の ものは ないようです。{終点|しゅうてん}の {駅|えき}に {届|とど}いて いるかもしれません。 // Un momento... Hay dos paraguas azules, pero parece que ninguno con flores. Quizá lo hayan llevado a la estación final.
Yumi: そうですか。では、{終点|しゅうてん}まで {行|い}って みます。 // Ya veo. Entonces me acercaré a la estación final.
Jefe de estación: {遠|とお}いですから、{先|さき}に {電話|でんわ}で {聞|き}いて あげましょう。 // Está lejos. Antes se lo pregunto yo por teléfono.
?{女|おんな}の {人|ひと}の {傘|かさ}は どんな {傘|かさ}ですか。 // {青|あお}くて {長|なが}い {花|はな}の {傘|かさ} // {青|あお}くて {短|みじか}い {傘|かさ} // {白|しろ}くて {長|なが}い {傘|かさ} // {白|しろ}い {花|はな}の {小|ちい}さい {傘|かさ} // Azul, largo y con flores. Lo pequeño son las flores.
?{駅|えき}の {人|ひと}は これから {何|なに}を しますか。 // {終点|しゅうてん}の {駅|えき}に {電話|でんわ}する // {終点|しゅうてん}の {駅|えき}まで {行|い}く // {新|あたら}しい {傘|かさ}を {貸|か}す // {電車|でんしゃ}の {中|なか}を {探|さが}す // «先に 電話で 聞いて あげましょう».
#E // {料理|りょうり}を {習|なら}う // Aprender a cocinar
Oficinista: {最近|さいきん}、{料理|りょうり}を {習|なら}い{始|はじ}めたんです。 // Hace poco he empezado a aprender a cocinar.
Compañera de oficina: へえ、どうしてですか。 // ¿Ah, sí? ¿Y eso?
Oficinista: {外|そと}で {食|た}べて ばかりいたら、{五|ご}キロも {太|ふと}って しまって。{医者|いしゃ}に {注意|ちゅうい}されたんです。 // Como siempre comía fuera, engordé cinco kilos y el médico me llamó la atención.
Compañera de oficina: それは {大変|たいへん}でしたね。もう {何|なに}か {作|つく}れるように なりましたか。 // Vaya. ¿Y ya sabes hacer algo?
Oficinista: {簡単|かんたん}な {魚|さかな}の {料理|りょうり}なら。{今度|こんど}の {週末|しゅうまつ}、{両親|りょうしん}に {食|た}べて もらう つもりです。 // Platos sencillos de pescado. Este fin de semana quiero que los prueben mis padres.
?{男|おとこ}の {人|ひと}は どうして {料理|りょうり}を {始|はじ}めましたか。 // {太|ふと}って、{医者|いしゃ}に {注意|ちゅうい}されたから // {両親|りょうしん}に {頼|たの}まれたから // {外|そと}の {料理|りょうり}が {高|たか}いから // {料理|りょうり}の {仕事|しごと}が したいから // «五キロも 太って しまって。医者に 注意されたんです».
?{週末|しゅうまつ}に {何|なに}を しますか。 // {両親|りょうしん}に {料理|りょうり}を {作|つく}る // {両親|りょうしん}と {店|みせ}で {食|た}べる // {病院|びょういん}へ {行|い}く // {料理|りょうり}を {習|なら}いに {行|い}く // «両親に 食べて もらう つもりです»: cocinará él.
#E // {美術館|びじゅつかん}の {案内|あんない} // Información del museo
Audioguía: {本日|ほんじつ}は {美術館|びじゅつかん}に お{越|こ}し いただき、ありがとう ございます。 // Gracias por visitar hoy el museo.
Audioguía: {写真|しゃしん}は {一階|いっかい}だけ {撮|と}る ことが できます。{二階|にかい}と {三階|さんがい}では {撮|と}らないで ください。 // Solo se pueden hacer fotos en la primera planta. En la segunda y la tercera, no, por favor.
Audioguía: {大|おお}きい {荷物|にもつ}は、{入口|いりぐち}の {横|よこ}の ロッカーに {入|い}れて ください。{百円|ひゃくえん} {必要|ひつよう}ですが、{後|あと}で {戻|もど}ります。 // Dejen los bultos grandes en las taquillas junto a la entrada. Hacen falta cien yenes, pero después se devuelven.
Audioguía: {三時|さんじ}から {二階|にかい}で、{絵|え}の {説明|せつめい}{会|かい}が あります。{予約|よやく}は いりません。 // A las tres, en la segunda planta, se explicarán los cuadros. No hace falta reserva.
?{写真|しゃしん}を {撮|と}っても いいのは {何|なん}{階|かい}ですか。 // {一階|いっかい} // {二階|にかい} // {三階|さんがい} // {全部|ぜんぶ}の {階|かい} // «写真は 一階だけ 撮る ことが できます».
?ロッカーに ついて、{正|ただ}しいのは どれですか。 // お{金|かね}は {後|あと}で {戻|もど}る // お{金|かね}は いらない // {予約|よやく}が {必要|ひつよう}だ // {二階|にかい}に ある // «百円 必要ですが、後で 戻ります».
#E // {旅行|りょこう}の お{土産|みやげ} // Recuerdos de viaje
Aya: {北海道|ほっかいどう}の お{土産|みやげ}です。どうぞ。 // Un recuerdo de Hokkaidō. Toma.
Ken: ありがとう。{旅行|りょこう}は どうだった？ // Gracias. ¿Qué tal el viaje?
Aya: {雪|ゆき}で {飛行機|ひこうき}が {飛|と}ばなくて、{帰|かえ}りが {一日|いちにち} {遅|おく}れたの。 // Por la nieve no salían aviones y volví un día más tarde.
Ken: それは {困|こま}ったね。 // Vaya faena.
Aya: でも、そのおかげで {町|まち}の {小|ちい}さい お{祭|まつ}りが {見|み}られたの。{旅行|りょこう}の {中|なか}で {一番|いちばん} {楽|たの}しかったよ。 // Pero gracias a eso pude ver una pequeña fiesta del pueblo. Fue lo más divertido del viaje.
Ken: {悪|わる}い ことばかりじゃ なかったんだね。 // O sea, que no todo fue malo.
?{帰|かえ}りが {遅|おく}れたのは どうしてですか。 // {雪|ゆき}で {飛行機|ひこうき}が {飛|と}ばなかったから // お{祭|まつ}りを {見|み}たかったから // お{土産|みやげ}を {買|か}って いたから // {飛行機|ひこうき}の {時間|じかん}を {間違|まちが}えたから // La fiesta fue la consecuencia, no el motivo.
?{女|おんな}の {人|ひと}は {何|なに}が {一番|いちばん} {楽|たの}しかったと {言|い}って いますか。 // お{祭|まつ}り // {雪|ゆき}の {景色|けしき} // {飛行機|ひこうき} // {買|か}い{物|もの} // «町の 小さい お祭りが 見られたの … 一番 楽しかったよ».
@3
#E // {朝|あさ}の{散歩|さんぽ} // El paseo de la mañana
Vecina: {毎朝|まいあさ}、{早|はや}いですね。{犬|いぬ}の{散歩|さんぽ}ですか。 // Qué madrugador todas las mañanas. ¿Pasea al perro?
Jubilado: ええ。{退職|たいしょく}してから{体|からだ}を{動|うご}かさなくなったので、{娘|むすめ}に{勧|すす}められて{飼|か}い{始|はじ}めたんです。 // Sí. Desde que me jubilé no me movía, y mi hija me animó a tener uno.
Vecina: じゃあ、お{元気|げんき}になったでしょう。 // Entonces ahora estará más en forma.
Jubilado: {体|からだ}よりも、{人|ひと}と{話|はな}すようになったことが{大|おお}きいですね。{犬|いぬ}がいると、{知|し}らない{人|ひと}でも{声|こえ}をかけてくれるんです。 // Más que lo físico, lo importante es que ahora hablo con la gente. Con el perro, hasta los desconocidos te saludan.
Vecina: {確|たし}かに、{私|わたし}もそうでした。 // Es verdad, así fue también conmigo.
?{男|おとこ}の{人|ひと}が{犬|いぬ}を{飼|か}い{始|はじ}めたきっかけは{何|なに}か。 // {娘|むすめ}に{勧|すす}められた // {医者|いしゃ}に{言|い}われた // {近所|きんじょ}の{人|ひと}にもらった // {子|こ}どものころからの{夢|ゆめ}だった // «娘に勧められて飼い始めたんです».
?{男|おとこ}の{人|ひと}にとって、{一番|いちばん}よかったことは{何|なに}か。 // {人|ひと}と{話|はな}す{機会|きかい}が{増|ふ}えたこと // {体重|たいじゅう}が{減|へ}ったこと // {早|はや}く{起|お}きられること // {娘|むすめ}が{会|あ}いに{来|く}ること // «体よりも、人と話すようになったことが大きい».
#E // レポートの{相談|そうだん} // Hablando del trabajo de clase
Estudiante de Historia: {先生|せんせい}、レポートのテーマですが、「{日本|にほん}の{祭|まつ}り」にしようと{思|おも}っています。 // Profesora, como tema del trabajo pensaba elegir «Las fiestas de Japón».
Profesora: {面白|おもしろ}いけれど、ちょっと{広|ひろ}すぎますね。{一|ひと}つの{祭|まつ}りにしぼったらどうですか。 // Es interesante, pero demasiado amplio. ¿Y si se centra en una sola fiesta?
Estudiante de Historia: それなら、{地元|じもと}の{祭|まつ}りについて{調|しら}べます。{祖父|そふ}が{係|かかり}をしていたので、{話|はなし}が{聞|き}けるんです。 // Entonces investigaré la de mi pueblo. Mi abuelo la organizaba, así que puedo preguntarle.
Profesora: それはいいですね。ただ、{一人|ひとり}の{話|はなし}だけでなく、{町|まち}の{記録|きろく}も{必|かなら}ず{確認|かくにん}してください。 // Muy bien. Pero no se quede con lo que cuente una sola persona: consulte también los archivos del pueblo.
Estudiante de Historia: はい。{図書館|としょかん}で{探|さが}してみます。 // Sí. Los buscaré en la biblioteca.
?{先生|せんせい}は{最初|さいしょ}のテーマについて{何|なん}と{言|い}っているか。 // {範囲|はんい}が{広|ひろ}すぎる // {面白|おもしろ}くない // {資料|しりょう}が{少|すく}なすぎる // ほかの{学生|がくせい}と{同|おな}じだ // «面白いけれど、ちょっと広すぎますね».
?{学生|がくせい}はこのあと、まず{何|なに}を{調|しら}べると{言|い}っているか。 // {地元|じもと}の{祭|まつ}り // {日本|にほん}{中|じゅう}の{祭|まつ}り // {祖父|そふ}の{仕事|しごと} // {図書館|としょかん}の{歴史|れきし} // «{地元|じもと}の祭りについて調べます».
#E // {電車|でんしゃ}の{車内|しゃない}{放送|ほうそう} // Aviso en el tren
Megafonía: お{急|いそ}ぎのところ、{電車|でんしゃ}が{遅|おく}れまして{申|もう}し{訳|わけ}ございません。 // Lamentamos el retraso del tren.
Megafonía: {先|さき}ほど、{次|つぎ}の{駅|えき}で{具合|ぐあい}の{悪|わる}くなったお{客|きゃく}{様|さま}がいらっしゃいました。そのため、この{電車|でんしゃ}は{現在|げんざい}、{駅|えき}の{手前|てまえ}で{止|と}まっております。 // Hace un momento, un pasajero se ha sentido mal en la próxima estación. Por ese motivo, este tren está detenido antes de llegar.
Megafonía: あと{五分|ごふん}ほどで{動|うご}く{予定|よてい}です。 // Está previsto que reanude la marcha en unos cinco minutos.
Megafonía: {地下鉄|ちかてつ}にお{乗|の}り{換|か}えのお{客|きゃく}{様|さま}は、{次|つぎ}の{駅|えき}ではなく、その{次|つぎ}の{中央|ちゅうおう}{駅|えき}が{便利|べんり}です。 // A quienes vayan a hacer transbordo al metro les conviene bajar no en la próxima estación, sino en la siguiente, la estación central.
?{電車|でんしゃ}が{止|と}まっている{理由|りゆう}は{何|なに}か。 // {具合|ぐあい}の{悪|わる}い{人|ひと}が{出|で}たから // {電車|でんしゃ}が{故障|こしょう}したから // {天気|てんき}が{悪|わる}いから // {乗客|じょうきゃく}が{多|おお}すぎるから // «次の駅で具合の悪くなったお客様がいらっしゃいました».
?{地下鉄|ちかてつ}に{乗|の}り{換|か}える{人|ひと}はどうすればいいか。 // {中央|ちゅうおう}{駅|えき}まで{乗|の}る // {次|つぎ}の{駅|えき}で{降|お}りる // ここで{降|お}りる // バスに{乗|の}る // «次の駅ではなく、その次の中央駅が便利です».
#E // {店長|てんちょう}の{悩|なや}み // Las preocupaciones del encargado
Dependienta: {店長|てんちょう}、{新|あたら}しいメニュー、{評判|ひょうばん}がいいですね。 // Jefe, el nuevo menú está gustando mucho.
Dependiente: それはうれしいんだけど、{作|つく}るのに{時間|じかん}がかかって、お{客|きゃく}さんを{待|ま}たせてしまうんだ。 // Me alegro, pero tarda mucho en prepararse y hacemos esperar a los clientes.
Dependienta: {数|かず}を{決|き}めて、{一日|いちにち}{二十食|にじゅっしょく}だけにしたらどうですか。 // ¿Y si ponemos un número fijo, solo veinte al día?
Dependiente: それも{考|かんが}えたんだけど、{遠|とお}くから{来|き}た{人|ひと}ががっかりするだろう。 // También lo pensé, pero quien venga de lejos se llevará un chasco.
Dependienta: じゃあ、{電話|でんわ}で{予約|よやく}できるようにしましょう。それなら{先|さき}に{準備|じゅんび}もできますし。 // Entonces, que se pueda reservar por teléfono. Así además podremos prepararlo antes.
Dependiente: いいね。{来週|らいしゅう}から{始|はじ}めよう。 // Buena idea. Empecemos la semana que viene.
?{新|あたら}しいメニューの{問題|もんだい}は{何|なに}か。 // {作|つく}るのに{時間|じかん}がかかること // {値段|ねだん}が{高|たか}いこと // {人気|にんき}がないこと // {材料|ざいりょう}が{足|た}りないこと // «作るのに時間がかかって、お客さんを待たせてしまうんだ».
?{店|みせ}はどうすることにしたか。 // {予約|よやく}を{受|う}ける // {一日|いちにち}の{数|かず}を{決|き}める // {新|あたら}しいメニューをやめる // {店員|てんいん}を{増|ふ}やす // Lo de los veinte al día se descarta: «電話で予約できるようにしましょう».
`;
loadTexts(NIVELES_TEXT);

// ---------- MATICES: formas y palabras que se confunden ----------
// frase con ＿ // correcta/mala/mala/mala // español // por qué
const MATIZ_TEXT = `
@1
{公園|こうえん}＿ {子|こ}どもが {遊|あそ}んで います。 // で/に/を/へ // Los niños juegan en el parque. // Jugar es una acción: el lugar lleva で. Con います («hay») sería に.
{机|つくえ}の {上|うえ}＿ {本|ほん}が あります。 // に/で/を/へ // Hay un libro encima de la mesa. // Lugar donde algo está: に. No hay acción.
{誰|だれ}＿ {来|き}ましたか。 // が/は/を/に // ¿Quién ha venido? // Con un interrogativo como sujeto va が, nunca は.
この {本|ほん}は {友|とも}だちが ＿。 // くれました/あげました/もらいました/ありました // Este libro me lo dio un amigo. // Otra persona me da a mí: くれる. あげる es cuando yo doy.
{私|わたし}は {母|はは}に {花|はな}を ＿。 // あげました/くれました/もらえました/ほしいでした // Le regalé flores a mi madre. // Yo doy a otra persona: あげる.
{父|ちち}に {時計|とけい}を ＿。 // もらいました/くれました/いました/ありました // Mi padre me dio un reloj (lo recibí). // La persona que da lleva に y el verbo es もらう. Con くれる sería {父|ちち}が.
{宿題|しゅくだい}は ＿ {終|お}わりましたか。 // もう/まだ/とても/あまり // ¿Ya has terminado los deberes? // もう + pasado: «ya».
いいえ、＿ {終|お}わって いません。 // まだ/もう/いつも/すぐ // No, todavía no he terminado. // まだ + 〜て いません: «todavía no».
あそこに {猫|ねこ}が ＿。 // います/あります/です/します // Allí hay un gato. // Personas y animales: います. Cosas: あります.
{今日|きょう}は {天気|てんき}が ＿ですね。 // いい/いく/よく/よいの // Hoy hace buen tiempo, ¿verdad? // Delante de です va el adjetivo: いい. よく es el adverbio.
{日本語|にほんご}が ＿ {話|はな}せます。 // {上手|じょうず}に/{上手|じょうず}な/{上手|じょうず}/{上手|じょうず}で // Habla bien japonés. // Para describir un verbo, el adjetivo な pasa a に.
{昨日|きのう}は とても ＿です。 // {寒|さむ}かった/{寒|さむ}い/{寒|さむ}いでした/{寒|さむ}くて // Ayer hizo mucho frío. // El pasado va en el adjetivo: 寒かったです. «寒いでした» no existe.
この {部屋|へや}は ＿ {静|しず}かです。 // {広|ひろ}くて/{広|ひろ}いで/{広|ひろ}いと/{広|ひろ}くに // Esta habitación es amplia y tranquila. // Los adjetivos い se unen con くて. と solo une nombres.
{私|わたし}の {町|まち}は ＿ {静|しず}かじゃ ありません。 // あまり/とても/たくさん/もう // Mi ciudad no es muy tranquila. // あまり + negativo: «no muy».
{水|みず}を ＿ {飲|の}みました。 // たくさん/とても/{多|おお}い/{大|おお}きく // Bebí mucha agua. // Cantidad con verbo: たくさん. とても acompaña a adjetivos.
バス＿ {乗|の}って、{学校|がっこう}へ {行|い}きます。 // に/を/で/へ // Subo al autobús y voy a la escuela. // 乗る siempre lleva に.
バス＿ {学校|がっこう}へ {行|い}きます。 // で/に/を/が // Voy a la escuela en autobús. // El medio de transporte con 行く lleva で.
{駅|えき}で {電車|でんしゃ}＿ {降|お}ります。 // を/に/へ/が // Bajo del tren en la estación. // Aquello de lo que se sale o se baja lleva を.
{七時|しちじ}＿ {起|お}きて、{八時|はちじ}に {出|で}ます。 // に/で/を/へ // Me levanto a las siete y salgo a las ocho. // Hora exacta: に.
{寝|ね}る ＿、{歯|は}を {磨|みが}きます。 // {前|まえ}に/{後|あと}で/から/ながら // Me cepillo los dientes antes de dormir. // 前に va con el verbo en forma diccionario; 後で, con el pasado.
{仕事|しごと}が {終|お}わった ＿、{飲|の}みに {行|い}きます。 // {後|あと}で/{前|まえ}に/まで/ながら // Voy a tomar algo después de terminar el trabajo. // Verbo en pasado + 後で.
{雨|あめ}です＿、{出|で}かけません。 // から/が/まで/より // No salgo porque llueve. // から da la razón; が sería «pero».
{高|たか}いです＿、おいしいです。 // が/から/ので/と // Es caro, pero está rico. // Las dos ideas se oponen: が.
{電車|でんしゃ}は バス＿ {速|はや}いです。 // より/まで/から/と // El tren es más rápido que el autobús. // B より: aquello con lo que se compara.
{果物|くだもの}の {中|なか}で りんごが ＿ {好|す}きです。 // {一番|いちばん}/もっと/より/とても{多|おお}く // De las frutas, la que más me gusta es la manzana. // Con の中で (entre tres o más) se usa 一番.
すみません、{窓|まど}を ＿ ください。 // {開|あ}けて/{開|あ}いて/{開|あ}けた/{開|あ}く // Perdone, abra la ventana, por favor. // Alguien la abre: 開ける, y en forma て. 開く es «abrirse».
{暑|あつ}いですね。{何|なに}か {冷|つめ}たい {物|もの}を ＿。 // {飲|の}みませんか/{飲|の}みましたか/{飲|の}みませんでした/{飲|の}んで いますか // Qué calor. ¿Bebemos algo frío? // 〜ませんか invita.
{大|おお}きい {声|こえ}で {話|はな}さ＿ ください。 // ないで/なくて/ない/なかった // No hable en voz alta, por favor. // Pedir que no se haga: 〜ないで ください.
{兄|あに}は {今|いま} {大阪|おおさか}に ＿。 // {住|す}んで います/{住|す}みます/{住|す}みました/{住|す}むです // Mi hermano mayor vive ahora en Osaka. // Un estado que continúa: 住んで います.
{朝|あさ}ご{飯|はん}に {何|なに}＿ {食|た}べませんでした。 // も/が/か/を // No desayuné nada. // 何も + negativo: «nada». 何か es «algo».
@2
{駅|えき}に ＿、{電話|でんわ}して ください。 // {着|つ}いたら/{着|つ}くと/{着|つ}いても/{着|つ}くのに // Cuando llegues a la estación, llámame. // Detrás de と no puede ir una petición; de たら, sí.
この ボタンを ＿、お{湯|ゆ}が {出|で}ます。 // {押|お}すと/{押|お}すなら/{押|お}しても/{押|お}すので // Si pulsas este botón, sale agua caliente. // Resultado automático: と.
{京都|きょうと}へ ＿、{秋|あき}が いいですよ。 // {行|い}くなら/{行|い}くと/{行|い}ったので/{行|い}っても // Si vas a ir a Kioto, lo mejor es el otoño. // Consejo sobre el plan del otro: なら.
{薬|くすり}を ＿、{熱|ねつ}が {下|さ}がりません。 // {飲|の}んでも/{飲|の}んだら/{飲|の}めば/{飲|の}むと // Aunque tomo la medicina, no me baja la fiebre. // El resultado es contrario al esperado: ても.
{一生懸命|いっしょうけんめい} {勉強|べんきょう}した＿、{試験|しけん}に {落|お}ちました。 // のに/ので/から/なら // A pesar de haber estudiado mucho, suspendí. // のに: contraste con pena o sorpresa.
{空|そら}が {暗|くら}い。{雨|あめ}が ＿。 // {降|ふ}りそうです/{降|ふ}るそうです/{降|ふ}ったそうです/{降|ふ}るつもりです // El cielo está oscuro. Parece que va a llover. // Lo veo: raíz de ます + そう. 降るそうです sería «dicen que lloverá».
{天気|てんき}{予報|よほう}に よると、{明日|あした}は ＿。 // {晴|は}れるそうです/{晴|は}れそうです/{晴|は}れたいです/{晴|は}れて いそうです // Según el parte, mañana hará sol. // Información oída o leída: forma simple + そうです.
{友|とも}だちが {来|く}るので、{部屋|へや}を {掃除|そうじ}して ＿。 // おきます/しまいます/あります/いきます // Como vienen amigos, limpio la habitación de antemano. // Preparar algo por adelantado: 〜て おく.
{電車|でんしゃ}に {傘|かさ}を {忘|わす}れて ＿。 // しまいました/おきました/みました/ありました // Me he dejado el paraguas en el tren. // Lo que pasa sin querer y se lamenta: 〜て しまう.
{壁|かべ}に {絵|え}が {掛|か}けて ＿。 // あります/います/おきます/します // Hay un cuadro colgado en la pared. // Alguien lo colgó y ahí sigue: transitivo + て ある.
{窓|まど}が {開|あ}いて ＿。{寒|さむ}いですね。 // います/あります/おきます/みます // La ventana está abierta. Qué frío. // 開く es intransitivo: el estado se dice con て いる.
この {靴|くつ}を {履|は}いて ＿も いいですか。 // みて/しまって/おいて/いて // ¿Puedo probarme estos zapatos? // Hacer algo para ver qué tal: 〜て みる.
{先生|せんせい}が {漢字|かんじ}を {教|おし}えて ＿。 // くださいました/いただきました/あげました/もらいました // El profesor me enseñó los kanji. // Sujeto = quien hace el favor (superior): くださる. Con いただく sería 先生に.
{友|とも}だち＿ {引|ひ}っ{越|こ}しを {手伝|てつだ}って もらいました。 // に/が/を/で // Me ayudó con la mudanza un amigo. // Con もらう, quien ayuda lleva に.
{母|はは}は {弟|おとうと}＿ {野菜|やさい}を {食|た}べさせました。 // に/が/で/から // Mi madre hizo que mi hermano comiera verdura. // En el causativo con を, la persona obligada lleva に.
{九時|くじ}＿ {帰|かえ}らなければ なりません。 // までに/まで/までも/から // Tengo que volver antes de las nueve. // Límite de tiempo para una acción: までに. まで sería «hasta».
{五時|ごじ}＿ {図書館|としょかん}で {勉強|べんきょう}しました。 // まで/までに/ごろに/に // Estudié en la biblioteca hasta las cinco. // La acción dura hasta ese momento: まで.
{財布|さいふ}に {百円|ひゃくえん}＿ ありません。 // しか/だけ/も/ばかり // No tengo más que cien yenes en la cartera. // しか va siempre con negativo. だけ iría con あります.
{漢字|かんじ}が {読|よ}める＿ なりました。 // ように/ことに/そうに/ために // He llegado a poder leer kanji. // Cambio de capacidad: potencial + ように なる.
{来月|らいげつ}から {大阪|おおさか}で {働|はたら}く＿ しました。 // ことに/ように/ものに/ために // He decidido trabajar en Osaka desde el mes que viene. // Decisión propia: ことに する.
{毎朝|まいあさ} {走|はし}る＿ して います。 // ように/ことを/ために/そうに // Procuro correr cada mañana. // Esfuerzo por mantener un hábito: ように して いる.
{日本|にほん}へ {行|い}く＿、お{金|かね}を {貯|た}めて います。 // ために/ように/ので/のに // Ahorro para ir a Japón. // Objetivo con verbo de voluntad: ために.
{忘|わす}れない＿、メモを します。 // ように/ために/のに/ことに // Tomo notas para no olvidarme. // Con negativos y potenciales, la finalidad se dice con ように.
{今|いま} {着|つ}いた ＿です。 // ところ/ばかりの/ことが/つもり // Acabo de llegar ahora mismo. // 〜た ところ: el instante justo después.
{日本|にほん}に {来|き}た＿の とき、{何|なに}も わかりませんでした。 // ばかり/ところ/まま/だけ // Cuando estaba recién llegado a Japón, no entendía nada. // 〜た ばかりの + nombre: «recién».
{電気|でんき}を つけた＿ {寝|ね}て しまいました。 // まま/ながら/ところ/ばかり // Me quedé dormido con la luz encendida. // Un estado que se deja tal cual: まま.
この ペンは {書|か}き＿です。 // やすい/たい/そう/すぎ // Con este bolígrafo se escribe bien. // Raíz + やすい: fácil de.
{彼|かれ}は {今日|きょう} {休|やす}みの ＿です。{会社|かいしゃ}に いませんよ。 // はず/つもり/ところ/こと // Hoy debería tener libre. No está en la empresa. // はず: lo que se espera por lógica. つもり es intención.
{疲|つか}れて いるなら、{早|はや}く {寝|ね}た ＿ いいですよ。 // ほうが/ことが/ときが/だけが // Si estás cansado, es mejor que te acuestes pronto. // Consejo: 〜た ほうが いい.
{社長|しゃちょう}は もう {お帰|おかえ}りに ＿。 // なりました/しました/いたしました/ございました // El presidente ya se ha marchado. // Respeto hacia otro: お〜に なる. お〜する es humilde, para uno mismo.
@3
{学生|がくせい}＿、{一番|いちばん} {大切|たいせつ}なのは {勉強|べんきょう}だ。 // に とって/に ついて/に よって/に {対|たい}して // Para un estudiante, lo más importante es estudiar. // Desde el punto de vista de alguien: に とって.
{日本|にほん}の {歴史|れきし}＿ レポートを {書|か}いた。 // に ついて/に とって/と して/に よると // Escribí un trabajo sobre la historia de Japón. // Tema del que se trata: に ついて.
お{客|きゃく}さん＿、{丁寧|ていねい}に {話|はな}すべきだ。 // に {対|たい}して/に とって/に ついて/に よって // Hay que hablar con educación a los clientes. // Hacia quien va dirigida la actitud: に {対|たい}して.
{彼|かれ}は {医者|いしゃ}＿ {働|はたら}いて いる。 // と して/に とって/に ついて/の ように // Trabaja de médico. // Función o cargo real: と して.
{習慣|しゅうかん}は {国|くに}＿ {違|ちが}う。 // に よって/に よると/に ついて/に とって // Las costumbres cambian según el país. // «Según» que varía: に よって. に よると cita una fuente.
ニュース＿、{昨日|きのう} {地震|じしん}が あったそうだ。 // に よると/に よって/に ついて/に とって // Según las noticias, ayer hubo un terremoto. // Fuente de información + そうだ.
{若|わか}い ＿、いろいろな {国|くに}へ {行|い}きたい。 // うちに/たびに/とたんに/までに // Quiero ir a muchos países mientras soy joven. // うちに: antes de que esa situación cambie.
{冷|さ}めない ＿ {食|た}べて ください。 // うちに/{間|あいだ}で/{前|まえ}に/ところに // Come antes de que se enfríe. // 〜ない うちに: antes de que pase. 前に no va con ない.
{先生|せんせい}の ＿、{合格|ごうかく}できました。 // おかげで/せいで/くせに/かわりに // Gracias al profesor, he podido aprobar. // Causa buena: おかげで. Mala: せいで.
{雨|あめ}の ＿、{電車|でんしゃ}が {遅|おく}れた。 // せいで/おかげで/くせに/わりに // Por culpa de la lluvia, el tren se retrasó. // Causa mala: せいで.
{知|し}って いる ＿、{何|なに}も {教|おし}えて くれない。 // くせに/せいで/おかげで/たびに // Lo sabe, y aun así no me cuenta nada. // くせに: reproche hacia una persona.
{値段|ねだん}の ＿、おいしい {店|みせ}だ。 // わりに/せいで/くせに/とおりに // Para el precio que tiene, se come bien. // わりに: en proporción a lo que se esperaría.
この {曲|きょく}を {聞|き}く ＿、{故郷|こきょう}を {思|おも}い{出|だ}す。 // たびに/うちに/とたんに/{最中|さいちゅう}に // Cada vez que oigo esta canción, me acuerdo de mi tierra. // Cada vez que: たびに.
ドアを {開|あ}けた ＿、{猫|ねこ}が {飛|と}び{出|だ}した。 // とたん/たびに/うちに/ついでに // Nada más abrir la puerta, el gato salió disparado. // Justo en ese momento y de improviso: 〜た とたん.
{買|か}い{物|もの}の ＿、{郵便局|ゆうびんきょく}に {寄|よ}った。 // ついでに/たびに/おかげで/とおりに // Aproveché que iba a comprar para pasar por correos. // Aprovechar una acción para otra: ついでに.
{彼|かれ}が {来|こ}ない ＿。{約束|やくそく}したんだから。 // はずが ない/べきでは ない/ことは ない/わけでは ない // Es imposible que no venga: lo prometió. // Seguridad lógica: はずが ない.
{嫌|きら}いな ＿が、あまり {食|た}べない。 // わけでは ない/はずが ない/ことに なっている/べきでは ない // No es que no me guste, pero casi no lo como. // Negación parcial: わけでは ない.
{謝|あやま}る ＿。あなたは {悪|わる}くない。 // ことは ない/はずが ない/わけが ない/に {違|ちが}いない // No hace falta que te disculpes. No es culpa tuya. // No hay necesidad: ことは ない.
{約束|やくそく}は {守|まも}る ＿。 // べきだ/はずだ/わけだ/ところだ // Las promesas deben cumplirse. // Deber moral: べきだ. はずだ sería una suposición.
{窓|まど}が {開|あ}いて いたのか。{寒|さむ}い ＿。 // わけだ/べきだ/ことだ/はずが ない // ¿Estaba abierta la ventana? Con razón hacía frío. // わけだ: se entiende por qué.
ここでは たばこを {吸|す}っては いけない ＿。 // ことに なって いる/ことに して いる/ように なった/わけが ない // Aquí está establecido que no se fuma. // Norma ya fijada: ことに なっている. ことに している es costumbre propia.
{健康|けんこう}の ために、{毎日|まいにち} {歩|ある}く ＿。 // ことに して いる/ことに なって いる/わけに なる/ところに いる // Por salud, tengo por norma andar todos los días. // Costumbre decidida por uno mismo.
{読|よ}めば {読|よ}む ＿、おもしろく なる。 // ほど/だけに/くらいに/ばかり // Cuanto más se lee, más interesante se vuelve. // 〜ば 〜ほど.
{今年|ことし}の {冬|ふゆ}は {去年|きょねん} ＿ {寒|さむ}くない。 // ほど/さえ/くらい/だけ // Este invierno no hace tanto frío como el pasado. // «No tanto como»: ほど + negativo.
{説明書|せつめいしょ}の ＿に {作|つく}って ください。 // とおり/まま/ように して/とたん // Móntelo tal como dice el manual. // Siguiendo un modelo: とおりに.
{彼女|かのじょ}は {歌|うた}＿、ダンスも {上手|じょうず}だ。 // だけで なく/だけなら/しか なく/ほど // No solo canta bien: también baila. // だけで なく … も.
{年|とし}を とる＿、{朝|あさ} {早|はや}く {起|お}きるように なった。 // に つれて/に {対|たい}して/に とって/に おいて // A medida que cumplía años, empecé a madrugar. // Dos cambios que avanzan juntos: に つれて.
{会議|かいぎ}は {三階|さんがい}の {部屋|へや}＿ {行|おこな}われる。 // に おいて/に とって/に ついて/に つれて // La reunión se celebrará en la sala del tercer piso. // Versión formal de で.
{食|た}べ＿の パンが テーブルに ある。 // かけ/きり/たて/っぽい // Hay un pan a medio comer en la mesa. // かけ: empezado y sin terminar. たて es «recién hecho».
{最近|さいきん}、{忙|いそが}しくて {運動|うんどう}{不足|ぶそく}に なり＿だ。 // がち/きり/っぽい/たて // Últimamente, con tanto trabajo, tiendo a hacer poco ejercicio. // Tendencia negativa: がち.
@1
{日本語|にほんご}を {一年|いちねん} ＿ います。 // {習|なら}って/{見|み}て/{覚|おぼ}えて/{知|し}って // Llevo un año aprendiendo japonés (en clase). // 習う es aprender con alguien, de forma continuada. 覚える es retener.
その {人|ひと}の {名前|なまえ}を ＿ います。 // {知|し}って/{習|なら}って/{見|み}て/{会|あ}って // Sé cómo se llama esa persona. // Tener un dato: 知って います.
{図書館|としょかん}で {本|ほん}を ＿。 // {借|か}りました/{貸|か}しました/{返|かえ}りました/{売|う}りました // Tomé prestado un libro en la biblioteca. // 借りる: yo recibo. 貸す: yo dejo.
{友|とも}だちに {傘|かさ}を ＿。{友|とも}だちは「ありがとう」と {言|い}いました。 // {貸|か}しました/{借|か}りました/{返|かえ}りました/もらいました // Le dejé el paraguas a un amigo. Me dio las gracias. // Quien presta y recibe las gracias: 貸す.
{毎日|まいにち} シャツを ＿。 // {着|き}ます/{履|は}きます/かぶります/{掛|か}けます // Me pongo camisa a diario. // De cintura para arriba: 着る. Pantalón y zapatos: 履く. Gorro: かぶる. Gafas: 掛ける.
{兄|あに}は いつも めがねを ＿ います。 // {掛|か}けて/{着|き}て/{履|は}いて/かぶって // Mi hermano mayor siempre lleva gafas. // Gafas: 掛ける.
この {川|かわ}の {水|みず}は ＿です。 // {冷|つめ}たい/{寒|さむ}い/{涼|すず}しい/{低|ひく}い // El agua de este río está fría. // Algo frío al tacto: 冷たい. 寒い es el frío del ambiente.
{冬|ふゆ}の {朝|あさ}は ＿ですね。 // {寒|さむ}い/{冷|つめ}たく/{低|ひく}い/{薄|うす}い // Qué frío hace en las mañanas de invierno. // Temperatura del ambiente: 寒い.
この {本|ほん}は {重|おも}くて、とても ＿です。 // {厚|あつ}い/{暑|あつ}い/{広|ひろ}い/{太|ふと}る // Este libro pesa y es muy grueso. // 厚い (grueso) y 暑い (caluroso) suenan igual y se escriben distinto.
@2
{道|みち}が わからなくて、{人|ひと}に ＿。 // {尋|たず}ねました/{訪|おとず}れました/{答|こた}えました/{伝|つた}えました // No sabía el camino y le pregunté a alguien. // 尋ねる es preguntar. 訪れる, visitar.
{約束|やくそく}の {時間|じかん}に ＿ そうです。 // {間|ま}に {合|あ}い/{似合|にあ}い/{合|あ}わせ/{出会|であ}い // Parece que llegaré a la hora. // 間に合う: llegar a tiempo. 似合う: sentar bien.
その {青|あお}い シャツ、よく ＿ いますね。 // {似合|にあ}って/{間|ま}に {合|あ}って/{出会|であ}って/{似|に}て // Esa camisa azul te sienta muy bien. // Ropa que queda bien: 似合う. 似る es parecerse.
{最近|さいきん}、{仕事|しごと}に ＿ きました。 // {慣|な}れて/{習|なら}って/{覚|おぼ}えて/{遅|おく}れて // Últimamente me voy acostumbrando al trabajo. // に 慣れる: acostumbrarse a.
{電車|でんしゃ}の {中|なか}に {大切|たいせつ}な {書類|しょるい}を ＿。 // {忘|わす}れて しまいました/{覚|おぼ}えて しまいました/{思|おも}い{出|だ}して しまいました/{捨|す}てられました // Me olvidé unos documentos importantes en el tren. // 忘れる es también «dejarse» un objeto.
{写真|しゃしん}を {見|み}て、{子|こ}どもの ころを ＿。 // {思|おも}い{出|だ}しました/{覚|おぼ}えました/{考|かんが}えました/{気|き}に {入|い}りました // Al ver la foto me acordé de mi infancia. // Volver a la memoria: 思い出す. 覚える es memorizar.
この {部屋|へや}は {静|しず}かで ＿ います。 // {気|き}に {入|い}って/{気|き}が ついて/{気|き}を つけて/{気|き}に なって // Esta habitación es tranquila y me gusta. // 気に入る: gustar. 気がつく: darse cuenta. 気をつける: tener cuidado. 気になる: preocupar.
{財布|さいふ}が ないことに ＿。 // {気|き}が つきました/{気|き}に {入|い}りました/{気|き}を つけました/{気|き}が しました // Me di cuenta de que no tenía la cartera. // に 気がつく: darse cuenta de.
{駅|えき}で {偶然|ぐうぜん} {先生|せんせい}に ＿。 // {会|あ}いました/{集|あつ}まりました/{合|あ}いました/{迎|むか}えました // Me encontré por casualidad con el profesor en la estación. // Personas: 会う. 合う es encajar.
@3
{会議|かいぎ}で {新|あたら}しい {計画|けいかく}に ＿ {人|ひと}は いなかった。 // {反対|はんたい}する/{反省|はんせい}する/{断|ことわ}る/{逆|さか}らえる // Nadie se opuso al nuevo plan en la reunión. // に 反対する: oponerse a. 反省 es reflexionar sobre un error propio.
{友|とも}だちの {誘|さそ}いを ＿ しまった。 // {断|ことわ}って/{反対|はんたい}して/{禁止|きんし}して/{否定|ひてい}して // Acabé rechazando la invitación de un amigo. // Decir que no a una invitación o favor: 断る.
{大事|だいじ}な {試合|しあい}の {前|まえ}は とても ＿。 // {緊張|きんちょう}する/{集中|しゅうちゅう}される/{感動|かんどう}する/{混乱|こんらん}される // Antes de un partido importante me pongo muy nervioso. // Nervios antes de algo: 緊張する. 感動する es emocionarse.
{映画|えいが}の {最後|さいご}の {場面|ばめん}に ＿、{泣|な}いて しまった。 // {感動|かんどう}して/{感謝|かんしゃ}して/{感心|かんしん}されて/{緊張|きんちょう}させて // Me emocionó la última escena y lloré. // 感動: emoción profunda. 感謝: gratitud.
{毎年|まいとし}、{参加者|さんかしゃ}が {少|すこ}しずつ ＿ いる。 // {増|ふ}えて/{伸|の}ばして/{上|あ}げて/{増|ふ}やして // Cada año hay algo más de participantes. // Con が y cantidad: 増える. 増やす pide を.
{彼|かれ}は {約束|やくそく}を {守|まも}る、＿ できる {人|ひと}だ。 // {信頼|しんらい}/{信号|しんごう}/{確認|かくにん}/{期待|きたい} // Cumple lo que promete: es de confianza. // 信頼できる人: persona en quien se confía.
{頼|たの}まれた {仕事|しごと}を {一人|ひとり}で {全部|ぜんぶ} ＿ のは {無理|むり}だ。 // {引|ひ}き{受|う}ける/{受|う}け{取|と}る/{受|う}かる/{引|ひ}っ{張|ぱ}る // Es imposible aceptar yo solo todo el trabajo que me piden. // 引き受ける: hacerse cargo. 受け取る: recibir un objeto.
{道|みち}が {込|こ}んで いたが、＿ {間|ま}に {合|あ}った。 // なんとか/なんとなく/なんでも/なんて // Había atasco, pero llegué a tiempo por los pelos. // なんとか: con esfuerzo, de alguna manera. なんとなく: sin saber por qué.
{理由|りゆう}は ないが、＿ {海|うみ}が {見|み}たく なった。 // なんとなく/なんとか/なんとも/なんでも // Sin motivo alguno, me entraron ganas de ver el mar. // なんとなく: sin una razón clara.
{説明|せつめい}を {聞|き}いて、＿ {意味|いみ}が わかった。 // やっと/いつか/ずっと/そっと // Al oír la explicación, por fin entendí el significado. // やっと: por fin, tras esfuerzo o espera.
@4
{大事|だいじ}な{会議|かいぎ}があるので、{休|やす}む＿。 // わけにはいかない/わけではない/わけがない/ことはない // Tengo una reunión importante: no puedo faltar. // わけにはいかない: las circunstancias o el deber no lo permiten. わけではない solo matiza («no es que...»).
{練習|れんしゅう}しないで{上手|じょうず}になれる＿。 // わけがない/わけにはいかない/までもない/ことはない // Es imposible mejorar sin practicar. // わけがない: imposibilidad lógica.
{雨|あめ}が{降|ふ}りそうだ。{大雨|おおあめ}になる＿。 // おそれがある/に{限|かぎ}る/ことになっている/ものがある // Amenaza lluvia. Existe riesgo de que sea fuerte. // おそれがある anuncia algo malo que puede pasar.
{申|もう}し{訳|わけ}ございませんが、そのご{質問|しつもん}にはお{答|こた}えし＿。 // かねます/かねません/きれません/つつあります // Lo sentimos, pero no podemos responder a esa pregunta. // かねる = no poder (cortés). かねない, en negativo, es al revés: «podría pasar».
そんな{運転|うんてん}をしていると、{事故|じこ}を{起|お}こし＿。 // かねない/かねる/がたい/きれない // Conduciendo así, puede acabar provocando un accidente. // かねない: riesgo de un mal resultado.
{彼|かれ}が{犯人|はんにん}だとは、とても{信|しん}じ＿。 // がたい/かねない/やすい/っぽい // Cuesta mucho creer que sea el culpable. // がたい: difícil de hacer por lo que uno siente ({信|しん}じる, {許|ゆる}す).
{予約|よやく}が{取|と}れ＿、すぐにご{連絡|れんらく}します。 // {次第|しだい}/たとたん/て{以来|いらい}/たあげく // En cuanto consiga la reserva, le aviso. // Raíz + {次第|しだい}: «en cuanto», para lo que haré después. たとたん cuenta algo ya ocurrido e inesperado.
{会議|かいぎ}の＿、{携帯|けいたい}{電話|でんわ}が{鳴|な}ってしまった。 // {最中|さいちゅう}に/{次第|しだい}に/{末|すえ}に/{際|さい}して // Me sonó el móvil en plena reunión. // {最中|さいちゅう}に: justo en mitad de algo.
{何度|なんど}も{話|はな}し{合|あ}った＿、{計画|けいかく}を{中止|ちゅうし}することにした。 // {末|すえ}に/{最中|さいちゅう}に/とたんに/ばかりに // Tras hablarlo muchas veces, decidimos cancelar el plan. // た{末|すえ}に: resultado final tras un largo proceso.
さんざん{迷|まよ}った＿、{何|なに}も{買|か}わずに{帰|かえ}った。 // あげく/おかげで/うえは/からには // Después de darle mil vueltas, me fui sin comprar nada. // あげく: después de mucho, un final decepcionante.
うそをついた＿、{友人|ゆうじん}を{失|うしな}ってしまった。 // ばかりに/おかげで/だけあって/からこそ // Solo por haber mentido, perdí a un amigo. // ばかりに: por esa única causa, algo malo. おかげで es para lo bueno.
さすがプロの{料理人|りょうりにん}＿、{包丁|ほうちょう}の{使|つか}い{方|かた}が{違|ちが}う。 // だけあって/のくせに/ばかりに/にしては // Cómo se nota que es cocinero profesional: maneja el cuchillo de otra manera. // だけあって: está a la altura de lo que se espera.
{初|はじ}めて{作|つく}った＿、とてもよくできている。 // にしては/だけあって/だけに/からには // Para ser la primera vez que lo haces, te ha quedado muy bien. // にしては: no corresponde a lo que cabría esperar.
{約束|やくそく}した＿、{必|かなら}ず{守|まも}らなければならない。 // からには/ばかりに/ものの/わりには // Ya que lo has prometido, tienes que cumplirlo. // からには: puesto que es así, el deber es claro.
パソコンを{買|か}った＿、{使|つか}い{方|かた}が{分|わ}からない。 // ものの/からには/うえに/ばかりか // Compré el ordenador, sí, pero no sé usarlo. // ものの: es cierto, pero lo que sigue no acompaña.
{忙|いそが}しくて、{旅行|りょこう}＿。 // どころではない/に{限|かぎ}る/どころか/に{越|こ}したことはない // Con tanto trabajo, no estoy para viajes. // どころではない: la situación no lo permite.
{休|やす}み＿、{食事|しょくじ}の{時間|じかん}さえ{取|と}れない。 // どころか/どころではない/だけあって/に{限|かぎ}らず // Lejos de tener descanso, no tengo ni tiempo para comer. // どころか une dos partes: «no solo no A, sino ni siquiera B».
この{映画|えいが}は{子|こ}ども＿、{大人|おとな}にも{人気|にんき}がある。 // に{限|かぎ}らず/に{限|かぎ}って/に{限|かぎ}り/{限|かぎ}りで // Esta película gusta no solo a los niños, sino también a los adultos. // に{限|かぎ}らず: no solo. に{限|かぎ}り: exclusivamente.
{本日|ほんじつ}＿、{全品|ぜんぴん}{半額|はんがく}です。 // に{限|かぎ}り/に{限|かぎ}らず/{限|かぎ}らず/につれて // Solo por hoy, todo a mitad de precio. // に{限|かぎ}り: condición exclusiva, típico de anuncios.
{年齢|ねんれい}＿、どなたでも{参加|さんか}できます。 // を{問|と}わず/にかけては/をめぐって/に{応|おう}じて // Puede participar cualquiera, sin importar la edad. // を{問|と}わず: da igual cuál sea.
{経験|けいけん}＿{給料|きゅうりょう}が{決|き}まる。 // に{応|おう}じて/を{問|と}わず/にもかかわらず/に{限|かぎ}らず // El sueldo se fija en función de la experiencia. // に{応|おう}じて: varía según.
{新|あたら}しい{駅|えき}の{場所|ばしょ}＿、{意見|いけん}が{対立|たいりつ}している。 // をめぐって/を{通|つう}じて/を{問|と}わず/に{加|くわ}えて // Hay opiniones enfrentadas en torno a la ubicación de la nueva estación. // をめぐって: con disputa o debate alrededor.
{友人|ゆうじん}＿、{今|いま}の{妻|つま}と{知|し}り{合|あ}った。 // を{通|つう}じて/をめぐって/にとって/に{対|たい}して // Conocí a mi actual mujer a través de un amigo. // を{通|つう}じて: por mediación de.
その{話|はなし}を{聞|き}いて、{泣|な}か＿。 // ずにはいられなかった/ずにすんだ/ないに{越|こ}したことはなかった/ないではすまさなかった // Al oír aquello no pude contener las lágrimas. // ずにはいられない: impulso que no se controla. ざるを{得|え}ない es obligación.
{台風|たいふう}が{近|ちか}づいているので、{旅行|りょこう}は{中止|ちゅうし}せ＿。 // ざるを{得|え}ない/ずにはいられない/ずにすむ/ないものか // Se acerca un tifón: no hay más remedio que cancelar el viaje. // ざるを{得|え}ない: obligado por las circunstancias. する → せざるを{得|え}ない.
{住所|じゅうしょ}が{分|わ}からないのだから、{手紙|てがみ}の{出|だ}し＿。 // ようがない/かねない/ようだ/ことがない // Si no sé la dirección, no tengo forma de mandar la carta. // Raíz + ようがない: no hay manera.
{値段|ねだん}が{高|たか}ければいい＿。 // というものではない/というものだ/ものがある/に{違|ちが}いない // Que sea caro no significa que sea bueno. // というものではない niega una regla general.
{彼|かれ}の{歌|うた}には、{人|ひと}の{心|こころ}を{動|うご}かす＿。 // ものがある/ことがある/ものではない/ところだった // Sus canciones tienen algo que conmueve. // ものがある: «tiene algo que...», impresión del hablante.
{人口|じんこう}は{減|へ}り＿。 // つつある/つつも/ながらも/かけて // La población está disminuyendo. // つつある: cambio en marcha. つつも significa «aunque».
{体|からだ}に{悪|わる}いと{知|し}り＿、たばこをやめられない。 // つつも/つつある/{次第|しだい}/かけて // Aun sabiendo que es malo, no consigo dejar de fumar. // つつも: «aun...», contradicción.
うれしさの＿、{思|おも}わず{大声|おおごえ}を{出|だ}した。 // あまり/ばかり/うえ/ほか // De tanta alegría, di un grito sin querer. // N + の + あまり: por exceso de un sentimiento.
あの{人|ひと}の＿だから、また{遅|おく}れてくるだろう。 // こと/もの/わけ/ところ // Conociéndole, seguro que vuelve a llegar tarde. // {人|ひと} + のことだから: juicio basado en cómo es esa persona.
{医者|いしゃ}の＿、{毎日|まいにち}{薬|くすり}を{飲|の}んでいる。 // {指示|しじ}に{従|したが}って/{指示|しじ}に{反|はん}して/{指示|しじ}をめぐって/{指示|しじ}を{問|と}わず // Tomo la medicina a diario siguiendo las indicaciones del médico. // に{従|したが}って: obedeciendo. に{反|はん}して: en contra.
{会議|かいぎ}に＿、{資料|しりょう}を{配|くば}った。 // {先|さき}{立|た}って/{伴|ともな}って/{沿|そ}って/つれて // Antes de la reunión se repartieron los documentos. // に{先|さき}{立|た}って: como preparación, antes de algo formal.
{会社|かいしゃ}の{方針|ほうしん}を＿{説明|せつめい}する。 // {具体的|ぐたいてき}に/{代表的|だいひょうてき}に/{一方的|いっぽうてき}な/{積極的|せっきょくてき}な // Explicar con ejemplos concretos la política de la empresa. // {具体的|ぐたいてき}: concreto. Delante de un verbo va con に.
{失敗|しっぱい}の{原因|げんいん}を＿{必要|ひつよう}がある。 // {分析|ぶんせき}する/{分解|ぶんかい}する/{分担|ぶんたん}する/{分類|ぶんるい}される // Hay que analizar la causa del fracaso. // {分析|ぶんせき}: analizar. {分解|ぶんかい}: desmontar. {分担|ぶんたん}: repartirse tareas.
{家事|かじ}は{夫婦|ふうふ}で＿しています。 // {分担|ぶんたん}/{分析|ぶんせき}/{負担|ふたん}/{担当者|たんとうしゃ} // Nos repartimos las tareas de casa entre los dos. // {分担|ぶんたん}する: repartir. {負担|ふたん}する: cargar con un coste.
{雨|あめ}で{試合|しあい}が{来週|らいしゅう}に＿された。 // {延期|えんき}/{延長|えんちょう}/{遅刻|ちこく}/{中断|ちゅうだん} // El partido se ha aplazado a la semana que viene por la lluvia. // {延期|えんき}: cambiar a otra fecha. {延長|えんちょう}: alargar la duración.
{会議|かいぎ}が{長引|ながび}いて、{三十分|さんじゅっぷん}＿された。 // {延長|えんちょう}/{延期|えんき}/{拡大|かくだい}/{増加|ぞうか} // La reunión se alargó treinta minutos. // {延長|えんちょう}: más duración.
{彼|かれ}の{説明|せつめい}は＿で、よく{分|わ}からなかった。 // あいまい/あきらか/おおげさな/さわやか // Su explicación fue ambigua y no la entendí bien. // あいまい: vago, poco claro.
@5
この{味|あじ}は、{老舗|しにせ}＿ものだ。 // ならではの/なりの/ずくめの/まみれの // Este sabor solo puede ser de una casa con historia. // ならではの: propio y exclusivo de. なりの: «a su manera», con sus límites.
{子|こ}どもは{子|こ}ども＿、いろいろ{考|かんが}えているものだ。 // なりに/ならでは/ごとく/まじく // Los niños, a su manera, le dan muchas vueltas a las cosas. // なりに: a su modo, en la medida de sus posibilidades.
{彼|かれ}は{三日間|みっかかん}、{飲|の}まず{食|た}わずで、{泥|どろ}＿になって{働|はたら}いた。 // まみれ/ずくめ/ぐるみ/がてら // Trabajó tres días sin comer ni beber, cubierto de barro. // まみれ: cubierto de algo sucio. ずくめ: todo de un mismo tipo.
{今年|ことし}は{結婚|けっこん}に{昇進|しょうしん}と、いいこと＿の{一年|いちねん}だった。 // ずくめ/まみれ/だらけ/がらみ // Boda, ascenso... este año ha sido todo cosas buenas. // ずくめ: nada más que. だらけ y まみれ suelen ser negativos.
{散歩|さんぽ}＿、{郵便局|ゆうびんきょく}に{寄|よ}ってきた。 // がてら/かたわら/そばから/ながらに // Aprovechando el paseo, pasé por Correos. // がてら: aprovechar una salida para otra cosa. かたわら: ocupación paralela y duradera.
{彼|かれ}は{会社|かいしゃ}に{勤|つと}める＿、{小説|しょうせつ}を{書|か}いている。 // かたわら/がてら/そばから/が{早|はや}いか // Trabaja en una empresa y, al mismo tiempo, escribe novelas. // かたわら: dos actividades habituales, una principal.
{覚|おぼ}えた＿{忘|わす}れてしまう。 // そばから/かたわら/が{最後|さいご}/だけに // Se me olvida a medida que lo aprendo. // そばから: apenas se hace, se deshace, y se repite.
ベルが{鳴|な}る＿、{生徒|せいと}たちは{教室|きょうしつ}を{飛|と}び{出|だ}した。 // が{早|はや}いか/そばから/かたわら/がてら // Fue sonar el timbre y los alumnos salieron disparados. // が{早|はや}いか: dos hechos casi simultáneos, una sola vez.
{彼|かれ}は{話|はな}し{出|だ}した＿、{誰|だれ}にも{止|と}められない。 // が{最後|さいご}/が{早|はや}いか/そばから/だけあって // Como se ponga a hablar, no hay quien lo pare. // たが{最後|さいご}: una vez que ocurre, la consecuencia es inevitable.
{周囲|しゅうい}の{心配|しんぱい}を＿、{彼|かれ}は{一人|ひとり}で{旅|たび}に{出|で}た。 // よそに/もとに/{皮切|かわき}りに/かぎりに // Ajeno a la preocupación de los suyos, partió solo de viaje. // をよそに: sin hacer caso de.
{東京|とうきょう}{公演|こうえん}を＿、{全国|ぜんこく}{十|じゅっ}{都市|とし}を{回|まわ}る。 // {皮切|かわき}りに/よそに/{限|かぎ}りに/{余儀|よぎ}なく // Empezando por Tokio, recorrerá diez ciudades. // を{皮切|かわき}りに: primer paso de una serie.
{本日|ほんじつ}を＿、{閉店|へいてん}いたします。 // {限|かぎ}りに/{皮切|かわき}りに/よそに/ものともせず // Hoy es el último día: cerramos definitivamente. // を{限|かぎ}りに: último día o límite.
{強|つよ}い{雨|あめ}を＿、{選手|せんしゅ}たちは{走|はし}り{続|つづ}けた。 // ものともせず/{皮切|かわき}りに/{踏|ふ}まえて/{限|かぎ}りに // Los corredores siguieron adelante sin arredrarse ante la lluvia. // をものともせず: superar una dificultad con valor.
{彼|かれ}の{勝手|かって}な{態度|たいど}には、{怒|いか}りを＿。 // {禁|きん}じ{得|え}ない/{余儀|よぎ}なくされる/ものともしない/{顧|かえり}みない // No puedo reprimir la indignación ante su actitud egoísta. // を{禁|きん}じ{得|え}ない: sentimiento que no se contiene.
{台風|たいふう}のため、{大会|たいかい}は{中止|ちゅうし}を＿。 // {余儀|よぎ}なくされた/{禁|きん}じ{得|え}なかった/ものともしなかった/{余儀|よぎ}なくさせた // El torneo se vio obligado a suspenderse por el tifón. // を{余儀|よぎ}なくされる: verse forzado. させる sería «forzar a».
このような{行為|こうい}は、{教育者|きょういくしゃ}として{許|ゆる}す＿ことだ。 // まじき/べき/ごとき/たる // Es una conducta que no se puede tolerar en un educador. // まじき: impropio de quien ocupa ese puesto.
{真実|しんじつ}を{確|たし}かめる＿、{彼|かれ}は{現地|げんち}へ{向|む}かった。 // べく/べからず/まじく/ごとく // Partió hacia el lugar con el fin de comprobar la verdad. // べく: con el propósito de (formal).
{医者|いしゃ}＿{者|もの}、{患者|かんじゃ}の{話|はなし}に{耳|みみ}を{傾|かたむ}けるべきだ。 // たる/なりの/ごとき/まじき // Quien se tenga por médico debe escuchar a sus pacientes. // たる{者|もの}: quien ostenta esa condición.
{今|いま}さら{後悔|こうかい}した＿、どうにもならない。 // ところで/ところが/ところを/ところに // Por mucho que te arrepientas ahora, ya no hay nada que hacer. // たところで: aunque lo haga, es inútil.
{泣|な}いていた＿、もう{笑|わら}っている。 // かと{思|おも}いきや/とあって/といえども/とばかりに // Creía que estaba llorando, y resulta que ya se está riendo. // と{思|おも}いきや: contra lo que se pensaba.
{連休|れんきゅう}＿、{駅|えき}は{大変|たいへん}な{混雑|こんざつ}だ。 // とあって/と{思|おも}いきや/とはいえ/といえども // Como es puente, la estación está abarrotada. // とあって: por una circunstancia especial, algo natural.
{親|おや}の{協力|きょうりょく}＿、この{成功|せいこう}はあり{得|え}なかった。 // なくして/をもって/とあれば/ながらに // Sin la ayuda de mis padres, este éxito habría sido imposible. // なくして: sin ello, no.
{漢字|かんじ}＿、ひらがなも{満足|まんぞく}に{書|か}けない。 // はおろか/をおいて/ともなると/にひきかえ // No escribe bien ni el hiragana, no digamos ya los kanji. // はおろか: ni lo difícil ni siquiera lo más básico.
この{仕事|しごと}を{任|まか}せられるのは、{彼|かれ}を＿ほかにいない。 // おいて/よそに/もって/めぐって // No hay nadie más que él a quien encargar este trabajo. // をおいてほかにない: nadie como.
{社長|しゃちょう}＿、{責任|せきにん}も{重|おも}くなる。 // ともなると/とばかりに/ときたら/はおろか // Cuando se llega a presidente, también pesa más la responsabilidad. // ともなると: al alcanzar ese nivel.
うちの{息子|むすこ}＿、{一日中|いちにちじゅう}ゲームばかりしている。 // ときたら/ともなると/たるや/とあれば // Lo de mi hijo es que se pasa el día con los videojuegos. // ときたら: tema del que uno se queja.
{社長|しゃちょう}の{決断|けつだん}＿で、{計画|けいかく}は{大|おお}きく{変|か}わる。 // いかん/ゆえ/あげく/きり // El plan cambiará mucho según lo que decida el presidente. // いかんで: depende de.
{理由|りゆう}の＿によらず、{返金|へんきん}はいたしません。 // いかん/いずれ/いかに/いっさい // No se hacen devoluciones, sea cual sea el motivo. // いかんによらず: independientemente de.
わざわざ{電話|でんわ}する＿。メールで{十分|じゅうぶん}だ。 // までもない/に{越|こ}したことはない/に{足|た}る/を{禁|きん}じ{得|え}ない // No hace falta llamar por teléfono: con un correo basta. // までもない: no es necesario llegar a eso.
{荷物|にもつ}は{軽|かる}い＿。 // に{越|こ}したことはない/までもない/に{堪|た}えない/にかたくない // Cuanto menos pese el equipaje, mejor. // に{越|こ}したことはない: es lo preferible.
{両親|りょうしん}の{悲|かな}しみは{想像|そうぞう}に＿。 // かたくない/{足|た}る/{越|こ}したことはない/ほかならない // No es difícil imaginar el dolor de los padres. // {想像|そうぞう}にかたくない: expresión fija.
{彼|かれ}は{信頼|しんらい}する＿{人物|じんぶつ}だ。 // に{足|た}る/に{堪|た}えない/にかたくない/までもない // Es una persona digna de confianza. // に{足|た}る: merecedor de.
あの{番組|ばんぐみ}はひどくて、{見|み}る＿。 // に{堪|た}えない/に{足|た}る/に{越|こ}したことはない/にかたくない // Ese programa es tan malo que no hay quien lo vea. // に{堪|た}えない: no se soporta verlo u oírlo.
{人|ひと}の{話|はなし}を{最後|さいご}まで{聞|き}かない＿。 // きらいがある/ものがある/に{堪|た}えない/を{禁|きん}じ{得|え}ない // Tiene cierta tendencia a no escuchar a los demás hasta el final. // きらいがある: mala tendencia.
{一刻|いっこく}の{猶予|ゆうよ}も＿{状況|じょうきょう}だ。 // {許|ゆる}されない/{免|まぬか}れない/{逃|のが}れる/{許|ゆる}さず // Es una situación que no admite ni un instante de demora. // {猶予|ゆうよ}が{許|ゆる}されない: no hay margen.
{提案|ていあん}の{内容|ないよう}を＿したうえで、お{返事|へんじ}します。 // {吟味|ぎんみ}/{加味|かみ}/{趣味|しゅみ}/{味方|みかた} // Le contestaré tras examinar a fondo la propuesta. // {吟味|ぎんみ}: examinar con detalle. {加味|かみ}: añadir como factor.
{彼|かれ}の{発言|はつげん}は、{市民|しみん}の{反発|はんぱつ}を＿。 // {招|まね}いた/{誘致|ゆうち}した/{呼|よ}びかけた/{迎|むか}えた // Sus declaraciones provocaron el rechazo de la ciudadanía. // {反発|はんぱつ}を{招|まね}く: colocación fija para malos resultados.
{新|あたら}しい{制度|せいど}は、まだ{社会|しゃかい}に＿していない。 // {浸透|しんとう}/{浸水|しんすい}/{沈没|ちんぼつ}/{透明|とうめい} // El nuevo sistema aún no ha calado en la sociedad. // {浸透|しんとう}: penetrar, difundirse. {浸水|しんすい}: inundarse.
{問題|もんだい}を＿せず、すぐに{対処|たいしょ}すべきだ。 // {先|さき}{送|おく}り/{先|さき}{取|と}り/{先|さき}{回|まわ}り/{先行|さきゆ}き // No hay que aplazar el problema, sino afrontarlo ya. // {先|さき}{送|おく}り: dejar para más adelante. {先|さき}{取|と}り: adelantarse.
その{件|けん}は＿に{扱|あつか}ってください。 // {慎重|しんちょう}/{貴重|きちょう}/{尊重|そんちょう}/{厳重|げんじゅう}な // Trate ese asunto con prudencia. // {慎重|しんちょう}: con cautela. {貴重|きちょう}: valioso. {尊重|そんちょう}: respeto.
`;
// ---------- LA ESTRELLA (文の組み立て): cuatro trozos y cuál cae en ★ ----------
// principio | trozo 1 | trozo 2 | trozo 3 | trozo 4 | final // español // pista de estructura
const STAR_TEXT = `
@1
{私|わたし}の|{部屋|へや}は|{駅|えき}|から|{近|ちか}いです|。 // Mi habitación está cerca de la estación. // Lugar + から + 近い: «cerca de».
{昨日|きのう}|デパートで|{買|か}った|{靴|くつ}を|{履|は}いて|います。 // Llevo puestos los zapatos que compré ayer en unos grandes almacenes. // Lo que describe va delante: デパートで 買った → 靴.
{机|つくえ}の|{上|うえ}に|ある|{辞書|じしょ}は|{誰|だれ}|のですか。 // ¿De quién es el diccionario que está encima de la mesa? // 机の 上に ある describe a 辞書.
あそこで|{本|ほん}を|{読|よ}んで|いる|{人|ひと}は|{誰|だれ}ですか。 // ¿Quién es la persona que está leyendo allí? // 本を 読んで いる describe a 人.
{晩|ばん}ご{飯|はん}を|{食|た}べる|{前|まえ}に|{手|て}を|{洗|あら}って|ください。 // Lávate las manos antes de cenar. // Verbo en forma diccionario + 前に.
{日本|にほん}の|{食|た}べ{物|もの}の|{中|なか}で|{何|なに}が {一番|いちばん}|{好|す}き|ですか。 // De la comida japonesa, ¿qué te gusta más? // N の {中|なか}で {何|なに}が {一番|いちばん}.
{音楽|おんがく}を|{聞|き}き|ながら|{宿題|しゅくだい}を|する|のが {好|す}きです。 // Me gusta hacer los deberes escuchando música. // Raíz + ながら: dos acciones a la vez.
{母|はは}が|{作|つく}った|ケーキは|{店|みせ}の|より|おいしいです。 // La tarta que hace mi madre está más rica que la de la tienda. // 母が 作った describe a ケーキ; 店の より compara.
@2
{先生|せんせい}に|{漢字|かんじ}の|{読|よ}み{方|かた}を|{教|おし}えて|もらった|ので、わかりました。 // Como el profesor me enseñó a leer el kanji, lo entendí. // に 〜て もらう: recibir el favor de alguien.
{日本|にほん}へ|{行|い}った|ことが|ない|{人|ひと}は|{少|すく}ないです。 // Son pocos los que no han ido nunca a Japón. // 〜た ことが ない describe a 人.
{今|いま}にも|{雨|あめ}が|{降|ふ}り|そう|なので|、{傘|かさ}を {持|も}って いきます。 // Como parece que va a llover de un momento a otro, me llevo el paraguas. // Raíz + そう + なので.
この {薬|くすり}は|{食事|しょくじ}の|{後|あと}で|{飲|の}む|ように|{言|い}われました。 // Me dijeron que tomara esta medicina después de comer. // Verbo + ように 言われる: que me digan que haga algo.
{妹|いもうと}が|{泣|な}いて|いる|のを|{見|み}た|とき、びっくりしました。 // Me sorprendí al ver a mi hermana pequeña llorando. // Verbo + のを 見る: ver a alguien haciendo algo.
{来年|らいねん}|{留学|りゅうがく}|しようと|{思|おも}って|いる|んです。 // Estoy pensando en estudiar en el extranjero el año que viene. // Volitivo + と {思|おも}って いる.
{駅|えき}に|{着|つ}いたら|すぐに|{電話|でんわ}|して|ください。 // Llámame en cuanto llegues a la estación. // 〜たら すぐに: en cuanto.
{子|こ}どもに|{野菜|やさい}を|{食|た}べさせる|のは|{大変|たいへん}|だと {思|おも}います。 // Creo que es difícil hacer que los niños coman verdura. // El causativo entero se convierte en tema con のは.
@3
{彼|かれ}が|{何|なに}も|{言|い}わない|{理由|りゆう}を|{知|し}って|いる{人|ひと}はいない。 // No hay nadie que sepa por qué no dice nada. // 彼が 何も 言わない describe a 理由.
{忙|いそが}しい|とき|に|{限|かぎ}って|{電話|でんわ}が|かかってくる。 // Justo cuando estoy ocupado, me llaman. // に 限って: precisamente en ese caso.
{新|あたら}しい{仕事|しごと}に|{慣|な}れる|まで|{時間|じかん}が|かかる|のは{当然|とうぜん}だ。 // Es lógico que lleve tiempo acostumbrarse a un trabajo nuevo. // 〜まで + 時間が かかる.
{一度|いちど}|{決|き}めた|{以上|いじょう}|{最後|さいご}まで|やる|べきだ。 // Una vez que lo has decidido, debes llegar hasta el final. // 〜た 以上: puesto que ya.
{両親|りょうしん}が|{反対|はんたい}|して|いる|にもかかわらず|、{彼女|かのじょ}は{留学|りゅうがく}した。 // Aunque sus padres se oponían, se fue a estudiar fuera. // Forma simple + にもかかわらず.
この{問題|もんだい}は|{難|むずか}しくて|{大人|おとな}|でさえ|{答|こた}えられない|ことがある。 // Este problema es tan difícil que a veces ni los adultos saben responderlo. // N + でさえ: «ni siquiera».
{日本|にほん}に{来|き}て|{初|はじ}めて|{自分|じぶん}の|{国|くに}の|{良|よ}さに|{気|き}がついた。 // Solo al venir a Japón me di cuenta de lo bueno de mi país. // 〜て 初めて: solo después de.
このクラスに|{彼|かれ}ほど|{努力|どりょく}|している|{学生|がくせい}は|いない。 // No hay en esta clase ningún estudiante que se esfuerce tanto como él. // 〜ほど … は いない: nadie tanto como.
@4
この{町|まち}は|{若者|わかもの}が|{減|へ}る|{一方|いっぽう}で|{高齢者|こうれいしゃ}が|{増|ふ}えている。 // En esta ciudad, mientras los jóvenes disminuyen, aumentan los mayores. // 〜{一方|いっぽう}で contrapone dos hechos: {若者|わかもの}が{減|へ}る / {高齢者|こうれいしゃ}が{増|ふ}える.
{彼|かれ}は|{医者|いしゃ}から|{止|と}められている|にもかかわらず|{毎晩|まいばん}{酒|さけ}を|{飲|の}んでいる。 // Aunque el médico se lo ha prohibido, bebe todas las noches. // Pasiva + にもかかわらず: «pese a que».
この{仕事|しごと}は|{経験|けいけん}の|ある|なし|にかかわらず|{応募|おうぼ}できます。 // Se puede solicitar este trabajo con o sin experiencia. // あるなしにかかわらず: tanto si hay como si no.
{外国語|がいこくご}は|{実際|じっさい}に|{使|つか}って|みない|ことには|{上手|じょうず}になりません。 // Una lengua extranjera, si no se usa de verdad, no se mejora. // 〜ないことには … ない: condición imprescindible.
{先生|せんせい}に|{相談|そうだん}した|ところ|{留学|りゅうがく}を|{勧|すす}められたので、|{行|い}くことにした。 // Lo consulté con mi profesor y me aconsejó estudiar fuera, así que decidí ir. // 〜たところ: al hacerlo, este fue el resultado.
たとえ|{周|まわ}りに|{反対|はんたい}|された|としても|、{自分|じぶん}の{夢|ゆめ}をあきらめるつもりはない。 // Aunque todos se opongan, no pienso renunciar a mi sueño. // たとえ … としても van juntos.
{若|わか}い{人|ひと}に{人気|にんき}が{出|で}るという|{予想|よそう}|に|{反|はん}して|{高齢者|こうれいしゃ}に|よく{売|う}れている。 // Contra la previsión de que gustaría a los jóvenes, se vende mucho entre los mayores. // 〜という{予想|よそう} va junto; después, に{反|はん}して.
{調|しら}べれば|{調|しら}べる|ほど|{分|わ}からない|ことが|{増|ふ}えていく。 // Cuanto más investigo, más cosas hay que no entiendo. // 〜ば〜ほど: el segundo verbo repite al primero.
{父|ちち}は|{退職|たいしょく}して|から|と|いうもの|{急|きゅう}に{元気|げんき}がなくなった。 // Desde que se jubiló, mi padre ha perdido de golpe la vitalidad. // 〜てからというもの: desde entonces, un cambio duradero.
この{本|ほん}は|{専門家|せんもんか}|ばかりか|{一般|いっぱん}の|{読者|どくしゃ}にも|{広|ひろ}く{読|よ}まれている。 // Este libro lo leen no solo los especialistas, sino también el público general. // AばかりかBにも.
@5
この{賞|しょう}は|{長年|ながねん}に|わたる|{彼|かれ}の{努力|どりょく}の|{結果|けっか}に|ほかならない。 // Este premio no es otra cosa que el resultado de sus muchos años de esfuerzo. // {長年|ながねん}にわたる modifica a {努力|どりょく}; 〜にほかならない cierra.
どんなに|{才能|さいのう}が|あろうと|{努力|どりょく}|なくしては|{成功|せいこう}できない。 // Por mucho talento que se tenga, sin esfuerzo no hay éxito. // どんなに … (よ)うと; N + なくしては … ない.
{彼女|かのじょ}は|{女優|じょゆう}としての|{活動|かつどう}の|かたわら|{子|こ}どもの{本|ほん}を|{書|か}いている。 // Además de su carrera de actriz, escribe libros infantiles. // N の かたわら: actividad paralela.
{一人|ひとり}でも|{反対|はんたい}する|{人|ひと}が|いる|かぎり|{計画|けいかく}は{進|すす}められない。 // Mientras haya una sola persona en contra, el plan no puede avanzar. // 〜かぎり: mientras dure esa condición.
{国民|こくみん}の|{理解|りかい}を|{得|え}ること|なしに|{改革|かいかく}を|{進|すす}めることはできない。 // No se puede avanzar en la reforma sin lograr la comprensión de la ciudadanía. // V + ことなしに … ない.
あれほど|{準備|じゅんび}した|のに|{一言|ひとこと}も|{話|はな}せずじまい|だった。 // Con todo lo que me preparé, me quedé sin decir ni una palabra. // 〜ずじまい: quedarse sin hacerlo.
{引|ひ}き{受|う}けた|からには|{最後|さいご}まで|やり{通|とお}す|べきだと|{私|わたし}は{思|おも}う。 // Creo que, una vez que lo aceptas, debes llevarlo hasta el final. // 〜からには … べきだ.
{専門家|せんもんか}で|すら|{解|と}けない|{問題|もんだい}を|{十歳|じゅっさい}の{子|こ}が|{解|と}いてしまった。 // Un niño de diez años resolvió un problema que ni los expertos sabían resolver. // N + ですら: «ni siquiera».
{彼|かれ}の{話|はなし}は|うそとは|{言|い}わない|までも|かなり|{大|おお}げさだ。 // Lo que cuenta, si no llega a ser mentira, es bastante exagerado. // 〜ないまでも: sin llegar a tanto, al menos.
{結果|けっか}が|どうで|あれ|{全力|ぜんりょく}を|{尽|つ}くした|ことに{意味|いみ}がある。 // Sea cual sea el resultado, lo que cuenta es haberlo dado todo. // どうであれ: sea como sea.
@3
{家|いえ}を|{出|で}た|とたんに|{雨|あめ}が|{降|ふ}って|きた。 // Justo al salir de casa se puso a llover. // 〜た とたんに: en el mismo instante en que.
この{仕事|しごと}は|{経験|けいけん}の|ない|{人|ひと}|にとって|{難|むずか}しすぎる。 // Este trabajo es demasiado difícil para alguien sin experiencia. // 経験の ない describe a 人; にとって: desde el punto de vista de.
{日本語|にほんご}は|{勉強|べんきょう}すれば|する|ほど|おもしろく|なる。 // Cuanto más estudias japonés, más interesante se vuelve. // 〜ば 〜ほど: cuanto más… más….
いくら|{説明|せつめい}しても|わかって|もらえない|ので|、{絵|え}をかいた。 // Como no me entendían por mucho que lo explicara, hice un dibujo. // いくら 〜ても: por mucho que. 〜て もらえない: no conseguir que lo hagan.
@4
この{問題|もんだい}は|{専門家|せんもんか}|でさえ|{解|と}けない|ほど|{難|むずか}しい。 // Este problema es tan difícil que no lo resuelve ni un especialista. // 〜でさえ: ni siquiera. 〜ほど mide la dificultad.
{彼|かれ}は|お{金|かね}がない|と{言|い}い|ながら|{高|たか}い{服|ふく}|ばかり{買|か}っている。 // Dice que no tiene dinero, pero no hace más que comprar ropa cara. // Raíz + ながら: aunque, a la vez que.
{空|そら}が|{暗|くら}くなった|かと|{思|おも}うと|{激|はげ}しい|{雨|あめ}が{降|ふ}り{出|だ}した。 // En cuanto el cielo se oscureció, empezó a llover con fuerza. // 〜たかと{思|おも}うと: apenas.
{一度|いちど}|{引|ひ}き{受|う}けた|から|には|やめる|わけにはいかない。 // Una vez aceptado, no puedo dejarlo. // 〜からには: puesto que. Verbo + わけにはいかない.
{医者|いしゃ}に|{言|い}われた|とおりに|{一日|いちにち}|{三回|さんかい}|{薬|くすり}を{飲|の}んでいる。 // Tomo la medicina tres veces al día, tal como me dijo el médico. // 〜たとおりに: tal como.
{彼女|かのじょ}に|{会|あ}って|{初|はじ}めて|{人|ひと}を|{信|しん}じる|{大切|たいせつ}さを{知|し}った。 // Solo al conocerla aprendí lo importante que es confiar en los demás. // 〜て{初|はじ}めて: solo después de.
この{町|まち}は|{海|うみ}が|{近|ちか}い|ばかり|でなく|{山|やま}にも{囲|かこ}まれている。 // Esta ciudad no solo está cerca del mar, sino que además la rodean montañas. // 〜ばかりでなく 〜も: no solo…, sino también.
{激|はげ}しい{雨|あめ}|にも|かかわらず|{会場|かいじょう}には|{大勢|おおぜい}の|{人|ひと}が{集|あつ}まった。 // A pesar de la fuerte lluvia, se reunió mucha gente. // Nombre + にもかかわらず: a pesar de.
{母|はは}は|{私|わたし}の|{顔|かお}を|{見|み}た|とたん|{泣|な}き{出|だ}した。 // Nada más verme la cara, mi madre rompió a llorar. // 〜たとたん: en cuanto.
{失敗|しっぱい}を|{恐|おそ}れて|いては|{何|なに}も|{始|はじ}め|られない。 // Si tienes miedo a fallar, no puedes empezar nada. // 〜ていては: si se sigue así, el resultado es malo.
{調査|ちょうさ}の|{結果|けっか}|に|{基|もと}づいて|{新|あたら}しい|{計画|けいかく}を{立|た}てる。 // Se hará un plan nuevo a partir de los resultados del estudio. // Nombre + に{基|もと}づいて: sobre la base de.
{田中|たなか}さんの|ことだ|から|{時間|じかん}|どおりに|{来|く}るに{違|ちが}いない。 // Tratándose de Tanaka, seguro que llega puntual. // 〜のことだから: conociendo a esa persona.
この{薬|くすり}は|{飲|の}み|すぎる|と|かえって|{体|からだ}に{悪|わる}い。 // Si se toma demasiado, este medicamento es incluso perjudicial. // Raíz + すぎる: en exceso. かえって: al contrario.
{成功|せいこう}する|か|どうかは|{本人|ほんにん}の|{努力|どりょく}|{次第|しだい}だ。 // Tener éxito o no depende del esfuerzo de cada uno. // 〜かどうかは 〜{次第|しだい}だ: que sea así o no depende de.
{子|こ}どもが|{大|おお}きく|なる|に|つれて|{手|て}がかからなくなった。 // A medida que el niño crecía, daba menos trabajo. // Verbo + につれて: a medida que.
{約束|やくそく}の{時間|じかん}を|{一時間|いちじかん}|も|{過|す}ぎた|のに|、{誰|だれ}も{来|こ}ない。 // Ha pasado ya una hora de lo acordado y no viene nadie. // Cantidad + も: nada menos que.
{何|なに}を|する|に|しても|{健康|けんこう}が|{第一|だいいち}だ。 // Se haga lo que se haga, la salud es lo primero. // 〜にしても: aun en ese caso.
ここに|{書|か}いて|ある|{以外|いがい}の|ことは|{何|なに}も{知|し}りません。 // No sé nada más que lo que está escrito aquí. // 〜てある {以外|いがい}のこと: lo que no sea eso.
わざわざ|{遠|とお}くから|{来|き}て|くれた|{人|ひと}に|お{礼|れい}を{言|い}った。 // Di las gracias a quien se molestó en venir desde lejos. // Toda la frase con くれた describe a {人|ひと}.
{彼|かれ}の{話|はなし}は|どこ|までが|{本当|ほんとう}|なのか|{分|わ}からない。 // No se sabe hasta qué punto es verdad lo que cuenta. // Pregunta incrustada: どこまでが 〜なのか.
@3
この{町|まち}は|{駅|えき}が|できて|から|{人|ひと}が|{増|ふ}えた。 // Esta ciudad tiene más gente desde que se hizo la estación. // 〜てから: desde que.
{日本語|にほんご}は|{話|はな}せば|{話|はな}す|ほど|{上手|じょうず}に|なりますよ。 // Cuanto más hable japonés, mejor lo hablará. // 〜ば〜ほど: cuanto más… más.
{母|はは}が|{作|つく}って|くれた|{弁当|べんとう}を|{電車|でんしゃ}に|{忘|わす}れてしまった。 // Me dejé en el tren el almuerzo que me había hecho mi madre. // {母|はは}が{作|つく}ってくれた describe a {弁当|べんとう}.
{私|わたし}に|とって|{一番|いちばん}|{大切|たいせつ}な|ものは|{家族|かぞく}です。 // Lo más importante para mí es la familia. // 〜にとって: para mí. {一番|いちばん}{大切|たいせつ}な va delante de もの.
{昨日|きのう}|{買|か}った|ばかりの|かさを|もう|なくしてしまった。 // Ya he perdido el paraguas que compré ayer mismo. // 〜たばかりの + nombre: recién comprado.
{子|こ}どもが|{寝|ね}て|いる|うちに|{部屋|へや}を|{片|かた}づけよう。 // Voy a recoger la habitación mientras duerme el niño. // 〜ているうちに: aprovechando que.
この{本|ほん}は|{子|こ}ども|だけ|でなく|{大人|おとな}にも|{人気|にんき}がある。 // Este libro gusta no solo a los niños, sino también a los adultos. // 〜だけでなく…にも: no solo… también.
{説明書|せつめいしょ}に|{書|か}いて|ある|とおりに|{作|つく}ったのに|{動|うご}かない。 // Lo he montado tal como pone en las instrucciones, pero no funciona. // 〜てあるとおりに: tal como está escrito.
{彼|かれ}が|そんな|ことを|{言|い}う|はずが|ない。 // Es imposible que él diga algo así. // 〜はずがない: no puede ser que.
{薬|くすり}を|{飲|の}んだ|おかげで|{熱|ねつ}が|{下|さ}がって|{楽|らく}になった。 // Gracias a la medicina me ha bajado la fiebre y estoy mejor. // 〜たおかげで: gracias a.
{田中|たなか}さんに|{会|あ}う|たびに|{旅行|りょこう}の|{話|はなし}を|{聞|き}かされる。 // Cada vez que veo a Tanaka me toca oír las historias de sus viajes. // 〜るたびに: cada vez que.
{父|ちち}は|{大阪|おおさか}に|{着|つ}いた|という|{連絡|れんらく}を|くれた。 // Mi padre me avisó de que había llegado a Osaka. // 〜という + nombre: el contenido del aviso.
{部屋|へや}が|{暑|あつ}すぎて|{寝|ね}よう|と|しても|{寝|ね}られなかった。 // Hacía tanto calor en la habitación que, aunque lo intentaba, no podía dormir. // 〜ようとしても: aunque se intente.
この{店|みせ}は|{値段|ねだん}が|{安|やす}い|わりに|{量|りょう}が|{多|おお}い。 // Este sitio, para lo barato que es, pone mucha cantidad. // 〜わりに: para lo que es.
{来週|らいしゅう}の|{会議|かいぎ}で|{何|なに}を|{話|はな}せば|いいか|わかりません。 // No sé de qué debería hablar en la reunión de la semana que viene. // Interrogativo + 〜ばいいか: qué debería hacer.
{窓|まど}を|{開|あ}けた|とたん|{強|つよ}い|{風|かぜ}が|{入|はい}ってきた。 // Nada más abrir la ventana entró un viento fuerte. // 〜たとたん: en el instante en que.
{約束|やくそく}を|{守|まも}らない|{人|ひと}とは|もう|{二度|にど}と|{会|あ}いたくない。 // No quiero volver a ver nunca más a quien no cumple lo que promete. // {約束|やくそく}を{守|まも}らない describe a {人|ひと}. {二度|にど}と pide negación.
{先生|せんせい}が|{教|おし}えて|くださった|{方法|ほうほう}で|もう{一度|いちど}|やってみます。 // Voy a intentarlo otra vez con el método que me enseñó el profesor. // {先生|せんせい}が{教|おし}えてくださった describe a {方法|ほうほう}.
@5
{努力|どりょく}の|かいも|なく|{彼|かれ}は|{合格|ごうかく}|できなかった。 // Pese a sus esfuerzos no consiguió aprobar. // 〜のかいもなく: en vano.
あの{政治家|せいじか}は|{平気|へいき}で|うそをつく|から|{信用|しんよう}|するに{足|た}りない。 // Ese político miente con descaro, así que no es digno de confianza. // 〜に{足|た}りない: no merecer.
この{絵|え}は|{専門家|せんもんか}が|{見|み}れば|{偽物|にせもの}だと|{見|み}{抜|ぬ}く|はずだ。 // Si un experto mira este cuadro, descubrirá que es falso. // 〜と{見|み}{抜|ぬ}く: darse cuenta de que.
{彼|かれ}は|{社長|しゃちょう}の|{息子|むすこ}である|ことを|{鼻|はな}に|かけている。 // Presume de ser hijo del presidente. // {鼻|はな}にかける: presumir de.
せっかくの|{休日|きゅうじつ}なのに|{朝|あさ}から|{晩|ばん}まで|{働|はたら}かされて|くたくただ。 // Era mi día libre y me han tenido trabajando de la mañana a la noche: estoy rendido. // {朝|あさ}から{晩|ばん}まで va junto. {働|はたら}かされる: verse obligado a trabajar.
{言葉|ことば}を|{選|えら}んで|{話|はな}さない|ことには|{相手|あいて}を|{怒|おこ}らせかねない。 // Si no se eligen las palabras, se puede enfadar al otro. // 〜ないことには: si no.
その{俳優|はいゆう}は|{舞台|ぶたい}に|{立|た}つ|や{否|いな}や|{大|おお}きな|{拍手|はくしゅ}を{浴|あ}びた。 // En cuanto pisó el escenario, el actor recibió un gran aplauso. // 〜や{否|いな}や: en cuanto.
{彼女|かのじょ}ほど|{仕事|しごと}の|できる|{人|ひと}は|どこを|{探|さが}してもいない。 // No encontrarás en ningún sitio a nadie tan competente como ella. // {仕事|しごと}のできる describe a {人|ひと}.
{今|いま}さら|{後悔|こうかい}した|ところで|{失|うしな}った|{信用|しんよう}は|{戻|もど}ってこない。 // Por mucho que te arrepientas ahora, la confianza perdida no vuelve. // 〜たところで: por mucho que.
{彼|かれ}の|{成功|せいこう}は|{家族|かぞく}の|{支|ささ}えが|あっての|ことだ。 // Su éxito se debe al apoyo de su familia. // 〜あってのこと: gracias a que existe.
{田中|たなか}さんに|{頼|たの}まれた|{以上|いじょう}|いいかげんな|{仕事|しごと}は|できない。 // Ya que me lo ha pedido Tanaka, no puedo hacer un trabajo cualquiera. // 〜{以上|いじょう}: ya que.
この{本|ほん}は|{読|よ}めば|{読|よ}む|ほど|{新|あたら}しい|{発見|はっけん}がある。 // Cuanto más se lee este libro, más cosas nuevas se descubren. // 〜ば〜ほど: cuanto más.
{彼|かれ}が|{犯人|はんにん}だ|という|{証拠|しょうこ}は|どこにも|{見|み}{当|あ}たらない。 // No aparece por ningún lado una prueba de que él sea el culpable. // 〜という{証拠|しょうこ}: la prueba de que.
{事故|じこ}の|{原因|げんいん}が|{明|あき}らかに|ならない|{限|かぎ}り|{運転|うんてん}は{再開|さいかい}できない。 // Mientras no se aclare la causa del accidente, no se puede reanudar el servicio. // 〜ない{限|かぎ}り: mientras no.
{初|はじ}めて|{親|おや}{元|もと}を|{離|はな}れて|{親|おや}の|ありがたさが|{身|み}にしみた。 // Solo al vivir lejos de mis padres valoré todo lo que hacían. // {親|おや}{元|もと}を{離|はな}れる va junto. {身|み}にしみる: sentir de verdad.
{彼|かれ}は|{都合|つごう}が|{悪|わる}くなる|と|{決|き}まって|{話|はなし}をそらす。 // Cuando algo no le conviene, siempre cambia de tema. // 〜と{決|き}まって: siempre que.
お{忙|いそが}しい|ところを|わざわざ|おいで|いただき|{恐縮|きょうしゅく}です。 // Le agradezco que haya venido con lo ocupado que está. // お{忙|いそが}しいところを: fórmula fija. おいでいただく: honorífico de venir.
この{薬|くすり}は|よく|{効|き}く|{反面|はんめん}|{眠|ねむ}く|なりやすい。 // Este medicamento es eficaz, pero en cambio da sueño. // 〜{反面|はんめん}: por el lado contrario.
{味|あじ}は|ともかく|{量|りょう}の|{多|おお}さで|{評判|ひょうばん}の|{店|みせ}だ。 // El sabor es otra cosa, pero es un sitio famoso por la cantidad. // 〜はともかく: dejando aparte.
{子|こ}どもの|{言|い}う|ことだ|からと|いって|{無視|むし}してはいけない。 // No hay que ignorarlo solo porque lo diga un niño. // 〜からといって: solo porque.
@1
{兄|あに}は|{英語|えいご}の|{先生|せんせい}に|なりたいと|{言|い}って|いました。 // Mi hermano mayor decía que quería ser profesor de inglés. // N に なりたい + と {言|い}う: decir que se quiere ser algo.
{昨日|きのう}は|{頭|あたま}が|{痛|いた}かった|から|{学校|がっこう}を|{休|やす}みました。 // Ayer falté a clase porque me dolía la cabeza. // La razón va delante de から.
{田中|たなか}さんは|あの|{背|せ}が|{高|たか}い|{人|ひと}|です。 // Tanaka es aquella persona alta. // {背|せ}が {高|たか}い describe a {人|ひと}.
{図書館|としょかん}は|{銀行|ぎんこう}と|{駅|えき}の|{間|ま}に|あって|、とても {静|しず}かです。 // La biblioteca está entre el banco y la estación, y es muy tranquila. // A と B の {間|ま}に: entre A y B.
{寒|さむ}いですから、|その|{窓|まど}を|{開|あ}けないで|ください|ね。 // Hace frío, así que no abras esa ventana, ¿vale? // 〜ないで ください: pedir que no se haga algo.
{私|わたし}は|{犬|いぬ}|より|{大|おお}きい|{猫|ねこ}を|{見|み}ました。 // Vi un gato más grande que un perro. // A より {大|おお}きい B: un B más grande que A.
{冷蔵庫|れいぞうこ}の|{中|なか}に|{何|なに}も|ありません|でした|から、{買|か}い{物|もの}に {行|い}きました。 // No había nada en la nevera, así que fui a la compra. // {何|なに}も + negativo: nada.
ご{飯|はん}を|{食|た}べた|{後|あと}で|{薬|くすり}を|{飲|の}んで|ください。 // Tómate la medicina después de comer. // Verbo en た + {後|あと}で.
{先週|せんしゅう}|{友|とも}だちに|{借|か}りた|{本|ほん}は|とても|{面白|おもしろ}かったです。 // El libro que me prestó un amigo la semana pasada era muy interesante. // {友|とも}だちに {借|か}りた describe a {本|ほん}.
{日本語|にほんご}は|{難|むずか}しい|です|が|{面白|おもしろ}い|です。 // El japonés es difícil, pero interesante. // が une dos ideas que contrastan.
{父|ちち}は {図書館|としょかん}へ|{新聞|しんぶん}を|{読|よ}み|に|{行|い}って|います。 // Mi padre ha ido a la biblioteca a leer el periódico. // Raíz + に {行|い}く: ir a hacer algo.
{私|わたし}の|{部屋|へや}は|あまり|{広|ひろ}く|ないです|が、{明|あか}るいです。 // Mi habitación no es muy grande, pero es luminosa. // あまり + negativo: no muy.
@2
{明日|あした}|{彼|かれ}が|{来|く}る|か|どうか|{聞|き}いて みます。 // Voy a preguntar si él viene mañana. // 〜か どうか: si … o no.
この {道|みち}を|まっすぐ|{行|い}く|と|{大|おお}きい|{橋|はし}が あります。 // Si sigues recto por esta calle, hay un puente grande. // Verbo + と: siempre que haces eso, pasa lo otro.
{母|はは}は {私|わたし}に|{部屋|へや}を|きれいに|する|ように|{言|い}いました。 // Mi madre me dijo que ordenara la habitación. // 〜ように {言|い}う: decir a alguien que haga algo.
{弟|おとうと}は|テレビを|つけた|まま|{寝|ね}て|しまいました。 // Mi hermano pequeño se quedó dormido con la tele puesta. // Verbo en た + まま: dejándolo así.
{電車|でんしゃ}の {中|なか}で {隣|となり}の {人|ひと}に|{足|あし}を|{踏|ふ}まれて|とても|{痛|いた}かった|です。 // En el tren, el de al lado me pisó y me dolió mucho. // Pasiva: {人|ひと}に {足|あし}を {踏|ふ}まれる.
{駅|えき}に {着|つ}いたら、{電車|でんしゃ}は|ちょうど|{出|で}た|ところ|だった|んです。 // Cuando llegué a la estación, el tren acababa de salir. // 〜た ところ: acabar de.
{料理|りょうり}が|{好|す}きな|{人|ひと}|なら|だれでも|{作|つく}れます。 // Lo puede hacer cualquiera a quien le guste cocinar. // 〜なら: si se trata de.
{疲|つか}れて いた|ので|{何|なに}も|しない|で|{寝|ね}ました。 // Como estaba cansado, me acosté sin hacer nada. // 〜ないで: sin hacer algo.
{子|こ}どもの ころ、{毎日|まいにち} {母|はは}に|{嫌|きら}いな|{野菜|やさい}を|{食|た}べ|させられ|ました。 // De pequeño, mi madre me obligaba cada día a comer la verdura que no me gustaba. // 〜させられる: que te obliguen a hacer algo.
{来週|らいしゅう}までに|この|{本|ほん}を|{読|よ}んで|しまわ|なければ なりません。 // Tengo que terminar de leer este libro antes de la semana que viene. // 〜て しまう: terminar del todo.
{田中|たなか}さんは|{明日|あした}の|{会議|かいぎ}に|{出|で}られない|と|{言|い}って いました。 // Tanaka dijo que no puede asistir a la reunión de mañana. // 〜と {言|い}って いました: contar lo que dijo otro.
この かばんは|{軽|かる}くて|{旅行|りょこう}に|{持|も}って|いき|やすいです。 // Este bolso es ligero y cómodo para llevar de viaje. // Raíz + やすい: fácil de.
@1
{駅|えき}の|{前|まえ}に|{大|おお}きい|スーパーが|できました|。 // Han abierto un supermercado grande delante de la estación. // 駅の 前に: delante de la estación. できる: aparecer, construirse.
{私|わたし}は|コーヒー|より|お{茶|ちゃ}の|ほうが|{好|す}きです。 // Me gusta más el té que el café. // A より B の ほうが: B más que A.
{友|とも}だちと|{電話|でんわ}で|{話|はな}し|ながら|{料理|りょうり}を|{作|つく}りました。 // Cociné hablando por teléfono con un amigo. // Raíz + ながら: dos cosas a la vez.
{部屋|へや}が {暑|あつ}い|ので|{窓|まど}を|{開|あ}けて|も|いいですか。 // Hace calor en la habitación, ¿puedo abrir la ventana? // 〜ので da la razón; 〜ても いいですか pide permiso.
@2
{雨|あめ}が|{降|ふ}って|いる|のに|{傘|かさ}を|ささないで {歩|ある}いて います。 // Va sin paraguas aunque está lloviendo. // 〜のに: aunque, contra lo esperable.
{医者|いしゃ}に|たばこを|{吸|す}わない|ほうが|いいと|{言|い}われました。 // El médico me dijo que era mejor no fumar. // 〜ない ほうが いい: es mejor no hacerlo.
{荷物|にもつ}が|{重|おも}くて|{一人|ひとり}では|{運|はこ}べ|そうに|ありません。 // El equipaje pesa tanto que no creo que pueda llevarlo solo. // Potencial + そうに ない: no parece posible.
{母|はは}が|{帰|かえ}って|くる|までに|{部屋|へや}を|{掃除|そうじ}して おきます。 // Limpiaré la habitación antes de que vuelva mi madre. // 〜までに: antes de que, como límite.
`;
// ---------- RESPUESTA RÁPIDA (即時応答): se oye una frase y se elige la contestación natural ----------
// frase // español // respuesta natural // mala // mala // español de la respuesta // por qué
const RESP_TEXT = `
@1
すみません、{今|いま} {何時|なんじ}ですか。 // Perdone, ¿qué hora es? // {三時|さんじ}{半|はん}です。 // {三時間|さんじかん}です。 // {三日|みっか}です。 // Las tres y media. // 三時間 es duración: «tres horas».
お{元気|げんき}ですか。 // ¿Cómo está? // はい、おかげさまで。 // はい、{病院|びょういん}です。 // いいえ、{元気|げんき}ください。 // Bien, gracias. // おかげさまで es la respuesta hecha: «bien, gracias a usted».
コーヒー、もう {一杯|いっぱい} いかがですか。 // ¿Le apetece otro café? // いいえ、もう {結構|けっこう}です。 // いいえ、{一杯|いっぱい}でした。 // はい、{飲|の}みました。 // No, ya está bien así, gracias. // 結構です rechaza con educación.
{一緒|いっしょ}に {昼|ひる}ご{飯|はん}を {食|た}べませんか。 // ¿Comemos juntos? // いいですね。{行|い}きましょう。 // いいえ、{食|た}べませんか。 // はい、{食|た}べませんでした。 // ¡Qué bien! Vamos. // 〜ませんか aquí invita; no pregunta por el pasado.
いただきます。 // (Al empezar a comer) // どうぞ、{召|め}し{上|あ}がって ください。 // ごちそうさまでした。 // いってらっしゃい。 // Adelante, que aproveche. // ごちそうさま se dice al terminar.
{行|い}ってきます。 // Me voy. // いってらっしゃい。 // お{帰|かえ}りなさい。 // ただいま。 // Que vaya bien. // A quien sale de casa: いってらっしゃい. お帰りなさい es para quien vuelve.
ここに {座|すわ}っても いいですか。 // ¿Puedo sentarme aquí? // ええ、どうぞ。 // ええ、{座|すわ}りました。 // いいえ、{椅子|いす}です。 // Sí, adelante. // Se da permiso con どうぞ.
{日本語|にほんご}が お{上手|じょうず}ですね。 // Habla muy bien japonés. // いいえ、まだまだです。 // はい、{上手|じょうず}です。 // {日本語|にほんご}では ありません。 // Qué va, me falta mucho. // Ante un elogio, lo natural es la modestia.
{昨日|きのう}は どこへ {行|い}きましたか。 // ¿Adónde fuiste ayer? // どこへも {行|い}きませんでした。 // {明日|あした} {行|い}きます。 // {電車|でんしゃ}で {行|い}きました。 // No fui a ningún sitio. // Pregunta por el lugar y en pasado; «en tren» sería el medio.
{誰|だれ}と {映画|えいが}を {見|み}ましたか。 // ¿Con quién viste la película? // {一人|ひとり}で {見|み}ました。 // {映画館|えいがかん}で {見|み}ました。 // {昨日|きのう} {見|み}ました。 // La vi solo. // Pregunta «con quién»: 一人で es «solo».
すみません、この {赤|あか}い かばんは いくらですか。 // Perdone, ¿cuánto cuesta este bolso rojo? // {五千円|ごせんえん}です。 // {五|いつ}つです。 // あそこです。 // Cinco mil yenes. // いくら pregunta el precio; いくつ, la cantidad.
{窓|まど}を {閉|し}めましょうか。 // ¿Cierro la ventana? // ありがとう ございます。お{願|ねが}いします。 // はい、{閉|し}めましょうか。 // いいえ、{窓|まど}じゃ ありません。 // Gracias, sí, por favor. // 〜ましょうか ofrece ayuda.
{遅|おく}れて すみません。 // Perdón por llegar tarde. // いいえ、{大丈夫|だいじょうぶ}ですよ。 // いいえ、{早|はや}いです。 // はい、どうぞ {遅|おく}れて。 // No pasa nada. // A una disculpa se le quita importancia.
{週末|しゅうまつ}は {何|なに}を しますか。 // ¿Qué vas a hacer el fin de semana? // {家|いえ}で ゆっくり します。 // {家|いえ}で ゆっくり しました。 // {家|いえ}は {広|ひろ}いです。 // Descansaré en casa. // Pregunta por planes: presente-futuro, no pasado.
@2
{荷物|にもつ}、{持|も}ちましょうか。 // ¿Le llevo el equipaje? // すみません。{助|たす}かります。 // ええ、{持|も}ちましたよ。 // じゃあ、{持|も}って あげます。 // Gracias, me hace un favor. // Le ofrecen ayuda; 助かります es «me viene muy bien».
お{先|さき}に {失礼|しつれい}します。 // Me marcho ya (del trabajo). // お{疲|つか}れさまでした。 // いいえ、{失礼|しつれい}じゃ ありません。 // どうぞ お{入|はい}りください。 // Buen trabajo, hasta mañana. // Fórmula al irse antes que los compañeros.
{会議|かいぎ}は もう {始|はじ}まって しまいましたか。 // ¿Ya ha empezado la reunión? // いいえ、これからです。 // いいえ、{始|はじ}めました。 // はい、まだです。 // No, empieza ahora. // これから: «está a punto de».
{日曜日|にちようび}、{引|ひ}っ{越|こ}しを {手伝|てつだ}って もらえない？ // ¿Podrías ayudarme con la mudanza el domingo? // いいよ。{何時|なんじ}に {行|い}けば いい？ // いいよ。{手伝|てつだ}って もらうね。 // うん、{手伝|てつだ}って くれたよ。 // Claro. ¿A qué hora voy? // Le piden ayuda a él: responde ofreciéndose.
{駅|えき}まで {歩|ある}いて どのくらい かかりますか。 // ¿Cuánto se tarda andando hasta la estación? // {十分|じゅっぷん}ぐらいです。 // {十時|じゅうじ}ぐらいです。 // {二百円|にひゃくえん}ぐらいです。 // Unos diez minutos. // Con 歩いて, かかる es tiempo.
この {書類|しょるい}、コピーして おいて くれる？ // ¿Me dejas hechas copias de este documento? // はい、{何枚|なんまい} {必要|ひつよう}ですか。 // はい、コピーして あります。 // はい、コピーしなくても いいです。 // Sí, ¿cuántas hacen falta? // Es un encargo: se acepta y se pide el dato que falta.
{顔色|かおいろ}が {悪|わる}いですね。 // Tienes mala cara. // {実|じつ}は {頭|あたま}が {痛|いた}いんです。 // ええ、{青|あお}い {色|いろ}が {好|す}きです。 // すみません、{洗|あら}って きます。 // La verdad es que me duele la cabeza. // 顔色 habla de la salud, no de colores.
よかったら、{今度|こんど} うちに {遊|あそ}びに {来|き}て ください。 // Si te apetece, ven un día a casa. // ありがとう ございます。ぜひ {伺|うかが}います。 // ありがとう ございます。いらっしゃいます。 // はい、よかったです。 // Gracias, iré encantado. // 伺う es el «ir» humilde; いらっしゃる no se usa para uno mismo.
{田中|たなか}さんは {何時|なんじ}ごろ {戻|もど}りますか。 // ¿A qué hora vuelve Tanaka? // {三時|さんじ}には {戻|もど}ると {思|おも}います。 // {三時間|さんじかん} {戻|もど}りました。 // さっき {出|で}かけたいです。 // Creo que a las tres ya habrá vuelto. // Pregunta por la hora de vuelta, en futuro.
テストは どうだった？ // ¿Qué tal el examen? // {思|おも}ったより {難|むずか}しかった。 // {来週|らいしゅう}の {月曜日|げつようび}だよ。 // {先生|せんせい}が {作|つく}ったよ。 // Más difícil de lo que pensaba. // どうだった pide la impresión.
{写真|しゃしん}を {撮|と}って いただけませんか。 // ¿Podría hacernos una foto? // いいですよ。ここを {押|お}せば いいですか。 // はい、{撮|と}って いただきます。 // いいえ、{撮|と}らせて いただけません。 // Claro. ¿Pulso aquí? // Se lo piden a quien contesta, que se ofrece a hacerla.
{遠慮|えんりょ}しないで、たくさん {食|た}べてね。 // Come sin cumplidos, sírvete. // じゃあ、いただきます。 // はい、{遠慮|えんりょ}して ください。 // ええ、もう {作|つく}りました。 // Entonces, con su permiso. // Se acepta la invitación con いただきます.
{道|みち}が {混|こ}んで いて、{遅|おく}れそうなんです。 // Hay atasco y parece que voy a llegar tarde. // わかりました。{気|き}を つけて {来|き}て ください。 // よかったですね。{急|いそ}ぎません。 // では、{道|みち}を {教|おし}えて ください。 // Entendido. Venga con cuidado. // Avisa de un retraso: se le tranquiliza.
{窓|まど}、{開|あ}いて いますよ。 // Oye, la ventana está abierta. // あ、{閉|し}めるのを {忘|わす}れて いました。 // あ、{開|あ}けるのを {忘|わす}れて いました。 // じゃあ、{開|あ}けましょう。 // Ah, se me había olvidado cerrarla. // El aviso da a entender que debería estar cerrada.
@3
{手|て}が {空|あ}いたら、ちょっと {手伝|てつだ}って くれる？ // Cuando tengas un hueco, ¿me echas una mano? // はい、これが {終|お}わったら すぐ {行|い}きます。 // いいえ、{手|て}は {洗|あら}いました。 // はい、もう {手伝|てつだ}って もらいました。 // Sí, voy en cuanto acabe esto. // 手が空く es «quedarse libre».
あの {店|みせ}、おいしい ことは おいしいんだけどね。 // Ese sitio... rico está rico, pero... // {何|なに}か {問題|もんだい}が あるんですか。 // じゃあ、{毎日|まいにち} {行|い}きましょう。 // おいしくないんですね。 // ¿Tiene alguna pega? // 〜ことは〜けど admite algo y anuncia un «pero».
{課長|かちょう}、{明日|あした} {休|やす}ませて いただきたいんですが。 // Jefe, querría pedirle el día libre mañana. // {急|きゅう}だね。どう したの？ // {休|やす}ませて もらうよ。 // {休|やす}んで くれて ありがとう。 // Qué repentino. ¿Qué ha pasado? // 〜させて いただく pide permiso para uno mismo.
{彼|かれ}に {頼|たの}まなければ よかった。 // Ojalá no se lo hubiera pedido a él. // {何|なに}か あったんですか。 // {頼|たの}んで よかったですね。 // じゃあ、{早|はや}く {頼|たの}みましょう。 // ¿Ha pasado algo? // 〜なければ よかった expresa arrepentimiento: ya se lo pidió.
{雨|あめ}、{降|ふ}らないと いいんだけど。 // Ojalá no llueva. // {天気|てんき}{予報|よほう}では {大丈夫|だいじょうぶ}みたいだよ。 // {降|ふ}って よかったね。 // うん、{降|ふ}らないと {困|こま}るね。 // Según el parte, parece que no. // 〜ないと いい es un deseo.
この {資料|しりょう}、{明日|あした}までに {何|なん}とか ならないかな。 // ¿No habría forma de tener estos documentos para mañana? // {難|むずか}しいですが、やって みます。 // はい、{何|なん}でも ありません。 // {明日|あした}には なりません。 // Es difícil, pero lo intentaré. // 何とか ならないか pide un esfuerzo.
{最近|さいきん}、{部長|ぶちょう} {機嫌|きげん}が いいね。 // Últimamente el jefe está de buen humor. // {新|あたら}しい {仕事|しごと}が うまく いって いるらしいよ。 // {薬|くすり}を {飲|の}んだ ほうが いいよ。 // うん、{怒|おこ}られて ばかりだよ。 // Parece que el nuevo proyecto le va bien. // 機嫌が いい es buen humor, no buena salud.
せっかく {作|つく}ったのに、{食|た}べないの？ // Con lo que me ha costado hacerlo, ¿no comes? // ごめん、{少|すこ}し お{腹|なか}が {痛|いた}くて。 // うん、せっかく {食|た}べたのに。 // じゃあ、{作|つく}らなくても いいよ。 // Perdona, me duele un poco la tripa. // せっかく…のに es un reproche: pide disculpa o explicación.
お{忙|いそが}しい ところ、{申|もう}し{訳|わけ} ありません。 // Siento molestarle con lo ocupado que está. // いいえ、どう されましたか。 // はい、{忙|いそが}しく して ください。 // いいえ、ここは {忙|いそが}しい {所|ところ}です。 // No se preocupe. ¿Qué ocurre? // ところ aquí es «momento», no «lugar».
{昨日|きのう}の {試合|しあい}、{惜|お}しかったね。 // Lástima lo del partido de ayer. // うん、あと {一点|いってん}だったのに。 // うん、{簡単|かんたん}に {勝|か}てたよ。 // うん、{値段|ねだん}が {高|たか}かったよ。 // Sí, nos faltó solo un punto. // 惜しい: por muy poco.
{会議室|かいぎしつ}の {予約|よやく}、お{願|ねが}いできますか。 // ¿Puedo encargarle la reserva de la sala? // はい、{何時|なんじ}から お{取|と}りしましょうか。 // はい、お{願|ねが}いできます。 // はい、{予約|よやく}して いただきました。 // Sí. ¿A partir de qué hora se la reservo? // お〜する es la forma humilde de lo que haré por usted.
{彼女|かのじょ}、{来|く}るって {言|い}ってた わりに {遅|おそ}いね。 // Para haber dicho que venía, sí que tarda. // {電話|でんわ}して みようか。 // {早|はや}く {来|き}すぎたね。 // {来|く}るとは {言|い}って いないよ。 // ¿La llamamos? // わりに: no encaja con lo que dijo.
{無理|むり}しなくて いいからね。 // No hace falta que te fuerces, ¿eh? // ありがとう。でも {大丈夫|だいじょうぶ}です。 // はい、{無理|むり}に {決|き}まって います。 // では、もっと {無理|むり}して ください。 // Gracias, pero estoy bien. // Es una muestra de atención: se agradece.
この {前|まえ} {貸|か}した {本|ほん}、もう {読|よ}み{終|お}わった？ // ¿Ya has acabado el libro que te dejé? // あと {少|すこ}しだから、{来週|らいしゅう} {返|かえ}すね。 // うん、{来週|らいしゅう} {貸|か}して あげるね。 // ううん、まだ {借|か}りて いないよ。 // Me queda poco; te lo devuelvo la semana que viene. // Es una forma suave de preguntar por la devolución.
@4
この{書類|しょるい}、{今日中|きょうじゅう}に{仕上|しあ}げてもらえると{助|たす}かるんだけど。 // Me vendría muy bien que terminaras estos documentos hoy. // {分|わ}かりました。{夕方|ゆうがた}までにお{渡|わた}しします。 // はい、とても{助|たす}かりました。 // いいえ、{昨日|きのう}は{忙|いそが}しかったです。 // De acuerdo. Se los entrego antes de la tarde-noche. // 〜てもらえると{助|たす}かる es una petición suave, no un agradecimiento.
{部長|ぶちょう}、{先日|せんじつ}の{件|けん}ですが、{今|いま}よろしいでしょうか。 // Jefe, sobre lo del otro día, ¿tiene un momento? // ああ、{五分|ごふん}くらいなら。 // うん、よろしく{伝|つた}えて。 // いや、{先日|せんじつ}は{来|こ}なかったよ。 // Sí, si son unos cinco minutos. // よろしいでしょうか pregunta si es buen momento.
すみません、{少々|しょうしょう}お{時間|じかん}をいただけますか。 // Disculpe, ¿me concede un momento? // ええ、{何|なん}でしょうか。 // いいえ、{時間|じかん}はあげません。 // はい、いただきます。 // Sí, ¿qué desea? // お{時間|じかん}をいただく: pedir unos minutos. No se «regala» nada.
あの{店|みせ}、{値段|ねだん}のわりにおいしかったね。 // Ese sitio, para lo que cuesta, estaba rico, ¿eh? // うん、また{行|い}きたいね。 // うん、{高|たか}くてまずかったね。 // そうだね、{値段|ねだん}は{聞|き}かなかった。 // Sí, me gustaría volver. // わりに: mejor de lo que hacía esperar el precio.
もう{少|すこ}しで{電車|でんしゃ}に{乗|の}り{遅|おく}れるところだったよ。 // Por poco pierdo el tren. // {間|ま}に{合|あ}ってよかったね。 // それは{残念|ざんねん}だったね。 // {次|つぎ}の{電車|でんしゃ}は{何時|なんじ}だった？ // Menos mal que llegaste. // 〜ところだった: estuvo a punto, pero no pasó.
そんなに{心配|しんぱい}することないって。 // Que no hay que preocuparse tanto. // そうかな。ならいいんだけど。 // うん、{心配|しんぱい}したほうがいいね。 // {心配|しんぱい}してくれなかったの？ // ¿Tú crees? Ojalá sea así. // ことはない: no hace falta. Es para tranquilizar.
お{客|きゃく}{様|さま}、{店内|てんない}でのお{写真|しゃしん}はご{遠慮|えんりょ}いただいております。 // Señor, le rogamos que no haga fotos dentro del local. // あ、すみません。{知|し}りませんでした。 // では、{遠慮|えんりょ}なく{撮|と}らせてもらいます。 // いいえ、{遠慮|えんりょ}しないでください。 // Ah, perdón, no lo sabía. // ご{遠慮|えんりょ}いただく es una prohibición cortés.
{彼|かれ}に{頼|たの}んだところで、やってくれるかなあ。 // Aunque se lo pidamos, no sé si lo hará... // だめでもともとだよ。{聞|き}いてみよう。 // やってくれてよかったね。 // もう{頼|たの}み{終|お}わったところだよ。 // Por preguntar no perdemos nada. Probemos. // 〜たところで expresa pocas esperanzas.
この{間|あいだ}の{発表|はっぴょう}、なかなかだったじゃない。 // Tu presentación del otro día estuvo francamente bien. // ありがとうございます。{緊張|きんちょう}しましたけど。 // すみません、{次|つぎ}は{頑張|がんば}ります。 // いいえ、まだ{発表|はっぴょう}していません。 // Gracias, aunque estaba nerviosa. // なかなかだ es un elogio.
{来週|らいしゅう}の{飲|の}み{会|かい}、{出|で}ないわけにはいかないよね。 // A la cena de la semana que viene no podemos faltar, ¿no? // うん、{部長|ぶちょう}の{送別会|そうべつかい}だからね。 // うん、{行|い}かなくてもいいんだね。 // じゃあ、{断|ことわ}っておくよ。 // No, es la despedida del jefe. // ないわけにはいかない: hay que ir por fuerza.
お{荷物|にもつ}、お{持|も}ちしましょうか。 // ¿Le llevo el equipaje? // {恐|おそ}れ{入|い}ります。では、お{願|ねが}いします。 // ええ、お{持|も}ちでしたね。 // {荷物|にもつ}はもう{届|とど}きましたよね。 // Muy amable. Sí, por favor. // お{持|も}ちする es humilde: lo lleva quien habla.
{彼女|かのじょ}、{言|い}い{出|だ}したら{聞|き}かないからなあ。 // Es que ella, cuando se empeña en algo, no escucha a nadie. // じゃあ、{好|す}きにさせるしかないね。 // うん、{耳|みみ}が{悪|わる}いからね。 // じゃあ、もう{一度|いちど}{聞|き}いてみるよ。 // Entonces no queda otra que dejarla hacer. // {聞|き}かない aquí es «no hacer caso», no «no oír».
つまらないものですが、どうぞ。 // Es una tontería, pero tome. // まあ、ご{丁寧|ていねい}にありがとうございます。 // じゃあ、{結構|けっこう}です。 // {本当|ほんとう}につまらないですね。 // Vaya, qué detalle, muchas gracias. // Fórmula de modestia al dar un regalo.
やれるだけのことはやったんだから。 // Has hecho todo lo que podías. // うん、あとは{結果|けっか}を{待|ま}つだけだね。 // うん、もっとやればよかったのにね。 // じゃあ、{早|はや}く{始|はじ}めよう。 // Sí, ya solo queda esperar el resultado. // だけのことは: todo lo posible. Es para animar.
@5
{今回|こんかい}の{件|けん}、{何|なに}とぞ{穏便|おんびん}にお{願|ねが}いできませんでしょうか。 // Respecto a este asunto, ¿podría rogarle que se resuelva sin mayores consecuencias? // {事情|じじょう}が{事情|じじょう}ですから、{考|かんが}えておきましょう。 // それは{穏|おだ}やかなお{天気|てんき}ですね。 // はい、{大|おお}いに{騒|さわ}いでください。 // Dadas las circunstancias, lo tendré en cuenta. // {穏便|おんびん}に: sin escándalo, de forma discreta.
{彼|かれ}、また{遅刻|ちこく}？　まったく、{何度|なんど}{言|い}ったら{分|わ}かるんだか。 // ¿Otra vez tarde? De verdad, no sé cuántas veces hay que decírselo. // {言|い}うだけ{無駄|むだ}かもしれませんね。 // {三回|さんかい}{言|い}えば{分|わ}かります。 // {分|わ}かってくれてよかったですね。 // Quizá sea inútil decírselo. // No es una pregunta: es una queja.
お{言葉|ことば}に{甘|あま}えて、お{先|さき}に{失礼|しつれい}いたします。 // Entonces, con su permiso, acepto su ofrecimiento y me retiro. // どうぞ。お{疲|つか}れさまでした。 // {甘|あま}いものはお{好|す}きですか。 // {失礼|しつれい}なことを{言|い}わないでください。 // Adelante. Gracias por el trabajo de hoy. // お{言葉|ことば}に{甘|あま}える: aceptar un ofrecimiento.
あの{新人|しんじん}、なかなか{筋|すじ}がいいね。 // El nuevo apunta maneras. // ええ、{教|おし}えがいがあります。 // ええ、{足|あし}を{痛|いた}めたそうです。 // ええ、{話|はなし}の{筋|すじ}が{分|わ}かりませんね。 // Sí, da gusto enseñarle. // {筋|すじ}がいい: tener aptitudes.
{差|さ}し{出|で}がましいようですが、その{契約|けいやく}は{見合|みあ}わせたほうがよろしいかと。 // Quizá me meto donde no me llaman, pero convendría posponer ese contrato. // なるほど。{理由|りゆう}を{聞|き}かせてもらえますか。 // では、{顔|かお}を{見合|みあ}わせましょう。 // はい、すぐに{契約|けいやく}します。 // Entiendo. ¿Me puede decir por qué? // {見合|みあ}わせる: aplazar, abstenerse. {差|さ}し{出|で}がましい suaviza el consejo.
{彼女|かのじょ}に{任|まか}せておけば、まず{間違|まちが}いないよ。 // Si se lo dejas a ella, es casi seguro que saldrá bien. // それなら{安心|あんしん}ですね。 // {最初|さいしょ}に{間違|まちが}えたんですか。 // では、{間違|まちが}いを{直|なお}しましょう。 // Entonces me quedo tranquila. // まず{間違|まちが}いない: con casi total seguridad.
この{不景気|ふけいき}で、うちも{火|ひ}の{車|くるま}でね。 // Con esta crisis, también nosotros andamos con el agua al cuello. // どこも{大変|たいへん}ですね。 // それは{早|はや}く{消|け}さないと。 // {新|あたら}しい{車|くるま}を{買|か}ったんですか。 // En todas partes está difícil. // {火|ひ}の{車|くるま}: gran apuro económico.
ここだけの{話|はなし}なんだけど、{彼|かれ}、{辞|や}めるらしいよ。 // Que quede entre nosotros, pero parece que se va de la empresa. // えっ、そうなんですか。{誰|だれ}にも{言|い}いません。 // ここでは{話|はな}さないんですか。 // じゃあ、{皆|みな}に{知|し}らせておきます。 // ¿Ah, sí? No se lo diré a nadie. // ここだけの{話|はなし}: secreto entre los presentes.
お{手|て}を{煩|わずら}わせてしまって、{恐縮|きょうしゅく}です。 // Siento haberle causado molestias. // いえ、{大|たい}したことではありませんから。 // {手|て}はもう{治|なお}りました。 // ええ、{手|て}を{洗|あら}ってください。 // No, si no ha sido nada. // {手|て}を{煩|わずら}わせる: dar trabajo a alguien.
あれだけ{大口|おおぐち}をたたいておいて、このざまだよ。 // Después de tanto fanfarronear, mira cómo ha acabado. // {口|くち}ほどにもなかったですね。 // ずいぶん{食|た}べたんですね。 // ええ、{大|おお}きな{口|くち}ですね。 // Mucho ruido y pocas nueces. // {大口|おおぐち}をたたく: fanfarronear. {口|くち}ほどにもない: no estar a la altura de lo que decía.
その{条|じょう}{件|けん}では、うちとしても{二|に}の{足|あし}を{踏|ふ}みますね。 // Con esas condiciones, también nosotros nos lo pensaríamos dos veces. // では、{条|じょう}{件|けん}を{見直|みなお}してまいります。 // では、{足元|あしもと}にお{気|き}をつけください。 // もう{決|き}めてくださったんですね。 // En ese caso, revisaremos las condiciones. // {二|に}の{足|あし}を{踏|ふ}む: vacilar.
せっかくですが、{今回|こんかい}は{見送|みおく}らせていただきます。 // Se lo agradezco, pero esta vez declinaremos la propuesta. // そうですか。またの{機会|きかい}にお{願|ねが}いします。 // {駅|えき}まで{見送|みおく}ってくださるんですか。 // ありがとうございます。{早速|さっそく}{始|はじ}めます。 // Vaya. Otra vez será. // {見送|みおく}る: descartar por ahora, no solo «despedir».
{彼|かれ}の{話|はなし}、どうも{腑|ふ}に{落|お}ちないんだよね。 // Lo que cuenta no me acaba de convencer. // {確|たし}かに、つじつまが{合|あ}いませんね。 // {落|お}とさないように{気|き}をつけてください。 // ええ、よく{分|わ}かる{話|はなし}でしたね。 // Es verdad, no cuadra. // {腑|ふ}に{落|お}ちない: no resultar convincente.
{手前|てまえ}どもの{不|ふ}{手際|てぎわ}で、ご{迷惑|めいわく}をおかけいたしました。 // Le hemos causado molestias por un fallo nuestro. // {今後|こんご}は{気|き}をつけてくださいね。 // {手前|てまえ}に{置|お}いてください。 // どういたしまして、またどうぞ。 // Tengan más cuidado de ahora en adelante. // {手前|てまえ}ども: «nosotros», humilde, en boca de comerciantes.
@4
{会議|かいぎ}の{資料|しりょう}、{全員|ぜんいん}{分|ぶん}コピーしといてくれた？ // ¿Has hecho ya las copias de la documentación para todos? // はい、{机|つくえ}の{上|うえ}に{置|お}いてあります。 // はい、コピーしてください。 // いいえ、{全員|ぜんいん}は{来|き}ません。 // Sí, están encima de la mesa. // しといてくれた = しておいてくれた: pregunta si ya está hecho.
{山田|やまだ}はただいま{席|せき}を{外|はず}しております。 // El señor Yamada no está en su sitio en este momento. // では、また{後|のち}ほどお{電話|でんわ}します。 // では、{席|せき}を{替|か}えてください。 // いいえ、{座|すわ}ったままで{結構|けっこう}です。 // Entonces volveré a llamar más tarde. // {席|せき}を{外|はず}す: ausentarse un momento. Fórmula típica del teléfono.
{駅|えき}まで{送|おく}っていこうか。 // ¿Te llevo hasta la estación? // いいの？　じゃあ、お{願|ねが}い。 // うん、{荷物|にもつ}はもう{送|おく}ったよ。 // うん、{昨日|きのう}{着|つ}いたよ。 // ¿De verdad? Pues sí, por favor. // {送|おく}る no es solo «enviar»: también acompañar a alguien.
{何|なに}もそこまで{怒|おこ}らなくてもいいのに。 // Tampoco hacía falta enfadarse tanto. // ごめん、つい{言|い}いすぎた。 // うん、もっと{怒|おこ}ってよ。 // {怒|おこ}ってくれて、ありがとう。 // Perdona, me he pasado hablando. // {何|なに}も〜なくてもいい reprocha un exceso.
このソフト、{使|つか}い{方|かた}さえ{覚|おぼ}えれば{便利|べんり}ですよ。 // Este programa, con solo aprender a usarlo, es muy práctico. // じゃあ、{慣|な}れるまで{頑張|がんば}ってみます。 // じゃあ、{覚|おぼ}えないほうが{便利|べんり}ですね。 // {使|つか}い{方|かた}はもう{忘|わす}れてください。 // Entonces me esforzaré hasta cogerle el truco. // 〜さえ〜ば: basta con eso.
{田中|たなか}さん、{結婚|けっこん}するんだって。 // Dicen que Tanaka se casa. // へえ、{初|はつ}{耳|みみ}だよ。 // だって、{忙|いそが}しいんだもん。 // うん、{結婚|けっこん}してくれる？ // ¿Ah, sí? Primera noticia. // 〜んだって cuenta lo que se ha oído; no es el だって de excusa.
すみません、この{席|せき}、{空|あ}いていますか。 // Perdone, ¿está libre este asiento? // ええ、どうぞ。 // はい、お{腹|なか}が{空|あ}いています。 // ええ、{窓|まど}を{開|あ}けてください。 // Sí, adelante. // {空|す}く: quedar libre. Con お{腹|はら} es tener hambre (y se lee すく).
{急|きゅう}に{頼|たの}んで{悪|わる}いね。 // Siento pedírtelo tan de repente. // いえ、お{互|たが}いさまですよ。 // そうですね、{悪|わる}い{人|ひと}ですね。 // はい、{急|きゅう}に{悪|わる}くなりました。 // No es nada, hoy por ti y mañana por mí. // {悪|わる}いね es aquí una disculpa entre conocidos.
{昨日|きのう}の{試合|しあい}、{見|み}るんじゃなかったよ。 // Ojalá no hubiera visto el partido de ayer. // そんなにひどかったの？ // {見|み}ればよかったのに。 // {見|み}なくて{正解|せいかい}だったね。 // ¿Tan malo fue? // 〜んじゃなかった: arrepentirse de algo que sí se hizo.
{明日|あした}の{集合|しゅうごう}、{八時|はちじ}でしたっけ。 // Mañana quedábamos a las ocho, ¿verdad? // ええ、{八時|はちじ}に{駅前|えきまえ}です。 // ええ、{八時間|はちじかん}かかりました。 // いいえ、{八人|はちにん}でした。 // Sí, a las ocho delante de la estación. // 〜っけ confirma algo que se recuerda a medias.
@5
{彼|かれ}の{態度|たいど}には、さすがに{愛想|あいそ}が{尽|つ}きたよ。 // Con su actitud, he acabado harto de él. // {怒|おこ}るのも{無理|むり}はないね。 // {愛想|あいそ}がいい{人|ひと}だからね。 // {尽|つ}きる{前|まえ}に{買|か}っておけばよかったね。 // Es normal que te enfades. // {愛想|あいそ}が{尽|つ}きる: perder toda la simpatía por alguien. {愛想|あいそ}がいい es lo contrario: ser amable.
お{忙|いそが}しいところ{恐|おそ}れ{入|い}りますが、ご{一読|いちどく}いただけますでしょうか。 // Siento molestarle con lo ocupado que está, pero ¿podría leerlo? // {承知|しょうち}しました。{目|め}を{通|とお}しておきます。 // いえ、{怖|こわ}がることはありませんよ。 // ええ、{一度|いちど}も{読|よ}んでいません。 // Entendido. Le echaré un vistazo. // {恐|おそ}れ{入|い}ります es una disculpa cortés; no tiene que ver con el miedo.
あの{件|けん}、うまいこと{丸|まる}め{込|こ}まれちゃったんじゃない？ // En aquel asunto, ¿no te habrán liado? // {言|い}われてみれば、そうかもしれない。 // いや、{丸|まる}より{四角|しかく}のほうがいい。 // うん、きれいな{丸|まる}になったよ。 // Ahora que lo dices, puede ser. // {丸|まる}め{込|こ}む: convencer a alguien con buenas palabras.
この{企画|きかく}、そろそろ{潮時|しおどき}かもしれないな。 // Quizá va siendo hora de dejar este proyecto. // {残念|ざんねん}ですが、{引|ひ}き{際|ぎわ}も{大事|だいじ}ですね。 // ええ、{海|うみ}へ{行|い}くなら{今|いま}ですね。 // ええ、いよいよ{始|はじ}めましょう。 // Es una pena, pero saber retirarse también es importante. // {潮|しお}{時|とき}: el momento oportuno; muy a menudo, de dejarlo.
{私|わたし}などが{口|くち}を{挟|はさ}むのもなんですが。 // No sé si alguien como yo debería opinar... // いえいえ、{率直|そっちょく}なご{意見|いけん}を{伺|うかが}いたいんです。 // そうですか。では、{何|なに}を{食|た}べますか。 // ええ、しっかり{挟|はさ}んでください。 // Al contrario, quiero oír su opinión sincera. // {口|くち}を{挟|はさ}む: meter baza. 〜のもなんですが suaviza lo que viene.
{今度|こんど}の{大会|たいかい}、{彼|かれ}の{優勝|ゆうしょう}は{堅|かた}いだろうね。 // En el próximo torneo su victoria es casi segura, ¿no? // うん、{頭|あたま}{一|ひと}つ{抜|ぬ}けているからね。 // うん、{柔|やわ}らかいほうが{好|す}きだよ。 // うん、{勝|か}つ{見込|みこ}みはないからね。 // Sí, está un paso por delante del resto. // 堅い: seguro, con pocas dudas.
{先方|せんぽう}の{返事|へんじ}、{梨|なし}のつぶてなんだよ。 // La otra parte no da señales de vida. // じゃあ、もう{一度|いちど}{催促|さいそく}してみようか。 // それはおいしそうだね。 // {早|はや}い{返事|へんじ}で{助|たす}かったね。 // Entonces, ¿probamos a insistir? // {梨|なし}のつぶて: ninguna respuesta. Juego de palabras entre {梨|なし} y {無|む}し.
お{気持|きも}ちだけ、ありがたく{頂戴|ちょうだい}いたします。 // Se lo agradezco, pero me quedo solo con la intención. // そうおっしゃらず、お{受|う}け{取|と}りください。 // お{気|き}に{召|め}して、{何|なに}よりです。 // では、もう{一|ひと}つお{持|も}ちしますね。 // No diga eso; acéptelo, por favor. // お{気持|きも}ちだけ{頂戴|ちょうだい}する rechaza un regalo con cortesía.
{新人|しんじん}の{教育|きょういく}、{彼女|かのじょ}に{一任|いちにん}してはどうでしょう。 // ¿Y si dejamos del todo en sus manos la formación de los nuevos? // {適任|てきにん}ですね。そうしましょう。 // {一人|ひとり}では{寂|さび}しいですね。 // ええ、もう{辞任|じにん}しました。 // Es la persona adecuada. Hagámoslo. // {一|いっ}{任|まか}: confiar algo por completo. No lo confundas con {一人|ひとり} ni {辞任|じにん}.
そう{水臭|みずくさ}いことを{言|い}うなよ。 // No me vengas con esos cumplidos, hombre. // ごめん。じゃあ、{遠慮|えんりょ}なく{頼|たよ}らせてもらうよ。 // {本当|ほんとう}だ、{窓|まど}を{開|あ}けよう。 // ありがとう、よく{洗|あら}っておくよ。 // Perdona. Entonces contaré contigo sin reparos. // {水臭|みずくさ}い: distante con quien hay confianza. No huele a nada.
@1
ただいま。 // Ya estoy en casa. // お{帰|かえ}りなさい。 // {行|い}ってきます。 // おやすみなさい。 // Bienvenido a casa. // ただいま y お{帰|かえ}りなさい van siempre en pareja.
お{国|くに}は どちらですか。 // ¿De qué país es usted? // スペインです。 // あちらです。 // {飛行機|ひこうき}です。 // De España. // どちら pregunta aquí por el país; no por una dirección.
この {電車|でんしゃ}は {上野|うえの}へ {行|い}きますか。 // ¿Este tren va a Ueno? // いいえ、{行|い}きません。あちらの {電車|でんしゃ}です。 // はい、{電車|でんしゃ}で {行|い}きました。 // はい、{上野|うえの}から {来|き}ました。 // No, no va. Es aquel otro tren. // La pregunta es adónde va el tren, no cómo vas tú.
{宿題|しゅくだい}は もう {終|お}わりましたか。 // ¿Has terminado ya los deberes? // いいえ、まだです。 // はい、まだです。 // いいえ、もうです。 // No, todavía no. // まだ va con いいえ: «todavía no».
{何|なに}か {飲|の}みますか。 // ¿Quieres beber algo? // ええ、お{茶|ちゃ}を お{願|ねが}いします。 // ええ、パンを {食|た}べます。 // いいえ、{何|なに}か {飲|の}みます。 // Sí, un té, por favor. // {何|なに}か es «algo»: es un ofrecimiento.
お{誕生日|たんじょうび} おめでとう ございます。 // ¡Feliz cumpleaños! // ありがとう ございます。 // どういたしまして。 // ごめんなさい。 // Muchas gracias. // どういたしまして contesta a un «gracias», no a una felicitación.
トイレは どこですか。 // ¿Dónde está el baño? // {階段|かいだん}の {隣|となり}です。 // {三|みっ}つです。 // とても きれいです。 // Al lado de la escalera. // どこ pide un lugar.
{今日|きょう}は {暑|あつ}いですね。 // Qué calor hace hoy, ¿verdad? // ええ、{本当|ほんとう}に {暑|あつ}いですね。 // いいえ、{冬|ふゆ}です。 // ええ、{寒|さむ}かったです。 // Sí, hace muchísimo calor. // ですね busca que el otro esté de acuerdo.
もう {少|すこ}し ゆっくり {話|はな}して ください。 // Hable un poco más despacio, por favor. // はい、わかりました。 // はい、ゆっくり {話|はな}しました。 // いいえ、{話|はなし}が {好|す}きです。 // Sí, de acuerdo. // 〜て ください es una petición: se acepta con わかりました.
{兄弟|きょうだい}は {何人|なんにん} いますか。 // ¿Cuántos hermanos tienes? // {妹|いもうと}が {一人|ひとり} います。 // {妹|いもうと}は {六歳|ろくさい}です。 // {妹|いもうと}が {一|ひと}つ あります。 // Tengo una hermana pequeña. // Personas: {一人|ひとり} y います. Con cosas: {一|ひと}つ y あります.
@2
この ケーキ、{食|た}べても いいですか。 // ¿Puedo comerme esta tarta? // すみません、それは {妹|いもうと}のなんです。 // はい、{食|た}べなければ なりません。 // いいえ、{食|た}べた ことが あります。 // Lo siento, es de mi hermana. // Se niega un permiso con una disculpa y el motivo.
{彼|かれ}は {来|く}るでしょうか。 // ¿Vendrá? // さあ、{来|こ}ないかもしれませんね。 // ええ、もう {来|き}なさい。 // はい、{来|き}た ほうが いいです。 // Pues no sé, puede que no. // さあ: «pues no sé».
どう したんですか。{元気|げんき}が ありませんね。 // ¿Qué te pasa? Te veo sin ánimos. // {昨日|きのう} あまり {寝|ね}られなかったんです。 // はい、{元気|げんき}に して ください。 // バスで {来|き}たんです。 // Es que anoche casi no pude dormir. // どう したんですか pide un motivo: se contesta con 〜んです.
すみません、ここで {写真|しゃしん}を {撮|と}らないで ください。 // Perdone, no haga fotos aquí. // あ、すみません。{気|き}が つきませんでした。 // はい、{撮|と}って ください。 // いいえ、{写真|しゃしん}は きれいです。 // Ah, perdón, no me había dado cuenta. // 〜ないで ください: pedir que no se haga.
{電気|でんき}を {消|け}して おきましょうか。 // ¿Apago la luz? // まだ {使|つか}うので、そのままに して ください。 // はい、もう ついて います。 // ええ、{電気|でんき}{屋|や}で {買|か}いました。 // Aún la necesito, déjela así. // そのままに する: dejar algo como está.
その {時計|とけい}、すてきですね。 // Qué bonito ese reloj. // {父|ちち}が {買|か}って くれたんです。 // {今|いま}、{二時|にじ}{半|はん}です。 // {父|ちち}に {買|か}って あげます。 // Me lo compró mi padre. // Es un elogio, no te preguntan la hora.
{何時|なんじ}の {新幹線|しんかんせん}に {乗|の}れば いいですか。 // ¿Qué Shinkansen debería coger? // {九時|くじ}のに {乗|の}れば {間|ま}に{合|あ}いますよ。 // {九時間|くじかん} {乗|の}りました。 // {新幹線|しんかんせん}の ほうが {速|はや}いです。 // Si coges el de las nueve, llegas a tiempo. // 〜ば いいですか pide consejo.
ちょっと {寒|さむ}くないですか。 // ¿No hace un poco de frío? // じゃあ、{暖房|だんぼう}を つけましょう。 // じゃあ、{窓|まど}を {開|あ}けましょう。 // はい、{寒|さむ}くないです。{冷房|れいぼう}を つけて ください。 // Entonces pongamos la calefacción. // {寒|さむ}くないですか no niega nada: insinúa que hace frío.
{昨日|きのう} {先生|せんせい}に {叱|しか}られちゃった。 // Ayer me regañó el profesor. // え、{何|なに}を したの？ // よかったね。おめでとう。 // {先生|せんせい}を {叱|しか}っちゃ だめだよ。 // ¿Y eso? ¿Qué hiciste? // 〜ちゃった = 〜て しまった. En la pasiva, quien regaña lleva に.
この {漢字|かんじ}の {読|よ}み{方|かた}を {教|おし}えて もらえますか。 // ¿Me enseñas cómo se lee este kanji? // ええと、{私|わたし}も わかりません。 // はい、{教|おし}えて もらいました。 // いいえ、{教|おし}えて くれません。 // Pues... yo tampoco lo sé. // 〜て もらえますか es una petición.
@3
すみません、ちょっと {通|とお}して いただけますか。 // Perdone, ¿me deja pasar? // あ、どうぞ。{失礼|しつれい}しました。 // ええ、いつも {通|かよ}って います。 // はい、{電話|でんわ}を {通|つう}じて {聞|き}きました。 // Ah, pase. Disculpe. // {通|とお}す: dejar pasar. {通|かよ}う es ir con regularidad.
この {店|みせ}、{昔|むかし}は {行列|ぎょうれつ}が できるほどだったのにね。 // Y pensar que antes esta tienda tenía hasta colas... // {今|いま}は すっかり {静|しず}かに なったね。 // じゃあ、{早|はや}く {並|なら}ばないと。 // うん、{前|まえ}より {混|こ}んで いるね。 // Ahora se ha quedado muy tranquila. // {昔|むかし}は〜のに: antes sí, ahora ya no.
あれ、{田中|たなか}さんは {帰|かえ}ったんですか。 // Anda, ¿Tanaka se ha ido? // かばんが あるから、まだ いるはずですよ。 // ええ、もうすぐ {帰|かえ}って きたんです。 // はい、{帰|かえ}っては いけません。 // Está su bolso, así que debe de seguir aquí. // はずだ: conclusión a partir de una pista.
{私|わたし}が {代|か}わりに {行|い}きましょうか。 // ¿Voy yo en tu lugar? // いいんですか。そうして もらえると {助|たす}かります。 // ええ、{代|か}わりに {行|い}って あげます。 // いいえ、お{代|か}わりは {結構|けっこう}です。 // ¿De verdad? Me harías un gran favor. // {代|か}わりに: en lugar de otro. お{代|か}わり es repetir comida.
テレビの {音|おと}、もう {少|すこ}し {小|ちい}さく して もらえない？ // ¿Puedes bajar un poco la tele? // ごめん、うるさかった？ // うん、{小|ちい}さい テレビだね。 // いいよ、もっと {大|おお}きく するね。 // Perdona, ¿estaba muy alta? // Es una petición, aunque tenga forma negativa.
{彼|かれ}の {話|はなし}、どこまで {本当|ほんとう}なんだろう。 // ¿Hasta qué punto será verdad lo que cuenta? // {半分|はんぶん}くらいは {冗談|じょうだん}だと {思|おも}うよ。 // {駅|えき}までだと {思|おも}うよ。 // うん、{本当|ほんとう}に {話|はな}したよ。 // Creo que la mitad es broma. // どこまで: aquí «hasta qué punto», no un lugar.
もっと {早|はや}く {言|い}って くれれば よかったのに。 // Ojalá me lo hubieras dicho antes. // ごめん、{言|い}いにくくて。 // うん、{早|はや}く {言|い}って よかったね。 // じゃあ、{早|はや}く {言|い}いなさい。 // Perdona, me costaba decirlo. // 〜ば よかったのに: un reproche suave.
この {仕事|しごと}、{今日中|きょうじゅう}に {終|お}わりそう？ // ¿Crees que terminarás hoy este trabajo? // {誰|だれ}かが {手伝|てつだ}って くれれば、{何|なん}とか。 // はい、{昨日|きのう} {終|お}わりそうでした。 // いいえ、{今日|きょう}は {始|はじ}まりません。 // Si alguien me ayuda, me las arreglo. // {何|なん}とか (なる): salir adelante a duras penas.
{駅前|えきまえ}に {新|あたら}しい {店|みせ}が できたらしいね。 // Dicen que han abierto una tienda nueva frente a la estación. // うん、{昨日|きのう} {前|まえ}を {通|とお}ったよ。 // うん、{上手|じょうず}に できたね。 // いいえ、{店|みせ}では できません。 // Sí, ayer pasé por delante. // できる: aquí, abrirse o construirse.
そろそろ {失礼|しつれい}しなければ なりません。 // Tengo que irme ya. // もう お{帰|かえ}りですか。また いらして ください。 // いいえ、{少|すこ}しも {失礼|しつれい}では ありません。 // そうですね。{謝|あやま}った ほうが いいですよ。 // ¿Ya se marcha? Vuelva cuando quiera. // {失礼|しつれい}する: marcharse, dicho con cortesía.
@4
このコピー{機|き}、また{調子|ちょうし}が{悪|わる}いみたいなんですが。 // Esta fotocopiadora parece que vuelve a fallar... // じゃあ、{修理|しゅうり}の{人|ひと}を{呼|よ}びましょう。 // ええ、とても{元気|げんき}ですよ。 // いいえ、まだコピーしていません。 // Pues llamemos al técnico. // {調子|ちょうし} vale también para las máquinas: «funcionar bien o mal».
この{書類|しょるい}、{急|いそ}ぎじゃないから、{手|て}が{空|あ}いたときでいいよ。 // Este documento no corre prisa: cuando tengas un rato. // {分|わ}かりました。{今週中|こんしゅうちゅう}にやっておきます。 // はい、{手|て}はもう{洗|あら}いました。 // すみません、すぐに{終|お}わらせます。 // De acuerdo. Lo dejaré hecho esta semana. // {手|て}が{空|す}く: quedarse libre de trabajo.
では、{今日|きょう}はこのへんで{失礼|しつれい}します。 // Bueno, por hoy me retiro. // もうこんな{時間|じかん}ですね。お{気|き}をつけて。 // いいえ、{失礼|しつれい}ではありませんよ。 // このへんに{来|く}るのは{初|はじ}めてですか。 // Sí que es tarde ya. Vaya con cuidado. // このへんで: «dejémoslo aquí». {失礼|しつれい}します: me marcho.
あれ、{森|もり}さん、まだいたの？ // Anda, Mori, ¿todavía aquí? // うん、もう{少|すこ}しで{終|お}わるところ。 // うん、もう{帰|かえ}ったよ。 // いや、{森|もり}さんは{来|き}てないよ。 // Sí, estoy a punto de acabar. // Se sorprende de que no se haya ido a casa.
{課長|かちょう}、{例|れい}の{件|けん}、{先方|せんぽう}から{返事|へんじ}が{来|き}ました。 // Jefe, han contestado sobre aquel asunto. // そうか。で、{何|なん}だって？ // そうか。まだ{来|こ}ないのか。 // じゃあ、{例|れい}を{挙|あ}げてくれないか。 // ¿Ah, sí? ¿Y qué dicen? // {例|れい}の{件|けん}: el asunto que ya sabemos. で、{何|なん}だって？ pide el contenido.
せっかく{作|つく}ったんだから、{冷|さ}めないうちに{食|た}べてよ。 // Con lo que me ha costado, cómetelo antes de que se enfríe. // ごめん、{今|いま}すぐ{行|い}く。 // うん、{冷|つめ}たいほうがいいよね。 // じゃあ、{冷|さ}めてから{作|つく}ろう。 // Perdona, voy ahora mismo. // 〜ないうちに: antes de que.
こんなに{安|やす}くて、いいんですか。 // ¿Seguro que puede ser tan barato? // ええ、{今日|きょう}だけの{特別|とくべつ}{価格|かかく}なんです。 // ええ、もっと{安|やす}く{買|か}いたいですね。 // いいえ、{高|たか}くて{買|か}えません。 // Sí, es un precio especial solo por hoy. // Un cliente sorprendido habla con el dependiente.
{部長|ぶちょう}に{何|なん}て{言|い}われた？ // ¿Qué te ha dicho el jefe? // もう{一度|いちど}やり{直|なお}せって。 // {部長|ぶちょう}なら、{会議室|かいぎしつ}だよ。 // {何|なに}も{言|い}わないつもりだよ。 // Que lo vuelva a hacer. // 〜って recoge las palabras del otro.
{恐|おそ}れ{入|い}りますが、こちらにお{名前|なまえ}をご{記入|きにゅう}いただけますか。 // Disculpe, ¿podría escribir aquí su nombre? // はい。ペンをお{借|か}りできますか。 // はい、お{名前|なまえ}は{伺|うかが}いました。 // いいえ、よくご{存|ぞん}じですね。 // Sí. ¿Me deja un bolígrafo? // ご〜いただけますか: petición muy cortés.
あの{映画|えいが}、{見|み}て{損|そん}はないよ。 // Esa película no te vas a arrepentir de verla. // へえ、じゃあ{今度|こんど}{見|み}てみる。 // そんなにつまらなかったんだ。 // チケット、なくしちゃったの？ // Anda, pues la veré. // 〜て{損|そん}はない: merece la pena.
{君|きみ}の{企画|きかく}、{悪|わる}くはないんだけど、もう{一|ひと}つだなあ。 // Tu proyecto no está mal, pero le falta algo. // どこを{直|なお}せばいいでしょうか。 // はい、もう{一|ひと}つ{作|つく}ってあります。 // ありがとうございます。{安心|あんしん}しました。 // ¿Qué debería corregir? // もう{一|ひと}つだ: no acaba de convencer.
{傘|かさ}、{持|も}ってないの？よかったら、{一緒|いっしょ}に{入|はい}っていく？ // ¿No llevas paraguas? Si quieres, ven bajo el mío. // {助|たす}かる。じゃあ、{駅|えき}までお{願|ねが}い。 // うん、もう{家|いえ}に{入|はい}っていったよ。 // いや、お{風呂|ふろ}はもう{入|はい}ったよ。 // Me salvas. Pues hasta la estación. // {傘|かさ}に{入|はい}る: meterse bajo el paraguas de otro.
{来週|らいしゅう}の{引|ひ}っ{越|こ}し、{手伝|てつだ}いに{行|い}けそうにないんだ。 // No creo que pueda ir a ayudarte con la mudanza. // いいよ、{気|き}にしないで。 // {本当|ほんとう}？{助|たす}かるよ。 // じゃあ、{九時|くじ}に{来|き}てね。 // Tranquilo, no te preocupes. // 〜そうにない: no parece que pueda.
お{会計|かいけい}はご{一緒|いっしょ}でよろしいですか。 // ¿Les cobro todo junto? // {別々|べつべつ}にお{願|ねが}いします。 // はい、{一緒|いっしょ}に{行|い}きましょう。 // いいえ、{計算|けいさん}は{苦手|にがて}です。 // Por separado, por favor. // Pregunta del restaurante al pagar.
さっきから、ため{息|いき}ばかりついてるね。 // Llevas un rato que no haces más que suspirar. // ちょっと{仕事|しごと}で{失敗|しっぱい}しちゃって。 // うん、もう{駅|えき}に{着|つ}いたよ。 // いや、たばこは{吸|す}わないよ。 // Es que he metido la pata en el trabajo. // ため{息|いき}をつく: suspirar. Pregunta sin preguntar qué pasa.
この{仕事|しごと}、{新人|しんじん}に{任|まか}せて{大丈夫|だいじょうぶ}かな。 // ¿Será buena idea dejarle esto al nuevo? // {私|わたし}がそばで{見|み}ていますから。 // {新人|しんじん}はまだ{来|き}ていませんか。 // {任|まか}せてくれて、ありがとう。 // Yo estaré al lado, vigilando. // Responde a la preocupación ofreciéndose a supervisar.
もっと{早|はや}く{言|い}ってくれればよかったのに。 // ¡Haberlo dicho antes! // ごめん、{言|い}いにくくて。 // うん、{早|はや}く{言|い}ってよかったね。 // じゃあ、もっと{早口|はやくち}で{言|い}うね。 // Perdona, me costaba decirlo. // 〜ばよかったのに: reproche por algo que no se hizo.
ご{注文|ちゅうもん}は{以上|いじょう}でよろしいでしょうか。 // ¿Eso es todo? // あ、コーヒーも{追加|ついか}してください。 // はい、{三|みっ}つ{以上|いじょう}ください。 // いいえ、{注文|ちゅうもん}はよろしくないです。 // Ah, añada también un café. // {以上|いじょう}で: con eso termina el pedido.
{雨|あめ}、やみそうにないね。 // No parece que vaya a parar de llover. // しかたない、タクシーで{帰|かえ}ろう。 // よかった。{傘|かさ}はいらないね。 // うん、もうすぐやみそうだね。 // Qué se le va a hacer, volvamos en taxi. // 〜そうにない: no hay señales de que ocurra.
{彼|かれ}、{口|くち}は{悪|わる}いけど、{根|ね}は{優|やさ}しいんだよ。 // Habla mal, pero en el fondo es buena persona. // そうなんだ。{誤解|ごかい}してたよ。 // {早|はや}く{歯医者|はいしゃ}に{行|い}ったほうがいいね。 // うん、{話|はな}し{方|かた}が{優|やさ}しいからね。 // ¿Ah, sí? Lo había juzgado mal. // {口|くち}が{悪|わる}い: deslenguado. {根|ね}は: en el fondo.
@3
この {荷物|にもつ}、どこに {置|お}けば いいですか。 // ¿Dónde dejo este paquete? // その {棚|たな}の {上|うえ}に お{願|ねが}いします。 // はい、とても {重|おも}いです。 // {昨日|きのう} {届|とど}きました。 // Encima de esa estantería, por favor. // 〜ば いいですか pide una indicación: contesta con el sitio.
エアコン、つけっぱなしだったよ。 // Te habías dejado el aire puesto. // あ、ごめん。{消|け}すのを {忘|わす}れてた。 // うん、{今日|きょう}は {涼|すず}しいね。 // じゃあ、つけて おくね。 // Ay, perdona. Se me olvidó apagarlo. // 〜っぱなし es un reproche suave: toca disculparse.
{田中|たなか}さん、{入院|にゅういん}したんだって。 // Dicen que Tanaka está en el hospital. // えっ、どこか {悪|わる}いの？ // それは おめでとう。 // うん、{入院|にゅういん}して ください。 // ¡Anda! ¿Qué le pasa? // 〜んだって: «dicen que». Es una noticia, no una petición.
{傘|かさ}、{持|も}って いった ほうが いいんじゃない？ // ¿No sería mejor que te llevaras el paraguas? // そうだね。{降|ふ}りそうだしね。 // うん、{傘|かさ}は {持|も}って いないよ。 // いや、それは {私|わたし}の じゃない。 // Es verdad, parece que va a llover. // 〜んじゃない？ aconseja; no pregunta si tienes paraguas.
{今度|こんど}の {日曜|にちよう}、{空|あ}いてる？ // ¿Tienes libre este domingo? // {午前中|ごぜんちゅう}なら {大丈夫|だいじょうぶ}だよ。 // うん、お{店|みせ}は {開|ひら}いてるよ。 // いや、まだ おなかは すいて ないよ。 // Por la mañana, sí. // {空|す}く aquí es «estar libre». Suena igual que «estar abierto».
すみません、この {席|せき}、よろしいですか。 // Disculpe, ¿puedo sentarme aquí? // ええ、どうぞ。 // はい、とても いい {席|せき}でした。 // いいえ、よく ありません。 // Sí, adelante. // よろしいですか pide permiso para sentarse.
{会議|かいぎ}、{十分|じゅっぷん}ほど {遅|おく}れるそうです。 // Dicen que la reunión empezará unos diez minutos tarde. // じゃあ、その {間|あいだ}に コピーして きます。 // {遅|おく}れて しまって、すみませんでした。 // ええ、{十分|じゅうぶん} {間|ま}に {合|あ}いました。 // Pues mientras tanto voy a hacer unas copias. // El retraso no es tuyo: no hay que disculparse, sino aprovechar el rato.
こんなに たくさん、いただいて しまって いいんですか。 // ¿De verdad puedo quedarme con tanto? // どうぞ、どうぞ。うちでは {食|た}べきれないので。 // はい、たくさん いただきました。 // いいえ、もう けっこうです。 // Claro que sí. En casa no podemos acabarlo. // Quien lo dice recibe un regalo; tú eres quien lo da.
この {漢字|かんじ}、{何|なん}て {読|よ}むんだっけ。 // ¿Cómo se leía este kanji? // ああ、それは「いなか」だよ。 // うん、{昨日|きのう} {読|よ}んだよ。 // いや、{漢字|かんじ}は {書|か}かないよ。 // Ah, ese es «inaka». // 〜っけ: intentas recordar algo que sabías.
お{客|きゃく}{様|さま}、{店内|てんない}での お{食事|しょくじ}は ご{遠慮|えんりょ}いただいて おります。 // Señor cliente, no está permitido comer dentro de la tienda. // あ、すみません。{外|そと}で {食|た}べます。 // じゃあ、{遠慮|えんりょ}なく いただきます。 // いえ、もう おなかが いっぱいです。 // Ah, perdón. Comeré fuera. // ご{遠慮|えんりょ}いただく es una prohibición amable, no una invitación.
{彼|かれ}、{怒|おこ}ってる わけじゃ ないと {思|おも}うよ。 // No creo que esté enfadado. // そうかな。ずっと {黙|だま}ってるけど。 // うん、{怒|おこ}らないで ほしいね。 // だから、{怒|おこ}ってるんだね。 // ¿Tú crees? No ha dicho nada en todo el rato. // 〜わけじゃ ない: «no es que…».
この {仕事|しごと}、{一人|ひとり}で やらせて もらえませんか。 // ¿Me dejaría hacer este trabajo solo? // いいですよ。{困|こま}ったら {言|い}って くださいね。 // はい、{私|わたし}が {一人|ひとり}で やります。 // だれも {手伝|てつだ}って くれなかったんですね。 // De acuerdo. Si tiene algún problema, dígamelo. // やらせて もらえませんか: pide que le dejen hacerlo.
{駅|えき}まで {迎|むか}えに {行|い}こうか。 // ¿Voy a buscarte a la estación? // ううん、{近|ちか}いから {歩|ある}いて {行|い}くよ。 // うん、{駅|えき}で {待|ま}ってて。 // じゃあ、{駅|えき}まで {送|おく}るね。 // No, está cerca. Voy andando. // 〜(よ)うか ofrece ayuda. Quien espera en la estación eres tú, no la otra persona.
ずいぶん {日本語|にほんご}が {上手|じょうず}に なりましたね。 // Ha mejorado mucho su japonés. // いえ、まだまだです。 // はい、{上手|じょうず}に して ください。 // ええ、{日本語|にほんご}は {難|むずか}しいですか。 // Qué va, todavía me queda mucho. // Ante un elogio, lo habitual es quitarle importancia.
{明日|あした}の {飲|の}み{会|かい}、{行|い}かない ことに したよ。 // He decidido no ir a la cena de mañana. // そう、{残念|ざんねん}だな。また {今度|こんど}ね。 // うん、{一緒|いっしょ}に {行|い}こう。 // どうして {行|い}かなかったの？ // Vaya, qué pena. Otra vez será. // Lo ha decidido, pero la cena es mañana: {行|い}かなかった no encaja.
エレベーター、{点検中|てんけんちゅう}で {使|つか}えないんだって。 // Dicen que el ascensor no funciona, que lo están revisando. // えー、{五階|ごかい}まで {階段|かいだん}か。 // じゃあ、エレベーターで {行|い}こう。 // よかった、すぐ {来|き}たね。 // Uf, cinco pisos por la escalera. // {点検中|てんけんちゅう}: en revisión.
すみません、{今|いま} ちょっと {手|て}が {離|はな}せなくて。 // Perdona, ahora mismo no puedo dejar lo que estoy haciendo. // じゃあ、また {後|あと}で {来|き}ます。 // {手|て}を けがしたんですか。 // はい、{離|はな}して ください。 // Entonces vuelvo más tarde. // {手|て}が {離|はな}せない: estar ocupado y no poder parar.
あの {映画|えいが}、{見|み}なきゃ よかった。 // Ojalá no hubiera visto esa película. // そんなに つまらなかったの？ // じゃあ、{見|み}に {行|い}こうよ。 // うん、{見|み}ないと だめだね。 // ¿Tan mala era? // 〜なきゃ よかった = 〜なければ よかった: te arrepientes de haberla visto.
この レポート、もう {少|すこ}し {短|みじか}く できませんか。 // ¿No podría acortar un poco este informe? // では、{後半|こうはん}を {書|か}き{直|なお}して みます。 // ええ、{短|みじか}くて よかったです。 // いいえ、もう {少|すこ}し {長|なが}く なります。 // Entonces probaré a reescribir la segunda parte. // 〜できませんか es una petición, no una pregunta.
{部長|ぶちょう}、お{先|さき}に {帰|かえ}られましたか。 // ¿El director ya se ha marchado? // いえ、まだ {会議室|かいぎしつ}に いらっしゃいますよ。 // はい、お{先|さき}に {失礼|しつれい}します。 // ええ、{早|はや}く {帰|かえ}って ください。 // No, todavía está en la sala de reuniones. // {帰|かえ}られる aquí es respeto, no pasiva.
@5
{例|れい}の{件|けん}、{先方|せんぽう}から{色|いろ}よい{返事|へんじ}はもらえましたか。 // Sobre aquel asunto, ¿han dado una respuesta favorable? // いえ、まだ{渋|しぶ}っているようです。 // ええ、とても{派手|はで}な{色|いろ}でした。 // はい、もう{返事|へんじ}を{書|か}きました。 // No, parece que siguen poniendo pegas. // {色|いろ}よい{返事|へんじ}: respuesta favorable. No tiene que ver con colores.
{彼|かれ}、{最近|さいきん}、{仕事|しごと}が{手|て}につかないみたいだね。 // Últimamente parece que no se concentra en el trabajo. // お{子|こ}さんが{入院|にゅういん}されたそうですよ。 // ええ、とても{手|て}{先|さき}が{器用|きよう}ですから。 // では、{手袋|てぶくろ}を{貸|か}しましょうか。 // He oído que tiene a un hijo ingresado. // {手|て}につかない: no poder concentrarse por una preocupación.
この{際|さい}だから、はっきり{言|い}わせてもらうよ。 // Ya que estamos, voy a hablarte claro. // どうぞ。{遠慮|えんりょ}なくおっしゃってください。 // はい、{発音|はつおん}ははっきりしていますね。 // では、またの{機会|きかい}にします。 // Adelante, dígame sin reparos. // この{際|さい}: aprovechando la ocasión. Pide permiso para ser franco.
{新|しん}{製品|せいひん}の{売|う}れ{行|ゆ}き、どうも{頭|あたま}{打|う}ちのようですね。 // Las ventas del producto nuevo parecen haberse estancado. // そろそろ{次|つぎ}の{手|て}を{考|かんが}えないといけませんね。 // それはお{大事|だいじ}になさってください。 // ええ、{飛|と}ぶように{売|う}れています。 // Habrá que ir pensando en el siguiente paso. // {頭|あたま}{打|う}ち: llegar al tope. Ni es un golpe ni es buena noticia.
{部長|ぶちょう}に{掛|か}け{合|あ}ってみたけど、{取|と}りつく{島|しま}もなかったよ。 // Intenté negociarlo con el director, pero no hubo manera. // そうか。{別|べつ}の{手|て}を{探|さが}そう。 // よかった、{話|はなし}が{早|はや}いね。 // {島|しま}まで{行|い}ったの？　{大変|たいへん}だったね。 // Ya. Busquemos otra vía. // {取|と}りつく{島|しま}もない: trato tan frío que no deja ni empezar.
わざわざお{運|はこ}びいただいて、{申|もう}し{訳|わけ}ございません。 // Perdone que le haya hecho venir hasta aquí. // いえ、{近|ちか}くまで{来|く}る{用|よう}がありましたので。 // ええ、とても{重|おも}い{荷物|にもつ}でした。 // では、{私|わたし}が{運|はこ}びましょうか。 // No se preocupe, tenía que venir por esta zona. // お{運|はこ}びいただく es honorífico de «venir», no de «transportar».
あの{二人|ふたり}、{犬猿|けんえん}の{仲|なか}だって{聞|き}いたけど。 // Dicen que esos dos se llevan como el perro y el gato. // ええ、{同|おな}じ{席|せき}には{着|つ}かせないほうがいいですよ。 // ええ、{二人|ふたり}とも{動物|どうぶつ}が{好|す}きですね。 // それなら、{二人|ふたり}に{司会|しかい}を{頼|たの}みましょう。 // Sí, mejor no los sientes a la misma mesa. // {犬猿|けんえん}の{仲|なか}: como perro y mono; se detestan.
この{提案|ていあん}、もう{一|ひと}ひねりほしいところだね。 // A esta propuesta le falta una vuelta más. // {分|わ}かりました。もう{少|すこ}し{練|ね}り{直|なお}してみます。 // ありがとうございます。では、これで{提出|ていしゅつ}します。 // はい、ねじはしっかり{締|し}めました。 // De acuerdo, le daré otra vuelta. // もう{一|ひと}ひねり: un toque más de ingenio. Es una crítica suave.
{先生|せんせい}、そのようなご{謙遜|けんそん}を。 // Profesor, no sea usted tan modesto. // いや、{本当|ほんとう}にまだ{道|みち}{半|なか}ばですよ。 // ええ、{私|わたし}は{何|なん}でも{知|し}っていますから。 // それは{失礼|しつれい}なことを{申|もう}しました。 // No, de verdad, aún me queda medio camino. // {謙遜|けんそん}: modestia. Quien habla está elogiando.
お{言葉|ことば}ですが、その{数字|すうじ}には{根拠|こんきょ}がないのでは。 // Con el debido respeto, ¿esa cifra no carece de fundamento? // では、{出典|しゅってん}をお{見|み}せしましょう。 // お{褒|ほ}めにあずかり、{光栄|こうえい}です。 // はい、おっしゃるとおりの{金額|きんがく}をお{支払|しはら}いします。 // Entonces le enseñaré la fuente. // お{言葉|ことば}ですが introduce una objeción, nunca un elogio.
{今回|こんかい}ばかりは、{彼|かれ}も{年貢|ねんぐ}の{納|おさ}め{時|とき}だな。 // Esta vez sí que le ha llegado la hora. // ええ、これだけ{証拠|しょうこ}がそろってはね。 // ええ、{税金|ぜいきん}は{早|はや}めに{払|はら}うべきです。 // いや、まだ{若|わか}いですから、これからですよ。 // Sí, con tantas pruebas reunidas... // {年貢|ねんぐ}の{納|おさ}め{時|とき}: la hora de rendirse. No habla de impuestos.
{締|し}め{切|き}り、{何|なん}とか{一日|いちにち}だけでも{延|の}ばしていただけないでしょうか。 // ¿No podrían ampliar el plazo aunque fuera un día? // では、{明日|あした}の{正午|しょうご}までなら。 // {一日|いちにち}も{早|はや}いお{返事|へんじ}をお{待|ま}ちしています。 // ええ、{一日|いちにち}で{十分|じゅうぶん}に{伸|の}びました。 // De acuerdo, hasta mañana a mediodía. // Pide una prórroga: se concede o se niega.
{彼女|かのじょ}の{演奏|えんそう}、{鳥|とり}{肌|はだ}が{立|た}ったよ。 // Su interpretación me puso la piel de gallina. // うん、{圧巻|あっかん}だったね。 // え、{寒|さむ}かった？　{窓|まど}を{閉|し}めようか。 // そんなに{下手|へた}だったの？ // Sí, estuvo soberbia. // Aquí {鳥|とり}{肌|はだ}が{立|た}つ es de emoción; lo aclara {演奏|えんそう}.
またそんな、{心|こころ}にもないことを。 // Ya estás diciendo cosas que no sientes. // いやいや、{本心|ほんしん}ですよ。 // ええ、{心配|しんぱい}には{及|およ}びません。 // すみません、{覚|おぼ}えていなくて。 // Que no, lo digo de corazón. // {心|こころ}にもない: que no se piensa de verdad. Responde a un halago.
この{件|けん}は、くれぐれもご{内密|ないみつ}に{願|ねが}います。 // Le ruego la máxima discreción en este asunto. // {承知|しょうち}しました。{口外|こうがい}はいたしません。 // では、{皆|みな}にも{伝|つた}えておきます。 // はい、{国内|こくない}でしたら{送料|そうりょう}は{無料|むりょう}です。 // Entendido. No diré nada a nadie. // {内密|ないみつ}に: en secreto. {口外|こうがい}する: contarlo fuera.
{彼|かれ}の{話|はなし}は、{話|はなし}{半分|はんぶん}に{聞|き}いておいたほうがいいよ。 // De lo que cuenta, créete la mitad. // やっぱり。どうりで{大|おお}げさだと{思|おも}った。 // じゃあ、{残|のこ}りの{半分|はんぶん}は{明日|あした}{聞|き}くよ。 // うん、とても{短|みじか}い{話|はなし}だったね。 // Lo sabía. Ya me parecía exagerado. // {話|はなし}{半分|はんぶん}に{聞|き}く: no creerse todo.
それを{言|い}っちゃ、{身|み}もふたもないよ。 // Si lo dices así, no hay más que hablar. // ごめん、ちょっと{率直|そっちょく}すぎたね。 // ふたなら、{台所|だいどころ}にあるよ。 // うん、{中身|なかみ}がぎっしりだね。 // Perdona, he sido demasiado directo. // {身|み}もふたもない: tan crudo que mata la conversación.
{御社|おんしゃ}の{事情|じじょう}も、お{察|さっ}しいたします。 // Me hago cargo de la situación de su empresa. // ご{理解|りかい}いただけて、{助|たす}かります。 // いいえ、{警察|けいさつ}には{連絡|れんらく}していません。 // では、さっそく{調|しら}べてまいります。 // Le agradezco la comprensión. // {察|さっ}する: hacerse cargo. No confundir con {警察|けいさつ}.
あいつ、また{仕事|しごと}を{途中|とちゅう}で{投|な}げ{出|だ}したのか。 // ¿Ese ha vuelto a dejar el trabajo a medias? // ええ、しわ{寄|よ}せは{全部|ぜんぶ}こちらに{来|き}ています。 // ええ、{投|な}げるのは{昔|むかし}から{得意|とくい}です。 // いえ、{途中|とちゅう}で{拾|ひろ}っておきました。 // Sí, y las consecuencias nos caen todas a nosotros. // しわ{寄|よ}せ: cargar con lo que otro no hizo.
{今年|ことし}の{新人|しんじん}は、{粒|つぶ}ぞろいだと{評判|ひょうばん}ですよ。 // Dicen que los nuevos de este año son todos buenos. // それは{先|さき}が{楽|たの}しみですね。 // もう{少|すこ}し{小|ちい}さく{切|き}りましょうか。 // では、{厳|きび}しく{指導|しどう}し{直|なお}しましょう。 // Eso promete. // {粒|つぶ}ぞろい: todos excelentes, sin excepción.
@1
すみません、これは {何|なん}と {読|よ}みますか。 // Perdone, ¿cómo se lee esto? // 「あさくさ」です。 // {本|ほん}を {読|よ}みます。 // はい、{読|よ}みました。 // «Asakusa». // {何|なん}と {読|よ}みますか pregunta la lectura.
{昨日|きのう}の テストは どうでしたか。 // ¿Qué tal el examen de ayer? // {少|すこ}し {難|むずか}しかったです。 // {九時|くじ}に {始|はじ}まります。 // {教室|きょうしつ}で します。 // Un poco difícil. // どうでしたか pide tu opinión, en pasado.
{行|い}ってらっしゃい。 // Que vaya bien. // {行|い}ってきます。 // ただいま。 // いらっしゃいませ。 // Hasta luego. // Es lo que dice quien sale de casa. ただいま, quien vuelve.
もう {晩|ばん}ご{飯|はん}を {食|た}べましたか。 // ¿Ya has cenado? // いいえ、これから {食|た}べます。 // はい、これから {食|た}べます。 // いいえ、もう {食|た}べました。 // No, voy a cenar ahora. // もう 〜ましたか: ¿ya…? Las otras se contradicen.
この {傘|かさ}は {誰|だれ}のですか。 // ¿De quién es este paraguas? // {母|はは}のです。 // {赤|あか}いです。 // {二本|にほん}です。 // Es de mi madre. // {誰|だれ}の: de quién. {母|はは}の = el de mi madre.
{学校|がっこう}まで どうやって {行|い}きますか。 // ¿Cómo vas a la escuela? // {自転車|じてんしゃ}で {行|い}きます。 // {八時|はちじ}に {行|い}きます。 // {友|とも}だちと {行|い}きました。 // Voy en bicicleta. // どうやって pregunta el medio: で.
どんな {音楽|おんがく}が {好|す}きですか。 // ¿Qué tipo de música te gusta? // {静|しず}かな {音楽|おんがく}が {好|す}きです。 // はい、とても {好|す}きです。 // {部屋|へや}で {聞|き}きます。 // Me gusta la música tranquila. // どんな pide una descripción, no un sí o un no.
ちょっと {手伝|てつだ}って くださいませんか。 // ¿Me ayudas un momento? // ええ、いいですよ。 // ええ、{手伝|てつだ}いました。 // いいえ、ありがとう。 // Sí, claro. // Se acepta un favor con いいですよ.
{夏休|なつやす}みは いつからですか。 // ¿Desde cuándo son las vacaciones de verano? // {七月|しちがつ} {二十日|はつか}からです。 // {海|うみ}へ {行|い}きたいです。 // {四十日|よんじゅうにち}ぐらいです。 // Desde el 20 de julio. // いつから: desde cuándo. «{四十日|よんじゅうにち}ぐらい» sería la duración.
{写真|しゃしん}を {撮|と}りますよ。 // ¡Que hago la foto! // はい、お{願|ねが}いします。 // はい、{撮|と}りました。 // いいえ、{写真|しゃしん}です。 // Vale, gracias. // Te avisan de que van a hacerla.
@2
お{待|ま}たせしました。 // Perdone la espera. // いえ、{私|わたし}も {今|いま} {来|き}た ところです。 // いえ、もう {少|すこ}し {待|ま}って ください。 // はい、{待|ま}たせて ください。 // No pasa nada, yo también acabo de llegar. // Respuesta amable a quien se disculpa por hacerte esperar.
{田中|たなか}さんなら、もう {帰|かえ}りましたよ。 // Tanaka ya se ha ido a casa. // そうですか。じゃあ、{明日|あした} また {来|き}ます。 // そうですか。じゃあ、ここで {待|ま}ちます。 // おかえりなさい、{田中|たなか}さん。 // Ah. Entonces vuelvo mañana. // Si ya se ha ido, no tiene sentido esperar.
{今日|きょう}は {私|わたし}が {払|はら}いますよ。 // Hoy pago yo. // えっ、いいんですか。ごちそうさまです。 // えっ、いくら もらえますか。 // じゃあ、お{釣|つ}りを ください。 // ¿De verdad? Muchas gracias. // ごちそうさま también da las gracias a quien invita.
この {机|つくえ}、{動|うご}かしても いいですか。 // ¿Puedo mover esta mesa? // ええ、かまいませんよ。 // ええ、{動|うご}きませんね。 // いいえ、{机|つくえ}じゃ ありません。 // Sí, no hay problema. // かまいません da permiso.
{明日|あした}、{雨|あめ}が {降|ふ}ったら どう しますか。 // ¿Qué hacemos si mañana llueve? // {来週|らいしゅう}に しましょう。 // {雨|あめ}が {降|ふ}って います。 // {傘|かさ}を {忘|わす}れたんです。 // Dejémoslo para la semana que viene. // 〜たら どう しますか pregunta el plan.
レポートは いつまでに {出|だ}せば いいですか。 // ¿Para cuándo hay que entregar el informe? // {金曜日|きんようび}までに お{願|ねが}いします。 // {金曜日|きんようび}まで {続|つづ}きます。 // {先生|せんせい}に {出|だ}して ください。 // Para el viernes, por favor. // までに marca el plazo; まで, hasta cuándo dura algo.
ピアノが お{上手|じょうず}ですね。どのくらい {習|なら}って いるんですか。 // Qué bien toca el piano. ¿Cuánto lleva aprendiendo? // もう {五年|ごねん}に なります。 // {週|しゅう}に {二回|にかい} {教|おし}えて います。 // {五年|ごねん}{前|まえ}に やめました。 // Ya hace cinco años. // 〜に なります: el tiempo que ya ha pasado.
この {荷物|にもつ}、どこに {置|お}きましょうか。 // ¿Dónde pongo este paquete? // そこに {置|お}いて おいて ください。 // それは {置|お}いて ありました。 // どこにも {置|お}きませんでした。 // Déjelo ahí, por favor. // 〜ましょうか pide instrucciones; 〜て おいて ください: déjelo así.
{昨日|きのう}の {試合|しあい}、どちらが {勝|か}ったの？ // ¿Quién ganó el partido de ayer? // {見|み}て いないから、わからないんだ。 // とても {広|ひろ}い {所|ところ}だったよ。 // {勝|か}った ほうが いいよ。 // No lo vi, así que no lo sé. // 〜から, わからない: también vale contestar que no lo sabes.
あれ、かぎが ない。 // Anda, no tengo la llave. // かばんの {中|なか}は {見|み}て みた？ // かぎを {閉|し}めて くれた？ // じゃあ、かぎを {開|あ}けるね。 // ¿Has mirado en el bolso? // 〜て みる: probar a hacer algo.
@1
すみません、もう {一度|いちど} {言|い}って ください。 // Perdone, ¿puede repetirlo? // はい、いいですよ。 // はい、{言|い}いました。 // いいえ、{一度|いちど}です。 // Sí, claro. // Te pide un favor: aceptas con いいですよ.
いつ {日本|にほん}へ {来|き}ましたか。 // ¿Cuándo viniste a Japón? // {去年|きょねん}の {四月|しがつ}です。 // {飛行機|ひこうき}で {来|き}ました。 // {友|とも}だちと {来|き}ました。 // En abril del año pasado. // いつ pregunta cuándo; las otras dicen cómo y con quién.
この {席|せき}、{空|あ}いて いますか。 // ¿Está libre este asiento? // はい、どうぞ。 // はい、{開|あ}けます。 // いいえ、{座|すわ}ります。 // Sí, adelante. // 空く: quedar libre. 開ける, que suena parecido, es «abrir».
{猫|ねこ}と {犬|いぬ}と、どちらが {好|す}きですか。 // ¿Qué te gustan más, los gatos o los perros? // {犬|いぬ}の ほうが {好|す}きです。 // はい、{好|す}きです。 // どちらに いますか。 // Me gustan más los perros. // どちら pide elegir: 〜の ほうが.
おかえりなさい。 // ¡Bienvenido a casa! // ただいま。 // {行|い}ってきます。 // ごめんください。 // ¡Ya estoy en casa! // Van juntas: ただいま y おかえりなさい.
{学校|がっこう}まで {何分|なんぷん} かかりますか。 // ¿Cuántos minutos se tarda hasta la escuela? // {十分|じゅっぷん}ぐらいです。 // {十時|じゅうじ}です。 // {十人|じゅうにん}です。 // Unos diez minutos. // 何分 pide minutos; no la hora ni personas.
すみません、{塩|しお}を {取|と}って ください。 // Perdona, ¿me pasas la sal? // はい、どうぞ。 // はい、{取|と}って ください。 // いいえ、{辛|から}いです。 // Sí, toma. // Al dar algo se dice どうぞ.
{明日|あした}も {来|き}ますか。 // ¿Vienes también mañana? // いいえ、{明日|あした}は {休|やす}みます。 // はい、{昨日|きのう} {来|き}ました。 // いいえ、{毎日|まいにち} {来|き}ました。 // No, mañana descanso. // Pregunta por mañana; las otras hablan del pasado.
@2
すみません、この {辺|へん}に {銀行|ぎんこう}は ありませんか。 // Perdone, ¿no hay un banco por aquí? // あそこの {角|かど}に ありますよ。 // {銀行員|ぎんこういん}では ありません。 // はい、お{金|かね}が ありません。 // Sí, en aquella esquina. // 〜は ありませんか pregunta con educación si lo hay.
{来週|らいしゅう}の パーティー、{来|こ}られそう？ // ¿Crees que podrás venir a la fiesta de la semana que viene? // うん、たぶん {行|い}けると {思|おも}う。 // うん、とても {楽|たの}しかった。 // {来週|らいしゅう}は {月曜日|げつようび}だよ。 // Sí, creo que podré ir. // 来られそう: ¿parece que podrás venir? La fiesta aún no ha sido.
コピー{機|き}が {動|うご}かないんですが。 // La fotocopiadora no funciona… // じゃあ、{見|み}て みましょう。 // では、{動|うご}かないで ください。 // はい、コピーしました。 // Bueno, voy a echarle un vistazo. // 〜んですが pide ayuda sin decirlo.
{田中|たなか}さんに {会|あ}ったら、よろしく {言|い}って ください。 // Si ves a Tanaka, dale recuerdos. // はい、{伝|つた}えて おきます。 // いいえ、{会|あ}いませんでした。 // {田中|たなか}さんは {親切|しんせつ}でしたよ。 // Sí, se lo diré. // よろしく 言う: dar recuerdos.
どうして {昨日|きのう} {来|こ}なかったの？ // ¿Por qué no viniste ayer? // {急|きゅう}に {熱|ねつ}が {出|で}たんだ。 // バスで {行|い}くんだ。 // {明日|あした} {来|く}る つもりだ。 // Me dio fiebre de repente. // どうして pide la razón; 〜んだ la da.
そろそろ {帰|かえ}りましょうか。 // ¿Nos vamos ya? // そうですね。もう {遅|おそ}いですから。 // いいえ、もう {帰|かえ}りました。 // はい、お{帰|かえ}りなさい。 // Sí, que ya es tarde. // そろそろ: ya va siendo hora.
この {薬|くすり}は いつ {飲|の}めば いいですか。 // ¿Cuándo tengo que tomar esta medicina? // {食事|しょくじ}の {後|あと}に {飲|の}んで ください。 // {水|みず}で {飲|の}んで ください。 // とても {苦|にが}い {薬|くすり}ですよ。 // Tómela después de comer. // いつ pregunta cuándo, no cómo.
ご{家族|かぞく}は お{元気|げんき}ですか。 // ¿Qué tal tu familia? // ええ、おかげさまで。 // ええ、お{大事|だいじ}に。 // {五人|ごにん} {家族|かぞく}です。 // Muy bien, gracias. // お大事に se le dice a quien está enfermo.
{山田|やまだ}さん、この {仕事|しごと}、{頼|たの}んでも いい？ // Yamada, ¿te puedo encargar este trabajo? // ええ、いいですよ。 // ええ、{頼|たの}まれました。 // その {仕事|しごと}は {楽|たの}しかったです。 // Sí, claro. // 〜ても いい？ pide permiso.
{窓|まど}から {海|うみ}が {見|み}えるんですよ。 // Desde la ventana se ve el mar. // それは いいですね。 // それは いけませんね。 // それは {残念|ざんねん}でしたね。 // ¡Qué bien! // Es algo bueno; いけませんね se dice de una enfermedad o un problema.
{傘|かさ}を {借|か}りても いいですか。 // ¿Puedo coger un paraguas prestado? // どうぞ、{使|つか}って ください。 // ええ、もう {借|か}りました。 // {雨|あめ}は やみませんでした。 // Adelante, úsalo. // Es quien presta quien contesta: {使|つか}って ください.
{会議|かいぎ}の {場所|ばしょ}が {変|か}わったそうですね。 // Dicen que ha cambiado el sitio de la reunión. // ええ、{三階|さんがい}に なりました。 // ええ、{三時|さんじ}に なりました。 // ええ、{三人|さんにん}に なりました。 // Sí, ahora es en el tercer piso. // 場所: el lugar, no la hora ni las personas.
{来|く}る {前|まえ}に {電話|でんわ}して くれれば よかったのに。 // Podrías haberme llamado antes de venir… // すみません、{忘|わす}れて いました。 // どう いたしまして。 // では、{電話|でんわ}して ください。 // Perdona, se me olvidó. // 〜ば よかったのに es un reproche: toca disculparse.
{引|ひ}っ{越|こ}しは もう {済|す}みましたか。 // ¿Has terminado ya la mudanza? // いえ、まだ {荷物|にもつ}が {残|のこ}って います。 // はい、{東京|とうきょう}に {住|す}んで います。 // はい、{広|ひろ}い {家|いえ}に {住|す}みたいです。 // No, aún quedan cosas. // 済む: terminar. Suena igual que 住む, «vivir».
@3
この {道|みち}、まっすぐ {行|い}けば {駅|えき}に {出|で}ますか。 // ¿Si sigo recto por aquí salgo a la estación? // いえ、{次|つぎ}の {角|かど}を {左|ひだり}です。 // はい、もう {出|で}ました。 // {電車|でんしゃ}は {三分後|さんぷんご}に {出|で}ます。 // No, en la próxima esquina a la izquierda. // Aquí 出る es «salir a un sitio», no salir el tren.
{宿題|しゅくだい}、もう やって しまったの？ // ¿Ya has acabado los deberes? // うん、{昨日|きのう}の うちにね。 // うん、これから やる ところ。 // いや、{宿題|しゅくだい}は {二|ふた}つだよ。 // Sí, ayer mismo. // 〜てしまう: acabado del todo.
すみません、{写真|しゃしん}を {撮|と}って いただけませんか。 // Perdone, ¿me haría una foto? // ええ、ここを {押|お}せば いいんですね。 // ええ、{撮|と}って いただきました。 // いいえ、{写|うつ}って いません。 // Claro. Aprieto aquí, ¿verdad? // 〜ていただけませんか pide que lo haga el otro.
{今日|きょう}は {私|わたし}が ごちそうします。 // Hoy invito yo. // そんな、{悪|わる}いですよ。 // ごちそうさまと {言|い}って ください。 // はい、{私|わたし}が {作|つく}りました。 // ¡No, hombre, me sabe mal! // Ante una invitación se dice 悪いですよ: «me sabe mal».
{電気|でんき}、{消|け}して きた？ // ¿Has apagado la luz antes de salir? // あ、{忘|わす}れたかも しれない。 // うん、つけて おいたよ。 // {電気|でんき}は {今|いま} {来|き}たよ。 // Ay, quizá se me ha olvidado. // 消してくる: apagarla y venir.
{駅|えき}から {歩|ある}いたら、けっこう {遠|とお}かったよ。 // Andando desde la estación queda bastante lejos. // バスに {乗|の}れば よかったのに。 // では、{歩|ある}いて {行|い}きましょう。 // {近|ちか}くて {便利|べんり}ですね。 // Haber cogido el autobús. // 〜ばよかったのに: comentar lo que habría sido mejor.
{森|もり}さん、まだ {来|き}て いない みたいですね。 // Parece que Mori aún no ha llegado. // {電話|でんわ}して みましょうか。 // ええ、お{先|さき}に {帰|かえ}りました。 // では、{森|もり}さんに {渡|わた}します。 // ¿Lo llamamos? // Si alguien no llega, lo natural es proponer llamar.
その {仕事|しごと}、{手伝|てつだ}おうか。 // ¿Te ayudo con eso? // {助|たす}かるよ。じゃあ、これを お{願|ねが}い。 // うん、{手伝|てつだ}って あげるよ。 // いや、もう {手伝|てつだ}ったよ。 // Me vendría genial. Toma, esto. // 助かる: aceptar una ayuda con gratitud.
この ケーキ、{甘|あま}すぎないかな。 // ¿No estará demasiado dulce este pastel? // ちょうど いいと {思|おも}うよ。 // うん、もう {食|た}べすぎたよ。 // {甘|あま}い ものは {売|う}って いないよ。 // Yo lo veo en su punto. // 〜すぎないかな pide opinión.
{明日|あした} {早|はや}いから、そろそろ {寝|ね}るね。 // Mañana madrugo, así que me voy a dormir. // うん、おやすみ。 // うん、{早|はや}く {起|お}きたね。 // じゃあ、いって らっしゃい。 // Vale, buenas noches. // 早い: aquí, tener que madrugar.
@4
この{机|つくえ}、{動|うご}かすの{手伝|てつだ}ってもらえる？ // ¿Me ayudas a mover esta mesa? // いいよ。どこに{置|お}くの？ // うん、もう{動|うご}いたよ。 // いえ、{机|つくえ}は{一|ひと}つです。 // Claro. ¿Dónde la ponemos? // Aceptar y preguntar el destino es lo natural.
お{先|さき}に{始|はじ}めていてください。 // Empezad sin mí. // では、そうさせてもらいます。 // では、お{先|さき}に{失礼|しつれい}します。 // はい、{先|さき}に{終|お}わりました。 // Pues eso haremos. // お先に失礼します es para irse, no para empezar.
{今日|きょう}の{部長|ぶちょう}、ちょっと{近寄|ちかよ}りがたいね。 // Hoy el director impone un poco. // {何|なに}かあったのかな。 // うん、すぐ{近|ちか}くにいるよ。 // もっと{離|はな}れて{座|すわ}ってください。 // ¿Le habrá pasado algo? // 近寄りがたい: que no invita a acercarse.
すみません、{領収書|りょうしゅうしょ}をいただけますか。 // ¿Me da la factura, por favor? // お{名前|なまえ}はいかがいたしましょうか。 // はい、いただきます。 // いえ、{結構|けっこう}です。 // ¿A nombre de quién la pongo? // Quien la emite pregunta a qué nombre va.
この{間|あいだ}{貸|か}した{千円|せんえん}なんだけど。 // Oye, los mil yenes que te dejé... // ごめん、すっかり{忘|わす}れてた。 // {千円|せんえん}なら{安|やす}いね。 // うん、{貸|か}してあげるよ。 // Perdona, se me había olvidado por completo. // Recuerda una deuda sin decir «devuélvemelo».
{今度|こんど}の{新人|しんじん}、{教|おし}えがいがあるよ。 // Da gusto enseñar al nuevo. // のみ{込|こ}みが{早|はや}いですからね。 // それは{大変|たいへん}ですね。 // もう{辞|や}めてしまったんですか。 // Es que lo pilla todo muy rápido. // 〜がいがある: que merece el esfuerzo. のみ込みが早い: aprender rápido.
お{口|くち}に{合|あ}うかどうか{分|わ}かりませんが。 // No sé si será de su gusto. // とてもおいしくいただいています。 // {口|くち}は{大丈夫|だいじょうぶ}です。 // では、{会|あ}うことにしましょう。 // Está muy rico. // Fórmula al ofrecer comida.
あれ、{髪|かみ}{切|き}った？ // Anda, ¿te has cortado el pelo? // うん、{暑|あつ}かったから、{思|おも}い{切|き}って。 // いや、{紙|かみ}はまだあるよ。 // うん、{切|き}ってあげるよ。 // Sí, hacía calor y me lancé. // 髪 y 紙 suenan casi igual. 思い切って: decidirse a algo.
{会議|かいぎ}、{長引|ながび}きそうですね。 // Parece que la reunión va para largo. // お{昼|ひる}、{先|さき}に{注文|ちゅうもん}しておきましょうか。 // ええ、もう{長|なが}く{引|ひ}きました。 // では、{短|みじか}い{線|せん}にします。 // ¿Pedimos ya la comida? // Si se alarga, se organiza la comida.
{田中|たなか}さんに{限|かぎ}って、そんなことはしないよ。 // Tanaka, precisamente, no haría algo así. // {私|わたし}もそう{信|しん}じたいんですが。 // ええ、{田中|たなか}さんだけがしました。 // {限|かぎ}りがありますからね。 // Yo también quiero creerlo. // 〜に限って: precisamente esa persona, de quien uno se fía.
もう、{待|ま}ちくたびれちゃった。 // Uf, estoy harto de esperar. // ごめん、{電車|でんしゃ}が{止|と}まっちゃって。 // じゃあ、もう{少|すこ}し{早|はや}く{寝|ね}たら？ // いいえ、{待|ま}っていませんよ。 // Perdona, se paró el tren. // Ante un reproche, disculpa y motivo.
お{手|て}すきのときに、ご{確認|かくにん}いただけますか。 // ¿Podría revisarlo cuando tenga un momento? // はい、{午後|ごご}には{見|み}ておきます。 // はい、{手|て}は{洗|あら}いました。 // いえ、{好|す}きではありません。 // Sí, lo miro esta tarde. // お手すき: cuando esté libre.
この{値段|ねだん}で{朝食|ちょうしょく}{付|つ}きとはね。 // ¡A este precio y con desayuno! // {予約|よやく}してよかったでしょう。 // ええ、{朝食|ちょうしょく}は{別|べつ}{料金|りょうきん}です。 // もっと{安|やす}くしてください。 // ¿A que hicimos bien en reservar? // 〜とは expresa sorpresa, aquí positiva.
{彼|かれ}に{言|い}っても、どうせ{聞|き}かないよ。 // Total, aunque se lo digas no hará caso. // それでも、{一応|いちおう}{伝|つた}えておくよ。 // じゃあ、もっと{大|おお}きな{声|こえ}で{言|い}って。 // うん、{彼|かれ}から{聞|き}いたよ。 // Aun así se lo diré, por si acaso. // 聞かない aquí es «no hacer caso», no «no oír».
お{忙|いそが}しいのに、わざわざすみません。 // Con lo ocupado que está, perdone la molestia. // いえ、ついでがありましたから。 // はい、{忙|いそが}しくしてください。 // では、また{忙|いそが}しいときに。 // No es nada, me venía de paso. // ついで: aprovechar que uno ya iba.
この{書類|しょるい}、{判|はん}がもれていますよ。 // En este documento falta el sello. // すみません、すぐ{押|お}します。 // ええ、{水|みず}にぬれました。 // では、{窓|まど}を{閉|し}めましょう。 // Perdón, lo pongo ahora mismo. // もれる: aquí, faltar por descuido.
{夕飯|ゆうはん}、{何|なに}か{食|た}べたいものある？ // ¿Te apetece algo para cenar? // {簡単|かんたん}なものでいいよ。 // うん、もう{食|た}べ{終|お}わったよ。 // いや、{朝|あさ}ご{飯|はん}は{食|た}べたよ。 // Cualquier cosa sencilla me va bien. // 〜でいい: conformarse con algo.
どうりで{静|しず}かだと{思|おも}ったら、{子|こ}どもたち、{寝|ね}てるよ。 // Ya decía yo que había tanto silencio: los niños están dormidos. // {遊|あそ}び{疲|つか}れたんだね。 // もっと{静|しず}かにさせよう。 // じゃあ、{道|みち}を{教|おし}えてあげて。 // Se han cansado de jugar. // どうりで: con razón.
{申|もう}し{訳|わけ}ありません、ただいま{満席|まんせき}でして。 // Lo siento, ahora mismo está todo lleno. // どのくらい{待|ま}ちますか。 // では、もう{一杯|いっぱい}ください。 // はい、おなかがいっぱいです。 // ¿Cuánto hay que esperar? // 満席: sin asientos libres.
{君|くん}にしては、{珍|めずら}しいミスだね。 // Un fallo raro, viniendo de ti. // {申|もう}し{訳|わけ}ありません。{気|き}をつけます。 // ありがとうございます。{頑張|がんば}りました。 // ええ、{珍|めずら}しい{物|もの}が{好|す}きなんです。 // Lo siento, tendré cuidado. // 〜にしては: para ser tú. Es una crítica suave.
{今日|きょう}のところは、これくらいにしておこうか。 // ¿Lo dejamos aquí por hoy? // ええ、{続|つづ}きは{明日|あした}にしましょう。 // いえ、ここは{会議室|かいぎしつ}です。 // もう{少|すこ}し{大|おお}きいほうがいいです。 // Sí, seguimos mañana. // Propone acabar por hoy.
あの{店|みせ}、つぶれたって{本当|ほんとう}？ // ¿Es verdad que ha cerrado aquella tienda? // うん、{先月|せんげつ}いっぱいでね。 // うん、つぶして{食|た}べるとおいしいよ。 // いや、まだ{混|こ}んでいるね。 // Sí, a finales del mes pasado. // つぶれる: quebrar un negocio.
@5
そこを{何|なん}とか、お{願|ねが}いできませんか。 // ¿No podría hacer una excepción? // では、{今回|こんかい}だけ{特別|とくべつ}に。 // はい、そこに{置|お}いてください。 // いえ、{何|なん}でもありません。 // Bueno, solo por esta vez. // そこを何とか: insistir ante una negativa.
{彼|かれ}の{仕事|しごと}ぶりには、{頭|あたま}が{下|さ}がるよ。 // Me quito el sombrero ante cómo trabaja. // {本当|ほんとう}に、{見習|みなら}いたいものです。 // {低|ひく}い{天井|てんじょう}ですから、お{気|き}をつけて。 // もっと{注意|ちゅうい}しておきます。 // La verdad, ojalá aprendiera de él. // 頭が下がる: sentir admiración.
{今月|こんげつ}は{出費|しゅっぴ}がかさんでね。 // Este mes se me han juntado los gastos. // では、{旅行|りょこう}は{先|さき}に{延|の}ばそうか。 // それは{軽|かる}くて{便利|べんり}ですね。 // {傘|かさ}なら、{貸|か}しますよ。 // Entonces aplazamos el viaje, ¿no? // かさむ: acumularse los gastos. No tiene que ver con 傘.
その{件|けん}は、もう{水|みず}に{流|なが}そうじゃないか。 // Olvidemos ya ese asunto. // そう{言|い}っていただけると、{助|たす}かります。 // では、{水道|すいどう}を{止|と}めておきます。 // ええ、{早|はや}く{流|なが}してください。 // Se lo agradezco de veras. // 水に流す: hacer borrón y cuenta nueva.
{部長|ぶちょう}のお{眼鏡|めがね}にかなうといいんですが。 // Ojalá sea del agrado del director. // きっと{大丈夫|だいじょうぶ}ですよ。いい{出|で}{来|き}ですから。 // {眼鏡|めがね}なら、{机|つくえ}の{上|うえ}にありました。 // {部長|ぶちょう}は{目|め}が{悪|わる}いんですか。 // Seguro que sí, está muy bien hecho. // お眼鏡にかなう: recibir la aprobación de alguien.
あの{店|みせ}、{敷居|しきい}が{高|たか}くてね。 // Ese sitio me impone respeto. // {一度|いちど}、{一緒|いっしょ}に{行|い}ってみましょうか。 // {転|ころ}ばないように{気|き}をつけます。 // では、{低|ひく}く{直|なお}してもらいましょう。 // ¿Vamos un día juntos? // 敷居が高い: dar reparo entrar en un sitio.
{話|はなし}が{違|ちが}うじゃありませんか。 // ¡Esto no es lo acordado! // {申|もう}し{訳|わけ}ありません。{説明|せつめい}が{足|た}りませんでした。 // ええ、とても{面白|おもしろ}い{話|はなし}でした。 // では、{別|べつ}の{話|はなし}をしましょう。 // Lo siento, no se lo expliqué bien. // 話が違う: no es lo que se había dicho.
いやあ、{一本|いっぽん}{取|と}られたね。 // Vaya, me has ganado la partida. // たまたま{思|おも}いついただけですよ。 // すみません、すぐお{返|かえ}しします。 // もう{一本|いっぽん}いかがですか。 // Se me ha ocurrido por casualidad. // 一本取られる: quedar superado por una buena réplica.
せっかくの{休|やす}みなのに、{雨|あめ}にたたられたよ。 // Con lo que esperaba el día libre, y la lluvia me lo fastidió. // それは{残念|ざんねん}でしたね。 // ええ、{畳|たたみ}は{乾|かわ}きましたか。 // {雨|あめ}が{降|ふ}ると{休|やす}みなんですか。 // Vaya, qué pena. // 〜にたたられる: que algo te arruine el plan.
この{契約|けいやく}、どうも{虫|むし}がよすぎませんか。 // ¿No es demasiado ventajoso para ellos este contrato? // {先方|せんぽう}に、{条件|じょうけん}の{見直|みなお}しを{求|もと}めましょう。 // {夏|なつ}は{虫|むし}が{多|おお}いですからね。 // ええ、とても{親切|しんせつ}な{会社|かいしゃ}です。 // Pidamos que revisen las condiciones. // 虫がいい: pretender solo lo que a uno le conviene.
{彼女|かのじょ}、{口|くち}が{堅|かた}いから{大丈夫|だいじょうぶ}だよ。 // Tranquilo, sabe guardar un secreto. // それなら、{安心|あんしん}して{相談|そうだん}できます。 // もっと{柔|やわ}らかい{物|もの}を{頼|たの}みましょう。 // {無口|むくち}で、{付|つ}き{合|あ}いにくいですね。 // Entonces puedo contárselo tranquilo. // 口が堅い: que no cuenta secretos.
{締|し}め{切|き}りが{迫|せま}って、{猫|ねこ}の{手|て}も{借|か}りたいよ。 // Con el plazo encima, me faltan manos. // {私|わたし}でよければ、{手伝|てつだ}いますよ。 // {猫|ねこ}は{飼|か}っていないんです。 // では、もう{少|すこ}しゆっくりしましょう。 // Si le sirvo yo, le ayudo. // 猫の手も借りたい: estar desbordado de trabajo.
そんなに{謙遜|けんそん}なさらずとも。 // No hace falta que sea tan modesto. // いえいえ、まだまだ{未熟者|みじゅくもの}ですので。 // はい、{遠慮|えんりょ}なく{自慢|じまん}します。 // では、{損|そん}はさせません。 // No, no, aún me queda mucho por aprender. // Ante un elogio se insiste en la modestia.
{昨日|きのう}の{会議|かいぎ}、{蓋|ふた}を{開|あ}けてみたら、{全員|ぜんいん}{賛成|さんせい}だったよ。 // Al final, en la reunión de ayer, todos a favor. // {案|あん}ずるより{産|う}むが{易|やす}し、ですね。 // {蓋|ふた}は、ちゃんと{閉|し}めましたか。 // だれが{反対|はんたい}したんですか。 // Era más fácil de lo que parecía. // 蓋を開ける: ver el resultado real.
うちの{息子|むすこ}、すねをかじってばかりでね。 // Mi hijo sigue viviendo a nuestra costa. // まだ{学生|がくせい}さんなら、{仕方|しかた}ありませんよ。 // {早|はや}く{病院|びょういん}に{連|つ}れていかないと。 // {犬|いぬ}を{飼|か}っていらっしゃるんですか。 // Si aún estudia, es normal. // 親のすねをかじる: vivir del dinero de los padres.
この{件|けん}、{君|きみ}の{顔|かお}に{免|めん}じて{許|ゆる}そう。 // Lo perdono por consideración a ti. // {恐|おそ}れ{入|い}ります。{二度|にど}とないようにいたします。 // {顔|かお}に{何|なに}かついていますか。 // {免許|めんきょ}は、まだ{取|と}っていません。 // Se lo agradezco. No volverá a ocurrir. // 〜に免じて: en atención a.
{彼|かれ}、{鼻|はな}にかけないところがいいね。 // Lo bueno de él es que no presume. // あれだけの{実績|じっせき}があるのに、{腰|こし}が{低|ひく}いですよね。 // {眼鏡|めがね}をやめたそうですよ。 // {風邪|かぜ}が{治|なお}ったんでしょう。 // Con todo lo que ha logrado, y qué humilde es. // 鼻にかける: presumir. 腰が低い: ser humilde.
お{言葉|ことば}を{返|かえ}すようですが、{費用|ひよう}が{合|あ}いません。 // Perdone que le contradiga, pero los costes no cuadran. // どこが{合|あ}わないのか、{見|み}せてくれ。 // では、お{返事|へんじ}をお{待|ま}ちしています。 // {言葉遣|ことばづか}いには{気|き}をつけなさい。 // Enséñame dónde no cuadran. // お言葉を返すようですが introduce una objeción.
{先方|せんぽう}、{煮|に}え{切|き}らない{態度|たいど}でしたね。 // No se decidían, ¿verdad? // こちらから{期限|きげん}を{切|き}ったほうがよさそうだ。 // もう{少|すこ}し{火|ひ}を{強|つよ}くしましょう。 // ええ、ずいぶん{怒|おこ}っていました。 // Más vale que pongamos nosotros un plazo. // 煮え切らない: indeciso, que no se define.
{今日|きょう}はとことん{付|つ}き{合|あ}いますよ。 // Hoy me quedo contigo hasta el final. // それは{心強|こころづよ}い。じゃあ、もう{一件|いっけん}{頼|たの}むよ。 // え、{二人|ふたり}は{付|つ}き{合|あ}っていたの？ // では、ここで{失礼|しつれい}します。 // Qué alivio. Pues échame una mano con otra cosa. // とことん: hasta el final. 付き合う: acompañar.
この{不況|ふきょう}で、よく{持|も}ちこたえましたね。 // Con esta crisis, qué bien han aguantado. // {社員|しゃいん}のおかげですよ。 // {重|おも}い{荷物|にもつ}でしたからね。 // ええ、{答|こた}えはまだです。 // Ha sido gracias a los empleados. // 持ちこたえる: resistir.
{何|なん}だか、{奥歯|おくば}に{物|もの}が{挟|はさ}まったような{言|い}い{方|かた}だね。 // Hablas como si te callaras algo. // {実|じつ}は、{申|もう}し{上|あ}げにくいことがありまして。 // {歯医者|はいしゃ}を{予約|よやく}しましょうか。 // もっと{大|おお}きな{声|こえ}で{話|はな}します。 // Es que hay algo que me cuesta decirle. // 奥歯に物が挟まったよう: no hablar claro.
`;
const rowsOf = src => { let L = 1; const out = []; src.trim().split('\n').forEach(l => { if (l[0] === '@') L = +l.slice(1); else out.push({ lvl: L, p: l.split(' // ') }); }); return out; };
const MATICES = rowsOf(MATIZ_TEXT).map(({ lvl, p }) => ({ lvl, q: p[0], o: splitOpts(p[1]), es: p[2], why: p[3] }));
const STARS = rowsOf(STAR_TEXT).map(({ lvl, p }) => { const c = splitPair(p[0]); return { lvl, pre: c[0], ch: c.slice(1, 5), post: c[5], es: p[1], why: p[2] }; });
const RESPS = rowsOf(RESP_TEXT).map(({ lvl, p }) => ({ lvl, jp: p[0], es: p[1], o: p.slice(2, 5), oEs: p[5], why: p[6] }));
function splitOpts(s) { return s.split('/'); }
// separa por | sin tocar las lecturas {漢字|かな}
function splitPair(l) { const out = ['']; let d = 0; for (const c of l) { if (c === '{') d++; if (c === '}') d--; if (c === '|' && !d) out.push(''); else out[out.length - 1] += c; } return out; }

// ---------- MISIONES DE NIVEL ----------
// Cada paso: con quién se habla (at), en qué mapa, pista, lo que dice al empezar (en japonés), texto que se escucha o se lee, y despedida.
const ARCS = [
  { lvl: 1, name: 'La fiesta del barrio', icon: '🏮', end: 'Gracias a ti, la fiesta de Asakusa ha vuelto a llenarse de gente.' },
  { lvl: 2, name: 'Un trabajo en Shibuya', icon: '☕', end: 'Aya ha abierto su local, y en el café ya hay un cuaderno nuevo para quien venga detrás.' },
  { lvl: 3, name: 'La ciudad de noche', icon: '🌃', end: 'El reportaje ha emocionado a media ciudad. Ahora son los lectores quienes mandan sus fotos.' },
  { lvl: 4, name: 'La galería que no quiso cerrar', icon: '🏪', end: 'Quedan persianas por subir, pero en la galería de Osaka la gente vuelve, y vuelve por las personas.' },
  { lvl: 5, name: 'El oficio de traducir', icon: '📜', end: 'La exposición de Nagasaki ya habla muchas lenguas. Y tú has aprendido a escuchar lo que ninguna dice.' }];
const MISSIONS = [
  { id: 'n5a', lvl: 1, title: 'Preparando la fiesta', reward: 'Farolillo de papel', steps: [
    { at: 'shop1', map: 'asakusa', hint: 'Habla con la tendera de Asakusa: están preparando la fiesta del barrio.', jp: '{土曜日|どようび}は お{祭|まつ}りです。{一緒|いっしょ}に {話|はなし}を {聞|き}いて ください。', es: 'El sábado es la fiesta. Escucha con nosotros lo que hay que preparar.', text: 'E1_9' },
    { at: 'monk1', map: 'asakusa', hint: 'El monje de Asakusa ha colgado el cartel de la fiesta. Léelo y ayúdale a comprobarlo.', jp: 'お{祭|まつ}りの お{知|し}らせを {読|よ}んで ください。', es: 'Lee, por favor, el cartel de la fiesta.', text: 'L1_9' }] },
  { id: 'n5b', lvl: 1, title: 'Cincuenta dulces', reward: 'Bolsa de dulces rojos', steps: [
    { at: 'ameya', map: 'ueno', hint: 'Ve al mercado アメ横 de Ueno: hay que comprar los dulces de la fiesta.', jp: '{今|いま}、ゆみさんが {買|か}い{物|もの}を して います。', es: 'Yumi está ahora mismo haciendo la compra.', text: 'E1_10' },
    { at: 'shop1', map: 'asakusa', hint: 'Vuelve con la tendera de Asakusa: ha llegado un correo de Ken.', jp: 'ケンさんから メールが {来|き}ました。{読|よ}んで ください。', es: 'Ha llegado un correo de Ken. Léelo, por favor.', text: 'L1_10' }] },
  { id: 'n5c', lvl: 1, title: 'El niño del parque', reward: 'Dibujo de Mai', steps: [
    { at: 'mai', map: 'ueno', hint: 'Mai, junto a la fuente de Ueno, quiere enseñarte su diario.', jp: '{私|わたし}の {日記|にっき}、{読|よ}んで。', es: 'Lee mi diario.', text: 'L1_11' },
    { at: 'guard1', map: 'asakusa', hint: 'Ken se ha perdido en la estación. Pregunta al guardia de Asakusa.', jp: '{電話|でんわ}の {声|こえ}が {聞|き}こえますか。', es: '¿Oyes la conversación por teléfono?', text: 'E1_11' }] },
  { id: 'n5d', lvl: 1, title: 'La noche de la fiesta', reward: 'Baqueta de tambor antiguo', steps: [
    { at: 'sakura', map: 'asakusa', hint: '¡Hoy es la fiesta! Sakura te espera en Asakusa.', jp: 'お{祭|まつ}りが {始|はじ}まりました！', es: '¡Ha empezado la fiesta!', text: 'E1_12' },
    { at: 'oldman1', map: 'asakusa', hint: 'El abuelo de Asakusa ha escrito unas líneas sobre la fiesta de su barrio.', jp: '{私|わたし}の {話|はなし}を {読|よ}んで くれますか。', es: '¿Quieres leer mi historia?', text: 'L1_12' }] },
  { id: 'n4a', lvl: 2, title: 'La entrevista', reward: 'Delantal del café', steps: [
    { at: 'cafe', map: 'shibuya', hint: 'En el café de Shibuya buscan personal. Habla con la camarera.', jp: '{今日|きょう}は {面接|めんせつ}が あるんです。{聞|き}いて いて ください。', es: 'Hoy hay una entrevista. Quédate a escuchar.', text: 'E2_9' },
    { at: 'cafe', map: 'shibuya', hint: 'La camarera del café de Shibuya te dará las normas de trabajo.', jp: '{働|はたら}く {前|まえ}に、これを {読|よ}んで おいて くださいね。', es: 'Antes de trabajar, lee esto.', text: 'L2_9' }] },
  { id: 'n4b', lvl: 2, title: 'El té que era café', reward: 'Paraguas transparente', steps: [
    { at: 'cliente', map: 'shibuya', hint: 'Una clienta del café de Shibuya parece molesta. Habla con ella.', jp: 'あの、{注文|ちゅうもん}が {違|ちが}うんですけど。', es: 'Perdone, esto no es lo que he pedido.', text: 'E2_10' },
    { at: 'policia', map: 'shibuya', hint: 'El agente del puesto de policía de Shibuya guarda la carta de un cliente agradecido.', jp: '{喫茶店|きっさてん}の {人|ひと}に {渡|わた}して ほしいと {頼|たの}まれました。', es: 'Me han pedido que se la dé a la gente del café.', text: 'L2_10' }] },
  { id: 'n4c', lvl: 2, title: 'Un lunes en Nikkō', reward: 'Hoja de arce prensada', steps: [
    { at: 'yumi', map: 'shibuya', hint: 'Yumi, en Shibuya, dice que la gente del café está planeando una excursión.', jp: '{喫茶店|きっさてん}の みんなが {旅行|りょこう}の {相談|そうだん}を して いるよ。{聞|き}いて みて。', es: 'La gente del café está planeando un viaje. Escucha.', text: 'E2_11' },
    { at: 'girl1', map: 'asakusa', hint: 'La turista de Asakusa tiene un folleto con dos excursiones a Nikkō.', jp: 'どちらの ツアーが いいか、{迷|まよ}って いるんです。', es: 'No sé cuál de las dos excursiones elegir.', text: 'L2_11' }] },
  { id: 'n4d', lvl: 2, title: 'El cuaderno de los errores', reward: 'Tu propio cuaderno de errores', steps: [
    { at: 'cafe', map: 'shibuya', hint: 'Hoy es el último día de Aya. Ve a la despedida en el café de Shibuya.', jp: 'アヤさんの {送別会|そうべつかい}が {始|はじ}まりますよ。', es: 'Va a empezar la despedida de Aya.', text: 'E2_12' },
    { at: 'ken', map: 'shibuya', hint: 'Ken, en Shibuya, ha escrito una carta para Aya.', jp: '{送|おく}る {前|まえ}に、{手紙|てがみ}を {読|よ}んで もらえませんか。', es: '¿Podrías leer la carta antes de que la mande?', text: 'L2_12' }] },
  { id: 'n3a', lvl: 3, title: 'Se busca reportaje', reward: 'Acreditación de prensa', steps: [
    { at: 'companera', map: 'shinjuku', hint: 'En Shinjuku, una oficinista prepara una revista sobre la ciudad y necesita ayuda.', jp: '{今|いま}から{編集|へんしゅう}{会議|かいぎ}なんです。{一緒|いっしょ}に{出|で}てもらえませんか。', es: 'Ahora tenemos reunión de redacción. ¿Podrías asistir con nosotros?', text: 'E3_9' },
    { at: 'ekiin', map: 'shinjuku', hint: 'El jefe de la estación de Shinjuku tiene el primer artículo, sobre la limpieza nocturna.', jp: 'うちの{駅|えき}のことを{書|か}いた{記事|きじ}です。{読|よ}んでみてください。', es: 'Es un artículo sobre nuestra estación. Léelo.', text: 'L3_9' }] },
  { id: 'n3b', lvl: 3, title: 'Caldo hasta el amanecer', reward: 'Cuenco con tu nombre', steps: [
    { at: 'ramen', map: 'shinjuku', hint: 'Entra en el local de ramen de Shinjuku: empieza la entrevista.', jp: '{取材|しゅざい}だって？ まあ、{座|すわ}りなよ。', es: '¿Una entrevista? Bueno, siéntate.', text: 'E3_10' },
    { at: 'oficinista', map: 'shinjuku', hint: 'El oficinista de Shinjuku ha escrito un texto sobre hacer cola.', jp: '{並|なら}んでみて、{考|かんが}えが{変|か}わったんです。', es: 'Al hacer la cola cambié de opinión.', text: 'L3_10' }] },
  { id: 'n3c', lvl: 3, title: 'El tiempo de los demás', reward: 'Reloj que atrasa cinco minutos', steps: [
    { at: 'reloj', map: 'tokio', hint: 'La relojera de la estación de Tokio da una charla sobre el tiempo.', jp: 'ちょうど{話|はなし}を{始|はじ}めるところです。どうぞ。', es: 'Estoy a punto de empezar la charla. Pasa.', text: 'E3_11' },
    { at: 'cartero', map: 'tokio', hint: 'La cartera de Tokio ha reunido dos opiniones: ¿carta o correo electrónico?', jp: 'あなたは、{手紙|てがみ}とメールとどちらが{好|す}きですか。', es: '¿Tú qué prefieres, las cartas o los correos?', text: 'L3_11' }] },
  { id: 'n3d', lvl: 3, title: 'En directo', reward: 'Tu foto en la portada', steps: [
    { at: 'companera', map: 'shinjuku', hint: 'Esta noche hablan del reportaje en la radio. Escúchalo con la redactora, en Shinjuku.', jp: 'もうすぐラジオが{始|はじ}まります。{緊張|きんちょう}しますね。', es: 'La radio empieza enseguida. Qué nervios.', text: 'E3_12' },
    { at: 'fotografo', map: 'shinjuku', hint: 'El fotógrafo de Shinjuku quiere presentarse a un concurso. Ayúdale con las bases.', jp: '{応募|おうぼ}の{決|き}まりを{確|たし}かめたいんです。', es: 'Quiero comprobar las normas del concurso.', text: 'L3_12' }] },
  { id: 'n2a', lvl: 4, title: 'Persianas bajadas', reward: 'Encuesta con 520 respuestas', steps: [
    { at: 'merchant', map: 'osaka', hint: 'El comerciante de Osaka ha convocado a los vecinos: su galería se está quedando sin tiendas.', jp: '{今|いま}から{商店街|しょうてんがい}の{会議|かいぎ}です。{若|わか}い{方|かた}の{意見|いけん}もぜひ{聞|き}かせてください。', es: 'Ahora empieza la reunión de la galería. Nos gustaría oír también a la gente joven.', text: 'E4_9' },
    { at: 'osakagirl', map: 'osaka', hint: 'La chica de Osaka ya tiene los resultados de la encuesta. Léelos con ella.', jp: 'アンケートの{結果|けっか}をまとめました。{一緒|いっしょ}に{読|よ}んでもらえませんか。', es: 'He reunido los resultados de la encuesta. ¿Los lees conmigo?', text: 'L4_9' }] },
  { id: 'n2b', lvl: 4, title: 'Lo que nadie veía', reward: 'Sillita de librería', steps: [
    { at: 'merchant', map: 'osaka', hint: 'El comerciante de Osaka va a recibir a un experto en galerías comerciales.', jp: '{専門家|せんもんか}の{方|かた}がいらっしゃいました。{同席|どうせき}していただけますか。', es: 'Ha llegado el experto. ¿Podría acompañarnos?', text: 'E4_10' },
    { at: 'comic', map: 'osaka', hint: 'El cómico de Osaka guarda un texto sobre una vieja librería del barrio.', jp: '{笑|わら}える{話|はなし}じゃないけど、{好|す}きな{文章|ぶんしょう}があるんだ。', es: 'No es una historia para reírse, pero hay un texto que me gusta mucho.', text: 'L4_10' }] },
  { id: 'n2c', lvl: 4, title: 'La paragüería cerrada', reward: 'Paraguas reparado a mano', steps: [
    { at: 'osakagirl', map: 'osaka', hint: 'La chica de Osaka quiere alquilar un local que lleva seis años cerrado.', jp: '{大家|おおや}さんに{会|あ}いに{行|い}くんです。{緊張|きんちょう}します……。', es: 'Voy a ver a la dueña del local. Qué nervios...', text: 'E4_11' },
    { at: 'umebaa', map: 'osakajo', hint: 'La abuela de los ciruelos, junto al castillo de Osaka, ha recortado dos opiniones del periódico.', jp: '{新聞|しんぶん}に{意見|いけん}が{二|ふた}つ{載|の}っていたの。あなたはどう{思|おも}う？', es: 'El periódico traía dos opiniones. ¿Tú qué piensas?', text: 'L4_11' }] },
  { id: 'n2d', lvl: 4, title: 'La clase de cien yenes', reward: 'Cuchillo afilado por ti', steps: [
    { at: 'vendor', map: 'osaka', hint: '¡La tele ha venido a la galería! Busca al vendedor de Osaka.', jp: 'テレビが{来|き}てるんだよ。{俺|おれ}、{変|へん}な{顔|かお}してないか？', es: '¡Ha venido la tele! ¿No tendré cara rara?', text: 'E4_12' },
    { at: 'merchant', map: 'osaka', hint: 'El comerciante de Osaka busca a quien ocupe los locales vacíos. Ayúdale a comprobar la convocatoria.', jp: '{募集|ぼしゅう}の{案内|あんない}に{間違|まちが}いがないか、{確|たし}かめていただけますか。', es: '¿Puede comprobar que no haya errores en la convocatoria?', text: 'L4_12' }] },
  { id: 'n1a', lvl: 5, title: 'Palabras que no existían', reward: 'Pluma de tsūji', steps: [
    { at: 'interprete', map: 'nagasaki', hint: 'El intérprete de Dejima, en Nagasaki, da una charla sobre quienes hicieron su oficio antes que él.', jp: 'まもなく{講話|こうわ}を{始|はじ}めます。どうぞお{掛|か}けください。', es: 'La charla empieza enseguida. Siéntese, por favor.', text: 'E5_9' },
    { at: 'castella', map: 'nagasaki', hint: 'El pastelero de Dejima, en Nagasaki, tiene un artículo sobre un libro que cambió la medicina.', jp: 'この{記事|きじ}、{常連|じょうれん}のお{医者|いしゃ}さんが{置|お}いていったんです。', es: 'Este artículo lo dejó un médico que es cliente habitual.', text: 'L5_9' }] },
  { id: 'n1b', lvl: 5, title: 'Lo que no se dice', reward: 'Marcapáginas de una traductora', steps: [
    { at: 'monjang', map: 'nagasaki', hint: 'La guía de la colina de Nagasaki escucha cada noche un programa de radio sobre libros.', jp: '{今夜|こんや}のゲストは{翻訳家|ほんやくか}なんですって。{一緒|いっしょ}に{聴|き}きませんか。', es: 'La invitada de esta noche es traductora. ¿Lo escuchamos?', text: 'E5_10' },
    { at: 'cocinerang', map: 'nagasaki', hint: 'La cocinera de champon de Nagasaki ha guardado un ensayo sobre las palabras que no se dejan traducir.', jp: '{留学|りゅうがく}した{娘|むすめ}が{送|おく}ってくれた{随筆|ずいひつ}なの。', es: 'Es un ensayo que me mandó mi hija, que estudia fuera.', text: 'L5_10' }] },
  { id: 'n1c', lvl: 5, title: 'La máquina y la mano', reward: 'Credencial de intérprete', steps: [
    { at: 'voluntariang', map: 'nagasaki', hint: 'La voluntaria de Nagasaki sigue un debate: ¿puede una máquina ser intérprete?', jp: 'ちょうど{討論|とうろん}{番組|ばんぐみ}が{始|はじ}まるところですよ。', es: 'Justo va a empezar el debate.', text: 'E5_11' },
    { at: 'interprete', map: 'nagasaki', hint: 'El intérprete de Dejima quiere tu opinión sobre dos textos enfrentados.', jp: '{対照的|たいしょうてき}な{二|ふた}つの{意見|いけん}です。{読|よ}み{比|くら}べてみてください。', es: 'Son dos opiniones opuestas. Compárelas.', text: 'L5_11' }] },
  { id: 'n1d', lvl: 5, title: 'Piedra a piedra', reward: 'Foto del puente, con tu texto al pie', steps: [
    { at: 'fotografo2', map: 'nagasaki', hint: 'El fotógrafo del puente de Nagasaki no encuentra las palabras para una foto.', jp: '{展示|てんじ}の{説明文|せつめいぶん}で{悩|なや}んでいまして……。', es: 'No consigo dar con los textos de la exposición...', text: 'E5_12' },
    { at: 'voluntariang', map: 'nagasaki', hint: 'En Nagasaki hacen falta intérpretes. La voluntaria te enseñará las bases.', jp: 'あなたのような{方|かた}に、ぜひ{読|よ}んでいただきたいの。', es: 'Me gustaría mucho que lo leyera alguien como usted.', text: 'L5_12' }] },
];

// ---------- Preguntas ----------
// una baraja por ejercicio: no se repite nada hasta haberlo visto todo
const decks = {};
function fromDeck(id, list) {
  const L = Math.max(1, Math.min(5, S.level)), low = L > 1 && Math.random() < .25 ? L - 1 : L, lv = list.some(x => x.lvl === low) ? low : list.some(x => x.lvl === L) ? L : list.at(-1).lvl, k = id + lv;
  if (!(decks[k] || []).length) decks[k] = shuffle(list.filter(x => x.lvl === lv));
  return decks[k].pop();
}
const gapHTML = t => jpHTML(t).replace(/＿/g, '<span class="gap">＿</span>');
function matizQ(x = fromDeck('m', MATICES)) {
  const full = x.q.replace('＿', x.o[0]);
  return finalizeQ({ prompt: `«${esc(x.es)}»`, big: gapHTML(x.q), opts: x.o.map(jpHTML), entry: null, speakAfter: full, explain: `${jpHTML(full)}<br>${jpHTML(x.why)}` });
}
function starQ(x = fromDeck('s', STARS)) {
  const n = 1 + rnd(2), full = x.pre + ' ' + x.ch.join(' ') + ' ' + x.post, sp = x.lvl < 3 ? ' ' : '';
  return finalizeQ({ prompt: '¿Qué va en la ★?', big: `${jpHTML(x.pre)} ${x.ch.map((_, i) => `<span class="gap">${i === n ? '★' : '＿'}</span>`).join(' ')} ${jpHTML(x.post)}<span class="tes stes">${esc(x.es)}</span>`,
    opts: [x.ch[n], ...x.ch.filter((_, i) => i !== n)].map(jpHTML), entry: null, speakAfter: starFull(x), explain: `${jpHTML([x.pre, ...x.ch].join(sp) + sp + x.post)}<br>${jpHTML(x.why)}` });
}
const starFull = x => ([x.pre, ...x.ch].join(' ') + ' ' + x.post).replace(/ ([。、])/g, '$1');
function respQ(x = fromDeck('r', RESPS)) {
  const hear = canHear();
  return finalizeQ({ prompt: hear ? '🎧 Escucha y elige qué contestar' : '¿Qué contestas?', big: hear ? '' : jpHTML(x.jp), speak: hear ? x.jp : null, auto: hear, opts: x.o.map(jpHTML), entry: null, speakAfter: x.o[0],
    explain: `${jpHTML(x.jp)} <i>${esc(x.es)}</i><br>→ ${jpHTML(x.o[0])} <i>${esc(x.oEs)}</i><br>${jpHTML(x.why)}` });
}
const nivelLines = () => [...MATICES.map(x => [x.q.replace('＿', x.o[0]), x.lvl]), ...STARS.map(x => [starFull(x), x.lvl]), ...RESPS.flatMap(x => [[x.jp, x.lvl], [x.o[0], x.lvl]])];

// ---------- Avance: S.arc[id] = paso en el que va; al terminar, 'fin' ----------
const arcState = m => (S.arc || {})[m.id];
const arcOpen = lvl => (S.level >= lvl ? MISSIONS.find(m => m.lvl === lvl && arcState(m) !== 'fin') : null);   // en cada nivel, de una en una
const arcsNow = () => ARCS.map(a => arcOpen(a.lvl)).filter(Boolean).reverse();                                // primero, las del nivel más alto
const arcStep = m => m.steps[arcState(m) || 0];
const arcFor = at => arcsNow().find(m => arcStep(m).at === at);
const arcMark = at => { const m = at && arcFor(at); return m ? (arcState(m) === undefined ? '!N' : '?N') : null; };
const arcHint = m => (isOpen(arcStep(m).map) ? arcStep(m).hint : `${arcStep(m).hint}<br>${lockMsg(arcStep(m).map)}`);
async function arcTalk(n) {
  const m = arcFor(n.id); if (!m) return false;
  const st = arcStep(m), i = arcState(m) || 0, t = textById(st.text), a = ARCS.find(x => x.lvl === m.lvl);
  const go = await choose([t.k === 'L' ? '📖 Leerlo' : '🎧 Escuchar', 'Ahora no'], { prompt: { who: n.name, jp: st.jp, es: st.es } });
  if (go !== 0) return false;
  const arc = S.arc = S.arc || {}; arc[m.id] = i; save();
  const hits = await doText(t);
  if (hits * 2 <= t.qs.length) { await say({ who: n.name, es: `Has acertado ${hits} de ${t.qs.length}. Hace falta más de la mitad: vuelve a hablarme y lo intentamos otra vez, sin prisa.` }); return true; }
  if (i + 1 < m.steps.length) { arc[m.id] = i + 1; save(); sfx('stamp'); await say(`${a.icon} <b>${esc(m.title)}</b><br>${arcHint(m)}`); return true; }
  arc[m.id] = 'fin'; S.xp += 40; save(); sfx('learn');
  const nx = arcOpen(m.lvl);
  await showOverlay('card', `<div class="ctitle">${a.icon} ¡Misión de nivel cumplida!</div><div class="big" style="font-size:22px">${esc(m.title)}</div><div class="mean">Has recibido: <b>${esc(m.reward)}</b></div><div class="small">+40 de experiencia · ${LEVELS[m.lvl].tag}: ${arcDone(m.lvl)} de ${arcAll(m.lvl)}</div>${nx ? '' : `<div class="small">${esc(a.end)}</div>`}<div class="hint">Z o toca para continuar</div>`, ['a']);
  if (nx) await say(`${a.icon} Siguiente: <b>${esc(nx.title)}</b><br>${arcHint(nx)}`);
  checkRank(); return true;
}
const arcAll = l => MISSIONS.filter(m => !l || m.lvl === l).length, arcDone = l => MISSIONS.filter(m => (!l || m.lvl === l) && arcState(m) === 'fin').length;
async function showArcs() {
  const rows = ARCS.map(a => {
    const cur = arcOpen(a.lvl), list = MISSIONS.filter(m => m.lvl === a.lvl);
    return `<h3>${a.icon} ${LEVELS[a.lvl].tag} · ${esc(a.name)} (${arcDone(a.lvl)}/${list.length})</h3>` + (S.level < a.lvl ? `<div class="pcard">🔒 Se abre al llegar a ${LEVELS[a.lvl].tag}.</div>`
      : list.map(m => (arcState(m) === 'fin' ? `<div class="pcard">✅ <b>${esc(m.title)}</b><div class="small">Recuerdo: ${esc(m.reward)}</div></div>` : m === cur ? `<div class="pcard">▶️ <b>${esc(m.title)}</b> · paso ${(arcState(m) || 0) + 1} de ${m.steps.length}<div class="small">${arcHint(m)}</div></div>` : `<div class="pcard">🔒 ${esc(m.title)}</div>`)).join('') + (cur ? '' : `<div class="small">${esc(a.end)}</div>`));
  }).join('');
  await showOverlay('panel', `<h2>🏮 Misiones de nivel</h2><div class="small">Escuchas y lecturas largas, como las del examen. Busca a quien tenga un ! azul encima.</div>${rows}<button class="close">✖</button>`);
}
