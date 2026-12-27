'use strict';
// ============================================================
//  CONVERSACIONES DE RESPUESTA LIBRE: los guiones (la mecánica está en js/charla.js)
//  #C nivel // título // en español // quién habla // situación [// casual]
//  >  frase del personaje // traducción
//  ?  lo que hay que decir
//  =  idea :: patrón que la reconoce ({漢字|かな} vale por las dos formas; sin espacios al comparar)
//  !  ejemplo de respuesta // traducción
//  ~  patrón => reacción // traducción   (sin patrón: la de siempre, obligatoria y la última)
//  <  despedida
//  El progreso se guarda por posición: las nuevas, siempre al final de su nivel.
// ============================================================
const CHARLAS_TEXT = `
#C 1 // カフェで // En una cafetería // Camarera // Entras en una cafetería. Te atiende la camarera.
> いらっしゃいませ。{何名様|なんめいさま}ですか。 // Hola, buenas. ¿Cuántas personas son?
? Di cuántas personas sois.
= cuántas personas :: {一人|ひとり}|{二人|ふたり}|[0-9三四五六七八](?:{人|にん}|{名|めい})|[一二](?:{名|めい})|だけ|さんにん|よにん|ごにん|いちめい|にめい|さんめい
! {一人|ひとり}です。 // Solo yo.
! {二人|ふたり}です。 // Somos dos.
~ {一人|ひとり}|1{人|にん}|[1一]{名|めい}|いちめい => お{一人様|ひとりさま}ですね。こちらの {席|せき}へ どうぞ。 // Una persona, muy bien. Por aquí, por favor.
~ => ありがとうございます。こちらの {席|せき}へ どうぞ。 // Gracias. Por aquí, por favor.
> お{飲|の}み{物|もの}は {何|なに}に しますか。 // ¿Qué quiere de beber?
? Pide algo de beber.
= la bebida :: コーヒー|{紅茶|こうちゃ}|{茶|ちゃ}|{水|みず}|ジュース|ミルク|{牛乳|ぎゅうにゅう}|ビール|コーラ|ココア|ラテ|ワイン|レモネード|{酒|さけ}|ソーダ
= pedirlo :: ください|{下|くだ}さい|{願|ねが}い|にします|いただけ|もらえ|ほしいです|{飲|の}みたい|を{頼|たの}
! コーヒーを ください。 // Un café, por favor.
! {冷|つめ}たい お{茶|ちゃ}を お{願|ねが}いします。 // Un té frío, por favor.
~ => はい、かしこまりました。 // Muy bien, enseguida.
> ケーキや サンドイッチも ありますが、いかがですか。 // También hay tarta y sándwiches. ¿Le apetece algo?
? Acepta y di qué quieres, o recházalo con educación.
= aceptar o rechazar :: ごめん|すみません|ケーキ|サンド|パン|{食|た}べ|ください|にします|いいえ|{大丈夫|だいじょうぶ}|{結構|けっこう}|いりません|いらない|{願|ねが}い
! じゃあ、ケーキも お{願|ねが}いします。 // Entonces, póngame también una tarta.
! いいえ、{大丈夫|だいじょうぶ}です。 // No, gracias, así está bien.
~ いいえ|{大丈夫|だいじょうぶ}|{結構|けっこう}|いりません|いらない|ません|ごめん => わかりました。では、お{飲|の}み{物|もの}だけですね。 // De acuerdo. Entonces, solo la bebida.
~ => ありがとうございます。すこし お{待|ま}ちください。 // Gracias. Espere un momento.
> お{待|ま}たせしました。{味|あじ}は どうですか。 // Aquí tiene. ¿Qué tal está?
? Di qué te parece.
= tu opinión :: おいし|{美味|おい}し|うまい|{好|す}き|いいです|{甘|あま}|まずい|まずく|{最高|さいこう}|よくない|{苦|にが}い|{冷|つめ}たい|{熱|あつ}い
! とても おいしいです。 // Está muy rico.
! おいしいですが、すこし {甘|あま}いです。 // Está rico, pero un poco dulce.
~ くない|まずい|きじゃ => すみません。{新|あたら}しいのを {持|も}って きます。 // Lo siento. Le traigo otro.
~ => ありがとうございます。ごゆっくり どうぞ。 // Gracias. Tómese su tiempo.
> ほかに {何|なに}か ありますか。 // ¿Desea algo más?
? Pide la cuenta o pregunta cuánto es.
= pagar :: {会計|かいけい}|いくら|{払|はら}|レシート|{勘定|かんじょう}
! お{会計|かいけい}を お{願|ねが}いします。 // La cuenta, por favor.
! {全部|ぜんぶ}で いくらですか。 // ¿Cuánto es todo?
~ => {全部|ぜんぶ}で {八百円|はっぴゃくえん}です。 // Son ochocientos yenes en total.
< ありがとうございました。また {来|き}て くださいね。 // Muchas gracias. Vuelva pronto.
#C 1 // はじめまして // Conocer a alguien // Yumi // En una fiesta, una chica se acerca a saludarte.
> はじめまして。ゆみです。お{名前|なまえ}は {何|なん}ですか。 // Encantada. Soy Yumi. ¿Cómo te llamas?
? Saluda y di tu nombre.
= un saludo :: はじめまして|{初|はじ}めまして|こんに?ち[はわ]|こんばん[はわ]|よろしく|おはよう|やあ|どうも
= tu nombre :: です|(?:と|って)(?:いい|{言|い}い|{申|もう}し)ます|{名前|なまえ}
! はじめまして。マリアです。よろしく お{願|ねが}いします。 // Encantada. Soy María. Mucho gusto.
! こんばんは。{私|わたし}の {名前|なまえ}は ダニエルです。 // Buenas noches. Me llamo Daniel.
~ => どうぞ よろしく お{願|ねが}いします。 // Mucho gusto.
> お{国|くに}は どちらですか。 // ¿De qué país eres?
? Di de dónde eres.
= tu país o ciudad :: から|{人|じん}|スペイン|メキシコ|コロンビア|アルゼンチン|チリ|ペルー|{国|くに}|アメリカ|イタリア|フランス|ドイツ|ブラジル|ウルグアイ|エクアドル|ベネズエラ|{出身|しゅっしん}|マドリード|バルセロナ
! スペインから {来|き}ました。 // Vengo de España.
! メキシコ{人|じん}です。 // Soy de México.
~ => そうですか。{遠|とお}いですね。 // ¿Ah, sí? Está lejos.
> お{仕事|しごと}は {何|なん}ですか。 // ¿A qué te dedicas?
? Di en qué trabajas o qué estudias.
= a qué te dedicas :: {学生|がくせい}|{会社|かいしゃ}|{先生|せんせい}|{教師|きょうし}|{勉強|べんきょう}|{仕事|しごと}|{働|はたら}|アルバイト|{医者|いしゃ}|{看護|かんご}|エンジニア|{員|いん}|デザイナー|コック|{習|なら}|{店|みせ}|{学校|がっこう}|{大学|だいがく}|{主婦|しゅふ}|{作家|さっか}|{職|しょく}|[士師者]です|しです|しゃです
! {学生|がくせい}です。{大学|だいがく}で {日本語|にほんご}を {勉強|べんきょう}して います。 // Soy estudiante. Estudio japonés en la universidad.
! {会社員|かいしゃいん}です。 // Trabajo en una empresa.
~ => そうですか。いいですね。 // ¿Ah, sí? ¡Qué bien!
> {日本|にほん}の {食|た}べ{物|もの}は {好|す}きですか。 // ¿Te gusta la comida japonesa?
? Contesta y di qué te gusta (o qué no).
= tus gustos :: とても|{好|す}き|{嫌|きら}い|おいし|{美味|おい}し|{苦手|にがて}|{食|た}べ
! はい、{大好|だいす}きです。{寿司|すし}が いちばん {好|す}きです。 // Sí, me encanta. Lo que más me gusta es el sushi.
! {肉|にく}は {好|す}きですが、{魚|さかな}は あまり {好|す}きじゃ ありません。 // La carne me gusta, pero el pescado no mucho.
~ {好|す}き(?:じゃ|では)|{嫌|きら}い|{苦手|にがて}|{食|た}べ(?:ません|られ) => そうですか。{日本|にほん}には いろいろな {料理|りょうり}が ありますよ。 // Entiendo. En Japón hay platos de todo tipo.
~ => {私|わたし}も {大好|だいす}きです。 // A mí también me encanta.
> {土曜日|どようび}に いっしょに {昼|ひる}ごはんを {食|た}べませんか。 // ¿Comemos juntos el sábado?
? Acepta, o di que no puedes.
= tu respuesta :: はい|いいですね|ええ|ぜひ|{行|い}き|{食|た}べま|すみません|ごめん|ちょっと|だめ|{大丈夫|だいじょうぶ}|{嬉|うれ}し|いいえ|{忙|いそが}し|うん|いい(?:です)?よ
! いいですね。ぜひ {行|い}きましょう。 // ¡Qué buena idea! Vamos.
! すみません。{土曜日|どようび}は ちょっと……。 // Lo siento. El sábado no me viene bien…
~ ちょっと|すみません|ごめん|だめ|いいえ|{忙|いそが}し|ません => そうですか。じゃあ、また {今度|こんど}。 // Ah, bueno. Otra vez será.
~ => よかった！{十二時|じゅうにじ}に {駅|えき}で {会|あ}いましょう。 // ¡Genial! Quedamos a las doce en la estación.
< じゃあ、またね。 // ¡Hasta luego!
#C 1 // {道|みち}を {聞|き}く // Preguntar el camino // Agente // Te has perdido y entras en una comisaría de barrio.
> こんにちは。どう しましたか。 // Buenas. ¿Qué le ocurre?
? Di adónde quieres ir y pregunta dónde está o cómo se va.
= el lugar :: ..[はわ]どこ|..[へに]{行|い}きたい|{駅|えき}|ホテル|{寺|てら}|{神社|じんじゃ}|{美術館|びじゅつかん}|{病院|びょういん}|トイレ|{銀行|ぎんこう}|コンビニ|{公園|こうえん}|レストラン|スーパー|{空港|くうこう}|{城|しろ}|{郵便局|ゆうびんきょく}|{博物館|はくぶつかん}|{海|うみ}|デパート|{図書館|としょかん}|バス|{学校|がっこう}|{店|みせ}
= la pregunta :: どこ|どう|どちら|{行|い}きたい|{教|おし}え|{道|みち}|ありますか
! すみません、{駅|えき}は どこですか。 // Perdone, ¿dónde está la estación?
! {美術館|びじゅつかん}へ {行|い}きたいです。どうやって {行|い}きますか。 // Quiero ir al museo de arte. ¿Cómo se va?
~ => まっすぐ {行|い}って、{二|ふた}つ{目|め}の {角|かど}を {右|みぎ}に {曲|ま}がって ください。 // Siga recto y gire a la derecha en la segunda esquina.
> わかりましたか。 // ¿Lo ha entendido?
? Pide que lo repita más despacio, o repite el camino para comprobarlo.
= repetir o confirmar :: もう{一度|いちど}|もう1{度|ど}|{右|みぎ}|まっすぐ|ゆっくり|{分|わ}かり|{二|ふた}つ|2つ|{角|かど}
! すみません、もう{一度|いちど} ゆっくり お{願|ねが}いします。 // Perdone, ¿me lo repite despacio, por favor?
! {二|ふた}つ{目|め}の {角|かど}を {右|みぎ}ですね。わかりました。 // La segunda esquina a la derecha, ¿verdad? Entendido.
~ もう|ゆっくり|かりません => はい。まっすぐ {行|い}って、{二|ふた}つ{目|め}を {右|みぎ}です。 // Claro. Recto, y la segunda a la derecha.
~ => そうです。{大丈夫|だいじょうぶ}ですね。 // Eso es. Perfecto.
> {近|ちか}いですから、{歩|ある}いて {行|い}けますよ。 // Está cerca: puede ir andando.
? Pregunta cuánto se tarda.
= el tiempo :: ど[のれ][くぐ]らい|{何分|なんぷん}|{何分|なんふん}|{時間|じかん}|かかりますか|{遠|とお}い
! どのくらい かかりますか。 // ¿Cuánto se tarda?
! {何分|なんぷん}ぐらいですか。 // ¿Unos cuántos minutos son?
~ => {十分|じゅっぷん}ぐらいです。 // Unos diez minutos.
> {日本|にほん}は {初|はじ}めてですか。 // ¿Es su primera vez en Japón?
? Cuéntale si es la primera vez.
= primera vez o no :: {初|はじ}めて|[0-9二三四五]{回|かい}|にかい|さんかい|いいえ|はい|{前|まえ}に|{去年|きょねん}|{住|す}んで|{来|き}ました
! はい、{初|はじ}めてです。とても {楽|たの}しいです。 // Sí, es la primera vez. Me lo estoy pasando muy bien.
! いいえ、{二回目|にかいめ}です。{去年|きょねん}も {来|き}ました。 // No, es la segunda. También vine el año pasado.
~ => そうですか。{楽|たの}しんで くださいね。 // ¿Ah, sí? Que lo disfrute.
> では、{気|き}を つけて {行|い}って ください。 // Bueno, vaya con cuidado.
? Dale las gracias.
= dar las gracias :: ありがとう|{有難|ありがと}う|{助|たす}かり|どうも
! どうも ありがとうございました。 // Muchas gracias.
! ありがとうございます。{助|たす}かりました。 // Gracias. Me ha sido de gran ayuda.
~ => いいえ、どういたしまして。 // No hay de qué.
< いってらっしゃい。 // ¡Que vaya bien!
#C 1 // {週末|しゅうまつ}の {話|はなし} // El fin de semana // Profesora // Lunes por la mañana, en clase de japonés.
> おはようございます。{週末|しゅうまつ}は {何|なに}を しましたか。 // Buenos días. ¿Qué hicisteis el fin de semana?
? Cuenta algo que hiciste, en pasado.
= algo en pasado :: ました|でした|をした|[っい]た$|[べみね]た$
! {友達|ともだち}と {映画|えいが}を {見|み}ました。 // Vi una película con un amigo.
! {何|なに}も しませんでした。うちで {休|やす}みました。 // No hice nada. Descansé en casa.
~ ませんでした|{休|やす}みました|{寝|ね}ました => そうですか。{休|やす}みも {大切|たいせつ}ですね。 // Ya veo. Descansar también es importante.
~ => そうですか。いいですね。 // ¿Ah, sí? ¡Qué bien!
> だれと いましたか。 // ¿Con quién estuviste?
? Di con quién.
= con quién :: と$|ペット|{友達|ともだち}|{友|とも}だち|{家族|かぞく}|{母|はは}|{父|ちち}|{兄|あに}|{姉|あね}|{弟|おとうと}|{妹|いもうと}|{彼|かれ}|{彼女|かのじょ}|{一人|ひとり}|1{人|にん}|{犬|いぬ}|{猫|ねこ}|さんと|{夫|おっと}|{妻|つま}|{子供|こども}|{子|こ}ども|{両親|りょうしん}|と(?:いました|{行|い}き|{食|た}べ|いっしょ|{一緒|いっしょ})
! {家族|かぞく}と いました。 // Con mi familia.
! {一人|ひとり}でした。 // Estuve solo.
~ {一人|ひとり}|1{人|にん} => {一人|ひとり}の {時間|じかん}も いいですね。 // También está bien tener tiempo para uno mismo.
~ => {楽|たの}しい {週末|しゅうまつ}でしたね。 // Fue un fin de semana divertido, ¿eh?
> {週末|しゅうまつ}は どうでしたか。 // ¿Y qué tal fue?
? Di qué te pareció, en pasado.
= opinión en pasado :: かった|でした|だった|ました
! とても {楽|たの}しかったです。 // Fue muy divertido.
! ちょっと {忙|いそが}しかったです。でも、よかったです。 // Estuve un poco ocupado, pero estuvo bien.
~ つまらな|{疲|つか}れ|{大変|たいへん}|{悪|わる}|くなかった|{寒|さむ}|{忙|いそが}し => そうですか。{大変|たいへん}でしたね。 // Vaya, qué duro.
~ => それは よかったですね。 // Me alegro.
> {今週|こんしゅう}は {何|なに}を したいですか。 // ¿Qué quieres hacer esta semana?
? Di algo que quieres hacer.
= lo que quieres hacer :: たい|つもり|{予定|よてい}|ます
! {新|あたら}しい レストランに {行|い}きたいです。 // Quiero ir a un restaurante nuevo.
! {毎日|まいにち} {日本語|にほんご}を {勉強|べんきょう}したいです。 // Quiero estudiar japonés todos los días.
~ => いいですね。がんばって ください。 // ¡Muy bien! Ánimo.
> では、{何|なに}か {質問|しつもん}は ありますか。 // Bueno, ¿alguna pregunta?
? Haz una pregunta, o di que no tienes.
= preguntar o decir que no :: か$|ありません|ないです|{大丈夫|だいじょうぶ}|いいえ|{意味|いみ}|{教|おし}え
! 「{週末|しゅうまつ}」は どういう {意味|いみ}ですか。 // ¿Qué significa «shūmatsu»?
! いいえ、ありません。 // No, ninguna.
~ ありません|ないです|いいえ|{大丈夫|だいじょうぶ} => わかりました。 // De acuerdo.
~ => いい {質問|しつもん}ですね。{後|あと}で いっしょに {見|み}ましょう。 // Buena pregunta. Luego lo vemos juntos.
< では、{授業|じゅぎょう}を {始|はじ}めましょう。 // Bueno, empecemos la clase.
#C 2 // {病院|びょういん}で // En el médico // Médico // No te encuentras bien y has ido al médico.
> どうぞ、{座|すわ}って ください。{今日|きょう}は どう しましたか。 // Siéntese, por favor. ¿Qué le pasa hoy?
? Explica qué te duele o qué te pasa.
= el síntoma :: {痛|いた}|{熱|ねつ}|{咳|せき}|{風邪|かぜ}|{気分|きぶん}|{気持|きも}ち|{具合|ぐあい}|{調子|ちょうし}|{吐|は}|けが|{怪我|けが}|{疲|つか}れ|だる|{眠|ねむ}れ|めまい|{鼻水|はなみず}|{寒気|さむけ}
! {頭|あたま}が {痛|いた}くて、{熱|ねつ}も あります。 // Me duele la cabeza y también tengo fiebre.
! {昨日|きのう}から {咳|せき}が {止|と}まらないんです。 // Desde ayer no paro de toser.
~ => それは {大変|たいへん}ですね。 // Vaya, qué mal.
> いつからですか。 // ¿Desde cuándo?
? Di desde cuándo estás así.
= desde cuándo :: ぐらい|くらい|{日|にち}|{週間|しゅうかん}|{昨日|きのう}|{今朝|けさ}|{昨夜|ゆうべ}|{夕|ゆう}べ|おととい|から|{前|まえ}|{先週|せんしゅう}|{今日|きょう}|{昨晩|さくばん}
! {昨日|きのう}の {夜|よる}からです。 // Desde anoche.
! {三日|みっか}ぐらい {前|まえ}からです。 // Desde hace unos tres días.
~ => わかりました。ちょっと {診|み}て みましょう。 // Entendido. Vamos a ver.
> {今|いま}、{何|なに}か {薬|くすり}を {飲|の}んで いますか。アレルギーは ありませんか。 // ¿Toma algún medicamento ahora? ¿Tiene alguna alergia?
? Di si tomas algo o si tienes alergia.
= medicinas o alergias :: {薬|くすり}|アレルギー|{飲|の}|ありません|ないです|いいえ|あります|{何|なに}も
! いいえ、{何|なに}も {飲|の}んで いません。アレルギーも ありません。 // No, no tomo nada. Tampoco tengo alergias.
! {薬|くすり}は {飲|の}んで いませんが、{卵|たまご}の アレルギーが あります。 // No tomo medicinas, pero tengo alergia al huevo.
~ アレルギーが(?:あり|ある) => そうですか。{気|き}を つけて {薬|くすり}を {選|えら}びますね。 // Entiendo. Elegiré el medicamento con cuidado.
~ => わかりました。{薬|くすり}を {三日分|みっかぶん} {出|だ}しますね。 // De acuerdo. Le receto medicinas para tres días.
> {食|た}べた {後|あと}で {飲|の}んで ください。{何|なに}か {聞|き}きたい ことは ありますか。 // Tómelas después de comer. ¿Quiere preguntar algo?
? Pregunta si puedes hacer algo: bañarte, trabajar, beber alcohol…
= preguntar si puedes :: か$|[てで]も?(?:いい|{良|よ}い|{構|かま}い|{大丈夫|だいじょうぶ})|{大丈夫|だいじょうぶ}ですか|できますか|(?:ほう|{方|ほう})がいい|いけませんか|[れけえめせ]ますか
! お{風呂|ふろ}に {入|はい}っても いいですか。 // ¿Puedo bañarme?
! {明日|あした}、{仕事|しごと}に {行|い}っても {大丈夫|だいじょうぶ}ですか。 // ¿Puedo ir mañana a trabajar?
~ {酒|さけ}|ビール|ワイン => お{酒|さけ}は、{治|なお}るまで {飲|の}まないで ください。 // Alcohol, nada hasta que se cure.
~ {風呂|ふろ}|シャワー => {熱|ねつ}が {下|さ}がったら、{大丈夫|だいじょうぶ}ですよ。 // Cuando le baje la fiebre, sin problema.
~ {仕事|しごと}|{会社|かいしゃ}|{学校|がっこう}|{運動|うんどう}|スポーツ|{走|はし} => {二|に}、{三日|さんにち}は {休|やす}んだ ほうが いいですね。 // Es mejor que descanse dos o tres días.
~ いつ|{何日|なんにち} => {三日|みっか}ぐらいで よく なると {思|おも}います。 // Creo que en unos tres días estará mejor.
~ {食|た}べ => おかゆや うどんが いいですよ。 // Le irán bien las gachas de arroz o el udon.
~ => {無理|むり}を しなければ、{大丈夫|だいじょうぶ}ですよ。 // Si no se fuerza, no hay problema.
> では、お{大事|だいじ}に。 // Que se mejore.
? Da las gracias.
= dar las gracias :: ありがとう|どうも|{世話|せわ}に
! ありがとうございました。 // Muchas gracias.
! どうも ありがとうございます。ゆっくり {休|やす}みます。 // Muchas gracias. Descansaré bien.
~ => いいえ。ゆっくり {休|やす}んで くださいね。 // De nada. Descanse bien.
< {治|なお}らなかったら、また {来|き}て ください。 // Si no se cura, vuelva.
#C 2 // ホテルの フロント // Un problema en el hotel // Recepcionista // Algo no funciona en tu habitación y llamas a recepción.
> はい、フロントで ございます。 // Recepción, dígame.
? Di qué habitación es y qué no funciona: el aire, la ducha, el wifi…
= la habitación :: [0-9]|{号室|ごうしつ}|{部屋|へや}
= el problema :: ない|ません|{壊|こわ}れ|おかし|つなが|{寒|さむ}|{暑|あつ}|うるさ|{変|へん}|{困|こま}
! 305{号室|ごうしつ}ですが、エアコンが つかないんです。 // Soy de la habitación 305: no se enciende el aire acondicionado.
! すみません。{部屋|へや}の シャワーから お{湯|ゆ}が {出|で}ません。 // Perdone. En la ducha de la habitación no sale agua caliente.
~ => {申|もう}し{訳|わけ} ございません。すぐに {係|かかり}の {者|もの}が {伺|うかが}います。 // Lo sentimos mucho. Ahora mismo va alguien.
> {今|いま}、お{部屋|へや}に いらっしゃいますか。 // ¿Está usted en la habitación?
? Di si estás, o cuándo vuelves.
= dónde estás o cuándo vuelves :: います|{居|い}ます|いません|{出|で}|{戻|もど}|{帰|かえ}|{時|じ}|{外|そと}|ロビー|はい|{後|あと}|ここ
! はい、{部屋|へや}に います。 // Sí, estoy en la habitación.
! {今|いま}は {外|そと}に いますが、{六時|ろくじ}ごろ {戻|もど}ります。 // Ahora estoy fuera, pero vuelvo sobre las seis.
~ => かしこまりました。 // De acuerdo.
> {直|なお}らない {場合|ばあい}は、お{部屋|へや}を {変|か}えても よろしいですか。 // Si no se puede arreglar, ¿le importa cambiar de habitación?
? Acepta, o explica qué prefieres.
= tu respuesta :: はい|{大丈夫|だいじょうぶ}|{願|ねが}い|いいです|{構|かま}いません|(?:ほう|{方|ほう})がいい|たい|{部屋|へや}|いいえ|{困|こま}|たくな
! はい、{大丈夫|だいじょうぶ}です。お{願|ねが}いします。 // Sí, no hay problema. Gracias.
! できれば、この {部屋|へや}に {泊|と}まりたいです。 // Si puede ser, preferiría quedarme en esta.
~ たくない|いいえ|このまま|{困|こま}|この{部屋|へや} => わかりました。できるだけ {早|はや}く {直|なお}します。 // Entendido. Lo arreglaremos cuanto antes.
~ => ありがとうございます。{準備|じゅんび}して おきます。 // Gracias. La dejaremos preparada.
> {明日|あした}の {朝食|ちょうしょく}は {何時|なんじ}に なさいますか。 // ¿A qué hora desea desayunar mañana?
? Di una hora, o que no vas a desayunar.
= la hora :: {時|じ}|{半|はん}|いりません|いらない|{食|た}べません|{結構|けっこう}
! {七時半|しちじはん}に お{願|ねが}いします。 // A las siete y media, por favor.
! {朝|あさ} {早|はや}く {出|で}るので、{朝食|ちょうしょく}は いりません。 // Salgo temprano, así que no quiero desayuno.
~ いりません|いらない|{食|た}べません|{結構|けっこう} => かしこまりました。{朝食|ちょうしょく}は なしですね。 // Entendido: sin desayuno.
~ => かしこまりました。お{待|ま}ちして おります。 // Muy bien. Le esperamos.
> ほかに {何|なに}か ございますか。 // ¿Alguna cosa más?
? Pide algo (una toalla, un taxi…) o di que eso es todo.
= pedir o terminar :: ください|{願|ねが}い|{大丈夫|だいじょうぶ}|ありません|ないです|ほしい|もらえ|いただけ|{結構|けっこう}|{以上|いじょう}|か$|たい
! タオルを もう{一枚|いちまい} いただけますか。 // ¿Me puede dar otra toalla?
! いいえ、それだけです。ありがとうございます。{大丈夫|だいじょうぶ}です。 // No, solo eso. Gracias, está todo bien.
~ {大丈夫|だいじょうぶ}|ありません|ないです|{結構|けっこう}|{以上|いじょう} => かしこまりました。 // De acuerdo.
~ => はい、すぐに ご{用意|ようい}します。 // Sí, enseguida se lo preparamos.
< どうぞ ごゆっくり お{過|す}ごしください。 // Que tenga una buena estancia.
#C 2 // {友達|ともだち}と {約束|やくそく} // Quedar con una amiga // Aya // Una amiga te llama para hacer planes. Entre amigos se habla sin です ni ます. // casual
> ねえ、{今度|こんど}の {日曜日|にちようび}、{暇|ひま}？ // Oye, ¿este domingo estás libre?
? Di si estás libre; si no, explica por qué.
= si estás libre :: {暇|ひま}|{空|あ}いて|うん|はい|ううん|いいえ|ごめん|{忙|いそが}し|{大丈夫|だいじょうぶ}|{用事|ようじ}|{予定|よてい}|バイト|{仕事|しごと}
! うん、{暇|ひま}だよ。{何|なに}か する？ // Sí, estoy libre. ¿Hacemos algo?
! ごめん、{日曜日|にちようび}は バイトが あるんだ。 // Perdona, el domingo trabajo.
~ ごめん|{忙|いそが}し|{用事|ようじ}|{予定|よてい}が|バイト|{仕事|しごと}|ううん|{暇|ひま}じゃない => そっか。じゃあ、{土曜日|どようび}に しよう。 // Vaya. Pues quedamos el sábado.
~ => やった！じゃあ、{出|で}かけよう。 // ¡Bien! Pues salgamos.
> {映画|えいが}と {美術館|びじゅつかん}と、どっちが いい？ // ¿Qué prefieres, cine o museo?
? Elige y da una razón.
= tu elección :: {映画|えいが}|{美術館|びじゅつかん}|どっち|どちら|カラオケ|{買|か}い{物|もの}|{公園|こうえん}|{海|うみ}
= una razón :: から|ので|{好|す}き|たい|{面白|おもしろ}|んだ|[いるだ]し
! {映画|えいが}の ほうが いいな。{見|み}たい {映画|えいが}が あるから。 // Mejor el cine, que hay una película que quiero ver.
! {美術館|びじゅつかん}が いい。{絵|え}を {見|み}るのが {好|す}きなんだ。 // El museo. Me gusta ver cuadros.
~ => いいね。そう しよう！ // ¡Vale! ¡Hagamos eso!
> じゃあ、{何時|なんじ}に どこで {会|あ}う？ // Entonces, ¿a qué hora y dónde quedamos?
? Propón hora y lugar.
= la hora :: {時|じ}|{半|はん}|{午後|ごご}|{昼|ひる}|{朝|あさ}
= el lugar :: で|{駅|えき}|{前|まえ}
! {二時|にじ}に {駅|えき}の {前|まえ}で {会|あ}おう。 // Quedamos a las dos delante de la estación.
! {十一時|じゅういちじ}に {駅|えき}の カフェは どう？ // ¿Qué tal a las once en la cafetería de la estación?
~ => オッケー。{遅|おく}れないでね。 // Vale. No llegues tarde, ¿eh?
> もし {雨|あめ}が {降|ふ}ったら、どう する？ // ¿Y si llueve?
? Propón qué hacer si llueve.
= el plan B :: {家|いえ}|うち|{映画|えいが}|カフェ|{喫茶店|きっさてん}|{行|い}|よう|しましょう|{中止|ちゅうし}|{来週|らいしゅう}|{傘|かさ}|{買|か}い{物|もの}|ゲーム|カラオケ|{関係|かんけい}ない|{大丈夫|だいじょうぶ}
! {雨|あめ}だったら、うちで ゲームを しよう。 // Si llueve, jugamos a algo en mi casa.
! {傘|かさ}を {持|も}って {行|い}けば、{大丈夫|だいじょうぶ}だよ。 // Si llevamos paraguas, no pasa nada.
~ => うん、それが いいね。 // Sí, buena idea.
> わかった。{何|なに}か あったら {連絡|れんらく}してね。 // Vale. Si pasa algo, avísame.
? Di que sí y despídete.
= decir que sí o despedirte :: うん|はい|{分|わ}かった|{了解|りょうかい}|オッケー|またね|じゃあね|{連絡|れんらく}|{楽|たの}しみ|バイバイ
! うん、わかった。じゃあ、またね。 // Sí, vale. ¡Nos vemos!
! オッケー。{楽|たの}しみに してるね。 // Vale. ¡Qué ganas!
~ => うん、{楽|たの}しみ！ // Sí, ¡qué ganas!
< じゃあ、またね！ // ¡Hasta entonces!
#C 2 // アルバイトの {面接|めんせつ} // Entrevista para un trabajo // Encargada // Te presentas a un trabajo por horas en un restaurante.
> では、{自己紹介|じこしょうかい}を お{願|ねが}いします。 // Bien, preséntese, por favor.
? Di tu nombre y algo sobre ti.
= tu nombre :: です|{申|もう}し|(?:と|って)(?:いい|{言|い}い)ます|{名前|なまえ}
= algo sobre ti :: から{来|き}|{学生|がくせい}|{勉強|べんきょう}|{仕事|しごと}|{住|す}んで|{歳|さい}|{好|す}き|{人|じん}|{出身|しゅっしん}|{趣味|しゅみ}|{働|はたら}|{留学|りゅうがく}
! マリアと {申|もう}します。スペインから {来|き}ました。{今|いま}、{日本語学校|にほんごがっこう}で {勉強|べんきょう}して います。 // Me llamo María. Vengo de España y estudio en una escuela de japonés.
! ダニエルです。{大学生|だいがくせい}で、{料理|りょうり}が {好|す}きです。 // Soy Daniel. Soy universitario y me gusta cocinar.
~ => ありがとうございます。 // Gracias.
> どうして この {店|みせ}で {働|はたら}きたいんですか。 // ¿Por qué quiere trabajar aquí?
? Da una razón.
= la razón :: から|ので|ため|たい|{思|おも}|{好|す}き|{近|ちか}い|{興味|きょうみ}
! {日本|にほん}の {料理|りょうり}に {興味|きょうみ}が あるからです。 // Porque me interesa la cocina japonesa.
! {家|いえ}から {近|ちか}いですし、{日本語|にほんご}も {練習|れんしゅう}したいと {思|おも}って います。 // Está cerca de casa y, además, quiero practicar japonés.
~ => なるほど。 // Ya veo.
> {一週間|いっしゅうかん}に {何日|なんにち}ぐらい {働|はたら}けますか。 // ¿Cuántos días a la semana puede trabajar?
? Di cuántos días o qué días puedes.
= los días :: {日|にち}|{日|か}|{曜日|ようび}|{毎日|まいにち}|{週末|しゅうまつ}|{回|かい}|[0-9]
! {週|しゅう}に {三日|みっか} {働|はたら}けます。 // Puedo trabajar tres días por semana.
! {土曜日|どようび}と {日曜日|にちようび}なら、{大丈夫|だいじょうぶ}です。 // Sábados y domingos me van bien.
~ => わかりました。それは {助|たす}かります。 // Entendido. Eso nos viene bien.
> {日本語|にほんご}で お{客|きゃく}さんと {話|はな}せますか。 // ¿Puede hablar en japonés con los clientes?
? Di qué puedes hacer y, si quieres, qué te cuesta todavía.
= lo que puedes o te cuesta :: {話|はな}せ|でき|{聞|き}け|{読|よ}め|{書|か}け|{大丈夫|だいじょうぶ}|{少|すこ}し|まだ|{難|むずか}し|{勉強|べんきょう}|{頑張|がんば}|{練習|れんしゅう}
! {簡単|かんたん}な {会話|かいわ}なら できます。でも、{敬語|けいご}は まだ {難|むずか}しいです。 // Una conversación sencilla, sí. Pero el lenguaje formal todavía me cuesta.
! はい、{少|すこ}し {話|はな}せます。もっと {頑張|がんば}ります。 // Sí, hablo un poco. Me esforzaré más.
~ => {正直|しょうじき}に {言|い}って くれて、ありがとうございます。 // Gracias por ser sincero.
> {最後|さいご}に、{何|なに}か {聞|き}きたい ことは ありますか。 // Para terminar, ¿quiere preguntar algo?
? Pregunta algo sobre el trabajo: el sueldo, el horario, la ropa…
= la pregunta :: か$|{教|おし}え|{時給|じきゅう}|{給料|きゅうりょう}|ありません|{特|とく}に
! {時給|じきゅう}は いくらですか。 // ¿Cuánto se paga por hora?
! {仕事|しごと}は {何時|なんじ}から {何時|なんじ}までですか。 // ¿De qué hora a qué hora es el trabajo?
~ {時給|じきゅう}|{給料|きゅうりょう}|いくら => {時給|じきゅう}は {千二百円|せんにひゃくえん}です。 // Son mil doscientos yenes la hora.
~ {何時|なんじ}|{時間|じかん} => {朝|あさ} {九時|くじ}から {午後|ごご} {五時|ごじ}までです。 // De nueve de la mañana a cinco de la tarde.
~ {服|ふく} => {制服|せいふく}は {店|みせ}で {用意|ようい}します。 // El uniforme lo pone el restaurante.
~ ありません|{特|とく}に|ないです => わかりました。 // De acuerdo.
~ => それは、{後|あと}で {詳|くわ}しく {説明|せつめい}しますね。 // Eso se lo explico luego con detalle.
< では、{来週|らいしゅう}までに {連絡|れんらく}します。 // Bien, le diremos algo antes de la semana que viene.
#C 3 // {返品|へんぴん} // Devolver una compra // Dependienta // Lo que compraste ayer ha salido defectuoso y vuelves a la tienda.
> いらっしゃいませ。どうなさいましたか。 // Buenas. ¿En qué puedo ayudarle?
? Explica que compraste algo y qué problema tiene.
= que lo compraste :: {買|か}っ|{買|か}い|{購入|こうにゅう}
= el problema :: {壊|こわ}れ|{動|うご}か|{傷|きず}|{穴|あな}|{破|やぶ}れ|サイズ|{合|あ}わ|ない|ません|{汚|よご}れ|{違|ちが}
! {昨日|きのう} ここで {買|か}った イヤホンなんですが、{片方|かたほう}から {音|おと}が {出|で}ないんです。 // Son los auriculares que compré aquí ayer: por un lado no se oyen.
! {先週|せんしゅう} {買|か}った {靴|くつ}に {傷|きず}が あったので、{見|み}て いただけますか。 // Los zapatos que compré la semana pasada tenían un arañazo. ¿Los puede mirar?
~ => それは {大変|たいへん} {失礼|しつれい}いたしました。 // Le pedimos mil disculpas.
> レシートは お{持|も}ちでしょうか。 // ¿Tiene el recibo?
? Di que lo tienes, o que lo has perdido y pregunta si hay otra solución.
= el recibo :: あります|{持|も}って|はい|これ|{無|な}く|ない|ありません|{捨|す}て|{忘|わす}れ|カード|アプリ
! はい、{持|も}って います。これです。 // Sí, lo tengo. Aquí está.
! {無|な}くして しまったんですが、カードで {払|はら}いました。それでも {大丈夫|だいじょうぶ}でしょうか。 // Lo he perdido, pero pagué con tarjeta. ¿Sirve igual?
~ {無|な}く|ない|ありません|{捨|す}て|{忘|わす}れ|ません => お{支払|しはら}いの {記録|きろく}で {確認|かくにん}できますので、ご{安心|あんしん}ください。 // Podemos comprobarlo con el registro del pago, no se preocupe.
~ => ありがとうございます。{確認|かくにん}いたしました。 // Gracias. Comprobado.
> {交換|こうかん}と {返金|へんきん}、どちらが よろしいですか。 // ¿Prefiere un cambio o que le devolvamos el dinero?
? Elige y explica por qué.
= tu elección :: {交換|こうかん}|{返金|へんきん}|{金|かね}|{換|か}え|{返|かえ}して
= el motivo :: ので|から|ため|んです|たい|[いるだ]し
! {気|き}に {入|い}って いるので、{同|おな}じ ものと {交換|こうかん}して ください。 // Me gusta, así que cámbiemelo por otro igual.
! {急|いそ}いで いて もう {別|べつ}の {店|みせ}で {買|か}ったので、{返金|へんきん}を お{願|ねが}いします。 // Me corría prisa y ya he comprado otro en otra tienda, así que prefiero el reembolso.
~ => かしこまりました。 // De acuerdo.
> お{手続|てつづ}きに {十五分|じゅうごふん}ほど かかりますが、お{時間|じかん}は {大丈夫|だいじょうぶ}ですか。 // El trámite tarda unos quince minutos. ¿Tiene tiempo?
? Di que no hay problema, o que tienes prisa y propón otra cosa.
= tu respuesta :: {大丈夫|だいじょうぶ}|{待|ま}|{急|いそ}|{時間|じかん}|{後|あと}で|また|{戻|もど}|はい|{構|かま}いません|{問題|もんだい}|{明日|あした}
! はい、{構|かま}いません。ここで {待|ま}って います。 // Sí, sin problema. Espero aquí.
! ちょっと {急|いそ}いで いるので、{後|あと}で {取|と}りに {来|き}ても いいですか。 // Tengo un poco de prisa. ¿Puedo pasar luego a recogerlo?
~ {急|いそ}|{時間|じかん}が(?:ない|ありません)|{後|あと}で|{明日|あした} => では、ご{都合|つごう}の いい {時|とき}に お{越|こ}しください。 // Entonces, venga cuando le vaya bien.
~ => ありがとうございます。{少々|しょうしょう} お{待|ま}ちください。 // Gracias. Espere un momento, por favor.
> この {度|たび}は ご{迷惑|めいわく}を おかけして、{申|もう}し{訳|わけ} ありませんでした。 // Sentimos mucho las molestias.
? Responde con amabilidad.
= una respuesta amable :: いえ|いいえ|{大丈夫|だいじょうぶ}|ありがとう|{助|たす}か|とんでも|{気|き}にし
! いえ、{丁寧|ていねい}に {対応|たいおう}して いただいて、{助|たす}かりました。 // No, al contrario: me han atendido muy bien.
! {大丈夫|だいじょうぶ}です。どうぞ {気|き}に しないで ください。 // Está bien, no se preocupe.
~ => そう {言|い}って いただけると、{助|たす}かります。 // Se lo agradezco mucho.
< またの お{越|こ}しを お{待|ま}ちして おります。 // Esperamos verle de nuevo.
#C 3 // {休|やす}みを {取|と}りたい // Pedir un día libre // Jefe // Necesitas un día libre y hablas con tu jefe.
> お{疲|つか}れ。{話|はなし}って {何|なに}？ // Hola. ¿De qué querías hablar?
? Pide un día libre y di cuándo.
= pedir el día :: {休|やす}
= cuándo :: {曜日|ようび}|{日|にち}|{日|か}|{来週|らいしゅう}|{再来週|さらいしゅう}|{来月|らいげつ}|{明日|あした}|{月|がつ}|{週|しゅう}
! {来週|らいしゅう}の {金曜日|きんようび}に {休|やす}ませて いただけないでしょうか。 // ¿Podría tomarme libre el viernes que viene?
! すみません、{十日|とおか}に {休|やす}みを {取|と}っても よろしいですか。 // Perdone, ¿puedo cogerme el día diez?
~ => ああ、{休|やす}みか。 // Ah, un día libre.
> {急|きゅう}だね。{何|なに}か あったの？ // Qué repentino. ¿Ha pasado algo?
? Explica el motivo.
= el motivo :: ので|から|ため|んです|{家族|かぞく}|{病院|びょういん}|{結婚|けっこん}|{用事|ようじ}|{引|ひ}っ{越|こ}|{試験|しけん}|ことにな
! {国|くに}から {両親|りょうしん}が {来|く}ることに なったんです。 // Es que van a venir mis padres de mi país.
! {友人|ゆうじん}の {結婚式|けっこんしき}に {出席|しゅっせき}する ためです。 // Es para ir a la boda de un amigo.
~ => なるほど、そういう ことか。 // Ah, es por eso.
> ただ、その {日|ひ}は {会議|かいぎ}が あるよね。どう する つもり？ // Pero ese día hay una reunión. ¿Cómo piensas hacerlo?
? Propón una solución.
= la solución :: {代|か}わ|{頼|たの}|{準備|じゅんび}|{資料|しりょう}|オンライン|{変|か}え|{前|まえ}|{終|お}わら|{参加|さんか}|{願|ねが}い|{連絡|れんらく}|{任|まか}|ておき|{送|おく}|{午前|ごぜん}
! {資料|しりょう}を {前|まえ}の {日|ひ}までに {準備|じゅんび}して おきます。 // Dejaré los documentos listos el día antes.
! {田中|たなか}さんに {代|か}わりに {出|で}て もらえるように、もう {頼|たの}みました。 // Ya le he pedido a Tanaka que vaya en mi lugar.
~ => うん、それなら {安心|あんしん}だ。 // Bien, así me quedo tranquilo.
> {休|やす}みの {間|あいだ}、{連絡|れんらく}は {取|と}れる？ // Mientras estés fuera, ¿se te puede localizar?
? Di cómo o cuándo pueden localizarte, o que será difícil.
= si se te puede localizar :: {電話|でんわ}|メール|{連絡|れんらく}|はい|{出|で}られ|{取|と}れ|{難|むずか}し|{大丈夫|だいじょうぶ}|{返事|へんじ}|{無理|むり}|でき
! メールなら、{夜|よる}に {確認|かくにん}できます。 // Por correo, puedo mirarlo por la noche.
! {昼間|ひるま}は {電話|でんわ}に {出|で}られないかもしれませんが、{後|あと}で かけ{直|なお}します。 // De día quizá no pueda coger el teléfono, pero devolveré la llamada.
~ => わかった。{急|いそ}ぎの {用|よう}だけに するよ。 // Entendido. Solo si es urgente.
> じゃあ、{許可|きょか}するよ。ゆっくり {休|やす}んで。 // Pues concedido. Descansa.
? Da las gracias.
= dar las gracias :: ありがとう|{助|たす}か|{感謝|かんしゃ}|{恐|おそ}れ{入|い}
! ありがとうございます。ご{迷惑|めいわく}を おかけしないように します。 // Gracias. Procuraré no causar molestias.
! {助|たす}かります。{戻|もど}ったら、また {頑張|がんば}ります。 // Me salva. Cuando vuelva, me pondré las pilas.
~ => {気|き}に しないで。お{互|たが}い{様|さま}だから。 // No te preocupes. Hoy por ti, mañana por mí.
< じゃあ、よろしくね。 // Venga, quedamos así.
#C 3 // {都会|とかい}と {田舎|いなか} // ¿Ciudad o campo? // Hana // Charlas con una amiga sobre dónde viviríais. Podéis hablar con confianza. // casual
> {将来|しょうらい} {住|す}むなら、{都会|とかい}と {田舎|いなか}、どっちが いいと {思|おも}う？ // Para vivir en el futuro, ¿qué te parece mejor: la ciudad o el campo?
? Elige y da una razón.
= tu elección :: {都会|とかい}|{田舎|いなか}|どっち|どちら|{町|まち}|{海|うみ}
= la razón :: から|ので|[いるだ]し|{便利|べんり}|{静|しず}か|ため|{好|す}き
! {田舎|いなか}の ほうが いいな。{静|しず}かで、{空気|くうき}も きれいだから。 // Mejor el campo, porque es tranquilo y el aire es limpio.
! {都会|とかい}かな。{夜|よる} {遅|おそ}くまで {電車|でんしゃ}が あるし、{仕事|しごと}も {多|おお}いし。 // La ciudad, creo. Hay trenes hasta tarde y también más trabajo.
~ => なるほどね。 // Ya veo.
> でも、{困|こま}る ことも あるんじゃない？ // Pero también tendrá sus pegas, ¿no?
? Reconoce una desventaja.
= la desventaja :: けど|でも|{高|たか}|{不便|ふべん}|{多|おお}|{少|すく}な|{遠|とお}|うるさ|ない|{大変|たいへん}|{難|むずか}し|{狭|せま}|のに|{寂|さび}し
! {確|たし}かに、{車|くるま}が ないと {不便|ふべん}だよね。 // Es verdad que sin coche es incómodo.
! うん、{家賃|やちん}が {高|たか}いのは {大変|たいへん}だと {思|おも}う。 // Sí, creo que lo duro es que los alquileres son caros.
~ => そうだね。そこは {悩|なや}むよね。 // Sí, eso da que pensar.
> もし {仕事|しごと}が どこでも できたら、{考|かんが}えは {変|か}わる？ // Si pudieras trabajar desde cualquier sitio, ¿cambiarías de idea?
? Di si cambiarías de idea y qué harías.
= tu respuesta :: {変|か}わ|たら|なら|{思|おも}|かも|{同|おな}じ|たぶん|{住|す}|やっぱり|やはり
! そうだね。それなら、{海|うみ}の {近|ちか}くに {住|す}んで みたいかも。 // Pues sí. En ese caso, quizá me gustaría probar a vivir cerca del mar.
! いや、{変|か}わらないと {思|おも}う。やっぱり {友達|ともだち}の {近|ちか}くが いいから。 // No, creo que no. Al final prefiero estar cerca de mis amigos.
~ => へえ、{面白|おもしろ}いね。 // Vaya, qué interesante.
> {実|じつ}は、{来年|らいねん} {田舎|いなか}に {引|ひ}っ{越|こ}そうと {思|おも}ってるんだ。 // La verdad es que estoy pensando en mudarme al campo el año que viene.
? Reacciona y hazle una pregunta.
= una reacción :: ^え|{本当|ほんとう}|{本当|ほんと}|すご|いいね|いいな|びっくり|{寂|さび}し|^そう|うそ|へえ|{驚|おどろ}|{素敵|すてき}
= una pregunta :: [はわ]$|か$|の$|どこ|どうして|なんで|なぜ|いつ|{何|なに}|{誰|だれ}|どんな
! えっ、{本当|ほんとう}？どうして {急|きゅう}に？ // ¿Eh? ¿De verdad? ¿Y por qué tan de repente?
! いいね！{仕事|しごと}は どう するの？ // ¡Qué bien! ¿Y qué harás con el trabajo?
~ {仕事|しごと}|{会社|かいしゃ} => {仕事|しごと}は オンラインで {続|つづ}けられるんだ。 // El trabajo puedo seguir haciéndolo en línea.
~ => {祖母|そぼ}の {家|いえ}が {空|あ}いて いてね。{畑|はたけ}も やって みたくて。 // Es que la casa de mi abuela está vacía. Y quiero probar a llevar un huerto.
> {落|お}ち{着|つ}いたら、{遊|あそ}びに {来|き}てね。 // Cuando me instale, ven a verme.
? Contesta que irás.
= que irás :: {行|い}|もちろん|ぜひ|{楽|たの}しみ|うん|{絶対|ぜったい}|はい
! もちろん。{絶対|ぜったい}に {行|い}くよ。 // Claro. Iré sin falta.
! うん、{楽|たの}しみに してる。{手伝|てつだ}える ことが あったら {言|い}ってね。 // Sí, tengo muchas ganas. Si puedo ayudar en algo, dímelo.
~ => やった。{待|ま}ってるね。 // ¡Bien! Te espero.
< おいしい {野菜|やさい}、{用意|ようい}して おくから。 // Te tendré preparadas verduras ricas.
#C 4 // {納期|のうき}の {相談|そうだん} // Avisar de un retraso // Cliente // Tu empresa no llega a tiempo con un pedido y llamas al cliente.
> お{世話|せわ}に なって おります。ご{相談|そうだん}が あると {伺|うかが}いましたが。 // Buenos días. Me han dicho que quería consultarme algo.
? Discúlpate y explica que la entrega se va a retrasar.
= la disculpa :: {申|もう}し{訳|わけ}|すみません|{恐|おそ}れ{入|い}|お{詫|わ}び
= el retraso :: {遅|おく}れ|{間|ま}に{合|あ}|{延|の}び|{延期|えんき}|{遅延|ちえん}
! {大変|たいへん} {申|もう}し{訳|わけ} ございませんが、{納品|のうひん}が {予定|よてい}より {遅|おく}れそうです。 // Lo sentimos mucho, pero parece que la entrega se va a retrasar.
! お{世話|せわ}に なって おります。{恐|おそ}れ{入|い}りますが、{今月末|こんげつまつ}の {納期|のうき}に {間|ま}に {合|あ}わない {見込|みこ}みです。 // Buenos días. Lamento decirle que no prevemos llegar al plazo de fin de mes.
~ => そうですか。それは {少|すこ}し {困|こま}りますね。 // Vaya. Eso nos complica un poco.
> {差|さ}し{支|つか}えなければ、{原因|げんいん}を {教|おし}えて いただけますか。 // Si no le importa, ¿me puede decir la causa?
? Explica la causa.
= la causa :: ため|ので|から|より|せい|{原因|げんいん}|{影響|えいきょう}|によ|{不足|ふそく}|{故障|こしょう}
! {台風|たいふう}の {影響|えいきょう}で、{部品|ぶひん}の {到着|とうちゃく}が {遅|おく}れて いる ためです。 // Se debe a que las piezas llegan con retraso por el tifón.
! {工場|こうじょう}の {機械|きかい}が {故障|こしょう}し、{生産|せいさん}が {一時|いちじ} {止|と}まって しまったのが {原因|げんいん}です。 // La causa es que se averió una máquina de la fábrica y la producción se paró un tiempo.
~ => {事情|じじょう}は {分|わ}かりました。 // Entiendo la situación.
> それで、いつごろまでに {納品|のうひん}して いただけそうですか。 // Entonces, ¿para cuándo cree que podrán entregarlo?
? Da un plazo.
= el plazo :: まで|{日|にち}|{曜日|ようび}|{週|しゅう}|{月|がつ}|{以内|いない}|{末|まつ}|ごろ|{頃|ごろ}|[0-9]
! {遅|おそ}くとも {来週|らいしゅう}の {水曜日|すいようび}までには お{届|とど}けいたします。 // Se lo entregaremos el miércoles que viene, como muy tarde.
! {十日|とおか}{以内|いない}には {全|すべ}て {納品|のうひん}できる {見通|みとお}しです。 // Prevemos poder entregarlo todo en un plazo de diez días.
~ => {分|わ}かりました。{社内|しゃない}で {調整|ちょうせい}して みます。 // De acuerdo. Intentaré ajustarlo aquí.
> {一部|いちぶ}だけでも {先|さき}に {送|おく}って いただく ことは {可能|かのう}でしょうか。 // ¿Sería posible que nos enviaran al menos una parte antes?
? Di si se puede o no, con tacto.
= tu respuesta :: {可能|かのう}|でき|{確認|かくにん}|{検討|けんとう}|{難|むずか}し|かしこまり|{承知|しょうち}|{送|おく}|{対応|たいおう}|はい
! はい、{完成|かんせい}して いる {分|ぶん}は、{本日中|ほんじつちゅう}に お{送|おく}りいたします。 // Sí, le enviamos hoy mismo lo que está terminado.
! {誠|まこと}に {残念|ざんねん}ですが、{一部|いちぶ}だけの {納品|のうひん}は {難|むずか}しい {状況|じょうきょう}です。 // Lo lamento mucho, pero ahora mismo es difícil hacer una entrega parcial.
~ {難|むずか}し|できません|{無理|むり}|かね => そうですか。では、{全部|ぜんぶ} そろってからで {構|かま}いません。 // Ya veo. Entonces, esperaremos a que esté todo.
~ => それは {助|たす}かります。 // Eso nos ayuda mucho.
> では、{今後|こんご}は {早|はや}めに ご{連絡|れんらく}を お{願|ねが}いしますね。 // Entonces, en adelante, avísenos con más antelación, por favor.
? Comprométete a ello y agradece su comprensión (o discúlpate otra vez).
= el compromiso :: {気|き}を(?:つけ|{付|つ}け)|{注意|ちゅうい}|いたします|{致|いた}します|{再発|さいはつ}|{二度|にど}と|{徹底|てってい}|ように|{必|かなら}ず|{承知|しょうち}|{努|つと}め
= agradecer o disculparte :: ありがとう|{感謝|かんしゃ}|{申|もう}し{訳|わけ}|{恐|おそ}れ{入|い}|{理解|りかい}|{詫|わ}び
! {承知|しょうち}いたしました。ご{理解|りかい} いただき、ありがとうございます。 // Entendido. Gracias por su comprensión.
! {今後|こんご}は {必|かなら}ず {早|はや}めに ご{連絡|れんらく}いたします。{本当|ほんとう}に {申|もう}し{訳|わけ} ございませんでした。 // De ahora en adelante avisaremos siempre con antelación. De verdad que lo sentimos.
~ => よろしく お{願|ねが}いします。 // Se lo agradezco.
< では、{失礼|しつれい}いたします。 // Hasta luego, que tenga un buen día.
#C 4 // {転職|てんしょく}の {面接|めんせつ} // Entrevista de trabajo // Entrevistadora // Segunda entrevista para un puesto que te interesa.
> まず、これまでの ご{経験|けいけん}を {簡単|かんたん}に お{聞|き}かせください。 // Para empezar, cuénteme brevemente su experiencia.
? Resume tu experiencia o tus estudios.
= tu experiencia :: {年間|ねんかん}|{経験|けいけん}|{働|はたら}|{勤|つと}め|{担当|たんとう}|{仕事|しごと}|{携|たずさ}|{大学|だいがく}|{専門|せんもん}|{卒業|そつぎょう}|{学|まな}
! {大学|だいがく}を {卒業|そつぎょう}した {後|あと}、{旅行会社|りょこうがいしゃ}で {五年間|ごねんかん} {営業|えいぎょう}を {担当|たんとう}して まいりました。 // Después de licenciarme, llevé las ventas en una agencia de viajes durante cinco años.
! {主|おも}に ウェブサイトの {制作|せいさく}に {携|たずさ}わって きました。 // Me he dedicado sobre todo al desarrollo de sitios web.
~ => なるほど、よく {分|わ}かりました。 // Ya veo, muy claro.
> その {中|なか}で、{最|もっと}も {苦労|くろう}された ことは {何|なん}ですか。 // De todo eso, ¿qué fue lo que más le costó?
? Cuenta una dificultad y cómo la superaste.
= la dificultad :: {大変|たいへん}|{難|むずか}し|{苦労|くろう}|{失敗|しっぱい}|{問題|もんだい}|{困|こま}|{不足|ふそく}|{減|へ}|{足|た}り|{最初|さいしょ}
= cómo la superaste :: {解決|かいけつ}|{乗|の}り{越|こ}え|{工夫|くふう}|ことで|{結果|けっか}|{相談|そうだん}|{努力|どりょく}|ように|{改善|かいぜん}|{話|はな}し{合|あ}|{学|まな}|{克服|こくふく}
! {客|きゃく}が {急|きゅう}に {減|へ}った ことが {大変|たいへん}でしたが、{新|あたら}しい {企画|きかく}を {工夫|くふう}して {乗|の}り{越|こ}えました。 // Fue duro que bajaran de golpe los clientes, pero lo superé ideando nuevas propuestas.
! {最初|さいしょ}は チームの {意見|いけん}が {合|あ}わずに {苦労|くろう}しましたが、{何度|なんど}も {話|はな}し{合|あ}う ことで {解決|かいけつ}しました。 // Al principio costó porque el equipo no se ponía de acuerdo, pero lo resolvimos hablándolo muchas veces.
~ => {粘|ねば}り{強|づよ}く {取|と}り{組|く}まれたんですね。 // Veo que fue usted perseverante.
> {弊社|へいしゃ}を {志望|しぼう}された {理由|りゆう}を お{聞|き}かせください。 // ¿Por qué quiere trabajar con nosotros?
? Da tus motivos.
= el motivo :: から|ので|ため|{魅力|みりょく}|{感|かん}じ|{思|おも}|{貢献|こうけん}|{興味|きょうみ}|{共感|きょうかん}|{生|い}かし|{活|い}かし|たい
! {海外|かいがい}の お{客様|きゃくさま}を {大切|たいせつ}に する {姿勢|しせい}に {共感|きょうかん}した からです。 // Porque comparto su manera de cuidar a los clientes extranjeros.
! {語学|ごがく}の {経験|けいけん}を {生|い}かして、{御社|おんしゃ}に {貢献|こうけん}したいと {考|かんが}えて おります。 // Quiero aportar a su empresa aprovechando mi experiencia con los idiomas.
~ => ありがとうございます。{熱意|ねつい}が {伝|つた}わって きました。 // Gracias. Se nota su entusiasmo.
> {五年後|ごねんご}、どのように なって いたいと お{考|かんが}えですか。 // ¿Cómo se ve dentro de cinco años?
? Habla de tu objetivo.
= tu objetivo :: たい|{目標|もくひょう}|{思|おも}|{考|かんが}え|つもり|{目指|めざ}
! チームを まとめる {立場|たちば}で {活躍|かつやく}したいと {思|おも}って います。 // Me gustaría estar coordinando un equipo.
! {専門|せんもん}{知識|ちしき}を {深|ふか}めて、{周|まわ}りから {頼|たよ}られる {存在|そんざい}に なるのが {目標|もくひょう}です。 // Mi objetivo es profundizar en mi especialidad y ser alguien en quien los demás confíen.
~ => {素晴|すば}らしい {目標|もくひょう}ですね。 // Es un objetivo magnífico.
> {最後|さいご}に、{何|なに}か ご{質問|しつもん}は ございますか。 // Para acabar, ¿tiene alguna pregunta?
? Haz una pregunta con formalidad.
= la pregunta :: か$|{伺|うかが}|{教|おし}え|{聞|き}き|ございません|ありません|{特|とく}に
! {入社後|にゅうしゃご}の {研修|けんしゅう}に ついて {伺|うかが}っても よろしいでしょうか。 // ¿Podría preguntarle por la formación inicial?
! {残業|ざんぎょう}は {月|つき}に どの くらい ありますか。 // ¿Cuántas horas extra se hacen al mes?
~ {残業|ざんぎょう} => {月|つき}に {十時間|じゅうじかん}ほどです。{時期|じき}に よって {少|すこ}し {増|ふ}えます。 // Unas diez horas al mes. Según la época, algo más.
~ {研修|けんしゅう} => {入社後|にゅうしゃご}、{三|さん}か{月|げつ}の {研修|けんしゅう}が ございます。 // Al entrar hay tres meses de formación.
~ ございません|ありません|{特|とく}に => {承知|しょうち}しました。 // De acuerdo.
~ => その {点|てん}は、{後|のち}ほど {資料|しりょう}で ご{説明|せつめい}いたします。 // Eso se lo explicaré luego con la documentación.
< {結果|けっか}は {一週間|いっしゅうかん}{以内|いない}に ご{連絡|れんらく}いたします。 // Le comunicaremos el resultado en una semana.
#C 4 // {隣|となり}の {人|ひと}に {話|はな}す // Hablar con la vecina // Vecina // El piano de al lado suena de noche. Vas a hablar con la vecina.
> あら、こんばんは。どうしました？ // Ah, buenas noches. ¿Qué ocurre?
? Discúlpate por la hora y explica con tacto que el ruido te molesta.
= la disculpa :: すみません|{申|もう}し{訳|わけ}|{恐|おそ}れ{入|い}|{夜分|やぶん}|{夜|よる}{遅|おそ}く
= el ruido :: {音|おと}|うるさ|{騒|さわ}|{眠|ねむ}|{寝|ね}|{響|ひび}|{聞|き}こえ|{気|き}にな|{声|こえ}|ピアノ
! {夜分|やぶん}に すみません。{実|じつ}は、ピアノの {音|おと}が {少|すこ}し {気|き}に なって しまって。 // Perdone la hora. Verá, es que el sonido del piano se nota un poco.
! {夜|よる} {遅|おそ}くに {申|もう}し{訳|わけ} ありません。{音|おと}が かなり {響|ひび}いて いて、なかなか {眠|ねむ}れないんです。 // Siento venir tan tarde. El sonido retumba bastante y me cuesta dormir.
~ => すみません、{全然|ぜんぜん} {気|き}が つきませんでした。 // Perdone, no me había dado cuenta en absoluto.
> {来週|らいしゅう} {息子|むすこ}の {発表会|はっぴょうかい}が あって、{毎晩|まいばん} {練習|れんしゅう}して いるんです。 // Mi hijo tiene un recital la semana que viene y practica todas las noches.
? Muestra comprensión, pero pide un cambio concreto.
= comprensión :: {大変|たいへん}|{分|わ}か|そう|{頑張|がんば}|なるほど|{素敵|すてき}|{理解|りかい}|{上手|じょうず}|{事情|じじょう}|{楽|たの}しみ
= la petición :: いただけ|もらえ|くれ|{時|じ}|{窓|まど}|{控|ひか}え|{早|はや}|{小|ちい}さ|ください|{助|たす}か|{避|さ}け
! そうだったんですね。ただ、{窓|まど}を {閉|し}めて {弾|ひ}いて いただけると {助|たす}かります。 // Ah, era eso. Pero me ayudaría que tocara con la ventana cerrada.
! {頑張|がんば}って いらっしゃるんですね。できれば、もう{少|すこ}し {早|はや}い {時間|じかん}に して いただけないでしょうか。 // Veo que se está esforzando. Si pudiera ser, ¿podría tocar algo más temprano?
~ => そうですよね。そう させて いただきます。 // Claro, tiene razón. Así lo haremos.
> {何時|なんじ}までなら、ご{迷惑|めいわく}に ならないでしょうか。 // ¿Hasta qué hora no le molestaría?
? Di una hora razonable.
= la hora :: {時|じ}|[0-9]|{半|はん}|{夕方|ゆうがた}|{昼|ひる}
! {八時|はちじ}ごろまででしたら、{全|まった}く {問題|もんだい} ありません。 // Hasta las ocho o así, no hay ningún problema.
! {九時|くじ}{以降|いこう}は {控|ひか}えて いただけると ありがたいです。 // Le agradecería que lo evitaran a partir de las nueve.
~ => {分|わ}かりました。{必|かなら}ず {守|まも}ります。 // Entendido. Lo cumpliremos.
> ほかにも {気|き}に なる ことが あれば、{遠慮|えんりょ}なく おっしゃって ください。 // Si le molesta alguna otra cosa, dígamelo sin reparo.
? Di que no hay nada más, o comenta otra cosa con suavidad.
= tu respuesta :: ありません|{特|とく}に|{大丈夫|だいじょうぶ}|ない|{実|じつ}は|ゴミ|{自転車|じてんしゃ}|{廊下|ろうか}|{強|し}いて|いえ
! いえ、{特|とく}に ありません。 // No, nada en particular.
! {強|し}いて {言|い}えば、{廊下|ろうか}の {自転車|じてんしゃ}を {少|すこ}し {寄|よ}せて いただけると {助|たす}かります。 // Por decir algo, me vendría bien que apartaran un poco la bici del pasillo.
~ {実|じつ}は|ゴミ|{自転車|じてんしゃ}|{廊下|ろうか}|{強|し}いて => それも {気|き}を つけます。{教|おし}えて くださって、ありがとうございます。 // También tendremos cuidado con eso. Gracias por decírmelo.
~ => それなら、よかったです。 // Pues me alegro.
> {直接|ちょくせつ} {言|い}って くださって、かえって ありがたいです。 // Que me lo haya dicho en persona casi se lo agradezco.
? Cierra bien: quítale importancia y dale ánimos a su hijo.
= quitarle importancia :: いえ|いいえ|こちらこそ|とんでも|{気|き}にし|{互|たが}い|ありがとう
= los ánimos :: {頑張|がんば}|{成功|せいこう}|うまくいく|{応援|おうえん}|{楽|たの}しみ|{発表会|はっぴょうかい}|{息子|むすこ}|{祈|いの}
! いえいえ、お{互|たが}い{様|さま}です。{発表会|はっぴょうかい}、うまく いくと いいですね。 // Nada, nada, hoy por ti y mañana por mí. Ojalá salga bien el recital.
! こちらこそ、ありがとうございます。{息子|むすこ}さんに「{応援|おうえん}して います」と お{伝|つた}えください。 // Gracias a usted. Dígale a su hijo que le deseo lo mejor.
~ => ありがとうございます。{息子|むすこ}も {喜|よろこ}びます。 // Gracias. A mi hijo le hará ilusión.
< では、お{休|やす}みなさい。 // Buenas noches.
#C 5 // {在宅勤務|ざいたくきんむ}を {問|と}う // Debate sobre el teletrabajo // Presentadora // Te han invitado a un programa de debate.
> {本日|ほんじつ}の テーマは {在宅勤務|ざいたくきんむ}です。まず、お{立場|たちば}を お{聞|き}かせください。 // El tema de hoy es el teletrabajo. Para empezar, díganos cuál es su postura.
? Di tu postura y da un argumento.
= la postura :: {賛成|さんせい}|{反対|はんたい}|{推進|すいしん}|べき|{思|おも}|{考|かんが}え|{立場|たちば}|{支持|しじ}|{懐疑|かいぎ}|{慎重|しんちょう}
= el argumento :: から|ため|ので|{理由|りゆう}|によ|{点|てん}|{可能|かのう}|{効率|こうりつ}|{恐|おそ}れ|かねない|につなが
! {私|わたし}は {賛成|さんせい}の {立場|たちば}です。{通勤|つうきん}の {負担|ふたん}が {減|へ}り、{育児|いくじ}や {介護|かいご}との {両立|りょうりつ}も {可能|かのう}に なる からです。 // Estoy a favor, porque reduce la carga de los desplazamientos y permite compaginarlo con el cuidado de los hijos o de los mayores.
! {全面的|ぜんめんてき}な {導入|どうにゅう}には {慎重|しんちょう}であるべきだと {考|かんが}えます。{若手|わかて}の {育成|いくせい}が おろそかに なりかねない ためです。 // Creo que hay que ser prudentes con una implantación total, porque se puede descuidar la formación de los más jóvenes.
~ => なるほど。{論点|ろんてん}が {見|み}えて きました。 // Ya veo. Empieza a perfilarse el debate.
> しかし、それに {対|たい}しては {反論|はんろん}も {根強|ねづよ}く あります。どう {受|う}け{止|と}めますか。 // Sin embargo, hay quien lo rebate con insistencia. ¿Cómo lo ve?
? Concede parte de razón y rebate después.
= la concesión :: {確|たし}かに|もちろん|{一理|いちり}|{否定|ひてい}|{認|みと}め|{理解|りかい}|{面|めん}も|{懸念|けねん}|もっとも
= la réplica :: しかし|けれど|とはいえ|ものの|だからといって|{一方|いっぽう}|むしろ|{必|かなら}ずしも|とは{限|かぎ}|ただ|ですが|ますが|せんが|にせよ
! {確|たし}かに {孤立|こりつ}を {招|まね}く {面|めん}も {否定|ひてい}できません。とはいえ、それは {運用|うんよう}{次第|しだい}で {防|ふせ}げる {問題|もんだい}です。 // Es innegable que puede llevar al aislamiento. Aun así, es un problema evitable según cómo se gestione.
! その {懸念|けねん}は もっともですが、だからといって {一律|いちりつ}に {禁|きん}じるのは {行|い}き{過|す}ぎでは ないでしょうか。 // Es una preocupación legítima, pero ¿no sería excesivo prohibirlo sin distinciones por eso?
~ => {双方|そうほう}に {目配|めくば}りした ご{意見|いけん}ですね。 // Es una opinión que tiene en cuenta a ambas partes.
> では、{具体的|ぐたいてき}に どのような {対策|たいさく}が {求|もと}められるでしょうか。 // Entonces, ¿qué medidas concretas harían falta?
? Propón al menos una medida.
= la medida :: べき|{必要|ひつよう}|{求|もと}め|{導入|どうにゅう}|{整備|せいび}|{制度|せいど}|{設|もう}け|{不可欠|ふかけつ}|{重要|じゅうよう}|{仕組|しく}み|ではないでしょうか|{機会|きかい}|{徹底|てってい}
! {週|しゅう}に {一度|いちど}は {顔|かお}を {合|あ}わせる {機会|きかい}を {設|もう}けるなど、{出社|しゅっしゃ}と {組|く}み{合|あ}わせる {仕組|しく}みが {必要|ひつよう}です。 // Hace falta un sistema que lo combine con ir a la oficina; por ejemplo, verse las caras una vez por semana.
! {長時間|ちょうじかん}{労働|ろうどう}に {陥|おちい}らないよう、{勤務|きんむ}{時間|じかん}を {適切|てきせつ}に {管理|かんり}する {制度|せいど}の {整備|せいび}が {不可欠|ふかけつ}です。 // Para no caer en jornadas interminables es imprescindible establecer un sistema que controle bien el horario.
~ => {現実|げんじつ}に {即|そく}した ご{提案|ていあん}だと {思|おも}います。 // Me parece una propuesta realista.
> となると、その {費用|ひよう}を {誰|だれ}が {負担|ふたん}するのか、という {声|こえ}も {上|あ}がりそうですが。 // En ese caso, habrá quien pregunte quién paga todo eso.
? Di quién debería asumirlo.
= quién :: {企業|きぎょう}|{会社|かいしゃ}|{国|くに}|{政府|せいふ}|{行政|ぎょうせい}|{自治体|じちたい}|{社員|しゃいん}|{従業員|じゅうぎょういん}|{個人|こじん}|{双方|そうほう}|{税|ぜい}|{折半|せっぱん}|{労使|ろうし}
! {原則|げんそく}として {企業|きぎょう}が {負担|ふたん}し、{中小企業|ちゅうしょうきぎょう}には {国|くに}が {補助|ほじょ}を {行|おこな}うのが {筋|すじ}でしょう。 // Lo lógico es que, en principio, lo asuman las empresas y que el Estado ayude a las pequeñas y medianas.
! {双方|そうほう}に {利益|りえき}が ある {以上|いじょう}、{労使|ろうし}で {折半|せっぱん}する {余地|よち}も あると {思|おも}います。 // Puesto que ambas partes salen beneficiadas, creo que cabe que empresa y trabajadores lo paguen a medias.
~ => そこは {議論|ぎろん}の {分|わ}かれる ところですね。 // Ahí es donde se dividen las opiniones.
> {最後|さいご}に、{視聴者|しちょうしゃ}の {皆様|みなさま}に {一言|ひとこと} お{願|ねが}いします。 // Para terminar, unas palabras para los espectadores.
? Resume tu mensaje en una o dos frases.
= el mensaje :: {思|おも}|{願|ねが}|{大切|たいせつ}|{重要|じゅうよう}|ほしい|{欲|ほ}しい|ください|べき|ましょう|ではないでしょうか|{考|かんが}え|{期待|きたい}|たい|{必要|ひつよう}
! {働|はたら}く {場所|ばしょ}では なく、{働|はたら}き{方|かた}の {質|しつ}こそ {問|と}われるべきだと {思|おも}います。 // Creo que lo que hay que cuestionarse no es dónde se trabaja, sino la calidad del trabajo.
! {賛否|さんぴ}を {急|いそ}ぐ {前|まえ}に、{自分|じぶん}に とって {望|のぞ}ましい {働|はたら}き{方|かた}を {考|かんが}えて みて いただきたいです。 // Antes de apresurarse a decidir a favor o en contra, me gustaría que pensaran qué forma de trabajar desean.
~ => {貴重|きちょう}な ご{意見|いけん}、ありがとうございました。 // Gracias por su valiosa opinión.
< この {続|つづ}きは、また {次回|じかい} お{送|おく}りします。 // Continuaremos en el próximo programa.
#C 5 // {苦情|くじょう}への {対応|たいおう} // Atender una queja // Cliente mayor // Trabajas en atención al cliente y te llama alguien muy enfadado.
> {届|とど}いた {品|しな}が、{頼|たの}んだ ものと {違|ちが}うじゃ ないか。どう なって いるんだ。 // Lo que me ha llegado no es lo que pedí. ¿Qué pasa aquí?
? Discúlpate con formalidad y pide los datos para comprobarlo.
= la disculpa formal :: {申|もう}し{訳|わけ}|{詫|わ}び|{失礼|しつれい}いたし|{恐|おそ}れ{入|い}|{迷惑|めいわく}
= pedir los datos :: {確認|かくにん}|{番号|ばんごう}|お{名前|なまえ}|{伺|うかが}|{教|おし}え|{聞|き}かせ|{調|しら}べ|{頂戴|ちょうだい}
! {誠|まこと}に {申|もう}し{訳|わけ} ございません。{至急|しきゅう} お{調|しら}べいたしますので、ご{注文|ちゅうもん}の {番号|ばんごう}を お{聞|き}かせ {願|ねが}えますでしょうか。 // Lo lamento muchísimo. Lo compruebo de inmediato; ¿me podría decir el número de pedido?
! ご{迷惑|めいわく}を おかけし、{深|ふか}く お{詫|わ}び {申|もう}し{上|あ}げます。{恐|おそ}れ{入|い}りますが、お{名前|なまえ}を {頂戴|ちょうだい}できますか。 // Le pido sinceras disculpas por las molestias. ¿Sería tan amable de darme su nombre?
~ => {注文|ちゅうもん}したのは {山本|やまもと}だ。{早|はや}く {調|しら}べて くれ。 // El pedido está a nombre de Yamamoto. Mírelo rápido.
> で、{原因|げんいん}は {何|なん}だったんだ。 // Bueno, ¿y cuál ha sido la causa?
? Explica la causa sin echarle la culpa a nadie de fuera.
= la causa :: ぶそく|{不足|ふそく}|{手違|てちが}い|ミス|{誤|あやま}|{不備|ふび}|{原因|げんいん}|{不手際|ふてぎわ}|{取|と}り{違|ちが}え|によ|ため|{漏|も}れ|{間違|まちが}
! {発送|はっそう}の {際|さい}に、{弊社|へいしゃ}の {手違|てちが}いで {別|べつ}の お{客様|きゃくさま}の {品|しな}と {取|と}り{違|ちが}えて おりました。 // Al hacer el envío, por un error nuestro, lo confundimos con el de otro cliente.
! {確認|かくにん}を {怠|おこた}った {私|わたくし}どもの {不手際|ふてぎわ}に よる もので ございます。 // Se debe a una negligencia nuestra: no hicimos la comprobación.
~ => {要|よう}するに、そちらの {落|お}ち{度|ど}だな。 // En resumen, la culpa es de ustedes.
> それで、どう {責任|せきにん}を {取|と}る つもりだ。 // ¿Y cómo piensan responder?
? Ofrece una solución concreta.
= la solución :: {交換|こうかん}|{返金|へんきん}|{送|おく}り|{手配|てはい}|{届|とど}け|{負担|ふたん}|{返品|へんぴん}|{発送|はっそう}|{回収|かいしゅう}
! {直|ただ}ちに {正|ただ}しい {品|しな}を {手配|てはい}し、{送料|そうりょう}は {全額|ぜんがく} {弊社|へいしゃ}が {負担|ふたん}いたします。 // Gestionaremos de inmediato el artículo correcto y asumiremos todos los gastos de envío.
! お{手元|てもと}の {品|しな}を {回収|かいしゅう}に {伺|うかが}い、ご{希望|きぼう}であれば {全額|ぜんがく} {返金|へんきん}させて いただきます。 // Pasaremos a recoger el que tiene y, si lo desea, le devolveremos todo el importe.
~ => まあ、それなら {話|はなし}は {分|わ}かる。 // Bueno, así ya nos entendemos.
> だが、{孫|まご}に {渡|わた}すのは {明日|あした}なんだ。{間|ま}に {合|あ}うのか。 // Pero tengo que dárselo a mi nieto mañana. ¿Llegará a tiempo?
? Sé honesto: di si llega o no, y ofrece algo.
= el plazo o la alternativa :: {明日|あした}|{明日|あす}|{本日|ほんじつ}|{間|ま}に{合|あ}|{直接|ちょくせつ}|{至急|しきゅう}|{速達|そくたつ}|{午前|ごぜん}|{代|か}わり|{難|むずか}し|{持参|じさん}|{厳|きび}し
! {担当者|たんとうしゃ}が {明日|あす}の {午前中|ごぜんちゅう}に {直接|ちょくせつ} お{届|とど}けに {上|あ}がります。 // Un responsable se lo llevará en persona mañana por la mañana.
! {率直|そっちょく}に {申|もう}し{上|あ}げますと、{明日|あす}までには {難|むずか}しい {状況|じょうきょう}です。{代|か}わりの {品|しな}を ご{用意|ようい}する ことは できます。 // Siendo sincero, será difícil para mañana. Lo que sí podemos es prepararle otro artículo en su lugar.
~ {難|むずか}し|{間|ま}に{合|あ}わ|{厳|きび}し|かね => {仕方|しかた}が ない。{正直|しょうじき}に {言|い}って くれた だけ ましだ。 // Qué se le va a hacer. Al menos me lo dice con franqueza.
~ => そうか。{頼|たの}んだぞ。 // ¿Sí? Pues confío en usted.
> まあ、{君|きみ}の {対応|たいおう}は {悪|わる}く なかった。 // En fin, no me ha atendido usted mal.
? Agradécelo con humildad y promete que no se repetirá.
= la humildad :: {恐|おそ}れ{入|い}|ありがとう|もったいな|{恐縮|きょうしゅく}|{寛大|かんだい}|{申|もう}し{訳|わけ}|とんでも
= la promesa :: {再発|さいはつ}|{二度|にど}と|{徹底|てってい}|{努|つと}め|{防止|ぼうし}|{今後|こんご}|{肝|きも}に
! もったいない お{言葉|ことば}です。{再発|さいはつ}{防止|ぼうし}に {努|つと}めて まいります。 // Es usted demasiado amable. Nos esforzaremos para que no se repita.
! {寛大|かんだい}な お{言葉|ことば}、{恐|おそ}れ{入|い}ります。{二度|にど}と このような ことが ないよう、{確認|かくにん}を {徹底|てってい}いたします。 // Le agradezco su generosidad. Extremaremos las comprobaciones para que no vuelva a ocurrir.
~ => うむ。{期待|きたい}して いるよ。 // Hum. Eso espero.
< では、よろしく {頼|たの}む。 // Bien, lo dejo en sus manos.
#C 5 // {本|ほん}を めぐって // Hablar de libros // Librera // En una vieja librería de Jinbōchō, la dueña te da conversación.
> {最近|さいきん}、{心|こころ}に {残|のこ}った {本|ほん}は ありますか。 // ¿Hay algún libro que le haya marcado últimamente?
? Habla de un libro (o una película) y di qué te dejó.
= la obra :: {本|ほん}|{小説|しょうせつ}|{作品|さくひん}|{映画|えいが}|{漫画|まんが}|{物語|ものがたり}|{詩|し}|{作家|さっか}|{随筆|ずいひつ}|{話|はなし}
= qué te dejó :: から|ので|{心|こころ}|{感動|かんどう}|{印象|いんしょう}|{考|かんが}えさせ|{描|えが}|{描写|びょうしゃ}|{共感|きょうかん}|{残|のこ}|{響|ひび}|{魅|み}|{涙|なみだ}|{引|ひ}き{込|こ}
! {雪国|ゆきぐに}を {舞台|ぶたい}に した {小説|しょうせつ}です。{登場人物|とうじょうじんぶつ}の {沈黙|ちんもく}の {描|えが}き{方|かた}が {強|つよ}く {印象|いんしょう}に {残|のこ}りました。 // Una novela ambientada en un país de nieve. Me impresionó mucho cómo describe los silencios de los personajes.
! {老|お}いを {扱|あつか}った {随筆|ずいひつ}を {読|よ}んで、{親|おや}との {時間|じかん}に ついて {考|かんが}えさせられました。 // Leí unos ensayos sobre la vejez que me hicieron pensar en el tiempo que paso con mis padres.
~ => お{話|はなし}を {伺|うかが}って、{私|わたし}まで {気|き}に なって きました。 // Al oírle, me ha picado la curiosidad hasta a mí.
> {翻訳|ほんやく}で {読|よ}むのと {原文|げんぶん}で {読|よ}むのとでは、やはり {違|ちが}う ものでしょうか。 // ¿Y cambia mucho leer una traducción o el original?
? Compara las dos experiencias.
= la comparación :: {違|ちが}|{原文|げんぶん}|{翻訳|ほんやく}|{訳|やく}|ニュアンス|{味|あじ}わ|{失|うしな}
! {筋|すじ}は {同|おな}じでも、{原文|げんぶん}ならではの リズムは {翻訳|ほんやく}では {味|あじ}わいきれません。 // Aunque el argumento sea el mismo, el ritmo propio del original no se saborea del todo en una traducción.
! {優|すぐ}れた {翻訳|ほんやく}は、{原文|げんぶん}とは {別|べつ}の {作品|さくひん}として {楽|たの}しめると {思|おも}います。 // Creo que una buena traducción se puede disfrutar como una obra distinta del original.
~ => {言葉|ことば}の {手触|てざわ}り、とでも {言|い}う べき ものですね。 // Es lo que podríamos llamar el tacto de las palabras.
> {紙|かみ}の {本|ほん}は いずれ {消|き}えると {言|い}う {人|ひと}も いますが、どう お{考|かんが}えですか。 // Hay quien dice que el libro en papel acabará desapareciendo. ¿Qué opina?
? Opina con matices, sin un sí o un no a secas.
= la opinión :: {思|おも}|{考|かんが}え|でしょう|だろう|かもしれ|はず|まい|に{違|ちが}いな
= el matiz :: {確|たし}かに|しかし|とはいえ|ものの|けれど|ですが|ますが|せんが|むしろ|{一方|いっぽう}|{限|かぎ}り|ただ|{必|かなら}ずしも|としても|ても
! {部数|ぶすう}は {減|へ}るかもしれませんが、{手元|てもと}に {置|お}きたいと {願|ねが}う {人|ひと}が いる {限|かぎ}り、{消|き}える ことは ないでしょう。 // Puede que baje la tirada, pero, mientras haya quien quiera tenerlos en casa, no desaparecerán.
! {実用書|じつようしょ}は {電子|でんし}に {移|うつ}るとしても、{詩集|ししゅう}や {画集|がしゅう}は むしろ {紙|かみ}の {価値|かち}が {高|たか}まると {思|おも}います。 // Aunque los libros prácticos pasen a lo digital, creo que en la poesía y los libros de arte el papel ganará valor.
~ => {商売|しょうばい}を して いる {身|み}には、{考|かんが}えさせられる お{話|はなし}です。 // A mí, que vivo de esto, me da mucho que pensar.
> {一冊|いっさつ} お{薦|すす}めしたいのですが、どのような {本|ほん}を お{好|この}みですか。 // Me gustaría recomendarle uno. ¿Qué tipo de libros prefiere?
? Describe lo que te gustaría leer.
= lo que buscas :: {本|ほん}|{小説|しょうせつ}|{随筆|ずいひつ}|エッセイ|{歴史|れきし}|ミステリー|{推理|すいり}|{詩|し}|もの|{作品|さくひん}|{作家|さっか}|{古典|こてん}|{短編|たんぺん}|{読|よ}
! {派手|はで}な {展開|てんかい}より、{日常|にちじょう}の {機微|きび}を {丁寧|ていねい}に すくい{取|と}った {短編|たんぺん}が {好|この}みです。 // Más que las tramas vistosas, me gustan los relatos que recogen con cuidado los matices de lo cotidiano.
! {古典|こてん}に {挑戦|ちょうせん}したいのですが、{注釈|ちゅうしゃく}が {充実|じゅうじつ}した ものは ありますか。 // Quisiera atreverme con los clásicos. ¿Tiene alguno con buenas notas?
~ => それなら、ぴったりの {一冊|いっさつ}が ございます。 // Entonces tengo el libro perfecto.
> こちらです。{差|さ}し{上|あ}げますから、いつか {感想|かんそう}を {聞|き}かせて ください。 // Aquí lo tiene. Se lo regalo; algún día cuénteme qué le ha parecido.
? Muestra reparo o gratitud por el regalo y promete volver.
= reparo o gratitud :: {恐縮|きょうしゅく}|{悪|わる}い|ありがとう|{申|もう}し{訳|わけ}|{恐|おそ}れ{入|い}|よろしいんですか|いいんですか|{言葉|ことば}に{甘|あま}え|{嬉|うれ}し|{遠慮|えんりょ}
= la promesa :: {必|かなら}ず|また|{伺|うかが}|{感想|かんそう}|{読|よ}み|{参|まい}り|{約束|やくそく}
! よろしいんですか。では、お{言葉|ことば}に {甘|あま}えて {頂戴|ちょうだい}します。{読|よ}み{終|お}えたら、{必|かなら}ず {伺|うかが}います。 // ¿De verdad? Entonces acepto encantado. Cuando lo termine, vendré sin falta.
! {初対面|しょたいめん}なのに {恐縮|きょうしゅく}です。{近|ちか}いうちに {感想|かんそう}を お{伝|つた}えに {参|まい}ります。 // Me abruma, si acabamos de conocernos. Vendré pronto a contarle mi impresión.
~ => {楽|たの}しみに お{待|ま}ちして おります。 // Le esperaré con ilusión.
< どうぞ、{良|よ}い {読書|どくしょ}を。 // Que disfrute de la lectura.
`;
const CHARLA_OOPS = { jp: 'すみません、もう{一度|いちど} お{願|ねが}いします。', es: 'Perdón, ¿me lo repite, por favor?' }, CHARLA_OOPS_C = { jp: 'ごめん、もう{一回|いっかい} {言|い}って？', es: 'Perdona, ¿me lo dices otra vez?' };
// Para grabar las voces: [quién, frase]
function charlaLines() {
  const out = [], whos = {}, n = {}; let who;
  for (const l of (CHARLAS_TEXT.trim() + '\n' + CHARLAS2_TEXT.trim()).split('\n')) {
    if (l.startsWith('#V ')) who = whos[l.split(' ')[1]];
    else if (l.startsWith('#C ')) { const p = l.slice(3).split(' // '); who = p[3]; const id = `C${p[0]}_${n[p[0]] = (n[p[0]] || 0) + 1}`; whos[id] = whos[id] || who; out.push([who, (p.includes('casual') ? CHARLA_OOPS_C : CHARLA_OOPS).jp]); }
    else if ('><!~'.includes(l[0])) out.push([l[0] === '!' ? 'Yo' : who, (' ' + l.slice(1)).replace(/^.*=> /, '').split(' // ')[0].trim()]);
  }
  return out;
}
