'use strict';
// ============================================================
//  ESCUCHA REAL: escenas de la calle, a velocidad natural y con ruido, y cómo se acorta el japonés al hablar
//  @nivel · #lugar // título // situación (lo que ya sabes antes de escuchar)
//  Quién: japonés // español // corto＝completo; corto＝completo
//  ?pregunta // correcta // mala // mala // mala // explicación
//  Añadir siempre al final de cada nivel: el orden da el identificador que guarda la partida.
// ============================================================
const OIDO_TEXT = `
@1
#konbini // En la caja del konbini // Una clienta paga un bento y un té en una tienda de 24 horas.
Cajero: いらっしゃいませ。お{弁当|べんとう}、{温|あたた}めますか？ // Bienvenido. ¿Le caliento la comida?
Clienta: あ、いえ、{大丈夫|だいじょうぶ}です。 // Ah, no, así está bien. // {大丈夫|だいじょうぶ}です＝いいえ、いりません
Cajero: {袋|ふくろ}は いりますか？ // ¿Quiere bolsa? // {袋|ふくろ}は いりますか＝{袋|ふくろ}が ほしいですか
Clienta: はい、お{願|ねが}いします。 // Sí, por favor.
Cajero: {全部|ぜんぶ}で {六百二十円|ろっぴゃくにじゅうえん}です。 // Son 620 yenes en total.
?¿Qué responde la clienta cuando le ofrecen calentar la comida? // Que no hace falta // Que sí, por favor // Que solo un poco // Que no ha entendido // 大丈夫です, dicho con «いえ», es una forma amable de decir «no, gracias».
?¿Cuánto paga? // 620 yenes // 260 yenes // 602 yenes // 720 yenes // 六百二十円 (ろっぴゃくにじゅうえん) = 620.
#anden // Llega el tren // Estás en el andén. Suena la megafonía.
Megafonía: まもなく、{二番線|にばんせん}に、{上野|うえの}{行|ゆ}きが まいります。 // En breves momentos llegará a la vía 2 el tren con destino a Ueno. // まいります＝{来|き}ます
Megafonía: {危|あぶ}ないですから、{黄色|きいろ}い {線|せん}の {内側|うちがわ}まで お{下|さ}がりください。 // Por su seguridad, retrocedan hasta detrás de la línea amarilla. // お{下|さ}がりください＝{下|さ}がって ください
?¿Por qué vía llega el tren? // Por la 2 // Por la 1 // Por la 3 // Por la 8 // 二番線 (にばんせん) es la vía 2.
?¿Qué tienes que hacer? // Apartarte de la línea amarilla // Subir deprisa // Cambiar de andén // Esperar al tren siguiente // 黄色い線の内側まで = hasta el lado interior de la línea amarilla.
#cafe // Pedir un café // En la barra de una cafetería llena.
Camarera: お{次|つぎ}の {方|かた}、どうぞ。{店内|てんない}で お{召|め}し{上|あ}がりですか？ // El siguiente, por favor. ¿Es para tomar aquí? // {店内|てんない}で お{召|め}し{上|あ}がりですか＝ここで {食|た}べますか
Cliente: いや、{持|も}ち{帰|かえ}りで。 // No, para llevar. // {持|も}ち{帰|かえ}りで＝{持|も}って {帰|かえ}ります
Camarera: サイズは どう しますか？ // ¿Qué tamaño quiere?
Cliente: えっと、{一番|いちばん} {小|ちい}さいの、{二|ふた}つ。 // Eh… dos de los más pequeños. // {小|ちい}さいの＝{小|ちい}さい コーヒー
?¿Dónde va a tomar el café? // Fuera: se lo lleva // En la barra // En una mesa // En casa de un amigo // 持ち帰りで = para llevar.
?¿Qué pide? // Dos cafés pequeños // Un café pequeño // Dos cafés grandes // Un café grande // 一番小さいの、二つ: «dos de los más pequeños».
#calle // ¿Dónde está la estación? // Alguien pregunta el camino en una calle con tráfico.
Estudiante: すみません、{駅|えき}って どっちですか？ // Perdone, ¿hacia dónde está la estación? // {駅|えき}って＝{駅|えき}は; どっち＝どちら
Vecina: {駅|えき}？ あそこに {銀行|ぎんこう}が あるでしょ。あれを {右|みぎ}ね。 // ¿La estación? ¿Ve el banco de allí? Pues ahí a la derecha. // あるでしょ＝あるでしょう
Vecina: まっすぐ {行|い}くと、すぐだから。 // Siga recto y llega enseguida.
Estudiante: ありがとうございます！ // ¡Muchas gracias!
?¿Qué hay que hacer al llegar al banco? // Girar a la derecha // Girar a la izquierda // Cruzar la calle // Dar la vuelta // «あれを右ね»: ahí, a la derecha.
?¿Está lejos? // No, está muy cerca // Sí, a media hora // Sí, hay que ir en autobús // La vecina no lo sabe // すぐだから = porque está ahí mismo.
#telefono // Un mensaje de Mai // Tienes un mensaje en el contestador.
Mai: もしもし、マイです。{今|いま} {電車|でんしゃ}の {中|なか}。ごめん、ちょっと {遅|おく}れるね。 // Hola, soy Mai. Estoy en el tren. Perdona, voy a llegar un poco tarde.
Mai: {三時|さんじ}{半|はん}には {着|つ}くから、{先|さき}に {入|はい}ってて。じゃあね！ // Llegaré a las tres y media; ve entrando tú. ¡Hasta ahora! // {入|はい}ってて＝{入|はい}って いて
?¿Qué le pasa a Mai? // Llega tarde // Está enferma // Se ha perdido // No puede venir // ちょっと遅れるね: «voy a llegar un poco tarde».
?¿Qué te pide que hagas? // Entrar antes que ella // Esperarla fuera // Llamarla a las tres // Ir a buscarla al tren // 先に入ってて = 先に入っていて, «entra tú antes y espérame dentro».
#izakaya // En el puesto de ramen // Un local pequeño, con mucha gente.
Cocinero: へい、いらっしゃい！ {何名|なんめい}？ // ¡Hola, adelante! ¿Cuántos son? // {何名|なんめい}＝{何人|なんにん}ですか
Cliente: {二人|ふたり}です。 // Dos.
Cocinero: カウンターで いい？ // ¿Os va bien la barra? // いい？＝いいですか
Cliente: はい。ラーメン {二|ふた}つ、{一|ひと}つは {卵|たまご} なしで。 // Sí. Dos ramen, uno sin huevo. // なしで＝{入|い}れないで ください
?¿Dónde se sientan? // En la barra // En una mesa // Fuera // No hay sitio // カウンター es la barra.
?¿Qué quiere el cliente en uno de los ramen? // Que no lleve huevo // Que lleve dos huevos // Que no pique // Que sea pequeño // 卵なしで = sin huevo.
#casa // Antes de salir // Una madre y su hija, por la mañana, con la tele puesta.
Madre: もう {八時|はちじ}よ。{起|お}きてる？ // Ya son las ocho. ¿Estás despierta? // {起|お}きてる＝{起|お}きて いる
Hija: {起|お}きてるよ。ねえ、{私|わたし}の かばん、{知|し}らない？ // Sí, estoy despierta. Oye, ¿has visto mi bolso? // {知|し}らない？＝{知|し}りませんか
Madre: {机|つくえ}の {下|した}に あったよ。 // Estaba debajo de la mesa.
Hija: あ、あった！ {行|い}ってきます！ // ¡Ah, aquí está! ¡Me voy!
?¿Qué busca la hija? // Su bolso // Su paraguas // Su móvil // Su abrigo // 私のかばん、知らない？
?¿Dónde estaba? // Debajo de la mesa // Encima de la mesa // Debajo de la silla // En la puerta // 机の下にあったよ.
#calle // En el taxi // Subes a un taxi delante de la estación.
Taxista: どちらまで？ // ¿Adónde vamos? // どちらまで？＝どこまで {行|い}きますか
Clienta: この ホテルまで お{願|ねが}いします。 // A este hotel, por favor.
Taxista: ああ、ここね。{道|みち}が {混|こ}んでるから、{二十分|にじゅっぷん}ぐらい かかるよ。 // Ah, este. Hay atasco, así que tardaremos unos veinte minutos. // {混|こ}んでる＝{混|こ}んで いる
Clienta: {大丈夫|だいじょうぶ}です。 // No pasa nada.
?¿Por qué van a tardar? // Porque hay mucho tráfico // Porque está muy lejos // Porque llueve // Porque el taxista no sabe el camino // 道が混んでる = 道が混んでいる, «hay atasco».
?¿Cuánto tardarán? // Unos 20 minutos // Unos 10 minutos // Unos 12 minutos // Una hora // 二十分ぐらい = unos veinte minutos.
#parque // ¿Vienes mañana? // Dos amigos hablan en el parque.
Ken: ねえ、{明日|あした} {何|なに}してる？ // Oye, ¿qué haces mañana? // {何|なに}してる＝{何|なに}を して いますか
Yumi: {明日|あした}？ {別|べつ}に {何|なに}も ないけど。 // ¿Mañana? Nada en especial. // ないけど＝ありませんが
Ken: じゃあ、{映画|えいが}、{行|い}かない？ // Entonces, ¿vamos al cine? // {映画|えいが}、{行|い}かない？＝{映画|えいが}に {行|い}きませんか
Yumi: いいね。{何時|なんじ}に する？ // Qué bien. ¿A qué hora?
?¿Qué planes tenía Yumi para mañana? // Ninguno // Trabajar // Estudiar // Ir al parque // 別に何もないけど = no tengo nada en especial.
?¿Acepta ir al cine? // Sí // No // Tal vez otro día // Prefiere ir a comer // いいね: le parece bien, y ya pregunta la hora.
#lluvia // Empieza a llover // Dos compañeros salen del trabajo.
Compañero: うわ、{雨|あめ}だ。{傘|かさ}、{持|も}ってる？ // Uf, llueve. ¿Tienes paraguas? // {傘|かさ}、{持|も}ってる＝{傘|かさ}を {持|も}って いますか
Compañera: ううん、{今日|きょう}は {持|も}ってない。 // No, hoy no llevo. // {持|も}ってない＝{持|も}って いません
Compañero: じゃ、あの {店|みせ}で {買|か}おう。 // Pues compremos uno en esa tienda. // じゃ＝では
Compañera: うん、そうしよう。 // Sí, venga.
?¿Quién lleva paraguas? // Ninguno de los dos // Los dos // Solo él // Solo ella // Él pregunta y ella dice 持ってない. Por eso van a comprar uno.
?¿Qué van a hacer? // Comprar un paraguas // Esperar en la tienda // Volver al trabajo // Coger un taxi // あの店で買おう.
@2
#tren // Aviso en el tren // Vas de pie en un tren lleno.
Megafonía: {次|つぎ}は、{新宿|しんじゅく}、{新宿|しんじゅく}。お{出口|でぐち}は {左側|ひだりがわ}です。 // Próxima parada, Shinjuku. Salida por el lado izquierdo.
Megafonía: {地下鉄|ちかてつ}は お{乗|の}り{換|か}えです。お{忘|わす}れ{物|もの}の ないよう ご{注意|ちゅうい}ください。 // Correspondencia con el metro. No olviden sus objetos personales. // お{乗|の}り{換|か}えです＝{乗|の}り{換|か}えて ください; ご{注意|ちゅうい}ください＝{気|き}を つけて ください
?¿Por qué lado se sale? // Por la izquierda // Por la derecha // Por los dos lados // Por delante // お出口は左側です.
?¿De qué avisa al final? // De no olvidar nada // De que el tren va con retraso // De que hay que cambiar de andén // De que no se puede hablar por teléfono // お忘れ物のないようご注意ください.
#izakaya // La primera ronda // Tres amigos acaban de sentarse en una taberna ruidosa.
Camarera: お{飲|の}み{物|もの}、{先|さき}に お{伺|うかが}いします。 // Les tomo nota primero de las bebidas. // お{伺|うかが}いします＝{聞|き}きます
Ken: とりあえず {生|なま} {二|ふた}つ。ユミは？ // De momento, dos cañas. ¿Y tú, Yumi? // {生|なま}＝{生|なま}ビール
Yumi: {私|わたし}、{今日|きょう} {車|くるま}だから、お{茶|ちゃ}に しとく。 // Yo hoy he venido en coche, así que tomaré té. // しとく＝して おく
Camarera: かしこまりました。 // Muy bien. // かしこまりました＝わかりました
?¿Por qué no bebe alcohol Yumi? // Porque tiene que conducir // Porque está enferma // Porque no le gusta // Porque es muy joven // 今日車だから: ha venido en coche.
?¿Cuántas cervezas piden? // Dos // Una // Tres // Ninguna // 生二つ. 生 (なま) es cerveza de barril.
#telefono // Llaman de la clínica // Una llamada por la mañana.
Recepcionista: もしもし、{田中|たなか}クリニックですが、{明日|あした}の ご{予約|よやく}の {件|けん}で お{電話|でんわ}しました。 // Hola, llamo de la clínica Tanaka por su cita de mañana. // {件|けん}で＝ことで
Recepcionista: {先生|せんせい}の {都合|つごう}で、{十時|じゅうじ}を {十一時|じゅういちじ}に {変|か}えて いただきたいんですが。 // Por un asunto del doctor, querríamos cambiarle la hora de las diez a las once. // いただきたいんですが＝もらいたいのですが
Paciente: {十一時|じゅういちじ}ですね。はい、{大丈夫|だいじょうぶ}です。 // A las once. Sí, me va bien.
?¿Para qué llaman? // Para cambiar la hora de la cita // Para anular la cita // Para dar un resultado // Para preguntar la dirección // 十時を十一時に変えていただきたいんですが.
?¿Qué responde la paciente? // Que le va bien // Que no puede // Que llamará luego // Que prefiere otro día // Aquí 大丈夫です es un «sí, me va bien». El «はい» de delante lo deja claro.
#oficina // Antes de la reunión // En la oficina, con prisas.
Jefe: {会議|かいぎ}の {資料|しりょう}、もう コピーしといて くれた？ // ¿Ya has dejado hechas las copias para la reunión? // コピーしといて くれた＝コピーして おいて くれましたか
Compañera: すみません、まだなんです。{機械|きかい}が {壊|こわ}れちゃって。 // Perdone, aún no. Es que se ha roto la máquina. // {壊|こわ}れちゃって＝{壊|こわ}れて しまって; まだなんです＝まだなのです
Jefe: じゃ、{二階|にかい}の {使|つか}って。{十分|じゅっぷん}で {始|はじ}まるから。 // Pues usa la del segundo piso. Empezamos en diez minutos. // {二階|にかい}の＝{二階|にかい}の {機械|きかい}を
?¿Por qué no están hechas las copias? // Porque se ha estropeado la fotocopiadora // Porque se le ha olvidado // Porque no hay papel // Porque se ha cancelado la reunión // 壊れちゃって = 壊れてしまって.
?¿Qué tiene que hacer ella? // Usar la fotocopiadora de otro piso // Llamar al técnico // Esperar diez minutos // Empezar la reunión // 二階の使って = 二階の機械を使ってください.
#casa // ¿Has cenado? // Llegas a casa. Alguien cocina.
Padre: おかえり。ご{飯|はん}、{食|た}べた？ // Hola, ¿has cenado?
Hija: ううん、まだ。お{腹|なか} すいちゃった。 // No, todavía no. Me muero de hambre. // すいちゃった＝すいて しまった
Padre: {今|いま} カレー {作|つく}ってるから、{手|て}、{洗|あら}っといで。 // Estoy haciendo curry; ve a lavarte las manos. // {作|つく}ってる＝{作|つく}って いる; {洗|あら}っといで＝{洗|あら}って おいで
Hija: やった！ // ¡Bien!
?¿Qué está haciendo el padre? // Cocinar // Lavar los platos // Cenar // Poner la mesa // 今カレー作ってるから = 作っているから.
?¿Qué le pide a su hija? // Que se lave las manos // Que haga curry // Que compre arroz // Que ponga la mesa // 洗っといで = 洗っておいで, «ve a lavártelas y vuelve».
#mercado // En el mercado // Un puesto de pescado, a mediodía.
Vendedor: はい、{安|やす}いよ、{安|やす}いよ！ {三|みっ}つで {千円|せんえん}！ // ¡Barato, barato! ¡Tres por mil yenes!
Vecina: ちょっと まけてよ。 // Hazme una rebajita. // まけてよ＝{安|やす}く して ください
Vendedor: しょうがないなあ。じゃあ、もう {一|ひと}つ つけちゃう！ // Qué se le va a hacer. ¡Pues le pongo uno más! // しょうがない＝しかたが ない; つけちゃう＝つけて しまう
Vecina: ありがと。また {来|く}るわね。 // Gracias. Ya volveré. // ありがと＝ありがとう
?¿Qué consigue la clienta? // Uno más por el mismo precio // Pagar la mitad // Un pescado más grande // Nada // もう一つつけちゃう: le añade uno. Se lleva cuatro por mil yenes.
?¿Qué ha pedido ella? // Una rebaja // Una bolsa // Un recibo // Otro pescado distinto // まけて aquí es «rebájame el precio».
#anden // El tren no llega // La gente mira el reloj.
Megafonía: お{客様|きゃくさま}に お{知|し}らせします。{強|つよ}い {風|かぜ}の ため、{電車|でんしゃ}が {十五分|じゅうごふん}ほど {遅|おく}れて おります。 // Atención, señores viajeros: debido al fuerte viento, los trenes circulan con unos quince minutos de retraso. // {遅|おく}れて おります＝{遅|おく}れて います
Ken: うわ、{間|ま}に {合|あ}わないかも。 // Uf, igual no llego. // {間|ま}に {合|あ}わないかも＝{間|ま}に {合|あ}わないかもしれない
Yumi: バスで {行|い}こっか。 // ¿Vamos en autobús? // {行|い}こっか＝{行|い}こうか
?¿Por qué hay retraso? // Por el viento // Por la nieve // Por un accidente // Por la lluvia // 強い風のため = debido al fuerte viento.
?¿Qué propone Yumi? // Ir en autobús // Esperar // Ir andando // Llamar por teléfono // バスで行こっか = バスで行こうか.
#cafe // ¿Este sitio está libre? // Una cafetería llena de estudiantes.
Estudiante: すいません、ここ、{空|あ}いてますか？ // Perdona, ¿está libre? // すいません＝すみません; {空|あ}いてますか＝{空|あ}いて いますか
Mai: あ、{友|とも}だちが {来|く}るんです。ごめんなさい。 // Ay, es que viene una amiga. Lo siento. // {来|く}るんです＝{来|く}るのです
Estudiante: あ、そうなんですね。じゃあ、あっち {探|さが}してみます。 // Ah, vale. Entonces buscaré por allí. // そうなんですね＝そうなのですね; あっち＝あちらを
?¿Se puede sentar ahí? // No, está ocupado // Sí // Sí, pero solo un rato // Solo si pide algo // «友だちが来るんです»: no dice «no», da el motivo. En japonés basta.
?¿Qué va a hacer? // Buscar otro sitio // Irse a casa // Esperar de pie // Pedir un café // あっち探してみます.
#konbini // Recoger un paquete // En la tienda, de noche.
Cliente: {荷物|にもつ}、{受|う}け{取|と}りたいんですけど。 // Quería recoger un paquete. // {受|う}け{取|と}りたいんですけど＝{受|う}け{取|と}りたいのですが
Cajera: はい、{番号|ばんごう}、{見|み}せて もらって いいですか？ // Sí, ¿me enseña el número? // {見|み}せて もらって いいですか＝{見|み}せて ください
Cliente: あれ、{携帯|けいたい}、{家|いえ}に {忘|わす}れてきちゃった。 // Anda, me he dejado el móvil en casa. // {忘|わす}れてきちゃった＝{忘|わす}れて きて しまった
Cajera: {番号|ばんごう}が ないと、お{渡|わた}しできないんですよ。 // Sin el número no se lo podemos entregar. // お{渡|わた}しできない＝{渡|わた}す ことが できない
?¿Qué problema tiene el cliente? // Se ha dejado el móvil en casa // No lleva dinero // El paquete no ha llegado // La tienda va a cerrar // 忘れてきちゃった = 忘れてきてしまった.
?¿Se lleva el paquete? // No, le falta el número // Sí // Sí, pero tiene que pagar // Sí, enseñando el pasaporte // 番号がないと、お渡しできない: sin número, no.
#festival // En el festival // Mucha gente, tambores y puestos de comida.
Niño: ねえ、あれ {食|た}べたい！ // ¡Oye, quiero comer eso!
Madre: さっき {食|た}べたばっかりじゃない。 // ¡Pero si acabas de comer! // ばっかり＝ばかり; じゃない＝では ありませんか
Niño: だって、いい におい するんだもん。 // Es que huele muy bien. // するんだもん＝するのですから
Madre: しょうがないわね。{一|ひと}つだけよ。 // En fin… Solo uno. // しょうがない＝しかたが ない
?¿Qué decide la madre? // Le deja comer uno // No le compra nada // Se van a casa // Le compra dos // しょうがないわね。一つだけよ: cede, pero solo uno.
?¿Por qué se resistía? // Porque el niño acababa de comer // Porque era caro // Porque había mucha cola // Porque no olía bien // さっき食べたばっかり = acabas de comer.
@3
#oficina // Un cambio de planes // Dos compañeros hablan bajito en la oficina.
Compañero: {来週|らいしゅう}の{出張|しゅっちょう}、{俺|おれ}が{行|い}くことになっちゃったよ。 // Al final me toca a mí ir al viaje de trabajo de la semana que viene. // なっちゃった＝なってしまった
Compañera: え、{鈴木|すずき}さんが{行|い}くんじゃなかったの？ // ¿Eh? ¿No iba Suzuki? // {行|い}くんじゃなかったの＝{行|い}くのではなかったのですか
Compañero: それがさ、{足|あし}、{骨折|こっせつ}したんだって。 // Es que dicen que se ha roto una pierna. // んだって＝のだそうだ
Compañera: うわ、{大変|たいへん}。じゃあ{準備|じゅんび}、{手伝|てつだ}おっか？ // Uf, qué faena. ¿Te ayudo a prepararlo, entonces? // {手伝|てつだ}おっか＝{手伝|てつだ}おうか
?¿Por qué no va Suzuki? // Porque se ha roto una pierna // Porque ha dejado la empresa // Porque está de vacaciones // Porque no quiere // 骨折したんだって: んだって indica que lo ha oído decir.
?¿Qué ofrece ella? // Ayudarle con los preparativos // Ir en su lugar // Visitar a Suzuki // Hablar con el jefe // 準備、手伝おっか = 手伝おうか.
#aeropuerto // Cambio de puerta // En la sala de embarque.
Megafonía: {札幌|さっぽろ}{行|ゆ}き{五十二便|ごじゅうにびん}をご{利用|りよう}のお{客様|きゃくさま}にご{案内|あんない}いたします。 // Aviso para los pasajeros del vuelo 52 con destino a Sapporo. // ご{案内|あんない}いたします＝お{知|し}らせします
Megafonía: {搭乗口|とうじょうぐち}が{八番|はちばん}から{十四番|じゅうよんばん}に{変更|へんこう}になりました。なお、{出発|しゅっぱつ}の{時刻|じこく}に{変更|へんこう}はございません。 // La puerta de embarque cambia de la 8 a la 14. La hora de salida se mantiene. // ございません＝ありません
?¿A qué puerta tienes que ir? // A la 14 // A la 8 // A la 52 // A la 4 // 八番から十四番に変更: de la 8 a la 14.
?¿Sale más tarde el vuelo? // No, sale a su hora // Sí, media hora después // Sí, una hora después // Está cancelado // 出発の時刻に変更はございません.
#izakaya // Quejas del trabajo // Dos amigos en una taberna, ya avanzada la noche.
Takumi: {最近|さいきん}さ、{残業|ざんぎょう}ばっかで、{全然|ぜんぜん}{寝|ね}てないんだよね。 // Últimamente no hago más que horas extra y casi no duermo. // ばっかで＝ばかりで; {寝|ね}てない＝{寝|ね}ていない
Yumi: それ、やばくない？ {上|うえ}の{人|ひと}に{言|い}った{方|ほう}がいいって。 // Eso es grave, ¿no? Tendrías que decírselo a tu jefe. // やばくない？＝{大変|たいへん}ではないか; いいって＝いいと{思|おも}うよ
Takumi: {言|い}ったって、どうせ{変|か}わんないよ。 // Aunque lo diga, no va a cambiar nada. // {言|い}ったって＝{言|い}っても; {変|か}わんない＝{変|か}わらない
Yumi: {言|い}わなきゃ、もっと{変|か}わんないじゃん。 // Pues si no lo dices, menos todavía. // {言|い}わなきゃ＝{言|い}わなければ; じゃん＝ではないか
?¿Qué piensa Takumi de hablar con su jefe? // Que no servirá de nada // Que lo hará mañana // Que ya ha funcionado // Que es peligroso // 言ったって、どうせ変わんない = 言っても、どうせ変わらない.
?¿Qué opina Yumi? // Que si no lo dice, seguro que no cambia // Que debe dejar el trabajo // Que exagera // Que tiene que dormir más y ya está // 言わなきゃ、もっと変わんないじゃん.
#telefono // Mensaje del casero // Escuchas el contestador al llegar a casa.
Vecina: もしもし、{大家|おおや}ですけど。{明日|あした}の{午前中|ごぜんちゅう}、{水道|すいどう}の{工事|こうじ}があるんで、{十時|じゅうじ}から{十二時|じゅうにじ}まで{水|みず}が{出|で}ません。 // Hola, soy la casera. Mañana por la mañana hay obras en las tuberías y no habrá agua de diez a doce. // あるんで＝あるので
Vecina: {先|さき}にお{水|みず}、ためといてくださいね。それと、ごみは{明後日|あさって}に{出|だ}してもらえます？ // Así que guarde agua antes. Y la basura, ¿puede sacarla pasado mañana? // ためといて＝ためておいて; もらえます？＝もらえますか
?¿Qué pasará mañana? // Que no habrá agua dos horas // Que no habrá luz // Que vendrá la casera // Que recogerán la basura // 十時から十二時まで水が出ません.
?¿Qué conviene hacer antes? // Guardar agua // Limpiar la casa // Llamar a la casera // Cerrar las ventanas // ためといて = ためておいて, «déjela guardada».
#calle // Una entrevista en la calle // Una reportera para a un joven en un cruce.
Reportera: すみません、テレビの{者|もの}ですが、{普段|ふだん}、{自炊|じすい}されてますか？ // Perdona, somos de la televisión. ¿Sueles cocinar en casa? // されてますか＝していらっしゃいますか
Colega: いやあ、{正直|しょうじき}、{買|か}っちゃうことの{方|ほう}が{多|おお}いっすね。 // Pues, la verdad, compro hecho más a menudo. // {買|か}っちゃう＝{買|か}ってしまう; {多|おお}いっすね＝{多|おお}いですね
Reportera: やっぱり、{忙|いそが}しいからですか？ // ¿Porque no tienes tiempo?
Colega: ていうか、{一人分|ひとりぶん}{作|つく}ると、かえって{高|たか}くつくんですよ。 // Más bien porque cocinar para uno sale incluso más caro. // ていうか＝というより
?¿Qué hace normalmente el joven? // Comprar comida hecha // Cocinar todos los días // Comer en casa de sus padres // Comer en restaurantes caros // 買っちゃうことの方が多い.
?¿Cuál es el motivo principal? // Que cocinar para uno sale caro // Que no tiene tiempo // Que no sabe cocinar // Que no tiene cocina // ていうか corrige lo anterior: no es por tiempo, sino porque 高くつく.
#tren // Parados entre dos estaciones // El tren se ha detenido.
Megafonía: お{急|いそ}ぎのところ、{大変|たいへん}{申|もう}し{訳|わけ}ございません。{前|まえ}の{電車|でんしゃ}で{急病人|きゅうびょうにん}が{出|で}たため、{停車|ていしゃ}しております。 // Lamentamos las molestias. Estamos detenidos porque en el tren anterior hay un pasajero que se ha puesto enfermo. // {停車|ていしゃ}しております＝{止|と}まっています
Megafonía: {運転|うんてん}{再開|さいかい}まで、{今|いま}しばらくお{待|ま}ちください。 // Esperen un momento, por favor, hasta que se reanude la marcha. // {今|いま}しばらく＝もう{少|すこ}し
?¿Por qué está parado el tren? // Por un enfermo en el tren de delante // Por una avería // Por un terremoto // Por un enfermo en este tren // 前の電車で急病人が出たため.
?¿Qué te piden? // Que esperes // Que bajes // Que cambies de línea // Que avises a tu familia // 今しばらくお待ちください.
#konbini // El primer día de trabajo // Un encargado explica la tarea a una chica nueva.
Dependiente: {賞味期限|しょうみきげん}が{近|ちか}いやつは、{手前|てまえ}に{出|だ}しとくんだ。 // Los que caducan pronto se dejan puestos delante. // やつ＝もの; {出|だ}しとくんだ＝{出|だ}しておくのだ
Cajera: あ、{奥|おく}じゃなくて{手前|てまえ}ですね。 // Ah, delante, no al fondo. // じゃなくて＝ではなくて
Dependiente: そうそう。で、{過|す}ぎてんのがあったら、{捨|す}てずに{裏|うら}に{持|も}ってきて。 // Eso es. Y si hay alguno caducado, no lo tires: tráelo a la trastienda. // {過|す}ぎてんの＝{過|す}ぎているもの; で＝それで
Cajera: わかりました。メモしときます。 // Entendido, me lo apunto. // メモしときます＝メモしておきます
?¿Dónde se ponen los productos que caducan pronto? // Delante // Al fondo // En la trastienda // En la caja // 手前に出しとく = 手前に出しておく.
?¿Qué se hace con los caducados? // Llevarlos a la trastienda // Tirarlos // Dejarlos delante // Venderlos más baratos // 捨てずに裏に持ってきて.
#cafe // Una buena noticia // Dos amigas se ven después de mucho tiempo.
Amiga: ねえ{聞|き}いて。この{間|あいだ}{受|う}けたとこ、{受|う}かったの！ // ¡Escucha! ¡Me han cogido en el sitio al que me presenté el otro día! // とこ＝ところ
Mai: え、うそ！ あの{出版社|しゅっぱんしゃ}？ すごいじゃん！ // ¿De verdad? ¿En aquella editorial? ¡Qué pasada! // すごいじゃん＝すごいではないか
Amiga: でもね、{大阪|おおさか}なんだよね。{引|ひ}っ{越|こ}さなきゃなんなくて。 // Pero es en Osaka. Voy a tener que mudarme. // {引|ひ}っ{越|こ}さなきゃなんなくて＝{引|ひ}っ{越|こ}さなければならなくて
Mai: そっか。{寂|さび}しくなるけど、{応援|おうえん}してる。 // Ya. Te echaré de menos, pero cuenta conmigo. // そっか＝そうか; {応援|おうえん}してる＝{応援|おうえん}している
?¿Qué ha conseguido? // Un trabajo en una editorial // Una beca // Un piso en Osaka // Publicar un libro // 受かった = la han aceptado; あの出版社 = aquella editorial.
?¿Cuál es la pega? // Que tiene que mudarse // Que el sueldo es bajo // Que empieza tarde // Que no conoce a nadie en la empresa // 引っ越さなきゃなんなくて = 引っ越さなければならなくて.
#lluvia // Alerta por tifón // La radio, con la lluvia de fondo.
Locutora: {大型|おおがた}の{台風|たいふう}{十号|じゅうごう}は、{今夜|こんや}{遅|おそ}く、{九州|きゅうしゅう}に{上陸|じょうりく}する{見込|みこ}みです。 // Se prevé que el gran tifón número 10 toque tierra en Kyushu a última hora de esta noche. // {見込|みこ}みです＝と{予想|よそう}されています
Locutora: {川|かわ}や{海|うみ}には{近|ちか}づかず、{早|はや}めに{避難|ひなん}の{準備|じゅんび}をしてください。{新幹線|しんかんせん}は{明日|あした}、{始発|しはつ}から{運転|うんてん}を{見合|みあ}わせます。 // No se acerquen a ríos ni al mar y preparen con tiempo la evacuación. Mañana el Shinkansen no circulará desde el primer tren. // {近|ちか}づかず＝{近|ちか}づかないで; {見合|みあ}わせます＝{止|と}めます
?¿Cuándo llega el tifón? // Esta noche, tarde // Mañana por la tarde // Pasado mañana // Ya ha pasado // 今夜遅く、九州に上陸する見込み.
?¿Qué pasará mañana con el Shinkansen? // No circulará // Irá con retraso // Saldrá antes // Funcionará con normalidad // 運転を見合わせる es «suspender el servicio».
#casa // ¿Quién se ha comido el flan? // Dos hermanos delante de la nevera.
Hija: ちょっと、{冷蔵庫|れいぞうこ}のプリン、{食|た}べちゃったでしょ！ // ¡Oye! Te has comido el flan de la nevera, ¿a que sí? // {食|た}べちゃったでしょ＝{食|た}べてしまったでしょう
Ken: え、{知|し}らないよ。{俺|おれ}、さっき{帰|かえ}ってきたとこだし。 // ¿Eh? Ni idea. Si acabo de llegar. // {帰|かえ}ってきたとこ＝{帰|かえ}ってきたところ
Hija: じゃ、{口|くち}の{横|よこ}についてんの、{何|なに}？ // Entonces, ¿qué es eso que tienes junto a la boca? // ついてんの＝ついているの
Ken: …ごめん。{明日|あした}{買|か}ってくるから。 // …Perdón. Mañana te compro otro.
?¿Cómo descubre que ha sido él? // Porque tiene restos en la cara // Porque su padre se lo dice // Porque encuentra el envase // Porque él lo confiesa enseguida // 口の横についてんの = ついているの.
?¿Qué promete Ken? // Comprar otro mañana // No volver a mentir // Hacer un flan // Limpiar la nevera // 明日買ってくるから.
@4
#oficina // Una reunión que se alarga // Todos quieren irse a casa.
Jefe: {要|よう}するに、{予算|よさん}が{足|た}りないってことだろ？ // En resumidas cuentas, que no hay presupuesto, ¿no? // ってこと＝ということ; だろ＝だろう
Compañera: と{言|い}いますか、{配分|はいぶん}の{問題|もんだい}かと。{広告|こうこく}に{回|まわ}しすぎてるんですよ。 // Yo diría más bien que es un problema de reparto: destinamos demasiado a publicidad. // かと＝かと{思|おも}います; {回|まわ}しすぎてる＝{回|まわ}しすぎている
Jefe: なるほど。じゃあ、そこ{削|けず}れるとこ{削|けず}って、{金曜|きんよう}までに{出|だ}し{直|なお}してもらえる？ // Entiendo. Pues recorta por ahí donde se pueda y vuelve a presentármelo antes del viernes. // {削|けず}れるとこ＝{削|けず}れるところを; もらえる？＝もらえますか
Compañera: {承知|しょうち}しました。 // De acuerdo.
?Según ella, ¿cuál es el verdadero problema? // Cómo se reparte el dinero // Que falta dinero // Que faltan personas // Que la publicidad no funciona // と言いますか corrige con tacto al jefe: no es que falte, es la 配分.
?¿Qué tiene que hacer antes del viernes? // Presentar un presupuesto corregido // Buscar otra agencia // Preparar un anuncio // Convocar otra reunión // 出し直す = volver a presentar.
#telefono // Un pedido equivocado // Llamas a una tienda en línea.
Operadora: お{電話|でんわ}ありがとうございます。{本日|ほんじつ}はどのようなご{用件|ようけん}でしょうか。 // Gracias por llamar. ¿En qué puedo ayudarle? // ご{用件|ようけん}でしょうか＝{用事|ようじ}ですか
Cliente: {先日|せんじつ}{頼|たの}んだやつなんですけど、{色|いろ}が{違|ちが}うのが{届|とど}いちゃって。 // Es sobre lo que pedí el otro día: me ha llegado en otro color. // やつ＝もの; {届|とど}いちゃって＝{届|とど}いてしまって
Operadora: {誠|まこと}に{申|もう}し{訳|わけ}ございません。{交換|こうかん}とご{返金|へんきん}、どちらがよろしいでしょうか。 // Lo sentimos muchísimo. ¿Prefiere un cambio o el reembolso? // よろしいでしょうか＝いいですか
Cliente: {急|いそ}いでるんで、{返金|へんきん}でいいっす。{他|ほか}で{買|か}います。 // Tengo prisa, así que mejor el reembolso. Lo compraré en otro sitio. // {急|いそ}いでるんで＝{急|いそ}いでいるので; いいっす＝いいです
?¿Qué problema hay? // El color no es el que pidió // Ha llegado roto // No ha llegado // Le han cobrado de más // 色が違うのが届いちゃって.
?¿Qué elige el cliente? // Que le devuelvan el dinero // Que se lo cambien // Esperar al color correcto // Un descuento // 返金でいいっす: tiene prisa y lo comprará en otra parte.
#izakaya // ¿Vienes a la segunda? // La cena de empresa termina.
Compañero: {二次会|にじかい}、{行|い}くよね？ // Vienes a la segunda ronda, ¿no?
Colega: いやあ、{行|い}きたいのは{山々|やまやま}なんですけど、{明日|あした}{早|はや}くて。 // Ojalá pudiera, me encantaría, pero mañana madrugo. // なんですけど＝なのですが
Compañero: ノリ{悪|わる}いなあ。{一杯|いっぱい}だけ！ // ¡Qué soso! ¡Solo una copa! // ノリ{悪|わる}い＝ノリが{悪|わる}い
Colega: ほんと、{勘弁|かんべん}してくださいよ。また{今度|こんど}、{必|かなら}ず。 // De verdad, perdóneme esta. La próxima, sin falta. // ほんと＝{本当|ほんとう}に
?¿Va a ir? // No // Sí, a una copa // Sí, pero más tarde // Aún no lo sabe // 行きたいのは山々なんですけど es un «no» educado, y 勘弁してください lo remata.
?¿Qué excusa da? // Que mañana madruga // Que no tiene dinero // Que ha bebido demasiado // Que le esperan en casa // 明日早くて.
#calle // Desvío por obras // Un guardia corta el paso en la acera.
Guardia: あ、すいません、こっから{先|さき}、{通|とお}れないんですよ。 // Ah, perdone, a partir de aquí no se puede pasar. // すいません＝すみません; こっから＝ここから
Vecina: え、{昨日|きのう}は{通|とお}れたのに。{病院|びょういん}、{行|い}きたいんですけど。 // ¿Eh? Pues ayer se podía. Quiero ir al hospital. // {病院|びょういん}、{行|い}きたいんですけど＝{病院|びょういん}に{行|い}きたいのですが
Guardia: でしたら、{一本|いっぽん}{手前|てまえ}の{道|みち}に{戻|もど}って、{突|つ}き{当|あ}たりを{左|ひだり}です。{歩道橋|ほどうきょう}は{今|いま}{使|つか}えないんで、{気|き}をつけて。 // Entonces vuelva a la calle anterior y, al fondo, a la izquierda. La pasarela no se puede usar ahora; tenga cuidado. // でしたら＝それなら; {使|つか}えないんで＝{使|つか}えないので
?¿Cómo se llega al hospital? // Volviendo a la calle anterior y girando a la izquierda al fondo // Por la pasarela // Siguiendo recto // Girando a la derecha en el cruce // 一本手前の道に戻って、突き当たりを左.
?¿Qué no se puede usar ahora? // La pasarela // El ascensor // El paso de cebra // El aparcamiento // 歩道橋は今使えないんで.
#sala // En la consulta // El médico habla deprisa.
Médico: {検査|けんさ}の{結果|けっか}ですが、{特|とく}に{異常|いじょう}は{見当|みあ}たりませんでした。 // En cuanto a los resultados, no se ha visto nada anormal. // {見当|みあ}たりませんでした＝ありませんでした
Paciente: でも、{相変|あいか}わらず{胃|い}がキリキリするんです。 // Pero me sigue doliendo el estómago, como a pinchazos. // するんです＝するのです
Médico: ストレスから{来|き}てるのかもしれませんね。{薬|くすり}を{出|だ}しときますから、{食後|しょくご}に{飲|の}んで、{二週間|にしゅうかん}たっても{治|なお}らなきゃまた{来|き}てください。 // Quizá venga del estrés. Le receto una medicina: tómela después de comer y, si en dos semanas no se cura, vuelva. // {来|き}てる＝{来|き}ている; {出|だ}しときます＝{出|だ}しておきます; {治|なお}らなきゃ＝{治|なお}らなければ
?¿Qué dicen las pruebas? // Que todo está normal // Que hay una úlcera // Que hay que repetirlas // Que tiene fiebre // 特に異常は見当たりませんでした.
?¿Cuándo debe volver? // Si en dos semanas sigue igual // Dentro de dos días // Mañana, en ayunas // Cuando acabe las pastillas, siempre // 二週間たっても治らなきゃ = 治らなければ.
#anden // Servicio alternativo // Un accidente ha parado la línea.
Megafonía: {人身事故|じんしんじこ}の{影響|えいきょう}で、{上|のぼ}り{線|せん}は{運転|うんてん}を{見合|みあ}わせております。{再開|さいかい}は{十九時|じゅうくじ}{頃|ごろ}の{見込|みこ}みです。 // Debido a un accidente con personas, la línea en sentido centro está suspendida. Se prevé reanudar hacia las 19:00. // {見合|みあ}わせております＝{止|と}めています
Megafonía: {現在|げんざい}、{地下鉄|ちかてつ}で{振替|ふりかえ}{輸送|ゆそう}を{行|おこな}っております。{切符|きっぷ}をお{持|も}ちのまま、{改札|かいさつ}{係員|かかりいん}にお{申|もう}し{出|で}ください。 // Pueden viajar en metro con el mismo billete: consérvenlo y diríjanse al personal de los accesos. // {行|おこな}っております＝{行|おこな}っています; お{申|もう}し{出|で}ください＝{言|い}ってください
?¿Cuándo volverá a funcionar? // Sobre las siete de la tarde // Sobre las nueve de la noche // En media hora // Mañana // 十九時頃 = hacia las 19:00.
?¿Qué puedes hacer mientras tanto? // Ir en metro con el mismo billete // Pedir el dinero y coger un taxi // Coger la línea en el mismo andén // Comprar un billete de autobús // 振替輸送 es el transporte alternativo sin pagar otra vez.
#casa // Una llamada a casa // Una hija habla con su madre por el altavoz.
Madre: あんた、お{正月|しょうがつ}には{帰|かえ}ってくんの？ // Oye, ¿vas a venir por Año Nuevo? // {帰|かえ}ってくんの＝{帰|かえ}ってくるの
Hija: うーん、{仕事|しごと}{次第|しだい}かな。{休|やす}み、{取|と}れるかどうかまだわかんなくて。 // Hum, depende del trabajo. Aún no sé si me darán vacaciones. // わかんなくて＝わからなくて
Madre: お{父|とう}さん、{口|くち}にゃ{出|だ}さないけど、{楽|たの}しみにしてんのよ。 // Tu padre no lo dice, pero lo está deseando. // {口|くち}にゃ＝{口|くち}には; してんのよ＝しているのよ
Hija: わかったって。{来週|らいしゅう}までには{連絡|れんらく}するから。 // Que sí, ya lo sé. Os digo algo antes de una semana. // わかったって＝わかったと{言|い}っているでしょう
?¿Va a ir a casa por Año Nuevo? // Aún no lo sabe // Sí, seguro // No, no quiere // No, tiene un viaje // 仕事次第かな: depende del trabajo.
?¿Qué dice la madre del padre? // Que tiene ganas de verla, aunque no lo diga // Que está enfadado // Que está enfermo // Que irá él a visitarla // 口にゃ出さないけど = 口には出さないけど.
#mercado // Regatear en el mercadillo // Un puesto de antigüedades.
Clienta: これ、{傷|きず}が{入|はい}ってるみたいだけど、もうちょっと{何|なん}とかなんない？ // Esto parece que tiene un arañazo. ¿No me lo puede dejar en algo menos? // {入|はい}ってる＝{入|はい}っている; {何|なん}とかなんない＝{何|なん}とかならない
Vendedor: いやいや、それも{味|あじ}ってもんですよ。{百年|ひゃくねん}もんですからね。 // No, no, si eso le da encanto. Que tiene cien años. // {味|あじ}ってもんですよ＝{味|あじ}というものですよ; {百年|ひゃくねん}もん＝{百年|ひゃくねん}もの
Clienta: じゃあ、この{小皿|こざら}もつけてくれたら、{言|い}い{値|ね}で{買|か}うわ。 // Pues si me añade este platito, se lo compro al precio que pide.
Vendedor: うまいなあ、お{客|きゃく}さん。{持|も}ってけ{泥棒|どろぼう}！ // Qué lista es usted. ¡Venga, lléveselo, que me arruina! // {持|も}ってけ＝{持|も}っていけ
?¿Cómo acaba el trato? // Paga lo que pedía y se lleva un platito de regalo // Le rebajan el precio // No compra nada // Compra solo el platito // 言い値で = al precio pedido, a cambio de la 小皿.
?¿Qué dice el vendedor del arañazo? // Que le da encanto // Que lo arreglará // Que no lo había visto // Que por eso es barato // それも味ってもんですよ = というものですよ.
#tren // Dos estudiantes hablan de un examen // En el metro, de vuelta.
Estudiante: {昨日|きのう}の{試験|しけん}、{思|おも}ったより{難|むずか}しくなかった？ // El examen de ayer, ¿no fue más difícil de lo que pensabas? // {難|むずか}しくなかった？＝{難|むずか}しかったですよね
Takumi: いや、もう{散々|さんざん}。ヤマ、{全部|ぜんぶ}{外|はず}れたし。 // Calla, un desastre. No cayó nada de lo que me jugué. // ヤマ、{全部|ぜんぶ}{外|はず}れた＝{予想|よそう}した{所|ところ}が{出|で}なかった
Estudiante: だから{言|い}ったじゃん、ちゃんとやっとけって。 // Si ya te lo dije: que te lo prepararas en serio. // やっとけって＝やっておけと
Takumi: はいはい。{次|つぎ}は{頼|たよ}りにしてるから、ノート{貸|か}して。 // Que sí, que sí. Para el próximo cuento contigo: déjame los apuntes. // {頼|たよ}りにしてる＝{頼|たよ}りにしている
?¿Cómo le fue a Takumi? // Muy mal // Muy bien // Mejor de lo esperado // No se presentó // もう散々 = un desastre.
?¿Qué había hecho para preparar el examen? // Estudiar solo lo que creía que iba a caer // Estudiar todo a fondo // Copiar los apuntes // Nada, no sabía que había examen // ヤマ(を張る) es jugársela a unos temas. Le falló todo (全部外れた).
#lluvia // El partido suspendido // La radio informa desde el estadio.
Locutora: {今夜|こんや}の{試合|しあい}ですが、{雨|あめ}の{影響|えいきょう}で{中止|ちゅうし}が{決|き}まりました。{振替|ふりかえ}{試合|じあい}は{後日|ごじつ}{改|あらた}めて{発表|はっぴょう}されます。 // El partido de esta noche queda suspendido por la lluvia. La nueva fecha se anunciará más adelante. // {後日|ごじつ}{改|あらた}めて＝{別|べつ}の{日|ひ}に、もう{一度|いちど}
Locutora: {本日|ほんじつ}のチケットは、そのまま{振替|ふりかえ}{試合|じあい}でお{使|つか}いいただけます。{払|はら}い{戻|もど}しをご{希望|きぼう}の{方|かた}は、{今月|こんげつ}{末|まつ}までにお{手続|てつづ}きください。 // Las entradas de hoy valen para la nueva fecha. Quien quiera el reembolso debe solicitarlo antes de fin de mes. // お{使|つか}いいただけます＝{使|つか}えます
?¿Cuándo se jugará el partido? // Todavía no se sabe // Mañana // A final de mes // Esta noche, más tarde // 後日改めて発表されます.
?Si quieres que te devuelvan el dinero, ¿qué debes hacer? // Pedirlo antes de fin de mes // Nada, es automático // Ir hoy al estadio // Esperar a la nueva fecha // 今月末までにお手続きください.
@5
#oficina // Una negociación // Dos empresas buscan un acuerdo.
Proveedora: {弊社|へいしゃ}といたしましても、これ{以上|いじょう}のお{値引|ねび}きはいささか{厳|きび}しいところでして。 // Por nuestra parte, rebajar más el precio nos resulta algo complicado. // ところでして＝ところでございまして
Jefe: そこを{何|なん}とかなりませんかね。{長|なが}い{付|つ}き{合|あ}いじゃないですか。 // ¿No se puede hacer nada? Con los años que hace que trabajamos juntos… // じゃないですか＝ではありませんか
Proveedora: では、{単価|たんか}は{据|す}え{置|お}きで、{送料|そうりょう}をこちらで{持|も}つというのはいかがでしょう。 // ¿Y si mantenemos el precio por unidad y nos hacemos cargo del envío? // こちらで{持|も}つ＝こちらが{払|はら}う
Jefe: うん、その{線|せん}で{社内|しゃない}に{諮|はか}ってみますわ。 // Bien, lo plantearé en mi empresa en esos términos. // {諮|はか}ってみますわ＝{相談|そうだん}してみます
?¿Qué propone la proveedora? // Pagar ella el envío sin bajar el precio // Bajar el precio por unidad // Enviar menos unidades // Alargar el plazo de pago // 単価は据え置きで、送料をこちらで持つ.
?¿Han cerrado el acuerdo? // No, él tiene que consultarlo // Sí, en ese momento // No, él lo rechaza // Sí, pero solo de palabra // 社内に諮ってみます: tiene que llevarlo a su empresa.
#izakaya // Un veterano se sincera // Al final de la noche, dos compañeros.
Jefe: {俺|おれ}もな、{若|わか}い{頃|ころ}は{辞|や}めてやろうって、{何度|なんど}{思|おも}ったことか。 // Yo también, de joven, no sabes la de veces que pensé en mandarlo todo a paseo. // {辞|や}めてやろうって＝{辞|や}めてやろうと
Colega: {部長|ぶちょう}がですか？ {想像|そうぞう}つかないっすね。 // ¿Usted? No me lo puedo imaginar. // {想像|そうぞう}つかないっすね＝{想像|そうぞう}がつきませんね
Jefe: まあ、{踏|ふ}みとどまったからこそ{今|いま}があるんだけどな。だからって、お{前|まえ}に{我慢|がまん}しろとは{言|い}わんよ。 // Bueno, si estoy donde estoy es porque aguanté. Pero no por eso te voy a decir que aguantes. // だからって＝だからといって; {言|い}わんよ＝{言|い}わないよ
Colega: …そう{言|い}ってもらえると、{気|き}が{楽|らく}になります。 // …Oírle decir eso me quita un peso de encima.
?¿Qué hizo el jefe cuando era joven? // Aguantar, aunque pensó muchas veces en irse // Dejar la empresa y volver // Discutir con su jefe // Cambiar de departamento // 踏みとどまったからこそ今がある.
?¿Qué le aconseja al joven? // No le exige que aguante // Que aguante como él // Que lo deje mañana mismo // Que hable con el director // だからって、我慢しろとは言わんよ.
#telefono // Un amigo en apuros // Una llamada de noche, con mala cobertura.
Ken: {悪|わる}い、こんな{時間|じかん}に。{実|じつ}はさ、{終電|しゅうでん}{逃|のが}しちゃって。 // Perdona por la hora. Es que he perdido el último tren. // {逃|のが}しちゃって＝{逃|のが}してしまって
Amigo: またかよ。{泊|と}めてやりたいのは{山々|やまやま}だけど、うち、{今|いま}{親|おや}が{来|き}てんだわ。 // ¿Otra vez? Ya me gustaría que te quedaras, pero tengo a mis padres en casa. // {来|き}てんだわ＝{来|き}ているのだ
Ken: まじか。じゃ、{漫喫|まんきつ}で{始発|しはつ}{待|ま}つしかないか。 // Vaya. Pues no me queda otra que esperar al primer tren en un cibercafé de manga. // {漫喫|まんきつ}＝{漫画|まんが}{喫茶|きっさ}
Amigo: {駅前|えきまえ}んとこ、{朝|あさ}までやってるはずだよ。{気|き}ぃつけてな。 // El de delante de la estación debería estar abierto hasta la mañana. Ve con cuidado. // {駅前|えきまえ}んとこ＝{駅前|えきまえ}のところ; {気|き}ぃつけて＝{気|き}をつけて
?¿Por qué no puede quedarse en casa de su amigo? // Porque están sus padres // Porque el amigo está fuera // Porque está muy lejos // Porque están enfadados // 今親が来てんだわ = 来ているのだ.
?¿Dónde va a pasar la noche? // En un cibercafé de manga // En la estación // En un hotel // En un taxi // 漫喫 = 漫画喫茶.
#calle // Discurso electoral // Un candidato habla desde un coche, con altavoces.
Alcalde: {空|あ}き{家|や}は{増|ふ}える{一方|いっぽう}。{若者|わかもの}は{出|で}て{行|い}ったきり。このままでいいはずがないんです！ // ¡Cada vez hay más casas vacías! ¡Los jóvenes se van y no vuelven! ¡Esto no puede seguir así! // いいはずがないんです＝いいはずがないのです
Alcalde: {大型|おおがた}{施設|しせつ}を{建|た}てりゃ{人|ひと}が{来|く}る、そんな{時代|じだい}はとうに{終|お}わった。まずは{保育園|ほいくえん}、そして{足|あし}の{確保|かくほ}であります！ // ¡Se acabó hace tiempo eso de que basta construir grandes instalaciones para que venga gente! ¡Primero, guarderías; y luego, garantizar el transporte! // {建|た}てりゃ＝{建|た}てれば; {足|あし}の{確保|かくほ}＝{交通|こうつう}{手段|しゅだん}を{用意|ようい}すること
?¿Qué quiere hacer primero? // Guarderías // Un gran centro comercial // Casas nuevas // Un hospital // まずは保育園、そして足の確保. Aquí 足 es el transporte.
?¿Qué piensa de las grandes instalaciones? // Que ya no sirven para atraer gente // Que son urgentes // Que faltan dos // Que deben ser privadas // 建てりゃ人が来る = 建てれば人が来る; dice que esa época terminó.
#sala // Una conferencia // Una sala grande, con eco y toses.
Conferenciante: {我々|われわれ}はとかく、{忘|わす}れることを{欠陥|けっかん}と{見|み}なしがちです。 // Tendemos a considerar el olvido un defecto. // とかく～がち＝～することが{多|おお}い
Conferenciante: しかし、{仮|かり}に{何|なに}もかも{覚|おぼ}えていたら、{大事|だいじ}なことが{埋|う}もれてしまう。{忘却|ぼうきゃく}とは、いわば{脳|のう}による{編集|へんしゅう}{作業|さぎょう}にほかならないのです。 // Pero si lo recordáramos todo, lo importante quedaría sepultado. Olvidar no es sino, por así decirlo, el trabajo de edición del cerebro. // いわば＝たとえて{言|い}えば; にほかならない＝まさに～だ
?¿Cuál es la tesis? // Que olvidar ayuda a conservar lo importante // Que olvidar es un fallo del cerebro // Que se puede entrenar la memoria // Que recordamos más de lo que creemos // 忘却とは…編集作業にほかならない.
?¿Con qué compara el olvido? // Con editar // Con dormir // Con enterrar // Con leer // いわば脳による編集作業.
#tren // Cotilleos en el vagón // Dos compañeras hablan de una boda.
Amiga: {聞|き}いた？ あの{二人|ふたり}、{式|しき}{挙|あ}げないんだって。 // ¿Te has enterado? Esos dos no van a celebrar boda. // んだって＝のだそうだ
Compañera: へえ、あんだけ{派手|はで}にやるって{言|い}っといて？ // ¿Ah, sí? ¿Después de tanto decir que la harían por todo lo alto? // あんだけ＝あれだけ; {言|い}っといて＝{言|い}っておいて
Amiga: {何|なん}でも、その{分|ぶん}を{家|いえ}の{頭金|あたまきん}に{回|まわ}すらしいよ。 // Por lo visto, ese dinero lo pondrán para la entrada de una casa. // {何|なん}でも＝{聞|き}いたところによると
Compañera: {堅実|けんじつ}っちゃ{堅実|けんじつ}だけど、{親御|おやご}さんは{納得|なっとく}してんのかな。 // Sensato sí que es, pero a saber si los padres están conformes. // {堅実|けんじつ}っちゃ{堅実|けんじつ}＝{堅実|けんじつ}と{言|い}えば{堅実|けんじつ}; してんのかな＝しているのかな
?¿Por qué no hacen boda? // Para pagar la entrada de una casa // Porque se han separado // Porque los padres no quieren // Porque no les gustan las fiestas // その分を家の頭金に回すらしい.
?¿Qué le parece a la segunda? // Sensato, pero duda de que los padres lo acepten // Una tacañería // Una gran idea, sin peros // Muy triste // 堅実っちゃ堅実だけど… reconoce el mérito y añade una duda.
#aeropuerto // Vuelo cancelado // En el mostrador hay cola y nervios.
Clienta: {欠航|けっこう}って、どうしてくれるんですか。{今日中|きょうじゅう}に{着|つ}かないと{困|こま}るんですよ。 // ¿Cancelado? ¿Y ahora qué hacen conmigo? Necesito llegar hoy sin falta. // {欠航|けっこう}って＝{欠航|けっこう}だと{言|い}われても
Dependienta: ご{迷惑|めいわく}をおかけしております。あいにく{後続|こうぞく}の{便|びん}も{満席|まんせき}でして、キャンセル{待|ま}ちのご{案内|あんない}になります。 // Sentimos las molestias. Lamentablemente el siguiente vuelo también va lleno; solo podemos ponerla en lista de espera. // {満席|まんせき}でして＝{満席|まんせき}なので
Clienta: {待|ま}ったところで{乗|の}れる{保証|ほしょう}、ないんでしょ？ {新幹線|しんかんせん}で{行|い}くから、{全額|ぜんがく}{返|かえ}してもらえます？ // Por mucho que espere, no me garantizan nada, ¿verdad? Me voy en Shinkansen, así que ¿me devuelven todo el dinero? // {待|ま}ったところで＝{待|ま}っても; ないんでしょ＝ないのでしょう
Dependienta: かしこまりました。すぐにお{手続|てつづ}きいたします。 // Entendido. Se lo tramito ahora mismo.
?¿Qué le ofrecen al principio? // Lista de espera // Un hotel // Un vuelo mañana // Un billete de tren // キャンセル待ちのご案内.
?¿Qué decide la clienta? // Irse en Shinkansen y recuperar el dinero // Esperar al siguiente vuelo // Volver mañana // Presentar una queja por escrito // 新幹線で行くから、全額返してもらえます？
#casa // Una discusión doméstica // Se oye la tele de fondo.
Madre: だから、{出|だ}しっぱなしにすんなって、{何回|なんかい}{言|い}わせりゃ{気|き}が{済|す}むの。 // ¡Que no lo dejes todo por en medio! ¿Cuántas veces te lo tengo que decir? // すんなって＝するなと; {言|い}わせりゃ＝{言|い}わせれば
Ken: {今|いま}やろうと{思|おも}ってたとこなのに。そう{言|い}われるとやる{気|き}{失|う}せるわ。 // Si ahora mismo iba a hacerlo… Cuando me lo dices así se me quitan las ganas. // {思|おも}ってたとこ＝{思|おも}っていたところ
Madre: {屁理屈|へりくつ}こねてないで、さっさと{片|かた}づけなさい。 // Déjate de excusas y recoge de una vez. // こねてないで＝こねていないで
Ken: はいはい、やりゃいいんでしょ、やりゃ。 // Que sí, que lo hago, ya está. // やりゃいいんでしょ＝やればいいのでしょう
?¿Por qué está enfadada la madre? // Porque él no recoge lo que saca // Porque ha llegado tarde // Porque ve demasiado la tele // Porque no ha estudiado // 出しっぱなし: sacar algo y no guardarlo.
?¿Con qué actitud responde al final? // De mala gana // Con cariño // Con entusiasmo // Pidiendo perdón // やりゃいいんでしょ、やりゃ = やればいいんでしょ: lo hará, pero molesto.
#mercado // Subasta de atún // De madrugada, en la lonja.
Reportera: {今年|ことし}の{初|はつ}{競|せ}りは、{例年|れいねん}になく{静|しず}かな{滑|すべ}り{出|だ}しとなりました。 // La primera subasta del año ha tenido un arranque más tranquilo de lo habitual. // となりました＝になりました
Vendedor: {海|うみ}が{時化|しけ}てたからね。{数|かず}が{揃|そろ}わんことには、{値|ね}のつけようもねえのよ。 // Es que ha habido mala mar. Si no hay género, no hay forma ni de ponerle precio. // {時化|しけ}てた＝{時化|しけ}ていた; {揃|そろ}わんことには＝{揃|そろ}わないことには; ねえのよ＝ないのだよ
Reportera: {一番|いちばん}マグロも、{昨年|さくねん}の{半値|はんね}にとどまったそうですね。 // Y el primer atún se ha quedado en la mitad de precio que el año pasado. // にとどまった＝しかならなかった
Vendedor: ご{祝儀|しゅうぎ}{相場|そうば}ってのは、{景気|けいき}しだいだからさ。まあ、{魚|さかな}の{味|あじ}は{変|か}わんねえよ。 // Los precios de fiesta van según la economía. Pero, vamos, el pescado sabe igual de bien. // ってのは＝というのは; {変|か}わんねえよ＝{変|か}わらないよ
?¿Por qué había poco pescado? // Por el mal estado de la mar // Por una huelga // Por ser festivo // Por la contaminación // 海が時化てた: había temporal.
?¿Cuánto costó el primer atún? // La mitad que el año anterior // El doble // Lo mismo // Un récord // 昨年の半値にとどまった.
#festival // El encargado de las andas // Una vecina entrevista a un anciano en pleno festival.
Reportera: {担|かつ}ぎ{手|て}が{足|た}りないと{伺|うかが}いましたが。 // Me han dicho que faltan personas para llevar las andas. // {伺|うかが}いました＝{聞|き}きました
Abuelo: ああ。{一時|いちじ}はもう、{神輿|みこし}を{出|だ}すのも{今年限|ことしかぎ}りかって{話|はなし}まで{出|で}てさ。 // Sí. Hubo un momento en que se llegó a decir que este sería el último año que sacábamos el mikoshi. // {今年限|ことしかぎ}りかって{話|はなし}＝{今年限|ことしかぎ}りかという{話|はなし}
Abuelo: それが、{越|こ}してきたばっかの{若|わか}い{連中|れんちゅう}が、やらせてくれって{来|き}たんだよ。いやあ、{捨|す}てたもんじゃないね。 // Y mira por dónde, unos jóvenes recién mudados vinieron a pedirnos que les dejáramos. Oye, aún hay esperanza. // ばっかの＝ばかりの; やらせてくれって＝やらせてくれと; {捨|す}てたもんじゃない＝{捨|す}てたものではない
?¿Qué ha salvado el festival? // Que unos vecinos nuevos se ofrecieron // Una ayuda del ayuntamiento // Que vino gente de otros pueblos // Que se hizo un mikoshi más pequeño // 越してきたばっかの若い連中 = ばかりの.
?¿Cómo se siente el anciano? // Gratamente sorprendido // Resignado // Enfadado con los jóvenes // Preocupado por el tiempo // 捨てたもんじゃないね: «no está todo perdido».
`;

