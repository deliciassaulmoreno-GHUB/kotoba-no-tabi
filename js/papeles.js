'use strict';
// ============================================================
//  LEER COSAS REALES: papeles, carteles y pantallas como los que se encuentran en Japón (se dibujan en js/reales.js)
//  @nivel · #formato // título // en español // situación
//  = titular · - línea · . letra pequeña · ! aviso destacado · | fila | de | tabla (la primera es la cabecera)
//  $ izquierda | derecha (precios, datos) · _ casilla | valor (formularios) · > quién: mensaje · < mensaje propio
//  Todas terminan en « // traducción». + palabra // español
//  ?pregunta // correcta // mala // mala // mala // explicación
//  Marcas, empresas y teléfonos inventados. Añadir siempre al final de cada nivel: el orden da el identificador guardado.
// ============================================================
const PAPELES_TEXT = `
@1
#carta // カフェの メニュー // La carta de una cafetería // Entras en una cafetería con 700 yenes. Son las diez de la mañana.
= カフェ ひだまり // Café Hidamari
$ コーヒー | 400{円|えん} // Café, 400 yenes
$ {紅茶|こうちゃ} | 450{円|えん} // Té, 450 yenes
$ オレンジジュース | 500{円|えん} // Zumo de naranja, 500 yenes
$ チーズケーキ | 480{円|えん} // Tarta de queso, 480 yenes
! モーニングセット 650{円|えん}（11{時|じ}まで） // Menú de desayuno, 650 yenes (hasta las 11)
- トースト・{卵|たまご}・コーヒー // Tostada, huevo y café
. おかわりは {半額|はんがく}です。 // La segunda taza, a mitad de precio.
+ セット // menú, conjunto
+ {半額|はんがく} // mitad de precio
+ 〜まで // hasta
?Tienes hambre y quieres café. ¿Qué puedes pagar? // El menú de desayuno // Café y tarta de queso // Té y tarta de queso // Zumo y tarta de queso // El モーニングセット cuesta 650 yenes y se sirve hasta las 11. Las otras combinaciones pasan de 700.
?¿Cuánto cuesta la segunda taza de café? // 200 yenes // 400 yenes // Nada, es gratis // 100 yenes // おかわり es repetir, y 半額 es la mitad: 400 ÷ 2 = 200.
#cartel // お{店|みせ}の {時間|じかん} // El horario de una tienda // Es miércoles y quieres comprar un libro. Encuentras este cartel en la puerta.
= {本|ほん}の もり // Librería Hon no Mori
$ {月|げつ}〜{金|きん} | 10:00〜20:00 // De lunes a viernes, de 10 a 20
$ {土|ど}・{日|にち} | 10:00〜18:00 // Sábados y domingos, de 10 a 18
! {水曜日|すいようび}は {休|やす}みです // Cerrado los miércoles
. {駅前|えきまえ}の {店|みせ}は {毎日|まいにち} {開|あ}いて います。 // La tienda de delante de la estación abre todos los días.
+ {休|やす}み // cerrado, día de descanso
+ {毎日|まいにち} // todos los días
+ {駅前|えきまえ} // delante de la estación
?¿Qué puedes hacer hoy, miércoles? // Ir a la tienda de la estación // Esperar hasta las diez // Volver antes de las ocho // Entrar ahora mismo // 水曜日は休み: hoy cierra, pero la tienda de 駅前 abre 毎日.
?¿Hasta qué hora abre los sábados? // Hasta las seis // Hasta las ocho // Hasta las diez // No abre // 土・日 = sábado y domingo: de 10:00 a 18:00.
#chat // ゆみさんの メッセージ // Un mensaje de Yumi // Yumi te escribe para quedar mañana.
> ゆみ: {明日|あした}、{映画|えいが}を {見|み}ませんか？ // ¿Vemos una película mañana?
< いいですね！{何時|なんじ}ですか？ // ¡Qué bien! ¿A qué hora?
> ゆみ: {映画|えいが}は {三時|さんじ}からです。 // La película empieza a las tres.
> ゆみ: {二時半|にじはん}に {駅|えき}の {北口|きたぐち}で {会|あ}いましょう！ // ¡Quedemos a las dos y media en la salida norte de la estación!
< わかりました！ // ¡De acuerdo!
> ゆみ: あ、{雨|あめ}ですから、{傘|かさ}を {忘|わす}れないで くださいね。 // Ah, va a llover: no te olvides el paraguas.
+ {北口|きたぐち} // salida norte
+ {忘|わす}れないで ください // no te olvides
+ {傘|かさ} // paraguas
?¿Dónde y cuándo tienes que estar? // A las 14:30 en la salida norte // A las 15:00 en la salida norte // A las 14:30 en el cine // A las 15:00 en el cine // 二時半 = las dos y media; 北口 = salida norte. A las tres empieza la película.
?¿Qué debes llevar? // Un paraguas // Las entradas // Algo de comer // Un abrigo // 傘を忘れないで = no te olvides el paraguas.
#cartel // {公園|こうえん}の ルール // Las normas del parque // Vas al parque con tu perro, una pelota y un bocadillo.
= みどり{公園|こうえん} // Parque Midori
- ○ {犬|いぬ}と {散歩|さんぽ}が できます。 // Se puede pasear con perros.
- ○ {食|た}べ{物|もの}を {食|た}べても いいです。 // Se puede comer.
! × ボールで {遊|あそ}ばないで ください。 // No jueguen con pelotas.
! × {花|はな}を {取|と}らないで ください。 // No cojan flores.
. ごみは {家|いえ}に {持|も}って {帰|かえ}りましょう。 // Llévese la basura a casa.
+ {散歩|さんぽ} // paseo
+ {遊|あそ}ぶ // jugar
+ ごみ // basura
?¿Qué no puedes hacer aquí? // Jugar con la pelota // Pasear al perro // Comerte el bocadillo // Sentarte a descansar // ボールで遊ばないでください = no jugar con pelotas. El perro y la comida llevan un ○.
?Has terminado de comer. ¿Qué haces con el papel? // Llevármelo a casa // Tirarlo en una papelera del parque // Dárselo al guarda // Dejarlo en el banco // 家に持って帰りましょう: en muchos parques de Japón no hay papeleras.
#recibo // コンビニの レシート // El recibo de un konbini // Miras el recibo de lo que acabas de comprar.
= コンビニ ほし // Konbini Hoshi
- 4{月|がつ}{8日|ようか}（{火|か}） 8:15 // Martes 8 de abril, 8:15
$ おにぎり 2{個|こ} | 300{円|えん} // 2 onigiri, 300 yenes
$ お{茶|ちゃ} | 150{円|えん} // Té, 150 yenes
$ {袋|ふくろ} | 5{円|えん} // Bolsa, 5 yenes
$ {合計|ごうけい} | 455{円|えん} // Total, 455 yenes
$ お{預|あず}かり | 500{円|えん} // Entregado, 500 yenes
$ お{釣|つ}り | 45{円|えん} // Cambio, 45 yenes
+ {合計|ごうけい} // total
+ お{釣|つ}り // cambio, vuelta
+ 〜{個|こ} // contador de cosas pequeñas
?¿Cuánto dinero te tienen que devolver? // 45 yenes // 455 yenes // 500 yenes // 5 yenes // お釣り es el cambio: 500 − 455 = 45.
?¿Cuánto cuesta un onigiri? // 150 yenes // 300 yenes // 100 yenes // 455 yenes // おにぎり2個 = dos onigiri por 300 yenes.
#billete // {新幹線|しんかんせん}の {切符|きっぷ} // Un billete de tren bala // Tienes este billete en la mano y buscas tu sitio.
= {東京|とうきょう} → {京都|きょうと} // Tokio → Kioto
- 5{月|がつ}{10日|とおか} // 10 de mayo
$ {出発|しゅっぱつ} | 9:00 // Salida, 9:00
$ {到着|とうちゃく} | 11:15 // Llegada, 11:15
$ 7{号車|ごうしゃ} | 12{番|ばん} E{席|せき} // Coche 7, asiento 12E
! {指定席|していせき} // Asiento reservado
. {飲|の}み{物|もの}は 6{号車|ごうしゃ}の {前|まえ}で {買|か}えます。 // Se pueden comprar bebidas delante del coche 6.
+ {出発|しゅっぱつ} // salida
+ {到着|とうちゃく} // llegada
+ 〜{号車|ごうしゃ} // coche número…
?¿A qué coche subes? // Al 7 // Al 12 // Al 6 // Al 9 // 7号車 es el coche y 12番E席, el asiento.
?¿A qué hora llegas a Kioto? // A las 11:15 // A las 9:00 // A las 10:05 // A las 12:00 // 到着 = llegada. 出発 (9:00) es la salida.
#tabla // {日本語|にほんご}の クラス // Los horarios de las clases // Estás empezando y solo tienes libres las mañanas.
= {日本語|にほんご} クラス（4{月|がつ}） // Clases de japonés (abril)
| クラス | {曜日|ようび} | {時間|じかん} // Clase, día, hora
| {初級|しょきゅう}A | {月|げつ}・{木|もく} | 10:00〜11:30 // Inicial A: lunes y jueves, 10:00–11:30
| {初級|しょきゅう}B | {火|か}・{金|きん} | 19:00〜20:30 // Inicial B: martes y viernes, 19:00–20:30
| {中級|ちゅうきゅう} | {水|すい} | 10:00〜12:00 // Intermedio: miércoles, 10:00–12:00
. {初|はじ}めての {日|ひ}は {本|ほん}が いりません。 // El primer día no hace falta el libro.
+ {初級|しょきゅう} // nivel inicial
+ {中級|ちゅうきゅう} // nivel intermedio
+ {曜日|ようび} // día de la semana
?¿Qué clase te conviene? // Inicial A // Inicial B // Intermedio // Ninguna // 初級 es el nivel inicial, y A es la única de mañana: lunes y jueves a las 10.
?¿Qué pasa el primer día? // No hace falta llevar libro // Hay que pagar // La clase termina antes // Hay un examen // 初めての日は本がいりません = el primer día no se necesita el libro.
#etiqueta // おにぎりの {種類|しゅるい} // Etiquetas de onigiri // En la tienda. No comes pescado.
= おにぎり // Onigiri
$ {鮭|さけ} | 160{円|えん} // Salmón, 160 yenes
$ {梅|うめ} | 130{円|えん} // Ciruela encurtida, 130 yenes
$ ツナマヨ | 150{円|えん} // Atún con mayonesa, 150 yenes
$ {焼|や}き{肉|にく} | 190{円|えん} // Carne a la parrilla, 190 yenes
! {今日|きょう}は {全部|ぜんぶ} 100{円|えん}！ // ¡Hoy, todos a 100 yenes!
. {今日|きょう} {食|た}べて ください。 // Consumir hoy.
+ {鮭|さけ} // salmón
+ {梅|うめ} // ciruela japonesa
+ {全部|ぜんぶ} // todo
?¿Cuáles puedes comer? // El de ciruela y el de carne // El de salmón y el de ciruela // El de atún y el de carne // Solo el de carne // 鮭 es salmón y ツナ, atún. Quedan 梅 (ciruela) y 焼き肉 (carne).
?Compras tres. ¿Cuánto pagas hoy? // 300 yenes // 450 yenes // 480 yenes // 100 yenes // 今日は全部100円: hoy cada uno cuesta 100.
#folleto // {動物園|どうぶつえん}の {入|い}り{口|ぐち} // La entrada del zoo // Vais dos adultos y una niña de diez años. Es lunes.
= さくら{動物園|どうぶつえん} // Zoo Sakura
$ {大人|おとな} | 600{円|えん} // Adultos, 600 yenes
$ {子|こ}ども（6〜12{歳|さい}） | 200{円|えん} // Niños de 6 a 12 años, 200 yenes
$ 5{歳|さい}まで | {無料|むりょう} // Hasta 5 años, gratis
- 9:30〜17:00（{入園|にゅうえん}は 16:00まで） // De 9:30 a 17:00 (entrada hasta las 16:00)
! パンダは {月曜日|げつようび}、{見|み}る ことが できません。 // Los lunes no se puede ver el panda.
+ {大人|おとな} // adulto
+ {無料|むりょう} // gratis
+ {見|み}る ことが できます // se puede ver
?¿Cuánto pagáis en total? // 1.400 yenes // 1.200 yenes // 1.800 yenes // 800 yenes // Dos adultos (1.200) y una niña de 6 a 12 años (200).
?¿Qué no podréis hacer hoy? // Ver el panda // Entrar por la mañana // Comprar entradas // Quedaros hasta las cinco // Los lunes (月曜日) no se ve el panda.
#nota // {冷蔵庫|れいぞうこ}の メモ // Una nota en la nevera // Vuelves a casa a las seis. Tu compañera de piso ha dejado una nota.
- アナさんへ // Para Ana
- {今日|きょう}は {仕事|しごと}で {遅|おそ}く なります。 // Hoy llegaré tarde por el trabajo.
- カレーが {冷蔵庫|れいぞうこ}に あります。{食|た}べて ください。 // Hay curry en la nevera. Cómetelo.
- でも、ケーキは {食|た}べないで ください！ // ¡Pero no te comas la tarta!
- {明日|あした} {友達|ともだち}の {誕生日|たんじょうび}です。 // Mañana es el cumpleaños de una amiga.
- マイ // Mai
+ {冷蔵庫|れいぞうこ} // nevera
+ {遅|おそ}く なる // hacerse tarde
+ {誕生日|たんじょうび} // cumpleaños
?¿Qué puedes cenar? // El curry // La tarta // El curry y la tarta // Nada, hay que esperarla // カレー… 食べてください, pero ケーキは食べないでください.
?¿Para quién es la tarta? // Para una amiga de Mai // Para ti // Para Mai // Para el trabajo // 明日友達の誕生日です: mañana es el cumpleaños de una amiga.
@2
#tabla // ごみの カレンダー // El calendario de la basura // Es jueves por la noche. Tienes botellas de plástico y restos de comida.
= ごみの {出|だ}し{方|かた} // Cómo sacar la basura
| {曜日|ようび} | ごみの {種類|しゅるい} // Día, tipo de basura
| {月|げつ}・{木|もく} | {燃|も}えるごみ // Lunes y jueves: basura que se quema
| {水|すい} | びん・{缶|かん} // Miércoles: vidrio y latas
| {金|きん} | ペットボトル // Viernes: botellas de plástico
! {朝|あさ} 8{時|じ}までに {出|だ}して ください。 // Sáquela antes de las 8 de la mañana.
. {夜|よる}の {間|あいだ}に {出|だ}しては いけません。 // No está permitido sacarla por la noche.
+ {燃|も}えるごみ // basura orgánica, que se quema
+ {缶|かん} // lata
+ {出|だ}す // sacar
?¿Qué haces con las botellas? // Sacarlas mañana antes de las 8 // Sacarlas ahora mismo // Guardarlas hasta el miércoles // Tirarlas con la comida // ペットボトル es los viernes (金), por la mañana y no la noche anterior.
?¿Cuándo sale la comida? // El lunes por la mañana // Mañana por la mañana // El miércoles por la mañana // Esta noche // Los restos son 燃えるごみ: lunes y jueves. El jueves por la mañana ya pasó.
#papel // {荷物|にもつ}の お{知|し}らせ // Aviso de paquete // Al volver a casa encuentras este papel en el buzón. Son las siete de la tarde.
= ご{不在|ふざい}{連絡票|れんらくひょう} // Aviso de ausencia
- お{荷物|にもつ}を {届|とど}けに {来|き}ましたが、お{留守|るす}でした。 // Hemos venido a entregar un paquete, pero no había nadie.
$ {来|き}た {時間|じかん} | 14:20 // Hora de la visita, 14:20
$ {送|おく}った {人|ひと} | {田中|たなか} {様|さま} // Remitente: Sr./Sra. Tanaka
$ {種類|しゅるい} | {冷蔵|れいぞう} // Tipo: refrigerado
! {今日|きょう} もう{一度|いちど} {届|とど}けて ほしい {方|かた}は、20{時|じ}までに お{電話|でんわ}ください。 // Si quiere que volvamos hoy, llame antes de las 20 h.
- {営業所|えいぎょうしょ}で {受|う}け{取|と}る {場合|ばあい}は、{身分証|みぶんしょう}を お{持|も}ち ください。 // Si lo recoge en la oficina, traiga un documento de identidad.
. {冷蔵|れいぞう}の お{荷物|にもつ}は {三日間|みっかかん} {預|あず}かります。 // Los paquetes refrigerados se guardan tres días.
+ {留守|るす} // ausente de casa
+ {届|とど}ける // entregar
+ {身分証|みぶんしょう} // documento de identidad
?Quieres el paquete hoy en casa. ¿Qué haces? // Llamar antes de las ocho // Esperar sin hacer nada // Llamar mañana por la mañana // Ir a casa de Tanaka // 今日もう一度届けてほしい方は、20時までにお電話ください.
?Si vas a buscarlo tú, ¿qué necesitas? // Un documento de identidad // Dinero para el envío // La firma de Tanaka // Una bolsa fría // 営業所で受け取る場合は、身分証をお持ちください.
#papel // お{薬|くすり}の {袋|ふくろ} // La bolsa de las medicinas // Vienes del médico y vas a cenar.
= お{薬|くすり} アナ {様|さま} // Medicinas de Ana
$ {白|しろ}い {薬|くすり}（かぜ） | 1{日|にち}3{回|かい} // Pastilla blanca (resfriado): 3 veces al día
- {食事|しょくじ}の {後|あと}に {一|ひと}つ {飲|の}んで ください。 // Tome una después de cada comida.
$ {赤|あか}い {薬|くすり}（{熱|ねつ}） | 38.5{度|ど}より {高|たか}い とき // Pastilla roja (fiebre): cuando pase de 38,5
- {次|つぎ}に {飲|の}むまで 6{時間|じかん} {待|ま}って ください。 // Espere 6 horas hasta la siguiente toma.
! {眠|ねむ}く なりますから、{運転|うんてん}しないで ください。 // Da sueño: no conduzca.
. {全部|ぜんぶ}で {五日分|いつかぶん}です。 // En total, para cinco días.
+ {食事|しょくじ}の {後|あと} // después de comer
+ {熱|ねつ} // fiebre
+ {運転|うんてん} // conducir
?Tienes 37 grados. ¿Qué tomas esta noche? // Una pastilla blanca después de cenar // Una pastilla roja antes de cenar // Una de cada // Una pastilla blanca antes de cenar // La blanca va tras cada comida (食事の後). La roja, solo con más de 38,5.
?¿Qué no debes hacer? // Conducir // Trabajar // Beber agua // Dormir la siesta // 眠くなりますから、運転しないでください.
#cartel // ゲストハウスの ルール // Las normas del hostal // Llegas a un hostal a las nueve de la noche y quieres ducharte.
= みんなの {宿|やど} // Hostal Minna no Yado
- {玄関|げんかん}で {靴|くつ}を {脱|ぬ}いで ください。 // Quítese los zapatos en la entrada.
$ シャワー | 6:00〜10:00・16:00〜23:00 // Ducha: de 6 a 10 y de 16 a 23
$ {台所|だいどころ} | 22:00まで // Cocina: hasta las 22
- 23{時|じ}を {過|す}ぎたら、{静|しず}かに して ください。 // A partir de las 23, guarde silencio.
! {鍵|かぎ}を なくしたら、2,000{円|えん} {払|はら}わなければ なりません。 // Si pierde la llave, deberá pagar 2.000 yenes.
. タオルは {受付|うけつけ}で {借|か}りられます（100{円|えん}）。 // En recepción se alquilan toallas (100 yenes).
+ {玄関|げんかん} // entrada, recibidor
+ {脱|ぬ}ぐ // quitarse (ropa, zapatos)
+ {受付|うけつけ} // recepción
?No tienes toalla. ¿Qué haces? // Alquilar una en recepción // Esperar a las 23 h // Comprar una por 2.000 yenes // Ducharte mañana a las once // タオルは受付で借りられます(100円). La ducha está abierta hasta las 23.
?¿Hasta cuándo puedes cocinar? // Hasta las diez // Hasta las once // Hasta las nueve // Toda la noche // 台所 22:00まで. Las 23 h son para la ducha y el silencio.
#formulario // {図書館|としょかん}の カード // El carné de la biblioteca // Te llamas Ana García y vives en Tokio. Rellenas la solicitud.
= {図書館|としょかん}カード {申込書|もうしこみしょ} // Solicitud del carné de biblioteca
_ ① {名前|なまえ}（カタカナ） | ＿＿＿＿ // ① Nombre (en katakana)
_ ② {生年月日|せいねんがっぴ} | ＿＿{年|ねん}＿{月|がつ}＿{日|にち} // ② Fecha de nacimiento
_ ③ {住所|じゅうしょ} | ＿＿＿＿ // ③ Dirección
_ ④ {電話番号|でんわばんごう} | ＿＿＿＿ // ④ Número de teléfono
_ ⑤ {仕事|しごと} | {会社員|かいしゃいん}・{学生|がくせい}・その{他|た} // ⑤ Trabajo: empleado, estudiante, otros
! {黒|くろ}い ペンで {書|か}いて ください。 // Escriba con bolígrafo negro.
. {本|ほん}は {一人|ひとり} 5{冊|さつ}まで、{二週間|にしゅうかん} {借|か}りられます。 // Se pueden sacar hasta 5 libros por persona durante dos semanas.
+ {生年月日|せいねんがっぴ} // fecha de nacimiento
+ {住所|じゅうしょ} // dirección
+ その{他|た} // otros
?¿Dónde escribes cuándo naciste? // En ② // En ① // En ③ // En ④ // 生年月日 = año, mes y día de nacimiento. Aparece en casi todos los formularios.
?Sacas tres libros hoy. ¿Cuántos más podrías llevarte? // Dos // Cinco // Ninguno // Tres // 一人5冊まで: hasta cinco por persona.
#tabla // バスの {時刻表|じこくひょう} // El horario del autobús // Es domingo, son las 9:20 y quieres ir al hospital.
= さくら{町|まち} バス{停|てい} // Parada Sakura-machi
| {時|じ} | {平日|へいじつ} | {土日|どにち}・{祝日|しゅくじつ} // Hora, laborables, fines de semana y festivos
| 8 | 05 20 35 50 | 10 40 // 8 h
| 9 | 05 25 45 | 10 {病|びょう}40 // 9 h
| 10 | 05 35 | {病|びょう}10 // 10 h
- 「{病|びょう}」の バスは {病院|びょういん}の {前|まえ}に {止|と}まります。 // Los autobuses con «病» paran delante del hospital.
. ほかの バスは {駅|えき}まで {行|い}きます。 // Los demás van hasta la estación.
+ {平日|へいじつ} // días laborables
+ {祝日|しゅくじつ} // festivo
+ {止|と}まる // parar
?¿Qué autobús coges? // El de las 9:40 // El de las 9:25 // El de las 9:45 // El de las 10:10 // El domingo se mira 土日・祝日. El primero con 病 después de las 9:20 es el de las 9:40.
?¿Adónde van los autobuses sin marca? // A la estación // Al hospital // Al centro comercial // A ninguna parte los domingos // ほかのバスは駅まで行きます.
#chat // アルバイトの グループ // El grupo del trabajo // Trabajas en una cafetería los sábados. Tu encargada escribe al grupo.
> {店長|てんちょう}: すみません、{土曜日|どようび}に {山田|やまだ}さんが {休|やす}む ことに なりました。 // Perdonad, Yamada no podrá venir el sábado.
> {店長|てんちょう}: 9{時|じ}から 13{時|じ}まで {働|はたら}ける {人|ひと}は いませんか。 // ¿Hay alguien que pueda trabajar de 9 a 13?
> リン: {午後|ごご}なら {働|はたら}けますが、{朝|あさ}は {学校|がっこう}が あります。 // Por la tarde sí podría, pero por la mañana tengo clase.
> ケン: {僕|ぼく}が {行|い}きます！でも、10{時|じ}からでも いいですか。 // ¡Voy yo! Pero ¿puede ser desde las 10?
> {店長|てんちょう}: {助|たす}かります！では、アナさん、{一時間|いちじかん} {早|はや}く {来|き}て もらえますか。 // ¡Me salvas! Entonces, Ana, ¿puedes venir una hora antes?
< はい、{大丈夫|だいじょうぶ}です。9{時|じ}に {行|い}きます。 // Sí, sin problema. Iré a las 9.
+ {店長|てんちょう} // encargado de la tienda
+ 〜ことに なりました // se ha decidido que…, ha resultado que…
+ {助|たす}かります // me salvas, me viene muy bien
?¿Quién sustituye a Yamada desde las 10? // Ken // Lin // Tú // La encargada // ケン: 僕が行きます！でも、10時からでもいいですか.
?¿A qué hora entrabas tú normalmente? // A las 10 // A las 9 // A las 13 // A las 8 // Te piden venir 一時間早く (una hora antes) y contestas que irás a las 9.
#etiqueta // カップラーメンの {作|つく}り{方|かた} // Cómo se prepara un ramen instantáneo // Tienes hambre y abres un ramen de vaso.
= {塩|しお}ラーメン // Ramen de sal
- ① ふたを {半分|はんぶん}まで {開|あ}けます。 // ① Abra la tapa hasta la mitad.
- ② {粉|こな}の スープを {入|い}れて、お{湯|ゆ}を {線|せん}まで {入|い}れます。 // ② Eche la sopa en polvo y agua caliente hasta la línea.
- ③ ふたを して、3{分|ぷん} {待|ま}ちます。 // ③ Tape y espere 3 minutos.
- ④ {食|た}べる {前|まえ}に、{油|あぶら}の {袋|ふくろ}を {入|い}れて ください。 // ④ Antes de comer, añada el sobre de aceite.
! {電子|でんし}レンジに {入|い}れないで ください。 // No lo meta en el microondas.
. {卵|たまご}・{小麦|こむぎ}・えびを {使|つか}って います。 // Contiene huevo, trigo y gambas.
+ お{湯|ゆ} // agua caliente
+ ふた // tapa
+ {油|あぶら} // aceite
?¿Cuándo se echa el aceite? // Al final, justo antes de comer // Antes del agua // Con la sopa en polvo // Mientras esperas los 3 minutos // 食べる前に、油の袋を入れてください.
?¿Quién no debería comerlo? // Alguien con alergia a las gambas // Alguien con alergia a la leche // Alguien con alergia a los cacahuetes // Alguien que no come cerdo // La etiqueta nombra 卵, 小麦 y えび: huevo, trigo y gambas.
#carta // ランチの お{知|し}らせ // El menú del mediodía // Sois dos, son las 13:40 de un martes. Lleváis 2.000 yenes.
= {食堂|しょくどう} やまと // Comedor Yamato
! {平日|へいじつ}ランチ 11:30〜14:00 // Menú de laborables, de 11:30 a 14:00
$ A {焼|や}き{魚|ざかな}{定食|ていしょく} | 900{円|えん} // A: menú de pescado a la parrilla, 900 yenes
$ B から{揚|あ}げ{定食|ていしょく} | 850{円|えん} // B: menú de pollo frito, 850 yenes
$ C {野菜|やさい}カレー | 750{円|えん} // C: curry de verduras, 750 yenes
- {全部|ぜんぶ} ご{飯|はん}と みそ{汁|しる}が {付|つ}きます。ご{飯|はん}の おかわりは {無料|むりょう}です。 // Todos llevan arroz y sopa de miso. Repetir arroz es gratis.
- +150{円|えん}で コーヒーか デザートを {選|えら}べます。 // Por 150 yenes más puede elegir café o postre.
. Aは 1{日|にち} 10{食|しょく}だけです。なくなったら {終|お}わりです。 // Del A solo hay 10 al día, hasta agotarse.
+ {定食|ていしょく} // menú con arroz y sopa
+ {付|つ}く // venir incluido
+ {選|えら}ぶ // elegir
?¿Qué podéis pedir con 2.000 yenes? // Un B y un C, los dos con café // Un A y un B, los dos con café // Dos A, los dos con postre // Dos A, los dos con café y postre // B + C = 1.600, y dos cafés son 300: 1.900 yenes. Las demás opciones pasan de 2.000.
?Pides el A y te dicen que no hay. ¿Por qué? // Solo preparan diez al día // Solo es para fines de semana // Ya han pasado las 14:00 // Hay que reservarlo // Aは1日10食だけです.
#aviso // エレベーターの {工事|こうじ} // Obras en el ascensor // Vives en el sexto piso. El miércoles por la tarde te traen un sofá.
= エレベーター {工事|こうじ}の お{知|し}らせ // Aviso de obras en el ascensor
- {次|つぎ}の {日|ひ}、エレベーターが {使|つか}えなく なります。 // Los siguientes días no se podrá usar el ascensor.
$ 6{月|がつ}{4日|よっか}（{水|すい}） | 9:00〜17:00 // Miércoles 4 de junio, de 9 a 17
$ 6{月|がつ}{5日|いつか}（{木|もく}） | 9:00〜12:00 // Jueves 5 de junio, de 9 a 12
- {工事|こうじ}の {間|あいだ}は {階段|かいだん}を お{使|つか}い ください。 // Durante las obras, usen las escaleras.
! {大|おお}きい {荷物|にもつ}が ある {方|かた}は、{前|まえ}の {日|ひ}までに {管理人|かんりにん}に {言|い}って ください。 // Quien tenga bultos grandes, que avise al conserje como tarde el día anterior.
. うるさく なるかもしれません。すみませんが、よろしく お{願|ねが}いします。 // Puede haber ruido. Disculpen las molestias.
+ {工事|こうじ} // obras
+ {階段|かいだん} // escaleras
+ {管理人|かんりにん} // conserje, administrador
?¿Qué deberías hacer? // Avisar al conserje antes del miércoles // Subirlo en ascensor por la tarde // Avisar al conserje el jueves // Nada, el ascensor funciona por la tarde // El miércoles no funciona hasta las 17. 大きい荷物がある方は、前の日までに管理人に言ってください.
?¿Cuándo se puede usar el ascensor? // El jueves por la tarde // El miércoles a mediodía // El jueves a las diez // El miércoles a las cuatro // El jueves las obras acaban a las 12.
@3
#anuncio // アルバイト{募集|ぼしゅう} // Una oferta de trabajo por horas // Buscas trabajo. Puedes de lunes a viernes por la tarde-noche y nunca has trabajado en un restaurante.
= スタッフ{募集|ぼしゅう}！ {居酒屋|いざかや} まるかつ // ¡Buscamos personal! Taberna Marukatsu
$ {仕事|しごと}{内容|ないよう} | ホール・キッチン // Tareas: sala y cocina
$ {時給|じきゅう} | 1,200{円|えん}（22{時|じ}{以降|いこう} 1,500{円|えん}） // Por hora: 1.200 yenes (desde las 22 h, 1.500)
$ {勤務|きんむ}{時間|じかん} | 17:00〜24:00の{間|あいだ}で4{時間|じかん}{以上|いじょう} // Horario: mínimo 4 horas entre las 17 y las 24
$ {日数|にっすう} | {週|しゅう}{2日|ふつか}から{相談|そうだん}{可|か} // Días: desde 2 por semana, negociable
! {土日|どにち}どちらか{必|かなら}ず{入|はい}れる{方|かた} // Imprescindible trabajar sábado o domingo
- {未経験者|みけいけんしゃ}{歓迎|かんげい}・{食事|しょくじ}{付|つ}き・{交通費|こうつうひ}{支給|しきゅう} // Se aceptan personas sin experiencia, comida incluida, transporte pagado
. {応募|おうぼ}は{電話|でんわ}で（15:00〜17:00）。{履歴書|りれきしょ}は{面接|めんせつ}の{時|とき}にお{持|も}ちください。 // Solicitudes por teléfono (15:00–17:00). Traiga el currículum a la entrevista.
+ {時給|じきゅう} // sueldo por hora
+ {未経験者|みけいけんしゃ} // persona sin experiencia
+ {応募|おうぼ} // solicitud, presentarse
?¿Por qué no te cogerían? // No puedes los fines de semana // No tienes experiencia // Solo puedes por la tarde // Vives lejos // 土日どちらか必ず入れる方: hay que poder sábado o domingo. La experiencia no hace falta (未経験者歓迎).
?¿Cuánto se gana de 20:00 a 24:00? // 5.400 yenes // 4.800 yenes // 6.000 yenes // 5.100 yenes // Dos horas a 1.200 y dos a 1.500 (22時以降).
#web // {電車|でんしゃ}の{運行|うんこう}{情報|じょうほう} // El estado de los trenes // Son las 8:10. Vas a trabajar en la línea Midorigawa y entras a las nueve y media.
= {運行|うんこう}{情報|じょうほう} 8:05{現在|げんざい} // Estado del servicio a las 8:05
$ みどり{川|がわ}{線|せん} | {運転|うんてん}{見合|みあ}わせ // Línea Midorigawa: servicio suspendido
- {大雨|おおあめ}の{影響|えいきょう}で、{全線|ぜんせん}で{運転|うんてん}を{見合|みあ}わせています。 // Por las fuertes lluvias, el servicio está suspendido en toda la línea.
- {運転|うんてん}{再開|さいかい}は10{時頃|じごろ}の{見込|みこ}みです。 // Se prevé reanudarlo hacia las 10.
$ {中央|ちゅうおう}{線|せん} | {一部|いちぶ}{遅延|ちえん} // Línea Chūō: algunos retrasos
$ バス | {平常|へいじょう}どおり // Autobuses: con normalidad
! {振替|ふりかえ}{輸送|ゆそう}を{行|おこな}っています。{定期券|ていきけん}をお{持|も}ちの{方|かた}は、{中央線|ちゅうおうせん}を{追加|ついか}{料金|りょうきん}なしで{利用|りよう}できます。 // Hay transporte alternativo. Con abono, puede usar la línea Chūō sin pagar más.
. {遅延|ちえん}{証明書|しょうめいしょ}はホームページで{発行|はっこう}しています。 // El justificante de retraso se expide en la web.
+ {運転|うんてん}{見合|みあ}わせ // servicio suspendido
+ {見込|みこ}み // previsión
+ {遅延|ちえん}{証明書|しょうめいしょ} // justificante de retraso
?Tienes abono. ¿Qué te conviene? // Ir por la línea Chūō // Esperar en el andén // Comprar otro billete de Midorigawa // Volver a casa: no hay transporte // Tu línea no vuelve hasta las 10. Con 定期券 puedes usar la Chūō sin pagar más.
?Tu jefa quiere una prueba del retraso. ¿Dónde la consigues? // En la web // En el autobús // En la ventanilla, pagando // No existe // 遅延証明書はホームページで発行しています.
#etiqueta // {食品|しょくひん}の{表示|ひょうじ} // Dos fechas distintas // Hoy es 12 de junio. En la nevera tienes un bento y un yogur sin abrir.
= {冷蔵庫|れいぞうこ}の{中|なか} // En la nevera
$ {幕|まく}の{内|うち}{弁当|べんとう} | {消費|しょうひ}{期限|きげん} 6{月|がつ}{10日|とおか} // Bento: consumir antes del 10 de junio
. {期限|きげん}を{過|す}ぎたら{食|た}べないでください。 // No lo coma pasada la fecha.
$ ヨーグルト | {賞味|しょうみ}{期限|きげん} 6{月|がつ}{10日|とおか} // Yogur: consumo preferente hasta el 10 de junio
. {開封前|かいふうまえ}のおいしく{食|た}べられる{期限|きげん}です。{開封後|かいふうご}は{早|はや}めにお{召|め}し{上|あ}がりください。 // Es la fecha hasta la que conserva su sabor sin abrir. Una vez abierto, consúmalo pronto.
! {要|よう}{冷蔵|れいぞう}（10℃{以下|いか}） // Conservar en frío (10 °C o menos)
+ {消費|しょうひ}{期限|きげん} // fecha de caducidad
+ {賞味|しょうみ}{期限|きげん} // consumo preferente
+ {開封|かいふう} // abrir el envase
?¿Qué haces con el bento? // Tirarlo // Comérmelo hoy // Congelarlo // Calentarlo bien y comerlo // 消費期限 es la caducidad: pasada la fecha, no se come.
?¿Y con el yogur? // Puede que esté bien: miro cómo está // Tirarlo sin mirar, es peligroso // Dejarlo fuera de la nevera // Guardarlo un mes más // 賞味期限 solo indica hasta cuándo sabe mejor, si está cerrado y en frío.
#cupon // {割引|わりびき}クーポン // Un cupón de descuento // Sois tres, es sábado y la cuenta sube a 5.000 yenes, con 600 de alcohol.
= {焼|や}き{鳥|とり} とりまる 20%OFFクーポン // Yakitori Torimaru: cupón del 20 %
- {料理|りょうり}{代金|だいきん}から20%{割引|わりびき}いたします。 // 20 % de descuento en la comida.
. ※{飲|の}み{放題|ほうだい}・アルコール{類|るい}は{対象外|たいしょうがい}です。 // No se aplica a la barra libre ni a las bebidas alcohólicas.
. ※{一|ひと}グループにつき{一枚|いちまい}{限|かぎ}り{有効|ゆうこう}。 // Un cupón por grupo.
. ※{金|きん}・{土|ど}・{祝前日|しゅくぜんじつ}はご{利用|りよう}いただけません。 // No válido viernes, sábados ni vísperas de festivo.
. ※{他|ほか}のクーポンとの{併用|へいよう}はできません。 // No acumulable con otros cupones.
! {注文前|ちゅうもんまえ}に{店員|てんいん}にお{見|み}せください。 // Muéstrelo antes de pedir.
+ {対象外|たいしょうがい} // excluido
+ 〜につき // por cada…
+ {併用|へいよう} // usar a la vez
?¿Cuánto os descuentan hoy? // Nada // 1.000 yenes // 880 yenes // 600 yenes // 金・土・祝前日はご利用いただけません: hoy es sábado.
?Volvéis el martes. ¿Cuándo hay que enseñarlo? // Antes de pedir // Al pagar // Al reservar // Al salir // 注文前に店員にお見せください.
#anuncio // {部屋|へや}{探|さが}し // Un piso en alquiler // Tienes un gato y buscas piso por unos 70.000 yenes al mes.
= {南向|みなみむ}き！{駅|えき}{徒歩|とほ}8{分|ぷん} 1K // ¡Orientación sur! A 8 minutos a pie de la estación, estudio con cocina
$ {家賃|やちん} | 65,000{円|えん} // Alquiler, 65.000 yenes
$ {管理費|かんりひ} | {月|つき}5,000{円|えん} // Gastos de comunidad, 5.000 al mes
$ {敷金|しききん}／{礼金|れいきん} | 1か{月|げつ}／なし // Fianza, 1 mes / pago al dueño, no hay
$ {築年数|ちくねんすう} | {築|ちく}25{年|ねん}・2{階|かい} // Antigüedad, 25 años; segundo piso
! ペット{相談|そうだん}{可|か}（{敷金|しききん}1か{月|げつ}{追加|ついか}） // Mascotas, a consultar (un mes más de fianza)
. {楽器|がっき}{不可|ふか}。{洗濯機|せんたくき}{置|お}き{場|ば}は{室内|しつない}です。 // No se admiten instrumentos. Espacio para lavadora en el interior.
+ {家賃|やちん} // alquiler
+ {敷金|しききん} // fianza
+ {礼金|れいきん} // pago al dueño que no se devuelve
?¿Cuánto pagarías cada mes? // 70.000 yenes // 65.000 yenes // 130.000 yenes // 75.000 yenes // 家賃 65.000 + 管理費 5.000.
?Con el gato, ¿cuánta fianza hay que dejar? // Dos meses // Un mes // Ninguna // No aceptan gatos // La fianza es de un mes y con mascota se añade otro: 敷金1か月追加.
#cartel // プールの{利用|りよう}{案内|あんない} // Las normas de la piscina // Vas con tu hijo de ocho años. Llevas un tatuaje pequeño en el hombro.
= {市民|しみん}プール {利用|りよう}{案内|あんない} // Piscina municipal: normas de uso
- {小学|しょうがく}3{年生|ねんせい}{以下|いか}のお{子様|こさま}は、{保護者|ほごしゃ}と{一緒|いっしょ}に{入|はい}ってください。 // Los niños de 3.º de primaria o menos deben entrar con un adulto.
- {水泳帽|すいえいぼう}を{必|かなら}ずかぶってください。 // Es obligatorio llevar gorro.
- {入|い}れ{墨|ずみ}・タトゥーのある{方|かた}は、{長袖|ながそで}の{水着|みずぎ}などで{隠|かく}してください。 // Quien tenga tatuajes debe taparlos, por ejemplo con un bañador de manga larga.
- {一時間|いちじかん}に{一度|いちど}、10{分間|ぷんかん}の{休憩|きゅうけい}があります。{放送|ほうそう}が{流|なが}れたら、プールから{上|あ}がってください。 // Cada hora hay un descanso de 10 minutos. Al oír el aviso, salgan del agua.
! {飛|と}び{込|こ}みは{禁止|きんし}です。 // Prohibido tirarse de cabeza.
. {化粧|けしょう}や{日焼|ひや}け{止|ど}めは{落|お}としてからお{入|はい}りください。 // Quítese el maquillaje y la crema solar antes de entrar.
+ {保護者|ほごしゃ} // adulto responsable
+ {隠|かく}す // tapar, esconder
+ {休憩|きゅうけい} // descanso
?¿Qué haces con el tatuaje? // Taparlo y entrar // Nada, no importa // Irme: no me dejan entrar // Pedir permiso por escrito // 長袖の水着などで隠してください: aquí basta con taparlo.
?Suena un aviso y todos salen del agua. ¿Qué pasa? // Es el descanso de cada hora // Van a cerrar // Hay una emergencia // Empieza una clase // 一時間に一度、10分間の休憩があります.
#correo // ホテルの{予約|よやく}{確認|かくにん} // La confirmación del hotel // Hoy es 18 de agosto. Ya no puedes viajar.
$ {件名|けんめい} | ご{予約|よやく}{確認|かくにん}のお{知|し}らせ // Asunto: confirmación de su reserva
- この{度|たび}はご{予約|よやく}いただき、ありがとうございます。 // Gracias por su reserva.
$ ご{宿泊日|しゅくはくび} | 8{月|がつ}{20日|はつか}〜22{日|にち}（2{泊|はく}） // Estancia: del 20 al 22 de agosto (2 noches)
$ {料金|りょうきん} | 24,000{円|えん}（{朝食|ちょうしょく}{付|つ}き） // Precio: 24.000 yenes con desayuno
- 【キャンセル{料|りょう}】 // Gastos de cancelación
$ {3日前|みっかまえ}まで | {無料|むりょう} // Hasta 3 días antes, gratis
$ {2日前|ふつかまえ}〜{前日|ぜんじつ} | {宿泊|しゅくはく}{料金|りょうきん}の30% // De 2 días antes a la víspera, 30 %
$ {当日|とうじつ}・{連絡|れんらく}なし | 100% // El mismo día o sin avisar, 100 %
. {夕食|ゆうしょく}をご{希望|きぼう}の{方|かた}は、{前日|ぜんじつ}の17{時|じ}までにご{連絡|れんらく}ください。 // Si desea cenar, avise antes de las 17 h de la víspera.
+ {件名|けんめい} // asunto (de un correo)
+ 〜{泊|はく} // noches de estancia
+ {当日|とうじつ} // el mismo día
?Cancelas ahora mismo. ¿Cuánto pagas? // 7.200 yenes // Nada // 24.000 yenes // 12.000 yenes // El 18 son 2日前: el 30 % de 24.000.
?¿Qué incluye el precio? // El desayuno // La cena // El desayuno y la cena // Solo la habitación // 朝食付き. La cena se pide aparte.
#formulario // {病院|びょういん}の{問診票|もんしんひょう} // El cuestionario del médico // Tienes tos desde hace tres días, eres alérgico a la penicilina y no tomas nada.
= {問診票|もんしんひょう} // Cuestionario médico
_ ① {今日|きょう}はどうされましたか | {熱|ねつ}・せき・{頭痛|ずつう}・{腹痛|ふくつう} // ① ¿Qué le ocurre? Fiebre, tos, dolor de cabeza, dolor de barriga
_ ② いつからですか | ＿＿{日前|にちまえ}から // ② ¿Desde cuándo? Desde hace … días
_ ③ {現在|げんざい}{飲|の}んでいる{薬|くすり} | ある（＿＿）・ない // ③ Medicinas que toma: sí / no
_ ④ {薬|くすり}や{食|た}べ{物|もの}のアレルギー | ある（＿＿）・ない // ④ Alergia a medicamentos o alimentos: sí / no
_ ⑤ {今|いま}までに{大|おお}きな{病気|びょうき}や{手術|しゅじゅつ} | ある・ない // ⑤ Enfermedades graves u operaciones: sí / no
! {妊娠中|にんしんちゅう}の{方|かた}は{受付|うけつけ}にお{知|し}らせください。 // Si está embarazada, avise en recepción.
. {太|ふと}い{線|せん}の{中|なか}だけご{記入|きにゅう}ください。 // Rellene solo lo que está dentro de la línea gruesa.
+ せき // tos
+ アレルギー // alergia
+ {記入|きにゅう} // rellenar
?¿Dónde pones lo de la penicilina? // En ④ // En ③ // En ⑤ // En ① // ④ pregunta por alergias a 薬 (medicinas). ③ es lo que tomas ahora.
?¿Qué rodeas en ①? // せき // 熱 // 頭痛 // 腹痛 // せき es tos; 熱, fiebre; 頭痛, dolor de cabeza; 腹痛, dolor de barriga.
#papel // {電気代|でんきだい}のお{知|し}らせ // El recibo de la luz // Pagas en el konbini. Hoy es 3 de octubre.
= {電気|でんき}ご{使用量|しようりょう}のお{知|し}らせ 9{月分|がつぶん} // Consumo eléctrico de septiembre
$ ご{使用|しよう}{期間|きかん} | 8{月|がつ}21{日|にち}〜9{月|がつ}{20日|はつか} // Periodo: del 21 de agosto al 20 de septiembre
$ ご{使用量|しようりょう} | 210kWh（{前月|ぜんげつ}より40kWh{減|げん}） // Consumo: 210 kWh (40 menos que el mes anterior)
$ {請求|せいきゅう}{金額|きんがく} | 6,480{円|えん} // Importe: 6.480 yenes
$ お{支払|しはら}い{期限|きげん} | 10{月|がつ}{10日|とおか} // Fecha límite de pago: 10 de octubre
- {期限|きげん}を{過|す}ぎると、{翌月|よくげつ}に{延滞金|えんたいきん}が{加算|かさん}されます。 // Pasada la fecha, se suma un recargo al mes siguiente.
! {口座|こうざ}{振替|ふりかえ}にすると、{毎月|まいつき}55{円|えん}{割引|わりびき}になります。 // Con domiciliación bancaria, 55 yenes de descuento al mes.
. この{用紙|ようし}はコンビニでお{使|つか}いいただけます。 // Este impreso sirve para pagar en el konbini.
+ {請求|せいきゅう}{金額|きんがく} // importe a pagar
+ {支払|しはら}い{期限|きげん} // fecha límite de pago
+ {口座|こうざ}{振替|ふりかえ} // domiciliación bancaria
?¿Qué tienes que hacer? // Pagar 6.480 yenes antes del 10 de octubre // Pagar 6.480 yenes antes del 20 de septiembre // Nada: ya está pagado // Pagar 6.425 yenes en el konbini // 請求金額 6.480 y お支払い期限 10月10日. El descuento es solo con domiciliación.
?¿Has gastado más o menos que el mes anterior? // Menos // Más // Lo mismo // No lo dice // 前月より40kWh減: 減 indica que baja; 増, que sube.
#aviso // {避難|ひなん}{情報|じょうほう} // Una alerta en el móvil // Vives con tu abuela, que camina despacio, cerca de un río. Llega este aviso.
= 【{警戒|けいかい}レベル3】{高齢者|こうれいしゃ}{等|とう}{避難|ひなん} // Nivel de alerta 3: evacuación de personas mayores y similares
- さくら{川|がわ}の{水位|すいい}が{上|あ}がっています。{川|かわ}の{近|ちか}くには{絶対|ぜったい}に{行|い}かないでください。 // El río Sakura está subiendo. No se acerquen a él bajo ningún concepto.
! {高齢|こうれい}の{方|かた}や{避難|ひなん}に{時間|じかん}のかかる{方|かた}は、{今|いま}すぐ{避難|ひなん}を{始|はじ}めてください。 // Las personas mayores y quienes tarden en desplazarse deben evacuar ya.
- その{他|た}の{方|かた}は、いつでも{避難|ひなん}できるように{準備|じゅんび}をしてください。 // Los demás, prepárense para poder salir en cualquier momento.
$ {避難所|ひなんじょ} | {東|ひがし}{小学校|しょうがっこう}・{市民|しみん}{会館|かいかん} // Refugios: escuela Higashi y centro cívico
. {南|みなみ}{公園|こうえん}は{水|みず}につかる{恐|おそ}れがあるため、{使用|しよう}できません。 // El parque Minami no se puede usar: podría inundarse.
+ {避難|ひなん} // evacuación
+ {高齢者|こうれいしゃ} // personas mayores
+ {恐|おそ}れがある // hay peligro de que
?¿Qué hacéis? // Ir ya con la abuela al refugio // Esperar en casa a que suba el nivel // Ir a mirar el río // Preparar las cosas y dormir // El nivel 3 pide salir ya a los mayores y a quien necesite tiempo.
?¿Adónde no debéis ir? // Al parque Minami // A la escuela Higashi // Al centro cívico // A ninguno de los refugios // 水につかる恐れがあるため、使用できません.
@4
#tabla // スマホの{料金|りょうきん}プラン // Tarifas de móvil // Usas unos 8 GB al mes, casi nunca llamas y volverás a tu país dentro de un año.
= {料金|りょうきん}プラン{比較|ひかく} // Comparación de tarifas
| プラン | {月額|げつがく} | データ | {契約|けいやく}{期間|きかん} // Tarifa, al mes, datos, permanencia
| ライト | 980{円|えん} | 3GB | なし // Light: 980 yenes, 3 GB, sin permanencia
| スタンダード | 1,980{円|えん} | 10GB | なし // Estándar: 1.980 yenes, 10 GB, sin permanencia
| ロング | 1,480{円|えん} | 10GB | 2{年|ねん} // Largo: 1.480 yenes, 10 GB, 2 años
| {無制限|むせいげん} | 3,980{円|えん} | {制限|せいげん}なし | なし // Ilimitada: 3.980 yenes, sin límite, sin permanencia
. ※{通話料|つうわりょう}は30{秒|びょう}につき22{円|えん}。 // Llamadas: 22 yenes cada 30 segundos.
. ※ロングプランを{契約|けいやく}{期間|きかん}{中|ちゅう}に{解約|かいやく}された{場合|ばあい}、{違約金|いやくきん}9,500{円|えん}が{発生|はっせい}します。 // Si cancela la tarifa Largo durante la permanencia, hay una penalización de 9.500 yenes.
. ※{上限|じょうげん}を{超|こ}えると、{月末|げつまつ}まで{通信|つうしん}{速度|そくど}が{低下|ていか}します。 // Al superar el límite, baja la velocidad hasta fin de mes.
+ {解約|かいやく} // cancelar un contrato
+ {違約金|いやくきん} // penalización
+ {上限|じょうげん} // límite máximo
?¿Qué tarifa te sale mejor en un año? // La estándar // La larga // La light // La ilimitada // Estándar: 1.980 × 12 = 23.760. Larga: 1.480 × 12 + 9.500 = 27.260. La light solo da 3 GB.
?¿Qué pasa si gastas más datos de la cuenta? // Internet va más lento hasta fin de mes // Pagas 22 yenes por cada mega // Se corta la línea // Te cambian de tarifa // 上限を超えると、月末まで通信速度が低下します.
#papel // {返品|へんぴん}・{交換|こうかん}について // La política de devoluciones // Compraste hace cinco días en rebajas una camisa que te queda pequeña. Tiene la etiqueta y conservas el recibo.
= {返品|へんぴん}・{交換|こうかん}について // Sobre devoluciones y cambios
- {商品|しょうひん}{到着後|とうちゃくご}{7日|なのか}{以内|いない}で、{未使用|みしよう}かつタグ{付|つ}きのものに{限|かぎ}り{承|うけたまわ}ります。 // Se aceptan en los 7 días siguientes a la entrega, solo artículos sin usar y con etiqueta.
- お{客様|きゃくさま}のご{都合|つごう}による{場合|ばあい}、{返送料|へんそうりょう}はお{客様|きゃくさま}のご{負担|ふたん}となります。 // Si es por motivos del cliente, los gastos de envío corren de su cuenta.
- {不良品|ふりょうひん}の{場合|ばあい}は、{送料|そうりょう}を{当店|とうてん}が{負担|ふたん}いたします。 // Si el producto es defectuoso, los paga la tienda.
! セール{品|ひん}の{返品|へんぴん}はお{受|う}けできません。ただし、サイズ{交換|こうかん}は{一回|いっかい}に{限|かぎ}り{可能|かのう}です。 // No se admiten devoluciones de artículos rebajados. Sin embargo, se puede cambiar la talla una sola vez.
. {下着|したぎ}・ピアスは{衛生上|えいせいじょう}の{理由|りゆう}により{対象外|たいしょうがい}です。 // Ropa interior y pendientes, excluidos por higiene.
+ {返品|へんぴん} // devolución
+ {負担|ふたん} // hacerse cargo (de un gasto)
+ ただし // sin embargo, salvo que
?¿Qué puedes hacer? // Cambiarla por otra talla // Devolverla y recuperar el dinero // Nada: ya ha pasado el plazo // Nada: es de rebajas // ただし introduce la excepción: en rebajas no hay devolución, pero sí un cambio de talla.
?¿Quién paga el envío en tu caso? // Tú // La tienda // La mitad cada uno // Es gratis // Es por tus motivos (ご都合による場合), no por un defecto.
#aviso // {断水|だんすい}のお{知|し}らせ // Corte de agua // Vives en el 302. El técnico necesita entrar y el jueves trabajas todo el día.
= {排水管|はいすいかん}{清掃|せいそう}に{伴|ともな}う{断水|だんすい}のお{知|し}らせ // Corte de agua por limpieza de tuberías
$ {日時|にちじ} | 11{月|がつ}13{日|にち}（{木|もく}）9:00〜15:00 // Fecha: jueves 13 de noviembre, de 9 a 15
$ {対象|たいしょう} | {全戸|ぜんこ} // Afecta a todas las viviendas
- {作業員|さぎょういん}が{各|かく}{住戸|じゅうこ}に{入|はい}りますので、{当日|とうじつ}は{在宅|ざいたく}をお{願|ねが}いいたします。 // Los operarios entrarán en cada vivienda; les rogamos que estén en casa.
- ご{不在|ふざい}の{場合|ばあい}は、{事前|じぜん}に{管理室|かんりしつ}へご{連絡|れんらく}の{上|うえ}、{予備日|よびび}（15{日|にち}・{土|ど}）をご{予約|よやく}ください。 // Si no van a estar, avisen antes a la administración y reserven el día alternativo (sábado 15).
! {作業|さぎょう}{終了後|しゅうりょうご}、しばらく{水|みず}が{濁|にご}ることがあります。{透明|とうめい}になるまで{流|なが}してからお{使|つか}いください。 // Al acabar, el agua puede salir turbia un rato. Déjela correr hasta que salga clara.
. {前日|ぜんじつ}までに{流|なが}し{台|だい}の{下|した}のものを{片付|かたづ}けておいてください。 // Vacíe el mueble de debajo del fregadero como tarde la víspera.
+ {断水|だんすい} // corte de agua
+ {在宅|ざいたく} // estar en casa
+ 〜の{上|うえ} // después de, tras
?¿Qué haces? // Avisar y reservar el sábado // Dejar la puerta abierta // Nada: solo afecta a otros pisos // Llamar el viernes para quejarte // ご不在の場合は、事前に管理室へご連絡の上、予備日をご予約ください.
?El agua sale marrón después. ¿Qué haces? // Dejarla correr hasta que aclare // Llamar a los bomberos // Hervirla y beberla // No usarla en toda la semana // 透明になるまで流してからお使いください.
#web // {奨学金|しょうがくきん}の{募集|ぼしゅう} // Convocatoria de una beca // Eres estudiante extranjera de segundo curso. No recibes ninguna otra ayuda. Hoy es 1 de mayo.
= {留学生|りゅうがくせい}{支援|しえん}{奨学金|しょうがくきん} {募集|ぼしゅう}{要項|ようこう} // Beca de apoyo a estudiantes extranjeros: bases
$ {対象者|たいしょうしゃ} | {本学|ほんがく}に{在籍|ざいせき}する2{年生|ねんせい}{以上|いじょう}の{留学生|りゅうがくせい} // Destinatarios: extranjeros matriculados de segundo curso en adelante
$ {支給額|しきゅうがく} | {月額|げつがく}5{万円|まんえん}（1{年間|ねんかん}） // Importe: 50.000 yenes al mes durante un año
- {他|た}の{奨学金|しょうがくきん}を{受給|じゅきゅう}している{者|もの}は{応募|おうぼ}できない。 // No pueden solicitarla quienes reciban otra beca.
- {前年度|ぜんねんど}の{出席率|しゅっせきりつ}が90%{以上|いじょう}であること。 // Asistencia del año anterior del 90 % o más.
$ {提出|ていしゅつ}{書類|しょるい} | {申請書|しんせいしょ}・{成績|せいせき}{証明書|しょうめいしょ}・{推薦状|すいせんじょう} // Documentos: solicitud, certificado de notas y carta de recomendación
! 5{月|がつ}16{日|にち}{必着|ひっちゃく}（{郵送|ゆうそう}のみ） // Debe llegar antes del 16 de mayo (solo por correo postal)
. {提出|ていしゅつ}された{書類|しょるい}は{返却|へんきゃく}いたしません。 // No se devuelven los documentos.
+ {必着|ひっちゃく} // debe llegar como tarde el…
+ {在籍|ざいせき} // estar matriculado
+ {推薦状|すいせんじょう} // carta de recomendación
?¿Cuál es la forma correcta de entregarla? // Enviarla para que llegue antes del 16 // Llevarla en mano el 16 // Enviarla el 16 por correo // Mandarla por internet // 必着 cuenta la llegada, no el envío, y 郵送のみ descarta las demás vías.
?¿Qué te impediría pedirla? // Haber faltado mucho a clase // Estar en segundo // Ser extranjera // No tener otra beca // Hace falta un 出席率 del 90 % o más el curso anterior.
#correo // {会議|かいぎ}{変更|へんこう}のご{連絡|れんらく} // Cambio de reunión // Tenías una reunión el martes a las 14. El miércoles viajas a Osaka y no vuelves hasta el jueves por la noche.
$ {件名|けんめい} | 【{要|よう}{返信|へんしん}】{定例|ていれい}{会議|かいぎ}{日程|にってい}{変更|へんこう}のお{願|ねが}い // Asunto: [responder] Cambio de fecha de la reunión periódica
- お{疲|つか}れ{様|さま}です。{総務部|そうむぶ}の{佐藤|さとう}です。 // Hola, soy Satō, de Administración.
- {3日|みっか}（{火|か}）14{時|じ}からの{会議|かいぎ}ですが、{部長|ぶちょう}の{出張|しゅっちょう}に{伴|ともな}い、{下記|かき}のいずれかに{変更|へんこう}させていただきたく{存|ぞん}じます。 // La reunión del martes 3 a las 14 h debe cambiarse, por el viaje de la jefa, a una de estas opciones.
$ {第一|だいいち}{候補|こうほ} | {4日|よっか}（{水|すい}）10:00〜 // Primera opción: miércoles 4, 10:00
$ {第二|だいに}{候補|こうほ} | {6日|むいか}（{金|きん}）15:00〜 // Segunda opción: viernes 6, 15:00
! {2日|ふつか}（{月|げつ}）{正午|しょうご}までに、ご{都合|つごう}をお{知|し}らせください。 // Dígame qué le va bien antes del lunes 2 a mediodía.
- なお、{資料|しりょう}は{変更|へんこう}ございませんので、{先日|せんじつ}お{送|おく}りしたものをご{持参|じさん}ください。 // Los documentos no cambian: traiga los que le envié el otro día.
+ いずれか // uno de ellos
+ {候補|こうほ} // opción, candidato
+ なお // por otra parte, además
?¿Qué contestas? // Que puedes el viernes // Que puedes el miércoles // Que puedes las dos fechas // No hace falta contestar // El miércoles estás en Osaka. 【要返信】 pide respuesta.
?¿Qué llevas a la reunión? // Los documentos que ya tienes // Los documentos nuevos // Un informe del viaje // Nada // 資料は変更ございませんので、先日お送りしたものをご持参ください.
#tabla // {洗濯機|せんたくき}の{故障|こしょう}？ // El manual de la lavadora // La lavadora se ha parado con agua dentro y en la pantalla pone E02.
= {故障|こしょう}かな？と{思|おも}ったら // ¿Cree que se ha averiado?
| {表示|ひょうじ} | {原因|げんいん} | {対処|たいしょ}{方法|ほうほう} // Código, causa, solución
| E01 | {給水|きゅうすい}できない | {蛇口|じゃぐち}が{開|ひら}いているか{確認|かくにん}する // E01: no entra agua; compruebe que el grifo está abierto
| E02 | {排水|はいすい}できない | {排水|はいすい}ホースの{折|お}れ{曲|ま}がりやフィルターの{詰|つ}まりを{取|と}り{除|のぞ}く // E02: no desagua; quite dobleces de la manguera o la suciedad del filtro
| E03 | ふたが{開|あ}いている | ふたを{閉|し}めて{再度|さいど}スタートを{押|お}す // E03: tapa abierta; ciérrela y pulse Inicio
| E09 | {内部|ないぶ}の{異常|いじょう} | {使用|しよう}を{中止|ちゅうし}し、{修理|しゅうり}を{依頼|いらい}する // E09: fallo interno; deje de usarla y pida una reparación
! お{手入|てい}れの{前|まえ}に、{必|かなら}ず{電源|でんげん}プラグを{抜|ぬ}いてください。 // Antes de manipularla, desenchúfela siempre.
. {処置後|しょちご}も{同|おな}じ{表示|ひょうじ}が{繰|く}り{返|かえ}される{場合|ばあい}は、{販売店|はんばいてん}にご{相談|そうだん}ください。 // Si el código se repite después, consulte en la tienda.
+ {故障|こしょう} // avería
+ {排水|はいすい} // desagüe
+ {詰|つ}まり // atasco
?¿Qué haces primero? // Desenchufarla // Abrir el grifo // Llamar al técnico // Pulsar Inicio otra vez // 必ず電源プラグを抜いてください, antes de tocar nada.
?¿Y después? // Mirar la manguera y el filtro // Cerrar bien la tapa // Comprar otra // Comprobar que entra agua // E02 = 排水できない: no desagua.
#papel // {薬|くすり}の{説明書|せつめいしょ} // El prospecto // Te duele la cabeza. Tomas pastillas para la tensión y has bebido dos cervezas.
= {頭痛薬|ずつうやく} ラクナール // Analgésico Rakunāru
! 【してはいけないこと】 // Lo que no se debe hacer
- {本剤|ほんざい}を{服用|ふくよう}している{間|あいだ}は、{他|ほか}の{解熱|げねつ}{鎮痛薬|ちんつうやく}を{使用|しよう}しないこと。 // Mientras lo tome, no use otros analgésicos.
- {服用前後|ふくようぜんご}は{飲酒|いんしゅ}しないこと。 // No beba alcohol antes ni después.
- 【{相談|そうだん}すること】{高血圧|こうけつあつ}などで{治療|ちりょう}を{受|う}けている{人|ひと}は、{服用前|ふくようまえ}に{医師|いし}または{薬剤師|やくざいし}に{相談|そうだん}すること。 // Consultar: quienes estén en tratamiento, por ejemplo por hipertensión, pregunten antes al médico o farmacéutico.
$ 15{歳|さい}{以上|いじょう} | 1{回|かい}2{錠|じょう}、1{日|にち}2{回|かい}まで // Mayores de 15: 2 comprimidos por toma, máximo 2 tomas al día
$ 7〜14{歳|さい} | 1{回|かい}1{錠|じょう} // De 7 a 14 años: 1 comprimido por toma
. {空腹|くうふく}{時|じ}を{避|さ}け、{服用|ふくよう}{間隔|かんかく}は6{時間|じかん}{以上|いじょう}おくこと。 // Evite el estómago vacío y deje al menos 6 horas entre tomas.
+ {服用|ふくよう} // tomar (un medicamento)
+ {飲酒|いんしゅ} // beber alcohol
+ {薬剤師|やくざいし} // farmacéutico
?¿Qué haces esta noche? // No tomarlo y consultar mañana // Tomar dos comprimidos // Tomar uno, por prudencia // Tomarlo con otro analgésico // Has bebido (飲酒しないこと) y tomas medicación para la tensión (高血圧), así que hay que consultar.
?¿Cuál es el máximo diario para un adulto? // Cuatro comprimidos // Dos comprimidos // Seis comprimidos // Uno // 1回2錠 × 1日2回まで = 4.
#web // {二|ふた}つの{口|くち}コミ // Dos reseñas del mismo sitio // Buscas un ryokan tranquilo para llevar a tus padres, que comen poco y no conducen.
= {温泉|おんせん}{旅館|りょかん} つきの{湯|ゆ} // Ryokan termal Tsuki no Yu
- ★★★★★ とにかく{静|しず}かで、{時間|じかん}を{忘|わす}れて{過|す}ごせました。{食事|しょくじ}は{食|た}べきれないほどの{量|りょう}で、{夫|おっと}は{大満足|だいまんぞく}でした。 // Muy tranquilo, perdimos la noción del tiempo. La comida, tan abundante que no pudimos acabarla; mi marido, encantado.
. 40{代|だい}{女性|じょせい} // Mujer de 40 a 49 años
- ★★☆☆☆ {部屋|へや}も{風呂|ふろ}も{申|もう}し{分|ぶん}ありません。ただ、{駅|えき}からの{送迎|そうげい}が{廃止|はいし}されており、{山道|やまみち}を30{分|ぷん}{歩|ある}く{羽目|はめ}になりました。{事前|じぜん}に{知|し}らせてほしかったです。 // Habitación y baños, impecables. Pero han suprimido el transporte desde la estación y acabé andando 30 minutos por la montaña. Podían haber avisado.
. 60{代|だい}{男性|だんせい} // Hombre de 60 a 69 años
! {宿|やど}からの{返信|へんしん}：ご{不便|ふべん}をおかけしました。タクシーの{手配|てはい}は{無料|むりょう}で{承|うけたまわ}っております。お{食事|しょくじ}は{少|すく}なめのコースもご{用意|ようい}しております。 // Respuesta: lamentamos las molestias. Pedimos taxi sin coste. También hay un menú de menos cantidad.
+ {申|もう}し{分|ぶん}ない // impecable
+ {送迎|そうげい} // recogida y traslado
+ 〜{羽目|はめ}になる // acabar teniendo que…
?¿De qué se queja el segundo cliente? // De cómo llegar // Del baño // De la comida // Del ruido // 送迎が廃止されており…: la habitación y los baños le parecieron 申し分ありません.
?¿Qué pides al reservar? // Un taxi y el menú pequeño // El autobús y el menú grande // Una habitación silenciosa y coche // Nada: no sirve para tus padres // La respuesta ofrece タクシーの手配 y 少なめのコース.
#chat // {銀行|ぎんこう}からのメッセージ？ // ¿Un mensaje del banco? // Recibes este SMS de un número desconocido.
> 090-XXXX: 【{重要|じゅうよう}】お{客様|きゃくさま}の{口座|こうざ}が{不正|ふせい}{利用|りよう}された{可能性|かのうせい}があります。 // [Importante] Es posible que se haya usado su cuenta de forma fraudulenta.
> 090-XXXX: 24{時間|じかん}{以内|いない}に{下記|かき}のページで{暗証|あんしょう}{番号|ばんごう}をご{入力|にゅうりょく}いただけない{場合|ばあい}、{口座|こうざ}を{停止|ていし}いたします。 // Si no introduce su número secreto en esta página en 24 horas, bloquearemos la cuenta.
> 090-XXXX: http://ginko-anzen.example // (enlace)
= {銀行|ぎんこう}のホームページより // De la web del banco
- {当行|とうこう}がメールやSMSで{暗証|あんしょう}{番号|ばんごう}をお{尋|たず}ねすることは、{一切|いっさい}ございません。 // Este banco jamás pregunta el número secreto por correo o SMS.
! {不審|ふしん}なメッセージを{受|う}け{取|と}った{場合|ばあい}は、リンクを{開|ひら}かず、カード{裏面|うらめん}の{番号|ばんごう}へお{電話|でんわ}ください。 // Si recibe un mensaje sospechoso, no abra el enlace y llame al número del reverso de la tarjeta.
+ {不正|ふせい}{利用|りよう} // uso fraudulento
+ {暗証|あんしょう}{番号|ばんごう} // número secreto
+ {不審|ふしん} // sospechoso
?¿Qué haces? // No abrir el enlace y llamar al número de la tarjeta // Entrar y poner el número secreto // Contestar al mensaje pidiendo explicaciones // Esperar 24 horas a ver qué pasa // Es una estafa: el banco dice que nunca lo pregunta (一切ございません).
?¿Qué detalle delata el engaño? // Que pide el número secreto // Que está escrito en japonés // Que habla de una cuenta // Que llega de día // 暗証番号をお尋ねすることは、一切ございません.
#cartel // {市役所|しやくしょ}の{窓口|まどぐち} // En el ayuntamiento // Te has mudado de ciudad y necesitas registrar la nueva dirección. Son las 16:50 de un jueves.
= {転入届|てんにゅうとどけ}の{手続|てつづ}き // Trámite de empadronamiento
- {引|ひ}っ{越|こ}した{日|ひ}から{14日|じゅうよっか}{以内|いない}にお{届|とど}けください。 // Hágalo en los 14 días siguientes a la mudanza.
$ {必要|ひつよう}なもの | ①{転出|てんしゅつ}{証明書|しょうめいしょ} ②{本人|ほんにん}{確認|かくにん}{書類|しょるい} ③{在留|ざいりゅう}カード（{外国籍|がいこくせき}の{方|かた}） // Necesita: ① certificado de baja, ② identificación, ③ tarjeta de residencia (extranjeros)
$ {窓口|まどぐち} | 1{階|かい}3{番|ばん} // Ventanilla: planta 1, número 3
$ {受付|うけつけ}{時間|じかん} | {平日|へいじつ}8:30〜17:00（{木曜|もくよう}は19:00まで{延長|えんちょう}） // Horario: laborables de 8:30 a 17:00 (jueves, hasta las 19:00)
! {代理人|だいりにん}が{届|とど}け{出|で}る{場合|ばあい}は、{委任状|いにんじょう}が{必要|ひつよう}です。 // Si lo hace otra persona en su nombre, hace falta una autorización.
. {転出|てんしゅつ}{証明書|しょうめいしょ}は、{以前|いぜん}お{住|す}まいの{市区町村|しくちょうそん}で{発行|はっこう}されます。 // El certificado de baja lo expide el municipio donde vivía antes.
+ {手続|てつづ}き // trámite
+ {在留|ざいりゅう}カード // tarjeta de residencia
+ {委任状|いにんじょう} // autorización, poder
?¿Llegas a tiempo hoy? // Sí, los jueves abren hasta las 19 // No, cierran a las 17 // Sí, abren hasta las 20 // No, los jueves cierran // 木曜は19:00まで延長.
?Te falta el certificado de baja. ¿Dónde se pide? // En el ayuntamiento de antes // En la ventanilla 3 // En la policía // En la embajada // 以前お住まいの市区町村で発行されます.
@5
#papel // {賃貸|ちんたい}{契約|けいやく}の{条項|じょうこう} // Cláusulas de un contrato de alquiler // Quieres dejar el piso el 31 de marzo. Hoy es 10 de febrero. Has fumado dentro y las paredes están amarillas.
= {建物|たてもの}{賃貸借|ちんたいしゃく}{契約書|けいやくしょ}（{抜粋|ばっすい}） // Contrato de arrendamiento (extracto)
- {第|だい}8{条|じょう} {借主|かりぬし}が{本|ほん}{契約|けいやく}を{解約|かいやく}しようとするときは、{少|すく}なくとも1か{月前|げつまえ}までに{書面|しょめん}をもって{貸主|かしぬし}に{通知|つうち}しなければならない。 // Art. 8. Para rescindir, el inquilino debe notificarlo por escrito al dueño con al menos un mes de antelación.
- {第|だい}11{条|じょう} {通常|つうじょう}の{使用|しよう}に{伴|ともな}う{損耗|そんもう}および{経年|けいねん}{変化|へんか}については、{貸主|かしぬし}の{負担|ふたん}とする。 // Art. 11. El desgaste por uso normal y el paso del tiempo corren a cargo del dueño.
- 2 {前項|ぜんこう}にかかわらず、{喫煙|きつえん}による{壁|かべ}の{変色|へんしょく}など、{借主|かりぬし}の{故意|こい}または{過失|かしつ}によるものは、{借主|かりぬし}がこれを{負担|ふたん}する。 // 2. No obstante, lo debido a dolo o negligencia del inquilino, como el amarilleo de las paredes por fumar, lo paga él.
! {第|だい}14{条|じょう} {貸主|かしぬし}の{承諾|しょうだく}なく{第三者|だいさんしゃ}に{転貸|てんたい}した{場合|ばあい}、{貸主|かしぬし}は{催告|さいこく}を{要|よう}せず{契約|けいやく}を{解除|かいじょ}することができる。 // Art. 14. Si subarrienda sin permiso, el dueño puede rescindir el contrato sin previo requerimiento.
+ {借主|かりぬし} // inquilino
+ {書面|しょめん}をもって // por escrito
+ 〜にかかわらず // sin perjuicio de, a pesar de
?¿Qué haces para irte en plazo? // Avisar por escrito antes de fin de mes // Llamar por teléfono en marzo // Avisar por escrito el 20 de marzo // Nada: el contrato termina solo // 少なくとも1か月前までに書面をもって: por escrito y con un mes.
?¿Quién paga pintar las paredes? // Tú // El dueño // A medias // El próximo inquilino // El desgaste normal es del dueño, pero 喫煙による壁の変色 es del inquilino (第11条2).
#web // サブスクの{解約|かいやく} // Darse de baja de una suscripción // Empezaste la prueba gratis el 1 de junio. Hoy es 28 de junio y no quieres seguir.
= ご{利用|りよう}{規約|きやく}（{抜粋|ばっすい}） // Condiciones de uso (extracto)
- {無料|むりょう}{体験|たいけん}{期間|きかん}は{登録日|とうろくび}より30{日間|にちかん}とし、{期間|きかん}{満了|まんりょう}の24{時間前|じかんまえ}までに{解約|かいやく}の{手続|てつづ}きがなされない{限|かぎ}り、{自動的|じどうてき}に{有料|ゆうりょう}{会員|かいいん}へ{移行|いこう}するものとします。 // La prueba dura 30 días desde el registro y, salvo que se tramite la baja 24 horas antes de su fin, pasa automáticamente a ser de pago.
- {月|つき}の{途中|とちゅう}で{解約|かいやく}された{場合|ばあい}であっても、{日割|ひわ}りによる{返金|へんきん}はいたしかねます。 // Aunque se dé de baja a mitad de mes, no se devuelve la parte proporcional.
! アプリを{削除|さくじょ}しただけでは、{解約|かいやく}とはみなされません。 // Borrar la aplicación no equivale a darse de baja.
. {解約後|かいやくご}も、{期間|きかん}{満了日|まんりょうび}までは{引|ひ}き{続|つづ}きご{視聴|しちょう}いただけます。 // Tras la baja, puede seguir viéndolo hasta que acabe el periodo.
+ {満了|まんりょう} // vencimiento, fin del plazo
+ 〜ない{限|かぎ}り // a menos que
+ 〜とみなす // considerar como
?¿Qué haces hoy? // Tramitar la baja // Borrar la aplicación // Esperar al 30 de junio // Pedir que te devuelvan el dinero // La prueba acaba el 30 y la baja debe hacerse 24 horas antes. Borrar la app no sirve.
?Si te das de baja hoy, ¿qué pasa con el servicio? // Sigue hasta que acabe la prueba // Se corta al momento // Pagas medio mes // Se alarga un mes // 解約後も、期間満了日までは引き続きご視聴いただけます.
#papel // {旅行|りょこう}{保険|ほけん}の{約款|やっかん} // El seguro de viaje // Te rompiste la pierna esquiando fuera de pista, y además el vuelo se retrasó ocho horas por nieve.
= {海外|かいがい}{旅行|りょこう}{保険|ほけん} {補償|ほしょう}{内容|ないよう} // Seguro de viaje: coberturas
$ {治療|ちりょう}{費用|ひよう} | {上限|じょうげん}1,000{万円|まんえん} // Gastos médicos: hasta 10 millones de yenes
$ {航空機|こうくうき}{遅延|ちえん} | 6{時間|じかん}{以上|いじょう}の{遅延|ちえん}につき、{実費|じっぴ}（{上限|じょうげん}2{万円|まんえん}） // Retraso aéreo: desde 6 horas, gastos reales hasta 20.000 yenes
! 【{保険金|ほけんきん}をお{支払|しはら}いできない{主|おも}な{場合|ばあい}】 // Principales casos sin cobertura
- {被保険者|ひほけんしゃ}の{故意|こい}または{重大|じゅうだい}な{過失|かしつ}によるもの // Dolo o negligencia grave del asegurado
- {滑走|かっそう}{禁止|きんし}{区域|くいき}でのスキー{等|とう}、{危険|きけん}な{運動|うんどう}を{行|おこな}っている{間|あいだ}に{生|しょう}じた{事故|じこ} // Accidentes en actividades peligrosas, como esquiar en zonas prohibidas
- {旅行|りょこう}{開始前|かいしまえ}に{発病|はつびょう}した{疾病|しっぺい} // Enfermedades surgidas antes del viaje
. {請求|せいきゅう}に{際|さい}しては、{領収書|りょうしゅうしょ}の{原本|げんぽん}および{遅延|ちえん}{証明書|しょうめいしょ}をご{提出|ていしゅつ}ください。{事故|じこ}{発生|はっせい}より30{日|にち}{以内|いない}にご{通知|つうち}なき{場合|ばあい}、{減額|げんがく}されることがあります。 // Para reclamar, entregue los recibos originales y el justificante de retraso. Si no avisa en 30 días, el importe puede reducirse.
+ {補償|ほしょう} // cobertura, indemnización
+ {過失|かしつ} // negligencia
+ {領収書|りょうしゅうしょ} // recibo oficial
?¿Qué te pagarán? // Los gastos del retraso, con recibos // La pierna y el retraso // Solo la pierna // Nada // Esquiar en zona prohibida está excluido. El retraso supera las 6 horas y sí se cubre.
?¿Qué necesitas para reclamarlo? // Recibos originales y justificante del retraso // Fotocopias de los recibos // El parte médico // Solo la tarjeta de embarque // 領収書の原本および遅延証明書.
#papel // {督促状|とくそくじょう} // Un requerimiento de pago // Recibes esta carta del ayuntamiento el 5 de septiembre. Este mes no puedes pagarlo todo.
= {国民|こくみん}{健康|けんこう}{保険料|ほけんりょう} {督促状|とくそくじょう} // Seguro nacional de salud: requerimiento de pago
- {下記|かき}の{保険料|ほけんりょう}につき、{納期限|のうきげん}を{過|す}ぎても{納付|のうふ}の{確認|かくにん}ができておりません。 // No nos consta el pago de la cuota indicada, ya vencida.
$ {未納額|みのうがく} | 48,600{円|えん}（7{月分|がつぶん}） // Importe pendiente: 48.600 yenes (julio)
$ {指定|してい}{期限|きげん} | 9{月|がつ}15{日|にち} // Plazo: 15 de septiembre
! {指定|してい}{期限|きげん}までに{納付|のうふ}もご{相談|そうだん}もない{場合|ばあい}、{法令|ほうれい}に{基|もと}づき{財産|ざいさん}の{差|さ}し{押|お}さえを{行|おこな}うことがあります。 // Si en ese plazo no hay ni pago ni consulta, podrán embargarse bienes conforme a la ley.
- {一括|いっかつ}での{納付|のうふ}が{困難|こんなん}な{事情|じじょう}がおありの{方|かた}は、{分割|ぶんかつ}{納付|のうふ}のご{相談|そうだん}を{承|うけたまわ}ります。 // Si tiene dificultades para pagarlo de una vez, puede solicitar el pago fraccionado.
. {本状|ほんじょう}と{行|い}き{違|ちが}いに{納付|のうふ}された{場合|ばあい}は、{何卒|なにとぞ}ご{容赦|ようしゃ}ください。 // Si ha pagado mientras le llegaba esta carta, le rogamos que nos disculpe.
+ {納付|のうふ} // pago (a la administración)
+ {差|さ}し{押|お}さえ // embargo
+ {一括|いっかつ} / {分割|ぶんかつ} // de una vez / a plazos
?¿Qué te conviene hacer? // Ir antes del 15 a pedir pagarlo a plazos // Esperar a poder pagarlo entero // Ignorarla: es publicidad // Pedir que te devuelvan 48.600 yenes // 分割納付のご相談を承ります. No decir nada puede acabar en embargo.
?¿Qué significa la última frase? // Que la ignores si ya has pagado // Que hay una multa añadida // Que la carta está equivocada // Que puedes reclamar por ella // 行き違いに納付された場合は… es una fórmula fija: si el pago y la carta se han cruzado.
#folleto // {写真|しゃしん}コンテスト{応募|おうぼ}{要項|ようこう} // Bases de un concurso // Tienes una foto que ya publicaste en tu blog y otra inédita, retocada con luz y color, en la que sale tu vecino.
= {第|だい}12{回|かい} まちの{風景|ふうけい}フォトコンテスト // XII concurso de fotografía de paisajes urbanos
- {応募|おうぼ}{作品|さくひん}は、{応募者|おうぼしゃ}{本人|ほんにん}が{撮影|さつえい}した{未発表|みはっぴょう}のものに{限|かぎ}ります。{個人|こじん}のSNSやブログへの{掲載|けいさい}も{発表|はっぴょう}とみなします。 // Solo obras inéditas hechas por el participante. Publicar en redes o blogs personales cuenta como publicación.
- {明|あか}るさ・{色調|しきちょう}の{補正|ほせい}は{差|さ}し{支|つか}えありませんが、{合成|ごうせい}および{生成|せいせい}AIによる{加工|かこう}は{失格|しっかく}とします。 // Se admite corregir luz y color; los montajes y el uso de IA generativa descalifican.
- {人物|じんぶつ}が{特定|とくてい}できる{作品|さくひん}については、{事前|じぜん}に{被写体|ひしゃたい}の{承諾|しょうだく}を{得|え}てください。{肖像権|しょうぞうけん}に{関|かん}する{紛争|ふんそう}について、{主催者|しゅさいしゃ}は{一切|いっさい}{責任|せきにん}を{負|お}いません。 // Si se reconoce a alguien, obtenga antes su consentimiento. La organización no responde de conflictos por derechos de imagen.
! {入賞|にゅうしょう}{作品|さくひん}の{著作権|ちょさくけん}は{応募者|おうぼしゃ}に{帰属|きぞく}しますが、{主催者|しゅさいしゃ}は{広報|こうほう}{目的|もくてき}で{無償|むしょう}で{使用|しよう}できるものとします。 // Los derechos de las obras premiadas son del autor, pero la organización puede usarlas gratis para promoción.
+ {未発表|みはっぴょう} // inédito
+ {差|さ}し{支|つか}えない // no hay inconveniente
+ {著作権|ちょさくけん} // derechos de autor
?¿Qué puedes presentar? // La del vecino, si él da permiso // La del blog // Las dos // Ninguna // La del blog ya cuenta como publicada. Retocar luz y color está permitido, pero hace falta el 承諾 del vecino.
?Si ganas, ¿qué puede hacer la organización? // Usar la foto en su publicidad sin pagarte // Quedarse con los derechos // Venderla a otras empresas // Nada sin pagarte // 著作権は応募者に帰属しますが、広報目的で無償で使用できる.
#correo // {選考|せんこう}{結果|けっか}のご{連絡|れんらく} // El resultado de una entrevista // Hiciste una entrevista la semana pasada. Llega este correo.
$ {件名|けんめい} | {選考|せんこう}{結果|けっか}のご{連絡|れんらく} // Asunto: resultado de la selección
- {時下|じか}ますますご{清祥|せいしょう}のこととお{慶|よろこ}び{申|もう}し{上|あ}げます。 // (Fórmula de saludo) Esperamos que se encuentre bien.
- この{度|たび}は、{弊社|へいしゃ}{求人|きゅうじん}にご{応募|おうぼ}いただき、{誠|まこと}にありがとうございました。 // Muchas gracias por presentarse a nuestra oferta.
- {慎重|しんちょう}に{検討|けんとう}を{重|かさ}ねました{結果|けっか}、{誠|まこと}に{残念|ざんねん}ながら、{今回|こんかい}は{採用|さいよう}を{見送|みおく}らせていただくこととなりました。 // Tras considerarlo con detenimiento, lamentamos comunicarle que esta vez no podemos contratarle.
- なお、お{預|あず}かりした{応募|おうぼ}{書類|しょるい}は、{弊社|へいしゃ}にて{責任|せきにん}をもって{破棄|はき}いたします。 // Destruiremos nosotros mismos los documentos que nos entregó.
- {末筆|まっぴつ}ながら、{貴殿|きでん}の{今後|こんご}のご{活躍|かつやく}をお{祈|いの}り{申|もう}し{上|あ}げます。 // Para terminar, le deseamos mucho éxito en el futuro.
+ {採用|さいよう}を{見送|みおく}る // no contratar (forma suave)
+ {弊社|へいしゃ} // nuestra empresa (humilde)
+ {破棄|はき} // destruir
?¿Qué te dicen? // Que no te contratan // Que te contratan // Que hay otra entrevista // Que aún lo están pensando // 採用を見送らせていただく es la forma habitual de rechazar. Por la frase final, se llama お祈りメール.
?¿Qué pasa con tu currículum? // Lo destruyen // Te lo devuelven // Lo guardan para otra vez // Tienes que ir a buscarlo // 責任をもって破棄いたします.
#aviso // {自主|じしゅ}{回収|かいしゅう}のお{詫|わ}び // Retirada de un producto // Compraste ayer dos tarros de mermelada: uno L2406A abierto y otro L2407B cerrado. No eres alérgico a nada.
= お{詫|わ}びと{商品|しょうひん}{回収|かいしゅう}のお{知|し}らせ // Disculpas y retirada de producto
- {弊社|へいしゃ}{製造|せいぞう}の「{山|やま}のいちごジャム」の{一部|いちぶ}{商品|しょうひん}において、{原材料|げんざいりょう}に{含|ふく}まれるアレルギー{物質|ぶっしつ}「くるみ」の{表示|ひょうじ}{漏|も}れが{判明|はんめい}いたしました。 // En parte de los lotes de nuestra mermelada de fresa se ha detectado que faltaba declarar un alérgeno, la nuez.
$ {対象|たいしょう}ロット | L2406A・L2406B // Lotes afectados: L2406A y L2406B
- くるみアレルギーをお{持|も}ちでない{方|かた}が{召|め}し{上|あ}がっても、{健康|けんこう}への{影響|えいきょう}はございません。 // Para quien no sea alérgico a la nuez no hay riesgo.
! {対象|たいしょう}{商品|しょうひん}は{開封|かいふう}の{有無|うむ}を{問|と}わず、{着払|ちゃくばら}いにて{下記|かき}までご{送付|そうふ}ください。{後日|ごじつ}、{代金|だいきん}{相当額|そうとうがく}のクオカードをお{送|おく}りいたします。 // Envíe los productos afectados, estén o no abiertos, a portes debidos. Le mandaremos una tarjeta por su valor.
. {店頭|てんとう}での{返金|へんきん}は{行|おこな}っておりません。 // No se devuelve el dinero en tienda.
+ {自主|じしゅ}{回収|かいしゅう} // retirada voluntaria
+ {着払|ちゃくばら}い // a portes debidos
+ 〜を{問|と}わず // sin importar
?¿Cuál puedes enviar para que te compensen? // Solo el abierto, L2406A // Solo el cerrado, L2407B // Los dos // Ninguno: uno está abierto // Afecta al lote L2406A, y 開封の有無を問わず: da igual que esté abierto.
?¿Es peligroso para ti? // No, porque no tienes alergia // Sí, está en mal estado // Sí, si lo has abierto // No se sabe // くるみアレルギーをお持ちでない方…影響はございません.
#papel // {就業|しゅうぎょう}{規則|きそく}と{休暇|きゅうか} // Las vacaciones según el reglamento // Llevas ocho meses en la empresa y has ido todos los días. Quieres cinco días libres en diciembre, el mes con más trabajo.
= {就業|しゅうぎょう}{規則|きそく}（{抜粋|ばっすい}） // Reglamento interno (extracto)
- {第|だい}21{条|じょう} {入社|にゅうしゃ}{日|び}から6か{月間|げつかん}{継続|けいぞく}{勤務|きんむ}し、{所定|しょてい}{労働日|ろうどうび}の8{割|わり}{以上|いじょう}{出勤|しゅっきん}した{者|もの}には、{10日|とおか}の{年次|ねんじ}{有給|ゆうきゅう}{休暇|きゅうか}を{与|あた}える。 // Art. 21. Quien lleve 6 meses seguidos y haya asistido al menos al 80 % de los días tendrá 10 días de vacaciones pagadas.
- 2 {休暇|きゅうか}を{取得|しゅとく}しようとする{者|もの}は、{原則|げんそく}として{5日前|いつかまえ}までに{所属長|しょぞくちょう}に{届|とど}け{出|で}るものとする。 // 2. Como norma, se avisará al superior con 5 días de antelación.
! 3 {会社|かいしゃ}は、{請求|せいきゅう}された{時季|じき}に{休暇|きゅうか}を{与|あた}えることが{事業|じぎょう}の{正常|せいじょう}な{運営|うんえい}を{妨|さまた}げる{場合|ばあい}に{限|かぎ}り、{他|た}の{時季|じき}に{変更|へんこう}させることができる。 // 3. La empresa solo podrá cambiar las fechas si concederlas impide el funcionamiento normal.
- {第|だい}22{条|じょう} {未|み}{消化|しょうか}の{休暇|きゅうか}は、{翌年度|よくねんど}に{限|かぎ}り{繰|く}り{越|こ}すことができる。 // Art. 22. Las vacaciones no disfrutadas pueden pasar solo al año siguiente.
+ {有給|ゆうきゅう}{休暇|きゅうか} // vacaciones pagadas
+ {届|とど}け{出|で}る // comunicar oficialmente
+ {繰|く}り{越|こ}す // pasar al periodo siguiente
?¿Tienes derecho a esos cinco días? // Sí, aunque podrían cambiarte la fecha // No, hace falta un año // No, solo tienes tres // Sí, y la empresa no puede decir nada // Con seis meses y el 80 % de asistencia hay 10 días. La empresa puede moverlos si impiden el funcionamiento (第21条3).
?No gastas los días este año. ¿Qué pasa? // Valen también el año que viene // Los pierdes // Te los pagan // Valen para siempre // 翌年度に限り繰り越すことができる.
#formulario // {総会|そうかい}と{委任状|いにんじょう} // La junta de vecinos // Eres propietaria del 405. No podrás ir a la junta y no quieres que suba la cuota.
= {第|だい}18{回|かい} {通常|つうじょう}{総会|そうかい}のご{案内|あんない} // XVIII junta ordinaria
$ {議案|ぎあん} | {第一号|だいいちごう} {修繕|しゅうぜん}{積立金|つみたてきん}の{値上|ねあ}げについて // Propuesta 1: subida del fondo de reparaciones
- {欠席|けっせき}される{方|かた}は、{委任状|いにんじょう}または{議決権|ぎけつけん}{行使書|こうししょ}のいずれかを5{月|がつ}{20日|はつか}までに{必|かなら}ずご{提出|ていしゅつ}ください。 // Quien no asista debe entregar una delegación o un voto por escrito antes del 20 de mayo.
_ Ａ {委任状|いにんじょう} | {私|わたし}は＿＿を{代理人|だいりにん}と{定|さだ}め、{議決権|ぎけつけん}の{行使|こうし}を{委任|いにん}します // A. Delegación: nombro a … mi representante y le cedo mi voto
. ※{代理人名|だいりにんめい}の{記載|きさい}がない{場合|ばあい}は、{議長|ぎちょう}に{一任|いちにん}されたものとみなします。 // Si no figura el nombre, se entiende delegado en la presidencia.
_ Ｂ {議決権|ぎけつけん}{行使書|こうししょ} | {第一号|だいいちごう}{議案|ぎあん} {賛成|さんせい}・{反対|はんたい} // B. Voto por escrito: propuesta 1, a favor / en contra
! ご{提出|ていしゅつ}がない{場合|ばあい}、{総会|そうかい}が{成立|せいりつ}しないおそれがあります。 // Sin estos documentos, la junta podría no ser válida.
+ {委任状|いにんじょう} // delegación de voto
+ {議案|ぎあん} // propuesta a votación
+ {一任|いちにん}する // dejarlo todo en manos de
?¿Cómo te aseguras de votar en contra? // Entregando B con 反対 // Entregando A sin poner nombre // No entregando nada // Entregando B con 賛成 // B es tu voto directo. A en blanco se lo da a la presidencia, que votará lo que quiera.
?¿Qué se vota? // Subir el fondo de reparaciones // Cambiar de presidente // Pintar la fachada // Prohibir mascotas // 修繕積立金の値上げ.
#formulario // {個人|こじん}{情報|じょうほう}の{同意書|どういしょ} // Un consentimiento de datos // Te apuntas a un gimnasio. No quieres publicidad ni que otras empresas tengan tus datos.
= {個人|こじん}{情報|じょうほう}の{取|と}り{扱|あつか}いに{関|かん}する{同意書|どういしょ} // Consentimiento para el tratamiento de datos
- ご{記入|きにゅう}いただいた{情報|じょうほう}は、{会員|かいいん}{管理|かんり}および{緊急|きんきゅう}{時|じ}の{連絡|れんらく}の{目的|もくてき}に{限|かぎ}り{利用|りよう}いたします。 // Los datos se usarán solo para gestionar socios y para avisos urgentes.
- {法令|ほうれい}に{基|もと}づく{場合|ばあい}を{除|のぞ}き、ご{本人|ほんにん}の{同意|どうい}なく{第三者|だいさんしゃ}に{提供|ていきょう}することはございません。 // Salvo por ley, no se ceden a terceros sin su consentimiento.
_ ① {上記|じょうき}に{同意|どうい}する（{必須|ひっす}） | □ // ① Acepto lo anterior (obligatorio)
_ ② {新|しん}サービスのご{案内|あんない}を{希望|きぼう}しない | □ // ② No deseo recibir información de novedades
_ ③ {提携|ていけい}{企業|きぎょう}への{情報|じょうほう}{提供|ていきょう}に{同意|どうい}する | □ // ③ Acepto ceder mis datos a empresas asociadas
! ①に{同意|どうい}いただけない{場合|ばあい}、ご{入会|にゅうかい}をお{断|ことわ}りすることがございます。 // Si no acepta ①, podemos rechazar la inscripción.
. ②にチェックのない{場合|ばあい}は、メールをお{送|おく}りすることがあります。 // Si no marca ②, podríamos enviarle correos.
+ {必須|ひっす} // obligatorio
+ {提携|ていけい}{企業|きぎょう} // empresa asociada
+ 〜を{除|のぞ}き // salvo
?¿Qué casillas marcas? // ① y ② // Solo ① // ① y ③ // Las tres // ② está en negativo: hay que marcarla para NO recibir publicidad (希望しない). ③ cedería tus datos.
?¿Cuándo pueden dar tus datos sin preguntarte? // Cuando lo exige la ley // Cuando hay una oferta // Cuando te das de baja // Nunca // 法令に基づく場合を除き.
`;
const PAPELES = [];
{
  let L = 0, t; const n = {};
  for (const l of PAPELES_TEXT.trim().split('\n')) {
    if (l[0] === '@') L = +l[1];
    else if (l[0] === '#') { const [fmt, jp, es, sit] = l.slice(1).split(' // '); n[L] = (n[L] || 0) + 1; PAPELES.push(t = { id: `P${L}_${n[L]}`, lvl: L, fmt, jp, es, sit, ls: [], words: [], qs: [] }); }
    else if (l[0] === '?') { const p = l.slice(1).split(' // '); t.qs.push({ q: p[0], o: p.slice(1, 5), why: p[5] }); }
    else if (l[0] === '+') { const [jp, es] = l.slice(2).split(' // '); t.words.push({ jp, es }); }
    else { const i = l.lastIndexOf(' // '); t.ls.push({ k: l[0], jp: l.slice(2, i), es: l.slice(i + 4) }); }
  }
}
