'use strict';
// ============================================================
//  SIMULACRO DEL JLPT: examen completo por partes, con tiempo y nota por secciones
//  Los tiempos oficiales y las notas de corte son los publicados en jlpt.jp.
//  El número de preguntas por ejercicio es aproximado y los textos, más cortos: por eso N3–N1 dan aquí menos minutos.
// ============================================================
// ---------- 言い換え: [lo subrayado] // la correcta // tres falsas // explicación ----------
const PARA_TEXT = `
@1
[{昨日|きのう}の {夜|よる}]、テレビを {見|み}ました。 // ゆうべ // けさ // おととい // こんばん // Anoche vi la tele. ゆうべ = la noche de ayer.
この {部屋|へや}は [{暗|くら}いです]。 // {明|あか}るく ないです // {広|ひろ}く ないです // {静|しず}かじゃ ないです // {新|あたら}しく ないです // Esta habitación es oscura = no es luminosa.
[{両親|りょうしん}]は {東京|とうきょう}に います。 // {父|ちち}と {母|はは} // {兄|あに}と {姉|あね} // {祖父|そふ}と {祖母|そぼ} // {弟|おとうと}と {妹|いもうと} // 両親 son el padre y la madre.
この {問題|もんだい}は [やさしいです]。 // {簡単|かんたん}です // {難|むずか}しいです // {面白|おもしろ}いです // {長|なが}いです // Aquí やさしい es «fácil».
[{私|わたし}は {山田|やまだ}さんに {本|ほん}を {貸|か}しました。] // {山田|やまだ}さんは {私|わたし}に {本|ほん}を {借|か}りました。 // {山田|やまだ}さんは {私|わたし}に {本|ほん}を {貸|か}しました。 // {私|わたし}は {山田|やまだ}さんに {本|ほん}を {借|か}りました。 // {私|わたし}は {山田|やまだ}さんに {本|ほん}を もらいました。 // Yo se lo presté (貸す) = Yamada me lo pidió prestado (借りる).
[ここは {出口|でぐち}です。] // ここから {外|そと}に {出|で}ます。 // ここから {中|なか}に {入|はい}ります。 // ここで {切符|きっぷ}を {買|か}います。 // ここで {靴|くつ}を {脱|ぬ}ぎます。 // 出口 es la salida: por aquí se sale.
[あさっては {日曜日|にちようび}です。] // {今日|きょう}は {金曜日|きんようび}です。 // {今日|きょう}は {土曜日|どようび}です。 // {今日|きょう}は {月曜日|げつようび}です。 // {今日|きょう}は {木曜日|もくようび}です。 // あさって es pasado mañana: si será domingo, hoy es viernes.
{私|わたし}は [{果物|くだもの}]が {好|す}きです。 // りんごや バナナ // {肉|にく}や {魚|さかな} // パンや ケーキ // {花|はな}や {鳥|とり} // 果物 es la fruta.
{私|わたし}は {歌|うた}が [{下手|へた}です]。 // {上手|じょうず}じゃ ないです // {好|す}きじゃ ないです // {嫌|きら}いじゃ ないです // {元気|げんき}じゃ ないです // 下手 = no se me da bien. Ojo: que se te dé mal no significa que no te guste.
[{毎晩|まいばん}] {本|ほん}を {読|よ}みます。 // いつも {夜|よる}に // いつも {朝|あさ}に // {時々|ときどき} {夜|よる}に // {時々|ときどき} {昼|ひる}に // 毎晩 = todas las noches, siempre.
@2
[{会議|かいぎ}に {遅|おく}れました。] // {会議|かいぎ}が {始|はじ}まった {後|あと}に {来|き}ました。 // {会議|かいぎ}が {始|はじ}まる {前|まえ}に {来|き}ました。 // {会議|かいぎ}を {休|やす}みました。 // {会議|かいぎ}の {時間|じかん}を {変|か}えました。 // Llegar tarde = llegar cuando ya ha empezado.
この {店|みせ}は [すいて います]。 // {客|きゃく}が {少|すく}ないです // {客|きゃく}が {多|おお}いです // {値段|ねだん}が {安|やす}いです // {料理|りょうり}が おいしいです // すいて いる: hay poca gente. Lo contrario es 混んで いる.
{田中|たなか}さんは {今|いま} [{留守|るす}です]。 // {家|いえ}に いません // {家|いえ}に います // {病気|びょうき}です // {暇|ひま}です // 留守 = no está en casa.
{朝|あさ}ご{飯|はん}は [ほとんど {食|た}べませんでした]。 // {少|すこ}ししか {食|た}べませんでした // たくさん {食|た}べました // {全部|ぜんぶ} {食|た}べました // これから {食|た}べます // ほとんど + negativo = casi nada.
{妹|いもうと}は {母|はは}に [{叱|しか}られました]。 // {怒|おこ}られました // {褒|ほ}められました // {頼|たの}まれました // {呼|よ}ばれました // 叱る y 怒る: reñir. Su madre la riñó.
[{危|あぶ}ない]ですから、{触|さわ}らないで ください。 // {危険|きけん} // {大切|たいせつ} // {熱|あつ}い // {汚|きたな}い // 危険 es la palabra más formal para «peligroso».
{弟|おとうと}は ピアノが [{上手|じょうず}に なりました]。 // うまく なりました // {嫌|きら}いに なりました // {好|す}きに なりました // {必要|ひつよう}に なりました // うまい, además de «rico», es «bueno en algo».
[{先生|せんせい}の {家|いえ}を {訪|たず}ねました。] // {先生|せんせい}の {家|いえ}に {行|い}きました。 // {先生|せんせい}の {家|いえ}を {探|さが}しました。 // {先生|せんせい}の {家|いえ}に {電話|でんわ}しました。 // {先生|せんせい}の {家|いえ}を {出|で}ました。 // 訪ねる es visitar; 尋ねる, que suena igual, es preguntar.
この {機械|きかい}は [{壊|こわ}れて います]。 // {動|うご}きません // とても {新|あたら}しいです // よく {売|う}れて います // {使|つか}い{方|かた}が {簡単|かんたん}です // Está averiada = no funciona.
[{最初|さいしょ}に] {名前|なまえ}を {書|か}いて ください。 // {初|はじ}めに // {最後|さいご}に // もう {一度|いちど} // {後|あと}で // 最初に = 初めに: lo primero de todo.
@3
{駅|えき}で[{偶然|ぐうぜん}]{友達|ともだち}に{会|あ}った。 // たまたま // わざわざ // さっそく // しばしば // Los dos significan «por casualidad».
{昨日|きのう}の{仕事|しごと}は[きつかった]。 // {大変|たいへん}だった // {簡単|かんたん}だった // {楽|たの}しかった // {安全|あんぜん}だった // きつい, dicho de un trabajo, es «duro».
{彼|かれ}は[おしゃべりだ]。 // よく{話|はな}す // よく{食|た}べる // よく{働|はたら}く // よく{眠|ねむ}る // おしゃべり: charlatán, que habla mucho.
{出発|しゅっぱつ}まで[およそ]{一時間|いちじかん}ある。 // だいたい // ちょうど // たった // まだ // およそ = だいたい: aproximadamente.
この{商品|しょうひん}には[{欠点|けってん}]がある。 // よくないところ // {特別|とくべつ}なところ // {便利|べんり}なところ // {似|に}ているところ // 欠点: defecto, punto débil.
{会議|かいぎ}の{資料|しりょう}を[{見直|みなお}した]。 // もう{一度|いちど}{確|たし}かめた // {急|いそ}いで{作|つく}った // {全部|ぜんぶ}{捨|す}てた // {初|はじ}めて{読|よ}んだ // 見直す: volver a mirar para corregir.
[いきなり]{雨|あめ}が{降|ふ}り{出|だ}した。 // {突然|とつぜん} // ようやく // {少|すこ}しずつ // {予想|よそう}どおり // いきなり = 突然: de repente.
{彼女|かのじょ}の{話|はなし}に[{感心|かんしん}した]。 // すばらしいと{思|おも}った // おかしいと{思|おも}った // {長|なが}すぎると{思|おも}った // {悲|かな}しいと{思|おも}った // 感心する: admirarse. No lo confundas con 関心, interés.
{遊園地|ゆうえんち}は[{混雑|こんざつ}していた]。 // {人|ひと}でいっぱいだった // {人|ひと}がいなかった // {休|やす}みだった // とても{広|ひろ}かった // 混雑: aglomeración.
{彼|かれ}は{約束|やくそく}を[{破|やぶ}った]。 // {守|まも}らなかった // {忘|わす}れなかった // {変|か}えなかった // {断|ことわ}らなかった // 約束を破る ↔ 約束を守る: romper y cumplir una promesa.
@4
{彼|かれ}の{説明|せつめい}は[あいまいだった]。 // はっきりしていなかった // とても{長|なが}かった // わかりやすかった // {間違|まちが}っていた // あいまい: vago, poco claro. No es lo mismo que equivocado.
[たびたび]{注意|ちゅうい}したが、{直|なお}らなかった。 // {何度|なんど}も // {一度|いちど}だけ // {厳|きび}しく // {後|あと}から // たびたび = 何度も: repetidas veces.
{資金|しきん}{不足|ふそく}で{計画|けいかく}を[{断念|だんねん}した]。 // あきらめた // {始|はじ}めた // {変更|へんこう}した // {発表|はっぴょう}した // 断念する: desistir, renunciar.
[わずかな]{差|さ}で{勝|か}った。 // {少|すこ}しの // {大|おお}きな // {予想|よそう}{外|がい}の // いつもの // わずか: escaso, mínimo.
{作業|さぎょう}は[{順調|じゅんちょう}に]{進|すす}んでいる。 // {問題|もんだい}なく // {少|すこ}しずつ // {急|いそ}いで // {交代|こうたい}で // 順調: que va bien, sin contratiempos.
{店員|てんいん}の{態度|たいど}に[{腹|はら}を{立|た}てた]。 // {怒|おこ}った // {驚|おどろ}いた // {感動|かんどう}した // {安心|あんしん}した // 腹を立てる / {腹|はら}が立つ: enfadarse.
{彼|かれ}は[やむを{得|え}ず]{欠席|けっせき}した。 // {仕方|しかた}なく // {黙|だま}って // うっかり // わざと // やむを得ず: sin otro remedio.
{資料|しりょう}に[ざっと]{目|め}を{通|とお}した。 // {大|おお}まかに // {丁寧|ていねい}に // {何度|なんど}も // {最後|さいご}に // ざっと: por encima, a grandes rasgos.
{値上|ねあ}げは[{避|さ}けられない]。 // どうしても{防|ふせ}げない // まだ{決|き}まっていない // {許|ゆる}されない // {必要|ひつよう}ない // No se puede evitar: ocurrirá se haga lo que se haga.
{二人|ふたり}の{意見|いけん}は[{一致|いっち}した]。 // {同|おな}じだった // {違|ちが}っていた // {変|か}わった // {採用|さいよう}された // 一致する: coincidir.
@5
{交渉|こうしょう}は[{難航|なんこう}している]。 // なかなか{進|すす}まない // もうすぐ{終|お}わる // {順調|じゅんちょう}に{進|すす}んでいる // まだ{始|はじ}まっていない // 難航: avanzar con dificultad, como un barco con mal tiempo.
{彼|かれ}は{提案|ていあん}に[おおむね]{賛成|さんせい}だ。 // だいたい // {完全|かんぜん}に // {表向|おもてむ}きは // {意外|いがい}にも // おおむね: en líneas generales.
それは[ありふれた]{話|はなし}だ。 // どこにでもある // とても{珍|めずら}しい // {信|しん}じられない // {昔|むかし}から{伝|つた}わる // ありふれた: corriente, muy visto.
{活動|かつどう}の{資金|しきん}が[{底|そこ}をついた]。 // なくなった // {十分|じゅうぶん}{集|あつ}まった // {減|へ}り{始|はじ}めた // {戻|もど}ってきた // 底をつく: tocar fondo, agotarse del todo.
{大臣|だいじん}は{発言|はつげん}を[{撤回|てっかい}した]。 // {取|と}り{消|け}した // {繰|く}り{返|かえ}した // {記録|きろく}した // {強調|きょうちょう}した // 撤回: retirar lo dicho.
{欠席|けっせき}の{場合|ばあい}は[あらかじめ]{連絡|れんらく}してください。 // {前|まえ}もって // {改|あらた}めて // {直接|ちょくせつ} // {手|て}{短|みじか}に // あらかじめ = 前もって: de antemano.
{新人|しんじん}の{仕事|しごと}ぶりに[{舌|した}を{巻|ま}いた]。 // ひどく{感心|かんしん}した // がっかりした // {腹|はら}が{立|た}った // {不安|ふあん}になった // 舌を巻く: quedarse sin palabras de pura admiración.
{事|じ}{件|けん}の{真相|しんそう}は[うやむやに]なった。 // あいまいに // {明|あき}らかに // {複雑|ふくざつ}に // {話題|わだい}に // うやむや: sin aclarar, en el aire.
{彼|かれ}は[しぶしぶ]{引|ひ}き{受|う}けた。 // いやいや // {喜|よろこ}んで // すぐに // {無断|むだん}で // しぶしぶ = いやいや: de mala gana.
{彼|かれ}の{主張|しゅちょう}は[{筋|すじ}が{通|とお}っている]。 // {論理的|ろんりてき}だ // {感情的|かんじょうてき}だ // {一方的|いっぽうてき}だ // {時代|じだい}{遅|おく}れだ // 筋が{通|とお}る: ser coherente, tener lógica.
`;
// ---------- 用法: palabra // español // frase correcta // tres mal usadas // explicación ----------
const USO_TEXT = `
@2
{似合|にあ}う // sentar bien (la ropa) // その {帽子|ぼうし}、よく {似合|にあ}いますね。 // {走|はし}って、{電車|でんしゃ}の {時間|じかん}に {似合|にあ}いました。 // {兄|あに}と {私|わたし}は {顔|かお}が {似合|にあ}って います。 // {計算|けいさん}の {答|こた}えが {似合|にあ}いました。 // Ropa, colores, peinado. Las otras piden 間に合う, 似て いる y 合う.
{拾|ひろ}う // recoger del suelo // {道|みち}で {財布|さいふ}を {拾|ひろ}いました。 // {寝|ね}る {前|まえ}に {薬|くすり}を {拾|ひろ}いました。 // {友達|ともだち}に {手紙|てがみ}を {拾|ひろ}いました。 // {図書館|としょかん}で {本|ほん}を {二週間|にしゅうかん} {拾|ひろ}いました。 // Las otras piden 飲む, もらう y 借りる.
{育|そだ}てる // criar, cultivar // {母|はは}は {庭|にわ}で {野菜|やさい}を {育|そだ}てて います。 // {毎日|まいにち} {部屋|へや}を きれいに {育|そだ}てて います。 // {駅|えき}の {前|まえ}に ビルを {育|そだ}てて います。 // コーヒーに {砂糖|さとう}を {育|そだ}てて います。 // Personas, animales y plantas. Las otras piden 掃除する, 建てる e 入れる.
{厳|きび}しい // severo, estricto // {父|ちち}は {時間|じかん}に とても {厳|きび}しいです。 // この かばんは {厳|きび}しくて、{持|も}てません。 // {頭|あたま}が {厳|きび}しいから、{学校|がっこう}を {休|やす}みます。 // この スープは {砂糖|さとう}を {入|い}れたから、{厳|きび}しいです。 // Las otras piden 重い, 痛い y 甘い.
{遠慮|えんりょ} // reparo, cortarse // {遠慮|えんりょ}しないで、たくさん {食|た}べて ください。 // {分|わ}からない {言葉|ことば}を {辞書|じしょ}で {遠慮|えんりょ}しました。 // {会議|かいぎ}の {時間|じかん}を {三時|さんじ}に {遠慮|えんりょ}しました。 // {旅行|りょこう}の {荷物|にもつ}を かばんに {遠慮|えんりょ}しました。 // 遠慮しないで: «sin cumplidos». Las otras piden 調べる, 変える e 入れる.
{決|けっ}して // nunca, de ningún modo // うそは {決|けっ}して つきません。 // {明日|あした}は {決|けっ}して {晴|は}れるでしょう。 // {決|けっ}して {一度|いちど} {京都|きょうと}へ {行|い}きたいです。 // この {本|ほん}は {決|けっ}して {面白|おもしろ}かったです。 // 決して siempre va con negativo. Las otras piden きっと, ぜひ y とても.
@3
{発生|はっせい} // producirse (algo malo) // {夜中|よなか}に{大|おお}きな{事故|じこ}が{発生|はっせい}した。 // {来月|らいげつ}、{姉|あね}に{赤|あか}ちゃんが{発生|はっせい}する。 // {春|はる}になって、{庭|にわ}に{桜|さくら}の{花|はな}が{発生|はっせい}した。 // {駅前|えきまえ}に{新|あたら}しいレストランが{発生|はっせい}した。 // Accidentes, problemas, tifones. Las otras piden 生まれる, 咲く y できる.
{身|み}につける // adquirir (una habilidad) // {留学|りゅうがく}して、{英語|えいご}を{身|み}につけた。 // {壁|かべ}に{大|おお}きな{絵|え}を{身|み}につけた。 // {暗|くら}いので、{電気|でんき}を{身|み}につけた。 // {駅|えき}まで{友達|ともだち}を{身|み}につけた。 // También se dice de la ropa que se lleva puesta. Las otras piden かける, つける y 送る.
せっかく // con lo que ha costado // せっかく{作|つく}ったのに、だれも{食|た}べてくれなかった。 // {雨|あめ}がせっかく{降|ふ}りそうだ。 // {彼|かれ}はせっかく{約束|やくそく}を{忘|わす}れる。 // パーティーにはせっかく{三人|さんにん}しか{来|こ}なかった。 // Un esfuerzo o una ocasión que se desaprovecha. Las otras piden 今にも, いつも y たった.
{縮|ちぢ}む // encoger // {洗濯|せんたく}したら、セーターが{縮|ちぢ}んでしまった。 // {薬|くすり}を{飲|の}んだら、{熱|ねつ}が{縮|ちぢ}んだ。 // {会議|かいぎ}に{出|で}る{人|ひと}が{三人|さんにん}{縮|ちぢ}んだ。 // {夏|なつ}になって、{野菜|やさい}の{値段|ねだん}が{縮|ちぢ}んだ。 // Algo se hace más pequeño o corto. Las otras piden 下がる y 減る.
{活発|かっぱつ} // activo, animado // {会議|かいぎ}では{活発|かっぱつ}に{意見|いけん}が{出|だ}された。 // この{包丁|ほうちょう}は{活発|かっぱつ}で、よく{切|き}れる。 // このスープは{活発|かっぱつ}な{味|あじ}がする。 // {店|みせ}で{活発|かっぱつ}な{値段|ねだん}の{服|ふく}を{買|か}った。 // Personas, debates, intercambios. No sirve para objetos, sabores ni precios.
{引|ひ}き{受|う}ける // hacerse cargo de // {頼|たの}まれて、{司会|しかい}を{引|ひ}き{受|う}けることにした。 // {風邪|かぜ}を{引|ひ}き{受|う}けて、{三日|みっか}も{休|やす}んだ。 // {来週|らいしゅう}、{大学|だいがく}の{入学|にゅうがく}{試験|しけん}を{引|ひ}き{受|う}ける。 // {誕生日|たんじょうび}に{友達|ともだち}からプレゼントを{引|ひ}き{受|う}けた。 // Aceptar un encargo. Las otras piden 引く, 受ける y もらう.
@4
きっかけ // lo que da pie a algo // {旅行|りょこう}で{見|み}た{祭|まつ}りをきっかけに、{太鼓|たいこ}を{習|なら}い{始|はじ}めた。 // {駅|えき}のきっかけで{友人|ゆうじん}と{待|ま}ち{合|あ}わせた。 // {説明書|せつめいしょ}のきっかけどおりに{棚|たな}を{組|く}み{立|た}てた。 // {重|おも}い{荷物|にもつ}のきっかけを{両手|りょうて}で{持|も}った。 // La ocasión que hace empezar algo: Aをきっかけに.
{今|いま}にも // a punto de // {空|そら}が{暗|くら}く、{今|いま}にも{雨|あめ}が{降|ふ}り{出|だ}しそうだ。 // {今|いま}にも{出発|しゅっぱつ}すれば、まだ{間|ま}に{合|あ}う。 // この{村|むら}には{今|いま}にも{古|ふる}い{習慣|しゅうかん}が{残|のこ}っている。 // {今|いま}にも{一度|いちど}お{電話|でんわ}ください。 // Casi siempre 今にも〜そうだ. Las otras piden 今すぐ, 今でも y ぜひ.
{打|う}ち{消|け}す // desmentir // {社長|しゃちょう}は{辞任|じにん}のうわさを{打|う}ち{消|け}した。 // {寝|ね}る{前|まえ}に{部屋|へや}の{電気|でんき}を{打|う}ち{消|け}した。 // {黒板|こくばん}の{字|じ}をきれいに{打|う}ち{消|け}した。 // {水|みず}をかけてたき{火|び}を{打|う}ち{消|け}した。 // Negar un rumor o anular un efecto. Para luces, letras y fuego basta con 消す.
{手軽|てがる} // fácil, sin complicaciones // {電子|でんし}レンジで{手軽|てがる}に{作|つく}れる{料理|りょうり}を{教|おそ}わった。 // {本|ほん}を{出|だ}したら、かばんが{手軽|てがる}になった。 // {熱|ねつ}が{手軽|てがる}だったので、{会社|かいしゃ}へ{行|い}った。 // {会議|かいぎ}が{手軽|てがる}で、{三時間|さんじかん}もかかった。 // Que no da trabajo. Para el peso o la fiebre se usa 軽い.
せめて // al menos // {忙|いそが}しくても、せめて{日曜日|にちようび}ぐらいは{休|やす}みたい。 // {祭|まつ}りにはせめて{一万人|いちまんにん}も{集|あつ}まった。 // せめて{努力|どりょく}したので、{合格|ごうかく}できた。 // {約束|やくそく}したのに、せめて{彼|かれ}は{来|こ}なかった。 // Pide lo mínimo aceptable: せめて〜ぐらい / だけでも.
{普及|ふきゅう} // difundirse, generalizarse // {携帯|けいたい}{電話|でんわ}は{短|みじか}い{期間|きかん}で{社会|しゃかい}に{普及|ふきゅう}した。 // {火|ひ}が{隣|となり}の{家|いえ}に{普及|ふきゅう}した。 // {打|う}った{足|あし}の{痛|いた}みが{普及|ふきゅう}した。 // コップの{水|みず}が{床|ゆか}に{普及|ふきゅう}した。 // Productos, técnicas y costumbres que pasan a usar muchos.
@5
{没頭|ぼっとう} // entregarse por completo // {彼|かれ}は{寝|ね}る{間|ま}も{惜|お}しんで{研究|けんきゅう}に{没頭|ぼっとう}している。 // {大雨|おおあめ}で{道路|どうろ}が{水|みず}に{没頭|ぼっとう}した。 // {会議|かいぎ}の{開始|かいし}{時間|じかん}に{没頭|ぼっとう}して{叱|しか}られた。 // {友人|ゆうじん}の{結婚|けっこん}に{没頭|ぼっとう}してお{祝|いわ}いを{贈|おく}った。 // Volcarse en una actividad. Para hundirse en el agua, 水没する.
{委|ゆだ}ねる // confiar, dejar en manos de // {最終的|さいしゅうてき}な{判断|はんだん}は{委員会|いいんかい}に{委|ゆだ}ねられた。 // {引|ひ}き{出|だ}しに{鍵|かぎ}を{委|ゆだ}ねて{出|で}かけた。 // {疲|つか}れたので、{早|はや}めに{布団|ふとん}を{委|ゆだ}ねた。 // {窓口|まどぐち}で{切符|きっぷ}を{委|ゆだ}ねて{特急|とっきゅう}に{乗|の}った。 // Se confían decisiones, poderes o responsabilidades, no objetos.
{円滑|えんかつ} // fluido, sin roces // {両社|りょうしゃ}の{協力|きょうりょく}で、{事業|じぎょう}は{円滑|えんかつ}に{進|すす}んでいる。 // {雪|ゆき}で{道|みち}が{円滑|えんかつ}なので、{転|ころ}ばないように{歩|ある}いた。 // {円滑|えんかつ}な{皿|さら}に{料理|りょうり}を{盛|も}りつけた。 // この{布|ぬの}は{手触|てざわ}りが{円滑|えんかつ}で{気持|きも}ちがいい。 // Asuntos y relaciones que marchan. Para superficies: 滑りやすい, 丸い, 滑らか.
もっぱら // casi exclusivamente // {休日|きゅうじつ}はもっぱら{庭|にわ}の{手入|てい}れをして{過|す}ごす。 // {彼|かれ}はもっぱら{昨日|きのう}、{日本|にほん}に{着|つ}いた。 // もっぱらお{時間|じかん}があれば、お{立|た}ち{寄|よ}りください。 // この{絵|え}はもっぱら{本物|ほんもの}のように{見|み}える。 // Dedicarse solo a una cosa. Las otras piden ちょうど, もし y まるで.
{見合|みあ}わせる // aplazar, suspender // {台風|たいふう}の{接近|せっきん}に{伴|ともな}い、{出発|しゅっぱつ}を{見合|みあ}わせた。 // {鏡|かがみ}を{見合|みあ}わせながら{髪|かみ}を{整|ととの}えた。 // {窓|まど}から{美|うつく}しい{山|やま}が{見合|みあ}わせる{部屋|へや}に{泊|と}まった。 // {落|お}とした{財布|さいふ}を{草|くさ}の{中|なか}でやっと{見合|みあ}わせた。 // Muy de megafonía: 運転を見合わせております. También 顔を見合わせる, mirarse el uno al otro.
{心当|こころあ}たり // idea, indicio // この{傘|かさ}の{持|も}ち{主|ぬし}に{心当|こころあ}たりがあれば、お{知|し}らせください。 // {彼|かれ}の{親切|しんせつ}な{心当|こころあ}たりに{感謝|かんしゃ}している。 // {旅行|りょこう}の{心当|こころあ}たりを{早|はや}めに{整|ととの}えた。 // {試験|しけん}に{備|そな}えて、{毎日|まいにち}{心当|こころあ}たりを{続|つづ}けている。 // 心当たりがある: tener una idea de quién o qué puede ser.
`;
// ---------- 文章の文法: #título // español; el texto, con ①②③④; y cuatro ?opciones (primero la correcta) // explicación ----------
const HUECOS_TEXT = `
@1
#{私|わたし}の {町|まち} // Mi pueblo
{私|わたし}の {町|まち}は {海|うみ}の {近|ちか}くに あります。{小|ちい}さいです①、とても きれいです。
{駅|えき}の {前|まえ}に {大|おお}きい スーパーが あります。②、そこで {母|はは}と {買|か}い{物|もの}を します。
{昨日|きのう}は {父|ちち}と {海|うみ}へ {行|い}きました。{風|かぜ}が {強|つよ}かったから、③。
それで、{海|うみ}の {近|ちか}くの {店|みせ}で お{茶|ちゃ}を {飲|の}みました。{来週|らいしゅう}も {海|うみ}へ④。
?が // から // まで // を // «Es pequeño, pero muy bonito»: が une dos ideas que contrastan.
?いつも // {誰|だれ}も // あまり // {昨日|きのう} // します habla de una costumbre: いつも. あまり y 誰も piden negativo.
?{泳|およ}ぎませんでした // {泳|およ}ぎました // {泳|およ}いで ください // {泳|およ}ぎましょう // Hacía viento, así que no nadaron.
?{行|い}きたいです // {行|い}きました // {行|い}きませんでした // {行|い}って いました // 来週: solo cabe un plan o un deseo.
#{友達|ともだち}の {誕生日|たんじょうび} // El cumpleaños de una amiga
{明日|あした}は ユミさんの {誕生日|たんじょうび}です。ユミさんは ケーキが {大好|だいす}きです①、{私|わたし}が {作|つく}ります。
ケーキを {作|つく}る②、スーパーで {卵|たまご}と {果物|くだもの}を {買|か}います。
ユミさんは いちごが いちばん {好|す}きですが、{今|いま}は③ ありません。だから、りんごを {使|つか}います。
パーティーは {六時|ろくじ}からです。みなさんも④。
?から // まで // より // でも // La razón va delante de から.
?{前|まえ}に // {後|あと}で // ながら // まで // Verbo en diccionario + 前に: «antes de».
?あまり // とても // もっと // たくさん // あまり + negativo: «no hay mucho».
?{来|き}て ください // {来|き}ました // {来|き}ませんでした // {来|き}て いました // Es una invitación.
@2
#パン{屋|や}の アルバイト // Trabajo en una panadería
{先月|せんげつ}から、{駅|えき}の {近|ちか}くの パン{屋|や}で アルバイトを して います。{朝|あさ}が {早|はや}いので、{毎日|まいにち} {五時|ごじ}に①。
{初|はじ}めは {仕事|しごと}が②、{何度|なんど}も {店長|てんちょう}に {注意|ちゅうい}されました。
でも、{店長|てんちょう}は いつも {優|やさ}しく {教|おし}えて③。
{今|いま}では、{一人|ひとり}で パンを {焼|や}く④。
?{起|お}きなければ なりません // {起|お}きては いけません // {起|お}きなくても いいです // {起|お}きた ことが ありません // Obligación: 〜なければ なりません.
?{覚|おぼ}えられなくて // {覚|おぼ}えやすくて // {覚|おぼ}えたので // {覚|おぼ}えながら // «No conseguía aprendérmelo y…»: causa en forma て.
?くれました // あげました // もらいました // やりました // El jefe hace el favor y yo lo recibo: 店長は … くれました.
?ことが できます // つもりでした // ところでした // はずが ありません // 今では: ahora ya soy capaz.
#{図書館|としょかん}の お{知|し}らせ // Aviso de la biblioteca
{図書館|としょかん}は {来週|らいしゅう}の {月曜日|げつようび}から {金曜日|きんようび}① {休|やす}みです。その {間|あいだ}は、{本|ほん}を {借|か}りる ことが できません。
{本|ほん}を② {人|ひと}は、{入口|いりぐち}の {横|よこ}に ある {箱|はこ}に {入|い}れて ください。
でも、CDは {箱|はこ}に③。{割|わ}れるかもしれないからです。
{新|あたら}しく なった {図書館|としょかん}は、{前|まえ}より {広|ひろ}く④。ぜひ {来|き}て ください。
?まで // までに // だけ // でも // まで: hasta el viernes, sin interrupción. までに sería «antes de».
?{返|かえ}したい // {返|かえ}した // {返|かえ}された // {返|かえ}さない // Quien quiera devolver un libro.
?{入|い}れないで ください // {入|い}れて おきます // {入|い}れても いいです // {入|い}れた ほうが いいです // El CD podría romperse: es una prohibición.
?なります // します // あります // {見|み}ます // Adjetivo en 〜く + なる: volverse.
@3
#{朝|あさ}の{散歩|さんぽ} // El paseo de la mañana
{健康|けんこう}のために、{毎朝|まいあさ}{散歩|さんぽ}をすることにした。{最初|さいしょ}の{一週間|いっしゅうかん}は、{眠|ねむ}くて①。
②、{十日|とおか}ほどたつと、{目覚|めざ}まし{時計|とけい}が{鳴|な}る{前|まえ}に{目|め}が{覚|さ}めるようになった。
{歩|ある}いていると、{車|くるま}に{乗|の}っていた③{気|き}づかなかった{小|ちい}さな{花|はな}や{店|みせ}が{目|め}に{入|はい}る。
{今|いま}では、{雨|あめ}で{散歩|さんぽ}に{行|い}けない{日|ひ}は、{何|なに}か{忘|わす}れ{物|もの}をした④{気|き}がする。
?たまらなかった // はずがなかった // わけではなかった // かまわなかった // 〜てたまらない: insoportablemente.
?ところが // たとえば // なぜなら // つまり // Lo que sigue es lo contrario de lo esperado.
?ときには // ために // とおりに // かわりに // «Cuando iba en coche no me fijaba».
?ような // らしい // そうな // みたいに // 〜ような気がする: tener la sensación de que.
#ごみの{分|わ}け{方|かた} // Separar la basura
{日本|にほん}に{来|き}て{驚|おどろ}いたこと①は、ごみの{分|わ}け{方|かた}だ。
{燃|も}えるごみと{燃|も}えないごみだけでなく、{紙|かみ}や{瓶|びん}②{別々|べつべつ}に{出|だ}さなければならない。
{最初|さいしょ}は{面倒|めんどう}だと③が、{今|いま}は{違|ちが}う。
{分|わ}けたごみがもう{一度|いちど}{資源|しげん}として{使|つか}われる④、{考|かんが}えが{変|か}わった。
?の{一|ひと}つ // ばかり // だけ // ほど // «Una de las cosas que me sorprendieron».
?まで // しか // ほど // より // まで: «hasta el papel y las botellas». しか pediría negativo.
?{思|おも}っていた // {思|おも}われる // {思|おも}いたい // {思|おも}おう // 最初は … が、今は: lo que pensaba antes.
?ことを{知|し}って // ことができて // ように{頼|たの}んで // つもりで // Al enterarse de eso cambió de opinión.
@4
#{検索|けんさく}と{知識|ちしき} // Buscar no es saber
インターネットのおかげで、{知|し}りたいことはすぐに{調|しら}べられるようになった。
①、{便利|べんり}になった②、{知識|ちしき}が{増|ふ}えたとは{限|かぎ}らない。
{検索|けんさく}して{得|え}た{答|こた}えは、すぐに{忘|わす}れてしまうことが{多|おお}い。
{自分|じぶん}で{考|かんが}え、{迷|まよ}った③たどり{着|つ}いた{答|こた}え④が、{本当|ほんとう}に{身|み}につくのではないだろうか。
?とはいえ // したがって // すなわち // そのうえ // Matiza lo anterior: «dicho esto».
?からといって // からには // ばかりに // だけあって // 〜からといって … とは限らない: que A no significa que B.
?{末|すえ}に // うちに // とたんに // {以上|いじょう} // 〜た末に: después de mucho darle vueltas.
?こそ // さえ // しか // ほど // こそ destaca: «esa respuesta, y no otra».
#{駅前|えきまえ}の{本屋|ほんや} // La librería de la estación
{駅前|えきまえ}の{小|ちい}さな{本屋|ほんや}が、{来月|らいげつ}で{店|みせ}を{閉|し}める①。
{大型|おおがた}{書店|しょてん}やネット{販売|はんばい}に{客|きゃく}を{奪|うば}われ、もう{続|つづ}け②という。
{子|こ}どものころ、{私|わたし}はあの{店|みせ}で{初|はじ}めて{自分|じぶん}の{小遣|こづか}いで{本|ほん}を{買|か}った。
{店主|てんしゅ}は{本|ほん}に{詳|くわ}しい③、{客|きゃく}の{好|この}みまで{覚|おぼ}えていた。{店|みせ}がなくなるのは、{寂|さび}しい④。
?ことになった // ことはない // ことにすぎない // ものではない // 〜ことになった: una decisión ya tomada, contada como hecho.
?ようがなくなった // がちになった // きれるようになった // つつあるところだ // Raíz + ようがない: no hay manera de.
?だけでなく // どころか // くせに // あまり // «No solo sabía de libros, sino que…».
?かぎりだ // にすぎない // わけがない // ものか // Sentimiento + かぎりだ: «es de lo más triste».
@5
#{沈黙|ちんもく}の{価値|かち} // El valor del silencio
{会議|かいぎ}で{誰|だれ}も{発言|はつげん}しない{時間|じかん}が{続|つづ}くと、{不安|ふあん}になって{口|くち}を{開|ひら}いてしまう{人|ひと}は{少|すく}なくない。
①、{沈黙|ちんもく}は{必|かなら}ずしも{無意味|むいみ}②。
むしろ、{考|かんが}えを{深|ふか}めるための{時間|じかん}③べきだろう。
{結論|けつろん}を{急|いそ}ぐ④、{相手|あいて}の{真意|しんい}を{見落|みお}としては{元|もと}も{子|こ}もない。
?だが // だから // ちなみに // すなわち // Lo que sigue contradice esa reacción.
?とは{限|かぎ}らない // に{違|ちが}いない // に{決|き}まっている // にほかならない // 必ずしも pide negativo: 必ずしも〜とは限らない.
?と{捉|とら}える // と{疑|うたが}う // を{失|うしな}う // を{省|はぶ}く // むしろ: más bien hay que verlo como tiempo para pensar.
?あまり // かたわら // ともなく // までもなく // 〜あまり: de tanto…, con malas consecuencias.
#{伝統|でんとう}を{守|まも}るということ // Qué es conservar una tradición
{後継者|こうけいしゃ}{不足|ふそく}に{悩|なや}む{工芸|こうげい}は{多|おお}い。ある{職人|しょくにん}は、{伝統|でんとう}とは{形|かたち}をそのまま{残|のこ}すこと①、{時代|じだい}に{合|あ}わせて{変|か}え{続|つづ}けることだと{語|かた}る。
{実際|じっさい}、{彼|かれ}の{工房|こうぼう}では、{若|わか}い{世代|せだい}の{生活|せいかつ}に②{器|うつわ}が{次々|つぎつぎ}と{生|う}み{出|だ}されている。
{材料|ざいりょう}の{入手|にゅうしゅ}が{難|むずか}しくなった{今|いま}、{昔|むかし}ながらの{製|せい}{法|ほう}にこだわってばかりは③。
{変|か}わることを{恐|おそ}れていては、{守|まも}れるものも{守|まも}れ④。
?ではなく // をよそに // はおろか // ともなると // A ではなく B だ: no es A, sino B.
?{即|そく}した // {反|はん}した // {先立|さきだ}つ // かこつけた // 〜に即した: acorde con.
?いられない // やまない // ならない // すまない // 〜てばかりはいられない: uno no puede limitarse a.
?なくなってしまう // るようになる // ば{幸|さいわ}いだ // てしかるべきだ // Por miedo a cambiar se acaba perdiendo también lo que se podía salvar.
`;
const simLoad = (src, f) => { const out = []; let lvl = 1; for (const l of src.trim().split('\n')) { if (l[0] === '@') lvl = +l.slice(1); else f(out, l.split(' // '), lvl, l); } return out; };
const PARAS = simLoad(PARA_TEXT, (o, p, lvl) => o.push({ lvl, q: p[0], o: p.slice(1, 5), why: p[5] }));
const USOS = simLoad(USO_TEXT, (o, p, lvl) => o.push({ lvl, w: p[0], es: p[1], o: p.slice(2, 6), why: p[6] }));
const HUECOS = simLoad(HUECOS_TEXT, (o, p, lvl, l) => {
  if (l[0] === '#') o.push({ lvl, title: p[0].slice(1), es: p[1], ls: [], qs: [] });
  else if (l[0] === '?') o.at(-1).qs.push({ o: [p[0].slice(1), ...p.slice(1, 4)], why: p[4] });
  else o.at(-1).ls.push(l);
});