// Cómo se acorta al hablar.  #corto // completo // nivel // explicación   ·   -frase corta // español // frase completa // mala // mala // mala
const CORTAS_TEXT = `
#〜てる // 〜て いる // 1 // La い de いる se cae casi siempre al hablar: 〜てる, 〜てた, 〜てない.
-{今|いま}、{何|なに}してるの？ // ¿Qué estás haciendo ahora? // {今|いま}、{何|なに}を して いるの？ // {今|いま}、{何|なに}を したの？ // {今|いま}、{何|なに}を して おくの？ // {今|いま}、{何|なに}を して しまうの？
-まだ {雨|あめ}が {降|ふ}ってるよ。 // Todavía está lloviendo. // まだ {雨|あめ}が {降|ふ}って いるよ。 // まだ {雨|あめ}が {降|ふ}らないよ。 // もう {雨|あめ}が {降|ふ}ったよ。 // また {雨|あめ}が {降|ふ}るよ。
-その {人|ひと}、{知|し}ってる？ // ¿Conoces a esa persona? // その {人|ひと}を {知|し}って いる？ // その {人|ひと}を {知|し}った？ // その {人|ひと}を {知|し}らない？ // その {人|ひと}に {知|し}らせた？
#じゃ // では // 1 // では se dice じゃ: じゃない, じゃあ… También se funden otras partículas con は.
-{今日|きょう}は {休|やす}みじゃないよ。 // Hoy no es fiesta. // {今日|きょう}は {休|やす}みでは ないよ。 // {今日|きょう}は {休|やす}みだよ。 // {今日|きょう}は {休|やす}みが ないよ。 // {今日|きょう}は {休|やす}まないよ。
-ここで {食|た}べちゃ だめだよ。 // Aquí no se puede comer. // ここで {食|た}べては だめだよ。 // ここで {食|た}べて しまったよ。 // ここで {食|た}べないと だめだよ。 // ここで {食|た}べても いいよ。
-じゃ、また {明日|あした}ね。 // Pues hasta mañana. // では、また {明日|あした}ね。 // でも、また {明日|あした}ね。 // では、もう {明日|あした}ね。 // それで、また {明日|あした}ね。
#〜って // 〜は・〜と // 1 // って presenta el tema (= は, というのは) o cita lo que alguien dice (= と).
-あの {店|みせ}って、おいしい？ // ¿Se come bien en ese sitio? // あの {店|みせ}は、おいしい？ // あの {店|みせ}も、おいしい？ // あの {店|みせ}で {食|た}べた？ // あの {店|みせ}に {行|い}って おいしかった？
-{明日|あした} {来|く}るって {言|い}ってたよ。 // Dijo que viene mañana. // {明日|あした} {来|く}ると {言|い}って いたよ。 // {明日|あした} {来|き}てと {言|い}って いたよ。 // {明日|あした} {行|い}くと {言|い}って いたよ。 // {明日|あした} {来|く}るか {聞|き}いて いたよ。
-これ、{何|なん}て {読|よ}むの？ // ¿Cómo se lee esto? // これは {何|なん}と {読|よ}むの？ // これは {何|なに}を {読|よ}むの？ // これは {何|なに}で {読|よ}むの？ // これは だれが {読|よ}むの？
#〜んだ // 〜のだ // 1 // んだ y んです explican el porqué o piden una explicación. Es el の de のだ sin su vocal.
-{頭|あたま}が {痛|いた}いんです。 // Es que me duele la cabeza. // {頭|あたま}が {痛|いた}いのです。 // {頭|あたま}が {痛|いた}く ないです。 // {頭|あたま}が {痛|いた}かったです。 // {頭|あたま}が {痛|いた}いですか。
-どこに {行|い}くんですか？ // ¿Adónde va? // どこに {行|い}くのですか？ // どこに {行|い}ったのですか？ // どこに {行|い}けますか？ // どこから {来|く}るのですか？
-もう {帰|かえ}るんだ。 // ¿Ah, ya te vas? // もう {帰|かえ}るのだ。 // もう {帰|かえ}ったのだ。 // もう {帰|かえ}らないのだ。 // また {帰|かえ}るのだ。
#こっち・そっち // こちら・そちら // 1 // Entre amigos: こっち, そっち, あっち, どっち. Lo mismo con みんな (みな) o あったかい (あたたかい).
-こっち、こっち！ // ¡Aquí, aquí! // こちら、こちら！ // これ、これ！ // そちら、そちら！ // あちら、あちら！
-トイレは あっちだよ。 // El baño está por allí. // トイレは あちらだよ。 // トイレは こちらだよ。 // トイレは そこだよ。 // トイレは どちらだよ。
-どっちが いい？ // ¿Cuál prefieres de los dos? // どちらが いい？ // どれも いい？ // どこが いい？ // どちらでも いい？
#〜ちゃう // 〜て しまう // 2 // しまう: algo que acaba del todo o que se lamenta. 〜でしまう pasa a 〜じゃう.
-{全部|ぜんぶ} {食|た}べちゃった。 // Me lo he comido todo. // {全部|ぜんぶ} {食|た}べて しまった。 // {全部|ぜんぶ} {食|た}べて いた。 // {全部|ぜんぶ} {食|た}べて みた。 // {全部|ぜんぶ} {食|た}べて おいた。
-{財布|さいふ}、{忘|わす}れちゃった！ // ¡Me he dejado la cartera! // {財布|さいふ}を {忘|わす}れて しまった！ // {財布|さいふ}を {忘|わす}れて いた！ // {財布|さいふ}を {忘|わす}れなかった！ // {財布|さいふ}を {忘|わす}れそうだった！
-もう {飲|の}んじゃったよ。 // Ya me lo he bebido. // もう {飲|の}んで しまったよ。 // もう {飲|の}んで いるよ。 // もう {飲|の}んでも いいよ。 // もう {飲|の}まないよ。
#〜とく // 〜て おく // 2 // おく: dejar algo hecho con antelación. 〜でおく pasa a 〜どく.
-{予約|よやく}、しといたよ。 // Ya he dejado hecha la reserva. // {予約|よやく}を して おいたよ。 // {予約|よやく}を して いたよ。 // {予約|よやく}を して しまったよ。 // {予約|よやく}を して ほしいよ。
-ここに {置|お}いといて。 // Déjalo aquí. // ここに {置|お}いて おいて。 // ここに {置|お}いて みて。 // ここに {置|お}かないで。 // ここに {置|お}いて あるよ。
-{水|みず}、{買|か}っとくね。 // Iré comprando el agua. // {水|みず}を {買|か}って おくね。 // {水|みず}を {買|か}って いるね。 // {水|みず}を {買|か}って くるね。 // {水|みず}を {買|か}って あげるね。
#〜なきゃ // 〜なければ ならない // 2 // El final se omite: 〜なきゃ, 〜なくちゃ y también 〜ないと significan «tengo que».
-もう {行|い}かなきゃ。 // Tengo que irme ya. // もう {行|い}かなければ ならない。 // もう {行|い}かなくても いい。 // もう {行|い}っては いけない。 // もう {行|い}かなかった。
-{薬|くすり}、{飲|の}まなくちゃ。 // Tengo que tomarme la medicina. // {薬|くすり}を {飲|の}まなくては いけない。 // {薬|くすり}を {飲|の}んでは いけない。 // {薬|くすり}を {飲|の}まなくても いい。 // {薬|くすり}を {飲|の}みたく ない。
-{早|はや}く {寝|ね}ないと。 // Tengo que acostarme pronto. // {早|はや}く {寝|ね}ないと いけない。 // {早|はや}く {寝|ね}ないで。 // {早|はや}く {寝|ね}たくない。 // {早|はや}く {寝|ね}なくても いい。
#〜かも // 〜かもしれない // 2 // Se queda solo la primera parte: かも, «quizá».
-{明日|あした}は {雨|あめ}かも。 // Quizá llueva mañana. // {明日|あした}は {雨|あめ}かもしれない。 // {明日|あした}は {雨|あめ}に ちがいない。 // {明日|あした}は {雨|あめ}では ない。 // {明日|あした}も {雨|あめ}だ。
-ちょっと {遅|おく}れるかも。 // Igual llego un poco tarde. // {少|すこ}し {遅|おく}れるかもしれない。 // {少|すこ}し {遅|おく}れて しまった。 // {少|すこ}しも {遅|おく}れない。 // {少|すこ}し {遅|おく}れると {言|い}った。
-それ、{違|ちが}うかも。 // Puede que no sea eso. // それは {違|ちが}うかもしれない。 // それは {違|ちが}うそうだ。 // それは {違|ちが}わない。 // それは {違|ちが}うはずだ。
#〜てく・〜てって // 〜て いく・〜て いって // 2 // También se cae la い de 行く: 持ってく, 持ってって.
-{傘|かさ}、{持|も}ってって。 // Llévate el paraguas. // {傘|かさ}を {持|も}って いって。 // {傘|かさ}を {持|も}って きて。 // {傘|かさ}を {持|も}って いて。 // {傘|かさ}を {持|も}って いたって。
-{駅|えき}まで {歩|ある}いてくよ。 // Iré andando hasta la estación. // {駅|えき}まで {歩|ある}いて いくよ。 // {駅|えき}まで {歩|ある}いて くるよ。 // {駅|えき}まで {歩|ある}いて いるよ。 // {駅|えき}まで {歩|ある}いて みるよ。
-お{茶|ちゃ}でも {飲|の}んでく？ // ¿Te quedas a tomar un té? // お{茶|ちゃ}でも {飲|の}んで いく？ // お{茶|ちゃ}でも {飲|の}んで おく？ // お{茶|ちゃ}でも {飲|の}んで いる？ // お{茶|ちゃ}でも {飲|の}んで くる？
#〜たげる // 〜て あげる // 2 // て＋あ se funde en た: 貸してあげる → 貸したげる.
-{貸|か}したげるよ。 // Te lo presto. // {貸|か}して あげるよ。 // {貸|か}して もらうよ。 // {貸|か}して いるよ。 // {貸|か}したいよ。
-{教|おし}えたげようか？ // ¿Te lo explico? // {教|おし}えて あげようか？ // {教|おし}えて もらおうか？ // {教|おし}えて いようか？ // {教|おし}えて くれようか？
-{見|み}せたげて。 // Enséñaselo. // {見|み}せて あげて。 // {見|み}せて もらって。 // {見|み}せないで。 // {見|み}せて いて。
#〜じゃん // 〜では ないか // 3 // じゃん no niega: busca que el otro esté de acuerdo, «¿a que sí?», «¡pero si…!».
-いいじゃん、それ。 // ¡Eso está muy bien! // それは、いいではないか。 // それは、よくない。 // それは、よかったらしい。 // それは、いいのだろうか。
-だから{言|い}ったじゃん。 // ¡Si ya te lo dije! // だから{言|い}ったではないか。 // だから{言|い}わなかった。 // だから{言|い}ってはいけない。 // だから{言|い}ったそうだ。
-まだ{時間|じかん}あるじゃん。 // ¡Pero si aún hay tiempo! // まだ{時間|じかん}があるではないか。 // まだ{時間|じかん}ではない。 // もう{時間|じかん}がない。 // まだ{時間|じかん}があるだろうか。
#〜んない // 〜らない・〜れない // 3 // Delante de ない, la ら y la れ se hacen ん: わかんない, 変わんない, 信じらんない.
-{全然|ぜんぜん}わかんない。 // No entiendo nada. // {全然|ぜんぜん}わからない。 // {全然|ぜんぜん}{分|わ}けない。 // {全然|ぜんぜん}{変|か}わらない。 // {全然|ぜんぜん}{沸|わ}かない。
-{信|しん}じらんない！ // ¡No me lo puedo creer! // {信|しん}じられない！ // {信|しん}じるしかない！ // {信|しん}じていない！ // {信|しん}じなくてもいい！
-そんなの、いんないよ。 // Eso no me hace falta. // そんなものは、いらないよ。 // そんなものは、{居|い}ないよ。 // そんなことは、{言|い}わないよ。 // そんなものは、{売|う}らないよ。
#〜たって // 〜ても // 3 // たって = ても: «aunque». Con sustantivos, だって = でも.
-{今|いま}から{行|い}ったって{間|ま}に{合|あ}わない。 // Aunque vayamos ahora, no llegamos. // {今|いま}から{行|い}っても{間|ま}に{合|あ}わない。 // {今|いま}から{行|い}けば{間|ま}に{合|あ}う。 // {今|いま}{行|い}ったと{言|い}ったが{間|ま}に{合|あ}わない。 // {今|いま}から{行|い}かないと{間|ま}に{合|あ}わない。
-{子供|こども}だってできるよ。 // Hasta un niño puede hacerlo. // {子供|こども}でもできるよ。 // {子供|こども}だからできるよ。 // {子供|こども}しかできないよ。 // {子供|こども}だけができるよ。
-{泣|な}いたって{遅|おそ}いよ。 // Por mucho que llores, ya es tarde. // {泣|な}いても{遅|おそ}いよ。 // {泣|な}いたから{遅|おそ}いよ。 // {泣|な}いたら{遅|おそ}くなるよ。 // {泣|な}くのが{遅|おそ}いよ。
#〜てんの // 〜ている の // 3 // ている＋の se aprieta aún más: 何してんの？, 知ってんだ.
-こんなところで{何|なに}してんの？ // ¿Qué haces tú aquí? // こんなところで{何|なに}をしているの？ // こんなところで{何|なに}をしたの？ // こんなところで{何|なに}をするの？ // こんなところで{何|なに}をしてもいいの？
-なに{怒|おこ}ってんの？ // ¿Por qué te enfadas? // なぜ{怒|おこ}っているの？ // なぜ{怒|おこ}らないの？ // だれに{怒|おこ}られたの？ // いつ{怒|おこ}ったの？
-もう{知|し}ってんだよ。 // Que ya lo sé. // もう{知|し}っているのだよ。 // もう{知|し}らないのだよ。 // もう{知|し}られたのだよ。 // もう{知|し}りたいのだよ。
#〜とこ・〜もん // 〜ところ・〜もの // 3 // ところ → とこ y もの → もん. Tras otra palabra, のところ → んとこ.
-{今|いま}、{着|つ}いたとこ。 // Acabo de llegar. // {今|いま}、{着|つ}いたところだ。 // {今|いま}、{着|つ}くところだ。 // {今|いま}、{着|つ}いた{所|ところ}はどこだ。 // {今|いま}、{着|つ}けたことがある。
-だって、{好|す}きなんだもん。 // Es que me gusta. // だって、{好|す}きなのだもの。 // だって、{好|す}きなものだ。 // だから、{好|す}きなものを{選|えら}んだ。 // だって、{好|す}きではないもの。
-{俺|おれ}んとこ、{来|く}る？ // ¿Te vienes a mi casa? // {俺|おれ}のところに{来|く}る？ // {俺|おれ}のことが{気|き}になる？ // {俺|おれ}のとなりに{座|すわ}る？ // {俺|おれ}といっしょに{行|い}く？
#〜っす // 〜です // 3 // です rapidísimo, entre jóvenes y de menor a mayor. Es informal: tú no lo uses en el trabajo.
-それ、{自分|じぶん}のっす。 // Eso es mío. // それは、{自分|じぶん}のです。 // それは、{自分|じぶん}でします。 // それは、{自分|じぶん}ですか。 // それは、{自分|じぶん}のではありません。
-いや、まだっす。 // No, todavía no. // いいえ、まだです。 // いいえ、もうです。 // はい、まだします。 // いいえ、またです。
-{先輩|せんぱい}、すごいっすね。 // ¡Eres increíble! (a alguien con más experiencia) // {先輩|せんぱい}、すごいですね。 // {先輩|せんぱい}、すごくないですね。 // {先輩|せんぱい}、すごいそうですね。 // {先輩|せんぱい}は、すごかったですね。
#〜りゃ・〜きゃ // 〜れば・〜けば // 4 // El condicional se funde: 〜れば → りゃ, 〜けば → きゃ, 〜ければ → けりゃ.
-やりゃできるじゃないか。 // ¡Si te pones, puedes! // やればできるではないか。 // やってもできないではないか。 // やらないとできないではないか。 // やりたくてもできないではないか。
-{聞|き}きゃわかるだろ。 // Si preguntas, lo sabrás. // {聞|き}けばわかるだろう。 // {聞|き}いてもわからないだろう。 // {聞|き}かなくてもわかるだろう。 // {聞|き}いたからわかるのだろう。
-{安|やす}けりゃいいってもんじゃない。 // No basta con que sea barato. // {安|やす}ければいいというものではない。 // {安|やす}くないものはよくない。 // {安|やす}ければ{安|やす}いほどいい。 // {安|やす}いものがいいと{言|い}っていた。
#〜にゃ・こりゃ // 〜には・これは // 4 // は se pega a lo anterior: には → にゃ, これは → こりゃ, それは → そりゃ.
-そりゃそうだ。 // Claro, es lógico. // それはそうだ。 // それでそうだ。 // それもそうだろうか。 // それはどうだ。
-こりゃ{参|まい}ったな。 // Vaya, estamos apañados. // これは{参|まい}ったな。 // これから{参|まい}るな。 // これで{参|まい}ったか。 // ここに{参|まい}ったな。
-{俺|おれ}にゃ{無理|むり}だよ。 // Para mí es imposible. // {俺|おれ}には{無理|むり}だよ。 // {俺|おれ}なら{無理|むり}ではないよ。 // {俺|おれ}と{無理|むり}をするよ。 // {俺|おれ}のは{無理|むり}だよ。
#〜ってもん・〜ってのは // 〜というもの・〜というのは // 4 // という desaparece dentro de って: ってもんだ, ってのは, ってことは.
-それが{人生|じんせい}ってもんだ。 // Así es la vida. // それが{人生|じんせい}というものだ。 // それが{人生|じんせい}だと{言|い}ったものだ。 // それは{人生|じんせい}のものだ。 // それでも{人生|じんせい}を{持|も}つものだ。
-{友達|ともだち}ってのは、ありがたいね。 // Qué suerte tener amigos. // {友達|ともだち}というのは、ありがたいね。 // {友達|ともだち}が{言|い}うのは、ありがたいね。 // {友達|ともだち}になるのは、ありがたいね。 // {友達|ともだち}だけが、ありがたいね。
-ってことは、もう{終|お}わり？ // O sea, ¿que ya se ha acabado? // ということは、もう{終|お}わり？ // そんなことが、もう{終|お}わり？ // と{言|い}ったら、もう{終|お}わり？ // というのに、もう{終|お}わり？
#〜ねえ // 〜ない・〜い // 4 // Habla ruda: ない → ねえ, すごい → すげえ, うまい → うめえ. Entiéndelo, pero no lo uses con desconocidos.
-すげえうめえ！ // ¡Está de muerte! // すごくうまい！ // すごくうるさい！ // すこしうまい！ // すごくうれしい！
-{金|かね}がねえんだよ。 // Es que no tengo un duro. // {金|かね}がないのだよ。 // {金|かね}がいるのだよ。 // {金|かね}があるのだよ。 // {金|かね}ではないのだよ。
-{知|し}らねえよ、そんなの。 // Y yo qué sé. // {知|し}らないよ、そんなことは。 // {知|し}らせないよ、そんなことは。 // {知|し}っているよ、そんなことは。 // {知|し}りたいよ、そんなことは。
#〜ん（否定） // 〜ない // 5 // La ん negativa antigua sigue viva en mayores, dialectos y frases hechas: 言わん, 知らん, ならん.
-{言|い}わんでもわかる。 // No hace falta que lo digas. // {言|い}わなくてもわかる。 // {言|い}ってもわからない。 // {言|い}わないとわからない。 // {言|い}ったらわかる。
-そんなことは{知|し}らん。 // De eso no sé nada. // そんなことは{知|し}らない。 // そんなことは{知|し}っている。 // そんなことを{知|し}らせる。 // そんなことが{知|し}りたい。
-{行|い}かんことには{始|はじ}まらん。 // Si no vamos, no hay nada que hacer. // {行|い}かないことには{始|はじ}まらない。 // {行|い}ったことには{始|はじ}まる。 // {行|い}くことが{始|はじ}まった。 // {行|い}かないことが{始|はじ}まりだ。
#〜っちゃ・〜ったら // 〜と{言|い}えば・〜といったら // 5 // Con と言う fundido: いいっちゃいい «bien, lo que se dice bien…», ったら para quejarse de alguien.
-{安|やす}いっちゃ{安|やす}いけどね。 // Barato, lo que se dice barato, sí es… // {安|やす}いと{言|い}えば{安|やす}いけどね。 // {安|やす}いと{言|い}っても{高|たか}いけどね。 // {安|やす}くては{安|やす}っぽいけどね。 // {安|やす}いと{言|い}っていたけどね。
-お{父|とう}さんったら、また{忘|わす}れてる。 // Este papá, ya se ha vuelto a olvidar. // お{父|とう}さんといったら、また{忘|わす}れている。 // お{父|とう}さんだったら、また{忘|わす}れている。 // お{父|とう}さんに{言|い}ったら、また{忘|わす}れている。 // お{父|とう}さんだけが、また{忘|わす}れている。
-{嫌|いや}だったら{嫌|いや}だ。 // ¡He dicho que no y es que no! // {嫌|いや}だと{言|い}ったら{嫌|いや}だ。 // {嫌|いや}な{時|とき}は{嫌|いや}だと{言|い}え。 // {嫌|いや}だったのが{嫌|いや}だ。 // {嫌|いや}なら、やめてもいい。
`;
const OIDO = [], CORTAS = [];
{
  let lvl = 1, t;
  for (const l of OIDO_TEXT.trim().split('\n')) {
    if (l[0] === '@') { lvl = +l.slice(1); continue; }
    const p = l.replace(/^[#?]/, '').split(' // ');
    if (l[0] === '#') OIDO.push(t = { id: `R${lvl}_${OIDO.filter(o => o.lvl === lvl).length + 1}`, lvl, place: p[0], es: p[1], sit: p[2], ls: [], qs: [], real: 1 });
    else if (l[0] === '?') t.qs.push({ q: p[0], o: p.slice(1, 5), why: p[5] });
    else { const m = p[0].match(/^([^:{]+): (.*)$/); t.ls.push({ who: m[1], vo: '~' + m[1], jp: m[2], es: p[1], cut: p[2] ? p[2].split('; ').map(x => x.split('＝')) : [] }); }
  }
  let g;
  for (const l of CORTAS_TEXT.trim().split('\n')) {
    const p = l.slice(1).split(' // ');
    if (l[0] === '#') CORTAS.push(g = { k: p[0], full: p[1], lvl: +p[2], es: p[3], l: [] });
    // la voz va con lo que se dice: el habla ruda y 俺, con voz de hombre
    else { const n = CORTAS.length + g.l.length, rude = /俺|ねえ|知らん|だろ|無理|参|っす|じゃないか/.test(p[0]); g.l.push({ jp: p[0], es: p[1], o: p.slice(2, 6), who: (rude ? ['Takumi', 'Compañero', 'Colega'] : ['Yumi', 'Ken', 'Amiga', 'Amigo', 'Compañera'])[n % (rude ? 3 : 5)] }); }
  }
}
// lo que hay que grabar: [quién, japonés, nivel]. La clave lleva ~ delante: es la toma a velocidad natural
const oidoLines = () => [...OIDO.flatMap(t => t.ls.map(l => [l.who, l.jp, t.lvl])), ...CORTAS.flatMap(g => g.l.flatMap(x => [[x.who, x.jp, g.lvl], [x.who, x.o[0], g.lvl]]))];
