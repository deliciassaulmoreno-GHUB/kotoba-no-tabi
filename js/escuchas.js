'use strict';
// ============================================================
//  Tipos de escucha del JLPT que faltaban: qué decir (発話表現), idea general (概要理解) y comparar informaciones (統合理解)
//  Lo nuevo, siempre al final de su tipo y nivel: el orden da el id y la voz
// ============================================================
// dibujo // situación // español // lo que se dice // mala // mala // español // por qué
const SIT_TEXT = `
@1
🌅👩‍🏫 // {朝|あさ}です。{先生|せんせい}に {会|あ}いました。 // Es por la mañana y te encuentras con tu profesora. // おはよう ございます。 // おやすみなさい。 // いただきます。 // Buenos días. // おやすみなさい es para irse a dormir; いただきます, para empezar a comer.
📖👀 // {友|とも}だちの {本|ほん}を {見|み}たいです。 // Quieres ver el libro de un amigo. // その {本|ほん}、{見|み}せて ください。 // その {本|ほん}、{見|み}て ください。 // その {本|ほん}、{見|み}ましたか。 // Enséñame ese libro, por favor. // {見|み}せる: enseñar. Con {見|み}て ください le pides que lo mire él.
🚉❓ // {駅|えき}へ {行|い}きたいです。{道|みち}が わかりません。 // Quieres ir a la estación y no sabes el camino. // すみません、{駅|えき}は どこですか。 // すみません、{駅|えき}は いつですか。 // すみません、{駅|えき}は だれですか。 // Perdone, ¿dónde está la estación? // どこ: dónde. いつ: cuándo. だれ: quién.
🧃🧃 // {店|みせ}で ジュースを {二|ふた}つ {買|か}います。 // Compras dos zumos en una tienda. // ジュースを {二|ふた}つ ください。 // ジュースを {二|ふた}つ どうぞ。 // ジュースが {二|ふた}つ あります。 // Deme dos zumos, por favor. // 〜を ください pide; どうぞ ofrece.
🥵🪟 // {部屋|へや}が {暑|あつ}いです。{窓|まど}を {開|あ}けたいです。 // Hace calor en la habitación y quieres abrir la ventana. // {窓|まど}を {開|あ}けても いいですか。 // {窓|まど}を {開|あ}けましたか。 // {窓|まど}を {閉|し}めて ください。 // ¿Puedo abrir la ventana? // 〜ても いいですか pide permiso.
🎂🎁 // {友|とも}だちの {誕生日|たんじょうび}です。プレゼントを あげます。 // Es el cumpleaños de una amiga y le das un regalo. // これ、どうぞ。 // これ、ください。 // これ、いくらですか。 // Toma, esto es para ti. // どうぞ acompaña lo que das; ください pide.
🏠👟 // {友|とも}だちの {家|いえ}に {来|き}ました。{中|なか}に {入|はい}ります。 // Has llegado a casa de un amigo y vas a entrar. // おじゃまします。 // おかえりなさい。 // いってきます。 // Con permiso. // おじゃまします se dice al entrar en casa ajena; いってきます, al salir de la propia.
👵🧳 // おばあさんの {荷物|にもつ}は とても {重|おも}いです。{手伝|てつだ}いたいです。 // El equipaje de una anciana pesa mucho y quieres ayudar. // {荷物|にもつ}を {持|も}ちましょうか。 // {荷物|にもつ}を {持|も}って ください。 // {荷物|にもつ}を {持|も}ちましたか。 // ¿Le llevo el equipaje? // 〜ましょうか ofrece ayuda; 〜て ください la pide.
🎬👫 // {友|とも}だちと {映画|えいが}を {見|み}に {行|い}きたいです。 // Quieres ir al cine con una amiga. // {一緒|いっしょ}に {映画|えいが}を {見|み}ませんか。 // もう {映画|えいが}を {見|み}ましたか。 // {映画|えいが}を {見|み}ないで ください。 // ¿Vemos una película juntos? // 〜ませんか invita.
📷🙏 // {写真|しゃしん}を {撮|と}りたいです。{近|ちか}くの {人|ひと}に お{願|ねが}いします。 // Quieres una foto y se lo pides a alguien que está cerca. // すみません、{写真|しゃしん}を {撮|と}って ください。 // すみません、{写真|しゃしん}を {撮|と}りましょうか。 // すみません、{写真|しゃしん}を {見|み}て ください。 // Perdone, ¿me hace una foto? // {撮|と}りましょうか es ofrecerse a hacerla tú.
👩‍🏫👂 // {先生|せんせい}が {言|い}いましたが、よく わかりませんでした。もう {一度|いちど} {聞|き}きたいです。 // La profesora ha dicho algo y no lo has entendido: quieres oírlo otra vez. // もう {一度|いちど} {言|い}って ください。 // もう {一度|いちど} {聞|き}いて ください。 // もう {一度|いちど} {言|い}いましょうか。 // Dígalo otra vez, por favor. // Quien lo dice es ella: {言|い}って. Con {聞|き}いて le pedirías que escuchara.
🍜😋 // {店|みせ}で ご{飯|はん}を {食|た}べました。{今|いま}から {帰|かえ}ります。 // Has comido en un restaurante y te vas. // ごちそうさまでした。 // いただきます。 // いらっしゃいませ。 // Gracias por la comida. // いただきます va antes de comer; いらっしゃいませ lo dice la tienda.
@2
☂️☂️ // {友|とも}だちは {傘|かさ}が ありません。{自分|じぶん}は {二本|にほん} {持|も}って います。 // Tu amigo no tiene paraguas y tú llevas dos. // よかったら、この {傘|かさ}を {使|つか}って。 // よかったら、{傘|かさ}を {貸|か}して くれない？ // この {傘|かさ}、{借|か}りても いい？ // Si quieres, usa este paraguas. // Quien presta eres tú; las otras dos piden prestado.
📚📅 // {図書館|としょかん}で {借|か}りた {本|ほん}を、まだ {読|よ}んで います。もう {少|すこ}し {借|か}りたいです。 // Aún estás leyendo un libro de la biblioteca y quieres tenerlo más días. // もう {一週間|いっしゅうかん} {借|か}りられますか。 // もう {一週間|いっしゅうかん} {貸|か}しましょうか。 // もう {一週間|いっしゅうかん} {待|ま}って もらえますか。 // ¿Puedo tenerlo una semana más? // {借|か}りる: tomar prestado; {貸|か}す: prestar.
🤒💼 // {頭|あたま}が {痛|いた}いので、{仕事|しごと}を {早|はや}く {終|お}わりたいです。 // Te duele la cabeza y quieres salir antes del trabajo. // すみません、{今日|きょう}は {早|はや}く {帰|かえ}っても いいですか。 // すみません、{今日|きょう}は {早|はや}く {帰|かえ}って ください。 // {今日|きょう}は {早|はや}く {帰|かえ}った ほうが いいですよ。 // Perdone, ¿puedo irme antes hoy? // 〜ても いいですか pide permiso; 〜た ほうが いい aconseja al otro.
🎵😣 // {隣|となり}の {部屋|へや}の {音楽|おんがく}が うるさいです。 // La música de la habitación de al lado está muy alta. // すみません、{少|すこ}し {音|おと}を {小|ちい}さく して いただけませんか。 // すみません、{少|すこ}し {音|おと}を {小|ちい}さく しましょうか。 // すみません、{音|おと}が {小|ちい}さくて {聞|き}こえません。 // Perdone, ¿podría bajar un poco el volumen? // 〜て いただけませんか: petición cortés.
🚌👴 // バスに おじいさんが {乗|の}って きました。{自分|じぶん}の {席|せき}に {座|すわ}って もらいたいです。 // Sube un anciano al autobús y quieres cederle el asiento. // どうぞ、{座|すわ}って ください。 // ここ、{座|すわ}っても いいですか。 // ここに {座|すわ}らないで ください。 // Siéntese, por favor. // {座|すわ}っても いいですか sería pedir el sitio para ti.
👕🪞 // {服|ふく}{屋|や}で、シャツを {買|か}う {前|まえ}に {着|き}て みたいです。 // En una tienda quieres probarte una camisa antes de comprarla. // これ、{着|き}て みても いいですか。 // これ、{着|き}て みて ください。 // これ、もう {着|き}て みましたか。 // ¿Puedo probármela? // {着|き}て みて ください se lo diría el dependiente a ti.
☎️📝 // {会社|かいしゃ}に {電話|でんわ}しましたが、{田中|たなか}さんは いませんでした。あとで {電話|でんわ}が ほしいです。 // Llamas a una empresa y Tanaka no está: quieres que te llame luego. // お{電話|でんわ}を くださいと {伝|つた}えて いただけますか。 // また {電話|でんわ}しますと {伝|つた}えて いただけますか。 // すぐ {電話|でんわ}に {出|で}て いただけますか。 // ¿Puede decirle que me llame? // また {電話|でんわ}します: volverás a llamar tú.
🍛😮‍💨 // {友|とも}だちが {料理|りょうり}を もっと どうぞと {言|い}いました。でも、もう {食|た}べられません。 // Tu amiga te ofrece más comida, pero ya no puedes más. // ありがとう。でも、もう おなか いっぱい。 // ありがとう。じゃあ、もう {少|すこ}しだけ。 // ごめん、まだ {作|つく}って いないんだ。 // Gracias, pero estoy lleno. // もう おなか いっぱい rechaza; もう {少|すこ}しだけ acepta un poco más.
🎓🎉 // {友|とも}だちが {試験|しけん}に {合格|ごうかく}しました。 // Tu amigo ha aprobado el examen. // おめでとう。よく {頑張|がんば}ったね。 // {合格|ごうかく}できると いいね。 // {大丈夫|だいじょうぶ}、また {次|つぎ}が あるよ。 // ¡Enhorabuena! Te has esforzado mucho. // {合格|ごうかく}できると いいね se dice antes de saber el resultado.
🗺️😕 // {駅|えき}で、{外国|がいこく}の {人|ひと}が {地図|ちず}を {見|み}て {困|こま}って います。{助|たす}けたいです。 // En la estación, un extranjero mira un mapa con cara de apuro: quieres ayudar. // {何|なに}か お{手伝|てつだ}いしましょうか。 // {何|なに}か {手伝|てつだ}って もらえますか。 // {道|みち}を {教|おし}えて いただけますか。 // ¿Le ayudo en algo? // お{手伝|てつだ}いしましょうか ofrece; las otras dos piden ayuda.
🏢🖊️ // {受付|うけつけ}で、{名前|なまえ}を {書|か}く ところが わかりません。 // En recepción no sabes dónde poner tu nombre. // {名前|なまえ}は どこに {書|か}けば いいですか。 // {名前|なまえ}は どこで {聞|き}きましたか。 // {名前|なまえ}を {書|か}いて おきましたよ。 // ¿Dónde pongo el nombre? // 〜ば いいですか pide indicaciones.
🕐🏃 // {約束|やくそく}の {時間|じかん}に {十分|じゅうぶん} {遅|おく}れました。{友|とも}だちは もう {来|き}て います。 // Llegas diez minutos tarde y tu amiga ya está allí. // ごめん、{待|ま}たせちゃって。 // ごめん、{待|ま}っちゃって。 // {遅|おそ}いよ。{何|なに}を して いたの？ // Perdona por hacerte esperar. // {待|ま}たせる: hacer esperar. La tercera la diría ella.
@3
🖨️🔧 // コピー{機|き}が {動|うご}かなく なりました。{機械|きかい}に {詳|くわ}しい {同僚|どうりょう}に {頼|たの}みます。 // La fotocopiadora no funciona y se lo pides a un compañero que entiende de máquinas. // {悪|わる}いけど、ちょっと {見|み}て もらえない？ // {悪|わる}いけど、ちょっと {見|み}せて もらえない？ // よかったら、ちょっと {見|み}て あげようか。 // Perdona, ¿puedes echarle un vistazo? // {見|み}て もらう: que mire él. {見|み}せて もらう: que te lo enseñe.
📄👔 // {作|つく}った {資料|しりょう}を、{部長|ぶちょう}に {見|み}て もらいたいと {思|おも}って います。 // Quieres que tu jefe revise un documento que has hecho. // お{時間|じかん}の ある ときに、{見|み}て いただけますか。 // お{時間|じかん}の ある ときに、{拝見|はいけん}します。 // お{時間|じかん}の ある ときに、{見|み}て さしあげます。 // ¿Podría mirarlo cuando tenga un momento? // {拝見|はいけん}する es humilde: el que mira serías tú.
☕🪑 // {喫茶店|きっさてん}で、{一|ひと}つ {空|あ}いて いる {席|せき}に {座|すわ}りたいです。{隣|となり}の {人|ひと}に {聞|き}きます。 // En una cafetería quieres sentarte en un sitio libre y preguntas al de al lado. // こちら、{空|あ}いて いますか。 // こちら、{空|あ}けましょうか。 // こちらに お{座|すわ}りに なりますか。 // ¿Está libre? // {空|あ}けましょうか: te ofreces tú a dejarlo libre.
🗣️❓ // {会議|かいぎ}で、{相手|あいて}の {説明|せつめい}が よく {分|わ}かりませんでした。 // En una reunión no has entendido bien la explicación de la otra persona. // もう {少|すこ}し {詳|くわ}しく {説明|せつめい}して いただけないでしょうか。 // もう {少|すこ}し {詳|くわ}しく {説明|せつめい}させて いただけないでしょうか。 // もう {少|すこ}し {詳|くわ}しく ご{説明|せつめい}しましょうか。 // ¿Podría explicarlo con más detalle? // {説明|せつめい}させて いただく: explicarías tú.
🏥💐 // {入院|にゅういん}して いる {友達|ともだち}の お{見舞|みま}いに {来|き}ました。そろそろ {帰|かえ}ります。 // Has visitado a un amigo en el hospital y ya te vas. // じゃあ、お{大事|だいじ}に。{無理|むり}しないでね。 // じゃあ、お{先|さき}に どうぞ。 // じゃあ、お{世話|せわ}に なりました。 // Bueno, que te mejores. No hagas esfuerzos. // お{大事|だいじ}に se dice a quien está enfermo.
🌆💼 // {仕事|しごと}が {終|お}わったので {帰|かえ}ります。{同僚|どうりょう}は まだ {働|はたら}いて います。 // Has terminado y te vas, pero tus compañeros siguen trabajando. // お{先|さき}に {失礼|しつれい}します。 // お{帰|かえ}りなさい。 // ごめんください。 // Me voy ya, con permiso. // お{先|さき}に {失礼|しつれい}します: fórmula para irse antes que los demás.
🍱🏃 // {忙|いそが}しい {同僚|どうりょう}の {代|か}わりに、{昼|ひる}ご{飯|はん}を {買|か}いに {行|い}く つもりです。 // Vas a ir a comprar la comida de un compañero que está muy ocupado. // ついでに {何|なに}か {買|か}って こようか。 // ついでに {何|なに}か {買|か}って きて くれない？ // {何|なに}か {買|か}って おけば よかったね。 // ¿Te traigo algo, ya que voy? // {買|か}って こようか ofrece; {買|か}って きて くれない pide.
🐕✈️ // {旅行|りょこう}の {間|あいだ}、{犬|いぬ}の {世話|せわ}を {隣|となり}の {人|ひと}に お{願|ねが}いしたいです。 // Quieres que tu vecina cuide del perro mientras viajas. // {留守|るす}の {間|あいだ}、{犬|いぬ}を {預|あず}かって いただけませんか。 // {留守|るす}の {間|あいだ}、{犬|いぬ}を {預|あず}けて いただけませんか。 // {留守|るす}の {間|あいだ}、{犬|いぬ}を お{預|あず}かりしましょうか。 // ¿Podría quedarse con mi perro mientras no estoy? // {預|あず}かる: quedárselo para cuidarlo. {預|あず}ける: dejarlo a otro.
🎫😔 // {友達|ともだち}が チケットを {取|と}って くれましたが、{行|い}けなく なりました。 // Una amiga te consiguió una entrada, pero ya no puedes ir. // せっかく {取|と}って くれたのに、ごめんね。 // せっかく {取|と}って あげたのに、ひどいよ。 // せっかくだから、{一緒|いっしょ}に {行|い}こうよ。 // Con lo que te costó conseguirla... Lo siento. // 〜て くれた: ella lo hizo por ti. 〜て あげた lo diría ella.
👗🔁 // {買|か}った {服|ふく}が {小|ちい}さかったので、{大|おお}きいのに {換|か}えて ほしいです。 // La ropa que compraste te queda pequeña y quieres cambiarla por una talla más. // {一|ひと}つ {上|うえ}の サイズに {換|か}えて いただけますか。 // {一|ひと}つ {上|うえ}の サイズに お{換|か}えしましょうか。 // {一|ひと}つ {上|うえ}の サイズを お{持|も}ちしました。 // ¿Me la cambia por una talla más? // お{換|か}えしましょうか y お{持|も}ちしました son frases del dependiente.
📦🚪 // {荷物|にもつ}が {多|おお}くて、ドアを {開|あ}けられません。{近|ちか}くに {人|ひと}が います。 // Vas cargado, no puedes abrir la puerta y hay alguien cerca. // すみません、{開|あ}けて いただけますか。 // すみません、{開|あ}けさせて いただけますか。 // すみません、{開|あ}けて おきましたよ。 // Perdone, ¿me abre la puerta? // {開|あ}けさせて いただく: abrirías tú.
🖼️📵 // {美術館|びじゅつかん}で {働|はたら}いて います。{写真|しゃしん}を {撮|と}って いる {客|きゃく}に {注意|ちゅうい}します。 // Trabajas en un museo y avisas a un visitante que está haciendo fotos. // {恐|おそ}れ{入|い}りますが、{撮影|さつえい}は ご{遠慮|えんりょ}ください。 // {恐|おそ}れ{入|い}りますが、{撮影|さつえい}して いただけますか。 // {恐|おそ}れ{入|い}りますが、{撮影|さつえい}しても よろしいですか。 // Disculpe, no se permite hacer fotos. // ご{遠慮|えんりょ}ください: prohibición dicha con cortesía.
@3
📱🔇 // {電車|でんしゃ}で、{隣|となり}の {人|ひと}の {電話|でんわ}の {声|こえ}が {大|おお}きくて {困|こま}って います。 // En el tren, la persona de al lado habla muy alto por teléfono. // すみません、もう {少|すこ}し {小|ちい}さい {声|こえ}で お{願|ねが}いできますか。 // すみません、もう {少|すこ}し {大|おお}きい {声|こえ}で {話|はな}しましょうか。 // すみません、{電話|でんわ}を {貸|か}して いただけますか。 // Perdone, ¿podría hablar un poco más bajo? // Se pide con お{願|ねが}いできますか. La segunda ofrece hablar más alto.
🏨🧳 // ホテルを {出|で}ましたが、{夕方|ゆうがた}まで {荷物|にもつ}を {置|お}いて おきたいです。 // Dejas el hotel, pero quieres que te guarden el equipaje hasta la tarde. // {夕方|ゆうがた}まで {荷物|にもつ}を {預|あず}かって いただけますか。 // {夕方|ゆうがた}まで {荷物|にもつ}を {預|あず}けて いただけますか。 // {夕方|ゆうがた}まで {荷物|にもつ}を お{預|あず}かりします。 // ¿Me pueden guardar el equipaje hasta la tarde? // {預|あず}かる: guardar algo de otro. {預|あず}ける lo haces tú.
🍜🥚 // {店|みせ}で {注文|ちゅうもん}した {料理|りょうり}と {違|ちが}う {料理|りょうり}が {来|き}ました。 // En un restaurante te traen un plato que no has pedido. // すみません、これは {頼|たの}んで いないんですが。 // すみません、これを {頼|たの}みたいんですが。 // すみません、まだ {決|き}まって いないんですが。 // Perdone, esto no lo he pedido. // {頼|たの}んで いない: no lo he pedido. 〜んですが deja que la otra persona reaccione.
🎓🌸 // {先輩|せんぱい}が {大学|だいがく}を {卒業|そつぎょう}しました。 // Un compañero mayor se ha graduado. // ご{卒業|そつぎょう}、おめでとう ございます。 // ご{卒業|そつぎょう}、お{疲|つか}れ{様|さま}でした。 // ご{卒業|そつぎょう}、よろしく お{願|ねが}いします。 // Enhorabuena por la graduación. // お{疲|つか}れ{様|さま}でした es para el final de un trabajo.
🚉❓ // {電車|でんしゃ}が {急|きゅう}に {止|と}まりました。{駅員|えきいん}に {理由|りゆう}を {聞|き}きます。 // El tren se ha parado de repente y le preguntas el motivo al empleado. // {何|なに}か あったんですか。 // {何|なに}か ありますか。 // {何|なに}が いいですか。 // ¿Ha pasado algo? // 〜んですか pide una explicación de lo que estás viendo.
🧑‍💻📞 // {会社|かいしゃ}に {電話|でんわ}が ありました。{相手|あいて}が {話|はな}したい {課長|かちょう}は {今|いま} いません。 // Llaman a la empresa y preguntan por el jefe de sección, que ha salido. // {申|もう}し{訳|わけ} ございません。{課長|かちょう}は ただ{今|いま} {席|せき}を {外|はず}して おります。 // {申|もう}し{訳|わけ} ございません。{課長|かちょう}は ただ{今|いま} {席|せき}に いらっしゃいます。 // {申|もう}し{訳|わけ} ございません。{課長|かちょう}は もう お{帰|かえ}りに なって ください。 // Lo siento mucho. El jefe no está en su sitio en este momento. // De alguien de tu empresa hablas con modestia ante los de fuera: おります.
📚🗓️ // {図書館|としょかん}で {借|か}りた {本|ほん}を まだ {読|よ}み{終|お}わって いません。もう {一週間|いっしゅうかん} {借|か}りたいです。 // No has terminado el libro de la biblioteca y quieres quedártelo una semana más. // もう {一週間|いっしゅうかん} {延|の}ばす ことは できますか。 // もう {一週間|いっしゅうかん} {遅|おく}れても いいですか。 // もう {一週間|いっしゅうかん} {貸|か}しても いいですか。 // ¿Puedo ampliarlo una semana más? // {延|の}ばす: alargar un plazo. Quien presta ({貸|か}す) es la biblioteca.
👵🚌 // バスで {座|すわ}って います。{前|まえ}に お{年寄|としよ}りが {立|た}って います。 // Vas sentado en el autobús y hay una persona mayor de pie. // よろしければ、どうぞ。 // すみません、{座|すわ}っても いいですか。 // {気|き}を つけて {立|た}って ください。 // Siéntese, si quiere. // よろしければ、どうぞ basta para ceder el sitio.
🤧🏢 // {朝|あさ}、{起|お}きたら {熱|ねつ}が ありました。{会社|かいしゃ}に {電話|でんわ}を かけます。 // Te levantas con fiebre y llamas a la empresa. // {熱|ねつ}が あるので、{今日|きょう}は {休|やす}ませて いただけませんか。 // {熱|ねつ}が あるので、{今日|きょう}は {休|やす}んで いただけませんか。 // {熱|ねつ}が あるので、{今日|きょう}は {休|やす}みましょうか。 // Tengo fiebre. ¿Podría tomarme el día libre? // {休|やす}ませて いただく: que me dejen descansar a mí. {休|やす}んで いただく: que descanse la otra persona.
🎁🍪 // {旅行|りょこう}の お{土産|みやげ}を {近所|きんじょ}の {人|ひと}に {渡|わた}します。 // Le das a un vecino un recuerdo de tu viaje. // {大|たい}した {物|もの}では ありませんが、どうぞ。 // {大切|たいせつ}な {物|もの}ですから、{返|かえ}して ください。 // すばらしい {物|もの}ですから、{使|つか}って ください。 // No es gran cosa, pero acéptelo, por favor. // Al regalar algo se le quita importancia.
🗣️💨 // {先生|せんせい}の {話|はなし}が {速|はや}くて、{最後|さいご}の {部分|ぶぶん}が {聞|き}き{取|と}れませんでした。 // El profesor habla muy deprisa y no has entendido la última parte. // すみません、{最後|さいご}の ところを もう {一度|いちど} お{願|ねが}いします。 // すみません、{最後|さいご}まで もう {一度|いちど} {話|はな}しましょう。 // すみません、{最後|さいご}に もう {一度|いちど} {聞|き}いて ください。 // Perdone, ¿puede repetir la última parte? // もう {一度|いちど} お{願|ねが}いします sirve para pedir que repitan.
🚶‍♂️🧤 // {前|まえ}を {歩|ある}いて いる {人|ひと}が {手袋|てぶくろ}を {落|お}としました。 // A la persona que camina delante se le cae un guante. // あの、{手袋|てぶくろ}、{落|お}としましたよ。 // あの、{手袋|てぶくろ}、{落|お}ちて ください。 // あの、{手袋|てぶくろ}、{拾|ひろ}いましたか。 // Oiga, se le ha caído un guante. // よ da una información que la otra persona no sabe.
@1
🤕💊 // {薬|くすり}の {店|みせ}に います。{頭|あたま}が {痛|いた}いですから、{薬|くすり}が ほしいです。 // Estás en una farmacia: te duele la cabeza y quieres una medicina. // {頭|あたま}が {痛|いた}いです。{薬|くすり}は ありますか。 // {頭|あたま}が {痛|いた}いですか。{大変|たいへん}ですね。 // もう {薬|くすり}を {飲|の}みましたか。 // Me duele la cabeza. ¿Tiene alguna medicina? // {薬|くすり}は ありますか pregunta si tienen. Las otras se las dices a un enfermo.
🌙🛏️ // {夜|よる}です。{今|いま}から {寝|ね}ます。{家族|かぞく}に {言|い}います。 // Es de noche y te vas a dormir. // おやすみなさい。 // お{帰|かえ}りなさい。 // ごめんなさい。 // Buenas noches. // お{帰|かえ}りなさい se dice a quien vuelve a casa; ごめんなさい pide perdón.
🍚🥢 // {今|いま}から ご{飯|はん}を {食|た}べます。 // Vas a empezar a comer. // いただきます。 // ごちそうさまでした。 // いらっしゃいませ。 // Que aproveche. // いただきます va antes de comer; ごちそうさまでした, después.
🤝🙂 // {初|はじ}めて {会|あ}った {人|ひと}に {名前|なまえ}を {言|い}いました。それから、あいさつを します。 // Acabas de decirle tu nombre a alguien que no conocías. // どうぞ よろしく お{願|ねが}いします。 // お{久|ひさ}しぶりです。 // お{大事|だいじ}に。 // Encantado de conocerle. // お{久|ひさ}しぶりです es para quien no ves desde hace tiempo; お{大事|だいじ}に, para un enfermo.
🚕🚉 // タクシーに {乗|の}りました。{駅|えき}へ {行|い}きたいです。 // Has subido a un taxi y quieres ir a la estación. // {駅|えき}まで お{願|ねが}いします。 // {駅|えき}まで {歩|ある}きます。 // {駅|えき}まで いくつですか。 // A la estación, por favor. // (lugar) まで お{願|ねが}いします: la frase del taxi.
👕📏 // {店|みせ}で シャツを {着|き}ました。{小|ちい}さかったです。 // Te has probado una camisa en la tienda y te queda pequeña. // もう {少|すこ}し {大|おお}きいのは ありますか。 // もう {少|すこ}し {小|ちい}さいのは ありますか。 // もう {少|すこ}し {安|やす}いのは ありますか。 // ¿Tiene una un poco más grande? // {大|おお}きいの: una que sea grande. の sustituye a シャツ.
🥤🏠 // {友|とも}だちが {家|いえ}に {来|き}ました。{飲|の}み{物|もの}を {出|だ}したいです。 // Ha venido un amigo a casa y quieres ofrecerle algo de beber. // {何|なに}か {飲|の}みますか。 // {何|なに}を {飲|の}みましたか。 // だれが {飲|の}みますか。 // ¿Quieres beber algo? // {何|なに}か: algo. {飲|の}みましたか pregunta por lo que ya ha bebido.
🦶💥 // {電車|でんしゃ}で {隣|となり}の {人|ひと}の {足|あし}を {踏|ふ}みました。 // En el tren has pisado a la persona de al lado. // すみません。{大丈夫|だいじょうぶ}ですか。 // どういたしまして。 // おめでとう ございます。 // Perdón. ¿Está bien? // どういたしまして responde a «gracias»; おめでとう felicita.
🖊️❓ // ペンが ありません。{友|とも}だちの ペンを {使|つか}いたいです。 // No tienes bolígrafo y quieres usar el de un amigo. // ペンを {貸|か}して ください。 // ペンを {借|か}りて ください。 // ペンを {貸|か}しましょうか。 // Déjame un boli, por favor. // {貸|か}す: prestar. {借|か}りる: tomar prestado.
🚪👩‍🏫 // {先生|せんせい}の {部屋|へや}に {入|い}ります。 // Vas a entrar en el despacho de tu profesora. // {失礼|しつれい}します。 // {失礼|しつれい}しました。 // いってらっしゃい。 // Con permiso. // {失礼|しつれい}します al entrar; {失礼|しつれい}しました al salir o para disculparse.
@2
📦🙋 // {上|うえ}の {棚|たな}の {箱|はこ}に {手|て}が {届|とど}きません。{背|せ}の {高|たか}い {人|ひと}に {頼|たの}みます。 // No llegas a una caja del estante de arriba y se lo pides a alguien alto. // すみません、あの {箱|はこ}を {取|と}って もらえませんか。 // すみません、あの {箱|はこ}を {取|と}って あげましょうか。 // すみません、あの {箱|はこ}を {取|と}っても いいですか。 // Perdone, ¿me podría alcanzar aquella caja? // 〜て もらえませんか pide un favor; 〜て あげましょうか lo ofrece; 〜ても いいですか pide permiso.
🍽️👥 // レストランを {四人|よにん}で {予約|よやく}しましたが、{六人|ろくにん}に なりました。{店|みせ}に {電話|でんわ}します。 // Reservaste para cuatro y ahora sois seis. Llamas al restaurante. // {予約|よやく}の {人数|にんずう}を {変|か}えたいんですが。 // {予約|よやく}の {時間|じかん}を {変|か}えたいんですが。 // {予約|よやく}を やめたいんですが。 // Quería cambiar el número de personas de la reserva. // {人数|にんずう}: número de personas. 〜たいんですが pide las cosas con suavidad.
🤧🏠 // {会社|かいしゃ}の {人|ひと}が、{風邪|かぜ}で {早|はや}く {帰|かえ}ります。 // Alguien de la empresa se va antes porque está resfriado. // お{大事|だいじ}に。 // おかげさまで。 // お{邪魔|じゃま}しました。 // Que te mejores. // おかげさまで responde a «¿qué tal?»; お{邪魔|じゃま}しました se dice al irse de casa ajena.
🎁👀 // {友|とも}だちに お{土産|みやげ}を もらいました。すぐに {中|なか}を {見|み}たいです。 // Un amigo te ha dado un recuerdo de viaje y quieres verlo enseguida. // {開|あ}けて みても いい？ // {開|あ}けて くれても いい？ // {開|あ}けて おいて くれる？ // ¿Puedo abrirlo? // 〜て みる: hacer algo para ver qué tal. Con くれる lo abriría la otra persona.
☔👨‍🏫 // {雨|あめ}が {降|ふ}って います。{先生|せんせい}は {傘|かさ}を {持|も}って いません。{自分|じぶん}は {二本|にほん} あります。 // Llueve y tu profesor no tiene paraguas; tú tienes dos. // {先生|せんせい}、よかったら この {傘|かさ}を お{使|つか}い ください。 // {先生|せんせい}、よかったら この {傘|かさ}を お{借|か}りします。 // {先生|せんせい}、よかったら この {傘|かさ}を {使|つか}わせて ください。 // Profesor, si quiere, use este paraguas. // お{使|つか}い ください: forma respetuosa de {使|つか}って ください. Las otras dos piden el paraguas.
🍲📖 // {友|とも}だちが {作|つく}った スープが おいしかったので、{作|つく}り{方|かた}を {知|し}りたいです。 // La sopa que ha hecho una amiga está muy buena y quieres saber la receta. // これ、どう やって {作|つく}るの？ // これ、いつ {作|つく}ったの？ // これ、{作|つく}って あげようか。 // ¿Esto cómo se hace? // どう やって: de qué manera.
🚃💺 // {電車|でんしゃ}の {席|せき}に かばんが {置|お}いて あります。{座|すわ}れるかどうか {知|し}りたいです。 // Hay un bolso en un asiento del tren y quieres saber si está libre. // すみません、ここ、{空|あ}いて いますか。 // すみません、ここ、{座|すわ}って いますか。 // すみません、ここ、{閉|し}まって いますか。 // Perdone, ¿está libre? // {席|せき}が {空|あ}いて いる: el asiento está libre.
📞👂 // {会社|かいしゃ}の {電話|でんわ}です。{相手|あいて}の {声|こえ}が {小|ちい}さくて、よく {聞|き}こえません。 // En una llamada de trabajo, apenas oyes a la otra persona. // すみません、お{電話|でんわ}が {少|すこ}し {遠|とお}いようですが。 // すみません、{会社|かいしゃ}が {少|すこ}し {遠|とお}いようですが。 // すみません、お{電話|でんわ}は {少|すこ}し {後|あと}に します。 // Perdone, no le oigo muy bien. // お{電話|でんわ}が {遠|とお}い: la manera educada de decir que no se oye.
🧹💪 // {友|とも}だちが {一人|ひとり}で {部屋|へや}を {片付|かたづ}けて います。{大変|たいへん}そうです。 // Una amiga está ordenando sola la habitación y parece agobiada. // {手伝|てつだ}おうか。 // {手伝|てつだ}って くれる？ // {手伝|てつだ}って もらおうか。 // ¿Te ayudo? // La forma volitiva + か ofrece ayuda entre amigos. Las otras dos la piden.
⏰🚃 // {電車|でんしゃ}が {止|と}まって、{会議|かいぎ}に {遅|おく}れそうです。{会社|かいしゃ}に {電話|でんわ}します。 // El tren se ha parado y vas a llegar tarde a la reunión. Llamas a la empresa. // すみません、{電車|でんしゃ}が {止|と}まって いて、{少|すこ}し {遅|おく}れます。 // すみません、{電車|でんしゃ}が {止|と}まって いて、もう {着|つ}きました。 // すみません、{会議|かいぎ}が {早|はや}く {終|お}わりそうです。 // Lo siento, el tren está parado y llegaré un poco tarde. // Primero la causa en forma て y después lo que va a pasar.
@1
☕🥛 // {喫茶店|きっさてん}に います。{水|みず}が {飲|の}みたいです。 // Estás en una cafetería y quieres agua. // すみません、お{水|みず}を ください。 // すみません、お{水|みず}を どうぞ。 // すみません、お{水|みず}を {飲|の}みますか。 // Perdone, ¿me da agua? // 〜を ください pide; どうぞ ofrece.
🏫👂 // {先生|せんせい}の {声|こえ}が {小|ちい}さくて、よく {聞|き}こえません。 // La profesora habla bajo y no la oyes bien. // すみません、もう {少|すこ}し {大|おお}きい {声|こえ}で お{願|ねが}いします。 // すみません、もう {少|すこ}し {静|しず}かに して ください。 // すみません、よく {聞|き}いて ください。 // Perdone, ¿puede hablar un poco más alto? // 大きい 声で: en voz alta. 静かに pide lo contrario.
💐🏥 // {病院|びょういん}に {来|き}ました。{友|とも}だちは {病気|びょうき}です。 // Vas al hospital a ver a un amigo enfermo. // {早|はや}く {元気|げんき}に なって ください。 // {早|はや}く {病気|びょうき}に なって ください。 // おめでとう ございます。 // Que te mejores pronto. // 元気に なる: ponerse bien.
🚌❓ // バスに {乗|の}りたいです。{駅|えき}へ {行|い}く バスが わかりません。 // Quieres coger el autobús, pero no sabes cuál va a la estación. // この バスは {駅|えき}へ {行|い}きますか。 // この バスは {駅|えき}から {来|き}ましたか。 // この バスで {駅|えき}へ {行|い}きましょう。 // ¿Este autobús va a la estación? // へ: hacia; から: desde. 〜ましょう propone.
📦💪 // {友|とも}だちが、{重|おも}い {荷物|にもつ}を {持|も}って くれました。 // Un amigo te ha llevado un bulto pesado. // どうも ありがとう。 // どう いたしまして。 // どうぞ よろしく。 // Muchas gracias. // どう いたしまして lo dice el otro: «de nada».
🍎💴 // {店|みせ}に います。りんごの {値段|ねだん}が わかりません。 // Estás en una tienda y no sabes cuánto cuestan las manzanas. // この りんごは いくらですか。 // この りんごは いくつですか。 // この りんごは どうですか。 // ¿Cuánto cuestan estas manzanas? // いくら: cuánto dinero; いくつ: cuántas.
👋🌇 // {友|とも}だちと {帰|かえ}ります。{明日|あした}も {学校|がっこう}で {会|あ}います。 // Te despides de un amigo. Mañana os veis otra vez en clase. // じゃあ、また {明日|あした}。 // はじめまして。 // いらっしゃいませ。 // Bueno, hasta mañana. // はじめまして es para presentarse; いらっしゃいませ, para recibir clientes.
📱🚃 // {電話|でんわ}が {来|き}ました。でも、{今|いま} {電車|でんしゃ}の {中|なか}です。 // Te llaman por teléfono, pero estás en el tren. // すみません、{後|あと}で {電話|でんわ}します。 // すみません、{電話|でんわ}は {何番|なんばん}ですか。 // すみません、{電話|でんわ}を かけて ください。 // Perdona, te llamo luego. // En el tren no se habla por teléfono: 後で, «luego».
@2
📚🤫 // {図書館|としょかん}で、{隣|となり}の {人|ひと}が {大|おお}きい {声|こえ}で {話|はな}して います。 // En la biblioteca, la persona de al lado habla muy alto. // すみません、{少|すこ}し {静|しず}かに して いただけませんか。 // すみません、{少|すこ}し {静|しず}かに しましょうか。 // すみません、もっと {話|はな}して いただけませんか。 // Perdone, ¿podría hablar más bajo? // 〜て いただけませんか pide al otro; 〜ましょうか ofrece hacerlo tú.
📖🙇 // {先生|せんせい}に {借|か}りた {本|ほん}を {返|かえ}します。 // Le devuelves a tu profesora un libro que te prestó. // ありがとう ございました。とても {役|やく}に {立|た}ちました。 // この {本|ほん}、{貸|か}して いただけますか。 // どうぞ、ゆっくり {読|よ}んで ください。 // Muchas gracias. Me ha servido mucho. // 役に 立つ: ser útil.
🏨❄️ // ホテルの {部屋|へや}の エアコンが つきません。{受付|うけつけ}に {電話|でんわ}します。 // El aire acondicionado del hotel no se enciende. Llamas a recepción. // エアコンが つかないんですが、{見|み}て いただけますか。 // エアコンを つけないで いただけますか。 // エアコンが ついて いるんですが、いいですか。 // El aire no se enciende. ¿Podrían mirarlo? // つく: encenderse solo; つける: encenderlo.
⚽😞 // {友|とも}だちが {大切|たいせつ}な {試合|しあい}に {負|ま}けて、{元気|げんき}が ありません。 // Tu amigo ha perdido un partido importante y está desanimado. // {残念|ざんねん}だったね。{次|つぎ}は きっと {勝|か}てるよ。 // よかったね。おめでとう。 // {負|ま}けて くれて、ありがとう。 // Qué pena. La próxima vez seguro que ganáis. // きっと 勝てる: seguro que puedes ganar.
🙋🗓️ // {明日|あした} {用事|ようじ}が あるので、アルバイトを {休|やす}みたいです。{店長|てんちょう}に {言|い}います。 // Mañana tienes un asunto y quieres faltar al trabajo. Hablas con el encargado. // {明日|あした}、{休|やす}ませて いただけませんか。 // {明日|あした}、{休|やす}んで いただけませんか。 // {明日|あした}、{休|やす}んだ ほうが いいですよ。 // ¿Me permitiría faltar mañana? // 休ませて いただく: que te dejen descansar a ti. 休んで いただく: que descanse el otro.
🎫👇 // {前|まえ}を {歩|ある}いて いる {人|ひと}が、{切符|きっぷ}を {落|お}としました。 // A quien va delante de ti se le ha caído el billete. // すみません、{切符|きっぷ}が {落|お}ちましたよ。 // すみません、{切符|きっぷ}を {落|お}として ください。 // すみません、{切符|きっぷ}を {拾|ひろ}って くれませんか。 // Perdone, se le ha caído el billete. // 〜よ avisa de algo que el otro no sabe.
🏢🌙 // {会社|かいしゃ}です。{先|さき}に {帰|かえ}ります。ほかの {人|ひと}は まだ {仕事|しごと}を して います。 // Te vas de la oficina antes que los demás. // お{先|さき}に {失礼|しつれい}します。 // お{帰|かえ}りなさい。 // {行|い}ってまいります。 // Me voy ya, con permiso. // Es la frase hecha para irse antes que los compañeros.
💸😅 // {友|とも}だちに {貸|か}した お{金|かね}を、まだ {返|かえ}して もらって いません。 // Le prestaste dinero a un amigo y aún no te lo ha devuelto. // この {前|まえ}の お{金|かね}、そろそろ {返|かえ}して くれない？ // この {前|まえ}の お{金|かね}、そろそろ {返|かえ}そうか。 // この {前|まえ}の お{金|かね}、もう {少|すこ}し {貸|か}して くれない？ // Oye, ¿me devuelves ya el dinero del otro día? // 返して くれない？ pide que lo haga el otro; 返そうか ofrece hacerlo tú.
`;
// Mismo formato que js/lecturas.js. G = idea general (N3 a N1); C = comparar (N2 y N1: con una pregunta, todo se oye; con dos, las opciones están escritas)
const ESCUCHAS_TEXT = `
@3
#G // {留守番|るすばん}{電話|でんわ} // Un mensaje en el contestador
Locutora: {留守番|るすばん}{電話|でんわ}のメッセージを{聞|き}いています。 // Se oye un mensaje en el contestador.
Ken: もしもし、{健|けん}です。{土曜日|どようび}のバーベキューのことなんだけど、{天気予報|てんきよほう}を{見|み}たら、{一日中|いちにちじゅう}{雨|あめ}らしいんだ。 // Hola, soy Ken. Es por la barbacoa del sábado: he visto la previsión y parece que lloverá todo el día.
Ken: {屋根|やね}のある{場所|ばしょ}も{探|さが}してみたんだけど、もうどこも{予約|よやく}でいっぱいで。それで、みんなの{都合|つごう}がよければ、{次|つぎ}の{週|しゅう}の{土曜日|どようび}にしたいと{思|おも}っています。 // He buscado también sitios cubiertos, pero está todo reservado. Así que, si a todos os va bien, me gustaría hacerla el sábado siguiente.
Ken: {道具|どうぐ}はそのまま{僕|ぼく}が{預|あず}かっておくから、{心配|しんぱい}しないで。{来|こ}られるかどうか、{明日|あした}までに{返事|へんじ}をもらえると{助|たす}かります。 // El material me lo quedo yo, no os preocupéis. Si me decís antes de mañana si podéis venir, me haréis un favor.
?{一番|いちばん}{言|い}いたいことは{何|なん}ですか。 // {日|ひ}にちを{変|か}えたい // {場所|ばしょ}を{変|か}えたい // {道具|どうぐ}を{借|か}りたい // {参加|さんか}をやめたい // Propone pasarla al sábado siguiente. Buscó otro sitio, pero no había.
#G // ラジオの{話|はなし} // Una charla en la radio
Locutora: ラジオで{女|おんな}の{人|ひと}が{話|はな}しています。 // Una mujer habla en la radio.
Nana: {私|わたし}は{毎朝|まいあさ}、{会社|かいしゃ}の{一|ひと}つ{前|まえ}の{駅|えき}で{電車|でんしゃ}を{降|お}りて、{十五分|じゅうごふん}{歩|ある}いています。{最初|さいしょ}は{運動|うんどう}のために{始|はじ}めたんですが、{体重|たいじゅう}は、{実|じつ}はあまり{変|か}わっていません。 // Cada mañana me bajo una estación antes de la del trabajo y camino quince minutos. Empecé por hacer ejercicio, pero la verdad es que mi peso apenas ha cambiado.
Nana: でも、{歩|ある}いているうちに、{小|ちい}さなパン{屋|や}を{見|み}つけたり、{季節|きせつ}の{花|はな}に{気|き}がついたりするようになりました。{仕事|しごと}のことを{考|かんが}えていても、{不思議|ふしぎ}といいアイデアが{出|で}てくるんです。 // Pero caminando he descubierto una pequeña panadería y he empezado a fijarme en las flores de cada estación. Y si pienso en el trabajo, curiosamente se me ocurren buenas ideas.
Nana: {今|いま}では、この{十五分|じゅうごふん}がないと、{一日|いちにち}が{始|はじ}まった{気|き}がしません。 // Ahora, sin esos quince minutos, no siento que haya empezado el día.
?{女|おんな}の{人|ひと}は{主|おも}に{何|なに}について{話|はな}していますか。 // {朝|あさ}{歩|ある}くことのよさ // {体重|たいじゅう}を{減|へ}らす{方法|ほうほう} // おいしいパン{屋|や} // {駅|えき}の{便利|べんり}さ // El peso y la panadería son detalles; el tema es lo que le aporta caminar.
#G // {電器店|でんきてん}の{人|ひと}の{話|はなし} // Lo que dice el de la tienda
Locutora: {電器店|でんきてん}で{店|みせ}の{人|ひと}が{話|はな}しています。 // Habla el empleado de una tienda de electrodomésticos.
Dependiente: {最近|さいきん}の{炊飯器|すいはんき}は、いろいろなことができます。パンが{焼|や}けたり、ケーキが{作|つく}れたり。でも、{買|か}ったお{客|きゃく}{様|さま}に{聞|き}いてみると、{半分|はんぶん}{以上|いじょう}の{方|かた}が、ご{飯|はん}を{炊|た}くだけだとおっしゃるんです。 // Las arroceras de ahora hacen de todo: pan, pasteles... Pero cuando pregunto a los clientes, más de la mitad me dice que solo cuece arroz.
Dependiente: {機能|きのう}が{多|おお}いと、{値段|ねだん}も{高|たか}くなりますし、{洗|あら}う{部品|ぶひん}も{増|ふ}えます。ですから{私|わたし}は、まず{普段|ふだん}{何|なに}を{作|つく}るかを{考|かんが}えてみてくださいとお{話|はな}ししています。 // Con más funciones sube el precio, y hay más piezas que lavar. Por eso les digo que piensen primero en lo que cocinan normalmente.
Dependiente: {毎日|まいにち}{使|つか}うものですから、{必要|ひつよう}なことが{簡単|かんたん}にできるのが{一番|いちばん}です。 // Es algo de uso diario: lo mejor es que haga con facilidad lo que uno necesita.
?{店|みせ}の{人|ひと}が{一番|いちばん}{言|い}いたいことは{何|なん}ですか。 // {使|つか}い{方|かた}に{合|あ}ったものを{選|えら}ぶとよい // {機能|きのう}が{多|おお}いほうが{得|とく}だ // {高|たか}いものは{壊|こわ}れにくい // {炊飯器|すいはんき}は{買|か}わなくてもよい // «Piense primero en lo que cocina»: elegir según el uso.
#G // {学校|がっこう}の{先生|せんせい}の{話|はなし} // El profesor, antes de las vacaciones
Locutora: {学校|がっこう}で{先生|せんせい}が{話|はな}しています。 // Un profesor habla en el colegio.
Profesor: {来週|らいしゅう}からいよいよ{夏休|なつやす}みですね。{宿題|しゅくだい}もありますが、その{前|まえ}に{一|ひと}つ。{毎年|まいとし}、{休|やす}みが{終|お}わると、{朝|あさ}{起|お}きられなくて{困|こま}る{人|ひと}がいます。 // La semana que viene empiezan por fin las vacaciones. Hay deberes, pero antes, una cosa: todos los años, al acabar, hay quien no consigue levantarse por la mañana.
Profesor: {夜遅|よるおそ}くまで{動画|どうが}を{見|み}たり、ゲームをしたりして、{生活|せいかつ}の{時間|じかん}がずれてしまうからです。{一度|いちど}ずれると、{元|もと}に{戻|もど}すのに{一週間|いっしゅうかん}{以上|いじょう}かかります。 // Es porque ven vídeos o juegan hasta tarde y se les descoloca el horario. Una vez descolocado, cuesta más de una semana recuperarlo.
Profesor: {遊|あそ}びに{行|い}くのも、ゲームをするのもかまいません。ただ、{起|お}きる{時間|じかん}だけは、{学校|がっこう}がある{日|ひ}と{同|おな}じにしてください。 // Podéis salir y podéis jugar. Pero la hora de levantarse, que sea la misma que un día de clase.
?{先生|せんせい}は{生徒|せいと}に{何|なに}をするように{言|い}っていますか。 // {決|き}まった{時間|じかん}に{起|お}きる // {宿題|しゅくだい}を{早|はや}く{終|お}わらせる // ゲームをやめる // {毎日|まいにち}{外|そと}で{遊|あそ}ぶ // Jugar está permitido; lo único que pide es levantarse a la hora de siempre.
#G // {引|ひ}っ{越|こ}しの{話|はなし} // Después de la mudanza
Locutora: {男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。 // Hablan un hombre y una mujer.
Haru: {引|ひ}っ{越|こ}し、どうだった？ // ¿Qué tal la mudanza?
Nana: うん、{無事|ぶじ}に{終|お}わったよ。{駅|えき}からは{遠|とお}くなったけど、その{分|ぶん}、{広|ひろ}いし{静|しず}かだし。 // Bien, todo terminado. Está más lejos de la estación, pero a cambio es amplio y tranquilo.
Haru: でも、{通勤|つうきん}は{大変|たいへん}じゃない？ // Pero ir al trabajo será pesado, ¿no?
Nana: それがね、{電車|でんしゃ}が{出発|しゅっぱつ}する{駅|えき}だから、{必|かなら}ず{座|すわ}れるの。{前|まえ}は{近|ちか}かったけど、{毎日|まいにち}{満員|まんいん}{電車|でんしゃ}で{立|た}っていたでしょう。 // Pues mira, el tren sale de esa estación y siempre voy sentada. Antes vivía cerca, pero iba de pie en un tren lleno.
Nana: {今|いま}は{本|ほん}を{読|よ}んだり{眠|ねむ}ったりできるから、かえって{楽|らく}なんだ。 // Ahora puedo leer o dormir, así que hasta es más cómodo.
Haru: へえ、{時間|じかん}が{長|なが}くなればつらいと{思|おも}っていたよ。 // Vaya, yo pensaba que con más tiempo sería peor.
?{女|おんな}の{人|ひと}は{新|あたら}しい{生活|せいかつ}をどう{思|おも}っていますか。 // {通勤|つうきん}が{前|まえ}より{楽|らく}になった // {家|いえ}が{狭|せま}くて{不便|ふべん}だ // {駅|えき}に{近|ちか}くて{便利|べんり}だ // {前|まえ}の{家|いえ}に{戻|もど}りたい // かえって楽: contra lo esperado, es más cómodo.
#G // {会社|かいしゃ}での{話|はなし} // Un aviso en la oficina
Locutora: {会社|かいしゃ}で{男|おとこ}の{人|ひと}が{話|はな}しています。 // Un hombre habla en una empresa.
Jefe: {皆|みな}さん、ちょっと{聞|き}いてください。{先月|せんげつ}から、{紙|かみ}の{使用|しよう}を{減|へ}らすために、{会議|かいぎ}の{資料|しりょう}をパソコンで{見|み}るようにしましたね。おかげで、コピーの{費用|ひよう}は{半分|はんぶん}になりました。 // Escuchad un momento. Desde el mes pasado, para gastar menos papel, vemos los documentos de las reuniones en el ordenador. Gracias a eso, el gasto en copias ha bajado a la mitad.
Jefe: ただ、{画面|がめん}だと{書|か}き{込|こ}みができなくて{困|こま}る、という{声|こえ}も{多|おお}く{聞|き}きました。そこで、{来週|らいしゅう}から、{必要|ひつよう}な{人|ひと}は{自分|じぶん}の{分|ぶん}だけ{印刷|いんさつ}してもよいことにします。 // Eso sí, muchos me habéis dicho que en la pantalla no podéis tomar notas. Así que, desde la semana que viene, quien lo necesite podrá imprimir su propia copia.
Jefe: {全員|ぜんいん}{分|ぶん}を{配|くば}るやり{方|かた}には{戻|もど}しませんので、よろしくお{願|ねが}いします。 // No volveremos a repartir copias para todos. Gracias.
?{男|おとこ}の{人|ひと}は{主|おも}に{何|なに}について{話|はな}していますか。 // {資料|しりょう}の{印刷|いんさつ}の{新|あたら}しい{決|き}まり // パソコンの{使|つか}い{方|かた} // {会議|かいぎ}の{時間|じかん}の{変更|へんこう} // コピー{機|き}の{故障|こしょう} // Lo nuevo es que cada uno podrá imprimir solo su copia.
@4
#G // {片|かた}づけの{講演|こうえん} // Una conferencia sobre el orden
Locutora: {講演会|こうえんかい}で{女|おんな}の{人|ひと}が{話|はな}しています。 // Una mujer habla en una conferencia.
Conferenciante: {片|かた}づけが{苦手|にがて}だという{方|かた}に、まず{収納|しゅうのう}{用品|ようひん}を{買|か}うのはやめましょう、とお{伝|つた}えしています。きれいな{箱|はこ}を{買|か}うと、{片|かた}づいた{気分|きぶん}になりますが、{実際|じっさい}には、{要|い}らない{物|もの}を{箱|はこ}に{移|うつ}しているだけということが{多|おお}いのです。 // A quien dice que se le da mal ordenar le digo, lo primero, que no compre cajas. Con una caja bonita parece que está todo ordenado, pero muchas veces solo se han metido en ella cosas que no hacen falta.
Conferenciante: {物|もの}の{量|りょう}が{変|か}わらなければ、いずれまたあふれてしまいます。{大切|たいせつ}なのは、しまい{方|かた}を{工夫|くふう}することではなく、{自分|じぶん}が{何|なに}を{使|つか}って{暮|く}らしているかを{知|し}ることです。 // Si la cantidad de cosas no cambia, tarde o temprano volverán a desbordarse. Lo importante no es cómo guardarlas, sino saber qué usamos para vivir.
Conferenciante: {一週間|いっしゅうかん}で{使|つか}った{物|もの}だけを、{机|つくえ}に{並|なら}べてみてください。その{少|すく}なさに、きっと{驚|おどろ}かれると{思|おも}います。 // Pongan sobre la mesa solo lo que han usado en una semana. Se sorprenderán de lo poco que es.
?この{人|ひと}が{最|もっと}も{伝|つた}えたいことは{何|なん}ですか。 // {必要|ひつよう}な{物|もの}を{知|し}ることが{先|さき}だ // {使|つか}いやすい{箱|はこ}を{選|えら}ぶべきだ // {毎週|まいしゅう}{掃除|そうじ}をするべきだ // {机|つくえ}に{物|もの}を{置|お}くべきではない // 〜ではなく〜こと: lo importante es saber qué se usa de verdad.
#G // {商店街|しょうてんがい}のニュース // Noticia de una galería comercial
Locutora: ニュースで{記者|きしゃ}が{話|はな}しています。 // Un periodista habla en las noticias.
Vendedor: {市内|しない}の{商店街|しょうてんがい}で、{閉店|へいてん}した{店|みせ}を{利用|りよう}した「{一日|いちにち}{店長|てんちょう}」の{取|と}り{組|く}みが{注目|ちゅうもく}を{集|あつ}めています。{一日|いちにち}{三千円|さんぜんえん}で{店|みせ}を{借|か}り、{手作|てづく}りの{菓子|かし}や{雑貨|ざっか}を{売|う}ることができるもので、{申|もう}し{込|こ}みは{半年|はんとし}{先|さき}まで{埋|う}まっているということです。 // En una calle comercial de la ciudad llama la atención la iniciativa «encargado por un día», que aprovecha tiendas cerradas. Por tres mil yenes al día se alquila un local para vender dulces u objetos hechos a mano, y está lleno hasta dentro de medio año.
Vendedor: {参加者|さんかしゃ}の{中|なか}には、ここで{客|きゃく}の{反応|はんのう}を{確|たし}かめてから、{自分|じぶん}の{店|みせ}を{開|ひら}いた{人|ひと}も{三人|さんにん}いるそうです。 // Dicen que ya hay tres participantes que, tras ver aquí la reacción de los clientes, abrieron su propia tienda.
Vendedor: {商店街|しょうてんがい}では、{空|あ}いた{店|みせ}が{減|へ}るだけでなく、{新|あたら}しい{商売|しょうばい}が{育|そだ}つ{場所|ばしょ}になればと{期待|きたい}しています。 // Los comerciantes esperan que, además de haber menos locales vacíos, sea un lugar donde nazcan nuevos negocios.
?ニュースは{主|おも}に{何|なに}について{伝|つた}えていますか。 // {空|あ}いた{店|みせ}の{新|あたら}しい{使|つか}い{方|かた} // {店|みせ}が{閉店|へいてん}した{原因|げんいん} // {手作|てづく}りの{菓子|かし}の{人気|にんき} // {自分|じぶん}の{店|みせ}を{開|ひら}く{費用|ひよう} // Todo gira en torno a aprovechar locales cerrados.
#G // {仕事|しごと}の{電話|でんわ} // Una llamada de trabajo
Locutora: {会社|かいしゃ}の{留守番|るすばん}{電話|でんわ}を{聞|き}いています。 // Se oye el contestador de una empresa.
Yumi: いつもお{世話|せわ}になっております。{桜|さくら}{印刷|いんさつ}の{森|もり}でございます。ご{注文|ちゅうもん}のパンフレットですが、{本日|ほんじつ}お{送|おく}りする{予定|よてい}でした。 // Buenos días, soy Mori, de Imprenta Sakura. Le llamo por los folletos que encargó; pensábamos enviárselos hoy.
Yumi: ところが、{印刷|いんさつ}の{前|まえ}に{確認|かくにん}しておりましたところ、{三|さん}ページの{電話番号|でんわばんごう}が、{前回|ぜんかい}いただいた{資料|しりょう}と{違|ちが}っていることに{気|き}づきました。このまま{印刷|いんさつ}してよろしいかどうか、{念|ねん}のためお{伺|うかが}いしたく、お{電話|でんわ}いたしました。 // Pero al revisarlos antes de imprimir hemos visto que el teléfono de la página tres no coincide con el del documento anterior. Llamo por si acaso, para preguntarle si lo imprimimos así.
Yumi: {本日中|ほんじつちゅう}にお{返事|へんじ}をいただければ、お{届|とど}けは{一日|いちにち}{遅|おく}れるだけで{済|す}みます。{恐|おそ}れ{入|い}りますが、ご{連絡|れんらく}をお{願|ねが}いいたします。 // Si nos contesta hoy mismo, la entrega solo se retrasará un día. Quedo a la espera, disculpe la molestia.
?{女|おんな}の{人|ひと}は{何|なに}のために{電話|でんわ}をしましたか。 // {番号|ばんごう}が{正|ただ}しいか{確|たし}かめるため // {届|とど}ける{日|ひ}を{早|はや}めるため // {注文|ちゅうもん}の{数|かず}を{聞|き}くため // {料金|りょうきん}の{間違|まちが}いを{謝|あやま}るため // 念のためお伺いしたく: llama para confirmar el número.
#G // {大学|だいがく}の{授業|じゅぎょう} // Una clase en la universidad
Locutora: {大学|だいがく}の{授業|じゅぎょう}で{先生|せんせい}が{話|はな}しています。 // Un profesor habla en una clase universitaria.
Profesor: {魚|さかな}の{群|む}れを{見|み}ると、{先頭|せんとう}の{一匹|いっぴき}が{全体|ぜんたい}を{導|みちび}いているように{見|み}えます。ところが、{調|しら}べてみると、{決|き}まったリーダーはいないことが{分|わ}かりました。 // Al ver un banco de peces, parece que el primero guía a los demás. Pero al estudiarlo se vio que no hay un líder fijo.
Profesor: {一匹|いっぴき}{一匹|いっぴき}は、{隣|となり}の{魚|さかな}とぶつからず、{離|はな}れすぎないという、{簡単|かんたん}な{決|き}まりに{従|したが}っているだけなのです。それだけで、{敵|てき}が{来|く}れば、{全体|ぜんたい}が{一瞬|いっしゅん}で{向|む}きを{変|か}えます。 // Cada pez solo sigue una regla sencilla: no chocar con el de al lado ni alejarse demasiado. Con eso basta para que, si llega un enemigo, todo el grupo gire al instante.
Profesor: この{考|かんが}え{方|かた}は、{多|おお}くの{機械|きかい}を{同時|どうじ}に{動|うご}かす{技術|ぎじゅつ}にも{応用|おうよう}され{始|はじ}めています。{今日|きょう}は、まずこの{簡単|かんたん}な{決|き}まりから{見|み}ていきましょう。 // Esta idea se empieza a aplicar también a la técnica de mover muchas máquinas a la vez. Hoy empezaremos por esa regla sencilla.
?{授業|じゅぎょう}のテーマは{何|なん}ですか。 // {群|む}れが{一緒|いっしょ}に{動|うご}く{仕組|しく}み // {魚|さかな}のリーダーの{役割|やくわり} // {機械|きかい}の{歴史|れきし} // {敵|てき}から{逃|に}げる{速|はや}さ // No hay líder; la clase explica la regla que mueve al grupo.
#G // {料理人|りょうりにん}の{話|はなし} // Un cocinero cuenta su historia
Locutora: テレビで{料理人|りょうりにん}が{話|はな}しています。 // Un cocinero habla en la televisión.
Cocinero: {店|みせ}を{始|はじ}めたころは、とにかく{珍|めずら}しい{料理|りょうり}を{出|だ}そうと{必死|ひっし}でした。{雑誌|ざっし}に{載|の}って、お{客|きゃく}さんも{並|なら}びました。でも、{一度|いちど}{来|き}た{方|かた}が、{二度|にど}{目|め}に{来|こ}ないんです。 // Cuando abrí, me desvivía por servir platos raros. Salí en revistas y había cola. Pero quien venía una vez no volvía.
Cocinero: あるとき、{近所|きんじょ}のおじいさんに「うまいけど、{毎日|まいにち}は{食|た}べられないね」と{言|い}われましてね。それで、{目立|めだ}つ{料理|りょうり}を{減|へ}らして、{味噌汁|みそしる}とご{飯|はん}を{一|いち}から{見直|みなお}しました。 // Un día, un anciano del barrio me dijo: «Está rico, pero no es para comerlo a diario». Así que quité platos llamativos y replanteé desde cero la sopa de miso y el arroz.
Cocinero: {今|いま}は、{週|しゅう}に{三回|さんかい}{来|き}てくださる{方|かた}もいます。あの{一言|ひとこと}がなければ、{店|みせ}は{続|つづ}いていなかったでしょう。 // Ahora hay quien viene tres veces por semana. Sin aquella frase, el restaurante no habría durado.
?{料理人|りょうりにん}は{主|おも}に{何|なに}について{話|はな}していますか。 // {店|みせ}のやり{方|かた}を{変|か}えたきっかけ // {珍|めずら}しい{料理|りょうり}の{作|つく}り{方|かた} // {雑誌|ざっし}に{載|の}る{方法|ほうほう} // {近所|きんじょ}の{客|きゃく}への{不満|ふまん} // あの一言がなければ: la frase que le hizo cambiar.
#G // {会議室|かいぎしつ}の{予約|よやく} // La reserva de salas
Locutora: {会社|かいしゃ}で{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。 // Hablan un hombre y una mujer en una empresa.
Oficinista: {会議室|かいぎしつ}の{新|あたら}しい{予約|よやく}システム、もう{使|つか}った？ // ¿Has usado ya el nuevo sistema para reservar salas?
Compañera de oficina: {使|つか}ったよ。{空|あ}いている{部屋|へや}がすぐ{分|わ}かるし、スマホからも{取|と}れるのは{助|たす}かるね。 // Sí. Se ve enseguida qué sala está libre, y poder reservar desde el móvil viene muy bien.
Oficinista: だよね。{前|まえ}は、いちいち{電話|でんわ}しなきゃいけなかったから。 // ¿A que sí? Antes había que llamar cada vez.
Compañera de oficina: うん。ただ、{予約|よやく}だけして{使|つか}わない{人|ひと}が{多|おお}くて。{昨日|きのう}も、{全部|ぜんぶ}{埋|う}まっているはずなのに、{三|さん}{部屋|へや}も{空|あ}いていたの。 // Ya. Pero mucha gente reserva y luego no la usa. Ayer se suponía que estaban todas ocupadas y había tres vacías.
Oficinista: それは{困|こま}るな。 // Qué fastidio.
Compañera de oficina: {仕組|しく}みはいいんだから、{使|つか}わないときは{取|と}り{消|け}すって、みんなが{守|まも}ってくれればいいんだけど。 // El sistema es bueno; ojalá todos respetaran lo de cancelar cuando no la usan.
?{女|おんな}の{人|ひと}は{新|あたら}しいシステムについてどう{思|おも}っていますか。 // {便利|べんり}だが、{使|つか}う{人|ひと}に{問題|もんだい}がある // {操作|そうさ}が{難|むずか}しくて{使|つか}いにくい // {前|まえ}のやり{方|かた}のほうがよかった // {会議室|かいぎしつ}の{数|かず}が{足|た}りない // 仕組みはいいんだから: el sistema es bueno; falla quien no cancela.
#G // {眠|ねむ}れない{夜|よる} // Noches sin dormir
Locutora: ラジオで{医者|いしゃ}が{話|はな}しています。 // Un médico habla en la radio.
Médico: 「{眠|ねむ}れないときは、どうすればいいですか」とよく{聞|き}かれます。{実|じつ}は、{多|おお}くの{方|かた}が、「{眠|ねむ}らなければ」と{頑張|がんば}りすぎているのです。 // Me preguntan a menudo qué hacer cuando uno no puede dormir. En realidad, muchos se esfuerzan demasiado en dormirse.
Médico: {布団|ふとん}の{中|なか}で{時計|とけい}を{見|み}て{焦|あせ}ると、{体|からだ}は{緊張|きんちょう}し、ますます{眠|ねむ}れなくなってしまいます。そんなときは、{思|おも}い{切|き}って{布団|ふとん}から{出|で}てください。{静|しず}かに{本|ほん}でも{読|よ}んで、{眠|ねむ}くなったら{戻|もど}ればいいのです。 // Si miras el reloj en la cama y te agobias, el cuerpo se tensa y cuesta aún más. En esos casos, sal de la cama sin miedo. Lee algo tranquilamente y vuelve cuando tengas sueño.
Médico: {一晩|ひとばん}くらい{眠|ねむ}れなくても、{体|からだ}は{案外|あんがい}{平気|へいき}なものですよ。 // Por una noche sin dormir, el cuerpo aguanta mejor de lo que parece.
?{医者|いしゃ}が{言|い}いたいことは{何|なん}ですか。 // {無理|むり}に{眠|ねむ}ろうとしないほうがよい // {毎晩|まいばん}{同|おな}じ{時間|じかん}に{寝|ね}るべきだ // {寝|ね}る{前|まえ}に{運動|うんどう}するとよい // すぐ{病院|びょういん}へ{行|い}くべきだ // 頑張りすぎている: el problema es forzarse.
#G // {説明会|せつめいかい}での{話|はなし} // Una sesión informativa
Locutora: {市民|しみん}センターで{係|かかり}の{人|ひと}が{話|はな}しています。 // Habla un encargado en un centro cívico.
Guía voluntario: {本日|ほんじつ}は、{外国|がいこく}から{来|き}た{方|かた}の{生活|せいかつ}を{手伝|てつだ}うボランティアの{説明会|せつめいかい}にお{集|あつ}まりいただき、ありがとうございます。{外国語|がいこくご}ができないから、と{心配|しんぱい}される{方|かた}が{多|おお}いのですが、{一番|いちばん}{求|もと}められているのは、{語学|ごがく}の{力|ちから}ではありません。 // Gracias por venir a esta sesión sobre el voluntariado que ayuda a los extranjeros en su día a día. A muchos les preocupa no hablar idiomas, pero no es eso lo que más se necesita.
Guía voluntario: ごみの{出|だ}し{方|かた}を{一緒|いっしょ}に{確|たし}かめたり、{病院|びょういん}の{書類|しょるい}をやさしい{日本語|にほんご}で{言|い}い{換|か}えたりすることです。{難|むずか}しい{言葉|ことば}を{避|さ}けて、ゆっくり{話|はな}す。それだけで{助|たす}かる{方|かた}が{大勢|おおぜい}います。 // Se trata de comprobar juntos cómo se tira la basura, o de explicar los papeles del hospital en un japonés sencillo. Evitar palabras difíciles y hablar despacio: solo con eso se ayuda a muchísima gente.
Guía voluntario: ぜひ、{気軽|きがる}に{参加|さんか}してください。 // Anímense a participar.
?{係|かかり}の{人|ひと}が{最|もっと}も{言|い}いたいことは{何|なん}ですか。 // {外国語|がいこくご}ができなくても{参加|さんか}できる // {外国語|がいこくご}をもっと{勉強|べんきょう}してほしい // {病院|びょういん}で{働|はたら}く{人|ひと}が{足|た}りない // ごみの{出|だ}し{方|かた}が{変|か}わった // No hacen falta idiomas: basta con un japonés sencillo.
#C // {家族|かぞく}の{旅行|りょこう} // Las vacaciones en familia
Locutora: {家|いえ}で{家族|かぞく}{三人|さんにん}が、{夏|なつ}の{旅行|りょこう}について{話|はな}しています。 // Tres miembros de una familia hablan en casa del viaje de verano.
Padre: {夏|なつ}の{旅行|りょこう}、そろそろ{決|き}めないと。{海|うみ}か{山|やま}か、どっちがいい？ // Habría que decidir ya el viaje de verano. ¿Mar o montaña?
Hija: {絶対|ぜったい}、{海|うみ}！{泳|およ}ぎたい。 // ¡Mar, seguro! Quiero nadar.
Madre: {海|うみ}は{去年|きょねん}{行|い}ったでしょう。それに、{八月|はちがつ}は{混|こ}むし。{私|わたし}は{高原|こうげん}で{涼|すず}しく{過|す}ごしたいな。 // Al mar ya fuimos el año pasado, y en agosto está lleno. A mí me gustaría estar al fresco en las tierras altas.
Hija: {高原|こうげん}って、{何|なに}もすることがないじゃない。 // Pero allí no hay nada que hacer.
Padre: じゃあ、{湖|みずうみ}はどうだ。{山|やま}の{中|なか}だから{涼|すず}しいし、{泳|およ}げるところもあるらしいぞ。 // ¿Y un lago? Está en la montaña, así que hace fresco, y dicen que se puede nadar.
Madre: いいじゃない。でも、{宿|やど}はまだ{取|と}れるの？ // Pues está bien. ¿Pero queda alojamiento?
Padre: {旅館|りょかん}はもう{満室|まんしつ}だった。でも、キャンプ{場|じょう}なら{空|あ}いていたよ。 // Los ryokan estaban completos, pero en el camping había sitio.
Madre: テントは{嫌|いや}よ。{虫|むし}が{苦手|にがて}なんだから。 // En tienda no, que no soporto los bichos.
Padre: いや、そこで{小|ちい}さな{家|いえ}を{借|か}りられるんだ。{台所|だいどころ}もベッドもついている。 // No, allí se puede alquilar una casita, con cocina y camas.
Hija: それ、いい！{花火|はなび}もできるよね。 // ¡Eso me gusta! Y podremos tirar fuegos artificiales, ¿no?
Madre: ベッドがあるなら、{私|わたし}も{賛成|さんせい}。 // Si hay camas, yo también me apunto.
?{家族|かぞく}は{夏|なつ}の{旅行|りょこう}をどうすることにしましたか。 // {湖|みずうみ}へ{行|い}って、{小|ちい}さな{家|いえ}に{泊|と}まる // {湖|みずうみ}へ{行|い}って、テントに{泊|と}まる // {海|うみ}へ{行|い}って、{旅館|りょかん}に{泊|と}まる // {高原|こうげん}へ{行|い}って、{旅館|りょかん}に{泊|と}まる // El lago gusta a todos, y la madre acepta por las camas.
#C // {店|みせ}の{相談|そうだん} // Cómo atraer clientes
Locutora: レストランで{三人|さんにん}が、{客|きゃく}を{増|ふ}やす{方法|ほうほう}について{話|はな}しています。 // Tres personas hablan en un restaurante de cómo atraer clientes.
Encargada: {平日|へいじつ}の{昼|ひる}のお{客|きゃく}さんが{減|へ}っているの。{何|なに}かいい{考|かんが}えはない？ // Entre semana vienen menos clientes a mediodía. ¿Alguna idea?
Vendedor: {値段|ねだん}を{下|さ}げるのはどうでしょう。{千円|せんえん}のランチを{八百円|はっぴゃくえん}に。 // ¿Y si bajamos el precio? El menú de mil yenes, a ochocientos.
Encargada: それだと、{忙|いそが}しくなるだけで、{利益|りえき}が{出|で}ないのよ。 // Así solo tendríamos más trabajo y ningún beneficio.
Aprendiz: この{辺|あた}りは{会社|かいしゃ}が{多|おお}いですよね。{昼休|ひるやす}みが{短|みじか}いので、うちは{時間|じかん}がかかると{思|おも}われているみたいです。 // Por aquí hay muchas empresas. El descanso es corto y parece que creen que aquí se tarda mucho.
Vendedor: なら、{持|も}ち{帰|かえ}りの{弁当|べんとう}を{売|う}りますか。 // Entonces, ¿vendemos comida para llevar?
Encargada: それは、{作|つく}る{人|ひと}が{足|た}りないな。 // Para eso nos falta gente en la cocina.
Aprendiz: {前|まえ}の{日|ひ}までにスマホで{注文|ちゅうもん}してもらって、{来|き}たらすぐ{出|だ}すのはどうですか。{今|いま}の{人数|にんずう}でもできます。 // ¿Y si piden por el móvil el día anterior y les servimos en cuanto lleguen? Con los que somos se puede hacer.
Vendedor: それなら、{材料|ざいりょう}も{無駄|むだ}になりませんね。 // Y así tampoco se desperdicia comida.
Encargada: いいわね。{来月|らいげつ}から{試|ため}してみましょう。 // Buena idea. Lo probamos el mes que viene.
?{店|みせ}は{何|なに}をすることにしましたか。 // {前|まえ}もって{注文|ちゅうもん}を{受|う}ける // ランチの{値段|ねだん}を{下|さ}げる // {持|も}ち{帰|かえ}りの{弁当|べんとう}を{売|う}る // {働|はたら}く{人|ひと}を{増|ふ}やす // La encargada descarta lo demás y acepta los pedidos del día anterior.
#C // {市民|しみん}{講座|こうざ} // Los cursos del centro cívico
Locutora: {市民|しみん}{講座|こうざ}の{案内|あんない}を{聞|き}いて、{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。 // Una mujer y un hombre hablan tras oír la presentación de unos cursos.
Audioguía: {秋|あき}の{市民|しみん}{講座|こうざ}を{四|よっ}つご{紹介|しょうかい}します。{一|ひと}つ{目|め}は{写真|しゃしん}{講座|こうざ}。{土曜日|どようび}の{午後|ごご}、{公園|こうえん}を{歩|ある}きながら{撮|と}り{方|かた}を{学|まな}びます。カメラは{各自|かくじ}でご{用意|ようい}ください。{二|ふた}つ{目|め}は{茶道|さどう}{講座|こうざ}。{日曜日|にちようび}の{午前|ごぜん}で、お{菓子|かし}もつきます。 // Les presentamos los cuatro cursos de otoño. El primero, fotografía: los sábados por la tarde, paseando por el parque. Traigan su cámara. El segundo, ceremonia del té: los domingos por la mañana, con dulces incluidos.
Audioguía: {三|みっ}つ{目|め}は{料理|りょうり}{講座|こうざ}。{平日|へいじつ}の{夜|よる}に、{仕事|しごと}{帰|がえ}りでも{参加|さんか}できて、{作|つく}った{料理|りょうり}はその{場|ば}で{召|め}し{上|あ}がれます。{四|よっ}つ{目|め}は{歴史|れきし}{講座|こうざ}。{土曜日|どようび}の{午前|ごぜん}、{古|ふる}い{町|まち}を{専門家|せんもんか}と{歩|ある}きます。{準備|じゅんび}は{要|い}りません。 // El tercero, cocina: entre semana por la noche, para venir al salir del trabajo, y lo que se prepara se come allí mismo. El cuarto, historia: los sábados por la mañana, un paseo por el casco antiguo con un experto. No hay que llevar nada.
Nana: どれか{申|もう}し{込|こ}まない？{私|わたし}、{土曜日|どようび}は{午前中|ごぜんちゅう}しか{空|あ}いていないんだけど。 // ¿Nos apuntamos a alguno? Yo los sábados solo estoy libre por la mañana.
Haru: {僕|ぼく}は、{土日|どにち}は{仕事|しごと}なんだ。{夜|よる}なら{大丈夫|だいじょうぶ}だけど。 // Yo trabajo los fines de semana. Por la noche sí puedo.
Nana: そう、{残念|ざんねん}。じゃあ、{私|わたし}は{町|まち}を{歩|ある}くのにしようかな。{準備|じゅんび}も{要|い}らないし。 // Vaya, qué pena. Pues yo elijo lo de pasear por la ciudad. Y no hay que llevar nada.
Haru: {僕|ぼく}は、{習|なら}ってすぐ{食|た}べられるのがいいな。 // Yo prefiero el de aprender y comérselo al momento.
?{女|おんな}の{人|ひと}はどの{講座|こうざ}に{申|もう}し{込|こ}みますか。 // {歴史|れきし}{講座|こうざ} // {写真|しゃしん}{講座|こうざ} // {茶道|さどう}{講座|こうざ} // {料理|りょうり}{講座|こうざ} // Sábado por la mañana, paseo y sin preparar nada.
?{男|おとこ}の{人|ひと}はどの{講座|こうざ}に{申|もう}し{込|こ}みますか。 // {料理|りょうり}{講座|こうざ} // {写真|しゃしん}{講座|こうざ} // {茶道|さどう}{講座|こうざ} // {歴史|れきし}{講座|こうざ} // Solo puede por la noche, y quiere comerse lo que haga.
#C // {掃除機|そうじき}を{選|えら}ぶ // Elegir una aspiradora
Locutora: {電器店|でんきてん}で{店|みせ}の{人|ひと}の{説明|せつめい}を{聞|き}いて、{夫婦|ふうふ}が{話|はな}しています。 // Un matrimonio habla en una tienda tras oír la explicación del empleado.
Dependiente: {人気|にんき}の{掃除機|そうじき}を{四|よっ}つご{紹介|しょうかい}します。{赤|あか}いのは{軽|かる}くて、{片手|かたて}で{楽|らく}に{持|も}てますが、{続|つづ}けて{使|つか}えるのは{二十分|にじゅっぷん}です。{黒|くろ}いのは{吸|す}う{力|ちから}が{最|もっと}も{強|つよ}く、じゅうたんの{奥|おく}のごみも{取|と}れます。ただ、{少|すこ}し{重|おも}いです。 // Les presento cuatro aspiradoras muy vendidas. La roja es ligera y se lleva con una mano, pero dura veinte minutos seguidos. La negra es la más potente y saca la suciedad del fondo de la alfombra, aunque pesa un poco.
Dependiente: {白|しろ}いのは{音|おと}がとても{静|しず}かなので、{夜|よる}でも{気|き}にせずお{使|つか}いいただけます。{青|あお}いのはロボットで、{留守|るす}の{間|あいだ}に{床|ゆか}をきれいにしてくれますが、{階段|かいだん}は{掃除|そうじ}できません。 // La blanca es muy silenciosa y se puede usar de noche sin problema. La azul es un robot que limpia el suelo mientras no están, pero no hace las escaleras.
Madre: うちは{猫|ねこ}がいるから、じゅうたんの{毛|け}が{取|と}れないと{困|こま}るのよね。 // Tenemos gato, así que necesito que quite los pelos de la alfombra.
Padre: でも、{重|おも}いのを{二階|にかい}に{運|はこ}ぶのは{大変|たいへん}だぞ。 // Pero subir una pesada al segundo piso es un lío.
Madre: じゃあ、{一階|いっかい}{用|よう}に{力|ちから}の{強|つよ}いのを{買|か}って、{二階|にかい}は{別|べつ}のにしましょう。 // Pues compramos la potente para abajo y otra distinta para arriba.
Padre: {二階|にかい}は{僕|ぼく}が{夜|よる}に{掃除|そうじ}するから、{近所|きんじょ}に{迷惑|めいわく}がかからないのがいいな。 // Arriba limpio yo por la noche, así que mejor una que no moleste a los vecinos.
Madre: {決|き}まりね。{今日|きょう}は{二|に}{台|だい}{買|か}いましょう。 // Decidido. Hoy nos llevamos dos.
?{一階|いっかい}ではどの{掃除機|そうじき}を{使|つか}いますか。 // {黒|くろ}い{掃除機|そうじき} // {赤|あか}い{掃除機|そうじき} // {白|しろ}い{掃除機|そうじき} // {青|あお}い{掃除機|そうじき} // Abajo, la de más potencia, por los pelos del gato.
?{二階|にかい}ではどの{掃除機|そうじき}を{使|つか}いますか。 // {白|しろ}い{掃除機|そうじき} // {赤|あか}い{掃除機|そうじき} // {黒|くろ}い{掃除機|そうじき} // {青|あお}い{掃除機|そうじき} // Limpia de noche: necesita la silenciosa.
@5
#G // {売|う}り{場|ば}の{講演|こうえん} // Una conferencia sobre ventas
Locutora: {講演会|こうえんかい}で{専門家|せんもんか}が{話|はな}しています。 // Una experta habla en una conferencia.
Conferenciante: {選択肢|せんたくし}は{多|おお}ければ{多|おお}いほどよい、と{私|わたし}たちは{考|かんが}えがちです。ところが、ある{売|う}り{場|ば}で、ジャムを{二|に}{十四|じゅうよん}{種類|しゅるい}{並|なら}べたときと{六|ろく}{種類|しゅるい}だけ{並|なら}べたときを{比|くら}べたところ、{足|あし}を{止|と}めた{客|きゃく}は{前者|ぜんしゃ}のほうが{多|おお}かったものの、{実際|じっさい}に{買|か}った{客|きゃく}は{後者|こうしゃ}のほうがはるかに{多|おお}かったといいます。 // Tendemos a pensar que, cuantas más opciones, mejor. Pero en una tienda compararon poner veinticuatro mermeladas o solo seis: con más variedad se paró más gente, pero con seis compró muchísima más.
Conferenciante: {人|ひと}は、{選|えら}べることを{喜|よろこ}ぶ{一方|いっぽう}で、{選|えら}び{損|そこ}ねることを{恐|おそ}れるのです。もっとも、その{後|ご}の{研究|けんきゅう}では、{同|おな}じ{結果|けっか}が{出|で}なかった{例|れい}も{報告|ほうこく}されており、{事|こと}はそう{単純|たんじゅん}ではありません。 // Nos alegra poder elegir, pero nos asusta equivocarnos. Eso sí, estudios posteriores no siempre dieron el mismo resultado, así que la cosa no es tan simple.
Conferenciante: とはいえ、{品|しな}{数|かず}を{増|ふ}やす{前|まえ}に、{客|きゃく}が{何|なに}を{基準|きじゅん}に{選|えら}べばよいのかを{示|しめ}せているか、{売|う}る{側|がわ}は{一度|いちど}{立|た}ち{止|ど}まって{考|かんが}えてみるべきでしょう。 // Aun así, antes de ampliar la oferta, el vendedor debería pararse a pensar si le está dando al cliente un criterio para elegir.
?この{人|ひと}が{最|もっと}も{伝|つた}えたいことは{何|なん}ですか。 // {選|えら}ぶ{基準|きじゅん}を{客|きゃく}に{示|しめ}すことが{大切|たいせつ}だ // {商品|しょうひん}の{種類|しゅるい}は{多|おお}いほどよい // ジャムは{六|ろく}{種類|しゅるい}に{限|かぎ}るべきだ // {研究|けんきゅう}の{結果|けっか}は{信用|しんよう}できない // La conclusión llega tras とはいえ: dar un criterio para elegir.
#G // {職人|しょくにん}の{話|はなし} // Las palabras de un artesano
Locutora: テレビで{焼|や}き{物|もの}の{職人|しょくにん}が{話|はな}しています。 // Un ceramista habla en la televisión.
Alfarero: {弟子|でし}にはよく、{俺|おれ}のまねをするな、と{言|い}うんです。いや、{技|わざ}は{盗|ぬす}んでもらわなきゃ{困|こま}る。{土|つち}のこね{方|かた}、{火|ひ}の{加減|かげん}、これは{体|からだ}に{染|し}み{込|こ}むまで{繰|く}り{返|かえ}すしかない。 // A mis aprendices les digo mucho que no me imiten. A ver, la técnica sí me la tienen que robar: cómo amasar el barro, cómo llevar el fuego. Eso hay que repetirlo hasta que se te meta en el cuerpo.
Alfarero: ただね、{師匠|ししょう}と{同|おな}じ{器|うつわ}が{焼|や}けるようになったところで、それは{師匠|ししょう}の{器|うつわ}なんですよ。{守|まも}るだけでは、{伝統|でんとう}はただの{古|ふる}い{物|もの}になってしまう。 // Pero aunque llegues a hacer un cuenco igual que el del maestro, sigue siendo el cuenco del maestro. Si solo se conserva, la tradición acaba siendo una antigualla.
Alfarero: {基本|きほん}を{身|み}につけた{上|うえ}で、{今|いま}の{暮|く}らしで{使|つか}われる{器|うつわ}を{自分|じぶん}で{考|かんが}え{出|だ}す。それができて{初|はじ}めて、{受|う}け{継|つ}いだと{言|い}えるんじゃないでしょうか。 // Dominar la base y, a partir de ahí, idear uno mismo piezas que se usen en la vida de hoy. Solo entonces se puede decir que has heredado el oficio, ¿no?
?{職人|しょくにん}は{伝統|でんとう}についてどう{考|かんが}えていますか。 // {基本|きほん}の{上|うえ}に{新|あたら}しいものを{生|う}み{出|だ}すべきだ // {師匠|ししょう}と{同|おな}じ{物|もの}を{作|つく}り{続|つづ}けるべきだ // {基本|きほん}の{練習|れんしゅう}に{時間|じかん}をかけるべきではない // {昔|むかし}の{器|うつわ}をもっと{大切|たいせつ}にするべきだ // 〜て初めて: solo se hereda cuando se crea algo propio sobre la base.
#G // {空|あ}き{家|や}の{解説|かいせつ} // El problema de las casas vacías
Locutora: ニュース{番組|ばんぐみ}で{専門家|せんもんか}が{話|はな}しています。 // Un experto habla en un informativo.
Experto: {空|あ}き{家|や}の{増加|ぞうか}というと、{倒壊|とうかい}の{危険|きけん}や{景観|けいかん}の{悪化|あっか}ばかりが{話題|わだい}になります。しかし、{持|も}ち{主|ぬし}に{話|はなし}を{聞|き}くと、{放置|ほうち}したくてしているわけではない、という{声|こえ}が{目立|めだ}ちます。{親|おや}の{荷物|にもつ}が{片|かた}づかない、{兄弟|きょうだい}の{意見|いけん}がまとまらない、そもそも{誰|だれ}に{相談|そうだん}すればよいのか{分|わ}からない。 // Cuando se habla del aumento de casas vacías solo se menciona el riesgo de derrumbe o que afean el paisaje. Pero muchos dueños dicen que no las abandonan por gusto: no logran vaciar las cosas de los padres, los hermanos no se ponen de acuerdo o ni siquiera saben a quién consultar.
Experto: つまり、{問題|もんだい}の{根|ね}は、{建物|たてもの}というより、{家族|かぞく}の{話|はな}し{合|あ}いが{先|さき}{送|おく}りされてきたことにあるのです。 // Es decir, la raíz del problema no es tanto el edificio como que la familia ha ido aplazando la conversación.
Experto: {取|と}り{壊|こわ}しへの{補助金|ほじょきん}も{結構|けっこう}ですが、{親|おや}が{元気|げんき}なうちに、{家|いえ}をどうするか{話|はな}し{合|あ}う{機会|きかい}を{設|もう}ける。そうした{地道|じみち}な{支援|しえん}こそ、{遠|とお}{回|まわ}りのようでいて、{最|もっと}も{効果的|こうかてき}だと{私|わたし}は{考|かんが}えます。 // Las ayudas al derribo están bien, pero creo que lo más eficaz, aunque parezca un rodeo, es ese apoyo paciente: dar ocasión de hablar de la casa mientras los padres están bien.
?{専門家|せんもんか}は{何|なに}が{最|もっと}も{効果的|こうかてき}だと{言|い}っていますか。 // {家族|かぞく}が{早|はや}めに{話|はな}し{合|あ}うための{支援|しえん} // {危険|きけん}な{建物|たてもの}の{取|と}り{壊|こわ}し // {補助金|ほじょきん}を{増|ふ}やすこと // {景観|けいかん}を{守|まも}る{決|き}まりを{作|つく}ること // 〜こそ marca la conclusión: ayudar a que se hable a tiempo.
#G // {商談|しょうだん}のあと // Después de una reunión comercial
Locutora: {会社|かいしゃ}で{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。 // Hablan un hombre y una mujer en una empresa.
Jefe: {昨日|きのう}の{提案|ていあん}、{先方|せんぽう}の{反応|はんのう}はどうだった？ // ¿Cómo reaccionó el cliente a la propuesta de ayer?
Compañera de oficina: それが、{内容|ないよう}は{評価|ひょうか}していただけたんです。ただ、{最後|さいご}まで、{持|も}ち{帰|かえ}って{検討|けんとう}しますの{一|いっ}{点張|てんば}りで。 // Pues el contenido les gustó. Pero hasta el final no salieron del «lo estudiaremos».
Jefe: {値段|ねだん}かな。 // ¿Será el precio?
Compañera de oficina: {私|わたし}もそう{思|おも}って、{割引|わりびき}の{話|はなし}を{持|も}ち{出|だ}したんですが、そこには{乗|の}ってこられなくて。むしろ、{導入|どうにゅう}した{後|あと}に{現場|げんば}が{混乱|こんらん}しないか、そればかり{気|き}にされているご{様子|ようす}でした。 // Yo también lo pensé y saqué el tema del descuento, pero no entraron al trapo. Más bien parecía preocuparles que, una vez implantado, se formara un lío en el día a día.
Jefe: なるほど。じゃあ、{安|やす}くしたところで{話|はなし}は{進|すす}まないな。 // Entiendo. Entonces, por mucho que lo abaratemos, no avanzaremos.
Compañera de oficina: ええ。ですから{次回|じかい}は、{導入後|どうにゅうご}の{支援|しえん}について{具体的|ぐたいてき}にお{見|み}せしたほうがよいかと。 // Exacto. Por eso creo que la próxima vez deberíamos enseñarles en concreto cómo los acompañaremos después.
?{女|おんな}の{人|ひと}は、{話|はなし}が{進|すす}まない{原因|げんいん}は{何|なに}だと{考|かんが}えていますか。 // {導入|どうにゅう}した{後|あと}への{不安|ふあん} // {値段|ねだん}の{高|たか}さ // {提案|ていあん}の{内容|ないよう}の{悪|わる}さ // {担当者|たんとうしゃ}の{説明|せつめい}{不足|ふそく} // むしろ corrige la suposición del precio: les preocupa el después.
#G // {翻訳家|ほんやくか}の{話|はなし} // Lo que no se puede traducir
Locutora: ラジオで{翻訳家|ほんやくか}が{話|はな}しています。 // Una traductora habla en la radio.
Traductora: {翻訳|ほんやく}をしていると、どうしても{日本語|にほんご}にならない{言葉|ことば}に{出会|であ}います。{若|わか}いころは、それを{自分|じぶん}の{力不足|ちからぶそく}だと{思|おも}い、{何|なん}とかぴたりと{合|あ}う{一語|いちご}を{探|さが}し{当|あ}てようと{必死|ひっし}になっていました。 // Traduciendo te topas con palabras que no hay manera de pasar al japonés. De joven lo achacaba a mi falta de capacidad y me desesperaba por dar con la palabra exacta.
Traductora: けれども、あるときから、{訳|やく}せないということ{自体|じたい}が、{実|じつ}は{大切|たいせつ}な{知|し}らせなのだと{思|おも}うようになりました。{一語|いちご}で{言|い}えないのは、その{言葉|ことば}を{使|つか}う{人々|ひとびと}が、{私|わたし}たちとは{違|ちが}う{見方|みかた}で{世界|せかい}を{見|み}ているからにほかなりません。 // Pero llegó un momento en que empecé a pensar que el hecho de no poder traducirla es, en sí, una señal valiosa. Si no cabe en una palabra es porque quienes la usan ven el mundo de otra manera.
Traductora: ですから{今|いま}では、{訳|やく}せない{言葉|ことば}に{行|い}き{当|あ}たると、{困|こま}ったと{思|おも}う{反面|はんめん}、しめた、と{思|おも}うのです。そこには、まだ{見|み}たことのない{景色|けしき}が{広|ひろ}がっているはずですから。 // Por eso ahora, cuando doy con una palabra intraducible, por un lado me apuro y por otro pienso: «¡Qué suerte!». Porque ahí tiene que haber un paisaje que aún no he visto.
?{翻訳家|ほんやくか}は{今|いま}、{訳|やく}せない{言葉|ことば}をどう{捉|とら}えていますか。 // {違|ちが}う{見方|みかた}に{出会|であ}うきっかけ // {自分|じぶん}の{力不足|ちからぶそく}の{表|あらわ}れ // {辞書|じしょ}で{調|しら}べるべきもの // できるだけ{避|さ}けたいもの // Lo de la falta de capacidad era de joven; ahora lo ve como una puerta.
#G // {防災|ぼうさい}の{講義|こうぎ} // Una clase sobre catástrofes
Locutora: {大学|だいがく}の{講義|こうぎ}で{先生|せんせい}が{話|はな}しています。 // Una profesora habla en una clase universitaria.
Profesora: {災害|さいがい}が{起|お}きると、{人|ひと}は{我|われ}{先|さき}に{逃|に}げ{出|だ}して{混乱|こんらん}に{陥|おちい}る、と{思|おも}われています。ところが、{実際|じっさい}の{災害|さいがい}の{記録|きろく}を{調|しら}べていくと、むしろ{逆|ぎゃく}の{傾向|けいこう}が{浮|う}かび{上|あ}がってきます。 // Se cree que en una catástrofe la gente huye en tropel y cunde el pánico. Pero al estudiar los registros de desastres reales aparece más bien la tendencia contraria.
Profesora: {多|おお}くの{人|ひと}は、{警報|けいほう}が{鳴|な}っても、まさか{自分|じぶん}に{限|かぎ}って、と{考|かんが}え、{普段|ふだん}どおりの{行動|こうどう}を{続|つづ}けてしまう。そうなると、{混乱|こんらん}を{恐|おそ}れて{情報|じょうほう}を{出|だ}し{渋|しぶ}ることは、かえって{逃|に}げ{遅|おく}れを{招|まね}きかねません。 // Muchos, aunque suene la alarma, piensan «a mí no me va a pasar» y siguen como si nada. Siendo así, retener la información por miedo al pánico puede hacer que la gente huya demasiado tarde.
Profesora: {本日|ほんじつ}の{講義|こうぎ}では、この{心理|しんり}を{踏|ふ}まえて、どう{伝|つた}えれば{人|ひと}は{動|うご}くのかを{考|かんが}えていきます。 // En la clase de hoy, partiendo de esta psicología, veremos cómo hay que avisar para que la gente se mueva.
?{講義|こうぎ}のテーマは{何|なん}ですか。 // {人|ひと}を{避難|ひなん}させるための{伝|つた}え{方|かた} // {混乱|こんらん}した{人|ひと}を{落|お}ち{着|つ}かせる{方法|ほうほう} // {災害|さいがい}が{起|お}きる{原因|げんいん} // {警報|けいほう}の{種類|しゅるい}と{歴史|れきし} // La última frase lo anuncia: どう伝えれば人は動くのか.
#G // {市長|しちょう}の{会見|かいけん} // La rueda de prensa del alcalde
Locutora: {記者|きしゃ}{会見|かいけん}で{市長|しちょう}が{話|はな}しています。 // Un alcalde habla en una rueda de prensa.
Alcalde: このたびの{図書館|としょかん}の{移転|いてん}{計画|けいかく}につきましては、{多|おお}くのご{意見|いけん}を{頂戴|ちょうだい}いたしました。{駅前|えきまえ}に{移|うつ}せば{利用者|りようしゃ}が{増|ふ}えるという{見通|みとお}しに、{今|いま}も{変|か}わりはございません。 // Hemos recibido muchas opiniones sobre el plan de traslado de la biblioteca. Seguimos pensando que, junto a la estación, tendrá más usuarios.
Alcalde: しかしながら、{長年|ながねん}にわたり{今|いま}の{場所|ばしょ}に{親|した}しんでこられた{方々|かたがた}への{説明|せつめい}が、{十分|じゅうぶん}だったとは{申|もう}せません。{計画|けいかく}の{中身|なかみ}{以前|いぜん}に、{進|すす}め{方|かた}に{問題|もんだい}があったと、{率直|そっちょく}に{反省|はんせい}しております。 // Sin embargo, no puedo decir que diéramos suficientes explicaciones a quienes llevan años apreciando el lugar actual. Más que en el contenido, reconozco con franqueza que fallamos en la forma de llevarlo.
Alcalde: つきましては、{来月|らいげつ}の{着工|ちゃっこう}をいったん{見合|みあ}わせ、{各|かく}{地区|ちく}で{話|はな}し{合|あ}いの{場|ば}を{設|もう}けることといたしました。{計画|けいかく}を{取|と}りやめるものではないことを、{併|あわ}せて{申|もう}し{上|あ}げておきます。 // Por ello, aplazamos el inicio de las obras previsto para el mes que viene y abriremos espacios de diálogo en cada distrito. Añado que esto no supone cancelar el plan.
?{市長|しちょう}が{最|もっと}も{伝|つた}えたいことは{何|なん}ですか。 // {工事|こうじ}を{延期|えんき}して{市民|しみん}と{話|はな}し{合|あ}う // {図書館|としょかん}の{移転|いてん}を{中止|ちゅうし}する // {予定|よてい}どおり{工事|こうじ}を{始|はじ}める // {別|べつ}の{場所|ばしょ}を{新|あたら}しく{探|さが}す // 見合わせる: aplazar. Y aclara que no lo cancela.
#G // {映画|えいが}の{感想|かんそう} // Al salir del cine
Locutora: {男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が、{映画|えいが}について{話|はな}しています。 // Un hombre y una mujer hablan de una película.
Ryō: あの{映画|えいが}、{評判|ひょうばん}ほどじゃなかったな。{話|はなし}の{筋|すじ}が{途中|とちゅう}で{読|よ}めちゃって。 // La película no era para tanto. A mitad ya se veía venir la historia.
Aya: まあ、{筋|すじ}は{確|たし}かにありきたりだよね。{最後|さいご}も、やっぱりって{感|かん}じだったし。 // Sí, la trama es de lo más corriente. Y el final, pues lo que cabía esperar.
Ryō: でしょう？{二時間|にじかん}が{長|なが}く{感|かん}じたよ。 // ¿Verdad? Las dos horas se me hicieron largas.
Aya: そう？{私|わたし}はあっという{間|ま}だったけど。{台所|だいどころ}で{黙|だま}って{皿|さら}を{洗|あら}う{場面|ばめん}があったじゃない。あの{沈黙|ちんもく}だけで、{二人|ふたり}の{関係|かんけい}が{全部|ぜんぶ}{伝|つた}わってきて、{鳥|とり}{肌|はだ}が{立|た}ったよ。 // ¿Sí? A mí se me pasaron volando. ¿Te acuerdas de la escena en que friegan los platos en silencio? Solo con ese silencio se entendía toda la relación; se me puso la piel de gallina.
Ryō: ああ、あそこは{確|たし}かに。 // Ah, esa escena sí.
Aya: ああいう{演技|えんぎ}が{見|み}られるなら、{筋|すじ}なんて{二|に}の{次|つぎ}だよ。 // Con interpretaciones así, la trama es lo de menos.
?{女|おんな}の{人|ひと}は{映画|えいが}をどう{評価|ひょうか}していますか。 // {筋|すじ}は{平凡|へいぼん}だが{演技|えんぎ}がすばらしい // {筋|すじ}も{演技|えんぎ}も{物足|ものた}りない // {筋|すじ}が{意外|いがい}でおもしろい // {長|なが}すぎて{退屈|たいくつ}だ // 二の次: secundario. Admite la trama floja, pero se queda con los actores.
#C // {川|かわ}の{清掃|せいそう}{活動|かつどう} // La limpieza del río
Locutora: {市民|しみん}{団体|だんたい}の{三人|さんにん}が、{川|かわ}の{清掃|せいそう}{活動|かつどう}について{話|はな}しています。 // Tres miembros de una asociación hablan de la limpieza del río.
Botánica: {川|かわ}の{清掃|せいそう}ですが、{参加者|さんかしゃ}が{年々|ねんねん}{減|へ}っています。このままでは、{来年|らいねん}は{続|つづ}けられないかもしれません。 // Sobre la limpieza del río: cada año viene menos gente. A este paso, puede que el año que viene no podamos seguir.
Guía voluntario: {回数|かいすう}を{減|へ}らして、{年|ねん}に{一度|いちど}の{大|おお}きな{催|もよお}しにしたらどうでしょう。 // ¿Y si lo hacemos menos veces, como un gran acto anual?
Jubilado: それだと、ごみがたまる{一方|いっぽう}だよ。{毎月|まいつき}やるから、きれいな{状態|じょうたい}が{保|たも}てるんだ。 // Entonces la basura no hará más que acumularse. Se mantiene limpio porque lo hacemos cada mes.
Guía voluntario: では、{企業|きぎょう}に{協力|きょうりょく}を{求|もと}めるとか。 // Entonces, ¿pedir ayuda a alguna empresa?
Botánica: {以前|いぜん}お{願|ねが}いしましたが、{担当者|たんとうしゃ}が{代|か}わった{途端|とたん}に、{話|はなし}が{立|た}ち{消|ぎ}えになってしまって。 // Ya lo hicimos, pero en cuanto cambió el responsable, el asunto quedó en nada.
Jubilado: {近|ちか}くの{中学校|ちゅうがっこう}はどうだい。{理科|りか}の{先生|せんせい}が、{川|かわ}の{生|い}き{物|もの}を{調|しら}べさせたいと{言|い}っていたよ。 // ¿Y el instituto de aquí al lado? El profesor de ciencias decía que quería que los alumnos estudiaran los seres vivos del río.
Botánica: {調査|ちょうさ}と{清掃|せいそう}を{組|く}み{合|あ}わせるわけですね。それなら、{授業|じゅぎょう}の{一環|いっかん}として{毎月|まいつき}{来|き}てもらえるかもしれません。 // O sea, combinar el estudio con la limpieza. Así quizá puedan venir cada mes como parte de las clases.
Guía voluntario: {生徒|せいと}が{来|く}れば、{親|おや}も{関心|かんしん}を{持|も}ちますしね。 // Y si vienen los alumnos, los padres también se interesarán.
Botánica: では、まずその{先生|せんせい}に{話|はなし}を{持|も}ちかけてみましょう。 // Pues empecemos por proponérselo a ese profesor.
?{三人|さんにん}はこれからどうすることにしましたか。 // {学校|がっこう}に{協力|きょうりょく}を{頼|たの}む // {活動|かつどう}の{回数|かいすう}を{減|へ}らす // {企業|きぎょう}にもう{一度|いちど}{頼|たの}む // {来年|らいねん}から{活動|かつどう}をやめる // 話を持ちかける: plantearle la propuesta a alguien, aquí al profesor.
#C // {雑誌|ざっし}の{表紙|ひょうし} // La portada de la revista
Locutora: {出版社|しゅっぱんしゃ}で{三人|さんにん}が、{雑誌|ざっし}の{表紙|ひょうし}について{話|はな}しています。 // Tres personas hablan en una editorial de la portada de una revista.
Jefe: {次|つぎ}の{特集|とくしゅう}は「{一人|ひとり}の{時間|じかん}」だったね。{表紙|ひょうし}の{案|あん}を{見|み}せてもらおうか。 // El próximo especial era «Tiempo a solas», ¿no? A ver esas propuestas de portada.
Diseñadora: はい。{一|ひと}つは、{窓辺|まどべ}で{本|ほん}を{読|よ}む{女性|じょせい}の{写真|しゃしん}です。もう{一|ひと}つは、{誰|だれ}もいない{椅子|いす}だけの{写真|しゃしん}です。 // Sí. Una es una mujer leyendo junto a la ventana. La otra, solo una silla vacía.
Fotógrafo: {撮|と}った{側|がわ}としては、{椅子|いす}のほうを{推|お}したいですね。{見|み}る{人|ひと}が{自分|じぶん}を{重|かさ}ねられますから。 // Yo, que las hice, me quedo con la silla: cada uno puede verse a sí mismo en ella.
Jefe: うーん、ただ、{書店|しょてん}に{並|なら}んだときに、{椅子|いす}だけでは{何|なに}の{雑誌|ざっし}か{伝|つた}わらないんじゃないか。 // Ya, pero en la librería, con una silla sola, no se sabrá de qué va la revista.
Diseñadora: {確|たし}かに、{前回|ぜんかい}、{風景|ふうけい}だけの{表紙|ひょうし}にしたら、{売|う}れ{行|ゆ}きが{伸|の}び{悩|なや}みました。 // Es verdad: la última vez pusimos solo un paisaje y las ventas se estancaron.
Fotógrafo: それなら、{椅子|いす}に{読|よ}みかけの{本|ほん}と{温|あたた}かいお{茶|ちゃ}を{置|お}いて、{撮|と}り{直|なお}しましょうか。{人|ひと}はいなくても、{気配|けはい}は{残|のこ}ります。 // Entonces, ¿repito la foto con un libro a medio leer y un té caliente en la silla? No hay nadie, pero se nota una presencia.
Jefe: なるほど、それなら{特集|とくしゅう}の{中身|なかみ}も{伝|つた}わるな。よし、それで{行|い}こう。 // Ah, así sí se entiende el tema. Venga, adelante con eso.
?{表紙|ひょうし}はどうすることになりましたか。 // {椅子|いす}に{物|もの}を{置|お}いて{撮|と}り{直|なお}す // {本|ほん}を{読|よ}む{女性|じょせい}の{写真|しゃしん}を{使|つか}う // {椅子|いす}だけの{写真|しゃしん}をそのまま{使|つか}う // {風景|ふうけい}の{写真|しゃしん}に{変|か}える // それで行こう acepta la última idea: repetir la foto con objetos.
#C // {働|はたら}き{方|かた}の{調査|ちょうさ} // Una encuesta sobre el trabajo
Locutora: {働|はたら}き{方|かた}の{調査|ちょうさ}についての{説明|せつめい}を{聞|き}いて、{男|おとこ}の{人|ひと}と{女|おんな}の{人|ひと}が{話|はな}しています。 // Un hombre y una mujer hablan tras oír los resultados de una encuesta sobre el trabajo.
Experto: {理想|りそう}の{働|はたら}き{方|かた}を{尋|たず}ねたところ、{回答|かいとう}は{大|おお}きく{四|よっ}つの{型|かた}に{分|わ}かれました。{一|ひと}つ{目|め}は{安定型|あんていがた}。{収入|しゅうにゅう}が{多少|たしょう}{低|ひく}くても、{同|おな}じ{職場|しょくば}で{長|なが}く{働|はたら}きたいという{人|ひと}です。{二|ふた}つ{目|め}は{成長型|せいちょうがた}。{厳|きび}しい{環境|かんきょう}でも{力|ちから}を{伸|の}ばせる{仕事|しごと}を{選|えら}び、{転|てん}{職|しょく}もいといません。 // Al preguntar por la forma ideal de trabajar, las respuestas se dividieron en cuatro tipos. El primero, estabilidad: quien quiere seguir mucho tiempo en el mismo sitio aunque gane algo menos. El segundo, crecimiento: quien elige trabajos donde mejorar, aunque sean duros, y no teme cambiar de empresa.
Experto: {三|みっ}つ{目|め}は{両立型|りょうりつがた}。{仕事|しごと}はほどほどにして、{家庭|かてい}や{趣味|しゅみ}の{時間|じかん}を{確保|かくほ}したい{人|ひと}。{四|よっ}つ{目|め}は{貢献型|こうけんがた}。{収入|しゅうにゅう}や{地位|ちい}よりも、{社会|しゃかい}の{役|やく}に{立|た}っている{実感|じっかん}を{重|おも}んじます。 // El tercero, conciliación: quien trabaja lo justo para tener tiempo para la familia o las aficiones. El cuarto, contribución: quien valora sentirse útil a la sociedad más que el sueldo o el cargo.
Oficinista: {僕|ぼく}は、{昔|むかし}は{完全|かんぜん}に{二|ふた}つ{目|め}だったな。{三回|さんかい}も{会社|かいしゃ}を{変|か}わったし。 // Yo antes era totalmente del segundo. He cambiado de empresa tres veces.
Compañera de oficina: {今|いま}は{違|ちが}うの？ // ¿Y ahora no?
Oficinista: {子|こ}どもが{生|う}まれてからは、{六時|ろくじ}に{帰|かえ}れるかどうかが{何|なに}より{大事|だいじ}だよ。 // Desde que nació mi hijo, lo más importante es poder salir a las seis.
Compañera de oficina: なるほどね。{私|わたし}は、{給料|きゅうりょう}が{下|さ}がっても{今|いま}の{職場|しょくば}に{移|うつ}ったのは、{人|ひと}に{喜|よろこ}ばれるのが{目|め}に{見|み}えるからなんだ。{長|なが}くいるかどうかには、こだわらないし。 // Ya veo. Yo me cambié a mi trabajo actual, aunque gano menos, porque veo que hago feliz a la gente. Y quedarme mucho tiempo me da igual.
Oficinista: {君|きみ}らしいね。 // Muy propio de ti.
?{男|おとこ}の{人|ひと}は、{今|いま}どの{型|かた}ですか。 // {両立型|りょうりつがた} // {安定型|あんていがた} // {成長型|せいちょうがた} // {貢献型|こうけんがた} // 成長型 era antes; ahora manda salir a las seis.
?{女|おんな}の{人|ひと}は、どの{型|かた}ですか。 // {貢献型|こうけんがた} // {安定型|あんていがた} // {成長型|せいちょうがた} // {両立型|りょうりつがた} // Valora que la gente se alegre, y no le importa quedarse o no.
#C // {美術館|びじゅつかん}の{案内|あんない} // La guía del museo
Locutora: {美術館|びじゅつかん}で{展示|てんじ}の{案内|あんない}を{聞|き}いて、{女|おんな}の{人|ひと}と{男|おとこ}の{人|ひと}が{話|はな}しています。 // Una mujer y un hombre hablan en un museo tras oír la información de las salas.
Audioguía: {当館|とうかん}では{現在|げんざい}、{四|よっ}つの{展示|てんじ}をご{覧|らん}いただけます。{第一|だいいち}{展示|てんじ}{室|しつ}は{江戸時代|えどじだい}の{浮世絵|うきよえ}。{作品|さくひん}{保護|ほご}のため{照明|しょうめい}を{落|お}としており、{展示|てんじ}は{本日|ほんじつ}までです。{第|だい}{二|に}{展示|てんじ}{室|しつ}は{現代|げんだい}の{彫刻|ちょうこく}で、{作品|さくひん}に{触|ふ}れることができます。 // En el museo pueden ver ahora cuatro exposiciones. Sala uno: grabados ukiyo-e del periodo Edo, con luz tenue para protegerlos; termina hoy. Sala dos: escultura contemporánea que se puede tocar.
Audioguía: {第|だい}{三|さん}{展示|てんじ}{室|しつ}は{地元|じもと}の{画家|がか}の{生涯|しょうがい}をたどる{展示|てんじ}で、{午後|ごご}{二時|にじ}から、{画家|がか}の{孫|まご}による{解説|かいせつ}がございます。{第|だい}{四|よん}{展示|てんじ}{室|しつ}は{映像|えいぞう}{作品|さくひん}で、{上映|じょうえい}{時間|じかん}は{五十分|ごじゅっぷん}、{途中|とちゅう}からの{入場|にゅうじょう}はご{遠慮|えんりょ}いただいております。 // Sala tres: la vida de un pintor local, con explicación de su nieto a las dos. Sala cuatro: obra audiovisual de cincuenta minutos; no se permite entrar una vez empezada.
Aya: {浮世絵|うきよえ}は{外|はず}せないよ。{今日|きょう}を{逃|のが}したら、もう{見|み}られないんだから。 // Los ukiyo-e no me los pierdo. Si no es hoy, ya no se podrán ver.
Oficinista: でも、{暗|くら}い{所|ところ}で{細|こま}かい{絵|え}を{見|み}るのは{疲|つか}れるんだよなあ。{僕|ぼく}は{触|ふ}れるほうに{行|い}きたい。 // Pero mirar dibujos finos a oscuras me cansa. Yo quiero ir a lo que se puede tocar.
Aya: じゃあ、{最初|さいしょ}は{別々|べつべつ}に{見|み}ようか。 // Pues al principio vamos cada uno por su lado.
Oficinista: いいよ。その{後|ご}、{一緒|いっしょ}に{映像|えいぞう}を{見|み}る？ // Vale. ¿Y luego vemos juntos el audiovisual?
Aya: {五十分|ごじゅっぷん}でしょう。{途中|とちゅう}から{入|い}れないし、{時間|じかん}が{微妙|びみょう}じゃない？それより、お{孫|まご}さんの{話|はなし}を{聞|き}こうよ。 // Son cincuenta minutos y no dejan entrar a medias; vamos justos de tiempo, ¿no? Mejor vamos a oír al nieto.
Oficinista: そうだね、そうしよう。 // Tienes razón, hagamos eso.
?{女|おんな}の{人|ひと}は{最初|さいしょ}にどこへ{行|い}きますか。 // {第一|だいいち}{展示|てんじ}{室|しつ} // {第|だい}{二|に}{展示|てんじ}{室|しつ} // {第|だい}{三|さん}{展示|てんじ}{室|しつ} // {第|だい}{四|よん}{展示|てんじ}{室|しつ} // Los ukiyo-e, porque terminan hoy.
?{二人|ふたり}は{後|あと}でどこへ{一緒|いっしょ}に{行|い}きますか。 // {第|だい}{三|さん}{展示|てんじ}{室|しつ} // {第一|だいいち}{展示|てんじ}{室|しつ} // {第|だい}{二|に}{展示|てんじ}{室|しつ} // {第|だい}{四|よん}{展示|てんじ}{室|しつ} // El nieto del pintor habla en la sala tres.
`;
const SITS = SIT_TEXT.trim().split('\n').reduce((o, l) => { if (l[0] === '@') o.L = +l.slice(1); else { const p = l.split(' // '); o.push({ lvl: o.L, pic: p[0], q: p[1], es: p[2], o: p.slice(3, 6), oEs: p[6], why: p[7] }); } return o; }, []);
loadTexts(ESCUCHAS_TEXT);

