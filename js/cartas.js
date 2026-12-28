'use strict';
// ============================================================
//  CARTAS A HANA: segunda parte de la historia principal
//  En otoño de 1992 la abuela volvió para buscar a Hana, de norte a sur, y no llegó a Okinawa.
//  Mismo formato que js/historia.js (que las lee a continuación de sus doce capítulos)
// ============================================================
const CARTAS_TEXT = `
%aomori|{土¦つち}の{中¦なか}の{村¦むら}|La aldea que durmió bajo tierra|Cronista Yae|oldlady|maquinistaam
P 1992{年|ねん} {十月|じゅうがつ}。ハナへ。{二十年|にじゅうねん}ぶりに {日本|にほん}へ {来|き}ました。{今度|こんど}は {北|きた}から {南|みなみ}へ {行|い}きます。{最後|さいご}は、あなたの {島|しま}です。 // Octubre de 1992. Para Hana: he vuelto a Japón después de veinte años. Esta vez voy de norte a sur. Al final está tu isla.
O {昔|むかし}、{外国|がいこく}の {女|おんな}の {人|ひと}が {船|ふね}の {前|まえ}で {手紙|てがみ}を {書|か}いて いました。{船|ふね}で {働|はたら}いて いた {人|ひと}が {覚|おぼ}えて いる はずです。 // Hace tiempo, una mujer extranjera escribía una carta delante del barco. Quien trabajaba en el barco debería acordarse. // ¿A quién tienes que buscar? // A quien trabajaba en el barco // A la mujer extranjera // A quien reparte las cartas // A quien vende billetes de barco
R Busca al antiguo marinero, en el muelle. // ああ、{覚|おぼ}えて いるよ。{北海道|ほっかいどう}へ {行|い}く {船|ふね}は、もう {四年|よねん} {前|まえ}に {終|お}わって いたんだ。それでも、{海|うみ}を {見|み}ながら {長|なが}い {手紙|てがみ}を {書|か}いて いた。 // Ah, sí que me acuerdo. El barco a Hokkaidō ya había dejado de funcionar cuatro años antes. Aun así, ella escribía una carta larga mirando el mar. // ¿Qué pasaba con el barco en 1992? // Ya no funcionaba desde hacía cuatro años // Salía cuatro veces al día // Acababa de estrenarse // Se había hundido cuatro años antes
V Vuelve con la cronista Yae y lee la historia de la aldea. // {長|なが}く {眠|ねむ}って いた ものも、{待|ま}って いれば {見|み}つかります。この {手紙|てがみ}も {同|おな}じですね。 // Lo que ha dormido mucho tiempo también se encuentra, si se espera. Con esta carta pasa lo mismo.
@1
{青森|あおもり}に、とても {古|ふる}い {村|むら}の {跡|あと}が あります。「{三内丸山|さんないまるやま}」と いいます。 // En Aomori están los restos de una aldea muy antigua. Se llama Sannai-Maruyama.
{人|ひと}が {住|す}んで いたのは、{五千九百年|ごせんきゅうひゃくねん} {前|まえ}から {四千二百年|よんせんにひゃくねん} {前|まえ}までです。 // Vivió gente en ella desde hace 5.900 años hasta hace 4.200.
{村|むら}の {人|ひと}は {森|もり}で {木|き}の {実|み}を {取|と}ったり、{海|うみ}で {魚|さかな}を {取|と}ったり して いました。 // Sus habitantes recogían frutos en el bosque y pescaban en el mar.
{栗|くり}の {木|き}も {大切|たいせつ}に {育|そだ}てて いたと {考|かんが}えられて います。 // Se cree que también cuidaban con esmero los castaños.
1992{年|ねん}、ここに {野球場|やきゅうじょう}を {作|つく}る {前|まえ}に、{土|つち}の {中|なか}を {調|しら}べました。 // En 1992, antes de construir aquí un campo de béisbol, se examinó el terreno.
すると、{家|いえ}や {道|みち}や {土器|どき}が たくさん {出|で}て きました。 // Entonces aparecieron muchísimas casas, caminos y vasijas.
{県|けん}は {野球場|やきゅうじょう}を やめて、{村|むら}の {跡|あと}を {残|のこ}すことに しました。{今|いま}は {誰|だれ}でも {見|み}ることが できます。 // La prefectura renunció al campo de béisbol y decidió conservar los restos. Hoy cualquiera puede verlos.
?{村|むら}の {人|ひと}は {何|なに}を して いましたか。 // {木|き}の {実|み}や {魚|さかな}を {取|と}って いました // {野球|やきゅう}を して いました // お{米|こめ}を {売|う}って いました // {電車|でんしゃ}を {作|つく}って いました // «森で 木の 実を 取ったり、海で 魚を 取ったり して いました».
?はじめは、ここに {何|なに}を {作|つく}る つもりでしたか。 // {野球場|やきゅうじょう} // {学校|がっこう} // {駅|えき} // {病院|びょういん} // «ここに 野球場を 作る 前に、土の 中を 調べました».
?{県|けん}は どう しましたか。 // {村|むら}の {跡|あと}を {残|のこ}しました // {野球場|やきゅうじょう}を {作|つく}りました // {土器|どき}を {売|う}りました // {栗|くり}の {木|き}を {切|き}りました // «野球場を やめて、村の 跡を 残すことに しました».
@2
{三内丸山遺跡|さんないまるやまいせき}は、{日本|にほん}で{最|もっと}も{大|おお}きな{縄文時代|じょうもんじだい}の{集落|しゅうらく}の{一|ひと}つである。 // El yacimiento de Sannai-Maruyama es uno de los mayores poblados de la época Jōmon en Japón.
{約|やく}5900{年前|ねんまえ}から4200{年前|ねんまえ}まで、{千年|せんねん}{以上|いじょう}にわたって{人々|ひとびと}が{住|す}み{続|つづ}けた。 // Estuvo habitado de forma continuada durante más de mil años, desde hace unos 5.900 hasta hace unos 4.200.
かつて{縄文人|じょうもんじん}は、{獲物|えもの}を{追|お}って{移動|いどう}する{人々|ひとびと}だと{思|おも}われていた。ところが、この{発見|はっけん}がその{見方|みかた}を{大|おお}きく{変|か}えた。 // Antes se pensaba que la gente Jōmon se desplazaba siguiendo a sus presas. Este descubrimiento cambió mucho esa idea.
{住居|じゅうきょ}のほかに、{墓|はか}や{道路|どうろ}、{大勢|おおぜい}が{集|あつ}まれる{建物|たてもの}の{跡|あと}まで{見|み}つかったからだ。 // Porque, además de viviendas, se hallaron tumbas, caminos e incluso restos de un edificio donde cabía mucha gente.
{遠|とお}くの{土地|とち}でとれる{石|いし}も{出土|しゅつど}しており、{船|ふね}で{広|ひろ}く{交流|こうりゅう}していたことがうかがえる。 // También aparecieron piedras procedentes de tierras lejanas, lo que sugiere amplios intercambios en barco.
{発掘|はっくつ}は{野球場|やきゅうじょう}の{建設|けんせつ}のための{調査|ちょうさ}だったが、{価値|かち}が{知|し}られると{工事|こうじ}は{中止|ちゅうし}された。 // La excavación era un estudio previo a la construcción de un campo de béisbol, pero al conocerse su valor se cancelaron las obras.
2021{年|ねん}、{周辺|しゅうへん}の{遺跡|いせき}とともに{世界遺産|せかいいさん}に{登録|とうろく}された。 // En 2021 fue declarado Patrimonio Mundial junto con otros yacimientos de la zona.
?この{発見|はっけん}によって、どんな{見方|みかた}が{変|か}わったか。 // {縄文人|じょうもんじん}は{移動|いどう}して{暮|く}らしていたという{見方|みかた} // {縄文人|じょうもんじん}は{船|ふね}を{使|つか}っていたという{見方|みかた} // {縄文人|じょうもんじん}は{墓|はか}を{作|つく}ったという{見方|みかた} // {青森|あおもり}は{寒|さむ}かったという{見方|みかた} // «獲物を追って移動する人々だと思われていた».
?{遠|とお}くの{土地|とち}の{石|いし}から{何|なに}が{分|わ}かるか。 // ほかの{地域|ちいき}と{交流|こうりゅう}があったこと // {石|いし}の{値段|ねだん}が{高|たか}かったこと // {地震|じしん}が{多|おお}かったこと // {戦争|せんそう}に{負|ま}けたこと // «船で広く交流していたことがうかがえる».
?{工事|こうじ}が{中止|ちゅうし}されたのはなぜか。 // {遺跡|いせき}の{価値|かち}が{知|し}られたから // お{金|かね}が{足|た}りなくなったから // {野球|やきゅう}の{人気|にんき}が{落|お}ちたから // {地震|じしん}で{壊|こわ}れたから // «価値が知られると工事は中止された».
@3
{文字|もじ}を{持|も}たなかった{人々|ひとびと}の{暮|く}らしは、{土|つち}に{残|のこ}された{痕跡|こんせき}から{読|よ}み{取|と}るほかない。 // La vida de quienes no tuvieron escritura solo puede leerse en las huellas que dejaron en la tierra.
{三内丸山|さんないまるやま}では、{直径|ちょっけい}{一|いち}メートルもの{栗|くり}の{柱|はしら}が{六本|ろっぽん}、{等間隔|とうかんかく}に{立|た}てられていた。だが、それが{何|なん}のための{施設|しせつ}だったのかは、いまだに{定説|ていせつ}を{見|み}ない。 // En Sannai-Maruyama se alzaban seis postes de castaño de un metro de diámetro, a distancias iguales. Pero aún no hay consenso sobre para qué servía aquella construcción.
{見張|みは}り{台|だい}とする{説|せつ}もあれば、{祭祀|さいし}の{場|ば}とする{説|せつ}もある。{現在|げんざい}の{復元|ふくげん}{建物|たてもの}に{屋根|やね}がないのは、{結論|けつろん}を{急|いそ}がないという{選択|せんたく}の{表|あらわ}れともいえよう。 // Hay quien la considera una torre de vigilancia y quien ve en ella un lugar ritual. Que la reconstrucción actual no tenga tejado puede entenderse como la decisión de no precipitar una conclusión.
{出土|しゅつど}した{栗|くり}の{遺伝子|いでんし}を{調|しら}べると、{野生|やせい}のものより{均質|きんしつ}であった。{人|ひと}が{選|えら}び、{育|そだ}てていた{可能性|かのうせい}が{高|たか}い。 // El análisis genético de las castañas halladas mostró que eran más homogéneas que las silvestres. Es muy probable que la gente las seleccionara y cultivara.
{農耕|のうこう}が{始|はじ}まって{初|はじ}めて{人|ひと}は{定住|ていじゅう}した、という{図式|ずしき}は、ここでは{成|な}り{立|た}たない。 // El esquema según el cual la gente solo se asentó al comenzar la agricultura no se sostiene aquí.
{千年|せんねん}を{超|こ}えて{続|つづ}いた{村|むら}は、やがて{静|しず}かに{姿|すがた}を{消|け}した。{気候|きこう}の{寒冷化|かんれいか}が{一因|いちいん}とされるが、{断言|だんげん}はできない。{分|わ}からないと{言|い}い{続|つづ}けることもまた、{過去|かこ}への{誠実|せいじつ}さである。 // La aldea, que duró más de mil años, desapareció un día en silencio. Se apunta al enfriamiento del clima como una de las causas, pero no puede afirmarse. Seguir diciendo «no lo sabemos» es también una forma de ser honestos con el pasado.
?{復元|ふくげん}された{建物|たてもの}に{屋根|やね}がないのはなぜだと{筆者|ひっしゃ}は{考|かんが}えているか。 // {用途|ようと}の{結論|けつろん}を{急|いそ}がないため // {予算|よさん}が{足|た}りなかったため // {屋根|やね}が{地震|じしん}で{落|お}ちたため // {見張|みは}り{台|だい}だと{証明|しょうめい}されたため // «結論を急がないという選択の表れともいえよう».
?{栗|くり}の{遺伝子|いでんし}から{何|なに}が{推測|すいそく}されるか。 // {人|ひと}の{手|て}で{育|そだ}てられていたこと // {野生|やせい}のものばかりだったこと // {外国|がいこく}から{運|はこ}ばれたこと // {食|た}べられていなかったこと // «人が選び、育てていた可能性が高い».
?{筆者|ひっしゃ}が{過去|かこ}に{対|たい}して{誠実|せいじつ}だと{言|い}うのは、どのような{態度|たいど}か。 // {分|わ}からないことは{分|わ}からないと{認|みと}める{態度|たいど} // {早|はや}く{一|ひと}つの{説|せつ}に{決|き}める{態度|たいど} // {古|ふる}い{説|せつ}を{守|まも}り{続|つづ}ける{態度|たいど} // {過去|かこ}を{忘|わす}れようとする{態度|たいど} // «分からないと言い続けることもまた、過去への誠実さである».
%hiraizumi|{金色¦きんいろ}の{祈¦いの}り|Una oración de oro|Cronista Tōru|oldman|remerohz
P ハナへ。あなたに {出|だ}した {手紙|てがみ}は、{全部|ぜんぶ} {戻|もど}って きました。だから、{会|あ}って {渡|わた}したいです。{今日|きょう}は {金色|きんいろ}の お{堂|どう}を {見|み}ました。 // Para Hana: las cartas que te envié me volvieron todas. Por eso quiero dártelas en persona. Hoy he visto el pabellón dorado.
O その {人|ひと}は、{池|いけ}の {前|まえ}に {一日中|いちにちじゅう} {座|すわ}って いました。{何|なに}を {見|み}て いたのか、{池|いけ}の {人|ひと}に {聞|き}いて ください。 // Aquella mujer estuvo todo el día sentada delante del estanque. Pregunta a quien cuida la barca qué estaba mirando. // ¿Qué quiere saber el cronista? // Qué miraba la mujer // Cuándo se marchó la mujer // De quién es la barca // Cuánto mide el estanque
R Busca al barquero del estanque de Mōtsū-ji. // {水|みず}に {映|うつ}る {空|そら}を {見|み}て いました。「{友|とも}だちも {同|おな}じ {空|そら}を {見|み}て いるかな」と {言|い}って いましたよ。 // Miraba el cielo reflejado en el agua. Decía: «¿Estará mi amiga mirando este mismo cielo?». // ¿Qué miraba? // El cielo reflejado en el agua // Una foto de su amiga // Los peces del estanque // Un barco en el mar
V Vuelve con el cronista Tōru para conocer la historia del oro. // {光|ひか}って いるのは {金|きん}では なく、{人|ひと}の {心|こころ}です。{手紙|てがみ}を どうぞ。 // Lo que brilla no es el oro, sino el corazón de la gente. Toma, la carta.
@1
{平泉|ひらいずみ}は {今|いま} {小|ちい}さい {町|まち}ですが、{九百年|きゅうひゃくねん} {前|まえ}は とても {大|おお}きい {町|まち}でした。 // Hiraizumi es hoy un pueblo pequeño, pero hace novecientos años era una gran ciudad.
{町|まち}を {作|つく}ったのは、{藤原|ふじわらの}{清衡|きよひら}と いう {人|ひと}です。 // La fundó un hombre llamado Fujiwara no Kiyohira.
{清衡|きよひら}は {長|なが}い {戦争|せんそう}で {家族|かぞく}を {亡|な}くしました。 // Kiyohira perdió a su familia en una larga guerra.
{戦争|せんそう}が {終|お}わった {後|あと}、「もう {戦争|せんそう}は いやだ」と {思|おも}って、{大|おお}きい お{寺|てら}を {作|つく}りました。 // Cuando terminó, pensó «no quiero más guerras» y construyó un gran templo.
{友|とも}だちも {敵|てき}も、{亡|な}くなった {人|ひと}みんなの ための お{寺|てら}です。 // Es un templo para todos los que murieron, amigos y enemigos.
1124{年|ねん}に、{金色堂|こんじきどう}が できました。{壁|かべ}も {屋根|やね}の {下|した}も {金|きん}で {光|ひか}って います。 // En 1124 se terminó el Pabellón Dorado. Las paredes y el interior del tejado brillan con oro.
{町|まち}は 1189{年|ねん}の {戦争|せんそう}で なくなりましたが、{金色堂|こんじきどう}は {今|いま}も {残|のこ}って います。 // La ciudad desapareció en la guerra de 1189, pero el Pabellón Dorado sigue en pie.
?{清衡|きよひら}は どうして お{寺|てら}を {作|つく}りましたか。 // {戦争|せんそう}で {亡|な}くなった {人|ひと}みんなの ため // {金|きん}を {売|う}る ため // {自分|じぶん}が {住|す}む ため // {外国|がいこく}の {人|ひと}に {見|み}せる ため // «友だちも 敵も、亡くなった 人みんなの ための お寺です».
?{金色堂|こんじきどう}は いつ できましたか。 // 1124{年|ねん} // 1189{年|ねん} // {九百年|きゅうひゃくねん} {後|あと} // {去年|きょねん} // «1124年に、金色堂が できました».
?{今|いま}の {平泉|ひらいずみ}は どんな {町|まち}ですか。 // {小|ちい}さい {町|まち}です // とても {大|おお}きい {町|まち}です // {海|うみ}の {中|なか}の {町|まち}です // {誰|だれ}も いない {町|まち}です // «平泉は 今 小さい 町です».
@2
{十二世紀|じゅうにせいき}、{東北|とうほく}の{平泉|ひらいずみ}には、{京都|きょうと}に{並|なら}ぶほど{豊|ゆた}かな{都市|とし}があった。 // En el siglo XII hubo en Hiraizumi, en el nordeste, una ciudad tan próspera que rivalizaba con Kioto.
{初代|しょだい}の{藤原清衡|ふじわらのきよひら}は、{父|ちち}も{妻子|さいし}も{争|あらそ}いの{中|なか}で{失|うしな}っている。 // Su primer señor, Fujiwara no Kiyohira, había perdido en las luchas a su padre, a su mujer y a su hijo.
{彼|かれ}が{中尊寺|ちゅうそんじ}に{込|こ}めた{願|ねが}いは、{敵|てき}と{味方|みかた}を{区別|くべつ}せず、すべての{死者|ししゃ}を{浄土|じょうど}へ{導|みちび}くことだった。 // El deseo que puso en el templo Chūson-ji fue guiar a todos los muertos hacia la Tierra Pura, sin distinguir enemigos de aliados.
その{象徴|しょうちょう}が、1124{年|ねん}に{完成|かんせい}した{金色堂|こんじきどう}である。 // Su símbolo es el Pabellón Dorado, terminado en 1124.
{繁栄|はんえい}を{支|ささ}えたのは、この{地方|ちほう}でとれる{金|きん}と{馬|うま}、そして{北|きた}との{貿易|ぼうえき}だった。 // Lo que sostuvo su prosperidad fueron el oro y los caballos de la región, y el comercio con el norte.
しかし1189{年|ねん}、{源頼朝|みなもとのよりとも}の{軍|ぐん}に{攻|せ}められ、{約|やく}{百年|ひゃくねん}の{栄華|えいが}は{終|お}わりを{告|つ}げた。 // Pero en 1189 la atacó el ejército de Minamoto no Yoritomo, y un siglo de esplendor llegó a su fin.
{五百年後|ごひゃくねんご}に{訪|おとず}れた{芭蕉|ばしょう}は、{草|くさ}に{覆|おお}われた{跡地|あとち}を{前|まえ}に{涙|なみだ}を{流|なが}し、{俳句|はいく}を{残|のこ}した。 // Quinientos años después llegó Bashō, que lloró ante aquel lugar cubierto de hierba y dejó escrito un haiku.
?{清衡|きよひら}の{願|ねが}いはどのようなものだったか。 // すべての{死者|ししゃ}を{平等|びょうどう}に{弔|とむら}うこと // {敵|てき}に{勝|か}つこと // {京都|きょうと}を{攻|せ}めること // {金|きん}をたくさん{集|あつ}めること // «敵と味方を区別せず、すべての死者を浄土へ導くこと».
?{平泉|ひらいずみ}が{豊|ゆた}かだったのはなぜか。 // {金|きん}や{馬|うま}がとれ、{貿易|ぼうえき}をしていたから // {京都|きょうと}から{税|ぜい}を{受|う}けていたから // {観光客|かんこうきゃく}が{多|おお}かったから // {戦争|せんそう}に{何度|なんど}も{勝|か}ったから // «金と馬、そして北との貿易だった».
?{芭蕉|ばしょう}が{見|み}たのは{何|なに}か。 // {草|くさ}に{覆|おお}われた{町|まち}の{跡|あと} // にぎやかな{都市|とし} // {燃|も}えている{寺|てら} // {頼朝|よりとも}の{軍|ぐん} // «草に覆われた跡地を前に涙を流し».
@3
{黄金|おうごん}は{権力|けんりょく}の{誇示|こじ}に{用|もち}いられるのが{常|つね}である。しかし{金色堂|こんじきどう}の{輝|かがや}きを、{単|たん}なる{富|とみ}の{誇示|こじ}とみなすのは{早計|そうけい}であろう。 // El oro suele servir para ostentar poder. Pero sería precipitado ver en el brillo del Pabellón Dorado una simple exhibición de riqueza.
{供養|くよう}の{願文|がんもん}とされる{文書|もんじょ}には、{鐘|かね}の{音|おと}が{届|とど}くたび、{罪|つみ}なく{命|いのち}を{落|お}とした{者|もの}たちの{霊|れい}が{浄土|じょうど}へ{導|みちび}かれるように、という{趣旨|しゅし}の{一節|いっせつ}がある。 // En el documento que se considera su plegaria fundacional hay un pasaje que pide que, cada vez que suene la campana, las almas de quienes perdieron la vida sin culpa sean guiadas a la Tierra Pura.
そこでは{人|ひと}ばかりか、{鳥|とり}や{獣|けもの}、{魚|さかな}までもが{祈|いの}りの{対象|たいしょう}となっている。{朝廷|ちょうてい}から{辺境|へんきょう}と{見下|みくだ}された{土地|とち}の{領主|りょうしゅ}が、{命|いのち}に{序列|じょれつ}を{設|もう}けまいとしたのである。 // En él se reza no solo por las personas, sino también por las aves, las bestias y los peces. El señor de una tierra que la corte despreciaba como periférica se negó a establecer jerarquías entre las vidas.
もっとも、この{文書|もんじょ}の{成立|せいりつ}については{議論|ぎろん}があり、{今|いま}に{伝|つた}わるのは{写|うつ}しにすぎない。{理想|りそう}と{現実|げんじつ}との{隔|へだ}たりも、{差|さ}し{引|び}いて{読|よ}むべきだろう。 // Con todo, se discute cómo se redactó este documento, y lo que ha llegado hasta hoy son solo copias. También hay que leerlo descontando la distancia entre ideal y realidad.
1950{年|ねん}、{四代目|よんだいめ}の{泰衡|やすひら}の{首|くび}を{納|おさ}めた{桶|おけ}から{蓮|はす}の{種|たね}が{見|み}つかった。{種|たね}は{半世紀|はんせいき}{近|ちか}くを{経|へ}た1998{年|ねん}、{淡|あわ}い{紅色|べにいろ}の{花|はな}を{咲|さ}かせた。 // En 1950 se hallaron semillas de loto en el recipiente que guardaba la cabeza de Yasuhira, el cuarto señor. Casi medio siglo después, en 1998, dieron flores de un rosa pálido.
{滅|ほろ}んだ{者|もの}の{傍|かたわ}らで{眠|ねむ}り{続|つづ}けた{種|たね}が、{黄金|おうごん}よりも{雄弁|ゆうべん}に{祈|いの}りの{行方|ゆくえ}を{語|かた}っているように{思|おも}えてならない。 // No puedo evitar pensar que aquellas semillas, dormidas junto al vencido, cuentan con más elocuencia que el oro qué fue de aquella plegaria.
?{筆者|ひっしゃ}は{金色堂|こんじきどう}の{輝|かがや}きをどう{見|み}ているか。 // {富|とみ}を{見|み}せるためだけのものではない // {富|とみ}を{見|み}せるためだけのものだ // {偽物|にせもの}の{金|きん}である // {意味|いみ}のないものである // «単なる富の誇示とみなすのは早計であろう».
?{願文|がんもん}の{特徴|とくちょう}は{何|なに}か。 // {動物|どうぶつ}まで{祈|いの}りの{対象|たいしょう}にしていること // {朝廷|ちょうてい}だけのために{祈|いの}っていること // {敵|てき}を{呪|のろ}っていること // {原本|げんぽん}が{残|のこ}っていること // «鳥や獣、魚までもが祈りの対象となっている».
?「{祈|いの}りの{行方|ゆくえ}を{語|かた}っている」のは{何|なに}か。 // {長|なが}い{眠|ねむ}りから{咲|さ}いた{蓮|はす} // {金色堂|こんじきどう}の{金|きん} // {頼朝|よりとも}の{手紙|てがみ} // {新|あたら}しく{作|つく}られた{鐘|かね} // «滅んだ者の傍らで眠り続けた種が».
%koyasan|{森¦もり}で{待¦ま}つ{人¦ひと}|Quien espera en el bosque|Cronista Myōren|lady|peregrinakoya
P ハナへ。お{寺|てら}に {泊|と}まりました。{朝|あさ} {六時|ろくじ}に、お{坊|ぼう}さんと お{経|きょう}を {読|よ}みました。{意味|いみ}は {分|わ}かりませんでしたが、{心|こころ}が {静|しず}かに なりました。 // Para Hana: he dormido en un templo. A las seis de la mañana leí los sutras con los monjes. No entendí lo que decían, pero se me calmó el corazón.
O あなたの おばあさんは、ここで {一人|ひとり}の {女|おんな}の {人|ひと}と {友|とも}だちに なりました。{今|いま}も {毎年|まいとし} {歩|ある}いて {来|き}ますよ。 // Tu abuela se hizo amiga aquí de una mujer. Todavía viene andando todos los años. // ¿A quién tienes que buscar? // A una mujer que viene andando cada año // A una monja que vive en el templo // A la hermana de tu abuela // A una mujer que vino una sola vez
R Busca a la caminante anciana, en la calle de los templos. // あの {人|ひと}ね。{足|あし}が {痛|いた}い {私|わたし}の {荷物|にもつ}を {持|も}って くれたの。お{礼|れい}に {歌|うた}を {教|おし}えて もらったわ。{南|みなみ}の {島|しま}の {歌|うた}よ。 // Ah, ella. A mí me dolían los pies y me llevó el equipaje. Y encima me enseñó una canción. Una canción de una isla del sur. // ¿Qué hizo tu abuela? // Llevarle el equipaje y enseñarle una canción // Pedirle que le llevara el equipaje // Regalarle unos zapatos // Aprender una canción del templo
V Vuelve con la cronista Myōren. // {待|ま}つ {人|ひと}が いるから、{歩|ある}けるのです。{手紙|てがみ}を お{渡|わた}しします。 // Podemos seguir andando porque alguien nos espera. Te entrego la carta.
@1
{高野山|こうやさん}は、{山|やま}の {上|うえ}に ある お{寺|てら}の {町|まち}です。 // Kōya-san es una ciudad de templos en lo alto de la montaña.
816{年|ねん}に、{空海|くうかい}と いう お{坊|ぼう}さんが {始|はじ}めました。 // La fundó en 816 un monje llamado Kūkai.
{空海|くうかい}は {若|わか}い とき、{船|ふね}で {中国|ちゅうごく}へ {行|い}って、{仏教|ぶっきょう}を {勉強|べんきょう}しました。 // De joven, Kūkai fue en barco a China y estudió el budismo.
{森|もり}の {奥|おく}に、{空海|くうかい}の お{墓|はか}が あります。{道|みち}の {隣|となり}にも、お{墓|はか}が {二十万|にじゅうまん} {以上|いじょう} あります。 // Al fondo del bosque está la tumba de Kūkai. A los lados del camino hay más de doscientas mil tumbas.
{高野山|こうやさん}の {人|ひと}は、{空海|くうかい}は {今|いま}も {生|い}きて、みんなの ために {祈|いの}って いると {考|かんが}えて います。 // La gente de Kōya-san cree que Kūkai sigue vivo, rezando por todo el mundo.
だから、お{坊|ぼう}さんは {毎日|まいにち} {二回|にかい}、ご{飯|はん}を {持|も}って {行|い}きます。 // Por eso los monjes le llevan la comida dos veces al día.
{朝|あさ} {六時|ろくじ}と {十時半|じゅうじはん}です。{雨|あめ}の {日|ひ}も {雪|ゆき}の {日|ひ}も {休|やす}みません。 // A las seis y a las diez y media de la mañana. No descansan ni con lluvia ni con nieve.
?{空海|くうかい}は どこで {仏教|ぶっきょう}を {勉強|べんきょう}しましたか。 // {中国|ちゅうごく} // {高野山|こうやさん} // {船|ふね}の {中|なか} // {大阪|おおさか} // «船で 中国へ 行って、仏教を 勉強しました».
?お{坊|ぼう}さんは {毎日|まいにち} {何|なに}を {持|も}って {行|い}きますか。 // ご{飯|はん} // {花|はな} // {手紙|てがみ} // お{金|かね} // «毎日 二回、ご飯を 持って 行きます».
?{雪|ゆき}の {日|ひ}は どう しますか。 // いつもと {同|おな}じように {行|い}きます // {行|い}きません // {一回|いっかい}だけ {行|い}きます // {昼|ひる}に {行|い}きます // «雨の 日も 雪の 日も 休みません».
@2
{標高|ひょうこう}{約|やく}800メートルの{山|やま}の{上|うえ}に、{百|ひゃく}を{超|こ}える{寺|てら}が{集|あつ}まっている。{高野山|こうやさん}は、{町|まち}{全体|ぜんたい}が{一|ひと}つの{寺|てら}のような{場所|ばしょ}だ。 // En lo alto de una montaña, a unos 800 metros de altitud, se reúnen más de cien templos. Kōya-san es un lugar donde la ciudad entera es como un solo templo.
816{年|ねん}、{中国|ちゅうごく}から{帰|かえ}った{空海|くうかい}が、{修行|しゅぎょう}の{場|ば}として{開|ひら}いた。 // Lo fundó en 816 Kūkai, a su regreso de China, como lugar de práctica.
{奥之院|おくのいん}へ{続|つづ}く{約|やく}{二|に}キロの{道|みち}には、{二十万|にじゅうまん}を{超|こ}える{墓|はか}や{供養塔|くようとう}が{並|なら}ぶ。 // En los cerca de dos kilómetros de camino hasta Okunoin se alinean más de doscientas mil tumbas y monumentos funerarios.
{興味深|きょうみぶか}いのは、{生|い}きている{間|あいだ}に{戦|たたか}った{武将|ぶしょう}たちが、ここでは{近|ちか}くに{眠|ねむ}っていることだ。 // Lo curioso es que caudillos que en vida lucharon entre sí descansan aquí cerca unos de otros.
{信仰|しんこう}では、{空海|くうかい}は{亡|な}くなったのではなく、{今|いま}も{深|ふか}い{祈|いの}りの{中|なか}にいるとされる。 // Según la creencia, Kūkai no murió, sino que sigue sumido en una profunda oración.
そのため、{一日|いちにち}{二回|にかい}の{食事|しょくじ}が、{千二百年|せんにひゃくねん}{近|ちか}く{欠|か}かさず{運|はこ}ばれてきたという。 // Por eso, dicen, se le han llevado dos comidas diarias sin falta durante casi mil doscientos años.
{一方|いっぽう}、{女性|じょせい}は{長|なが}い{間|あいだ}{山|やま}に{入|はい}ることを{許|ゆる}されず、{周|まわ}りの{道|みち}を{歩|ある}いて{祈|いの}るしかなかった。 // En cambio, durante mucho tiempo no se permitió a las mujeres entrar en la montaña, y solo podían rezar recorriendo los caminos de alrededor.
?{武将|ぶしょう}たちの{墓|はか}について、{何|なに}が{興味深|きょうみぶか}いのか。 // {敵|てき}だった{人々|ひとびと}が{近|ちか}くに{眠|ねむ}っていること // {墓|はか}が{一|ひと}つもないこと // {墓|はか}がとても{新|あたら}しいこと // {女性|じょせい}の{墓|はか}しかないこと // «生きている間に戦った武将たちが、ここでは近くに眠っている».
?{食事|しょくじ}が{毎日|まいにち}{運|はこ}ばれるのはなぜか。 // {空海|くうかい}が{今|いま}も{祈|いの}っていると{信|しん}じられているから // {旅行者|りょこうしゃ}が{多|おお}いから // {僧|そう}が{奥|おく}に{住|す}んでいるから // {法律|ほうりつ}で{決|き}まっているから // «今も深い祈りの中にいるとされる».
?{昔|むかし}、{女性|じょせい}はどのように{祈|いの}ったか。 // {山|やま}の{周|まわ}りの{道|みち}を{歩|ある}いて // {奥之院|おくのいん}に{入|はい}って // {手紙|てがみ}を{送|おく}って // {船|ふね}で{中国|ちゅうごく}へ{行|い}って // «周りの道を歩いて祈るしかなかった».
@3
{聖地|せいち}とは、{人|ひと}を{受|う}け{入|い}れる{場|ば}であると{同時|どうじ}に、{拒|こば}む{場|ば}でもある。{高野山|こうやさん}の{歴史|れきし}は、その{両義性|りょうぎせい}を{如実|にょじつ}に{示|しめ}している。 // Un lugar sagrado es a la vez un espacio que acoge y un espacio que rechaza. La historia de Kōya-san muestra a las claras esa ambivalencia.
{奥之院|おくのいん}の{参道|さんどう}では、{権力者|けんりょくしゃ}も{無名|むめい}の{庶民|しょみん}も、{等|ひと}しく{苔|こけ}むした{石|いし}の{下|した}にある。{宗派|しゅうは}すら{問|と}わない{寛容|かんよう}さは、しばしば{称|たた}えられてきた。 // En el camino de Okunoin, los poderosos y la gente anónima yacen por igual bajo piedras cubiertas de musgo. A menudo se ha elogiado esa tolerancia, que no pregunta ni siquiera por la escuela religiosa.
だがその{寛容|かんよう}は、{生|い}きた{女性|じょせい}には{及|およ}ばなかった。{彼女|かのじょ}たちは{結界|けっかい}の{外|そと}に{設|もう}けられた{堂|どう}に{籠|こも}り、{峰|みね}を{巡|めぐ}る{険|けわ}しい{道|みち}から{御廟|ごびょう}の{方角|ほうがく}に{手|て}を{合|あ}わせた。 // Pero esa tolerancia no alcanzaba a las mujeres vivas. Ellas se recogían en salas levantadas fuera del límite sagrado y, desde el abrupto camino que rodea las cumbres, juntaban las manos en dirección al mausoleo.
1872{年|ねん}、{政府|せいふ}は{女人禁制|にょにんきんせい}を{解|と}く{布告|ふこく}を{出|だ}した。とはいえ、{山内|さんない}の{抵抗|ていこう}は{根強|ねづよ}く、{全面的|ぜんめんてき}な{撤廃|てっぱい}は1906{年|ねん}を{待|ま}たねばならなかった。 // En 1872 el gobierno promulgó un decreto que levantaba la prohibición de entrada a las mujeres. Aun así, la resistencia en la montaña fue tenaz y hubo que esperar a 1906 para su abolición completa.
{法|ほう}が{変|か}わることと、{人|ひと}の{心|こころ}が{変|か}わることの{間|あいだ}には、{三十余年|さんじゅうよねん}の{隔|へだ}たりがあったのである。 // Entre el cambio de la ley y el cambio en los corazones mediaron más de treinta años.
{今日|こんにち}、{女性|じょせい}たちが{歩|ある}いた{道|みち}は{世界遺産|せかいいさん}の{一部|いちぶ}となった。{閉|と}ざされた{門|もん}の{外|そと}で{踏|ふ}み{固|かた}められた{道|みち}が、{門|もん}そのものと{同|おな}じ{重|おも}みを{持|も}つに{至|いた}ったことを、{忘|わす}れてはなるまい。 // Hoy, el camino que recorrieron las mujeres forma parte del Patrimonio Mundial. No debemos olvidar que el sendero que sus pasos fueron abriendo fuera de una puerta cerrada ha llegado a tener el mismo peso que la propia puerta.
?「{両義性|りょうぎせい}」とは{具体的|ぐたいてき}に{何|なに}を{指|さ}すか。 // {受|う}け{入|い}れると{同時|どうじ}に{拒|こば}むこと // {山|やま}と{海|うみ}の{両方|りょうほう}があること // {古|ふる}くて{新|あたら}しいこと // {僧|そう}と{武将|ぶしょう}がいること // «人を受け入れる場であると同時に、拒む場でもある».
?1872{年|ねん}の{布告|ふこく}の{後|あと}、どうなったか。 // {全面的|ぜんめんてき}に{認|みと}められるまで{時間|じかん}がかかった // すぐに{全|すべ}ての{女性|じょせい}が{入|はい}れた // {布告|ふこく}は{取|と}り{消|け}された // {寺|てら}がなくなった // «全面的な撤廃は1906年を待たねばならなかった».
?{筆者|ひっしゃ}が{最後|さいご}に{評価|ひょうか}しているのは{何|なに}か。 // {女性|じょせい}たちが{歩|ある}いて{作|つく}った{道|みち} // {閉|と}ざされた{門|もん}の{美|うつく}しさ // {政府|せいふ}の{布告|ふこく}の{速|はや}さ // {武将|ぶしょう}の{墓|はか}の{大|おお}きさ // «門の外で踏み固められた道が、門そのものと同じ重みを持つに至った».
%izumo|{神様¦かみさま}の{集¦あつ}まる{月¦つき}|El mes en que se reúnen los dioses|Cronista Setsuko|oldlady|tejedora
P ハナへ。{今月|こんげつ}は、{日本|にほん}の {神様|かみさま}が みんな {出雲|いずも}に {集|あつ}まるそうです。「{友|とも}だちに {会|あ}えますように」と お{願|ねが}いしました。 // Para Hana: dicen que este mes todos los dioses de Japón se reúnen en Izumo. He pedido un deseo: «Que pueda ver a mi amiga».
O {手紙|てがみ}に、{短|みじか}い {縄|なわ}が {付|つ}いて いました。{作|つく}った {人|ひと}に {見|み}せれば、{何|なに}か {分|わ}かるでしょう。 // La carta llevaba atado un trocito de cuerda. Si se lo enseñas a quien lo hizo, sabrás algo más. // ¿Qué llevaba la carta? // Un trocito de cuerda // Una foto antigua // Un billete de tren // Una moneda
R Busca a la tejedora de paja, junto a la gran cuerda. // {私|わたし}が {作|つく}りました。「{二本|にほん}の {縄|なわ}は {細|ほそ}いけれど、{一緒|いっしょ}に すると {強|つよ}く なる」と {教|おし}えたら、{嬉|うれ}しそうに {笑|わら}って いましたよ。 // Lo hice yo. Cuando le expliqué que dos cuerdas finas, juntas, se vuelven fuertes, sonrió muy contenta. // ¿Qué le explicó? // Que dos cuerdas juntas son más fuertes // Que la cuerda fina es la mejor // Que la cuerda había que tirarla // Que se tarda dos años en hacerla
V Vuelve con la cronista Setsuko. // {縁|えん}は、{目|め}に {見|み}えない {縄|なわ}です。この {手紙|てがみ}も {切|き}れて いませんね。 // Los lazos son cuerdas que no se ven. Y esta carta tampoco se ha roto.
@1
{出雲大社|いずもたいしゃ}は、とても {古|ふる}い {神社|じんじゃ}です。{今|いま}の {建物|たてもの}は 1744{年|ねん}に できました。 // Izumo Taisha es un santuario antiquísimo. El edificio actual se construyó en 1744.
{高|たか}さは 24メートルです。でも、{昔|むかし}は 48メートル あったと {言|い}われて いました。 // Mide 24 metros de alto. Pero se decía que antiguamente medía 48.
「そんなに {高|たか}い {建物|たてもの}は {無理|むり}だ」と {思|おも}う {人|ひと}も いました。 // Había quien pensaba: «Un edificio tan alto es imposible».
ところが 2000{年|ねん}に、{土|つち}の {中|なか}から とても {大|おお}きい {柱|はしら}が {出|で}て きました。 // Sin embargo, en el año 2000 salió de la tierra un pilar enorme.
{大|おお}きい {木|き}を {三本|さんぼん} {合|あ}わせて、{一本|いっぽん}の {柱|はしら}に して いました。 // Habían unido tres grandes troncos para formar un solo pilar.
{昔|むかし}の カレンダーの {十月|じゅうがつ}に、{日本|にほん}の {神様|かみさま}は {出雲|いずも}に {集|あつ}まると {言|い}います。 // Dicen que en el décimo mes del calendario antiguo los dioses de Japón se reúnen en Izumo.
{神様|かみさま}たちは、{誰|だれ}と {誰|だれ}が {会|あ}うかを {話|はな}し{合|あ}うそうです。 // Y que hablan entre ellos sobre quién va a conocer a quién.
?{今|いま}の {建物|たてもの}の {高|たか}さは どのくらいですか。 // 24メートル // 48メートル // 17メートル // 44メートル // «高さは 24メートルです».
?2000{年|ねん}に {何|なに}が {見|み}つかりましたか。 // {大|おお}きい {柱|はしら} // {古|ふる}い カレンダー // {金|きん}の {神様|かみさま} // {新|あたら}しい {神社|じんじゃ} // «土の 中から とても 大きい 柱が 出て きました».
?{神様|かみさま}たちは {何|なに}を {話|はな}しますか。 // {誰|だれ}と {誰|だれ}が {会|あ}うか // {神社|じんじゃ}の {高|たか}さ // {明日|あした}の {天気|てんき} // {食|た}べ{物|もの}の こと // «誰と 誰が 会うかを 話し合うそうです».
@2
{旧暦|きゅうれき}の{十月|じゅうがつ}は「{神無月|かんなづき}」と{呼|よ}ばれるが、{出雲|いずも}だけは「{神在月|かみありづき}」という。{全国|ぜんこく}の{神々|かみがみ}がここに{集|あつ}まると{信|しん}じられてきたからだ。 // El décimo mes del calendario antiguo se llama «mes sin dioses», pero solo en Izumo es «el mes con dioses», pues se cree que los dioses de todo el país se reúnen aquí.
{現在|げんざい}の{本殿|ほんでん}は1744{年|ねん}に{建|た}てられ、{高|たか}さは24メートルある。{神社|じんじゃ}の{建物|たてもの}としては{極|きわ}めて{高|たか}い。 // El edificio principal actual se construyó en 1744 y mide 24 metros, una altura excepcional para un santuario.
{社|やしろ}に{伝|つた}わる{話|はなし}によれば、{古代|こだい}にはその{倍|ばい}の48メートルもあったという。 // Según la tradición del santuario, en la antigüedad medía el doble: 48 metros.
{長|なが}い{間|あいだ}、{大|おお}げさな{伝説|でんせつ}だと{疑|うたが}う{研究者|けんきゅうしゃ}もいた。 // Durante mucho tiempo hubo investigadores que lo tenían por una leyenda exagerada.
ところが2000{年|ねん}、{三本|さんぼん}の{杉|すぎ}を{束|たば}ねた{巨大|きょだい}な{柱|はしら}の{跡|あと}が{発見|はっけん}され、{古|ふる}い{図面|ずめん}に{描|えが}かれた{通|とお}りの{形|かたち}だった。 // Pero en el año 2000 se hallaron los restos de unos pilares gigantescos hechos con tres cedros atados, exactamente como aparecían en un plano antiguo.
{調査|ちょうさ}の{結果|けっか}、{柱|はしら}は{鎌倉時代|かまくらじだい}の1248{年|ねん}ごろのものと{考|かんが}えられている。 // Tras el estudio, se cree que los pilares son de hacia 1248, en la época Kamakura.
48メートルだったと{証明|しょうめい}されたわけではないが、{伝説|でんせつ}を{笑|わら}う{人|ひと}は{少|すく}なくなった。 // No se ha demostrado que midiera 48 metros, pero ya son pocos los que se ríen de la leyenda.
?{出雲|いずも}で{十月|じゅうがつ}を「{神在月|かみありづき}」と{呼|よ}ぶのはなぜか。 // {神々|かみがみ}が{出雲|いずも}に{集|あつ}まるとされるから // {神々|かみがみ}が{出雲|いずも}から{出|で}て{行|い}くから // {神社|じんじゃ}が{建|た}てられた{月|つき}だから // {柱|はしら}が{見|み}つかった{月|つき}だから // «全国の神々がここに集まると信じられてきたからだ».
?2000{年|ねん}の{発見|はっけん}にはどんな{意味|いみ}があったか。 // {古|ふる}い{図面|ずめん}の{内容|ないよう}と{合|あ}っていた // 48メートルだったと{証明|しょうめい}した // {伝説|でんせつ}が{間違|まちが}いだと{分|わ}かった // {本殿|ほんでん}が{新|あたら}しいと{分|わ}かった // «古い図面に描かれた通りの形だった».
?{本文|ほんぶん}の{内容|ないよう}に{合|あ}うものはどれか。 // {昔|むかし}の{高|たか}さは、まだ{確|たし}かではない // {今|いま}の{本殿|ほんでん}は{鎌倉時代|かまくらじだい}のものだ // {柱|はしら}は{一本|いっぽん}の{木|き}でできていた // {研究者|けんきゅうしゃ}は{初|はじ}めから{信|しん}じていた // «証明されたわけではない».
@3
1890{年|ねん}、{一人|ひとり}の{異邦人|いほうじん}が{出雲|いずも}の{地|ち}を{踏|ふ}んだ。ギリシャに{生|う}まれ、アイルランドで{育|そだ}ち、アメリカで{記者|きしゃ}として{暮|く}らしたラフカディオ・ハーン、{後|のち}の{小泉八雲|こいずみやくも}である。 // En 1890 pisó la tierra de Izumo un extranjero. Era Lafcadio Hearn, nacido en Grecia, criado en Irlanda y periodista en Estados Unidos: el futuro Koizumi Yakumo.
{近代化|きんだいか}を{急|いそ}ぐ{日本|にほん}が{古|ふる}いものを{恥|は}じて{捨|す}て{去|さ}ろうとしていた{時代|じだい}に、{彼|かれ}はむしろ、{捨|す}てられようとするものにこそ{耳|みみ}を{澄|す}ませた。 // En una época en que Japón, con prisa por modernizarse, se avergonzaba de lo antiguo y quería deshacerse de ello, él aguzó el oído precisamente hacia lo que iba a ser desechado.
その{傍|かたわ}らには、{妻|つま}のセツがいた。{物語|ものがたり}の{本|ほん}を{読|よ}み{上|あ}げようとする{彼女|かのじょ}に、{八雲|やくも}は「{本|ほん}を{見|み}ず、あなたの{言葉|ことば}で」と{求|もと}めたと{伝|つた}えられる。 // A su lado estaba su esposa, Setsu. Se cuenta que, cuando ella iba a leerle un libro de relatos, Yakumo le pedía: «Sin mirar el libro, con tus propias palabras».
『{怪談|かいだん}』は、いわば{二人|ふたり}の{間|あいだ}に{交|か}わされた{拙|つたな}い{日本語|にほんご}から{生|う}まれた{書物|しょもつ}なのである。 // «Kwaidan» es, por así decirlo, un libro nacido del torpe japonés que se intercambiaban ellos dos.
{文法|ぶんぽう}の{正|ただ}しさが{理解|りかい}を{保証|ほしょう}するとは{限|かぎ}らない。{不完全|ふかんぜん}な{言葉|ことば}を{補|おぎな}い{合|あ}おうとする{意志|いし}が、{時|とき}に{流暢|りゅうちょう}さを{凌|しの}ぐ。 // La corrección gramatical no siempre garantiza el entendimiento. La voluntad de completarse mutuamente unas palabras imperfectas supera a veces a la fluidez.
{神々|かみがみ}が{縁|えん}を{結|むす}ぶというこの{土地|とち}で、{異|こと}なる{言葉|ことば}を{持|も}つ{二人|ふたり}が{物語|ものがたり}を{残|のこ}したことは、{偶然|ぐうぜん}にしてはいささか{出来過|できす}ぎているように{思|おも}われる。 // Que en esta tierra, donde dicen que los dioses unen a las personas, dos personas de lenguas distintas dejaran unos relatos parece demasiado perfecto para ser casualidad.
?{八雲|やくも}は{当時|とうじ}の{日本|にほん}の{何|なに}に{関心|かんしん}を{持|も}ったか。 // {捨|す}てられようとしていた{古|ふる}いもの // {近代的|きんだいてき}な{工場|こうじょう} // {外国|がいこく}から{来|き}た{本|ほん} // {新|あたら}しい{法律|ほうりつ} // «捨てられようとするものにこそ耳を澄ませた».
?{八雲|やくも}はセツに{何|なに}を{求|もと}めたか。 // {自分|じぶん}の{言葉|ことば}で{語|かた}ること // {本|ほん}を{正|ただ}しく{読|よ}むこと // {英語|えいご}に{訳|やく}すこと // {文法|ぶんぽう}を{教|おし}えること // «本を見ず、あなたの言葉で».
?{筆者|ひっしゃ}が{最|もっと}も{言|い}いたいことは{何|なに}か。 // {分|わ}かり{合|あ}おうとする{気持|きも}ちは{流暢|りゅうちょう}さにまさることがある // {外国語|がいこくご}は{文法|ぶんぽう}がすべてである // {結婚|けっこん}すれば{言葉|ことば}は{要|い}らない // {物語|ものがたり}は{本|ほん}で{読|よ}むべきだ // «補い合おうとする意志が、時に流暢さを凌ぐ».
%kumamoto|{一¦ひと}つ{一¦ひと}つの{石¦いし}|Piedra a piedra|Cronista Hisashi|suit|guiakm
P ハナへ。{熊本|くまもと}の お{城|しろ}の {人|ひと}に、{島|しま}の {歌|うた}を {歌|うた}って あげました。{二十年|にじゅうねん} {前|まえ}に、あなたが {教|おし}えて くれた {歌|うた}です。{沖縄|おきなわ}は、もう {近|ちか}いですね。 // Para Hana: le canté la canción de tu isla a la gente del castillo de Kumamoto. Es la que me enseñaste hace veinte años. Okinawa ya está cerca, ¿verdad?
O {手紙|てがみ}は、お{城|しろ}の {塀|へい}の {中|なか}に ありました。{地震|じしん}の {後|あと}で {見|み}つかったのです。{見|み}つけた {人|ひと}に {会|あ}って ください。 // La carta estaba dentro de una tapia del castillo. Apareció después del terremoto. Ve a ver a quien la encontró. // ¿Cuándo apareció la carta? // Después del terremoto // Antes del terremoto // Cuando se construyó el castillo // La semana pasada
R Busca a quien guía las visitas del castillo. // {壊|こわ}れた {塀|へい}を {片付|かたづ}けて いた {時|とき}、{紙|かみ}が {見|み}えたんです。{濡|ぬ}れて いましたが、「ハナへ」と いう {字|じ}だけは {読|よ}めました。 // Mientras retiraba la tapia derrumbada, vi un papel. Estaba mojado, pero lo único que se leía era «Para Hana». // ¿Qué se podía leer? // «Para Hana» // La fecha // La dirección // Toda la carta
V Vuelve con el cronista Hisashi. // {紙|かみ}を {乾|かわ}かして、{一字|いちじ}ずつ {読|よ}みました。お{城|しろ}と {同|おな}じで、{時間|じかん}を かければ {直|なお}ります。 // Secamos el papel y lo leímos letra a letra. Como el castillo: con tiempo, todo se repara.
@1
{熊本城|くまもとじょう}は、1607{年|ねん}に {加藤|かとう}{清正|きよまさ}が {作|つく}りました。 // El castillo de Kumamoto lo construyó Katō Kiyomasa en 1607.
{石|いし}の {壁|かべ}が {有名|ゆうめい}です。{上|うえ}の ほうが {急|きゅう}なので、{登|のぼ}ることが できません。 // Es famoso por sus muros de piedra. Como arriba son más empinados, no se pueden escalar.
1877{年|ねん}に、{大|おお}きい {戦争|せんそう}が ありました。{城|しろ}の {中|なか}の {人|ひと}は {五十日|ごじゅうにち} {以上|いじょう} {外|そと}へ {出|で}られませんでした。 // En 1877 hubo una gran guerra. La gente del castillo no pudo salir durante más de cincuenta días.
でも、{城|しろ}は {負|ま}けませんでした。 // Pero el castillo no se rindió.
2016{年|ねん} {四月|しがつ}、{大|おお}きい {地震|じしん}が ありました。{石|いし}の {壁|かべ}が たくさん {壊|こわ}れました。 // En abril de 2016 hubo un gran terremoto. Se derrumbaron muchos muros de piedra.
{今|いま}、{落|お}ちた {石|いし}に {番号|ばんごう}を {付|つ}けて、{元|もと}の {所|ところ}に {戻|もど}して います。 // Ahora numeran las piedras caídas y las devuelven a su sitio.
{全部|ぜんぶ} {直|なお}るのは 2052{年|ねん}ごろです。{時間|じかん}は かかりますが、みんな {待|ま}って います。 // Estará todo reparado hacia 2052. Llevará tiempo, pero todo el mundo espera.
?{石|いし}の {壁|かべ}は どうして {登|のぼ}れませんか。 // {上|うえ}の ほうが {急|きゅう}だから // {水|みず}が あるから // {人|ひと}が {見|み}て いるから // {石|いし}が {小|ちい}さいから // «上の ほうが 急なので、登ることが できません».
?2016{年|ねん}に {何|なに}が ありましたか。 // {地震|じしん} // {戦争|せんそう} // {火事|かじ} // お{祭|まつ}り // «大きい 地震が ありました».
?{落|お}ちた {石|いし}を どう して いますか。 // {番号|ばんごう}を {付|つ}けて {戻|もど}して います // {新|あたら}しい {石|いし}に {変|か}えて います // {海|うみ}に {捨|す}てて います // {売|う}って います // «石に 番号を 付けて、元の 所に 戻して います».
@2
{熊本城|くまもとじょう}は、{戦国|せんごく}の{武将|ぶしょう}・{加藤清正|かとうきよまさ}によって1607{年|ねん}に{完成|かんせい}したとされる。 // Se considera que el castillo de Kumamoto lo terminó en 1607 el caudillo Katō Kiyomasa.
{下|した}は{緩|ゆる}やかで{上|うえ}ほど{急|きゅう}になる{石垣|いしがき}は、{敵|てき}が{登|のぼ}れないように{工夫|くふう}されたものだ。 // Sus muros, suaves abajo y cada vez más empinados arriba, se idearon para que el enemigo no pudiera escalarlos.
その{力|ちから}が{試|ため}されたのは、{完成|かんせい}から270{年|ねん}{後|ご}の1877{年|ねん}、{西南戦争|せいなんせんそう}の{時|とき}であった。 // Su eficacia se puso a prueba 270 años después, en 1877, durante la guerra de Seinan.
{約|やく}3500{人|にん}の{兵|へい}が{城|しろ}に{立|た}てこもり、13000{人|にん}の{薩摩軍|さつまぐん}の{攻撃|こうげき}に{五十日|ごじゅうにち}{以上|いじょう}{耐|た}えた。ただし、{天守|てんしゅ}は{戦|たたか}いの{直前|ちょくぜん}に{原因|げんいん}{不明|ふめい}の{火事|かじ}で{焼|や}けている。 // Unos 3.500 soldados se encerraron en él y resistieron más de cincuenta días los ataques de 13.000 hombres de Satsuma. Eso sí, la torre principal ardió justo antes de la batalla en un incendio de causa desconocida.
1960{年|ねん}、{市民|しみん}の{寄付|きふ}にも{支|ささ}えられて{天守|てんしゅ}が{再建|さいけん}された。 // En 1960 se reconstruyó la torre, también con donativos de la ciudadanía.
2016{年|ねん}の{地震|じしん}では、{石垣|いしがき}が{各地|かくち}で{崩|くず}れ、{多|おお}くの{建物|たてもの}が{傷|きず}ついた。 // En el terremoto de 2016 los muros se derrumbaron en muchos puntos y numerosos edificios resultaron dañados.
{天守|てんしゅ}は2021{年|ねん}に{復旧|ふっきゅう}したものの、{城|しろ}{全体|ぜんたい}の{工事|こうじ}は2052{年度|ねんど}まで{続|つづ}く{予定|よてい}である。 // La torre se restauró en 2021, pero las obras del conjunto durarán, según lo previsto, hasta el año fiscal 2052.
?{石垣|いしがき}の{形|かたち}にはどんな{目的|もくてき}があるか。 // {敵|てき}が{登|のぼ}るのを{防|ふせ}ぐ // {水|みず}を{集|あつ}める // {城|しろ}を{大|おお}きく{見|み}せる // {石|いし}を{節約|せつやく}する // «敵が登れないように工夫されたものだ».
?{天守|てんしゅ}について{正|ただ}しいものはどれか。 // 1877{年|ねん}に{焼|や}けた{原因|げんいん}は{分|わ}かっていない // {薩摩軍|さつまぐん}が{建|た}てたものだ // 1607{年|ねん}から{一度|いちど}も{焼|や}けていない // 2052{年|ねん}に{初|はじ}めて{開|あ}く // «原因不明の火事で焼けている».
?2021{年|ねん}の{時点|じてん}で、{工事|こうじ}はどうなっていたか。 // {天守|てんしゅ}だけ{先|さき}に{復旧|ふっきゅう}していた // すべて{終|お}わっていた // まだ{何|なに}も{始|はじ}まっていなかった // {石垣|いしがき}の{修理|しゅうり}をあきらめていた // «天守は2021年に復旧したものの».
@3
{崩|くず}れた{石垣|いしがき}を{元|もと}に{戻|もど}すという{作業|さぎょう}は、{途方|とほう}もない{照合|しょうごう}の{積|つ}み{重|かさ}ねである。 // Devolver a su estado un muro derrumbado es una acumulación inabarcable de cotejos.
{散乱|さんらん}した{石|いし}の{一|ひと}つ{一|ひと}つに{番号|ばんごう}を{振|ふ}り、{震災|しんさい}{前|まえ}の{写真|しゃしん}と{突|つ}き{合|あ}わせ、かつての{位置|いち}を{割|わ}り{出|だ}す。{新|あたら}しい{石|いし}に{取|と}り{替|か}えたほうが、はるかに{早|はや}いに{違|ちが}いない。 // Se numera cada una de las piedras desperdigadas, se confronta con fotografías anteriores al seísmo y se deduce su antigua posición. Sin duda, sería mucho más rápido sustituirlas por piedras nuevas.
それでもなお{元|もと}の{石|いし}にこだわるのは、{石垣|いしがき}を{単|たん}なる{構造物|こうぞうぶつ}ではなく、{先人|せんじん}の{手仕事|てしごと}の{記録|きろく}とみなすからである。 // Si aun así se insiste en las piedras originales, es porque el muro no se ve como una mera estructura, sino como el registro del trabajo manual de quienes nos precedieron.
{他方|たほう}、{安全|あんぜん}への{配慮|はいりょ}も{欠|か}かせない。{伝統的|でんとうてき}な{工法|こうほう}に{現代|げんだい}の{補強|ほきょう}をどこまで{加|くわ}えるべきか、{判断|はんだん}は{常|つね}に{揺|ゆ}れ{動|うご}く。 // Por otro lado, no puede descuidarse la seguridad. Hasta dónde añadir refuerzos modernos a las técnicas tradicionales es una decisión siempre en vilo.
{当初|とうしょ}{二十年|にじゅうねん}とされた{計画|けいかく}は、2052{年度|ねんど}までの{三十五年|さんじゅうごねん}に{改|あらた}められた。{着工|ちゃっこう}を{見届|みとど}けた{者|もの}の{多|おお}くは、{完成|かんせい}を{目|め}にすることがないかもしれない。 // El plan, calculado al principio en veinte años, se amplió a treinta y cinco, hasta 2052. Muchos de quienes vieron comenzar las obras quizá no lleguen a verlas terminadas.
{自|みずか}らは{見|み}ることのない{景色|けしき}のために{石|いし}を{積|つ}む。{復旧|ふっきゅう}とは{過去|かこ}を{取|と}り{戻|もど}すことである{以上|いじょう}に、{未来|みらい}を{信|しん}じることなのだろう。 // Colocar piedras para un paisaje que uno mismo no verá. Restaurar es, seguramente, más que recuperar el pasado: es creer en el futuro.
?{元|もと}の{石|いし}を{使|つか}う{理由|りゆう}は{何|なに}か。 // {昔|むかし}の{人|ひと}の{仕事|しごと}の{記録|きろく}だと{考|かんが}えるから // {新|あたら}しい{石|いし}より{早|はや}く{終|お}わるから // {新|あたら}しい{石|いし}が{手|て}に{入|はい}らないから // {写真|しゃしん}が{残|のこ}っていないから // «先人の手仕事の記録とみなすからである».
?{判断|はんだん}が{揺|ゆ}れ{動|うご}くのは、どのような{点|てん}か。 // {伝統|でんとう}と{現代|げんだい}の{補強|ほきょう}のバランス // {番号|ばんごう}の{付|つ}け{方|かた} // {石|いし}を{売|う}る{値段|ねだん} // {写真|しゃしん}の{撮|と}り{方|かた} // «現代の補強をどこまで加えるべきか».
?{筆者|ひっしゃ}は{復旧|ふっきゅう}をどのようなものと{考|かんが}えているか。 // {未来|みらい}を{信|しん}じる{行為|こうい} // {過去|かこ}を{忘|わす}れる{行為|こうい} // {早|はや}く{終|お}わらせるべき{仕事|しごと} // {自分|じぶん}たちが{楽|たの}しむための{仕事|しごと} // «過去を取り戻すことである以上に、未来を信じることなのだろう».
%yakushima|{森¦もり}の{時間¦じかん}|El tiempo del bosque|Cronista Kaede|girl|ancianoyk
P ハナへ。{子供|こども}が {病気|びょうき}に なって、{明日|あした} {国|くに}へ {帰|かえ}ります。あなたの {島|しま}は、この {海|うみ}の {向|む}こうなのに。でも、{約束|やくそく}は {忘|わす}れません。いつか、{誰|だれ}かが この {手紙|てがみ}を {届|とど}けて くれるでしょう。 // Para Hana: mi hija ha enfermado y mañana vuelvo a mi país. Y eso que tu isla está justo al otro lado de este mar. Pero no olvido la promesa. Algún día, alguien te hará llegar esta carta.
O {最後|さいご}の {手紙|てがみ}ですね。{書|か}いた {日|ひ}の ことは、{山|やま}で {働|はたら}いて いた おじいさんが よく {知|し}って います。{港|みなと}の {近|ちか}くに います。 // La última carta, ¿verdad? El abuelo que trabajaba en la montaña sabe bien qué pasó el día en que la escribió. Está cerca del puerto. // ¿Quién sabe lo que pasó aquel día? // El abuelo que trabajaba en la montaña // Quien lleva el barco // La cronista // El médico del puerto
R Busca al antiguo leñador, cerca del puerto. // {沖縄|おきなわ}へ {行|い}く {人|ひと}だったよ。{朝|あさ}、{国|くに}から {電話|でんわ}が あって、{泣|な}いて いた。それで、{森|もり}で {一番|いちばん} {古|ふる}い {木|き}の {話|はなし}を して あげたんだ。「{急|いそ}がなくても、{時間|じかん}は {待|ま}って くれる」とね。 // Era alguien que iba a Okinawa. Por la mañana la llamaron de su país y lloraba. Así que le hablé del árbol más viejo del bosque. Le dije: «Aunque no corras, el tiempo sabe esperar». // ¿Por qué lloraba? // Por una llamada de su país // Porque perdió el barco // Porque se perdió en el bosque // Porque le dolían los pies
V Vuelve con la cronista Kaede para leer la última historia. // {木|き}は {急|いそ}ぎません。でも、{止|と}まる ことも ありません。あなたの {日本語|にほんご}も、そうでしたね。 // Los árboles no tienen prisa, pero tampoco se detienen. Con tu japonés ha pasado igual.
@1
{屋久島|やくしま}は、{九州|きゅうしゅう}の {南|みなみ}に ある {丸|まる}い {島|しま}です。{山|やま}が {高|たか}くて、{雨|あめ}が とても {多|おお}いです。 // Yakushima es una isla redonda al sur de Kyūshū. Tiene montañas altas y llueve muchísimo.
{森|もり}には {古|ふる}い {杉|すぎ}の {木|き}が たくさん あります。{千年|せんねん} {以上|いじょう} {生|い}きて いる {木|き}を「{屋久杉|やくすぎ}」と {言|い}います。 // En el bosque hay muchos cedros viejos. A los que tienen más de mil años se les llama yakusugi.
{一番|いちばん} {有名|ゆうめい}な {木|き}は「{縄文杉|じょうもんすぎ}」です。{二千年|にせんねん} {以上|いじょう} {生|い}きて いると {言|い}われて います。 // El más famoso es el Jōmon Sugi. Se dice que tiene más de dos mil años.
{昔|むかし}、{島|しま}の {人|ひと}は {木|き}で {屋根|やね}の {板|いた}を {作|つく}って、{税金|ぜいきん}の {代|か}わりに {出|だ}しました。 // Antiguamente, la gente de la isla hacía tablillas de madera para tejados y pagaba con ellas los impuestos.
でも、{縄文杉|じょうもんすぎ}は {切|き}られませんでした。{形|かたち}が まっすぐでは なかったからです。 // Pero el Jōmon Sugi no lo cortaron, porque su forma no era recta.
{今|いま}は、{島|しま}の {古|ふる}い {森|もり}を みんなで {守|まも}って います。 // Hoy todo el mundo protege los viejos bosques de la isla.
1993{年|ねん}に、{屋久島|やくしま}は {世界|せかい}{遺産|いさん}に なりました。 // En 1993, Yakushima se convirtió en Patrimonio Mundial.
?「{屋久杉|やくすぎ}」は どんな {木|き}ですか。 // {千年|せんねん} {以上|いじょう} {生|い}きて いる {木|き} // {百年|ひゃくねん} {生|い}きて いる {木|き} // {海|うみ}の {中|なか}に ある {木|き} // {新|あたら}しく {植|う}えた {木|き} // «千年 以上 生きて いる 木を「屋久杉」と 言います».
?{昔|むかし}の {人|ひと}は {木|き}で {何|なに}を {作|つく}りましたか。 // {屋根|やね}の {板|いた} // {船|ふね} // {紙|かみ} // {橋|はし} // «木で 屋根の 板を 作って».
?{縄文杉|じょうもんすぎ}は どうして {切|き}られませんでしたか。 // まっすぐでは なかったから // {小|ちい}さかったから // {誰|だれ}も {木|き}を {切|き}らなかったから // {海|うみ}に {近|ちか}かったから // «形が まっすぐでは なかったからです».
@2
{屋久島|やくしま}は{周囲|しゅうい}{約|やく}130キロの{小|ちい}さな{島|しま}だが、{中央|ちゅうおう}には{九州|きゅうしゅう}で{最|もっと}も{高|たか}い{山|やま}がそびえている。 // Yakushima es una isla pequeña, de unos 130 kilómetros de contorno, pero en su centro se alza la montaña más alta de Kyūshū.
{海|うみ}の{近|ちか}くには{南|みなみ}の{植物|しょくぶつ}が{茂|しげ}り、{山|やま}の{上|うえ}には{冬|ふゆ}に{雪|ゆき}が{積|つ}もる。{一|ひと}つの{島|しま}の{中|なか}に{日本|にほん}{列島|れっとう}の{気候|きこう}が{詰|つ}まっているようだ。 // Junto al mar crecen plantas del sur, y en lo alto de las montañas se acumula la nieve en invierno. Es como si en una sola isla cupiera el clima de todo el archipiélago.
{栄養|えいよう}の{少|すく}ない{岩|いわ}の{上|うえ}で{育|そだ}つ{杉|すぎ}は、{成長|せいちょう}が{遅|おそ}い。そのかわり{年輪|ねんりん}が{細|こま}かく、{腐|くさ}りにくい{木|き}になる。 // Los cedros, que crecen sobre roca con pocos nutrientes, se desarrollan despacio. A cambio, sus anillos son finos y dan una madera que apenas se pudre.
{江戸時代|えどじだい}、{米|こめ}がほとんどとれない{島|しま}の{人々|ひとびと}は、{杉|すぎ}の{板|いた}を{年貢|ねんぐ}として{納|おさ}めた。 // En la época Edo, la gente de la isla, donde apenas se daba el arroz, pagaba el tributo con tablillas de cedro.
{神|かみ}の{山|やま}の{木|き}を{切|き}ることを{恐|おそ}れる{人|ひと}も{多|おお}かったため、{切|き}る{前|まえ}に{斧|おの}を{木|き}に{立|た}てかけ、{一晩|ひとばん}{待|ま}って{神|かみ}の{許|ゆる}しを{確|たし}かめたという。 // Como mucha gente temía cortar los árboles de la montaña sagrada, cuentan que antes apoyaban el hacha en el tronco y esperaban una noche para comprobar que el dios daba permiso.
{縄文杉|じょうもんすぎ}が{広|ひろ}く{知|し}られるようになったのは1960{年代|ねんだい}の{後半|こうはん}である。 // El Jōmon Sugi se dio a conocer en la segunda mitad de los años sesenta.
{年齢|ねんれい}については{二千年|にせんねん}{余|あま}りから{七千年|ななせんねん}{以上|いじょう}まで{説|せつ}が{分|わ}かれ、{中|なか}が{空洞|くうどう}のため{正確|せいかく}には{分|わ}からない。 // Sobre su edad hay estimaciones que van de poco más de dos mil a más de siete mil años; como está hueco, no se sabe con exactitud.
?{屋久島|やくしま}の{杉|すぎ}が{腐|くさ}りにくいのはなぜか。 // ゆっくり{育|そだ}ち、{年輪|ねんりん}が{細|こま}かいから // {栄養|えいよう}が{多|おお}いから // {海|うみ}の{水|みず}を{吸|す}うから // {早|はや}く{育|そだ}つから // «成長が遅い。そのかわり年輪が細かく».
?{木|き}に{斧|おの}を{立|た}てかけたのは{何|なん}のためか。 // {神|かみ}の{許|ゆる}しを{確|たし}かめるため // {木|き}の{高|たか}さを{測|はか}るため // {斧|おの}を{乾|かわ}かすため // {自分|じぶん}の{木|き}だと{示|しめ}すため // «神の許しを確かめたという».
?{縄文杉|じょうもんすぎ}の{年齢|ねんれい}が{正確|せいかく}に{分|わ}からないのはなぜか。 // {木|き}の{中|なか}が{空|から}だから // {誰|だれ}も{調|しら}べていないから // {木|き}に{近|ちか}づけないから // {枝|えだ}が{多|おお}いから // «中が空洞のため正確には分からない».
@3
{人間|にんげん}の{尺度|しゃくど}で{森|もり}を{語|かた}ることには、{初|はじ}めから{無理|むり}がある。 // Hablar del bosque con medidas humanas es forzado desde el principio.
{伐採|ばっさい}を{免|まぬか}れた{巨木|きょぼく}の{多|おお}くは、{材木|ざいもく}として{欠点|けってん}があるがゆえに{残|のこ}されたものだ。ねじれ、{空洞|くうどう}を{抱|かか}えた{幹|みき}は、{江戸|えど}の{役人|やくにん}にとって{無価値|むかち}に{等|ひと}しかった。 // Muchos de los árboles gigantes que se libraron de la tala quedaron en pie precisamente por sus defectos como madera. Un tronco retorcido y hueco apenas valía nada para los funcionarios de Edo.
その「{無価値|むかち}」なものを{仰|あお}ぎ{見|み}るために、{今日|こんにち}では{世界中|せかいじゅう}から{人|ひと}が{訪|おとず}れる。{価値|かち}というものの{移|うつ}ろいやすさを、これほど{端的|たんてき}に{示|しめ}す{例|れい}もまれであろう。 // Para contemplar aquello que «no valía nada» viene hoy gente de todo el mundo. Pocos ejemplos muestran de forma tan clara lo cambiante que es el valor.
もっとも、{愛|あい}されることもまた{負担|ふたん}となりうる。{根元|ねもと}を{踏|ふ}み{固|かた}められるのを{防|ふせ}ぐため、{縄文杉|じょうもんすぎ}は{離|はな}れた{展望|てんぼう}デッキから{眺|なが}めることになっている。 // Con todo, ser amado también puede ser una carga. Para evitar que las pisadas apelmacen la tierra de sus raíces, el Jōmon Sugi se contempla desde una plataforma apartada.
{倒|たお}れた{巨木|きょぼく}の{上|うえ}には{光|ひかり}が{差|さ}し、{苔|こけ}が{水|みず}を{蓄|たくわ}え、そこに{落|お}ちた{種|たね}が{次|つぎ}の{森|もり}となる。{終|お}わりは、{次|つぎ}のものが{立|た}つ{場所|ばしょ}を{用意|ようい}するのである。 // Sobre el gigante caído entra la luz, el musgo retiene el agua y las semillas que caen allí se convierten en el siguiente bosque. El final prepara el lugar donde se alzará lo que viene después.
{果|は}たされなかった{約束|やくそく}もまた、{誰|だれ}かがその{上|うえ}に{立|た}つのを{待|ま}っているのかもしれない。{森|もり}の{時間|じかん}に{照|て}らせば、{遅|おそ}すぎるということはないのだから。 // Quizá también las promesas incumplidas esperen a que alguien se alce sobre ellas. Pues a la luz del tiempo del bosque, nunca es demasiado tarde.
?{巨木|きょぼく}が{切|き}られずに{残|のこ}ったのはなぜか。 // {材木|ざいもく}には{向|む}いていなかったから // {役人|やくにん}が{大切|たいせつ}にしたから // {見|み}つからないように{隠|かく}されたから // {切|き}る{道具|どうぐ}がなかったから // «材木として欠点があるがゆえに残されたものだ».
?{離|はな}れた{場所|ばしょ}から{木|き}を{見|み}るのはなぜか。 // {人|ひと}に{踏|ふ}まれて{根元|ねもと}が{傷|いた}むのを{防|ふせ}ぐため // {木|き}が{倒|たお}れそうだから // {近|ちか}くに{動物|どうぶつ}がいるから // {写真|しゃしん}がきれいに{撮|と}れるから // «根元を踏み固められるのを防ぐため».
?{森|もり}の{様子|ようす}を{通|とお}して{筆者|ひっしゃ}が{伝|つた}えたいことは{何|なに}か。 // {終|お}わりは{新|あたら}しいものの{始|はじ}まりになる // {約束|やくそく}は{必|かなら}ずすぐに{果|は}たすべきだ // {古|ふる}いものは{早|はや}く{片付|かたづ}けるべきだ // {森|もり}は{人間|にんげん}のためにある // «終わりは、次のものが立つ場所を用意する».
F {六|むっ}つの {手紙|てがみ}が、{全部|ぜんぶ} そろいました。{住所|じゅうしょ}は {書|か}いて ありません。「{沖縄|おきなわ}の ハナへ」と あるだけです。 // Ya están las seis cartas. No llevan dirección. Solo pone: «Para Hana, de Okinawa».
F {届|とど}けられるのは、あなただけです。{気|き}を つけて、{行|い}って らっしゃい。 // Solo tú puedes entregarlas. Ve con cuidado, y buen viaje.
`;
// Entrega de las seis cartas a Hana, en Naha (cuando ya se sabe quién es)
const CARTA_HANA = [
  { who: 'Hana', jp: 'この {字|じ}は……。{全部|ぜんぶ}、{私|わたし}への {手紙|てがみ}ですか。', es: 'Esta letra… ¿Son todas cartas para mí?' },
  { who: 'Hana', jp: '1992{年|ねん}の {秋|あき}、{首里|しゅり}の お{城|しろ}が {新|あたら}しく なりました。{私|わたし}は {毎日|まいにち} {丘|おか}に {上|のぼ}って、{待|ま}って いたんですよ。', es: 'En otoño de 1992 se inauguró el castillo de Shuri. Yo subía todos los días a la colina a esperarla.' },
  { who: 'Hana', jp: 'そんなに {近|ちか}くまで、{来|き}て くれて いたんですね。{今日|きょう}まで {知|し}りませんでした。', es: 'Así que llegó tan cerca… No lo he sabido hasta hoy.' },
  { who: 'Hana', jp: '{返事|へんじ}を {書|か}きます。{今度|こんど}は、あなたが {届|とど}けて くれますか。', es: 'Voy a escribirle una respuesta. ¿Se la llevarás tú esta vez?' },
];
const CARTA_RESPUESTA = [
  { jp: '{友|とも}だちへ。{手紙|てがみ}は {六|むっ}つとも {届|とど}きました。', es: 'Para mi amiga: han llegado las seis cartas.' },
  { jp: '{約束|やくそく}の {丘|おか}で、あなたの お{孫|まご}さんに {会|あ}いました。{日本語|にほんご}が {上手|じょうず}で、びっくりしましたよ。', es: 'En la colina de nuestra promesa conocí a tu nieto o nieta. ¡Qué bien habla japonés! Me quedé asombrada.' },
  { jp: '{遅|おそ}くなんか ありません。{次|つぎ}は {三人|さんにん}で、あの {歌|うた}を {歌|うた}いましょう。', es: 'No es tarde en absoluto. La próxima vez cantaremos los tres juntos aquella canción.' },
];
