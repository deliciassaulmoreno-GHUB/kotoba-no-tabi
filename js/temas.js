'use strict';
// ============================================================
//  TEXTOS CORTOS: temas para escribir (la mecánica está en js/textos.js)
//  #nivel // título // en español // tipo // registro (cortés, casual, llano o libre) // frases mínimas // situación
//  =  idea que se pide :: patrón que la reconoce (como en js/charlas.js)
//  *  reto: estructura del nivel :: patrón
//  +  palabra útil // español
//  !  frase del modelo // traducción
//  Añadir siempre al final de cada nivel: el orden da el identificador que guarda la partida.
// ============================================================
const TEMAS_TEXT = `
#1 // {自己紹介|じこしょうかい} // Preséntate // 👋 Presentación // cortés // 3 // Es tu primer día en una clase de japonés. Escribe unas líneas para tus compañeros.
= tu nombre :: と{申|もう}し|といいます|と{言|い}います|{名前|なまえ}|はじめまして|{私|わたし}は[^\\n]{1,12}です|です
= de dónde eres o dónde vives :: から{来|き}|{人|じん}です|{出身|しゅっしん}|に{住|す}|スペイン|メキシコ|アルゼンチン|コロンビア|チリ|ペルー|{国|くに}
= algo que te gusta :: {好|す}き|{趣味|しゅみ}|{楽|たの}し|{面白|おもしろ}|{毎日|まいにち}|{週末|しゅうまつ}|よく
* 〜が {好|す}きです :: が{大|だい}?{好|す}き
+ 〜と いいます // me llamo…
+ 〜から {来|き}ました // vengo de…
+ 〜に {住|す}んで います // vivo en…
+ よろしく お{願|ねが}いします // encantado; para cerrar
! はじめまして。アナと いいます。 // Hola a todos. Me llamo Ana.
! スペインから {来|き}ました。{今|いま}、{東京|とうきょう}に {住|す}んで います。 // Vengo de España. Ahora vivo en Tokio.
! {日本|にほん}の {音楽|おんがく}が {好|す}きです。 // Me gusta la música japonesa.
! どうぞ よろしく お{願|ねが}いします。 // Encantada de conoceros.
#1 // {私|わたし}の {家族|かぞく} // Mi familia // 📝 Redacción // cortés // 3 // Tu profesora te pide que escribas sobre tu familia.
= quién hay en tu familia :: {父|ちち}|{母|はは}|{兄|あに}|{姉|あね}|{弟|おとうと}|{妹|いもうと}|{夫|おっと}|{妻|つま}|{子供|こども}|{子|こ}ども|{息子|むすこ}|{娘|むすめ}|{両親|りょうしん}|{兄弟|きょうだい}|[0-9一二三四五六七]{人|にん}|{祖父|そふ}|{祖母|そぼ}|おじいさん|おばあさん|{犬|いぬ}|{猫|ねこ}
= cómo es alguien o qué hace :: {仕事|しごと}|{働|はたら}|{先生|せんせい}|{学生|がくせい}|{会社|かいしゃ}|{優|やさ}し|{面白|おもしろ}|{元気|げんき}|{上手|じょうず}|{好|す}き|{背|せ}|{歳|さい}|{大|おお}き|{小|ちい}さ|かわい|{料理|りょうり}|{明|あか}る|{医者|いしゃ}|{静|しず}か
* 〜て います (a qué se dedica) :: て(?:い)?ます
+ {父|ちち} ・ {母|はは} // mi padre · mi madre
+ {妹|いもうと} ・ {弟|おとうと} // hermana y hermano menores
+ {働|はたら}いて います // trabaja
+ {優|やさ}しい // amable
! {私|わたし}の {家族|かぞく}は {四人|よにん}です。 // En mi familia somos cuatro.
! {父|ちち}は {銀行|ぎんこう}で {働|はたら}いて います。{母|はは}は {先生|せんせい}です。 // Mi padre trabaja en un banco. Mi madre es profesora.
! {妹|いもうと}は {高校生|こうこうせい}です。とても {明|あか}るいです。 // Mi hermana va al instituto. Es muy alegre.
! {日曜日|にちようび}に みんなで {昼|ひる}ごはんを {食|た}べます。 // Los domingos comemos todos juntos.
#1 // {昨日|きのう}の {日記|にっき} // El diario de ayer // 📔 Diario // libre // 3 // Escribe en tu diario qué hiciste ayer.
= cuándo :: {昨日|きのう}|{朝|あさ}|{昼|ひる}|{夜|よる}|{晩|ばん}|{午前|ごぜん}|{午後|ごご}|{夕方|ゆうがた}|[0-9一二三四五六七八九十]{時|じ}|{土曜|どよう}|{日曜|にちよう}
= qué hiciste, en pasado :: ました|[っいしべみきんえけせれ][ただ](?:$|\\n)|った|んだ|した
= cómo estuvo :: かった|でした|{楽|たの}し|{疲|つか}れ|おいし|{美味|おい}し|{面白|おもしろ}|{良|よ}|{好|す}き|{大変|たいへん}
* 〜て、〜ました (encadenar acciones) :: て(?:、)?[^\\n]+(?:ました|た$)
+ {起|お}きました // me levanté
+ それから // después
+ 〜と {会|あ}いました // quedé con…
+ {楽|たの}しかったです // fue divertido
! {昨日|きのう}は {日曜日|にちようび}でした。{朝|あさ} {九時|くじ}に {起|お}きました。 // Ayer fue domingo. Me levanté a las nueve.
! {午後|ごご}、{友達|ともだち}と {公園|こうえん}へ {行|い}きました。 // Por la tarde fui al parque con una amiga.
! それから、カフェで ケーキを {食|た}べて、たくさん {話|はな}しました。 // Después comimos tarta en una cafetería y hablamos mucho.
! とても {楽|たの}しかったです。 // Fue muy divertido.
#1 // {週末|しゅうまつ}の {予定|よてい} // El plan del sábado // 📱 Mensaje // cortés // 3 // Escribe a una compañera de clase para proponerle un plan.
= el plan :: {行|い}き|{見|み}|{食|た}べ|{飲|の}|{買|か}い|{遊|あそ}|{会|あ}い|{散歩|さんぽ}|{映画|えいが}|{勉強|べんきょう}
= la propuesta :: ませんか|ましょう|どうですか|いかが|{行|い}きたい|{一緒|いっしょ}|{暇|ひま}ですか
= cuándo o dónde quedáis :: @dia|@hora|{駅|えき}|{前|まえ}|{公園|こうえん}|で{会|あ}
* 〜ませんか :: ませんか
+ {一緒|いっしょ}に // juntos
+ 〜ませんか // ¿por qué no…?
+ 〜で {会|あ}いましょう // quedemos en…
+ {返事|へんじ} // respuesta
! ゆみさん、こんにちは。{土曜日|どようび}は {暇|ひま}ですか。 // Hola, Yumi. ¿Estás libre el sábado?
! {一緒|いっしょ}に {映画|えいが}を {見|み}ませんか。 // ¿Vemos una película juntas?
! {二時|にじ}に {駅|えき}の {前|まえ}で {会|あ}いましょう。 // Quedemos a las dos delante de la estación.
! {返事|へんじ}を {待|ま}って います。 // Espero tu respuesta.
#1 // {好|す}きな {食|た}べ{物|もの} // Mi comida favorita // 📝 Redacción // cortés // 3 // Un amigo japonés quiere saber qué te gusta comer.
= qué te gusta :: {好|す}き|{一番|いちばん}
= cómo es :: おいし|{美味|おい}し|{甘|あま}|{辛|から}|{温|あたた}か|{冷|つめ}た|{安|やす}|{高|たか}|{熱|あつ}|{大|おお}き|{小|ちい}さ|{簡単|かんたん}|{肉|にく}|{魚|さかな}|{野菜|やさい}|{卵|たまご}|{有名|ゆうめい}
= cuándo o dónde lo comes :: {家|いえ}|うち|{店|みせ}|レストラン|{母|はは}|{週末|しゅうまつ}|{毎|まい}|{時々|ときどき}|よく|{朝|あさ}|{昼|ひる}|{夜|よる}|{晩|ばん}|{曜日|ようび}|いつも|{作|つく}|{夏|なつ}|{冬|ふゆ}
* 〜から (porque) :: (?:です|ます|い|だ)から
+ {一番|いちばん} {好|す}きな // lo que más me gusta
+ {甘|あま}い ・ {辛|から}い // dulce · picante
+ {時々|ときどき} // a veces
+ {作|つく}ります // preparo
! {私|わたし}は カレーが {一番|いちばん} {好|す}きです。 // Lo que más me gusta es el curry.
! {少|すこ}し {辛|から}いですが、とても おいしいです。 // Es un poco picante, pero está muy rico.
! {簡単|かんたん}ですから、{週末|しゅうまつ}に {家|いえ}で {作|つく}ります。 // Como es fácil, los fines de semana lo hago en casa.
! {野菜|やさい}と {肉|にく}を たくさん {入|い}れます。 // Le pongo mucha verdura y carne.
#1 // {京都|きょうと}からの はがき // Una postal desde Kioto // 🖼️ Postal // cortés // 3 // Estás de viaje. Escribe una postal a tu profesora.
= dónde estás :: {京都|きょうと}|{日本|にほん}|{東京|とうきょう}|{大阪|おおさか}|{奈良|なら}|に(?:{来|き}|い)[^\\n]{0,4}ます|{旅行|りょこう}
= qué has visto o hecho :: {見|み}|{行|い}き|{食|た}べ|{撮|と}り|{買|か}い|{歩|ある}|{乗|の}り|{泊|と}ま
= el tiempo o qué te parece :: {天気|てんき}|{暑|あつ}|{寒|さむ}|{雨|あめ}|{晴|は}れ|{暖|あたた}か|{涼|すず}し|きれい|{綺麗|きれい}|{静|しず}か|{楽|たの}し|おいし|{美味|おい}し|{古|ふる}|{素敵|すてき}|{良|い}い|いいです
* い-adjetivo y な-adjetivo en la misma postal :: (?=[^]*(?:いです|かったです|くて))(?=[^]*(?:きれい|{静|しず}か|{有名|ゆうめい}|{元気|げんき}|にぎやか))
+ {今|いま}、〜に います // ahora estoy en…
+ お{寺|てら} // templo
+ {写真|しゃしん}を {撮|と}りました // hice fotos
+ お{元気|げんき}で // que esté bien
! {先生|せんせい}、お{元気|げんき}ですか。{今|いま}、{京都|きょうと}に います。 // Profesora, ¿cómo está? Ahora estoy en Kioto.
! {昨日|きのう} {古|ふる}い お{寺|てら}を {見|み}ました。{庭|にわ}が とても きれいでした。 // Ayer vi un templo antiguo. El jardín era precioso.
! {今日|きょう}は {少|すこ}し {寒|さむ}いですが、いい {天気|てんき}です。 // Hoy hace un poco de frío, pero el día está muy bueno.
! また {学校|がっこう}で {会|あ}いましょう。 // Nos vemos en la escuela.
#1 // {私|わたし}の {町|まち} // Mi ciudad // 📝 Redacción // cortés // 3 // Explica a alguien de Japón cómo es el sitio donde vives.
= cómo es :: {大|おお}き|{小|ちい}さ|{静|しず}か|にぎやか|{賑|にぎ}やか|きれい|{綺麗|きれい}|{古|ふる}|{新|あたら}し|{有名|ゆうめい}|{便利|べんり}|{不便|ふべん}|{多|おお}|{少|すく}な|{暖|あたた}か|{暑|あつ}|{寒|さむ}|{好|す}き
= qué hay :: が?あり|がたくさん|が{多|おお}|ありません|が{有名|ゆうめい}|があって
* 〜に 〜が あります :: に[^\\n]*(?:が|も)[^\\n]*あります
+ 〜が あります // hay…
+ {近|ちか}く // cerca
+ にぎやか ・ {静|しず}か // animado · tranquilo
+ {海|うみ} ・ {山|やま} // mar · montaña
! {私|わたし}の {町|まち}は {小|ちい}さいですが、とても きれいです。 // Mi ciudad es pequeña, pero muy bonita.
! {駅|えき}の {近|ちか}くに {大|おお}きい {公園|こうえん}が あります。 // Cerca de la estación hay un parque grande.
! {夏|なつ}は {人|ひと}が {多|おお}くて、にぎやかです。 // En verano hay mucha gente y está animada.
! {魚|さかな}が おいしいですから、ぜひ {来|き}て ください。 // El pescado está muy bueno, así que venga a verla.
#1 // プレゼントの お{礼|れい} // Gracias por el regalo // ✉️ Nota // cortés // 3 // Tu vecina te ha regalado algo por tu cumpleaños. Déjale una nota.
= dar las gracias :: ありがと|{嬉|うれ}し|{感謝|かんしゃ}
= el regalo :: プレゼント|ケーキ|{本|ほん}|{花|はな}|{傘|かさ}|{帽子|ぼうし}|かばん|{鞄|かばん}|{時計|とけい}|{服|ふく}|シャツ|お?{菓子|かし}|チョコ|ワイン|{茶|ちゃ}|カップ|マフラー|セーター|ペン|{財布|さいふ}
= qué te parece o qué harás con él :: {好|す}き|きれい|{綺麗|きれい}|おいし|{美味|おい}し|かわい|{使|つか}|{読|よ}|{着|き}ま|{食|た}べ|{飲|の}|{大切|たいせつ}|{嬉|うれ}し|{素敵|すてき}|{毎日|まいにち}|いいです
* とても ・ {大好|だいす}き (dar énfasis) :: とても|{大好|だいす}き|{本当|ほんとう}に|すごく
+ ありがとうございました // muchas gracias
+ {大切|たいせつ}に します // lo cuidaré mucho
+ {使|つか}います // lo usaré
+ {今度|こんど} // la próxima vez
! {田中|たなか}さんへ。きれいな {花|はな}を ありがとうございました。 // Para Tanaka. Muchas gracias por las flores, son preciosas.
! とても {嬉|うれ}しかったです。{今|いま}、{机|つくえ}の {上|うえ}に あります。 // Me hizo mucha ilusión. Ahora las tengo sobre la mesa.
! {今度|こんど}、うちで お{茶|ちゃ}を {飲|の}みませんか。 // ¿Tomamos un té en mi casa un día de estos?
#2 // {遅|おく}れそう！ // ¡Llego tarde! // 📱 Mensaje // casual // 3 // Has quedado con un amigo y no vas a llegar a la hora. Escríbele.
= que llegas tarde :: {遅|おく}れ|{遅|おそ}く|{遅刻|ちこく}|{間|ま}に{合|あ}
= el motivo :: から|ので|ため|んだ|ちゃ|{寝坊|ねぼう}|{電車|でんしゃ}|バス|{道|みち}|{仕事|しごと}|{事故|じこ}|て(?:、|{遅|おく})
= cuándo llegas o qué puede hacer :: {分|ふん}|ぷん|{時|じ}|{着|つ}|{待|ま}|{先|さき}に|すぐ|{入|はい}って
* 〜て いて ・ 〜と {思|おも}う :: て(?:い)?て|と{思|おも}
+ ごめん // perdona
+ {電車|でんしゃ}が {止|と}まる // se para el tren
+ {着|つ}く // llegar
+ {先|さき}に // antes, por delante
! ごめん、{少|すこ}し {遅|おく}れそう。 // Perdona, creo que voy a llegar un poco tarde.
! {電車|でんしゃ}が {止|と}まって いて、まだ {駅|えき}に いるんだ。 // El tren está parado y sigo en la estación.
! {三時半|さんじはん}には {着|つ}くと {思|おも}う。 // Creo que llegaré a las tres y media.
! {先|さき}に カフェに {入|はい}って {待|ま}ってて。 // Entra tú en la cafetería y espérame allí.
#2 // {忘|わす}れられない {旅行|りょこう} // Un viaje inolvidable // 📝 Redacción // cortés // 4 // Escribe sobre un viaje que recuerdes con cariño.
= adónde y cuándo fuiste :: {行|い}き|{行|い}った|{旅行|りょこう}|{去年|きょねん}|{年前|ねんまえ}|{夏|なつ}|{冬|ふゆ}|{春|はる}|{秋|あき}|{時|とき}
= qué hiciste o viste :: {見|み}|{食|た}べ|{登|のぼ}|{泳|およ}|{乗|の}|{歩|ある}|{泊|と}ま|{撮|と}|{会|あ}|{入|はい}|{買|か}|{遊|あそ}
= por qué lo recuerdas :: {忘|わす}れ|{楽|たの}し|きれい|{綺麗|きれい}|{思|おも}い{出|で}|{一番|いちばん}|{嬉|うれ}し|{初|はじ}めて|{素晴|すば}らし|{感動|かんどう}|{良|よ}かった|よかった|びっくり
* 〜たり 〜たり :: (?:たり|だり)
+ 〜たことが ある // haber hecho algo alguna vez
+ {景色|けしき} // paisaje
+ {初|はじ}めて // por primera vez
+ また {行|い}きたい // quiero volver
! {去年|きょねん}の {夏|なつ}、{友達|ともだち}と {北海道|ほっかいどう}へ {行|い}きました。 // El verano pasado fui a Hokkaido con una amiga.
! {山|やま}に {登|のぼ}ったり、{温泉|おんせん}に {入|はい}ったり しました。 // Subimos montañas y nos bañamos en aguas termales.
! {初|はじ}めて {見|み}た {景色|けしき}は、{写真|しゃしん}より ずっと きれいでした。 // El paisaje, que veía por primera vez, era mucho más bonito que en las fotos.
! {雨|あめ}の {日|ひ}も ありましたが、{本当|ほんとう}に {楽|たの}しかったです。 // También llovió algún día, pero fue divertidísimo.
! お{金|かね}を ためて、また {行|い}きたいと {思|おも}って います。 // Quiero ahorrar para volver.
#2 // {休|やす}みの {連絡|れんらく} // Avisar de que no irás a clase // ✉️ Correo // cortés // 4 // Hoy no puedes ir a clase. Escribe a tu profesor.
= que hoy faltas :: {休|やす}|{欠席|けっせき}|{行|い}けません|{行|い}けない|{行|い}くことができ|{出|で}られ
= el motivo :: から|ので|ため|んです|{熱|ねつ}|{風邪|かぜ}|{頭|あたま}|{病院|びょういん}|{痛|いた}|{用事|ようじ}|{具合|ぐあい}|て、
= preguntar o pedir algo :: か$|ください|{下|くだ}さい|{願|ねが}い|{教|おし}え|{宿題|しゅくだい}|もらえ|いただけ|{大丈夫|だいじょうぶ}
* 〜ので :: ので
+ {熱|ねつ}が ある // tener fiebre
+ {休|やす}ませて ください // permítame faltar
+ {宿題|しゅくだい} // deberes
+ {申|もう}し{訳|わけ} ありません // lo siento mucho
! {山田|やまだ}{先生|せんせい}、おはようございます。アナです。 // Buenos días, profesor Yamada. Soy Ana.
! {昨日|きのう}の {夜|よる}から {熱|ねつ}が あるので、{今日|きょう}の {授業|じゅぎょう}を {休|やす}ませて ください。 // Tengo fiebre desde anoche, así que hoy no podré ir a clase.
! {午前中|ごぜんちゅう}に {病院|びょういん}へ {行|い}く つもりです。 // Tengo pensado ir al médico por la mañana.
! {宿題|しゅくだい}が あったら、{教|おし}えて いただけませんか。よろしく お{願|ねが}いします。 // Si hay deberes, ¿podría decírmelo? Muchas gracias.
#2 // {私|わたし}の {趣味|しゅみ} // Mi afición // 📝 Redacción // cortés // 4 // Escribe sobre algo que haces en tu tiempo libre.
= qué haces :: {趣味|しゅみ}|こと(?:です|が)|{好|す}き|のが
= desde cuándo o cada cuánto :: から|{前|まえ}|{毎|まい}|{週|しゅう}|{時々|ときどき}|{時|とき}|{始|はじ}め|{年|ねん}|{月|げつ}|よく|いつも
= por qué te gusta o qué quieres conseguir :: {楽|たの}し|{面白|おもしろ}|{気持|きも}ち|ので|から|{好|す}き|たい|ように|{上手|じょうず}|リラックス
* 〜ことです ・ 〜のが {好|す}き :: ことです|のが(?:{好|す}き|{楽|たの}し|{上手|じょうず})
+ {趣味|しゅみ}は 〜ことです // mi afición es…
+ {始|はじ}める // empezar
+ 〜ながら // mientras
+ もっと {上手|じょうず}に なりたい // quiero mejorar
! {私|わたし}の {趣味|しゅみ}は {写真|しゃしん}を {撮|と}る ことです。 // Mi afición es hacer fotos.
! {三年前|さんねんまえ}に {父|ちち}から カメラを もらって、{始|はじ}めました。 // Empecé hace tres años, cuando mi padre me regaló una cámara.
! {休|やす}みの {日|ひ}は {音楽|おんがく}を {聞|き}きながら、{町|まち}を {歩|ある}いて {撮|と}ります。 // Los días libres paseo por la ciudad con música y voy haciendo fotos.
! {同|おな}じ {道|みち}でも {毎日|まいにち} {違|ちが}うので、{面白|おもしろ}いです。 // Es interesante porque, aunque la calle sea la misma, cada día es distinta.
! もっと {上手|じょうず}に なりたいです。 // Quiero hacerlo mejor.
#2 // {誕生日会|たんじょうびかい} // Te invito a mi cumpleaños // 📱 Mensaje // casual // 4 // Invita a un amigo a tu fiesta.
= la fiesta :: {誕生日|たんじょうび}|パーティ|{会|かい}|{集|あつ}ま
= cuándo y dónde :: @dia|@hora|{家|いえ}|うち|{店|みせ}|{公園|こうえん}|{日|にち}|で(?:やる|する)
= invitar :: {来|こ}ない|{来|き}て|{来|こ}られ|{来|こ}れ|{来|き}ませんか|{一緒|いっしょ}|どう|{待|ま}って|{来|く}る
= un detalle más :: {持|も}って|いらない|{要|い}らない|{食|た}べ|{飲|の}|ケーキ|{人|にん}|{友達|ともだち}|ゲーム|{教|おし}え|{返事|へんじ}|{連絡|れんらく}|{作|つく}
* 〜なくても いい ・ 〜たら :: なくて(?:も)?(?:いい|{大丈夫|だいじょうぶ})|[ただ]ら
+ パーティーを する // hacer una fiesta
+ {来|こ}ない？ // ¿te vienes?
+ {持|も}って くる // traer
+ {教|おし}えて // dime
! {来週|らいしゅう}の {土曜日|どようび}、うちで {誕生日|たんじょうび}パーティーを するよ。 // El sábado que viene hago una fiesta de cumpleaños en casa.
! {六時|ろくじ}から なんだけど、{来|こ}ない？ // Empieza a las seis. ¿Te vienes?
! ケンも マイも {来|く}る {予定|よてい}だよ。 // También vendrán Ken y Mai.
! プレゼントは {持|も}って こなくても いいから、おなかを すかせて {来|き}てね。 // No hace falta que traigas regalo, pero ven con hambre.
! {来|こ}られるか どうか、{金曜日|きんようび}までに {教|おし}えて。 // Dime antes del viernes si puedes venir.
#2 // {探|さが}しています // He perdido algo // 📌 Cartel // cortés // 4 // Has perdido algo en la universidad. Escribe un aviso para el tablón.
= qué has perdido :: {傘|かさ}|{財布|さいふ}|かばん|{鞄|かばん}|{鍵|かぎ}|{携帯|けいたい}|スマホ|{電話|でんわ}|{時計|とけい}|{本|ほん}|ノート|{辞書|じしょ}|{帽子|ぼうし}|{手袋|てぶくろ}|カード|{眼鏡|めがね}|イヤホン|{指輪|ゆびわ}|パスポート
= dónde o cuándo :: @dia|@hora|{図書館|としょかん}|{教室|きょうしつ}|{食堂|しょくどう}|{階|かい}|トイレ|{駅|えき}|{公園|こうえん}|{近|ちか}く|で(?:{落|お}と|{忘|わす}れ|なく)
= cómo es :: {色|いろ}|{黒|くろ}|{白|しろ}|{赤|あか}|{青|あお}|{茶|ちゃ}|{緑|みどり}|{黄|き}|{大|おお}き|{小|ちい}さ|{新|あたら}し|{古|ふる}|{名前|なまえ}|{中|なか}に|{付|つ}い|{丸|まる}|{革|かわ}
= qué hacer si aparece :: {電話|でんわ}|メール|{連絡|れんらく}|{教|おし}え|ください|{下|くだ}さい|{願|ねが}い|{届|とど}け
* 〜たら、〜て ください :: [ただ]ら
+ {落|お}とす ・ なくす // perder
+ {見|み}つける // encontrar
+ {連絡|れんらく}する // avisar, ponerse en contacto
+ {色|いろ} // color
! {黒|くろ}い {財布|さいふ}を {探|さが}して います。 // Busco una cartera negra.
! {昨日|きのう}の {昼|ひる}ごろ、{二階|にかい}の {食堂|しょくどう}で なくしました。 // La perdí ayer hacia mediodía en el comedor del segundo piso.
! {小|ちい}さい {財布|さいふ}で、{中|なか}に {学生|がくせい}カードが {入|はい}って います。 // Es pequeña y dentro está mi carné de estudiante.
! {母|はは}に もらった {大切|たいせつ}な ものです。 // Me la regaló mi madre y le tengo mucho cariño.
! {見|み}つけたら、{下|した}の {番号|ばんごう}に {電話|でんわ}して ください。 // Si la encuentra, llame al número de abajo.
#2 // {将来|しょうらい}の {夢|ゆめ} // Mi sueño // 📝 Redacción // cortés // 4 // ¿Qué te gustaría hacer en el futuro? Cuéntalo para la revista de la escuela.
= qué quieres hacer o ser :: たい|{夢|ゆめ}|つもり|になる|{将来|しょうらい}|よう(?:と|に){思|おも}
= por qué :: から|ので|ため|{好|す}き|{時|とき}|{昔|むかし}|{子供|こども}の|きっかけ|んです
= qué haces para conseguirlo :: て(?:い)?ます|{勉強|べんきょう}|{練習|れんしゅう}|{毎|まい}|{今|いま}|{貯|た}め|ため|なければ|{読|よ}
* 〜たいと {思|おも}って います ・ 〜ために :: と{思|おも}|ために
+ {将来|しょうらい} // en el futuro
+ 〜ために // para…
+ {始|はじ}めました // he empezado
+ {頑張|がんば}る // esforzarse
! {私|わたし}は {将来|しょうらい}、{小|ちい}さい パン{屋|や}を {開|ひら}きたいと {思|おも}って います。 // En el futuro me gustaría abrir una pequeña panadería.
! {子供|こども}の {時|とき}、{祖母|そぼ}が {毎朝|まいあさ} パンを {焼|や}いて くれたからです。 // Porque de pequeña mi abuela me hacía pan todas las mañanas.
! その {匂|にお}いを {今|いま}でも よく {覚|おぼ}えて います。 // Todavía recuerdo bien aquel olor.
! {夢|ゆめ}の ために、{週末|しゅうまつ}は パンの {学校|がっこう}に {通|かよ}って います。 // Para lograrlo, los fines de semana voy a una escuela de panadería.
! {店|みせ}が できたら、ぜひ {食|た}べに {来|き}て ください。 // Cuando tenga la tienda, venid a probarlo.
#2 // {日本|にほん}で びっくりした こと // Algo que me sorprendió // 📝 Redacción // cortés // 4 // Cuenta algo de Japón que te sorprendió, en un viaje o en una película.
= qué te sorprendió :: びっくり|{驚|おどろ}|{知|し}らな|{初|はじ}めて|{思|おも}って(?:い)?ません|{不思議|ふしぎ}
= cómo es en tu país :: {私|わたし}の{国|くに}|スペイン|メキシコ|アルゼンチン|コロンビア|チリ|ペルー|{国|くに}で|より|{違|ちが}|{同|おな}じ
= qué piensas ahora :: と{思|おも}|{好|す}き|{便利|べんり}|{慣|な}れ|いいです|{良|い}い|{面白|おもしろ}|たいです|{大切|たいせつ}|{素晴|すば}らし
* 〜より ・ 〜と {違|ちが}って :: より|と(?:は)?{違|ちが}
+ びっくりする // sorprenderse
+ {私|わたし}の {国|くに}では // en mi país
+ 〜と {違|ちが}って // a diferencia de…
+ {慣|な}れる // acostumbrarse
! {日本|にほん}で {一番|いちばん} びっくりしたのは、{電車|でんしゃ}が とても {静|しず}かな ことです。 // Lo que más me sorprendió de Japón es lo silenciosos que son los trenes.
! スペインと {違|ちが}って、{電話|でんわ}で {話|はな}す {人|ひと}が ほとんど いません。 // A diferencia de España, casi nadie habla por teléfono.
! {最初|さいしょ}は {少|すこ}し {寂|さび}しいと {思|おも}いました。 // Al principio me pareció un poco triste.
! でも、{今|いま}は ゆっくり {本|ほん}が {読|よ}めるので、{好|す}きに なりました。 // Pero ahora me gusta, porque puedo leer con calma.
#3 // お{店|みせ}の{口|くち}コミ // Tu opinión de un restaurante // ⭐ Reseña // cortés // 4 // Has cenado en un restaurante y escribes tu opinión en internet.
= qué comiste o cómo es el sitio :: {食|た}べ|{頼|たの}|{注文|ちゅうもん}|{料理|りょうり}|{店内|てんない}|{雰囲気|ふんいき}|{定食|ていしょく}|ランチ|コース|{席|せき}|{魚|さかな}|{肉|にく}
= lo bueno :: おいし|{美味|おい}し|{良|よ}|いい|{親切|しんせつ}|{丁寧|ていねい}|{安|やす}|{満足|まんぞく}|{素敵|すてき}|{素晴|すば}らし|{新鮮|しんせん}|{楽|たの}し|{気|き}に{入|い}
= lo mejorable :: {残念|ざんねん}|が、|けど|ただ|しかし|でも|{高|たか}|{遅|おそ}|{待|ま}|{狭|せま}|うるさ|{混|こ}|{少|すく}な|もう{少|すこ}し|ほしい|{欲|ほ}しい
= si volverías o lo recomiendas :: また|おすすめ|お{勧|すす}め|{薦|すす}め|{行|い}きたい|{利用|りよう}|{予約|よやく}|ぜひ|もう{一度|いちど}|{二度|にど}と
* 〜わりに ・ 〜だけでなく :: {割|わり}に|だけ(?:で|じゃ)なく|{割|わり}には
+ {雰囲気|ふんいき} // ambiente
+ {店員|てんいん}の{対応|たいおう} // el trato del personal
+ 〜わりに // para lo que es…
+ おすすめです // lo recomiendo
! {駅|えき}から{少|すこ}し{離|はな}れていますが、わざわざ{行|い}く{価値|かち}のある{店|みせ}です。 // Está algo lejos de la estación, pero merece la pena ir a propósito.
! {魚|さかな}の{定食|ていしょく}を{頼|たの}みました。{値段|ねだん}のわりに{量|りょう}が{多|おお}く、{味|あじ}も{最高|さいこう}でした。 // Pedí el menú de pescado. Para lo que cuesta es abundante, y está buenísimo.
! {店員|てんいん}さんの{対応|たいおう}も{丁寧|ていねい}でした。 // El personal también fue muy atento.
! ただ、{週末|しゅうまつ}は{三十分|さんじゅっぷん}ほど{待|ま}たされます。 // Eso sí, los fines de semana hacen esperar una media hora.
! {予約|よやく}してから{行|い}くことをおすすめします。 // Recomiendo reservar antes de ir.
#3 // {日本語|にほんご}の{勉強法|べんきょうほう} // Cómo estudio japonés // 💡 Consejos // cortés // 4 // Escribe para un foro cómo estudias y qué te ha funcionado.
= qué haces :: {勉強|べんきょう}|{練習|れんしゅう}|{覚|おぼ}え|{読|よ}|{聞|き}|{書|か}|{話|はな}|{見|み}|アプリ|ゲーム|{単語|たんご}|{漢字|かんじ}
= cada cuánto o cuánto tiempo :: {毎|まい}|{分|ふん}|ぷん|{時間|じかん}|{週|しゅう}|{寝|ね}る{前|まえ}|{朝|あさ}|{夜|よる}|{少|すこ}しずつ|{前|まえ}
= qué te cuesta o qué ha cambiado :: {難|むずか}し|{苦手|にがて}|{大変|たいへん}|{忘|わす}れ|ように(?:なり|なっ)|{上手|じょうず}|わかる|{分|わ}かる|{増|ふ}え|でき(?:る|ま|な)|{慣|な}れ
= un consejo :: {方|ほう}がいい|{方|ほう}が{良|い}い|と{思|おも}|おすすめ|お{勧|すす}め|てみて|ください|{大切|たいせつ}|{大事|だいじ}|といい|ましょう
* 〜ように なる ・ 〜ように する :: ように(?:な|し|す)
+ 〜ようにしている // procuro…
+ 〜ようになった // he llegado a poder…
+ {少|すこ}しずつ // poco a poco
+ {続|つづ}ける // continuar
! {私|わたし}は{毎朝|まいあさ}、{電車|でんしゃ}の{中|なか}で{単語|たんご}を{十個|じゅっこ}{覚|おぼ}えるようにしています。 // Todas las mañanas procuro aprender diez palabras en el tren.
! {夜|よる}は、{好|す}きなドラマを{字幕|じまく}なしで{十分|じゅっぷん}だけ{見|み}ます。 // Por la noche veo diez minutos de una serie que me gusta, sin subtítulos.
! {最初|さいしょ}はほとんど{聞|き}き{取|と}れませんでしたが、{半年|はんとし}で{会話|かいわ}の{流|なが}れがわかるようになりました。 // Al principio no entendía casi nada, pero en medio año he llegado a seguir las conversaciones.
! {一度|いちど}にたくさんやるより、{少|すこ}しずつ{続|つづ}ける{方|ほう}がいいと{思|おも}います。 // Creo que es mejor seguir poco a poco que hacer mucho de golpe.
#3 // {隣|となり}の{部屋|へや}の{音|おと} // El ruido del vecino // ✉️ Nota // cortés // 4 // Tu vecino pone música por la noche. Déjale una nota sin ofenderlo.
= quién eres :: {隣|となり}|{号室|ごうしつ}|{住|す}んで|{下|した}の{階|かい}|{上|うえ}の{階|かい}|{者|もの}です|{部屋|へや}の
= el problema :: {音|おと}|{音楽|おんがく}|{声|こえ}|うるさ|{聞|き}こえ|{響|ひび}|{騒|さわ}
= cómo te afecta :: {眠|ねむ}れ|{寝|ね}られ|{寝|ね}て|{困|こま}|{仕事|しごと}|{朝|あさ}|{子供|こども}|{起|お}き|{勉強|べんきょう}|{早|はや}い
= pedirlo con educación :: いただけ|もらえ|{願|ねが}い|ください|{下|くだ}さい|{助|たす}か|ありがたい|{幸|さいわ}い
* 〜て いただけませんか ・ 〜と {助|たす}かります :: て?いただけ(?:ない|ませ|る|ます|れば|たら)|{助|たす}かり
+ {突然|とつぜん}のお{手紙|てがみ}で // perdone esta nota inesperada
+ {音|おと}が{聞|き}こえる // se oye el ruido
+ {控|ひか}える // moderar, evitar
+ 〜ていただけると{助|たす}かります // le agradecería que…
! {突然|とつぜん}のお{手紙|てがみ}で{失礼|しつれい}します。{隣|となり}の{二〇三|にいまるさん}{号室|ごうしつ}の{者|もの}です。 // Perdone esta nota inesperada. Soy del 203, la puerta de al lado.
! {最近|さいきん}、{夜|よる}{十一時|じゅういちじ}を{過|す}ぎても{音楽|おんがく}が{聞|き}こえてくることがあります。 // Últimamente, a veces se oye música pasadas las once de la noche.
! {朝|あさ}が{早|はや}い{仕事|しごと}なので、なかなか{眠|ねむ}れずに{困|こま}っております。 // Entro a trabajar temprano y me cuesta dormir.
! {夜|よる}{遅|おそ}い{時間|じかん}は、{音|おと}を{少|すこ}し{下|さ}げていただけると{助|たす}かります。 // Le agradecería que bajara un poco el volumen a esas horas.
! どうぞよろしくお{願|ねが}いいたします。 // Muchas gracias de antemano.
#3 // {健康|けんこう}のために // Cuidarse // 📝 Redacción // libre // 4 // ¿Haces algo por tu salud, o deberías? Escríbelo.
= qué haces o qué deberías hacer :: {運動|うんどう}|{歩|ある}|{走|はし}|{食|た}べ|{寝|ね}|{飲|の}|{野菜|やさい}|ジム|ヨガ|{泳|およ}|{自転車|じてんしゃ}|{睡眠|すいみん}|{散歩|さんぽ}
= por qué empezaste o te preocupa :: から|ので|ため|{太|ふと}|{疲|つか}れ|{体|からだ}|{医者|いしゃ}|{病気|びょうき}|{心配|しんぱい}|きっかけ|{健康|けんこう}
= un resultado o una dificultad :: ように(?:な|に)|{減|へ}|{増|ふ}え|{難|むずか}し|{続|つづ}|{良|よ}く|よく|{調子|ちょうし}|{楽|らく}に|{気持|きも}ち|{大変|たいへん}|なかなか|{忙|いそが}し
* 〜ように して いる ・ 〜ことに した :: ように(?:し|す|心)|ことに(?:し|な|す)
+ {体|からだ}にいい // bueno para el cuerpo
+ 〜ことにした // decidí…
+ {調子|ちょうし}がいい // encontrarse bien
+ {無理|むり}をしない // sin forzarse
! {去年|きょねん}、{階段|かいだん}を{上|のぼ}っただけで{息|いき}が{切|き}れて、{怖|こわ}くなりました。 // El año pasado me quedé sin aliento solo por subir unas escaleras y me asusté.
! それで、{一駅|ひとえき}{前|まえ}で{降|お}りて{歩|ある}くことにしました。 // Así que decidí bajarme una estación antes y caminar.
! {雨|あめ}の{日|ひ}はなかなか{続|つづ}きませんが、{無理|むり}はしないようにしています。 // Los días de lluvia cuesta mantenerlo, pero procuro no forzarme.
! {最近|さいきん}は{夜|よる}よく{眠|ねむ}れるようになり、{体|からだ}の{調子|ちょうし}もいいです。 // Últimamente duermo bien y me encuentro mejor.
#3 // {失敗|しっぱい}した{日|ひ} // El día que metí la pata // 📔 Diario // llano // 4 // Escribe en tu diario, en forma llana (だ, 〜た), algo que te salió mal.
= qué pasó :: {間違|まちが}|{忘|わす}れ|{失敗|しっぱい}|{遅|おく}れ|{落|お}と|{壊|こわ}|なくし|てしまった|ちゃった|{寝坊|ねぼう}|{乗|の}り|{転|ころ}
= cómo te sentiste :: {恥|は}ずかし|{悲|かな}し|{悔|くや}し|{焦|あせ}|{困|こま}|{驚|おどろ}|びっくり|{落|お}ち{込|こ}|{顔|かお}|{泣|な}|{笑|わら}|{怖|こわ}|{疲|つか}れ|{最悪|さいあく}|がっかり
= qué has aprendido o cómo acabó :: {次|つぎ}|これから|もう|{今度|こんど}|よう|{結局|けっきょく}|{思|おも}|{助|たす}け|{大丈夫|だいじょうぶ}|{謝|あやま}|{勉強|べんきょう}になっ
* 〜て しまった :: て(?:しま|しも)った|ちゃった|でしまった|じゃった
+ 〜てしまった // acabé…, sin querer
+ {恥|は}ずかしい // vergüenza
+ {慌|あわ}てて // a toda prisa
+ これからは // a partir de ahora
! {今日|きょう}は{本当|ほんとう}についていない{一日|いちにち}だった。 // Hoy ha sido un día de verdadera mala suerte.
! {大事|だいじ}な{面接|めんせつ}の{日|ひ}なのに、{反対|はんたい}{方向|ほうこう}の{電車|でんしゃ}に{乗|の}ってしまったのだ。 // Precisamente el día de una entrevista importante me subí al tren en sentido contrario.
! {慌|あわ}てて{電話|でんわ}で{謝|あやま}ったが、{声|こえ}が{震|ふる}えて、とても{恥|は}ずかしかった。 // Llamé corriendo para disculparme, pero me temblaba la voz y pasé mucha vergüenza.
! {結局|けっきょく}、{面接官|めんせつかん}は{笑|わら}って{待|ま}っていてくれた。 // Al final, el entrevistador me esperó con una sonrisa.
! これからは、もっと{早|はや}く{家|いえ}を{出|で}ようと{思|おも}う。 // A partir de ahora saldré de casa con más tiempo.
#3 // ホームステイのお{礼|れい} // Gracias a la familia de acogida // ✉️ Carta // cortés // 4 // Pasaste dos semanas en casa de una familia japonesa. Escríbeles al volver.
= dar las gracias :: ありがと|{世話|せわ}|{感謝|かんしゃ}|お{礼|れい}
= un recuerdo concreto :: {一緒|いっしょ}に|{作|つく}|{食|た}べ|{行|い}っ|{教|おし}え|{話|はな}|{思|おも}い{出|で}|{時|とき}|{見|み}
= cómo estás ahora :: {帰|かえ}っ|{今|いま}|{元気|げんき}|{毎日|まいにち}|{着|つ}|{戻|もど}|{寂|さび}し|{恋|こい}し|{慣|な}れ
= el futuro o la despedida :: また|{今度|こんど}|{来|き}て|{来|く}る|{会|あ}|お{体|からだ}|{元気|げんき}で|{待|ま}って|{遊|あそ}び|{行|い}きたい
* 〜て くださって ・ 〜おかげで :: て?くださ(?:って|り|い|った)|{下|くだ}さって|おかげ
+ お{世話|せわ}になりました // gracias por cuidar de mí
+ 〜てくださって // por haberme…
+ おかげで // gracias a
+ お{体|からだ}に{気|き}をつけて // cuídese
! {二週間|にしゅうかん}、{本当|ほんとう}にお{世話|せわ}になりました。 // Muchas gracias por cuidar de mí estas dos semanas.
! {皆|みな}さんが{優|やさ}しく{話|はな}しかけてくださったおかげで、{日本語|にほんご}に{自信|じしん}がつきました。 // Gracias a que me hablaron con tanta amabilidad, he ganado confianza en mi japonés.
! お{母|かあ}さんと{一緒|いっしょ}に{作|つく}った{餃子|ぎょうざ}の{味|あじ}は、{今|いま}でも{忘|わす}れられません。 // Aún no he olvidado el sabor de las gyoza que hicimos juntas.
! {先週|せんしゅう}、{家族|かぞく}にも{作|つく}ってあげたら、とても{喜|よろこ}んでいました。 // La semana pasada las preparé para mi familia y les encantaron.
! いつかぜひスペインにも{遊|あそ}びに{来|き}てください。 // Vengan algún día a visitarnos a España.
#3 // {子供|こども}とスマホ // Niños y móviles // 🗣️ Opinión // libre // 4 // ¿Deben tener móvil los niños de primaria? Da tu opinión.
= tu postura :: と{思|おも}|{必要|ひつよう}|{反対|はんたい}|{賛成|さんせい}|べき|{方|ほう}が|{早|はや}|いらない|{要|い}らない|だろう|でしょう
= una razón :: から|ので|ため|{理由|りゆう}|なぜなら|れば|そう(?:です|だ)|{安心|あんしん}|{危|あぶ}な|{危険|きけん}|{減|へ}|{目|め}に{悪|わる}|{心配|しんぱい}
= la otra cara :: しかし|でも|けど|が、|{確|たし}かに|もちろん|{一方|いっぽう}|ただ|のに|ても
= una conclusión o propuesta :: だから|ので|そのため|{大切|たいせつ}|{大事|だいじ}|{親|おや}|ルール|{決|き}め|べき|{結局|けっきょく}|{以上|いじょう}|たら|ば
* {確|たし}かに 〜が ・ 〜べきだ :: {確|たし}かに|べき
+ 〜に{賛成|さんせい}だ / {反対|はんたい}だ // estoy a favor / en contra
+ {確|たし}かに // es cierto que…
+ 〜べきだ // se debería
+ {一方|いっぽう}で // por otro lado
! {私|わたし}は、{小学生|しょうがくせい}にスマホはまだ{早|はや}いと{思|おも}います。 // Creo que para un niño de primaria todavía es pronto para tener móvil.
! {確|たし}かに、{何|なに}かあった{時|とき}にすぐ{連絡|れんらく}できるのは{安心|あんしん}です。 // Es cierto que da tranquilidad poder contactar enseguida si pasa algo.
! しかし、{夜|よる}{遅|おそ}くまで{動画|どうが}を{見|み}て、{寝|ね}る{時間|じかん}が{減|へ}ってしまう{子|こ}も{多|おお}いそうです。 // Sin embargo, dicen que muchos ven vídeos hasta tarde y duermen menos.
! もし{持|も}たせるなら、{使|つか}う{時間|じかん}を{親子|おやこ}で{決|き}めるべきだと{思|おも}います。 // Si se les da uno, padres e hijos deberían acordar el tiempo de uso.
#3 // {友達|ともだち}への{返事|へんじ} // Aconsejar a un amigo // 📱 Mensaje // casual // 4 // Un amigo te escribe: «No aguanto mi trabajo, pero me da miedo dejarlo». Contéstale.
= comprenderlo :: {大変|たいへん}|{辛|つら}|つら|{分|わ}か|わか|{心配|しんぱい}|{疲|つか}れ|そっか|そうか|{気持|きも}ち|{頑張|がんば}っ
= un consejo :: {方|ほう}が|たら|てみ|ば(?:いい|{良|い}い|？|\\n)|{相談|そうだん}|{休|やす}|{探|さが}|{無理|むり}|なくて(?:も)?いい|{話|はな}し
= ofrecerte :: いつでも|{聞|き}く|{手伝|てつだ}|{一緒|いっしょ}|{飲|の}み|ご{飯|はん}|{会|あ}|{電話|でんわ}|{味方|みかた}|{連絡|れんらく}|{話|はな}そう|{遊|あそ}
* 〜たら どう？ ・ 〜ほうが いいよ :: [ただ]ら(?:どう|？)?|{方|ほう}が(?:いい|{良|い}い)
+ {無理|むり}しないで // no te fuerces
+ 〜てみたら？ // ¿y si pruebas a…?
+ {相談|そうだん}に{乗|の}る // escuchar y aconsejar
+ いつでも // cuando quieras
! そっか、それは{辛|つら}いね。よく{頑張|がんば}ってると{思|おも}うよ。 // Vaya, qué duro. Creo que estás aguantando mucho.
! でも、{体|からだ}を{壊|こわ}したら{意味|いみ}がないから、{無理|むり}しないで。 // Pero si te pones enfermo no sirve de nada, así que no te fuerces.
! {辞|や}める{前|まえ}に、まず{少|すこ}し{休|やす}みを{取|と}ってみたらどう？ // ¿Y si antes de dejarlo te tomas unos días?
! その{間|あいだ}に{他|ほか}の{仕事|しごと}を{見|み}てみるのもいいかも。 // Mientras, quizá esté bien mirar otros trabajos.
! {今度|こんど}ご{飯|はん}でも{行|い}こう。いつでも{話|はなし}{聞|き}くよ。 // Vamos a comer un día. Te escucho cuando quieras.
#4 // {講座|こうざ}への{問|と}い{合|あ}わせ // Pedir información de un curso // ✉️ Correo formal // cortés // 4 // Has visto un curso de cerámica en internet. Escribe para resolver tus dudas.
= por qué escribes :: {拝見|はいけん}|{見|み}|{知|し}り|{興味|きょうみ}|{申|もう}し{込|こ}|{参加|さんか}|{受講|じゅこう}|{問|と}い{合|あ}わせ|{連絡|れんらく}
= una pregunta concreta :: でしょうか|ますか|ですか|{伺|うかが}|{教|おし}え|お{聞|き}き|{知|し}りたい
= tu situación :: {初心者|しょしんしゃ}|{初|はじ}めて|{経験|けいけん}|{仕事|しごと}|{平日|へいじつ}|{土日|どにち}|{週末|しゅうまつ}|{外国|がいこく}|{日本語|にほんご}|{住|す}|{申|もう}します|{道具|どうぐ}|{希望|きぼう}
= el cierre :: よろしく|{願|ねが}い|お{待|ま}ち|{返信|へんしん}|{幸|さいわ}い|お{手数|てすう}
* 〜て いただけますでしょうか ・ {拝見|はいけん} :: いただけ|いただき|{拝見|はいけん}|{伺|うかが}
+ {拝見|はいけん}しました // he visto (humilde)
+ {初心者|しょしんしゃ} // principiante
+ お{手数|てすう}ですが // disculpe la molestia
+ ご{返信|へんしん}お{待|ま}ちしております // quedo a la espera
! {突然|とつぜん}のご{連絡|れんらく}{失礼|しつれい}いたします。{陶芸|とうげい}{講座|こうざ}の{案内|あんない}を{拝見|はいけん}し、メールいたしました。 // Disculpe que le escriba sin conocernos. He visto el anuncio del curso de cerámica.
! {全|まった}くの{初心者|しょしんしゃ}ですが、{参加|さんか}は{可能|かのう}でしょうか。 // Soy principiante absoluto; ¿podría participar?
! また、{道具|どうぐ}は{各自|かくじ}で{用意|ようい}する{必要|ひつよう}があるか、{教|おし}えていただけますでしょうか。 // ¿Podría decirme también si cada uno debe llevar su material?
! お{手数|てすう}をおかけしますが、ご{返信|へんしん}のほどよろしくお{願|ねが}いいたします。 // Disculpe la molestia y gracias por su respuesta.
#4 // {会議|かいぎ}の{報告|ほうこく} // Resumen de una reunión // 📋 Informe // cortés // 4 // Tu jefe no pudo ir a la reunión. Cuéntale por correo qué se decidió.
= qué reunión :: {会議|かいぎ}|{打|う}ち{合|あ}わせ|ミーティング|{本日|ほんじつ}|{今日|きょう}|{昨日|きのう}|{報告|ほうこく}
= qué se decidió :: {決|き}ま|{決定|けってい}|こと(?:に|と)なり|{延期|えんき}|{変更|へんこう}|{合意|ごうい}|{採用|さいよう}|{予定|よてい}
= un problema o algo pendiente :: {問題|もんだい}|{課題|かだい}|まだ|{検討|けんとう}|{必要|ひつよう}|{不足|ふそく}|{遅|おく}れ|{残|のこ}|{意見|いけん}|{確認|かくにん}|{懸念|けねん}
= el siguiente paso :: {次回|じかい}|{来週|らいしゅう}|までに|{後日|ごじつ}|{予定|よてい}|{確認|かくにん}|{判断|はんだん}|{願|ねが}い|{送|おく}
* 〜ことに なりました ・ 〜に ついて :: こと(?:に|と)なり|につい(?:て|ては|ても)|に{関|かん}
+ {以下|いか}のとおり // como sigue
+ 〜ことになりました // se ha decidido
+ {引|ひ}き{続|つづ}き{検討|けんとう}する // seguir estudiándolo
+ {次回|じかい} // la próxima vez
! {本日|ほんじつ}の{会議|かいぎ}の{内容|ないよう}をご{報告|ほうこく}いたします。 // Le informo del contenido de la reunión de hoy.
! {新商品|しんしょうひん}の{発売|はつばい}は、{予定|よてい}より{一|いっ}か{月|げつ}{遅|おく}らせ、{六月|ろくがつ}に{行|おこな}うことになりました。 // Se ha decidido retrasar un mes el lanzamiento, a junio.
! {広告|こうこく}の{方法|ほうほう}については{意見|いけん}が{分|わ}かれたため、{引|ひ}き{続|つづ}き{検討|けんとう}します。 // Sobre la publicidad hubo división de opiniones, así que seguiremos estudiándolo.
! {次回|じかい}は{来週|らいしゅう}の{火曜日|かようび}です。それまでに{予算案|よさんあん}をご{確認|かくにん}いただけますと{幸|さいわ}いです。 // La próxima es el martes. Le agradecería que revisara antes el presupuesto.
#4 // {観光客|かんこうきゃく}が{増|ふ}える{町|まち} // Demasiados turistas // 🗣️ Opinión // llano // 5 // Escribe en forma llana (だ・である) tu opinión sobre el turismo masivo.
= el fenómeno :: {観光|かんこう}|{増|ふ}え|{増加|ぞうか}|{混雑|こんざつ}|{訪|おとず}|{人気|にんき}
= un problema :: {問題|もんだい}|ごみ|{混|こ}|{騒音|そうおん}|{住民|じゅうみん}|{値上|ねあ}が|{高|たか}く|{家賃|やちん}|{迷惑|めいわく}|{困|こま}|{失|うしな}
= un punto a favor :: {経済|けいざい}|{収入|しゅうにゅう}|{仕事|しごと}|{店|みせ}|{潤|うるお}|{活気|かっき}|{確|たし}かに|{利益|りえき}|{交流|こうりゅう}|{雇用|こよう}|もちろん
= tu propuesta :: べき|{必要|ひつよう}|{制限|せいげん}|ではないか|{大切|たいせつ}|だろう|と{考|かんが}え|{重要|じゅうよう}|{求|もと}め|{分散|ぶんさん}|{工夫|くふう}
* 〜に{伴|ともな}って ・ 〜ざるを{得|え}ない ・ 〜ではないだろうか :: に{伴|ともな}|ざるを{得|え}|ではない(?:だろう)?か|{一方|いっぽう}で
+ 〜に{伴|ともな}い // a medida que
+ {地元|じもと}の{住民|じゅうみん} // los vecinos
+ {経済|けいざい}を{支|ささ}える // sostener la economía
+ 〜べきではないだろうか // ¿no deberíamos…?
! {観光客|かんこうきゃく}の{増加|ぞうか}に{伴|ともな}い、{町|まち}の{姿|すがた}が{大|おお}きく{変|か}わりつつある。 // Con el aumento de turistas, la ciudad está cambiando mucho.
! {確|たし}かに、{観光|かんこう}は{地元|じもと}の{店|みせ}や{雇用|こよう}を{支|ささ}えている。 // Es verdad que el turismo sostiene las tiendas y el empleo locales.
! その{一方|いっぽう}で、{家賃|やちん}が{上|あ}がり、{住|す}み{慣|な}れた{町|まち}を{離|はな}れざるを{得|え}ない{人|ひと}もいる。 // Por otro lado, suben los alquileres y hay quien no tiene más remedio que irse de su barrio.
! {客|きゃく}の{数|かず}を{増|ふ}やすことばかりが{成功|せいこう}ではないはずだ。 // El éxito no puede consistir solo en aumentar visitantes.
! {訪|おとず}れる{時期|じき}や{場所|ばしょ}を{分散|ぶんさん}させる{工夫|くふう}が{必要|ひつよう}ではないだろうか。 // ¿No haría falta buscar maneras de repartirlos en el tiempo y el espacio?
#4 // お{詫|わ}びのメール // Disculparte con un cliente // ✉️ Correo formal // cortés // 4 // Has enviado a un cliente un documento equivocado. Escríbele.
= disculparte :: {申|もう}し{訳|わけ}|お{詫|わ}び|{失礼|しつれい}|ご{迷惑|めいわく}|すみません
= qué ha pasado :: {間違|まちが}|{誤|あやま}|{違|ちが}|ミス|{別|べつ}の|{添付|てんぷ}|{送付|そうふ}|{送|おく}
= la solución :: {正|ただ}し|{改|あらた}めて|{再|さい}|{送|おく}り{直|なお}|{添付|てんぷ}|{差|さ}し{替|か}え|{破棄|はき}|{削除|さくじょ}|{新|あら}た
= que no se repetirá o el cierre :: {今後|こんご}|{再発|さいはつ}|{注意|ちゅうい}|{気|き}をつけ|{徹底|てってい}|{確認|かくにん}|よろしく|{願|ねが}い
* {誠|まこと}に ・ 〜て しまいました :: {誠|まこと}に|{深|ふか}く|て?しまいまし
+ {誤|あやま}って // por error
+ {改|あらた}めて{送付|そうふ}いたします // se lo reenvío
+ {破棄|はき}する // eliminar, destruir
+ {再発|さいはつ}{防止|ぼうし} // evitar que se repita
! いつも{大変|たいへん}お{世話|せわ}になっております。 // Gracias, como siempre, por su confianza.
! {先|さき}ほどお{送|おく}りした{資料|しりょう}ですが、{誤|あやま}って{別|べつ}のファイルを{添付|てんぷ}してしまいました。 // En el envío de hace un momento adjunté por error otro archivo.
! {誠|まこと}に{申|もう}し{訳|わけ}ございません。{正|ただ}しい{資料|しりょう}を{改|あらた}めてお{送|おく}りいたします。 // Lo lamento muchísimo. Le envío de nuevo el documento correcto.
! お{手数|てすう}ですが、{先|さき}のファイルは{破棄|はき}していただけますでしょうか。 // Disculpe la molestia, pero ¿podría eliminar el anterior?
! {今後|こんご}は{送信|そうしん}{前|まえ}の{確認|かくにん}を{徹底|てってい}いたします。 // En adelante comprobaré todo rigurosamente antes de enviar.
#4 // {映画|えいが}の{感想|かんそう} // Comentar una película // 🎬 Reseña // llano // 4 // Escribe en forma llana sobre una película o un libro que te haya marcado.
= de qué trata :: {主人公|しゅじんこう}|{物語|ものがたり}|{話|はなし}|{描|えが}|{映画|えいが}|{作品|さくひん}|{本|ほん}|{小説|しょうせつ}|{舞台|ぶたい}
= una escena o un detalle :: {場面|ばめん}|シーン|{最後|さいご}|{言葉|ことば}|{音楽|おんがく}|{映像|えいぞう}|{演技|えんぎ}|{表情|ひょうじょう}|{特|とく}に|{台詞|せりふ}|セリフ|{結末|けつまつ}
= qué te hizo sentir o pensar :: {感動|かんどう}|{考|かんが}え|{思|おも}|{感|かん}じ|{涙|なみだ}|{泣|な}|{心|こころ}|{印象|いんしょう}|{共感|きょうかん}|{忘|わす}れ|{胸|むね}|{面白|おもしろ}
= a quién se lo recomiendas o tu balance :: {人|ひと}に|{見|み}てほしい|{読|よ}んでほしい|{勧|すす}め|おすすめ|{薦|すす}め|{一度|いちど}|ぜひ|{価値|かち}|{傑作|けっさく}|もう{一回|いっかい}|{作品|さくひん}だ
* 〜ずには いられない ・ 〜に{違|ちが}いない :: ずにはいられ|に{違|ちが}いない|に{他|ほか}ならない|にすぎない
+ {描|えが}く // retratar, describir
+ {印象|いんしょう}に{残|のこ}る // quedarse grabado
+ 〜ずにはいられない // no poder evitar…
+ {考|かんが}えさせられる // da que pensar
! この{映画|えいが}は、{港町|みなとまち}で{一人|ひとり}{暮|く}らす{老|お}いた{漁師|りょうし}を{描|えが}いた{物語|ものがたり}だ。 // Esta película retrata a un viejo pescador que vive solo en un puerto.
! {台詞|せりふ}は{少|すく}ないが、{表情|ひょうじょう}だけで{心|こころ}の{動|うご}きが{伝|つた}わってくる。 // Hay poco diálogo, pero solo con los gestos se transmite lo que siente.
! {特|とく}に、{最後|さいご}に{海|うみ}を{見|み}つめる{場面|ばめん}では、{涙|なみだ}を{流|なが}さずにはいられなかった。 // Sobre todo en la escena final, cuando mira el mar, no pude evitar llorar.
! {家族|かぞく}との{時間|じかん}が{当|あ}たり{前|まえ}だと{思|おも}っている{人|ひと}にこそ、{見|み}てほしい{作品|さくひん}だ。 // Es una obra que recomendaría precisamente a quien da por hecho el tiempo en familia.
#4 // {町内会|ちょうないかい}のお{知|し}らせ // Aviso a los vecinos // 📌 Aviso // cortés // 4 // Organizas la limpieza del parque del barrio. Escribe el aviso.
= qué se organiza :: {清掃|せいそう}|{掃除|そうじ}|{開催|かいさい}|{行|おこな}い|{実施|じっし}|{活動|かつどう}
= cuándo y dónde :: {日時|にちじ}|{日|にち}|@dia|@hora|{公園|こうえん}|{集合|しゅうごう}|{場所|ばしょ}
= qué llevar o cómo apuntarse :: {持|も}|{軍手|ぐんて}|{手袋|てぶくろ}|{服装|ふくそう}|{申|もう}し{込|こ}|{連絡|れんらく}|{不要|ふよう}|{用意|ようい}|{飲|の}み{物|もの}|{参加|さんか}
= si llueve o el cierre :: {雨|あめ}|{雨天|うてん}|{中止|ちゅうし}|{延期|えんき}|{協力|きょうりょく}|{願|ねが}い|お{待|ま}ち|{皆様|みなさま}|{皆|みな}さん
* 〜の{場合|ばあい}は ・ 〜に つき :: {場合|ばあい}|につき|{際|さい}
+ 〜を{行|おこな}います // se llevará a cabo
+ {雨天|うてん}の{場合|ばあい} // en caso de lluvia
+ {各自|かくじ} // cada uno
+ ご{協力|きょうりょく}をお{願|ねが}いします // agradecemos su colaboración
! {四月|しがつ}{十二日|じゅうににち}（{日|にち}）{午前|ごぜん}{九時|くじ}より、{中央|ちゅうおう}{公園|こうえん}の{清掃|せいそう}を{行|おこな}います。 // El domingo 12 de abril, a partir de las nueve, limpiaremos el parque central.
! {軍手|ぐんて}と{飲|の}み{物|もの}は{各自|かくじ}でご{用意|ようい}ください。ごみ{袋|ぶくろ}はこちらで{準備|じゅんび}いたします。 // Traiga cada uno guantes y bebida. Las bolsas las ponemos nosotros.
! {事前|じぜん}の{申|もう}し{込|こ}みは{不要|ふよう}です。 // No hace falta apuntarse antes.
! {雨天|うてん}の{場合|ばあい}は、{翌週|よくしゅう}に{延期|えんき}いたします。 // En caso de lluvia, se aplazará a la semana siguiente.
! {皆様|みなさま}のご{協力|きょうりょく}をお{願|ねが}いいたします。 // Agradecemos su colaboración.
#4 // {志望|しぼう}{動機|どうき} // Por qué quiero este trabajo // 💼 Solicitud // cortés // 4 // Solicitas un puesto en una empresa japonesa. Explica tus motivos.
= por qué esa empresa o ese sector :: {貴社|きしゃ}|{御社|おんしゃ}|{志望|しぼう}|{魅力|みりょく}|{共感|きょうかん}|{興味|きょうみ}|{惹|ひ}かれ|{理念|りねん}|{事業|じぎょう}
= tu experiencia :: {経験|けいけん}|{年間|ねんかん}|{大学|だいがく}|{担当|たんとう}|{働|はたら}|{学|まな}|{前職|ぜんしょく}|{勤務|きんむ}|{携|たずさ}|{身|み}につけ|{身|み}に{付|つ}け
= qué aportarías :: {活|い}か|{生|い}か|{貢献|こうけん}|{役|やく}に{立|た}|{力|ちから}|{強|つよ}み|たいと{考|かんが}え|たいと{思|おも}|{応|こた}え
* 〜を{通|つう}じて ・ 〜を{活|い}かして :: を{通|つう}じ|を{通|とお}し|を{活|い}か|を{生|い}か
+ {貴社|きしゃ} // su empresa (por escrito)
+ {経験|けいけん}を{活|い}かす // aprovechar la experiencia
+ {貢献|こうけん}する // contribuir
+ {魅力|みりょく}を{感|かん}じる // sentirse atraído
! {貴社|きしゃ}を{志望|しぼう}した{理由|りゆう}は、「{小|ちい}さな{宿|やど}と{旅人|たびびと}をつなぐ」という{理念|りねん}に{共感|きょうかん}したからです。 // Solicito el puesto porque comparto su idea de «unir pequeños alojamientos y viajeros».
! {前職|ぜんしょく}では、{三年間|さんねんかん}ホテルの{予約|よやく}{業務|ぎょうむ}を{担当|たんとう}しました。 // En mi trabajo anterior llevé tres años las reservas de un hotel.
! その{経験|けいけん}を{通|つう}じて、{相手|あいて}の{立場|たちば}で{考|かんが}える{姿勢|しせい}を{身|み}につけました。 // Con esa experiencia aprendí a ponerme en el lugar del otro.
! スペイン{語|ご}と{日本語|にほんご}を{活|い}かし、{海外|かいがい}からのお{客様|きゃくさま}を{増|ふ}やすことに{貢献|こうけん}したいと{考|かんが}えております。 // Con mi español y mi japonés quisiera contribuir a atraer clientes extranjeros.
#4 // {都会|とかい}を{離|はな}れて // Dejar la gran ciudad // 📝 Ensayo // libre // 4 // Cada vez más gente se muda al campo. ¿Lo harías tú?
= por qué la gente se va :: {理由|りゆう}|{自然|しぜん}|{家賃|やちん}|{安|やす}|{在宅|ざいたく}|テレワーク|リモート|{疲|つか}れ|ストレス|{子育|こそだ}て|{静|しず}か|から|ため
= una dificultad :: {仕事|しごと}|{病院|びょういん}|{不便|ふべん}|{車|くるま}|{交通|こうつう}|{人間|にんげん}{関係|かんけい}|{近所|きんじょ}|{少|すく}な|{難|むずか}し|{問題|もんだい}|{不安|ふあん}|しかし|{一方|いっぽう}
= qué harías tú :: {私|わたし}|{自分|じぶん}|たい|と{思|おも}|つもり|だろう|でしょう|かもしれ|{住|す}|{移住|いじゅう}
* 〜とは{限|かぎ}らない ・ 〜からといって :: とは{限|かぎ}[らり]|からといって|からと{言|い}って|わけではない|わけではあり
+ {移住|いじゅう}する // mudarse a vivir
+ {自然|しぜん}に{囲|かこ}まれて // rodeado de naturaleza
+ 〜とは{限|かぎ}らない // no siempre…
+ {人付|ひとづ}き{合|あ}い // trato con la gente
! {在宅|ざいたく}{勤務|きんむ}が{広|ひろ}がり、{地方|ちほう}に{移住|いじゅう}する{人|ひと}が{増|ふ}えています。 // Con el teletrabajo, cada vez más gente se muda a provincias.
! {家賃|やちん}が{安|やす}く、{自然|しぜん}に{囲|かこ}まれて{暮|く}らせるのは、{確|たし}かに{魅力的|みりょくてき}です。 // Pagar menos alquiler y vivir entre naturaleza es, sin duda, atractivo.
! しかし、{誰|だれ}もが{田舎|いなか}で{幸|しあわ}せになれるとは{限|かぎ}りません。{病院|びょういん}が{遠|とお}いといった{不便|ふべん}もあります。 // Pero no todo el mundo será feliz en el campo. También hay inconvenientes, como tener lejos el hospital.
! {私|わたし}なら、まず{一年|いちねん}だけ{部屋|へや}を{借|か}りて{試|ため}してみたいと{思|おも}います。 // Yo primero probaría alquilando algo solo un año.
#5 // {言葉|ことば}の「{乱|みだ}れ」 // ¿Se degrada la lengua? // 📰 Carta al director // llano // 5 // Escribe a un periódico sobre si los jóvenes «estropean» el idioma.
= el tema :: {言葉|ことば}|{日本語|にほんご}|{若者|わかもの}|{表現|ひょうげん}|{言語|げんご}|{乱|みだ}れ|{流行|りゅうこう}|{省略|しょうりゃく}
= tu tesis :: ではない|に{過|す}ぎない|すぎない|べき|だろう|と{考|かんが}え|と{思|おも}|{他|ほか}ならない|{必要|ひつよう}|はずだ|{変化|へんか}
= un ejemplo o un argumento :: {例|たと}えば|{例|れい}|「|{歴史|れきし}|{昔|むかし}|{時代|じだい}|{平安|へいあん}|{辞書|じしょ}|かつて|{今|いま}では|{実際|じっさい}|ら{抜|ぬ}き
= una concesión o un matiz :: もっとも|とはいえ|{確|たし}かに|もちろん|ただし|{無論|むろん}|しかし|{場|ば}|{相手|あいて}|{一方|いっぽう}
* 〜に{過|す}ぎない ・ 〜とはいえ ・ 〜をもって :: に{過|す}ぎ|にすぎ|とはいえ|とは{言|い}え|をもって|{言|い}うまでも
+ {嘆|なげ}く // lamentar
+ {移|うつ}り{変|か}わり // evolución
+ 〜に{過|す}ぎない // no es más que
+ {使|つか}い{分|わ}ける // usar según el contexto
! 「{最近|さいきん}の{若者|わかもの}は{言葉|ことば}が{乱|みだ}れている」という{嘆|なげ}きは、いつの{時代|じだい}にも{聞|き}かれる。 // «Los jóvenes de hoy hablan mal»: esa queja se oye en todas las épocas.
! だが、{今|いま}は{正|ただ}しいとされる{表現|ひょうげん}も、かつては{誤用|ごよう}と{呼|よ}ばれたものが{少|すく}なくない。 // Pero no pocas expresiones hoy correctas se tacharon en su día de incorrectas.
! {乱|みだ}れと{見|み}えるものは、{言葉|ことば}が{生|い}きている{証|あかし}に{過|す}ぎないのではないか。 // Lo que parece degradación, ¿no será simplemente la prueba de que la lengua está viva?
! とはいえ、{場|ば}や{相手|あいて}を{顧|かえり}みない{物言|ものい}いまで{認|みと}めるつもりはない。 // Eso no significa que acepte hablar sin tener en cuenta el lugar ni al interlocutor.
! {問|と}われるべきは{正|ただ}しさよりも、{使|つか}い{分|わ}ける{力|ちから}であろう。 // Más que la corrección, lo que importa es saber adaptarse.
#5 // {苦情|くじょう}への{返信|へんしん} // Responder a una queja // ✉️ Correo formal // cortés // 5 // Trabajas en un hotel. Un huésped se queja por escrito del ruido de unas obras.
= agradecer o disculparte :: {申|もう}し{訳|わけ}|お{詫|わ}び|{指摘|してき}|ありがと|{御礼|おんれい}|お{礼|れい}|ご{不快|ふかい}|ご{迷惑|めいわく}
= explicar la causa :: {工事|こうじ}|{騒音|そうおん}|{改修|かいしゅう}|{原因|げんいん}|ため|{事情|じじょう}|{至|いた}ら|{不足|ふそく}|{案内|あんない}
= qué vais a hacer :: {返金|へんきん}|{割引|わりびき}|{変更|へんこう}|{今後|こんご}|{徹底|てってい}|{対応|たいおう}|{用意|ようい}|{改善|かいぜん}|{時間帯|じかんたい}|{努|つと}め
= cerrar :: {機会|きかい}|{願|ねが}い|お{待|ま}ち|{再|ふたた}び|またの|お{越|こ}し|{賜|たまわ}|{幸|さいわ}い|{所存|しょぞん}
* 〜{次第|しだい}です ・ 〜{所存|しょぞん}です ・ {賜|たまわ}る :: {次第|しだい}|{所存|しょぞん}|{賜|たまわ}|{存|ぞん}じ
+ ご{不快|ふかい}な{思|おも}い // malestar
+ {事前|じぜん}の{説明|せつめい}が{行|い}き{届|とど}かず // sin avisar debidamente
+ {宿泊|しゅくはく}{料金|りょうきん} // precio de la estancia
+ 〜{所存|しょぞん}です // tenemos la intención de
! {先日|せんじつ}は{当館|とうかん}をご{利用|りよう}いただき、{誠|まこと}にありがとうございました。 // Muchas gracias por haberse alojado con nosotros.
! ご{滞在中|たいざいちゅう}、{改修|かいしゅう}{工事|こうじ}の{騒音|そうおん}によりご{不快|ふかい}な{思|おも}いをおかけしましたこと、{深|ふか}くお{詫|わ}び{申|もう}し{上|あ}げます。 // Lamentamos profundamente las molestias que le causó el ruido de las obras.
! {事前|じぜん}のご{説明|せつめい}が{行|い}き{届|とど}かなかったことは、{弁解|べんかい}の{余地|よち}もございません。 // No haber avisado debidamente no tiene excusa.
! つきましては、{宿泊|しゅくはく}{料金|りょうきん}の{半額|はんがく}をお{返|かえ}しいたしたく{存|ぞん}じます。 // Por ello, quisiéramos devolverle la mitad del importe.
! {今後|こんご}は{同様|どうよう}のことがないよう、{改善|かいぜん}に{努|つと}める{所存|しょぞん}です。 // Trabajaremos para que no vuelva a ocurrir.
#5 // {推薦|すいせん}の{言葉|ことば} // Recomendar a alguien // 📄 Carta // cortés // 4 // Recomienda a un antiguo compañero para un puesto.
= quién es y de qué lo conoces :: {年|ねん}|{同僚|どうりょう}|{部下|ぶか}|{共|とも}に|{一緒|いっしょ}に|{彼|かれ}|{彼女|かのじょ}|{氏|し}|さん|{推薦|すいせん}
= sus cualidades :: {誠実|せいじつ}|{責任|せきにん}|{能力|のうりょく}|{力|ちから}|{熱心|ねっしん}|{優|すぐ}れ|{信頼|しんらい}|{丁寧|ていねい}|{冷静|れいせい}|{柔軟|じゅうなん}|{姿勢|しせい}|{長|た}け
= un ejemplo concreto :: {際|さい}|{時|とき}|{例|たと}えば|{中|なか}でも|{特|とく}に|{成功|せいこう}|{導|みちび}|まとめ|{成果|せいか}|{危機|きき}|{経験|けいけん}|{担当|たんとう}
= recomendarlo :: {推薦|すいせん}|{確信|かくしん}|{自信|じしん}を{持|も}|{貢献|こうけん}|{必|かなら}ず|{活躍|かつやく}|{適任|てきにん}|{期待|きたい}
* 〜に{足|た}る ・ 〜を{問|と}わず ・ 〜にとどまらず :: に{足|た}る|を{問|と}わず|にとどまら|のみならず|をものともせず
+ {信頼|しんらい}に{足|た}る // digno de confianza
+ {長|た}ける // destacar en
+ {確信|かくしん}しております // estoy convencido
+ {適任|てきにん} // la persona idónea
! {高橋|たかはし}さんとは、{出版社|しゅっぱんしゃ}で{六年間|ろくねんかん}にわたり{机|つくえ}を{並|なら}べてまいりました。 // Trabajé seis años codo con codo con Takahashi en una editorial.
! {締|し}め{切|き}りに{追|お}われる{中|なか}でも{冷静|れいせい}さを{失|うしな}わず、{信頼|しんらい}に{足|た}る{人物|じんぶつ}です。 // Ni con los plazos encima pierde la calma; es alguien digno de confianza.
! とりわけ、{著者|ちょしゃ}が{急病|きゅうびょう}で{倒|たお}れた{際|さい}には、{関係者|かんけいしゃ}をまとめ、{無事|ぶじ}{刊行|かんこう}に{導|みちび}きました。 // En particular, cuando el autor cayó enfermo, coordinó a todos y logró que el libro saliera.
! {貴社|きしゃ}においても{必|かなら}ずや{力|ちから}を{発揮|はっき}するものと{確信|かくしん}しております。 // Estoy convencido de que también demostrará su valía en su empresa.
#5 // {機械|きかい}と{翻訳|ほんやく} // La máquina y la traducción // 🗣️ Ensayo // llano // 5 // ¿Tiene sentido aprender idiomas cuando las máquinas traducen? Argumenta.
= la situación :: {機械|きかい}|{翻訳|ほんやく}|AI|{人工|じんこう}{知能|ちのう}|アプリ|{技術|ぎじゅつ}|{自動|じどう}|{進歩|しんぽ}
= tu tesis :: {意味|いみ}|{価値|かち}|{学|まな}|{必要|ひつよう}|べき|ではない|だろう|{考|かんが}え
= un argumento :: {文化|ぶんか}|{行間|ぎょうかん}|{感情|かんじょう}|{心|こころ}|{人間|にんげん}|{関係|かんけい}|{例|たと}えば|{自分|じぶん}|{声|こえ}|{間|ま}|{視点|してん}|{皮肉|ひにく}|ニュアンス|{信頼|しんらい}
= un matiz :: もちろん|{確|たし}かに|とはいえ|しかし|だが|{無論|むろん}|もっとも|{一方|いっぽう}|が、
* 〜に{足|た}りない ・ 〜ならでは ・ 〜までもない :: ならでは|に{足|た}りない|までもない|に{越|こ}したことはない|{如何|いかん}|いかん
+ {精度|せいど} // precisión
+ {行間|ぎょうかん}を{読|よ}む // leer entre líneas
+ 〜ならではの // propio únicamente de
+ {代|か}わりになる // sustituir
! {機械|きかい}{翻訳|ほんやく}の{精度|せいど}は、もはや{日常|にちじょう}の{用|よう}を{足|た}すには{十分|じゅうぶん}である。 // La traducción automática ya es suficiente para el uso cotidiano.
! では、{外国語|がいこくご}を{学|まな}ぶ{意味|いみ}は{失|うしな}われたのだろうか。{私|わたし}はそうは{思|おも}わない。 // ¿Ha dejado entonces de tener sentido aprender idiomas? No lo creo.
! {言葉|ことば}に{詰|つ}まりながら{自分|じぶん}の{声|こえ}で{伝|つた}えようとする{姿|すがた}が、{相手|あいて}の{心|こころ}を{開|ひら}くことがある。 // Hay veces en que quien se atasca pero se esfuerza en decirlo con su propia voz abre el corazón del otro.
! それは{人間|にんげん}ならではの{営|いとな}みだ。 // Eso es algo propio de las personas.
! {無論|むろん}、{便利|べんり}な{道具|どうぐ}を{拒|こば}むことはない。だが、{道具|どうぐ}に{任|まか}せきりでは{見|み}えない{景色|けしき}がある。 // Por supuesto, no hay por qué rechazar una herramienta útil. Pero hay paisajes que no se ven si se lo dejamos todo.
#5 // {季節|きせつ}の{随筆|ずいひつ} // Un ensayo de estación // 🍂 Ensayo literario // llano // 4 // Escribe un texto breve y evocador sobre una estación del año.
= la estación :: {春|はる}|{夏|なつ}|{秋|あき}|{冬|ふゆ}|{梅雨|つゆ}|{桜|さくら}|{紅葉|こうよう}|{雪|ゆき}|{季節|きせつ}
= algo que se percibe :: {風|かぜ}|{音|おと}|{匂|にお}い|{香|かお}り|{光|ひかり}|{色|いろ}|{空|そら}|{声|こえ}|{肌|はだ}|{冷|つめ}た|{暖|あたた}か|{影|かげ}|{静|しず}|{雨|あめ}|{葉|は}|{月|つき}
= un recuerdo o una emoción :: {思|おも}い|{懐|なつ}か|{記憶|きおく}|{幼|おさな}|{子供|こども}|{祖母|そぼ}|{祖父|そふ}|{寂|さび}し|{切|せつ}な|{心|こころ}|{昔|むかし}|{胸|むね}|{故郷|ふるさと}|{愛|いと}お|{待|ま}
* 〜ともなく ・ 〜や{否|いな}や ・ 〜ごとく :: ともなく|や{否|いな}や|{如|ごと}く|{如|ごと}き|ごとく|そばから|つつ
+ {気配|けはい} // presencia, señal
+ {移|うつ}ろう // cambiar, desvanecerse
+ ふと // de pronto
+ 〜ともなく // sin querer, distraídamente
! {夕暮|ゆうぐ}れの{風|かぜ}に、ふと{金木犀|きんもくせい}の{香|かお}りが{混|ま}じる。 // En el viento del atardecer se mezcla de pronto el aroma del osmanto.
! {聞|き}くともなく{虫|むし}の{声|こえ}を{聞|き}いていると、{縁側|えんがわ}で{豆|まめ}を{選|よ}っていた{祖母|そぼ}の{背中|せなか}が{浮|う}かんでくる。 // Oyendo distraído los insectos, me viene la espalda de mi abuela escogiendo judías en la galería.
! {秋|あき}は、{去|さ}っていく{季節|きせつ}である。 // El otoño es una estación que se marcha.
! だからこそ、その{短|みじか}い{光|ひかり}を{惜|お}しむように、{人|ひと}は{空|そら}を{見上|みあ}げるのかもしれない。 // Quizá por eso miramos al cielo, como apurando su breve luz.
#5 // {講演|こうえん}の{依頼|いらい} // Invitar a un conferenciante // ✉️ Carta formal // cortés // 5 // Invita a una escritora a dar una charla en tu biblioteca.
= presentarte :: {申|もう}し|{図書館|としょかん}|{担当|たんとう}|{者|もの}でございます|{突然|とつぜん}|{初|はじ}めて
= por qué ella :: {拝読|はいどく}|{著書|ちょしょ}|{作品|さくひん}|{感銘|かんめい}|{先生|せんせい}|{御|ご}?{高著|こうちょ}|{感動|かんどう}|{読|よ}
= qué, cuándo y dónde :: {講演|こうえん}|{月|がつ}|{日程|にってい}|{日|にち}|{時|じ}|{会場|かいじょう}|{当館|とうかん}|{開催|かいさい}|{謝礼|しゃれい}
= pedirlo y cerrar :: {願|ねが}い|{賜|たまわ}|いただけ|{幸|さいわ}い|{幸甚|こうじん}|お{返事|へんじ}|{承諾|しょうだく}|{検討|けんとう}|{存|ぞん}じ
* {賜|たまわ}る ・ 〜いただければ{幸|さいわ}いです :: {賜|たまわ}|{幸|さいわ}い|{幸甚|こうじん}|{存|ぞん}じ
+ {拝読|はいどく}する // leer (humilde)
+ {感銘|かんめい}を{受|う}ける // quedar impresionado
+ ご{講演|こうえん}を{賜|たまわ}る // honrarnos con una charla
+ ご{検討|けんとう}いただければ{幸|さいわ}いです // le agradeceríamos que lo considerase
! {突然|とつぜん}お{手紙|てがみ}を{差|さ}し{上|あ}げるご{無礼|ぶれい}をお{許|ゆる}しください。{市立|しりつ}{図書館|としょかん}の{森|もり}と{申|もう}します。 // Disculpe el atrevimiento de escribirle. Soy Mori, de la biblioteca municipal.
! {先生|せんせい}のご{著書|ちょしょ}を{拝読|はいどく}し、{言葉|ことば}への{深|ふか}い{眼差|まなざ}しに{感銘|かんめい}を{受|う}けました。 // He leído su libro y me ha impresionado su profunda mirada sobre las palabras.
! つきましては、{十月|じゅうがつ}に{当館|とうかん}で{開催|かいさい}する{読書|どくしょ}{週間|しゅうかん}におきまして、ご{講演|こうえん}を{賜|たまわ}りたく{存|ぞん}じます。 // Por ello quisiéramos contar con una charla suya en la semana de la lectura que celebramos en octubre.
! {日時|にちじ}は{先生|せんせい}のご{都合|つごう}に{合|あ}わせて{調整|ちょうせい}いたします。 // Ajustaremos la fecha a su conveniencia.
! ご{検討|けんとう}いただければ{幸|さいわ}いに{存|ぞん}じます。 // Le agradeceríamos mucho que lo considerase.
#5 // {働|はたら}き{方|かた}を{考|かんが}える // Trabajar menos // 🗣️ Opinión // llano // 5 // ¿Es buena idea la semana laboral de cuatro días? Argumenta con matices.
= el tema :: {週休|しゅうきゅう}|{四日|よっか}|{三日|みっか}|{労働|ろうどう}|{働|はたら}|{勤務|きんむ}|{休|やす}み|{休日|きゅうじつ}
= un beneficio :: {生産性|せいさんせい}|{効率|こうりつ}|{健康|けんこう}|{育児|いくじ}|{介護|かいご}|{時間|じかん}|{集中|しゅうちゅう}|{余裕|よゆう}|{離職|りしょく}|{家族|かぞく}|{学|まな}び
= una objeción :: しかし|だが|とはいえ|{一方|いっぽう}|{人手|ひとで}|{賃金|ちんぎん}|{給料|きゅうりょう}|{負担|ふたん}|{中小|ちゅうしょう}|{業種|ぎょうしゅ}|{難|むずか}し|{懸念|けねん}|{反面|はんめん}
= tu conclusión :: べき|だろう|であろう|ではない|{必要|ひつよう}|{求|もと}め|{問|と}|{前提|ぜんてい}|{見直|みなお}|{他|ほか}ならない|まい
* 〜いかんだ ・ 〜を{余儀|よぎ}なくされる ・ 〜なしに :: いかん|{如何|いかん}|{余儀|よぎ}なく|なしに(?:は)?|{抜|ぬ}きに|をおいて|までもない
+ {導入|どうにゅう}する // implantar
+ しわ{寄|よ}せが{行|い}く // repercutir en
+ 〜いかんによる // depende de
+ {一律|いちりつ}に // de manera uniforme
! {週休|しゅうきゅう}{三日制|みっかせい}を{導入|どうにゅう}する{企業|きぎょう}が{現|あらわ}れ{始|はじ}めた。 // Empieza a haber empresas que implantan la semana de cuatro días.
! {休|やす}みが{増|ふ}えれば、{育児|いくじ}や{学|まな}び{直|なお}しに{時間|じかん}を{割|さ}け、{仕事|しごと}への{集中力|しゅうちゅうりょく}も{高|たか}まる。 // Con más descanso se puede dedicar tiempo a la crianza o a formarse, y aumenta la concentración.
! だが、{仕事|しごと}の{量|りょう}が{変|か}わらなければ、{残|のこ}る{四日|よっか}にしわ{寄|よ}せが{行|い}くだけである。 // Pero, si el volumen de trabajo no cambia, solo se concentra en los otros cuatro días.
! {業種|ぎょうしゅ}によっては、{人手|ひとで}{不足|ぶそく}がさらに{深刻|しんこく}になりかねない。 // En algunos sectores podría agravarse la falta de personal.
! {成否|せいひ}は、{日数|にっすう}ではなく、{無駄|むだ}な{業務|ぎょうむ}を{見直|みなお}せるかどうかのいかんにかかっていると{言|い}えよう。 // Podría decirse que el éxito no depende de los días, sino de si se es capaz de revisar las tareas inútiles.
#5 // {座右|ざゆう}の{銘|めい} // La frase que me guía // 📝 Ensayo // libre // 4 // Escribe sobre un refrán o una frase que tengas presente.
= la frase :: 「|という{言葉|ことば}|ことわざ|{座右|ざゆう}|{格言|かくげん}|{教|おし}え
= cómo la conociste o qué significa :: {意味|いみ}|{教|おし}わ|{聞|き}|{読|よ}|{出会|であ}|{祖父|そふ}|{祖母|そぼ}|{父|ちち}|{母|はは}|{先生|せんせい}|{恩師|おんし}|{説|と}|こと(?:だ|を|です)
= una experiencia :: {時|とき}|{頃|ころ}|{失敗|しっぱい}|{経験|けいけん}|かつて|{以前|いぜん}|{挫折|ざせつ}|{日々|ひび}|{支|ささ}え|{思|おも}い{出|だ}|{留学|りゅうがく}|{試験|しけん}
= qué te aporta hoy :: {今|いま}|これから|{今後|こんご}|{続|つづ}け|たい|ように|{支|ささ}え|{励|はげ}ま|{心|こころ}|{忘|わす}れ
* 〜たところで ・ 〜こそ ・ 〜ばこそ :: [ただ]ところで|こそ|んがため
+ {座右|ざゆう}の{銘|めい} // lema
+ {挫折|ざせつ}する // fracasar, derrumbarse
+ {支|ささ}えになる // servir de apoyo
+ {肝|きも}に{銘|めい}じる // grabarse algo
! 「{雨垂|あまだ}れ{石|いし}を{穿|うが}つ」。{留学|りゅうがく}を{前|まえ}に、{恩師|おんし}が{贈|おく}ってくれた{言葉|ことば}です。 // «La gota horada la piedra». Me lo dijo mi profesor antes de irme a estudiar fuera.
! {小|ちい}さな{努力|どりょく}も、{続|つづ}ければ{大|おお}きな{成果|せいか}につながるという{意味|いみ}です。 // Significa que un pequeño esfuerzo, si se mantiene, da grandes frutos.
! {授業|じゅぎょう}に{全|まった}くついていけず{挫折|ざせつ}しかけた{時|とき}、この{言葉|ことば}に{何度|なんど}{救|すく}われたか{知|し}れません。 // No sé cuántas veces me salvó cuando no podía seguir las clases y estuve a punto de rendirme.
! {焦|あせ}ったところで、{石|いし}に{穴|あな}は{開|あ}きません。 // Por mucho que uno se impaciente, no se abre un agujero en la piedra.
! {一滴|いってき}ずつ{落|お}とし{続|つづ}けることこそが、{今|いま}の{私|わたし}の{支|ささ}えになっています。 // Seguir dejando caer gota a gota es lo que hoy me sostiene.
`;
const TEMAS = [];
{
  let t;
  for (const l of TEMAS_TEXT.trim().split('\n')) {
    const r = l.slice(1).trim(), two = s => { const [jp, es] = s.split(' // '); return { jp, es }; }, idea = s => { const [label, src] = s.split(' :: '); return { label, src }; };
    if (l[0] === '#') { const [a, jp, es, tipo, reg, min, sit] = r.split(' // '); TEMAS.push(t = { id: `T${a}_${TEMAS.filter(x => x.lvl === +a).length + 1}`, lvl: +a, jp, es, tipo, reg, min: +min, sit, ideas: [], reto: null, words: [], model: [] }); }
    else if (l[0] === '=') t.ideas.push(idea(r)); else if (l[0] === '*') t.reto = idea(r); else if (l[0] === '+') t.words.push(two(r)); else if (l[0] === '!') t.model.push(two(r));
  }
}
// lo que hay que grabar: [japonés, nivel, número de tema]
const temaLines = () => TEMAS.flatMap((t, i) => t.model.map(m => [m.jp, t.lvl, i]));
