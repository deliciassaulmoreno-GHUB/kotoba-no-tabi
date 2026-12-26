'use strict';
// ============================================================
//  Ampliación de N3: lecturas, avisos, diálogos e ideas generales
//  Mismo formato que js/lecturas.js. Lo nuevo, siempre al final.
// ============================================================
const N3_TEXT = `
@3
#L // ゆっくり{走|はし}るバス // El autobús que va despacio
{私|わたし}の{町|まち}のバスは、とてもゆっくり{走|はし}る。{急|いそ}いでいる{人|ひと}には{不便|ふべん}かもしれない。しかし、{運転手|うんてんしゅ}さんは、{走|はし}って{来|く}る{人|ひと}がいれば{待|ま}ち、お{年寄|としよ}りが{座|すわ}るまで{動|うご}かない。 // El autobús de mi pueblo va muy despacio. A quien tiene prisa quizá le parezca incómodo. Pero el conductor espera si ve a alguien corriendo y no arranca hasta que los mayores se han sentado.
{先日|せんじつ}、{時計|とけい}を{見|み}ながらいらいらしている{私|わたし}に、{隣|となり}のおばあさんが{言|い}った。「{五分|ごふん}{遅|おく}れても、だれも{転|ころ}ばないほうがいいでしょう。」その{日|ひ}から、{私|わたし}は{一本|いっぽん}{早|はや}いバスに{乗|の}ることにした。 // El otro día, mientras yo miraba el reloj con impaciencia, la señora de al lado me dijo: «Mejor llegar cinco minutos tarde y que nadie se caiga, ¿no?». Desde ese día cojo el autobús anterior.
?バスがゆっくりなのはなぜか。 // お{客|きゃく}さんを{大切|たいせつ}にしているから // {道|みち}が{狭|せま}くて{危|あぶ}ないから // バスが{古|ふる}いから // {乗|の}る{人|ひと}が{少|すく}ないから // Espera a quien corre y a que los mayores se sienten.
?おばあさんの{話|はなし}を{聞|き}いて、{筆者|ひっしゃ}はどうしたか。 // {早|はや}い{時間|じかん}のバスに{乗|の}るようにした // バスに{乗|の}るのをやめた // {運転手|うんてんしゅ}に{文句|もんく}を{言|い}った // お{年寄|としよ}りに{席|せき}を{譲|ゆず}った // 一本早いバスに乗ることにした.
#L // お{菓子|かし}の{箱|はこ} // La caja de dulces
{会社|かいしゃ}で{旅行|りょこう}のお{土産|みやげ}を{配|くば}る{習慣|しゅうかん}がある。{小|ちい}さなお{菓子|かし}が{一人|ひとり}に{一|ひと}つずつ、というのが{普通|ふつう}だ。{初|はじ}めは、{忙|いそが}しいのに{面倒|めんどう}なことをすると{思|おも}っていた。 // En las empresas existe la costumbre de repartir recuerdos de los viajes. Lo normal es un dulce pequeño por persona. Al principio me parecía una molestia innecesaria con tanto trabajo.
ところが、お{菓子|かし}を{配|くば}って{歩|ある}くと、{普段|ふだん}は{話|はな}さない{人|ひと}とも{話|はな}すことになる。「どこへ{行|い}ったの？」「いい{所|ところ}だった？」この{短|みじか}い{会話|かいわ}のおかげで、{次|つぎ}の{日|ひ}から{仕事|しごと}が{頼|たの}みやすくなる。{箱|はこ}の{中身|なかみ}は、お{菓子|かし}だけではないのだ。 // Sin embargo, al ir repartiendo acabas hablando con gente con la que no sueles hablar. «¿Adónde has ido?» «¿Era bonito?» Gracias a esa breve charla, al día siguiente es más fácil pedirles algo. En la caja no hay solo dulces.
?{筆者|ひっしゃ}は、{初|はじ}めこの{習慣|しゅうかん}をどう{思|おも}っていたか。 // {手間|てま}がかかって{大変|たいへん}だ // お{金|かね}がかかりすぎる // とても{楽|たの}しい // {会社|かいしゃ}に{必要|ひつよう}だ // 面倒なことをすると思っていた.
?「お{菓子|かし}だけではない」とあるが、ほかに{何|なに}があるか。 // {人|ひと}と{話|はな}すきっかけ // {旅行|りょこう}の{写真|しゃしん} // {仕事|しごと}の{書類|しょるい} // {会社|かいしゃ}からの{手紙|てがみ} // La caja da pie a hablar con otros.
#L // {雨|あめ}の{日|ひ}の{割引|わりびき} // Descuento de los días de lluvia
{駅前|えきまえ}の{花屋|はなや}は、{雨|あめ}の{日|ひ}になると{花|はな}を{三割|さんわり}{安|やす}くする。{客|きゃく}が{少|すく}ないからだろうと{思|おも}っていたが、{店|みせ}の{人|ひと}に{聞|き}くと、{理由|りゆう}はほかにもあった。 // La floristería de la estación rebaja las flores un treinta por ciento los días de lluvia. Yo creía que era porque hay pocos clientes, pero al preguntar resultó que había otro motivo.
「{雨|あめ}の{日|ひ}は、{気分|きぶん}が{暗|くら}くなりがちでしょう。そんな{日|ひ}こそ、{花|はな}を{一本|いっぽん}{持|も}って{帰|かえ}ってほしいんです。」それを{聞|き}いて、{私|わたし}も{黄色|きいろ}い{花|はな}を{一本|いっぽん}{買|か}った。かさをさした{帰|かえ}り{道|みち}が、いつもより{短|みじか}く{感|かん}じられた。 // «Los días de lluvia uno tiende a estar decaído, ¿verdad? Precisamente esos días quiero que la gente se lleve una flor a casa». Al oírlo, yo también compré una flor amarilla. El camino de vuelta bajo el paraguas se me hizo más corto.
?{店|みせ}の{人|ひと}は、なぜ{雨|あめ}の{日|ひ}に{花|はな}を{安|やす}くするのか。 // {客|きゃく}に{明|あか}るい{気持|きも}ちになってほしいから // {花|はな}が{雨|あめ}で{悪|わる}くなるから // {店|みせ}を{早|はや}く{閉|し}めたいから // {黄色|きいろ}い{花|はな}を{売|う}りたいから // 気分が暗くなりがち…花を持って帰ってほしい.
?「{短|みじか}く{感|かん}じられた」とあるが、なぜか。 // {花|はな}を{買|か}って{気分|きぶん}がよくなったから // {雨|あめ}がやんだから // {近|ちか}い{道|みち}を{通|とお}ったから // {急|いそ}いで{歩|ある}いたから // La flor le alegró el camino.
#L // メモを{取|と}らない{人|ひと} // Quien no toma notas
{新|あたら}しく{入|はい}った{中|なか}{村|むら}さんは、{説明|せつめい}を{聞|き}くとき、メモを{取|と}らない。{注意|ちゅうい}しようと{思|おも}ったが、{仕事|しごと}を{頼|たの}むと、{一|ひと}つも{間違|まちが}えない。{不思議|ふしぎ}に{思|おも}って{聞|き}いてみた。 // Nakamura, que acaba de entrar, no toma notas cuando le explican algo. Pensaba llamarle la atención, pero cuando le encargo algo no comete ni un error. Extrañado, le pregunté.
「{聞|き}いた{後|あと}で、すぐに{自分|じぶん}の{言葉|ことば}で{書|か}くんです。{聞|き}きながら{書|か}くと、{字|じ}を{書|か}くことで{頭|あたま}がいっぱいになってしまうので。」なるほど、{大切|たいせつ}なのは{書|か}くことではなく、{理解|りかい}することだ。まねをしてみたら、{私|わたし}の{間違|まちが}いも{減|へ}った。 // «Lo escribo justo después, con mis propias palabras. Si escribo mientras escucho, se me va toda la atención en escribir». Claro: lo importante no es escribir, sino entender. Probé a imitarle y yo también cometo menos errores.
?{中|なか}{村|むら}さんはどうしているか。 // {説明|せつめい}が{終|お}わってから{書|か}く // {説明|せつめい}を{聞|き}きながら{書|か}く // {何|なに}も{書|か}かない // ほかの{人|ひと}のメモを{見|み}る // 聞いた後で、すぐに自分の言葉で書く.
?{筆者|ひっしゃ}が{言|い}いたいことは{何|なに}か。 // {書|か}くことより、{分|わ}かることが{大事|だいじ}だ // メモは{必|かなら}ず{取|と}るべきだ // {新|あたら}しい{人|ひと}には{注意|ちゅうい}したほうがいい // {字|じ}はきれいに{書|か}いたほうがいい // 大切なのは…理解することだ.
#L // {貸|か}し{出|だ}しノートの{返事|へんじ} // La respuesta en el cuaderno
{図書館|としょかん}からのお{知|し}らせです。{先月|せんげつ}から{入|い}り{口|ぐち}に{置|お}いているノートに、たくさんのご{意見|いけん}をいただき、ありがとうございました。 // Aviso de la biblioteca. Muchas gracias por las numerosas opiniones que han dejado en el cuaderno que pusimos en la entrada el mes pasado.
{一番|いちばん}{多|おお}かったのは「もっと{遅|おそ}くまで{開|あ}けてほしい」というご{意見|いけん}でした。そこで、{来月|らいげつ}から、{水曜日|すいようび}だけ{夜|よる}{九時|くじ}まで{開|あ}けることにしました。ほかの{日|ひ}は、これまでどおり{六時|ろくじ}に{閉|し}まります。なお、{水曜日|すいようび}の{夜|よる}は、{本|ほん}を{借|か}りたり{返|かえ}したりすることはできますが、コピー{機|き}は{使|つか}えません。 // La más repetida fue que cerráramos más tarde. Por eso, a partir del mes que viene abriremos hasta las nueve de la noche, solo los miércoles. Los demás días cerraremos a las seis, como hasta ahora. Los miércoles por la noche se podrán tomar y devolver libros, pero no usar la fotocopiadora.
?{来月|らいげつ}から、{何|なに}が{変|か}わるか。 // {水曜日|すいようび}に{閉|し}まる{時間|じかん} // {毎日|まいにち}の{開|ひら}く{時間|じかん} // ノートを{置|お}く{場所|ばしょ} // {本|ほん}を{借|か}りられる{数|かず} // 水曜日だけ夜九時まで.
?{水曜日|すいようび}の{夜|よる}にできないことは{何|なに}か。 // コピーをとること // {本|ほん}を{返|かえ}すこと // {本|ほん}を{借|か}りること // {図書館|としょかん}に{入|はい}ること // コピー機は使えません.
#L // {半分|はんぶん}だけの{約束|やくそく} // Una promesa a medias
{息子|むすこ}が{片|かた}づけをしないので、{毎日|まいにち}のようにしかっていた。ある{日|ひ}、{疲|つか}れていた{私|わたし}は、「{半分|はんぶん}だけでいいよ」と{言|い}った。すると{息子|むすこ}は、うれしそうに、おもちゃを{半分|はんぶん}だけ{箱|はこ}に{入|い}れた。 // Mi hijo no recogía, así que le regañaba casi a diario. Un día, cansado, le dije: «Con la mitad me vale». Entonces, tan contento, metió en la caja la mitad de los juguetes.
{次|つぎ}の{日|ひ}も、その{次|つぎ}の{日|ひ}も、{半分|はんぶん}だけ{片|かた}づけた。そして{一週間|いっしゅうかん}たったころ、「もう{少|すこ}しだから、{全部|ぜんぶ}やるね」と{自分|じぶん}から{言|い}ったのだ。{大|おお}きすぎる{目標|もくひょう}は、{人|ひと}を{動|うご}けなくする。それは{大人|おとな}も{同|おな}じかもしれない。 // Al día siguiente y al otro también recogió la mitad. Y, al cabo de una semana, dijo por su cuenta: «Ya que falta poco, lo hago todo». Los objetivos demasiado grandes nos paralizan. Quizá a los adultos nos pase lo mismo.
?{一週間|いっしゅうかん}たったころ、{息子|むすこ}はどうなったか。 // {自分|じぶん}から{全部|ぜんぶ}{片|かた}づけるようになった // {全然|ぜんぜん}{片|かた}づけなくなった // {半分|はんぶん}だけでも{嫌|いや}がった // しかられて{泣|な}いた // «もう少しだから、全部やるね».
?{筆者|ひっしゃ}は、{目標|もくひょう}についてどう{考|かんが}えているか。 // {小|ちい}さいほうが{始|はじ}めやすい // {大|おお}きいほうが{頑張|がんば}れる // {子|こ}どもには{必要|ひつよう}ない // {人|ひと}に{決|き}めてもらうほうがいい // Lo grande paraliza; lo pequeño pone en marcha.
#L // {無人|むじん}の{野菜|やさい}{売|う}り{場|ば} // El puesto de verduras sin nadie
{田舎|いなか}の{道|みち}を{歩|ある}いていると、だれもいない{小|ちい}さな{売|う}り{場|ば}を{見|み}つけることがある。{野菜|やさい}が{並|なら}び、{横|よこ}に{箱|はこ}が{置|お}いてある。「{一袋|ひとふくろ}{百円|ひゃくえん}」と{書|か}いてあって、{客|きゃく}は{自分|じぶん}でお{金|かね}を{箱|はこ}に{入|い}れるのだ。 // Caminando por el campo, a veces uno encuentra un pequeño puesto sin nadie. Hay verduras colocadas y al lado una caja. Pone «cien yenes la bolsa», y es el propio cliente quien echa el dinero.
{初|はじ}めて{見|み}たとき、{私|わたし}は{驚|おどろ}いた。お{金|かね}を{払|はら}わない{人|ひと}がいるのではないかと{思|おも}ったからだ。{近|ちか}くで{働|はたら}いていた{農家|のうか}の{男性|だんせい}に{聞|き}くと、「たまにいますよ」と{笑|わら}った。「でも、{払|はら}ってくれる{人|ひと}のほうがずっと{多|おお}い。それに、{人|ひと}を{一人|ひとり}{置|お}いたら、{百円|ひゃくえん}では{売|う}れません。」 // La primera vez me sorprendió, porque pensé que habría quien no pagara. Le pregunté a un agricultor que trabajaba cerca y se rió: «Alguno hay de vez en cuando. Pero son muchos más los que pagan. Además, si pusiera a una persona, no podría venderlo a cien yenes».
{最近|さいきん}は、カメラを{付|つ}けたり、かぎのかかる{箱|はこ}を{使|つか}ったりする{所|ところ}も{増|ふ}えたそうだ。しかたがないことだとは{思|おも}う。それでも、{男性|だんせい}の{売|う}り{場|ば}には、カメラのかわりに{一枚|いちまい}の{紙|かみ}がはってあった。「いつもありがとう。{今日|きょう}のトマトは{甘|あま}いです。」 // Parece que últimamente hay más sitios que ponen cámaras o cajas con llave. Entiendo que no queda más remedio. Aun así, en el puesto de aquel hombre, en lugar de una cámara había un papel: «Gracias, como siempre. Los tomates de hoy están dulces».
その{紙|かみ}を{読|よ}んだら、{払|はら}わずに{帰|かえ}ることはできないだろう。{私|わたし}は{百円|ひゃくえん}のトマトを{買|か}い、{箱|はこ}に{二百円|にひゃくえん}{入|い}れた。おつりが{出|で}ないからではない。あの{一言|ひとこと}の{分|ぶん}も{払|はら}いたかったのだ。 // Después de leerlo, nadie podría irse sin pagar. Compré unos tomates de cien yenes y eché doscientos en la caja. No porque no diera cambio: quise pagar también aquella frase.
?{筆者|ひっしゃ}が{初|はじ}めて{売|う}り{場|ば}を{見|み}て{驚|おどろ}いたのはなぜか。 // お{金|かね}を{払|はら}わない{人|ひと}がいると{思|おも}ったから // {野菜|やさい}がとても{安|やす}かったから // {店|みせ}の{人|ひと}が{笑|わら}っていたから // カメラが{付|つ}いていたから // お金を払わない人がいるのではないか.
?{男性|だんせい}が{店|みせ}に{人|ひと}を{置|お}かない{理由|りゆう}は{何|なに}か。 // {安|やす}く{売|う}れなくなるから // だれも{来|こ}ないから // {田舎|いなか}には{働|はたら}く{人|ひと}がいないから // カメラがあるから // 人を一人置いたら、百円では売れません.
?{紙|かみ}には、どんなことが{書|か}いてあったか。 // お{礼|れい}と、{野菜|やさい}の{味|あじ}のこと // お{金|かね}の{払|はら}い{方|かた} // {払|はら}わない{人|ひと}への{注意|ちゅうい} // {店|みせ}が{開|ひら}く{時間|じかん} // Da las gracias y dice que los tomates están dulces.
?{筆者|ひっしゃ}が{二百円|にひゃくえん}{入|い}れたのはなぜか。 // {紙|かみ}の{言葉|ことば}がうれしかったから // おつりがもらえなかったから // トマトを{二袋|ふたふくろ}{買|か}ったから // {前|まえ}に{払|はら}うのを{忘|わす}れたから // あの一言の分も払いたかった.
#L // {名前|なまえ}で{呼|よ}ぶ // Llamar por el nombre
{日本|にほん}の{会社|かいしゃ}では、「{部長|ぶちょう}」「{課長|かちょう}」のように、{名前|なまえ}ではなく{仕事|しごと}の{立場|たちば}で{呼|よ}ぶことが{多|おお}い。{私|わたし}の{会社|かいしゃ}もそうだったが、{二年|にねん}{前|まえ}、{社長|しゃちょう}が「これからは{全員|ぜんいん}、{名前|なまえ}に『さん』を{付|つ}けて{呼|よ}びましょう」と{決|き}めた。 // En las empresas japonesas es frecuente llamar a la gente por su cargo («director», «jefe de sección») y no por el nombre. En la mía también, pero hace dos años el presidente decidió que a partir de entonces nos llamaríamos todos por el nombre con «san».
{最初|さいしょ}の{一|いっ}か{月|げつ}は、みんな{困|こま}っていた。「{部長|ぶちょう}」と{言|い}いかけて、あわてて「{山本|やまもと}さん」と{言|い}い{直|なお}す。{呼|よ}ばれた{山本|やまもと}さんも、{少|すこ}し{寂|さび}しそうな{顔|かお}をしていた。 // El primer mes todos estábamos incómodos. Empezábamos a decir «director» y lo corregíamos enseguida por «Yamamoto». El propio Yamamoto ponía cara de cierta tristeza.
{変化|へんか}に{気|き}がついたのは、{半年|はんとし}ほどたってからだ。{会議|かいぎ}で、{若|わか}い{社員|しゃいん}が{意見|いけん}を{言|い}うようになった。「{部長|ぶちょう}、それは{違|ちが}うと{思|おも}います」とは{言|い}いにくいが、「{山本|やまもと}さん、こういう{考|かんが}えはどうですか」なら{言|い}えるのだという。 // El cambio lo noté al cabo de medio año. En las reuniones, los empleados jóvenes empezaron a dar su opinión. Es difícil decir «Director, creo que eso no es así», pero sí se puede decir «Yamamoto, ¿qué le parece esta idea?».
もちろん、{呼|よ}び{方|かた}だけで{会社|かいしゃ}が{変|か}わるわけではない。{山本|やまもと}さんが、{若|わか}い{人|ひと}の{話|はなし}を{最後|さいご}まで{聞|き}くようにしていたことも{大|おお}きい。それでも、{言葉|ことば}が{変|か}わったことで、{話|はな}しやすい{空気|くうき}が{生|う}まれたのは{確|たし}かだ。 // Claro que una empresa no cambia solo por cómo se llama a la gente. También contó mucho que Yamamoto se esforzara en escuchar a los jóvenes hasta el final. Aun así, es cierto que el cambio de palabras creó un ambiente en el que es más fácil hablar.
?{二年|にねん}{前|まえ}、{会社|かいしゃ}で{何|なに}が{変|か}わったか。 // {社員|しゃいん}の{呼|よ}び{方|かた} // {社長|しゃちょう} // {会議|かいぎ}の{時間|じかん} // {部長|ぶちょう}の{仕事|しごと} // 全員、名前に『さん』を付けて呼びましょう.
?{最初|さいしょ}の{一|いっ}か{月|げつ}、{社員|しゃいん}はどうだったか。 // {新|あたら}しい{呼|よ}び{方|かた}に{慣|な}れなかった // すぐに{意見|いけん}を{言|い}うようになった // {部長|ぶちょう}と{話|はな}さなくなった // {社長|しゃちょう}に{反対|はんたい}した // Se corregían a media palabra.
?{半年後|はんとしご}、どのような{変化|へんか}があったか。 // {若|わか}い{社員|しゃいん}が{会議|かいぎ}で{話|はな}すようになった // {山本|やまもと}さんが{寂|さび}しそうになった // {会議|かいぎ}の{数|かず}が{少|すく}なくなった // {若|わか}い{社員|しゃいん}が{部長|ぶちょう}になった // 若い社員が意見を言うようになった.
?{筆者|ひっしゃ}は、{変化|へんか}の{理由|りゆう}をどう{考|かんが}えているか。 // {呼|よ}び{方|かた}と、{話|はなし}を{聞|き}く{態度|たいど}の{両方|りょうほう}だ // {呼|よ}び{方|かた}だけだ // {社長|しゃちょう}が{代|か}わったことだ // {若|わか}い{社員|しゃいん}が{増|ふ}えたことだ // «呼び方だけで…わけではない»: también contó que Yamamoto escuchara.
#L // {一駅|ひとえき}{手前|てまえ}で // Una estación antes
{健康|けんこう}のために{運動|うんどう}をしたいが、{時間|じかん}がない。そう{言|い}う{人|ひと}は{多|おお}い。{私|わたし}もその{一人|ひとり}だった。スポーツクラブに{入|はい}ったこともあるが、{三回|さんかい}{行|い}っただけで、{会費|かいひ}だけを{一年|いちねん}{払|はら}い{続|つづ}けた。 // Mucha gente dice que quiere hacer ejercicio, pero que no tiene tiempo. Yo era de esos. Llegué a apuntarme a un gimnasio, pero fui tres veces y seguí pagando la cuota un año entero.
そんな{私|わたし}が、{三|さん}{年間|ねんかん}{続|つづ}けていることがある。{帰|かえ}りに{一駅|ひとえき}{手前|てまえ}で{電車|でんしゃ}を{降|お}りて、{家|いえ}まで{歩|ある}くのだ。{特別|とくべつ}な{服|ふく}もくつも{要|い}らないし、{雨|あめ}の{日|ひ}は{無理|むり}をしない。やることが{簡単|かんたん}だから、やめる{理由|りゆう}も{見|み}つからない。 // Pero hay algo que llevo tres años haciendo: al volver, me bajo una estación antes y voy andando a casa. No hace falta ropa ni calzado especial, y si llueve no me obligo. Como es tan sencillo, tampoco encuentro motivos para dejarlo.
{体重|たいじゅう}はほとんど{変|か}わっていないが、よく{眠|ねむ}れるようになった。それに、いつも{電車|でんしゃ}で{通|とお}り{過|す}ぎていた{町|まち}に、{知|し}っている{店|みせ}が{増|ふ}えた。{先週|せんしゅう}は、{豆腐|とうふ}{屋|や}のおじさんに「{今日|きょう}は{遅|おそ}いね」と{声|こえ}をかけられた。 // El peso casi no ha cambiado, pero duermo mejor. Y en un barrio que antes solo atravesaba en tren conozco cada vez más tiendas. La semana pasada el señor de la tienda de tofu me dijo: «Hoy vienes tarde, ¿eh?».
{続|つづ}けるために{必要|ひつよう}なのは、{強|つよ}い{気持|きも}ちだと{思|おも}っていた。しかし、{今|いま}は{違|ちが}う。{頑張|がんば}らなくてもできる{形|かたち}を{見|み}つけること。それが{一番|いちばん}の{近道|ちかみち}だと{思|おも}う。 // Creía que para ser constante hacía falta mucha fuerza de voluntad. Ahora pienso otra cosa: encontrar una forma de hacerlo sin esfuerzo. Ese es, creo, el mejor atajo.
?スポーツクラブについて、{正|ただ}しいものはどれか。 // ほとんど{行|い}かなかった // {三|さん}{年間|ねんかん}{続|つづ}けた // {会費|かいひ}が{安|やす}かった // {家|いえ}の{近|ちか}くにあった // 三回行っただけ.
?{帰|かえ}りに{歩|ある}くことを{続|つづ}けられたのはなぜか。 // {簡単|かんたん}で、{無理|むり}をしなくていいから // {体重|たいじゅう}がすぐに{減|へ}ったから // {友達|ともだち}と{一緒|いっしょ}に{歩|ある}いたから // {会費|かいひ}を{払|はら}っていたから // やることが簡単だから、やめる理由も見つからない.
?{歩|ある}き{始|はじ}めてから、どんなことが{変|か}わったか。 // よく{眠|ねむ}れて、{知|し}っている{店|みせ}が{増|ふ}えた // {体重|たいじゅう}がかなり{減|へ}った // {新|あたら}しい{服|ふく}とくつを{買|か}った // {帰|かえ}りの{電車|でんしゃ}がなくなった // 体重はほとんど変わっていない.
?{筆者|ひっしゃ}が{一番|いちばん}{言|い}いたいことは{何|なに}か。 // {無理|むり}なくできる{方法|ほうほう}を{見|み}つけるのがいい // {強|つよ}い{気持|きも}ちがなければ{続|つづ}かない // {近|ちか}い{道|みち}を{歩|ある}いたほうがいい // スポーツクラブに{入|はい}るべきだ // 頑張らなくてもできる形を見つけること.
#L // {市民|しみん}プールのご{案内|あんない} // Información de la piscina municipal
【{開|ひら}いている{時間|じかん}】{午前|ごぜん}{九時|くじ}〜{午後|ごご}{八時|はちじ}（{土曜日|どようび}・{日曜日|にちようび}は{午後|ごご}{六時|ろくじ}まで）。{毎週|まいしゅう}{月曜日|げつようび}はお{休|やす}みです。{月曜日|げつようび}が{祝日|しゅくじつ}の{場合|ばあい}は、{次|つぎ}の{日|ひ}が{休|やす}みになります。 // [Horario] De 9:00 a 20:00 (sábados y domingos, hasta las 18:00). Los lunes está cerrado. Si el lunes es festivo, se cierra al día siguiente.
【{料金|りょうきん}】{大人|おとな}{五百円|ごひゃくえん}、{中学生|ちゅうがくせい}{以下|いか}{二百円|にひゃくえん}。{六十|ろくじゅう}{五歳|ごさい}{以上|いじょう}の{方|かた}は{三百円|さんびゃくえん}です（{年齢|ねんれい}の{分|わ}かるものを{見|み}せてください）。{十回|じゅっかい}{分|ぶん}の{料金|りょうきん}で{十一回|じゅういっかい}{使|つか}える{券|けん}もあります。 // [Precios] Adultos, 500 yenes; hasta secundaria, 200. Mayores de 65 años, 300 (muestren un documento con la edad). También hay un bono de once usos por el precio de diez.
【{水泳|すいえい}{教室|きょうしつ}】{火曜日|かようび}と{木曜日|もくようび}の{午前|ごぜん}{十時|じゅうじ}から{一時間|いちじかん}。{料金|りょうきん}のほかに、{一回|いっかい}{三百円|さんびゃくえん}が{必要|ひつよう}です。{三日前|みっかまえ}までに、{電話|でんわ}か{受付|うけつけ}で{申|もう}し{込|こ}んでください。 // [Clases de natación] Martes y jueves a las 10:00, una hora. Se pagan 300 yenes por clase, además de la entrada. Inscríbanse con tres días de antelación, por teléfono o en recepción.
【お{願|ねが}い】{小学校|しょうがっこう}{三年生|さんねんせい}{以下|いか}のお{子|こ}さんは、{必|かなら}ず{大人|おとな}と{一緒|いっしょ}に{入|はい}ってください。{水|みず}の{中|なか}では、{時計|とけい}や{眼鏡|めがね}を{外|はず}してください。{食|た}べ{物|もの}は、{入|い}り{口|ぐち}の{横|よこ}の{休憩|きゅうけい}{室|しつ}で{食|た}べることができます。 // [Rogamos] Los niños hasta tercero de primaria deben entrar siempre con un adulto. Quítense relojes y gafas en el agua. Se puede comer en la sala de descanso junto a la entrada.
?{大人|おとな}が{一人|ひとり}で{水泳|すいえい}{教室|きょうしつ}に{一回|いっかい}{参加|さんか}する{場合|ばあい}、{全部|ぜんぶ}でいくら{払|はら}うか。 // {八百円|はっぴゃくえん} // {五百円|ごひゃくえん} // {三百円|さんびゃくえん} // {千円|せんえん} // 500 de entrada + 300 de la clase.
?この{日|ひ}にプールを{使|つか}えるのはだれか。 // {日曜日|にちようび}の{午後|ごご}{五時|ごじ}に{行|い}く{高校生|こうこうせい} // {祝日|しゅくじつ}ではない{月曜日|げつようび}に{行|い}く{会社員|かいしゃいん} // {土曜日|どようび}の{午後|ごご}{七時|しちじ}に{行|い}く{大人|おとな} // {一人|ひとり}で{行|い}く{小学校|しょうがっこう}{二年生|にねんせい} // Los domingos abre hasta las seis. Los otros fallan por el día, la hora o la edad.
?してもいいことはどれか。 // {休憩|きゅうけい}{室|しつ}でお{弁当|べんとう}を{食|た}べる // {眼鏡|めがね}をかけて{泳|およ}ぐ // {前|まえ}の{日|ひ}に{教室|きょうしつ}を{申|もう}し{込|こ}む // {時計|とけい}をしたまま{水|みず}に{入|はい}る // 食べ物は…休憩室で食べることができます.
#L // {留学生|りゅうがくせい}のための{一日|いちにち}バス{旅行|りょこう} // Excursión en autobús para estudiantes extranjeros
【{日時|にちじ}】{十月|じゅうがつ}{十二日|じゅうににち}（{土|ど}）{午前|ごぜん}{八時|はちじ}に{大学|だいがく}の{正門前|せいもんまえ}に{集|あつ}まってください。{午後|ごご}{六時|ろくじ}ごろ、{同|おな}じ{場所|ばしょ}に{戻|もど}る{予定|よてい}です。{雨|あめ}でも{行|おこな}いますが、{台風|たいふう}の{場合|ばあい}は{中止|ちゅうし}し、お{金|かね}をお{返|かえ}しします。 // [Fecha] Sábado 12 de octubre; reunión a las 8:00 ante la puerta principal de la universidad. Vuelta prevista al mismo sitio hacia las 18:00. Se hace aunque llueva; en caso de tifón se cancela y se devuelve el dinero.
【{行|い}く{所|ところ}】{午前|ごぜん}はりんご{農園|のうえん}でりんごを{取|と}ります。{昼|ひる}は、そばを{作|つく}って{食|た}べる{体験|たいけん}をします。そばが{食|た}べられない{人|ひと}には、うどんを{用意|ようい}しますので、{申|もう}し{込|こ}みのときに{書|か}いてください。{午後|ごご}は、{古|ふる}い{町|まち}を{自由|じゆう}に{歩|ある}きます。 // [Lugares] Por la mañana recogeremos manzanas en una finca. A mediodía haremos y comeremos soba. Para quien no pueda comerlo habrá udon; indíquenlo en la inscripción. Por la tarde, paseo libre por la ciudad antigua.
【{参加|さんか}{費|ひ}】{二|に}{千|せん}{五百円|ごひゃくえん}。りんご{二|ふた}つと{昼|ひる}ご{飯|はん}が{入|はい}っています。{友達|ともだち}や{家族|かぞく}も{一緒|いっしょ}に{参加|さんか}できますが、{留学生|りゅうがくせい}でない{方|かた}は{三千|さんぜん}{五百円|ごひゃくえん}です。 // [Precio] 2500 yenes. Incluye dos manzanas y la comida. Pueden venir amigos y familiares, pero quienes no sean estudiantes extranjeros pagan 3500.
【{申|もう}し{込|こ}み】{九月|くがつ}{三十日|さんじゅうにち}までに、{国際|こくさい}センターの{窓口|まどぐち}へお{金|かね}を{持|も}って{来|き}てください。{電話|でんわ}とメールでは{受|う}け{付|つ}けていません。{四|よん}{十人|じゅうにん}になったら、{締|し}め{切|き}りの{前|まえ}でも{終|お}わります。 // [Inscripción] Hasta el 30 de septiembre, en la ventanilla del Centro Internacional, con el dinero. No se admite por teléfono ni por correo. Al llegar a cuarenta personas se cierra, aunque no haya terminado el plazo.
?{留学生|りゅうがくせい}のリンさんが、{日本人|にほんじん}の{友達|ともだち}{一人|ひとり}と{参加|さんか}する。{二人|ふたり}でいくら{払|はら}うか。 // {六|ろく}{千円|せんえん} // {五千円|ごせんえん} // {七|なな}{千円|せんえん} // {三千|さんぜん}{五百円|ごひゃくえん} // 2500 + 3500.
?そばが{食|た}べられない{人|ひと}は、どうすればいいか。 // {申|もう}し{込|こ}むときに{知|し}らせる // {昼|ひる}ご{飯|はん}を{持|も}って{行|い}く // {当日|とうじつ}、{店|みせ}の{人|ひと}に{話|はな}す // {昼|ひる}は{参加|さんか}しない // 申し込みのときに書いてください.
?この{旅行|りょこう}について、{正|ただ}しいものはどれか。 // {早|はや}く{申|もう}し{込|こ}みが{終|お}わることがある // {雨|あめ}が{降|ふ}ったら{中止|ちゅうし}になる // メールで{申|もう}し{込|こ}める // {帰|かえ}りは{駅|えき}で{終|お}わる // Si se llega a cuarenta personas se cierra antes.
#E // {引|ひ}っ{越|こ}しの{日|ひ} // El día de la mudanza
Yumi: {来週|らいしゅう}の{引|ひ}っ{越|こ}し、{手伝|てつだ}うよ。{何時|なんじ}に{行|い}けばいい？ // Te ayudo con la mudanza de la semana que viene. ¿A qué hora voy?
Ken: ありがとう。{車|くるま}が{来|く}るのは{十時|じゅうじ}なんだけど、その{前|まえ}に{箱|はこ}を{下|した}まで{運|はこ}んでおきたいんだ。 // Gracias. El camión llega a las diez, pero antes quiero bajar las cajas.
Yumi: じゃあ、{九時|くじ}でいい？ // Entonces, ¿a las nueve?
Ken: うん。でも、{箱|はこ}が{思|おも}ったより{多|おお}くて……。{八時|はちじ}{半|はん}でもいいかな。 // Sí. Aunque hay más cajas de las que pensaba... ¿Puede ser a las ocho y media?
Yumi: いいよ。{飲|の}み{物|もの}は{私|わたし}が{買|か}って{行|い}くね。 // Vale. Yo llevo las bebidas.
Ken: {助|たす}かる。{昼|ひる}は、ピザでも{取|と}ろう。 // Qué bien. A mediodía pedimos una pizza.
?{女|おんな}の{人|ひと}は、{何時|なんじ}に{行|い}くか。 // {八時|はちじ}{半|はん} // {九時|くじ} // {十時|じゅうじ} // {八時|はちじ} // Primero dicen las nueve, pero al final «八時半でもいいかな» «いいよ».
?{女|おんな}の{人|ひと}は、{来|く}る{前|まえ}に{何|なに}をするか。 // {飲|の}み{物|もの}を{買|か}う // {箱|はこ}を{運|はこ}ぶ // ピザを{買|か}う // {車|くるま}を{呼|よ}ぶ // 飲み物は私が買って行くね.
#E // なくした{財布|さいふ} // La cartera perdida
Vecina: すみません、{昨日|きのう}、こちらで{財布|さいふ}をなくしたようなんですが。 // Perdone, creo que ayer perdí la cartera aquí.
Jefe de estación: どのような{財布|さいふ}でしょうか。 // ¿Cómo es la cartera?
Vecina: {黒|くろ}くて{小|ちい}さい{財布|さいふ}です。{中|なか}にお{金|かね}はほとんど{入|はい}っていませんが、{家族|かぞく}の{写真|しゃしん}が{入|はい}っているんです。 // Pequeña y negra. Casi no lleva dinero, pero hay una foto de mi familia.
Jefe de estación: {黒|くろ}い{財布|さいふ}は{三|みっ}つ{届|とど}いていますが、{写真|しゃしん}が{入|はい}っているものはないですね。{大|おお}きい{駅|えき}のほうに{届|とど}いているかもしれません。{電話|でんわ}で{聞|き}いてみましょう。 // Han llegado tres carteras negras, pero ninguna con foto. Puede que esté en la estación grande. Voy a llamar para preguntar.
Vecina: お{願|ねが}いします。お{金|かね}はいいんですが、{写真|しゃしん}だけは{返|かえ}ってきてほしくて。 // Se lo agradezco. El dinero me da igual, pero la foto sí quiero recuperarla.
?{駅|えき}の{人|ひと}は、これから{何|なに}をするか。 // ほかの{駅|えき}に{電話|でんわ}をする // {黒|くろ}い{財布|さいふ}を{渡|わた}す // {写真|しゃしん}を{撮|と}る // {警察|けいさつ}に{行|い}く // 電話で聞いてみましょう.
?{女|おんな}の{人|ひと}が{困|こま}っているのは、なぜか。 // {大切|たいせつ}な{写真|しゃしん}が{入|はい}っているから // お{金|かね}がたくさん{入|はい}っているから // {財布|さいふ}が{高|たか}かったから // カードが{入|はい}っているから // «写真だけは返ってきてほしくて».
#E // {発表|はっぴょう}の{準備|じゅんび} // Preparando la exposición
Profesora: {発表|はっぴょう}の{準備|じゅんび}は{進|すす}んでいますか。 // ¿Avanza la preparación de la exposición?
Estudiante: はい。{写真|しゃしん}も{集|あつ}めましたし、{話|はな}す{内容|ないよう}も{決|き}まりました。ただ、{練習|れんしゅう}してみたら、{二十分|にじゅっぷん}もかかってしまって。 // Sí. He reunido las fotos y tengo claro el contenido. Pero al ensayar tardé veinte minutos.
Profesora: {発表|はっぴょう}は{十五分|じゅうごふん}ですよね。{早|はや}く{話|はな}すのは、よくないですよ。 // La exposición es de quince, ¿no? Hablar deprisa no es buena idea.
Estudiante: {写真|しゃしん}を{減|へ}らしたほうがいいでしょうか。 // ¿Debería quitar fotos?
Profesora: {写真|しゃしん}は{分|わ}かりやすいから、そのままでいいと{思|おも}います。それより、{最初|さいしょ}の{町|まち}の{歴史|れきし}の{部分|ぶぶん}を{短|みじか}くしたらどうですか。 // Las fotos ayudan a entender; déjalas así. Mejor acorta la parte del principio sobre la historia de la ciudad.
Estudiante: {分|わ}かりました。やってみます。 // De acuerdo. Lo intentaré.
?{学生|がくせい}は、{何|なに}に{困|こま}っているか。 // {発表|はっぴょう}が{長|なが}すぎること // {写真|しゃしん}が{足|た}りないこと // {内容|ないよう}が{決|き}まらないこと // {練習|れんしゅう}する{時間|じかん}がないこと // Tarda veinte minutos y son quince.
?{学生|がくせい}は、これからどうするか。 // {歴史|れきし}の{話|はなし}を{短|みじか}くする // {写真|しゃしん}を{少|すく}なくする // もっと{早|はや}く{話|はな}す // {新|あたら}しい{写真|しゃしん}を{撮|と}る // 歴史の部分を短くしたらどうですか.
#E // {部屋|へや}を{探|さが}す // Buscando piso
Recepcionista: こちらの{部屋|へや}は、{駅|えき}から{三分|さんぷん}で、とても{便利|べんり}ですよ。 // Este piso está a tres minutos de la estación, es muy cómodo.
Mai: いいですね。でも、{線路|せんろ}が{近|ちか}いので、{音|おと}が{気|き}になりそうです。 // Está bien. Pero las vías quedan cerca y seguramente me molestará el ruido.
Recepcionista: では、こちらはいかがですか。{駅|えき}から{十五分|じゅうごふん}ですが、{静|しず}かで、{部屋|へや}も{広|ひろ}いです。 // ¿Y este? Está a quince minutos, pero es tranquilo y más amplio.
Mai: {家|いえ}で{仕事|しごと}をすることが{多|おお}いので、{静|しず}かなほうがいいですね。{家賃|やちん}はどうですか。 // Trabajo mucho en casa, así que prefiero que sea tranquilo. ¿Y el alquiler?
Recepcionista: {一|ひと}つ{目|め}の{部屋|へや}と{同|おな}じです。 // Igual que el primero.
Mai: じゃあ、そちらを{見|み}せてもらえますか。 // Entonces, ¿me puede enseñar ese?
?{女|おんな}の{人|ひと}は、なぜ{一|ひと}つ{目|め}の{部屋|へや}を{選|えら}ばなかったか。 // うるさそうだから // {駅|えき}から{遠|とお}いから // {家賃|やちん}が{高|たか}いから // {部屋|へや}が{古|ふる}いから // 音が気になりそうです.
?{女|おんな}の{人|ひと}がこれから{見|み}る{部屋|へや}は、どんな{部屋|へや}か。 // {駅|えき}から{少|すこ}し{遠|とお}いが、{静|しず}かな{部屋|へや} // {駅|えき}に{近|ちか}くて、{狭|せま}い{部屋|へや} // {家賃|やちん}が{安|やす}くて、{古|ふる}い{部屋|へや} // {線路|せんろ}の{近|ちか}くの、{広|ひろ}い{部屋|へや} // 駅から十五分ですが、静かで、部屋も広い.
#E // {母|はは}の{誕生日|たんじょうび} // El cumpleaños de mamá
Aya: お{母|かあ}さんの{誕生日|たんじょうび}、{何|なに}をあげる？ // ¿Qué le regalamos a mamá por su cumpleaños?
Haru: {去年|きょねん}は{花|はな}だったから、{今年|ことし}は{違|ちが}うものがいいな。かばんは？ // El año pasado fueron flores, este año mejor otra cosa. ¿Un bolso?
Aya: この{間|あいだ}、{自分|じぶん}で{買|か}ってたよ。それより、{旅行|りょこう}に{行|い}きたいって{言|い}ってなかった？ // Se compró uno hace poco. Además, ¿no decía que quería irse de viaje?
Haru: {言|い}ってたね。でも、{旅行|りょこう}は{高|たか}いから、{二人|ふたり}では{無理|むり}だよ。 // Sí que lo decía. Pero un viaje es caro, no nos llega entre los dos.
Aya: お{父|とう}さんにも{頼|たの}めば、{温泉|おんせん}に{一泊|いっぱく}ぐらいできるんじゃない？ // Si se lo pedimos también a papá, ¿no nos daría para una noche en un onsen?
Haru: そうだね。{今晩|こんばん}、{聞|き}いてみよう。 // Es verdad. Esta noche se lo preguntamos.
?{二人|ふたり}は、{何|なに}をあげたいと{思|おも}っているか。 // {旅行|りょこう} // {花|はな} // かばん // {料理|りょうり} // 温泉に一泊.
?{二人|ふたり}は、{今晩|こんばん}{何|なに}をするか。 // お{父|とう}さんに{相談|そうだん}する // {温泉|おんせん}を{予約|よやく}する // かばんを{買|か}いに{行|い}く // お{母|かあ}さんに{聞|き}く // お父さんにも頼めば… 今晩、聞いてみよう.
#E // {病院|びょういん}の{受付|うけつけ} // En la recepción del médico
Recepcionista: {本日|ほんじつ}は、どうなさいましたか。 // ¿Qué le ocurre hoy?
Paciente: {三日前|みっかまえ}から、せきが{止|と}まらないんです。 // Llevo tres días con una tos que no para.
Recepcionista: {熱|ねつ}はありますか。 // ¿Tiene fiebre?
Paciente: {昨日|きのう}まではあったんですが、{今朝|けさ}は{下|さ}がりました。 // Hasta ayer sí, pero esta mañana ya había bajado.
Recepcionista: {分|わ}かりました。では、この{紙|かみ}に{詳|くわ}しく{書|か}いて、お{待|ま}ちください。{今日|きょう}は{混|こ}んでいるので、{一時間|いちじかん}ほどかかります。{外|そと}に{出|で}る{場合|ばあい}は、{声|こえ}をかけてください。 // De acuerdo. Rellene este papel con los detalles y espere. Hoy hay mucha gente; tardará cerca de una hora. Si va a salir, avíseme.
Paciente: じゃあ、{書|か}いてから、{向|む}かいの{喫茶店|きっさてん}で{待|ま}っています。 // Entonces lo relleno y espero en la cafetería de enfrente.
?{男|おとこ}の{人|ひと}は、{今|いま}どんな{様子|ようす}か。 // せきが{出|で}るが、{熱|ねつ}はない // {熱|ねつ}はあるが、せきは{出|で}ない // せきも{熱|ねつ}もある // どちらも{治|なお}った // 今朝は下がりました; la tos sigue.
?{男|おとこ}の{人|ひと}は、この{後|あと}まず{何|なに}をするか。 // {紙|かみ}に{書|か}く // {喫茶店|きっさてん}に{行|い}く // {薬|くすり}をもらう // {熱|ねつ}を{測|はか}る // 書いてから、喫茶店で待っています.
#E // {新|あたら}しい{図書室|としょしつ} // La nueva sala de lectura
Presentadora: {今日|きょう}は、{小学校|しょうがっこう}の{図書室|としょしつ}を{新|あたら}しくした、{木|き}{村|むら}さんにお{話|はなし}を{伺|うかが}います。{以前|いぜん}は、あまり{子|こ}どもが{来|こ}なかったそうですね。 // Hoy hablamos con Kimura, que ha renovado la biblioteca de un colegio. Dicen que antes iban pocos niños.
Librera: はい。{一日|いちにち}に{五人|ごにん}ぐらいでした。{本|ほん}は{一万|いちまん}{冊|さつ}もあるのに、もったいないと{思|おも}ったんです。 // Sí, unos cinco al día. Teníamos diez mil libros y me parecía una pena.
Presentadora: それで、{新|あたら}しい{本|ほん}を{買|か}ったんですか。 // ¿Y compró libros nuevos?
Librera: いいえ、{反対|はんたい}です。{古|ふる}くて{読|よ}めない{本|ほん}を、{三千|さんぜん}{冊|さつ}{減|へ}らしました。すると、{棚|たな}に{場所|ばしょ}ができたので、{表紙|ひょうし}が{見|み}えるように{置|お}けるようになったんです。 // No, al contrario. Quité tres mil libros viejos que ya no se podían leer. Así quedó sitio en las estanterías y pudimos colocarlos mostrando la portada.
Presentadora: なるほど。それだけで{変|か}わるものですか。 // Ya veo. ¿Y solo con eso cambia algo?
Librera: {次|つぎ}の{週|しゅう}には、{倍|ばい}になりました。でも、{一番|いちばん}よかったのは、{床|ゆか}に{座|すわ}って{読|よ}めるようにしたことですね。{子|こ}どもは、いすより{床|ゆか}が{好|す}きなんです。 // A la semana siguiente venía el doble. Pero lo mejor fue dejar que leyeran sentados en el suelo. A los niños les gusta más el suelo que las sillas.
Presentadora: {今|いま}は、{毎日|まいにち}どのぐらい{来|く}るんですか。 // ¿Y ahora cuántos van al día?
Librera: {六|ろく}{十人|じゅうにん}ぐらいです。{今度|こんど}は、{子|こ}どもたちに{本|ほん}を{紹介|しょうかい}するカードを{書|か}いてもらおうと{思|おも}っています。{友達|ともだち}がすすめる{本|ほん}は、{先生|せんせい}がすすめる{本|ほん}より、ずっと{人気|にんき}がありますから。 // Unos sesenta. Ahora quiero pedirles que escriban tarjetas recomendando libros. Los que recomienda un amigo gustan mucho más que los que recomienda el profesor.
?{以前|いぜん}の{図書室|としょしつ}は、どんな{様子|ようす}だったか。 // {本|ほん}は{多|おお}いが、{来|く}る{子|こ}どもが{少|すく}なかった // {本|ほん}が{少|すく}なくて、だれも{来|こ}なかった // {子|こ}どもが{多|おお}くて、{座|すわ}れなかった // {新|あたら}しい{本|ほん}ばかりだった // Diez mil libros y cinco niños al día.
?{木|き}{村|むら}さんは、まず{何|なに}をしたか。 // {古|ふる}い{本|ほん}を{減|へ}らした // {新|あたら}しい{本|ほん}を{買|か}った // いすを{増|ふ}やした // カードを{作|つく}った // 古くて読めない本を、三千冊減らしました.
?{木|き}{村|むら}さんが、{一番|いちばん}よかったと{思|おも}っていることは{何|なに}か。 // {床|ゆか}で{読|よ}めるようにしたこと // {表紙|ひょうし}が{見|み}えるように{置|お}いたこと // {本|ほん}の{数|かず}が{増|ふ}えたこと // {先生|せんせい}が{本|ほん}をすすめたこと // 一番よかったのは、床に座って読めるようにしたこと.
?{木|き}{村|むら}さんは、これから{何|なに}をしたいと{思|おも}っているか。 // {子|こ}どもに{本|ほん}を{紹介|しょうかい}してもらう // {先生|せんせい}に{本|ほん}を{選|えら}んでもらう // {図書室|としょしつ}をもっと{広|ひろ}くする // {毎日|まいにち}{来|く}る{子|こ}どもを{数|かぞ}える // 子どもたちに本を紹介するカードを書いてもらおう.
#E // {店|みせ}を{続|つづ}ける{理由|りゆう} // Por qué sigue abierta la tienda
Reportera: こちらの{食堂|しょくどう}は、{今年|ことし}で{五十年|ごじゅうねん}だそうですね。おめでとうございます。 // Este comedor cumple cincuenta años, según me dicen. Enhorabuena.
Cocinero: ありがとうございます。でも、{実|じつ}は{去年|きょねん}、{店|みせ}を{閉|し}めるつもりだったんですよ。 // Gracias. Pero la verdad es que el año pasado pensaba cerrar.
Reportera: えっ、どうしてですか。お{客|きゃく}さんはたくさんいますよね。 // ¿Cómo? ¿Por qué? Si tienen muchos clientes.
Cocinero: ええ。でも、{私|わたし}も{七|なな}{十|じゅう}を{過|す}ぎて、{朝早|あさはや}く{市場|いちば}へ{行|い}くのが{大変|たいへん}になりましてね。{息子|むすこ}は{会社|かいしゃ}で{働|はたら}いていますし。 // Sí. Pero ya he pasado de los setenta y se me hacía duro ir temprano al mercado. Y mi hijo trabaja en una empresa.
Reportera: それなのに、{続|つづ}けることにしたのはなぜですか。 // Y aun así decidió seguir. ¿Por qué?
Cocinero: {毎日|まいにち}{来|き}ていた{学生|がくせい}さんが、「ぼくが{市場|いちば}へ{行|い}きます」と{言|い}ってくれたんです。{冗談|じょうだん}かと{思|おも}ったら、{次|つぎ}の{日|ひ}の{朝|あさ}{五時|ごじ}に、{本当|ほんとう}に{店|みせ}の{前|まえ}に{立|た}っていました。 // Un estudiante que venía todos los días me dijo: «Al mercado iré yo». Creí que era broma, pero a la mañana siguiente, a las cinco, estaba de verdad delante de la tienda.
Reportera: それはすごいですね。{今|いま}もその{方|かた}が？ // Qué increíble. ¿Y sigue yendo?
Cocinero: {今|いま}は、{台所|だいどころ}で{魚|さかな}を{切|き}っていますよ。{大学|だいがく}を{卒業|そつぎょう}したら、ここで{働|はたら}きたいそうです。{味|あじ}は{教|おし}えられますが、あの{気持|きも}ちは{教|おし}えられませんからね。{安心|あんしん}して{任|まか}せられます。 // Ahora mismo está en la cocina cortando pescado. Dice que quiere trabajar aquí cuando se gradúe. El sabor se puede enseñar, pero esas ganas no. Puedo dejárselo tranquilo.
?{店|みせ}の{人|ひと}が、{店|みせ}を{閉|し}めようと{思|おも}ったのはなぜか。 // {年|とし}を{取|と}って、{仕事|しごと}が{大変|たいへん}になったから // {客|きゃく}が{少|すく}なくなったから // {息子|むすこ}に{反対|はんたい}されたから // {市場|いちば}がなくなったから // 七十を過ぎて、市場へ行くのが大変に.
?{店|みせ}を{続|つづ}けることにしたのは、なぜか。 // {学生|がくせい}が{手伝|てつだ}うと{言|い}ったから // {息子|むすこ}が{会社|かいしゃ}をやめたから // {五十年|ごじゅうねん}のお{祝|いわ}いをしたかったから // {市場|いちば}が{近|ちか}くなったから // «ぼくが市場へ行きます».
?{学生|がくせい}について、{正|ただ}しいものはどれか。 // {卒業|そつぎょう}したら、この{店|みせ}で{働|はたら}きたい // {市場|いちば}で{働|はたら}いている // {店|みせ}の{人|ひと}の{息子|むすこ}だ // {冗談|じょうだん}を{言|い}うのが{好|す}きだ // 大学を卒業したら、ここで働きたいそうです.
?{店|みせ}の{人|ひと}は、{学生|がくせい}のどんなところをいいと{思|おも}っているか。 // {仕事|しごと}をしたいという{強|つよ}い{気持|きも}ち // {魚|さかな}を{切|き}るのが{上手|じょうず}なところ // {毎日|まいにち}たくさん{食|た}べるところ // {味|あじ}がよく{分|わ}かるところ // 味は教えられますが、あの気持ちは教えられません.
#G // {朝|あさ}のラジオ // La radio de la mañana
Locutora: ラジオで{男|おとこ}の{人|ひと}が{話|はな}しています。 // Un hombre habla en la radio.
Jubilado: {仕事|しごと}をやめてから、{困|こま}ったことがありました。{曜日|ようび}が{分|わ}からなくなったんです。{毎日|まいにち}が{休|やす}みだと、{日曜日|にちようび}のうれしさもなくなりました。 // Cuando dejé de trabajar tuve un problema: ya no sabía en qué día estaba. Si todos los días son fiesta, el domingo deja de hacer ilusión.
Jubilado: それで、{週|しゅう}に{三日|みっか}だけ、{近所|きんじょ}の{公園|こうえん}を{掃除|そうじ}することにしました。お{金|かね}はもらえませんが、{休|やす}みの{日|ひ}の{朝|あさ}ご{飯|はん}が、またおいしくなったんですよ。 // Así que decidí limpiar el parque del barrio tres días por semana. No me pagan, pero el desayuno de los días libres vuelve a saberme bien.
Jubilado: {休|やす}みは、することがあるからこそ、うれしいんですね。 // Los descansos alegran precisamente porque uno tiene cosas que hacer.
?{男|おとこ}の{人|ひと}が{一番|いちばん}{言|い}いたいことは{何|なん}ですか。 // することがあるから、{休|やす}みが{楽|たの}しい // {公園|こうえん}はいつもきれいにするべきだ // {仕事|しごと}は{早|はや}くやめたほうがいい // {朝|あさ}ご{飯|はん}は{大切|たいせつ}だ // Lo resume al final: 休みは、することがあるからこそ、うれしい.
#G // デパートの{店員|てんいん}の{話|はなし} // Lo que cuenta un dependiente
Locutora: {会社|かいしゃ}の{集|あつ}まりで、デパートの{店員|てんいん}が{話|はな}しています。 // Un dependiente de unos grandes almacenes habla en una reunión.
Vendedor: {新人|しんじん}のころは、{商品|しょうひん}の{説明|せつめい}を{全部|ぜんぶ}{覚|おぼ}えて、お{客|きゃく}{様|さま}に{長|なが}く{話|はな}していました。でも、あまり{売|う}れませんでした。 // De novato me aprendía toda la información de los productos y les hablaba largo rato a los clientes. Pero vendía poco.
Vendedor: ある{日|ひ}、{先輩|せんぱい}が、お{客|きゃく}{様|さま}に{質問|しつもん}ばかりしているのに{気|き}がつきました。だれが{使|つか}うのか、どこで{使|つか}うのか。{話|はな}すのは、ほとんどお{客|きゃく}{様|さま}なんです。 // Un día me fijé en que un compañero veterano no hacía más que preguntar: quién lo va a usar, dónde. Quien hablaba era casi siempre el cliente.
Vendedor: それからは、{私|わたし}もまず{聞|き}くようにしました。すると、{短|みじか}い{説明|せつめい}でも、{喜|よろこ}んで{買|か}っていただけるようになったんです。 // Desde entonces yo también procuro escuchar primero. Y ahora, con una explicación breve, compran encantados.
?{男|おとこ}の{人|ひと}は、{何|なに}について{話|はな}していますか。 // お{客|きゃく}{様|さま}の{話|はなし}を{聞|き}く{大切|たいせつ}さ // {商品|しょうひん}の{説明|せつめい}の{覚|おぼ}え{方|かた} // {先輩|せんぱい}との{付|つ}き{合|あ}い{方|かた} // よく{売|う}れる{商品|しょうひん} // Vende más desde que pregunta y escucha.
#G // {市|し}のお{知|し}らせ // Aviso del ayuntamiento
Locutora: {町|まち}の{放送|ほうそう}が{流|なが}れています。 // Suena la megafonía municipal.
Megafonía: {市役所|しやくしょ}からお{知|し}らせいたします。このところ、{晴|は}れた{日|ひ}が{続|つづ}き、{空気|くうき}がとても{乾|かわ}いています。 // Aviso del ayuntamiento. Últimamente se suceden los días despejados y el aire está muy seco.
Megafonía: {昨日|きのう}も、{隣|となり}の{町|まち}で{山|やま}{火事|かじ}がありました。{外|そと}でごみや{葉|は}を{燃|も}やすのは、おやめください。たばこの{火|ひ}は、{完全|かんぜん}に{消|き}えたことを{確|たし}かめてください。 // Ayer mismo hubo un incendio forestal en el pueblo de al lado. No quemen basura ni hojas al aire libre. Asegúrense de que los cigarrillos quedan bien apagados.
Megafonía: {煙|けむり}を{見|み}つけたら、すぐに{消防署|しょうぼうしょ}に{連絡|れんらく}してください。 // Si ven humo, avisen enseguida a los bomberos.
?{放送|ほうそう}は、{何|なに}について{知|し}らせていますか。 // {火事|かじ}に{気|き}をつけること // {晴|は}れの{日|ひ}が{続|つづ}くこと // ごみを{出|だ}す{日|ひ} // {隣|となり}の{町|まち}の{祭|まつ}り // El tiempo seco es el motivo; el aviso es sobre los incendios.
#G // {先生|せんせい}の{思|おも}い{出|で} // Un recuerdo del profesor
Locutora: {学校|がっこう}の{集|あつ}まりで、{女|おんな}の{人|ひと}が{話|はな}しています。 // Una mujer habla en un acto del colegio.
Profesora: {子|こ}どものころ、{私|わたし}は{人|ひと}の{前|まえ}で{話|はな}すのが{大|だい}の{苦手|にがて}でした。{名前|なまえ}を{呼|よ}ばれるだけで、{顔|かお}が{赤|あか}くなったものです。 // De pequeña llevaba fatal hablar en público. Me ponía roja solo con que me nombraran.
Profesora: ある{日|ひ}、{担任|たんにん}の{先生|せんせい}が「{声|こえ}が{小|ちい}さいのは、よく{考|かんが}えているからだね」と{言|い}ってくださいました。{直|なお}しなさい、とは{一度|いちど}も{言|い}われませんでした。 // Un día mi tutor me dijo: «Hablas bajito porque piensas mucho las cosas». Ni una sola vez me dijo que lo corrigiera.
Profesora: あの{言葉|ことば}があったから、{私|わたし}は{今|いま}、こうして{皆|みな}さんの{前|まえ}に{立|た}っています。だから{私|わたし}も、{子|こ}どもの{悪|わる}いところではなく、いいところを{言葉|ことば}にしたいんです。 // Gracias a aquellas palabras estoy hoy aquí, delante de ustedes. Por eso yo también quiero poner en palabras lo bueno de los niños, no lo malo.
?{女|おんな}の{人|ひと}が{一番|いちばん}{伝|つた}えたいことは{何|なん}ですか。 // {子|こ}どものいいところを{言葉|ことば}で{伝|つた}えたい // {大|おお}きい{声|こえ}で{話|はな}す{練習|れんしゅう}が{必要|ひつよう}だ // {子|こ}どもの{悪|わる}いところは{直|なお}すべきだ // {先生|せんせい}の{仕事|しごと}は{大変|たいへん}だ // Lo dice al final: いいところを言葉にしたい.
#G // {天気予報|てんきよほう}の{人|ひと}の{話|はなし} // El hombre del tiempo
Locutora: テレビで{天気予報|てんきよほう}の{人|ひと}が{話|はな}しています。 // El hombre del tiempo habla en la televisión.
Experto: {天気予報|てんきよほう}の「{雨|あめ}の{確率|かくりつ}{三十|さんじゅっ}パーセント」を、{弱|よわ}い{雨|あめ}だと{思|おも}っている{方|かた}が{多|おお}いようです。{実|じつ}は、{雨|あめ}の{強|つよ}さとは{関係|かんけい}がありません。 // Mucha gente cree que «un 30 % de probabilidad de lluvia» significa lluvia floja. En realidad no tiene nada que ver con la intensidad.
Experto: {同|おな}じ{予報|よほう}を{百回|ひゃっかい}{出|だ}したら、そのうち{三|さん}{十回|じゅっかい}は{雨|あめ}が{降|ふ}る、という{意味|いみ}なんです。ですから、{三十|さんじゅっ}パーセントでも、{強|つよ}い{雨|あめ}が{降|ふ}ることはあります。 // Quiere decir que, si damos cien veces ese pronóstico, llueve en treinta. Por eso, incluso con un 30 % puede caer un chaparrón.
Experto: {数字|すうじ}が{小|ちい}さくても、{大切|たいせつ}な{予定|よてい}のある{日|ひ}は、かさを{持|も}って{出|で}かけると{安心|あんしん}ですね。 // Aunque la cifra sea baja, si tiene algo importante, saldrá más tranquilo con un paraguas.
?{男|おとこ}の{人|ひと}は、{主|おも}に{何|なに}を{説明|せつめい}していますか。 // {雨|あめ}の{確率|かくりつ}の{意味|いみ} // {強|つよ}い{雨|あめ}が{降|ふ}る{理由|りゆう} // かさの{選|えら}び{方|かた} // {明日|あした}の{天気|てんき} // Aclara qué significa el porcentaje.
#G // {友達|ともだち}の{留守番|るすばん}{電話|でんわ} // El mensaje de una amiga
Locutora: {留守番|るすばん}{電話|でんわ}のメッセージを{聞|き}いています。 // Se oye un mensaje en el contestador.
Aya: もしもし、あやです。{土曜日|どようび}のコンサートのことなんだけど、チケットはちゃんと{取|と}れたから{安心|あんしん}して。 // Hola, soy Aya. Es por el concierto del sábado: las entradas ya las tengo, tranquila.
Aya: ただ、{会場|かいじょう}の{近|ちか}くの{店|みせ}が、その{日|ひ}はどこも{予約|よやく}でいっぱいなの。それで、{終|お}わってから{食|た}べるんじゃなくて、{始|はじ}まる{前|まえ}に、{駅|えき}の{近|ちか}くで{早|はや}めに{食|た}べない？ // Lo que pasa es que los sitios de al lado están todos llenos ese día. ¿Y si en vez de cenar al acabar comemos algo pronto, antes de que empiece, cerca de la estación?
Aya: {四時半|よじはん}ごろなら{空|あ}いてるみたい。それでよければ、{店|みせ}は{私|わたし}が{予約|よやく}しておくね。{返事|へんじ}、{待|ま}ってます。 // Parece que sobre las cuatro y media hay sitio. Si te parece bien, reservo yo. Espero tu respuesta.
?{女|おんな}の{人|ひと}が{電話|でんわ}した{一番|いちばん}の{目的|もくてき}は{何|なん}ですか。 // {食事|しょくじ}の{時間|じかん}を{変|か}えたいと{伝|つた}えること // チケットが{取|と}れなかったと{伝|つた}えること // コンサートをやめたいと{伝|つた}えること // {会場|かいじょう}の{場所|ばしょ}を{聞|き}くこと // Las entradas están; lo que propone es comer antes.
`;
loadTexts(N3_TEXT);
// avisos en los que buscar un dato (情報検索): tienen sitio propio en el simulacro
for (const id of ['L3_12', 'L3_26', 'L3_27']) LECTURAS.find(t => t.id === id).sub = 'info';
