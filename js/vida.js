'use strict';
// ============================================================
//  «Un año en Japón»: situaciones de la vida real que se resuelven hablando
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
? El médico se despide con «お大事に». Tú respondes: // ありがとうございました。 // お{大事|だいじ}に。 // どういたしまして。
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
const vidaCount = () => VIDA.filter(vidaDone).length;
const vidaNow = () => (S.level < 1 ? null : VIDA.find(e => !vidaDone(e) && e.lvl <= S.level) || null);      // de una en una, en orden
const vidaMark = at => { const e = at && vidaNow(); return e && e.at === at ? (vidaSt(e) ? '?V' : '!V') : null; };
const vidaHint = e => (isOpen(e.map) ? `${esc(e.hint)}<br><small>📍 ${placeName(e.map)}</small>` : `${esc(e.hint)}<br>${lockMsg(e.map)}`);
const vidaWho = at => { for (const m of Object.values(MAPS)) for (const n of [...m.npcs, ...Object.values(m.doors)]) if (n && n.id === at) return n.name; return ''; };
const small = t => (S.opts.romaji && /[ぁ-んァ-ヶ一-龯]/.test(t) ? `<small>${esc(romaji(t))}</small>` : '');

async function vidaTalk(n) {
  const e = vidaNow(); if (!e || e.at !== n.id) return false;
  const c = await choose([vidaSt(e) ? 'Seguir donde lo dejé' : 'Vamos allá', 'Ahora no'], { prompt: { who: n.name, es: `🎒 <b>${esc(e.title)}</b><br>${vidaSt(e) ? '¿Lo retomamos?' : 'Un capítulo de tu año en Japón. Tendrás que hablar tú: ¿te atreves?'}` } });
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
  if (first) { const nxE = vidaNow(); if (nxE) await say(`🎒 Siguiente: <b>${esc(nxE.title)}</b><br>${vidaHint(nxE)}`); else if (vidaCount() === VIDA.length) await say({ who: 'Sakura', es: 'Has vivido un año entero en japonés. Tu diario está en <b>Menú → Misiones → Un año en Japón</b>.' }); }
  checkRank();
}
const vidaPage = (e, log) => showOverlay('panel lread', `<h2>📓 ${esc(e.title)}</h2><div class="lt diary"><div class="ljp">${jpHTML(e.diary.jp)} ${spkBtn(e.diary.jp, YO)}</div><div class="exe">${esc(e.diary.es)}</div></div>${log && log.length ? `<h3>Lo que se ha dicho</h3>${log.map(l => `<div class="lt"><span class="lwho">${esc(l.who === YO ? S.name : l.who)}</span><div class="ljp">${jpHTML(l.jp)} ${spkBtn(l.jp, l.who)}</div><div class="exe">${esc(l.es)}</div></div>`).join('')}` : ''}<button class="close">✖</button>`);
async function showVida() {
  for (let i = Math.max(0, VIDA.indexOf(vidaNow()));;) {
    const now = vidaNow();
    i = await choose([...VIDA.map(e => `${vidaDone(e) ? '✅' : e === now ? '🎒' : '🔒'} ${esc(e.title)}<small>${LEVELS[e.lvl].tag} · ${vidaDone(e) ? '⭐'.repeat(vidaSt(e).s) : placeName(e.map).replace('Tokio · ', '')}</small>`), 'Volver'], { cls: 'menu texts', start: i });
    const e = VIDA[i]; if (!e) return;
    if (vidaDone(e)) { const c = await choose(['📓 Leer mi diario', '🔁 Vivirlo otra vez', 'Volver'], { cls: 'menu' }); if (c === 0) await vidaPage(e); else if (c === 1) await vidaRun(e, true); }
    else await say(e === now ? vidaHint(e) : e.lvl > S.level ? `Este capítulo se abre al llegar a <b>${LEVELS[e.lvl].tag}</b>.` : 'Antes tienes que terminar el capítulo anterior.');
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
