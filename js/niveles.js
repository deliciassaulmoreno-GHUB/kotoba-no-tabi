'use strict';
// ============================================================
//  MISIONES DE NIVEL N5, N4 y N3: escuchas y lecturas largas, y ejercicios de matices y respuesta rápida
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
  { lvl: 3, name: 'La ciudad de noche', icon: '🌃', end: 'El reportaje ha emocionado a media ciudad. Ahora son los lectores quienes mandan sus fotos.' }];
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
];

// ---------- Preguntas ----------
// una baraja por ejercicio: no se repite nada hasta haberlo visto todo
const decks = {};
function fromDeck(id, list) {
  const L = Math.max(1, Math.min(3, S.level)), lv = L > 1 && Math.random() < .25 ? L - 1 : L, k = id + lv;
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