// ---------- El examen de cada nivel ----------
// partes: [nombre, minutos aquí, minutos oficiales, [[ejercicio, cuántos]…]]; en L y E: [textos cortos, textos largos]
const V_ = '文字・語彙 Vocabulario y kanji', G_ = '文法・読解 Gramática y lectura', T_ = '言語知識・読解 Vocabulario, gramática y lectura', E_ = '聴解 Escucha';
const SIMS = {
  1: { pass: 80, parts: [[V_, 20, 20, [['read', 7], ['orto', 5], ['ctx', 6], ['para', 3]]], [G_, 40, 40, [['form', 9], ['star', 4], ['cloze', 1], ['L', 2, 1]]], [E_, 0, 30, [['E', 5, 2], ['resp', 7]]]] },
  2: { pass: 90, parts: [[V_, 25, 25, [['read', 7], ['orto', 5], ['ctx', 8], ['para', 4], ['uso', 4]]], [G_, 55, 55, [['form', 13], ['star', 4], ['cloze', 1], ['L', 3, 1]]], [E_, 0, 35, [['E', 5, 2], ['resp', 8]]]] },
  3: { pass: 95, parts: [[V_, 30, 30, [['read', 8], ['orto', 6], ['ctx', 11], ['para', 5], ['uso', 5]]], [G_, 60, 70, [['form', 13], ['star', 5], ['cloze', 1], ['L', 4, 2]]], [E_, 0, 40, [['E', 5, 2], ['resp', 9]]]] },
  4: { pass: 90, parts: [[T_, 80, 105, [['read', 5], ['orto', 5], ['ctx', 7], ['para', 5], ['uso', 5], ['form', 12], ['star', 5], ['cloze', 1], ['L', 4, 2]]], [E_, 0, 50, [['E', 6, 2], ['resp', 11]]]] },
  5: { pass: 100, parts: [[T_, 80, 110, [['read', 6], ['ctx', 7], ['para', 6], ['uso', 6], ['form', 10], ['star', 5], ['cloze', 1], ['L', 5, 2]]], [E_, 0, 55, [['E', 6, 2], ['resp', 11]]]] },
};
// ejercicio: [nombre, enunciado, bloque de la nota, qué practicar]
const SIMT = {
  read: ['漢字読み · Leer kanji', '¿Cómo se lee lo subrayado?', 'len', 'Practicar → Repasar, y la pestaña de kanji del Diccionario'],
  orto: ['表記 · Escribir en kanji', '¿Cómo se escribe lo subrayado?', 'len', 'la pestaña de kanji del Diccionario'],
  ctx: ['文脈規定 · Vocabulario en contexto', '¿Qué palabra va en el hueco?', 'len', 'Practicar → Repasar'],
  para: ['言い換え類義 · Decirlo de otra manera', '¿Qué opción significa casi lo mismo?', 'len', 'Practicar → Repasar'],
  uso: ['用法 · Uso de palabras', '¿En qué frase está bien usada?', 'len', 'Practicar → Matices'],
  form: ['文法形式 · Gramática', '¿Qué va en el hueco?', 'len', 'Practicar → Matices, y la gramática del Diccionario'],
  star: ['文の組み立て · La estrella ★', '¿Qué va en la ★?', 'len', 'Practicar → La estrella ★ y Ordenar frases'],
  cloze: ['文章の文法 · Texto con huecos', '¿Qué va en cada hueco?', 'len', 'Practicar → Matices'],
  L: ['読解 · Lectura', '', 'lec', 'Practicar → Lectura y escucha'],
  E: ['聴解 · Diálogos', '', 'esc', 'Practicar → Lectura y escucha'],
  resp: ['即時応答 · Respuesta rápida', '¿Qué contestas?', 'esc', 'Practicar → Respuesta rápida'],
};
const SIM_KEY = 'kotoba-sim';
const simGet = () => { try { return JSON.parse(localStorage.getItem(SIM_KEY)); } catch (e) { return null; } };
const simPut = st => { try { localStorage.setItem(SIM_KEY, JSON.stringify(st)); } catch (e) { } };
// las ayudas de lectura son las del examen, no las de Opciones: furigana solo en N5 y N4
const simJP = (t, furi) => String(t).replace(RUBY_RE, furi ? '<ruby>$1<rt>$2</rt></ruby>' : '$1');
const uline = t => `<u>${t}</u>`;

