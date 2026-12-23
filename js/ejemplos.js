// Ejemplos propios de palabras que antes mostraban la frase de otra palabra parecida.
// Formato: palabra|ejemplo|traducción. Tienen prioridad sobre cualquier otro ejemplo.
const EXAMPLES_OWN = `
楽しみ|{旅行|りょこう}が {楽|たの}しみです。|Tengo muchas ganas del viaje.
皆さん|{皆|みな}さん、おはようございます。|Buenos días a todos.
踊り|{祭|まつ}りの {踊|おど}りを {見|み}ます。|Veo el baile de la fiesta.
曇り|{明日|あした}は {曇|くも}りです。|Mañana estará nublado.
足す|{二|に}に {三|さん}を {足|た}すと {五|ご}です。|Dos más tres son cinco.
葉っぱ|{赤|あか}い {葉|は}っぱを {拾|ひろ}いました。|Recogí una hoja roja.
降りしきる|{降|ふ}りしきる {雨|あめ}の {中|なか}を {歩|ある}きました。|Caminé bajo una lluvia incesante.
本当に|{本当|ほんとう}に ありがとうございます。|Muchísimas gracias, de verdad.
五|{五時|ごじ}に {終|お}わります。|Termina a las cinco.
帰り|{帰|かえ}りは バスです。|La vuelta es en autobús.
終わり|{夏|なつ}の {終|お}わりに {海|うみ}へ {行|い}きました。|Al final del verano fui al mar.
黄色|{黄色|きいろ}が {好|す}きです。|Me gusta el amarillo.
ない|{冷蔵庫|れいぞうこ}に {何|なに}も ない。|No hay nada en la nevera.
方|{駅|えき}は あちらの {方|ほう}です。|La estación está hacia allá.
お|お{名前|なまえ}は {何|なん}ですか。|¿Cómo se llama usted?
ちゃん|{花子|はなこ}ちゃんは {五歳|ごさい}です。|Hanako tiene cinco años.
喜び|{大|おお}きな {喜|よろこ}びを {感|かん}じた。|Sentí una gran alegría.
厚さ|この {本|ほん}の {厚|あつ}さは {三|さん}センチです。|Este libro tiene tres centímetros de grosor.
広さ|{部屋|へや}の {広|ひろ}さは どのくらいですか。|¿Qué superficie tiene la habitación?
今まで|{今|いま}まで どこに いましたか。|¿Dónde has estado hasta ahora?
暮れ|{年|とし}の {暮|く}れは とても {忙|いそが}しい。|El final del año es muy ajetreado.
乗せる|{子|こ}どもを {車|くるま}に {乗|の}せる。|Subo al niño al coche.
宝くじ|{宝|たから}くじが {当|あ}たった。|Me ha tocado la lotería.
呼びかける|{大|おお}きな {声|こえ}で みんなに {呼|よ}びかける。|Llamo a todos en voz alta.
追いつく|{走|はし}って {友|とも}だちに {追|お}いついた。|Corrí y alcancé a mi amigo.
手のひら|{手|て}のひらに {雪|ゆき}が {落|お}ちた。|Me cayó nieve en la palma de la mano.
叫び|{遠|とお}くから {叫|さけ}び{声|ごえ}が {聞|き}こえた。|Se oyó un grito a lo lejos.
くださる|{先生|せんせい}が {本|ほん}を くださった。|El profesor me regaló un libro.
動かす|{机|つくえ}を {窓|まど}の {方|ほう}へ {動|うご}かす。|Muevo la mesa hacia la ventana.
手すり|{階段|かいだん}では {手|て}すりを {持|も}ってください。|En la escalera, agárrese a la barandilla.
悲しむ|{友|とも}だちとの {別|わか}れを {悲|かな}しむ。|Me entristece separarme de mi amigo.
預かる|{隣|となり}の {犬|いぬ}を {一日|いちにち} {預|あず}かる。|Cuido un día del perro del vecino.
温まる|スープを {飲|の}むと {体|からだ}が {温|あたた}まる。|Con la sopa se calienta el cuerpo.
包み|{大|おお}きな {包|つつ}みが {届|とど}いた。|Llegó un paquete grande.
増やす|{毎日|まいにち} {覚|おぼ}える {言葉|ことば}を {増|ふ}やす。|Aumento las palabras que aprendo cada día.
例える|{人生|じんせい}を {旅|たび}に {例|たと}える。|Comparo la vida con un viaje.
着せる|{子|こ}どもに {浴衣|ゆかた}を {着|き}せる。|Le pongo el yukata al niño.
泊める|{友|とも}だちを {家|うち}に {泊|と}める。|Alojo a un amigo en casa.
手ぬぐい|{手|て}ぬぐいを {頭|あたま}に {巻|ま}く。|Me enrollo una toalla en la cabeza.
混じる|{雨|あめ}に {雪|ゆき}が {混|ま}じる。|Con la lluvia cae algo de nieve.
早まる|{出発|しゅっぱつ}が {一時間|いちじかん} {早|はや}まった。|La salida se adelantó una hora.
男らしい|{父|ちち}は {男|おとこ}らしい {声|こえ}を している。|Mi padre tiene una voz varonil.
女らしい|{姉|あね}は {女|おんな}らしい {服|ふく}が {好|す}きだ。|A mi hermana le gusta la ropa femenina.
休める|{仕事|しごと}の {後|あと}で {体|からだ}を {休|やす}める。|Después del trabajo doy descanso al cuerpo.
今にも|{今|いま}にも {雨|あめ}が {降|ふ}りそうだ。|Está a punto de llover.
思いつき|それは ただの {思|おも}いつきです。|Es solo una ocurrencia.
重たい|この {箱|はこ}は {重|おも}たい。|Esta caja pesa.
先ほど|{先|さき}ほど お{客|きゃく}さんが {来|き}ました。|Hace un rato vino un cliente.
知らせる|{着|つ}いたら {電話|でんわ}で {知|し}らせる。|Cuando llegue, avisaré por teléfono.
売り切れる|{切符|きっぷ}は {一日|いちにち}で {売|う}り{切|き}れた。|Las entradas se agotaron en un día.
売り切れ|この パンは もう {売|う}り{切|き}れです。|Este pan ya está agotado.
回り|{池|いけ}の {回|まわ}りを {歩|ある}く。|Camino alrededor del estanque.
少なくとも|{駅|えき}まで {少|すく}なくとも {十分|じゅっぷん} かかる。|Hasta la estación se tarda al menos diez minutos.
何より|{健康|けんこう}が {何|なに}より {大切|たいせつ}だ。|La salud es lo más importante.
大いに|{昨日|きのう}は {大|おお}いに {笑|わら}った。|Ayer nos reímos mucho.
今や|{今|いま}や {誰|だれ}でも スマホを {持|も}っている。|Hoy en día todo el mundo tiene un móvil.
借り|{彼|かれ}には {借|か}りが ある。|Tengo una deuda con él.
四角|{紙|かみ}に {四角|しかく}を {書|か}く。|Dibujo un cuadrado en el papel.
外れ|{町|まち}の {外|はず}れに {古|ふる}い {寺|てら}が ある。|A las afueras del pueblo hay un templo antiguo.
感じ|{感|かん}じの いい {店|みせ}です。|Es una tienda con un ambiente agradable.
流れ|この {川|かわ}は {流|なが}れが {速|はや}い。|La corriente de este río es rápida.
生まれ|{私|わたし}は {京都|きょうと}の {生|う}まれです。|Soy natural de Kioto.
着替え|{着替|きが}えを かばんに {入|い}れる。|Meto una muda en la bolsa.
考え|それは いい {考|かんが}えですね。|Es una buena idea.
思い|{熱|あつ}い {思|おも}いを {伝|つた}える。|Transmito mis sentimientos sinceros.
迎え|{駅|えき}まで {迎|むか}えに {来|き}てください。|Ven a buscarme a la estación.
頼み|{一|ひと}つ {頼|たの}みが あります。|Tengo un favor que pedirte.
申す|{私|わたし}は {田中|たなか}と {申|もう}します。|Me llamo Tanaka.
真似|{鳥|とり}の {声|こえ}の {真似|まね}を する。|Hago una imitación del canto de un pájaro.
合う|この {靴|くつ}は {足|あし}に {合|あ}う。|Estos zapatos me quedan bien.
続き|ドラマの {続|つづ}きが {見|み}たい。|Quiero ver la continuación de la serie.
よろしい|これで よろしいですか。|¿Está bien así?
分ける|ケーキを {三|みっ}つに {分|わ}ける。|Divido la tarta en tres.
間違う|{漢字|かんじ}の {読|よ}み{方|かた}を {間違|まちが}う。|Me equivoco al leer el kanji.
済む|{食事|しょくじ}が {済|す}んだら {出|で}かけよう。|Cuando acabemos de comer, salgamos.
焼きそば|{屋台|やたい}で {焼|や}きそばを {買|か}う。|Compro fideos fritos en un puesto.
薄める|ジュースを {水|みず}で {薄|うす}める。|Diluyo el zumo con agua.
甘える|{子猫|こねこ}が {母|はは}に {甘|あま}える。|El gatito busca los mimos de su madre.
汚す|{新|あたら}しい {服|ふく}を {汚|よご}した。|Me manché la ropa nueva.
固まる|{冷|ひ}やすと ゼリーが {固|かた}まる。|Al enfriarse, la gelatina cuaja.
混ざる|{赤|あか}と {青|あお}が {混|ま}ざると {紫|むらさき}に なる。|Al mezclarse el rojo y el azul sale el morado.
乾かす|ドライヤーで {髪|かみ}を {乾|かわ}かす。|Me seco el pelo con el secador.
丸める|{紙|かみ}を {丸|まる}めて {捨|す}てる。|Hago una bola con el papel y la tiro.
燃やす|{枯|か}れ{葉|は}を {集|あつ}めて {燃|も}やす。|Junto las hojas secas y las quemo.
寝かす|{赤|あか}ちゃんを ベッドに {寝|ね}かす。|Acuesto al bebé en la cama.
なさる|{先生|せんせい}は よく テニスを なさる。|El profesor juega mucho al tenis.
おっしゃる|{社長|しゃちょう}の おっしゃる {通|とお}りです。|Es tal como dice el presidente.
傾ける|{首|くび}を {少|すこ}し {傾|かたむ}ける。|Inclino un poco la cabeza.
向ける|カメラを {山|やま}に {向|む}ける。|Dirijo la cámara hacia la montaña.
取れる|シャツの ボタンが {取|と}れた。|Se me cayó un botón de la camisa.
照れる|ほめられて {少|すこ}し {照|て}れる。|Me elogian y me da algo de vergüenza.
たたむ|{洗濯物|せんたくもの}を たたむ。|Doblo la colada.
深さ|{池|いけ}の {深|ふか}さを {測|はか}る。|Mido la profundidad del estanque.
真似る|{先生|せんせい}の {発音|はつおん}を {真似|まね}る。|Imito la pronunciación del profesor.
眠たい|{昼|ひる}ご{飯|はん}の {後|あと}は {眠|ねむ}たい。|Después de comer tengo sueño.
せっかく|せっかく {来|き}たのに、{店|みせ}は {休|やす}みだった。|Con lo que me costó venir, y la tienda estaba cerrada.
連れてくる|{友|とも}だちを {家|うち}に {連|つ}れてくる。|Traigo a un amigo a casa.
腹いっぱい|{腹|はら}いっぱい ラーメンを {食|た}べた。|Me harté de comer ramen.
湯のみ|{湯|ゆ}のみに お{茶|ちゃ}を つぐ。|Sirvo té en la taza.
寝ぼける|{寝|ね}ぼけて {靴|くつ}を {間違|まちが}えた。|Medio dormido, me equivoqué de zapatos.
思わず|{思|おも}わず {笑|わら}ってしまった。|Se me escapó la risa.
勝ち|この {試合|しあい}は {君|きみ}の {勝|か}ちだ。|Este partido lo ganas tú.
必ずしも|{高|たか}い {物|もの}が {必|かなら}ずしも いいとは {限|かぎ}らない。|Lo caro no siempre es bueno.
果たして|{果|は}たして {彼|かれ}は {来|く}るだろうか。|¿Vendrá realmente?
当たり|くじを {引|ひ}いたら {当|あ}たりだった。|Saqué un boleto y tenía premio.
広げる|{机|つくえ}の {上|うえ}に {地図|ちず}を {広|ひろ}げる。|Extiendo el mapa sobre la mesa.
呼びかけ|{寄付|きふ}の {呼|よ}びかけに {答|こた}える。|Respondo al llamamiento para donar.
上り|{上|のぼ}りの {電車|でんしゃ}に {乗|の}る。|Tomo el tren que va hacia Tokio.
苦しみ|{病気|びょうき}の {苦|くる}しみに {耐|た}える。|Soporta el sufrimiento de la enfermedad.
見送り|{空港|くうこう}まで {見送|みおく}りに {行|い}く。|Voy al aeropuerto a despedirle.
重み|{雪|ゆき}の {重|おも}みで {枝|えだ}が {折|お}れた。|La rama se rompió por el peso de la nieve.
何と|{何|なん}と {美|うつく}しい {景色|けしき}だろう。|¡Qué paisaje tan bello!
集まり|{土曜日|どようび}に {町|まち}の {集|あつ}まりが ある。|El sábado hay una reunión del barrio.
何とも|{転|ころ}んだが、{何|なん}とも なかった。|Me caí, pero no me pasó nada.
早める|{予定|よてい}を {一日|いちにち} {早|はや}める。|Adelanto un día el plan.
何ら|{何|なん}ら {問題|もんだい}は ない。|No hay ningún problema en absoluto.
好ましい|{好|この}ましい {結果|けっか}が {出|で}た。|Se obtuvo un resultado deseable.
思いやり|{彼女|かのじょ}は {思|おも}いやりの ある {人|ひと}だ。|Es una persona considerada.
親しむ|{子|こ}どもの {頃|ころ}から {本|ほん}に {親|した}しむ。|Se aficiona a los libros desde la infancia.
手がかり|{事件|じけん}の {手|て}がかりを {探|さが}す。|Busco una pista del caso.
少なからず|その {話|はなし}に {少|すく}なからず {驚|おどろ}いた。|Esa historia me sorprendió no poco.
親しみ|この {町|まち}に {親|した}しみを {感|かん}じる。|Siento simpatía por este pueblo.
大げさ|{彼|かれ}は {何|なん}でも {大|おお}げさに {話|はな}す。|Lo cuenta todo de forma exagerada.
強み|{三|さん}か{国語|こくご}が {話|はな}せるのが {彼女|かのじょ}の {強|つよ}みだ。|Su punto fuerte es que habla tres idiomas.
今に|{今|いま}に {分|わ}かる {日|ひ}が {来|く}る。|Algún día lo entenderás.
日にち|{会議|かいぎ}の {日|ひ}にちを {決|き}める。|Fijamos la fecha de la reunión.
何しろ|{何|なに}しろ {忙|いそが}しくて {寝|ね}る {時間|じかん}も ない。|Es que estoy tan ocupado que ni duermo.
試し|{試|ため}しに {一口|ひとくち} {食|た}べてみた。|Probé un bocado, a ver qué tal.
弱める|{火|ひ}を {弱|よわ}めて {十分|じゅっぷん} {煮|に}る。|Bajo el fuego y lo cuezo diez minutos.
人だかり|{店|みせ}の {前|まえ}に {人|ひと}だかりが できた。|Se formó un corro de gente ante la tienda.
青ざめる|{知|し}らせを {聞|き}いて {青|あお}ざめた。|Palideció al oír la noticia.
気がかり|{母|はは}の {病気|びょうき}が {気|き}がかりだ。|Me preocupa la enfermedad de mi madre.
大まか|{大|おお}まかな {計画|けいかく}を {立|た}てる。|Hago un plan a grandes rasgos.
前もって|{前|まえ}もって {席|せき}を {予約|よやく}する。|Reservo asiento de antemano.
気まぐれ|{猫|ねこ}は {気|き}まぐれな {動物|どうぶつ}だ。|El gato es un animal caprichoso.
長らく|{長|なが}らく お{待|ま}たせしました。|Disculpe la larga espera.
生まれつき|{彼女|かのじょ}は {生|う}まれつき {耳|みみ}が いい。|Tiene buen oído de nacimiento.
見せびらかす|{新|あたら}しい {時計|とけい}を {見|み}せびらかす。|Presume de reloj nuevo.
目つき|{鋭|するど}い {目|め}つきで {見|み}る。|Mira con ojos penetrantes.
生やす|{父|ちち}は ひげを {生|は}やしている。|Mi padre lleva barba.
安っぽい|その {服|ふく}は {安|やす}っぽく {見|み}える。|Esa ropa parece barata.
何かと|{年末|ねんまつ}は {何|なに}かと {忙|いそが}しい。|A fin de año, por una cosa u otra, se anda ocupado.
気まま|{気|き}ままな {一人旅|ひとりたび}を {楽|たの}しむ。|Disfruto de un viaje en solitario a mi aire.
口ごもる|{急|きゅう}に {聞|き}かれて {口|くち}ごもった。|Me preguntaron de repente y balbuceé.
時には|{時|とき}には {一人|ひとり}に なりたい。|A veces quiero estar a solas.
少しも|{少|すこ}しも {怖|こわ}くない。|No me da ni pizca de miedo.
生きがい|{孫|まご}が {祖母|そぼ}の {生|い}きがいだ。|Sus nietos son la razón de vivir de mi abuela.
耳より|{耳|みみ}よりな {話|はなし}が ある。|Tengo una noticia que te interesa.
彼ら|{彼|かれ}らは {毎朝|まいあさ} {公園|こうえん}で {走|はし}る。|Ellos corren cada mañana en el parque.
いかに|いかに {難|むずか}しいかが よく {分|わ}かった。|Comprendí bien hasta qué punto es difícil.
伸び|{売|う}り{上|あ}げの {伸|の}びが {大|おお}きい。|El crecimiento de las ventas es grande.
働き|{薬|くすり}の {働|はたら}きを {調|しら}べる。|Investigo la acción del medicamento.
始まり|{新|あたら}しい {一年|いちねん}の {始|はじ}まりだ。|Es el comienzo de un nuevo año.
始め|{四月|しがつ}の {始|はじ}めに {桜|さくら}が {咲|さ}く。|A principios de abril florecen los cerezos.
慣れ|この {仕事|しごと}には {慣|な}れが {必要|ひつよう}だ。|Este trabajo requiere práctica.
教え|{師匠|ししょう}の {教|おし}えを {守|まも}る。|Sigo las enseñanzas de mi maestro.
疲れ|{温泉|おんせん}で {旅|たび}の {疲|つか}れを {取|と}る。|En el balneario me quito el cansancio del viaje.
行き|{大阪|おおさか}{行|い}きの バスに {乗|の}る。|Subo al autobús con destino a Osaka.
読み|この {漢字|かんじ}の {読|よ}みは {二|ふた}つ ある。|Este kanji tiene dos lecturas.
貸し|これで {君|きみ}に {貸|か}しが {一|ひと}つ できた。|Con esto me debes una.
遅れ|{電車|でんしゃ}に {十分|じゅっぷん}の {遅|おく}れが {出|で}ている。|El tren lleva diez minutos de retraso.
過ぎ|もう {八時|はちじ} {過|す}ぎだ。|Ya son las ocho pasadas.
まく|{庭|にわ}に {花|はな}の {種|たね}を まく。|Siembro semillas de flores en el jardín.
片付く|やっと {部屋|へや}が {片付|かたづ}いた。|Por fin quedó ordenada la habitación.
沸く|{風呂|ふろ}が {沸|わ}いたよ。|El baño ya está caliente.
建つ|{駅前|えきまえ}に {高|たか}い ビルが {建|た}つ。|Se construye un edificio alto ante la estación.
積む|トラックに {荷物|にもつ}を {積|つ}む。|Cargo el equipaje en el camión.
抜く|{虫歯|むしば}を {一本|いっぽん} {抜|ぬ}く。|Me sacan una muela picada.
割る|{卵|たまご}を {割|わ}って {混|ま}ぜる。|Casco un huevo y lo bato.
開く|{朝|あさ} {九時|くじ}に {店|みせ}が {開|あ}く。|La tienda abre a las nueve de la mañana.
疑い|{彼|かれ}に {疑|うたが}いを かける。|Sospechan de él.
持ち込む|{劇場|げきじょう}に {食|た}べ{物|もの}を {持|も}ち{込|こ}む。|Llevo comida dentro del teatro.
騒がしい|{隣|となり}の {部屋|へや}が {騒|さわ}がしい。|Hay mucho ruido en la habitación de al lado.
嘘つき|あの {男|おとこ}は {嘘|うそ}つきだ。|Ese hombre es un mentiroso.
暇つぶし|{暇|ひま}つぶしに {雑誌|ざっし}を {読|よ}む。|Leo una revista para matar el tiempo.
叶える|{努力|どりょく}して {夢|ゆめ}を {叶|かな}える。|Hago realidad mi sueño con esfuerzo.
煮える|{豆|まめ}が よく {煮|に}えた。|Las judías están bien cocidas.
潰れる|{近所|きんじょ}の {店|みせ}が {潰|つぶ}れた。|Quebró una tienda del barrio.
濡らす|タオルを {水|みず}で {濡|ぬ}らす。|Mojo la toalla con agua.
儲ける|{株|かぶ}で {大金|たいきん}を {儲|もう}ける。|Gana un dineral en bolsa.
割り|{客|きゃく}の {三割|さんわり}が {外国人|がいこくじん}だ。|El treinta por ciento de los clientes son extranjeros.
盛り|{夏|なつ}の {盛|さか}りに {祭|まつ}りが ある。|En pleno verano hay una fiesta.
結び|{手紙|てがみ}の {結|むす}びの {言葉|ことば}を {考|かんが}える。|Pienso la fórmula de cierre de la carta.
催し|{週末|しゅうまつ}に {市|し}の {催|もよお}しが ある。|El fin de semana hay un evento municipal.
並び|{郵便局|ゆうびんきょく}は {銀行|ぎんこう}の {並|なら}びに ある。|Correos está en la misma hilera que el banco.
隠す|{手紙|てがみ}を {引|ひ}き{出|だ}しに {隠|かく}す。|Escondo la carta en el cajón.
暮れる|{日|ひ}が {暮|く}れる {前|まえ}に {帰|かえ}ろう。|Volvamos antes de que anochezca.
育ち|{私|わたし}は {東京|とうきょう}{育|そだ}ちだ。|Me crie en Tokio.
受け取り|{荷物|にもつ}の {受|う}け{取|と}りに サインする。|Firmo la recepción del paquete.
流し|{皿|さら}を {流|なが}しに {置|お}く。|Dejo los platos en el fregadero.
並びに|{氏名|しめい} {並|なら}びに {住所|じゅうしょ}を {記入|きにゅう}する。|Relleno el nombre así como la dirección.
恐れる|{失敗|しっぱい}を {恐|おそ}れるな。|No temas al fracaso.
喜ばす|{歌|うた}で {祖母|そぼ}を {喜|よろこ}ばす。|Alegro a mi abuela con una canción.
眠り|{深|ふか}い {眠|ねむ}りから {覚|さ}める。|Despierto de un sueño profundo.
苦しめる|{借金|しゃっきん}が {家族|かぞく}を {苦|くる}しめる。|Las deudas hacen sufrir a la familia.
深み|この {曲|きょく}には {深|ふか}みが ある。|Esta pieza tiene profundidad.
無理やり|{無理|むり}やり {薬|くすり}を {飲|の}ませる。|Le hacen tomar la medicina a la fuerza.
残らず|{料理|りょうり}を {残|のこ}らず {食|た}べた。|Me comí todo sin dejar nada.
憎しみ|{憎|にく}しみは {何|なに}も {生|う}まない。|El odio no engendra nada.
恐ろしい|{恐|おそ}ろしい {夢|ゆめ}を {見|み}た。|Tuve un sueño espantoso.
広まる|うわさが {町中|まちじゅう}に {広|ひろ}まる。|El rumor se difunde por toda la ciudad.
疑わしい|その {話|はなし}は {疑|うたが}わしい。|Esa historia es dudosa.
暴れる|{酔|よ}った {客|きゃく}が {店|みせ}で {暴|あば}れる。|Un cliente borracho arma alboroto en el local.
丸み|{丸|まる}みの ある {形|かたち}に {削|けず}る。|Lo tallo con forma redondeada.
いたす|{後|のち}ほど お{電話|でんわ}いたします。|Le llamaré más tarde.
決まり|{学校|がっこう}の {決|き}まりを {守|まも}る。|Respeto las normas de la escuela.
改めて|{改|あらた}めて お{礼|れい}に {伺|うかが}います。|Pasaré de nuevo a darle las gracias.
痛ましい|{痛|いた}ましい {事故|じこ}が {起|お}きた。|Ocurrió un trágico accidente.
感ずる|{責任|せきにん}を {感|かん}ずる。|Siento la responsabilidad.
信ずる|{自分|じぶん}の {信|しん}ずる {道|みち}を {行|い}く。|Sigo el camino en el que creo.
閉じこもる|{一日中|いちにちじゅう} {部屋|へや}に {閉|と}じこもる。|Me encierro todo el día en mi cuarto.
替わる|{店主|てんしゅ}が {息子|むすこ}に {替|か}わった。|El hijo ha pasado a ser el dueño de la tienda.
遠ざかる|{船|ふね}が {岸|きし}から {遠|とお}ざかる。|El barco se aleja de la orilla.
顔つき|{真剣|しんけん}な {顔|かお}つきで {聞|き}く。|Escucha con expresión seria.
禁ずる|ここでの {喫煙|きつえん}を {禁|きん}ずる。|Se prohíbe fumar aquí.
逃がす|{釣|つ}った {魚|さかな}を {川|かわ}に {逃|に}がす。|Suelto en el río el pez que pesqué.
命ずる|{裁判所|さいばんしょ}が {支払|しはら}いを {命|めい}ずる。|El tribunal ordena el pago.
似せる|{本物|ほんもの}に {似|に}せて {作|つく}る。|Lo hacen imitando el auténtico.
授ける|{神|かみ}が {人|ひと}に {知恵|ちえ}を {授|さず}ける。|El dios otorga sabiduría a las personas.
心がけ|{毎日|まいにち} {走|はし}るとは いい {心|こころ}がけだ。|Correr a diario es una buena actitud.
心がける|{早寝|はやね}{早起|はやお}きを {心|こころ}がける。|Procuro acostarme y levantarme temprano.
しみる|{傷|きず}に {薬|くすり}が しみる。|La medicina me escuece en la herida.
思いつく|いい {方法|ほうほう}を {思|おも}いついた。|Se me ocurrió un buen método.
仕上げる|{今夜|こんや}までに {作品|さくひん}を {仕上|しあ}げる。|Termino la obra antes de esta noche.
頼もしい|{頼|たの}もしい {仲間|なかま}が いる。|Tengo compañeros en quienes confiar.
強まる|{夜|よる}に なって {風|かぜ}が {強|つよ}まった。|Al caer la noche arreció el viento.
重なる|{祝日|しゅくじつ}が {日曜|にちよう}と {重|かさ}なる。|El festivo coincide en domingo.
軽はずみ|{軽|かる}はずみな {行動|こうどう}を {反省|はんせい}する。|Me arrepiento de mi acto irreflexivo.
思いがけない|{思|おも}いがけない {人|ひと}に {会|あ}った。|Me encontré con quien menos esperaba.
思いとどまる|{会社|かいしゃ}を {辞|や}めるのを {思|おも}いとどまる。|Desisto de dejar la empresa.
重んずる|{伝統|でんとう}を {重|おも}んずる {家|いえ}。|Una casa que da importancia a la tradición.
体つき|{弟|おとうと}は がっしりした {体|からだ}つきだ。|Mi hermano es de complexión robusta.
とかく|{人|ひと}は とかく {失敗|しっぱい}を {隠|かく}す。|La gente tiende a ocultar sus fallos.
かばう|{兄|あに}が {妹|いもうと}を かばう。|El hermano protege a su hermana.
あくる|あくる{日|ひ}、{雪|ゆき}が {積|つ}もっていた。|Al día siguiente había cuajado la nieve.
いじる|{話|はな}しながら {髪|かみ}を いじる。|Se toquetea el pelo mientras habla.
それる|ボールが {右|みぎ}に それた。|El balón se desvió a la derecha.
顔なじみ|{店|みせ}の {人|ひと}とは {顔|かお}なじみだ。|Conozco de vista a los de la tienda.
さらう|{川|かわ}の {底|そこ}を さらう。|Dragan el fondo del río.
一度に|{一度|いちど}に {全部|ぜんぶ}は {運|はこ}べない。|No puedo llevarlo todo de una vez.
はらむ|この {計画|けいかく}は {危険|きけん}を はらむ。|Este plan entraña peligro.
切れ|{魚|さかな}を {一切|ひとき}れ {食|た}べる。|Me como un trozo de pescado.
勤め|{父|ちち}は {来月|らいげつ} {勤|つと}めを {辞|や}める。|Mi padre deja su empleo el mes que viene.
差し支え|{差|さ}し{支|つか}えが あれば お{知|し}らせください。|Si hay algún inconveniente, avíseme.
当て|{当|あ}ても なく {町|まち}を {歩|ある}く。|Camino por la ciudad sin rumbo.
憧れ|{彼女|かのじょ}は {皆|みな}の {憧|あこが}れだ。|Todos la admiran.
裏返し|シャツを {裏返|うらがえ}しに {着|き}ていた。|Llevaba la camisa del revés.
調べ|{警察|けいさつ}の {調|しら}べが {始|はじ}まる。|Empieza la investigación policial.
負け|{今日|きょう}は {私|わたし}の {負|ま}けだ。|Hoy pierdo yo.
連れ|{連|つ}れが {来|く}るまで {待|ま}つ。|Espero hasta que llegue mi acompañante.
間に合わせ|{間|ま}に{合|あ}わせの {机|つくえ}で {仕事|しごと}を する。|Trabajo en una mesa provisional.
狙い|{質問|しつもん}の {狙|ねら}いを {考|かんが}える。|Pienso en la intención de la pregunta.
限り|{時間|じかん}には {限|かぎ}りが ある。|El tiempo tiene un límite.
救い|{神|かみ}に {救|すく}いを {求|もと}める。|Pido la salvación a los dioses.
払い|{家賃|やちん}の {払|はら}いが {遅|おく}れる。|Me retraso en el pago del alquiler.
済ます|{昼食|ちゅうしょく}を パンで {済|す}ます。|Me apaño con pan para el almuerzo.
照る|{月|つき}が {明|あか}るく {照|て}る {夜|よる}。|Una noche en la que brilla la luna.
久しい|{彼|かれ}が {町|まち}を {出|で}て {久|ひさ}しい。|Hace mucho que él dejó el pueblo.
似合い|{二人|ふたり}は {似合|にあ}いの {夫婦|ふうふ}だ。|Hacen buena pareja.
合わす|{恥|は}ずかしくて {顔|かお}を {合|あ}わす ことが できない。|Me da tanta vergüenza que no puedo mirarle a la cara.
伝う|{涙|なみだ}が ほおを {伝|つた}う。|Las lágrimas resbalan por la mejilla.
しまった|しまった、{財布|さいふ}を {忘|わす}れた！|¡Vaya, me he dejado la cartera!
あん|あんパンの {中|なか}には {甘|あま}い あんが {入|はい}っている。|El anpan lleva dentro pasta dulce de judías.
騒ぎ|{外|そと}の {騒|さわ}ぎで {目|め}が {覚|さ}めた。|Me despertó el alboroto de fuera.
緩やか|{緩|ゆる}やかな {坂|さか}を {上|のぼ}る。|Subo una cuesta suave.
驚き|{彼|かれ}の {成功|せいこう}は {驚|おどろ}きだった。|Su éxito fue una sorpresa.
愛する|{自然|しぜん}を {愛|あい}する {人|ひと}。|Una persona que ama la naturaleza.
恨み|{昔|むかし}の {恨|うら}みを {晴|は}らす。|Me desquito de un viejo rencor.
嘆き|{母|はは}の {嘆|なげ}きは {深|ふか}い。|El lamento de la madre es profundo.
輝かしい|{輝|かがや}かしい {成績|せいせき}を {残|のこ}す。|Deja una trayectoria brillante.
荒らす|{猪|いのしし}が {畑|はたけ}を {荒|あ}らす。|Los jabalíes destrozan el campo.
硬さ|{石|いし}の {硬|かた}さを {比|くら}べる。|Comparo la dureza de las piedras.
溶かす|バターを {弱火|よわび}で {溶|と}かす。|Derrito la mantequilla a fuego lento.
幼なじみ|{彼|かれ}とは {幼|おさな}なじみだ。|Somos amigos de la infancia.
論ずる|{教育|きょういく}の {問題|もんだい}を {論|ろん}ずる。|Se trata el problema de la educación.
慌ただしい|{慌|あわ}ただしい {一日|いちにち}だった。|Fue un día ajetreado.
埋まる|{会場|かいじょう}の {席|せき}が {全部|ぜんぶ} {埋|う}まった。|Se llenaron todos los asientos de la sala.
濁す|{彼|かれ}は {言葉|ことば}を {濁|にご}した。|Respondió con evasivas.
渇き|{水|みず}で {喉|のど}の {渇|かわ}きを いやす。|Calmo la sed con agua.
及ぼす|{台風|たいふう}が {農業|のうぎょう}に {影響|えいきょう}を {及|およ}ぼす。|El tifón afecta a la agricultura.
崩す|{一万円札|いちまんえんさつ}を {崩|くず}す。|Cambio un billete de diez mil yenes.
怖がる|{子|こ}どもが {雷|かみなり}を {怖|こわ}がる。|El niño tiene miedo a los truenos.
引っかかる|{凧|たこ}が {木|き}に {引|ひ}っかかった。|La cometa se enganchó en un árbol.
抜かす|{一行|いちぎょう} {抜|ぬ}かして {読|よ}んだ。|Me salté una línea al leer.
慣らす|{体|からだ}を {寒|さむ}さに {慣|な}らす。|Acostumbro el cuerpo al frío.
腰掛ける|{石|いし}に {腰掛|こしか}ける。|Me siento en una piedra.
腰掛け|{木|き}の {腰掛|こしか}けを {作|つく}る。|Hago un asiento de madera.
尽きる|{食糧|しょくりょう}が {尽|つ}きる。|Se agotan los víveres.
群れる|{鳥|とり}が {水辺|みずべ}に {群|む}れる。|Las aves se agrupan junto al agua.
儲け|この {商売|しょうばい}は {儲|もう}けが {少|すく}ない。|Este negocio deja poca ganancia.
寝かせる|パンの {生地|きじ}を {一時間|いちじかん} {寝|ね}かせる。|Dejo reposar una hora la masa del pan.
割り当てる|{一人|ひとり}ずつ {仕事|しごと}を {割|わ}り{当|あ}てる。|Asigno el trabajo a cada uno.
浸す|{豆|まめ}を {一晩|ひとばん} {水|みず}に {浸|ひた}す。|Dejo las judías en remojo toda la noche.
及び|{大阪|おおさか} {及|およ}び {京都|きょうと}で {開催|かいさい}する。|Se celebra en Osaka y en Kioto.
返る|{名前|なまえ}を {呼|よ}ばれて {我|われ}に {返|かえ}る。|Vuelvo en mí al oír mi nombre.
甘やかす|{祖父|そふ}は {孫|まご}を {甘|あま}やかす。|El abuelo malcría a su nieto.
引きつける|{彼|かれ}の {話|はなし}は {人|ひと}を {引|ひ}きつける。|Su forma de hablar atrae a la gente.
怪しむ|{警官|けいかん}が {男|おとこ}を {怪|あや}しむ。|El policía sospecha del hombre.
哀れむ|{捨|す}てられた {犬|いぬ}を {哀|あわ}れむ。|Me compadezco del perro abandonado.
緩める|ネクタイを {緩|ゆる}める。|Me aflojo la corbata.
緩い|この ズボンは {少|すこ}し {緩|ゆる}い。|Estos pantalones me quedan algo flojos.
含める|{私|わたし}を {含|ふく}めて {五人|ごにん}が {参加|さんか}する。|Participamos cinco personas, incluido yo.
極めて|{状況|じょうきょう}は {極|きわ}めて {深刻|しんこく}だ。|La situación es extremadamente grave.
厚かましい|{厚|あつ}かましい お{願|ねが}いですが。|Sé que es mucho pedir, pero…
砕ける|{波|なみ}が {岩|いわ}に {当|あ}たって {砕|くだ}ける。|Las olas se rompen contra las rocas.
従える|{王|おう}が {家来|けらい}を {従|したが}える。|El rey va acompañado de sus vasallos.
折りたたみ|{折|お}りたたみの {傘|かさ}を {持|も}ち{歩|ある}く。|Llevo siempre un paraguas plegable.
絶えず|{川|かわ}の {水|みず}は {絶|た}えず {流|なが}れる。|El agua del río corre sin cesar.
憎らしい|{憎|にく}らしい ほど {落|お}ち{着|つ}いている。|Está tan tranquilo que da rabia.
遅らす|{出発|しゅっぱつ}を {一日|いちにち} {遅|おく}らす。|Retraso un día la salida.
沈める|{深|ふか}い {海|うみ}に {網|あみ}を {沈|しず}める。|Hunden la red en el mar profundo.
当てはめる|{規則|きそく}を この {例|れい}に {当|あ}てはめる。|Aplico la regla a este ejemplo.
浮かれる|{花見|はなみ}の {客|きゃく}が {浮|う}かれて {歌|うた}う。|La gente canta eufórica bajo los cerezos.
負かす|{将棋|しょうぎ}で {父|ちち}を {負|ま}かす。|Le gano a mi padre al shōgi.
引きつる|{緊張|きんちょう}で {顔|かお}が {引|ひ}きつる。|Se me contrae la cara de los nervios.
響き|{日本語|にほんご}の {響|ひび}きが {好|す}きだ。|Me gusta cómo suena el japonés.
浅はか|{浅|あさ}はかな {考|かんが}えを {恥|は}じる。|Me avergüenzo de mi idea insensata.
違いない|{彼|かれ}が {犯人|はんにん}に {違|ちが}いない。|Sin duda él es el culpable.
丸まる|{猫|ねこ}が {丸|まる}まって {眠|ねむ}る。|El gato duerme hecho un ovillo.
押さえる|{風|かぜ}が {強|つよ}いので {帽子|ぼうし}を {押|お}さえる。|Me sujeto el sombrero porque hace viento.
寄せる|{車|くるま}を {道|みち}の {左|ひだり}に {寄|よ}せる。|Arrimo el coche a la izquierda de la calle.
粘り|{最後|さいご}に {粘|ねば}りを {見|み}せる。|Al final muestra su tenacidad.
顔ぶれ|{会議|かいぎ}は いつもの {顔|かお}ぶれだ。|En la reunión están los de siempre.
見どころ|この {寺|てら}の {見|み}どころは {庭|にわ}だ。|Lo más destacado de este templo es el jardín.
揺るがす|{世界|せかい}を {揺|ゆ}るがす {事件|じけん}。|Un suceso que sacude el mundo.
心得る|{礼儀|れいぎ}を {心得|こころえ}た {若者|わかもの}。|Un joven que sabe de modales.
浴びせる|{記者|きしゃ}が {質問|しつもん}を {浴|あ}びせる。|Los periodistas lo acribillan a preguntas.
備わる|{彼女|かのじょ}には {品|ひん}が {備|そな}わっている。|Ella está dotada de elegancia.
言いなり|{親|おや}の {言|い}いなりに なる。|Hace todo lo que dicen sus padres.
報いる|{長年|ながねん}の {恩|おん}に {報|むく}いる。|Correspondo a tantos años de favores.
落ちこぼれ|{学校|がっこう}で {落|お}ちこぼれを {出|だ}さない。|En la escuela no dejan a nadie rezagado.
伸びやか|{伸|の}びやかな {声|こえ}で {歌|うた}う。|Canta con voz amplia y relajada.
薄まる|{氷|こおり}が {溶|と}けて {味|あじ}が {薄|うす}まる。|Al derretirse el hielo se rebaja el sabor.
歯がゆい|{何|なに}も できないのが {歯|は}がゆい。|Da rabia no poder hacer nada.
改まる|{年|とし}が {改|あらた}まる。|Empieza un nuevo año.
極まる|{失礼|しつれい} {極|きわ}まる {態度|たいど}だ。|Es una actitud de lo más grosera.
願わくは|{願|ねが}わくは {平和|へいわ}な {世|よ}が {続|つづ}かんことを。|Ojalá perdure un mundo en paz.
戯れる|{子犬|こいぬ}が {蝶|ちょう}と {戯|たわむ}れる。|El cachorro juguetea con una mariposa.
戯れ|それは ただの {戯|たわむ}れだ。|Solo es una broma.
持ちこたえる|{古|ふる}い {橋|はし}が {洪水|こうずい}に {持|も}ちこたえる。|El viejo puente aguanta la riada.
生ずる|{誤解|ごかい}が {生|しょう}ずる {恐|おそ}れが ある。|Podría producirse un malentendido.
恐るべき|{恐|おそ}るべき {速|はや}さで {広|ひろ}がる。|Se extiende a una velocidad temible.
ただす|{専門家|せんもんか}に {意見|いけん}を ただす。|Consulto la opinión de un experto.
見なし|{見|み}なし{残業|ざんぎょう}の {制度|せいど}を {調|しら}べる。|Miro cómo funcionan las horas extra dadas por hechas.
仕入れ|{朝|あさ} {早|はや}く {魚|さかな}の {仕入|しい}れに {行|い}く。|Voy temprano a comprar pescado para la tienda.
引き締め|{財政|ざいせい}の {引|ひ}き{締|し}めを {図|はか}る。|Intentan ajustar las finanzas.
戒め|{師匠|ししょう}の {戒|いまし}めを {守|まも}る。|Sigo las advertencias de mi maestro.
汚れ|{服|ふく}の {汚|よご}れを {落|お}とす。|Quito la suciedad de la ropa.
洒落|{父|ちち}は よく {洒落|しゃれ}を {言|い}う。|Mi padre hace muchos juegos de palabras.
現れ|{涙|なみだ}は {喜|よろこ}びの {現|あらわ}れだ。|Las lágrimas son una muestra de alegría.
申し訳|{申|もう}し{訳|わけ}の ない ことを した。|He hecho algo que no tiene excusa.
組み合わせ|{色|いろ}の {組|く}み{合|あ}わせが いい。|La combinación de colores es buena.
覚え|この {道|みち}には {覚|おぼ}えが ある。|Este camino me suena.
試み|それは {初|はじ}めての {試|こころ}みだ。|Es el primer intento.
認め|{書類|しょるい}に {認|みと}めの {印|いん}を {押|お}す。|Pongo mi sello en el documento.
賭け|{大|おお}きな {賭|か}けに {出|で}る。|Hago una gran apuesta.
飽き|この {味|あじ}は {飽|あ}きが {来|こ}ない。|Este sabor nunca cansa.
縮む|{洗濯|せんたく}で セーターが {縮|ちぢ}んだ。|El jersey encogió al lavarlo.
次ぐ|{大阪|おおさか}は {東京|とうきょう}に {次|つ}ぐ {大都市|だいとし}だ。|Osaka es la gran ciudad que sigue a Tokio.
恵む|{貧|まず}しい {人|ひと}に {食|た}べ{物|もの}を {恵|めぐ}む。|Doy comida a los pobres.
刺さる|{指|ゆび}に とげが {刺|さ}さる。|Se me clava una espina en el dedo.
整う|{出発|しゅっぱつ}の {準備|じゅんび}が {整|ととの}う。|Los preparativos de la salida están listos.
惜しい|もう {少|すこ}しで {勝|か}てたのに、{惜|お}しい。|¡Qué lástima, por poco gano!
欠く|{彼|かれ}は {冷静|れいせい}さを {欠|か}く。|Le falta serenidad.
添う|{皆|みな}の {期待|きたい}に {添|そ}う。|Cumplo las expectativas de todos.
溶く|{粉|こな}を {水|みず}で {溶|と}く。|Disuelvo la harina en agua.
退く|{社長|しゃちょう}の {座|ざ}を {退|しりぞ}く。|Deja el puesto de presidente.
煩う|{将来|しょうらい}の ことを {思|おも}い{煩|わずら}う。|Me angustio por el futuro.
構う|{私|わたし}に {構|かま}うな。|Déjame en paz.
潤い|{生活|せいかつ}に {潤|うるお}いを {与|あた}える。|Da un poco de alegría a la vida.
揺る|{風|かぜ}が {木|き}の {枝|えだ}を {揺|ゆ}る。|El viento sacude las ramas del árbol.
見舞う|{入院|にゅういん}した {友|とも}を {見舞|みま}う。|Visito a un amigo ingresado.
持ち|この {電池|でんち}は {持|も}ちが いい。|Esta pila dura mucho.
引き出す|{銀行|ぎんこう}で お{金|かね}を {引|ひ}き{出|だ}す。|Saco dinero del banco.
呪い|{魔女|まじょ}が {王子|おうじ}に {呪|のろ}いを かける。|La bruja lanza una maldición al príncipe.
ブル|{隣|となり}の {家|いえ}では ブルを {飼|か}っている。|Los vecinos tienen un bulldog.
日光|{日光|にっこう}を {浴|あ}びて {歩|ある}く。|Camino tomando el sol.
上げる|{手|て}を {上|あ}げて ください。|Levante la mano, por favor.
凧|{正月|しょうがつ}に {凧|たこ}を {揚|あ}げる。|En Año Nuevo volamos cometas.
嫌う|{猫|ねこ}は {水|みず}を {嫌|きら}う。|Los gatos odian el agua.
野性|{犬|いぬ}にも {野性|やせい}が {残|のこ}っている。|En los perros también queda instinto salvaje.
自身|{自分|じぶん}{自身|じしん}で {考|かんが}えて {行動|こうどう}する。|Pienso por mí mismo y actúo.
最終|{最終|さいしゅう}の {電車|でんしゃ}に {間|ま}に{合|あ}った。|Llegué a tiempo al último tren.
不良|{不良|ふりょう}の {部品|ぶひん}を {取|と}り{替|か}える。|Cambio la pieza defectuosa.
眺める|{窓|まど}から {海|うみ}を {眺|なが}める。|Contemplo el mar desde la ventana.
燃える|{紙|かみ}は よく {燃|も}える。|El papel arde bien.
破れる|{古|ふる}い ズボンが {破|やぶ}れた。|Se me rompieron los pantalones viejos.
満たす|{条件|じょうけん}を すべて {満|み}たす。|Cumple todas las condiciones.
深める|{歴史|れきし}の {理解|りかい}を {深|ふか}める。|Profundizo en la comprensión de la historia.
見つめる|{相手|あいて}の {目|め}を じっと {見|み}つめる。|Miro fijamente a los ojos del otro.
残り|{夏休|なつやす}みの {残|のこ}りは {三日|みっか}だ。|Quedan tres días de vacaciones de verano.
高める|{練習|れんしゅう}して {能力|のうりょく}を {高|たか}める。|Practico para elevar mi capacidad.
重んじる|{礼儀|れいぎ}を {重|おも}んじる {家|いえ}に {育|そだ}つ。|Me crie en una casa que valora los modales.
生ける|{床|とこ}の{間|ま}に {花|はな}を {生|い}ける。|Arreglo flores en el tokonoma.
草むら|{草|くさ}むらで {虫|むし}が {鳴|な}く。|Los insectos cantan entre la hierba.
痛める|{重|おも}い {荷物|にもつ}で {腰|こし}を {痛|いた}めた。|Me lesioné la espalda con una carga pesada.
終わる|{仕事|しごと}が {終|お}わりました。|He terminado el trabajo.
宝|{海賊|かいぞく}が {宝|たから}を {隠|かく}す。|El pirata esconde el tesoro.
嘘|{嘘|うそ}を つく {人|ひと}を {軽蔑|けいべつ}する。|Despreciar a quien miente.
`.trim();
