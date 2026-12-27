'use strict';
// ============================================================
//  CONVERSACIONES EN EL MAPA: guiones con el formato de js/charlas.js, más
//  @id del personaje en la cabecera (el nombre es el que lleva en el mapa)
//  +  otra versión del turno anterior, para que no salga siempre igual; lo que no se escribe se hereda
//  #V id turno   versión nueva para un turno de una conversación de js/charlas.js
//  @palabra dentro de un patrón: un grupo de CHARLA_MAC
//  El progreso se guarda por posición (M1_1…): las nuevas, siempre al final de su nivel.
// ============================================================
const CHARLA_MAC = {
  pide: 'ください|{下|くだ}さい|{願|ねが}い|にします|いただけ|いただき|もらえ|もらい|{欲|ほ}しい|{頼|たの}み',
  si: 'はい|ええ|うん|そうです|もちろん|いいですよ',
  no: 'いいえ|ううん|{結構|けっこう}|{大丈夫|だいじょうぶ}|ません|ない|いらな',
  gracias: 'ありがと|どうも|{助|たす}か|{嬉|うれ}し|{感謝|かんしゃ}',
  perdon: 'すみません|すいません|ごめん|{申|もう}し{訳|わけ}|{失礼|しつれい}|{残念|ざんねん}',
  num: '[0-9一二三四五六七八九十百千]|ひと[つりり]|ふた[つり]|みっつ|よっつ|いつつ|いち|さん[^はがのに]|よん|{全部|ぜんぶ}|はん',
  hora: '[0-9一二三四五六七八九十](?:{時|じ}|{分|ふん}|:)|[いちにさんよごろくなはきゅう]じ|{朝|あさ}|{昼|ひる}|{夕方|ゆうがた}|{夜|よる}|{午前|ごぜん}|{午後|ごご}|{今|いま}',
  dia: '{今日|きょう}|{明日|あした}|{昨日|きのう}|{来週|らいしゅう}|{今週|こんしゅう}|{週末|しゅうまつ}|[月火水木金土日]{曜|よう}|ようび|{今朝|けさ}|{先週|せんしゅう}|いつでも',
  porque: 'から|ので|ため|んです|{理由|りゆう}|おかげ',
};
// conversaciones de js/charlas.js que también se tienen en el mapa
const CHARLA_AT = { C1_1: 'cafe', C1_2: 'yumi', C1_3: 'policia', C2_3: 'aya', C4_3: 'vecina' };
const CHARLAS2_TEXT = `
#C 1 // お{土産|みやげ}を {買|か}う // Comprar un recuerdo // Tendera // Buscas un recuerdo en la calle Nakamise. // @shop1
> いらっしゃいませ。{何|なに}を お{探|さが}しですか。 // Bienvenido. ¿Qué busca?
? Di qué buscas o para quién es el regalo.
= qué buscas :: {土産|みやげ}|プレゼント|{人形|にんぎょう}|お{菓子|かし}|{箸|はし}|{扇子|せんす}|せんべい|{着物|きもの}|{服|ふく}|キーホルダー|{本|ほん}|{茶|ちゃ}|{傘|かさ}|{友|とも}だち|{友達|ともだち}|{母|はは}|{父|ちち}|{家族|かぞく}|{見|み}て|Tシャツ|{皿|さら}|{時計|とけい}
! お{土産|みやげ}を {探|さが}して います。 // Busco un recuerdo.
! {母|はは}の プレゼントが {欲|ほ}しいです。 // Quiero un regalo para mi madre.
~ {菓子|かし}|せんべい|{食|た}べ|{茶|ちゃ} => {食|た}べ{物|もの}は こちらです。おいしいですよ。 // La comida está por aquí. Está rica.
~ => そうですか。この {扇子|せんす}は どうですか。きれいですよ。 // Ya veo. ¿Qué tal este abanico? Es bonito.
+
> こんにちは。だれの お{土産|みやげ}ですか。 // Buenas. ¿Para quién es el recuerdo?
? Di para quién es.
= para quién :: {友|とも}だち|{友達|ともだち}|{母|はは}|{父|ちち}|{家族|かぞく}|{兄|あに}|{姉|あね}|{妹|いもうと}|{弟|おとうと}|{私|わたし}|{自分|じぶん}|{先生|せんせい}|子|こども|このこ|{彼|かれ}|{彼女|かのじょ}|さん|{妻|つま}|{夫|おっと}
! {友達|ともだち}の お{土産|みやげ}です。 // Es para un amigo.
! {家族|かぞく}に あげます。 // Es para mi familia.
~ => いいですね。この {扇子|せんす}は どうですか。きれいですよ。 // Qué bien. ¿Qué tal este abanico? Es bonito.
> {色|いろ}は {赤|あか}と {青|あお}が あります。どちらが いいですか。 // Lo hay en rojo y en azul. ¿Cuál prefiere?
? Elige un color o pregunta si hay otro.
= el color :: {赤|あか}|{青|あお}|{白|しろ}|{黒|くろ}|{緑|みどり}|{黄色|きいろ}|ピンク|{色|いろ}|{両方|りょうほう}|どちら
! {青|あお}い ほうが いいです。 // Prefiero el azul.
! {白|しろ}い {扇子|せんす}は ありますか。 // ¿Tienen abanicos blancos?
~ {赤|あか} => {赤|あか}ですね。{人気|にんき}が ありますよ。 // El rojo. Gusta mucho.
~ {青|あお} => {青|あお}ですね。きれいな {色|いろ}ですよ。 // El azul. Es un color precioso.
~ => すみません。{赤|あか}と {青|あお}だけです。 // Lo siento, solo hay rojo y azul.
> {一|ひと}つ {千円|せんえん}です。いくつ {買|か}いますか。 // Cuestan mil yenes cada uno. ¿Cuántos quiere?
? Di cuántos quieres, o que es caro.
= cuántos o el precio :: @num|{高|たか}い|{安|やす}い
! {二|ふた}つ ください。 // Deme dos.
! ちょっと {高|たか}いですね。{一|ひと}つだけ お{願|ねが}いします。 // Es un poco caro. Solo uno, por favor.
~ {高|たか}い|{安|やす}い => では、{九百円|きゅうひゃくえん}で いいですよ。 // Entonces se lo dejo en novecientos.
~ => ありがとうございます。 // Muchas gracias.
+
> すみません、{赤|あか}も {青|あお}も {大|おお}きいのだけです。{大丈夫|だいじょうぶ}ですか。 // Perdone, tanto el rojo como el azul solo los tengo grandes. ¿Le va bien?
? Di si te va bien o si prefieres uno pequeño.
= si te va bien :: @si|@no|{大|おお}き|{小|ちい}さ|いいです|@pide
! はい、{大丈夫|だいじょうぶ}です。 // Sí, está bien.
! {小|ちい}さいのが {欲|ほ}しいです。 // Quiero uno pequeño.
~ {小|ちい}さ|いいえ => じゃあ、{隣|となり}の {店|みせ}から {持|も}って きますね。 // Pues le traigo uno de la tienda de al lado.
~ => ありがとうございます。{千円|せんえん}です。 // Gracias. Son mil yenes.
> {袋|ふくろ}は いりますか。 // ¿Necesita bolsa?
? Pide una bolsa o di que no hace falta.
= si la quieres :: @si|@no|@pide|いります
! はい、お{願|ねが}いします。 // Sí, por favor.
! いいえ、{大丈夫|だいじょうぶ}です。 // No, no hace falta.
~ いいえ|{大丈夫|だいじょうぶ}|{結構|けっこう}|ません|いらない => わかりました。どうぞ。 // De acuerdo. Aquí tiene.
~ => はい、どうぞ。 // Sí, aquí tiene.
< ありがとうございました。また どうぞ。 // Muchas gracias. Hasta otra.
#C 1 // {動物園|どうぶつえん}の {切符|きっぷ} // Entradas para el zoo // Taquillera // Estás en la taquilla del zoo de Ueno. // @zoo
> こんにちは。{切符|きっぷ}は {何枚|なんまい}ですか。 // Buenas. ¿Cuántas entradas?
? Di cuántas entradas quieres.
= cuántas :: @num|{枚|まい}
! {一枚|いちまい} ください。 // Una, por favor.
! {大人|おとな} {二枚|にまい}、お{願|ねが}いします。 // Dos de adulto, por favor.
~ => はい。{一枚|いちまい} {六百円|ろっぴゃくえん}です。 // Muy bien. Son seiscientos yenes cada una.
+
> こんにちは。{今日|きょう}は {何人|なんにん}で {来|き}ましたか。 // Buenas. ¿Cuántas personas vienen hoy?
? Di cuántos sois.
= cuántos sois :: @num|{人|にん}|だけ
! {三人|さんにん}で {来|き}ました。 // Venimos tres.
! {一人|ひとり}です。 // Vengo solo.
> どの {動物|どうぶつ}を {見|み}たいですか。 // ¿Qué animal quiere ver?
? Di un animal.
= un animal :: パンダ|ライオン|{象|ぞう}|ゾウ|{猿|さる}|サル|{虎|とら}|トラ|キリン|{熊|くま}|{鳥|とり}|{動物|どうぶつ}|ペンギン|{馬|うま}|うさぎ|{犬|いぬ}|{猫|ねこ}|ゴリラ|{全部|ぜんぶ}|{蛇|へび}
! パンダが {見|み}たいです。 // Quiero ver el panda.
! {象|ぞう}が {好|す}きです。 // Me gustan los elefantes.
~ パンダ => パンダは {人気|にんき}ですから、{早|はや}く {行|い}って くださいね。 // El panda gusta mucho; vaya pronto.
~ => いいですね。{入口|いりぐち}の {右|みぎ}に いますよ。 // ¡Qué bien! Está a la derecha de la entrada.
+
> {今日|きょう}は パンダが {休|やす}みです。{大丈夫|だいじょうぶ}ですか。 // Hoy el panda no sale. ¿Le va bien igualmente?
? Di si te importa o qué quieres ver en su lugar.
= tu respuesta :: @si|@no|@perdon|ライオン|{象|ぞう}|{猿|さる}|キリン|{熊|くま}|{鳥|とり}|{動物|どうぶつ}|見|み(?:ま[すし]|た[いらり]|て|る)
! {残念|ざんねん}ですが、{大丈夫|だいじょうぶ}です。 // Qué pena, pero no pasa nada.
! じゃあ、ライオンを {見|み}ます。 // Entonces veré el león.
~ => すみません。ほかの {動物|どうぶつ}は {元気|げんき}ですよ。 // Lo siento. Los demás animales están en forma.
> {地図|ちず}は {日本語|にほんご}と {英語|えいご}が あります。どちらが いいですか。 // Tenemos el mapa en japonés y en inglés. ¿Cuál prefiere?
? Elige el idioma del mapa.
= el idioma :: {日本語|にほんご}|{英語|えいご}|スペイン{語|ご}|{両方|りょうほう}|どちらも|いりません|語|いご|んご
! {日本語|にほんご}の {地図|ちず}を ください。 // El mapa en japonés, por favor.
! {英語|えいご}で お{願|ねが}いします。 // En inglés, por favor.
~ {日本語|にほんご} => すごいですね。どうぞ。 // ¡Impresionante! Aquí tiene.
~ スペイン => すみません、スペイン{語|ご}は ありません。 // Lo siento, en español no hay.
~ => はい、どうぞ。 // Aquí tiene.
> ほかに {質問|しつもん}は ありますか。 // ¿Alguna otra pregunta?
? Pregunta a qué hora cierra o dónde está algo, o di que no tienes.
= tu pregunta :: {何時|なんじ}|どこ|いつ|ありますか|@no|できますか|いくら
! {何時|なんじ}までですか。 // ¿Hasta qué hora está abierto?
! トイレは どこですか。 // ¿Dónde está el baño?
~ {何時|なんじ}|いつ => {午後|ごご} {五時|ごじ}までです。 // Hasta las cinco de la tarde.
~ どこ => あそこの {地図|ちず}の {前|まえ}です。 // Allí, delante de ese plano.
~ いくら => それは {三百円|さんびゃくえん}です。 // Eso son trescientos yenes.
~ => わかりました。 // Muy bien.
< {楽|たの}しんで くださいね。 // ¡Que lo pase bien!
#C 1 // アメ{横|よこ}で {果物|くだもの}を {買|か}う // Fruta en Ameyoko // Vendedora // Una vendedora de Ameyoko te llama a gritos. // @ameya
> いらっしゃい、いらっしゃい！{果物|くだもの}は いかがですか。 // ¡Pasen, pasen! ¿Le apetece fruta?
? Di qué fruta quieres.
= una fruta :: りんご|{林檎|りんご}|みかん|いちご|バナナ|{桃|もも}|ぶどう|メロン|すいか|{果物|くだもの}|{梨|なし}|パイナップル|キウイ|オレンジ|レモン|マンゴー|{柿|かき}|さくらんぼ
! りんごを ください。 // Manzanas, por favor.
! いちごが {食|た}べたいです。 // Quiero comer fresas.
~ => いいね！{今日|きょう}のは とても {甘|あま}いよ。 // ¡Bien! Las de hoy son muy dulces.
+
> いらっしゃい！{果物|くだもの}は {何|なに}が {好|す}き？ // ¡Pase! ¿Qué fruta le gusta?
? Di qué fruta te gusta.
! メロンが {好|す}きです。 // Me gusta el melón.
! {桃|もも}が {大好|だいす}きです。 // Me encantan los melocotones.
> いくつ {買|か}う？ // ¿Cuántas te llevas?
? Di cuántas quieres.
= cuántas :: @num|個|んこ|っこ|にこ|ごこ|ななこ|たくさん|{少|すこ}し
! {三|みっ}つ ください。 // Tres, por favor.
! {五個|ごこ} お{願|ねが}いします。 // Cinco, por favor.
~ => はい！{全部|ぜんぶ}で {六百円|ろっぴゃくえん}ね。 // ¡Marchando! Seiscientos yenes en total.
> もう {一|ひと}つ {買|か}うと、{安|やす}いよ。どう？ // Si te llevas una más, sale barato. ¿Qué tal?
? Acepta la oferta o recházala con educación.
= aceptar o rechazar :: @si|@no|@pide|{買|か}い|もう{一|ひと}つ|いいです
! じゃあ、もう {一|ひと}つ ください。 // Pues deme otra.
! いいえ、{結構|けっこう}です。 // No, gracias.
~ いいえ|{結構|けっこう}|{大丈夫|だいじょうぶ}|ません|いらない => そう？じゃあ、また {今度|こんど}ね。 // ¿Sí? Pues otra vez será.
~ => ありがとう！じゃあ、{七百円|ななひゃくえん}で いいよ。 // ¡Gracias! Pues te lo dejo en setecientos.
+
> すぐ {食|た}べる？{明日|あした} {食|た}べる？ // ¿Te lo comes ahora o mañana?
? Di cuándo lo vas a comer.
= cuándo :: @dia|@hora|すぐ|{後|あと}で|{食|た}べ
! {今日|きょう} {食|た}べます。 // Me lo como hoy.
! {明日|あした}の {朝|あさ} {食|た}べます。 // Me lo como mañana por la mañana.
~ {明日|あした}|{後|あと} => じゃあ、こっちの {少|すこ}し {硬|かた}いのが いいね。 // Entonces mejor estas, que están un poco duras.
~ => じゃあ、これだね。{今|いま}が {一番|いちばん} おいしいよ。 // Pues estas: están en su mejor momento.
> {日本語|にほんご}、{上手|じょうず}だね！どこで {勉強|べんきょう}したの？ // ¡Qué bien hablas japonés! ¿Dónde lo has aprendido?
? Di dónde o cómo estudias japonés.
= dónde o cómo :: {学校|がっこう}|{家|いえ}|うち|{大学|だいがく}|{一人|ひとり}|ゲーム|アプリ|{本|ほん}|インターネット|{先生|せんせい}|{日本|にほん}|{国|くに}|スペイン|アニメ|{友|とも}だち|{友達|ともだち}|で{勉強|べんきょう}|{独学|どくがく}
! うちで {勉強|べんきょう}して います。 // Estudio en casa.
! ゲームで {勉強|べんきょう}しました。 // Aprendí con un juego.
~ => へえ、すごいね！がんばって！ // ¡Vaya, qué bien! ¡Ánimo!
< ありがとう！また {来|き}てね！ // ¡Gracias! ¡Vuelve!
#C 1 // カメラを {探|さが}す // Buscar una cámara // Dependiente // En una tienda de electrónica de Akihabara, un dependiente se te acerca. // @electro
> いらっしゃいませ。{何|なに}か お{探|さが}しですか。 // Bienvenido. ¿Busca algo?
? Di que buscas una cámara u otro aparato.
= el aparato :: カメラ|パソコン|コンピューター|{電話|でんわ}|スマホ|テレビ|イヤホン|{時計|とけい}|ゲーム|{電池|でんち}|{辞書|じしょ}|ケーブル|ラジオ|タブレット|ヘッドホン|マウス
! カメラを {探|さが}して います。 // Busco una cámara.
! {新|あたら}しい パソコンが {欲|ほ}しいです。 // Quiero un ordenador nuevo.
~ => はい、こちらに たくさん ありますよ。 // Sí, aquí tenemos muchos.
> {大|おお}きいのと {小|ちい}さいのと、どちらが いいですか。 // ¿Lo prefiere grande o pequeño?
? Di cómo lo quieres.
= cómo lo quieres :: {大|おお}き|{小|ちい}さ|{軽|かる}|{安|やす}|{新|あたら}し|{便利|べんり}|どちら|{簡単|かんたん}|いい
! {小|ちい}さいのが いいです。 // Lo prefiero pequeño.
! {軽|かる}くて {安|やす}いのが いいです。 // Quiero uno ligero y barato.
~ => では、これは どうですか。とても {人気|にんき}です。 // ¿Qué tal este? Gusta mucho.
+
> {何|なに}に {使|つか}いますか。 // ¿Para qué lo va a usar?
? Di para qué lo quieres.
= para qué :: {旅行|りょこう}|{仕事|しごと}|{勉強|べんきょう}|{写真|しゃしん}|{使|つか}い|{学校|がっこう}|ゲーム|{音楽|おんがく}|{撮|と}り|{家|いえ}|{毎日|まいにち}|見|み(?:ま[すし]|た[いらり]|て|る)|プレゼント|{趣味|しゅみ}
! {旅行|りょこう}で {使|つか}います。 // Lo usaré en los viajes.
! {仕事|しごと}と {勉強|べんきょう}に {使|つか}います。 // Lo usaré para trabajar y estudiar.
~ {旅行|りょこう}|{写真|しゃしん} => では、これは どうですか。{小|ちい}さくて {軽|かる}いですよ。 // ¿Qué tal este? Es pequeño y ligero.
~ => では、これは どうですか。{使|つか}い{方|かた}が {簡単|かんたん}ですよ。 // ¿Qué tal este? Es fácil de usar.
> {三万円|さんまんえん}です。どうですか。 // Cuesta treinta mil yenes. ¿Qué le parece?
? Di qué te parece el precio o pregunta si hay otro más barato.
= el precio :: {高|たか}|{安|やす}|いい|{円|えん}|買|か(?:い[また]|う|った|って|おう)|@pide|{値段|ねだん}
! ちょっと {高|たか}いです。もっと {安|やす}いのは ありますか。 // Es un poco caro. ¿Hay alguno más barato?
! {安|やす}いですね。これを ください。 // ¡Qué barato! Me lo llevo.
~ {高|たか}|{安|やす}いの|もっと => では、こちらは {一万五千円|いちまんごせんえん}です。 // Entonces, este son quince mil yenes.
~ => ありがとうございます。いい {買|か}い{物|もの}ですよ。 // Gracias. Es una buena compra.
+
> {店|みせ}に あるのは、これが {最後|さいご}です。 // Es el último que nos queda en la tienda.
? Decide: te lo quedas, te lo piensas o preguntas por otro.
= tu decisión :: 買|か(?:い[また]|う|った|って|おう)|@pide|{考|かんが}|@no|これ|{他|ほか}|ほか|また|ちょっと
! じゃあ、これを {買|か}います。 // Entonces me lo llevo.
! すみません、ちょっと {考|かんが}えます。 // Perdone, me lo voy a pensar.
~ {考|かんが}|また|ちょっと|ません => わかりました。{今日|きょう}の {夜|よる}まで {待|ま}ちますよ。 // De acuerdo. Se lo guardo hasta esta noche.
~ => ありがとうございます。 // Muchas gracias.
> カードと {現金|げんきん}と、どちらで {払|はら}いますか。 // ¿Paga con tarjeta o en efectivo?
? Di cómo pagas, o que hoy no compras.
= el pago :: カード|{現金|げんきん}|スマホ|{電子|でんし}マネー|{買|か}いません|また|{円|えん}
! カードで お{願|ねが}いします。 // Con tarjeta, por favor.
! {現金|げんきん}で {払|はら}います。 // Pago en efectivo.
~ {買|か}いません|また => そうですか。また {来|き}て くださいね。 // Entiendo. Vuelva cuando quiera.
~ => はい、ありがとうございます。 // Muy bien, gracias.
< ありがとうございました。 // Muchas gracias.
#C 1 // {電車|でんしゃ}に {乗|の}る // Qué tren coger // Jefe de estación // Shinjuku es enorme y no encuentras tu tren. // @ekiin
> はい、どう しましたか。 // Sí, ¿qué ocurre?
? Di adónde quieres ir y pregunta qué tren es.
= adónde vas :: [へに]{行|い}|まで|{東京|とうきょう}|{渋谷|しぶや}|{上野|うえの}|{浅草|あさくさ}|{京都|きょうと}|{空港|くうこう}|{駅|えき}|{横浜|よこはま}|{箱根|はこね}
= la pregunta :: どれ|どの|どこ|{何番|なんばん}|{何線|なにせん}|{教|おし}え|{何|なん}ですか|{何|なに}に|ですか|ますか|たいです|たいんです
! {渋谷|しぶや}へ {行|い}きたいです。どの {電車|でんしゃ}ですか。 // Quiero ir a Shibuya. ¿Qué tren es?
! {上野|うえの}まで {行|い}きます。{何番線|なんばんせん}ですか。 // Voy hasta Ueno. ¿Qué andén es?
~ => {緑|みどり}の {電車|でんしゃ}です。{十四番線|じゅうよんばんせん}ですよ。 // Es el tren verde, en el andén catorce.
> {切符|きっぷ}は もう {買|か}いましたか。 // ¿Ya ha comprado el billete?
? Di si ya lo tienes o pregunta dónde se compra.
= el billete :: @si|まだ|買|か(?:い[また]|う|った|って|おう)|カード|どこ|いいえ|{持|も}って|あります|スイカ|Suica
! はい、もう {買|か}いました。 // Sí, ya lo he comprado.
! まだです。どこで {買|か}いますか。 // Todavía no. ¿Dónde se compra?
~ まだ|どこ|いいえ|ません => あそこの {機械|きかい}で {買|か}って ください。 // Cómprelo en aquella máquina.
~ => では、{大丈夫|だいじょうぶ}です。 // Entonces, todo bien.
+
> {大|おお}きい {荷物|にもつ}ですね。エレベーターを {使|つか}いますか。 // Lleva mucho equipaje. ¿Quiere usar el ascensor?
? Di si lo necesitas o pregunta dónde está.
= el ascensor :: @si|@no|どこ|{使|つか}い|エレベーター|{階段|かいだん}|@pide
! はい。エレベーターは どこですか。 // Sí. ¿Dónde está el ascensor?
! いいえ、{階段|かいだん}で {大丈夫|だいじょうぶ}です。 // No, voy por la escalera.
~ いいえ|{階段|かいだん}|{大丈夫|だいじょうぶ}|{結構|けっこう} => わかりました。{気|き}を つけて ください。 // De acuerdo. Tenga cuidado.
~ => あの {店|みせ}の {隣|となり}に あります。 // Está al lado de aquella tienda.
> {次|つぎ}の {電車|でんしゃ}は {三時|さんじ} {十分|じゅっぷん}です。 // El próximo tren sale a las tres y diez.
? Pregunta cuánto se tarda o a qué hora llega.
= la pregunta :: どのくらい|どれくらい|{何分|なんぷん}|{何時|なんじ}|かかり|{着|つ}き|{時間|じかん}|どのぐらい|どれぐらい
! {何分|なんぷん} かかりますか。 // ¿Cuántos minutos tarda?
! {何時|なんじ}に {着|つ}きますか。 // ¿A qué hora llega?
~ {何時|なんじ} => {三時半|さんじはん}ごろ {着|つ}きます。 // Llega hacia las tres y media.
~ => {二十分|にじゅっぷん}ぐらいです。 // Unos veinte minutos.
+
> すみません、{今|いま}、{電車|でんしゃ}が {止|と}まって います。 // Lo siento, ahora los trenes están parados.
? Pregunta por qué, cuánto hay que esperar o si hay autobús.
= la pregunta :: どうして|なぜ|{何分|なんぷん}|どのくらい|どれくらい|いつ|バス|タクシー|{何時|なんじ}|{待|ま}ち
! {何分|なんぷん}ぐらい {待|ま}ちますか。 // ¿Cuántos minutos hay que esperar?
! バスは ありますか。 // ¿Hay autobús?
~ どうして|なぜ => {強|つよ}い {風|かぜ}の せいです。すみません。 // Es por el viento fuerte. Disculpe.
~ バス|タクシー => はい、{駅|えき}の {前|まえ}から {出|で}ます。 // Sí, salen de delante de la estación.
~ => {三十分|さんじゅっぷん}ぐらいだと {思|おも}います。 // Creo que una media hora.
> ほかに {何|なに}か ありますか。 // ¿Necesita algo más?
? Da las gracias, o pregunta otra cosa.
= gracias o pregunta :: @gracias|@no|どこ|ですか|ますか
! いいえ、ありがとうございました。 // No, muchas gracias.
! トイレは どこですか。 // ¿Dónde está el baño?
~ どこ|ですか|ますか => あそこに {地図|ちず}が ありますから、{見|み}て ください。 // Allí hay un plano, mírelo.
~ => いいえ、どういたしまして。 // De nada.
< {気|き}を つけて {行|い}って ください。 // Vaya con cuidado.
#C 1 // ラーメン{屋|や}で // En el ramen // Cocinero de ramen // Te sientas en la barra de un ramen de Shinjuku. // @ramen
> いらっしゃい！{何|なに}に しますか。 // ¡Bienvenido! ¿Qué va a ser?
? Pide un ramen.
= el plato :: ラーメン|{味噌|みそ}|{醤油|しょうゆ}|{塩|しお}|とんこつ|{豚骨|とんこつ}|{餃子|ぎょうざ}|ご{飯|はん}|つけ{麺|めん}|{麺|めん}|チャーハン|おすすめ
= pedirlo :: @pide|{一|ひと}つ|です
! {醤油|しょうゆ}ラーメンを {一|ひと}つ ください。 // Un ramen de soja, por favor.
! {味噌|みそ}ラーメンに します。 // Tomaré el ramen de miso.
~ => はい、ラーメン {一丁|いっちょう}！ // ¡Marchando un ramen!
+
> いらっしゃい！{今日|きょう}は {味噌|みそ}と {塩|しお}が ありますよ。 // ¡Bienvenido! Hoy hay de miso y de sal.
? Elige uno y pídelo.
> {卵|たまご}や {肉|にく}は {入|い}れますか。 // ¿Le pongo huevo o carne?
? Di qué quieres dentro y qué no.
= qué le pones :: {卵|たまご}|{玉子|たまご}|{肉|にく}|{野菜|やさい}|ねぎ|のり|{両方|りょうほう}|{全部|ぜんぶ}|@no|チャーシュー
! {卵|たまご}を {入|い}れて ください。 // Póngale huevo.
! {肉|にく}は {食|た}べません。{野菜|やさい}を お{願|ねが}いします。 // No como carne. Verdura, por favor.
~ {食|た}べません|ない|いりません|{入|い}れないで => はい、わかりました。 // Muy bien, entendido.
~ => はい、ありがとう！ // ¡Hecho, gracias!
+
> {辛|から}いのは {大丈夫|だいじょうぶ}ですか。 // ¿Le va bien el picante?
? Di si te gusta el picante.
= el picante :: @si|@no|{好|す}き|{嫌|きら}い|{苦手|にがて}|{辛|から}|{少|すこ}し
! {辛|から}いのは {大好|だいす}きです。 // Me encanta el picante.
! {辛|から}いのは ちょっと {苦手|にがて}です。 // El picante no lo llevo muy bien.
~ {苦手|にがて}|{嫌|きら}い|ない|ません|いいえ => じゃあ、{辛|から}くない ラーメンに しますね。 // Entonces se lo hago sin picante.
~ {少|すこ}し => じゃあ、{少|すこ}しだけ {入|い}れますね。 // Pues le pongo solo un poco.
~ => じゃあ、たくさん {入|い}れますよ！ // ¡Pues le pongo mucho!
> はい、どうぞ！{熱|あつ}いですよ。{味|あじ}は どうですか。 // ¡Aquí tiene! Quema. ¿Qué tal está?
? Di qué te parece.
= tu opinión :: おいし|{美味|おい}し|うま|{熱|あつ}|{好|す}き|{辛|から}|いい|{最高|さいこう}|しょっぱ|まず
! とても おいしいです！ // ¡Está buenísimo!
! {熱|あつ}いですが、おいしいです。 // Quema, pero está rico.
~ まず|くない|しょっぱ => そうですか。{次|つぎ}は もっと がんばります。 // Vaya. La próxima vez me esforzaré más.
~ => ありがとう！うれしいですね。 // ¡Gracias! Me alegro.
> お{水|みず}は いりますか。 // ¿Quiere agua?
? Pide agua u otra cosa, o pide la cuenta.
= qué quieres :: @si|@no|@pide|{水|みず}|{会計|かいけい}|いくら|ビール|{茶|ちゃ}
! はい、お{水|みず}を ください。 // Sí, agua, por favor.
! いいえ。お{会計|かいけい}を お{願|ねが}いします。 // No. La cuenta, por favor.
~ {会計|かいけい}|いくら => はい、{九百円|きゅうひゃくえん}です。 // Son novecientos yenes.
~ => はい、どうぞ。ゆっくり {食|た}べて くださいね。 // Tenga. Coma tranquilo.
< ありがとう！また {来|き}て ください！ // ¡Gracias! ¡Vuelva pronto!
#C 1 // クレープを {食|た}べる // Un crep en Takeshita // Vendedor de creps // Hay una cola enorme en la calle Takeshita, y por fin te toca. // @crepero
> いらっしゃいませ！{何|なに}が いいですか。 // ¡Bienvenido! ¿Qué le pongo?
? Pide un crep con algo dentro.
= el relleno :: いちご|チョコ|バナナ|クリーム|アイス|チーズ|{卵|たまご}|{果物|くだもの}|クレープ|ハム|{抹茶|まっちゃ}|キャラメル|ツナ
! いちごの クレープを ください。 // Un crep de fresa, por favor.
! チョコと バナナが いいです。 // De chocolate y plátano.
~ => はい！ありがとうございます。 // ¡Muy bien, gracias!
+
> いらっしゃいませ！すみません、{今日|きょう}は いちごが もう ありません。 // ¡Bienvenido! Perdone, hoy ya no quedan fresas.
? Pide otra cosa.
! じゃあ、チョコの クレープを ください。 // Entonces, un crep de chocolate.
! バナナと クリームに します。 // Tomaré plátano y nata.
> アイスクリームも {入|い}れますか。 // ¿Le pongo también helado?
? Acepta o recházalo.
= tu respuesta :: @si|@no|@pide|いいです|{入|い}れ
! はい、{入|い}れて ください。 // Sí, póngamelo.
! いいえ、いりません。 // No, no quiero.
~ @no => わかりました。{五百円|ごひゃくえん}です。 // De acuerdo. Son quinientos yenes.
~ => ありがとうございます。{六百円|ろっぴゃくえん}です。 // Gracias. Son seiscientos yenes.
+
> ここで {食|た}べますか。{歩|ある}きながら {食|た}べますか。 // ¿Se lo come aquí o andando?
? Di dónde te lo vas a comer.
= dónde :: ここ|{歩|ある}|{公園|こうえん}|{外|そと}|あそこ|{食|た}べ|{持|も}ち{帰|かえ}り
! ここで {食|た}べます。 // Me lo como aquí.
! {公園|こうえん}で {食|た}べます。 // Me lo como en el parque.
~ {歩|ある} => すみません、この {道|みち}は {人|ひと}が {多|おお}いですから、{気|き}を つけて くださいね。 // Tenga cuidado, que en esta calle hay mucha gente.
~ => わかりました。{六百円|ろっぴゃくえん}です。 // Muy bien. Son seiscientos yenes.
> {原宿|はらじゅく}には よく {来|き}ますか。 // ¿Viene mucho por Harajuku?
? Di si vienes a menudo o si es la primera vez.
= con qué frecuencia :: よく|{初|はじ}めて|{時々|ときどき}|ときどき|{毎|まい}|{回|かい}|@si|@no|あまり|度|[ちにん]ど
! いいえ、{初|はじ}めてです。 // No, es la primera vez.
! {時々|ときどき} {来|き}ます。 // Vengo a veces.
~ {初|はじ}めて => そうですか。{楽|たの}しい {町|まち}ですよ。 // ¿Ah, sí? Es un barrio divertido.
~ => いいですね。この {町|まち}、{楽|たの}しいですよね。 // ¡Qué bien! Es un barrio divertido, ¿verdad?
> はい、できました！どうぞ。 // ¡Listo! Aquí tiene.
? Da las gracias o di que tiene buena pinta.
= gracias o un comentario :: @gracias|おいしそう|いただきます|きれい|かわいい|{大|おお}き|すご
! ありがとうございます。おいしそうですね。 // Gracias. ¡Qué buena pinta!
! わあ、{大|おお}きいですね！ // ¡Hala, qué grande!
~ => {早|はや}く {食|た}べて くださいね。アイスは すぐに なくなりますよ。 // Cómaselo pronto, que el helado dura poco.
< ありがとうございました！ // ¡Muchas gracias!
#C 1 // {駅|えき}で {話|はな}す // Charlar con una viajera // Turista de Kioto // Una viajera hace fotos a la estación de Tokio y te sonríe. // @postal
> こんにちは。きれいな {駅|えき}ですね。 // Hola. Qué estación tan bonita, ¿verdad?
? Saluda y dale la razón o di qué te parece.
= tu comentario :: そうです|きれい|{綺麗|きれい}|{古|ふる}|{大|おお}き|いい|{好|す}き|すてき|{有名|ゆうめい}|はい|ええ|{赤|あか}
! こんにちは。そうですね。とても きれいです。 // Hola. Sí, es muy bonita.
! はい、{大|おお}きくて {古|ふる}い {駅|えき}ですね。 // Sí, es una estación grande y antigua.
~ => ええ。{私|わたし}は {京都|きょうと}から {来|き}ました。 // Sí. Yo vengo de Kioto.
+
> すみません、{写真|しゃしん}を {撮|と}って くださいませんか。 // Perdona, ¿me harías una foto?
? Acepta, o discúlpate si no puedes.
= tu respuesta :: @si|いい|@perdon|どうぞ|わかりました|{撮|と}り
! はい、いいですよ。 // Sí, claro.
! もちろんです。{撮|と}りますよ。 // Por supuesto. ¡La hago!
~ @perdon => そうですか。{大丈夫|だいじょうぶ}です。{私|わたし}は {京都|きょうと}から {来|き}ました。 // Ah, no pasa nada. Yo vengo de Kioto.
~ => ありがとうございます！{私|わたし}は {京都|きょうと}から {来|き}ました。 // ¡Gracias! Yo vengo de Kioto.
> {京都|きょうと}へ {行|い}ったことが ありますか。 // ¿Has estado en Kioto?
? Di si has estado o si quieres ir.
= tu experiencia :: @si|@no|まだ|{行|い}き|{行|い}った|{行|い}って|{一度|いちど}|{回|かい}
! いいえ、まだです。{行|い}きたいです。 // No, todavía no. Quiero ir.
! はい、{去年|きょねん} {行|い}きました。 // Sí, fui el año pasado.
~ まだ|@no|たい => ぜひ {来|き}て ください。{春|はる}が きれいですよ。 // Tienes que venir. En primavera es precioso.
~ => そうですか！うれしいです。 // ¡No me digas! Me alegro.
> {東京|とうきょう}は {何|なに}が おもしろいですか。 // ¿Qué hay interesante en Tokio?
? Recomienda un sitio o algo que hacer.
= tu recomendación :: {浅草|あさくさ}|{渋谷|しぶや}|{上野|うえの}|{秋葉原|あきはばら}|{新宿|しんじゅく}|{原宿|はらじゅく}|{公園|こうえん}|{寺|てら}|{神社|じんじゃ}|{買|か}い{物|もの}|{食|た}べ|ラーメン|{店|みせ}|タワー|スカイツリー|{美術館|びじゅつかん}|{動物園|どうぶつえん}|{町|まち}|{全部|ぜんぶ}|{人|ひと}
! {浅草|あさくさ}が おもしろいです。 // Asakusa es interesante.
! {上野|うえの}の {公園|こうえん}が {好|す}きです。 // Me gusta el parque de Ueno.
~ => いいですね。{明日|あした} {行|い}きます。 // ¡Qué bien! Iré mañana.
+
> {私|わたし}は {明日|あした} {帰|かえ}ります。あなたは いつまで {日本|にほん}に いますか。 // Yo vuelvo mañana. ¿Tú hasta cuándo estás en Japón?
? Di hasta cuándo te quedas.
= hasta cuándo :: まで|{来|らい}|@dia|{月|がつ}|住|すんで|すみま|すむ|{年|ねん}|{週間|しゅうかん}|わかりません|{日|にち}|ずっと
! {来週|らいしゅう}まで います。 // Estoy hasta la semana que viene.
! {東京|とうきょう}に {住|す}んで います。 // Vivo en Tokio.
~ 住|すんで|すみま|すむ|ずっと => そうですか。いいですね！ // ¿Ah, sí? ¡Qué suerte!
~ => そうですか。{楽|たの}しい {旅行|りょこう}を！ // ¿Ah, sí? ¡Que tengas buen viaje!
> あ、{電車|でんしゃ}の {時間|じかん}です。 // Ay, es la hora de mi tren.
? Despídete.
= una despedida :: さようなら|さよなら|{気|き}をつけ|また|{元気|げんき}|じゃあ|バイバイ|{楽|たの}し|では
! {気|き}を つけて ください。さようなら。 // Que tenga buen viaje. Adiós.
! じゃあ、また {会|あ}いましょう。 // Bueno, ¡a ver si nos vemos!
~ => ありがとう。お{元気|げんき}で！ // Gracias. ¡Cuídate!
< さようなら！ // ¡Adiós!
#C 1 // パン{屋|や}で // En la panadería // Panadero // Huele a pan recién hecho en Kichijōji. // @panaderia
> いらっしゃいませ。{今|いま}、メロンパンが できましたよ。 // Bienvenido. Acaban de salir los melonpan.
? Pide pan: di cuál y cuántos.
= el pan :: パン|サンド|ケーキ|クロワッサン|これ|それ|ドーナツ
= cuántos o pedirlo :: @num|@pide
! メロンパンを {二|ふた}つ ください。 // Dos melonpan, por favor.
! その パンを {一|ひと}つ お{願|ねが}いします。 // Uno de esos panes, por favor.
~ => はい。{温|あたた}かいですよ。 // Tenga. Están calentitos.
+
> いらっしゃいませ。{甘|あま}い パンと {甘|あま}くない パンが あります。 // Bienvenido. Tenemos pan dulce y pan normal.
? Pide el que quieras.
! {甘|あま}い パンを {一|ひと}つ ください。 // Un pan dulce, por favor.
! {甘|あま}くない パンを {三|みっ}つ お{願|ねが}いします。 // Tres panes de los normales, por favor.
~ => はい、わかりました。 // Muy bien.
> {飲|の}み{物|もの}は どうですか。 // ¿Y para beber?
? Pide algo de beber o di que no.
= la bebida o que no :: コーヒー|{紅茶|こうちゃ}|{茶|ちゃ}|{水|みず}|ジュース|{牛乳|ぎゅうにゅう}|ミルク|@no
! {牛乳|ぎゅうにゅう}を ください。 // Leche, por favor.
! いいえ、パンだけです。 // No, solo el pan.
~ いいえ|{結構|けっこう}|{大丈夫|だいじょうぶ}|ません|だけ => わかりました。 // De acuerdo.
~ => はい、ありがとうございます。 // Muy bien, gracias.
> {毎朝|まいあさ}、{何|なに}を {食|た}べますか。 // ¿Qué desayuna usted cada mañana?
? Cuéntale qué desayunas.
= qué desayunas :: パン|ご{飯|はん}|{卵|たまご}|{果物|くだもの}|{食|た}べ|コーヒー|ヨーグルト|{何|なに}も|シリアル|{飲|の}み|{味噌汁|みそしる}
! パンと {卵|たまご}を {食|た}べます。 // Tomo pan y huevos.
! {朝|あさ}は {何|なに}も {食|た}べません。 // Por la mañana no como nada.
~ {食|た}べません|{何|なに}も|{食|た}べない => そうですか。{朝|あさ}ごはんは {大切|たいせつ}ですよ。 // Vaya. El desayuno es importante, ¿eh?
~ => いいですね。{私|わたし}は {毎日|まいにち} パンです。 // ¡Qué bien! Yo, pan todos los días.
+
> この {店|みせ}は {朝|あさ} {六時|ろくじ}からです。{何時|なんじ}に {起|お}きますか。 // Abrimos a las seis. ¿Usted a qué hora se levanta?
? Di a qué hora te levantas.
= la hora :: @hora|時|(?:いち|に|さん|よ|ご|ろく|しち|はち|く|じゅう)じ|{早|はや}|{遅|おそ}
! {七時|しちじ}に {起|お}きます。 // Me levanto a las siete.
! {八時半|はちじはん}ごろ {起|お}きます。 // Me levanto sobre las ocho y media.
~ => そうですか。{私|わたし}は {四時|よじ}に {起|お}きます。 // ¿Ah, sí? Yo me levanto a las cuatro.
> {全部|ぜんぶ}で {五百円|ごひゃくえん}です。 // Son quinientos yenes en total.
? Paga: di «aquí tiene», o pregunta si aceptan tarjeta.
= pagar :: はい|どうぞ|カード|{円|えん}|これで|{願|ねが}い|{現金|げんきん}
! はい、どうぞ。 // Aquí tiene.
! カードは {使|つか}えますか。 // ¿Aceptan tarjeta?
~ カード => はい、{使|つか}えますよ。 // Sí, sin problema.
~ => ありがとうございます。 // Muchas gracias.
< また {来|き}て くださいね。 // Vuelva pronto.
#C 1 // {子供|こども}と {話|はな}す // Hablar con un niño // Niño // Un niño de Asakusa te mira con curiosidad. Con los niños se habla sin です ni ます. // @kid1 // casual
> ねえねえ、{名前|なまえ}は？ぼくは ゆうた！ // ¡Oye, oye! ¿Cómo te llamas? ¡Yo soy Yūta!
? Dile tu nombre.
= tu nombre :: だよ|です|{名前|なまえ}|[はわ].+|だ$|よろしく|って
! {私|わたし}は マリアだよ。 // Yo soy María.
! ぼくは ダニエル。よろしくね。 // Yo soy Daniel. Encantado.
~ => へえ、いい {名前|なまえ}だね！ // ¡Anda, qué nombre tan chulo!
+
> ねえねえ、{何歳|なんさい}？ぼくは {七歳|ななさい}！ // ¡Oye, oye! ¿Cuántos años tienes? ¡Yo, siete!
? Dile tu edad o que es un secreto.
= tu edad :: {歳|さい}|{才|さい}|[0-9一二三四五六七八九十]|{秘密|ひみつ}|はたち|{内緒|ないしょ}
! {二十五歳|にじゅうごさい}だよ。 // Tengo veinticinco.
! {秘密|ひみつ}だよ。 // Es un secreto.
~ {秘密|ひみつ}|{内緒|ないしょ} => えー！ずるい！ // ¡Jo! ¡No vale!
~ => へえ、{大人|おとな}だね！ // ¡Hala, qué mayor!
> {犬|いぬ}と {猫|ねこ}と、どっちが {好|す}き？ // ¿Qué te gusta más, los perros o los gatos?
? Elige.
= cuál prefieres :: {犬|いぬ}|{猫|ねこ}|どっち|{両方|りょうほう}|{鳥|とり}
! {犬|いぬ}が {好|す}き。 // Me gustan los perros.
! {猫|ねこ}の ほうが {好|す}きだよ。 // Me gustan más los gatos.
~ {犬|いぬ} => ぼくも！うちに {犬|いぬ}が いるよ。 // ¡A mí también! En casa tenemos un perro.
~ => そっか。ぼくは {犬|いぬ}が {好|す}き！ // Ah. ¡A mí me gustan los perros!
+
> {日本|にほん}の アニメ、{好|す}き？ // ¿Te gusta el anime?
? Di si te gusta o cuál ves.
= si te gusta :: {好|す}き|うん|ううん|見|み(?:ま[すし]|た[いらり]|て|る)|あまり|はい|{嫌|きら}い|アニメ
! うん、{大好|だいす}き！ // Sí, ¡me encanta!
! あまり {見|み}ない。 // No veo mucho.
~ あまり|ううん|ない|{嫌|きら}い => えー！おもしろいのに！ // ¡Jo! ¡Con lo divertido que es!
~ => ぼくも！いっしょに {見|み}よう！ // ¡Y a mí! ¡Vamos a verlo juntos!
> いっしょに {遊|あそ}ぼう！{何|なに}を する？ // ¡Vamos a jugar! ¿A qué?
? Propón un juego o di que no puedes.
= tu propuesta :: サッカー|ゲーム|かくれんぼ|おに|ボール|{遊|あそ}|しよう|ごめん|{野球|やきゅう}|{時間|じかん}|{折|お}り{紙|がみ}|{後|あと}で|絵|え[がをの]|{走|はし}|トランプ|カード
! サッカーを しよう！ // ¡Vamos a jugar al fútbol!
! ごめんね。{今|いま}、{時間|じかん}が ない。 // Perdona, ahora no tengo tiempo.
~ ごめん|ない|{後|あと}で => そっか。じゃあ、{今度|こんど}ね！ // Bueno. ¡Pues otro día!
~ => やった！{行|い}こう！ // ¡Bien! ¡Vamos!
> あ、お{母|かあ}さんが {呼|よ}んで いる。 // Ah, me llama mi madre.
? Despídete.
= una despedida :: バイバイ|また|じゃあ|じゃね|さよなら|さようなら|{楽|たの}し|{気|き}をつけ
! じゃあ、またね！ // ¡Hasta luego!
! バイバイ。{楽|たの}しかったよ。 // Adiós. Ha sido divertido.
~ => バイバイ！また {遊|あそ}ぼうね！ // ¡Adiós! ¡Volvemos a jugar!
< またね！ // ¡Hasta luego!
#C 2 // {美容院|びよういん}で // En la peluquería // Estilista // Tienes cita en una peluquería de Shibuya. // @estilista
> こんにちは。{今日|きょう}は どう しますか。 // Hola. ¿Qué vamos a hacer hoy?
? Explica qué quieres: cortar, teñir, dejarlo más corto…
= qué quieres hacerte :: 切|き(?:って|り[また]|る)|カット|{短|みじか}く|{染|そ}め|パーマ|{長|なが}|{色|いろ}|{髪|かみ}|シャンプー|{同|おな}じ
! {少|すこ}し {短|みじか}く {切|き}って ください。 // Córtemelo un poco.
! {髪|かみ}を {茶色|ちゃいろ}に {染|そ}めたいです。 // Quiero teñirme el pelo de castaño.
~ {染|そ}め|{色|いろ} => いいですね。きっと {似合|にあ}いますよ。 // ¡Bien! Seguro que le queda genial.
~ => わかりました。 // De acuerdo.
+
> こんにちは。ご{予約|よやく}の お{客様|きゃくさま}ですか。 // Hola. ¿Tiene cita?
? Di a qué hora tienes la cita, o pregunta si se puede sin ella.
= la cita :: {予約|よやく}|時|(?:いち|に|さん|よ|ご|ろく|しち|はち|く|じゅう)じ|@si|ていません|{予約|よやく}な|いいですか
! はい、{三時|さんじ}に {予約|よやく}しました。 // Sí, reservé a las tres.
! {予約|よやく}して いませんが、{大丈夫|だいじょうぶ}ですか。 // No tengo cita, ¿pasa algo?
~ いませ|ありませ|ない => {大丈夫|だいじょうぶ}ですよ。{少|すこ}し お{待|ま}ちください。 // No pasa nada. Espere un poco.
~ => お{待|ま}ちして いました。こちらへ どうぞ。 // Le esperábamos. Por aquí.
> どのくらい {切|き}りますか。 // ¿Cuánto corto?
? Di cuánto, o enseña una foto.
= cuánto :: {センチ|せんち}|cm|{少|すこ}し|だけ|{写真|しゃしん}|{肩|かた}|{耳|みみ}|{短|みじか}|ちょっと|ぐらい|くらい|{半分|はんぶん}|{任|まか}せ
! {三|さん}センチぐらい {切|き}って ください。 // Corte unos tres centímetros.
! この {写真|しゃしん}みたいに して ください。 // Déjemelo como en esta foto.
~ {写真|しゃしん} => わあ、すてきですね。やって みましょう。 // ¡Qué bonito! Vamos a ello.
~ => わかりました。{切|き}りすぎないように しますね。 // De acuerdo. Tendré cuidado de no cortar demasiado.
> お{休|やす}みの {日|ひ}は、{何|なに}を して いるんですか。 // ¿Qué suele hacer los días libres?
? Charla un poco: cuenta qué haces.
= qué haces :: たり|見|み(?:ま[すし]|た[いらり]|て|る)|読|よ(?:み[また]|む|んだ|んで)|行|い(?:き[また]|く|った|って|こう|け[まるば])|{作|つく}|寝|ね(?:ま[すし]|て|る)|{勉強|べんきょう}|聞|き(?:き[また]|く|い[たて])|{遊|あそ}|会|あ(?:い[また]|う|った|って)|して|します|{出|で}かけ|{料理|りょうり}|{散歩|さんぽ}
! {映画|えいが}を {見|み}たり、{本|ほん}を {読|よ}んだり して います。 // Veo películas, leo…
! {友達|ともだち}と {出|で}かける ことが {多|おお}いです。 // Suelo salir con los amigos.
~ => へえ、いいですね。{私|わたし}は {寝|ね}て ばかりです。 // ¡Qué bien! Yo no hago más que dormir.
+
> {日本|にほん}の {生活|せいかつ}には もう {慣|な}れましたか。 // ¿Ya se ha acostumbrado a la vida en Japón?
? Di si te has acostumbrado y qué te cuesta.
= si te has acostumbrado :: {慣|な}れ|まだ|{難|むずか}し|@si|{大変|たいへん}|{楽|たの}し|{時々|ときどき}
! はい、だいぶ {慣|な}れました。 // Sí, ya bastante.
! まだです。{漢字|かんじ}が {難|むずか}しいです。 // Todavía no. Los kanji son difíciles.
~ まだ|{難|むずか}し|{大変|たいへん} => そうですよね。{無理|むり}しないで くださいね。 // Claro. No se agobie.
~ => それは よかったです。{安心|あんしん}しました。 // Me alegro. Me quedo tranquilo.
> はい、できました。いかがですか。 // Listo. ¿Qué le parece?
? Di qué te parece, o pide un retoque.
= tu opinión :: いい|{好|す}き|すてき|{気|き}に{入|い}|きれい|もう{少|すこ}し|もうちょっと|@gracias|{軽|かる}く|{短|みじか}
! とても いいです。{気|き}に {入|い}りました。 // Muy bien. Me gusta.
! {前髪|まえがみ}を もう {少|すこ}し {短|みじか}く して もらえますか。 // ¿Me puede acortar un poco más el flequillo?
~ もう{少|すこ}し|もうちょっと => はい、すぐに {直|なお}しますね。 // Claro, lo arreglo enseguida.
~ => よかった！よく {似合|にあ}って いますよ。 // ¡Qué bien! Le queda genial.
< ありがとうございました。また お{待|ま}ちして います。 // Muchas gracias. Le esperamos.
#C 2 // {服|ふく}を {選|えら}ぶ // Elegir ropa // Diseñadora // Has entrado en la tienda de una diseñadora de Harajuku. // @ropa
> いらっしゃいませ。{気|き}に なる ものが あったら、{着|き}て みて くださいね。 // Bienvenido. Si algo le llama la atención, pruébeselo.
? Pide permiso para probarte algo, o di qué buscas.
= qué quieres probarte o buscas :: {着|き}て|{試着|しちゃく}|{探|さが}し|この|{服|ふく}|{履|は}いて|{見|み}て
! この シャツを {着|き}て みても いいですか。 // ¿Puedo probarme esta camisa?
! パーティーで {着|き}る {服|ふく}を {探|さが}して います。 // Busco ropa para una fiesta.
~ {見|み}て => はい、ごゆっくり ご{覧|らん}ください。 // Claro, mire con calma.
~ => はい、{試着室|しちゃくしつ}は あちらです。 // Sí, los probadores están allí.
> サイズは いかがですか。 // ¿Qué tal la talla?
? Di cómo te queda, o pide otra talla.
= cómo te queda :: ちょうど|{大|おお}き|{小|ちい}さ|{長|なが}|{短|みじか}|ぴったり|きつ|サイズ|{大丈夫|だいじょうぶ}|{緩|ゆる}|[MLS]|エム|エル
! ちょうど いいです。 // Me queda perfecta.
! {少|すこ}し {大|おお}きいです。{小|ちい}さい サイズは ありますか。 // Me queda algo grande. ¿Hay una talla menos?
~ ちょうど|ぴったり|{大丈夫|だいじょうぶ} => よかったです。とても お{似合|にあ}いですよ。 // Me alegro. Le sienta muy bien.
~ => {少々|しょうしょう} お{待|ま}ちください。{持|も}って きますね。 // Un momento. Se la traigo.
+
> すみません、その {色|いろ}は {Mサイズ|えむさいず}しか {残|のこ}って いないんです。 // Perdone, de ese color solo queda la talla M.
? Decide: otra talla, otro color, o pregunta cuándo llegará.
= tu decisión :: {色|いろ}|サイズ|いつ|{大丈夫|だいじょうぶ}|{他|ほか}|ほか|{着|き}て|{残念|ざんねん}|{注文|ちゅうもん}|[MLS]|待|ま(?:ち[またよ]|つ|って|った|とう)
! ほかの {色|いろ}は ありますか。 // ¿Hay otros colores?
! いつ {入|はい}りますか。{待|ま}つ ことが できます。 // ¿Cuándo llegará? Puedo esperar.
~ いつ|待|ま(?:ち[またよ]|つ|って|った|とう)|{注文|ちゅうもん} => {来週|らいしゅう}の {金曜日|きんようび}に {届|とど}く {予定|よてい}です。 // Llegará el viernes de la semana que viene.
~ {色|いろ} => はい、{黒|くろ}と {白|しろ}も ございます。 // Sí, lo hay también en negro y en blanco.
~ => わかりました。ありがとうございます。 // De acuerdo. Gracias.
> この {服|ふく}は、{私|わたし}が {一枚|いちまい}ずつ {作|つく}って いるんです。どう {思|おも}いますか。 // Esta ropa la hago yo, pieza a pieza. ¿Qué le parece?
? Da tu opinión sincera.
= tu opinión :: {思|おも}|すてき|きれい|いい|すご|{好|す}き|かわいい|{高|たか}|デザイン|おもしろ|{珍|めずら}し
! デザインが とても すてきだと {思|おも}います。 // Creo que el diseño es precioso.
! すごいですね。{色|いろ}が {好|す}きです。 // Impresionante. Me gustan los colores.
~ {高|たか} => そうですね。でも、{長|なが}く {着|き}られますよ。 // Es cierto. Pero dura mucho.
~ => ありがとうございます。そう {言|い}って もらえると、うれしいです。 // Gracias. Me alegra que me lo diga.
+
> どんな {時|とき}に {着|き}る つもりですか。 // ¿Para qué ocasión la quiere?
? Di cuándo piensas ponértela.
= la ocasión :: {時|とき}|{仕事|しごと}|パーティー|{旅行|りょこう}|デート|{毎日|まいにち}|{学校|がっこう}|{結婚式|けっこんしき}|つもり|{普段|ふだん}|{出|で}かけ|{週末|しゅうまつ}|{会社|かいしゃ}
! {友達|ともだち}の {結婚式|けっこんしき}に {着|き}て いく つもりです。 // Pienso llevarla a la boda de un amigo.
! {仕事|しごと}の {時|とき}に {着|き}たいです。 // Quiero ponérmela para trabajar.
~ {結婚式|けっこんしき}|パーティー => それなら、{明|あか}るい {色|いろ}の ほうが いいかもしれませんね。 // Entonces quizá le vaya mejor un color claro.
~ => それなら、ぴったりですよ。 // Entonces es perfecta.
> では、どう なさいますか。 // Entonces, ¿qué decide?
? Cómprala, o di con tacto que no te la llevas.
= tu decisión :: 買|か(?:い[また]|う|った|って|おう)|@pide|{考|かんが}|@perdon|これ|また|やめ
! これに します。カードで {払|はら}えますか。 // Me la llevo. ¿Puedo pagar con tarjeta?
! すみません、もう {少|すこ}し {考|かんが}えて みます。 // Perdone, me lo voy a pensar un poco más.
~ {考|かんが}|@perdon|また|やめ => もちろんです。また いつでも いらっしゃって ください。 // Por supuesto. Vuelva cuando quiera.
~ => ありがとうございます。{大切|たいせつ}に {着|き}て くださいね。 // Muchas gracias. Cuídela mucho.
< ありがとうございました。 // Muchas gracias.
#C 2 // {荷物|にもつ}を {送|おく}る // Enviar un paquete // Cartera // Quieres mandar un paquete a casa y preguntas a una cartera. // @cartero
> こんにちは。{何|なに}か お{手伝|てつだ}い しましょうか。 // Hola. ¿Puedo ayudarle en algo?
? Di qué quieres enviar y adónde.
= qué quieres hacer :: {送|おく}|{荷物|にもつ}|{手紙|てがみ}|{葉書|はがき}|はがき|{切手|きって}|{出|だ}し
= adónde :: [へにま]|{国|くに}|スペイン|{日本|にほん}|{家族|かぞく}
! この {荷物|にもつ}を スペインに {送|おく}りたいんですが。 // Quisiera enviar este paquete a España.
! {国|くに}の {家族|かぞく}に {手紙|てがみ}を {出|だ}したいです。 // Quiero mandar una carta a mi familia, en mi país.
~ => はい、わかりました。 // Muy bien.
> {中|なか}には {何|なに}が {入|はい}って いますか。 // ¿Qué hay dentro?
? Di qué contiene.
= el contenido :: {入|はい}|{本|ほん}|{服|ふく}|お{菓子|かし}|{土産|みやげ}|{写真|しゃしん}|プレゼント|{手紙|てがみ}|{茶|ちゃ}|{人形|にんぎょう}|おもちゃ|{食|た}べ{物|もの}|{皿|さら}
! {本|ほん}と お{菓子|かし}が {入|はい}って います。 // Hay libros y dulces.
! {家族|かぞく}への お{土産|みやげ}です。 // Son recuerdos para mi familia.
~ {食|た}べ{物|もの}|{菓子|かし} => {食|た}べ{物|もの}は、この {紙|かみ}に {書|か}いて ください。 // La comida apúntela en este papel.
~ => わかりました。ここに {名前|なまえ}と {住所|じゅうしょ}を {書|か}いて ください。 // De acuerdo. Escriba aquí el nombre y la dirección.
+
> {割|わ}れやすい {物|もの}は {入|はい}って いませんか。 // ¿No lleva nada frágil?
? Di si hay algo que se pueda romper.
= si es frágil :: @si|@no|{割|わ}れ|{皿|さら}|コップ|{入|はい}|ガラス|{人形|にんぎょう}
! はい、お{皿|さら}が {入|はい}って います。{気|き}を つけて ください。 // Sí, hay platos. Tenga cuidado.
! いいえ、{入|はい}って いません。 // No, no hay nada así.
~ @no => わかりました。 // De acuerdo.
~ => では、「{割|わ}れ{物|もの}」と {書|か}いて おきますね。 // Entonces pondré «frágil».
> {飛行機|ひこうき}と {船|ふね}が あります。{船|ふね}は {安|やす}いですが、{二|に}か{月|げつ} かかります。 // Puede ir en avión o en barco. El barco es barato, pero tarda dos meses.
? Elige y di por qué.
= avión o barco :: {飛行機|ひこうき}|{船|ふね}|{早|はや}い|{速|はや}い|{安|やす}い|{航空|こうくう}
! {急|いそ}いで いるので、{飛行機|ひこうき}で お{願|ねが}いします。 // Tengo prisa, así que en avión.
! {安|やす}い ほうが いいので、{船|ふね}に します。 // Prefiero lo barato: en barco.
~ {飛行機|ひこうき}|はや|{航空|こうくう} => {飛行機|ひこうき}なら、{一週間|いっしゅうかん}ぐらいで {着|つ}きますよ。 // En avión llega en una semana.
~ => わかりました。ゆっくり {待|ま}って いて くださいね。 // De acuerdo. Tómeselo con paciencia.
+
> {台風|たいふう}の ために、{飛行機|ひこうき}が {遅|おく}れて います。{三日|みっか}ほど {遅|おそ}く なりますが、よろしいですか。 // Por el tifón, los aviones van con retraso. Tardará unos tres días más, ¿le importa?
? Acepta, o explica que tienes prisa.
= tu respuesta :: @si|いい|{大丈夫|だいじょうぶ}|{急|いそ}|{構|かま}い|{困|こま}|{間|ま}に{合|あ}|{仕方|しかた}|しかたが
! はい、{大丈夫|だいじょうぶ}です。{急|いそ}いで いません。 // Sí, no pasa nada. No tengo prisa.
! {困|こま}りました。{誕生日|たんじょうび}に {間|ま}に {合|あ}いますか。 // Vaya. ¿Llegará a tiempo para el cumpleaños?
~ {困|こま}|{間|ま}に{合|あ} => {来週|らいしゅう}の {誕生日|たんじょうび}なら、たぶん {間|ま}に {合|あ}うと {思|おも}います。 // Si es la semana que viene, creo que sí llega.
~ => ありがとうございます。{助|たす}かります。 // Gracias, se lo agradezco.
> では、{二千三百円|にせんさんびゃくえん}です。ほかに {聞|き}きたい ことは ありますか。 // Son dos mil trescientos yenes. ¿Quiere preguntar algo más?
? Pregunta algo sobre el envío, o da las gracias.
= pregunta o gracias :: ですか|ますか|@gracias|@no|いつ|どう
! いつごろ {着|つ}きますか。 // ¿Cuándo llegará, más o menos?
! いいえ、ありがとうございました。 // No, muchas gracias.
~ いつ|{何日|なんにち} => {番号|ばんごう}を {調|しら}べれば、いつでも わかりますよ。 // Con el número puede consultarlo cuando quiera.
~ ですか|ますか => {詳|くわ}しい ことは、この {紙|かみ}に {書|か}いて あります。 // Los detalles están en este papel.
~ => どういたしまして。 // De nada.
< {確|たし}かに お{預|あず}かりしました。 // Queda en nuestras manos.
#C 2 // {忘|わす}れ{物|もの} // Un objeto perdido // Guardia // Te has dejado algo en Asakusa y preguntas al guardia. // @guard1
> どう しましたか。{困|こま}って いるようですね。 // ¿Qué le pasa? Parece que tiene un problema.
? Di qué has perdido.
= qué has perdido :: {財布|さいふ}|{傘|かさ}|かばん|{鞄|かばん}|{電話|でんわ}|スマホ|{鍵|かぎ}|カメラ|パスポート|{帽子|ぼうし}|{眼鏡|めがね}|{切符|きっぷ}|{時計|とけい}|リュック|{荷物|にもつ}|カード|{本|ほん}
= que lo has perdido :: {忘|わす}|なくし|{落|お}と|{無|な}くし|ない|{見|み}つから|{探|さが}
! {財布|さいふ}を なくして しまいました。 // He perdido la cartera.
! {電車|でんしゃ}に かばんを {忘|わす}れて しまったんです。 // Me he dejado el bolso en el tren.
~ => それは {大変|たいへん}ですね。 // Vaya, qué faena.
> いつ、どこで なくしたか、わかりますか。 // ¿Sabe cuándo y dónde lo perdió?
? Di cuándo o dónde crees que fue.
= cuándo o dónde :: @dia|@hora|{前|まえ}|さっき|で|{寺|てら}|{店|みせ}|{駅|えき}|わかりません|たぶん|{分|わ}からな
! さっき、お{寺|てら}の {前|まえ}で {落|お}としたと {思|おも}います。 // Creo que se me cayó hace un rato delante del templo.
! よく わかりませんが、たぶん {駅|えき}だと {思|おも}います。 // No lo sé seguro, pero creo que en la estación.
~ => わかりました。{調|しら}べて みましょう。 // De acuerdo. Vamos a mirarlo.
+
> {最後|さいご}に {見|み}たのは、いつですか。 // ¿Cuándo lo vio por última vez?
? Di cuándo fue o qué estabas haciendo.
! {昼|ひる}ご{飯|はん}を {食|た}べた {時|とき}は、ありました。 // Cuando comí, lo tenía.
! {一時間|いちじかん}ぐらい {前|まえ}です。 // Hace una hora, más o menos.
= cuándo :: @dia|@hora|{前|まえ}|{時|とき}|さっき|{後|あと}|{間|かん}|わかりません
~ => わかりました。まだ {近|ちか}くに あるかもしれませんね。 // Entendido. Quizá siga por aquí cerca.
> {色|いろ}や {形|かたち}を {教|おし}えて ください。 // Dígame el color y la forma.
? Descríbelo.
= la descripción :: {赤|あか}|{青|あお}|{白|しろ}|{黒|くろ}|{茶色|ちゃいろ}|{緑|みどり}|{黄色|きいろ}|{大|おお}き|{小|ちい}さ|{丸|まる}|{四角|しかく}|{新|あたら}し|{古|ふる}|{長|なが}|ピンク|グレー|{革|かわ}|{色|いろ}
! {黒|くろ}くて {小|ちい}さいです。 // Es negro y pequeño.
! {茶色|ちゃいろ}で、{中|なか}に カードが {入|はい}って います。 // Es marrón y dentro hay tarjetas.
~ => ちょっと {待|ま}って ください。……あ、これでは ありませんか。 // Espere un momento… Ah, ¿no será este?
+
> {似|に}て いる {物|もの}が {二|ふた}つ {届|とど}いて います。{中|なか}に {何|なに}が {入|はい}って いますか。 // Nos han traído dos parecidos. ¿Qué lleva dentro?
? Di qué hay dentro o en qué se distingue.
= algo para reconocerlo :: {入|はい}|{中|なか}|カード|{写真|しゃしん}|{金|かね}|{鍵|かぎ}|{書|か}いて|{名前|なまえ}|{付|つ}いて|ついて|{色|いろ}|あります
! {家族|かぞく}の {写真|しゃしん}が {入|はい}って います。 // Hay una foto de mi familia.
! {名前|なまえ}が {書|か}いて あります。 // Lleva mi nombre escrito.
~ => ああ、では、こちらですね。どうぞ。 // Ah, entonces es este. Tenga.
> {見|み}つかって よかったですね。 // Menos mal que ha aparecido.
? Muestra alivio y agradéceselo.
= gracias o alivio :: @gracias|よかった|{安心|あんしん}|お{世話|せわ}|ほっと
! {本当|ほんとう}に ありがとうございました。{安心|あんしん}しました。 // Muchísimas gracias. Qué alivio.
! よかったです。{助|たす}かりました。 // Menos mal. Me ha salvado.
~ => いいえ。{親切|しんせつ}な {人|ひと}が {届|とど}けて くれたんですよ。 // De nada. Lo trajo una persona muy amable.
< これからは {気|き}を つけて くださいね。 // A partir de ahora, tenga cuidado.
#C 2 // たこ{焼|や}きを {食|た}べながら // Takoyaki y conversación // Vendedor // Un vendedor de takoyaki de Osaka tiene ganas de hablar. // @vendor
> いらっしゃい！たこ{焼|や}きは {食|た}べた ことが ありますか。 // ¡Bienvenido! ¿Ha probado alguna vez el takoyaki?
? Di si lo has comido alguna vez.
= tu experiencia :: ことが|@si|@no|{初|はじ}めて|{食|た}べ|まだ|{何度|なんど}
! はい、{一度|いちど} {食|た}べた ことが あります。 // Sí, lo he comido una vez.
! いいえ、{食|た}べた ことが ありません。 // No, no lo he probado nunca.
~ {初|はじ}めて|@no|まだ => それは いけません！ぜひ {食|た}べて みて ください。 // ¡Eso no puede ser! Tiene que probarlo.
~ => そうですか！でも、うちのは {特別|とくべつ}ですよ。 // ¿Ah, sí? Pues el nuestro es especial.
> {八個|はっこ}と {十二個|じゅうにこ}が ありますけど、どう しますか。 // Hay de ocho y de doce. ¿Cuál quiere?
? Pide uno y, si quieres, di por qué.
= cuántos :: @num|個|んこ|っこ|にこ|ごこ|ななこ|{多|おお}い|{少|すく}な|{大|おお}き|{小|ちい}さ
! お{腹|なか}が {空|す}いて いるので、{十二個|じゅうにこ} ください。 // Tengo hambre, así que doce.
! {一人|ひとり}ですから、{八個|はっこ}で {十分|じゅうぶん}です。 // Voy solo, con ocho me basta.
~ => はいよ！ソースと マヨネーズは かけますね。 // ¡Marchando! Le pongo salsa y mayonesa, ¿eh?
+
> {今|いま} {焼|や}いて いますから、{五分|ごふん}ほど {待|ま}って もらえますか。 // Los estoy haciendo ahora, ¿puede esperar cinco minutos?
? Di si puedes esperar.
= si esperas :: @si|待|ま(?:ち[またよ]|つ|って|った|とう)|{大丈夫|だいじょうぶ}|{急|いそ}|{時間|じかん}|@perdon|いい
! はい、{待|ま}って います。 // Sí, espero.
! すみません、{急|いそ}いで いるんです。 // Perdone, es que tengo prisa.
~ {急|いそ}|{時間|じかん}が|@perdon => じゃあ、{急|いそ}いで {作|つく}りますね！ // ¡Pues me doy prisa!
~ => ありがとう！{焼|や}きたてが {一番|いちばん}ですよ。 // ¡Gracias! Recién hecho es lo mejor.
> {大阪|おおさか}と {東京|とうきょう}と、どっちが {好|す}きですか。 // ¿Qué le gusta más, Osaka o Tokio?
? Elige y explica por qué (con tacto: el vendedor es de Osaka).
= tu elección :: {大阪|おおさか}|{東京|とうきょう}|どっち|どちら|{両方|りょうほう}|{比|くら}べ
= la razón :: @porque|し[、。]?|て|{人|ひと}|{食|た}べ|おいし|{楽|たの}し|{優|やさ}し|{面白|おもしろ}|おもしろ|{静|しず}か|{便利|べんり}|どちらも|どっちも
! {大阪|おおさか}の ほうが {好|す}きです。{食|た}べ{物|もの}が おいしいですから。 // Me gusta más Osaka, porque se come bien.
! {東京|とうきょう}は {便利|べんり}ですが、{大阪|おおさか}の {人|ひと}は おもしろいです。 // Tokio es práctico, pero la gente de Osaka es divertida.
~ {大阪|おおさか} => ははは！うれしい ことを {言|い}って くれますね。{一個|いっこ} おまけです！ // ¡Ja, ja! Qué cosas me dice. ¡Le regalo uno!
~ => えー！じゃあ、{大阪|おおさか}を もっと {好|す}きに なって もらわないと！ // ¡No! ¡Pues tendremos que hacer que le guste más Osaka!
+
> {大阪|おおさか}で、どこか {行|い}きましたか。 // ¿Ha ido a algún sitio en Osaka?
? Cuenta dónde has estado o adónde piensas ir.
= el lugar o tu plan :: 行|い(?:き[また]|く|った|って|こう|け[まるば])|{城|しろ}|{道頓堀|どうとんぼり}|まだ|見|み(?:ま[すし]|た[いらり]|て|る)|{水族館|すいぞくかん}|つもり|{思|おも}|{予定|よてい}|{買|か}い{物|もの}
! まだですが、{大阪城|おおさかじょう}に {行|い}く つもりです。 // Aún no, pero pienso ir al castillo.
! {昨日|きのう}、{水族館|すいぞくかん}に {行|い}って きました。 // Ayer fui al acuario.
~ まだ|つもり|{思|おも}|たい|{予定|よてい} => {夜|よる}の {道頓堀|どうとんぼり}も きれいですよ。 // Dōtonbori de noche también es bonito.
~ => いいですね。{楽|たの}しかったでしょう。 // ¡Qué bien! Se lo pasaría en grande.
> {熱|あつ}いから、{気|き}を つけて！どうですか。 // ¡Cuidado, que quema! ¿Qué tal?
? Di qué te parece.
= tu opinión :: おいし|{美味|おい}し|うま|{熱|あつ}|{好|す}き|{最高|さいこう}|{柔|やわ}らか|{作|つく}り{方|かた}|まず|{思|おも}
! {熱|あつ}いけど、すごく おいしいです！ // ¡Quema, pero está buenísimo!
! {思|おも}ったより {柔|やわ}らかいですね。おいしいです。 // Es más blando de lo que pensaba. Está rico.
~ => そうでしょう？また {食|た}べに {来|き}て くださいね。 // ¿A que sí? Vuelva cuando quiera.
< まいど！ // ¡Gracias, vuelva pronto!
#C 2 // {同僚|どうりょう}の {誕生日|たんじょうび} // El cumpleaños de un compañero // Compañera de oficina // Una compañera de oficina de Shinjuku te cuenta un secreto. // @companera
> ちょっと いいですか。{来週|らいしゅう}、{田中|たなか}さんの {誕生日|たんじょうび}なんです。パーティーを しませんか。 // ¿Tiene un momento? La semana que viene es el cumpleaños de Tanaka. ¿Hacemos una fiesta?
? Di que te parece bien, o qué problema ves.
= tu opinión :: いい|@si|{賛成|さんせい}|ぜひ|{楽|たの}し|{忙|いそが}し|@perdon|しましょう|{手伝|てつだ}
! いいですね。ぜひ しましょう。 // ¡Qué buena idea! Hagámosla.
! いいですね。{私|わたし}も {手伝|てつだ}います。 // ¡Qué bien! Yo también ayudo.
~ {忙|いそが}し|@perdon => そうですか。{少|すこ}しだけでも {来|き}て くれませんか。 // Vaya. ¿No podría venir aunque fuera un ratito?
~ => よかった！{田中|たなか}さんには {秘密|ひみつ}ですよ。 // ¡Genial! Pero a Tanaka, ni palabra.
> プレゼントは {何|なに}を あげたら いいと {思|おも}いますか。 // ¿Qué cree que podríamos regalarle?
? Propón un regalo.
= el regalo :: {本|ほん}|{花|はな}|ケーキ|{時計|とけい}|ワイン|{酒|さけ}|ネクタイ|かばん|{服|ふく}|{音楽|おんがく}|{券|けん}|カップ|お{菓子|かし}|{財布|さいふ}|ペン|チケット|{手紙|てがみ}|あげ|コーヒー
! {花|はな}と ケーキは どうですか。 // ¿Qué tal flores y una tarta?
! {本|ほん}が {好|す}きだから、{本|ほん}を あげたら いいと {思|おも}います。 // Le gustan los libros; creo que un libro estaría bien.
~ => それは いい {考|かんが}えですね。 // Es una idea estupenda.
+
> プレゼントは もう {買|か}って あるんですが、{料理|りょうり}が まだなんです。どう しましょうか。 // El regalo ya está comprado, pero falta la comida. ¿Qué hacemos?
? Propón qué comer o quién lo prepara.
= la comida :: ピザ|{寿司|すし}|{作|つく}|{料理|りょうり}|買|か(?:い[また]|う|った|って|おう)|{頼|たの}|{持|も}って|レストラン|ケーキ|{注文|ちゅうもん}|{店|みせ}|{予約|よやく}
! ピザを {頼|たの}んだら どうですか。 // ¿Y si pedimos pizza?
! {私|わたし}が スペイン{料理|りょうり}を {作|つく}りましょうか。 // ¿Preparo yo comida española?
~ {作|つく} => {本当|ほんとう}ですか。{楽|たの}しみです！ // ¿De verdad? ¡Qué ganas!
~ => そう しましょう。{簡単|かんたん}ですしね。 // Hagámoslo así. Y es fácil.
> {何曜日|なんようび}の {何時|なんじ}ごろが いいでしょうか。 // ¿Qué día y a qué hora iría bien?
? Propón día y hora.
= el día :: [月火水木金土日]{曜|よう}|ようび|@dia|{日|にち}
= la hora :: @hora|時|(?:いち|に|さん|よ|ご|ろく|しち|はち|く|じゅう)じ|{後|あと}|{終|お}わ
! {金曜日|きんようび}の {六時|ろくじ}ごろは どうですか。 // ¿Qué tal el viernes hacia las seis?
! {木曜日|もくようび}、{仕事|しごと}が {終|お}わった {後|あと}が いいと {思|おも}います。 // Creo que el jueves, después del trabajo.
~ => わかりました。みんなに {伝|つた}えて おきますね。 // De acuerdo. Se lo digo a todos.
+
> {困|こま}った ことに、{金曜日|きんようび}は {田中|たなか}さんが {出張|しゅっちょう}なんです。 // El problema es que el viernes Tanaka está de viaje de trabajo.
? Propón otro día.
= otro día :: [月火水木土日]{曜|よう}|ようび|{明日|あした}|{前|まえ}|{後|あと}|{帰|かえ}って|{来週|らいしゅう}|{別|べつ}の|{変|か}え|日|[こその]ひ
! じゃあ、{木曜日|もくようび}に しませんか。 // Entonces, ¿y el jueves?
! {田中|たなか}さんが {帰|かえ}って きてから しましょう。 // Hagámosla cuando vuelva.
~ => そうですね。そう しましょう。 // Cierto. Hagámoslo así.
> {田中|たなか}さんに {何|なに}か {聞|き}かれたら、どう {言|い}いますか。 // ¿Y si Tanaka le pregunta algo?
? Di qué contestarás.
= qué dirás :: 言|い(?:い[また]|う|って|った|わ)|{知|し}ら|{秘密|ひみつ}|{内緒|ないしょ}|{何|なに}も|{会議|かいぎ}|{答|こた}え|{大丈夫|だいじょうぶ}|{話|はな}
! {何|なに}も {知|し}らないと {言|い}います。 // Le diré que no sé nada.
! {会議|かいぎ}が あると {言|い}って おきます。 // Le diré que hay una reunión.
~ => ふふ、お{願|ねが}いしますね。 // Ji, ji. Cuento con usted.
< では、{来週|らいしゅう}を {楽|たの}しみに して います。 // ¡Qué ganas de que llegue!
#C 2 // お{茶|ちゃ}の {体験|たいけん} // Una ceremonia del té // Maestro de té // Un maestro de té de Kioto te invita a pasar. // @teaman
> ようこそ。お{茶|ちゃ}の {体験|たいけん}は {初|はじ}めてですか。 // Bienvenido. ¿Es su primera ceremonia del té?
? Di si es la primera vez y qué te interesa.
= tu experiencia :: {初|はじ}めて|@si|@no|{回|かい}|度|[ちにん]ど|ことが
! はい、{初|はじ}めてです。{少|すこ}し {緊張|きんちょう}して います。 // Sí, es la primera vez. Estoy un poco nervioso.
! いいえ、{一度|いちど} した ことが あります。 // No, lo he hecho una vez.
~ {初|はじ}めて|はい => {大丈夫|だいじょうぶ}です。{楽|たの}しむ ことが {一番|いちばん} {大切|たいせつ}ですから。 // Tranquilo. Lo más importante es disfrutar.
~ => そうですか。では、{今日|きょう}は ゆっくり {味|あじ}わって ください。 // Entonces, hoy saboréelo con calma.
> では、ここに {座|すわ}って ください。{足|あし}は {大丈夫|だいじょうぶ}ですか。 // Siéntese aquí. ¿Está bien de las piernas?
? Di cómo estás, o pide permiso para sentarte de otra manera.
= cómo estás o el permiso :: {大丈夫|だいじょうぶ}|{痛|いた}|てもいい|{足|あし}|しびれ|@si|{座|すわ}
! {大丈夫|だいじょうぶ}です。ありがとうございます。 // Estoy bien, gracias.
! {足|あし}が {痛|いた}いので、{楽|らく}に {座|すわ}っても いいですか。 // Me duelen las piernas, ¿puedo sentarme más cómodo?
~ {痛|いた}|しびれ|てもいい => もちろんです。どうぞ {楽|らく}に して ください。 // Por supuesto. Póngase cómodo.
~ => では、{始|はじ}めましょう。 // Entonces, empecemos.
+
> お{茶|ちゃ}の {前|まえ}に、お{菓子|かし}を どうぞ。{食|た}べられない {物|もの}は ありますか。 // Antes del té, tome un dulce. ¿Hay algo que no pueda comer?
? Di si hay algo que no puedes comer.
= si hay algo :: @si|@no|{食|た}べられ|アレルギー|{苦手|にがて}|{何|なん}でも
! いいえ、{何|なん}でも {食|た}べられます。 // No, puedo comer de todo.
! {卵|たまご}が {食|た}べられないんですが、{大丈夫|だいじょうぶ}ですか。 // No puedo comer huevo. ¿Hay problema?
~ {何|なん}でも|ありません|ないです|いいえ => それは よかったです。{季節|きせつ}の お{菓子|かし}ですよ。 // Estupendo. Es un dulce de temporada.
~ => {教|おし}えて くれて ありがとうございます。{別|べつ}の お{菓子|かし}を {出|だ}しますね。 // Gracias por decírmelo. Le saco otro dulce.
> どうぞ。{味|あじ}は いかがですか。 // Tenga. ¿Qué le parece el sabor?
? Describe el sabor con sinceridad.
= el sabor :: {苦|にが}|おいし|{美味|おい}し|{甘|あま}|{好|す}き|{味|あじ}|{香|かお}り|濃|こい|{飲|の}み
! {少|すこ}し {苦|にが}いですが、おいしいです。 // Es algo amargo, pero está rico.
! {思|おも}ったより {飲|の}みやすいです。 // Entra mejor de lo que pensaba.
~ {苦|にが} => だから、{先|さき}に {甘|あま}い お{菓子|かし}を {食|た}べるんですよ。 // Por eso se come antes el dulce.
~ => それは よかったです。 // Me alegro.
+
> どうぞ。{飲|の}む {前|まえ}に、{茶碗|ちゃわん}を {少|すこ}し {回|まわ}します。どうしてだと {思|おも}いますか。 // Tenga. Antes de beber se gira un poco el cuenco. ¿Por qué cree que es?
? Aventura una razón o di que no lo sabes.
= tu respuesta :: @porque|{思|おも}|わかりません|{知|し}り|絵|え[がをの]|きれい|でしょう|{教|おし}え
! きれいな {絵|え}が あるからだと {思|おも}います。 // Creo que es porque tiene un dibujo bonito.
! わかりません。{教|おし}えて ください。 // No lo sé. Dígamelo.
~ 絵|え[がをの]|きれい|{正面|しょうめん} => その{通|とお}りです。{正面|しょうめん}を {避|さ}けて {飲|の}むのが、{礼儀|れいぎ}なんです。 // Exacto. Lo cortés es no beber por la cara principal.
~ => {茶碗|ちゃわん}の {一番|いちばん} きれいな ところを {避|さ}けて {飲|の}むためです。 // Para no beber por la parte más bonita del cuenco.
> {今日|きょう}は いかがでしたか。 // ¿Qué le ha parecido hoy?
? Cuenta qué te ha gustado y agradéceselo.
= tu impresión :: {楽|たの}し|よかった|{良|よ}かった|おもしろ|{面白|おもしろ}|{勉強|べんきょう}|{静|しず}か|きれい|おいし|また|{落|お}ち{着|つ}
! とても {楽|たの}しかったです。また {来|き}たいです。 // Lo he pasado muy bien. Quiero volver.
! {静|しず}かで、いい {時間|じかん}でした。ありがとうございました。 // Ha sido un rato tranquilo y agradable. Muchas gracias.
~ => こちらこそ、ありがとうございました。 // Gracias a usted.
< {一期一会|いちごいちえ}と {言|い}います。{今日|きょう}の {出会|であ}いを {大切|たいせつ}に。 // Lo llamamos «un encuentro, una vez». Atesore el de hoy.
#C 2 // {露天風呂|ろてんぶろ}で // En el baño al aire libre // Turista en remojo // En Hakone, una turista con los pies en el agua caliente te hace sitio. // @banista
> ああ、いい お{湯|ゆ}ですね。どちらから いらっしゃったんですか。 // Ah, qué agua tan buena. ¿De dónde viene usted?
? Di de dónde vienes y qué haces aquí.
= de dónde vienes :: から|来|き(?:ま[しす]|て|た)|{人|じん}|住|すんで|すみま|すむ|スペイン|メキシコ|{国|くに}
! スペインから {来|き}ました。{旅行|りょこう}で {来|き}て います。 // Vengo de España, de viaje.
! {東京|とうきょう}に {住|す}んで いるんですが、{温泉|おんせん}に {入|はい}りたくて {来|き}ました。 // Vivo en Tokio, pero he venido con ganas de baños termales.
~ => そうですか。{私|わたし}は {静岡|しずおか}からです。 // ¿Ah, sí? Yo, de Shizuoka.
+
> すみません、ここ、{空|あ}いて いますよ。どうぞ。 // Oiga, aquí hay sitio. Adelante.
? Agradécelo y comenta algo del agua o del paisaje.
= gracias :: @gracias|{失礼|しつれい}|すみません
= un comentario :: いい|{熱|あつ}|{温|あたた}か|{気持|きも}ち|{景色|けしき}|{山|やま}|きれい|湯|おゆ|{寒|さむ}|{見|み}え
! ありがとうございます。{景色|けしき}が きれいですね。 // Gracias. Qué vistas tan bonitas.
! すみません。ああ、{気持|きも}ちが いいですね。 // Gracias. Ah, qué gusto.
~ => ええ、{今日|きょう}は {山|やま}が よく {見|み}えますね。 // Sí, hoy se ven bien las montañas.
> {温泉|おんせん}には よく {入|はい}るんですか。 // ¿Va mucho a los baños termales?
? Di si vas a menudo y si te gusta.
= tu costumbre :: よく|{初|はじ}めて|{時々|ときどき}|{好|す}き|@no|あまり|{国|くに}|@si|{年|ねん}|{毎|まい}|たまに
! いいえ、{初|はじ}めてです。{少|すこ}し {恥|は}ずかしいです。 // No, es la primera vez. Me da un poco de vergüenza.
! {好|す}きなので、{時々|ときどき} {入|はい}ります。 // Me gustan, así que voy a veces.
~ {初|はじ}めて|@no => {最初|さいしょ}は {驚|おどろ}きますよね。でも、すぐに {慣|な}れますよ。 // Al principio sorprende, ¿verdad? Pero uno se acostumbra enseguida.
~ => いいですね。{体|からだ}にも いいそうですよ。 // ¡Qué bien! Dicen que es bueno para el cuerpo.
> {箱根|はこね}では、もう どこかへ {行|い}きましたか。 // ¿Ya ha ido a algún sitio en Hakone?
? Cuenta qué has hecho o pide una recomendación.
= qué has hecho o la pregunta :: 行|い(?:き[また]|く|った|って|こう|け[まるば])|まだ|{食|た}べ|見|み(?:ま[すし]|た[いらり]|て|る)|乗|の(?:り|る|った|って)|{教|おし}え|おすすめ|{湖|みずうみ}|{船|ふね}|{卵|たまご}
! {湖|みずうみ}で {船|ふね}に {乗|の}りました。 // Subí a un barco en el lago.
! まだです。いい {所|ところ}を {知|し}って いたら、{教|おし}えて ください。 // Todavía no. Si conoce algún sitio bueno, dígamelo.
~ まだ|{教|おし}え|おすすめ => {黒|くろ}い {卵|たまご}を {食|た}べて みて ください。{長生|ながい}きするそうですよ。 // Pruebe los huevos negros. Dicen que alargan la vida.
~ => いいですね。{私|わたし}も {明日|あした} {行|い}く つもりです。 // ¡Qué bien! Yo pienso ir mañana.
+
> {雨|あめ}が {降|ふ}りそうですね。{傘|かさ}は {持|も}って いますか。 // Parece que va a llover. ¿Lleva paraguas?
? Di si llevas y qué harás si llueve.
= el paraguas o tu plan :: {傘|かさ}|{持|も}って|@no|{降|ふ}ったら|買|か(?:い[また]|う|った|って|おう)|{帰|かえ}|待|ま(?:ち[またよ]|つ|って|った|とう)|ホテル|{大丈夫|だいじょうぶ}
! いいえ。{降|ふ}ったら、コンビニで {買|か}います。 // No. Si llueve, compraré uno en la tienda.
! はい、{持|も}って きました。{大丈夫|だいじょうぶ}です。 // Sí, he traído. No hay problema.
~ いいえ|{持|も}っていません|{持|も}ってない|{忘|わす}|買|かいます => {山|やま}の {天気|てんき}は {変|か}わりやすいですからね。 // Es que en la montaña el tiempo cambia rápido.
~ => さすがですね。{私|わたし}は {忘|わす}れて しまいました。 // ¡Qué previsor! Yo me lo he olvidado.
> じゃあ、{私|わたし}は {先|さき}に {出|で}ますね。 // Bueno, yo salgo ya.
? Despídete con algo amable.
= una despedida :: {気|き}をつけ|また|{楽|たの}し|@gracias|ごゆっくり|さようなら|{話|はな}せて|{良|よ}い|よい|{元気|げんき}
! お{話|はな}しできて {楽|たの}しかったです。{気|き}を つけて ください。 // Ha sido un placer hablar con usted. Vaya con cuidado.
! よい {旅行|りょこう}を。さようなら。 // Buen viaje. Adiós.
~ => ありがとうございます。{楽|たの}しい {旅|たび}を！ // Gracias. ¡Feliz viaje!
< では、ごゆっくり。 // Quédese tranquilo.
#C 3 // ボランティアに {申|もう}し{込|こ}む // Apuntarse de voluntario // Voluntaria // En Sendai buscan voluntarios y te interesa. // @voluntaria
> こんにちは。ボランティアに {興味|きょうみ}が あるんですか。 // Hola. ¿Le interesa el voluntariado?
? Di que te interesa y cuenta por qué.
= tu interés :: {興味|きょうみ}|{手伝|てつだ}|{参加|さんか}|{役|やく}に{立|た}|したい|やって|ボランティア
= el motivo :: @porque|{思|おも}|{経験|けいけん}|{役|やく}に{立|た}|{人|ひと}|{力|ちから}|{恩|おん}|知|し(?:り[また]|る|って|らな)
! はい。{人|ひと}の {役|やく}に {立|た}ちたいと {思|おも}って いるんです。 // Sí. Quiero ser útil a los demás.
! {以前|いぜん}から {興味|きょうみ}が あったので、ぜひ {参加|さんか}したいです。 // Me interesaba desde hace tiempo, así que quiero participar.
~ => そう {言|い}って いただけると、{心強|こころづよ}いです。 // Oírle decir eso anima mucho.
> これまでに、こういう {活動|かつどう}を した ことは ありますか。 // ¿Ha hecho antes alguna actividad así?
? Cuenta tu experiencia o qué sabes hacer.
= tu experiencia :: ことが|@no|{初|はじ}めて|{経験|けいけん}|{手伝|てつだ}|できます|{得意|とくい}|した|{教|おし}え
! {経験|けいけん}は ありませんが、{外国語|がいこくご}なら {手伝|てつだ}えると {思|おも}います。 // No tengo experiencia, pero creo que puedo ayudar con los idiomas.
! {学生|がくせい}の {頃|ころ}、{子供|こども}に {勉強|べんきょう}を {教|おし}えた ことが あります。 // De estudiante daba clases a niños.
~ 語|いご|んご => それは {助|たす}かります。{外国|がいこく}からの {参加者|さんかしゃ}も {増|ふ}えて いるんです。 // Nos viene muy bien: cada vez participa más gente de fuera.
~ => なるほど。その {経験|けいけん}は きっと {生|い}かせますよ。 // Ya veo. Seguro que le servirá.
+
> {活動|かつどう}は {朝|あさ} {早|はや}くて、{力|ちから}も {使|つか}います。{大丈夫|だいじょうぶ}そうですか。 // Se empieza temprano y es un trabajo físico. ¿Se ve capaz?
? Di si puedes y pon alguna condición si hace falta.
= si puedes :: {大丈夫|だいじょうぶ}|{平気|へいき}|{自信|じしん}|{起|お}き|{心配|しんぱい}|{頑張|がんば}|がんば|{無理|むり}|できる|できます|{慣|な}れ
! {早起|はやお}きは {得意|とくい}なので、{大丈夫|だいじょうぶ}です。 // Se me da bien madrugar, así que no hay problema.
! {体力|たいりょく}には {自信|じしん}が ありませんが、できる だけ {頑張|がんば}ります。 // No confío mucho en mi resistencia, pero haré lo que pueda.
~ {無理|むり}|{自信|じしん}がな|{自信|じしん}がありません|{心配|しんぱい} => {無理|むり}の ない {範囲|はんい}で {結構|けっこう}ですよ。{軽|かる}い {仕事|しごと}も ありますから。 // Basta con lo que pueda. También hay tareas ligeras.
~ => それは {頼|たの}もしいですね。 // ¡Qué bien, contamos con usted!
> {週|しゅう}に {何回|なんかい}ぐらい {参加|さんか}できそうですか。 // ¿Cuántas veces por semana podría venir?
? Di tu disponibilidad y tus límites.
= tu disponibilidad :: {週|しゅう}|{回|かい}|{曜日|ようび}|{週末|しゅうまつ}|{平日|へいじつ}|{月|つき}に|{日|にち}|だけ|{午前|ごぜん}|{午後|ごご}
! {平日|へいじつ}は {仕事|しごと}が あるので、{週末|しゅうまつ}だけなら {参加|さんか}できます。 // Entre semana trabajo; podría solo los fines de semana.
! {週|しゅう}に {一回|いっかい}ぐらいなら {続|つづ}けられると {思|おも}います。 // Una vez por semana creo que podría mantenerlo.
~ => {十分|じゅうぶん}です。{長|なが}く {続|つづ}けて いただける {方|ほう}が ありがたいです。 // Es suficiente. Preferimos que dure en el tiempo.
+
> {実|じつ}は、{明日|あした}の {朝|あさ}、{急|きゅう}に {人|ひと}が {足|た}りなく なって しまったんです。 // Resulta que para mañana por la mañana nos falta gente de repente.
? Ofrécete, o niégate con tacto y ofrece otra cosa.
= tu respuesta :: 行|い(?:き[また]|く|った|って|こう|け[まるば])|{手伝|てつだ}|{大丈夫|だいじょうぶ}|@perdon|{都合|つごう}|{用事|ようじ}|{仕事|しごと}|{代|か}わり|{何時|なんじ}|{来|こ}られ|{空|あ}いて
! {明日|あした}なら {空|あ}いて います。{何時|なんじ}に {行|い}けば いいですか。 // Mañana estoy libre. ¿A qué hora tengo que ir?
! {申|もう}し{訳|わけ}ないんですが、{明日|あした}は {都合|つごう}が {悪|わる}いんです。あさってなら {行|い}けます。 // Lo siento, mañana no me va bien. Pasado mañana sí podría.
~ @perdon|{悪|わる}い|{用事|ようじ}|{無理|むり} => いえいえ、{急|きゅう}な {話|はなし}で すみません。 // No, no, perdone usted por avisar con tan poco tiempo.
~ => {本当|ほんとう}ですか。{八時|はちじ}に ここへ {来|き}て いただけると {助|たす}かります。 // ¿De verdad? Si pudiera estar aquí a las ocho, sería una gran ayuda.
> {何|なに}か {心配|しんぱい}な ことや {質問|しつもん}は ありますか。 // ¿Hay algo que le preocupe o quiera preguntar?
? Pregunta algo útil: qué llevar, el seguro, la ropa…
= tu pregunta :: ですか|ますか|でしょうか|{教|おし}え|{特|とく}に|@no
! {何|なに}を {持|も}って いけば いいですか。 // ¿Qué tengo que llevar?
! {服装|ふくそう}に {決|き}まりは ありますか。 // ¿Hay normas sobre la ropa?
~ 持|も(?:ち[また]|つ|って)|{服|ふく} => {動|うご}きやすい {服|ふく}と、{飲|の}み{物|もの}を お{願|ねが}いします。 // Ropa cómoda y algo de beber.
~ {保険|ほけん} => {保険|ほけん}は こちらで {入|はい}りますので、ご{安心|あんしん}ください。 // Del seguro nos encargamos nosotros, no se preocupe.
~ @no|{特|とく}に => わかりました。いつでも {聞|き}いて くださいね。 // De acuerdo. Pregunte cuando quiera.
~ => {詳|くわ}しい ことは、{後|あと}で {資料|しりょう}を お{渡|わた}ししますね。 // Luego le doy los detalles por escrito.
< では、{一緒|いっしょ}に {頑張|がんば}りましょう。 // ¡A trabajar juntos!
#C 3 // {値段|ねだん}の {交渉|こうしょう} // Negociar el precio // Comerciante // Un comerciante de Osaka te enseña un cuenco antiguo. // @merchant
> お{客|きゃく}さん、お{目|め}が {高|たか}い！それは {百年|ひゃくねん}ぐらい {前|まえ}の {茶碗|ちゃわん}ですよ。 // ¡Qué buen ojo! Ese cuenco tiene unos cien años.
? Muestra interés y pregunta algo sobre el cuenco.
= tu pregunta :: ですか|ますか|でしょうか|んですか|{教|おし}え
! {百年|ひゃくねん}も {前|まえ}の ものなんですか。どこで {作|つく}られたんですか。 // ¿Cien años tiene? ¿Dónde se hizo?
! きれいですね。おいくらですか。 // Es precioso. ¿Cuánto cuesta?
~ いくら|{値段|ねだん} => {八千円|はっせんえん}です。{安|やす}いでしょう？ // Ocho mil yenes. Barato, ¿eh?
~ => いい {質問|しつもん}ですね。{京都|きょうと}の {職人|しょくにん}が {作|つく}った ものです。{八千円|はっせんえん}で どうですか。 // Buena pregunta. Lo hizo un artesano de Kioto. ¿Qué tal ocho mil yenes?
> {八千円|はっせんえん}なら、{損|そん}は しませんよ。 // Por ocho mil no se arrepentirá.
? Intenta que te rebaje el precio.
= la rebaja :: {安|やす}く|{高|たか}|まけ|{負|ま}け|引|ひ(?:い[たて]|き[また]|く)|{割引|わりびき}|{円|えん}|{予算|よさん}|{値段|ねだん}|もう{少|すこ}し
! もう {少|すこ}し {安|やす}く して もらえませんか。 // ¿No me lo podría dejar algo más barato?
! {予算|よさん}が {五千円|ごせんえん}しか ないんですが。 // Es que solo tengo cinco mil yenes de presupuesto.
~ => うーん、{厳|きび}しいなあ。じゃあ、{六千五百円|ろくせんごひゃくえん}で どうですか。 // Uf, qué duro. ¿Y seis mil quinientos?
+
> {実|じつ}は、ここに {小|ちい}さい {傷|きず}が あるんです。{正直|しょうじき}に {言|い}って おきますね。 // La verdad es que aquí tiene un pequeño defecto. Se lo digo con sinceridad.
? Reacciona: aprovéchalo para negociar, o di que no te importa.
= tu reacción :: {安|やす}く|{気|き}にし|{気|き}になり|{大丈夫|だいじょうぶ}|{傷|きず}|{割引|わりびき}|引|ひ(?:い[たて]|き[また]|く)|{構|かま}い|{味|あじ}|まけ|{残念|ざんねん}
! それなら、{少|すこ}し {安|やす}く して いただけませんか。 // En ese caso, ¿me lo podría rebajar un poco?
! {傷|きず}は {気|き}に しません。{古|ふる}い ものですから。 // No me importa el defecto: es algo antiguo.
~ {気|き}にし|{構|かま}い|{大丈夫|だいじょうぶ} => いい ことを {言|い}いますね。じゃあ、{六千五百円|ろくせんごひゃくえん}に しましょう。 // Bien dicho. Pues se lo dejo en seis mil quinientos.
~ => {仕方|しかた}ないなあ。じゃあ、{六千五百円|ろくせんごひゃくえん}で どうですか。 // Qué remedio. ¿Seis mil quinientos?
> ところで、{何|なに}に {使|つか}う つもりですか。 // Por cierto, ¿para qué lo quiere?
? Explica para qué o para quién es.
= el uso :: {使|つか}|{飾|かざ}|プレゼント|{土産|みやげ}|飲|の(?:み[また]|む|んだ|んで|もう)|{集|あつ}め|{贈|おく}|{趣味|しゅみ}|{父|ちち}|{母|はは}|{友|とも}|{茶|ちゃ}
! {毎朝|まいあさ}、これで お{茶|ちゃ}を {飲|の}もうと {思|おも}って います。 // Pienso tomar el té en él cada mañana.
! {骨董|こっとう}が {好|す}きな {父|ちち}に {贈|おく}る つもりです。 // Es para regalárselo a mi padre, que es aficionado a las antigüedades.
~ {飾|かざ} => {飾|かざ}る だけでは もったいないですよ。ぜひ {使|つか}って やって ください。 // Tenerlo solo de adorno es una pena. Úselo, por favor.
~ => それなら、{茶碗|ちゃわん}も {喜|よろこ}びますよ。 // Entonces el cuenco estará contento.
> さあ、どう しますか。 // Bueno, ¿qué hacemos?
? Cierra el trato, o retírate con educación.
= tu decisión :: 買|か(?:い[また]|う|った|って|おう)|いただき|@pide|{考|かんが}|やめ|{決|き}め|また|{遠慮|えんりょ}|{残念|ざんねん}
! わかりました。その {値段|ねだん}で いただきます。 // De acuerdo. Me lo quedo por ese precio.
! せっかくですが、{今回|こんかい}は やめて おきます。 // Se lo agradezco, pero esta vez lo dejo.
~ やめ|{考|かんが}|また|{遠慮|えんりょ}|{残念|ざんねん} => そうですか。{気|き}が {変|か}わったら、いつでも どうぞ。 // Entiendo. Si cambia de idea, aquí estoy.
~ => おおきに！{大事|だいじ}に {使|つか}って くださいね。 // ¡Muchas gracias! Trátelo bien.
+
> ほかの お{客|きゃく}さんも {欲|ほ}しがって いるんですけどね。どう しますか。 // Mire que hay otro cliente que lo quiere. ¿Qué hace?
? No te dejes presionar: decide o pide tiempo.
! それでも、もう {少|すこ}し {考|かんが}えさせて ください。 // Aun así, déjeme pensarlo un poco más.
! じゃあ、{今|いま} {決|き}めます。これを ください。 // Entonces me decido ya. Me lo llevo.
~ {考|かんが}|やめ|また|{遠慮|えんりょ} => ははは、{買|か}い{物|もの}が {上手|じょうず}ですね。{夕方|ゆうがた}まで {取|と}って おきますよ。 // Ja, ja, qué bien compra. Se lo guardo hasta la tarde.
~ => おおきに！いい {買|か}い{物|もの}を しましたよ。 // ¡Muchas gracias! Ha hecho una buena compra.
< また {寄|よ}って くださいよ。 // Vuelva a pasarse.
#C 3 // {夢|ゆめ}の {話|はなし} // Hablar de sueños // Músico callejero // Un músico del parque Inokashira descansa entre dos canciones. Te habla con confianza. // @musico // casual
> お、{聴|き}いて くれて ありがとう。{今|いま}の {曲|きょく}、どうだった？ // Eh, gracias por escuchar. ¿Qué te ha parecido la canción?
? Di qué te ha parecido y por qué.
= tu opinión :: よかった|{良|よ}かった|{好|す}き|いい|すてき|{感動|かんどう}|{悲|かな}し|{声|こえ}|{最高|さいこう}|すご|{感|かん}じ|きれい|{歌詞|かし}|{元気|げんき}
! すごく よかった。{声|こえ}が {優|やさ}しくて、{感動|かんどう}したよ。 // Me ha gustado mucho. Tu voz es muy dulce; me ha emocionado.
! ちょっと {悲|かな}しい {感|かん}じだけど、{好|す}きだな。 // Suena un poco triste, pero me gusta.
~ {悲|かな}し => わかる？{別|わか}れた {日|ひ}に {作|つく}った {曲|きょく}なんだ。 // ¿Se nota? La compuse el día que rompí con alguien.
~ => うれしいな。それが {一番|いちばん}の {力|ちから}に なるよ。 // ¡Qué ilusión! Eso es lo que más fuerza me da.
> {俺|おれ}、{会社|かいしゃ}を {辞|や}めて {音楽|おんがく}を {始|はじ}めたんだ。{無茶|むちゃ}だと {思|おも}う？ // Dejé la empresa para dedicarme a la música. ¿Te parece una locura?
? Da tu opinión con una razón.
= tu opinión :: {思|おも}|いい|すご|{大変|たいへん}|{難|むずか}し|{勇気|ゆうき}|{無茶|むちゃ}|{正|ただ}し|{羨|うらや}まし|{心配|しんぱい}|{人生|じんせい}|{後悔|こうかい}
! {無茶|むちゃ}じゃないよ。やりたい ことを やる {勇気|ゆうき}が すごいと {思|おも}う。 // No es una locura. Admiro el valor de hacer lo que quieres.
! ちょっと {心配|しんぱい}だけど、{後悔|こうかい}するよりは いいと {思|おも}う。 // Me preocupa un poco, pero es mejor que arrepentirse.
~ {心配|しんぱい}|{難|むずか}し|{大変|たいへん} => だよね。{正直|しょうじき}、{俺|おれ}も {時々|ときどき} {不安|ふあん}に なるよ。 // Ya. La verdad es que yo también me agobio a veces.
~ => ありがとう。そう {言|い}って くれる {人|ひと}は {少|すく}ないんだ。 // Gracias. Poca gente me lo dice.
+
> {親|おや}には「{早|はや}く {就職|しゅうしょく}しろ」って {言|い}われるんだよね。{君|きみ}なら どう する？ // Mis padres me dicen que busque trabajo ya. ¿Tú qué harías?
? Di qué harías en su lugar.
= qué harías :: {私|わたし}なら|{僕|ぼく}なら|{俺|おれ}なら|たら|{思|おも}|{話|はな}|{続|つづ}け|{働|はたら}|かな|{説明|せつめい}|と{思|おも}う|する
! {私|わたし}なら、{働|はたら}きながら {音楽|おんがく}を {続|つづ}けるかな。 // Yo seguiría con la música mientras trabajo.
! ちゃんと {話|はな}して、{一年|いちねん}だけ {待|ま}って もらうと {思|おも}う。 // Hablaría en serio con ellos y les pediría un año.
~ => なるほどね。そういう {考|かんが}え{方|かた}も あるか。 // Ya veo. También se puede ver así.
> {君|きみ}は？{何|なに}か {夢|ゆめ}が ある？ // ¿Y tú? ¿Tienes algún sueño?
? Cuéntale un sueño o una meta.
= tu sueño :: たい|{夢|ゆめ}|なりた|{目標|もくひょう}|まだ|つもり|{合格|ごうかく}|{思|おも}|ように
! いつか {日本語|にほんご}で {小説|しょうせつ}を {読|よ}めるように なりたい。 // Quiero llegar a leer novelas en japonés.
! まだ はっきり {決|き}まって いないけど、{日本|にほん}で {働|はたら}いて みたい。 // No lo tengo claro, pero me gustaría trabajar en Japón.
~ まだ|わから => {焦|あせ}らなくて いいよ。{俺|おれ}も {三十|さんじゅう}で {見|み}つけたんだから。 // No hay prisa. Yo lo encontré con treinta años.
~ => いいね。{口|くち}に {出|だ}すと、{夢|ゆめ}は {近|ちか}づくらしいよ。 // ¡Bien! Dicen que los sueños se acercan al decirlos en voz alta.
> よし、{最後|さいご}に {一曲|いっきょく}。どんな {曲|きょく}が いい？ // Venga, una última. ¿Qué tipo de canción quieres?
? Pide un tipo de canción y di por qué.
= el tipo de canción :: {曲|きょく}|{歌|うた}|{明|あか}る|{静|しず}か|{元気|げんき}|{楽|たの}し|{優|やさ}し|{悲|かな}し|{激|はげ}し|ロック|ジャズ|{任|まか}せ|{何|なん}でも
! {元気|げんき}が {出|で}る {曲|きょく}が いいな。{明日|あした}から また {仕事|しごと}だから。 // Una que anime, que mañana vuelvo al trabajo.
! {静|しず}かな {曲|きょく}を お{願|ねが}い。{今日|きょう}は ゆっくりしたい。 // Una tranquila, por favor. Hoy quiero relajarme.
~ => {了解|りょうかい}。じゃあ、{君|きみ}の {夢|ゆめ}の ために。 // Hecho. Por tu sueño.
+
> あ、{雨|あめ}だ。{続|つづ}き、どう しようか。 // Anda, llueve. ¿Qué hacemos con el resto?
? Propón qué hacer.
= tu propuesta :: {雨|あめ}|{屋根|やね}|{下|した}|{今度|こんど}|また|{店|みせ}|{入|はい}|待|ま(?:ち[またよ]|つ|って|った|とう)|{傘|かさ}|{行|い}こう|しよう|{中|なか}
! {屋根|やね}の ある {所|ところ}に {移|うつ}ろうよ。 // Vamos a algún sitio cubierto.
! {雨|あめ}が やむまで、{近|ちか}くの カフェで {待|ま}たない？ // ¿Y si esperamos en un café a que pare?
~ => いいね。{雨|あめ}の {音|おと}も {悪|わる}くないし。 // Vale. Y el sonido de la lluvia tampoco está mal.
< また {聴|き}きに {来|き}てよ。 // Vuelve a escucharme.
#C 4 // {取引先|とりひきさき}との {調整|ちょうせい} // Cuadrar una reunión // Oficinista // Un oficinista de otra empresa necesita mover la reunión de mañana. // @oficinista
> {突然|とつぜん}で {恐縮|きょうしゅく}ですが、{明日|あした}の {打|う}ち{合|あ}わせの {件|けん}で ご{相談|そうだん}が ありまして。 // Disculpe que se lo diga de repente, pero quería consultarle algo sobre la reunión de mañana.
? Dale pie a explicarse, con cortesía profesional.
= invitarle a hablar :: どのような|どう|{何|なに}|{何|なん}|どうぞ|{構|かま}い|{伺|うかが}|{大丈夫|だいじょうぶ}|{承|うけたまわ}|{聞|き}か
! はい、どのような ことでしょうか。 // Sí, ¿de qué se trata?
! {構|かま}いませんよ。どう なさいましたか。 // Faltaría más. ¿Qué ha ocurrido?
~ => ありがとうございます。{実|じつ}は、{日程|にってい}を {変更|へんこう}して いただけないかと {思|おも}いまして。 // Gracias. Verá, quería saber si podríamos cambiar la fecha.
> {担当者|たんとうしゃ}の {都合|つごう}で、{来週|らいしゅう}に {延期|えんき}させて いただけないでしょうか。 // Por motivos de la persona responsable, ¿podríamos aplazarla a la semana que viene?
? Acepta con una condición, o explica por qué te resulta difícil.
= tu postura :: {構|かま}い|{結構|けっこう}|{可能|かのう}|{難|むずか}し|{大丈夫|だいじょうぶ}|{困|こま}|{厳|きび}し|{承知|しょうち}|わかりました|{了解|りょうかい}|{都合|つごう}
= la condición o el motivo :: ので|から|が|ため|なら|ば|{限|かぎ}り|{上|うえ}で|{以上|いじょう}|けれど|ものの
! {来週|らいしゅう}の {前半|ぜんはん}で あれば、{問題|もんだい}なく {調整|ちょうせい}が {可能|かのう}です。 // Si es en la primera mitad de la semana, podemos ajustarlo sin problema.
! {月末|げつまつ}が {締|し}め{切|き}りですので、{来週|らいしゅう}の {後半|こうはん}ですと {正直|しょうじき} {厳|きび}しいです。 // El plazo acaba a fin de mes, así que la segunda mitad, sinceramente, es complicada.
~ {難|むずか}し|{厳|きび}し|{困|こま} => ごもっともです。それでは、{月曜日|げつようび}の {午前中|ごぜんちゅう}は いかがでしょうか。 // Tiene toda la razón. ¿Qué tal el lunes por la mañana?
~ => {助|たす}かります。それでは、{月曜日|げつようび}の {午前中|ごぜんちゅう}は いかがでしょうか。 // Se lo agradezco. ¿Qué tal el lunes por la mañana?
+
> {対面|たいめん}ではなく、オンラインに {切|き}り{替|か}えさせて いただく わけには いきませんか。 // ¿Sería posible pasarla a formato en línea en vez de presencial?
? Valora la propuesta: ventajas, inconvenientes o condiciones.
= tu postura :: {構|かま}い|{結構|けっこう}|{可能|かのう}|{難|むずか}し|{問題|もんだい}|{賛成|さんせい}|{対面|たいめん}|オンライン|{方|ほう}が|{助|たす}か|{避|さ}け
= la condición o el motivo :: ので|から|が|ため|なら|ば|{上|うえ}で|けれど|ものの|たほうが
! オンラインでも {構|かま}いませんが、{資料|しりょう}を {事前|じぜん}に {送|おく}って いただけますか。 // En línea me va bien, pero ¿podría enviarme antes la documentación?
! {実物|じつぶつ}を {見|み}ながら {話|はな}したいので、できれば {対面|たいめん}の ほうが いいです。 // Quiero hablarlo viendo el producto, así que prefiero que sea presencial.
~ {対面|たいめん} => おっしゃる{通|とお}りですね。では、{月曜日|げつようび}の {午前中|ごぜんちゅう}に {伺|うかが}っても よろしいでしょうか。 // Tiene razón. ¿Podría ir yo el lunes por la mañana?
~ => {承知|しょうち}しました。では、{月曜日|げつようび}の {午前中|ごぜんちゅう}は いかがでしょうか。 // Entendido. ¿Qué tal el lunes por la mañana?
> {資料|しりょう}に ついて、{事前|じぜん}に ご{要望|ようぼう}が ございましたら お{聞|き}かせください。 // Si desea algo en concreto sobre la documentación, dígamelo de antemano.
? Pide algo concreto: un dato, un plazo, un formato…
= tu petición :: ください|{願|ねが}い|いただけ|いただき|{助|たす}か|{欲|ほ}し|{希望|きぼう}|もらえ|{特|とく}に
! {費用|ひよう}の {内訳|うちわけ}を {加|くわ}えて いただけると {助|たす}かります。 // Me ayudaría que incluyeran el desglose de costes.
! {前日|ぜんじつ}までに {送|おく}って いただけますでしょうか。 // ¿Podría enviármela a más tardar el día anterior?
~ {特|とく}に(?:あり|な|ござ) => かしこまりました。 // Entendido.
~ => {承知|しょうち}いたしました。その{点|てん}を {反映|はんえい}させて おきます。 // De acuerdo. Lo tendremos en cuenta.
+
> {人数|にんずう}に ついてですが、そちらからは {何名|なんめい}ほど いらっしゃる {予定|よてい}でしょうか。 // En cuanto al número de asistentes, ¿cuántos vendrán por su parte?
? Di cuántos sois, o que aún no está decidido.
= cuántos :: @num|{名|めい}|{人|にん}|{未定|みてい}|{確定|かくてい}|{次第|しだい}|{決|き}ま|{確認|かくにん}|{検討|けんとう}
! {部長|ぶちょう}を {含|ふく}めて {三名|さんめい}で {伺|うかが}う {予定|よてい}です。 // Iremos tres, incluido el director.
! まだ {確定|かくてい}して いませんので、{決|き}まり{次第|しだい} ご{連絡|れんらく}します。 // Aún no es definitivo; le aviso en cuanto lo sepa.
~ {未定|みてい}|{次第|しだい}|ていません|ておりません|{確認|かくにん} => {承知|しょうち}しました。ご{連絡|れんらく}を お{待|ま}ちして おります。 // De acuerdo. Quedo a la espera.
~ => かしこまりました。{部屋|へや}を {押|お}さえて おきます。 // Muy bien. Reservaré la sala.
> この{度|たび}は {急|きゅう}な お{願|ねが}いに {応|おう}じて いただき、{恐|おそ}れ{入|い}ります。 // Le agradezco que haya atendido una petición tan repentina.
? Quítale importancia y cierra bien la conversación.
= quitar importancia o cerrar :: いいえ|いえ|とんでも|お{互|たが}い|こちらこそ|{気|き}にな|よろしく|{当日|とうじつ}|{楽|たの}しみ|お{気|き}に
! いえ、お{互|たが}い{様|さま}ですから。{当日|とうじつ}は よろしく お{願|ねが}いします。 // No, hoy por ti y mañana por mí. Nos vemos ese día.
! とんでもないです。では、{月曜日|げつようび}に お{目|め}に かかりましょう。 // No hay de qué. Nos vemos el lunes, entonces.
~ => そう おっしゃって いただけると {救|すく}われます。 // Oírle decir eso me alivia.
< では、{失礼|しつれい}いたします。 // Con su permiso.
#C 4 // {震災|しんさい}を {語|かた}り{継|つ}ぐ // Contar lo que pasó // Voluntario del puerto // En el puerto de Kobe, un voluntario enseña el muelle que se conserva tal como lo dejó el terremoto. // @voluntario
> この {岸壁|がんぺき}は、{震災|しんさい}で {壊|こわ}れた まま {残|のこ}されて いるんです。どう {感|かん}じますか。 // Este muelle se conserva roto, como lo dejó el terremoto. ¿Qué le hace sentir?
? Di qué sientes al verlo.
= lo que sientes :: {感|かん}じ|{怖|こわ}|{恐|おそ}ろし|{悲|かな}し|{驚|おどろ}|{言葉|ことば}|{胸|むね}|{思|おも}|{力|ちから}|{想像|そうぞう}|{重|おも}
! {言葉|ことば}が {出|で}ません。{自然|しぜん}の {力|ちから}の {恐|おそ}ろしさを {感|かん}じます。 // Me quedo sin palabras. Se siente lo terrible que es la fuerza de la naturaleza.
! {写真|しゃしん}で {見|み}るのとは {違|ちが}って、{胸|むね}が {痛|いた}みます。 // No es como verlo en fotos: duele.
~ => ええ。{見|み}る{度|たび}に、あの{日|ひ}の {揺|ゆ}れを {思|おも}い{出|だ}します。 // Sí. Cada vez que lo veo recuerdo cómo tembló aquel día.
> {壊|こわ}れた ものを わざわざ {残|のこ}す {必要|ひつよう}は ないと {言|い}う {人|ひと}も います。どう {思|おも}いますか。 // Hay quien dice que no hace falta conservar algo roto. ¿Usted qué opina?
? Toma postura y argumenta.
= tu postura :: {思|おも}|べき|{必要|ひつよう}|{大切|たいせつ}|{重要|じゅうよう}|{残|のこ}|{意味|いみ}|{価値|かち}|{反対|はんたい}|{賛成|さんせい}
= el argumento :: @porque|{忘|わす}|{伝|つた}|{世代|せだい}|{教訓|きょうくん}|{記憶|きおく}|{未来|みらい}|{学|まな}|{備|そな}え|{辛|つら}|{費用|ひよう}|{気持|きも}ち
! {残|のこ}すべきだと {思|おも}います。{形|かたち}が なければ、{人|ひと}は {忘|わす}れて しまいますから。 // Creo que hay que conservarlo: sin algo tangible, la gente olvida.
! {辛|つら}い {思|おも}いを する {方|かた}も いるでしょうが、{次|つぎ}の {世代|せだい}に {伝|つた}える {意味|いみ}は {大|おお}きいと {思|おも}います。 // Habrá a quien le duela, pero transmitirlo a la siguiente generación tiene mucho valor.
~ {忘|わす}|{伝|つた}|{世代|せだい}|{学|まな} => {私|わたし}も {同|おな}じ {気持|きも}ちで、{毎週|まいしゅう} ここに {立|た}って います。 // Yo siento lo mismo, y por eso vengo cada semana.
~ => なるほど。どちらの {意見|いけん}にも {理由|りゆう}が ありますね。 // Ya veo. Ambas posturas tienen sus motivos.
+
> {震災|しんさい}を {知|し}らない {若|わか}い {人|ひと}が {増|ふ}えて います。どうしたら {伝|つた}わると {思|おも}いますか。 // Cada vez hay más jóvenes que no vivieron el terremoto. ¿Cómo cree que se les puede transmitir?
? Propón una manera y explica por qué funcionaría.
= tu propuesta :: {学校|がっこう}|{体験|たいけん}|{話|はなし}|{映像|えいぞう}|{写真|しゃしん}|{訓練|くんれん}|SNS|ネット|{授業|じゅぎょう}|{見学|けんがく}|{直接|ちょくせつ}|{来|き}て|{漫画|まんが}|聞|き(?:き[また]|く|い[たて])
= el argumento :: @porque|{思|おも}|{実感|じっかん}|{自分|じぶん}|{興味|きょうみ}|{想像|そうぞう}|{身近|みぢか}|{方|ほう}が|ば
! {学校|がっこう}の {授業|じゅぎょう}で、{体験|たいけん}した {人|ひと}の {話|はなし}を {直接|ちょくせつ} {聞|き}く ことが {大切|たいせつ}だと {思|おも}います。 // Creo que es importante que escuchen en clase, de viva voz, a quienes lo vivieron.
! {若|わか}い {人|ひと}は {映像|えいぞう}の ほうが {身近|みぢか}なので、{短|みじか}い {動画|どうが}に すれば {伝|つた}わりやすいと {思|おも}います。 // Los jóvenes tienen más a mano el vídeo; en vídeos cortos llegaría mejor.
~ => いい {考|かんが}えですね。{今度|こんど}の {集|あつ}まりで {提案|ていあん}して みます。 // Es una buena idea. La propondré en la próxima reunión.
> あなたの {国|くに}では、{災害|さいがい}に どう {備|そな}えて いますか。 // ¿Cómo se preparan en su país para los desastres?
? Compara o explica qué se hace (o qué no).
= lo que se hace :: {地震|じしん}|{災害|さいがい}|{訓練|くんれん}|{火事|かじ}|{山火事|やまかじ}|{洪水|こうずい}|{準備|じゅんび}|{備|そな}え|{少|すく}な|{多|おお}|{国|くに}|{意識|いしき}|{避難|ひなん}
! {地震|じしん}が {少|すく}ない せいか、{訓練|くんれん}を する {機会|きかい}は ほとんど ありません。 // Quizá porque hay pocos terremotos, casi nunca hacemos simulacros.
! {最近|さいきん}は {洪水|こうずい}が {増|ふ}えて、{備|そな}えに {対|たい}する {意識|いしき}が {高|たか}まって います。 // Últimamente hay más inundaciones y ha crecido la conciencia de prepararse.
~ => そうですか。{備|そな}えは、{災害|さいがい}が {起|お}こる {前|まえ}に しか できませんからね。 // Entiendo. Es que prepararse solo se puede antes de que ocurra.
> お{話|はな}しできて よかったです。{何|なに}か {一言|ひとこと}、この ノートに {残|のこ}して いただけますか。 // Me alegro de haber hablado con usted. ¿Dejaría unas palabras en este cuaderno?
? Deja un mensaje breve.
= tu mensaje :: {忘|わす}|{伝|つた}|{祈|いの}|{平和|へいわ}|{感謝|かんしゃ}|@gracias|{心|こころ}|{命|いのち}|{学|まな}|{町|まち}|{強|つよ}|{思|おも}
! ここで {学|まな}んだ ことを、{国|くに}に {帰|かえ}って {伝|つた}えたいと {思|おも}います。 // Quiero contar en mi país lo que he aprendido aquí.
! この {町|まち}の {強|つよ}さを {決|けっ}して {忘|わす}れません。 // Nunca olvidaré la fortaleza de esta ciudad.
~ => ありがとうございます。{大切|たいせつ}に {読|よ}ませて いただきます。 // Gracias. Lo leeremos con mucho cariño.
+
> {最後|さいご}に、{一|ひと}つ お{聞|き}きしても いいですか。{家|いえ}に {水|みず}や {食料|しょくりょう}の {備|そな}えは ありますか。 // Para acabar, ¿puedo preguntarle algo? ¿Tiene en casa reservas de agua y comida?
? Sé sincero y di qué vas a hacer.
= tu situación :: {水|みず}|{食料|しょくりょう}|{用意|ようい}|{準備|じゅんび}|{備|そな}え|@no|@si|買|か(?:い[また]|う|った|って|おう)|{置|お}い
! {恥|は}ずかしながら、{何|なに}も ありません。{今日|きょう}から {準備|じゅんび}します。 // Me da vergüenza, pero no tengo nada. Empezaré hoy mismo.
! {水|みず}は {置|お}いて ありますが、{食料|しょくりょう}は {足|た}りないかもしれません。 // Agua sí tengo, pero quizá me falte comida.
~ => {気|き}づいた {時|とき}が {始|はじ}め{時|どき}です。{三日分|みっかぶん}あれば、だいぶ {違|ちが}いますよ。 // El mejor momento es cuando uno cae en la cuenta. Con reservas para tres días cambia mucho.
< どうぞ お{気|き}を つけて。 // Vaya con cuidado.
#C 5 // {訳|やく}すと いう こと // El oficio de traducir // Intérprete de Dejima // En Dejima, un intérprete te habla de lo que se pierde entre dos lenguas. // @interprete
> かつて ここでは、{通詞|つうじ}と {呼|よ}ばれる {人々|ひとびと}が {二|ふた}つの {世界|せかい}を つないで いました。あなたも {言葉|ことば}を {学|まな}ぶ {身|み}なら、{訳|やく}せない {言葉|ことば}に {出会|であ}った ことが おありでしょう。 // Aquí, antaño, los llamados tsūji unían dos mundos. Si usted también aprende lenguas, se habrá topado con palabras intraducibles.
? Pon un ejemplo de palabra difícil de traducir y explica por qué.
= el ejemplo :: と{言|い}う|という|「|{言葉|ことば}|{例|たと}えば|{懐|なつ}かし|{木漏|こも}れ|もったいない|よろしく|お{疲|つか}れ|{侘|わ}び|語|いご|んご
= por qué :: @porque|{訳|やく}|{意味|いみ}|ない|ません|{文化|ぶんか}|{背景|はいけい}|{難|むずか}し|ニュアンス|{感覚|かんかく}|{一言|ひとこと}
! {例|たと}えば「お{疲|つか}れ{様|さま}」です。{労|ねぎら}いと {挨拶|あいさつ}を {兼|か}ねる {言葉|ことば}は、{母語|ぼご}には {見当|みあ}たりません。 // Por ejemplo, «otsukaresama». En mi lengua no hay una expresión que sea a la vez reconocimiento y saludo.
! 「{懐|なつ}かしい」には {苦労|くろう}しました。{一言|ひとこと}では {到底|とうてい} {言|い}い{表|あらわ}せないからです。 // Me costó «natsukashii»: es imposible expresarlo en una sola palabra.
~ => {言|い}い{得|え}て {妙|みょう}ですね。{訳|やく}せないと {気|き}づく ところから、{翻訳|ほんやく}は {始|はじ}まるのです。 // Muy bien visto. La traducción empieza justo al darse cuenta de que algo no se puede traducir.
> {通訳|つうやく}は {透明|とうめい}であるべきだと {言|い}われます。しかし、{誤解|ごかい}が {生|しょう}じると {分|わ}かって いながら、{黙|だま}って {訳|やく}すべきでしょうか。 // Dicen que el intérprete debe ser invisible. Pero, si sabe que habrá un malentendido, ¿debe traducir y callar?
? Toma postura y matiza.
= tu postura :: べき|{思|おも}|{考|かんが}え|{立場|たちば}|{責任|せきにん}|わけに|{越権|えっけん}|{補|おぎな}|{説明|せつめい}|{介入|かいにゅう}
= el matiz :: が|とはいえ|ただし|ただ|{場合|ばあい}|もっとも|にせよ|{限|かぎ}|{反面|はんめん}|{一方|いっぽう}|ものの|としても|うえで|{上|うえ}で
! {誤解|ごかい}を {見過|みす}ごすべきでは ないと {思|おも}います。ただし、{私見|しけん}を {挟|はさ}まぬよう、{補足|ほそく}だと {断|ことわ}る {必要|ひつよう}が あります。 // Creo que no debe dejar pasar el malentendido. Eso sí, ha de advertir que es una aclaración, para no colar su opinión.
! {原則|げんそく}としては {介入|かいにゅう}すべきでは ありませんが、{命|いのち}に {関|かか}わる {場合|ばあい}は {別|べつ}だと {考|かんが}えます。 // Como norma no debe intervenir, pero creo que es distinto si hay vidas en juego.
~ => その {線引|せんび}きこそ、{私|わたし}が {四十年|よんじゅうねん} {悩|なや}み{続|つづ}けて きた ことです。 // Trazar esa línea es justo lo que me ha quitado el sueño cuarenta años.
+
> {忠実|ちゅうじつ}だが {硬|かた}い {訳|やく}と、{自由|じゆう}だが {美|うつく}しい {訳|やく}。{一|ひと}つを {選|えら}ぶなら、どちらを {取|と}りますか。 // Una traducción fiel pero rígida, o una libre pero hermosa. Si tuviera que elegir, ¿con cuál se queda?
? Elige según el caso y argumenta.
= tu elección :: {忠実|ちゅうじつ}|{自由|じゆう}|{美|うつく}し|{硬|かた}い|{前者|ぜんしゃ}|{後者|こうしゃ}|{場合|ばあい}|{選|えら}|どちら
= el argumento :: @porque|によって|{読|よ}み{手|て}|{読者|どくしゃ}|{目的|もくてき}|{契約|けいやく}|{文学|ぶんがく}|{意図|いと}|{限|かぎ}|{以上|いじょう}|にこそ
! {契約書|けいやくしょ}なら {前者|ぜんしゃ}、{文学|ぶんがく}なら {後者|こうしゃ}を {選|えら}びます。{読|よ}み{手|て}が {求|もと}める ものが {違|ちが}うからです。 // En un contrato, la primera; en literatura, la segunda. Porque el lector busca cosas distintas.
! {迷|まよ}わず {後者|こうしゃ}を {取|と}ります。{読|よ}まれなければ、{忠実|ちゅうじつ}さも {意味|いみ}を {成|な}さないと {思|おも}うからです。 // Sin dudarlo, la segunda: si nadie la lee, la fidelidad no sirve de nada.
~ => なるほど。{訳|やく}とは {結局|けっきょく}、{誰|だれ}の ために {訳|やく}すのかと いう {問|と}いなのですね。 // Ya veo. Al final, traducir es preguntarse para quién se traduce.
> {機械|きかい}が {瞬時|しゅんじ}に {訳|やく}して くれる {時代|じだい}です。それでも {言葉|ことば}を {学|まな}ぶ {意味|いみ}は、どこに あると お{考|かんが}えですか。 // Vivimos en una época en que las máquinas traducen al instante. Aun así, ¿qué sentido tiene aprender lenguas?
? Defiende tu punto de vista.
= el sentido que le ves :: {学|まな}|{意味|いみ}|{価値|かち}|{自分|じぶん}|{相手|あいて}|{心|こころ}|{文化|ぶんか}|{考|かんが}え{方|かた}|{世界|せかい}|{視点|してん}|{関係|かんけい}|{信頼|しんらい}
= el argumento :: @porque|こそ|{思|おも}|{考|かんが}え|ほかな|{過|す}ぎ|{限|かぎ}らな|得|える|えられ|{広|ひろ}が
! {言葉|ことば}を {学|まな}ぶとは、{別|べつ}の {視点|してん}を {手|て}に {入|い}れる ことに ほかなりません。{機械|きかい}は それを {代|か}わって くれません。 // Aprender una lengua no es otra cosa que adquirir otra mirada, y eso la máquina no lo hace por uno.
! {拙|つたな}くても {自分|じぶん}の {言葉|ことば}で {話|はな}してこそ、{信頼|しんらい}が {生|う}まれると {考|かんが}えます。 // Creo que la confianza nace precisamente al hablar con palabras propias, aunque sean torpes.
~ => {胸|むね}に {響|ひび}きました。{通詞|つうじ}たちも、きっと {頷|うなず}いて いるでしょう。 // Me ha llegado al alma. Seguro que los viejos intérpretes asienten.
+
> {若|わか}い {頃|ころ}、{私|わたし}は {一|ひと}つの {誤訳|ごやく}で {大|おお}きな {商談|しょうだん}を {壊|こわ}した ことが あります。{失敗|しっぱい}から {何|なに}を {学|まな}ぶべきだと お{思|おも}いですか。 // De joven eché a perder un gran negocio por un error de traducción. ¿Qué cree que hay que aprender de los fallos?
? Responde con tacto: reflexiona, sin juzgarle.
= tu reflexión :: {失敗|しっぱい}|{学|まな}|{経験|けいけん}|{謙虚|けんきょ}|{糧|かて}|{認|みと}め|{繰|く}り{返|かえ}|{責任|せきにん}|{誰|だれ}|{大切|たいせつ}|{過|あやま}ち|{教訓|きょうくん}
! {過|あやま}ちを {認|みと}め、{次|つぎ}に {生|い}かす {姿勢|しせい}ではないでしょうか。{誰|だれ}しも {間違|まちが}える ものですから。 // ¿No será la actitud de reconocer el error y aprovecharlo? Al fin y al cabo, todos nos equivocamos.
! その {痛|いた}みを {知|し}って いるからこそ、{言葉|ことば}に {対|たい}して {謙虚|けんきょ}に なれるのだと {思|おも}います。 // Creo que es justamente haber conocido ese dolor lo que nos hace humildes ante las palabras.
~ => そう {言|い}って いただけると、{長年|ながねん}の {重荷|おもに}が {少|すこ}し {軽|かる}く なります。 // Sus palabras alivian un poco una carga de muchos años.
> {今日|きょう}は {実|じつ}に {有意義|ゆういぎ}な {時間|じかん}でした。 // Hoy ha sido un rato de lo más provechoso.
? Corresponde con una cortesía a la altura.
= la cortesía :: こちらこそ|@gracias|{勉強|べんきょう}に|{光栄|こうえい}|{貴重|きちょう}|{恐|おそ}れ{入|い}|{機会|きかい}|お{話|はなし}|{拝聴|はいちょう}|{伺|うかが}
! こちらこそ、{貴重|きちょう}な お{話|はなし}を {伺|うかが}えて {光栄|こうえい}でした。 // El honor ha sido mío: ha sido una conversación valiosísima.
! {大変|たいへん} {勉強|べんきょう}に なりました。また お{目|め}に かかれる {機会|きかい}を {楽|たの}しみに して おります。 // He aprendido mucho. Espero que volvamos a coincidir.
~ => {言葉|ことば}の {海|うみ}は {広|ひろ}い。どうぞ {良|よ}い {航海|こうかい}を。 // El mar de las palabras es ancho. Que tenga buena travesía.
< いつか、あなたの {訳|やく}した {言葉|ことば}に {出会|であ}える {日|ひ}を。 // Ojalá un día me encuentre con palabras traducidas por usted.
#C 5 // {観光|かんこう}と {暮|く}らし // Turismo y vida cotidiana // Etnóloga // En Shirakawa-gō, una etnóloga estudia qué hace el turismo con un pueblo vivo. // @etnologa
> この {村|むら}には {年間|ねんかん} {百万人|ひゃくまんにん}を {超|こ}える {人|ひと}が {訪|おとず}れます。{観光客|かんこうきゃく}の {一人|ひとり}として、どう {受|う}け{止|と}めて いらっしゃいますか。 // A este pueblo vienen más de un millón de personas al año. Como visitante, ¿cómo lo ve usted?
? Reflexiona sobre tu propio papel.
= tu reflexión :: {思|おも}|{感|かん}じ|{考|かんが}え|{申|もう}し{訳|わけ}|{複雑|ふくざつ}|{責任|せきにん}|{迷惑|めいわく}|{配慮|はいりょ}|{住民|じゅうみん}|{暮|く}らし|{自覚|じかく}|{生活|せいかつ}
! {正直|しょうじき}なところ、{複雑|ふくざつ}です。{私|わたし}も {住民|じゅうみん}の {静|しず}かな {暮|く}らしを {乱|みだ}して いる {一人|ひとり}ですから。 // Para ser sincero, es contradictorio: yo también soy de los que alteran la vida tranquila de los vecinos.
! {人|ひと}の {家|いえ}に お{邪魔|じゃま}して いると いう {自覚|じかく}を {持|も}つべきだと {感|かん}じて います。 // Siento que deberíamos ser conscientes de que estamos en casa ajena.
~ => そう {自問|じもん}して くださる {方|かた}が {増|ふ}えれば、{村|むら}も {救|すく}われます。 // Si hubiera más gente que se lo preguntara, sería un alivio para el pueblo.
> とはいえ、{観光|かんこう}の {収入|しゅうにゅう}なくして {茅葺|かやぶ}き{屋根|やね}は {維持|いじ}できません。この {矛盾|むじゅん}を どう {解|と}きますか。 // Ahora bien, sin los ingresos del turismo no se podrían mantener los tejados de paja. ¿Cómo resolvería esta contradicción?
? Propón una medida y reconoce su punto débil.
= tu propuesta :: {制限|せいげん}|{予約|よやく}|{料金|りょうきん}|{税|ぜい}|{人数|にんずう}|{時間|じかん}|{分散|ぶんさん}|{寄付|きふ}|{支援|しえん}|{入場|にゅうじょう}|{規制|きせい}|{協力|きょうりょく}|{仕組|しく}み|{季節|きせつ}
= el punto débil o el matiz :: が|とはいえ|ただし|ただ|もっとも|ものの|としても|{反面|はんめん}|{一方|いっぽう}|けれど|かもしれ|{恐|おそ}れ
! {予約制|よやくせい}に して {人数|にんずう}を {絞|しぼ}っては どうでしょうか。もっとも、{小|ちい}さな {店|みせ}の {収入|しゅうにゅう}が {減|へ}る {恐|おそ}れは あります。 // ¿Y si se limita el número con reservas? Claro que las tiendas pequeñas podrían ingresar menos.
! {入村料|にゅうそんりょう}を {取|と}り、{屋根|やね}の {維持|いじ}に {充|あ}てる {仕組|しく}みが {考|かんが}えられますが、{反発|はんぱつ}も {避|さ}けられないでしょう。 // Se podría cobrar entrada y dedicarla a los tejados, aunque el rechazo sería inevitable.
~ {予約|よやく}|{制限|せいげん}|{人数|にんずう} => {冬|ふゆ}の ライトアップでは、すでに その{方法|ほうほう}を {取|と}り{入|い}れて います。{成果|せいか}は {上々|じょうじょう}ですよ。 // En la iluminación de invierno ya lo hacemos así, y con muy buen resultado.
~ => {一筋縄|ひとすじなわ}では いきませんが、{検討|けんとう}に {値|あたい}する {案|あん}ですね。 // No es nada sencillo, pero merece estudiarse.
+
> {村|むら}を {離|はな}れる {若者|わかもの}も {後|あと}を {絶|た}ちません。{伝統|でんとう}を {守|まも}れと {彼|かれ}らに {求|もと}めるのは、{酷|こく}だと お{思|おも}いですか。 // Los jóvenes no dejan de marcharse. ¿Le parece cruel exigirles que guarden la tradición?
? Opina con matices.
= tu opinión :: {思|おも}|{酷|こく}|{強制|きょうせい}|{選|えら}|{自由|じゆう}|{権利|けんり}|{責任|せきにん}|べき|わけに|{押|お}し{付|つ}け|{考|かんが}え|{本人|ほんにん}
= el matiz :: が|とはいえ|ただし|ただ|もっとも|ものの|としても|{一方|いっぽう}|けれど|{限|かぎ}|だから|からこそ|{以上|いじょう}
! {伝統|でんとう}を {押|お}し{付|つ}けるのは {酷|こく}ですが、{戻|もど}りたいと {思|おも}える {村|むら}に する {責任|せきにん}は {大人|おとな}に あると {思|おも}います。 // Imponer la tradición es cruel, pero los adultos sí tienen la responsabilidad de que el pueblo sea un lugar al que apetezca volver.
! {出|で}て いく {自由|じゆう}を {認|みと}めるべきです。ただ、{外|そと}から {支|ささ}える {道|みち}も {示|しめ}しては いかがでしょうか。 // Hay que reconocerles la libertad de irse. Pero ¿por qué no mostrarles también que se puede ayudar desde fuera?
~ => {耳|みみ}の {痛|いた}い {話|はなし}ですが、{核心|かくしん}を {突|つ}いて いますね。 // Duele oírlo, pero ha dado en el clavo.
> {変|か}わらない ことと {変|か}わり{続|つづ}ける こと、{文化|ぶんか}の {本質|ほんしつ}は どちらに あると お{考|かんが}えですか。 // Permanecer o cambiar sin cesar: ¿dónde cree que está la esencia de la cultura?
? Argumenta tu idea con un ejemplo o un contraste.
= tu idea :: {変|か}わ|{本質|ほんしつ}|{両方|りょうほう}|{受|う}け{継|つ}|{守|まも}|{文化|ぶんか}|{伝統|でんとう}|{生|い}き|{形|かたち}|{精神|せいしん}
= el argumento :: @porque|こそ|{例|たと}えば|が|ながら|{思|おも}|{考|かんが}え|にすぎ|つつ|ように
! {形|かたち}を {変|か}えながらも {精神|せいしん}を {受|う}け{継|つ}ぐ ことにこそ、{本質|ほんしつ}が あると {考|かんが}えます。 // Creo que la esencia está justamente en transmitir el espíritu aunque cambie la forma.
! {屋根|やね}も {数十年|すうじゅうねん}ごとに {葺|ふ}き{替|か}えるからこそ {残|のこ}って います。{変|か}わるから {続|つづ}くのだと {思|おも}います。 // También los tejados perduran porque se rehacen cada varias décadas. Creo que lo que dura es lo que cambia.
~ {屋根|やね} => まさに、この {屋根|やね}が その {答|こた}えですね。 // Exacto: este tejado es la respuesta.
~ => {示唆|しさ}に {富|と}む お{考|かんが}えです。{論文|ろんぶん}に {引用|いんよう}したい くらいです。 // Es una idea muy sugerente. Me dan ganas de citarla en mi artículo.
+
> {私|わたし}は {外|そと}から {来|き}た {研究者|けんきゅうしゃ}です。{他人|たにん}の {文化|ぶんか}を {語|かた}る {資格|しかく}が あるのかと、{今|いま}でも {自問|じもん}します。 // Soy una investigadora venida de fuera. Todavía me pregunto si tengo derecho a hablar de una cultura ajena.
? Dale tu punto de vista sobre la mirada de fuera.
= tu punto de vista :: {外|そと}|{視点|してん}|{資格|しかく}|{敬意|けいい}|{立場|たちば}|{距離|きょり}|{客観|きゃっかん}|{気|き}づ|{耳|みみ}を{傾|かたむ}け|{対話|たいわ}|{尊重|そんちょう}
! {外|そと}からの {視点|してん}だからこそ {見|み}える ものも あると {思|おも}います。{敬意|けいい}さえ {失|うしな}わなければ。 // Creo que hay cosas que solo se ven desde fuera, siempre que no se pierda el respeto.
! {資格|しかく}よりも、{住民|じゅうみん}の {声|こえ}に {耳|みみ}を {傾|かたむ}け{続|つづ}ける {姿勢|しせい}が {問|と}われるのでは ないでしょうか。 // ¿No importa más que el derecho la actitud de seguir escuchando a los vecinos?
~ => {背中|せなか}を {押|お}して いただいた {気|き}が します。 // Siento que me ha dado un empujón.
> {今夜|こんや}、{囲炉裏|いろり}を {囲|かこ}む {集|あつ}まりが あります。よろしければ、ご{一緒|いっしょ}に いかがですか。 // Esta noche nos reunimos en torno al hogar. Si le apetece, ¿nos acompaña?
? Acepta con humildad, o declina con elegancia.
= aceptar o declinar :: {喜|よろこ}んで|ぜひ|{光栄|こうえい}|{言葉|ことば}に{甘|あま}え|お{邪魔|じゃま}|{残念|ざんねん}|あいにく|{遠慮|えんりょ}|{恐縮|きょうしゅく}|{参加|さんか}|{伺|うかが}|せっかく
! お{言葉|ことば}に {甘|あま}えて、ぜひ お{邪魔|じゃま}させて いただきます。 // Acepto su amable invitación; iré encantado.
! せっかくの お{誘|さそ}いですが、あいにく {今晩|こんばん}の うちに {戻|もど}らねば なりません。 // Le agradezco mucho la invitación, pero por desgracia debo volver esta misma noche.
~ あいにく|{残念|ざんねん}|{遠慮|えんりょ}|ねばな|{戻|もど} => それは {残念|ざんねん}です。またの {機会|きかい}に、ぜひ。 // Qué lástima. En otra ocasión, sin falta.
~ => {村|むら}の {者|もの}も {喜|よろこ}びます。{昔話|むかしばなし}が {尽|つ}きませんよ。 // La gente del pueblo se alegrará. Hay historias para rato.
< {足元|あしもと}に お{気|き}を つけて。 // Cuidado con dónde pisa.
#V C1_1 2
> お{飲|の}み{物|もの}は {何|なに}が いいですか。{今日|きょう}は コーヒーが ありません。 // ¿Qué quiere de beber? Hoy no tenemos café.
? Pide otra bebida.
! じゃあ、{紅茶|こうちゃ}を ください。 // Entonces, un té negro.
! ジュースを お{願|ねが}いします。 // Un zumo, por favor.
~ コーヒー => すみません。コーヒーは {明日|あした}までありません。お{水|みず}を {持|も}って きますね。 // Lo siento, no hay café hasta mañana. Le traigo agua.
~ => はい、すみません。ありがとうございます。 // Muy bien. Disculpe, y gracias.
#V C1_2 5
> {日曜日|にちようび}に {友達|ともだち}と {公園|こうえん}へ {行|い}きます。いっしょに どうですか。 // El domingo voy al parque con unos amigos. ¿Te vienes?
! はい、{行|い}きたいです。{何時|なんじ}ですか。 // Sí, quiero ir. ¿A qué hora?
! ごめんなさい。{日曜日|にちようび}は {仕事|しごと}です。 // Lo siento. El domingo trabajo.
~ ちょっと|すみません|ごめん|だめ|いいえ|{忙|いそが}し|ません|{仕事|しごと} => そうですか。じゃあ、また {今度|こんど}。 // Ah, bueno. Otra vez será.
~ => よかった！{十時|じゅうじ}に {駅|えき}で {会|あ}いましょう。 // ¡Genial! Quedamos a las diez en la estación.
#V C1_3 3
> {歩|ある}くと {四十分|よんじゅっぷん}です。バスで {行|い}きますか。 // Andando son cuarenta minutos. ¿Va en autobús?
? Di cómo quieres ir, o pregunta por el autobús.
= cómo vas a ir :: バス|{歩|ある}|タクシー|{電車|でんしゃ}|{自転車|じてんしゃ}|はい|ええ|どこ
! はい。バスは どこですか。 // Sí. ¿Dónde está el autobús?
! いいえ、{歩|ある}いて {行|い}きます。 // No, voy andando.
~ {歩|ある} => {元気|げんき}ですね！がんばって ください。 // ¡Qué energía! Ánimo.
~ => バスは この {前|まえ}から {出|で}ます。 // El autobús sale de aquí delante.
#V C1_4 4
> {来週|らいしゅう}は {休|やす}みです。{何|なに}を しますか。 // La semana que viene es fiesta. ¿Qué vas a hacer?
? Cuenta tus planes.
= tu plan :: ます|たい|です|つもり|行|い(?:き[また]|く|った|って|こう|け[まるば])|見|み(?:ま[すし]|た[いらり]|て|る)|{休|やす}
! {友達|ともだち}と {海|うみ}へ {行|い}きます。 // Voy a la playa con unos amigos.
! うちで ゆっくり {休|やす}みたいです。 // Quiero descansar en casa.
~ => いいですね。{楽|たの}しい {休|やす}みに なりますよ。 // ¡Qué bien! Serán unas buenas vacaciones.
#V C2_1 2
> {昨日|きのう}、{何|なに}か いつもと {違|ちが}う ことを しましたか。 // ¿Hizo ayer algo fuera de lo normal?
? Cuenta qué hiciste o qué comiste, o di que nada especial.
= qué hiciste :: ました|たんです|{食|た}べ|飲|の(?:み[また]|む|んだ|んで|もう)|{特|とく}に|@no|{何|なに}も|{働|はたら}|{走|はし}|寝|ね(?:ま[すし]|て|る)
! {古|ふる}い {牛乳|ぎゅうにゅう}を {飲|の}んで しまいました。 // Me bebí una leche caducada.
! いいえ、{特|とく}に {何|なに}も して いません。 // No, no hice nada especial.
~ => なるほど。ちょっと {診|み}て みましょう。 // Ya veo. Vamos a mirarlo.
#V C2_2 3
> {申|もう}し{訳|わけ} ございません。{修理|しゅうり}に {一時間|いちじかん}ほど かかります。お{待|ま}ちに なりますか。 // Lo sentimos mucho. La reparación tardará una hora. ¿Espera usted?
? Di si esperas, si sales mientras tanto o si prefieres cambiar.
= tu decisión :: 待|ま(?:ち[またよ]|つ|って|った|とう)|{出|で}かけ|{大丈夫|だいじょうぶ}|{変|か}え|{別|べつ}|{散歩|さんぽ}|{外|そと}|{食事|しょくじ}|{困|こま}|はい|{食|た}べ
! {待|ま}って いる {間|あいだ}に、{散歩|さんぽ}して きます。 // Mientras espero, saldré a pasear.
! {一時間|いちじかん}は ちょっと……。{別|べつ}の {部屋|へや}に {変|か}えて もらえますか。 // Una hora es mucho… ¿Me pueden cambiar de habitación?
~ {変|か}え|{別|べつ}|{困|こま} => かしこまりました。{別|べつ}の お{部屋|へや}を ご{用意|ようい}します。 // De acuerdo. Le preparamos otra habitación.
~ => ありがとうございます。{終|お}わりましたら、お{電話|でんわ}します。 // Gracias. Le llamaremos al terminar.
#V C2_3 2
> {実|じつ}は お{金|かね}が あまり なくて……。{何|なに}を しようか？ // La verdad es que ando mal de dinero… ¿Qué hacemos?
? Propón algo barato.
= un plan barato :: {公園|こうえん}|{散歩|さんぽ}|うち|{家|いえ}|{映画|えいが}|ゲーム|{作|つく}|{図書館|としょかん}|{弁当|べんとう}|ピクニック|{歩|ある}|{海|うみ}|{山|やま}|{川|かわ}|{安|やす}い|{無料|むりょう}
! お{弁当|べんとう}を {作|つく}って、{公園|こうえん}で {食|た}べようよ。 // Hagamos un bento y comamos en el parque.
! うちで {映画|えいが}を {見|み}ない？ // ¿Vemos una peli en casa?
~ => いいね！お{金|かね}が なくても {楽|たの}しめるね。 // ¡Genial! Sin dinero también se pasa bien.
#V C2_4 3
> {土曜日|どようび}と {日曜日|にちようび}は {特|とく}に {忙|いそが}しいんですが、{働|はたら}けますか。 // Los sábados y domingos hay mucho trabajo. ¿Podría esos días?
? Di si puedes, o explica qué día no.
= si puedes :: {大丈夫|だいじょうぶ}|{働|はたら}け|できます|土|どよう|{日|にち}|{曜|よう}|@si|@perdon|{週末|しゅうまつ}|だけ
! はい、{週末|しゅうまつ}は いつでも {大丈夫|だいじょうぶ}です。 // Sí, los fines de semana puedo siempre.
! {土曜日|どようび}は {働|はたら}けますが、{日曜日|にちようび}は {用事|ようじ}が あります。 // El sábado puedo, pero el domingo tengo cosas que hacer.
~ => わかりました。{相談|そうだん}して {決|き}めましょう。 // De acuerdo. Lo hablamos y decidimos.
`;
