'use strict';
// ============================================================
//  «Un año en Japón»: situaciones de la vida real que se resuelven hablando
//  Del v13 en adelante es la segunda parte, «Segundo año: la casa vieja» (N3–N1): menú y cuenta aparte, misma mecánica
//  @id nivel mapa a_quién // título // recompensa
//  i  narración (la primera línea es la pista)      > frase de esa persona // ES     Nombre: frase de otra persona // ES
//  ?  qué quieres decir // lo correcto // mal // mal      !  lo que te contestan si te equivocas (una por cada opción mala)
//  o  pregunta sobre lo que acabas de oír // bien // mal…  m  frase que hay que montar // trozo / trozo / trozo
//  f  casilla de un formulario // bien // mal // mal // mal // pista      d  diario, al terminar
// ============================================================
const VIDA_TEXT = `
@v1 1 shibuya cafe // La primera cena // Tarjeta del café con tu nombre
i La camarera del café de Shibuya guarda mesa a los recién llegados. Hoy cenas fuera por primera vez, y pides tú.
i Has decidido quedarte un año en Japón. Tienes una habitación, una maleta y mucha hambre. En el café de Shibuya te miran esperando.
i Hoy llevas <b>1.000 yenes</b> y <b>no comes carne</b>.
> いらっしゃいませ。 {何名様|なんめいさま}ですか。 // Bienvenido/a. ¿Cuántas personas son?
? Vienes solo/a. ¿Qué dices? // {一人|ひとり}です。 // {一|ひと}つです。 // {一日|いちにち}です。
! {一|ひと}つ…？ {何|なに}を {一|ひと}つですか。 // ¿Uno…? ¿Uno de qué?
! {一日|いちにち}…？ {今日|きょう}は {十時|じゅうじ}までですよ。 // ¿Un día…? Hoy cerramos a las diez.
> こちらへ どうぞ。 メニューです。 // Por aquí, por favor. Este es el menú.
? Quieres saber si el curry (カレー) lleva carne. // カレーに {肉|にく}が {入|はい}って いますか。 // カレーは {肉|にく}より {好|す}きですか。 // カレーと {肉|にく}を ください。
! え、{私|わたし}ですか。 そうですね、カレーの ほうが {好|す}きです。 // ¿Yo? Pues sí, me gusta más el curry.
! {肉|にく}は カレーの {中|なか}に ありますよ。 もう {一|ひと}つ {肉|にく}ですか。 // La carne ya va dentro del curry. ¿Quiere más carne?
> はい、{入|はい}って います。 でも、{魚|さかな}の カレーは {肉|にく}が ありません。 {八百円|はっぴゃくえん}です。 // Sí, lleva. Pero el curry de pescado no tiene carne. Son 800 yenes.
o ¿Qué te conviene pedir? // El curry de pescado, que cuesta 800 yenes // El curry de carne, que cuesta 800 yenes // El curry de pescado, que cuesta 1.800 yenes // Nada: todo lleva carne
m Pide el curry de pescado y agua // {魚|さかな}の / カレーと / {水|みず}を / ください
> お{水|みず}は いくらですか、と {聞|き}く {人|ひと}が {多|おお}いですが、お{水|みず}は ただです。 // Mucha gente pregunta cuánto cuesta el agua, pero el agua es gratis.
o ¿Qué te ha dicho del agua? // Que no se paga // Que no queda // Que está muy fría // Que cuesta aparte
? Has terminado y quieres pagar. // すみません、お{会計|かいけい}を お{願|ねが}いします。 // すみません、もう {一|ひと}つ お{願|ねが}いします。 // すみません、{席|せき}を お{願|ねが}いします。
! はい、カレーを もう {一|ひと}つですね！ // ¡Marchando otro curry!
! お{席|せき}は… {今|いま} {座|すわ}って いますよね。 // ¿Mesa…? Si ya está sentado/a.
> ありがとうございます。 また {来|き}て くださいね。 // Muchas gracias. Vuelva pronto.
? ¿Qué se dice al irse de un sitio donde has comido? // ごちそうさまでした。 // いただきます。 // おかえりなさい。
! あれ、まだ {食|た}べますか。 // Anda, ¿va a comer más?
! え？ {私|わたし}は ずっと ここに いましたよ。 // ¿Cómo? Si yo no me he movido de aquí.
d {今日|きょう}、{一人|ひとり}で {晩|ばん}ご{飯|はん}を {食|た}べました。 カレーは とても おいしかったです。 // Hoy he cenado solo/a. El curry estaba buenísimo.

@v2 1 shinjuku ekiin // El tren que no paraba // Llavero de tren expreso
i El jefe de la estación de Shinjuku ve cada día a alguien que se ha pasado de parada. Hoy te toca a ti.
i Ibas a <b>Higashi-Nakano</b>, a dos paradas. Pero el tren ha pasado de largo y no se ha detenido hasta muy lejos, y has tenido que volver. Es tarde y no entiendes qué ha pasado.
? Quieres explicar tu problema al jefe de estación. // すみません。 {東中野|ひがしなかの}で {降|お}りたかったんですが、{止|と}まりませんでした。 // すみません。 {東中野|ひがしなかの}に {住|す}みたいんですが、いくらですか。 // すみません。 {東中野|ひがしなかの}が {好|す}きですが、{遠|とお}いです。
! {家|いえ}の ことは、{駅|えき}では {分|わ}かりません…。 // De viviendas, en la estación no sabemos…
! そうですか。 {私|わたし}も {好|す}きですよ。 // Ah, ¿sí? A mí también me gusta.
> ああ、それは {快速|かいそく}です。 {東中野|ひがしなかの}に {行|い}く {人|ひと}は、{黄色|きいろ}い {電車|でんしゃ}に {乗|の}って ください。 // Ah, ese era el rápido. Para ir a Higashi-Nakano, suba a los trenes amarillos.
o ¿Qué tren tienes que tomar? // El amarillo // El rápido // El que sale antes // El último
? Necesitas saber de qué andén sale. // {黄色|きいろ}い {電車|でんしゃ}は {何|なん}{番線|ばんせん}ですか。 // {黄色|きいろ}い {電車|でんしゃ}は {何歳|なんさい}ですか。 // {黄色|きいろ}い {電車|でんしゃ}は {何|なん}{曜日|ようび}ですか。
! ええと… {二十歳|はたち}くらいでしょうか。 // Pues… unos veinte años, quizá.
! {毎日|まいにち} {走|はし}って いますよ。 // Circula todos los días.
> {十六番線|じゅうろくばんせん}です。 {次|つぎ}は {九時|くじ} {二十分|にじゅっぷん}に {出|で}ます。 // Vía 16. El próximo sale a las 9:20.
o Son las 9:05. ¿Cuánto falta para el próximo tren? // 15 minutos // 5 minutos // 20 minutos // 25 minutos
m Pregunta si ese tren para en Higashi-Nakano // その / {電車|でんしゃ}は / {東中野|ひがしなかの}に / {止|と}まりますか
> はい、{止|と}まります。 {東中野|ひがしなかの}は {二|ふた}つ{目|め}の {駅|えき}です。 // Sí, para. Higashi-Nakano es la segunda estación.
? Quieres saber si tienes que pagar más. // もっと お{金|かね}を {払|はら}いますか。 // もっと お{金|かね}を くれますか。 // もっと {電車|でんしゃ}を {買|か}いますか。
! いえいえ、あげませんよ。 // No, no, dinero no le doy.
! {電車|でんしゃ}は {売|う}って いません。 // Los trenes no se venden.
> いいえ、{大丈夫|だいじょうぶ}です。 {駅|えき}を {出|で}て いませんから。 // No, tranquilo/a. Como no ha salido de la estación…
o ¿Por qué no tienes que pagar? // Porque no has salido de la estación // Porque el tren iba con retraso // Porque es muy tarde // Porque eres nuevo/a
? Dale las gracias por todo antes de irte. // {本当|ほんとう}に ありがとうございました。 // {本当|ほんとう}に いただきました。 // {本当|ほんとう}に おめでとうございます。
! {何|なに}を {食|た}べましたか。 // ¿Qué ha comido?
! {今日|きょう}は {私|わたし}の {誕生日|たんじょうび}じゃ ありませんよ。 // Hoy no es mi cumpleaños.
d {電車|でんしゃ}を まちがえました。 でも、{駅|えき}の {人|ひと}が {親切|しんせつ}に {教|おし}えて くれました。 // Me equivoqué de tren. Pero el señor de la estación me lo explicó con amabilidad.

@v3 1 asakusa shop1 // Una bolsa, dos paraguas // Bolsa de tela a rayas
i La tendera de Asakusa tiene paraguas. Y está a punto de llover.
i Mañana llueve, y todavía no tienes paraguas. Una amiga te ha pedido otro para ella: el suyo, <b>pequeño y azul</b>. Llevas 2.000 yenes.
? Llama a la tendera, que está de espaldas. // すみません、かさは ありますか。 // すみません、かさは いますか。 // すみません、かさは しますか。
! かさは {人|ひと}じゃ ないから、「います」は ちょっと…。 // Un paraguas no es una persona: «imasu» no va…
! かさを… する？ かさを さしますか？ // ¿«Hacer» un paraguas? ¿Abrirlo, quiere decir?
> はい、こちらです。 {大|おお}きい かさは {九百円|きゅうひゃくえん}、{小|ちい}さい かさは {七百円|ななひゃくえん}です。 // Sí, aquí. Los grandes, 900 yenes; los pequeños, 700.
o Quieres uno grande para ti y uno pequeño para tu amiga. ¿Cuánto será? // 1.600 yenes // 1.400 yenes // 1.800 yenes // 700 yenes
? El pequeño que te enseña es rojo. Tu amiga lo quería azul. // {青|あお}いのは ありますか。 // {青|あお}く なりますか。 // {青|あお}に {行|い}きますか。
! いえ、ずっと {赤|あか}い ままですよ。 // No, se queda rojo para siempre.
! {青|あお}…？ どこの {駅|えき}ですか。 // ¿Ao…? ¿Qué estación es esa?
> {青|あお}いのは {今|いま} ありませんが、あしたの {朝|あさ} {来|き}ます。 // Azules ahora no hay, pero llegan mañana por la mañana.
o ¿Cuándo habrá paraguas azules? // Mañana por la mañana // Esta tarde // Mañana por la noche // La semana que viene
m Di que vendrás mañana otra vez // あした / もう {一度|いちど} / {来|き}ます
? Hoy te llevas solo el grande. // じゃあ、{今日|きょう}は {大|おお}きい かさを {一本|いっぽん} ください。 // じゃあ、{今日|きょう}は {大|おお}きい かさを {一枚|いちまい} ください。 // じゃあ、{今日|きょう}は {大|おお}きい かさを {一人|ひとり} ください。
! {一枚|いちまい}…？ かさは {薄|うす}く ないですよ。 {一本|いっぽん}、{二本|にほん}です。 // ¿Una «hoja»? Un paraguas no es plano: se dice ippon, nihon.
! {一人|ひとり}？ かさの お{友|とも}だちですか。 // ¿Una persona? ¿Es amigo suyo el paraguas?
> ふくろは いりますか。 {三円|さんえん}です。 // ¿Quiere bolsa? Son tres yenes.
? Llevas tu propia bolsa: no la necesitas. // いいえ、{大丈夫|だいじょうぶ}です。 // はい、{大丈夫|だいじょうぶ}です。 // いいえ、ちがいます。
! 「はい」ですか、「{大丈夫|だいじょうぶ}」ですか…。 どちらでしょう。 // ¿«Sí» o «no hace falta»…? ¿En qué quedamos?
! ちがう？ ふくろですよ、これは。 // ¿Que no lo es? Pues es una bolsa.
> {九百円|きゅうひゃくえん}です。 {雨|あめ}の {日|ひ}も、{楽|たの}しいですよ。 // 900 yenes. Los días de lluvia también tienen su gracia.
d {青|あお}い かさは あした {来|き}ます。 {雨|あめ}の {日|ひ}が {少|すこ}し {好|す}きに なりました。 // El paraguas azul llega mañana. Me empiezan a gustar un poco los días de lluvia.

@v4 2 asakusa guard1 // La mochila perdida // Resguardo de objeto encontrado
i Has perdido la mochila. El guardia de Asakusa sabe qué hay que hacer.
i Has dejado la <b>mochila negra</b> en un banco, junto a la puerta del templo, <b>hacia las tres</b>. Dentro van la <b>cartera</b> y un libro de japonés. Cuando has vuelto, ya no estaba.
? Explica lo que te ha pasado. // かばんを なくして しまったんです。 // かばんを {捨|す}てて しまったんです。 // かばんを {忘|わす}れない つもりです。
! {捨|す}てたんですか。 じゃあ、ごみの {係|かかり}に {聞|き}いて ください。 // ¿La ha tirado? Entonces pregunte a los de la basura.
! いいですね。 {気|き}を つけて ください。 // Muy bien. Tenga cuidado.
> それは {大変|たいへん}ですね。 どこで なくしたか、{覚|おぼ}えて いますか。 // Vaya faena. ¿Recuerda dónde la perdió?
m Di que la dejaste en el banco que hay junto a la puerta // {門|もん}の / そばの / ベンチに / {置|お}いて / きました
> {分|わ}かりました。 では、この {紙|かみ}に {書|か}いて ください。 {名前|なまえ}は もう {書|か}いて おきました。 // Entendido. Rellene este papel, por favor. El nombre ya lo he puesto yo.
f {落|お}とした {物|もの} // {黒|くろ}い リュック // {黒|くろ}い {本|ほん} // {白|しろ}い リュック // {茶色|ちゃいろ}の さいふ // Qué has perdido
f {時間|じかん} // {午後|ごご} {三時|さんじ}ごろ // {午前|ごぜん} {三時|さんじ}ごろ // {午後|ごご} {八時|はちじ}ごろ // {今朝|けさ} // A qué hora fue, más o menos
f {場所|ばしょ} // {寺|てら}の {門|もん}の {前|まえ} // {駅|えき}の ホーム // {川|かわ}の そば // {店|みせ}の {中|なか} // Dónde
f {中|なか}に {入|はい}って いる {物|もの} // さいふと {本|ほん} // さいふと {電話|でんわ} // かぎと {本|ほん} // {何|なに}も ない // Qué había dentro
> {見|み}つかったら、{電話|でんわ}を します。 {二日|ふつか} たっても {電話|でんわ}が なかったら、また {来|き}て ください。 // Si aparece, le llamamos. Si en dos días no hay llamada, vuelva.
o ¿Qué tienes que hacer? // Esperar, y volver si no te llaman en dos días // Llamar tú dentro de dos días // Volver mañana sin falta // Esperar aquí hasta que aparezca
? Mientras tanto, no tienes dinero para el tren. ¿Cómo lo dices con educación? // {電車|でんしゃ}の お{金|かね}を {貸|か}して いただけませんか。 // {電車|でんしゃ}の お{金|かね}を {借|か}りて いただけませんか。 // {電車|でんしゃ}の お{金|かね}を {返|かえ}して ください。
! {私|わたし}が {借|か}りるんですか？ いえ、お{金|かね}は ありますよ。 // ¿Que lo tome prestado yo? No, si yo tengo dinero.
! {返|かえ}す？ まだ {何|なに}も {借|か}りて いませんよ。 // ¿Devolver? Si aún no me ha prestado nada.
> いいですよ。 ここに {名前|なまえ}を {書|か}いて、{来週|らいしゅう}までに {返|かえ}して ください。 // Claro. Firme aquí y devuélvalo antes de la semana que viene.
i Suena el teléfono del puesto. El guardia sonríe y tapa el auricular.
> {黒|くろ}い リュックが {届|とど}いたそうです。 {掃除|そうじ}の {人|ひと}が {拾|ひろ}って くれました。 // Dicen que han traído una mochila negra. La ha recogido alguien de la limpieza.
o ¿Quién ha encontrado la mochila? // Alguien de la limpieza // Otro guardia // Un turista // El monje
? Quieres dar las gracias a quien la encontró. // その {人|ひと}に お{礼|れい}を {言|い}いたいんですが。 // その {人|ひと}に {文句|もんく}を {言|い}いたいんですが。 // その {人|ひと}に お{祝|いわ}いを {言|い}いたいんですが。
! {文句|もんく}？ {拾|ひろ}って くれたのに？ // ¿Quejarse? ¡Pero si la ha recogido!
! お{祝|いわ}い？ {結婚|けっこん}は して いないと {思|おも}いますが…。 // ¿Felicitarla? No creo que se haya casado…
d リュックは なくなって いませんでした。 {知|し}らない {人|ひと}が {届|とど}けて くれたのです。 // La mochila no se había perdido. La entregó alguien a quien no conozco.

@v5 2 asakusa oldman1 // Treinta y ocho y medio // Mascarilla con dibujo de gato
i El abuelo de Asakusa dice que tienes mala cara. Conoce una clínica cerca.
i Te has despertado con <b>fiebre</b>. Te duele la <b>garganta</b> desde ayer. Eres <b>alérgico/a a los huevos</b>. El abuelo del barrio te acompaña a la clínica.
> {顔|かお}が {赤|あか}いよ。 {熱|ねつ}が あるんじゃ ないか。 {病院|びょういん}へ {一緒|いっしょ}に {行|い}こう。 // Estás muy colorado/a. ¿No tendrás fiebre? Vamos juntos al médico.
Recepcionista: {初|はじ}めての {方|ほう}ですね。 {保険証|ほけんしょう}は お{持|も}ちですか。 // Es su primera vez, ¿verdad? ¿Trae la tarjeta del seguro?
? La tienes en casa. // すみません、{家|いえ}に {忘|わす}れて きました。 // すみません、{家|いえ}を {忘|わす}れて きました。 // はい、{家|いえ}で {持|も}ちました。
! {家|いえ}を {忘|わす}れた？ お{名前|なまえ}は {覚|おぼ}えて いますか？ // ¿Ha olvidado su casa? ¿Recuerda cómo se llama?
! {持|も}ちました…？ {今|いま}、ありますか。 // ¿La «sostuvo»…? ¿La tiene ahora?
Recepcionista: では、{今日|きょう}は {全部|ぜんぶ} {払|はら}って いただきますが、{今月中|こんげつちゅう}に {持|も}って くれば、お{金|かね}を {返|かえ}します。 // Entonces hoy tendrá que pagarlo todo, pero si la trae este mes le devolvemos el dinero.
o ¿Qué pasa si traes la tarjeta este mes? // Te devuelven dinero // La próxima visita es gratis // Te dan otra tarjeta // Ya no te pueden atender
Médico: どう しましたか。 // ¿Qué le ocurre?
m Di que te duele la garganta desde ayer // きのうから / のどが / {痛|いた}いんです
Médico: {熱|ねつ}は {三十八度|さんじゅうはちど} {五分|ごぶ}ですね。 {食|た}べては いけない {物|もの}は ありますか。 // Tiene 38 y medio de fiebre. ¿Hay algo que no pueda comer?
? Acuérdate de tu alergia. // {卵|たまご}を {食|た}べると、{体|からだ}が かゆく なります。 // {卵|たまご}を {食|た}べないと、{体|からだ}が かゆく なります。 // {卵|たまご}を {食|た}べても、{体|からだ}が {大|おお}きく なりません。
! じゃあ、{卵|たまご}を たくさん {食|た}べて ください。 // Entonces coma muchos huevos.
! それは… {病気|びょうき}では ないと {思|おも}います。 // Eso… no creo que sea una enfermedad.
Médico: {分|わ}かりました。 この {薬|くすり}は {一日|いちにち} {三回|さんかい}、{食事|しょくじ}の {後|あと}に {飲|の}んで ください。 {白|しろ}い ほうは、{熱|ねつ}が {高|たか}い ときだけです。 // Entendido. Tome esta medicina tres veces al día, después de comer. La blanca, solo cuando tenga mucha fiebre.
o ¿Cuándo se toma la medicina blanca? // Solo si tienes mucha fiebre // Tres veces al día // Antes de comer // Antes de dormir
? Quieres saber si mañana puedes ir a trabajar. // あした、{仕事|しごと}に {行|い}っても いいですか。 // あした、{仕事|しごと}に {行|い}かなければ なりませんか。 // あした、{仕事|しごと}に {行|い}った ことが ありますか。
! いいえ、{行|い}かなくても いいですよ。 {休|やす}みたいんですね。 // No, no hace falta que vaya. Quiere descansar, ¿eh?
! あしたは… まだ {来|き}て いませんよ。 // Mañana… aún no ha llegado.
Médico: いけません。 {熱|ねつ}が {下|さ}がるまで、{家|いえ}で {寝|ね}て いて ください。 // Ni hablar. Quédese en casa, en la cama, hasta que baje la fiebre.
o ¿Hasta cuándo tienes que quedarte en casa? // Hasta que baje la fiebre // Hasta mañana // Hasta que se acabe la medicina // Una semana
? El médico se despide con «お{大事|だいじ}に». Tú respondes: // ありがとうございました。 // お{大事|だいじ}に。 // どういたしまして。
! え、{私|わたし}ですか。 {私|わたし}は {元気|げんき}ですよ。 // ¿Yo? Yo estoy bien.
! あの… お{礼|れい}は、まだ {言|い}われて いませんが。 // Eh… Aún no me ha dado las gracias.
d おじいさんが おかゆを {作|つく}って くれました。 {一人|ひとり}で {暮|く}らして いても、{一人|ひとり}では ありません。 // El abuelo me preparó unas gachas. Aunque viva solo/a, no estoy solo/a.

@v6 2 kichijoji tabernero // El primer turno // Delantal bordado
i El tabernero de Kichijōji busca ayuda para las noches. Preséntate.
i Has encontrado trabajo en una taberna de Kichijōji, tres noches por semana. Hoy es tu primer turno… y el metro se ha parado. Vas a llegar <b>diez minutos tarde</b>.
? Llama a tu jefe antes de la hora. // すみません、{電車|でんしゃ}が {止|と}まって、{十分|じゅっぷん}ほど {遅|おく}れそうです。 // すみません、{電車|でんしゃ}が {止|と}まって、{十分|じゅっぷん}ほど {早|はや}く {着|つ}きそうです。 // すみません、{電車|でんしゃ}を {止|と}めて、{十分|じゅっぷん}ほど {休|やす}みます。
! {早|はや}く？ じゃあ、ゆっくり {来|き}て いいよ。 // ¿Antes? Pues ven con calma.
! えっ、{電車|でんしゃ}を {止|と}めたの？ {君|きみ}が？ // ¿Qué? ¿Que has parado el tren? ¿Tú?
> {分|わ}かった。 {連絡|れんらく} ありがとう。 {急|いそ}がなくて いいから、{気|き}を つけて {来|き}てね。 // Vale. Gracias por avisar. No corras, ven con cuidado.
o ¿Cómo se lo ha tomado? // Bien: te pide que vengas con cuidado // Mal: quiere que corras // Bien: te da la noche libre // Mal: ya no te necesita
i Llegas, te atas el delantal y entra el primer cliente.
Cliente: {生|なま}ビール {二|ふた}つと、{焼|や}き{鳥|とり}を {四本|よんほん}。 あ、{焼|や}き{鳥|とり}は {塩|しお}で。 // Dos cañas y cuatro brochetas. Ah, las brochetas, con sal.
o ¿Qué apuntas? // 2 cervezas y 4 brochetas con sal // 4 cervezas y 2 brochetas con sal // 2 cervezas y 4 brochetas con salsa // 2 cervezas y 14 brochetas
m Repite el pedido para confirmarlo // {生|なま}ビールを {二|ふた}つと、 / {焼|や}き{鳥|とり}を / {塩|しお}で / {四本|よんほん} / ですね
i Pero en la cocina se confunden, y las brochetas salen con salsa.
Cliente: あれ、これ、たれだよ。 {塩|しお}を {頼|たの}んだんだけど。 // Oye, esto lleva salsa. Las pedí con sal.
? Eres nuevo/a, pero representas a la casa. // {申|もう}し{訳|わけ}ございません。 すぐに お{取|と}り{替|か}えします。 // {私|わたし}は {悪|わる}くないです。 すぐに {料理|りょうり}の {人|ひと}を {呼|よ}びます。 // たれも おいしいですよ。 {食|た}べて みて ください。
! だれが {悪|わる}いかは、{聞|き}いて いないよ。 // No he preguntado de quién es la culpa.
! おいしいかも しれないけど、{頼|たの}んだのは {塩|しお}だよ。 // Estará bueno, pero lo que pedí fue sal.
Cliente: いいよ、いいよ。 {新|あたら}しい {人|ひと}？ がんばってね。 // Nada, nada. ¿Eres nuevo/a? Mucho ánimo.
> {謝|あやま}り{方|かた}が {上手|じょうず}だったね。 たれの ほうは、{休|やす}み{時間|じかん}に {食|た}べて いいよ。 // Te has disculpado muy bien. Las de salsa te las puedes comer en el descanso.
o ¿Qué puedes hacer con las brochetas equivocadas? // Comértelas en el descanso // Dárselas al cliente // Tirarlas // Pagarlas
? Termina el turno y los demás siguen trabajando. ¿Qué dices al salir? // お{先|さき}に {失礼|しつれい}します。 // お{帰|かえ}りなさい。 // いらっしゃいませ。
! {帰|かえ}るのは {君|きみ}だよ。 // El que se va eres tú.
! お{客|きゃく}さん？ もう {閉|し}める {時間|じかん}だけど。 // ¿Clientes? Si ya vamos a cerrar.
> お{疲|つか}れ{様|さま}。 また {金曜日|きんようび}に。 // Buen trabajo. Hasta el viernes.
d {今日|きょう} {初|はじ}めて「お{疲|つか}れ{様|さま}」と {言|い}われました。 {町|まち}の {仲間|なかま}に {入|い}れて もらえた {気|き}が しました。 // Hoy me han dicho por primera vez «otsukaresama». Sentí que ya formaba parte del barrio.

@v7 3 tokio cartero // El paquete errante // Sello de colección
i La cartera de la estación de Tokio lleva días intentando entregarte algo. Habla con ella.
i Has encontrado en el buzón el tercer aviso de entrega. Es un paquete de tu familia, con <b>comida</b>. Trabajas hasta las seis; <b>solo puedes recibirlo a partir de las siete</b>.
> {三回|さんかい}{伺|うかが}ったんですが、いつもお{留守|るす}で。{明後日|あさって}までに{受|う}け{取|と}っていただかないと、{送|おく}り{主|ぬし}に{戻|もど}ってしまうんです。 // He ido tres veces y nunca estaba. Si no lo recoge de aquí a pasado mañana, vuelve al remitente.
o ¿Qué pasará si no haces nada? // El paquete volverá a quien lo envió // Lo dejarán en la puerta // Tendrás que pagar una multa // Lo guardarán un mes
? Discúlpate por las visitas en vano. // {何度|なんど}も{来|き}ていただいたのに、すみませんでした。 // {何度|なんど}も{来|き}てくれたから、{困|こま}りました。 // {何度|なんど}{来|き}ても、{同|おな}じですよ。
! それは… {私|わたし}も{困|こま}っているんですが。 // Pues… la que está en un apuro soy yo.
! そう{言|い}われましても、{仕事|しごと}ですから…。 // Diga lo que diga, es mi trabajo…
> {今日|きょう}の{夜|よる}でしたら、{六時|ろくじ}から{八時|はちじ}の{間|あいだ}か、{八時|はちじ}から{九時|くじ}の{間|あいだ}にお{届|とど}けできます。 // Esta noche puedo llevárselo entre las seis y las ocho, o entre las ocho y las nueve.
? Llegas a casa a las siete. ¿Cuál eliges? // では、{八時|はちじ}から{九時|くじ}の{間|あいだ}でお{願|ねが}いできますか。 // では、{六時|ろくじ}から{八時|はちじ}の{間|あいだ}で{結構|けっこう}です。 // では、もう{少|すこ}し{早|はや}い{時間|じかん}にしてください。
! {六時|ろくじ}すぎに{伺|うかが}うかもしれませんが、いらっしゃいますか。 // Puede que vaya poco después de las seis. ¿Estará?
! これより{早|はや}いと、まだお{仕事中|しごとちゅう}では？ // Más temprano, ¿no estará usted trabajando?
f お{名前|なまえ} // {自分|じぶん}の{名前|なまえ} // {送|おく}り{主|ぬし}の{名前|なまえ} // {配達|はいたつ}{員|いん}の{名前|なまえ} // {大家|おおや}さんの{名前|なまえ} // Quién recibe el paquete
f {希望|きぼう}の{日|ひ} // {今日|きょう} // {明後日|あさって} // {来週|らいしゅう}の{月曜日|げつようび} // {昨日|きのう} // Cuándo lo quieres
f {希望|きぼう}の{時間帯|じかんたい} // {八時|はちじ}から{九時|くじ} // {六時|ろくじ}から{八時|はちじ} // {午前中|ごぜんちゅう} // いつでもよい // A qué hora vas a estar
f {不在|ふざい}の{場合|ばあい} // {電話|でんわ}をしてほしい // {送|おく}り{主|ぬし}に{戻|もど}してほしい // {捨|す}ててほしい // {何|なに}もしなくてよい // Si aun así no estuvieras
i A las ocho y cuarto llaman a la puerta. La caja está aplastada por una esquina.
? Quieres abrirla delante de ella, sin acusarla. // {念|ねん}のため、ここで{中|なか}を{確認|かくにん}してもいいですか。 // あなたが{壊|こわ}したんですか。 // {中|なか}を{見|み}ないほうがいいですよね。
! えっ…。{預|あず}かったときから、この{状態|じょうたい}でしたが…。 // ¿Eh…? Ya estaba así cuando me la dieron…
! いえ、ぜひご{覧|らん}になってください。 // No, no, mírelo, por favor.
> もちろんです。もし{割|わ}れていたら、{写真|しゃしん}を{撮|と}っておいてください。{補償|ほしょう}の{手続|てつづ}きに{必要|ひつよう}になりますので。 // Por supuesto. Si hay algo roto, haga una foto: le hará falta para la indemnización.
o ¿Para qué sirve la foto? // Para pedir una indemnización // Para enviársela a tu familia // Para demostrar que lo recibiste // Para cambiar la dirección
m Di que, por suerte, no hay nada roto // {幸|さいわ}い、 / {何|なに}も / {割|わ}れて / いない / ようです
> よかった。{重|おも}かったですよ。ご{家族|かぞく}、ずいぶん{心配|しんぱい}なさっているんですね。 // Menos mal. ¡Cómo pesaba! Su familia debe de preocuparse mucho por usted.
d {箱|はこ}の{中|なか}に、{母|はは}の{字|じ}の{手紙|てがみ}が{入|はい}っていた。「ちゃんと{食|た}べていますか」。{三回|さんかい}も{運|はこ}んでくれた{人|ひと}に、お{菓子|かし}を{一|ひと}つ{渡|わた}した。 // En la caja venía una carta con la letra de mi madre: «¿Comes bien?». Le di un dulce a quien la había traído tres veces.

@v8 3 shibuya estilista // Solo las puntas // Peine de madera de boj
i Mañana tienes una entrevista, y el pelo no ayuda. El estilista de Shibuya tiene un hueco.
i Mañana tienes una <b>entrevista de trabajo</b> en una editorial. Quieres cortarte <b>solo un poco</b>, sin teñirte, y tienes que irte <b>antes de las cuatro</b>.
> いらっしゃいませ。{今日|きょう}はどうなさいますか。 // Bienvenido/a. ¿Qué se va a hacer hoy?
? Explica cuánto quieres cortarte. // {毛先|けさき}を{少|すこ}しだけ{切|き}ってください。 // {少|すこ}しだけ{残|のこ}して、{全部|ぜんぶ}{切|き}ってください。 // {好|す}きなだけ{切|き}ってください。
! えっ、{少|すこ}しだけ{残|のこ}すんですか。{思|おも}い{切|き}りましたね。 // ¿Que deje solo un poco? ¡Qué valiente!
! {本当|ほんとう}に？じゃあ、{今年|ことし}の{流行|りゅうこう}の、すごく{短|みじか}いのに…。 // ¿De verdad? Entonces, uno cortísimo, lo que se lleva este año…
> かしこまりました。{前髪|まえがみ}はどうしますか。{目|め}にかかるくらいですけど。 // Muy bien. ¿Y el flequillo? Le llega a los ojos.
? En una entrevista conviene que se te vea la cara. // {面接|めんせつ}があるので、{目|め}にかからない{長|なが}さにしてください。 // {面接|めんせつ}があるので、{目|め}が{見|み}えないようにしてください。 // {面接|めんせつ}があるので、{前髪|まえがみ}だけ{伸|の}ばしてください。
! {面接|めんせつ}で、{目|め}を{隠|かく}すんですか。 // ¿Para una entrevista se tapa los ojos?
! {伸|の}ばすのは、ちょっと{私|わたし}には…。 // Alargarlo… eso ya no está en mi mano.
> {面接|めんせつ}ですか。{緊張|きんちょう}しますね。よろしければ、{一緒|いっしょ}に{色|いろ}も{明|あか}るくしませんか。{今日|きょう}は{半額|はんがく}なんです。 // ¿Una entrevista? Qué nervios. Si quiere, le aclaramos también el color. Hoy está a mitad de precio.
o ¿Qué te propone? // Teñirte por la mitad de lo normal // Cortarte más por el mismo precio // Volver otro día gratis // Maquillarte para la entrevista
? No te interesa. Recházalo con suavidad. // せっかくですが、{今回|こんかい}は{遠慮|えんりょ}しておきます。 // いりません。{切|き}るだけだと{言|い}いましたよね。 // はい、ぜひお{願|ねが}いします。
! あ…、{失礼|しつれい}しました。 // Ah… Perdone usted.
! ありがとうございます！では、{二時間|にじかん}ほどかかりますね。 // ¡Gracias! Pues serán unas dos horas.
m Pregunta si acabará antes de las cuatro // {四時|よじ} / までに / {終|お}わり / そう / でしょうか
> {今|いま}、{三時|さんじ}{十分|じゅっぷん}ですから、あと{三十分|さんじゅっぷん}もあれば。シャンプーはどうなさいますか。それを{入|い}れると、ちょうど{四時|よじ}になりますが。 // Son las tres y diez: con media hora más está. ¿Le lavo el pelo? Con eso acabaríamos a las cuatro en punto.
o Tienes que irte antes de las cuatro. ¿Qué te conviene? // No lavarte el pelo // Lavarte el pelo // Dejar el corte para otro día // Pedir que empiece por el color
i Te enseña la nuca con un espejo. Un lado ha quedado más largo.
? Díselo sin herir su orgullo. // {右|みぎ}のほうが、{少|すこ}し{長|なが}いような{気|き}がするんですが。 // {右|みぎ}が{長|なが}いです。{下手|へた}ですね。 // {完璧|かんぺき}です。{何|なに}も{言|い}うことはありません。
! す、すみません…。すぐ{直|なお}します…。 // Pe-perdone… Enseguida lo arreglo…
! ありがとうございます。…あれ、でも{右|みぎ}が{少|すこ}し{長|なが}いな。 // Gracias. …Anda, pues el derecho está algo largo.
> {本当|ほんとう}ですね。{気|き}がついてくださって{助|たす}かりました。これでどうでしょう。 // Es verdad. Gracias por avisarme. ¿Y así?
> {面接|めんせつ}、うまくいくといいですね。{今度|こんど}、{結果|けっか}を{聞|き}かせてください。 // Que vaya bien la entrevista. Ya me contará.
o ¿Qué te pide para la próxima vez? // Que le cuentes cómo te fue // Que traigas a un amigo // Que reserves con tiempo // Que le enseñes una foto
d {断|ことわ}ることも、{頼|たの}むことも、{同|おな}じくらい{難|むずか}しい。でも、{言|い}い{方|かた}{一|ひと}つで、{相手|あいて}の{顔|かお}が{変|か}わることが{分|わ}かった。 // Rechazar es tan difícil como pedir. Pero he aprendido que la forma de decirlo le cambia la cara a la otra persona.

@v9 4 todoroki vecina // Ventanilla número siete // Certificado de residencia enmarcado
i Te mudas a Todoroki. Tu nueva vecina sabe todo lo que hay que hacer en el ayuntamiento.
i Te han dado el trabajo en la editorial y te has mudado. Hace <b>diez días</b> que vives en Todoroki, <b>solo/a</b>. Antes vivías en <b>Shibuya</b>, y allí ya tramitaste la salida.
> {引|ひ}っ{越|こ}しの{届|とど}けは、もう{出|だ}した？{住|す}み{始|はじ}めてから{十|じゅう}{四日|よっか}{以内|いない}に{出|だ}さないと、あとで{面倒|めんどう}なことになるわよ。 // ¿Ya has comunicado la mudanza? Si no lo haces en los catorce días siguientes, luego es un lío.
o Llevas diez días en la casa. ¿Cuánto tiempo te queda? // Cuatro días // Catorce días // Diez días // Ninguno: ya es tarde
Encargada: {七番|ななばん}の{番号札|ばんごうふだ}をお{持|も}ちの{方|かた}。{本日|ほんじつ}はどのようなご{用|よう}{件|けん}でしょうか。 // Número siete. ¿Qué trámite desea hacer hoy?
? Di a qué has venido. // {転入|てんにゅう}の{手続|てつづ}きをしたいのですが。 // {転|てん}{職|しょく}の{手続|てつづ}きをしたいのですが。 // {転入|てんにゅう}の{手続|てつづ}きをしてあげたいのですが。
! お{仕事|しごと}のご{相談|そうだん}でしたら、{三階|さんかい}になります。 // Para asuntos de trabajo, tercera planta.
! ご{親切|しんせつ}に…。どなたかの{代理|だいり}の{方|ほう}ですか。 // Qué amable… ¿Viene en representación de alguien?
Encargada: {前|まえ}にお{住|す}まいだった{区|く}から、{転出|てんしゅつ}{証明書|しょうめいしょ}はもらっていらっしゃいますか。それと、{在留|ざいりゅう}カードを{拝見|はいけん}します。 // ¿Trae el certificado de salida de su distrito anterior? Y enséñeme la tarjeta de residencia.
o ¿Qué dos cosas te pide? // El certificado de salida y la tarjeta de residencia // El contrato de alquiler y la tarjeta de residencia // El certificado de salida y una foto // El pasaporte y el contrato de trabajo
f {届出|とどけで}の{種類|しゅるい} // {転入|てんにゅう} // {転出|てんしゅつ} // {出生|しゅっしょう} // {婚姻|こんいん} // Qué trámite es
f {異動|いどう}の{日|ひ} // {十日|とおか}{前|まえ}の{日付|ひづけ} // {今日|きょう}の{日付|ひづけ} // {生年月日|せいねんがっぴ} // {来月|らいげつ}{一日|ついたち} // El día en que te mudaste, no el de hoy
f {前|まえ}の{住所|じゅうしょ} // {渋谷区|しぶやく}の{住所|じゅうしょ} // {世田谷区|せたがやく}の{住所|じゅうしょ} // {国|くに}の{実家|じっか}の{住所|じゅうしょ} // {会社|かいしゃ}の{住所|じゅうしょ} // Dónde vivías antes
f {世帯主|せたいぬし} // {本人|ほんにん} // {大家|おおや} // {父|ちち} // {隣|となり}の{人|ひと} // Quién encabeza el hogar: vives solo/a
Encargada: お{預|あず}かりします。…{恐|おそ}れ{入|い}りますが、こちら、{部屋番号|へやばんごう}が{抜|ぬ}けているようです。 // Permítame. …Disculpe, parece que falta el número del piso.
? Se te ha olvidado. Discúlpate y arréglalo. // {失礼|しつれい}しました。{今|いま}すぐ{書|か}き{足|た}します。 // {失礼|しつれい}ですね。ちゃんと{書|か}きました。 // {失礼|しつれい}します。もう{帰|かえ}ります。
! いえ、その…、{空欄|くうらん}になっておりまして。 // No, es que… la casilla está vacía.
! あの、まだ{手続|てつづ}きが{終|お}わっておりませんが…。 // Eh… El trámite no ha terminado.
Encargada: ありがとうございます。{国民|こくみん}{健康|けんこう}{保険|ほけん}にもご{加入|かにゅう}になりますか。お{勤|つと}め{先|さき}の{保険|ほけん}に{入|はい}られる{場合|ばあい}は、{必要|ひつよう}ございません。 // Gracias. ¿Se da de alta también en el seguro de salud nacional? Si tiene el de su empresa, no hace falta.
? La editorial te ha dado de alta en el suyo. // {勤|つと}め{先|さき}の{保険|ほけん}に{入|はい}っているので、{結構|けっこう}です。 // {勤|つと}め{先|さき}の{保険|ほけん}に{入|はい}っているので、お{願|ねが}いします。 // {勤|つと}め{先|さき}がないので、{結構|けっこう}です。
! {二重|にじゅう}に{加入|かにゅう}なさることになりますが、よろしいですか。 // Estaría asegurado/a dos veces. ¿Seguro?
! それでしたら、なおさらご{加入|かにゅう}いただきませんと…。 // En ese caso, con más razón tendría que darse de alta…
m Pide una copia del certificado de residencia // {住民|じゅうみん}{票|ひょう}の / {写|うつ}しを / {一通|いっつう} / いただけますか
Encargada: {三百円|さんびゃくえん}になります。では、お{呼|よ}びするまで、お{掛|か}けになってお{待|ま}ちください。 // Son trescientos yenes. Siéntese, por favor, hasta que le llamemos.
o ¿Qué tienes que hacer ahora? // Esperar sentado/a a que te llamen // Ir a otra ventanilla a pagar // Volver otro día por el certificado // Llamar por teléfono
d {紙|かみ}の{上|うえ}に、{自分|じぶん}の{名前|なまえ}と、{新|あたら}しい{住所|じゅうしょ}が{並|なら}んだ。{旅行|りょこう}{者|しゃ}だった{私|わたし}は、{今日|きょう}、この{町|まち}の{住民|じゅうみん}になった。 // En el papel, mi nombre y mi nueva dirección, uno junto a otro. Era un viajero más; hoy soy vecino/a de esta ciudad.

@v10 4 akihabara tecnico // La garantía // Destornillador de precisión
i La arrocera que compraste en Akihabara ha dejado de funcionar. Habla con el técnico.
i Compraste una arrocera hace <b>tres meses</b>. Ayer dejó de calentar. La garantía es de <b>un año</b>, y tienes el <b>recibo</b>. No la has dejado caer ni la has mojado.
> いらっしゃいませ。{修理|しゅうり}のご{相談|そうだん}ですか。 // Bienvenido/a. ¿Viene por una reparación?
? Explica la avería con claridad. // {三|さん}か{月|げつ}{前|まえ}に{買|か}った{炊飯器|すいはんき}が、{急|きゅう}に{温|あたた}まらなくなったんです。 // {三|さん}か{月|げつ}{後|ご}に{買|か}う{炊飯器|すいはんき}が、{急|きゅう}に{温|あたた}まらないそうなんです。 // {三|さん}か{月|げつ}{前|まえ}に{買|か}った{炊飯器|すいはんき}を、{急|きゅう}に{温|あたた}めなくなったんです。
! これからお{買|か}いになるものが、もう{壊|こわ}れているんですか。 // ¿Lo que va a comprar ya está roto?
! お{使|つか}いにならなくなった、ということですか。それは、{故障|こしょう}では…。 // ¿Que ha dejado usted de usarla? Eso no es una avería…
> {拝見|はいけん}します。…{失礼|しつれい}ですが、{落|お}としたり、{水|みず}をかけたりなさいませんでしたか。その{場合|ばあい}は、{保証|ほしょう}の{対象外|たいしょうがい}になりまして。 // A ver. …Disculpe, ¿no se le habrá caído o mojado? En ese caso no la cubre la garantía.
o ¿En qué caso no te cubre la garantía? // Si el aparato se cayó o se mojó // Si han pasado tres meses // Si no traes la caja // Si lo ha usado otra persona
? Contesta con firmeza, sin ofenderte. // いいえ、{説明書|せつめいしょ}のとおりに{使|つか}っていました。 // {私|わたし}を{疑|うたが}っているんですか。 // {落|お}としたかもしれませんが、よく{覚|おぼ}えていません。
! い、いえ、{決|けっ}してそのようなつもりでは…。 // No, no, en absoluto era mi intención…
! そうしますと、{有料|ゆうりょう}の{修理|しゅうり}になる{可能性|かのうせい}がございます。 // En ese caso, es posible que la reparación sea de pago.
> かしこまりました。{無料|むりょう}で{修理|しゅうり}いたしますが、{部品|ぶひん}の{取|と}り{寄|よ}せに、{二週間|にしゅうかん}ほどかかります。 // De acuerdo. Se la reparamos gratis, pero pedir las piezas lleva unas dos semanas.
? Comes arroz a diario. Pide otra solución sin exigir. // その{間|あいだ}、{代|か}わりの{物|もの}をお{借|か}りすることはできないでしょうか。 // {二週間|にしゅうかん}も{待|ま}てません。{今|いま}すぐ{新|あたら}しい{物|もの}をください。 // その{間|あいだ}、{代|か}わりの{物|もの}をお{貸|か}ししましょうか。
! お{気持|きも}ちは{分|わ}かりますが、{規則|きそく}でございまして…。 // Comprendo cómo se siente, pero son las normas…
! {貸|か}してくださるんですか。いえ、うちは{売|う}るほどございますので。 // ¿Que me la presta usted? No, si aquí tenemos para dar y vender.
> そうですね…。{展示用|てんじよう}の{物|もの}でよろしければ、お{貸|か}しできます。{少|すこ}し{傷|きず}がありますが。 // Veamos… Si no le importa que sea de exposición, puedo prestarle una. Tiene algún arañazo.
o ¿Qué te ofrece? // Prestarte una de exposición, algo rayada // Venderte una rayada más barata // Devolverte el dinero // Regalarte una nueva
m Acepta y agradéceselo // それで / {十分|じゅうぶん}です。 / そうして / いただけると / {助|たす}かります
> では、こちらにご{記入|きにゅう}ください。{修理|しゅうり}が{終|お}わり{次第|しだい}、お{電話|でんわ}を{差|さ}し{上|あ}げます。 // Rellene esto, por favor. En cuanto esté reparada, le llamaremos.
f {購入日|こうにゅうび} // {三|さん}か{月|げつ}{前|まえ} // {一年|いちねん}{前|まえ} // {昨日|きのう} // {今日|きょう} // Cuándo la compraste
f {症状|しょうじょう} // {電源|でんげん}は{入|はい}るが、{温|あたた}まらない // {電源|でんげん}が{入|はい}らない // {音|おと}がうるさい // ふたが{閉|し}まらない // Qué le pasa
f {保証書|ほしょうしょ}・{領収書|りょうしゅうしょ} // {領収書|りょうしゅうしょ}あり // {両方|りょうほう}なし // {紛失|ふんしつ} // {後日|ごじつ}{持参|じさん} // Qué papeles traes
f {連絡|れんらく}{方法|ほうほう} // {電話|でんわ} // {訪問|ほうもん} // {郵便|ゆうびん} // {連絡|れんらく}{不要|ふよう} // Cómo te avisarán
o ¿Cuándo te llamarán? // En cuanto esté reparada // Dentro de tres meses // Antes de pedir las piezas // Mañana sin falta
d {怒|おこ}らずに、しかし{引|ひ}かずに{話|はな}す。それは、{語学|ごがく}というより、{姿勢|しせい}の{問題|もんだい}なのだと{思|おも}う。 // Hablar sin enfadarse, pero sin ceder. Creo que es menos cuestión de idioma que de actitud.

@v11 5 ueno jubilado // La renovación // Llave antigua del portal
i El jubilado de Ueno es el dueño de tu casa. Quiere hablar del contrato.
i Se acerca la renovación del contrato. El dueño, un jubilado que pasea cada día por Ueno, quiere <b>subir el alquiler</b>. Tú quieres quedarte, y sabes que <b>el grifo gotea desde el invierno</b> y que los pisos de la zona <b>no han subido</b>.
> お{呼|よ}び{立|た}てしてすまないね。{実|じつ}は、{来月|らいげつ}の{更新|こうしん}から、{家賃|やちん}を{一割|いちわり}ほど{上|あ}げさせてもらいたいんだ。{何|なに}しろ、このご{時世|じせい}でね。 // Perdona que te haya hecho venir. El caso es que, desde la renovación del mes que viene, quisiera subirte el alquiler un diez por ciento. Tal como están los tiempos…
? No aceptes ni te niegues todavía. // さようでございますか。{差|さ}し{支|つか}えなければ、{理由|りゆう}を{詳|くわ}しくお{聞|き}かせ{願|ねが}えますか。 // {承知|しょうち}いたしました。では、{来月|らいげつ}からそのようにいたします。 // {冗談|じょうだん}じゃありません。そんな{話|はなし}は{聞|き}けません。
! おお、{話|はなし}が{早|はや}いね。…{本当|ほんとう}に、いいのかい。 // Vaya, qué rápido. …¿De verdad te parece bien?
! そう{頭|あたま}ごなしに{言|い}われると、こちらも{立|た}つ{瀬|せ}がないよ。 // Si te cierras en banda así, me dejas en mal lugar.
> {固定|こてい}{資産|しさん}{税|ぜい}も{修繕費|しゅうぜんひ}も、{上|あ}がる{一方|いっぽう}でね。{正直|しょうじき}なところ、{赤字|あかじ}にならないようにするのが{精一杯|せいいっぱい}なんだよ。 // Los impuestos y las reparaciones no paran de subir. Francamente, bastante hago con no perder dinero.
o ¿Qué motivo da? // Que los gastos aumentan y apenas los cubre // Que quiere reformar la casa entera // Que los vecinos ya pagan más // Que su familia necesita el piso
? Muestra que lo entiendes y saca el tema del grifo. // ご{事情|じじょう}はお{察|さっ}しします。ただ、{実|じつ}は、{冬|ふゆ}から{蛇口|じゃぐち}の{水|みず}{漏|も}れが{続|つづ}いておりまして。 // ご{事情|じじょう}は{存|ぞん}じません。それより、{蛇口|じゃぐち}を{直|なお}してください。 // ご{事情|じじょう}はお{察|さっ}しします。ですから、{蛇口|じゃぐち}も{値|ね}{上|あ}げしてください。
! {知|し}らないと{言|い}われては、{話|はなし}のしようがないなあ。 // Si me dices que no es asunto tuyo, no hay de qué hablar.
! {蛇口|じゃぐち}を…{値|ね}{上|あ}げ？ // ¿Subirle el precio… al grifo?
> {水|みず}{漏|も}れ？それは{初|はつ}{耳|みみ}だ。どうして{早|はや}く{言|い}ってくれなかったんだい。{遠慮|えんりょ}することはないのに。 // ¿Un escape? Primera noticia. ¿Por qué no me lo dijiste antes? No había que cortarse.
o ¿Cómo reacciona? // Lamenta que no se lo dijeras antes // Se niega a arreglarlo // Ya lo sabía y se disculpa // Cree que lo rompiste tú
? Propón un acuerdo razonable. // {修理|しゅうり}をしていただいた{上|うえ}で、{上|あ}げ{幅|はば}を{抑|おさ}えていただくわけにはまいりませんでしょうか。 // {修理|しゅうり}はこちらでしますので、{二割|にわり}{上|あ}げていただいても{構|かま}いません。 // {修理|しゅうり}をしないなら、ほかの{住民|じゅうみん}にも{言|い}いふらしますよ。
! {二割|にわり}？いや、{一割|いちわり}と{言|い}ったんだが…。{人|ひと}がよすぎるよ。 // ¿Un veinte? Si dije un diez… Eres demasiado buena persona.
! {脅|おど}しはいけないよ。そういう{言|い}い{方|かた}は、{君|きみ}らしくもない。 // Con amenazas no. Ese tono no es propio de ti.
> そうだな…。では、{五分|ごぶ}ではどうかね。その{代|か}わり、{二年|にねん}{契約|けいやく}ということで。 // Veamos… ¿Y si lo dejamos en un cinco? A cambio, un contrato de dos años.
o ¿Qué te ofrece? // Subir un 5 %, con contrato de dos años // Subir un 5 %, con contrato de un año // No subir, si arreglas tú el grifo // Subir un 10 % dentro de dos años
m Di que, en esas condiciones, estarás encantado/a de renovar // その{条|じょう}{件|けん}でしたら、 / {喜|よろこ}んで / {更新|こうしん}させて / いただきます
f {契約|けいやく}{期間|きかん} // {二年|にねん} // {一年|いちねん} // {五年|ごねん} // {定|さだ}めなし // Lo que habéis acordado
f {賃料|ちんりょう}の{改定|かいてい} // {五分増|ごぶまし} // {一割増|いちわりまし} // {据|す}え{置|お}き // {二割増|にわりまし} // Cuánto sube
f {特約|とくやく} // {貸主|かしぬし}が{水栓|すいせん}を{修理|しゅうり}する // {借主|かりぬし}が{水栓|すいせん}を{修理|しゅうり}する // {修理|しゅうり}は{行|おこな}わない // {水道|すいどう}を{止|と}める // Quién arregla el grifo
> {君|きみ}が{越|こ}してきてから、{階段|かいだん}がいつもきれいでね。{気|き}づいていないとでも{思|おも}ったかい。いい{借|か}り{手|て}に{恵|めぐ}まれたよ。 // Desde que llegaste, la escalera está siempre limpia. ¿Creías que no me había dado cuenta? He tenido suerte contigo.
o ¿Qué te está agradeciendo? // Que limpies la escalera sin decir nada // Que pagues siempre puntual // Que hayas traído más vecinos // Que no te quejaras del grifo
d {交渉|こうしょう}とは、{勝|か}ち{負|ま}けではなく、{互|たが}いに{顔|かお}の{立|た}つ{場所|ばしょ}を{探|さが}すことらしい。{翌朝|よくあさ}、{蛇口|じゃぐち}はもう、{泣|な}いていなかった。 // Por lo visto, negociar no es ganar o perder, sino buscar el punto en que los dos quedan bien. A la mañana siguiente, el grifo ya no lloraba.

@v12 5 asakusa sakura // Unas palabras // Cuaderno del año, encuadernado
i Ha pasado un año. Sakura te espera en Asakusa: el barrio ha organizado una fiesta.
i Ha pasado un año. En la fiesta de Asakusa están todos: la camarera, el jefe de estación, la cartera, tu casero. Sakura te pone un micrófono en la mano. «Solo unas palabras», dice.
> {皆|みな}さん、お{待|ま}ちかねですよ。どうぞ、{一言|ひとこと}お{願|ねが}いします。 // Todos lo están esperando. Unas palabras, por favor.
? ¿Cómo abres un discurso cuando no lo tenías previsto? // {突然|とつぜん}のご{指名|しめい}で{恐縮|きょうしゅく}ですが、{一言|ひとこと}ご{挨拶|あいさつ}{申|もう}し{上|あ}げます。 // {突然|とつぜん}{指名|しめい}されて{迷惑|めいわく}ですが、{一言|ひとこと}{言|い}わせてもらいます。 // {皆|みな}さん、{静|しず}かにしてください。{今|いま}から{話|はな}します。
! あの…、{笑顔|えがお}でお{願|ねが}いしますね。 // Esto… Con una sonrisa, por favor.
! {学校|がっこう}の{先生|せんせい}みたいですね。もう{少|すこ}し{柔|やわ}らかく。 // Parece un maestro de escuela. Un poco más suave.
? Agradece a todos, sin darte importancia. // {皆様|みなさま}のお{力|ちから}{添|ぞ}えがあったからこそ、{今日|きょう}の{私|わたし}がございます。 // {私|わたし}の{努力|どりょく}があったからこそ、{今日|きょう}の{皆様|みなさま}がございます。 // {皆様|みなさま}のせいで、{今日|きょう}の{私|わたし}がございます。
! それは…、{逆|ぎゃく}ではないでしょうか。 // Eso… ¿no será al revés?
! 「せいで」だと、{恨|うら}んでいるように{聞|き}こえますよ。 // Con «sei de» parece que les guarda rencor.
m Di que, al llegar, ni siquiera sabías pedir un vaso de agua // {来|き}た{当初|とうしょ}は、 / {水|みず}{一杯|いっぱい} / {頼|たの}む / ことすら / できませんでした
Camarera: {覚|おぼ}えていますよ。「{一人|ひとり}です」と、{小|ちい}さな{声|こえ}で。あれから、ずいぶん{頼|たの}もしくなられて。 // Me acuerdo. «Una persona», en voz bajita. Desde entonces se ha vuelto usted muy resuelto/a.
o ¿Qué recuerda la camarera? // La primera vez que entraste en el café // El día en que te fuiste sin pagar // Una reserva que nunca llegaste a usar // Tu entrevista en el café
? Quédate corto/a con el elogio, como se espera aquí. // とんでもないことでございます。まだまだ{至|いた}らぬ{点|てん}ばかりで。 // おっしゃるとおりです。{私|わたし}は{頼|たの}もしいです。 // そんなはずはありません。{人違|ひとちが}いでしょう。
! あはは、{一年|いちねん}で、ずいぶん{自信|じしん}がつきましたね。 // Ja, ja, vaya confianza ha cogido en un año.
! {人違|ひとちが}い？{忘|わす}れるはずがありませんよ。 // ¿Confundirme yo? Imposible olvidarlo/a.
Jefe: {実|じつ}は、{折|お}り{入|はい}って{話|はなし}があるんだ。{大阪|おおさか}に{支社|ししゃ}を{出|だ}すことになってね。{君|きみ}に{任|まか}せたいと{思|おも}っている。 // En realidad, quería hablarte de algo. Vamos a abrir una sucursal en Osaka y quisiera confiártela a ti.
o ¿Qué te propone tu jefe? // Que lleves la nueva sucursal de Osaka // Que viajes a Osaka unos días // Que busques un sustituto en Osaka // Que dejes la empresa
? Es una gran oferta, pero necesitas pensarlo. // {身|み}に{余|あま}るお{話|はなし}です。{少|すこ}し{考|かんが}えるお{時間|じかん}を{頂戴|ちょうだい}できますでしょうか。 // {身|み}に{覚|おぼ}えのないお{話|はなし}です。お{断|ことわ}りします。 // {身|み}の{程|ほど}{知|し}らずなお{話|はなし}ですね。{考|かんが}えておきます。
! {身|み}に{覚|おぼ}えがない？いや、{今|いま}、{初|はじ}めて{話|はな}したんだが。 // ¿Que no te consta? Claro, te lo acabo de decir.
! {身|み}の{程|ほど}{知|し}らず…？{私|わたし}がかい。 // ¿Que no conozco mis límites…? ¿Yo?
Jefe: もちろんだとも。{返事|へんじ}は{急|いそ}がない。{君|きみ}がこの{町|まち}を{大事|だいじ}にしているのは、{見|み}ていれば{分|わ}かる。 // Faltaría más. No hay prisa. Se nota lo mucho que quieres a este barrio.
> それでは、{最後|さいご}に、{皆|みな}さんで。{言葉|ことば}の{旅|たび}に、{乾杯|かんぱい}。 // Y, para terminar, todos juntos: ¡por el viaje de las palabras! ¡Salud!
? Cierra tus palabras mirando a todos. // {今後|こんご}とも、どうぞよろしくお{願|ねが}いいたします。 // これで{終|お}わりです。{早|はや}く{帰|かえ}ってください。 // {長|なが}い{間|あいだ}、お{世話|せわ}しました。
! もう{少|すこ}しだけ、いてもいいですか…。 // ¿Podemos quedarnos un poquito más…?
! 「お{世話|せわ}になりました」ですね。お{世話|せわ}したのは、{皆|みな}さんのほうです。 // Será «osewa ni narimashita»: quienes le cuidaron fueron ellos.
d {一年|いちねん}{前|まえ}、{私|わたし}は{言葉|ことば}を{探|さが}しに{来|き}た。{見|み}つけたのは、{言葉|ことば}を{待|ま}っていてくれる{人|ひと}たちだった。{旅|たび}は、まだ{続|つづ}く。 // Hace un año vine a buscar palabras. Lo que encontré fue gente dispuesta a esperarlas. El viaje continúa.

@v13 3 shirakawa irori // La casa vacía // Llave de hierro oxidada
i En Shirakawa-gō hay una casa de tejado de paja en la que no vive nadie. La abuela del hogar tiene la llave.
i Has venido a pasar el día a Shirakawa-gō. Detrás de la casa de la abuela hay otra, con el tejado de paja lleno de hierba y las ventanas cerradas. No puedes dejar de mirarla.
> そんなに{気|き}になるかい。あの{家|いえ}は、もう{七年|ななねん}も{誰|だれ}も{住|す}んでいないんだよ。 // ¿Tanto te llama la atención? En esa casa no vive nadie desde hace ya siete años.
o ¿Qué te cuenta de la casa? // Que lleva siete años vacía // Que tiene siete habitaciones // Que la cierran siete meses al año // Que en ella viven siete personas
? Pregunta qué pasó con quienes vivían allí. // {住|す}んでいた{方|かた}は、どうなさったんですか。 // {住|す}んでいた{方|かた}は、どうして{怒|おこ}ったんですか。 // {住|す}んでいる{方|かた}は、どちらにいますか。
! {怒|おこ}ってなんかいないよ。{優|やさ}しい{人|ひと}だった。 // No se enfadó nadie. Era muy buena persona.
! だから、{誰|だれ}も{住|す}んでいないと{言|い}っただろう。 // Ya te he dicho que no vive nadie.
> {私|わたし}の{妹|いもうと}の{家|いえ}でね。{体|からだ}を{悪|わる}くして、{名古屋|なごや}の{息子|むすこ}のところへ{行|い}ったんだ。{冬|ふゆ}の{雪下|ゆきお}ろしが、もうできなくなって。 // Era la casa de mi hermana. Enfermó y se fue a Nagoya, con su hijo. Ya no podía quitar la nieve del tejado en invierno.
o ¿Por qué se marchó su hermana? // No podía ocuparse de la nieve por su salud // Encontró trabajo en Nagoya // Se peleó con su hijo // No le gustaba el pueblo
? Te gustaría verla por dentro. Pídelo con educación. // もしよろしければ、{中|なか}を{見|み}せていただけませんか。 // もしよろしければ、{中|なか}を{見|み}てあげましょうか。 // もしよろしければ、{中|なか}を{見|み}ないでください。
! {見|み}てくれるのかい？{医者|いしゃ}みたいなことを{言|い}うね。 // ¿Que me haces el favor de mirarla? Hablas como un médico.
! {誰|だれ}も{見|み}やしないよ。{変|か}わった{人|ひと}だねえ。 // Si no la mira nadie. Qué persona más rara.
> いいとも。ただし、{床|ゆか}が{古|ふる}いから、{真|ま}ん{中|なか}は{歩|ある}かないで。{柱|はしら}のそばを{通|とお}りなさい。 // Claro que sí. Pero el suelo está viejo: no pises por el centro. Ve pegado a los pilares.
o ¿Por dónde tienes que andar? // Cerca de los pilares // Por el centro de la sala // Por encima de las esteras nuevas // Solo por el pasillo
i Dentro huele a humo antiguo. En el centro hay un hogar apagado y, en un pilar, rayas con fechas: la altura de unos niños.
? Te ha conmovido. Dilo. // {家族|かぞく}の{思|おも}い{出|で}が、{柱|はしら}に{残|のこ}っているんですね。 // {家族|かぞく}の{忘|わす}れ{物|もの}が、{柱|はしら}に{残|のこ}っていますよ。 // {家族|かぞく}の{誰|だれ}かが、{柱|はしら}を{汚|よご}したんですね。
! {忘|わす}れ{物|もの}？{傘|かさ}でもあったかい。 // ¿Algo olvidado? ¿Un paraguas?
! {汚|よご}したんじゃないよ。{大事|だいじ}な{印|しるし}なんだ。 // No lo ensuciaron. Son marcas muy queridas.
> …この{春|はる}、{壊|こわ}すことになっているんだ。{住|す}む{人|ひと}がいなければ、{家|いえ}はすぐに{傷|いた}むからね。 // …Esta primavera la van a derribar. Sin nadie que la habite, una casa se estropea enseguida.
o ¿Qué va a pasar con la casa? // La van a tirar en primavera // La van a vender en primavera // Su hermana volverá en primavera // La van a mover a Nagoya
m Dile que es una pena y que te gustaría hacer algo // もったいないです。 / {私|わたし}に / {何|なに}か / できることは / ありませんか
> ふふ。それなら、まず{一晩|ひとばん}{泊|と}まってごらん。{夜|よる}の{寒|さむ}さを{知|し}ってからでも、{遅|おそ}くないよ。 // Je, je. Pues, para empezar, pasa aquí una noche. Ya decidirás cuando conozcas el frío que hace.
o ¿Qué te propone? // Que duermas una noche antes de decidir // Que vuelvas cuando haga menos frío // Que te lleves la llave a casa // Que hables con su hermana esta noche
d {誰|だれ}もいない{家|いえ}に、まだ{誰|だれ}かの{声|こえ}が{残|のこ}っている{気|き}がした。{今夜|こんや}は{寒|さむ}くて{眠|ねむ}れそうにない。でも、{帰|かえ}りたいとは{思|おも}わなかった。 // En una casa sin nadie me pareció que aún quedaba la voz de alguien. Esta noche hace tanto frío que no creo que duerma. Pero no he tenido ganas de irme.

@v14 3 shirakawa nietonieve // El grifo mudo // Calcetines de lana de Haru
i En la casa vieja no sale agua. Haru, del pueblo, sabe por qué.
i Has pedido unos meses de plazo antes de que derriben la casa, y vienes los fines de semana a limpiarla. Esta mañana, a <b>ocho bajo cero</b>, abres el grifo y no sale <b>nada</b>.
> おはよう！うわ、{顔|かお}が{真|ま}っ{白|しろ}だよ。どうしたの？ // ¡Buenos días! Uy, estás blanco/a. ¿Qué pasa?
? Explica qué le pasa al agua. // {蛇口|じゃぐち}をひねっても、{水|みず}が{出|で}ないんだ。 // {蛇口|じゃぐち}をひねると、{水|みず}が{止|と}まらないんだ。 // {蛇口|じゃぐち}をひねらなくても、{水|みず}が{出|で}るんだ。
! えっ、{水|みず}びたし？{早|はや}く{止|と}めなきゃ！ // ¿Qué? ¿Está todo inundado? ¡Hay que cortarla!
! {便利|べんり}だね…って、それ、{壊|こわ}れてるよ！ // Qué práctico… ¡Oye, eso es que está roto!
> ああ、{凍|こお}ったんだよ。{寝|ね}る{前|まえ}に、{水|みず}を{少|すこ}しだけ{出|だ}しておいた？ // Ah, se ha congelado. ¿Dejaste correr un poco de agua antes de acostarte?
o ¿Qué había que haber hecho anoche? // Dejar salir un hilo de agua // Cerrar bien la llave de paso // Encender el hogar // Tapar el grifo con una toalla
? No lo sabías. Reconócelo. // {知|し}らなかった。{教|おし}えてもらえばよかった。 // {知|し}らなかった。{教|おし}えてあげればよかった。 // {知|し}っていたけど、{教|おし}えなかった。
! {教|おし}えてくれるの？ぼくに？ // ¿Enseñarme tú? ¿A mí?
! ええっ、{知|し}ってたの？ひどいなあ。 // ¿Cómo? ¿Lo sabías? Qué mal.
> {大丈夫|だいじょうぶ}。でも、{熱|あつ}いお{湯|ゆ}をかけちゃだめだよ。{管|くだ}が{割|わ}れるから。タオルを{巻|ま}いて、ぬるいお{湯|ゆ}をゆっくりかけるんだ。 // Tranqui. Pero no le eches agua hirviendo, que revienta la tubería. Envuélvela con una toalla y échale agua tibia despacio.
o ¿Cómo hay que descongelarla? // Con una toalla y agua tibia, despacio // Con agua hirviendo, de golpe // Golpeando la tubería con cuidado // Esperando a que salga el sol
m Pregunta si puede ayudarte, que es la primera vez que lo haces // {初|はじ}めてだから、 / {一緒|いっしょ}に / やって / もらえない？
i Veinte minutos después se oye un «¡clong!» y el agua vuelve. Pero en el suelo hay un charco: una junta pierde.
> あ、ここから{漏|も}れてる。これは、ぼくには{無理|むり}だ。{水道屋|すいどうや}さんに{電話|でんわ}しよう。 // Ah, pierde por aquí. Esto yo no sé arreglarlo. Llamemos al fontanero.
Técnico: はい、{白川|しらかわ}{水道|すいどう}です。 // Shirakawa Fontanería, dígame.
? Llamas tú. ¿Cómo empiezas? // もしもし、{水道|すいどう}の{修理|しゅうり}をお{願|ねが}いしたいのですが。 // もしもし、{水道|すいどう}の{修理|しゅうり}をなさりたいのですが。 // もしもし、{水道|すいどう}の{修理|しゅうり}をしてあげたいのですが。
! はい…？{私|わたし}が{修理|しゅうり}をしたい、と…？まあ、{仕事|しごと}ですから。 // ¿Sí…? ¿Que yo deseo repararlo…? Bueno, es mi trabajo.
! え、うちの{水道|すいどう}は{壊|こわ}れていませんよ。 // ¿Eh? Nuestra fontanería no está rota.
Técnico: {雪|ゆき}で{道|みち}が{混|こ}んでいて、{伺|うかが}えるのは{早|はや}くても{二時|にじ}{過|す}ぎですね。それまで{元栓|もとせん}を{閉|し}めておいてください。 // Con la nieve hay atasco; como muy pronto llegaré pasadas las dos. Hasta entonces, deje cerrada la llave de paso.
o ¿Qué tienes que hacer mientras tanto? // Cerrar la llave de paso // Recoger al técnico a las dos // Dejar correr el agua // Quitar la nieve del camino
> {二時|にじ}まで、うちで{餅|もち}を{焼|や}こうよ。おばあちゃんも{待|ま}ってるよ。 // Hasta las dos, vamos a mi casa a asar mochi. La abuela también te espera.
? Acepta con ganas. // いいの？じゃあ、{遠慮|えんりょ}なくごちそうになるよ。 // いいの？じゃあ、{遠慮|えんりょ}しておくよ。 // いいよ。じゃあ、ごちそうしてあげるよ。
! えー、{来|こ}ないの？{餅|もち}、{嫌|きら}い？ // Jo, ¿no vienes? ¿No te gusta el mochi?
! え、{持|も}ってきてくれるの？うちにもあるよ？ // ¿Lo traes tú? Si en casa hay.
> {去年|きょねん}まで、あの{家|いえ}の{前|まえ}は{暗|くら}くて{怖|こわ}かったんだ。{今|いま}は{電気|でんき}がついてて、ちょっと{嬉|うれ}しいよ。 // Hasta el año pasado me daba miedo pasar por delante de esa casa, tan oscura. Ahora hay luz, y me alegra un poco.
o ¿Por qué se alegra Haru? // Porque en la casa vuelve a haber luz // Porque la casa ya no hace ruido // Porque han puesto farolas // Porque le has traído dulces
d {家|いえ}の{直|なお}し{方|かた}より{先|さき}に、{冬|ふゆ}の{暮|く}らし{方|かた}を{教|おし}わった。{先生|せんせい}は、{私|わたし}よりずっと{年下|としした}だった。 // Antes que a reparar una casa, he aprendido a vivir en invierno. Mi maestro era mucho más joven que yo.

@v15 3 shirakawa lenador // La ronda de saludos // Hacha pequeña, recién afilada
i Si vas a pasar tiempo en el pueblo, toca presentarse. El leñador es el primero de la lista.
i Haru te ha dicho que aquí, quien llega, va <b>casa por casa</b> con un detallito. Llevas diez paquetes de galletas. La primera puerta es la del leñador, que no tiene fama de hablador.
> …{誰|だれ}だ。 // …¿Quién es?
? Preséntate: estás arreglando la casa vacía. // はじめまして。{奥|おく}の{空|あ}き{家|や}を{直|なお}している{者|もの}です。 // はじめまして。{奥|おく}の{空|あ}き{家|や}を{壊|こわ}した{者|もの}です。 // おかえりなさい。{奥|おく}の{空|あ}き{家|や}からです。
! {壊|こわ}した？まだ{建|た}っとるぞ。 // ¿Derribado? Si aún está en pie.
! …ここは{俺|おれ}の{家|いえ}だ。「おかえり」は{俺|おれ}が{言|い}われる{側|がわ}だが…{変|へん}だな。 // …Es mi casa, sí, pero que me lo diga un desconocido… Qué raro.
? Entrégale el detalle con la fórmula habitual. // つまらないものですが、どうぞ。 // すばらしいものですから、どうぞ。 // いらないものですが、どうぞ。
! ほう、{自信|じしん}があるんだな。 // Vaya, qué seguridad.
! いらんものを{持|も}ってきたのか。 // ¿Me traes lo que te sobra?
> …{甘|あま}いものは{食|く}わん。だが、{女房|にょうぼう}が{喜|よろこ}ぶ。ありがとよ。 // …Yo no como dulces. Pero a mi mujer le gustarán. Gracias.
o ¿Qué hará con las galletas? // Dárselas a su mujer // Devolvértelas // Comérselas luego // Repartirlas en el pueblo
> {村|むら}にはな、{決|き}まりがある。ごみは{火曜|かよう}と{金曜|きんよう}、{朝|あさ}{八時|はちじ}まで。{前|まえ}の{晩|ばん}に{出|だ}すな。{猿|さる}が{来|く}る。 // En el pueblo hay normas. La basura, martes y viernes, antes de las ocho. No la saques la víspera: vienen los monos.
o ¿Por qué no se puede sacar la basura la noche antes? // Porque atrae a los monos // Porque la cubre la nieve // Porque el camión pasa a las ocho de la tarde // Porque molesta a los turistas
? Asegúrate de haberlo entendido. // {火曜|かよう}と{金曜|きんよう}の{朝|あさ}に{出|だ}せばいいんですね。 // {火曜|かよう}と{金曜|きんよう}の{夜|よる}に{出|だ}せばいいんですね。 // {火曜|かよう}か{金曜|きんよう}に{猿|さる}を{出|だ}せばいいんですね。
! {夜|よる}はだめだと{言|い}ったろう。 // Te he dicho que por la noche no.
! …{猿|さる}は{勝手|かって}に{出|で}る。 // …Los monos salen solos.
> それから、{来月|らいげつ}の{第一|だいいち}{日曜|にちよう}は、{村|むら}{総出|そうで}で{水路|すいろ}の{掃除|そうじ}だ。{出|で}られるか。 // Y el primer domingo del mes que viene, todo el pueblo limpia los canales. ¿Podrás venir?
o ¿Qué se hace ese domingo? // Limpiar los canales entre todos // Limpiar las casas vacías // Cortar leña para el pueblo // Celebrar una fiesta junto al canal
m Dile que irás sin falta y que si necesitas llevar algo // {必|かなら}ず{行|い}きます。 / {何|なに}か / {持|も}っていく / {物|もの}は / ありますか
> {長靴|ながぐつ}だけでいい。{道具|どうぐ}は{貸|か}してやる。…{日本語|にほんご}、{誰|だれ}に{習|なら}った。 // Con unas botas basta. Las herramientas te las presto. …¿Quién te ha enseñado japonés?
? Responde con modestia y sinceridad. // {色々|いろいろ}な{人|ひと}に{教|おし}わりました。まだ{勉強中|べんきょうちゅう}です。 // {誰|だれ}にも{教|おし}わりませんでした。{簡単|かんたん}ですから。 // {色々|いろいろ}な{人|ひと}に{教|おし}えました。もう{先生|せんせい}です。
! {簡単|かんたん}か。なら、{俺|おれ}の{方言|ほうげん}も{分|わ}かるな。 // ¿Fácil? Entonces entenderás también mi dialecto.
! {先生|せんせい}か。じゃあ、{孫|まご}の{宿題|しゅくだい}を{頼|たの}む。 // ¿Profe? Pues ayuda a mi nieto con los deberes.
> …{薪|まき}、{足|た}りてるか。{後|あと}で{一束|ひとたば}、{置|お}いといてやる。{礼|れい}はいらん。 // …¿Tienes bastante leña? Luego te dejo un haz. No hace falta que me lo agradezcas.
o ¿Qué va a hacer el leñador? // Dejarte leña sin pedir nada // Venderte leña barata // Pedirte leña prestada // Enseñarte a cortar leña
d {十軒|じゅっけん}{回|まわ}って、クッキーは{全部|ぜんぶ}なくなった。その{代|か}わり、{大根|だいこん}が{三本|さんぼん}と、{薪|まき}が{一束|ひとたば}、{玄関|げんかん}に{置|お}いてあった。 // Visité diez casas y me quedé sin galletas. A cambio, en la entrada había tres nabos y un haz de leña.

@v16 4 shirakawa techador // Cuarenta toneladas de paja // Aguja de techador
i El tejado tiene que cambiarse. El techador de Shirakawa-gō viene a dar su diagnóstico.
i El agua y el hogar ya funcionan, pero el tejado gotea. El techador lleva media hora arriba, callado, metiendo la mano entre la paja.
> {結論|けつろん}から{言|い}うと、{北側|きたがわ}はもう{限界|げんかい}です。{南側|みなみがわ}は、{手入|てい}れをすれば、あと{五年|ごねん}は{持|も}つでしょう。 // Empezaré por la conclusión: el lado norte ya no da más de sí. El sur, con cuidados, aguantará otros cinco años.
o ¿En qué estado está el tejado? // El norte hay que cambiarlo ya; el sur aguanta // El sur hay que cambiarlo ya; el norte aguanta // Los dos lados aguantan cinco años // Ninguno de los dos tiene arreglo
? Pregunta cuánto costaría, sin sonar brusco. // {差|さ}し{支|つか}えなければ、{費用|ひよう}の{目安|めやす}を{教|おし}えていただけますか。 // {差|さ}し{支|つか}えなければ、{費用|ひよう}を{払|はら}っていただけますか。 // で、{結局|けっきょく}いくら{取|と}るつもりですか。
! {私|わたし}が…{払|はら}うんですか。それは{差|さ}し{支|つか}えますね。 // ¿Que pague… yo? Pues sí que hay inconveniente.
! {取|と}る、とは{人聞|ひとぎ}きの{悪|わる}い。{職人|しょくにん}の{手間賃|てまちん}ですよ。 // «Sacarle», dice; qué mal suena. Es el jornal de un oficio.
> {業者|ぎょうしゃ}に{全部|ぜんぶ}{任|まか}せれば、{片側|かたがわ}だけで{一千万|いっせんまん}はくだりません。ただ、{昔|むかし}ながらの「{結|ゆい}」でやれば、{話|はなし}は{別|べつ}です。 // Si se encarga todo a una empresa, solo un lado no baja de los diez millones. Pero si se hace con el «yui» de siempre, la cosa cambia.
o ¿Cuánto costaría hacerlo con una empresa? // Diez millones o más, solo un lado // Diez millones como mucho, los dos lados // Un millón por cada lado // Menos de diez millones, un solo lado
? No conoces bien esa palabra. Pregunta. // {恐|おそ}れ{入|い}りますが、「{結|ゆい}」とはどういう{仕組|しく}みなのでしょうか。 // {恐|おそ}れ{入|い}りますが、「{結|ゆい}」さんはどちらにお{住|す}まいでしょうか。 // 「{結|ゆい}」なら{知|し}っています。{髪|かみ}を{結|ゆ}うことですね。
! {人|ひと}の{名前|なまえ}ではありませんよ。まあ、いれば{便利|べんり}ですが。 // No es el nombre de nadie. Aunque, de existir, sería muy útil.
! {髪|かみ}…。{屋根|やね}の{髪|かみ}と{言|い}えなくもないですが。 // El pelo… Bueno, la paja es como el pelo del tejado.
> {互|たが}いに{労力|ろうりょく}を{貸|か}し{合|あ}うことです。{今年|ことし}うちの{屋根|やね}を{手伝|てつだ}ってもらったら、{来年|らいねん}は{相手|あいて}の{屋根|やね}に{行|い}く。お{金|かね}ではなく、{汗|あせ}で{返|かえ}すわけです。 // Es prestarse trabajo unos a otros. Si este año me ayudan con mi tejado, el año que viene voy yo al suyo. No se paga con dinero, sino con sudor.
o ¿Cómo se devuelve la ayuda en el «yui»? // Trabajando luego para los demás // Pagando un poco cada año // Regalando paja al pueblo // Dejando dormir gente en casa
m Di que, puesto que te ayudan, tú también ayudarás siempre que haga falta // {助|たす}けていただく{以上|いじょう}、 / {私|わたし}も / {必要|ひつよう}な{時|とき}は / いつでも / {駆|か}けつけます
> その{言葉|ことば}、{忘|わす}れませんよ。ただし、{人|ひと}が{二百人|にひゃくにん}は{要|い}ります。{村|むら}だけでは、{到底|とうてい}{足|た}りません。 // No olvidaré esas palabras. Eso sí, hacen falta unas doscientas personas. Solo con el pueblo no llegamos ni de lejos.
o ¿Cuál es el problema? // Que no hay gente suficiente en el pueblo // Que no queda paja en la zona // Que faltan doscientos mil yenes // Que el pueblo no quiere ayudar
? Propón buscar voluntarios fuera. // ボランティアを{全国|ぜんこく}から{募|つの}ってみるというのはいかがでしょう。 // ボランティアを{全国|ぜんこく}に{断|ことわ}ってみるというのはいかがでしょう。 // ボランティアは{全国|ぜんこく}にいるのだから、{来|く}るべきです。
! {断|ことわ}る{前|まえ}に、まず{来|き}てもらわないと。 // Antes de rechazarlos, tendrían que venir.
! 「べき」で{人|ひと}は{動|うご}きません。{雪|ゆき}と{同|おな}じです。 // A la gente no la mueve un «deberían». Es como la nieve.
> {面白|おもしろ}い。{素人|しろうと}でも、{縄|なわ}を{運|はこ}ぶことはできます。{募集|ぼしゅう}の{文章|ぶんしょう}は、あなたが{書|か}いてください。{私|わたし}が{書|か}くと、{怖|こわ}がられますので。 // Interesante. Hasta quien no sabe puede acarrear cuerda. El anuncio escríbalo usted: si lo escribo yo, la gente se asusta.
f {募集|ぼしゅう}{人数|にんずう} // {二百名|にひゃくめい}{程度|ていど} // {二十名|にじゅうめい}{以内|いない} // {二名|にめい} // {制限|せいげん}なし // Cuánta gente ha dicho que hace falta
f {作業|さぎょう}{内容|ないよう} // {茅葺|かやぶ}き{屋根|やね}の{葺|ふ}き{替|か}え // {庭木|にわき}の{植|う}え{替|か}え // {雪|ゆき}だるま{作|づく}り // {旧家|きゅうか}の{解体|かいたい} // En qué consiste el trabajo
f {経験|けいけん} // {不問|ふもん} // {五年|ごねん}{以上|いじょう} // {要|よう}{資格|しかく} // {職人|しょくにん}のみ // Si hace falta experiencia
d {屋根|やね}は、{一人|ひとり}では{葺|ふ}けない。{考|かんが}えてみれば、この{国|くに}に{来|き}てから、{一人|ひとり}でできたことなど、{一|ひと}つもなかった。 // Un tejado no se puede cubrir en solitario. Pensándolo bien, desde que llegué a este país no he hecho nada yo solo/a.

@v17 4 nara carpintera // La viga que canta // Cuña de ciprés
i Un pilar de la casa está podrido por abajo. En Nara trabaja una carpintera de templos que sabe injertar madera.
i El techador te ha dado un nombre: «Si ella dice que no, es que no». La carpintera ni levanta la vista del cepillo.
> {民家|みんか}は{専門外|せんもんがい}です。{再来年|さらいねん}まで、{寺|てら}の{仕事|しごと}で{埋|う}まっておりますので。 // Las casas no son mi especialidad. Y hasta dentro de dos años estoy completa con trabajos de templos.
o ¿Qué dos razones da para negarse? // No es su especialidad y no tiene hueco // No le interesa y es muy caro // Está lejos y no tiene herramientas // Está enferma y se jubila pronto
? No te rindas, pero respeta su tiempo. // お{忙|いそが}しいことは{重々|じゅうじゅう}{承知|しょうち}しておりますが、{写真|しゃしん}だけでもご{覧|らん}いただけませんか。 // お{忙|いそが}しいはずがありません。{写真|しゃしん}だけでもご{覧|らん}ください。 // お{忙|いそが}しいようですので、{写真|しゃしん}は{持|も}って{帰|かえ}ります。
! …{私|わたし}の{予定|よてい}を、どうしてあなたがご{存|ぞん}じなんです。 // …¿Y cómo sabe usted qué agenda tengo yo?
! そうですか。では、お{気|き}をつけて。 // Ya. Pues vaya con cuidado.
> …この{柱|はしら}、{栗|くり}ですね。{根元|ねもと}だけが{腐|くさ}っている。{上|うえ}は、まだ{生|い}きていますよ。 // …Este pilar es de castaño. Solo está podrida la base. Arriba sigue vivo.
o ¿Qué ve en la foto? // Que solo está mal la parte de abajo // Que el pilar entero está podrido // Que la madera es de ciprés nuevo // Que está mal la parte de arriba
? Pregunta si se puede salvar sin cambiarlo entero. // {丸|まる}ごと{取|と}り{替|か}えずに{済|す}む{方法|ほうほう}はありますか。 // {丸|まる}ごと{取|と}り{替|か}えずに{済|す}むわけがありませんよね。 // {丸|まる}ごと{取|と}り{替|か}えないと、{気|き}が{済|す}みません。
! やる{前|まえ}から{決|き}めつけるなら、{聞|き}かないでください。 // Si ya lo da por hecho, no me pregunte.
! {気|き}が{済|す}むかどうかで、{木|き}を{切|き}られては{困|こま}ります。 // No se tala un árbol para quedarse uno a gusto.
> 「{根継|ねつ}ぎ」といって、{悪|わる}い{部分|ぶぶん}だけを{切|き}り、{新|あたら}しい{木|き}を{組|く}んで{継|つ}ぎます。{釘|くぎ}は{一本|いっぽん}も{使|つか}いません。 // Se llama «netsugi»: se corta solo la parte mala y se ensambla madera nueva. No se usa ni un clavo.
o ¿En qué consiste el «netsugi»? // Sustituir solo la base, ensamblando madera // Cubrir el pilar con madera nueva // Clavar un refuerzo a cada lado // Darle la vuelta al pilar
i En la última foto se ven las rayas con la altura de los niños. Ella se queda mirándola mucho rato.
> この{印|しるし}…。うちの{実家|じっか}の{柱|はしら}にもありました。{建|た}て{替|か}えの{時|とき}、{父|ちち}が{捨|す}ててしまいましてね。 // Estas marcas… También las había en casa de mis padres. Cuando la reconstruyeron, mi padre tiró el pilar.
? Responde a lo que te ha contado, sin aprovecharte. // それは、お{辛|つら}かったでしょうね。 // それなら、{引|ひ}き{受|う}けてくれますよね。 // それは、{捨|す}てて{正解|せいかい}でしたね。
! …{泣|な}き{落|お}としは、{嫌|きら}いです。 // …No me gusta que me ablanden con pena.
! …お{帰|かえ}りください。 // …Haga el favor de marcharse.
> {昔|むかし}の{話|はなし}です。…{盆休|ぼんやす}みの{四日間|よっかかん}だけなら、{体|からだ}が{空|あ}きます。{弟子|でし}を{一人|ひとり}、{連|つ}れて{行|い}っても{構|かま}いませんか。 // Son cosas de antes. …Solo los cuatro días del Obon tengo libres. ¿Le importa que lleve a un aprendiz?
o ¿Cuándo podría ir? // Los cuatro días de vacaciones de Obon // Dentro de dos años // Cuatro semanas en verano // El día cuatro de cada mes
m Dile que no tienes palabras para agradecérselo // {何|なん}と / お{礼|れい}を / {申|もう}し{上|あ}げて / よいか / {分|わ}かりません
> お{礼|れい}は{結構|けっこう}。その{代|か}わり、{作業中|さぎょうちゅう}は{静|しず}かに。{木|き}の{音|おと}が{聞|き}こえなくなりますから。 // No hace falta. A cambio, silencio mientras trabajo: si no, no oigo la madera.
o ¿Qué te pide? // Que no haya ruido mientras trabaja // Que le pagues por adelantado // Que pongas música suave // Que no mires cómo lo hace
d {黙|だま}ることも、{言葉|ことば}の{一|ひと}つだと{知|し}った。{鉋|かんな}の{音|おと}がやんだとき、{彼女|かのじょ}は{柱|はしら}を{二回|にかい}{叩|たた}いて、「{歌|うた}っていますよ」と{言|い}った。 // He aprendido que callar también es hablar. Cuando cesó el cepillo, ella dio dos golpecitos al pilar y dijo: «Está cantando».

@v18 4 takayama sakeya // El impreso de las catorce casillas // Botella de sake sin etiqueta
i Hay una ayuda pública para casas antiguas. El bodeguero de Takayama preside la asociación y sabe cómo se pide.
i Las cuerdas y la madera cuestan dinero. El bodeguero ha conseguido una cita en la ventanilla de patrimonio, y te acompaña. El plazo acaba <b>este viernes</b>.
> {役所|やくしょ}の{書類|しょるい}は{酒|さけ}と{同|おな}じでね。{急|いそ}いで{造|つく}ると、{必|かなら}ず{失敗|しっぱい}する。{落|お}ち{着|つ}いていきましょう。 // Los papeles son como el sake: si se hacen con prisas, salen mal seguro. Vayamos con calma.
Encargada: {古民家|こみんか}{再生|さいせい}{補助金|ほじょきん}のご{相談|そうだん}ですね。{対象|たいしょう}となるのは、{築|ちく}{五十年|ごじゅうねん}{以上|いじょう}で、{完成後|かんせいご}に{公開|こうかい}される{建物|たてもの}に{限|かぎ}ります。 // Viene por la ayuda para recuperar casas antiguas, ¿verdad? Solo se concede a edificios de más de cincuenta años que se abran al público al terminar.
o ¿Qué dos condiciones hay? // Más de 50 años y abrirse al público // Más de 50 años y estar habitada // Menos de 50 años y ser de madera // Más de 15 años y abrirse al público
? La casa tiene unos 180 años. Explica que cumple los requisitos. // {築|ちく}およそ{百八十年|ひゃくはちじゅうねん}ですので、{条件|じょうけん}は{満|み}たしているかと{存|ぞん}じます。 // {築|ちく}およそ{百八十年|ひゃくはちじゅうねん}ですので、{条件|じょうけん}は{外|はず}れているかと{存|ぞん}じます。 // {築|ちく}およそ{百八十年|ひゃくはちじゅうねん}ですので、{条件|じょうけん}を{変|か}えてくださるかと{存|ぞん}じます。
! {外|はず}れて…はいないと{思|おも}いますよ？{五十年|ごじゅうねん}{以上|いじょう}ですから。 // Pues… yo diría que sí las cumple. Son más de cincuenta.
! {条件|じょうけん}は、{私|わたし}どもの{一存|いちぞん}では{変|か}えられません。 // Las condiciones no podemos cambiarlas por nuestra cuenta.
Encargada: {承知|しょうち}しました。{完成後|かんせいご}は、どのようにご{活用|かつよう}になるご{予定|よてい}ですか。{個人|こじん}の{別荘|べっそう}ですと、{対象外|たいしょうがい}になります。 // De acuerdo. ¿Qué uso le dará una vez terminada? Si es una casa de vacaciones particular, queda excluida.
o ¿Qué uso dejaría fuera la solicitud? // Que fuera una segunda residencia privada // Que fuera un museo del pueblo // Que se usara solo en verano // Que vivieran en ella varias familias
i No lo habías pensado en voz alta hasta ahora. Recuerdas a Haru haciendo los deberes junto al hogar, y a los excursionistas que no entienden los carteles.
? Di para qué será la casa. // {言葉|ことば}を{学|まな}ぶ{人|ひと}と{村|むら}の{人|ひと}が{集|つど}う{場所|ばしょ}にするつもりです。 // {言葉|ことば}を{学|まな}ぶ{人|ひと}が{村|むら}の{人|ひと}を{避|さ}ける{場所|ばしょ}にするつもりです。 // {言葉|ことば}を{売|う}る{人|ひと}に、{村|むら}ごと{貸|か}すつもりです。
! {避|さ}ける…？それは、{公開|こうかい}とは{言|い}いにくいですね。 // ¿Que los evite…? Eso cuesta llamarlo «abierto al público».
! {村|むら}は…{貸|か}し{出|だ}しの{対象外|たいしょうがい}です。 // El pueblo… no está disponible para alquiler.
> ほう…。{初|はじ}めて{聞|き}いたな。いい{顔|かお}で{言|い}うじゃないか。 // Vaya… Primera noticia. Y qué cara más buena has puesto al decirlo.
f {建物|たてもの}の{種別|しゅべつ} // {古民家|こみんか} // {寺院|じいん} // {新築|しんちく} // {倉庫|そうこ} // Qué tipo de edificio es
f {築年数|ちくねんすう} // {約|やく}{百八十年|ひゃくはちじゅうねん} // {約|やく}{八十年|はちじゅうねん} // {約|やく}{十八年|じゅうはちねん} // {不明|ふめい} // Los años que tiene
f {活用|かつよう}{方法|ほうほう} // {交流|こうりゅう}{施設|しせつ}として{公開|こうかい} // {個人|こじん}の{別荘|べっそう} // {駐車場|ちゅうしゃじょう}に{転用|てんよう} // {未定|みてい} // Para qué servirá
f {着工|ちゃっこう}{予定|よてい} // {交付|こうふ}{決定後|けっていご} // {申請前|しんせいまえ} // {完成後|かんせいご} // {工事済|こうじず}み // Las obras no pueden empezar antes de que aprueben la ayuda
Encargada: {一点|いってん}だけ。{見積書|みつもりしょ}が{一社分|いっしゃぶん}しかございません。{二社|にしゃ}{以上|いじょう}のものが{必要|ひつよう}ですので、{金曜|きんよう}の{五時|ごじ}までにお{持|も}ちいただけますか。 // Solo una cosa: trae presupuesto de una sola empresa. Hacen falta dos o más. ¿Podría traerlo antes del viernes a las cinco?
o ¿Qué falta? // Otro presupuesto, antes del viernes a las cinco // Dos firmas más, antes del viernes // Cambiar de empresa antes de las cinco // Una foto de la casa por dentro
m Di que, aunque cueste, lo traerás a tiempo // {何|なん}としてでも、 / {期限|きげん}までに / {揃|そろ}えて / お{持|も}ち / いたします
> {木材屋|もくざいや}なら、{俺|おれ}の{同級生|どうきゅうせい}がいる。{今夜|こんや}、{一杯|いっぱい}やりながら{頼|たの}んでみよう。…いや、{先|さき}に{頼|たの}んでから{一杯|いっぱい}だな。 // Uno de mi clase tiene un almacén de madera. Esta noche se lo pido tomando algo. …No: primero se lo pido, y luego tomamos algo.
o ¿Qué va a hacer primero? // Pedirle el presupuesto a su amigo // Tomar una copa con su amigo // Comprar la madera él mismo // Llamar otra vez a la ventanilla
d {十四|じゅうよん}の{欄|らん}を{埋|う}めながら、{自分|じぶん}が{何|なに}をしたいのか、{初|はじ}めて{分|わ}かった。{書類|しょるい}も、{捨|す}てたものではない。 // Rellenando catorce casillas supe por primera vez qué quería hacer. También los papeles tienen lo suyo.

@v19 5 shirakawa lenador // La voz en contra // Acta de la asamblea, con tu sello
i El pueblo se reúne para votar si acepta el proyecto. El leñador te avisa: no todos están a favor.
i Ha llegado la aprobación de la ayuda, pero el pueblo tiene la última palabra. En la asamblea, veinte personas sentadas en el tatami. El leñador, a tu lado, mira al suelo.
> {先|さき}に{言|い}っておく。{俺|おれ}は{賛成|さんせい}だが、{区長|くちょう}は{渋|しぶ}い{顔|かお}をしとる。{十年|じゅうねん}{前|まえ}に、{痛|いた}い{目|め}に{遭|あ}っとるからな。 // Te lo digo de antemano: yo estoy a favor, pero el alcalde pone mala cara. Hace diez años salimos escaldados.
o ¿Por qué recela el alcalde? // Por una mala experiencia hace diez años // Porque el leñador se opone // Porque no ha leído el proyecto // Porque quiere la casa para él
Alcalde: {率直|そっちょく}に{申|もう}します。よそから{来|き}た{方|かた}が{夢|ゆめ}を{語|かた}り、{三年|さんねん}もせずに{去|さ}っていく。{残|のこ}された{建物|たてもの}の{始末|しまつ}をしたのは、いつも{我々|われわれ}でした。 // Seré franco. Viene alguien de fuera, habla de sus sueños y en menos de tres años se marcha. Y quienes nos hemos hecho cargo de lo que dejan hemos sido siempre nosotros.
o ¿Cuál es su verdadera objeción? // Que los de fuera se van y el pueblo carga con lo que queda // Que los de fuera hablan demasiado alto // Que el edificio tardará tres años en acabarse // Que el pueblo no tiene sueños propios
? Empieza reconociendo su preocupación, sin defenderte. // ご{懸念|けねん}はもっともです。{同|おな}じ{立場|たちば}なら、{私|わたし}も{同|おな}じことを{申|もう}し{上|あ}げたと{思|おも}います。 // ご{懸念|けねん}には{及|およ}びません。{同|おな}じ{立場|たちば}でも、{私|わたし}なら{信|しん}じたと{思|おも}います。 // ご{懸念|けねん}は{存|ぞん}じません。{前|まえ}の{方|かた}に{仰|おっしゃ}ってください。
! {及|およ}びません、ですか。{前|まえ}の{方|かた}も、{同|おな}じ{言葉|ことば}をお{使|つか}いでした。 // «No hay de qué preocuparse»… El anterior usó las mismas palabras.
! …その{前|まえ}の{方|かた}の{電話|でんわ}が、もう{繋|つな}がらんのです。 // …Es que el teléfono del anterior ya no da señal.
? Propón una garantía concreta. // {万一|まんいち}{私|わたし}が{離|はな}れることになっても{運営|うんえい}が{続|つづ}くよう、{村|むら}との{共同|きょうどう}{名義|めいぎ}にさせていただきたく{存|ぞん}じます。 // {万一|まんいち}{私|わたし}が{離|はな}れることになったら、その{時|とき}はその{時|とき}で{考|かんが}えさせていただきたく{存|ぞん}じます。 // {万一|まんいち}{村|むら}の{方々|かたがた}が{離|はな}れることになっても、{私|わたし}は{一向|いっこう}に{構|かま}いません。
! その{時|とき}では{遅|おそ}いと、{申|もう}し{上|あ}げているのです。 // Precisamente lo que digo es que entonces ya es tarde.
! …{我々|われわれ}は、{四百年|よんひゃくねん}{離|はな}れておりませんが。 // …Nosotros llevamos cuatrocientos años sin marcharnos.
Alcalde: {共同|きょうどう}{名義|めいぎ}…。つまり、{手放|てばな}せなくなるのは、あなたのほうも{同|おな}じだと。 // A nombre de los dos… Es decir, que usted tampoco podría desentenderse.
m Di que no es cuestión de si te vas o te quedas, sino de dejar algo que dure sin ti // {去|さ}るか{残|のこ}るか / ではなく、 / {私|わたし}がいなくても / {続|つづ}く{形|かたち}を / {残|のこ}したいのです
Abuela del hogar: {私|わたし}からも{一言|ひとこと}。{妹|いもうと}が{電話|でんわ}で{泣|な}いておりました。{嬉|うれ}しくて、ですよ。{灯|あか}りがついたと{聞|き}いてね。 // Yo también quiero decir algo. Mi hermana lloraba por teléfono. De alegría: por saber que hay luz en la casa.
o ¿Por qué lloraba la hermana? // De alegría, porque la casa vuelve a tener luz // De pena, porque van a cambiar la casa // De enfado, porque nadie le preguntó // De nervios, porque quiere volver ya
Alcalde: {採決|さいけつ}の{前|まえ}に、{条件|じょうけん}を{一|ひと}つ。{年|ねん}に{一度|いちど}、{収支|しゅうし}と{活動|かつどう}を{寄|よ}り{合|あ}いで{報告|ほうこく}していただく。{包|つつ}み{隠|かく}さず、です。 // Antes de votar, una condición: una vez al año informará a la asamblea de las cuentas y las actividades. Sin ocultar nada.
o ¿Qué condición pone? // Rendir cuentas ante la asamblea cada año // Pagar una cuota anual al pueblo // Vivir en el pueblo todo el año // Hacer una asamblea al mes
? Acepta la condición de buen grado. // {異存|いぞん}はございません。むしろ、こちらからお{願|ねが}いしたいくらいです。 // {異存|いぞん}がございます。むしろ、そちらからお{願|ねが}いされたいくらいです。 // {依存|いぞん}しております。いつまでもお{願|ねが}いしたいくらいです。
! {異存|いぞん}が…おありで。では、{採決|さいけつ}は{見送|みおく}りますか。 // ¿Que tiene… objeciones? ¿Aplazamos entonces la votación?
! {依存|いぞん}されては{困|こま}りますな。{自立|じりつ}していただかないと。 // No nos conviene que dependa de nosotros; tendrá que valerse por sí.
Alcalde: では、{賛成|さんせい}の{方|かた}は{挙手|きょしゅ}を。…{十九|じゅうく}。{反対|はんたい}、なし。{私|わたし}ですか？{議長|ぎちょう}は{手|て}を{挙|あ}げんのです。だが、{心|こころ}は{挙|あ}げておりますよ。 // Quienes estén a favor, que levanten la mano. …Diecinueve. En contra, nadie. ¿Yo? El que preside no vota. Pero, por dentro, la tengo levantada.
o ¿Qué ha hecho el alcalde? // No ha votado por presidir, pero está a favor // Ha votado en contra en silencio // Se ha abstenido porque duda // Ha votado el primero a favor
> …な。{言|い}った{通|とお}り、{渋|しぶ}い{顔|かお}だったろう。あれは、{嬉|うれ}しい{時|とき}の{顔|かお}だ。 // …¿Ves? Mala cara, ya te lo dije. Es la que pone cuando está contento.
d {反対|はんたい}の{声|こえ}とは、{扉|とびら}ではなく、{窓|まど}なのかもしれない。{覗|のぞ}いてみれば、その{向|む}こうには、{傷|きず}ついた{誰|だれ}かの{歳月|さいげつ}がある。 // Quizá una voz en contra no sea una puerta cerrada, sino una ventana. Si te asomas, al otro lado están los años de alguien a quien hicieron daño.

@v20 5 odaiba tele // Lo que usted no dijo // Ejemplar corregido
i Un programa ha hablado de la casa… y ha contado algo que no es verdad. El regidor está en los estudios de Odaiba.
i Un reportaje ha titulado: «<b>Un extranjero salva un pueblo moribundo</b>». En Shirakawa nadie ha dicho nada, y ese silencio pesa. Vas a la cadena a pedir una corrección.
> {先日|せんじつ}の{特集|とくしゅう}、{大変|たいへん}な{反響|はんきょう}でしたよ！{視聴率|しちょうりつ}も{上々|じょうじょう}で。{今日|きょう}はその{御礼|おれい}に？ // ¡Qué repercusión tuvo el reportaje! Y la audiencia, excelente. ¿Viene a darnos las gracias?
? Plantea el motivo con firmeza y cortesía. // {取|と}り{上|あ}げていただいたことには{感謝|かんしゃ}しておりますが、{事実|じじつ}と{異|こと}なる{点|てん}がございまして、{伺|うかが}いました。 // {取|と}り{上|あ}げていただいたことには{感謝|かんしゃ}しておりますので、{事実|じじつ}と{異|こと}なる{点|てん}は{目|め}をつぶります。 // {取|と}り{上|あ}げられて{迷惑|めいわく}しております。{責任者|せきにんしゃ}を{出|だ}していただけますか。
! それは{助|たす}かります！では、{続編|ぞくへん}もこの{調子|ちょうし}で！ // ¡Qué alivio! ¡Pues la segunda parte, en la misma línea!
! ま、まあ、{落|お}ち{着|つ}いて…。{警備|けいび}を{呼|よ}ぶようなことには…。 // Ca-calma… No lleguemos a tener que llamar a seguridad…
> {事実|じじつ}と{異|こと}なる…。「{瀕死|ひんし}の{村|むら}」は、{確|たし}かに{演出|えんしゅつ}が{過|す}ぎたかもしれません。しかし、{嘘|うそ}とまでは{言|い}えないのでは？ // ¿Que no se ajusta a los hechos? Lo de «pueblo moribundo» quizá fue cargar las tintas. Pero tanto como mentira…
o ¿Cuál es su postura? // Admite que exageró, pero no que mintiera // Admite que mintió y se disculpa // Niega haber usado esa expresión // Echa la culpa al pueblo
? Explica por qué importa, desde el punto de vista del pueblo. // {言葉|ことば}の{綾|あや}では{済|す}まないのです。{四百年|よんひゃくねん}{守|まも}り{続|つづ}けてきた{方々|かたがた}の{歩|あゆ}みを、{無|な}かったことにしてしまいますから。 // {言葉|ことば}の{綾|あや}で{済|す}む{話|はなし}です。{四百年|よんひゃくねん}も{経|た}てば、{皆|みな}さんお{忘|わす}れになりますから。 // {言葉|ことば}が{足|た}りないのです。「{完全|かんぜん}に{滅|ほろ}びた」とお{書|か}きになるべきでした。
! {四百年|よんひゃくねん}は、さすがに{待|ま}てませんね…。 // Hombre, cuatrocientos años no podemos esperar…
! そ、それは、もっとまずいのでは…。 // E-eso sería todavía peor, ¿no?
> …なるほど。「{救|すく}った」という{言|い}い{方|かた}が、{救|すく}われた{側|がわ}を{作|つく}ってしまう、と。 // …Ya entiendo. Al decir «salvó», fabricamos a unos salvados.
o ¿Qué ha comprendido? // Que hablar de un salvador rebaja a los demás // Que el pueblo no quería que lo salvaran // Que hay que nombrar a más salvadores // Que la palabra «salvar» está mal escrita
? Sugiere cómo debería contarse. // {主語|しゅご}を「{私|わたし}」ではなく、「{村|むら}」に{改|あらた}めていただければ{幸|さいわ}いです。 // {主語|しゅご}を「{村|むら}」ではなく、「{私|わたし}」に{改|あらた}めていただければ{幸|さいわ}いです。 // {主語|しゅご}は{要|い}りません。{日本語|にほんご}ですから。
! あれ、{元|もと}から「あなた」が{主語|しゅご}でしたが…。 // Anda, si ya era usted el sujeto…
! {省|はぶ}いたら、{誰|だれ}が{何|なに}をしたのか{分|わ}からない{番組|ばんぐみ}になりますよ。 // Si lo quitamos, será un programa en el que no se sabe quién hizo qué.
m Di que tú solo eres una más de las muchas manos // {私|わたし}は / {数|かず}ある{手|て}の / {一|ひと}つに / {過|す}ぎないの / ですから
> {承知|しょうち}しました。{来週|らいしゅう}の{放送|ほうそう}で{訂正|ていせい}いたします。{併|あわ}せて、{村|むら}の{方々|かたがた}ご{自身|じしん}の{声|こえ}を{収|おさ}めた{短|みじか}い{映像|えいぞう}を、{改|あらた}めて{撮|と}らせていただけないでしょうか。 // Entendido. Lo corregiremos en la emisión de la semana que viene. Y, además, ¿nos dejarían grabar una pieza breve con las voces de la propia gente del pueblo?
o ¿Qué dos cosas ofrece? // Corregirlo y grabar a la gente del pueblo // Corregirlo y pagar una compensación // Repetir el reportaje y entrevistarte otra vez // Retirar el vídeo y cerrar el caso
? No puedes decidirlo en solitario. // {私|わたし}の{一存|いちぞん}では{決|き}めかねますので、{寄|よ}り{合|あ}いに{諮|はか}った{上|うえ}でお{返事|へんじ}いたします。 // {私|わたし}の{一存|いちぞん}で{決|き}めますので、{寄|よ}り{合|あ}いには{黙|だま}っておいてください。 // {私|わたし}には{関係|かんけい}がありませんので、{勝手|かって}に{撮|と}ってください。
! …それは、{先程|さきほど}のお{話|はなし}と{矛盾|むじゅん}しませんか。 // …¿Eso no contradice lo que acaba de decirme?
! {関係|かんけい}が…ない？ここまでいらして？ // ¿Que no tiene… que ver con usted? ¿Después de venir hasta aquí?
> {楽|たの}しみにお{待|ま}ちします。…{正直|しょうじき}、{怒鳴|どな}られるかと{身構|みがま}えておりました。{静|しず}かに{言|い}われるほうが、{堪|こた}えますね。 // Lo espero con ganas. …La verdad, venía preparado para que me gritaran. Dicho con calma cala más.
o ¿Qué le ha impresionado? // Que se lo dijeras con calma // Que le gritaras sin motivo // Que le trajeras un regalo // Que no le pidieras nada
d {翌週|よくしゅう}の{題名|だいめい}は、「{村|むら}が{灯|とも}した{明|あ}かり」。{私|わたし}の{名|な}は、{最後|さいご}に{小|ちい}さく{流|なが}れた。それを{見|み}て、{初|はじ}めて、{村|むら}の{一員|いちいん}になれた{気|き}がした。 // El título de la semana siguiente fue «La luz que encendió un pueblo». Mi nombre pasó al final, en pequeño. Al verlo sentí, por primera vez, que era del pueblo.

@v21 5 shirakawa irori // La raya nueva // Una raya en el pilar, con tu nombre
i La casa está lista. La abuela del hogar te espera en Shirakawa-gō: hoy se enciende el fuego.
i Doscientas personas pasaron la paja de mano en mano. Hoy la casa abre la puerta. Junto al hogar están el techador, la carpintera, el bodeguero, Haru… y una señora mayor que ha venido desde Nagoya.
> {紹介|しょうかい}するよ。{妹|いもうと}だ。{昨夜|ゆうべ}から、「{夢|ゆめ}じゃないだろうね」と、{同|おな}じことばかり{言|い}っていてね。 // Te presento a mi hermana. Desde anoche no hace más que repetir: «¿No será un sueño?».
? Saluda a quien vivió aquí, como merece la ocasión. // お{目|め}にかかれて{光栄|こうえい}です。{大切|たいせつ}なお{住|す}まいをお{預|あず}かりし、{身|み}の{引|ひ}き{締|し}まる{思|おも}いでおります。 // お{目|め}にかけて{光栄|こうえい}です。{大切|たいせつ}なお{住|す}まいをいただき、{身|み}の{縮|ちぢ}む{思|おも}いをさせております。 // お{目|め}が{高|たか}いですね。{立派|りっぱ}なお{住|す}まいをお{選|えら}びになりました。
! {縮|ちぢ}む{思|おも}いを…{誰|だれ}にさせているんだい。 // ¿Y a quién… le haces pasar tanto apuro?
! {選|えら}んだんじゃないよ。{嫁|とつ}いだんだ、この{家|いえ}に。 // No la eligió: entró en ella al casarse.
Señora: {匂|にお}いが、あの{頃|ころ}のままです。{新|あたら}しいのに、{懐|なつ}かしい。…{不思議|ふしぎ}なものですねえ。 // Huele igual que entonces. Es nueva y a la vez la reconozco. …Qué cosa tan extraña.
o ¿Qué siente la señora? // Que lo nuevo le resulta familiar // Que todo ha cambiado demasiado // Que el olor le molesta // Que prefiere la casa de Nagoya
? Cédele el honor de encender el hogar. // {火入|ひい}れは、ぜひお{二人|ふたり}にお{願|ねが}いできればと{存|ぞん}じます。 // {火|ひ}の{始末|しまつ}は、ぜひお{二人|ふたり}に{責任|せきにん}を{取|と}っていただければと{存|ぞん}じます。 // {火入|ひい}れは、{私|わたし}がやりますので、お{二人|ふたり}は{離|はな}れていてください。
! {始末|しまつ}と{言|い}われると、{火事|かじ}でも{出|だ}したみたいだねえ。 // Dicho así, parece que hubiéramos provocado un incendio.
! おや、{寂|さび}しいことを{言|い}うね。 // Vaya, qué cosa más triste dices.
> いいや。{三人|さんにん}でやろう。{昔|むかし}、{一人|ひとり}。{今|いま}、{一人|ひとり}。そして、これから{来|く}る{人|ひと}の{分|ぶん}が、{一人|ひとり}だ。 // No. Lo haremos entre tres: una por el ayer, otra por el hoy, y tú, por quienes vendrán.
o ¿A quién representas tú? // A quienes vendrán en el futuro // A quienes construyeron la casa // A quienes viven ahora en el pueblo // A quienes se marcharon a Nagoya
i El humo sube despacio hacia la paja nueva. Nadie habla. Entonces todos te miran: toca decir algo.
? Abre con una frase a la altura del momento. // {煙|けむり}が{昇|のぼ}るのを{眺|なが}めながら、{言葉|ことば}を{探|さが}しておりましたが、{見|み}つかったのは{感謝|かんしゃ}の{一言|ひとこと}に{尽|つ}きます。 // {煙|けむり}が{昇|のぼ}るのを{眺|なが}めながら、{言葉|ことば}を{探|さが}しておりましたが、{面倒|めんどう}になりましたので{以上|いじょう}です。 // {煙|けむり}に{巻|ま}くようで{恐縮|きょうしゅく}ですが、{感謝|かんしゃ}は{尽|つ}きました。
! ははは、{正直|しょうじき}でよろしい。でも、もう{一声|ひとこえ}。 // Ja, ja, eso es sinceridad. Pero di algo más.
! {尽|つ}きたら{困|こま}るよ。まだ{始|はじ}まったばかりじゃないか。 // ¿Agotado? ¡Si acabamos de empezar!
m Di que, sin cada una de estas manos, la casa no estaría en pie // どなたの{手|て}が / {欠|か}けても、 / この{家|いえ}は / {今日|きょう}という{日|ひ}を / {迎|むか}えられませんでした
Haru: ねえねえ、{柱|はしら}のところに{来|き}て！{背中|せなか}、ぴったりつけて。{動|うご}かないでよ。 // ¡Oye, oye, ven al pilar! Pega bien la espalda. Y no te muevas.
o ¿Qué quiere hacer Haru? // Marcar tu altura en el pilar // Hacerte una foto de espaldas // Comprobar si el pilar se mueve // Jugar al escondite
i Haru traza una raya con un lápiz. Debajo de las antiguas, escribe la fecha y tu nombre.
? No sabes qué decir. Dilo, precisamente. // {言葉|ことば}にならない、とは、こういう{時|とき}のための{言葉|ことば}だったんですね。 // {言葉|ことば}にならない、とは、{日本語|にほんご}が{下手|へた}だという{意味|いみ}だったんですね。 // {言葉|ことば}にするまでもない、つまらないことですね。
! ちがうよ！{一番|いちばん}{上手|じょうず}な{時|とき}に{言|い}うんだよ。 // ¡Que no! Eso se dice cuando mejor hablas.
! えー！つまらなくないよ！ // ¡Eh! ¡De tontería, nada!
> {言葉|ことば}はね、{家|いえ}と{同|おな}じだよ。{使|つか}う{人|ひと}がいる{限|かぎ}り、{傷|いた}まない。だから、また{帰|かえ}っておいで。「おじゃまします」は、もう{要|い}らないよ。 // Las palabras son como las casas: mientras alguien las use, no se estropean. Así que vuelve. Y ya no hace falta que digas «con permiso».
? ¿Qué se dice al entrar en la propia casa? // ただいま。 // おじゃまします。 // いってきます。
! だから、それは{要|い}らないと{言|い}ったろう。 // Te acabo de decir que eso ya no hace falta.
! おや、もう{出|で}かけるのかい。{火|ひ}を{入|い}れたばかりだよ。 // ¿Ya te vas? Si acabamos de encender el fuego.
> おかえり。 // Bienvenido/a a casa.
d {言葉|ことば}を{探|さが}す{旅|たび}は、{帰|かえ}る{場所|ばしょ}を{探|さが}す{旅|たび}でもあった。{柱|はしら}の{線|せん}は、もう{伸|の}びない。けれど、ここに{来|く}るたび、{私|わたし}は{少|すこ}しずつ{伸|の}びていくのだろう。 // El viaje en busca de palabras era también la búsqueda de un lugar al que volver. La raya del pilar ya no subirá. Pero cada vez que venga aquí, supongo que yo creceré un poco.
`;
const YO = 'Yo';                                             // la voz con la que suenan tus frases
const VIDA = (() => {
  const out = []; let e = null, q = null;
  for (const raw of VIDA_TEXT.trim().split('\n')) {
    const l = raw.trim(); if (!l) continue;
    const c = l.split(' // ').map(x => x.trim()), k = l[0], h = c[0].slice(2).trim();
    if (k === '@') { const [id, lvl, map, at] = c[0].slice(1).split(' '); e = { id, lvl: +lvl, map, at, title: c[1], reward: c[2], nodes: [] }; out.push(e); continue; }
    if (k === '?') e.nodes.push(q = { k, q: h, o: c.slice(1), r: [] });
    else if (k === '!') q.r.push({ jp: h, es: c[1] });
    else if (k === 'o') e.nodes.push({ k, q: h, o: c.slice(1) });
    else if (k === 'm') e.nodes.push({ k, q: h, ch: c[1].split(' / ').map(x => x.trim()) });
    else if (k === 'f') e.nodes.push({ k, l: h, o: c.slice(1, 5), q: c[5] });
    else if (k === 'd') e.diary = { jp: h, es: c[1] };
    else if (k === 'i') { if (e.hint) e.nodes.push({ k, es: c[0].slice(2) }); else e.hint = c[0].slice(2); }
    else if (k === '>') e.nodes.push({ k: 's', jp: h, es: c[1] });
    else { const [, who, jp] = c[0].match(/^([^:]+): (.*)$/); e.nodes.push({ k: 's', who, jp, es: c[1] }); }
  }
  return out;
})();
const joinJp = (e, ch) => ch.join(e.lvl < 3 ? ' ' : '');
// todo lo que se oye: [quién, frase]. También lo usa la grabación de voces
function vidaLines(name) {
  return VIDA.flatMap(e => { const w = name(e.at); let last = w; return [...e.nodes.flatMap(n => { if (n.k === 's') last = n.who || w; return n.k === 's' ? [[last, n.jp]] : n.k === '?' ? [[YO, n.o[0]], ...n.r.map(r => [last, r.jp])] : n.k === 'm' ? [[YO, joinJp(e, n.ch)]] : []; }), [YO, e.diary.jp]]; }).concat(Object.values(COSAS).flat().map(c => [YO, c[2]]));
}