// ---------- Preguntas ----------
// Se guardan con su {kanji|kana} sin convertir y ya barajadas, para poder cerrar el juego y seguir otro día.
const simItem = (p, b, o, ex, id) => { const idx = shuffle(o.map((_, i) => i)); return { p, b, o: idx.map(i => o[i]), a: idx.indexOf(0), ex, id }; };
const KJ_WORD = /^([一-龯々]+)([ぁ-ん]*)$/;
// la palabra tal cual dentro de su frase de ejemplo: [antes, kanji, lectura, okurigana, después]
function inExample(e) {
  const m = !e.lent && e.ex && e.exEs && e.jp.match(KJ_WORD); if (!m || !e.kana.endsWith(m[2])) return null;
  const r = e.kana.slice(0, e.kana.length - m[2].length), s = `{${m[1]}|${r}}${m[2]}`, i = e.ex.indexOf(s);
  if (!r || i < 0) return null;
  const pre = e.ex.slice(0, i), post = e.ex.slice(i + s.length);
  if (/[}一-龯々]$/.test(pre) || /^[{一-龯々]/.test(post)) return null;       // forma parte de otra palabra más larga
  return [pre, m[1], r, m[2], post];
}
// lecturas falsas pero verosímiles, como las del examen: vocal larga o corta, con o sin ゛, con o sin っ
const DAKU = { か: 'が', き: 'ぎ', く: 'ぐ', け: 'げ', こ: 'ご', さ: 'ざ', し: 'じ', す: 'ず', せ: 'ぜ', そ: 'ぞ', た: 'だ', て: 'で', と: 'ど', は: 'ば', ひ: 'び', ふ: 'ぶ', へ: 'べ', ほ: 'ぼ' };
const UNDAKU = Object.fromEntries(Object.entries(DAKU).map(x => x.reverse()));
function falseReadings(r) {
  const out = new Set(), rare = new Set(), c = [...r];                 // las de っ de más, solo si faltan otras
  c.forEach((k, i) => {
    const w = x => out.add(c.slice(0, i).join('') + x + c.slice(i + 1).join('')), nx = c[i + 1] || '';
    if (DAKU[k]) w(DAKU[k]); if (UNDAKU[k]) w(UNDAKU[k]);
    if (/[ゅょ]/.test(k)) { w(k === 'ゅ' ? 'ょ' : 'ゅ'); if (nx !== 'う' && !/[んつっくき]/.test(nx)) w(k + 'う'); }
    if (/[こそとのほもよろごどぼ]/.test(k) && !/[うんっいゃゅょ]/.test(nx)) w(k + 'う');
    if (k === 'う' && i && /[ゅょおこそとのほもよろごぞどぼくすつぬふむゆる]/.test(c[i - 1])) w('');
    if (k === 'っ') w('');
    if (i && /[かきくけこさしすせそたちつてと]/.test(k) && !/[っんぁ-ぉ]/.test(c[i - 1]) && c.length < 6) rare.add(c.slice(0, i).join('') + 'っ' + c.slice(i).join(''));
    if (k === 'い' && i && /[けせてへめれげぜでべ]/.test(c[i - 1])) w('');
  });
  out.delete(r); return [...shuffle([...out]), ...shuffle([...rare])];
}
// lecturas y grafías que también existen (según JMdict): nunca salen como opción falsa
const ALSO = new Set('神社·じんしゃ 修復·しゅふく 融通·ゆずう 自転車·じでんしゃ 大丈夫·だいじょぶ 大丈夫·だいじょうふ 安全·あんせん 祖父·そぶ 指示·しし 着替える·きかえる 土地·どち 皇居·こうぎょ 丈夫·じょうふ 愛想·あいそ 両国·りょうごく 共存·きょうそん 入口·いりくち 修理·しゅり 本当·ほんと 安心·あんじん 招待·しょうだい 平均·へいぎん 読書·とくしょ 茨城·いばらぎ 洗濯·せんだく 選択·せんだく 細胞·さいほう 大尉·だいい 伴侶·ばんりょ 拉致·らっち 本当に·ほんとに 生産·せいざん 様々·さまさま 配達·はいだつ 悪口·わるくち 古本·ふるぼん 早口·はやぐち 一人一人·ひとりびとり 停留所·ていりゅうしょ 大手·おおで 本社·ほんじゃ 蝶々·ちょうちょ 文書·ぶんじょ 交代·こうだい 海上·かいしょう 格好·かっこ 女王·じょうおう 入国·にゅうごく 境界·きょうがい 天国·てんこく 分別·ぶんべつ 晴天·せいでん 子牛·こうじ 内緒·ないしょう 口喧嘩·くちけんか 診療所·しんりょうしょ 同士·どし 賃金·ちんきん 厳重·げんじょう 素人·しろと 心身·しんじん 群衆·ぐんしゅ 香水·こうずい 寄贈·きそう 裏通り·うらとおり 真心·まこころ 無茶·むっちゃ 本国·ほんこく 女房·にゅうぼう 女房·にょうぼ 玄人·くろと 日和·びより 給油所·きゅうゆじょ 脱衣所·だついしょ 貪欲·とんよく 保安·ほうあん 架空·がくう 昇進·しょうじん 通達·つうだつ 王者·おうしゃ 換算·かんざん 保育所·ほいくじょ 天下·てんが 惨敗·さんぱい 派出所·はしゅつしょ 修業·しゅぎょう 打破·たは 鋼板·こうばん 神道·しんどう 密入国·みつにゅうごく 合板·ごうばん 風流·ふりゅう 贔屓·びいき 鬼神·きしん 保養所·ほようしょ 療養所·りょうようしょ 屋台·屋体 記念·紀念 紅葉·黄葉 修復·修覆 廃墟·廃虚 午後·午后 親切·深切 簡単·簡短 簡単·簡端 必要·必用 十分·充分 最後·最后 環境·還境 栄養·営養 協力·共力 状況·情況 機械·器械 提出·堤出 返事·返辞 礼儀·礼義 漫才·万才 降伏·降服 報道·報導 回復·快復 寄付·寄附 製造·制造 増加·増化 余裕·余猶 習得·修得 独特·独得 機転·気転 悲惨·悲酸 壊滅·潰滅 感慨·感概 銅像·胴像 豆腐·豆富 学問·学門 何歳·何才 住所·住処 安心·安神 試合·仕合 位置·位地 年齢·年令 週刊誌·週間誌 労働·労動 泥棒·泥坊 偶然·遇然 将棋·象棋 砂漠·沙漠 名作·銘作 労働者·労動者 基盤·基板 堅実·健実 威力·偉力 麻酔·麻睡 趣旨·主旨 表彰·表賞 陰謀·隠謀 感銘·肝銘 教諭·教喩 憂鬱·幽鬱 移植·移殖 循環·循還 弊害·幣害 鍛錬·鍛練 猶予·猶余 猶予·猶与 普遍·普偏 普遍·普辺 更迭·交迭 斑点·班点 折衷·折中 妄想·盲想 怠惰·怠堕 非難·批難 諸侯·諸候 附属·付属 萎縮·委縮 臆病·憶病 遵守·順守 遵守·循守 起源·起原 氾濫·汎濫 隠蔽·陰蔽 明瞭·明了 比喩·比諭 毀損·棄損 禁錮·禁固 昼食·中食 素敵·素的 素敵·素適 当然·当前 少女·小女 支払う·仕払う 科目·課目 支度·仕度 少々·小々 受話器·受話機 自習·自修 退治·対治 掃除機·掃除器 百科事典·百科辞典 扇風機·扇風器 用心·要心 様子·容子 付近·附近 複数·復数 自動·自働 実情·実状 急激·急劇 出版社·出版者 名月·明月 威張る·意張る 内緒·内所 候補·侯補 事務所·事務処 状態·情態 基準·規準 共同·協同 事態·事体 作戦·策戦 専門·専問 編集·編修 保証·保障 予備·預備 収集·拾集 一応·一往 的確·適確 心身·神身 相違·相異 規律·紀律 版画·板画 付加·附加 反映·反影 少量·小量 反則·犯則 法則·方則 未成年·未青年 体型·体形 重複·重復 幸運·好運 格別·各別 配列·排列 並行·併行 休息·休足 先入観·先入感 表札·標札 利口·利巧 区切る·句切る 予防·預防 是非·是否 縮小·縮少 妨害·防害 了解·領解 理屈·理窟 乱用·濫用 探検·探険 円形·円型 残酷·残刻 銭湯·洗湯 貨幣·貨弊 語源·語原 切断·接断 直感·直観 付録·附録 忠告·注告 不機嫌·不気嫌 坊主·房主 徐行·除行 徐行·徐航 器官·器管 温和·穏和 殺到·殺倒 有頂天·有頂点 追伸·追申 首脳·主脳 情勢·状勢 崩壊·崩潰 了承·領承 繊維·線維 定年·停年 不十分·不充分 名義·名儀 条例·条令 中核·仲核 架空·仮空 植民地·殖民地 穏健·温健 干渉·関渉 苦悩·苦脳 究極·窮極 重体·重態 兆候·徴候 規範·軌範 登用·登庸 滞納·怠納 雨季·雨期 軽率·軽卒 索引·索隠 送付·送附 偽装·擬装 破棄·破毀 乱獲·濫獲 否認·非認 定形·定型 固形·固型 的中·適中 動静·動勢 真髄·神髄 乾季·乾期 元素·原素 故事·古事 張本人·帳本人 付着·附着 不始末·不仕末 丹精·丹誠 乾物·干物 露見·露顕 洗練·洗錬 追究·追窮 均整·均斉 主唱·首唱 潤色·潤飾'.split(' '));
let simWords = null;
const wordIndex = () => simWords || (simWords = (() => { const jp = new Set(VOCAB.map(v => v.jp)), read = new Map(), oku = new Map();
  for (const v of VOCAB) { (read.get(v.jp) || read.set(v.jp, new Set()).get(v.jp)).add(v.kana); const m = v.jp.match(KJ_WORD); if (m && m[1].length === 1 && v.kana.endsWith(m[2])) (oku.get(m[2]) || oku.set(m[2], []).get(m[2])).push({ v, k: m[1], r: v.kana.slice(0, v.kana.length - m[2].length) }); }
  return { jp, read, oku }; })());
