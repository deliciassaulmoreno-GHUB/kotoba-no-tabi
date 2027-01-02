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
#C 3 // {体|からだ}を {動|うご}かす {習慣|しゅうかん} // Hábitos saludables // Corredora // Una corredora estira junto al foso del castillo de Osaka y te pregunta por tus hábitos. // @corredora
> おはようございます。よく ここで {会|あ}いますね。{普段|ふだん}、{何|なに}か {運動|うんどう}を して いますか。 // Buenos días. Nos vemos mucho por aquí. ¿Suele hacer algún deporte?
? Cuenta qué ejercicio haces, o por qué no haces.
= tu ejercicio o su falta :: {運動|うんどう}|{歩|ある}|{散歩|さんぽ}|{走|はし}|{泳|およ}|{水泳|すいえい}|ヨガ|ジム|{自転車|じてんしゃ}|サッカー|テニス|{筋|きん}トレ|ダンス|{階段|かいだん}|{何|なに}も|して(?:います|いません|いない|る)
! {毎朝|まいあさ}、{会社|かいしゃ}まで {歩|ある}くように して います。 // Todas las mañanas procuro ir andando al trabajo.
! {運動|うんどう}した ほうが いいと {分|わ}かって いるんですが、なかなか {続|つづ}きません。 // Sé que debería hacer ejercicio, pero no consigo mantenerlo.
~ {続|つづ}きません|{続|つづ}かない|{何|なに}も|していません|してない|@no => {分|わ}かります。{私|わたし}も {最初|さいしょ}は {三日|みっか}で やめて しまいました。 // Lo entiendo. Yo al principio lo dejé a los tres días.
~ => いいですね。{無理|むり}なく {続|つづ}けるのが {一番|いちばん}です。 // ¡Qué bien! Lo mejor es mantenerlo sin forzar.
+
> おはようございます。{今日|きょう}も {暑|あつ}く なりそうですね。{体調|たいちょう}は いかがですか。 // Buenos días. Hoy también parece que va a hacer calor. ¿Qué tal se encuentra?
? Di cómo estás y por qué.
= cómo te encuentras :: {元気|げんき}|{調子|ちょうし}|{体調|たいちょう}|{疲|つか}|{眠|ねむ}|{悪|わる}い|{良|い}い|よく|{大丈夫|だいじょうぶ}|{痛|いた}|だるい|{絶好調|ぜっこうちょう}
= el motivo :: @porque|て|おかげ|せい
! ゆうべ よく {寝|ね}たので、{調子|ちょうし}が いいです。 // Anoche dormí bien, así que estoy en forma.
! {寝不足|ねぶそく}の せいで、{少|すこ}し {体|からだ}が だるいんです。 // Por dormir poco, me noto algo flojo/a.
~ {疲|つか}|{悪|わる}|{眠|ねむ}|{痛|いた}|だるい|{寝不足|ねぶそく} => それは いけませんね。{今日|きょう}は {無理|むり}を しないで くださいね。 // Vaya. Hoy no se fuerce, ¿eh?
~ => それは {何|なに}よりです。 // Me alegro mucho.
> {私|わたし}は {走|はし}り{始|はじ}めてから、{朝|あさ}ごはんが おいしく なりました。{食事|しょくじ}で {気|き}を つけて いる ことは ありますか。 // Desde que empecé a correr, me sabe mejor el desayuno. ¿Cuida algo de la alimentación?
? Explica qué haces, o qué no consigues hacer, con la comida.
= la comida :: {食|た}べ|{飲|の}|{野菜|やさい}|{塩|しお}|{甘|あま}い|{果物|くだもの}|{朝|あさ}ご|{料理|りょうり}|{肉|にく}|{魚|さかな}|お{酒|さけ}|{水|みず}|{自炊|じすい}|{外食|がいしょく}|{特|とく}に
! できるだけ {野菜|やさい}を たくさん {食|た}べるように して います。 // Procuro comer toda la verdura que puedo.
! {甘|あま}い {物|もの}を {減|へ}らそうと {思|おも}って いるのに、つい {食|た}べて しまいます。 // Quiero reducir los dulces, pero al final siempre caigo.
~ しまい|しまう|ちゃう|つい|{外食|がいしょく}|{特|とく}に => ははは、たまには いいじゃ ないですか。{我慢|がまん}の しすぎも {体|からだ}に {悪|わる}いですよ。 // Ja, ja, de vez en cuando no pasa nada. Aguantarse demasiado tampoco es sano.
~ => さすがですね。{私|わたし}も {見習|みなら}わないと。 // Qué bien. Debería aprender de usted.
> {実|じつ}は、{来月|らいげつ} {市民|しみん}マラソンが あるんです。{一緒|いっしょ}に {出|で}て みませんか。{五|ご}キロの コースも ありますよ。 // El mes que viene hay una carrera popular. ¿Se anima a participar conmigo? También hay un recorrido de cinco kilómetros.
? Acepta con alguna duda, o rechaza con una razón.
= tu respuesta :: {出|で}ます|{出|で}て|{出|で}たい|{参加|さんか}|{挑戦|ちょうせん}|やって|ぜひ|{無理|むり}|{自信|じしん}|{難|むずか}し|{今回|こんかい}|{遠慮|えんりょ}|{応援|おうえん}|@perdon|{考|かんが}え
= la razón o la duda :: @porque|けど|けれど|が|なら|かどうか|でも
! {五|ご}キロなら {走|はし}れるかもしれません。ぜひ {挑戦|ちょうせん}して みたいです。 // Cinco kilómetros quizá sí pueda. Me encantaría intentarlo.
! {誘|さそ}って くれて うれしいんですが、{自信|じしん}が ないので、{今回|こんかい}は {応援|おうえん}に {行|い}きます。 // Gracias por invitarme, pero no me veo capaz; esta vez iré a animar.
~ {応援|おうえん}|{遠慮|えんりょ}|{無理|むり}|@perdon|{自信|じしん}が(?:ない|なく|ありません) => {残念|ざんねん}ですけど、{気|き}が {変|か}わったら いつでも {言|い}って くださいね。 // Qué pena, pero si cambia de idea, dígamelo cuando quiera.
~ => やった！ では、{来週|らいしゅう}から {一緒|いっしょ}に {練習|れんしゅう}しましょう。 // ¡Bien! Pues a partir de la semana que viene entrenamos juntos.
> {長|なが}く {続|つづ}ける ために、{何|なに}が {一番|いちばん} {大切|たいせつ}だと {思|おも}いますか。 // ¿Qué cree que es lo más importante para mantener un hábito?
? Da tu opinión con una razón.
= lo importante :: {楽|たの}し|{無理|むり}|{目標|もくひょう}|{友達|ともだち}|{仲間|なかま}|{毎日|まいにち}|{少|すこ}し|{習慣|しゅうかん}|{気持|きも}ち|{決|き}め|{休|やす}|{大切|たいせつ}|{大事|だいじ}
= tu opinión o razón :: {思|おも}|@porque|こと|でしょう|たほうが|ば
! {無理|むり}を しないで、{少|すこ}しずつ {続|つづ}ける ことだと {思|おも}います。 // Creo que ir poco a poco, sin forzarse.
! {仲間|なかま}が いれば、{楽|たの}しく {続|つづ}けられると {思|おも}います。 // Si se tienen compañeros, creo que se mantiene a gusto.
~ {仲間|なかま}|{友達|ともだち}|{一緒|いっしょ} => {本当|ほんとう}に そうですね。{今日|きょう}から {私|わたし}たちも {仲間|なかま}です。 // Cuánta razón. Desde hoy, nosotros también somos compañeros.
~ => いい {考|かんが}えですね。{私|わたし}も {忘|わす}れないように します。 // Buena idea. Procuraré no olvidarlo.
< では、もう {一周|いっしゅう} {走|はし}って きます。また {明日|あした}！ // Bueno, voy a dar otra vuelta. ¡Hasta mañana!
#C 3 // {受験生|じゅけんせい}の {悩|なや}み // Dar consejo a quien estudia // Estudiante de oposiciones // En un puesto de Fukuoka, un opositor agobiado busca con quién hablar. Te trata con confianza. // @opositor // casual
> はあ…。{来月|らいげつ} {試験|しけん}なのに、{全然|ぜんぜん} {集中|しゅうちゅう}できないんだ。こういう {時|とき}、どう してる？ // Ay… El examen es el mes que viene y no consigo concentrarme. ¿Tú qué haces en estos casos?
? Cuéntale qué haces tú o aconséjale algo.
= tu consejo :: たら|たほうが|{方|ほう}が|してる|しています|する|{休|やす}|寝|ね[るてたま]|{散歩|さんぽ}|{場所|ばしょ}|{音楽|おんがく}|コーヒー|スマホ|{決|き}め|みて|{図書館|としょかん}|{運動|うんどう}
! {少|すこ}し {散歩|さんぽ}したら？ {気分|きぶん}が {変|か}わるよ。 // ¿Y si das un paseo? Cambias de aires.
! {私|わたし}は スマホを {別|べつ}の {部屋|へや}に {置|お}いてるよ。 // Yo dejo el móvil en otra habitación.
~ スマホ|{携帯|けいたい} => うっ、{耳|みみ}が {痛|いた}い。{今|いま}も {見|み}てた ところなんだ。 // Uf, me has pillado. Justo lo estaba mirando.
~ => なるほど。{今日|きょう} {帰|かえ}ったら やって みるよ。 // Ya veo. Hoy al volver lo pruebo.
> {親|おや}には「もっと {頑張|がんば}れ」って {言|い}われるんだ。でも、もう {十分|じゅうぶん} {頑張|がんば}ってるのに…。 // Mis padres me dicen que me esfuerce más. Pero si ya me esfuerzo de sobra…
? Muéstrale que le entiendes y anímale.
= comprensión :: {分|わ}かる|{分|わ}かり|{大変|たいへん}|つらい|{辛|つら}|{頑張|がんば}って|よね|{嫌|いや}|{気持|きも}ち|そうだ|{疲|つか}|{偉|えら}|すごい|{無理|むり}
! その {気持|きも}ち、よく {分|わ}かるよ。{十分|じゅうぶん} {頑張|がんば}ってると {思|おも}う。 // Te entiendo muy bien. Creo que te esfuerzas de sobra.
! それは つらいね。でも、{心配|しんぱい}してるから そう {言|い}うんじゃ ない？ // Qué duro. Pero quizá lo dicen porque se preocupan, ¿no?
~ {心配|しんぱい} => まあ、そうかもしれないな。{今度|こんど} {電話|でんわ}して みるよ。 // Bueno, puede ser. Les llamaré un día de estos.
~ => ありがとう。そう {言|い}って くれるだけで {楽|らく}に なるよ。 // Gracias. Solo con que me lo digas ya me siento mejor.
+
> {友達|ともだち}は みんな {就職|しゅうしょく}して、{楽|たの}しそうなんだ。{俺|おれ}だけ {置|お}いて いかれた {気|き}が して…。 // Mis amigos ya trabajan todos y se les ve felices. Siento que solo yo me he quedado atrás…
? Consuélale con tus palabras.
= el consuelo :: {自分|じぶん}|ペース|{人|ひと}それぞれ|{比|くら}べ|{大丈夫|だいじょうぶ}|{焦|あせ}|{気持|きも}ち|{分|わ}か|{遅|おそ}く|{夢|ゆめ}|{必要|ひつよう}|{頑張|がんば}
! {人|ひと}と {比|くら}べなくても いいよ。{自分|じぶん}の ペースで {大丈夫|だいじょうぶ}。 // No hace falta compararse. Ve a tu ritmo, no pasa nada.
! {焦|あせ}る {気持|きも}ちは {分|わ}かるけど、{遅|おそ}すぎる ことは ないよ。 // Entiendo las prisas, pero nunca es demasiado tarde.
~ => そうだよな。{人|ひと}は {人|ひと}、{俺|おれ}は {俺|おれ}だ。 // Es verdad. Ellos son ellos y yo soy yo.
> ところで、{日本語|にほんご}、{上手|じょうず}だね。どうやって {続|つづ}けてきたの？ // Por cierto, hablas muy bien japonés. ¿Cómo has hecho para no dejarlo?
? Explica cómo estudias o qué te ayuda a seguir.
= cómo lo haces :: {毎日|まいにち}|{毎朝|まいあさ}|{少|すこ}し|{好|す}き|{楽|たの}し|ドラマ|アニメ|{本|ほん}|{漫画|まんが}|ゲーム|{友達|ともだち}|{話|はな}|{単語|たんご}|{勉強|べんきょう}|{続|つづ}け|アプリ|{旅行|りょこう}|{聞|き}
! {毎日|まいにち} {少|すこ}しだけでも {読|よ}むように してるんだ。 // Procuro leer todos los días, aunque sea un poco.
! {好|す}きな ドラマを {見|み}ながら {覚|おぼ}えたよ。 // Aprendí viendo las series que me gustan.
~ ゲーム|アニメ|ドラマ|{漫画|まんが}|{好|す}き|{楽|たの}し => いいなあ。{楽|たの}しいから {続|つづ}くんだね。 // Qué envidia. Claro, dura porque te divierte.
~ => {毎日|まいにち}の {積|つ}み{重|かさ}ねか。{見習|みなら}わないとな。 // Un poco cada día, ¿eh? Tengo que tomar ejemplo.
> {試験|しけん}が {終|お}わったら、{何|なに}か おいしい {物|もの}でも {食|た}べに {行|い}かない？ // Cuando pase el examen, ¿vamos a comer algo rico?
? Acepta y propón qué o cuándo, o pon una excusa.
= tu respuesta :: {行|い}|いいね|いいよ|ぜひ|もちろん|@perdon|{忙|いそが}し|{食|た}べ|{楽|たの}しみ|{約束|やくそく}
= la propuesta o la razón :: ラーメン|{寿司|すし}|{焼|や}き|{肉|にく}|{魚|さかな}|{鍋|なべ}|カレー|{店|みせ}|@dia|@porque|{終|お}わったら|{後|あと}|{屋台|やたい}|けど|{物|もの}|{料理|りょうり}
! いいね！ もつ{鍋|なべ}が {食|た}べたいな。 // ¡Genial! Me apetece motsunabe.
! ぜひ {行|い}こう。{試験|しけん}の {次|つぎ}の {週末|しゅうまつ}は どう？ // ¡Claro! ¿Qué tal el fin de semana después del examen?
~ @perdon|{忙|いそが}し => そっか。じゃあ、{時間|じかん}が できたら {連絡|れんらく}して。 // Vaya. Pues cuando tengas tiempo, dime algo.
~ => {決|き}まり！ それを {楽|たの}しみに {頑張|がんば}るよ。 // ¡Hecho! Aguantaré pensando en eso.
> {話|はなし}を {聞|き}いて もらって、{元気|げんき}が {出|で}てきた。もう {一時間|いちじかん}、{勉強|べんきょう}してから {寝|ね}るよ。 // Hablar contigo me ha animado. Voy a estudiar una hora más antes de dormir.
? Despídete deseándole suerte, sin que se pase.
= ánimo o cuidado :: {頑張|がんば}|{応援|おうえん}|{無理|むり}|{早|はや}く|寝|ね[るてたま]|{休|やす}|{大丈夫|だいじょうぶ}|きっと|{合格|ごうかく}|{体|からだ}|{気|き}を
! {無理|むり}しないでね。{応援|おうえん}してるよ。 // No te pases. Tienes todo mi apoyo.
! きっと {合格|ごうかく}できるよ。{頑張|がんば}って！ // Seguro que apruebas. ¡Ánimo!
~ {無理|むり}|{早|はや}く|寝|ね[るてたま]|{休|やす} => うん、{今日|きょう}は {早|はや}めに {寝|ね}るよ。 // Sí, hoy me acostaré pronto.
~ => ありがとう。{合格|ごうかく}したら、{一番|いちばん}に {知|し}らせるよ！ // Gracias. ¡Si apruebo, serás el primero en saberlo!
< じゃあ、また ここで {会|あ}おう！ // ¡Nos vemos aquí otro día!
#C 3 // {国|くに}の {料理|りょうり} // La comida de tu país // Vendedora del mercado // En el mercado matinal de Takayama, una vendedora quiere saber qué se come en tu tierra. // @asaichi
> いらっしゃい！ {朝|あさ}{採|と}れたばかりの トマトだよ。お{国|くに}では、トマトで {何|なに}を {作|つく}るんだい？ // ¡Pase, pase! Tomates recién cogidos. En su país, ¿qué hacen con el tomate?
? Nombra un plato y explica un poco cómo es.
= el plato :: サラダ|スープ|ソース|ガスパチョ|パスタ|パン|{料理|りょうり}|{煮|に}|{焼|や}|パエリア|ピザ|{作|つく}|という|といって
= cómo es :: {冷|つめ}た|{温|あたた}か|{入|い}れ|{混|ま}ぜ|{使|つか}|{一緒|いっしょ}|{塩|しお}|オリーブ|{油|あぶら}|{野菜|やさい}|{煮|に}|{焼|や}|{切|き}|のせ|{塗|ぬ}|{食|た}べ|{作|つく}|おいし
! ガスパチョという {冷|つめ}たい スープを {作|つく}ります。 // Hacemos una sopa fría que se llama gazpacho.
! パンに トマトを {塗|ぬ}って、{塩|しお}と オリーブオイルを かけて {食|た}べます。 // Untamos tomate en el pan y lo comemos con sal y aceite de oliva.
~ {冷|つめ}た => へえ、{冷|つめ}たい スープ！ {夏|なつ}に ぴったりだねえ。 // ¡Anda, sopa fría! Ideal para el verano.
~ => おいしそうだねえ。{今度|こんど} {作|つく}って みるよ。 // Suena riquísimo. Un día lo hago.
> {日本|にほん}の {食|た}べ{物|もの}で、{最初|さいしょ} びっくりした ものは あるかい？ // ¿Hay alguna comida japonesa que le sorprendiera al principio?
? Cuenta cuál y qué te pareció.
= la comida :: {納豆|なっとう}|{刺身|さしみ}|{卵|たまご}|{梅干|うめぼ}し|わさび|{魚|さかな}|タコ|{海苔|のり}|{味噌|みそ}|あんこ|{豆|まめ}|こんにゃく|{馬|うま}|{生|なま}|{寿司|すし}|お{茶|ちゃ}|{漬物|つけもの}|{特|とく}に
= qué te pareció :: びっくり|{驚|おどろ}|おいし|{臭|くさ}|{匂|にお}|{苦手|にがて}|{好|す}き|{食|た}べられ|{最初|さいしょ}|{今|いま}|{慣|な}れ|{変|へん}|{辛|から}|{甘|あま}|{酸|す}っぱ|@no
! {納豆|なっとう}です。{最初|さいしょ}は {匂|にお}いが {苦手|にがて}でしたが、{今|いま}は {大好|だいす}きです。 // El nattō. Al principio no soportaba el olor, pero ahora me encanta.
! {生|なま}の {卵|たまご}を {食|た}べるのに {驚|おどろ}きました。 // Me sorprendió que se comiera huevo crudo.
~ {納豆|なっとう} => あはは、やっぱり！ {体|からだ}に いいから、{毎朝|まいあさ} {食|た}べなさいよ。 // ¡Ja, ja, lo sabía! Es muy sano, cómalo cada mañana.
~ => そうかい。{所|ところ} {変|か}われば {品|しな} {変|か}わる、だねえ。 // ¿Ah, sí? En cada tierra, su costumbre.
+
> うちの {漬物|つけもの}、{一|ひと}つ {食|た}べて みて。どうだい、{正直|しょうじき}に {言|い}って いいよ。 // Pruebe uno de nuestros encurtidos. ¿Qué tal? Sea sincero/a.
? Di qué te parece con algún detalle.
= el sabor :: おいし|{美味|おい}し|うま|{味|あじ}|{酸|す}っぱ|しょっぱ|{塩|しお}|{甘|あま}|{辛|から}|{歯|は}ごたえ|{香|かお}り|{好|す}き|ご{飯|はん}|さっぱり
! さっぱりして いて、とても おいしいです。ご{飯|はん}に {合|あ}いそうですね。 // Es fresco y está buenísimo. Debe de ir muy bien con arroz.
! {少|すこ}し しょっぱいですが、{好|す}きな {味|あじ}です。 // Está un poco salado, pero me gusta.
~ しょっぱ|{塩|しお}|{辛|から} => {山|やま}の {冬|ふゆ}は {長|なが}いからね。{昔|むかし}は {塩|しお}で {保存|ほぞん}したんだよ。 // Es que el invierno en la montaña es largo. Antes se conservaba con sal.
~ => うれしいねえ。{母|はは}から {習|なら}った {味|あじ}なんだよ。 // ¡Qué alegría! Es la receta de mi madre.
> お{国|くに}では、{家族|かぞく}が {集|あつ}まる {日|ひ}に {何|なに}を {食|た}べるの？ // ¿Qué comen en su país cuando se reúne la familia?
? Cuenta la ocasión y la comida.
= la ocasión :: クリスマス|{正月|しょうがつ}|{誕生日|たんじょうび}|{日曜日|にちようび}|{週末|しゅうまつ}|{祭|まつ}り|{夏|なつ}|{冬|ふゆ}|{時|とき}|{日|ひ}|{毎週|まいしゅう}|{集|あつ}ま
= la comida :: {食|た}べ|{作|つく}|{焼|や}|{肉|にく}|{魚|さかな}|ケーキ|お{菓子|かし}|{料理|りょうり}|スープ|パエリア|{鶏|とり}|ワイン|{飲|の}
! {日曜日|にちようび}に {家族|かぞく}が {集|あつ}まって、{父|ちち}が パエリアを {作|つく}ります。 // Los domingos se reúne la familia y mi padre hace paella.
! クリスマスには、{祖母|そぼ}が {作|つく}った スープを みんなで {食|た}べます。 // En Navidad comemos todos la sopa que hace mi abuela.
~ {祖母|そぼ}|おばあ|{母|はは}|{父|ちち}|お{母|かあ}|お{父|とう} => {家族|かぞく}の {味|あじ}だね。{離|はな}れて いると {恋|こい}しく なるでしょう。 // El sabor de casa. De lejos se echa de menos, ¿verdad?
~ => にぎやかで いいねえ。うちも {正月|しょうがつ}は {大騒|おおさわ}ぎだよ。 // Qué animado. En mi casa, en Año Nuevo, también es una fiesta.
> この {辺|へん}の {名物|めいぶつ}も {試|ため}して いってよ。{飛騨牛|ひだぎゅう}と {朴葉|ほおば}みそ、どっちが いい？ // Pruebe también lo típico de aquí. ¿Ternera de Hida o miso en hoja de magnolia?
? Elige y da una razón, o pregunta algo.
= tu elección :: {牛|ぎゅう}|{肉|にく}|みそ|{味噌|みそ}|{両方|りょうほう}|{前|まえ}の|{後|あと}の|どちら|どっち|おすすめ
= la razón o la pregunta :: @porque|か$|{食|た}べた|{初|はじ}めて|{好|す}き|{食|た}べられ|ないので|みたい|{気|き}に
! {食|た}べた ことが ないので、{朴葉|ほおば}みそに します。 // Como no lo he probado nunca, me quedo con el miso en hoja de magnolia.
! {飛騨牛|ひだぎゅう}が {食|た}べて みたいです。どこで {食|た}べられますか。 // Me gustaría probar la ternera de Hida. ¿Dónde se puede comer?
~ どこ|か$|ますか|ですか => この {道|みち}を まっすぐ {行|い}った {角|かど}の {店|みせ}が おすすめだよ。 // Le recomiendo la tienda de la esquina, siguiendo recto por esta calle.
~ => いいのを {選|えら}んだねえ。ご{飯|はん}が {何杯|なんばい}でも {食|た}べられるよ。 // Buena elección. Se puede uno comer los tazones de arroz que quiera.
> おしゃべりに {付|つ}き{合|あ}って くれて ありがとうね。はい、トマト、おまけ！ // Gracias por la charla. ¡Tenga, un tomate de regalo!
? Agradécelo y di algo amable.
= el agradecimiento :: @gracias|いただき|うれし|{嬉|うれ}し|ごちそう|いいんですか
! いいんですか。ありがとうございます。{大切|たいせつ}に いただきます。 // ¿De verdad? Muchas gracias. Lo disfrutaré.
! わあ、うれしいです！ また {必|かなら}ず {来|き}ます。 // ¡Qué ilusión! Volveré sin falta.
~ また|{来|き}ます|{来|く}る => {待|ま}ってるよ。{朝|あさ} {早|はや}くに おいで。 // Aquí le espero. Venga tempranito.
~ => {遠慮|えんりょ}しないで。{冷|ひ}やして {食|た}べると おいしいよ。 // Sin cumplidos. Frío está más rico.
< {気|き}を つけて {帰|かえ}りなさいよ。 // Vaya con cuidado.
#C 3 // {街頭|がいとう}インタビュー // Entrevista en la calle // Regidor // En Odaiba, un equipo de televisión pregunta a la gente por el uso del móvil. // @tele
> すみません、テレビの {者|もの}ですが、{今|いま} {少|すこ}し お{時間|じかん}を いただけますか。{携帯電話|けいたいでんわ}に ついて {伺|うかが}って いるんです。 // Disculpe, somos de la tele. ¿Tiene un momento? Preguntamos sobre el uso del móvil.
? Acepta (quizá con una condición) o pon una pega.
= tu respuesta :: {大丈夫|だいじょうぶ}|いいですよ|{構|かま}いません|はい|どうぞ|{少|すこ}し|@perdon|{急|いそ}いで|{時間|じかん}|{恥|は}ずかし|{顔|かお}|{分|ふん}
! {少|すこ}しだけなら {大丈夫|だいじょうぶ}です。 // Si es solo un momento, sí.
! いいですけど、{顔|かお}は {映|うつ}さないで いただけますか。 // De acuerdo, pero ¿podrían no sacarme la cara?
~ {顔|かお}|{映|うつ}|{恥|は}ずかし => もちろんです。{声|こえ}だけ {使|つか}わせて いただきます。 // Por supuesto. Usaremos solo la voz.
~ @perdon|{急|いそ}いで => では、{一分|いっぷん}だけ！ すぐ {終|お}わりますので。 // Pues ¡solo un minuto! Acabamos enseguida.
~ => ありがとうございます。すぐ {終|お}わります。 // Muchas gracias. Será rápido.
> では、{一日|いちにち}に どのくらい {携帯|けいたい}を {見|み}て いますか。{何|なに}に {使|つか}う ことが {多|おお}いですか。 // ¿Cuánto tiempo mira el móvil al día? ¿Para qué lo usa más?
? Di cuánto y para qué.
= cuánto :: {時間|じかん}|{分|ふん}|ずっと|あまり|{一日中|いちにちじゅう}|{朝|あさ}|{夜|よる}|@num|{寝|ね}る{前|まえ}|いつも
= para qué :: {連絡|れんらく}|{動画|どうが}|{音楽|おんがく}|{地図|ちず}|ニュース|{調|しら}べ|{写真|しゃしん}|ゲーム|{勉強|べんきょう}|{仕事|しごと}|メール|メッセージ|{友達|ともだち}|{家族|かぞく}|SNS|{辞書|じしょ}|{見|み}
! {一日|いちにち}に {三時間|さんじかん}ぐらいです。{家族|かぞく}と {連絡|れんらく}を {取|と}る ことが {多|おお}いです。 // Unas tres horas al día. Sobre todo para hablar con mi familia.
! {二時間|にじかん}くらいだと {思|おも}います。{単語|たんご}を {調|しら}べたり、{動画|どうが}を {見|み}たり して います。 // Unas dos horas, creo. Busco palabras y veo vídeos.
~ {勉強|べんきょう}|{単語|たんご}|{辞書|じしょ}|{調|しら}べ => {勉強|べんきょう}にも {使|つか}って いるんですね。すばらしい。 // Así que también para estudiar. ¡Estupendo!
~ => なるほど。{皆|みな}さん だいたい {同|おな}じくらいですね。 // Ya veo. Casi todo el mundo dice más o menos lo mismo.
> {携帯|けいたい}が ない {生活|せいかつ}なんて、{想像|そうぞう}できますか。 // ¿Se imagina la vida sin móvil?
? Responde e imagina qué pasaría.
= si te lo imaginas :: できません|できない|できます|{想像|そうぞう}|{困|こま}|{不便|ふべん}|{大丈夫|だいじょうぶ}|{自由|じゆう}|{静|しず}か|{無理|むり}|{平気|へいき}|{楽|らく}|いい
= qué pasaría :: たら|ば|なら|と{思|おも}|かもしれ|でしょう|{時間|じかん}|{道|みち}|{迷|まよ}|{連絡|れんらく}|{本|ほん}|{昔|むかし}
! {想像|そうぞう}できません。{地図|ちず}が なかったら、すぐ {道|みち}に {迷|まよ}って しまいます。 // No me la imagino. Sin el mapa me perdería enseguida.
! {不便|ふべん}かもしれませんが、{本|ほん}を {読|よ}む {時間|じかん}が {増|ふ}えると {思|おも}います。 // Quizá sería incómodo, pero tendría más tiempo para leer.
~ {本|ほん}|{自由|じゆう}|{静|しず}か|{時間|じかん}が|{増|ふ}え => それも {悪|わる}くないですね。{私|わたし}も {一日|いちにち} {試|ため}して みようかな。 // No suena mal. Igual lo pruebo yo un día.
~ => ですよね。{私|わたし}も {財布|さいふ}より {先|さき}に {携帯|けいたい}を {確認|かくにん}します。 // ¿Verdad? Yo miro si llevo el móvil antes que la cartera.
+
> {食事中|しょくじちゅう}に {携帯|けいたい}を {見|み}る {人|ひと}を、どう {思|おも}いますか。 // ¿Qué opina de la gente que mira el móvil mientras come?
? Da tu opinión y por qué.
= tu opinión :: {思|おも}|よくない|{良|よ}くない|{失礼|しつれい}|{構|かま}|{仕方|しかた}|いい|{気|き}に|{残念|ざんねん}|{寂|さび}し|{場合|ばあい}|{嫌|いや}
= la razón :: @porque|が|{時|とき}|なら|{一緒|いっしょ}|{話|はな}|{相手|あいて}|{一人|ひとり}|けど
! {誰|だれ}かと {一緒|いっしょ}の {時|とき}は、{失礼|しつれい}だと {思|おも}います。 // Cuando estás con alguien, me parece una falta de respeto.
! {一人|ひとり}で {食|た}べるなら {構|かま}わないと {思|おも}いますが、{料理|りょうり}が {冷|さ}めて しまいますよね。 // Si comes solo, no me parece mal, pero la comida se enfría.
~ => なるほど、{貴重|きちょう}な ご{意見|いけん}です。{私|わたし}も {気|き}を つけます。 // Ya veo, una opinión muy valiosa. Yo también tendré cuidado.
> {子供|こども}に {携帯|けいたい}を {持|も}たせるなら、{何歳|なんさい}からが いいと {思|おも}いますか。 // Si se da un móvil a un niño, ¿a partir de qué edad le parece bien?
? Di una edad o una condición, y por qué.
= la edad o la condición :: {歳|さい}|{才|さい}|{小学|しょうがく}|{中学|ちゅうがく}|{高校|こうこう}|@num|{家庭|かてい}|ルール|{人|ひと}に|{必要|ひつよう}|{早|はや}|{大|おお}きく
= la razón :: @porque|{思|おも}|なら|ば|たほうが|{危|あぶ}な|{安心|あんしん}
! {中学生|ちゅうがくせい}に なってからが いいと {思|おも}います。{小|ちい}さい {子|こ}には {危|あぶ}ない {情報|じょうほう}も {多|おお}いからです。 // Mejor a partir de secundaria, porque hay información peligrosa para los pequeños.
! {年齢|ねんれい}より、{家族|かぞく}で ルールを {決|き}める ことが {必要|ひつよう}だと {思|おも}います。 // Más que la edad, creo que hace falta acordar reglas en familia.
~ ルール|{約束|やくそく} => ルール、{大事|だいじ}ですね。うちの {子|こ}とも {話|はな}し{合|あ}って みます。 // Las reglas, claro. Lo hablaré con mi hijo.
~ => {同|おな}じ {意見|いけん}の {方|かた}が {多|おお}いですね。 // Mucha gente piensa igual.
> ありがとうございました。{来週|らいしゅう}の {月曜日|げつようび}に {放送|ほうそう}します。{最後|さいご}に {一言|ひとこと}、どうぞ！ // Muchas gracias. Se emite el lunes que viene. ¡Una última palabra, por favor!
? Di algo a la cámara: un mensaje, un saludo…
= tu mensaje :: {見|み}て|ください|ましょう|こんにちは|{楽|たの}し|{頑張|がんば}|ありがとう|{元気|げんき}|{大切|たいせつ}|{日本|にほん}|{携帯|けいたい}|{皆|みな}さん|みなさん|よろしく|{何|なに}を
! {皆|みな}さん、たまには {携帯|けいたい}を {置|お}いて、{空|そら}を {見|み}ましょう！ // ¡Dejen de vez en cuando el móvil y miren el cielo!
! {家族|かぞく}の {皆|みな}さん、{元気|げんき}に して いますよ！ // ¡Familia, estoy bien!
~ => {最高|さいこう}です！ {絶対|ぜったい}に {使|つか}わせて いただきます。 // ¡Genial! Esto seguro que lo ponemos.
< ご{協力|きょうりょく}、ありがとうございました！ // ¡Gracias por su colaboración!
#C 3 // {旅|たび}の {失敗談|しっぱいだん} // Un viaje que salió mal // Viajera alojada en un templo // En un templo de Kōya-san, otra huésped y tú compartís anécdotas después de cenar. // @alojada
> こんばんは。{精進料理|しょうじんりょうり}、おいしかったですね。こちらへは お{一人|ひとり}で いらっしゃったんですか。 // Buenas noches. Qué rica la cena vegetariana. ¿Ha venido solo/a?
? Di con quién has venido y por qué a Kōya-san.
= con quién :: {一人|ひとり}|{友達|ともだち}|{家族|かぞく}|{妻|つま}|{夫|おっと}|{彼|かれ}|{彼女|かのじょ}|{二人|ふたり}|{同僚|どうりょう}|{両親|りょうしん}|と{来|き}|はい|いいえ
= el motivo :: @porque|たくて|たかった|{思|おも}|{興味|きょうみ}|{静|しず}か|{休|やす}|{見|み}|{泊|と}ま|{好|す}き
! はい、{一人|ひとり}です。{静|しず}かな {所|ところ}で ゆっくり {休|やす}みたかったんです。 // Sí, solo/a. Quería descansar en un sitio tranquilo.
! いいえ、{友達|ともだち}と {一緒|いっしょ}です。お{寺|てら}に {泊|と}まって みたかったので。 // No, con un amigo. Queríamos dormir en un templo.
~ {一人|ひとり} => {私|わたし}もです。{一人旅|ひとりたび}は {気楽|きらく}で いいですよね。 // Yo también. Viajar sola es muy cómodo, ¿verdad?
~ => いいですね。にぎやかな {旅|たび}も {楽|たの}しそうです。 // Qué bien. También debe de ser divertido ir acompañado.
> {実|じつ}は {今日|きょう}、ケーブルカーの {駅|えき}に {財布|さいふ}を {忘|わす}れて しまったんです。{旅行中|りょこうちゅう}に {困|こま}った ことって ありますか。 // Hoy me he dejado la cartera en la estación del funicular. ¿Ha tenido usted algún apuro viajando?
? Cuenta un apuro: qué pasó.
= el apuro :: {忘|わす}れ|なくし|{無|な}くし|{落|お}とし|{遅|おく}れ|{間違|まちが}え|{迷|まよ}|{乗|の}り|{盗|ぬす}まれ|{止|と}ま|{雨|あめ}|{病気|びょうき}|{熱|ねつ}|{壊|こわ}れ|{取|と}られ|{困|こま}|{閉|し}ま
= cómo lo cuentas :: て(?:しまい|しまった)|ました|でした|んです|った|ちゃ
! {電車|でんしゃ}を {間違|まちが}えて、{知|し}らない {町|まち}まで {行|い}って しまいました。 // Me equivoqué de tren y acabé en un pueblo desconocido.
! {大雨|おおあめ}で {飛行機|ひこうき}が {止|と}まって、{空港|くうこう}に {一晩|ひとばん} {泊|と}まったんです。 // Cancelaron el vuelo por la lluvia y pasé la noche en el aeropuerto.
~ {電車|でんしゃ}|バス|{迷|まよ}|{間違|まちが}え => それは {大変|たいへん}でしたね。どうやって {戻|もど}ったんですか… でも、{今|いま} ここに いるから {安心|あんしん}ですね。 // ¡Qué faena! A saber cómo volvió… Pero si está aquí, todo acabó bien.
~ => ええっ、それは {大変|たいへん}でしたね。 // ¡Vaya, menudo apuro!
> その {時|とき}、{誰|だれ}かに {助|たす}けて もらいましたか。 // ¿Le ayudó alguien entonces?
? Explica quién te ayudó, o cómo lo resolviste.
= la ayuda o la solución :: てもら|てくれ|ていただ|{自分|じぶん}で|{一人|ひとり}で|{駅員|えきいん}|{警察|けいさつ}|{人|ひと}|{友達|ともだち}|{誰|だれ}も|{電話|でんわ}|{調|しら}べ|{親切|しんせつ}
! はい。{駅員|えきいん}さんが {親切|しんせつ}に {道|みち}を {教|おし}えて くれました。 // Sí, un empleado de la estación me indicó muy amablemente.
! いいえ、{誰|だれ}も いなかったので、{自分|じぶん}で {調|しら}べて なんとか しました。 // No, no había nadie, así que lo busqué yo y me las arreglé.
~ {自分|じぶん}|{一人|ひとり}で|{誰|だれ}も => すごい！ {私|わたし}だったら {泣|な}いて いたと {思|おも}います。 // ¡Increíble! Yo me habría echado a llorar.
~ => {旅先|たびさき}の {親切|しんせつ}は、{一生|いっしょう} {忘|わす}れられませんよね。 // La amabilidad en los viajes no se olvida nunca.
+
> その {経験|けいけん}から、{何|なに}か {変|か}わりましたか。{旅|たび}の {準備|じゅんび}とか。 // ¿Cambió algo desde aquello? Al preparar los viajes, por ejemplo.
? Di qué haces ahora de otra manera.
= lo que haces ahora :: ように|てお|{必|かなら}ず|{前|まえ}に|{確認|かくにん}|{準備|じゅんび}|{調|しら}べ|{持|も}|{早|はや}|{写真|しゃしん}|コピー|{予約|よやく}|{変|か}わ
! それからは、{必|かなら}ず {早|はや}めに {出|で}るように して います。 // Desde entonces procuro salir siempre con tiempo.
! {大切|たいせつ}な {物|もの}は、{写真|しゃしん}を {撮|と}って おく ことに しました。 // Decidí hacer fotos de las cosas importantes.
~ => {失敗|しっぱい}は いい {先生|せんせい}ですね。{私|わたし}も {真似|まね}します。 // Los fallos son buenos maestros. Le copiaré la idea.
> {今|いま}まで {行|い}った {中|なか}で、{一番|いちばん} よかった {所|ところ}は どこですか。{私|わたし}、{次|つぎ}の {旅|たび}を {考|かんが}えて いるんです。 // De los sitios donde ha estado, ¿cuál le gustó más? Estoy pensando en mi próximo viaje.
? Recomienda un lugar y di qué tiene de bueno.
= el lugar :: {所|ところ}|{町|まち}|{島|しま}|{山|やま}|{海|うみ}|{京都|きょうと}|{大阪|おおさか}|{東京|とうきょう}|{北海道|ほっかいどう}|{沖縄|おきなわ}|{奈良|なら}|{広島|ひろしま}|{日光|にっこう}|{鎌倉|かまくら}|スペイン|{国|くに}|{温泉|おんせん}|です
= lo bueno :: {景色|けしき}|きれい|{美|うつく}し|{静|しず}か|おいし|{人|ひと}|{優|やさ}し|{親切|しんせつ}|{食|た}べ|{楽|たの}し|{自然|しぜん}|{歴史|れきし}|{温泉|おんせん}|{最高|さいこう}|@porque|よかった
! {宮島|みやじま}です。{海|うみ}に {立|た}つ {鳥居|とりい}が {本当|ほんとう}に きれいでした。 // Miyajima. El torii en el mar era una preciosidad.
! {北海道|ほっかいどう}が おすすめです。{自然|しぜん}が {豊|ゆた}かで、{食|た}べ{物|もの}も おいしいですよ。 // Le recomiendo Hokkaidō: mucha naturaleza y se come muy bien.
~ {北海道|ほっかいどう}|{海|うみ}|{島|しま} => いいですねえ。{写真|しゃしん}で {見|み}て、ずっと {憧|あこが}れて いたんです。 // ¡Qué bien! Lo he visto en fotos y siempre he soñado con ir.
~ => へえ、{知|し}らなかったです。{早速|さっそく} {調|しら}べて みます。 // Anda, no lo sabía. Ahora mismo lo busco.
> {明日|あした}は {六時|ろくじ}から お{勤|つと}めですよ。{起|お}きられますか。 // Mañana el rezo es a las seis. ¿Podrá levantarse?
? Di si irás y cómo te las arreglarás.
= si irás :: {起|お}き|{行|い}|{頑張|がんば}|{大丈夫|だいじょうぶ}|{無理|むり}|{自信|じしん}|{参加|さんか}|寝|ね[るてたま]|{目覚|めざ}まし|{心配|しんぱい}|{起|お}こし
! {目覚|めざ}ましを {二|ふた}つ かけて おくので、{大丈夫|だいじょうぶ}です。 // Pondré dos despertadores, así que sí.
! {自信|じしん}が ないので、{起|お}こして もらえませんか。 // No me fío mucho de mí. ¿Podría despertarme?
~ {起|お}こし|{自信|じしん}|{心配|しんぱい}|{無理|むり} => あはは、いいですよ。{戸|と}を たたきますね。 // Ja, ja, claro. Llamaré a su puerta.
~ => {頼|たの}もしいですね。では、{本堂|ほんどう}で {会|あ}いましょう。 // ¡Así me gusta! Nos vemos en la sala principal.
< では、お{休|やす}みなさい。いい {夢|ゆめ}を。 // Buenas noches. Que descanse.
#C 3 // {荷物|にもつ}が {届|とど}かない // El paquete que no llega // Repartidora // Esperabas un paquete en Hakodate y no aparece. Te cruzas con la repartidora. // @repartidorhk
> こんにちは。お{届|とど}け{物|もの}の ことで {何|なに}か お{困|こま}りですか。 // Hola. ¿Tiene algún problema con un envío?
? Explica qué pasa con tu paquete y desde cuándo.
= el problema :: {届|とど}|{来|き}て|{来|こ}ない|{来|き}ません|まだ|{荷物|にもつ}|{着|つ}|{受|う}け{取|と}
= desde cuándo :: @dia|@hora|はず|{日|にち}|{前|まえ}|{予定|よてい}|{午前|ごぜん}|{午後|ごご}|から|{約束|やくそく}|まで
! {昨日|きのう} {届|とど}く はずの {荷物|にもつ}が、まだ {来|こ}ないんです。 // El paquete que tenía que llegar ayer todavía no ha venido.
! {午前中|ごぜんちゅう}に {届|とど}く {予定|よてい}でしたが、まだ {受|う}け{取|と}って いません。 // Debía llegar por la mañana, pero aún no lo he recibido.
~ => {申|もう}し{訳|わけ}ありません。すぐに お{調|しら}べします。 // Lo siento mucho. Lo compruebo ahora mismo.
> {中身|なかみ}は {何|なに}か、{箱|はこ}の {大|おお}きさは どのくらいか、{教|おし}えて いただけますか。 // ¿Me puede decir qué contiene y qué tamaño tiene la caja?
? Describe el paquete.
= el contenido :: {本|ほん}|{服|ふく}|{靴|くつ}|{食|た}べ{物|もの}|{食|しょく}|お{菓子|かし}|{薬|くすり}|{機械|きかい}|パソコン|{手紙|てがみ}|{書類|しょるい}|{中|なか}|プレゼント|{入|はい}|カメラ|お{土産|みやげ}
= el tamaño :: {大|おお}き|{小|ちい}さ|くらい|ぐらい|センチ|{重|おも}|{軽|かる}|{箱|はこ}|{袋|ふくろ}|{茶色|ちゃいろ}|{白|しろ}|{同|おな}じ
! {本|ほん}が {五冊|ごさつ} {入|はい}って います。{小|ちい}さいですが、{重|おも}い {箱|はこ}です。 // Lleva cinco libros. Es una caja pequeña, pero pesada.
! {母|はは}が {送|おく}った お{菓子|かし}です。{靴|くつ}の {箱|はこ}くらいの {大|おお}きさです。 // Son dulces que me manda mi madre. Del tamaño de una caja de zapatos.
~ {母|はは}|{父|ちち}|{家族|かぞく}|プレゼント|{友達|ともだち} => {大切|たいせつ}な お{荷物|にもつ}ですね。{必|かなら}ず {見|み}つけます。 // Es un paquete importante. Lo encontraré sin falta.
~ => ありがとうございます。それらしい {物|もの}が、{一|ひと}つ {車|くるま}に あります。 // Gracias. En la furgoneta hay uno que encaja.
> あ、{分|わ}かりました。{昨日|きのう} {伺|うかが}った {時|とき}、お{留守|るす}だったようです。{紙|かみ}は {入|はい}って いませんでしたか。 // ¡Ah, ya lo tengo! Ayer fuimos y parece que no estaba en casa. ¿No le dejaron un aviso?
? Di si viste el aviso o dónde estabas.
= el aviso o tu ausencia :: {紙|かみ}|{入|はい}って|{見|み}て|{見|み}ません|{気|き}が{付|つ}|{気|き}づ|{家|いえ}に|うちに|{出|で}かけ|{留守|るす}|{仕事|しごと}|{外|そと}|{知|し}ら|@no
! {仕事|しごと}で {出|で}かけて いましたが、{紙|かみ}は {見|み}て いません。 // Había salido a trabajar, pero no vi ningún aviso.
! すみません、{気|き}が{付|つ}きませんでした。 // Perdone, no me di cuenta.
~ すみません|ごめん|{気|き}が|{気|き}づ => いえいえ、こちらこそ {電話|でんわ}を すれば よかったです。 // No, no, debimos llamarle nosotros.
~ => そうでしたか。こちらの {確認|かくにん}が {足|た}りませんでした。 // Vaya. Fue un descuido nuestro.
> {今|いま} お{渡|わた}しする ことも、{後|あと}で お{届|とど}けする ことも できますが、どう なさいますか。 // Puedo dárselo ahora o llevárselo luego. ¿Qué prefiere?
? Elige y explica; si es luego, di a qué hora.
= tu elección :: {今|いま}|ここで|{後|あと}で|{届|とど}け|{持|も}って|{受|う}け{取|と}|もら|@hora
= la explicación :: @porque|まで|{以降|いこう}|@hora|{重|おも}|{家|いえ}|なら|て
! {重|おも}いので、{夜|よる} {七時|しちじ}ごろ {家|いえ}に {届|とど}けて もらえますか。 // Como pesa, ¿me lo puede llevar a casa sobre las siete?
! すぐ {使|つか}いたいので、{今|いま} ここで {受|う}け{取|と}ります。 // Lo necesito ya, así que lo recojo aquí.
~ {今|いま}|ここで => では、こちらに サインを お{願|ねが}いします。 // Entonces, firme aquí, por favor.
~ => かしこまりました。その {時間|じかん}に {伺|うかが}います。 // Muy bien. Pasaré a esa hora.
+
> {次|つぎ}から、お{留守|るす}の {時|とき}は どう しましょうか。{玄関|げんかん}の {前|まえ}に {置|お}く ことも できます。 // Para otra vez, si no está, ¿qué hacemos? Podemos dejarlo delante de la puerta.
? Di qué prefieres y por qué.
= tu preferencia :: {置|お}いて|{玄関|げんかん}|{前|まえ}に|{電話|でんわ}|{連絡|れんらく}|{隣|となり}|{箱|はこ}|ロッカー|コンビニ|{持|も}って{来|き}|もう{一度|いちど}|{結構|けっこう}
= la razón :: @porque|が|ば|たら|て{欲|ほ}し|ほうが|ください|もらえ
! {雨|あめ}に {濡|ぬ}れると {困|こま}るので、{電話|でんわ}を して いただけますか。 // Si llueve se mojaría, así que ¿podría llamarme?
! {玄関|げんかん}の {前|まえ}に {置|お}いて もらえれば {助|たす}かります。 // Si me lo dejan delante de la puerta, me viene bien.
~ {電話|でんわ}|{連絡|れんらく} => {承知|しょうち}しました。{必|かなら}ず お{電話|でんわ}します。 // De acuerdo. Le llamaremos sin falta.
~ => {分|わ}かりました。{次|つぎ}から そう します。 // Entendido. Así lo haremos.
> この{度|たび}は ご{迷惑|めいわく}を おかけしました。 // Disculpe las molestias.
? Quítale importancia y agradece su trabajo.
= el agradecimiento :: いえ|@gracias|{気|き}に|{大丈夫|だいじょうぶ}|{助|たす}か|お{疲|つか}れ|ご{苦労|くろう}|{親切|しんせつ}|とんでも
! いえいえ、すぐに {見|み}つかって {助|たす}かりました。 // No, no, menos mal que ha aparecido enseguida.
! {大丈夫|だいじょうぶ}ですよ。{雪|ゆき}の {中|なか}、いつも ありがとうございます。 // No pasa nada. Gracias por venir siempre, aun con nieve.
~ {雪|ゆき}|{寒|さむ}|{暑|あつ}|お{疲|つか}れ|いつも => そう {言|い}って いただけると、{坂道|さかみち}も {苦|く}に なりません。 // Oyendo eso, ni las cuestas me pesan.
~ => ありがとうございます。また よろしく お{願|ねが}いします。 // Gracias. Hasta la próxima.
< では、{次|つぎ}の お{届|とど}けが あるので、{失礼|しつれい}します！ // ¡Me voy, que tengo más repartos!
#C 4 // スマホと {子供|こども} // Los niños y las pantallas // Profesor // En Nikkō, un profesor de excursión con su clase te pide una opinión de fuera. // @profenik
> {修学旅行|しゅうがくりょこう}なのに、{子供|こども}たちは {景色|けしき}より {画面|がめん}ばかり {見|み}て います。こう いう {光景|こうけい}を、どう {思|おも}われますか。 // Están de viaje escolar y miran más la pantalla que el paisaje. ¿Qué le parece una escena así?
? Da tu opinión, matizando: ni todo malo ni todo bueno.
= tu opinión :: {思|おも}|{残念|ざんねん}|{仕方|しかた}|{当然|とうぜん}|{気|き}に(?:な|し)|{問題|もんだい}|{心配|しんぱい}|{理解|りかい}|もったいない|{悪|わる}|{自然|しぜん}な
= el matiz o la razón :: が|けれど|けど|とはいえ|ものの|一方|いっぽう|{反面|はんめん}|@porque|でも|しかし|かもしれ
! もったいないとは {思|おも}いますが、{写真|しゃしん}を {共有|きょうゆう}する ことも {今|いま}の {楽|たの}しみ{方|かた}かもしれません。 // Me parece una pena, pero quizá compartir fotos sea la forma actual de disfrutar.
! {残念|ざんねん}な {気|き}も しますけれど、{大人|おとな}も {同|おな}じですから、{責|せ}められないと {思|おも}います。 // Da un poco de pena, pero los adultos hacemos lo mismo; no creo que se les pueda reprochar.
~ {大人|おとな}|{私|わたし}たち|{同|おな}じ => {耳|みみ}の {痛|いた}い ご{指摘|してき}です。{実|じつ}は {私|わたし}も、{朝|あさ}から {何度|なんど}も {見|み}て しまいました。 // Ahí me ha dado. La verdad es que yo también lo he mirado varias veces desde la mañana.
~ => なるほど。{頭|あたま}ごなしに {否定|ひてい}しては いけませんね。 // Ya veo. No hay que condenarlo de entrada.
> {学校|がっこう}では、{全面的|ぜんめんてき}に {禁止|きんし}すべきだと いう {意見|いけん}も {出|で}て います。 // En el colegio hay quien pide que se prohíban por completo.
? Di si estás a favor o en contra y por qué.
= tu postura :: {賛成|さんせい}|{反対|はんたい}|{禁止|きんし}|べき|{難|むずか}し|{必要|ひつよう}|{疑問|ぎもん}|{無理|むり}|{効果|こうか}|{行|い}き{過|す}ぎ
= el argumento :: @porque|より|ば|だけでは|かえって|{恐|おそ}れ|{使|つか}い{方|かた}|{一方|いっぽう}|として|{上|うえ}|べき|かねな
! {禁止|きんし}するだけでは、{正|ただ}しい {使|つか}い{方|かた}が {身|み}に つかないので、{反対|はんたい}です。 // Estoy en contra: con prohibir no se aprende a usarlos bien.
! {授業中|じゅぎょうちゅう}に {限|かぎ}って {禁止|きんし}するのであれば、{賛成|さんせい}です。{集中|しゅうちゅう}できなく なる {恐|おそ}れが ありますから。 // Si se limita a las horas de clase, estoy a favor, porque hay riesgo de que no se concentren.
~ {反対|はんたい}|{疑問|ぎもん}|かえって|だけでは => おっしゃる{通|とお}り、{隠|かく}れて {使|つか}うように なるだけかもしれませんね。 // Tiene razón, quizá solo lograríamos que lo usaran a escondidas.
~ => {保護者|ほごしゃ}の {方々|かたがた}も、ほぼ {同|おな}じ ご{意見|いけん}です。 // Los padres opinan más o menos lo mismo.
+
> {保護者|ほごしゃ}から「{連絡|れんらく}が {取|と}れないと {不安|ふあん}だ」と いう {声|こえ}も あって、{板挟|いたばさ}みなんです。 // También hay padres que dicen que se angustian si no pueden contactar con ellos, y yo estoy entre dos fuegos.
? Muestra comprensión y propón una solución intermedia.
= comprensión :: {大変|たいへん}|{分|わ}か|{難|むずか}し|{気持|きも}ち|ごもっとも|{確|たし}かに|{悩|なや}|{苦労|くろう}|{無理|むり}も
= la propuesta :: たら|{方法|ほうほう}|{預|あず}|{時間|じかん}|{決|き}め|ルール|{先生|せんせい}|{学校|がっこう}|{電話|でんわ}|ては|{案|あん}|{話|はな}し{合|あ}
! お{気持|きも}ちは よく {分|わ}かります。{朝|あさ} {預|あず}かって、{帰|かえ}りに {返|かえ}すと いう {方法|ほうほう}は どうでしょうか。 // Entiendo muy bien cómo se siente. ¿Y si los recogen por la mañana y los devuelven al salir?
! それは {大変|たいへん}ですね。{緊急|きんきゅう}の {時|とき}は {学校|がっこう}に {電話|でんわ}する、と {決|き}めて おいては いかがですか。 // Qué difícil. ¿Y si acuerdan que en una urgencia llamen al colegio?
~ => それなら {双方|そうほう}が {納得|なっとく}できそうです。{職員会議|しょくいんかいぎ}で {提案|ていあん}して みます。 // Así quizá todos queden conformes. Lo propondré en el claustro.
> {子供|こども}の {頃|ころ}、{画面|がめん}の ない {時間|じかん}を どう {過|す}ごして いましたか。{生徒|せいと}に {聞|き}かせたいんです。 // De pequeño/a, ¿en qué pasaba el tiempo sin pantallas? Quiero contárselo a mis alumnos.
? Cuenta un recuerdo de tu infancia.
= el recuerdo :: {遊|あそ}|{本|ほん}|{外|そと}|{公園|こうえん}|{川|かわ}|{海|うみ}|{木|き}|{森|もり}|{兄弟|きょうだい}|{友達|ともだち}|{祖父|そふ}|{祖母|そぼ}|{絵|え}を|ボール|{自転車|じてんしゃ}|{虫|むし}|ゲーム|テレビ
= en pasado, como costumbre :: ものです|たものだ|ました|でした|ていた|かった|った
! {日|ひ}が {暮|く}れるまで、{近所|きんじょ}の {友達|ともだち}と {外|そと}で {遊|あそ}んだ ものです。 // Solía jugar en la calle con los amigos del barrio hasta que anochecía.
! {祖父|そふ}と {一緒|いっしょ}に {川|かわ}へ {行|い}って、{石|いし}を {投|な}げて ばかり いました。 // Iba con mi abuelo al río y no paraba de tirar piedras.
~ {祖父|そふ}|{祖母|そぼ}|おじい|おばあ => お{年寄|としよ}りと {過|す}ごす {時間|じかん}は、{何|なに}にも {代|か}えられませんね。 // El tiempo con los mayores no tiene precio.
~ => いいですねえ。{今日|きょう}の {夜|よる}、{部屋|へや}で {話|はな}して やります。 // Qué bonito. Esta noche se lo contaré en la habitación.
> では {最後|さいご}に、うちの {生徒|せいと}に {一言|ひとこと}、{旅|たび}の {楽|たの}しみ{方|かた}を {教|おし}えて やって ください。 // Y para terminar, dígales unas palabras a mis alumnos sobre cómo disfrutar de un viaje.
? Dales un consejo breve, con palabras para jóvenes.
= el consejo :: て{見|み}|てみ|ください|ましょう|{歩|ある}|{話|はな}|{目|め}|{耳|みみ}|{匂|にお}|{覚|おぼ}え|{忘|わす}れ|{楽|たの}し|{写真|しゃしん}|ほうが|{友達|ともだち}|{心|こころ}
! {写真|しゃしん}を {撮|と}る {前|まえ}に、まず {自分|じぶん}の {目|め}で ゆっくり {見|み}て ください。 // Antes de hacer la foto, miradlo despacio con vuestros propios ojos.
! {知|し}らない {人|ひと}に {話|はな}しかけて みましょう。{思|おも}いがけない {出会|であ}いが ありますよ。 // Probad a hablar con desconocidos: hay encuentros inesperados.
~ => {聞|き}いたか、みんな！ …あ、{一人|ひとり}だけ {聞|き}いて いました。{十分|じゅうぶん}です。 // ¿Habéis oído? …Ah, solo me escuchaba uno. Con eso basta.
< {貴重|きちょう}な お{話|はなし}、{心|こころ}より {感謝|かんしゃ}します。 // Gracias de corazón por sus palabras.
#C 4 // {古|ふる}い {町並|まちな}みを {守|まも}る // Conservar o construir // Arquitecta // En el barrio de casas de té de Kanazawa, una arquitecta mide una fachada que quizá derriben. // @arquitecto
> この {家|いえ}、{築|ちく}{百二十年|ひゃくにじゅうねん}なんです。{持|も}ち{主|ぬし}は、{取|と}り{壊|こわ}して マンションに したいそうで。{率直|そっちょく}に どう {思|おも}われますか。 // Esta casa tiene ciento veinte años. El dueño quiere derribarla y hacer pisos. ¿Qué opina, con franqueza?
? Opina teniendo en cuenta también al dueño.
= tu opinión :: {残|のこ}|{壊|こわ}|{惜|お}し|もったいない|{残念|ざんねん}|{思|おも}|{守|まも}|{保存|ほぞん}|{仕方|しかた}|{価値|かち}|{反対|はんたい}|{賛成|さんせい}
= el punto de vista del dueño :: {持|も}ち{主|ぬし}|{費用|ひよう}|お{金|かね}|{維持|いじ}|{生活|せいかつ}|{立場|たちば}|{事情|じじょう}|{負担|ふたん}|{権利|けんり}|{修理|しゅうり}|{住|す}
! {個人的|こじんてき}には {残|のこ}して ほしいですが、{維持|いじ}する {費用|ひよう}を {考|かんが}えると、{持|も}ち{主|ぬし}を {責|せ}められません。 // Personalmente, me gustaría que se conservara, pero, pensando en lo que cuesta mantenerla, no puedo culpar al dueño.
! {壊|こわ}すのは {惜|お}しいです。ただ、{住|す}んで いる {人|ひと}の {生活|せいかつ}も {大切|たいせつ}だと {思|おも}います。 // Sería una lástima derribarla. Eso sí, la vida de quien vive en ella también importa.
~ {費用|ひよう}|お{金|かね}|{維持|いじ}|{負担|ふたん}|{修理|しゅうり} => まさに そこなんです。{屋根|やね}の {修理|しゅうり}だけで、{車|くるま}が {一台|いちだい} {買|か}えますから。 // Ese es el problema. Solo arreglar el tejado cuesta lo que un coche.
~ => {両方|りょうほう}の {立場|たちば}を {考|かんが}えて くださって、ありがとうございます。 // Gracias por pensar en las dos partes.
> {残|のこ}すと したら、どんな {使|つか}い{道|みち}が あると {思|おも}いますか。{住|す}む {人|ひと}は もう いないんです。 // Si se conservara, ¿qué uso le daría? Ya no vive nadie.
? Propón un uso y qué ventaja tendría.
= el uso :: カフェ|{喫茶|きっさ}|{宿|やど}|{旅館|りょかん}|ホテル|{店|みせ}|{美術館|びじゅつかん}|{博物館|はくぶつかん}|{図書館|としょかん}|{工房|こうぼう}|{教室|きょうしつ}|レストラン|{集|あつ}ま|オフィス|{事務所|じむしょ}|{展示|てんじ}|{体験|たいけん}|{住|す}|ギャラリー|{貸|か}し
= la ventaja :: ば|ことで|ことができ|@porque|でき|{観光客|かんこうきゃく}|{地元|じもと}|{若|わか}|{収入|しゅうにゅう}|{生|い}か|{伝|つた}|つなが|{人|ひと}が
! {宿|やど}に すれば、{収入|しゅうにゅう}で {建物|たてもの}を {維持|いじ}できるのでは ないでしょうか。 // Si se hiciera un alojamiento, ¿no se podría mantener el edificio con los ingresos?
! {地元|じもと}の {職人|しょくにん}の {工房|こうぼう}に する ことで、{技術|ぎじゅつ}も {伝|つた}えられると {思|おも}います。 // Convertirla en taller de artesanos locales serviría además para transmitir la técnica.
~ {職人|しょくにん}|{工房|こうぼう}|{技術|ぎじゅつ}|{教室|きょうしつ}|{体験|たいけん} => それは いい！ {金箔|きんぱく}の {職人|しょくにん}が、ちょうど {場所|ばしょ}を {探|さが}して いるんです。 // ¡Qué buena idea! Justo hay un artesano del pan de oro que busca local.
~ => {悪|わる}くない {案|あん}ですね。{採算|さいさん}が {取|と}れるか どうか、{計算|けいさん}して みます。 // No es mala idea. Haré números a ver si es rentable.
+
> {市|し}から {補助金|ほじょきん}が {出|で}ますが、{外観|がいかん}を {変|か}えては いけないと いう {条件|じょうけん}{付|つ}きです。{厳|きび}しすぎるでしょうか。 // El ayuntamiento da una ayuda, con la condición de no cambiar la fachada. ¿Es demasiado estricto?
? Di si la condición te parece razonable y razónalo.
= tu opinión :: {厳|きび}し|{妥当|だとう}|{当然|とうぜん}|{仕方|しかた}|{必要|ひつよう}|{思|おも}|{納得|なっとく}|{適切|てきせつ}|{賛成|さんせい}|{柔軟|じゅうなん}
= el razonamiento :: @porque|{以上|いじょう}|ば|{税金|ぜいきん}|{中|なか}は|{内側|うちがわ}|{内部|ないぶ}|{一方|いっぽう}|ただ|が|{町並|まちな}み|{景観|けいかん}
! {税金|ぜいきん}を {使|つか}う {以上|いじょう}、{妥当|だとう}な {条件|じょうけん}だと {思|おも}います。 // Puesto que se usa dinero público, me parece una condición razonable.
! {外観|がいかん}は {仕方|しかた}が ないと {思|おも}いますが、{内部|ないぶ}は {自由|じゆう}に させて ほしいですね。 // La fachada, qué remedio; pero por dentro deberían dejar libertad.
~ {内部|ないぶ}|{内側|うちがわ}|{中|なか}は|{柔軟|じゅうなん} => ご{安心|あんしん}ください。{中|なか}は かなり {自由|じゆう}に {変|か}えられます。 // Tranquilo/a: por dentro se puede cambiar bastante.
~ => そう {言|い}って いただけると、{持|も}ち{主|ぬし}を {説得|せっとく}しやすく なります。 // Con esa opinión me será más fácil convencer al dueño.
> あなたの {国|くに}では、{古|ふる}い {建物|たてもの}は どう {扱|あつか}われて いますか。 // ¿Cómo se trata en su país a los edificios antiguos?
? Compara con tu país, con algún ejemplo.
= tu país :: {国|くに}|スペイン|ヨーロッパ|{町|まち}|{法律|ほうりつ}|{石|いし}|{教会|きょうかい}|{城|しろ}|{建物|たてもの}|{中心|ちゅうしん}|{村|むら}|{故郷|こきょう}|{私|わたし}の
= cómo se tratan o la diferencia :: {違|ちが}|{同|おな}じ|に{比|くら}べ|{一方|いっぽう}|{残|のこ}|{守|まも}|{使|つか}|{壊|こわ}|{多|おお}|{保護|ほご}|{住|す}|{修復|しゅうふく}|{放置|ほうち}
! {石|いし}の {建物|たてもの}が {多|おお}いので、{何百年|なんびゃくねん}も {前|まえ}の {家|いえ}に {普通|ふつう}に {住|す}んで います。 // Como muchas son de piedra, se vive con normalidad en casas de hace siglos.
! {中心部|ちゅうしんぶ}は {法律|ほうりつ}で {守|まも}られて いますが、{村|むら}の {家|いえ}は {放置|ほうち}される ことも {多|おお}いです。 // El centro está protegido por ley, pero en los pueblos muchas casas quedan abandonadas.
~ {村|むら}|{放置|ほうち}|{田舎|いなか}|{壊|こわ} => {空|あ}き{家|や}の {問題|もんだい}は、どこも {同|おな}じなんですね。 // Así que el problema de las casas vacías es igual en todas partes.
~ => {石|いし}と {木|き}の {違|ちが}いは {大|おお}きいですね。{木|き}は {直|なお}し{続|つづ}けないと {残|のこ}りません。 // La diferencia entre piedra y madera es grande. La madera solo dura si se repara sin parar.
> {来月|らいげつ}、{持|も}ち{主|ぬし}と {話|はな}し{合|あ}います。{何|なに}を {一番|いちばん} {伝|つた}えるべきだと {思|おも}いますか。 // El mes que viene hablo con el dueño. ¿Qué cree que debería transmitirle ante todo?
? Dale un consejo para la negociación.
= el consejo :: べき|たほうが|こと|{聞|き}|{伝|つた}え|{説明|せつめい}|{思|おも}い{出|で}|{数字|すうじ}|{具体的|ぐたいてき}|{価値|かち}|{気持|きも}ち|{相手|あいて}|{案|あん}|{選択肢|せんたくし}
! {説得|せっとく}する {前|まえ}に、まず {相手|あいて}の {事情|じじょう}を よく {聞|き}くべきだと {思|おも}います。 // Creo que, antes de convencerle, debería escuchar bien su situación.
! {壊|こわ}した {場合|ばあい}と {残|のこ}した {場合|ばあい}を、{数字|すうじ}で {具体的|ぐたいてき}に {比|くら}べて {見|み}せる ことです。 // Mostrarle con números concretos la comparación entre derribar y conservar.
~ {聞|き}|{気持|きも}ち|{思|おも}い{出|で} => そうですね。{図面|ずめん}より {先|さき}に、お{茶|ちゃ}を {持|も}って {行|い}く ことに します。 // Es verdad. Llevaré té antes que planos.
~ => {早速|さっそく} {資料|しりょう}を {作|つく}り{直|なお}します。 // Ahora mismo rehago la documentación.
< {完成|かんせい}したら、ぜひ {見|み}に いらして ください。 // Cuando esté terminada, venga a verla.
#C 4 // {撮影|さつえい}の {許可|きょか} // Pedir un permiso // Conservador // Quieres grabar un pequeño vídeo en el museo del castillo de Osaka y necesitas autorización. // @museocast
> {博物館|はくぶつかん}の {者|もの}です。{撮影|さつえい}の {件|けん}で ご{相談|そうだん}が あると {伺|うかが}いましたが。 // Soy del museo. Me han dicho que quería consultarnos algo sobre una grabación.
? Explica con cortesía qué quieres grabar y para qué.
= qué quieres hacer :: {撮影|さつえい}|{撮|と}|{動画|どうが}|{映像|えいぞう}|{写真|しゃしん}|{取材|しゅざい}|ビデオ
= para qué :: ため|{紹介|しょうかい}|{目的|もくてき}|{課題|かだい}|{学校|がっこう}|ブログ|{作品|さくひん}|{知|し}って|{伝|つた}え|{発表|はっぴょう}|{仕事|しごと}|{勉強|べんきょう}|{思|おも}
! お{忙|いそが}しい ところ {恐|おそ}れ{入|い}ります。{日本|にほん}の {城|しろ}を {海外|かいがい}に {紹介|しょうかい}する {動画|どうが}を {撮影|さつえい}したいのですが。 // Perdone que le moleste. Quisiera grabar un vídeo para dar a conocer los castillos japoneses en el extranjero.
! {大学|だいがく}の {課題|かだい}の ために、{館内|かんない}で {写真|しゃしん}を {撮|と}らせて いただけないでしょうか。 // Para un trabajo de la universidad, ¿me permitirían hacer fotos dentro?
~ {海外|かいがい}|{外国|がいこく}|{紹介|しょうかい} => {海外|かいがい}の {方|かた}に {知|し}って いただけるのは、{私|わたし}どもと しても ありがたい お{話|はなし}です。 // Darnos a conocer fuera también es bueno para nosotros.
~ => {趣旨|しゅし}は {承知|しょうち}しました。もう {少|すこ}し {詳|くわ}しく {伺|うかが}えますか。 // Entiendo el propósito. ¿Podría darme más detalles?
> {展示品|てんじひん}には、{光|ひかり}に {弱|よわ}い ものも {含|ふく}まれて おります。{機材|きざい}や {人数|にんずう}は どの {程度|ていど}を お{考|かんが}えですか。 // Hay piezas sensibles a la luz. ¿Qué equipo y cuánta gente tiene pensado?
? Di equipo y personas, y tranquilízale.
= el equipo o la gente :: カメラ|スマートフォン|スマホ|{三脚|さんきゃく}|マイク|{名|めい}|{人|にん}|{一人|ひとり}|{二人|ふたり}|{照明|しょうめい}|{機材|きざい}|だけ
= tranquilizarle :: {使|つか}わな|{使|つか}いません|{使用|しよう}|{気|き}を|{注意|ちゅうい}|{迷惑|めいわく}|{触|ふ}れ|{守|まも}|{従|したが}|{最小限|さいしょうげん}|{小|ちい}さ|フラッシュ|{持|も}ち{込|こ}|ように
! {小型|こがた}の カメラ {一台|いちだい}だけです。{照明|しょうめい}や フラッシュは {一切|いっさい} {使|つか}いません。 // Solo una cámara pequeña. No usaré focos ni flash en absoluto.
! {二人|ふたり}で {伺|うかが}います。{他|ほか}の お{客様|きゃくさま}の ご{迷惑|めいわく}に ならないように {注意|ちゅうい}いたします。 // Iremos dos. Tendremos cuidado de no molestar a los demás visitantes.
~ フラッシュ|{照明|しょうめい} => それを {伺|うかが}って {安心|あんしん}しました。 // Me tranquiliza oírlo.
~ => その {規模|きぼ}でしたら、{問題|もんだい}は なさそうです。 // A esa escala, no parece haber problema.
> ただ、{二階|にかい}の {屏風|びょうぶ}だけは、{所有者|しょゆうしゃ}の {意向|いこう}で {撮影|さつえい}を お{断|ことわ}りして いるんです。 // Lo único: el biombo de la segunda planta no se puede grabar, por deseo de su propietario.
? Acéptalo con elegancia, o pregunta si hay alternativa.
= aceptar o preguntar :: {承知|しょうち}|{分|わ}かりました|{了解|りょうかい}|かしこまりました|{残念|ざんねん}|{仕方|しかた}|{代|か}わり|{方法|ほうほう}|いただけ|でしょうか|{従|したが}|{控|ひか}え
! {承知|しょうち}しました。そう いう ことでしたら、{屏風|びょうぶ}は {控|ひか}えさせて いただきます。 // Entendido. Siendo así, me abstendré de grabar el biombo.
! {残念|ざんねん}ですが、{仕方|しかた}が ありませんね。{代|か}わりに {使|つか}える {画像|がぞう}などは ございますか。 // Es una pena, pero qué se le va a hacer. ¿Tendrían alguna imagen que se pueda usar en su lugar?
~ {代|か}わり|{画像|がぞう}|{資料|しりょう}|{方法|ほうほう}|ございますか|ありますか => {公式|こうしき}の {写真|しゃしん}でしたら、{申請書|しんせいしょ}を {出|だ}して いただければ お{貸|か}しできます。 // Las fotos oficiales sí se las podemos prestar si presenta una solicitud.
~ => ご{理解|りかい}いただき、ありがとうございます。 // Gracias por su comprensión.
+
> {開館中|かいかんちゅう}は {混|こ}み{合|あ}いますので、{開館前|かいかんまえ}の {八時|はちじ}から {一時間|いちじかん}で お{願|ねが}いできますか。 // Durante el horario hay mucha gente. ¿Podría ser antes de abrir, una hora desde las ocho?
? Acepta, o negocia el horario con una razón.
= tu respuesta :: {構|かま}いません|{大丈夫|だいじょうぶ}|{助|たす}か|{問題|もんだい}|{伺|うかが}|{承知|しょうち}|{難|むずか}し|{可能|かのう}|いただけ|{早|はや}|{喜|よろこ}んで|@hora
= la razón o el detalle :: @porque|が|ば|なら|{前|まえ}|まで|て|{人|ひと}
! {人|ひと}が {映|うつ}らない ほうが いいので、{早朝|そうちょう}は かえって {助|たす}かります。 // Prefiero que no salga gente, así que a primera hora me viene incluso mejor.
! {一時間|いちじかん}ですと {少|すこ}し {厳|きび}しいので、{三十分|さんじゅっぷん}ほど {延|の}ばして いただけないでしょうか。 // Una hora es algo justo. ¿Podrían alargarlo unos treinta minutos?
~ {延|の}ば|{長|なが}|{厳|きび}し|{難|むずか}し => では、{七時半|しちじはん}に {門|もん}を {開|あ}けて おきましょう。 // Pues tendré la puerta abierta a las siete y media.
~ => では、{通用口|つうようぐち}で お{待|ま}ちして おります。 // Entonces, le espero en la puerta de servicio.
> {完成|かんせい}した {映像|えいぞう}は、{公開前|こうかいまえ}に {拝見|はいけん}できますでしょうか。 // ¿Podríamos ver el vídeo antes de que se publique?
? Responde y concreta cuándo o cómo se lo enviarás.
= la respuesta :: もちろん|はい|{送|おく}|お{見|み}せ|{確認|かくにん}|ぜひ|{必|かなら}ず|{喜|よろこ}んで|{届|とど}け|{構|かま}いません
= cuándo o cómo :: {前|まえ}|まで|{次第|しだい}|たら|メール|{週間|しゅうかん}|@dia|{後|ご}|{月|げつ}|リンク|{直接|ちょくせつ}
! もちろんです。{完成|かんせい}し{次第|しだい}、メールで お{送|おく}りします。 // Por supuesto. En cuanto esté terminado se lo mando por correo.
! はい、{公開|こうかい}の {一週間前|いっしゅうかんまえ}までに {必|かなら}ず {確認|かくにん}して いただきます。 // Sí, se lo enseñaré sin falta una semana antes de publicarlo.
~ => {楽|たの}しみに して おります。{修正|しゅうせい}を お{願|ねが}いする {場合|ばあい}は、{早|はや}めに ご{連絡|れんらく}します。 // Lo espero con ganas. Si hubiera que corregir algo, le avisaré pronto.
> では、こちらの {申請書|しんせいしょ}に ご{記入|きにゅう}ください。{他|ほか}に ご{不明|ふめい}な {点|てん}は ございますか。 // Rellene entonces esta solicitud. ¿Alguna otra duda?
? Pregunta algo práctico, o di que no y agradécelo.
= la pregunta o el agradecimiento :: か$|でしょうか|@gracias|{特|とく}に|{以上|いじょう}|ございません|@no|{印鑑|いんかん}|{駐車場|ちゅうしゃじょう}|{提出|ていしゅつ}
! {提出|ていしゅつ}は いつまでに すれば よろしいでしょうか。 // ¿Hasta cuándo puedo entregarla?
! {特|とく}に ございません。ご{丁寧|ていねい}に ありがとうございます。 // Ninguna más. Gracias por su amabilidad.
~ いつまで|{提出|ていしゅつ}|{期限|きげん} => {撮影|さつえい}の {三日前|みっかまえ}までに お{願|ねが}いします。 // Hasta tres días antes de la grabación.
~ か$|でしょうか => その{点|てん}は {後|のち}ほど、{書面|しょめん}で ご{案内|あんない}いたします。 // Eso se lo indicaremos luego por escrito.
~ => では、{良|よ}い {作品|さくひん}に なりますように。 // Que le salga un buen trabajo.
< {当日|とうじつ}、お{待|ま}ちして おります。 // Le esperamos ese día.
#C 4 // {小|ちい}さな ミスの {報告|ほうこく} // Reconocer un error en el trabajo // Obrera // Trabajas unos días en un taller de Nagoya y has apuntado mal una medida. Hablas con la encargada. // @ingeniera2
> お{疲|つか}れ{様|さま}。{顔色|かおいろ}が {悪|わる}いけど、{何|なに}か あったんですか。 // Buen trabajo. Tiene mala cara, ¿ha pasado algo?
? Confiesa el error sin excusas.
= que hay un error :: ミス|{間違|まちが}|{誤|あやま}|{失敗|しっぱい}|{違|ちが}|{書|か}き|{確認|かくにん}|{報告|ほうこく}|てしま
= la disculpa o la seriedad :: @perdon|{報告|ほうこく}|お{話|はなし}|{責任|せきにん}|てしま|{実|じつ}は|{私|わたし}の
! {実|じつ}は、{部品|ぶひん}の {寸法|すんぽう}を {書|か}き{間違|まちが}えて しまいました。{申|もう}し{訳|わけ}ありません。 // Verá, he apuntado mal la medida de una pieza. Lo siento mucho.
! ご{報告|ほうこく}しなければ ならない ことが あります。{私|わたし}の {確認不足|かくにんぶそく}で、{数字|すうじ}に {誤|あやま}りが ありました。 // Tengo que informarle de algo: por no comprobarlo bien, hay un error en los números.
~ => {言|い}って くれて よかった。まず、{状況|じょうきょう}を {正確|せいかく}に {教|おし}えて ください。 // Menos mal que lo ha dicho. Primero, cuénteme la situación con exactitud.
> {気|き}が{付|つ}いたのは いつですか。もう {加工|かこう}して しまった {物|もの}は ありますか。 // ¿Cuándo se ha dado cuenta? ¿Hay piezas ya trabajadas?
? Di cuándo te diste cuenta y hasta dónde ha llegado.
= cuándo :: {今朝|けさ}|さっき|{先|さき}ほど|{昨日|きのう}|@hora|{昼|ひる}|{今|いま}|{休憩|きゅうけい}|たった|{前|まえ}|{時|とき}
= hasta dónde ha llegado :: {個|こ}|@num|まだ|すでに|{止|と}め|{加工|かこう}|{出荷|しゅっか}|{幸|さいわ}い|ありません|{全部|ぜんぶ}|{部品|ぶひん}|{分|ぶん}
! {先|さき}ほど {気|き}が{付|つ}きました。すでに {十個|じゅっこ}ほど {加工|かこう}して しまいましたが、{機械|きかい}は {止|と}めて あります。 // Me he dado cuenta hace un momento. Ya se han trabajado unas diez, pero la máquina está parada.
! {昼休|ひるやす}みの {後|あと}です。{幸|さいわ}い、まだ {一|ひと}つも {出荷|しゅっか}して いません。 // Después de la pausa de mediodía. Por suerte, no se ha enviado ninguna.
~ {止|と}め => {止|と}めたのは いい {判断|はんだん}です。{被害|ひがい}が {広|ひろ}がらずに {済|す}みました。 // Hizo bien en parar. Así no ha ido a más.
~ => {分|わ}かりました。{今|いま}なら まだ {間|ま}に{合|あ}います。 // De acuerdo. Aún estamos a tiempo.
> {原因|げんいん}は {何|なん}だと {思|おも}いますか。{責|せ}めて いるんじゃなくて、{仕組|しく}みを {直|なお}したいんです。 // ¿Cuál cree que fue la causa? No es por culparle: quiero arreglar el sistema.
? Explica la causa con honestidad.
= la causa :: {確認|かくにん}|{急|いそ}|{焦|あせ}|{似|に}て|{見|み}|{思|おも}い{込|こ}|{疲|つか}|{慣|な}れ|{聞|き}|{字|じ}|{表|ひょう}|{数字|すうじ}|{図面|ずめん}|{忙|いそが}し|{説明|せつめい}
= la explicación :: @porque|せい|て(?:い|し)|{原因|げんいん}|{思|おも}|ず|まま|ばかりに|こと
! {急|いそ}いで いたばかりに、{図面|ずめん}を {見直|みなお}さずに {書|か}いて しまいました。 // Por ir con prisas, lo apunté sin repasar el plano.
! {表|ひょう}の {数字|すうじ}が {似|に}て いて、{同|おな}じだと {思|おも}い{込|こ}んで いました。 // Los números de la tabla se parecían y di por hecho que eran iguales.
~ {似|に}て|{表|ひょう}|{字|じ}|{見|み}にく|{図面|ずめん} => {実|じつ}は {去年|きょねん}も {同|おな}じ {所|ところ}で {間違|まちが}いが ありました。{表|ひょう}の ほうを {直|なお}しましょう。 // El año pasado hubo un fallo en el mismo sitio. Arreglemos la tabla.
~ => {正直|しょうじき}に {話|はな}して くれて、ありがとう。 // Gracias por hablar con sinceridad.
+
> {取引先|とりひきさき}には {私|わたし}から {連絡|れんらく}します。{納期|のうき}に {間|ま}に{合|あ}わせるには、どう すれば いいと {思|おも}いますか。 // Al cliente le aviso yo. ¿Cómo podríamos llegar al plazo?
? Propón qué hacer y ofrécete.
= la propuesta :: {残業|ざんぎょう}|{作|つく}り{直|なお}|{手伝|てつだ}|{分担|ぶんたん}|{優先|ゆうせん}|{先|さき}に|{私|わたし}が|{今日|きょう}|{明日|あした}|{早|はや}|{急|いそ}|ば|たら|{順番|じゅんばん}
= ofrecerte :: させて|ます|たい|{私|わたし}|ください|つもり
! {今日中|きょうじゅう}に {作|つく}り{直|なお}せば {間|ま}に{合|あ}うと {思|おも}います。{私|わたし}に {残|のこ}らせて ください。 // Si las rehacemos hoy, creo que llegamos. Déjeme quedarme a mí.
! {急|いそ}ぎの {分|ぶん}を {優先|ゆうせん}して、{残|のこ}りは {明日|あした}の {朝|あさ} {早|はや}く {来|き}て やります。 // Damos prioridad a lo urgente, y el resto lo hago mañana viniendo temprano.
~ => {助|たす}かります。でも、{一人|ひとり}で {抱|かか}え{込|こ}まないで。{二人|ふたり}で やれば {早|はや}いですよ。 // Se agradece. Pero no cargue usted solo/a: entre dos es más rápido.
> {同|おな}じ ことを {繰|く}り{返|かえ}さない ために、{何|なに}か {工夫|くふう}は できないでしょうか。 // ¿Se nos ocurre algo para que no vuelva a pasar?
? Propón una medida concreta.
= la medida :: {二人|ふたり}|{声|こえ}に{出|だ}|{確認|かくにん}|{色|いろ}|{表|ひょう}|リスト|{写真|しゃしん}|{印|しるし}|メモ|{必|かなら}ず|ルール|{見直|みなお}|ダブル|チェック|{番号|ばんごう}
= la propuesta :: たら|ば|ように|ては|ましょう|{思|おも}|べき|ことに
! {二人|ふたり}で {確認|かくにん}する ように したら どうでしょうか。 // ¿Y si lo comprobamos siempre entre dos?
! {似|に}て いる {数字|すうじ}に {色|いろ}を {付|つ}ければ、{間違|まちが}いが {減|へ}ると {思|おも}います。 // Si marcamos con color los números parecidos, creo que habrá menos errores.
~ => いいですね。{明日|あした}の {朝礼|ちょうれい}で {提案|ていあん}して ください。 // Muy bien. Propóngalo mañana en la reunión.
> {気|き}に しないで、とは {言|い}いません。でも、{隠|かく}さなかった ことは {立派|りっぱ}ですよ。 // No le diré que no le dé importancia. Pero no ocultarlo ha sido admirable.
? Responde con humildad y mirando adelante.
= humildad o gratitud :: @gracias|{恐縮|きょうしゅく}|{反省|はんせい}|{今後|こんご}|{気|き}を|{以後|いご}|{二度|にど}と|とんでも|{勉強|べんきょう}|{努力|どりょく}|{頑張|がんば}|{救|すく}われ
! ありがとうございます。{今後|こんご}は {必|かなら}ず {見直|みなお}すように します。 // Gracias. De ahora en adelante lo repasaré siempre.
! そう {言|い}って いただけると {救|すく}われます。{深|ふか}く {反省|はんせい}して います。 // Oírlo me alivia. Lo lamento de veras.
~ => {私|わたし}も {新人|しんじん}の {頃|ころ}、{百個|ひゃっこ} {無駄|むだ}に した ことが あるんです。{内緒|ないしょ}ですよ。 // Yo, de novata, eché a perder cien. Pero no lo cuente.
< さあ、{手|て}を {動|うご}かしましょう！ // ¡Venga, manos a la obra!
#C 4 // {地震|じしん}への {備|そな}え // Prepararse para un terremoto // Vecino donante // En Kumamoto, un vecino que vivió el terremoto de 2016 organiza un simulacro y te invita. // @donantekm
> {今度|こんど}、{町内|ちょうない}で {避難|ひなん}{訓練|くんれん}を やるんですよ。{地震|じしん}を {経験|けいけん}した ことは ありますか。 // Vamos a hacer un simulacro de evacuación en el barrio. ¿Ha vivido alguna vez un terremoto?
? Di si lo has vivido y qué sentiste o sentirías.
= tu experiencia :: ことが|ことは|@no|{経験|けいけん}|{揺|ゆ}れ|{一度|いちど}|{何度|なんど}|{国|くに}|{初|はじ}めて|{小|ちい}さ|{大|おお}き
= lo que sentiste o sentirías :: {怖|こわ}|{驚|おどろ}|びっくり|{不安|ふあん}|パニック|{分|わ}から|{動|うご}け|{心配|しんぱい}|{頭|あたま}|{慌|あわ}て|{落|お}ち{着|つ}|{思|おも}
! {国|くに}では {経験|けいけん}した ことが ないので、{揺|ゆ}れたら どう すれば いいか {分|わ}からず、{不安|ふあん}です。 // En mi país nunca lo he vivido; no sabría qué hacer si temblara, y me da inquietud.
! {一度|いちど}だけ {揺|ゆ}れを {感|かん}じた ことが ありますが、{怖|こわ}くて {動|うご}けませんでした。 // Solo una vez noté un temblor, y del miedo no pude moverme.
~ => それが {普通|ふつう}です。だからこそ、{体|からだ}で {覚|おぼ}えて おくんですよ。 // Es lo normal. Por eso mismo hay que aprenderlo con el cuerpo.
> あの {時|とき}は、{水|みず}も {電気|でんき}も {止|と}まりました。{家|いえ}に {何|なに}か {用意|ようい}して いますか。 // Aquella vez nos quedamos sin agua y sin luz. ¿Tiene algo preparado en casa?
? Di qué tienes preparado o qué te falta.
= lo que tienes o te falta :: {水|みず}|{食|た}べ{物|もの}|{食料|しょくりょう}|{電池|でんち}|ライト|{懐中電灯|かいちゅうでんとう}|ラジオ|{薬|くすり}|{袋|ふくろ}|かばん|リュック|{何|なに}も|{充電|じゅうでん}|{用意|ようい}|{準備|じゅんび}|トイレ
= hasta qué punto :: ています|てい(?:ない|ません)|てあ|ておか|ておき|べき|まだ|だけ|つもり|ないと|たら|{分|ぶん}|なければ
! {水|みず}は {三日分|みっかぶん} {用意|ようい}して ありますが、ラジオは まだ {買|か}って いません。 // Tengo agua para tres días, pero la radio aún no la he comprado.
! {恥|は}ずかしながら、{何|なに}も {準備|じゅんび}して いません。{早速|さっそく} {揃|そろ}えなければ なりませんね。 // Me da vergüenza, pero no tengo nada. Tendré que ponerme ya.
~ {何|なに}も|@no|まだ => {気|き}が{付|つ}いた {日|ひ}が {始|はじ}め{時|どき}です。まずは {水|みず}と {靴|くつ}から。 // El mejor día para empezar es hoy. Primero, agua y zapatos.
~ => しっかり して いますね。{枕元|まくらもと}に {靴|くつ}も {置|お}いて おくと いいですよ。 // Muy previsor/a. Tenga también zapatos junto a la cama.
+
> {家具|かぐ}は {固定|こてい}して いますか。{私|わたし}は {本棚|ほんだな}に {挟|はさ}まれそうに なりました。 // ¿Tiene fijados los muebles? A mí casi me aplasta una estantería.
? Responde y di qué harás al respecto.
= cómo lo tienes :: {固定|こてい}|{棚|たな}|{家具|かぐ}|{寝室|しんしつ}|{低|ひく}い|{賃貸|ちんたい}|{穴|あな}|{倒|たお}れ|まだ|{置|お}いて|@no
= qué harás :: ます|つもり|ておき|たい|よう(?:に|と)|たほうが|ば|てみ
! {賃貸|ちんたい}なので {壁|かべ}に {穴|あな}を {開|あ}けられませんが、{寝室|しんしつ}から {棚|たな}を {移|うつ}そうと {思|おも}います。 // Vivo de alquiler y no puedo agujerear la pared, pero sacaré la estantería del dormitorio.
! まだ {固定|こてい}して いません。{今週末|こんしゅうまつ}、{道具|どうぐ}を {買|か}いに {行|い}く つもりです。 // Aún no los he fijado. Este fin de semana iré a comprar lo necesario.
~ => {今|いま}は {突|つ}っ{張|ぱ}り{棒|ぼう}と いう {便利|べんり}な {物|もの}も ありますよ。 // Hoy hay barras de presión, que son muy prácticas.
> {一番|いちばん} {困|こま}ったのは、{実|じつ}は {情報|じょうほう}でした。{言葉|ことば}が {分|わ}からない {外国|がいこく}の {方|かた}は、もっと {大変|たいへん}だったと {思|おも}います。 // Lo peor, en realidad, fue la información. Para los extranjeros que no entendían el idioma debió de ser aún más duro.
? Propón cómo ayudar a quien no entiende bien japonés.
= la ayuda :: やさしい|{簡単|かんたん}|{絵|え}|{英語|えいご}|{翻訳|ほんやく}|{通訳|つうやく}|アプリ|{多言語|たげんご}|{声|こえ}を|{案内|あんない}|{地図|ちず}|{放送|ほうそう}|{教|おし}え|{言葉|ことば}|{手伝|てつだ}
= la propuesta :: ば|たら|{思|おも}|べき|でしょう|ほうが|ことが|ましょう|ます
! {難|むずか}しい {言葉|ことば}を {避|さ}けて、やさしい {日本語|にほんご}と {絵|え}で {伝|つた}えれば いいと {思|おも}います。 // Creo que bastaría con evitar palabras difíciles y usar japonés sencillo y dibujos.
! {私|わたし}で よければ、{案内|あんない}の {翻訳|ほんやく}を {手伝|てつだ}います。 // Si les sirvo, ayudo a traducir las indicaciones.
~ {手伝|てつだ}|{私|わたし}|{通訳|つうやく} => {本当|ほんとう}ですか！ それは {心強|こころづよ}い。ぜひ お{願|ねが}いします。 // ¿De verdad? ¡Qué gran ayuda! Contamos con usted.
~ => 「{高台|たかだい}へ {避難|ひなん}」より「{高|たか}い {所|ところ}へ {逃|に}げて」の ほうが {通|つう}じますね。 // Claro: se entiende mejor «huya a un sitio alto» que «evacúe a una elevación».
> {訓練|くんれん}は {日曜|にちよう}の {朝|あさ} {九時|くじ}、{小学校|しょうがっこう}の {校庭|こうてい}です。{来|き}て いただけますか。 // El simulacro es el domingo a las nueve en el patio del colegio. ¿Podrá venir?
? Confirma, o discúlpate y pide que te cuenten lo importante.
= tu respuesta :: {行|い}|{参加|さんか}|{伺|うかが}|{必|かなら}ず|ぜひ|@perdon|{都合|つごう}|{出|で}られ|{喜|よろこ}んで|{資料|しりょう}
! はい、{必|かなら}ず {参加|さんか}します。{何|なに}を {持|も}って いけば よろしいですか。 // Sí, iré sin falta. ¿Qué debo llevar?
! {申|もう}し{訳|わけ}ありませんが、その {日|ひ}は {仕事|しごと}です。{資料|しりょう}だけでも いただけませんか。 // Lo siento, ese día trabajo. ¿Podrían darme al menos la documentación?
~ @perdon|{仕事|しごと}|{都合|つごう} => {構|かま}いませんよ。{地図|ちず}を ポストに {入|い}れて おきます。 // No pasa nada. Le dejaré el mapa en el buzón.
~ => {動|うご}きやすい {服|ふく}だけで {結構|けっこう}です。{炊|た}き{出|だ}しの {豚汁|とんじる}も {出|で}ますよ。 // Basta con ropa cómoda. ¡Y habrá sopa de cerdo para todos!
< {備|そな}えて おけば、{憂|うれ}いなしです。では、{日曜|にちよう}に。 // Quien se prepara, no se lamenta. Hasta el domingo.
#C 4 // {定年後|ていねんご}の {生|い}き{方|かた} // La vida después de jubilarse // Jubilado // En un banco del parque de Ueno, un jubilado reciente no sabe qué hacer con tanto tiempo. // @jubilado
> {先月|せんげつ}、{四十年|よんじゅうねん} {勤|つと}めた {会社|かいしゃ}を {辞|や}めましてね。{毎朝|まいあさ} {目|め}が {覚|さ}めても、{行|い}く {所|ところ}が ないんですよ。 // El mes pasado dejé la empresa donde trabajé cuarenta años. Me despierto cada mañana y no tengo adónde ir.
? Reconoce sus años de trabajo y muestra interés.
= reconocimiento o empatía :: お{疲|つか}れ|{長|なが}い|{四十年|よんじゅうねん}|すごい|{立派|りっぱ}|ご{苦労|くろう}|{寂|さび}し|{分|わ}か|{大変|たいへん}|{気持|きも}ち|ゆっくり|{素晴|すば}らし
! {四十年|よんじゅうねん}もですか。{長|なが}い {間|あいだ}、お{疲|つか}れ{様|さま}でした。 // ¿Cuarenta años? Enhorabuena por tanto tiempo de trabajo.
! それは {寂|さび}しいでしょうね。どのような お{仕事|しごと}を なさって いたんですか。 // Debe de sentirse solo. ¿En qué trabajaba?
~ か$|どのような|どんな|{何|なに} => {鉄道|てつどう}の {時刻表|じこくひょう}を {作|つく}って いました。{一分|いっぷん}の {遅|おく}れも {許|ゆる}せない {性格|せいかく}に なりましたよ。 // Hacía horarios de tren. Me he vuelto incapaz de perdonar un minuto de retraso.
~ => ありがとうございます。そう {言|い}って くれたのは、{妻|つま}と あなただけです。 // Gracias. Solo me lo han dicho mi mujer y usted.
> {趣味|しゅみ}を {持|も}てと {言|い}われますが、{仕事|しごと}しか して こなかった {人間|にんげん}には、{何|なに}を すれば いいのやら。 // Me dicen que me busque una afición, pero, para alguien que solo ha trabajado, a saber por dónde empezar.
? Propón algo que encaje con él y di por qué.
= la propuesta :: {旅|たび}|{旅行|りょこう}|{写真|しゃしん}|{料理|りょうり}|{散歩|さんぽ}|ボランティア|{教|おし}え|{習|なら}|{図書館|としょかん}|{畑|はたけ}|{園芸|えんげい}|{絵|え}|{音楽|おんがく}|{語学|ごがく}|{電車|でんしゃ}|{鉄道|てつどう}|{模型|もけい}|{日記|にっき}|{将棋|しょうぎ}|{歩|ある}
= por qué le iría bien :: @porque|ば|たら|なら|{生|い}か|でき|どうでしょう|いかが|{思|おも}
! {時刻表|じこくひょう}に {詳|くわ}しいなら、{鉄道|てつどう}の {旅|たび}を {計画|けいかく}して みては いかがですか。 // Si sabe tanto de horarios, ¿por qué no planea viajes en tren?
! {経験|けいけん}を {生|い}かして、{子供|こども}に {何|なに}か {教|おし}える ボランティアは どうでしょう。 // ¿Y un voluntariado enseñando algo a los niños, aprovechando su experiencia?
~ {電車|でんしゃ}|{鉄道|てつどう}|{旅|たび}|{旅行|りょこう} => {自分|じぶん}で {作|つく}った {時刻表|じこくひょう}で {旅|たび}を する… {考|かんが}えた ことも なかったな。 // Viajar con los horarios que yo mismo hice… Nunca lo había pensado.
~ => なるほど。この {年|とし}でも {遅|おそ}くは ないですかね。 // Ya veo. Quizá no sea tarde ni a mi edad.
+
> {妻|つま}には「{毎日|まいにち} {家|いえ}に いられると {息|いき}が {詰|つ}まる」と {言|い}われて しまいました。 // Mi mujer me ha dicho que, si estoy todo el día en casa, se ahoga.
? Responde con tacto, quizá con humor, y da una idea.
= tacto o humor :: {正直|しょうじき}|{仲|なか}|{奥|おく}さ|お{互|たが}い|{気持|きも}ち|{愛|あい}|{分|わ}か|はは|それは|{厳|きび}し|{大変|たいへん}|{悪気|わるぎ}|{慣|な}れ
= la idea :: たら|ば|ては|{時間|じかん}|{外|そと}|{昼|ひる}|{家事|かじ}|{料理|りょうり}|{一緒|いっしょ}|{別|べつ}|{出|で}かけ|{思|おも}|{週|しゅう}
! {正直|しょうじき}な {奥様|おくさま}ですね。{昼|ひる}の {間|あいだ}だけでも {別々|べつべつ}に {過|す}ごしては どうですか。 // Su mujer es sincera. ¿Y si pasan al menos el día por separado?
! お{互|たが}い {慣|な}れて いないだけですよ。{昼|ひる}ご{飯|はん}を {作|つく}って あげたら、{喜|よろこ}ばれると {思|おも}います。 // Es que aún no están acostumbrados. Si le hace la comida, seguro que se alegra.
~ {料理|りょうり}|ご{飯|はん}|{家事|かじ}|{作|つく} => {料理|りょうり}か…。{卵焼|たまごや}きなら、{三回|さんかい}に {一回|いっかい}は {成功|せいこう}します。 // Cocinar… La tortilla me sale bien una de cada tres veces.
~ => {適度|てきど}な {距離|きょり}、と いう やつですね。 // La justa distancia, como dicen.
> あなたは、{年|とし}を {取|と}ったら どんな {暮|く}らしが したいですか。 // Y usted, ¿cómo le gustaría vivir de mayor?
? Cuenta cómo te imaginas la vejez.
= cómo quieres vivir :: {暮|く}らし|{住|す}|{海|うみ}|{田舎|いなか}|{家族|かぞく}|{友人|ゆうじん}|{友達|ともだち}|{旅|たび}|{健康|けんこう}|{元気|げんき}|{静|しず}か|{働|はたら}|{本|ほん}|{庭|にわ}|{猫|ねこ}|{犬|いぬ}|{好|す}き
= deseo o suposición :: たい|{思|おも}|でしょう|かもしれ|ば|たら|{理想|りそう}|なあ
! {海|うみ}の {近|ちか}くで、{本|ほん}を {読|よ}みながら {静|しず}かに {暮|く}らしたいです。 // Me gustaría vivir tranquilo/a cerca del mar, leyendo.
! {体|からだ}が {動|うご}く {限|かぎ}り、{好|す}きな {仕事|しごと}を {続|つづ}けられたらと {思|おも}います。 // Ojalá pueda seguir con un trabajo que me guste mientras el cuerpo aguante.
~ {働|はたら}|{仕事|しごと} => {好|す}きな {仕事|しごと}、か。{私|わたし}も {辞|や}めて から、{好|す}きだったんだと {気|き}が{付|つ}きました。 // Un trabajo que guste… Yo, al dejarlo, me di cuenta de que me gustaba.
~ => いいですねえ。{今|いま}の うちから {少|すこ}しずつ {準備|じゅんび}して おくと いいですよ。 // Qué bien. Conviene ir preparándolo poco a poco.
> いやあ、{話|はな}したら {気|き}が {晴|は}れました。{明日|あした}、{駅|えき}に {行|い}って みますよ。 // Vaya, hablando se me ha despejado el ánimo. Mañana me acercaré a la estación.
? Anímale y despídete con amabilidad.
= ánimo o despedida :: {楽|たの}し|{気|き}を|{応援|おうえん}|ぜひ|{良|い}い|よい|{元気|げんき}|また|{行|い}ってらっしゃい|{聞|き}かせて|{旅|たび}|{体|からだ}|{素敵|すてき}
! {楽|たの}しんで きて ください。また お{話|はなし}を {聞|き}かせて くださいね。 // Que lo disfrute. Ya me contará.
! それは {素敵|すてき}ですね。どうぞ お{体|からだ}を {大切|たいせつ}に。 // ¡Qué bien! Cuídese mucho.
~ => ええ。{電車|でんしゃ}が {一分|いっぷん} {遅|おく}れても、{怒|おこ}らない ことに します。 // Sí. Y si el tren llega un minuto tarde, no me enfadaré.
< では、{定刻|ていこく}ですので、{失礼|しつれい}します。 // Bueno, es la hora exacta. Con su permiso.
#C 4 // {酒蔵|さかぐら}の {跡継|あとつ}ぎ // Quién heredará la bodega // Bodeguero // En Takayama, un bodeguero de sake no tiene sucesor y te pide que opines sin rodeos. // @sakeya
> うちは {江戸時代|えどじだい}から {続|つづ}く {酒蔵|さかぐら}ですが、{息子|むすこ}は {東京|とうきょう}で {会社員|かいしゃいん}です。{継|つ}げとは {言|い}えなくてね。 // Nuestra bodega viene de la época Edo, pero mi hijo es oficinista en Tokio. No me atrevo a pedirle que la herede.
? Comenta la situación teniendo en cuenta a padre e hijo.
= tu comentario :: {息子|むすこ}|{気持|きも}ち|{人生|じんせい}|{難|むずか}し|{迷|まよ}|{伝統|でんとう}|{惜|お}し|もったいない|{寂|さび}し|{無理|むり}|{尊重|そんちょう}|{話|はな}し|{分|わ}か
= el matiz o la propuesta :: が|けれど|けど|でも|@porque|たら|ば|ただ|ては|{一度|いちど}|{一方|いっぽう}
! {息子|むすこ}さんの {人生|じんせい}も {大切|たいせつ}ですが、{一度|いちど} {本音|ほんね}を {話|はな}して みては いかがですか。 // La vida de su hijo también importa, pero ¿por qué no le habla una vez con franqueza?
! {伝統|でんとう}が {途絶|とだ}えるのは {惜|お}しいですが、{無理|むり}に {継|つ}がせても {続|つづ}かないと {思|おも}います。 // Sería una pena perder la tradición, pero si se le obliga no creo que dure.
~ {話|はな}し|{本音|ほんね}|{聞|き}いて => {本音|ほんね}ですか。{酒|さけ}が {入|はい}らないと {言|い}えない {性分|しょうぶん}で…。 // ¿Con franqueza? Yo, si no bebo un poco, no suelto prenda…
~ => おっしゃる{通|とお}りです。{私|わたし}も {父|ちち}に {強制|きょうせい}されて、ずいぶん {反発|はんぱつ}しました。 // Tiene razón. A mí me obligó mi padre y me rebelé bastante.
> {実|じつ}は、{外国人|がいこくじん}の {若者|わかもの}が「{弟子|でし}に してくれ」と {言|い}って きたんです。{身内|みうち}でも {日本人|にほんじん}でも ない {人|ひと}に {任|まか}せて いい ものか。 // Resulta que un joven extranjero me ha pedido ser mi aprendiz. ¿Se le puede confiar esto a alguien que ni es de la familia ni es japonés?
? Da tu opinión con un argumento.
= tu opinión :: {任|まか}せ|{国籍|こくせき}|{関係|かんけい}|{情熱|じょうねつ}|{熱意|ねつい}|{技術|ぎじゅつ}|{受|う}け{入|い}れ|{大切|たいせつ}|いいと|{機会|きかい}|{不安|ふあん}|{思|おも}
= el argumento :: @porque|より|ば|こそ|{以上|いじょう}|かどうか|ではなく|{一方|いっぽう}|ただ|まず
! {国籍|こくせき}より {熱意|ねつい}が {大切|たいせつ}だと {思|おも}います。{外|そと}から {来|き}た {人|ひと}だからこそ {気|き}づく {良|よ}さも あります。 // Creo que importa más el entusiasmo que la nacionalidad. Hay virtudes que solo ve quien viene de fuera.
! {不安|ふあん}なら、まず {一冬|ひとふゆ}だけ {働|はたら}いて もらって、{判断|はんだん}しては どうでしょうか。 // Si le da reparo, ¿por qué no le deja trabajar un invierno y luego decide?
~ まず|{一冬|ひとふゆ}|{期間|きかん}|{試|ため} => {一冬|ひとふゆ}か。{仕込|しこ}みの {寒|さむ}さに {耐|た}えられたら、{本物|ほんもの}だな。 // Un invierno… Si aguanta el frío de la elaboración, es de verdad.
~ => うちの {酒|さけ}の {味|あじ}を {一番|いちばん} {正確|せいかく}に {言|い}い{当|あ}てたのも、あの {若者|わかもの}でした。 // Fue precisamente ese joven quien mejor describió el sabor de nuestro sake.
+
> {機械|きかい}を {入|い}れれば {人手|ひとで}は {要|い}らないと {銀行|ぎんこう}は {言|い}うんです。{手作|てづく}りに {拘|こだわ}るのは {時代|じだい}{遅|おく}れでしょうか。 // El banco dice que con máquinas no haría falta personal. ¿Es anticuado empeñarse en hacerlo a mano?
? Argumenta qué haría falta conservar y qué podría cambiar.
= lo que conservar o cambiar :: {手作|てづく}り|{機械|きかい}|{味|あじ}|{技術|ぎじゅつ}|{伝統|でんとう}|{残|のこ}|{変|か}え|{部分|ぶぶん}|{両方|りょうほう}|{価値|かち}|{守|まも}
= el argumento :: @porque|が|ば|こそ|ところ|より|{思|おも}|ただ|{一方|いっぽう}|だけ|{以上|いじょう}
! {重|おも}い {作業|さぎょう}は {機械|きかい}に {任|まか}せて、{味|あじ}を {決|き}める {部分|ぶぶん}だけ {手|て}で {残|のこ}せば いいと {思|おも}います。 // Dejaría a las máquinas lo pesado y a mano solo lo que decide el sabor.
! {時代|じだい}{遅|おく}れだとは {思|おも}いません。{手作|てづく}りだからこそ、{高|たか}くても {買|か}う {人|ひと}が いるんです。 // No me parece anticuado. Precisamente por ser artesanal hay quien paga más.
~ => {蔵|くら}の {菌|きん}まで {機械|きかい}に {任|まか}せる わけには いきませんからな。 // Y es que a las levaduras de la bodega no las puede sustituir una máquina.
> {海外|かいがい}でも {売|う}りたいと {思|おも}って います。あなたの {国|くに}で {売|う}る なら、どう {工夫|くふう}したら いいでしょう。 // También me gustaría vender fuera. Para venderlo en su país, ¿qué convendría hacer?
? Propón una idea pensando en tu país.
= la idea :: {料理|りょうり}|{食事|しょくじ}|{瓶|びん}|ラベル|{説明|せつめい}|{小|ちい}さ|{試飲|しいん}|{店|みせ}|レストラン|ワイン|{動画|どうが}|{名前|なまえ}|{値段|ねだん}|{物語|ものがたり}|{歴史|れきし}|チーズ|{飲|の}み{方|かた}|{冷|ひ}や
= la propuesta :: たら|ば|{思|おも}|べき|でしょう|ほうが|と{良|い}い|ては
! ワインのように、{料理|りょうり}との {組|く}み{合|あ}わせを {説明|せつめい}したら {売|う}れると {思|おも}います。 // Si explica con qué platos combina, como con el vino, creo que se vendería.
! {蔵|くら}の {歴史|れきし}を {短|みじか}い {物語|ものがたり}に して、ラベルに {載|の}せては どうでしょうか。 // ¿Y si resume la historia de la bodega en un relato corto y lo pone en la etiqueta?
~ チーズ|ワイン|{料理|りょうり}|{食事|しょくじ} => チーズに {合|あ}うと {聞|き}いた ことは ありますが、{試|ため}すのが {怖|こわ}くてね。 // He oído que va bien con queso, pero me da miedo probarlo.
~ => ほう、{売|う}るのは {酒|さけ}だけじゃ ないと いう ことですな。 // Vaya, o sea que no se vende solo el sake.
> {一杯|いっぱい} いかがですか。{今年|ことし}の {新酒|しんしゅ}です。 // ¿Le apetece una copa? Es el sake nuevo de este año.
? Acepta y coméntalo, o rechaza con una fórmula cortés.
= tu respuesta :: いただき|いただく|{香|かお}り|{味|あじ}|おいし|{飲|の}め|{弱|よわ}|{運転|うんてん}|@perdon|{遠慮|えんりょ}|{結構|けっこう}|{気持|きも}ち|{嬉|うれ}し
! では、お{言葉|ことば}に {甘|あま}えて いただきます。…{果物|くだもの}のような {香|かお}りが しますね。 // Pues se lo acepto. …Huele como a fruta.
! お{気持|きも}ちだけ いただきます。{実|じつ}は お{酒|さけ}に {弱|よわ}い ものですから。 // Se lo agradezco, pero es que el alcohol me sienta mal.
~ {弱|よわ}|{運転|うんてん}|{遠慮|えんりょ}|{結構|けっこう}|だけ|@perdon => では、{甘酒|あまざけ}を どうぞ。{子供|こども}でも {飲|の}めますから。 // Entonces, tome amazake: lo beben hasta los niños.
~ => その {一言|ひとこと}の ために、{冬|ふゆ}の {夜中|よなか}に {起|お}きて いるんです。 // Por oír eso me levanto yo en plena noche en invierno.
< また {雪|ゆき}の {季節|きせつ}に、{寄|よ}って ください。 // Vuelva en la época de nieve.
#C 5 // {匠|たくみ}の {技|わざ}と {人工知能|じんこうちのう} // La artesanía y la inteligencia artificial // Artesano de yosegi // En Hakone, un maestro de la marquetería yosegi ha visto una máquina imitar sus dibujos. // @yosegi
> {先日|せんじつ}、{人工知能|じんこうちのう}が {私|わたし}の {文様|もんよう}を {寸分|すんぶん}{違|たが}わず {再現|さいげん}しましてね。{正直|しょうじき}、{複雑|ふくざつ}な {心境|しんきょう}です。あなたなら どう {受|う}け{止|と}めますか。 // El otro día una inteligencia artificial reprodujo mis dibujos al milímetro. La verdad, tengo sentimientos encontrados. ¿Cómo lo encajaría usted?
? Toma postura y reconoce lo que hay de cierto en la contraria.
= tu postura :: {思|おも}|{考|かんが}え|{脅威|きょうい}|{価値|かち}|{奪|うば}|{置|お}き{換|か}|{代|か}わり|{違|ちが}|{複雑|ふくざつ}|{受|う}け{止|と}め|{恐|おそ}れ|{意味|いみ}
= la concesión o el matiz :: ものの|とはいえ|{一方|いっぽう}|とは{限|かぎ}|にせよ|としても|ながら|が、|けれど|{確|たし}かに|{反面|はんめん}|にすぎ
! {形|かたち}は {再現|さいげん}できたとしても、そこに {至|いた}る {時間|じかん}まで {再現|さいげん}した わけでは ないと {考|かんが}えます。 // Aunque haya reproducido la forma, creo que no ha reproducido el tiempo que llevó llegar a ella.
! {確|たし}かに {脅威|きょうい}ではありますが、{見方|みかた}を {変|か}えれば、{新|あたら}しい {表現|ひょうげん}の {道具|どうぐ}とも {言|い}えるのではないでしょうか。 // Es cierto que es una amenaza, pero, visto de otro modo, ¿no es también una herramienta para expresarse?
~ {道具|どうぐ}|{活用|かつよう}|{利用|りよう}|{使|つか}いこな => {道具|どうぐ}、ですか。{鉋|かんな}も {初|はじ}めは「{手抜|てぬ}き」と {言|い}われたそうですからな。 // Una herramienta… También del cepillo de carpintero dijeron al principio que era hacer trampa, según cuentan.
~ => {時間|じかん}は {目|め}に {見|み}えませんからね。{見|み}えない ものを どう {伝|つた}えるか、そこが {難|むずか}しい。 // El tiempo no se ve. Y cómo transmitir lo que no se ve, ahí está lo difícil.
> {客|きゃく}の {多|おお}くは、{機械|きかい}で {作|つく}った {安|やす}い {箱|はこ}との {区別|くべつ}が {付|つ}きません。{区別|くべつ}が {付|つ}かないなら、{同|おな}じ ことでは ありませんか。 // La mayoría de los clientes no distingue mis cajas de las baratas hechas a máquina. Si no se distinguen, ¿no es lo mismo?
? Rebate o matiza el argumento con un razonamiento propio.
= tu réplica :: {同|おな}じ|{違|ちが}|{限|かぎ}|わけでは|とは{言|い}え|{言|い}い{切|き}|{価値|かち}|{意味|いみ}|{疑問|ぎもん}|{一理|いちり}|ではない
= el razonamiento :: からこそ|@porque|ば|{使|つか}|{年月|ねんげつ}|{作|つく}り{手|て}|{背景|はいけい}|{知|し}|{伝|つた}え|{過程|かてい}|{直|なお}|{物語|ものがたり}|{手|て}に
! {区別|くべつ}が {付|つ}かない ことと、{違|ちが}いが ない ことは、{同|おな}じではないと {思|おも}います。{使|つか}い{込|こ}むほどに {差|さ}が {出|で}る はずです。 // No distinguirlas y que no haya diferencia no son lo mismo. Cuanto más se usen, más se notará.
! {一理|いちり}ありますが、{作|つく}り{手|て}の {背景|はいけい}を {知|し}れば、{見|み}え{方|かた}は {自|おの}ずと {変|か}わるのではないでしょうか。 // Algo de razón hay, pero, conociendo a quien la hizo, ¿no cambia por sí sola la mirada?
~ {使|つか}|{直|なお}|{年月|ねんげつ}|{長|なが}|{時間|じかん} => {三十年前|さんじゅうねんまえ}の {箱|はこ}が {直|なお}しに {戻|もど}って くる ことが あります。{嬉|うれ}しいものですよ、あれは。 // A veces vuelve para arreglar una caja de hace treinta años. Da mucha alegría.
~ => なるほど。{売|う}る {前|まえ}に、まず {語|かた}れ、と。{口下手|くちべた}には {耳|みみ}の {痛|いた}い {話|はなし}です。 // Ya veo: antes de vender, contar. A un hombre de pocas palabras le escuece.
+
> {弟子|でし}が「{下絵|したえ}は {機械|きかい}に {任|まか}せたい」と {言|い}い{出|だ}しまして。{許|ゆる}すべきか {否|いな}か、{決|き}めかねて いるんです。 // Mi aprendiz me ha dicho que quiere dejar los bocetos a la máquina. No acabo de decidir si permitirlo.
? Da un parecer matizado: bajo qué condiciones sí o no.
= tu parecer :: {判断|はんだん}|{許|ゆる}|{任|まか}せ|{認|みと}め|{反対|はんたい}|{賛成|さんせい}|べき|{構|かま}わない|{早|はや}い|{慎重|しんちょう}|{差|さ}し{支|つか}え
= la condición o el límite :: {限|かぎ}り|{上|うえ}で|なら|ば|{前提|ぜんてい}|まず|{基礎|きそ}|ない{限|かぎ}|てから|{範囲|はんい}|{以上|いじょう}|までは|{条件|じょうけん}
! {基礎|きそ}を {身|み}に つけた {上|うえ}でなら、{認|みと}めても {差|さ}し{支|つか}えないと {思|おも}います。 // Una vez asentada la base, creo que no hay inconveniente en permitirlo.
! {自分|じぶん}の {手|て}で {描|か}けない {限|かぎ}り、{機械|きかい}の {良|よ}し{悪|あ}しも {判断|はんだん}できないのではないでしょうか。 // Mientras no sepa dibujarlo con su mano, ¿cómo va a juzgar si lo de la máquina es bueno?
~ => {順序|じゅんじょ}の {問題|もんだい}、と いう わけですな。{頭|あたま}ごなしに {叱|しか}らなくて よかった。 // O sea, que es cuestión de orden. Menos mal que no lo regañé de entrada.
> あなたの {国|くに}にも、{消|き}えつつある {手仕事|てしごと}は ありますか。 // ¿En su país también hay oficios manuales que se están perdiendo?
? Habla de uno: por qué se pierde o qué se hace por salvarlo.
= el oficio :: {職人|しょくにん}|{陶器|とうき}|{焼|や}き{物|もの}|{革|かわ}|{靴|くつ}|{籠|かご}|{織物|おりもの}|{刺繍|ししゅう}|レース|{木工|もっこう}|{鍛冶|かじ}|ギター|{扇子|せんす}|{瓦|かわら}|{塩|しお}|{手仕事|てしごと}|{工芸|こうげい}|{技術|ぎじゅつ}|{仕事|しごと}
= la causa o el esfuerzo :: @porque|{後継者|こうけいしゃ}|{跡継|あとつ}ぎ|{安|やす}い|{若者|わかもの}|{若|わか}い|{減|へ}|つつ|{学校|がっこう}|{守|まも}|{支援|しえん}|{需要|じゅよう}|{観光|かんこう}|{途絶|とだ}え|{伴|ともな}
! {籠|かご}{編|あ}みの {職人|しょくにん}が いますが、{後継者|こうけいしゃ}が おらず、{途絶|とだ}えつつあります。 // Hay artesanos cesteros, pero no tienen sucesores y el oficio se va extinguiendo.
! {故郷|こきょう}の {陶器|とうき}は、{安|やす}い {輸入品|ゆにゅうひん}に {押|お}されながらも、{若|わか}い {世代|せだい}が {守|まも}ろうと して います。 // La cerámica de mi tierra, aunque la empujan las importaciones baratas, la intenta proteger la gente joven.
~ {若|わか}い|{若者|わかもの}が|{学校|がっこう}|{守|まも}|{支援|しえん} => {若|わか}い {人|ひと}が {動|うご}いて いるなら、まだ {灯|ひ}は {消|き}えて いませんな。 // Si los jóvenes se mueven, la llama no se ha apagado.
~ => どこも {同|おな}じですか。{一度|いちど} {途絶|とだ}えた {技|わざ}は、{本|ほん}では {戻|もど}らんのです。 // Así que es igual en todas partes. Una técnica perdida no se recupera con libros.
> {最後|さいご}に {一|ひと}つ。{百年後|ひゃくねんご}に {残|のこ}る {物|もの}とは、どんな {物|もの}だと {思|おも}われますか。 // Una última cosa: ¿qué cree que perdura cien años?
? Responde con una idea general, bien formulada.
= tu respuesta :: {物|もの}|{人|ひと}|{心|こころ}|{愛|あい}|{使|つか}|{大切|たいせつ}|{必要|ひつよう}|{記憶|きおく}|{思|おも}い|{語|かた}|{美|うつく}し|{直|なお}|{受|う}け{継|つ}
= la formulación :: ではないでしょうか|と{思|おも}|ものです|こそ|でしょう|に{他|ほか}な|と{考|かんが}え|のだと|{限|かぎ}り|だと
! {誰|だれ}かが {直|なお}してでも {使|つか}い{続|つづ}けたいと {願|ねが}う {物|もの}ではないでしょうか。 // ¿No será aquello que alguien desea seguir usando, aunque haya que repararlo?
! {人|ひと}に {語|かた}り{継|つ}がれる {物語|ものがたり}を {持|も}った {物|もの}こそ、{残|のこ}るのだと {思|おも}います。 // Creo que perdura lo que tiene una historia que la gente se va contando.
~ => …その {言葉|ことば}、{箱|はこ}の {底|そこ}に {彫|ほ}って おきたい くらいです。 // …Me dan ganas de grabar esas palabras en el fondo de una caja.
< {今日|きょう}は {手|て}より {頭|あたま}を {使|つか}いました。よい {時間|じかん}でした。 // Hoy he trabajado más con la cabeza que con las manos. Ha sido un buen rato.
#C 5 // {核|かく}の {記憶|きおく}を {伝|つた}える // Transmitir la memoria // Voluntaria de la paz // En Nagasaki, una voluntaria se pregunta cómo contar el pasado cuando ya no queden testigos. // @voluntariang
> {被爆|ひばく}{体験|たいけん}を {直接|ちょくせつ} {語|かた}れる {方|かた}は、{年々|ねんねん} {少|すく}なく なって います。{体験|たいけん}して いない {者|もの}が {語|かた}る ことに、{意味|いみ}は あると お{考|かんが}えですか。 // Cada año quedan menos personas que puedan contar en primera persona el bombardeo. ¿Cree que tiene sentido que lo cuente quien no lo vivió?
? Responde con respeto y argumenta.
= tu opinión :: {意味|いみ}|{意義|いぎ}|{思|おも}|{考|かんが}え|{必要|ひつよう}|べき|{大切|たいせつ}|{責任|せきにん}|{使命|しめい}
= el argumento :: からこそ|@porque|ば|{一方|いっぽう}|としても|{限|かぎ}|{途絶|とだ}え|{忘|わす}れ|{風化|ふうか}|{次|つぎ}の{世代|せだい}|{受|う}け{継|つ}|{聞|き}いた
! {大|おお}いに あると {思|おも}います。{語|かた}る {人|ひと}が いなくなれば、{記憶|きおく}は {風化|ふうか}して しまいますから。 // Creo que muchísimo: si nadie lo cuenta, la memoria se desgasta.
! {体験|たいけん}して いないからこそ、{聞|き}く {人|ひと}と {同|おな}じ {立場|たちば}で {語|かた}れるのだと {思|おも}います。 // Precisamente por no haberlo vivido, se puede contar desde el mismo lugar que quien escucha.
~ {同|おな}じ{立場|たちば}|からこそ => {同|おな}じ {立場|たちば}で…。そう {考|かんが}えると、{肩|かた}の {荷|に}が {少|すこ}し {下|お}りる {気|き}が します。 // Desde el mismo lugar… Visto así, siento que se me aligera un poco la carga.
~ => {風化|ふうか}は、{石|いし}よりも {先|さき}に {言葉|ことば}から {始|はじ}まるのかもしれませんね。 // Quizá el desgaste empieza por las palabras antes que por la piedra.
> {若|わか}い {方|かた}から「{怖|こわ}くて {聞|き}きたくない」と {言|い}われる ことも あります。どこまで {生々|なまなま}しく {語|かた}るべきか、{今|いま}も {迷|まよ}います。 // A veces los jóvenes me dicen que les da miedo y no quieren oírlo. Aún dudo de hasta qué punto ser cruda.
? Aconseja cómo equilibrar crudeza y cuidado.
= tu consejo :: {配慮|はいりょ}|{相手|あいて}|{年齢|ねんれい}|{事実|じじつ}|{隠|かく}|{選|えら}|{段階|だんかい}|{伝|つた}え|{語|かた}|{日常|にちじょう}|{聞|き}き{手|て}|{怖|こわ}|{想像|そうぞう}|{暮|く}らし
= el matiz :: {応|おう}じ|ながら|が|ものの|つつ|ば|ては|より|ずに|べき|{一方|いっぽう}|ほうが|ではなく|{上|うえ}で
! {事実|じじつ}を {隠|かく}さずに、{相手|あいて}の {年齢|ねんれい}に {応|おう}じて {語|かた}り{方|かた}を {変|か}えては いかがでしょうか。 // ¿Y si, sin ocultar los hechos, adapta la manera de contarlo a la edad de quien escucha?
! {惨状|さんじょう}そのものより、{失|うしな}われた {日常|にちじょう}を {語|かた}る ほうが、{心|こころ}に {届|とど}くように {思|おも}います。 // Me parece que, más que la escena atroz, llega al corazón hablar de la vida cotidiana que se perdió.
~ {日常|にちじょう}|{暮|く}らし|{生活|せいかつ} => お{弁当箱|べんとうばこ}の {前|まえ}で、いつも {子供|こども}たちの {足|あし}が {止|と}まるんです。{本当|ほんとう}に、おっしゃる{通|とお}りです。 // Los niños siempre se detienen ante la fiambrera. Tiene usted toda la razón.
~ => {語|かた}らない ことも、{一|ひと}つの {伝|つた}え{方|かた}なのですね。{考|かんが}えて みます。 // Así que lo que no se cuenta también transmite. Lo pensaré.
+
> {当時|とうじ}を {知|し}らない {世代|せだい}が「{自分|じぶん}には {関係|かんけい}ない」と {感|かん}じるのは、{無理|むり}も ない ことでしょうか。 // ¿Es comprensible que una generación que no lo conoció sienta que no va con ella?
? Opina y di cómo se podría acercar el tema.
= tu opinión :: {無理|むり}も|{仕方|しかた}|{自然|しぜん}|{理解|りかい}|{思|おも}|{残念|ざんねん}|{責|せ}め|{分|わ}か|{関係|かんけい}|{当然|とうぜん}
= cómo acercarlo :: ば|たら|{今|いま}|{身近|みぢか}|{自分|じぶん}|{想像|そうぞう}|{地元|じもと}|{家族|かぞく}|{同|おな}じ{年|とし}|{現代|げんだい}|きっかけ|{対話|たいわ}|{同年代|どうねんだい}
! {無理|むり}も ないと {思|おも}いますが、{同年代|どうねんだい}の {若者|わかもの}の {日記|にっき}に {触|ふ}れれば、{見方|みかた}が {変|か}わる はずです。 // Lo veo comprensible, pero, si leyeran el diario de un joven de su edad, lo verían de otra manera.
! {責|せ}める ことは できません。{今|いま} {起|お}きて いる {争|あらそ}いと {結|むす}び{付|つ}けて {語|かた}れば、{身近|みぢか}に {感|かん}じられるのでは。 // No se les puede culpar. Si se relaciona con los conflictos de hoy, quizá lo sientan cercano.
~ => {入|い}り{口|ぐち}は {一|ひと}つで なくて よい、と いう ことですね。 // Es decir, que no tiene por qué haber una sola puerta de entrada.
> あなたの {国|くに}では、{辛|つら}い {過去|かこ}に どう {向|む}き{合|あ}って いますか。 // ¿Cómo se afronta en su país un pasado doloroso?
? Explícalo con prudencia, sin simplificar.
= el pasado o cómo se afronta :: {過去|かこ}|{内戦|ないせん}|{戦争|せんそう}|{歴史|れきし}|{独裁|どくさい}|{犠牲|ぎせい}|{記憶|きおく}|{沈黙|ちんもく}|{教育|きょういく}|{学校|がっこう}|{祖父|そふ}|{祖母|そぼ}|{家族|かぞく}|{記念|きねん}|{国|くに}
= la prudencia o el matiz :: {未|いま}だ|{一方|いっぽう}|ものの|によって|{意見|いけん}|{分|わ}かれ|{簡単|かんたん}|{難|むずか}し|{一概|いちがい}|が|まだ|{傾向|けいこう}|ようやく|{少|すこ}しずつ
! {内戦|ないせん}に ついては、{未|いま}だに {意見|いけん}が {分|わ}かれて おり、{家庭|かてい}でも {話題|わだい}に しにくいのが {実情|じつじょう}です。 // Sobre la guerra civil aún hay opiniones enfrentadas y, en realidad, cuesta hablar de ella incluso en casa.
! {長|なが}い {沈黙|ちんもく}の {後|あと}、ようやく {学校|がっこう}でも {語|かた}られるように なりましたが、{一概|いちがい}には {言|い}えません。 // Tras un largo silencio, por fin se trata también en las escuelas, aunque no se puede generalizar.
~ {沈黙|ちんもく}|{話|はな}しにく|{話題|わだい}に|{語|かた}ら => {沈黙|ちんもく}も また、{傷|きず}の {形|かたち}なのでしょうね。{話|はな}して くださって、ありがとうございます。 // El silencio también es una forma de herida. Gracias por contármelo.
~ => {軽々|かるがる}しく {比|くら}べる ことは できませんが、{伺|うかが}えて よかったです。 // No se puede comparar a la ligera, pero me alegro de haberlo escuchado.
> もし よろしければ、この {芳名録|ほうめいろく}に {一言|ひとこと} {残|のこ}して いただけませんか。 // Si no le importa, ¿dejaría unas palabras en este libro de visitas?
? Di en voz alta lo que vas a escribir: breve y solemne.
= el mensaje :: {平和|へいわ}|{祈|いの}|{願|ねが}|{忘|わす}れ|{二度|にど}と|{語|かた}り|{伝|つた}え|{記憶|きおく}|{誓|ちか}|{学|まな}|{安|やす}らか
= el tono solemne :: ます|ように|ません|こと|たい|べし|べく|まい|んことを
! ここで {聞|き}いた ことを、{決|けっ}して {忘|わす}れず、{伝|つた}えて いく ことを {誓|ちか}います。 // Prometo no olvidar nunca lo que aquí he oído y transmitirlo.
! {二度|にど}と {同|おな}じ {過|あやま}ちが {繰|く}り{返|かえ}されない ことを、{心|こころ}より {祈|いの}ります。 // Ruego de corazón que no se repita jamás el mismo error.
~ => ありがとうございます。{次|つぎ}に {開|ひら}く {方|かた}が、きっと {読|よ}んで くださいます。 // Gracias. Seguro que lo leerá quien abra después el libro.
< どうぞ、お{気|き}を つけて お{帰|かえ}りください。 // Vuelva con cuidado.
#C 5 // {学|まな}ぶとは {何|なに}か // ¿Para qué se aprende? // Filósofa // En el Paseo de la Filosofía de Kioto, una profesora te lanza preguntas como quien tira piedras a un estanque. // @filosofa
> {翻訳機|ほんやくき}が これほど {進|すす}んだ {時代|じだい}に、なぜ わざわざ {外国語|がいこくご}を {学|まな}ぶのですか。{意地悪|いじわる}な {質問|しつもん}ですが。 // Con lo que han avanzado los traductores, ¿por qué molestarse en aprender idiomas? Es una pregunta con malicia, lo sé.
? Defiende tu motivo yendo más allá de lo práctico.
= tu motivo :: {考|かんが}え{方|かた}|{世界|せかい}|{文化|ぶんか}|{人|ひと}|{心|こころ}|{自分|じぶん}|{見方|みかた}|{視点|してん}|{発想|はっそう}|{楽|たの}し|{言葉|ことば}|{直接|ちょくせつ}|{理解|りかい}|{喜|よろこ}び
= el argumento :: からこそ|@porque|ば|だけで|ではなく|{限|かぎ}|{以上|いじょう}|より|ことで|にすぎ|とは{言|い}え|はず|{思|おも}
! {意味|いみ}は {機械|きかい}が {伝|つた}えて くれても、{言葉|ことば}の {奥|おく}に ある {考|かんが}え{方|かた}までは {伝|つた}わらないと {思|おも}うからです。 // Porque creo que, aunque la máquina transmita el significado, no transmite la forma de pensar que hay detrás de las palabras.
! {別|べつ}の {言葉|ことば}で {考|かんが}える ことで、{自分|じぶん}の {世界|せかい}の {見方|みかた}が {揺|ゆ}らぐ、その {瞬間|しゅんかん}が {好|す}きなんです。 // Me gusta el instante en que, al pensar en otra lengua, se tambalea mi modo de ver el mundo.
~ {揺|ゆ}ら|{自分|じぶん}|{変|か}わ|{視点|してん}|{見方|みかた} => {揺|ゆ}らぐ ことを {楽|たの}しめるなら、あなたは もう {半分|はんぶん} {哲学者|てつがくしゃ}です。 // Si sabe disfrutar de ese tambaleo, ya es medio filósofo.
~ => {訳|やく}せない {部分|ぶぶん}にこそ、その {言葉|ことば}の {魂|たましい}が {宿|やど}る、と。 // O sea, que el alma de una lengua habita justo en lo que no se puede traducir.
> では、{日本語|にほんご}で {話|はな}して いる あなたと、{母語|ぼご}で {話|はな}して いる あなたは、{同|おな}じ {人|ひと}ですか。 // Entonces, ¿es usted la misma persona cuando habla japonés y cuando habla su lengua?
? Reflexiona en voz alta sobre tu propia experiencia.
= la comparación :: {同|おな}じ|{違|ちが}|{別|べつ}|{別人|べつじん}|{性格|せいかく}|{母語|ぼご}|{日本語|にほんご}|{自分|じぶん}|{変|か}わ
= el detalle o el matiz :: {気|き}が|{控|ひか}えめ|{丁寧|ていねい}|{慎重|しんちょう}|{素直|すなお}|{静|しず}か|{大胆|だいたん}|けれど|が|かもしれ|より|{遠慮|えんりょ}|{冗談|じょうだん}|{声|こえ}|{根|ね}|{一方|いっぽう}
! {根|ね}は {同|おな}じですが、{日本語|にほんご}だと {少|すこ}し {控|ひか}えめに なる {気|き}が します。 // En el fondo soy la misma persona, pero en japonés me noto algo más comedido/a.
! {別人|べつじん}とまでは {言|い}いませんが、{母語|ぼご}では {言|い}えない ことが、{不思議|ふしぎ}と {素直|すなお}に {言|い}えたり します。 // No diría que otra persona, pero cosas que en mi lengua no me salen, aquí, curiosamente, las digo con naturalidad.
~ {素直|すなお}|{大胆|だいたん}|{言|い}えた => {借|か}り{物|もの}の {言葉|ことば}だから こそ {正直|しょうじき}に なれる。{面白|おもしろ}い {逆説|ぎゃくせつ}ですね。 // Ser sincero precisamente por usar palabras prestadas. Una paradoja interesante.
~ => {言葉|ことば}は {服|ふく}に {似|に}て いますね。{着替|きが}えると、{歩|ある}き{方|かた}まで {変|か}わる。 // Las lenguas se parecen a la ropa: al cambiarse, cambia hasta la manera de andar.
+
> {忘|わす}れて しまう ことは、{学|まな}びに とって {敵|てき}でしょうか、それとも {味方|みかた}でしょうか。 // ¿El olvido es enemigo o aliado del aprendizaje?
? Elige, o rompe la alternativa, y justifícalo.
= tu elección :: {敵|てき}|{味方|みかた}|{両方|りょうほう}|どちら|{必要|ひつよう}|{忘|わす}れ
= la justificación :: からこそ|@porque|ば|ことで|{何度|なんど}も|もう{一度|いちど}|{残|のこ}|{本当|ほんとう}に|{出会|であ}|{定着|ていちゃく}|{繰|く}り{返|かえ}|{思|おも}い{出|だ}|たびに
! {味方|みかた}だと {思|おも}います。{忘|わす}れるからこそ、{同|おな}じ {言葉|ことば}に {何度|なんど}も {出会|であ}い{直|なお}せるのです。 // Aliado, creo. Porque olvidamos podemos reencontrarnos una y otra vez con la misma palabra.
! どちらとも {言|い}えませんが、{思|おも}い{出|だ}そうと する たびに {記憶|きおく}が {強|つよ}く なるのは {確|たし}かです。 // No sabría decir, pero lo seguro es que cada vez que intento recordar, la memoria se refuerza.
~ => {忘|わす}れる ことを {許|ゆる}す、か。{学生|がくせい}に {聞|き}かせたい {言葉|ことば}です。 // Permitirse olvidar… Ojalá lo oyeran mis alumnos.
> {学|まな}ぶほど {分|わ}からない ことが {増|ふ}える、と {嘆|なげ}く {学生|がくせい}が います。{何|なん}と {声|こえ}を かけますか。 // Tengo una alumna que se lamenta de que, cuanto más estudia, menos sabe. ¿Qué le diría?
? Anímala con una idea o una imagen.
= el ánimo :: {証|あかし}|{証拠|しょうこ}|{進|すす}|{成長|せいちょう}|{当然|とうぜん}|{自然|しぜん}|{素晴|すば}らし|{大丈夫|だいじょうぶ}|{喜|よろこ}|{恐|おそ}れ|{焦|あせ}|{誇|ほこ}|{広|ひろ}が|{見|み}え
= la imagen o la razón :: {山|やま}|{海|うみ}|{島|しま}|{道|みち}|{景色|けしき}|{地図|ちず}|{円|えん}|ほど|@porque|ように|こそ|ば|{地平線|ちへいせん}|{視野|しや}
! それは {視野|しや}が {広|ひろ}がった {証拠|しょうこ}ですよ。{山|やま}も、{登|のぼ}るほど {遠|とお}くが {見|み}えて きますから。 // Es prueba de que su horizonte se ha ampliado. También en la montaña, cuanto más se sube, más lejos se ve.
! {分|わ}からないと {気|き}づけた こと {自体|じたい}が {成長|せいちょう}です。{焦|あせ}る {必要|ひつよう}は ありません。 // Darse cuenta de que no se sabe ya es crecer. No hay que tener prisa.
~ => {無知|むち}を {知|し}る、ですか。{二千年|にせんねん} {以上|いじょう} {前|まえ}の {議論|ぎろん}を、{今|いま} この {道|みち}で {続|つづ}けて いる わけですね。 // Saber que no se sabe… Seguimos en este paseo un debate de hace más de dos mil años.
> {楽|たの}しい {時間|じかん}でした。では、{今度|こんど}は あなたが {私|わたし}に {一|ひと}つ {問|と}いを {投|な}げて ください。 // Ha sido un placer. Ahora, lánceme usted una pregunta.
? Hazle una pregunta abierta que dé que pensar.
= la pregunta :: か$|でしょうか|ですか|ますか|のか
= el tema :: {幸|しあわ}せ|{幸福|こうふく}|{自由|じゆう}|{時間|じかん}|{言葉|ことば}|{人|ひと}|{心|こころ}|{死|し}|{生|い}き|{美|うつく}し|{愛|あい}|{真実|しんじつ}|{沈黙|ちんもく}|{学|まな}|{哲学|てつがく}|{自分|じぶん}|{先生|せんせい}|{答|こた}え|{桜|さくら}|{正|ただ}し
! {言葉|ことば}に できない ことは、{存在|そんざい}しないのと {同|おな}じでしょうか。 // Lo que no se puede poner en palabras, ¿es como si no existiera?
! {先生|せんせい}に とって、{幸|しあわ}せとは {何|なに}かを {得|え}る ことですか、それとも {手放|てばな}す ことですか。 // Para usted, ¿la felicidad es obtener algo o soltarlo?
~ => …{参|まい}りました。{答|こた}えは、{次|つぎ}に お{会|あ}いする {日|ひ}まで {預|あず}からせて ください。 // …Me rindo. Déjeme guardar la respuesta hasta el día en que volvamos a vernos.
< {問|と}いを {持|も}って {歩|ある}けば、{道|みち}は {短|みじか}いものです。 // Con una pregunta encima, el camino se hace corto.
#C 5 // {和解|わかい}の {仲立|なかだ}ち // Mediar entre dos partes // Diplomático // En la zona de embajadas de Shiba, un diplomático ensaya contigo una mediación difícil. // @diplo
> {両国|りょうこく}の {漁業|ぎょぎょう}{交渉|こうしょう}が {行|い}き{詰|づ}まって おりましてね。{練習|れんしゅう}の つもりで、{仲介役|ちゅうかいやく}を お{願|ねが}いできませんか。 // Las negociaciones pesqueras entre los dos países están en punto muerto. ¿Haría de mediador/a, a modo de ensayo?
? Acepta con modestia y fija una primera regla.
= aceptar con modestia :: {私|わたし}で|{僭越|せんえつ}|{微力|びりょく}|{及|およ}ばず|{務|つと}め|{承知|しょうち}|{喜|よろこ}んで|{引|ひ}き{受|う}け|{力|ちから}|{構|かま}わな|{分|わ}かりました
= la primera regla :: まず|{前提|ぜんてい}|{双方|そうほう}|お{互|たが}い|{途中|とちゅう}|{最後|さいご}まで|{遮|さえぎ}|{聞|き}|{中立|ちゅうりつ}|{確認|かくにん}|{公平|こうへい}|{順番|じゅんばん}|{冷静|れいせい}
! {微力|びりょく}ながら、お{引|ひ}き{受|う}けいたします。まず、{双方|そうほう}の お{話|はなし}を {遮|さえぎ}らずに {伺|うかが}う ことを {前提|ぜんてい}と させて ください。 // Con mis modestas fuerzas, acepto. Permítame poner como premisa que se escuche a ambas partes sin interrumpir.
! {私|わたし}で よろしければ。{中立|ちゅうりつ}な {立場|たちば}で、{順番|じゅんばん}に お{話|はなし}を {伺|うかが}います。 // Si le sirvo… Les escucharé por turnos desde una posición neutral.
~ => {結構|けっこう}です。では、{私|わたし}が A{国|こく}の {代表|だいひょう}を {演|えん}じましょう。{手強|てごわ}いですよ。 // Perfecto. Yo haré de representante del país A. Soy duro de pelar.
> 「{我|わ}が{国|くに}の {漁師|りょうし}は {百年|ひゃくねん} {前|まえ}から この {海域|かいいき}で {操業|そうぎょう}して きた。{一歩|いっぽ}も {譲|ゆず}れない。」 // «Nuestros pescadores faenan en estas aguas desde hace cien años. No cederemos ni un paso.»
? Reconoce su posición y busca el interés que hay detrás.
= reconocer su posición :: {理解|りかい}|お{気持|きも}ち|{重|おも}み|{承知|しょうち}|{尊重|そんちょう}|ごもっとも|{受|う}け{止|と}め|{歴史|れきし}|{分|わ}かり|{立場|たちば}|なるほど
= indagar en el interés :: か$|でしょうか|{具体的|ぐたいてき}|{最|もっと}も|{一番|いちばん}|{何|なに}を|{懸念|けねん}|{守|まも}りたい|お{聞|き}かせ|{伺|うかが}|{理由|りゆう}|{背景|はいけい}
! {百年|ひゃくねん}の {歴史|れきし}の {重|おも}みは {十分|じゅうぶん} {理解|りかい}して おります。その{上|うえ}で、{最|もっと}も {守|まも}りたい ものは {何|なん}でしょうか。 // Comprendo bien el peso de cien años de historia. Dicho eso, ¿qué es lo que más desean proteger?
! お{立場|たちば}は {承知|しょうち}いたしました。{差|さ}し{支|つか}えなければ、{懸念|けねん}されて いる {点|てん}を {具体的|ぐたいてき}に お{聞|き}かせください。 // Entiendo su posición. Si no tiene inconveniente, dígame en concreto qué le preocupa.
~ => 「…{海|うみ}ではない。{村|むら}の {若者|わかもの}の {働|はたら}き{口|ぐち}だ。」…お{見事|みごと}。{本音|ほんね}を {引|ひ}き{出|だ}しましたね。 // «…No es el mar. Es el trabajo de los jóvenes del pueblo.» …Magnífico: me ha sacado lo que pienso de verdad.
> {次|つぎ}に、B{国|こく}は「{資源|しげん}が {枯渇|こかつ}する」と {全面|ぜんめん}{禁漁|きんりょう}を {求|もと}めて います。どう {折|お}り{合|あ}いを つけますか。 // Por su parte, el país B exige una veda total porque los recursos se agotan. ¿Cómo los acercaría?
? Propón un acuerdo intermedio y qué gana cada parte.
= la propuesta :: {期間|きかん}|{段階的|だんかいてき}|{共同|きょうどう}|{調査|ちょうさ}|{制限|せいげん}|{漁獲量|ぎょかくりょう}|{上限|じょうげん}|{季節|きせつ}|{区域|くいき}|{交代|こうたい}|{試験的|しけんてき}|{基金|ききん}|{分|わ}け|{妥協|だきょう}|{案|あん}
= lo que gana cada parte :: {双方|そうほう}|{両国|りょうこく}|ば|ことで|{一方|いっぽう}|{雇用|こよう}|{仕事|しごと}|{資源|しげん}|{保護|ほご}|{利益|りえき}|{守|まも}|つつ|{回復|かいふく}|{両立|りょうりつ}|{納得|なっとく}
! {全面|ぜんめん}{禁漁|きんりょう}ではなく、{漁獲量|ぎょかくりょう}に {上限|じょうげん}を {設|もう}ければ、{雇用|こよう}を {守|まも}りつつ {資源|しげん}も {回復|かいふく}できるはずです。 // Si en lugar de una veda total se fija un tope de capturas, se protege el empleo y a la vez se recuperan los recursos.
! {三年間|さんねんかん}の {共同|きょうどう}{調査|ちょうさ}を {提案|ていあん}します。その{間|あいだ}、{漁師|りょうし}を {調査員|ちょうさいん}として {雇|やと}えば、{双方|そうほう}に {利益|りえき}が あります。 // Propongo un estudio conjunto de tres años. Si entretanto se contrata a los pescadores como investigadores, ganan ambos.
~ {調査|ちょうさ}|{共同|きょうどう}|{基金|ききん} => {漁師|りょうし}を {敵|てき}ではなく {専門家|せんもんか}として {迎|むか}える。{誰|だれ}の {面子|めんつ}も {潰|つぶ}れませんね。 // Recibir a los pescadores como expertos y no como enemigos. Nadie pierde la cara.
~ => {現実的|げんじつてき}な {落|お}とし{所|どころ}です。{問題|もんだい}は、{誰|だれ}が それを {監視|かんし}するか ですが。 // Es un punto de encuentro realista. El problema es quién lo vigila.
+
> {報道陣|ほうどうじん}が {詰|つ}めかけて います。「{交渉|こうしょう}は {決裂|けつれつ}か」と。{何|なん}と お{答|こた}えに なりますか。 // La prensa se agolpa: «¿Se han roto las negociaciones?» ¿Qué responde?
? Contesta sin mentir ni revelar más de la cuenta.
= no confirmar la ruptura :: {決裂|けつれつ}|{継続|けいぞく}|{続|つづ}|{協議|きょうぎ}|{交渉|こうしょう}|{前向|まえむ}き|{話|はな}し{合|あ}|{対話|たいわ}|{進展|しんてん}|{建設的|けんせつてき}
= la reserva :: {控|ひか}え|{現時点|げんじてん}|{詳細|しょうさい}|{差|さ}し{控|ひか}|{段階|だんかい}|{申|もう}し{上|あ}げ|{改|あらた}めて|{以上|いじょう}|{引|ひ}き{続|つづ}き|お{答|こた}え|コメント
! {協議|きょうぎ}は {継続中|けいぞくちゅう}です。{詳細|しょうさい}に ついては、{現時点|げんじてん}では お{答|こた}えを {差|さ}し{控|ひか}えます。 // Las conversaciones continúan. Por el momento, me abstengo de dar detalles.
! {決裂|けつれつ}と いう {事実|じじつ}は ございません。{引|ひ}き{続|つづ}き {対話|たいわ}を {重|かさ}ね、{改|あらた}めて ご{報告|ほうこく}いたします。 // No hay tal ruptura. Seguiremos dialogando y les informaremos más adelante.
~ => {満点|まんてん}です。{嘘|うそ}は {一|ひと}つも なく、{見出|みだ}しにも ならない。 // Matrícula de honor: ni una mentira, ni un titular.
> {最後|さいご}に、{合意|ごうい}の {席|せき}で {両国|りょうこく}に {贈|おく}る {言葉|ことば}を お{願|ねが}いします。 // Por último, unas palabras para ambos países en la firma del acuerdo.
? Cierra con una frase formal y conciliadora.
= el mensaje conciliador :: {合意|ごうい}|{友好|ゆうこう}|{信頼|しんらい}|{未来|みらい}|{協力|きょうりょく}|{敬意|けいい}|{感謝|かんしゃ}|{第一歩|だいいっぽ}|{始|はじ}まり|{海|うみ}|{架|か}け{橋|はし}|{次|つぎ}の{世代|せだい}
= el registro formal :: {申|もう}し{上|あ}げ|ます|{願|ねが}|ございます|ことを|おります|いたします|ません
! {本日|ほんじつ}の {合意|ごうい}が、{両国|りょうこく}の {信頼|しんらい}の {第一歩|だいいっぽ}と なる ことを {願|ねが}って やみません。 // Deseo de todo corazón que el acuerdo de hoy sea el primer paso de la confianza entre ambos países.
! {互|たが}いに {歩|あゆ}み{寄|よ}られた {皆様|みなさま}の ご{英断|えいだん}に、{深|ふか}く {敬意|けいい}を {表|ひょう}します。{海|うみ}が {両国|りょうこく}を {結|むす}びますように。 // Expreso mi profundo respeto por la valiente decisión de quienes se han acercado. Que el mar una a los dos países.
~ => お{見事|みごと}です。{本番|ほんばん}も あなたに お{願|ねが}いしたい {気分|きぶん}ですよ。 // Magnífico. Me entran ganas de pedirle que venga usted a la de verdad.
< {次|つぎ}は {本物|ほんもの}の {会議室|かいぎしつ}で お{会|あ}いしましょう。 // La próxima, en la sala de reuniones de verdad.
#C 5 // {森|もり}と {観光|かんこう}の {間|あいだ}で // Limitar el acceso a un bosque // Antiguo leñador // En Yakushima, un antiguo leñador que taló cedros y ahora los guarda te pregunta por el cupo de visitantes. // @ancianoyk
> {昔|むかし}は この {手|て}で {杉|すぎ}を {伐|き}っとった。{今|いま}は {守|まも}る {側|がわ}じゃ。{勝手|かって}な {話|はなし}だと {思|おも}わんか。 // Antes talaba cedros con estas manos. Ahora estoy del lado de quienes los guardan. ¿No te parece descarado?
? Responde con tacto: ni halago vacío ni reproche.
= tu respuesta :: {痛|いた}み|{分|わ}か|{思|おも}|{勝手|かって}|{時代|じだい}|{知|し}っている|{重|おも}み|{説得力|せっとくりょく}|{責|せ}め|{経験|けいけん}|{矛盾|むじゅん}|{立派|りっぱ}|{生活|せいかつ}
= el razonamiento :: からこそ|@porque|{以上|いじょう}|ば|のでは|ではないでしょうか|{当時|とうじ}|{限|かぎ}|ものの|が|{上|うえ}で
! {伐|き}った {方|かた}だからこそ、{森|もり}の {痛|いた}みが {分|わ}かるのではないでしょうか。 // ¿No será que, precisamente por haberlos talado, conoce el dolor del bosque?
! {勝手|かって}だとは {思|おも}いません。{当時|とうじ}は {生活|せいかつ}が かかって いた わけですから、{誰|だれ}も {責|せ}められません。 // No me parece descarado. Entonces les iba la vida en ello; nadie puede culparlos.
~ {痛|いた}み|からこそ|{説得力|せっとくりょく}|{知|し}って => …{伐|き}り{株|かぶ}に {手|て}を {当|あ}てるとな、まだ {匂|にお}いが するんじゃ。{忘|わす}れられる ものか。 // …Si pones la mano en un tocón, aún huele. ¿Cómo voy a olvidarlo?
~ => {時代|じだい}の せいに するのは {楽|らく}じゃがな。まあ、そう {言|い}って くれる {気持|きも}ちは {有難|ありがた}い。 // Echar la culpa a los tiempos es fácil. Pero, en fin, te agradezco la intención.
> {登山者|とざんしゃ}が {増|ふ}えて {根|ね}が {踏|ふ}まれとる。{入山|にゅうざん}を {一日|いちにち} {百人|ひゃくにん}に {絞|しぼ}ろうと いう {話|はなし}が {出|で}とるが、{宿|やど}の {者|もの}は {猛反対|もうはんたい}じゃ。 // Con tantos excursionistas se pisan las raíces. Se habla de limitar el acceso a cien personas al día, pero los de los alojamientos se oponen con fuerza.
? Sopesa las dos partes y apunta una salida.
= sopesar :: {双方|そうほう}|{一方|いっぽう}|{宿|やど}|{生活|せいかつ}|{自然|しぜん}|{森|もり}|{経済|けいざい}|{観光|かんこう}|{両立|りょうりつ}|{難|むずか}し|{気持|きも}ち|{反対|はんたい}
= la salida :: {予約制|よやくせい}|{入山料|にゅうざんりょう}|{料金|りょうきん}|{季節|きせつ}|{分散|ぶんさん}|{木道|もくどう}|{段階的|だんかいてき}|ガイド|{制限|せいげん}|{案|あん}|{使|つか}|{充|あ}て|{平日|へいじつ}|{滞在|たいざい}|ば|べき
! {宿|やど}の {方々|かたがた}の {生活|せいかつ}も かかって いますから、{入山料|にゅうざんりょう}を {取|と}って {道|みち}の {整備|せいび}に {充|あ}てては いかがでしょうか。 // También está en juego el sustento de los alojamientos. ¿Y si se cobra una entrada y se destina a arreglar los caminos?
! {森|もり}が {失|うしな}われれば {観光|かんこう}も {成|な}り{立|た}ちません。{予約制|よやくせい}に して、{平日|へいじつ}に {分散|ぶんさん}させるべきだと {思|おも}います。 // Si se pierde el bosque, tampoco hay turismo. Creo que debería haber reserva previa y repartir las visitas entre semana.
~ {入山料|にゅうざんりょう}|{料金|りょうきん}|{充|あ}て => {金|かね}を {取|と}るなら、{使|つか}い{道|みち}を {一円|いちえん}まで {見|み}せにゃならん。そこまで やれば、{皆|みな}も {黙|だま}るじゃろう。 // Si se cobra, hay que enseñar hasta el último yen. Haciendo eso, todos callarían.
~ => {長|なが}く {泊|と}まって もらえば、{人数|にんずう}が {減|へ}っても {宿|やど}は {困|こま}らん。{理屈|りくつ}は {通|とお}っとる。 // Si se quedan más noches, aunque vengan menos, los alojamientos no sufren. Tiene lógica.
+
> {若|わか}い {者|もん}は「{写真|しゃしん}を {撮|と}ったら {終|お}わり」で、{苔|こけ}の {一|ひと}つも {見|み}よらん。どうすれば {森|もり}の {声|こえ}が {届|とど}くかのう。 // Los jóvenes hacen la foto y listo; ni miran el musgo. ¿Cómo hacer que les llegue la voz del bosque?
? Propón cómo despertar esa atención, sin caer en el tópico.
= la propuesta :: {歩|ある}|{立|た}ち{止|ど}|{聞|き}|{触|ふ}れ|{静|しず}|{語|かた}|ガイド|{体験|たいけん}|{匂|にお}|{音|おと}|{夜|よる}|{雨|あめ}|{一緒|いっしょ}|{話|はなし}|{目|め}を
= cómo o por qué :: ば|たら|ては|ことで|@porque|{思|おも}|のでは|より|はず|だけでも
! {五分|ごふん}だけでも {黙|だま}って {立|た}ち{止|ど}まって もらえば、{自|おの}ずと {聞|き}こえて くるのでは ないでしょうか。 // Si se les pide que se paren cinco minutos en silencio, quizá lo oigan por sí solos.
! {規則|きそく}を {並|なら}べるより、{伐|き}り{株|かぶ}の {前|まえ}で ご{自身|じしん}の {話|はなし}を {語|かた}られた ほうが {心|こころ}に {残|のこ}ると {思|おも}います。 // Más que enumerar normas, si usted cuenta su historia ante un tocón, creo que se les quedará dentro.
~ {話|はなし}|{語|かた} => わしの {話|はなし}か。{懺悔|ざんげ}みたいに なるが、それも {供養|くよう}かもしれん。 // Mi historia… Sonará a confesión, pero quizá también sea una ofrenda.
~ => {黙|だま}る ことを {教|おし}える、か。{一番|いちばん} {難|むずか}しいのう。 // Enseñar a callar… Lo más difícil de todo.
> {縄文杉|じょうもんすぎ}は {何千年|なんぜんねん}も {立|た}っとる。{人間|にんげん}の {百年|ひゃくねん}なんぞ、{瞬|まばた}きじゃ。そう {思|おも}うと、{虚|むな}しく ならんか。 // El cedro Jōmon lleva miles de años en pie. Cien años humanos son un parpadeo. ¿No te entra un vacío al pensarlo?
? Da tu visión: vacío, consuelo u otra cosa.
= tu visión :: {虚|むな}し|{救|すく}|{安心|あんしん}|{楽|らく}|{小|ちい}さ|{気持|きも}ち|{慰|なぐさ}|{尊|とうと}|{短|みじか}|{怖|こわ}|{感|かん}じ|{大切|たいせつ}|{悩|なや}み|{一瞬|いっしゅん}
= la razón :: からこそ|@porque|ば|{限|かぎ}り|むしろ|かえって|ように|{思|おも}|{一部|いちぶ}|{同時|どうじ}に|が
! むしろ {救|すく}われる {気|き}が します。{自分|じぶん}の {悩|なや}みが {小|ちい}さく {思|おも}えますから。 // Más bien me consuela: mis preocupaciones se hacen pequeñas.
! {短|みじか}いからこそ、{一日|いちにち} {一日|いちにち}が {尊|とうと}く {感|かん}じられるのだと {思|おも}います。 // Creo que precisamente por ser breve sentimos valioso cada día.
~ => ほう。{瞬|まばた}きの {間|ま}に、ええ ことを {言|い}う {人|ひと}に {会|お}うた。 // Vaya. En un parpadeo he dado con alguien que dice cosas buenas.
> {杉|すぎ}の {苗|なえ}を {一本|いっぽん}、{植|う}えて いかんか。{大|おお}きく なる {頃|ころ}には、わしも お{前|まえ}さんも おらんがな。 // ¿Quieres plantar un cedro joven? Cuando sea grande, ni tú ni yo estaremos aquí.
? Acepta dándole sentido al gesto.
= aceptar :: {植|う}え|ぜひ|{喜|よろこ}んで|{光栄|こうえい}|もちろん|{私|わたし}で|させて
= el sentido :: {未来|みらい}|{次|つぎ}|{誰|だれ}か|{千年|せんねん}|{見|み}られな|{後|あと}|{残|のこ}|{託|たく}|{子供|こども}|{世代|せだい}|{木陰|こかげ}|{約束|やくそく}|{会|あ}え
! {喜|よろこ}んで {植|う}えさせて いただきます。{見届|みとど}けられなくても、{誰|だれ}かが {木陰|こかげ}で {休|やす}んで くれれば {十分|じゅうぶん}です。 // Lo planto encantado/a. Aunque no lo vea crecer, me basta con que alguien descanse a su sombra.
! ぜひ。{千年後|せんねんご}の {誰|だれ}かへの {手紙|てがみ}だと {思|おも}って {植|う}えます。 // Claro que sí. Lo plantaré como una carta a alguien de dentro de mil años.
~ => よし。{深|ふか}く {掘|ほ}らんで ええ。{根|ね}は、{自分|じぶん}で {行|い}き{先|さき}を {知|し}っとる。 // Bien. No hace falta cavar hondo: las raíces ya saben adónde van.
< {雨|あめ}が {来|く}るぞ。{森|もり}が {喜|よろこ}ぶ。お{前|まえ}さんも、{濡|ぬ}れて {帰|かえ}れ。 // Viene lluvia. El bosque se alegra. Tú también, vuélvete mojado/a.
#C 5 // {研究|けんきゅう}{発表|はっぴょう}の {質疑|しつぎ}{応答|おうとう} // Turno de preguntas // Arqueólogo // En Nara acabas de exponer tu trabajo sobre la Ruta de la Seda. Un arqueólogo exigente levanta la mano. // @arqueo
> {大変|たいへん} {興味深|きょうみぶか}い ご{発表|はっぴょう}でした。ただ、{結論|けつろん}が やや {性急|せいきゅう}に {過|す}ぎる {印象|いんしょう}を {受|う}けました。{根拠|こんきょ}は {十分|じゅうぶん}でしょうか。 // Una exposición muy interesante. Solo que la conclusión me ha parecido algo precipitada. ¿Es suficiente la base?
? Agradece la crítica y reconoce los límites sin hundir tu tesis.
= agradecer la crítica :: @gracias|ご{指摘|してき}|ご{質問|しつもん}|{貴重|きちょう}|おっしゃる{通|とお}り|ごもっとも|{恐|おそ}れ{入|い}
= el límite o la defensa :: {限|かぎ}|{資料|しりょう}|{根拠|こんきょ}|{今後|こんご}|{課題|かだい}|{現段階|げんだんかい}|{可能性|かのうせい}|{断定|だんてい}|{仮説|かせつ}|{検証|けんしょう}|ものの|とはいえ|{不十分|ふじゅうぶん}|{補|おぎな}
! {貴重|きちょう}な ご{指摘|してき}、ありがとうございます。{現段階|げんだんかい}では あくまで {仮説|かせつ}であり、{断定|だんてい}する {意図|いと}は ございません。 // Gracias por tan valiosa observación. A estas alturas es solo una hipótesis; no pretendo afirmarlo como definitivo.
! おっしゃる{通|とお}り、{資料|しりょう}は {限|かぎ}られて います。とはいえ、{三|みっ}つの {遺跡|いせき}で {同|おな}じ {傾向|けいこう}が {見|み}られる {点|てん}は {注目|ちゅうもく}に {値|あたい}すると {考|かんが}えます。 // Como dice, el material es limitado. Aun así, creo que es digno de atención que en tres yacimientos se vea la misma tendencia.
~ {仮説|かせつ}|{断定|だんてい}|{可能性|かのうせい} => {仮説|かせつ}と {明示|めいじ}されるのであれば、{異論|いろん}は ありません。 // Si se presenta expresamente como hipótesis, no tengo objeción.
~ => なるほど。{傾向|けいこう}として {読|よ}むなら、{確|たし}かに {無視|むし}できませんね。 // Ya veo. Leído como tendencia, desde luego no se puede ignorar.
> この {硝子|がらす}の {器|うつわ}が {西方|せいほう}から {運|はこ}ばれた とする {根拠|こんきょ}を、{一般|いっぱん}の {方|かた}にも {分|わ}かるように {説明|せつめい}して いただけますか。 // ¿Podría explicar, para que lo entienda el público general, en qué se basa para decir que este vaso de vidrio vino de Occidente?
? Explica una prueba en palabras sencillas.
= la prueba :: {成分|せいぶん}|{材料|ざいりょう}|{形|かたち}|{模様|もよう}|{似|に}|{技法|ぎほう}|{色|いろ}|{同|おな}じ|{分析|ぶんせき}|{遺跡|いせき}|ペルシャ|{作|つく}り{方|かた}|{見|み}つか|{出土|しゅつど}
= la explicación :: つまり|@porque|ということ|と{考|かんが}え|{例|たと}え|{言|い}わば|いわば|{要|よう}するに|ためです|ことから|{指紋|しもん}|ように|と{言|い}え
! {硝子|がらす}の {成分|せいぶん}を {分析|ぶんせき}した ところ、{西|にし}アジアの ものと {一致|いっち}しました。{言|い}わば {硝子|がらす}の {指紋|しもん}です。 // Al analizar la composición del vidrio, coincidió con la de Asia occidental. Es, por así decirlo, la huella dactilar del vidrio.
! {同|おな}じ {形|かたち}と {模様|もよう}の {器|うつわ}が、ペルシャの {遺跡|いせき}からも {見|み}つかって いる ためです。 // Porque en yacimientos de Persia se han hallado vasos de la misma forma y dibujo.
~ {指紋|しもん}|{言|い}わば|いわば|{例|たと}え => 「{硝子|がらす}の {指紋|しもん}」。その {表現|ひょうげん}、{次|つぎ}の {講演|こうえん}で {拝借|はいしゃく}しても よろしいですか。 // «La huella dactilar del vidrio.» ¿Me presta esa expresión para mi próxima conferencia?
~ => {簡潔|かんけつ}で {分|わ}かりやすい ご{説明|せつめい}です。 // Una explicación breve y clara.
+
> {率直|そっちょく}に {申|もう}し{上|あ}げて、{先行|せんこう}{研究|けんきゅう}との {違|ちが}いが {見|み}えにくいのですが、{新|あたら}しい {点|てん}は どこに あるのでしょうか。 // Con franqueza: no se aprecia bien la diferencia con los estudios previos. ¿Dónde está la novedad?
? Señala qué aporta tu trabajo frente a lo anterior.
= lo anterior :: {先行|せんこう}|{従来|じゅうらい}|これまで|{今|いま}まで|{既存|きぞん}|{他|ほか}の|{研究|けんきゅう}
= tu aportación :: {対|たい}し|{初|はじ}めて|{新|あら}たに|{新|あたら}し|{着目|ちゃくもく}|{注目|ちゅうもく}|{比較|ひかく}|{明|あき}らか|{点|てん}に|{視点|してん}|{加|くわ}え|{焦点|しょうてん}
! {従来|じゅうらい}の {研究|けんきゅう}が {形|かたち}に {注目|ちゅうもく}して いたのに {対|たい}し、{本研究|ほんけんきゅう}は {使|つか}われ{方|かた}に {焦点|しょうてん}を {当|あ}てて います。 // Mientras que los estudios anteriores se fijaban en la forma, este pone el foco en cómo se usaba.
! これまで {別々|べつべつ}に {扱|あつか}われて きた {資料|しりょう}を、{初|はじ}めて {同|おな}じ {基準|きじゅん}で {比較|ひかく}した {点|てん}に {意義|いぎ}が あると {考|かんが}えます。 // Creo que su valor está en haber comparado por primera vez, con un mismo criterio, materiales tratados hasta ahora por separado.
~ => それを {冒頭|ぼうとう}で おっしゃれば、{聴衆|ちょうしゅう}の {目|め}の {色|いろ}が {変|か}わりますよ。 // Si lo dijera al principio, al público le cambiaría la mirada.
> {仮|かり}に、{反対|はんたい}の {証拠|しょうこ}が {出|で}て きたら、どう なさいますか。 // Supongamos que aparece una prueba en contra. ¿Qué haría?
? Responde con honestidad intelectual.
= la actitud :: {見直|みなお}|{修正|しゅうせい}|{撤回|てっかい}|{認|みと}め|{受|う}け{入|い}れ|{再検討|さいけんとう}|{検証|けんしょう}|{喜|よろこ}|{歓迎|かんげい}|{考|かんが}え{直|なお}|{改|あらた}め
= el razonamiento :: @porque|こそ|ば|{以上|いじょう}|ものです|べき|ためらわ|{覚悟|かくご}|{上|うえ}で|{学問|がくもん}|{真実|しんじつ}|{所存|しょぞん}|ではなく|つもり
! {潔|いさぎよ}く {説|せつ}を {見直|みなお}します。{間違|まちが}いを {認|みと}めて こそ、{学問|がくもん}は {前|まえ}に {進|すす}む ものですから。 // Revisaría mi teoría sin reparos: la ciencia avanza precisamente reconociendo los errores.
! その{証拠|しょうこ}を {慎重|しんちょう}に {検証|けんしょう}した {上|うえ}で、{必要|ひつよう}と あれば {撤回|てっかい}も {辞|じ}さない {覚悟|かくご}です。 // Verificaría con cuidado esa prueba y, si fuera necesario, estoy dispuesto/a incluso a retirarla.
~ => {結構|けっこう}。{私|わたし}が {二十年前|にじゅうねんまえ}に {立|た}てた {説|せつ}も、{昨年|さくねん} {教|おし}え{子|ご}に {覆|くつがえ}されましてね。{愉快|ゆかい}でした。 // Muy bien. El año pasado una antigua alumna echó abajo una teoría mía de hace veinte años. Fue un placer.
> {最後|さいご}の {質問|しつもん}です。{千年以上|せんねんいじょう} {前|まえ}の {器|うつわ}が、{今|いま}を {生|い}きる {私|わたし}たちに {何|なに}を {語|かた}ると お{考|かんが}えですか。 // Última pregunta: ¿qué cree que nos dice hoy un vaso de hace más de mil años?
? Cierra con una reflexión para todo el público.
= la reflexión :: {人|ひと}|{交流|こうりゅう}|{世界|せかい}|{道|みち}|{繋|つな}が|つなが|{旅|たび}|{文化|ぶんか}|{国境|こっきょう}|{手|て}から{手|て}|{時代|じだい}|{美|うつく}し|{昔|むかし}|{異|こと}な
= el cierre formal :: ではないでしょうか|と{思|おも}|と{考|かんが}え|でしょう|のです|{以上|いじょう}|と{言|い}え|と{存|ぞん}じ|ます
! {国境|こっきょう}が できる {遥|はる}か {前|まえ}から、{人|ひと}は {美|うつく}しい ものを {手|て}から {手|て}へ {渡|わた}して きた、と {語|かた}って いるのではないでしょうか。 // ¿No nos dice que, mucho antes de que hubiera fronteras, la gente ya se pasaba de mano en mano las cosas bellas?
! {異|こと}なる {文化|ぶんか}は {衝突|しょうとつ}するばかりでなく、{混|ま}ざり{合|あ}って {豊|ゆた}かに なる ものだと {教|おし}えて くれると {思|おも}います。 // Creo que nos enseña que las culturas distintas no solo chocan: también se mezclan y se enriquecen.
~ => {以上|いじょう}で {質疑|しつぎ}を {終|お}わります。{皆様|みなさま}、{発表者|はっぴょうしゃ}に {盛大|せいだい}な {拍手|はくしゅ}を。 // Con esto termina el turno de preguntas. Un gran aplauso para quien nos ha hablado.
< {後|のち}ほど、{控|ひか}え{室|しつ}で お{茶|ちゃ}でも いかがですか。{続|つづ}きが {聞|き}きたい。 // ¿Un té luego en la salita? Quiero oír más.
#C 5 // {俳句|はいく}の {添削|てんさく} // Corregir un haiku // Aficionado al haiku // En Matsuyama, patria de Masaoka Shiki, un aficionado te pide que critiques su haiku… y que hagas uno. // @haikuista
> {一句|いっく} {詠|よ}んで みたのですが、ご{批評|ひひょう}を いただけませんか。「{湯|ゆ}けむりに {消|き}えし {足音|あしおと} {冬|ふゆ}の{月|つき}」。 // He compuesto un haiku. ¿Me daría su crítica? «Pasos borrados / en el vapor del baño. / Luna de invierno.»
? Haz una crítica: un acierto y una duda o sugerencia.
= el acierto :: {美|うつく}し|{余韻|よいん}|{情景|じょうけい}|{目|め}に{浮|う}か|{静|しず}|{素敵|すてき}|{見事|みごと}|{印象|いんしょう}|{伝|つた}わ|{好|す}き|{素晴|すば}らし|{趣|おもむき}|{音|おと}
= la duda o la sugerencia :: が|ただ|もう{少|すこ}し|いっそ|{強|し}いて|かもしれ|でしょうか|たら|ば|{一方|いっぽう}|{説明|せつめい}|{惜|お}し
! {足音|あしおと}が {消|き}えた {後|あと}の {余韻|よいん}が {見事|みごと}です。{強|し}いて {言|い}えば、「{消|き}えし」が やや {説明的|せつめいてき}かもしれません。 // Es espléndida la resonancia tras borrarse los pasos. Por poner un pero, «borrados» quizá explica un poco.
! {情景|じょうけい}が {目|め}に {浮|う}かびます。ただ、{誰|だれ}の {足音|あしおと}なのか、もう {少|すこ}し {匂|にお}わせても いいのではないでしょうか。 // Se ve la escena. Eso sí, ¿no podría insinuar un poco más de quién son los pasos?
~ {誰|だれ} => {実|じつ}は、{亡|な}き {父|ちち}の {下駄|げた}の {音|おと}なんです。…そうか、{詠|よ}まなければ {伝|つた}わりませんね。 // En realidad es el sonido de los geta de mi difunto padre. …Claro, si no lo escribo, no se transmite.
~ => なるほど、{説明|せつめい}しすぎて いましたか。{耳|みみ}が {痛|いた}いが、ありがたい。 // Ya veo, explicaba de más. Duele, pero se agradece.
> {正岡子規|まさおかしき}は「{写生|しゃせい}」、つまり {見|み}た ままを {詠|よ}めと {説|と}きました。{想像|そうぞう}で {詠|よ}むのは {邪道|じゃどう}でしょうか。 // Masaoka Shiki defendía el «apunte del natural»: escribir lo que se ve. ¿Es una herejía componer de imaginación?
? Da tu postura sobre observar e imaginar.
= tu postura :: {写生|しゃせい}|{想像|そうぞう}|{観察|かんさつ}|{見|み}た|{邪道|じゃどう}|{両方|りょうほう}|{区別|くべつ}|{基本|きほん}|{自由|じゆう}|{嘘|うそ}|{大切|たいせつ}|{心|こころ}
= el argumento :: からこそ|@porque|ば|{上|うえ}で|ものの|{一方|いっぽう}|としても|{限|かぎ}|わけでは|より|あって|{思|おも}|が
! {邪道|じゃどう}とは {思|おも}いません。{丁寧|ていねい}な {観察|かんさつ}が あってこそ、{想像|そうぞう}も {生|い}きて くるのでは ないでしょうか。 // No me parece una herejía. ¿No es la observación cuidadosa la que da vida a la imaginación?
! {見|み}た ままを {写|うつ}した つもりでも、{選|えら}んだ {時点|じてん}で {既|すで}に {心|こころ}が {入|はい}って いると {思|おも}います。 // Aunque uno crea copiar lo que ve, al elegir ya ha puesto el corazón.
~ {選|えら}|{心|こころ} => {選|えら}ぶ ことが {既|すで}に {創作|そうさく}、ですか。{子規|しき}{先生|せんせい}も {頷|うなず}かれる でしょう。 // Elegir ya es crear… El maestro Shiki asentiría.
~ => {土台|どだい}が あってこその {飛躍|ひやく}、と いう わけですな。 // O sea, que para dar el salto hace falta suelo.
+
> {季語|きご}は {窮屈|きゅうくつ}だ、{無|な}くて よいと いう {人|ひと}も います。{外|そと}から {見|み}て、{季語|きご}を どう {思|おも}われますか。 // Hay quien dice que la palabra de estación encorseta y que sobra. ¿Cómo lo ve usted desde fuera?
? Valora la función de la palabra de estación.
= tu valoración :: {季語|きご}|{季節|きせつ}|{窮屈|きゅうくつ}|{必要|ひつよう}|{制約|せいやく}|{便利|べんり}|{豊|ゆた}か|{魅力|みりょく}|{自由|じゆう}|{共有|きょうゆう}|{決|き}まり
= el argumento :: からこそ|@porque|ば|{一方|いっぽう}|だけで|ことで|が|ものの|より|{一言|ひとこと}|{思|おも}|とも
! {一言|ひとこと}で {季節|きせつ}の {空気|くうき}を {共有|きょうゆう}できるのは、{大|おお}きな {魅力|みりょく}だと {思|おも}います。 // Poder compartir con una sola palabra el aire de una estación me parece un gran atractivo.
! {制約|せいやく}が あるからこそ、{言葉|ことば}が {磨|みが}かれるのでは ないでしょうか。 // ¿No se pulen las palabras precisamente porque hay un límite?
~ => {縛|しば}られて こそ {飛|と}べる。{凧|たこ}と {同|おな}じですな。 // Solo atado se vuela. Como las cometas.
> さて、{今度|こんど}は あなたの {番|ばん}です。{字余|じあま}りでも {構|かま}いません。{今|いま}、{目|め}に {映|うつ}る ものを {一句|いっく}。 // Bueno, ahora le toca a usted. No importa si sobran sílabas. Un haiku con lo que tiene ante los ojos.
? Improvisa un haiku (o algo parecido) con alguna imagen de la naturaleza o la ciudad.
= una imagen :: {月|つき}|{花|はな}|{雪|ゆき}|{風|かぜ}|{雨|あめ}|湯|{空|そら}|{海|うみ}|{山|やま}|{桜|さくら}|{秋|あき}|{春|はる}|{夏|なつ}|{冬|ふゆ}|{鳥|とり}|{虫|むし}|{坂|さか}|{駅|えき}|{電車|でんしゃ}|灯|{影|かげ}|{落|お}ち{葉|ば}|{雲|くも}|{夕|ゆう}|{朝|あさ}|{夜|よる}|{猫|ねこ}|{蜜柑|みかん}|みかん|{道|みち}|{霧|きり}
! {旅人|たびびと}の {影|かげ}も {湯|ゆ}に {入|い}る {秋|あき}の{暮|くれ} // También la sombra / del viajero entra al baño. / Tarde de otoño.
! {坂|さか}の {町|まち} {蜜柑|みかん}ひとつの {灯|ひ}を {提|さ}げて // Pueblo de cuestas: / en la mano, encendida, / una mandarina.
~ {蜜柑|みかん}|みかん|{影|かげ}|灯 => …これは {参|まい}った。{字|じ}の {奥|おく}に、ちゃんと {体温|たいおん}が あります。 // …Me rindo. Detrás de las letras hay calor humano.
~ => いいですね。{余計|よけい}な {説明|せつめい}が ない。{私|わたし}が {見習|みなら}うべきでした。 // Qué bien: sin explicaciones de más. Soy yo quien debía aprender.
> {俳句|はいく}{投函箱|とうかんばこ}が {町中|まちじゅう}に ありますから、ぜひ {出|だ}して いって ください。{入選|にゅうせん}したら、どう します？ // Hay buzones de haiku por toda la ciudad; échelo, por favor. Y si lo premian, ¿qué hará?
? Responde con humor o modestia.
= tu respuesta :: {入選|にゅうせん}|まさか|{光栄|こうえい}|{恐|おそ}れ{多|おお}|{恥|は}ずかし|{自慢|じまん}|お{祝|いわ}い|{祝杯|しゅくはい}|{夢|ゆめ}|{先生|せんせい}|おごり|ご{馳走|ちそう}|{万|まん}が{一|いち}|{出|だ}し|{知|し}らせ|{弟子|でし}
! まさか。{万|まん}が{一|いち} {入選|にゅうせん}したら、{道後|どうご}の {湯|ゆ}で {祝杯|しゅくはい}を {挙|あ}げましょう。 // ¡Qué va! Si por un casual lo premian, brindaremos en los baños de Dōgo.
! お{恥|は}ずかしい {限|かぎ}りですが、{先生|せんせい}の {弟子|でし}だと {言|い}いふらします。 // Me moriría de vergüenza, pero iré contando por ahí que soy discípulo/a suyo/a.
~ {弟子|でし}|{先生|せんせい} => おやめなさい、{私|わたし}が {落選|らくせん}したら {立場|たちば}が ない！ // ¡Ni se le ocurra! Si a mí no me premian, ¿en qué lugar quedo?
~ => ははは、{約束|やくそく}ですよ。{坊|ぼ}っちゃん{団子|だんご}も {付|つ}けましょう。 // Ja, ja, trato hecho. Y añadimos unos dango de Botchan.
< では、{秋|あき}の {句会|くかい}で お{会|あ}いしましょう。 // Nos vemos en la reunión de haiku de otoño.
`;