// ---------- Avance: S.vida[id] = { k: por dónde va, e: fallos, s: estrellas al terminar } ----------
const vidaSt = e => (S.vida || {})[e.id];
const vidaDone = e => ((vidaSt(e) || {}).s || 0) > 0;
const VIDA2 = 12, vidaPart = e => (VIDA.indexOf(e) < VIDA2 ? 1 : 2);       // los 12 primeros, el primer año
const vidaOf = p => (p === 2 ? VIDA.slice(VIDA2) : VIDA.slice(0, VIDA2)), vidaName = p => (p === 2 ? 'Segundo año: la casa vieja' : 'Un año en Japón');
const vidaCount = (p = 1) => vidaOf(p).filter(vidaDone).length;
const vidaNow = () => (S.level < 1 ? null : VIDA.find(e => !vidaDone(e) && e.lvl <= S.level) || null);      // de una en una, en orden
const vidaMark = at => { const e = at && vidaNow(); return e && e.at === at ? (vidaSt(e) ? '?V' : '!V') : null; };
const vidaHint = e => (isOpen(e.map) ? `${esc(e.hint)}<br><small>📍 ${placeName(e.map)}</small>` : `${esc(e.hint)}<br>${lockMsg(e.map)}`);
const vidaWho = at => { for (const m of Object.values(MAPS)) for (const n of [...m.npcs, ...Object.values(m.doors)]) if (n && n.id === at) return n.name; return ''; };
const small = t => (S.opts.romaji && /[ぁ-んァ-ヶ一-龯]/.test(t) ? `<small>${esc(romaji(t))}</small>` : '');