const takeUniq = (list, n, bad) => { const out = []; for (const x of list) if (!out.includes(x) && !bad.includes(x)) { out.push(x); if (out.length === n) break; } return out; };
function readItem(e) {
  const x = inExample(e); if (!x || (x[1].length === 1 && !x[3])) return null;
  const [pre, k, r, ok, post] = x, W = wordIndex(), real = W.read.get(e.jp) || new Set();
  const cand = k.length > 1 ? falseReadings(r).filter(y => !real.has(y + ok) && !ALSO.has(e.jp + '·' + y + ok)) : shuffle((W.oku.get(ok) || []).filter(o => o.r !== r && Math.abs(o.r.length - r.length) <= 1 && Math.abs(o.v.lvl - e.lvl) <= 1 && !real.has(o.v.kana))).map(o => o.r);
  const ds = takeUniq(cand, 3, [r]); if (ds.length < 3) return null;
  return simItem('', pre + uline(k + ok) + post, [r, ...ds].map(y => y + ok), `${uline(`{${k}|${r}}${ok}`)}: ${esc(e.es)}`, e.id);
}
let onIndex = null;
function ortoItem(e) {
  const x = inExample(e); if (!x || (x[1].length === 1 && !x[3])) return null;
  const [pre, k, r, ok, post] = x, W = wordIndex(); let cand;
  if (k.length > 1) {                                            // un kanji cambiado por otro que suena igual
    if (!onIndex) { onIndex = new Map(); for (const j of KANJI) for (const o of (j.on || '').split(/[、,・ ]+/).filter(Boolean)) (onIndex.get(o) || onIndex.set(o, []).get(o)).push(j); }
    cand = shuffle([...k].flatMap((c, i) => { const j = KANJI.find(y => y.jp === c); if (!j) return []; return (j.on || '').split(/[、,・ ]+/).filter(o => o && r.includes(toHira2(o))).flatMap(o => onIndex.get(o)).filter(y => y.jp !== c && Math.abs(y.lvl - e.lvl) <= 1).map(y => k.slice(0, i) + y.jp + k.slice(i + 1)); })).filter(w => !W.jp.has(w + ok) && !ALSO.has(e.jp + '·' + w + ok));
  } else cand = shuffle((W.oku.get(ok) || []).filter(o => o.v.kana !== e.kana && Math.abs(o.v.lvl - e.lvl) <= 1)).map(o => o.k);
  const ds = takeUniq(cand, 3, [k]); if (ds.length < 3) return null;
  return simItem('', pre + uline(r + ok) + post, [k, ...ds].map(y => y + ok), `${uline(`{${k}|${r}}${ok}`)}: ${esc(e.es)}`, e.id);
}
const toHira2 = s => [...s].map(toHira).join('');
// la traducción acompaña a la frase: sin ella casi siempre cabría más de una palabra
const esVerb = e => /^(\([^)]*\) )?[^ ,;(]*(ar|er|ir|ír|arse|erse|irse)\b/.test(e.es);
// clase de palabra según cómo se usa en su propio ejemplo: con する, con な, adjetivo en い, verbo o nombre
const kinds = new Map();
function kindOf(e) {
  let k = kinds.get(e.id); if (k) return k;
  const x = inExample(e), post = x ? x[4].trim() : '', end = e.jp.slice(-1), stem = e.jp.slice(0, -1);
  k = end === 'い' && !wordIndex().jp.has(stem + 'う') ? 'adj' : /[うくぐすつぬぶむる]$/.test(e.jp) ? 'verbo' : /^(を )?(する|し|さ|でき)/.test(post) ? 'suru' : /^(な|に なる|に する)/.test(post) ? 'na' : 'nombre';
  kinds.set(e.id, k); return k;
}
function ctxItem(e) {
  const x = inExample(e); if (!x) return null;
  const [pre, k, r, ok, post] = x, vb = esVerb(e), kd = kindOf(e);
  const ds = distractors(e, 900, o => o.kana).filter(o => { const m = o.jp.match(KJ_WORD); return m && (m[1].length > 1) === (k.length > 1) && m[2].slice(-1) === ok.slice(-1) && kindOf(o) === kd && (kd === 'verbo' || kd === 'suru' || esVerb(o) === vb) && Math.abs(o.lvl - e.lvl) <= 1 && o.kana.endsWith(m[2]) && !e.ex.includes(m[1]); }).slice(0, 3);
  if (ds.length < 3) return null;
  const w = o => { const m = o.jp.match(KJ_WORD); return `{${m[1]}|${o.kana.slice(0, o.kana.length - m[2].length)}}${m[2]}`; };
  return simItem('', `${pre}<span class="gap">＿</span>${post}<span class="tes stes">«${esc(e.exEs)}»</span>`, [e, ...ds].map(w), `${pre}${uline(w(e))}${post}<br>${w(e)}: ${esc(e.es)}. ${ds.map(o => `${w(o)}: ${esc(o.es)}`).join(' · ')}`, e.id);
}
const formItem = g => { const it = pick(g.qs); return simItem('', esc(it.q).replace('＿', '<span class="gap">＿</span>'), it.o.map(esc), `${esc(it.q).replace('＿', uline(esc(it.o[0])))}<br><b>${g.title}</b>: ${g.explain}`, g.id); };
const paraItem = x => simItem('', x.q.replace(/\[(.*?)\]/, (_, t) => uline(t)), x.o, `${x.q.replace(/\[(.*?)\]/, (_, t) => uline(t))}<br>≈ ${x.o[0]}<br>${esc(x.why)}`);
const usoItem = x => simItem('', x.w, x.o, `${x.w}: ${esc(x.es)}<br>${esc(x.why)}`);
function starItem(x) {
  const n = 1 + rnd(2), sp = x.lvl < 3 ? ' ' : '';
  return simItem('', `${x.pre} ${x.ch.map((_, i) => `<span class="gap">${i === n ? '★' : '＿'}</span>`).join(' ')} ${x.post}`, [x.ch[n], ...x.ch.filter((_, i) => i !== n)], `${[x.pre, ...x.ch].join(sp)}${sp}${x.post}<br>«${esc(x.es)}»<br>${x.why}`);
}

// Lo que menos veces ha salido, primero: dos simulacros seguidos se repiten lo mínimo
function fresh(kind, list, n) {
  const use = S.simUse || {}, key = x => kind + (x.id || list.all.indexOf(x));
  return shuffle(list).sort((a, b) => (use[key(a)] || 0) - (use[key(b)] || 0)).slice(0, n).map(x => ({ x, key: key(x) }));
}
const ofLvl = (all, L) => { const l = all.filter(x => x.lvl === L); l.all = all; return l; };
function simPages(L, [t, n, long], used) {
  const pool = levelPool(L), one = (it, extra) => ({ t, items: [it], ...extra });
  const from = (all, f) => fresh(t, ofLvl(all, L), n).map(({ x, key }) => { used.push(key); return one(f(x)); });
  const words = f => { const out = []; for (const e of shuffle(pool.filter(e => e.cat === 'word'))) { if (out.length === n) break; if (used.words.has(e.id)) continue; const it = f(e, L); if (it) { used.words.add(e.id); out.push(one(it)); } } return out; };
  if (t === 'read') return words(readItem);
  if (t === 'orto') return words(ortoItem);
  if (t === 'ctx') return words(ctxItem);
  if (t === 'para') return from(PARAS, paraItem);
  if (t === 'uso') return from(USOS, usoItem);
  if (t === 'star') return from(STARS, starItem);
  if (t === 'form') return shuffle(pool.filter(e => e.cat === 'grammar' && e.qs && e.qs.length)).slice(0, n).map(g => one(formItem(g)));
  if (t === 'resp') return fresh(t, ofLvl(RESPS, L), n).map(({ x, key }) => { used.push(key); return one(simItem('', '', x.o, `<i>${esc(x.es)}</i><br>→ ${x.o[0]} <i>${esc(x.oEs)}</i><br>${x.why}`), { say: x.jp }); });
  if (t === 'cloze') return fresh(t, ofLvl(HUECOS, L), n).map(({ x, key }) => { used.push(key); return { t, cz: HUECOS.indexOf(x), items: x.qs.map((q, i) => simItem('①②③④'[i], '', q.o, `${uline(q.o[0])}<br>${esc(q.why)}`)) }; });
  const all = ofLvl(LECTURAS, L).filter(x => x.k === t), sel = [[n, x => x.ls.reduce((a, l) => a + reading(l.jp).length, 0) < SIM_LONG[L]], [long, x => x.ls.reduce((a, l) => a + reading(l.jp).length, 0) >= SIM_LONG[L]]];
  const texts = sel.flatMap(([k, f]) => fresh(t, all.filter(f), k));
  return texts.flatMap(({ x, key }) => { used.push(key); const its = x.qs.map(q => simItem(q.q, '', q.o, `${q.o[0]}<br>${esc(q.why)}`)); return t === 'L' ? its.map(it => one(it, { x: x.id })) : [{ t, x: x.id, items: its }]; });
}
const SIM_HEAR = { 1: 10, 2: 11, 3: 12, 4: 15, 5: 17 };      // lo que dura la escucha, medido con las grabaciones
const SIM_LONG = { 1: 260, 2: 330, 3: 330, 4: 370, 5: 420 };
function simBuild(L) {
  const used = []; used.words = new Set();
  const secs = SIMS[L].parts.map(([name, min, off, l]) => ({ name, hear: !min, left: min * 60, min, off, ans: {}, flag: {}, cur: 0, pages: l.flatMap(x => simPages(L, x, used)) }));
  return { v: 1, L, who: S.name, t0: Date.now(), i: 0, used: [...used], secs };
}

// ---------- Pantalla ----------
const clock = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
function simBody(p, furi) {
  if (p.cz !== undefined) return `<div class="lect czt">${HUECOS[p.cz].ls.map(l => `<p>${simJP(l, furi).replace(/[①②③④]/g, m => `<b class="gap">［${m}］</b>`)}</p>`).join('')}</div>`;
  if (p.t === 'L') return `<div class="lect">${textById(p.x).ls.map(l => `<p>${simJP(l.jp, furi)}</p>`).join('')}</div>`;
  return '';
}
// Una parte del examen. Devuelve true si se ha entregado (o se acabó el tiempo) y false si se deja para luego
function simSection(st) {
  return new Promise(res => {
    const sec = st.secs[st.i], furi = st.L <= 2, el = overlay('panel sim', ''), first = [], total = sec.pages.reduce((n, p) => (first.push(n), n + p.items.length), 0);
    let cur = sec.cur, sel = [0, 0], sub = false, ended = false, last = performance.now(), saved = last, phase = null, turn = 0;
    const page = () => sec.pages[cur], key = i => cur + '.' + i, answered = p => sec.pages[p].items.every((_, i) => sec.ans[p + '.' + i] !== undefined);
    const mark = () => el.querySelectorAll('[data-o]').forEach(d => { const [i, j] = d.dataset.o.split('.').map(Number); d.classList.toggle('mine', sec.ans[key(i)] === j); d.classList.toggle('sel', !TOUCH && sel[0] === i && sel[1] === j); });
    const head = () => { const t = el.querySelector('.sclock'); if (!t) return; if (sec.hear) t.textContent = !phase ? '' : phase.k === 'play' ? '🔊 Escuchando…' : phase.k === 'pre' ? `Lee las preguntas · ${Math.ceil(phase.s)}` : `Responde · ${Math.ceil(phase.s)}`; else { t.textContent = '⏱ ' + clock(sec.left); t.classList.toggle('low', sec.left < 300); } const n = el.querySelector('[data-a=next]'); if (sec.hear && n) n.disabled = !(phase && phase.k === 'post'); };
    const render = () => {
      const p = page(), a = first[cur] + 1, b = first[cur] + p.items.length, T = SIMT[p.t];
      el.innerHTML = `<div class="shead"><span>${LEVELS[st.L].tag} · ${sec.name.split(' ')[0]} · ${a === b ? a : `${a}–${b}`} de ${total}</span><b class="sclock"></b></div><div class="pbar"><i style="width:${b / total * 100}%"></i></div>
        <div class="sbody${p.t === 'L' ? ' fixed' : ''}"><div class="small">${T[0]}</div>${simBody(p, furi)}${p.items.map((q, i) => `<div class="sitem"><div class="qp">${q.p ? `<b>${simJP(q.p, furi)}</b>` : T[1]}</div>${q.b ? `<div class="qbig">${simJP(q.b, furi)}</div>` : ''}<div class="opts${p.t === 'cloze' || q.o.every(o => simJP(o).length < 13) ? '' : ' one'}">${q.o.map((o, j) => `<div class="opt" data-o="${i}.${j}">${simJP(o, furi && p.t !== 'orto')}</div>`).join('')}</div></div>`).join('')}</div>
        <div class="sfoot">${sec.hear ? '' : `<button class="btn" data-a="prev"${cur ? '' : ' disabled'}>◀</button><button class="btn${sec.flag[cur] ? ' on' : ''}" data-a="flag" aria-label="Marcar para luego">🚩</button><button class="btn" data-a="grid">▦ Preguntas</button>`}<button class="btn" data-a="pause">⏸</button><button class="btn" data-a="next">${cur === sec.pages.length - 1 ? 'Entregar' : 'Siguiente'} ▶</button></div>`;
      sel = [0, sec.ans[key(0)] ?? 0]; mark(); head();
    };
    const keep = () => { sec.cur = cur; simPut(st); };
    const end = v => { if (ended) return; ended = true; turn++; clearInterval(tm); hush(); popModal(m); el.remove(); keep(); res(v); };
    const go = i => { cur = i; keep(); render(); if (sec.hear) play(); };
    async function play() {                                      // unos segundos para leer, el audio una sola vez y tiempo para contestar
      const n = ++turn, p = page(), k = p.items.length;
      phase = { k: 'pre', s: p.say ? 2 : 4 + 4 * k }; head();
      await new Promise(ok => { phase.go = ok; }); if (n !== turn) return;
      phase = { k: 'play', s: 0 }; head(); await playText(p.say ? { ls: [{ jp: p.say }] } : textById(p.x)); if (n !== turn) return;
      phase = { k: 'post', s: p.say ? 10 : 12 * k }; head();
      await new Promise(ok => { phase.go = ok; }); if (n !== turn) return;
      next();
    }
    async function next() { if (cur < sec.pages.length - 1) return go(cur + 1); if (sec.hear) return end(true); await deliver(); }
    async function ask(f) { sub = true; try { return await f(); } finally { sub = false; } }
    async function deliver() {
      const left = sec.pages.reduce((n, p, i) => n + p.items.filter((_, j) => sec.ans[i + '.' + j] === undefined).length, 0);
      const c = await ask(() => choose(['Entregar esta parte', 'Seguir repasando'], { cls: 'over', start: 1, prompt: { es: `${left ? `Te ${left === 1 ? 'queda <b>1 pregunta</b>' : `quedan <b>${left} preguntas</b>`} sin contestar. En el JLPT no restan los fallos: contesta siempre algo.` : 'Lo has contestado todo.'} Una vez entregada, no se puede volver.` } }));
      if (c === 0) end(true);
    }
    async function pause() {
      const c = await ask(() => choose(['Seguir', 'Dejarlo aquí y seguir otro día'], { cls: 'over', prompt: { es: sec.hear ? 'Al volver, este audio sonará otra vez desde el principio.' : `Te quedan ${clock(sec.left)}. En el examen de verdad no hay pausas.` } }));
      if (c === 1) end(false); else if (sec.hear) play();
    }
    async function grid() {
      const i = await ask(() => new Promise(ok => {
        let s = cur; const g = overlay('panel sgrid', ''), draw = () => { g.innerHTML = `<h2>▦ Preguntas</h2><div class="small">En azul, las contestadas. 🚩 = marcada para luego.</div><div class="sg">${sec.pages.map((p, i) => `<button data-g="${i}" class="${answered(i) ? 'ok' : ''}${i === s ? ' now' : ''}">${first[i] + 1}${p.items.length > 1 ? '–' + (first[i] + p.items.length) : ''}${sec.flag[i] ? '🚩' : ''}</button>`).join('')}</div><button class="close">✖</button>`; };
        const shut = v => { popModal(gm); g.remove(); ok(v); }, N = sec.pages.length;
        const gm = { key(k) { if (k === 'a') return shut(s); if (k === 'b' || k === 'start') return shut(-1); const d = { left: -1, right: 1, up: -8, down: 8 }[k]; if (d) { s = Math.max(0, Math.min(N - 1, s + d)); draw(); } } };
        g.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) shut(+b.dataset.g); else if (e.target.closest('.close')) shut(-1); });
        draw(); pushModal(gm);
      }));
      if (i >= 0) go(i);
    }
    const act = a => { if (sub || ended) return; if (a === 'pause') { if (sec.hear) { turn++; hush(); phase = null; } return pause(); } if (sec.hear && a !== 'next') return; if (a === 'prev') { if (cur) go(cur - 1); } else if (a === 'grid') grid(); else if (a === 'flag') { if (sec.flag[cur]) delete sec.flag[cur]; else sec.flag[cur] = 1; keep(); render(); } else if (a === 'next') { if (sec.hear) { if (phase && phase.k === 'post') { phase.go(); } } else next(); } };
    const choice = (i, j) => { sel = [i, j]; if (sec.ans[key(i)] === j) delete sec.ans[key(i)]; else sec.ans[key(i)] = j; sfx('sel'); mark(); keep(); };
    const m = { key(k) {
      if (k === 'left') return act('prev'); if (k === 'right') return act('next'); if (k === 'b' || k === 'start') return act('pause');
      if (k === 'a') return choice(...sel);
      const p = page(), flat = p.items.flatMap((q, i) => q.o.map((_, j) => [i, j])), at = flat.findIndex(x => x[0] === sel[0] && x[1] === sel[1]);
      sel = flat[(at + (k === 'up' ? flat.length - 1 : 1)) % flat.length]; mark(); el.querySelector(`[data-o="${sel.join('.')}"]`).scrollIntoView({ block: 'nearest' });
    } };
    el.addEventListener('click', e => { const o = e.target.closest('[data-o]'), b = e.target.closest('[data-a]'); if (o) choice(...o.dataset.o.split('.').map(Number)); else if (b && !b.disabled) act(b.dataset.a); });
    const tm = setInterval(() => {
      const now = performance.now(), dt = document.hidden ? 0 : Math.min(1.5, (now - last) / 1000); last = now;
      if (sec.hear) { if (phase && phase.go && !sub) { phase.s -= dt; if (phase.s <= 0) { const f = phase.go; phase.go = null; f(); } } }
      else { sec.left -= dt; if (sec.left <= 0 && !sub) { end(true); toast('⏱ ¡Se acabó el tiempo!'); return; } if (now - saved > 8000) { saved = now; keep(); } }
      head();
    }, 250);
    pushModal(m); render(); if (sec.hear) play();
  });
}