// ---------- Lo que lee la locutora: preguntas, números y opciones ----------
const NARR = 'Locutora', NUM_JP = ['いち。', 'に。', 'さん。', 'よん。'], SAY_WHAT = '{何|なん}と {言|い}いますか。', ASK_N = ['{質問|しつもん}、いち。', '{質問|しつもん}、に。'];
const muteText = t => t.k === 'G' || (t.k === 'C' && t.qs.length === 1);       // ni la pregunta ni las opciones están escritas: solo se oyen
const sitWho = x => ['Yumi', 'Ken'][SITS.filter(o => o.lvl === x.lvl).indexOf(x) % 2];
const RESP_HEARD = [1, 2, 3, 4, 5];                                                   // niveles en los que las respuestas rápidas del simulacro solo se oyen, como en el examen
const respWho = x => ['Ken', 'Yumi'][RESPS.filter(o => o.lvl === x.lvl).indexOf(x) % 2];
const readOpts = (o, who) => o.flatMap((jp, i) => [{ jp: NUM_JP[i], who: NARR }, { jp, who }]);
const sitSeq = (x, o) => [{ jp: x.q, who: NARR }, { jp: SAY_WHAT, who: NARR }, ...readOpts(o, sitWho(x))];
// qs: [[pregunta, opciones en el orden en que salen]…]
const textSeq = (t, qs) => [...t.ls, ...qs.flatMap(([q, o], i) => [...(qs.length > 1 ? [{ jp: ASK_N[i], who: NARR }] : []), { jp: q, who: NARR }, ...(muteText(t) ? readOpts(o, NARR) : [])])];
const heardLines = () => [...[...NUM_JP, SAY_WHAT].map(t => [t, 1, NARR]), ...ASK_N.map(t => [t, 4, NARR]), ...SITS.flatMap(x => [[x.q, x.lvl, NARR], ...x.o.map(o => [o, x.lvl, sitWho(x)])]),
  ...RESPS.filter(x => RESP_HEARD.includes(x.lvl)).flatMap(x => x.o.map(o => [o, x.lvl, respWho(x)])),
  ...LECTURAS.filter(t => t.k === 'G' || t.k === 'C').flatMap(t => t.qs.flatMap(q => [[q.q, t.lvl, NARR], ...(muteText(t) ? q.o.map(o => [o, t.lvl, NARR]) : [])]))];