async function vidaTalk(n) {
  const e = vidaNow(); if (!e || e.at !== n.id) return false;
  const c = await choose([vidaSt(e) ? 'Seguir donde lo dejé' : 'Vamos allá', 'Ahora no'], { prompt: { who: n.name, es: `🎒 <b>${esc(e.title)}</b><br>${vidaSt(e) ? '¿Lo retomamos?' : `Un capítulo de ${vidaPart(e) === 2 ? 'tu segundo año' : 'tu año'} en Japón. Tendrás que hablar tú: ¿te atreves?`}` } });
  if (c !== 0) return false;
  await vidaRun(e); return true;
}
// Elegir una frase. Si no es la buena, la otra persona contesta a lo que has dicho de verdad, y se vuelve a intentar
async function vidaSay(e, n, who, st) {
  let left = n.o.map((t, i) => ({ t, i }));
  for (;;) {
    const l = shuffle(left), a = l.findIndex(x => x.i === 0);
    const r = await askQuestion({ prompt: esc(n.q), big: '', body: ' ', opts: l.map(x => jpHTML(x.t) + small(x.t)), ans: a, low: true }, { header: '<div class="prog">🗣️ ¿Qué dices?</div>' }), x = l[r.idx];
    S.stats[r.ok ? 'ok' : 'ko']++; sfx(r.ok ? 'ok' : 'ko');
    await say({ who: S.name, vo: YO, jp: x.t });
    if (r.ok) { st.log.push({ who: YO, jp: x.t, es: n.q }); return; }
    st.e++; const re = n.r[x.i - 1]; if (re) await say({ who, jp: re.jp, es: re.es });
    left = left.filter(y => y.i !== x.i); if (left.length < 2) left = n.o.slice(0, 2).map((t, i) => ({ t, i }));
  }
}
const fichaHTML = (list, k, title) => `<div class="lect ficha"><div class="fh">${title}</div>${list.map((f, i) => `<div class="ff ${i === k ? 'now' : ''}"><span>${jpHTML(f.l)}</span><b>${i < k ? jpHTML(f.o[0]) : i === k ? '＿＿＿' : ''}</b></div>`).join('')}</div>`;
async function vidaRun(e, again) {
  const all = S.vida = S.vida || {}, npc = vidaWho(e.at), old = again ? null : all[e.id];
  const st = { k: old ? old.k || 0 : 0, e: old ? old.e || 0 : 0, log: [] };
  let who = npc;
  // lo ya hecho antes de una pausa, para el resumen final
  for (const n of e.nodes.slice(0, st.k)) { if (n.k === 's') { who = n.who || npc; st.log.push({ who, jp: n.jp, es: n.es }); } else if (n.k === '?') st.log.push({ who: YO, jp: n.o[0], es: n.q }); else if (n.k === 'm') st.log.push({ who: YO, jp: joinJp(e, n.ch), es: n.q }); }
  if (st.k && e.nodes[0].k === 'i') await say({ es: e.nodes[0].es });
  for (; st.k < e.nodes.length; st.k++) {
    if (!again) { all[e.id] = { k: st.k, e: st.e }; save(); }
    const n = e.nodes[st.k], nx = e.nodes[st.k + 1];
    if (n.k === 'i') await say({ es: n.es });
    else if (n.k === 's') {
      who = n.who || npc; st.log.push({ who, jp: n.jp, es: n.es });
      if (nx && nx.k === 'o') continue;                      // se oye en la pregunta, sin leerlo
      await say({ who, jp: n.jp, es: n.es });
    } else if (n.k === 'o') {
      const p = e.nodes[st.k - 1], hear = canHear(), seq = { ls: [{ jp: p.jp, who }] };
      const { ok } = await askQuestion(finalizeQ({ prompt: esc(n.q), big: hear ? '' : jpHTML(p.jp), body: hear ? `<div class="lhear">🎧 ${againBtn}</div>` : '', low: !hear, opts: n.o.map(esc), play: hear ? seq : null, explain: `<b>${esc(who)}</b>: ${jpHTML(p.jp)}<br>${esc(p.es)}` }), { feedback: true, full: hear, header: `<div class="prog">👂 ${esc(who)}</div>` });
      S.stats[ok ? 'ok' : 'ko']++; if (!ok) st.e++;
    } else if (n.k === '?') await vidaSay(e, n, who, st);
    else if (n.k === 'm') {
      const full = joinJp(e, n.ch); let mix = shuffle(n.ch); for (let i = 0; i < 5 && mix.join() === n.ch.join(); i++) mix = shuffle(n.ch);
      const { ok } = await askBuild({ prompt: `🗣️ ${esc(n.q)}`, big: '', tiles: mix, sep: ' ', check: got => orderOK(n.ch, got), speakAfter: full, explain: jpHTML(full) });
      S.stats[ok ? 'ok' : 'ko']++; if (!ok) st.e++; st.log.push({ who: YO, jp: full, es: n.q });
    } else if (n.k === 'f') {
      let a = st.k, z = st.k; while (a && e.nodes[a - 1].k === 'f') a--; while (e.nodes[z + 1] && e.nodes[z + 1].k === 'f') z++;
      const { ok } = await askQuestion(finalizeQ({ prompt: `${jpHTML(n.l)}<small class="fp">${esc(n.q)}</small>`, body: fichaHTML(e.nodes.slice(a, z + 1), st.k - a, '📋 Rellena el formulario'), opts: n.o.map(t => jpHTML(t) + small(t)), explain: `${jpHTML(n.l)}: <b>${jpHTML(n.o[0])}</b><br>${esc(n.q)}` }), { feedback: true, full: true });
      S.stats[ok ? 'ok' : 'ko']++; if (!ok) st.e++;
    }
  }
  const s = st.e === 0 ? 3 : st.e <= 2 ? 2 : 1, first = !(old && old.s) && !vidaDone(e);
  all[e.id] = { k: 0, e: st.e, s: Math.max(s, (all[e.id] || {}).s || 0) }; S.xp += first ? 50 : 10; save(); sfx('stamp');
  await showOverlay('card', `<div class="ctitle">🎒 ${first ? '¡Capítulo superado!' : 'Repaso terminado'}</div><div class="big" style="font-size:22px">${esc(e.title)}</div><div class="stars">${'⭐'.repeat(s)}<span>${'⭐'.repeat(3 - s)}</span></div><div class="mean">${st.e ? `${st.e} ${st.e === 1 ? 'tropiezo' : 'tropiezos'}` : '¡Sin un solo tropiezo!'}</div>${first ? `<div class="small">Has recibido: <b>${esc(e.reward)}</b> · +50 de experiencia</div>` : ''}<div class="hint">Z o toca para continuar</div>`, ['a']);
  await vidaPage(e, st.log);
  if (first) { const nxE = vidaNow(); const p = vidaPart(e);
    if (vidaCount(p) === vidaOf(p).length) await say({ who: 'Sakura', es: p === 2 ? 'La casa vieja vuelve a tener luz, y es gracias a tus palabras. Tu diario está en <b>Menú → Misiones → Segundo año</b>.' : 'Has vivido un año entero en japonés. Tu diario está en <b>Menú → Misiones → Un año en Japón</b>.' });
    if (nxE) await say(`${vidaPart(nxE) === 2 ? '🏚️' : '🎒'} Siguiente: <b>${esc(nxE.title)}</b><br>${vidaHint(nxE)}`); }
  checkRank();
}
const vidaPage = (e, log) => showOverlay('panel lread', `<h2>📓 ${esc(e.title)}</h2><div class="lt diary"><div class="ljp">${jpHTML(e.diary.jp)} ${spkBtn(e.diary.jp, YO)}</div><div class="exe">${esc(e.diary.es)}</div></div>${log && log.length ? `<h3>Lo que se ha dicho</h3>${log.map(l => `<div class="lt"><span class="lwho">${esc(l.who === YO ? S.name : l.who)}</span><div class="ljp">${jpHTML(l.jp)} ${spkBtn(l.jp, l.who)}</div><div class="exe">${esc(l.es)}</div></div>`).join('')}` : ''}<button class="close">✖</button>`);
async function showVida(part = 1) {
  const list = vidaOf(part);
  for (let i = Math.max(0, list.indexOf(vidaNow()));;) {
    const now = vidaNow();
    i = await choose([...list.map(e => `${vidaDone(e) ? '✅' : e === now ? '🎒' : '🔒'} ${esc(e.title)}<small>${LEVELS[e.lvl].tag} · ${vidaDone(e) ? '⭐'.repeat(vidaSt(e).s) : placeName(e.map).replace('Tokio · ', '')}</small>`), 'Volver'], { cls: 'menu texts', start: i });
    const e = list[i]; if (!e) return;
    if (vidaDone(e)) { const c = await choose(['📓 Leer mi diario', '🔁 Vivirlo otra vez', 'Volver'], { cls: 'menu' }); if (c === 0) await vidaPage(e); else if (c === 1) await vidaRun(e, true); }
    else await say(e === now ? vidaHint(e) : e.lvl > S.level ? `Este capítulo se abre al llegar a <b>${LEVELS[e.lvl].tag}</b>.` : `Antes tienes que terminar <b>${esc(now.title)}</b>${vidaPart(now) !== part ? `, de «${vidaName(vidaPart(now))}»` : ''}.`);
  }
}