// ---------- Nota ----------
function simGrade(st) {
  const by = {}, block = { len: [0, 0], lec: [0, 0], esc: [0, 0] }, bad = [], ids = [];
  st.secs.forEach(s => s.pages.forEach((p, i) => p.items.forEach((q, j) => {
    const mine = s.ans[i + '.' + j], ok = mine === q.a, b = block[SIMT[p.t][2]], t = by[p.t] = by[p.t] || [0, 0];
    t[1]++; b[1]++; if (ok) { t[0]++; b[0]++; } else bad.push({ p, q, mine }); if (q.id) ids.push([q.id, ok]);
  })));
  const pts = (l, max) => Math.round(l.reduce((n, b) => n + b[0], 0) / l.reduce((n, b) => n + b[1], 0) * max);
  const rows = st.L <= 2 ? [['Vocabulario, gramática y lectura', pts([block.len, block.lec], 120), 120, 38], ['Escucha', pts([block.esc], 60), 60, 19]]
    : [['Vocabulario y gramática', pts([block.len], 60), 60, 19], ['Lectura', pts([block.lec], 60), 60, 19], ['Escucha', pts([block.esc], 60), 60, 19]];
  const sum = rows.reduce((n, r) => n + r[1], 0);
  return { by, rows, sum, pass: SIMS[st.L].pass, ok: sum >= SIMS[st.L].pass && rows.every(r => r[1] >= r[3]), bad, ids };
}
// Panel que solo se cierra con su botón (dentro hay cosas que tocar)
function simPanel(cls, html, on) {
  return new Promise(res => {
    const el = overlay(cls, html + '<button class="close">✖</button>'), shut = () => { popModal(m); el.remove(); hush(); res(); };
    const m = { key(k) { if (k === 'up' || k === 'down') el.scrollTop += k === 'up' ? -90 : 90; else if (k === 'a' || k === 'b' || k === 'start') shut(); } };
    el.addEventListener('click', e => { if (e.target.closest('.close')) shut(); else if (on) on(e); });
    pushModal(m);
  });
}
function simReview(st, bad) {
  const J = t => simJP(t, true), rows = bad.map(({ p, q, mine }) => {
    const T = SIMT[p.t], txt = p.x && textById(p.x);
    return `<div class="pcard sbad"><div class="small">${T[0]}</div>${txt ? `<button class="btn" data-open="${p.x}">${p.t === 'L' ? '📖' : '🎧'} ${J(txt.title)}</button>` : ''}${q.p && p.t !== 'cloze' ? `<div>${J(q.p)}</div>` : ''}${p.t === 'cloze' ? `<div>${q.p} ${J(HUECOS[p.cz].ls.find(l => l.includes(q.p)))}</div>` : ''}${q.b ? `<div>${J(q.b)}</div>` : ''}${p.say ? `<div>${J(p.say)} ${spkBtn(p.say)}</div>` : ''}
      <div class="sno">✗ ${mine === undefined ? 'Sin contestar' : J(q.o[mine])}</div><div class="syes">✓ ${J(q.o[q.a])}</div><div class="small">${J(q.ex)}</div></div>`;
  }).join('');
  return simPanel('panel lread', `<h2>📝 Fallos: ${bad.length}</h2><div class="small">Toca un texto o un diálogo para verlo entero, con voz y traducción.</div>${rows}`, e => { const b = e.target.closest('[data-open]'); if (b) textPanel(textById(b.dataset.open), true); });
}
async function simResult(st) {
  const r = simGrade(st), pct = ([a, b]) => Math.round(a / b * 100), used = st.secs.filter(s => !s.hear).reduce((n, s) => n + s.min * 60 - Math.max(0, s.left), 0), given = st.secs.reduce((n, s) => n + s.min, 0);
  const types = Object.entries(r.by), weak = types.filter(([, x]) => pct(x) < 70).sort((a, b) => pct(a[1]) - pct(b[1])).slice(0, 3);
  await simPanel('panel sres', `<h2>⏱️ Simulacro ${LEVELS[st.L].tag}</h2><div class="shead2"><div class="goukaku ${r.ok ? '' : 'no'}">${r.ok ? '合格' : '不合格'}</div><div><div class="spts">${r.sum}<small> / 180</small></div><div class="small">Hacen falta ${r.pass} en total${r.sum >= r.pass && !r.ok ? ', y también el mínimo de cada sección' : ''}.</div></div></div>
    ${r.rows.map(([n, p, max, min]) => `<div class="srow"><span>${n}</span><b class="${p >= min ? '' : 'no'}">${p}/${max}</b><div class="pbar"><i style="width:${p / max * 100}%"></i><em style="left:${min / max * 100}%"></em></div><small>mínimo ${min}${p >= min ? '' : ' · no llega ✗'}</small></div>`).join('')}
    <h3>Por ejercicio</h3><table class="rt">${types.map(([t, x]) => `<tr><td>${SIMT[t][0]}</td><td>${x[0]}/${x[1]}</td><td class="${pct(x) < 60 ? 'sno' : pct(x) >= 80 ? 'syes' : ''}">${pct(x)}%</td></tr>`).join('')}</table>
    <h3>Qué repasar</h3>${weak.length ? weak.map(([t]) => `<div class="pcard"><b>${SIMT[t][0].split(' · ')[1]}</b><div class="small">${SIMT[t][3]}</div></div>`).join('') : '<div class="pcard">Nada por debajo del 70%. ¡Muy bien!</div>'}
    <div class="small">Tiempo en las partes escritas: ${clock(used)} de ${given}:00. La nota es <b>orientativa</b>: el JLPT real no cuenta aciertos sin más, sino que pondera las preguntas según su dificultad.</div>`);
  for (;;) {
    const c = r.bad.length ? await choose([`📝 Ver los fallos (${r.bad.length})`, 'Terminar'], { cls: 'over' }) : 1;
    if (c === 0) await simReview(st, r.bad); else return;
  }
}
async function simFinish(st) {
  const r = simGrade(st), use = S.simUse = S.simUse || {};
  st.done = true; simPut(st); for (const k of st.used) use[k] = (use[k] || 0) + 1;
  for (const [id, ok] of r.ids) if (S.known[id]) record(ENTRY[id], ok);
  (S.sims = S.sims || []).push({ L: st.L, d: Date.now(), n: r.sum, ok: r.ok, r: r.rows.map(x => x[1]) }); if (S.sims.length > 60) S.sims.shift();
  S.xp += 40; save(); sfx(r.ok ? 'stamp' : 'learn');
  await simResult(st); checkRank(); save();
}
async function simRun(st) {
  while (st.i < st.secs.length) {
    const sec = st.secs[st.i];
    if (sec.hear && !sec.cur && !Object.keys(sec.ans).length) await say({ who: 'Sakura', es: 'Ahora, la <b>escucha</b>. Cada audio suena <b>una sola vez</b> y las preguntas avanzan solas, como en el examen. Sube el volumen y continúa cuando estés en un sitio tranquilo.' });
    if (!await simSection(st)) return toast('💾 Simulacro guardado: puedes seguirlo cuando quieras');
    st.i++; simPut(st);
    if (st.i < st.secs.length && await choose(['Seguir', 'Descansar y seguir luego'], { prompt: { who: 'Sakura', es: `¡Parte entregada! Queda${st.secs.length - st.i > 1 ? 'n' : ''}: <b>${st.secs.slice(st.i).map(s => s.name).join('</b> y <b>')}</b>.` } }) !== 0) return;
  }
  await simFinish(st);
}
const simOpen = () => { const st = simGet(); return st && st.v === 1 && st.who === S.name && st.secs ? st : null; };
const simMenu = () => withMusic('silencio', async () => {
  if (S.level < 1) return say({ who: 'Sakura', es: 'Primero aprende el hiragana y el katakana. Al llegar a <b>N5</b> podrás hacer simulacros.' });
  for (;;) {
    const st = simOpen(), opts = [], best = L => { const l = (S.sims || []).filter(x => x.L === L); return l.length ? ` · mejor nota ${Math.max(...l.map(x => x.n))}${l.some(x => x.ok) ? ' ✅' : ''}` : ''; };
    if (st && !st.done) opts.push([`▶️ Seguir el de ${LEVELS[st.L].tag}<small>parte ${st.i + 1} de ${st.secs.length}</small>`, () => simRun(st)]);
    for (const L of [1, 2, 3, 4, 5]) opts.push([`⏱️ ${LEVELS[L].tag}${best(L)}`, () => simStart(L, st)]);
    if (st && st.done) opts.push([`📊 Último resultado (${LEVELS[st.L].tag})`, () => simResult(st)]);
    const c = await choose([...opts.map(o => o[0]), 'Volver'], { cls: 'menu texts', start: st && !st.done ? 0 : S.level - 1 });
    if (!opts[c]) return;
    await opts[c][1]();
  }
});
async function simStart(L, st) {
  const X = SIMS[L], a = X.parts.map(([n, min, off]) => `<div class="srow2"><span>${n}</span><b>${min ? `${min} min${min < off ? ` <small>(oficial: ${off})</small>` : ''}` : `≈ ${SIM_HEAR[L]} min <small>(oficial: ${off})</small>`}</b></div>`).join('');
  const c = await choose(['Empezar', 'Ahora no'], { prompt: { es: `<b>Simulacro ${LEVELS[L].tag}</b>${a}<div class="small">Sin pistas ni correcciones hasta el final. Para aprobar: ${X.pass} de 180 y el mínimo en cada sección. No cambia tu nivel ni sustituye al examen de Sakura.${L > 2 ? ' Los textos y los audios son más cortos que los oficiales; por eso hay menos minutos.' : ' Los audios son más cortos que los oficiales.'}${st && !st.done ? ` <b>Se borrará el simulacro de ${LEVELS[st.L].tag} que tienes a medias.</b>` : ''}</div>` } });
  if (c !== 0) return;
  const n = simBuild(L); simPut(n); await simRun(n);
}