// Pregunta suelta en la que se elige un número. Sin sonido, las opciones se ven escritas.
function heardQ(q, mkSeq) {
  finalizeQ(q); const o = q.opts, hear = canHear();
  q.opts = o.map((t, i) => hear ? `<b class="num">${i + 1}</b>` : jpHTML(t));
  if (hear) q.play = { ls: mkSeq(o) };
  q.explain = `${hear ? `<b>${q.ans + 1}</b><br>` : ''}${q.explain}<div class="hopts">${o.map((t, i) => `<div class="${i === q.ans ? 'syes' : ''}">${i + 1}. ${jpHTML(t)}${i === q.ans ? ' ✓' : ''}</div>`).join('')}</div>${jpHTML(q.why)}`;
  return q;
}
const againBtn = '<button class="spk" data-text="seq">🔊 Escuchar otra vez</button>';
const sitQ = (x = fromDeck('d', SITS)) => heardQ({ prompt: canHear() ? '🎧 ¿Qué dices en esta situación? Elige el número' : `${jpHTML(x.q)} ${jpHTML(SAY_WHAT)}`, body: `<div class="lhear"><span class="spic">${x.pic}</span>${canHear() ? againBtn : ''}</div>`, big: '', opts: x.o, entry: null, why: x.why,
  explain: `${jpHTML(x.q)}<br><i>${esc(x.es)}</i><br>→ ${jpHTML(x.o[0])} <i>${esc(x.oEs)}</i>` }, o => sitSeq(x, o));
const muteQ = t => heardQ({ prompt: canHear() ? '🎧 La pregunta y las opciones suenan después. Elige el número' : jpHTML(t.qs[0].q), body: `<div class="lhear">🎧 ${canHear() ? againBtn : textBtn(t)}</div>`, big: '', opts: t.qs[0].o, entry: null, why: esc(t.qs[0].why),
  explain: jpHTML(t.qs[0].q) }, o => textSeq(t, [[t.qs[0].q, o]]));