// ---------- Interiores de la vista 3D (js/escenas.js): lo que se puede mirar en cada sala. x, z, frase, traducción, altura del destello ----------
const COSAS = {
  ryokan: [[7.35, 3.6, '{布団|ふとん}が ふかふかで、{気持|きも}ちが よさそうです。', 'El futón es mullido; se debe de estar muy a gusto.', 0.75], [2.2, 3.9, 'テーブルの {上|うえ}に、{温|あたた}かい お{茶|ちゃ}が あります。', 'En la mesa hay té caliente.', 0.85], [8.6, 0.6, '{花|はな}が きれいに かざって あります。', 'Hay unas flores puestas con mucho gusto.', 1.75], [1.5, 0.8, 'たんすの {中|なか}に、{浴衣|ゆかた}が {入|はい}って います。', 'En el armario hay yukatas.', 1.95]],
  templo: [[1.5, 2.7, '{大|おお}きな たいこです。{音|おと}を {聞|き}いて みたいです。', 'Es un tambor enorme. Me gustaría oír cómo suena.', 1.6], [8.4, 2.8, 'おせんこうの いい においが します。', 'Huele bien, a incienso.', 1.15], [6.6, 1, '{仏像|ぶつぞう}の {前|まえ}では、{静|しず}かに しましょう。', 'Delante de la estatua de Buda, guardemos silencio.', 2.1]],
  tienda: [[1.6, 3.6, 'お{菓子|かし}の {箱|はこ}が たくさん {並|なら}んで います。', 'Hay un montón de cajas de dulces colocadas.', 1], [8.4, 3.6, 'おみやげは、どれに しようかな。', '¿Qué recuerdo me llevo?', 1], [2, 0.4, 'たなの {上|うえ}に、{小|ちい}さい {人形|にんぎょう}が あります。', 'En la estantería hay un muñequito.', 2.5]],
  cocina: [[7.4, 3.3, 'この ラーメンは、おいしそうです。', 'Este ramen tiene buena pinta.', 1.35], [2.6, 3.3, 'お{客|きゃく}さんが、おいしそうに {食|た}べて います。', 'Hay un cliente comiendo con muchas ganas.', 1.35]],
  moderna: [[1.7, 3.7, 'おにぎりは、{一|ひと}つ {百五十円|ひゃくごじゅうえん}です。', 'Los onigiri cuestan 150 yenes cada uno.', 1.25], [8.3, 3.7, '{新|あたら}しい お{菓子|かし}が {出|で}ました。', 'Han salido dulces nuevos.', 1.25], [2, 0.6, '{冷|つめ}たい {飲|の}み{物|もの}は、こちらです。', 'Las bebidas frías están aquí.', 2.2]],
  museo: [[1.6, 2.6, '{侍|さむらい}が {着|き}て いた よろいです。', 'Es una armadura que llevaba un samurái.', 2.1], [8.4, 2.6, '{手|て}を {触|ふ}れないで ください、と {書|か}いて あります。', 'Pone: «Por favor, no tocar».', 2], [2.2, 0.3, '{富士山|ふじさん}の {絵|え}です。{色|いろ}が とても きれいです。', 'Es un cuadro del monte Fuji. Los colores son preciosos.', 2.55]],
  castillo: [[1.1, 1.5, '{四百年前|よんひゃくねんまえ}の よろいだそうです。', 'Dicen que esta armadura tiene cuatrocientos años.', 2.1], [8.9, 1.5, 'この よろいは、とても {重|おも}そうです。', 'Esta armadura parece pesadísima.', 2.1], [7.6, 0.4, '{金|きん}の びょうぶに、{松|まつ}の {木|き}が かいて あります。', 'En el biombo dorado hay pintado un pino.', 1.6]],
  estacion: [[1.5, 0.5, 'ここで {切符|きっぷ}を {買|か}う ことが できます。', 'Aquí se pueden comprar los billetes.', 1.95], [8.2, 3, 'カードを {当|あ}てると、{改札|かいさつ}が {開|あ}きます。', 'Al acercar la tarjeta, se abre el torniquete.', 1.2], [1.2, 4.1, '{電車|でんしゃ}が {来|く}るまで、ベンチに {座|すわ}って いましょう。', 'Sentémonos en el banco hasta que llegue el tren.', 0.85]],
};
