'use strict';
// ============================================================
//  GRAN AMPLIACIÓN DE VOCABULARIO, N1
//  Mismo formato que vocab.js; «@* nivel» = se reparte entre todos los lugares y
//  «^palabra» = comparte la frase de ejemplo de esa otra palabra (data.js)
// ============================================================
const VOCAB_TEXT_COMUN_3 = `
@* 5
日常|にちじょう|vida diaria|{日常|にちじょう}の {範囲|はんい}で {使|つか}える {日本語|にほんご}。|Japonés útil en el ámbito cotidiano.
範囲|はんい|alcance, ámbito|^日常
普及|ふきゅう|difusión, generalización|{携帯|けいたい}の {普及|ふきゅう}は {完全|かんぜん}に {終|お}わった。|La difusión del móvil ya es completa.
完全|かんぜん|completo, perfecto|^普及
刑事|けいじ|detective, asunto penal|^項目
項目|こうもく|punto, apartado|{刑事|けいじ}が {項目|こうもく}を {一|ひと}つずつ {調|しら}べる。|El inspector revisa cada punto.
車両|しゃりょう|vehículo, vagón|{車両|しゃりょう}の {故障|こしょう}は {一瞬|いっしゅん}の {瞬間|しゅんかん}に {起|お}きた。|La avería del vagón ocurrió en un instante.
瞬間|しゅんかん|instante|^車両
常に|つねに|siempre, constantemente|{彼|かれ}は {常|つね}に {冷静|れいせい}だ。|Siempre mantiene la calma.
全面的|ぜんめんてき|total, íntegro|{全面的|ぜんめんてき}な {協力|きょうりょく}を {約束|やくそく}する。|Prometo plena colaboración.
対抗|たいこう|rivalidad, contrarrestar|{外国|がいこく}の {企業|きぎょう}に {対抗|たいこう}する。|Hacen frente a empresas extranjeras.
飛行|ひこう|vuelo|{市長|しちょう} {夫妻|ふさい}が {飛行機|ひこうき}で {飛行|ひこう}を {楽|たの}しむ。|El matrimonio del alcalde disfruta del vuelo.
夫妻|ふさい|matrimonio, marido y mujer|^飛行
予防|よぼう|prevención (enfermedades)|{病気|びょうき}の {予防|よぼう}が {大切|たいせつ}だ。|Es importante prevenir la enfermedad.
異常|いじょう|anormal, anomalía|{機械|きかい}に {異常|いじょう}が ある。|Hay una anomalía en la máquina.
下旬|げじゅん|último tercio del mes|{中旬|ちゅうじゅん}から {下旬|げじゅん}まで {休暇|きゅうか}を とる。|Me cojo vacaciones de mediados a finales de mes.
中旬|ちゅうじゅん|segundo tercio del mes|^下旬
仮に|かりに|supongamos que, provisionalmente|{仮|かり}に {雨|あめ}でも {行|い}く。|Aunque lloviera, iría.
休暇|きゅうか|vacaciones, permiso|^下旬
形式|けいしき|formalidad, formato|{書類|しょるい}の {形式|けいしき}を {守|まも}る。|Respeto el formato de los documentos.
形成|けいせい|formación (proceso)|{人格|じんかく}を {形成|けいせい}する {時期|じき}。|La época en que se forma el carácter.
系列|けいれつ|serie, grupo empresarial|{同|おな}じ {系列|けいれつ}の {会社|かいしゃ}だ。|Es una empresa del mismo grupo.
死去|しきょ|fallecimiento|{名優|めいゆう}の {死去|しきょ}に {衝撃|しょうげき}を {受|う}ける。|Me impacta la muerte del gran actor.
終了|しゅうりょう|finalización|{会議|かいぎ}は {五時|ごじ}に {終了|しゅうりょう}した。|La reunión terminó a las cinco.
消極的|しょうきょくてき|pasivo, poco entusiasta|{消極的|しょうきょくてき}な {態度|たいど}を とる。|Adopta una actitud pasiva.
衝撃|しょうげき|impacto, conmoción|^死去
常識|じょうしき|sentido común|それは {社会|しゃかい}の {常識|じょうしき}だ。|Eso es de sentido común.
是非|ぜひ|sin falta, por favor; lo bueno y lo malo|^是非とも
騒ぎ|さわぎ|alboroto|^騒ぐ
罰金|ばっきん|multa|{駐車違反|ちゅうしゃいはん}で {罰金|ばっきん}を {払|はら}う。|Pago una multa por mal aparcamiento.
浜|はま|playa, costa|{浜|はま}で {貝|かい}を {拾|ひろ}う。|Recojo conchas en la playa.
閉鎖|へいさ|cierre, clausura|{工場|こうじょう}が {閉鎖|へいさ}された。|Cerraron la fábrica.
免許|めんきょ|permiso, carné|{運転|うんてん}の {免許|めんきょ}を {取|と}る。|Me saco el carné de conducir.
容易|ようい|fácil (formal)|{両者|りょうしゃ}の {違|ちが}いは {容易|ようい}に {分|わ}かる。|La diferencia entre ambos se ve fácilmente.
両者|りょうしゃ|ambas partes|^容易
刺激|しげき|estímulo|{辛|から}さが {舌|した}を {刺激|しげき}する。|El picante estimula la lengua.
一生懸命|いっしょうけんめい|con todo el empeño|{毎日|まいにち} {一生懸命|いっしょうけんめい} {働|はたら}く。|Trabajo con ahínco cada día.
極端|きょくたん|extremo, exagerado|{彼|かれ}の {意見|いけん}は {極端|きょくたん}だ。|Su opinión es extrema.
携帯|けいたい|móvil, portátil|{携帯|けいたい}の {電話|でんわ}が {鳴|な}る。|Suena el móvil.
健全|けんぜん|sano, saludable|{健全|けんぜん}な {財政|ざいせい}を めざす。|Buscan unas finanzas sanas.
国際化|こくさいか|internacionalización|{国際化|こくさいか}が {進|すす}む。|Avanza la internacionalización.
際|さい|ocasión, momento de|{困|こま}った {際|さい}は ご{連絡|れんらく}を。|En caso de problemas, avísenos.
縮小|しゅくしょう|reducción de tamaño|{予算|よさん}を {縮小|しゅくしょう}する。|Se reduce el presupuesto.
消防|しょうぼう|bomberos, extinción|{消防|しょうぼう}の {訓練|くんれん}に {参加|さんか}する。|Participo en un simulacro de incendio.
色彩|しきさい|colorido|{豊|ゆた}かな {色彩|しきさい}の {絵|え}。|Un cuadro de rico colorido.
全身|ぜんしん|todo el cuerpo|{騒音|そうおん}で {全身|ぜんしん}が {疲|つか}れる。|El ruido me agota todo el cuerpo.
騒音|そうおん|ruido molesto|^全身
打つ|うつ|golpear, teclear|^尻
半島|はんとう|península|{伊豆|いず}の {半島|はんとう}を {旅|たび}する。|Viajo por la península de Izu.
欄|らん|columna, casilla|{下|した}の {欄|らん}に {記入|きにゅう}する。|Relleno la casilla de abajo.
立派|りっぱ|espléndido, admirable|^たいそう
列島|れっとう|archipiélago|{日本|にほん} {列島|れっとう}を {縦断|じゅうだん}する。|Recorro el archipiélago japonés de punta a punta.
英雄|えいゆう|héroe|{彼|かれ}は {国|くに}の {英雄|えいゆう}だ。|Es un héroe nacional.
覚悟|かくご|estar mentalizado|{死|し}ぬ {覚悟|かくご}で {戦|たたか}う。|Lucha dispuesto a morir.
記念日|きねんび|aniversario|{結婚|けっこん}の {記念日|きねんび}を {祝|いわ}う。|Celebramos el aniversario de boda.
掲げる|かかげる|izar, enarbolar|{高|たか}い {目標|もくひょう}を {掲|かか}げる。|Me propongo una meta alta.
固定|こてい|fijación|{棚|たな}を {壁|かべ}に {固定|こてい}する。|Fijo el estante a la pared.
孤立|こりつ|aislamiento|{村|むら}が {雪|ゆき}で {孤立|こりつ}した。|El pueblo quedó aislado por la nieve.
詳しい|くわしい|detallado, entendido en|^全般
職務|しょくむ|deberes del cargo|{警官|けいかん}が {職務|しょくむ}を {果|は}たす。|El policía cumple su deber.
全般|ぜんぱん|en general, el conjunto|{音楽|おんがく} {全般|ぜんぱん}に {詳|くわ}しい。|Sabe de música en general.
創造|そうぞう|creación|{美|び}を {創造|そうぞう}する。|Crear belleza.
騒動|そうどう|disturbio, jaleo|{大|おお}きな {騒動|そうどう}に なった。|Se armó un gran alboroto.
体系|たいけい|sistema organizado|{新|あたら}しい {理論|りろん}の {体系|たいけい}。|El sistema de una nueva teoría.
脱出|だっしゅつ|escape, evacuación|{船|ふね}から {脱出|だっしゅつ}する。|Escapan del barco.
短縮|たんしゅく|acortamiento|{練習|れんしゅう}{時間|じかん}を {短縮|たんしゅく}する。|Acorto el tiempo de práctica.
抽選|ちゅうせん|sorteo|{抽選|ちゅうせん}で {旅行|りょこう}が {当|あ}たる。|Me toca un viaje en un sorteo.
分担|ぶんたん|reparto de tareas|{家事|かじ}を {分担|ぶんたん}する。|Nos repartimos las tareas de casa.
柄|がら|estampado, dibujo|{花|はな}の {柄|がら}の {着物|きもの}。|Un kimono con estampado de flores.
妨害|ぼうがい|obstrucción, impedimento|{仕事|しごと}の {妨害|ぼうがい}を するな。|No entorpezcas el trabajo.
妙|みょう|extraño, curioso|その {話|はなし}は {妙|みょう}だ。|Esa historia es extraña.
容器|ようき|recipiente|{水|みず}を {容器|ようき}に {入|い}れる。|Echo agua en el recipiente.
了解|りょうかい|entendido, conformidad|{上司|じょうし}の {了解|りょうかい}を {得|え}る。|Obtengo el visto bueno del jefe.
両方|りょうほう|los dos, ambos|{紙|かみ}の {両面|りょうめん}、{両方|りょうほう}に {書|か}く。|Escribo en las dos caras del papel.
両面|りょうめん|ambas caras|^両方
緩やか|ゆるやか|suave, gradual|^涙腺
刑務所|けいむしょ|cárcel|{男|おとこ}が {刑務所|けいむしょ}に {入|はい}った。|El hombre entró en prisión.
校舎|こうしゃ|edificio escolar|{古|ふる}い {校舎|こうしゃ}を {建|た}て{直|なお}す。|Reconstruyen el viejo edificio escolar.
豪華|ごうか|lujoso|^邸宅
若干|じゃっかん|algo, un poco (formal)|{若干|じゃっかん}の {違|ちが}いが ある。|Hay ligeras diferencias.
創作|そうさく|creación artística|{短歌|たんか}を {創作|そうさく}する。|Compongo tanka.
頂点|ちょうてん|cumbre, vértice|{人気|にんき}が {頂点|ちょうてん}に {達|たっ}する。|Su fama llega a la cima.
迫力|はくりょく|fuerza, intensidad|{迫力|はくりょく}の ある {太鼓|たいこ}。|Unos tambores impresionantes.
敏感|びんかん|sensible|{犬|いぬ}は {音|おと}に {敏感|びんかん}だ。|Los perros son sensibles al ruido.
盆|ぼん|bandeja, festividad de los difuntos|お{茶|ちゃ}を {盆|ぼん}に のせる。|Pongo el té en la bandeja.
面倒|めんどう|molestia, lata|{面倒|めんどう}な {仕事|しごと}を {頼|たの}まれた。|Me encargaron un trabajo engorroso.
老後|ろうご|vejez, tras la jubilación|{老後|ろうご}は {田舎|いなか}で {暮|く}らす。|En la vejez viviré en el campo.
墓地|ぼち|cementerio|{寺|てら}の {裏|うら}に {墓地|ぼち}が ある。|Detrás del templo hay un cementerio.
愛情|あいじょう|cariño, afecto|{母|はは}の {愛情|あいじょう}を {感|かん}じる。|Siento el cariño de mi madre.
黄金|おうごん|oro, dorado|{黄金|おうごん}の {茶室|ちゃしつ}を {見|み}る。|Veo la sala de té de oro.
恩恵|おんけい|beneficio, favor|{自然|しぜん}の {恩恵|おんけい}を {受|う}ける。|Me beneficio de la naturaleza.
嫁|よめ|nuera, esposa|{嫁|よめ}と {姑|しゅうとめ}は {仲|なか}が いい。|La nuera y la suegra se llevan bien.
奇妙|きみょう|raro, extraño|{奇妙|きみょう}な {形|かたち}の {岩|いわ}。|Una roca de forma extraña.
驚き|おどろき|sorpresa|^驚く
固める|かためる|endurecer, consolidar|^基礎
自覚|じかく|conciencia, darse cuenta|{責任|せきにん}を {自覚|じかく}する。|Soy consciente de mi responsabilidad.
寿命|じゅみょう|esperanza de vida, duración|{犬|いぬ}の {寿命|じゅみょう}は {短|みじか}い。|La vida de los perros es corta.
純粋|じゅんすい|puro|{純粋|じゅんすい}な {心|こころ}を {持|も}つ。|Tiene un corazón puro.
巡査|じゅんさ|agente de policía|{巡査|じゅんさ}が {町|まち}を {回|まわ}る。|El agente recorre la ciudad.
書籍|しょせき|libros, publicaciones|{専門|せんもん}の {書籍|しょせき}を {買|か}う。|Compro libros especializados.
清掃|せいそう|limpieza (formal)|{道路|どうろ}を {清掃|せいそう}する。|Limpian la calle.
断念|だんねん|desistir, renunciar|{病気|びょうき}で {旅行|りょこう}を {断念|だんねん}した。|Desistí del viaje por enfermedad.
沈黙|ちんもく|silencio|{長|なが}い {沈黙|ちんもく}が {続|つづ}いた。|Siguió un largo silencio.
典型|てんけい|modelo típico|{日本|にほん}の {夏|なつ}の {典型|てんけい}だ。|Es el típico verano japonés.
納得|なっとく|quedar convencido|{説明|せつめい}に {納得|なっとく}した。|La explicación me convenció.
恋愛|れんあい|amor de pareja|{恋愛|れんあい}の {小説|しょうせつ}を {読|よ}む。|Leo una novela de amor.
汚れ|よごれ|suciedad, mancha|^汚れる
悪魔|あくま|demonio|{悪魔|あくま}の {絵|え}が {怖|こわ}い。|El cuadro del demonio da miedo.
気圧|きあつ|presión atmosférica|{気圧|きあつ}が {下|さ}がり {頭|あたま}が {痛|いた}い。|Baja la presión y me duele la cabeza.
技師|ぎし|técnico, ingeniero|{父|ちち}は {電気|でんき}の {技師|ぎし}だ。|Mi padre es técnico electricista.
共感|きょうかん|empatía|{主人公|しゅじんこう}に {共感|きょうかん}する。|Me identifico con el protagonista.
血圧|けつあつ|presión arterial|{毎朝|まいあさ} {血圧|けつあつ}を {測|はか}る。|Me tomo la tensión cada mañana.
昆虫|こんちゅう|insecto|^標本
紫|むらさき|morado|{紫|むらさき}の {花|はな}が {咲|さ}く。|Se abren flores moradas.
女房|にょうぼう|mi mujer (coloquial)|{女房|にょうぼう}と {二人|ふたり}で {暮|く}らす。|Vivo con mi mujer.
担任|たんにん|tutor de la clase|{担任|たんにん}の {先生|せんせい}に {相談|そうだん}する。|Lo consulto con mi tutor.
念願|ねんがん|gran deseo|{念願|ねんがん}の {優勝|ゆうしょう}を {果|は}たす。|Consigue la ansiada victoria.
奉仕|ほうし|servicio, voluntariado|{社会|しゃかい}に {奉仕|ほうし}する。|Servir a la sociedad.
余暇|よか|tiempo libre|{余暇|よか}に {絵|え}を {描|えが}く。|En mi tiempo libre pinto.
足跡|あしあと|huella|{雪|ゆき}に {足跡|あしあと}が {残|のこ}る。|Quedan huellas en la nieve.
奇跡|きせき|milagro|{助|たす}かったのは {奇跡|きせき}だ。|Fue un milagro que se salvara.
理屈|りくつ|razón, argumento|{理屈|りくつ}は {分|わ}かるが {嫌|いや}だ。|Entiendo el argumento, pero no quiero.
愛する|あいする|amar|^普遍
圧縮|あっしゅく|compresión|ファイルを {圧縮|あっしゅく}する。|Comprimo el archivo.
勘定|かんじょう|cuenta, cálculo|{店|みせ}で {勘定|かんじょう}を {払|はら}う。|Pago la cuenta en el local.
剣道|けんどう|kendō|{毎日|まいにち} {剣道|けんどう}の {稽古|けいこ}を する。|Practico kendō a diario.
交際|こうさい|trato, salir con alguien|{二人|ふたり}は {交際|こうさい}している。|Están saliendo.
幸福|こうふく|felicidad|{幸福|こうふく}な {人生|じんせい}を {送|おく}る。|Vivo una vida feliz.
紺|こん|azul marino|{紺|こん}の {背広|せびろ}を {着|き}る。|Llevo un traje azul marino.
酸|さん|ácido|{酸|さん}を {中和|ちゅうわ}する。|Neutralizo el ácido.
承知|しょうち|estar al tanto, aceptar|{無理|むり}を {承知|しょうち}で {頼|たの}む。|Lo pido sabiendo que es difícil.
全集|ぜんしゅう|obras completas|{作家|さっか}の {全集|ぜんしゅう}を {買|か}う。|Compro las obras completas de un autor.
属する|ぞくする|pertenecer|{猫|ねこ}は {何|なん}{科|か}に {属|ぞく}する？|¿A qué familia pertenece el gato?
徹夜|てつや|pasar la noche en vela|{徹夜|てつや}で {勉強|べんきょう}する。|Estudio toda la noche.
乱用|らんよう|abuso|{薬|くすり}を {乱用|らんよう}するな。|No abuses de los medicamentos.
勘|かん|intuición|{女|おんな}の {勘|かん}は {鋭|するど}い。|La intuición femenina es aguda.
句|く|frase, verso|{俳句|はいく}の {初|はじ}めの {句|く}。|El primer verso de un haiku.
考慮|こうりょ|consideración|{年齢|ねんれい}を {考慮|こうりょ}する。|Se tiene en cuenta la edad.
大騒ぎ|おおさわぎ|gran alboroto|{町中|まちじゅう}が {大騒|おおさわ}ぎに なる。|Se arma revuelo en toda la ciudad.
縛る|しばる|atar|{荷物|にもつ}を ひもで {縛|しば}る。|Ato el paquete con una cuerda.
罰|ばつ|castigo|{悪|わる}い ことを すると {罰|ばつ}を {受|う}ける。|Quien obra mal recibe castigo.
美容|びよう|belleza, estética|{美容|びよう}に いい {食べ物|たべもの}。|Alimentos buenos para la belleza.
朗読|ろうどく|lectura en voz alta|{詩|し}を {朗読|ろうどく}する。|Recito un poema.
探検|たんけん|exploración|{洞窟|どうくつ}を {探検|たんけん}する。|Exploro la cueva.
膨れる|ふくれる|hincharse, enfurruñarse|^焼ける
懐|ふところ|seno, bolsillo interior|{手紙|てがみ}を {懐|ふところ}に {入|い}れる。|Me guardo la carta en el pecho.
殻|から|cáscara, concha|{卵|たまご}の {殻|から}を むく。|Pelo la cáscara del huevo.
共働き|ともばたらき|trabajar ambos cónyuges|{両親|りょうしん}は {共働|ともばたら}きだ。|Mis padres trabajan los dos.
郷里|きょうり|tierra natal|{郷里|きょうり}の {母|はは}に {電話|でんわ}する。|Llamo a mi madre, que vive en mi tierra.
好奇心|こうきしん|curiosidad|{子|こ}どもは {好奇心|こうきしん}が {強|つよ}い。|Los niños son muy curiosos.
診察|しんさつ|examen médico|^内科
燃焼|ねんしょう|combustión|{酸素|さんそ}が {燃焼|ねんしょう}を {助|たす}ける。|El oxígeno favorece la combustión.
峰|みね|cumbre|{山|やま}の {峰|みね}に {雪|ゆき}が {残|のこ}る。|Queda nieve en la cumbre.
円形|えんけい|forma circular|{円形|えんけい}の {劇場|げきじょう}。|Un teatro circular.
悪夢|あくむ|pesadilla|{悪夢|あくむ}で {目|め}が {覚|さ}めた。|Me despertó una pesadilla.
意志|いし|voluntad|{彼|かれ}は {意志|いし}が {強|つよ}い。|Tiene mucha fuerza de voluntad.
残酷|ざんこく|cruel|^場面
獣|けもの|bestia, animal|{獣|けもの}の {毛皮|けがわ}を {着|き}る。|Visten pieles de animales.
漬ける|つける|poner en remojo, encurtir|{白菜|はくさい}を {塩|しお}で {漬|つ}ける。|Encurto col china con sal.
低気圧|ていきあつ|bajas presiones, borrasca|{低気圧|ていきあつ}が {近|ちか}づく。|Se acerca una borrasca.
典型的|てんけいてき|típico|{典型的|てんけいてき}な {日本|にほん}の {家|いえ}。|Una típica casa japonesa.
毛皮|けがわ|piel (de animal), pelaje|^獣
仮面|かめん|máscara|{仮面|かめん}を かぶって {踊|おど}る。|Bailan con máscaras.
完了|かんりょう|finalización completa|{工事|こうじ}が {完了|かんりょう}した。|Las obras han concluido.
共有|きょうゆう|compartir|{情報|じょうほう}を {共有|きょうゆう}する。|Compartimos la información.
事柄|ことがら|asunto, cuestión|{重要|じゅうよう}な {事柄|ことがら}を {話|はな}す。|Hablo de asuntos importantes.
西暦|せいれき|calendario occidental, d. C.|{西暦|せいれき} {二|に}{千年|せんねん}に {生|う}まれた。|Nací en el año 2000.
変形|へんけい|deformación|{熱|ねつ}で {鉄|てつ}が {変形|へんけい}する。|El hierro se deforma con el calor.
浴室|よくしつ|cuarto de baño|{浴室|よくしつ}を {掃除|そうじ}する。|Limpio el baño.
隣人|りんじん|vecino, prójimo|^仲良く
愛着|あいちゃく|apego|{古|ふる}い {車|くるま}に {愛着|あいちゃく}が ある。|Le tengo apego a mi viejo coche.
老化|ろうか|envejecimiento|{運動|うんどう}で {老化|ろうか}を {防|ふせ}ぐ。|El ejercicio previene el envejecimiento.
異性|いせい|sexo opuesto|{異性|いせい}の {友|とも}だちが いる。|Tengo amigos del sexo opuesto.
各自|かくじ|cada uno|^昼食
覚え|おぼえ|recuerdo, memoria|^独学
恨み|うらみ|rencor|^恨む
常用|じょうよう|uso habitual|{常用|じょうよう}の {薬|くすり}を {持|も}つ。|Llevo mi medicación habitual.
味覚|みかく|sentido del gusto|{風邪|かぜ}で {味覚|みかく}が ない。|El resfriado me ha quitado el gusto.
両立|りょうりつ|compaginar|{仕事|しごと}と {育児|いくじ}を {両立|りょうりつ}する。|Compagino trabajo y crianza.
観念|かんねん|idea, noción|{時間|じかん}の {観念|かんねん}が ない。|No tiene noción del tiempo.
購買|こうばい|compra|ネットで {購買|こうばい}する。|Compro por internet.
高気圧|こうきあつ|altas presiones|{高気圧|こうきあつ}で {晴|は}れが {続|つづ}く。|Con el anticiclón sigue despejado.
嘆き|なげき|lamento|^嘆く
熱烈|ねつれつ|ardiente, apasionado|{熱烈|ねつれつ}な {拍手|はくしゅ}を {送|おく}る。|Aplaudo con fervor.
発揮|はっき|demostrar (capacidad)|{実力|じつりょく}を {発揮|はっき}する。|Demuestro mi capacidad.
輝かしい|かがやかしい|brillante, glorioso|^輝く
随筆|ずいひつ|ensayo literario|{作家|さっか}の {随筆|ずいひつ}を {読|よ}む。|Leo ensayos de un escritor.
銭湯|せんとう|baño público|{下町|したまち}の {銭湯|せんとう}に {行|い}く。|Voy al baño público del barrio.
破裂|はれつ|reventón, estallido|{水道管|すいどうかん}が {破裂|はれつ}した。|Reventó la tubería.
沸騰|ふっとう|ebullición|お{湯|ゆ}が {沸騰|ふっとう}する。|El agua hierve.
乱れる|みだれる|desordenarse|^系統
脅かす|おどかす|amenazar, asustar|{後|うし}ろから {友|とも}だちを {脅|おど}かす。|Asusto a mi amigo por detrás.
恩返し|おんがえし|devolver un favor|{助|たす}けた {鶴|つる}が {恩返|おんがえ}しに {来|く}る。|La grulla salvada viene a devolver el favor.
貨幣|かへい|moneda, dinero|{昔|むかし}の {貨幣|かへい}を {見|み}る。|Veo monedas antiguas.
当たり外れ|あたりはずれ|aciertos y fallos|くじには {当たり外|あたりはず}れが ある。|En los sorteos hay aciertos y fallos.
固体|こたい|sólido|{氷|こおり}は {固体|こたい}だ。|El hielo es un sólido.
誇る|ほこる|enorgullecerse|{自国|じこく}の {文化|ぶんか}を {誇|ほこ}る。|Están orgullosos de la cultura de su país.
困惑|こんわく|desconcierto|{急|きゅう}な {質問|しつもん}に {困惑|こんわく}した。|Me desconcertó la pregunta repentina.
手際|てぎわ|maña, destreza|{手際|てぎわ}よく {料理|りょうり}する。|Cocina con destreza.
祝福|しゅくふく|bendición, felicitar|{二人|ふたり}の {結婚|けっこん}を {祝福|しゅくふく}する。|Bendicen su matrimonio.
潜む|ひそむ|esconderse, acechar|{草|くさ}むらに {蛇|へび}が {潜|ひそ}む。|Una serpiente acecha entre la hierba.
胴|どう|tronco (del cuerpo)|この {犬|いぬ}は {胴|どう}が {長|なが}い。|Este perro tiene el tronco largo.
日陰|ひかげ|sombra|{日陰|ひかげ}で {休|やす}む。|Descanso a la sombra.
粘土|ねんど|arcilla|{粘土|ねんど}で {人形|にんぎょう}を {作|つく}る。|Hago un muñeco de arcilla.
北極|ほっきょく|Polo Norte|{北極|ほっきょく}の {氷|こおり}が とける。|Se derrite el hielo del Polo Norte.
賭け|かけ|apuesta|^賭ける
付き添い|つきそい|acompañante (de enfermo)|{病人|びょうにん}の {付き添|つきそ}いを する。|Acompaño a un enfermo.
威勢|いせい|brío, ánimo|{威勢|いせい}の いい {声|こえ}が {響|ひび}く。|Resuenan voces animadas.
縁起|えんぎ|augurio, suerte|{茶柱|ちゃばしら}は {縁起|えんぎ}が いい。|Un tallo de té flotando trae suerte.
口癖|くちぐせ|muletilla|それが {父|ちち}の {口癖|くちぐせ}だ。|Esa es la muletilla de mi padre.
鎖|くさり|cadena|{犬|いぬ}を {鎖|くさり}で つなぐ。|Ato al perro con cadena.
削る|けずる|afilar, recortar|{鉛筆|えんぴつ}を {削|けず}る。|Afilo el lápiz.
尻|しり|trasero|{転|ころ}んで {尻|しり}を {打|う}つ。|Me caigo de culo.
刃|は|filo, hoja|{刀|かたな}の {刃|は}が {光|ひか}る。|Brilla el filo de la espada.
図形|ずけい|figura geométrica|{図形|ずけい}の {面積|めんせき}を {求|もと}める。|Calculo el área de la figura.
微笑|びしょう|sonrisa leve|{彼女|かのじょ}は {微笑|びしょう}を {浮|う}かべた。|Esbozó una sonrisa.
魔法|まほう|magia|{魔法|まほう}の {杖|つえ}を {振|ふ}る。|Agito la varita mágica.
裕福|ゆうふく|adinerado|{裕福|ゆうふく}な {家|いえ}に {育|そだ}つ。|Se crio en una familia adinerada.
誘惑|ゆうわく|tentación|{甘|あま}い {誘惑|ゆうわく}に {負|ま}ける。|Caigo en la dulce tentación.
見栄|みえ|vanidad, apariencias|{見栄|みえ}を {張|は}って {高|たか}い {服|ふく}を {買|か}う。|Compro ropa cara por aparentar.
叔母|おば|tía (menor que mis padres)|{叔母|おば}は {看護師|かんごし}だ。|Mi tía es enfermera.
隔てる|へだてる|separar, apartar|^向かい
境遇|きょうぐう|circunstancias de la vida|{恵|めぐ}まれない {境遇|きょうぐう}で {育|そだ}つ。|Crece en circunstancias difíciles.
脅す|おどす|amenazar, intimidar|ナイフで {脅|おど}されて {金|きん}を {渡|わた}す。|Entrego el dinero amenazado con un cuchillo.
座敷|ざしき|sala de tatami|{客|きゃく}を {座敷|ざしき}に {上|あ}げる。|Paso al invitado a la sala de tatami.
十字架|じゅうじか|cruz|{丘|おか}に {十字架|じゅうじか}が {立|た}つ。|En la colina se alza una cruz.
衝動|しょうどう|impulso|{衝動|しょうどう}で {高|たか}い {物|もの}を {買|か}う。|Compro algo caro por impulso.
申し訳|もうしわけ|excusa, disculpa|^申し訳ありません
川岸|かわぎし|orilla del río|{川岸|かわぎし}に {柳|やなぎ}が {並|なら}ぶ。|Los sauces bordean la orilla del río.
致命的|ちめいてき|fatal, mortal|{致命的|ちめいてき}な ミスを する。|Cometo un error fatal.
聴講|ちょうこう|asistir de oyente|{講義|こうぎ}を {聴講|ちょうこう}する。|Asisto de oyente a la clase.
不完全|ふかんぜん|incompleto, imperfecto|{不完全|ふかんぜん}な データを {直|なお}す。|Corrijo datos incompletos.
舗装|ほそう|pavimentación|{道|みち}を {舗装|ほそう}する。|Pavimentan el camino.
防水|ぼうすい|impermeable|{防水|ぼうすい}の {時計|とけい}を する。|Llevo un reloj sumergible.
師走|しわす|diciembre (tradicional)|{師走|しわす}は {皆|みな} {忙|いそが}しい。|En diciembre todos van atareados.
愛読|あいどく|leer con afición|{父|ちち}が {愛読|あいどく}する {雑誌|ざっし}。|La revista favorita de mi padre.
愛用|あいよう|usar con gusto|{祖父|そふ} {愛用|あいよう}の {万年筆|まんねんひつ}。|La pluma preferida de mi abuelo.
円盤|えんばん|disco, platillo|{空飛|そらと}ぶ {円盤|えんばん}を {見|み}た。|Vi un platillo volante.
寛大|かんだい|generoso, indulgente|{寛大|かんだい}な {心|こころ}で {許|ゆる}す。|Perdono con generosidad.
眼科|がんか|oftalmología|^かゆい
近距離|きんきょり|corta distancia|{近距離|きんきょり}も {遠距離|えんきょり}も {同|おな}じ {料金|りょうきん}だ。|Cuesta igual a corta que a larga distancia.
遠距離|えんきょり|larga distancia|^近距離
荒らす|あらす|devastar, saquear|^開拓
寸法|すんぽう|medidas|{服|ふく}の {寸法|すんぽう}を {測|はか}る。|Tomo las medidas de la ropa.
鉄砲|てっぽう|escopeta, arma de fuego|{鉄砲|てっぽう}は {種子島|たねがしま}に {伝|つた}わった。|Las armas de fuego llegaron a Tanegashima.
訳|わけ|razón, motivo|^不自然
駆ける|かける|correr, galopar|{少年|しょうねん}が {坂|さか}を {駆|か}ける。|El chico corre por la cuesta.
語源|ごげん|etimología|{言葉|ことば}の {語源|ごげん}を {調|しら}べる。|Busco la etimología de la palabra.
診る|みる|examinar (un médico)|{医者|いしゃ}が {患者|かんじゃ}を {診|み}る。|El médico examina al paciente.
即席|そくせき|instantáneo, improvisado|{即席|そくせき}の スープを {作|つく}る。|Hago sopa instantánea.
脱水|だっすい|deshidratación, centrifugado|{脱水|だっすい}の {症状|しょうじょう}が {出|で}る。|Aparecen síntomas de deshidratación.
沈没|ちんぼつ|hundimiento|{船|ふね}が {沈没|ちんぼつ}した。|El barco se hundió.
天災|てんさい|desastre natural|{天災|てんさい}は {忘|わす}れた {頃|ころ}に {来|く}る。|Los desastres llegan cuando ya se han olvidado.
転居|てんきょ|cambio de domicilio|{転居|てんきょ}の {知|し}らせを {出|だ}す。|Aviso de mi cambio de domicilio.
電圧|でんあつ|voltaje|この {国|くに}の {電圧|でんあつ}は {百|ひゃく} ボルトだ。|El voltaje de este país es de 100 V.
電卓|でんたく|calculadora|{電卓|でんたく}で {計算|けいさん}する。|Calculo con la calculadora.
杯|さかずき|copa de sake|{杯|さかずき}に {酒|さけ}を つぐ。|Sirvo sake en la copa.
必修|ひっしゅう|obligatorio (asignatura)|{英語|えいご}は {必修|ひっしゅう}の {科目|かもく}だ。|Inglés es asignatura obligatoria.
迷路|めいろ|laberinto|{迷路|めいろ}で {迷|まよ}う。|Me pierdo en el laberinto.
厄介|やっかい|engorroso, problemático|{厄介|やっかい}な {問題|もんだい}を {抱|かか}える。|Tengo un problema engorroso.
立ち寄る|たちよる|pasarse por|{帰|かえ}りに {本屋|ほんや}に {立ち寄|たちよ}る。|Me paso por la librería al volver.
両端|りょうたん|ambos extremos|ひもの {両端|りょうたん}を {持|も}つ。|Sujeto los dos extremos de la cuerda.
計る|はかる|medir (tiempo), calcular|^タイム
硬さ|かたさ|dureza|^硬い
面談|めんだん|entrevista cara a cara|{先生|せんせい}と {面談|めんだん}する。|Me entrevisto con el profesor.
胃腸|いちょう|estómago e intestinos|{胃腸|いちょう}の {薬|くすり}を {飲|の}む。|Tomo medicina para el estómago.
煙突|えんとつ|chimenea|^風呂屋
機敏|きびん|ágil, despierto|{機敏|きびん}な {動|うご}きを する。|Se mueve con agilidad.
起床|きしょう|levantarse|{毎朝|まいあさ} {六時|ろくじ}に {起床|きしょう}する。|Me levanto a las seis cada mañana.
飢える|うえる|pasar hambre|{戦争|せんそう}で {人々|ひとびと}が {飢|う}える。|La gente pasa hambre por la guerra.
刺さる|ささる|clavarse|^蚊
彼岸|ひがん|semana del equinoccio|{彼岸|ひがん}に {墓|はか}へ {行|い}く。|En el equinoccio visito la tumba.
百姓|ひゃくしょう|campesino|{百姓|ひゃくしょう}は {米|こめ}を {作|つく}った。|Los campesinos cultivaban arroz.
無論|むろん|por supuesto|{無論|むろん}、{私|わたし}も {行|い}く。|Por supuesto, yo también voy.
野原|のはら|campo, prado|{野原|のはら}で {花|はな}を {摘|つ}む。|Recojo flores en el prado.
録音テープ|ろくおんテープ|cinta de grabación|{録音|ろくおん}テープが {証拠|しょうこ}だ。|La cinta grabada es la prueba.
惑わす|まどわす|confundir|{甘|あま}い {言葉|ことば}で {人|ひと}を {惑|まど}わす。|Confunde a la gente con palabras dulces.
寝台|しんだい|litera, cama|{夜行|やこう}の {寝台|しんだい}で {眠|ねむ}る。|Duermo en la litera del tren nocturno.
拍子|ひょうし|ritmo, compás|{手|て}で {拍子|ひょうし}を とる。|Marco el compás con la mano.
歯磨き|はみがき|cepillado de dientes|{寝|ね}る {前|まえ}に {歯磨|はみが}きを する。|Me cepillo los dientes antes de dormir.
吹き出す|ふきだす|brotar, echarse a reír|おかしくて {吹き出|ふきだ}す。|Me echo a reír de la gracia.
恐縮|きょうしゅく|sentirse agradecido y apurado|ご{親切|しんせつ}に {恐縮|きょうしゅく}です。|Me abruma su amabilidad.
至急|しきゅう|urgente, cuanto antes|{至急|しきゅう} {連絡|れんらく}して ください。|Avise urgentemente.
取り替える|とりかえる|cambiar, reemplazar|^乾電池
盛り上げる|もりあげる|animar, amontonar|{歌|うた}で {会|かい}を {盛り上|もりあ}げる。|Animo la reunión cantando.
精算|せいさん|ajuste de cuentas, pago|{乗り越|のりこ}しの {料金|りょうきん}を {精算|せいさん}する。|Pago la diferencia del billete.
切断|せつだん|corte, amputación|{線|せん}を {切断|せつだん}する。|Corto el cable.
地平線|ちへいせん|horizonte|{日|ひ}が {地平線|ちへいせん}に {沈|しず}む。|El sol se pone en el horizonte.
長方形|ちょうほうけい|rectángulo|{長方形|ちょうほうけい}の {面積|めんせき}。|El área del rectángulo.
直感|ちょっかん|intuición, corazonada|{直感|ちょっかん}で {答|こた}えを {選|えら}ぶ。|Elijo la respuesta por intuición.
添付|てんぷ|adjuntar|{写真|しゃしん}を メールに {添付|てんぷ}する。|Adjunto la foto al correo.
特技|とくぎ|habilidad especial|{私|わたし}の {特技|とくぎ}は {歌|うた}だ。|Mi especialidad es cantar.
独学|どくがく|aprender por cuenta propia|{独学|どくがく}で ピアノを {覚|おぼ}える。|Aprendo piano por mi cuenta.
不器用|ぶきよう|torpe, poco mañoso|{不器用|ぶきよう}な {手|て}で {縫|ぬ}う。|Coso con manos torpes.
返却|へんきゃく|devolución (de lo prestado)|{本|ほん}を {図書館|としょかん}に {返却|へんきゃく}する。|Devuelvo el libro a la biblioteca.
方程式|ほうていしき|ecuación|{難|むずか}しい {方程式|ほうていしき}を {解|と}く。|Resuelvo una ecuación difícil.
無邪気|むじゃき|inocente, ingenuo|{無邪気|むじゃき}に {笑|わら}う。|Ríe con inocencia.
溶かす|とかす|derretir, disolver|^溶ける
腕力|わんりょく|fuerza física|{彼|かれ}は {腕力|わんりょく}が {強|つよ}い。|Tiene mucha fuerza en los brazos.
荒野|こうや|páramo, yermo|{荒野|こうや}を {旅|たび}する。|Viajo por el páramo.
切り捨てる|きりすてる|desechar, truncar|{千円|せんえん}{以下|いか}を {切り捨|きりす}てる。|Se desprecian los importes menores de mil.
付録|ふろく|suplemento, apéndice|{雑誌|ざっし}の {付録|ふろく}で {遊|あそ}ぶ。|Juego con el suplemento de la revista.
案の定|あんのじょう|como era de esperar|{案の定|あんのじょう}、{雨|あめ}だった。|Como era de esperar, llovió.
引き起こす|ひきおこす|provocar|{渋滞|じゅうたい}を {引き起|ひきお}こす {事故|じこ}。|Un accidente que provoca atasco.
回数券|かいすうけん|bono de viajes|バスの {回数券|かいすうけん}を {使|つか}う。|Uso un bono de autobús.
急変|きゅうへん|cambio repentino|{病状|びょうじょう}が {急変|きゅうへん}した。|El estado del enfermo cambió de golpe.
後片付け|あとかたづけ|recoger, limpiar después|{食事|しょくじ}の {後片付|あとかたづ}けを する。|Recojo la mesa después de comer.
行儀|ぎょうぎ|modales|{行儀|ぎょうぎ}よく {食|た}べなさい。|Come con buenos modales.
実用的|じつようてき|práctico|{実用的|じつようてき}な {贈り物|おくりもの}。|Un regalo práctico.
織る|おる|tejer|{機|き}で {布|ぬの}を {織|お}る。|Tejo tela en el telar.
折り返し|おりかえし|vuelta, de vuelta|{折り返|おりかえ}し お{電話|でんわ}します。|Le devuelvo la llamada.
代弁|だいべん|hablar en nombre de otro|{友|とも}の {気持|きも}ちを {代弁|だいべん}する。|Hablo en nombre de mi amigo.
値打ち|ねうち|valor, mérito|この {絵|え}は {値打|ねう}ちが ある。|Este cuadro tiene valor.
忠告|ちゅうこく|consejo, advertencia|{医者|いしゃ}の {忠告|ちゅうこく}を {守|まも}る。|Sigo el consejo del médico.
反抗|はんこう|rebeldía|{息子|むすこ}は {反抗|はんこう}の {時期|じき}だ。|Mi hijo está en la edad rebelde.
不機嫌|ふきげん|malhumorado|{朝|あさ}から {不機嫌|ふきげん}だ。|Está de mal humor desde la mañana.
紛失|ふんしつ|pérdida, extravío|{財布|さいふ}を {紛失|ふんしつ}した。|Extravié la cartera.
冷酷|れいこく|cruel, sin corazón|{冷酷|れいこく}な {社長|しゃちょう}が {首|くび}を {切|き}る。|El presidente despide sin piedad.
和やか|なごやか|cordial, distendido|{和|なご}やかな {雰囲気|ふんいき}で {話|はな}す。|Hablamos en un ambiente cordial.
冷や汗|ひやあせ|sudor frío|{思い出|おもいだ}すと {冷や汗|ひやあせ}が {出|で}る。|Solo de recordarlo me entra sudor frío.
湿っぽい|しめっぽい|húmedo|{湿|しめ}っぽい {部屋|へや}に {寝|ね}る。|Duermo en un cuarto húmedo.
途端|とたん|en el instante en que|{座|すわ}った {途端|とたん}に {眠|ねむ}った。|Se durmió nada más sentarse.
貨車|かしゃ|vagón de carga|{貨車|かしゃ}が {石炭|せきたん}を {運|はこ}ぶ。|El vagón de carga transporta carbón.
災難|さいなん|desgracia|{次々|つぎつぎ}と {災難|さいなん}に あう。|Sufro una desgracia tras otra.
損得|そんとく|pérdidas y ganancias, interés|{損得|そんとく}を {考|かんが}えずに {助|たす}ける。|Ayudo sin pensar en el interés.
鍛える|きたえる|entrenar, forjar|^下半身
突如|とつじょ|súbitamente|{突如|とつじょ} {大|おお}きな {音|おと}が した。|Súbitamente se oyó un gran ruido.
肉眼|にくがん|a simple vista|その {星|ほし}は {肉眼|にくがん}で {見|み}える。|Esa estrella se ve a simple vista.
梅雨入り|つゆいり|comienzo de las lluvias|{関東|かんとう}が {梅雨入|つゆい}りした。|Empezó la época de lluvias en Kantō.
盆踊り|ぼんおどり|baile de la fiesta Bon|^浴衣
幼なじみ|おさななじみ|amigo de la infancia|^幼い
羊毛|ようもう|lana (de oveja)|{羊毛|ようもう}の {毛布|もうふ}を かける。|Me tapo con una manta de lana.
論ずる|ろんずる|discutir, tratar|^倫理
凡人|ぼんじん|persona corriente|{私|わたし}は ただの {凡人|ぼんじん}だ。|Soy una persona corriente.
安静|あんせい|reposo, tranquilidad|{医者|いしゃ}に {安静|あんせい}を {命|めい}じられた。|El médico me mandó reposo.
幾分|いくぶん|algo, un tanto|{幾分|いくぶん} {気分|きぶん}が いい。|Me encuentro algo mejor.
気の毒|きのどく|digno de lástima|{気の毒|きのどく}な {話|はなし}だ。|Es una historia lamentable.
筋道|すじみち|lógica, coherencia|{筋道|すじみち}を {立|た}てて {話|はな}す。|Hablo con lógica.
形容詞|けいようし|adjetivo|{形容詞|けいようし}の {使|つか}い{方|かた}を {習|なら}う。|Aprendo a usar los adjetivos.
慌ただしい|あわただしい|ajetreado|^慌てる
主観|しゅかん|subjetividad|^客観
打ち上げる|うちあげる|lanzar (cohete, fuegos)|{夜空|よぞら}に {花火|はなび}を {打ち上|うちあ}げる。|Lanzan fuegos artificiales al cielo.
当惑|とうわく|desconcierto, apuro|{突然|とつぜん}の {頼|たの}みに {当惑|とうわく}する。|Me desconcierta la petición repentina.
念入り|ねんいり|cuidadoso|{念入|ねんい}りに {掃除|そうじ}する。|Limpio a conciencia.
不慣れ|ふなれ|poco acostumbrado|{不慣|ふな}れな {仕事|しごと}で {疲|つか}れる。|Me canso con un trabajo al que no estoy hecho.
歩み寄る|あゆみよる|acercarse, ceder un poco|{互|たが}いに {歩み寄|あゆみよ}る。|Ceden un poco los dos.
坊主|ぼうず|monje, cabeza rapada|{寺|てら}の {坊主|ぼうず}が {鐘|かね}を つく。|El monje del templo toca la campana.
名著|めいちょ|obra maestra (libro)|{世界|せかい}の {名著|めいちょ}を {読|よ}む。|Leo grandes obras universales.
埋まる|うまる|quedar enterrado, llenarse|^溶岩
涼風|りょうふう|brisa fresca|{川|かわ}から {涼風|りょうふう}が {来|く}る。|Llega una brisa fresca del río.
整う|ととのう|estar en orden, listo|^眉毛
飛び降りる|とびおりる|saltar hacia abajo|{塀|へい}から {飛び降|とびお}りる。|Salto de la tapia.
漏らす|もらす|dejar escapar, revelar|うっかり {秘密|ひみつ}を {漏|も}らす。|Se me escapa el secreto.
仮定|かてい|suposición, hipótesis|{地震|じしん}を {仮定|かてい}して {話|はな}す。|Hablo suponiendo un terremoto.
潔い|いさぎよい|noble, íntegro|{潔|いさぎよ}く {負|ま}けを {認|みと}める。|Reconozco la derrota con nobleza.
健やか|すこやか|sano, saludable|{健|すこ}やかに {育|そだ}つ。|Crece sano.
厳守|げんしゅ|cumplimiento estricto|{時間|じかん} {厳守|げんしゅ}で お{願|ねが}いします。|Se ruega estricta puntualidad.
玄人|くろうと|profesional, experto|{玄人|くろうと}も {驚|おどろ}く {腕|うで}だ。|Tiene una habilidad que asombra a los expertos.
手柄|てがら|hazaña, mérito|{犯人|はんにん}を {捕|と}らえる {手柄|てがら}を {立|た}てる。|Se anota el mérito de atrapar al criminal.
熟語|じゅくご|palabra compuesta, modismo|{四|よ}{字|じ}の {熟語|じゅくご}を {覚|おぼ}える。|Aprendo expresiones de cuatro kanji.
蒸発|じょうはつ|evaporación|{水|みず}が {蒸発|じょうはつ}する。|El agua se evapora.
盛り上がる|もりあがる|animarse, elevarse|{祭|まつ}りで {町|まち}が {盛り上|もりあ}がる。|La ciudad se anima con la fiesta.
存じる|ぞんじる|saber, pensar (humilde)|よく {存|ぞん}じて おります。|Lo conozco bien.
大雑把|おおざっぱ|aproximado, poco detallista|{大雑把|おおざっぱ}な {性格|せいかく}だ。|Es poco detallista.
濁す|にごす|enturbiar|^濁る
着飾る|きかざる|ponerse elegante|パーティーに {着飾|きかざ}って {行|い}く。|Voy a la fiesta bien arreglado.
難易|なんい|grado de dificultad|{問題|もんだい}の {難易|なんい}を {示|しめ}す。|Indico la dificultad de las preguntas.
肥える|こえる|engordar, ser fértil|よく {肥|こ}えた {土地|とち}。|Una tierra muy fértil.
復讐|ふくしゅう|venganza|{父|ちち}の {敵|てき}に {復讐|ふくしゅう}する。|Se venga del enemigo de su padre.
物騒|ぶっそう|peligroso, inseguro|{夜|よる}の {道|みち}は {物騒|ぶっそう}だ。|Las calles de noche son inseguras.
万引き|まんびき|hurto en tiendas|スーパーで {万引|まんび}きを {見|み}た。|Vi un hurto en el súper.
引き締める|ひきしめる|apretar, tensar|{気持|きも}ちを {引き締|ひきし}める。|Me concentro.
割れ目|われめ|grieta|{壁|かべ}の {割れ目|われめ}から {風|かぜ}が {入|はい}る。|Entra aire por la grieta.
値する|あたいする|merecer|その {行動|こうどう}は {称賛|しょうさん}に {値|あたい}する。|Ese acto merece elogio.
打ち消す|うちけす|negar, borrar|うわさを {打ち消|うちけ}す。|Desmiento el rumor.
打ち消し|うちけし|negación (gramática)|{打ち消|うちけ}しの {文|ぶん}を {作|つく}る。|Hago frases negativas.
ご苦労様|ごくろうさま|gracias por el esfuerzo|ご{苦労様|くろうさま}でした。|Gracias por su trabajo.
緯度|いど|latitud|{緯度|いど}と {経度|けいど}で {場所|ばしょ}を {示|しめ}す。|Indico el lugar por latitud y longitud.
経度|けいど|longitud (geografía)|^緯度
竿|さお|caña, pértiga|{竿|さお}に {洗濯物|せんたくもの}を {干|ほ}す。|Tiendo la ropa en la vara.
頑丈|がんじょう|robusto, sólido|この {机|つくえ}は {頑丈|がんじょう}だ。|Esta mesa es sólida.
汽船|きせん|barco de vapor|{汽船|きせん}が {港|みなと}を {出|で}る。|El vapor zarpa del puerto.
共通語|きょうつうご|lengua común|{共通語|きょうつうご}で {話|はな}す。|Hablo en la lengua común.
駆け足|かけあし|a la carrera|{駆け足|かけあし}で {坂|さか}を {上|のぼ}る。|Subo la cuesta a la carrera.
携わる|たずさわる|dedicarse a, participar en|{医療|いりょう}に {携|たずさ}わる {人々|ひとびと}。|Personas dedicadas a la medicina.
誇張|こちょう|exageración|{話|はなし}を {誇張|こちょう}するな。|No exageres.
察する|さっする|percibir, comprender|{相手|あいて}の {気持|きも}ちを {察|さっ}する。|Capto los sentimientos del otro.
徐行|じょこう|circular despacio|{学校|がっこう}の {前|まえ}は {徐行|じょこう}する。|Ante la escuela se circula despacio.
折り返す|おりかえす|dar la vuelta, doblar|{紙|かみ}を {半分|はんぶん}に {折り返|おりかえ}す。|Doblo el papel por la mitad.
飛び上がる|とびあがる|dar un salto, despegar|{驚|おどろ}いて {飛び上|とびあ}がる。|Doy un salto del susto.
鈍感|どんかん|insensible, poco perspicaz|{彼|かれ}は {痛|いた}みに {鈍感|どんかん}だ。|Es insensible al dolor.
日和|ひより|tiempo, buen día para|{今日|きょう}は {洗濯|せんたく}{日和|びより}だ。|Hoy hace un día ideal para lavar.
発芽|はつが|germinación|{種|たね}が {発芽|はつが}した。|Germinó la semilla.
不潔|ふけつ|sucio, antihigiénico|{不潔|ふけつ}な {手|て}で {触|さわ}るな。|No toques con las manos sucias.
敷金|しききん|fianza de alquiler|{敷金|しききん}と {礼金|れいきん}を {払|はら}う。|Pago la fianza y la gratificación.
礼金|れいきん|pago de gratitud al casero|^敷金
用例|ようれい|ejemplo de uso|{辞書|じしょ}の {用例|ようれい}を {読|よ}む。|Leo los ejemplos del diccionario.
華々しい|はなばなしい|brillante, espectacular|{華々|はなばな}しい {活躍|かつやく}を する。|Tiene una actuación brillante.
人並み|ひとなみ|como todo el mundo|{人並|ひとな}みの {生活|せいかつ}を したい。|Quiero vivir como todo el mundo.
渇き|かわき|sed|^喉
器官|きかん|órgano (del cuerpo)|{目|め}は {大切|たいせつ}な {器官|きかん}だ。|El ojo es un órgano importante.
及ぼす|およぼす|ejercer (influencia), causar|^及ぶ
縮む|ちぢむ|encogerse|^縮み
縮み|ちぢみ|encogimiento|セーターの {縮|ちぢ}みを {直|なお}す。|Arreglo el encogimiento del jersey.
甚だ|はなはだ|sumamente|^甚だしい
成し遂げる|なしとげる|llevar a término|{大|だい}{仕事|しごと}を {成し遂|なしと}げる。|Llevo a cabo una gran obra.
拝見|はいけん|ver (humilde)|お{手紙|てがみ}を {拝見|はいけん}しました。|He leído su carta.
服従|ふくじゅう|obediencia|{命令|めいれい}に {服従|ふくじゅう}する。|Obedezco la orden.
崩す|くずす|derrumbar, cambiar (dinero)|^崩れる
面する|めんする|dar a, estar frente a|{海|うみ}に {面|めん}する ホテル。|Un hotel que da al mar.
用件|ようけん|asunto a tratar|ご{用件|ようけん}を {伺|うかが}います。|¿En qué puedo ayudarle?
和英|わえい|japonés-inglés|{和英|わえい}の {辞典|じてん}を {引|ひ}く。|Consulto el diccionario japonés-inglés.
飢饉|ききん|hambruna|{昔|むかし}は {飢饉|ききん}で {多|おお}くの {人|ひと}が {死|し}んだ。|Antes morían muchos por hambrunas.
履物|はきもの|calzado|{玄関|げんかん}で {履物|はきもの}を {脱|ぬ}ぐ。|Me quito el calzado en la entrada.
偉人|いじん|gran personaje|{世界|せかい}の {偉人|いじん}の {伝記|でんき}。|Biografías de grandes personajes.
引き離す|ひきはなす|separar, distanciarse|^離す
縁側|えんがわ|galería de casa japonesa|{縁側|えんがわ}で お{茶|ちゃ}を {飲|の}む。|Tomo té en la galería.
化ける|ばける|transformarse, disfrazarse|{狐|きつね}が {女|おんな}に {化|ば}ける。|El zorro se transforma en mujer.
拒絶|きょぜつ|rechazo|{面会|めんかい}を {拒絶|きょぜつ}する。|Rechaza la visita.
光熱費|こうねつひ|gastos de luz y gas|{光熱費|こうねつひ}が {上|あ}がる。|Suben los gastos de luz y gas.
散髪|さんぱつ|corte de pelo|{月|つき}に {一度|いちど} {散髪|さんぱつ}する。|Me corto el pelo una vez al mes.
縞|しま|rayas|{青|あお}い {縞|しま}の シャツ。|Una camisa de rayas azules.
主観的|しゅかんてき|subjetivo|それは {主観的|しゅかんてき}な {意見|いけん}だ。|Esa es una opinión subjetiva.
省略|しょうりゃく|omisión, abreviación|{説明|せつめい}を {省略|しょうりゃく}する。|Omito la explicación.
寝床|ねどこ|cama, lecho|{寝床|ねどこ}で {本|ほん}を {読|よ}む。|Leo en la cama.
朝礼|ちょうれい|reunión matinal (escuela)|{月曜|げつよう}は {朝礼|ちょうれい}が ある。|Los lunes hay reunión matinal.
独り占め|ひとりじめ|acaparar para sí|お{菓子|かし}を {独り占|ひとりじ}めする。|Se queda todos los dulces.
秘める|ひめる|guardar en secreto|{思|おも}いを {胸|むね}に {秘|ひ}める。|Guardo el sentimiento en secreto.
費やす|ついやす|gastar, dedicar|{研究|けんきゅう}に {時間|じかん}を {費|つい}やす。|Dedico tiempo a la investigación.
非常識|ひじょうしき|falto de sentido común|{夜中|よなか}の {電話|でんわ}は {非常識|ひじょうしき}だ。|Llamar de madrugada es de mala educación.
略語|りゃくご|abreviatura|{略語|りゃくご}の {意味|いみ}を {聞|き}く。|Pregunto qué significa la abreviatura.
温和|おんわ|apacible, templado|{温和|おんわ}な {気候|きこう}に {恵|めぐ}まれる。|Goza de un clima templado.
飽き|あき|hastío|^飽きる
乏しい|とぼしい|escaso|{知識|ちしき}が {乏|とぼ}しい。|Tengo pocos conocimientos.
長引く|ながびく|prolongarse|{会議|かいぎ}が {長引|ながび}く。|La reunión se alarga.
無神経|むしんけい|insensible, sin tacto|{無神経|むしんけい}な {言葉|ことば}に {怒|おこ}る。|Me enfadan sus palabras sin tacto.
引き締まる|ひきしまる|ponerse firme|{筋肉|きんにく}が {引き締|ひきし}まる。|Los músculos se tonifican.
渦巻き|うずまき|remolino, espiral|{海|うみ}に {渦巻|うずま}きが できる。|Se forma un remolino en el mar.
恩人|おんじん|benefactor|{先生|せんせい}は {私|わたし}の {恩人|おんじん}だ。|El profesor es mi benefactor.
各位|かくい|señores (en cartas)|{会員|かいいん} {各位|かくい}に お{知|し}らせします。|Aviso a todos los socios.
気取る|きどる|darse aires|{気取|きど}った {話|はな}し{方|かた}を する。|Habla con afectación.
糊|のり|pegamento, engrudo|{糊|のり}で {紙|かみ}を はる。|Pego el papel con cola.
雑|ざつ|descuidado, chapucero|{彼|かれ}の {仕事|しごと}は {雑|ざつ}だ。|Hace el trabajo de forma chapucera.
煮込む|にこむ|cocer a fuego lento|{肉|にく}と {野菜|やさい}を {煮込|にこ}む。|Cuezo carne y verdura a fuego lento.
秀才|しゅうさい|alumno brillante|{彼|かれ}は {学校|がっこう} {一|いち}の {秀才|しゅうさい}だ。|Es el alumno más brillante.
整列|せいれつ|ponerse en fila|{生徒|せいと}が {校庭|こうてい}に {整列|せいれつ}する。|Los alumnos forman en el patio.
対称|たいしょう|simetría|{左右|さゆう} {対称|たいしょう}の {建物|たてもの}。|Un edificio simétrico.
動詞|どうし|verbo|{動詞|どうし}の {形|かたち}を {変|か}える。|Cambio la forma del verbo.
怖がる|こわがる|tener miedo|^怖い
敷居|しきい|umbral|{敷居|しきい}を またぐ。|Cruzo el umbral.
洋式|ようしき|estilo occidental|{洋式|ようしき}の トイレを {使|つか}う。|Uso el aseo de estilo occidental.
練る|ねる|amasar, elaborar|{小麦粉|こむぎこ}を {水|みず}で {練|ね}る。|Amaso harina con agua.
消灯|しょうとう|apagar las luces|{寮|りょう}の {消灯|しょうとう}は {十一時|じゅういちじ}だ。|En la residencia apagan las luces a las once.
基づく|もとづく|basarse en|{事実|じじつ}に {基|もと}づく {話|はなし}。|Una historia basada en hechos.
引っかかる|ひっかかる|engancharse, caer en la trampa|^辞書
雨漏り|あまもり|gotera|{雨漏|あまも}りを {直|なお}す。|Arreglo la gotera.
仰向け|あおむけ|boca arriba|{仰向|あおむ}けに {寝|ね}る。|Duermo boca arriba.
見捨てる|みすてる|abandonar|{仲間|なかま}を {見捨|みす}てるな。|No abandones a tus compañeros.
荒っぽい|あらっぽい|rudo, brusco|{荒|あら}っぽい {運転|うんてん}を する。|Conduce con brusquedad.
荒い|あらい|violento, agitado|{今日|きょう}は {波|なみ}が {荒|あら}い。|Hoy hay fuerte oleaje.
純情|じゅんじょう|puro, candoroso|{純情|じゅんじょう}な {青年|せいねん}に {恋|こい}する。|Me enamoro de un joven candoroso.
清らか|きよらか|puro, limpio|{清|きよ}らかな {水|みず}が {流|なが}れる。|Corre agua pura.
脱線|だっせん|descarrilamiento, irse del tema|{電車|でんしゃ}が {脱線|だっせん}した。|El tren descarriló.
直角|ちょっかく|ángulo recto|{二本|にほん}の {線|せん}が {直角|ちょっかく}に {交|まじ}わる。|Dos líneas se cortan en ángulo recto.
適宜|てきぎ|según convenga|{適宜|てきぎ} {休憩|きゅうけい}を とる。|Descanso según convenga.
日光浴|にっこうよく|baño de sol|{庭|にわ}で {日光浴|にっこうよく}を する。|Tomo el sol en el jardín.
抜かす|ぬかす|omitir, saltarse|^竹
和らぐ|やわらぐ|suavizarse|{薬|くすり}で {痛|いた}みが {和|やわ}らぐ。|El dolor se alivia con la medicina.
和らげる|やわらげる|suavizar, aliviar|{音楽|おんがく}が {緊張|きんちょう}を {和|やわ}らげる。|La música alivia la tensión.
脇役|わきやく|papel secundario|{映画|えいが}で {脇役|わきやく}を {演|えん}じる。|Hago un papel secundario en la película.
椀|わん|cuenco (de sopa)|{椀|わん}に {汁|しる}を よそう。|Sirvo caldo en el cuenco.
偏る|かたよる|inclinarse hacia, ser parcial|{栄養|えいよう}が {偏|かたよ}る。|La nutrición se desequilibra.
目盛り|めもり|graduación, marca de medida|はかりの {目盛|めも}りを {読|よ}む。|Leo la escala de la balanza.
慣らす|ならす|acostumbrar, domar|^生活
競う|きそう|competir|^分かれる
形見|かたみ|recuerdo de un difunto|{母|はは}の {形見|かたみ}の {指輪|ゆびわ}。|Un anillo, recuerdo de mi madre.
腰掛ける|こしかける|sentarse|{木|き}の {腰掛|こしか}けを {作|つく}る。|Hago un asiento de madera.
腰掛け|こしかけ|asiento, trabajo provisional|{石|いし}に {腰掛|こしか}ける。|Me siento en una piedra.
惨め|みじめ|miserable, lamentable|{惨|みじ}めな {負|ま}け{方|かた}を する。|Pierde de forma lamentable.
失恋|しつれん|desengaño amoroso|{失恋|しつれん}して {旅|たび}に {出|で}る。|Me voy de viaje por un desengaño.
取り扱う|とりあつかう|manejar, tratar|{割|わ}れ{物|もの}を {丁寧|ていねい}に {取り扱|とりあつか}う。|Manejo con cuidado lo frágil.
取り寄せる|とりよせる|encargar, pedir que traigan|{本|ほん}を {外国|がいこく}から {取り寄|とりよ}せる。|Pido un libro al extranjero.
尽きる|つきる|agotarse|^尽くす
専念|せんねん|dedicación plena|{勉強|べんきょう}に {専念|せんねん}する。|Me dedico de lleno a estudiar.
全滅|ぜんめつ|aniquilación|{敵|てき}は {全滅|ぜんめつ}した。|El enemigo fue aniquilado.
操る|あやつる|manejar, manipular|{人形|にんぎょう}を {糸|いと}で {操|あやつ}る。|Manejo el títere con hilos.
彫る|ほる|tallar, esculpir|{木|き}に {名前|なまえ}を {彫|ほ}る。|Tallo el nombre en la madera.
伝染|でんせん|contagio, propagación|{人|ひと}から {人|ひと}へ {伝染|でんせん}する。|Se contagia de persona a persona.
毒薬|どくやく|veneno|{酒|さけ}に {毒薬|どくやく}を {入|い}れる。|Echa veneno en el sake.
符号|ふごう|signo, código|{地図|ちず}の {符号|ふごう}を {覚|おぼ}える。|Memorizo los signos del mapa.
魅惑|みわく|fascinación|その {声|こえ}に {魅惑|みわく}される。|Me fascina esa voz.
無礼|ぶれい|descortesía|{無礼|ぶれい}な {客|きゃく}を {追|お}い{返|かえ}す。|Despacho al cliente grosero.
立ち直る|たちなおる|recuperarse|^直る
殺到|さっとう|avalancha (de gente, pedidos)|{注文|ちゅうもん}が {殺到|さっとう}した。|Llovieron los pedidos.
取り出す|とりだす|sacar|かばんから {本|ほん}を {取り出|とりだ}す。|Saco un libro de la bolsa.
十字路|じゅうじろ|cruce de caminos|{十字路|じゅうじろ}で {右|みぎ}に {曲|ま}がる。|Giro a la derecha en el cruce.
助かる|たすかる|salvarse, venir bien|^奇跡
垂らす|たらす|dejar caer, colgar|{窓|まど}から {縄|なわ}を {垂|た}らす。|Dejo caer una cuerda por la ventana.
垂れる|たれる|colgar, gotear|{柳|やなぎ}の {枝|えだ}が {垂|た}れる。|Cuelgan las ramas del sauce.
姓名|せいめい|nombre y apellidos|{用紙|ようし}に {姓名|せいめい}を {書|か}く。|Escribo nombre y apellidos en el impreso.
相槌|あいづち|asentir al escuchar|{話|はなし}に {相槌|あいづち}を {打|う}つ。|Asiento mientras escucho.
担架|たんか|camilla|けが{人|にん}を {担架|たんか}で {運|はこ}ぶ。|Llevan al herido en camilla.
白線|はくせん|línea blanca|{白線|はくせん}の {内側|うちがわ}に {下|さ}がる。|Nos ponemos detrás de la línea blanca.
優越感|ゆうえつかん|sentimiento de superioridad|{優越感|ゆうえつかん}と {劣等感|れっとうかん}は {裏表|うらおもて}だ。|Superioridad e inferioridad son dos caras de lo mismo.
劣等感|れっとうかん|complejo de inferioridad|^優越感
余す|あます|dejar de sobra|{休|やす}みを {三日|みっか} {余|あま}す。|Me quedan tres días de vacaciones.
洋書|ようしょ|libro occidental|{洋書|ようしょ}の {売り場|うりば}は {上|うえ}だ。|La sección de libros extranjeros está arriba.
恋しい|こいしい|echar de menos|ふるさとが {恋|こい}しい。|Echo de menos mi tierra.
蕾|つぼみ|capullo (de flor)|{桜|さくら}の {蕾|つぼみ}が {開|ひら}く。|Se abren los capullos del cerezo.
擦る|こする|frotar|{眠|ねむ}くて {目|め}を {擦|こす}る。|Me froto los ojos de sueño.
節句|せっく|festividad estacional|{桃|もも}の {節句|せっく}を {祝|いわ}う。|Celebramos la fiesta de las niñas.
寝返り|ねがえり|darse la vuelta al dormir|{何度|なんど}も {寝返|ねがえ}りを {打|う}つ。|Doy muchas vueltas en la cama.
引力|いんりょく|gravitación, atracción|{月|つき}の {引力|いんりょく}で {潮|しお}が {動|うご}く。|La marea se mueve por la atracción lunar.
沿う|そう|seguir a lo largo de|^宿場
襖|ふすま|puerta corredera opaca|{襖|ふすま}を {開|あ}けて {入|はい}る。|Entro abriendo la puerta corredera.
夏至|げし|solsticio de verano|{夏至|げし}は {昼|ひる}が {長|なが}く、{冬至|とうじ}は {短|みじか}い。|En el solsticio de verano el día es largo y en el de invierno, corto.
冬至|とうじ|solsticio de invierno|^夏至
群がる|むらがる|agolparse|{駅前|えきまえ}に {人|ひと}が {群|むら}がる。|La gente se agolpa ante la estación.
群れる|むれる|formar grupo|^群れ
呼び捨て|よびすて|llamar sin tratamiento|{友|とも}だちを {呼び捨|よびす}てに する。|Llamo a mi amigo sin «san».
取り組む|とりくむ|abordar, dedicarse a|{新|あたら}しい {仕事|しごと}に {取り組|とりく}む。|Abordo un trabajo nuevo.
守衛|しゅえい|guarda de seguridad|{門|もん}に {守衛|しゅえい}が {立|た}つ。|Hay un guarda en la puerta.
恥じる|はじる|avergonzarse|^卑しい
透き通る|すきとおる|transparentarse|{川|かわ}の {水|みず}が {透き通|すきとお}る。|El agua del río es transparente.
背負う|せおう|llevar a la espalda|{重|おも}い {荷物|にもつ}を {背負|せお}う。|Cargo un bulto pesado a la espalda.
有頂天|うちょうてん|en la gloria, eufórico|{合格|ごうかく}して {有頂天|うちょうてん}に なる。|Estoy eufórico por aprobar.
儲け|もうけ|ganancia|^儲かる
思う存分|おもうぞんぶん|a placer, cuanto uno quiera|{思う存分|おもうぞんぶん} {食|た}べる。|Como cuanto quiero.
各々|おのおの|cada cual|{各々|おのおの}の {意見|いけん}を {述|の}べる。|Cada cual expone su opinión.
陰気|いんき|sombrío, lúgubre|{陰気|いんき}な {顔|かお}を するな。|No pongas esa cara tan lúgubre.
外面|がいめん|apariencia externa|{外面|がいめん}は いいが {心|こころ}は {冷|つめ}たい。|Por fuera es amable, pero es frío.
緩い|ゆるい|flojo, holgado|^涙腺
近寄る|ちかよる|aproximarse|{犬|いぬ}に {近寄|ちかよ}る。|Me acerco al perro.
近視|きんし|miopía|{私|わたし}は {近視|きんし}で {眼鏡|めがね}を かける。|Llevo gafas por miopía.
誤字|ごじ|errata|{誤字|ごじ}を {赤|あか}で {直|なお}す。|Corrijo las erratas en rojo.
取り締まる|とりしまる|controlar, reprimir|^取り締まり
取り戻す|とりもどす|recuperar|^落ち着き
出欠|しゅっけつ|asistencia o ausencia|{毎朝|まいあさ} {出欠|しゅっけつ}を とる。|Paso lista cada mañana.
比較的|ひかくてき|relativamente|{今日|きょう}は {比較的|ひかくてき} {暖|あたた}かい。|Hoy hace relativamente calor.
紛れる|まぎれる|confundirse entre, distraerse|{人込|ひとご}みに {紛|まぎ}れて {逃|に}げる。|Huye entre la multitud.
名詞|めいし|sustantivo|{名詞|めいし}と {動詞|どうし}を {分|わ}ける。|Separo sustantivos y verbos.
老いる|おいる|envejecer|{人|ひと}は {皆|みな} {老|お}いる。|Todos envejecemos.
重宝|ちょうほう|práctico, muy útil|この {鍋|なべ}は {重宝|ちょうほう}する。|Esta olla es muy útil.
騒々しい|そうぞうしい|ruidoso, bullicioso|{騒々|そうぞう}しい {教室|きょうしつ}。|Un aula ruidosa.
縫い目|ぬいめ|costura|{服|ふく}の {縫い目|ぬいめ}が {切|き}れた。|Se rompió la costura.
引き受ける|ひきうける|encargarse de|{大切|たいせつ}な {役|やく}を {引き受|ひきう}ける。|Asumo un papel importante.
引っ掛ける|ひっかける|enganchar, colgar|{上着|うわぎ}を {釘|くぎ}に {引っ掛|ひっか}ける。|Cuelgo la chaqueta en el clavo.
差し掛かる|さしかかる|acercarse a, llegar a|バスが {峠|とうげ}に {差し掛|さしか}かる。|El autobús llega al puerto.
雑煮|ぞうに|sopa de Año Nuevo con mochi|{正月|しょうがつ}に {雑煮|ぞうに}を {食|た}べる。|En Año Nuevo como zōni.
取り外す|とりはずす|desmontar|{古|ふる}い {看板|かんばん}を {取り外|とりはず}す。|Quito el letrero viejo.
心細い|こころぼそい|desamparado, inseguro|{夜|よる}の {一人歩|ひとりある}きは {心細|こころぼそ}い。|Da inseguridad andar solo de noche.
吹き込む|ふきこむ|entrar (viento), inculcar|{窓|まど}から {雪|ゆき}が {吹き込|ふきこ}む。|Entra nieve por la ventana.
生臭い|なまぐさい|que huele a pescado|{魚|さかな}の {生臭|なまぐさ}い におい。|El olor a pescado.
惜しい|おしい|lástima, por poco|^名残
担ぐ|かつぐ|llevar al hombro|{大|おお}きな {荷|に}を {担|かつ}ぐ。|Llevo una gran carga al hombro.
懲りる|こりる|escarmentar|{一度|いちど}の {失敗|しっぱい}で {懲|こ}りる。|Escarmiento con un solo fallo.
定休日|ていきゅうび|día de cierre|{水曜|すいよう}は {店|みせ}の {定休日|ていきゅうび}だ。|El miércoles cierra la tienda.
熱中|ねっちゅう|entusiasmarse con|{将棋|しょうぎ}に {熱中|ねっちゅう}する。|Me apasiono con el shōgi.
養う|やしなう|mantener, cultivar|{家族|かぞく}を {養|やしな}う。|Mantengo a mi familia.
片思い|かたおもい|amor no correspondido|{長|なが}い {片思|かたおも}いが {終|お}わる。|Se acaba un largo amor no correspondido.
目覚ましい|めざましい|notable, espectacular|{目覚|めざ}ましい {発展|はってん}を とげる。|Logra un desarrollo espectacular.
立て直す|たてなおす|reconstruir, enderezar|{計画|けいかく}を {立て直|たてなお}す。|Replanteo el plan.
割り切る|わりきる|tomárselo con pragmatismo|{仕事|しごと}と {割り切|わりき}る。|Me lo tomo como trabajo y ya está.
寝かせる|ねかせる|acostar, dejar reposar|^寝る
身振り|みぶり|gesto|{身振|みぶ}りで {伝|つた}える。|Me comunico con gestos.
張り切る|はりきる|estar animado, ponerse a tope|{新人|しんじん}が {張り切|はりき}って {働|はたら}く。|El nuevo trabaja con entusiasmo.
突き刺す|つきさす|clavar, atravesar|{槍|やり}を {地面|じめん}に {突き刺|つきさ}す。|Clavo la lanza en el suelo.
分子式|ぶんししき|fórmula molecular|{水|みず}の {分子式|ぶんししき}を {書|か}く。|Escribo la fórmula del agua.
履歴|りれき|historial|{通話|つうわ}の {履歴|りれき}を {消|け}す。|Borro el historial de llamadas.
割り込む|わりこむ|colarse, interrumpir|{列|れつ}に {割り込|わりこ}むな。|No te cueles.
握り締める|にぎりしめる|agarrar con fuerza|{母|はは}の {手|て}を {握り締|にぎりし}める。|Aprieto la mano de mi madre.
割り当てる|わりあてる|asignar|^割り当て
戸締まり|とじまり|cerrar puertas y ventanas|{寝|ね}る {前|まえ}に {戸締|とじ}まりを する。|Cierro todo antes de acostarme.
誤る|あやまる|equivocarse, errar|{論理|ろんり}に {誤|あやま}りが ある。|Hay un error de lógica.
浸す|ひたす|sumergir, remojar|^浸る
絶える|たえる|extinguirse, cesar|{絶え間|たえま}なく {雪|ゆき}が {降|ふ}る。|Nieva sin interrupción.
草履|ぞうり|sandalias japonesas|{着物|きもの}に {草履|ぞうり}を {合|あ}わせる。|Combino el kimono con sandalias.
直進|ちょくしん|seguir recto|{次|つぎ}の {角|かど}まで {直進|ちょくしん}する。|Siga recto hasta la próxima esquina.
瓶詰め|びんづめ|embotellado|{瓶詰|びんづ}めの ジャムを {買|か}う。|Compro mermelada en bote.
婿|むこ|yerno, novio|{娘|むすめ}の {婿|むこ}は {医者|いしゃ}だ。|Mi yerno es médico.
欲張り|よくばり|avaricioso|{欲張|よくば}りな {犬|いぬ}の {話|はなし}。|El cuento del perro avaricioso.
途切れる|とぎれる|interrumpirse|{道|みち}が {途切|とぎ}れる。|El camino se interrumpe.
物干し|ものほし|tendedero|{屋上|おくじょう}に {物干|ものほ}しが ある。|En la azotea hay un tendedero.
悪用|あくよう|mal uso|{名前|なまえ}を {悪用|あくよう}される。|Usan mi nombre con mala fe.
横取り|よこどり|arrebatar, quitar|{財産|ざいさん}を {横取|よこど}りする。|Se apropia de los bienes ajenos.
及び|および|y, así como|^及ぶ
狭める|せばめる|estrechar|{範囲|はんい}を {狭|せば}める。|Reduzco el alcance.
神輿|みこし|santuario portátil|{祭|まつ}りで {神輿|みこし}を {担|かつ}ぐ。|Llevamos el santuario portátil en la fiesta.
質素|しっそ|sencillo, frugal|^暮らし
取り上げる|とりあげる|coger, tratar (un tema), quitar|{新聞|しんぶん}が {事件|じけん}を {取り上|とりあ}げる。|El periódico trata el caso.
敏速|びんそく|presto, veloz|{敏速|びんそく}に {行動|こうどう}する。|Actúo con presteza.
焦る|あせる|impacientarse|{結果|けっか}を {出|だ}そうと {焦|あせ}る。|Me impaciento por obtener resultados.
生き返る|いきかえる|revivir|{雨|あめ}で {草木|くさき}が {生き返|いきかえ}る。|Las plantas reviven con la lluvia.
設ける|もうける|establecer, preparar|{相談|そうだん}の {窓口|まどぐち}を {設|もう}ける。|Se crea un punto de atención.
粗い|あらい|basto, áspero|この {布|ぬの}は {目|め}が {粗|あら}い。|Esta tela es basta.
秘訣|ひけつ|secreto, clave del éxito|{長寿|ちょうじゅ}の {秘訣|ひけつ}を {聞|き}く。|Pregunto el secreto de la longevidad.
返る|かえる|volver (a su estado)|{借金|しゃっきん}を {返|かえ}す。|Devuelvo la deuda.
罠|わな|trampa|{罠|わな}で {猪|いのしし}を {捕|と}る。|Cazan jabalíes con trampas.
打ち明ける|うちあける|confesar, sincerarse|{友|とも}に {秘密|ひみつ}を {打ち明|うちあ}ける。|Le confieso un secreto a un amigo.
衛生的|えいせいてき|higiénico|{台所|だいどころ}を {衛生的|えいせいてき}に {保|たも}つ。|Mantengo higiénica la cocina.
気絶|きぜつ|desmayo|{驚|おどろ}いて {気絶|きぜつ}した。|Se desmayó del susto.
隙|すき|resquicio, descuido|{相手|あいて}の {隙|すき}を つく。|Aprovecho un descuido del rival.
思い直す|おもいなおす|recapacitar|{辞|や}めるのを {思い直|おもいなお}す。|Recapacito y no lo dejo.
耳障り|みみざわり|molesto al oído|{耳障|みみざわ}りな {音|おと}が する。|Se oye un ruido molesto.
取り掛かる|とりかかる|ponerse a, empezar|{宿題|しゅくだい}に {取り掛|とりか}かる。|Me pongo con los deberes.
渋る|しぶる|mostrarse reacio|{返事|へんじ}を {渋|しぶ}る。|Se resiste a contestar.
清い|きよい|puro, limpio|{清|きよ}い {心|こころ}で {祈|いの}る。|Rezo con el corazón puro.
俗語|ぞくご|jerga, argot|{若者|わかもの}の {俗語|ぞくご}を {覚|おぼ}える。|Aprendo la jerga juvenil.
煩わしい|わずらわしい|fastidioso|{煩|わずら}わしい {手続|てつづ}きが {多|おお}い。|Hay muchos trámites fastidiosos.
不純|ふじゅん|impuro|{動機|どうき}が {不純|ふじゅん}だ。|El motivo es impuro.
弁償|べんしょう|pagar los daños|{割|わ}った {皿|さら}を {弁償|べんしょう}する。|Pago el plato que rompí.
補う|おぎなう|compensar, complementar|{不足|ふそく}を {補|おぎな}う。|Suplo la carencia.
余分|よぶん|sobrante|{余分|よぶん}な {金|きん}は ない。|No tengo dinero de más.
洒落|しゃれ|juego de palabras, broma|^洒落る
荒々しい|あらあらしい|violento, salvaje|{荒々|あらあら}しい {声|こえ}で {叫|さけ}ぶ。|Grita con voz violenta.
引き戻す|ひきもどす|hacer volver, retirar|{話|はなし}を {元|もと}に {引き戻|ひきもど}す。|Hago volver la conversación al tema.
甘やかす|あまやかす|malcriar|^甘い
狭まる|せばまる|estrecharse|{道|みち}が {急|きゅう}に {狭|せば}まる。|El camino se estrecha de golpe.
句読点|くとうてん|signos de puntuación|{文|ぶん}に {句読点|くとうてん}を {打|う}つ。|Pongo signos de puntuación.
手振り|てぶり|gesto con las manos|{手振|てぶ}りを {交|まじ}えて {話|はな}す。|Habla gesticulando.
付け加える|つけくわえる|añadir|{一言|ひとこと} {付け加|つけくわ}える。|Añado unas palabras.
紛らわしい|まぎらわしい|que se presta a confusión|{二|ふた}つの {字|じ}は {紛|まぎ}らわしい。|Las dos letras se confunden.
立て替える|たてかえる|adelantar dinero por otro|{友|とも}だちの {分|ぶん}を {立て替|たてか}える。|Adelanto la parte de mi amigo.
隣り合う|となりあう|estar uno al lado del otro|{隣り合|となりあ}う {二|ふた}つの {国|くに}。|Dos países vecinos.
隣り合わせ|となりあわせ|contiguo|{危険|きけん}と {隣り合|となりあ}わせの {仕事|しごと}。|Un trabajo que roza el peligro.
振る舞う|ふるまう|comportarse|{自由|じゆう}に {振る舞|ふるま}う。|Se comporta con libertad.
見逃す|みのがす|dejar pasar, no ver|{大|おお}きな ミスを {見逃|みのが}す。|Paso por alto un gran fallo.
禁句|きんく|palabra tabú|「{落|お}ちる」は {受験生|じゅけんせい}に {禁句|きんく}だ。|«Caer» es palabra tabú para los examinandos.
四捨五入|ししゃごにゅう|redondeo|{小数|しょうすう}を {四捨五入|ししゃごにゅう}する。|Redondeo los decimales.
死人|しにん|muerto|{死人|しにん}に {口|くち}なし。|Los muertos no hablan.
助詞|じょし|partícula gramatical|{助詞|じょし}を {正|ただ}しく {使|つか}う。|Uso bien las partículas.
乗り込む|のりこむ|subirse a|タクシーに {乗り込|のりこ}む。|Me subo al taxi.
責める|せめる|reprochar, culpar|{自分|じぶん}を {責|せ}めるな。|No te culpes.
待ち伏せ|まちぶせ|emboscada|{敵|てき}を {待ち伏|まちぶ}せする。|Tienden una emboscada al enemigo.
通じる|つうじる|comunicar, entenderse|{英語|えいご}が {通|つう}じる {店|みせ}。|Una tienda donde se entienden en inglés.
勇ましい|いさましい|valiente|{勇|いさ}ましい {太鼓|たいこ}の {音|おと}。|El sonido valiente de los tambores.
扇形|おうぎがた|forma de abanico|{扇形|おうぎがた}に {広|ひろ}がる {町|まち}。|Una ciudad en forma de abanico.
情けない|なさけない|lamentable, vergonzoso|{情|なさ}けない {負|ま}け{方|かた}だ。|Es una derrota vergonzosa.
見比べる|みくらべる|comparar mirando|{二枚|にまい}の {写真|しゃしん}を {見比|みくら}べる。|Comparo dos fotos.
下調べ|したしらべ|preparación previa|{授業|じゅぎょう}の {下調|したしら}べを する。|Preparo la clase de antemano.
見張る|みはる|vigilar, abrir los ojos|{倉庫|そうこ}を {見張|みは}る。|Vigilo el almacén.
降参|こうさん|rendirse|もう だめだ、{降参|こうさん}だ。|No puedo más, me rindo.
冊|さつ|contador de libros|{本|ほん}を {五|ご}{冊|さつ} {借|か}りる。|Tomo prestados cinco libros.
治まる|おさまる|calmarse (dolor)|{痛|いた}みが {治|おさ}まった。|Se calmó el dolor.
治める|おさめる|gobernar, pacificar|{王|おう}が {国|くに}を {治|おさ}める。|El rey gobierna el país.
煮詰める|につめる|reducir cociendo|ジャムを {弱火|よわび}で {煮詰|につ}める。|Reduzco la mermelada a fuego lento.
取り返す|とりかえす|recobrar|{盗|ぬす}まれた {金|きん}を {取り返|とりかえ}す。|Recupero el dinero robado.
縮まる|ちぢまる|reducirse, encogerse|{洗|あら}って セーターが {縮|ちぢ}まる。|El jersey se encoge al lavarlo.
卑怯|ひきょう|cobarde, rastrero|{卑怯|ひきょう}な {手|て}を {使|つか}うな。|No uses trucos rastreros.
霧雨|きりさめ|lluvia fina|{霧雨|きりさめ}が {町|まち}を ぬらす。|La llovizna moja la ciudad.
滅多|めった|raramente|^滅多に
余談|よだん|digresión|これは {余談|よだん}ですが。|Esto es un inciso, pero…
乱雑|らんざつ|desordenado|{机|つくえ}の {上|うえ}が {乱雑|らんざつ}だ。|La mesa está desordenada.
気難しい|きむずかしい|difícil de contentar|{祖父|そふ}は {気難|きむずか}しい {人|ひと}だ。|Mi abuelo es difícil de contentar.
錆|さび|óxido|{鉄|てつ}の {錆|さび}を {落|お}とす。|Quito el óxido del hierro.
引きつける|ひきつける|atraer|^辞書
画数|かくすう|número de trazos|{漢字|かんじ}の {画数|かくすう}を {数|かぞ}える。|Cuento los trazos del kanji.
怪しむ|あやしむ|sospechar|^怪しい
慣用句|かんようく|frase hecha|^部分
月初め|つきはじめ|principio de mes|{月初|つきはじ}めは {仕事|しごと}が {多|おお}い。|A principios de mes hay mucho trabajo.
言い返す|いいかえす|replicar|{先輩|せんぱい}に {言い返|いいかえ}す。|Le replico a un compañero mayor.
更ける|ふける|avanzar (la noche)|{夜|よる}が {更|ふ}ける。|Avanza la noche.
散らす|ちらす|esparcir|{部屋|へや}に おもちゃを {散|ち}らす。|Esparce los juguetes por la habitación.
思い込む|おもいこむ|estar convencido (erróneamente)|{本当|ほんとう}だと {思い込|おもいこ}む。|Me convenzo de que es verdad.
乗り遅れる|のりおくれる|perder (el tren)|{終電|しゅうでん}に {乗り遅|のりおく}れる。|Pierdo el último tren.
絶交|ぜっこう|romper la amistad|{彼|かれ}とは もう {絶交|ぜっこう}だ。|Rompo mi amistad con él.
全速力|ぜんそくりょく|a toda velocidad|{全速力|ぜんそくりょく}で {逃|に}げる。|Huye a toda velocidad.
同類|どうるい|de la misma clase|{彼|かれ}も {同類|どうるい}だ。|Él es de la misma calaña.
つけ込む|つけこむ|aprovecharse de (debilidad)|^弱み
払い戻す|はらいもどす|reembolsar|{切符|きっぷ}の {代金|だいきん}を {払い戻|はらいもど}す。|Reembolsan el billete.
溶け込む|とけこむ|integrarse, disolverse|{新|あたら}しい {町|まち}に {溶け込|とけこ}む。|Me integro en la nueva ciudad.
立ち去る|たちさる|marcharse|{黙|だま}って その{場|ば}を {立ち去|たちさ}る。|Me marcho en silencio.
押し売り|おしうり|venta agresiva|{押し売|おしう}りを {断|ことわ}る。|Rechazo la venta agresiva.
勧める|すすめる|recomendar|{友|とも}に この {本|ほん}を {勧|すす}める。|Recomiendo este libro a un amigo.
慎む|つつしむ|abstenerse, ser prudente|^淫ら
麻痺|まひ|parálisis|{足|あし}が {麻痺|まひ}する。|Se me paralizan las piernas.
省みる|かえりみる|hacer examen de conciencia|{自分|じぶん}の {行|おこな}いを {省|かえり}みる。|Reflexiono sobre mis actos.
引き伸ばす|ひきのばす|ampliar, alargar|^伸ばす
哀れむ|あわれむ|compadecer|^哀れ
悪賢い|わるがしこい|astuto, taimado|{悪賢|わるがしこ}い {狐|きつね}の {話|はなし}。|El cuento del zorro astuto.
暗闇|くらやみ|oscuridad total|{暗闇|くらやみ}で {猫|ねこ}の {目|め}が {光|ひか}る。|En la oscuridad brillan los ojos del gato.
案|あん|propuesta, plan|{新|あたら}しい {案|あん}を {出|だ}す。|Presento una propuesta.
位|くらい|puesto, rango|{高|たか}い {位|くらい}に つく。|Ocupa un alto rango.
委ねる|ゆだねる|confiar, encomendar|{判断|はんだん}を {専門家|せんもんか}に {委|ゆだ}ねる。|Confío la decisión a un experto.
慰める|なぐさめる|consolar|{泣|な}く {友|とも}を {慰|なぐさ}める。|Consuelo a mi amigo que llora.
易い|やすい|fácil de|この {薬|くすり}は {飲|の}み {易|やす}い。|Esta medicina es fácil de tomar.
遺失物|いしつぶつ|objeto extraviado|{駅|えき}の {遺失物|いしつぶつ}の {係|かかり}。|El encargado de objetos perdidos.
一斉に|いっせいに|todos a la vez|^一斉
一般に|いっぱんに|en general|^一般
引き抜く|ひきぬく|arrancar|{雑草|ざっそう}を {引き抜|ひきぬ}く。|Arranco las malas hierbas.
引き裂く|ひきさく|desgarrar|{布|ぬの}を {二|ふた}つに {引き裂|ひきさ}く。|Rasgo la tela en dos.
雨宿り|あまやどり|resguardarse de la lluvia|{軒|のき}の {下|した}で {雨宿|あまやど}りする。|Me resguardo de la lluvia bajo el alero.
運良く|うんよく|por suerte|{運良|うんよ}く {席|せき}が {空|あ}いた。|Por suerte quedó un asiento libre.
運転士|うんてんし|maquinista|{電車|でんしゃ}の {運転士|うんてんし}に なりたい。|Quiero ser maquinista.
円周|えんしゅう|circunferencia|{円周|えんしゅう}の {長|なが}さを {求|もと}める。|Calculo la circunferencia.
煙たい|けむたい|molesto por el humo|たき{火|び}が {煙|けむ}たい。|La hoguera da mucho humo.
煙る|けむる|humear|{遠|とお}くの {山|やま}が {煙|けむ}る。|Los montes lejanos se ven brumosos.
凹む|へこむ|hundirse, abollarse|{車|くるま}の ドアが {凹|へこ}む。|Se abolla la puerta del coche.
横着|おうちゃく|vago, descarado|{横着|おうちゃく}しないで {自分|じぶん}で やれ。|No seas vago y hazlo tú.
恩知らず|おんしらず|desagradecido|{恩知|おんし}らずな {男|おとこ}だ。|Es un desagradecido.
仮|かり|provisional, temporal|^仮に
仮名遣い|かなづかい|ortografía del kana|{仮名遣|かなづか}いを {正|ただ}す。|Corrijo la ortografía del kana.
解ける|とける|resolverse, desatarse|^難問
灰|はい|ceniza|{薪|たきぎ}が {燃|も}えて {灰|はい}に なる。|La leña se vuelve ceniza.
街|まち|calle comercial, ciudad|^治安
各国|かっこく|cada país|{各国|かっこく}の {代表|だいひょう}が {話し合|はなしあ}う。|Dialogan los delegados de cada país.
各種|かくしゅ|toda clase de|{各種|かくしゅ}の {割引|わりびき}が ある。|Hay todo tipo de descuentos.
学割|がくわり|descuento de estudiante|{学割|がくわり}で {切符|きっぷ}を {買|か}う。|Compro el billete con descuento de estudiante.
裂く|さく|rasgar, separar|{紙|かみ}を {縦|たて}に {裂|さ}く。|Rasgo el papel a lo largo.
割り引く|わりびく|descontar|{団体|だんたい}は {一割|いちわり} {割り引|わりび}く。|A los grupos se les descuenta un 10 %.
噛み付く|かみつく|morder|{犬|いぬ}が {足|あし}に {噛み付|かみつ}く。|El perro me muerde la pierna.
寒暖計|かんだんけい|termómetro ambiental|{寒暖計|かんだんけい}が {零度|れいど}を {示|しめ}す。|El termómetro marca cero.
漢和|かんわ|chino-japonés (diccionario)|{漢和|かんわ}の {辞典|じてん}で {漢字|かんじ}を {引|ひ}く。|Busco el kanji en el diccionario.
緩める|ゆるめる|aflojar|^涙腺
間抜け|まぬけ|bobo|{間抜|まぬ}けな {失敗|しっぱい}を する。|Cometo un fallo tonto.
間柄|あいだがら|relación entre personas|{二人|ふたり}は {師弟|してい}の {間柄|あいだがら}だ。|Son maestro y discípulo.
含める|ふくめる|incluir|^含む
眼差し|まなざし|mirada|{優|やさ}しい {眼差|まなざ}しで {見|み}る。|Mira con dulzura.
企み|たくらみ|intriga, plan oculto|{敵|てき}の {企|たくら}みを {見破|みやぶ}る。|Descubro el plan del enemigo.
幾|いく|cuánto, unos (prefijo)|{幾|いく}つもの {山|やま}を {越|こ}える。|Cruzo varias montañas.
幾日|いくにち|cuántos días, varios días|あれから {幾日|いくにち}か {過|す}ぎた。|Pasaron unos días desde entonces.
欺く|あざむく|engañar|{人|ひと}の {目|め}を {欺|あざむ}く。|Engaño la vista de la gente.
汲む|くむ|sacar agua, comprender|{井戸|いど}の {水|みず}を {汲|く}む。|Saco agua del pozo.
旧|きゅう|antiguo, ex-|{旧|きゅう}の {正月|しょうがつ}を {祝|いわ}う。|Celebran el Año Nuevo antiguo.
漁る|あさる|rebuscar, pescar|{引き出|ひきだ}しを {漁|あさ}る。|Rebusco en el cajón.
共和国|きょうわこく|república|フランスは {共和国|きょうわこく}だ。|Francia es una república.
極めて|きわめて|extremadamente|^極める
近眼|きんがん|miope|{近眼|きんがん}なので {前|まえ}に {座|すわ}る。|Me siento delante porque soy miope.
金儲け|かねもうけ|hacer dinero|{金儲|かねもう}けの {話|はなし}に {乗|の}る。|Me apunto a un negocio para ganar dinero.
苦味|にがみ|amargor|コーヒーの {苦味|にがみ}が {好|す}きだ。|Me gusta el amargor del café.
虚しい|むなしい|vacío, inútil|{虚|むな}しい {努力|どりょく}だった。|Fue un esfuerzo inútil.
凹み|くぼみ|hueco, abolladura|{道|みち}の {凹|くぼ}みに {水|みず}が たまる。|El agua se acumula en el hueco del camino.
訓読み|くんよみ|lectura kun (de un kanji)|「{山|やま}」の {訓読|くんよ}みは「やま」だ。|La lectura kun de 山 es «yama».
恵む|めぐむ|dar por caridad, bendecir|^境遇
敬う|うやまう|respetar, honrar|お{年寄|としよ}りを {敬|うやま}う。|Respeto a los ancianos.
敬具|けいぐ|atentamente (carta)|{手紙|てがみ}を「{敬具|けいぐ}」で {結|むす}ぶ。|Cierro la carta con «atentamente».
芸能人|げいのうじん|famoso, artista|{芸能人|げいのうじん}に サインを もらう。|Un famoso me firma un autógrafo.
欠く|かく|carecer de|^欠ける
結う|ゆう|peinar, atar el pelo|{母|はは}が {娘|むすめ}の {髪|かみ}を {結|ゆ}う。|La madre peina a su hija.
見せ掛け|みせかけ|apariencia falsa|{見せ掛|みせか}けの {優|やさ}しさ。|Una amabilidad fingida.
見損なう|みそこなう|perderse, juzgar mal|{人気|にんき}の ドラマを {見損|みそこ}なう。|Me pierdo la serie de moda.
言い表す|いいあらわす|expresar con palabras|{言葉|ことば}では {言い表|いいあらわ}せない。|No se puede expresar con palabras.
互い違い|たがいちがい|alternado|{色|いろ}を {互い違|たがいちが}いに {並|なら}べる。|Alterno los colores.
御中|おんちゅう|a la atención de (empresa)|{会社|かいしゃ}の {宛名|あてな}に「{御中|おんちゅう}」と {書|か}く。|En el sobre a la empresa escribo «onchū».
厚かましい|あつかましい|caradura|^厚い
向け|むけ|destinado a|^手引き
垢|あか|suciedad, roña|{耳|みみ}の {垢|あか}を {取|と}る。|Me limpio la cera de los oídos.
行き届く|いきとどく|estar bien atendido|{掃除|そうじ}が {行き届|いきとど}いた {宿|やど}。|Una posada bien cuidada.
惚れる|ほれる|enamorarse perdidamente|{歌声|うたごえ}に {惚|ほ}れる。|Me enamoro de su voz.
砕ける|くだける|hacerse añicos|^塊
祭日|さいじつ|día de fiesta|{祭日|さいじつ}は {銀行|ぎんこう}が {休|やす}みだ。|En festivo cierra el banco.
裁く|さばく|juzgar|{罪人|ざいにん}を {裁|さば}く。|Juzgan al reo.
裁つ|たつ|cortar (tela)|{着物|きもの}の {布|ぬの}を {裁|た}つ。|Corto la tela del kimono.
冴える|さえる|estar despejado, lúcido|{今日|きょう}は {頭|あたま}が {冴|さ}える。|Hoy tengo la mente despejada.
作り笑い|つくりわらい|risa forzada|{作り笑|つくりわら}いを {浮|う}かべる。|Pongo una sonrisa forzada.
刷る|する|imprimir|{年賀状|ねんがじょう}を {刷|す}る。|Imprimo tarjetas de Año Nuevo.
殺気|さっき|instinto asesino|{背中|せなか}に {殺気|さっき}を {感|かん}じる。|Noto intenciones asesinas a mi espalda.
初めに|はじめに|al principio|{初|はじ}めに {名前|なまえ}を {言|い}う。|Primero digo mi nombre.
思い当たる|おもいあたる|caer en la cuenta|{原因|げんいん}に {思い当|おもいあ}たる。|Caigo en la causa.
射す|さす|iluminar (luz)|{窓|まど}から {朝日|あさひ}が {射|さ}す。|Entra el sol de la mañana por la ventana.
取り巻く|とりまく|rodear|{記者|きしゃ}が {大臣|だいじん}を {取り巻|とりま}く。|Los periodistas rodean al ministro.
取り除く|とりのぞく|eliminar, quitar|{魚|さかな}の {骨|ほね}を {取り除|とりのぞ}く。|Quito las espinas.
取り入れる|とりいれる|adoptar, introducir|{外国|がいこく}の {文化|ぶんか}を {取り入|とりい}れる。|Adoptan la cultura extranjera.
取り柄|とりえ|punto a favor|{正直|しょうじき}なのが {彼|かれ}の {取り柄|とりえ}だ。|Su virtud es la sinceridad.
手応え|てごたえ|respuesta, resistencia notable|{試験|しけん}に {手応|てごた}えを {感|かん}じる。|Siento que el examen me ha ido bien.
殊に|ことに|especialmente|{今年|ことし}は {殊|こと}に {雪|ゆき}が {多|おお}い。|Este año hay especialmente mucha nieve.
呪い|のろい|maldición|^呪う
就く|つく|ocupar (un puesto)|^専務
従える|したがえる|llevar consigo, dominar|^指示
縮れる|ちぢれる|rizarse|{毛|け}が {縮|ちぢ}れて いる。|Tiene el pelo rizado.
瞬く|またたく|parpadear, titilar|{星|ほし}が {瞬|またた}く {夜|よる}。|Una noche de estrellas titilantes.
準急|じゅんきゅう|tren semiexprés|{準急|じゅんきゅう}は この {駅|えき}に {止|と}まる。|El semiexprés para en esta estación.
書き言葉|かきことば|lengua escrita|^話し言葉
書き取る|かきとる|escribir al dictado|{先生|せんせい}の {話|はなし}を {書き取|かきと}る。|Anoto lo que dice el profesor.
書き取り|かきとり|dictado|{漢字|かんじ}の {書き取|かきと}りを する。|Hago dictado de kanji.
諸|しょ|varios (prefijo)|{諸|しょ} {問題|もんだい}を {解決|かいけつ}する。|Resuelvo diversos problemas.
除く|のぞく|excepto, eliminar|{日曜|にちよう}を {除|のぞ}く {毎日|まいにち} {働|はたら}く。|Trabajo todos los días salvo el domingo.
小数|しょうすう|decimal|{小数|しょうすう}を {分数|ぶんすう}に {直|なお}す。|Paso el decimal a fracción.
消火器|しょうかき|extintor|{廊下|ろうか}に {消火器|しょうかき}を {置|お}く。|Ponen un extintor en el pasillo.
省く|はぶく|omitir, ahorrar|{無駄|むだ}を {省|はぶ}く。|Elimino lo superfluo.
障る|さわる|afectar, molestar|{夜更|よふ}かしは {体|からだ}に {障|さわ}る。|Trasnochar afecta a la salud.
拭う|ぬぐう|enjugar, limpiar|{涙|なみだ}を {手|て}で {拭|ぬぐ}う。|Me enjugo las lágrimas con la mano.
職歴|しょくれき|experiencia laboral|{履歴書|りれきしょ}に {職歴|しょくれき}を {書|か}く。|Pongo mi experiencia en el currículum.
寝付く|ねつく|conciliar el sueño|{子|こ}どもが やっと {寝付|ねつ}く。|El niño por fin se duerme.
真四角|ましかく|perfectamente cuadrado|^折る
神業|かみわざ|obra divina, proeza|{彼|かれ}の {手術|しゅじゅつ}は {神業|かみわざ}だ。|Sus operaciones son una proeza.
親不孝|おやふこう|mal hijo|{親不孝|おやふこう}な {息子|むすこ}を {許|ゆる}す。|Perdona al mal hijo.
進める|すすめる|hacer avanzar|^円滑
塵|ちり|polvo, mota|{空気|くうき}{中|ちゅう}の {塵|ちり}を {吸|す}う。|Aspiro el polvo del aire.
図示|ずし|mostrar con un gráfico|{行|い}き{方|かた}を {地図|ちず}で {図示|ずし}する。|Muestro la ruta en un mapa.
推量|すいりょう|suposición|{推量|すいりょう}の {形|かたち}を {学|まな}ぶ。|Estudio la forma de suposición.
性|せい|sexo, naturaleza|{性|せい}の {問題|もんだい}を {扱|あつか}う {本|ほん}。|Un libro sobre el sexo.
整数|せいすう|número entero|{整数|せいすう}だけを {使|つか}う。|Uso solo números enteros.
精一杯|せいいっぱい|con todas mis fuerzas|{精一杯|せいいっぱい} {声|こえ}を {出|だ}す。|Grito con todas mis fuerzas.
製|せい|hecho en, fabricado|{日本|にほん}{製|せい}の {時計|とけい}を {買|か}う。|Compro un reloj japonés.
赤面|せきめん|sonrojarse|{人前|ひとまえ}で {赤面|せきめん}する。|Me sonrojo en público.
摂氏|せっし|grados centígrados|{気温|きおん}は {摂氏|せっし} {三十度|さんじゅうど}だ。|La temperatura es de 30 °C.
折りたたみ|おりたたみ|plegable|^鶴
説|せつ|teoría, opinión|^説く
説く|とく|explicar, predicar|{新|あたら}しい {説|せつ}を {説|と}く {学者|がくしゃ}。|Un sabio que expone una nueva teoría.
絶えず|たえず|sin cesar|^過労
絶え間なく|たえまなく|ininterrumpidamente|^絶える
占める|しめる|ocupar (un porcentaje)|{若者|わかもの}が {半分|はんぶん}を {占|し}める。|Los jóvenes ocupan la mitad.
煽る|あおる|avivar, instigar|{風|かぜ}が {火|ひ}を {煽|あお}る。|El viento aviva el fuego.
前略|ぜんりゃく|obviando preámbulos (carta)|「{前略|ぜんりゃく}」で {手紙|てがみ}を {始|はじ}める。|Empiezo la carta con «zenryaku».
全|ぜん|todo (prefijo)|{全|ぜん} {商品|しょうひん}が {半額|はんがく}だ。|Todos los artículos a mitad de precio.
全く|まったく|por completo, en absoluto|{全|まった}く {知|し}らない {町|まち}。|Una ciudad totalmente desconocida.
全快|ぜんかい|recuperación total|{病気|びょうき}が {全快|ぜんかい}する。|Me recupero del todo.
掃く|はく|barrer|^ほうき
憎らしい|にくらしい|odioso|^憎む
対|つい|par, pareja (de cosas)|{対|つい}の {人形|にんぎょう}を {飾|かざ}る。|Coloco una pareja de muñecos.
待ち兼ねる|まちかねる|esperar con impaciencia|{夏休|なつやす}みを {待ち兼|まちか}ねる。|Espero impaciente las vacaciones.
怠ける|なまける|holgazanear|{仕事|しごと}を {怠|なま}ける。|Holgazaneo en el trabajo.
退ける|しりぞける|rechazar, apartar|{反対|はんたい}の {声|こえ}を {退|しりぞ}ける。|Rechaza las voces en contra.
大概|たいがい|por lo general|{日曜|にちよう}は {大概|たいがい} {家|いえ}に いる。|Los domingos suelo estar en casa.
単数|たんすう|singular (gramática)|{英語|えいご}の {単数|たんすう}と {複数|ふくすう}の {形|かたち}。|El singular y el plural en inglés.
段落|だんらく|párrafo|{段落|だんらく}ごとに {要旨|ようし}を まとめる。|Resumo la idea de cada párrafo.
遅らす|おくらす|retrasar|^急ぐ
著す|あらわす|escribir (una obra)|{博士|はかせ}が {歴史|れきし}の {本|ほん}を {著|あらわ}す。|El doctor escribe un libro de historia.
超|ちょう|super-, ultra-|{超|ちょう} {満員|まんいん}の {会場|かいじょう}。|Un recinto abarrotado.
直に|じきに|enseguida (coloquial)|{直|じき}に {雨|あめ}も やむだろう。|Pronto dejará de llover.
沈める|しずめる|hundir|^沈む
追い抜く|おいぬく|adelantar, superar|{前|まえ}の {車|くるま}を {追い抜|おいぬ}く。|Adelanto al coche de delante.
追伸|ついしん|posdata|{手紙|てがみ}に {追伸|ついしん}を {書|か}く。|Añado una posdata a la carta.
綴じる|とじる|encuadernar|{書類|しょるい}を ひもで {綴|と}じる。|Encuaderno los papeles con un cordón.
爪楊枝|つまようじ|palillo de dientes|{爪楊枝|つまようじ}で {歯|は}を {掃除|そうじ}する。|Me limpio los dientes con un palillo.
吊る|つる|colgar (de una cuerda)|^飾り
釣り合う|つりあう|estar equilibrado|^釣り合い
釣り合い|つりあい|equilibrio, proporción|{左右|さゆう}の {釣り合|つりあ}いを とる。|Equilibro los dos lados.
摘む|つむ|recoger (flores)|^野原
徹底的|てっていてき|exhaustivo|{原因|げんいん}を {徹底的|てっていてき}に {究明|きゅうめい}する。|Esclarecen la causa a fondo.
添う|そう|acompañar, ajustarse a|^添える
努めて|つとめて|haciendo esfuerzos por|{努|つと}めて {明|あか}るく {話|はな}す。|Procuro hablar con alegría.
凍える|こごえる|helarse de frío|{寒|さむ}さで {手|て}が {凍|こご}える。|Se me hielan las manos de frío.
当てはめる|あてはめる|aplicar a un caso|^顎
導く|みちびく|guiar|{客|きゃく}を {席|せき}に {導|みちび}く。|Guío al cliente a su asiento.
銅貨|どうか|moneda de cobre|{昔|むかし}の {銅貨|どうか}を {拾|ひろ}った。|Encontré una antigua moneda de cobre.
突き抜ける|つきぬける|atravesar de lado a lado|{矢|や}が {板|いた}を {突き抜|つきぬ}ける。|La flecha atraviesa la tabla.
馴れ馴れしい|なれなれしい|que se toma confianzas|{馴れ馴|なれな}れしい {態度|たいど}が {嫌|いや}だ。|Me molesta que se tome confianzas.
派|は|escuela, facción|{党内|とうない}の {二|ふた}つの {派|は}が {争|あらそ}う。|Dos facciones del partido se enfrentan.
罵る|ののしる|insultar|{人前|ひとまえ}で {部下|ぶか}を {罵|ののし}る。|Insulta a su subordinado en público.
排気ガス|はいきガス|gases de escape|{車|くるま}の {排気|はいき}ガスを {削減|さくげん}する。|Reducen los gases de los coches.
敗れる|やぶれる|ser derrotado|{決勝|けっしょう}で {敗|やぶ}れる。|Caemos en la final.
背く|そむく|desobedecer, traicionar|{親|おや}の {期待|きたい}に {背|そむ}く。|Defrauda las expectativas de sus padres.
秤|はかり|balanza|{秤|はかり}で {荷|に}の {目方|めかた}を {量|はか}る。|Peso la carga en la balanza.
剥ける|むける|pelarse|{日焼|ひや}けで {皮|かわ}が {剥|む}ける。|Se me pela la piel por el sol.
博学|はくがく|erudición|{祖父|そふ}は {博学|はくがく}で {物覚|ものおぼ}えも いい。|Mi abuelo es muy culto y tiene buena memoria.
莫大|ばくだい|inmenso|{莫大|ばくだい}な {資産|しさん}を {残|のこ}す。|Deja un patrimonio enorme.
発展途上国|はってんとじょうこく|país en vías de desarrollo|{発展途上国|はってんとじょうこく}を {支援|しえん}する。|Apoyan a los países en desarrollo.
反る|そる|arquearse, combarse|{板|いた}が {湿気|しっけ}で {反|そ}る。|La tabla se comba con la humedad.
反面|はんめん|por otra parte|{便利|べんり}な {反面|はんめん}、{危険|きけん}も ある。|Es cómodo, pero por otro lado peligroso.
卑しい|いやしい|vulgar, mezquino|{卑|いや}しい {心|こころ}を {恥|は}じる。|Me avergüenzo de mi vileza.
悲観的|ひかんてき|pesimista|{彼|かれ}は {悲観的|ひかんてき}な {見解|けんかい}を {述|の}べた。|Expuso una opinión pesimista.
披露宴|ひろうえん|banquete de boda|{披露宴|ひろうえん}に {友人|ゆうじん}を {招|まね}く。|Invito a mis amigos al banquete de boda.
備え付ける|そなえつける|instalar, equipar|{部屋|へや}に {棚|たな}を {備え付|そなえつ}ける。|Instalo un estante en la habitación.
備考|びこう|observaciones, notas|{表|ひょう}の {備考|びこう}を {読|よ}む。|Leo las observaciones de la tabla.
微笑む|ほほえむ|sonreír|{赤ん坊|あかんぼう}が {母|はは}に {微笑|ほほえ}む。|El bebé le sonríe a su madre.
眉毛|まゆげ|cejas|{眉毛|まゆげ}を {細|ほそ}く {整|ととの}える。|Me arreglo las cejas finas.
必需品|ひつじゅひん|artículo de primera necessidad|{車|くるま}は {田舎|いなか}の {必需品|ひつじゅひん}だ。|El coche es imprescindible en el campo.
必読|ひつどく|lectura obligada|{学生|がくせい} {必読|ひつどく}の {文献|ぶんけん}。|Bibliografía obligatoria para estudiantes.
筆記試験|ひっきしけん|examen escrito|{筆記試験|ひっきしけん}の {後|あと}に {面接|めんせつ}が ある。|Tras el examen escrito hay entrevista.
筆順|ひつじゅん|orden de los trazos|{漢字|かんじ}を {正|ただ}しい {筆順|ひつじゅん}で {書|か}く。|Escribo el kanji con el orden correcto de trazos.
表彰状|ひょうしょうじょう|diploma de honor|{校長|こうちょう}から {表彰状|ひょうしょうじょう}を もらう。|El director me entrega un diploma.
付け足す|つけたす|agregar|{一言|ひとこと} {条件|じょうけん}を {付け足|つけた}す。|Añado una condición.
浮かれる|うかれる|estar de fiesta, eufórico|^満潮
負かす|まかす|vencer a|^負ける
伏せる|ふせる|poner boca abajo, ocultar|{本|ほん}を {机|つくえ}に {伏|ふ}せる。|Dejo el libro boca abajo en la mesa.
副|ふく|vice-, sub-|{副|ふく} {社長|しゃちょう}に {昇進|しょうしん}した。|Ascendió a vicepresidente.
副詞|ふくし|adverbio|「とても」は {副詞|ふくし}だ。|«Totemo» es un adverbio.
物陰|ものかげ|escondite, detrás de algo|{物陰|ものかげ}から {猫|ねこ}が {見|み}て いる。|Un gato mira desde un rincón oculto.
分数|ぶんすう|fracción|^小数
紛らす|まぎらす|distraer, disimular|{音楽|おんがく}で {寂|さび}しさを {紛|まぎ}らす。|Distraigo la soledad con música.
文系|ぶんけい|de letras|{文系|ぶんけい}か {理系|りけい}か {迷|まよ}う。|Dudo entre letras y ciencias.
平ら|たいら|llano, plano|{平|たい}らな {道|みち}を {歩|ある}く。|Camino por terreno llano.
呆れる|あきれる|quedarse atónito, harto|{彼|かれ}の {言い訳|いいわけ}に {呆|あき}れる。|Sus excusas me dejan pasmado.
放れる|はなれる|soltarse|{矢|や}が {弓|ゆみ}から {放|はな}れる。|La flecha sale del arco.
脇見|わきみ|apartar la vista|{脇見|わきみ}の {運転|うんてん}は {危|あぶ}ない。|Es peligroso conducir distraído.
麻雀|マージャン|mahjong|{父|ちち}は {友|とも}と {麻雀|マージャン}を する。|Mi padre juega al mahjong con amigos.
名残惜しい|なごりおしい|dar pena separarse|{名残惜|なごりお}しいが もう {帰|かえ}る。|Me da pena irme, pero ya vuelvo.
目方|めかた|peso|^秤
夜具|やぐ|ropa de cama|{押し入|おしい}れから {夜具|やぐ}を {出|だ}す。|Saco la ropa de cama del armario.
優れる|すぐれる|sobresalir|{性能|せいのう}の {優|すぐ}れた {機械|きかい}。|Una máquina de excelentes prestaciones.
溶く|とく|disolver, batir|^溶ける
用心深い|ようじんぶかい|precavido|{彼|かれ}は {用心深|ようじんぶか}く、{注意深|ちゅういぶか}い。|Él es precavido y cuidadoso.
落ち合う|おちあう|encontrarse (en un sitio)|{駅前|えきまえ}で {友|とも}と {落ち合|おちあ}う。|Quedo con un amigo ante la estación.
理系|りけい|de ciencias|^文系
裏門|うらもん|puerta trasera (del recinto)|{裏門|うらもん}から {帰|かえ}る。|Me voy por la puerta trasera.
立ち退く|たちのく|desalojar|{住民|じゅうみん}に {立ち退|たちの}きを {求|もと}め、{家|いえ}を {立ち退|たちの}く。|Piden el desalojo y los vecinos dejan sus casas.
凌ぐ|しのぐ|superar, aguantar|{木陰|こかげ}で {暑|あつ}さを {凌|しの}ぐ。|Aguanto el calor a la sombra.
力一杯|ちからいっぱい|con todas las fuerzas (físicas)|ロープを {力一杯|ちからいっぱい} {引|ひ}く。|Tiro de la cuerda con todas mis fuerzas.
力試し|ちからだめし|prueba de fuerza|{力試|ちからだめ}しに {検定|けんてい}を {受|う}ける。|Hago el examen oficial para probarme.
裂ける|さける|rasgarse|ズボンが {裂|さ}ける。|Se me raja el pantalón.
露|つゆ|rocío|{草|くさ}の {葉|は}に {朝|あさ}の {露|つゆ}が {光|ひか}る。|El rocío de la mañana brilla en las hojas.
詫び|わび|disculpa|お{詫|わ}びの {手紙|てがみ}を {書|か}いて {詫|わ}びる。|Me disculpo con una carta.
詫びる|わびる|pedir disculpas|^詫び
几帳面|きちょうめん|metódico, puntual|{彼女|かのじょ}は {几帳面|きちょうめん}な {性格|せいかく}だ。|Es de carácter meticuloso.
咎める|とがめる|reprender|{部下|ぶか}の {失敗|しっぱい}を {咎|とが}める。|Reprocha el fallo a su subordinado.
唸る|うなる|gruñir, gemir|{犬|いぬ}が {低|ひく}く {唸|うな}る。|El perro gruñe.
嘲る|あざける|burlarse de|{弱|よわ}い {者|もの}を {嘲|あざけ}るな。|No te burles de los débiles.
檻|おり|jaula|^猛獣
くじ引き|くじびき|sorteo|くじ{引|び}きで {順番|じゅんばん}を {決|き}める。|Decidimos el turno por sorteo.
褪せる|あせる|desteñirse|カーテンの {色|いろ}が {褪|あ}せる。|Se destiñe la cortina.
ばい菌|ばいきん|germen, microbio|{手|て}の ばい{菌|きん}を {洗|あら}い{流|なが}す。|Me quito los gérmenes de las manos.
捨て子|すてご|niño abandonado|{寺|てら}で {育|そだ}った {捨て子|すてご}の {物語|ものがたり}。|La historia de un niño abandonado criado en un templo.
給油所|きゅうゆしょ|estación de servicio|{給油所|きゅうゆしょ}で ガソリンを {入|い}れる。|Pongo gasolina en la estación de servicio.
傾げる|かしげる|ladear (la cabeza)|{犬|いぬ}が {首|くび}を {傾|かし}げる。|El perro ladea la cabeza.
先頃|さきごろ|hace poco tiempo|{先頃|さきごろ} {開|ひら}かれた {会議|かいぎ}。|La reunión celebrada hace poco.
選り分ける|よりわける|clasificar, separar|りんごを {大|おお}きさで {選り分|よりわ}ける。|Clasifico las manzanas por tamaño.
良し悪し|よしあし|lo bueno y lo malo|{物|もの}の {良し悪|よしあ}しを {見分|みわ}ける。|Distingo lo bueno de lo malo.
脱衣所|だついじょ|vestuario del baño|{脱衣所|だついじょ}で {服|ふく}を {脱|ぬ}ぐ。|Me quito la ropa en el vestuario.
灯す|ともす|encender (una luz)|ろうそくに {火|ひ}を {灯|とも}す。|Enciendo la vela.
剥ぐ|はぐ|arrancar, despellejar|{木|き}の {皮|かわ}を {剥|は}ぐ。|Arranco la corteza del árbol.
侮る|あなどる|subestimar|{相手|あいて}を {侮|あなど}ると {負|ま}ける。|Si menosprecias al rival, pierdes.
歪む|ゆがむ|deformarse, torcerse|{苦痛|くつう}で {顔|かお}が {歪|ゆが}む。|Se le tuerce la cara de dolor.
挙句|あげく|al final de tanto|{迷|まよ}った {挙句|あげく}、やめた。|Tras mucho dudar, lo dejé.
雨垂れ|あまだれ|gotas del alero|{軒|のき}から {雨垂|あまだ}れが {落|お}ちる。|Caen gotas de lluvia del alero.
生き方|いきかた|forma de vivir|{自分|じぶん}の {生き方|いきかた}を {探|さが}す。|Busco mi forma de vivir.
打ち合わせ|うちあわせ|reunión preparatoria|{打ち合|うちあ}わせの {日時|にちじ}を {打ち合|うちあ}わせる。|Acordamos la fecha de la reunión preparatoria.
打ち合わせる|うちあわせる|acordar de antemano|^打ち合わせ
閏年|うるうどし|año bisiesto|{閏年|うるうどし}は {二月|にがつ}が {二十九日|にじゅうくにち} ある。|En año bisiesto febrero tiene 29 días.
関わる|かかわる|tener que ver con, implicarse|{命|いのち}に {関|かか}わる {問題|もんだい}だ。|Es una cuestión de vida o muerte.
書き初め|かきぞめ|primera caligrafía del año|{正月|しょうがつ}に {書き初|かきぞ}めを する。|En Año Nuevo hago mi primera caligrafía.
代わる代わる|かわるがわる|por turnos|{代わる代|かわるが}わる {赤ん坊|あかんぼう}を {抱|いだ}く。|Cogemos al bebé por turnos.
組み合わせ|くみあわせ|combinación|^組み合わせる
晒す|さらす|exponer, blanquear|{布|ぬの}を {日|ひ}に {晒|さら}す。|Expongo la tela al sol.
暑中見舞|しょちゅうみまい|felicitación de verano|{友|とも}に {暑中見舞|しょちゅうみまい}を {送|おく}る。|Envío a un amigo una postal de verano.
退く|しりぞく|retirarse, retroceder|^退ける
順々に|じゅんじゅんに|por orden, uno a uno|{順々|じゅんじゅん}に {部屋|へや}へ {入|はい}る。|Entran por orden en la sala.
清々しい|すがすがしい|refrescante, puro|{山|やま}の {朝|あさ}は {清々|すがすが}しい。|La mañana en el monte es refrescante.
凄まじい|すさまじい|espantoso, tremendo|{凄|すさ}まじい {音|おと}で {爆発|ばくはつ}した。|Explotó con un ruido tremendo.
焚く|たく|encender fuego, quemar|{風呂|ふろ}を {焚|た}く。|Caliento el baño.
立て込む|たてこむ|estar ocupado, atestado|{予定|よてい}が {立て込|たてこ}んで いる。|Tengo la agenda muy apretada.
尊ぶ|とうとぶ|venerar, valorar|{自由|じゆう}を {尊|とうと}ぶ {国|くに}。|Un país que valora la libertad.
共々|ともども|juntos, conjuntamente|{親子|おやこ} {共々|ともども} {元気|げんき}です。|Tanto padres como hijos estamos bien.
取扱注意|とりあつかいちゅうい|frágil, manejar con cuidado|{箱|はこ}に「{取扱注意|とりあつかいちゅうい}」と ある。|En la caja pone «Frágil».
貪欲|どんよく|codicioso|{貪欲|どんよく}に {知識|ちしき}を {吸収|きゅうしゅう}する。|Absorbe conocimientos con avidez.
情け深い|なさけぶかい|compasivo|{情け深|なさけぶか}い {王|おう}の {伝説|でんせつ}。|La leyenda de un rey compasivo.
乗り越し|のりこし|pasarse de estación|^精算
育む|はぐくむ|criar, cultivar|{自然|しぜん}が {命|いのち}を {育|はぐく}む。|La naturaleza cría la vida.
歯向かう|はむかう|plantar cara|{主人|しゅじん}に {歯向|はむ}かう {犬|いぬ}。|Un perro que se rebela contra su amo.
引きつる|ひきつる|contraerse, agarrotarse|^辞書
引き止める|ひきとめる|retener|{帰|かえ}る {客|きゃく}を {引き止|ひきと}める。|Retengo al invitado que se va.
響き|ひびき|resonancia, sonoridad|^滝
吹き出物|ふきでもの|erupción, grano|{顔|かお}に {吹き出物|ふきでもの}が できた。|Me salieron granos en la cara.
不幸せ|ふしあわせ|infeliz|{幸|しあわ}せも {不幸|ふしあわ}せも {分|わ}け{合|あ}う。|Compartimos alegrías y desdichas.
前売り券|まえうりけん|entrada anticipada|{前売り券|まえうりけん}は もう ない。|Ya no quedan entradas anticipadas.
巻尺|まきじゃく|cinta métrica|{巻尺|まきじゃく}で {部屋|へや}を {測|はか}る。|Mido la habitación con la cinta métrica.
見覚え|みおぼえ|recuerdo de haber visto|この {顔|かお}に {見覚|みおぼ}えが ある。|Esta cara me suena.
やり直し|やりなおし|repetición, volver a empezar|{人生|じんせい}は やり{直|なお}しが きく。|En la vida se puede volver a empezar.
扇ぐ|あおぐ|abanicar|^扇子
浅はか|あさはか|superficial, insensato|^浅い
錨|いかり|ancla|{船|ふね}が {錨|いかり}を {下|お}ろす。|El barco echa el ancla.
一挙に|いっきょに|de un solo golpe|{問題|もんだい}を {一挙|いっきょ}に {解決|かいけつ}する。|Resuelvo todo de una vez.
紙屑|かみくず|papel usado|{紙屑|かみくず}を {拾|ひろ}って {捨|す}てる。|Recojo los papeles y los tiro.
工学部|こうがくぶ|facultad de ingeniería|{兄|あに}は {工学部|こうがくぶ}、{姉|あね}は {法学部|ほうがくぶ}だ。|Mi hermano estudia Ingeniería y mi hermana, Derecho.
理学部|りがくぶ|facultad de ciencias|{理学部|りがくぶ}は {三|さん}{号館|ごうかん}です。|La facultad de Ciencias está en el edificio 3.
法学部|ほうがくぶ|facultad de derecho|^工学部
自営業|じえいぎょう|negocio propio|{自営業|じえいぎょう}の {所得|しょとく}を {申告|しんこく}する。|Declaro los ingresos de autónomo.
順路|じゅんろ|recorrido señalado|{美術館|びじゅつかん}の {順路|じゅんろ}に {従|したが}う。|Sigo el recorrido del museo.
損する|そんする|salir perdiendo|{株|かぶ}で {百万|ひゃくまん}{円|えん} {損|そん}する。|Pierdo un millón de yenes en bolsa.
橙色|だいだいいろ|color naranja|{橙色|だいだいいろ}の {夕焼|ゆうや}け。|Un atardecer anaranjado.
楕円形|だえんけい|elipse, óvalo|^盛る
達筆|たっぴつ|buena caligrafía|{祖母|そぼ}は {達筆|たっぴつ}だ。|Mi abuela tiene muy buena letra.
近寄せる|ちかよせる|arrimar|{椅子|いす}を {机|つくえ}に {近寄|ちかよ}せる。|Acerco la silla a la mesa.
注意深い|ちゅういぶかい|atento, cuidadoso|^用心深い
手際良く|てぎわよく|con destreza|{手際良|てぎわよ}く {仕事|しごと}を {片付|かたづ}ける。|Despacho el trabajo con destreza.
楯突く|たてつく|desafiar, rebelarse|{上司|じょうし}に {楯突|たてつ}いて {解雇|かいこ}された。|Lo despidieron por enfrentarse al jefe.
違いない|ちがいない|sin duda, seguro que|^与党
年取った|としとった|anciano, entrado en años|{年取|としと}った {犬|いぬ}を {飼|か}う。|Tengo un perro viejo.
どの辺|どのへん|por qué zona|{家|いえ}は どの{辺|へん}ですか。|¿Por qué zona está su casa?
逃げ足|にげあし|rapidez para huir|{泥棒|どろぼう}は {逃げ足|にげあし}が {速|はや}い。|El ladrón huye rápido.
寝相|ねぞう|postura al dormir|{弟|おとうと}は {寝相|ねぞう}が {悪|わる}い。|Mi hermano se mueve mucho al dormir.
寝冷え|ねびえ|resfriarse durmiendo|{寝冷|ねび}えで {風邪|かぜ}を {引|ひ}く。|Me resfrío por dormir destapado.
恥知らず|はじしらず|sinvergüenza|{恥知|はじし}らずな {要求|ようきゅう}だ。|Es una exigencia desvergonzada.
日替わり|ひがわり|del día, que cambia a diario|{昼|ひる}は {日替|ひが}わりの {定食|ていしょく}だ。|A mediodía hay menú del día.
筆記用具|ひっきようぐ|útiles de escritura|{筆記用具|ひっきようぐ}を {持参|じさん}する。|Traigo material para escribir.
引っ付く|ひっつく|quedarse pegado|{磁石|じしゃく}に {釘|くぎ}が {引っ付|ひっつ}く。|El clavo se pega al imán.
不燃物|ふねんぶつ|basura no combustible|{不燃物|ふねんぶつ}は {火曜|かよう}に {出|だ}す。|Lo no combustible se saca el martes.
水臭い|みずくさい|distante, poco franco|{遠慮|えんりょ}なんて {水臭|みずくさ}い。|Andarse con cumplidos es distante.
申し分ない|もうしぶんない|impecable|{申し分|もうしぶん}ない {出来栄|できば}えだ。|El resultado es impecable.
物覚え|ものおぼえ|memoria, retentiva|^博学
要注意|ようちゅうい|requiere atención|この {患者|かんじゃ}は {要注意|ようちゅうい}だ。|Este paciente requiere atención.
和式|わしき|estilo japonés|{和式|わしき}の トイレは {苦手|にがて}だ。|No me gustan los aseos de estilo japonés.
割合に|わりあいに|relativamente, bastante|{割合|わりあい}に {安|やす}く {買|か}えた。|Lo compré relativamente barato.
密か|ひそか|secreto, furtivo|{密|ひそ}かに {計画|けいかく}を {練|ね}る。|Elabora un plan en secreto.
やり過ごす|やりすごす|dejar pasar|{居留守|いるす}で {客|きゃく}を やり{過|す}ごす。|Finge no estar para librarse de la visita.
馬鹿らしい|ばからしい|ridículo, absurdo|{馬鹿|ばか}らしい {話|はなし}に {笑|わら}う。|Me río de una historia absurda.
丸まる|まるまる|hacerse un ovillo|^丸い
夏期|かき|periodo de verano|{夏期|かき}と {冬期|とうき}の {講習|こうしゅう}。|Los cursos de verano y de invierno.
冬期|とうき|periodo de invierno|^夏期
眼|め|ojo (formal)|{医者|いしゃ}が {眼|め}を {診|み}る。|El médico me examina los ojos.
飢え死に|うえじに|morir de hambre|{戦時中|せんじちゅう}、{多|おお}くが {飢え死|うえじ}にした。|Muchos murieron de hambre en la guerra.
見栄え|みばえ|buena presencia, vistosidad|この {服|ふく}は {見栄|みば}えが いい。|Esta ropa luce mucho.
なす術|なすすべ|medio, manera de hacer|もう なす{術|すべ}が ない。|Ya no hay nada que hacer.
煩う|わずらう|preocuparse, sufrir|^煩わしい
加盟|かめい|afiliación, adhesión|{国|くに}が {連合|れんごう}に {加盟|かめい}する。|El país se une a la unión.
外相|がいしょう|ministro de Exteriores|{外務省|がいむしょう}の {外相|がいしょう}が {声明|せいめい}を {出|だ}す。|El ministro de Exteriores emite un comunicado.
外務省|がいむしょう|Ministerio de Exteriores|^外相
閣僚|かくりょう|miembro del gabinete|{内閣|ないかく}の {閣僚|かくりょう}を {選|えら}ぶ。|Eligen a los ministros del gabinete.
幹事|かんじ|organizador, secretario|{旅行|りょこう}の {幹事|かんじ}を {引き受|ひきう}ける。|Me encargo de organizar el viaje.
幹部|かんぶ|directivo, cuadro|^党
機構|きこう|estructura, organismo|{国際|こくさい} {機構|きこう}の {総会|そうかい}に {出|で}る。|Asisto a la asamblea de un organismo internacional.
協議|きょうぎ|deliberación, consultas|{大国|たいこく}の {首脳|しゅのう}が {協議|きょうぎ}する。|Los líderes de las grandes potencias negocian.
金利|きんり|tipo de interés|{銀行|ぎんこう}が {金利|きんり}を {大幅|おおはば}に {下|さ}げる。|El banco baja mucho los intereses.
軍事|ぐんじ|asuntos militares|{軍事|ぐんじ} {予算|よさん}を {決議|けつぎ}する。|Votan el presupuesto militar.
形|かたち|figura, silueta, forma|^奇妙
決議|けつぎ|resolución (de asamblea)|^軍事
行政|ぎょうせい|administración pública|{行政|ぎょうせい}の {無駄|むだ}を なくす。|Eliminar el gasto inútil de la administración.
削減|さくげん|recorte, reducción|^排気ガス
自衛隊|じえいたい|Fuerzas de Autodefensa|{自衛隊|じえいたい}が {被災地|ひさいち}へ {向|む}かう。|Las Fuerzas de Autodefensa van a la zona afectada.
首脳|しゅのう|mandatario, líder|^協議
証券|しょうけん|valores, título bursátil|{証券|しょうけん}{会社|がいしゃ}に {就職|しゅうしょく}する。|Entro en una casa de valores.
情勢|じょうせい|situación (política)|{国際|こくさい} {情勢|じょうせい}が {緊迫|きんぱく}する。|La situación internacional se tensa.
審議|しんぎ|deliberación, debate|{国会|こっかい}で {法案|ほうあん}を {審議|しんぎ}する。|El Parlamento debate el proyecto.
勢力|せいりょく|poder, fuerza, influencia|^弱まる
政界|せいかい|mundo de la política|{政界|せいかい}に {進出|しんしゅつ}する。|Entra en el mundo de la política.
政権|せいけん|gobierno, poder político|{新|あたら}しい {政権|せいけん}が {発足|ほっそく}する。|Se constituye un nuevo gobierno.
政策|せいさく|política, medidas|^促進
政党|せいとう|partido político (formal)|^宣言
宣言|せんげん|declaración|{政党|せいとう}の {総裁|そうさい}が {宣言|せんげん}する。|El presidente del partido hace una declaración.
総会|そうかい|asamblea general|^機構
総裁|そうさい|presidente, gobernador (banco)|^宣言
大幅|おおはば|considerable, amplio|^金利
内閣|ないかく|gabinete, Consejo de Ministros|^閣僚
日米|にちべい|Japón y Estados Unidos|{日米|にちべい}の {関係|かんけい}を {論|ろん}じる。|Se debate la relación entre Japón y EE. UU.
判決|はんけつ|sentencia|^被告
被告|ひこく|acusado|{原告|げんこく}と {被告|ひこく}が {判決|はんけつ}を {聞|き}く。|Demandante y acusado oyen la sentencia.
防衛|ぼうえい|defensa|{領土|りょうど}の {防衛|ぼうえい}に {努|つと}める。|Se esfuerzan por defender el territorio.
野党|やとう|oposición (partidos)|^与党
理事|りじ|miembro de la junta|{協会|きょうかい}の {理事|りじ}に なる。|Me nombran miembro de la junta.
領土|りょうど|territorio|^防衛
連合|れんごう|alianza, coalición|^加盟
和平|わへい|paz (entre países)|{二国|にこく}は {和平|わへい}の {意向|いこう}を {示|しめ}す。|Los dos países muestran voluntad de paz.
意向|いこう|intención, voluntad|^和平
おす||macho|{彼|かれ}を {会長|かいちょう}に おす {声|こえ}が {多|おお}い。|Muchos lo proponen como presidente.
運営|うんえい|gestión, dirección (de algo)|{団体|だんたい}を {運営|うんえい}する。|Dirijo una asociación.
確保|かくほ|asegurar, garantizarse|^先決
官邸|かんてい|residencia oficial|{総理|そうり}は {官邸|かんてい}に {住|す}む。|El primer ministro vive en la residencia oficial.
官僚|かんりょう|burócrata|{官僚|かんりょう}が {案|あん}を {作|つく}る。|Los burócratas preparan la propuesta.
監視|かんし|vigilancia|{店内|てんない}を カメラで {監視|かんし}する。|Vigilan la tienda con cámaras.
関税|かんぜい|arancel|{輸入品|ゆにゅうひん}に {関税|かんぜい}を かける。|Gravan con aranceles las importaciones.
企画|きかく|proyecto, planificación|{新|あたら}しい {番組|ばんぐみ}を {企画|きかく}する。|Proyecto un nuevo programa.
基地|きち|base (militar)|{島|しま}に {軍|ぐん}の {基地|きち}が ある。|En la isla hay una base militar.
軍|ぐん|ejército|^基地
決算|けっさん|cierre de cuentas|{三月|さんがつ}に {決算|けっさん}を {行|おこな}う。|En marzo se cierran las cuentas.
懸念|けねん|temor, preocupación|{雇用|こよう}の {悪化|あっか}を {懸念|けねん}する。|Preocupa el deterioro del empleo.
検察|けんさつ|fiscalía|{検察|けんさつ}が {事件|じけん}を {捜査|そうさ}する。|La fiscalía investiga el caso.
見解|けんかい|opinión, parecer|^悲観的
原子力|げんしりょく|energía nuclear|{原子力|げんしりょく}の {安全|あんぜん}を {確|たし}かめる。|Se verifica la seguridad nuclear.
現状|げんじょう|situación actual|{現状|げんじょう}を {正|ただ}しく {把握|はあく}する。|Comprender bien la situación actual.
雇用|こよう|empleo, contratación|^懸念
構想|こうそう|concepción, plan|{都市|とし}の {構想|こうそう}を {練|ね}る。|Idean un proyecto urbano.
国防|こくぼう|defensa nacional|{国防|こくぼう}の {費用|ひよう}が {増|ふ}える。|Aumenta el gasto en defensa.
史上|しじょう|en la historia|{史上|しじょう} {最高|さいこう}の {記録|きろく}だ。|Es el mejor récord de la historia.
支局|しきょく|delegación|{新聞社|しんぶんしゃ}の {支局|しきょく}に {移|うつ}る。|Me trasladan a la delegación del periódico.
資産|しさん|activos, patrimonio|^莫大
実績|じっせき|resultados, trayectoria|{去年|きょねん}の {実績|じっせき}を {評価|ひょうか}する。|Se valoran los resultados del año pasado.
実態|じったい|situación real|{貧困|ひんこん}の {実態|じったい}を {調|しら}べる。|Se investiga la realidad de la pobreza.
主催|しゅさい|organización (de un evento)|{市|し}が {展覧会|てんらんかい}を {主催|しゅさい}する。|La ciudad organiza una exposición.
所得|しょとく|renta, ingresos|^自営業
承認|しょうにん|aprobación, reconocimiento|{議会|ぎかい}が {案|あん}を {承認|しょうにん}する。|El parlamento aprueba la propuesta.
焦点|しょうてん|foco, punto central|レンズの {焦点|しょうてん}を {合|あ}わせる。|Enfoco la lente.
人民|じんみん|el pueblo|{人民|じんみん}の {生活|せいかつ} {水準|すいじゅん}を {上|あ}げる。|Elevar el nivel de vida del pueblo.
水準|すいじゅん|nivel, estándar|^人民
制裁|せいさい|sanción|{違反|いはん}した {国|くに}に {制裁|せいさい}を {加|くわ}える。|Sancionan al país infractor.
整備|せいび|mantenimiento, acondicionar|{車|くるま}の {整備|せいび}を する。|Hago el mantenimiento del coche.
声明|せいめい|comunicado, declaración|^外相
専務|せんむ|director ejecutivo|{会社|かいしゃ}の {専務|せんむ}に {就|つ}く。|Es nombrado director ejecutivo.
戦闘|せんとう|combate|{激|はげ}しい {戦闘|せんとう}が {続|つづ}く。|Siguen los duros combates.
総理|そうり|primer ministro (tratamiento)|^官邸
通貨|つうか|moneda, divisa|^単一
展開|てんかい|despliegue, desarrollo|{試合|しあい}は {意外|いがい}な {展開|てんかい}に なった。|El partido dio un giro inesperado.
当選|とうせん|salir elegido, ganar premio|{選挙|せんきょ}で {若者|わかもの}が {当選|とうせん}した。|Un joven ganó las elecciones.
難民|なんみん|refugiado|{難民|なんみん}を {救援|きゅうえん}する。|Socorren a los refugiados.
比例|ひれい|proporción, proporcional|{収入|しゅうにゅう}に {比例|ひれい}して {税|ぜい}が {増|ふ}える。|El impuesto sube en proporción a los ingresos.
武装|ぶそう|armamento, ir armado|{武装|ぶそう}した {兵|へい}が {武力|ぶりょく}で {占領|せんりょう}する。|Soldados armados ocupan el lugar por la fuerza.
武力|ぶりょく|fuerza armada|^武装
編成|へんせい|formación, composición|{十両|じゅうりょう} {編成|へんせい}の {電車|でんしゃ}。|Un tren de diez vagones.
保守|ほしゅ|conservador, mantenimiento|{保守|ほしゅ}の {政治家|せいじか}と {革新|かくしん}の {政治家|せいじか}。|Políticos conservadores y progresistas.
崩壊|ほうかい|derrumbe, colapso|{地震|じしん}で {橋|はし}が {崩壊|ほうかい}した。|El puente se derrumbó con el terremoto.
法人|ほうじん|persona jurídica|{法人|ほうじん}として {登記|とうき}する。|Se registra como persona jurídica.
問う|とう|preguntar, exigir (responsabilidad)|^賛否
有力|ゆうりょく|influyente, con posibilidades|{有力|ゆうりょく}な {候補|こうほ}が {出|で}る。|Se presenta un candidato fuerte.
冷戦|れいせん|guerra fría|{冷戦|れいせん}が {終|お}わった。|Terminó la Guerra Fría.
意欲|いよく|voluntad, ganas|{学|まな}ぶ {意欲|いよく}が {強|つよ}い。|Tiene muchas ganas de aprender.
世論|よろん|opinión pública|{世論|よろん}は {増税|ぞうぜい}に {反対|はんたい}だ。|La opinión pública está en contra de subir impuestos.
遺体|いたい|cadáver|{川|かわ}で {遺体|いたい}が {発見|はっけん}された。|Hallaron un cadáver en el río.
運輸|うんゆ|transporte|{運輸|うんゆ} {業界|ぎょうかい}の {動向|どうこう}を {見|み}る。|Observo la evolución del sector del transporte.
運用|うんよう|aplicación, gestión (fondos)|{年金|ねんきん}を {株|かぶ}で {運用|うんよう}する。|Invierten las pensiones en acciones.
汚職|おしょく|corrupción|^党
横|よこ|costado, horizontal|{車|くるま}が {店|みせ}の {横|よこ}に ある。|El coche está al lado de la tienda.
課税|かぜい|imposición, gravar|{酒|さけ}に {課税|かぜい}する。|Gravan el alcohol.
解除|かいじょ|cancelación, levantar (medida)|{契約|けいやく}を {解除|かいじょ}する。|Rescindo el contrato.
開幕|かいまく|inauguración, inicio|サッカーの {大会|たいかい}が {開幕|かいまく}した。|Empezó el campeonato de fútbol.
株主|かぶぬし|accionista|^業績
規定|きてい|disposición, regla|^入場
起訴|きそ|procesamiento, acusación|^党
救援|きゅうえん|socorro, rescate|^難民
強制|きょうせい|coacción, forzar|{労働|ろうどう}を {強制|きょうせい}するな。|No obligues a trabajar.
業績|ぎょうせき|resultados, logros|{株主|かぶぬし}に {業績|ぎょうせき}を {報告|ほうこく}する。|Informan de los resultados a los accionistas.
曲|きょく|pieza musical|^テンポ
経費|けいひ|gastos|{出張|しゅっちょう}の {経費|けいひ}を {請求|せいきゅう}する。|Reclamo los gastos del viaje.
決断|けつだん|decisión firme|{退職|たいしょく}を {決断|けつだん}した。|Decidí dejar el trabajo.
結成|けっせい|formación (de un grupo)|{楽団|がくだん}を {結成|けっせい}する。|Formamos una banda.
権限|けんげん|autoridad, competencia|{大臣|だいじん}に {権限|けんげん}が ある。|El ministro tiene la competencia.
原告|げんこく|demandante|^被告
原油|げんゆ|crudo, petróleo|{中東|ちゅうとう}から {原油|げんゆ}を {輸入|ゆにゅう}する。|Importan crudo de Oriente Medio.
後援|こうえん|patrocinio|{会社|かいしゃ}が {大会|たいかい}を {後援|こうえん}する。|La empresa patrocina el torneo.
公明|こうめい|limpio, imparcial|{公明|こうめい}な {裁判|さいばん}を {望|のぞ}む。|Deseo un juicio imparcial.
好調|こうちょう|en buena forma, próspero|チームは {好調|こうちょう}だ。|El equipo está en racha.
航空機|こうくうき|aeronave|{航空機|こうくうき}の {部品|ぶひん}を {作|つく}る。|Fabrican piezas de avión.
行使|こうし|ejercicio (de un derecho)|{権利|けんり}を {行使|こうし}する。|Ejerzo mi derecho.
国営|こくえい|de gestión estatal|{国営|こくえい}の {放送|ほうそう}を {聞|き}く。|Escucho la emisora estatal.
国交|こっこう|relaciones diplomáticas|{隣国|りんごく}と {国交|こっこう}を {結|むす}ぶ。|Establecen relaciones con el país vecino.
再建|さいけん|reconstrucción|^天守閣
財界|ざいかい|mundo financiero|{財界|ざいかい}の {大物|おおもの}に {会|あ}う。|Me reúno con un magnate de las finanzas.
資本|しほん|capital|{外国|がいこく}の {資本|しほん}が {入|はい}る。|Entra capital extranjero.
自主|じしゅ|autonomía, independencia|{生徒|せいと}の {自主|じしゅ}を {重|おも}んじる。|Se valora la autonomía del alumno.
軸|じく|eje|{地球|ちきゅう}は {軸|じく}を {中心|ちゅうしん}に {回|まわ}る。|La Tierra gira sobre su eje.
政局|せいきょく|situación política|{選挙|せんきょ}{後|ご}、{政局|せいきょく}が {混迷|こんめい}する。|Tras las elecciones reina la confusión política.
打撃|だげき|golpe, daño|{円高|えんだか}が {輸出|ゆしゅつ}に {打撃|だげき}を {与|あた}える。|El yen fuerte golpea la exportación.
態勢|たいせい|preparación, dispositivo|{災害|さいがい}に {備|そな}える {態勢|たいせい}を {整|ととの}える。|Se preparan para una catástrofe.
地価|ちか|precio del suelo|{東京|とうきょう}の {地価|ちか}は {高|たか}い。|El suelo en Tokio es caro.
電力|でんりょく|energía eléctrica|{電力|でんりょく}の {不足|ふそく}が {続|つづ}く。|Sigue la escasez de electricidad.
東洋|とうよう|Oriente|{東洋|とうよう}の {美術|びじゅつ}を {集|あつ}める。|Colecciono arte oriental.
動向|どうこう|tendencia|^運輸
特定|とくてい|específico, determinar|{犯人|はんにん}を {特定|とくてい}する。|Identifican al culpable.
入札|にゅうさつ|licitación|{道路工事|どうろこうじ}の {入札|にゅうさつ}が ある。|Hay licitación para obras de carretera.
任期|にんき|mandato, periodo del cargo|{大統領|だいとうりょう}の {任期|にんき}は {四年|よねん}だ。|El mandato presidencial es de cuatro años.
年度|ねんど|año fiscal, curso|{日本|にほん}の {年度|ねんど}は {四月|しがつ}に {始|はじ}まる。|En Japón el ejercicio empieza en abril.
比率|ひりつ|ratio, proporción|{男女|だんじょ}の {比率|ひりつ}を {調|しら}べる。|Miro la proporción de hombres y mujeres.
不信|ふしん|desconfianza|^高まる
腐敗|ふはい|putrefacción, corrupción|{政治|せいじ}の {腐敗|ふはい}を {正|ただ}す。|Corregir la corrupción política.
物価高|ぶっかだか|carestía|{物価高|ぶっかだか}に {苦|くる}しむ。|Sufrimos la carestía de la vida.
兵器|へいき|armamento, arma|{核|かく} {兵器|へいき}を なくす。|Eliminar las armas nucleares.
返還|へんかん|devolución|{土地|とち}を {住民|じゅうみん}に {返還|へんかん}する。|Devuelven el terreno a los vecinos.
補償|ほしょう|compensación|{被害者|ひがいしゃ}に {補償|ほしょう}を する。|Se indemniza a las víctimas.
未明|みめい|madrugada, antes del alba|{今日|きょう} {未明|みめい}に {火災|かさい}が あった。|Hubo un incendio de madrugada.
友好|ゆうこう|amistad (entre países)|{両国|りょうこく}の {友好|ゆうこう}を {深|ふか}める。|Se estrecha la amistad entre ambos países.
有権者|ゆうけんしゃ|votante|{有権者|ゆうけんしゃ}の {半数|はんすう}が {投票|とうひょう}した。|Votó la mitad del electorado.
理念|りねん|ideal, filosofía|{創業者|そうぎょうしゃ}の {理念|りねん}を {守|まも}る。|Mantienen los ideales del fundador.
流通|りゅうつう|distribución, circulación|{商品|しょうひん}の {流通|りゅうつう}を {改善|かいぜん}する。|Mejoran la distribución de productos.
発足|ほっそく|puesta en marcha|^政権
勝る|まさる|superar, ser mejor|{力|ちから}では {彼|かれ}が {勝|まさ}る。|Él es superior en fuerza.
多角|たかく|diversificado, poligonal|{多角|たかく} {経営|けいえい}に {乗り出|のりだ}す。|Emprenden una gestión diversificada.
取締役|とりしまりやく|consejero, director|{会社|かいしゃ}の {取締役|とりしまりやく}に {選|えら}ばれる。|Me eligen consejero de la empresa.
明治|めいじ|era Meiji (1868-1912)|{明治|めいじ} {維新|いしん}で {国|くに}が {変|か}わった。|El país cambió con la Restauración Meiji.
意義|いぎ|significado, sentido|{人生|じんせい}の {意義|いぎ}を {考|かんが}える。|Pienso en el sentido de la vida.
右翼|うよく|derecha (política)|{右翼|うよく}と {左翼|さよく}が {対立|たいりつ}する。|La derecha y la izquierda se enfrentan.
加入|かにゅう|ingreso, afiliarse|^保険
過半数|かはんすう|mayoría absoluta|{過半数|かはんすう}の {賛成|さんせい}で {採決|さいけつ}する。|Se aprueba con mayoría.
解消|かいしょう|disolución, resolver|{不安|ふあん}を {解消|かいしょう}する。|Disipar la inquietud.
解体|かいたい|desmontaje, demolición|{古|ふる}い ビルを {解体|かいたい}する。|Demuelen un edificio viejo.
海軍|かいぐん|marina de guerra|{祖父|そふ}は {海軍|かいぐん}に いた。|Mi abuelo estuvo en la marina.
確立|かくりつ|establecimiento, consolidar|{地位|ちい}を {確立|かくりつ}する。|Consolida su posición.
救済|きゅうさい|auxilio, salvación|{川|かわ}に {落|お}ちた {子|こ}を {救済|きゅうさい}する。|Socorren al niño caído al río.
検事|けんじ|fiscal|{検事|けんじ}が {法廷|ほうてい}に {立|た}つ。|El fiscal comparece ante el tribunal.
県立|けんりつ|prefectural|{県立|けんりつ}の {高校|こうこう}に {通|かよ}う。|Voy a un instituto prefectural.
原理|げんり|principio, fundamento|{機械|きかい}の {原理|げんり}を {学|まな}ぶ。|Aprendo los principios de la máquina.
源|みなもと|fuente, origen|^笑い
公害|こうがい|contaminación|{工場|こうじょう}の {公害|こうがい}に {抗議|こうぎ}する。|Protestan por la contaminación de la fábrica.
公認|こうにん|reconocimiento oficial|{政府|せいふ}が {公認|こうにん}する {団体|だんたい}。|Una entidad reconocida por el Gobierno.
効率|こうりつ|eficiencia|{仕事|しごと}の {効率|こうりつ}を {上|あ}げる。|Aumento la eficiencia del trabajo.
抗議|こうぎ|protesta|^公害
再生|さいせい|regeneración, reproducción|{録音|ろくおん}した {音|おと}を {再生|さいせい}する。|Reproduzco el sonido grabado.
採決|さいけつ|votación|^過半数
司法|しほう|justicia (poder judicial)|{司法|しほう}の {独立|どくりつ}を {守|まも}る。|Defender la independencia judicial.
市立|しりつ|municipal|{市立|しりつ}の {図書館|としょかん}で {借|か}りる。|Lo tomo prestado en la biblioteca municipal.
思惑|おもわく|intención, cálculo|{思惑|おもわく}が {外|はず}れる。|Me fallan los cálculos.
視点|してん|punto de vista|{別|べつ}の {視点|してん}から {見|み}る。|Lo miro desde otro punto de vista.
試み|こころみ|intento, prueba|^試みる
治安|ちあん|orden público|この {街|まち}は {治安|ちあん}が いい。|Esta ciudad es segura.
辞職|じしょく|dimisión|{責任|せきにん}を とって {辞職|じしょく}する。|Dimite asumiendo la responsabilidad.
主権|しゅけん|soberanía|{国民|こくみん}に {主権|しゅけん}が ある。|La soberanía reside en el pueblo.
主体|しゅたい|núcleo, sujeto principal|{生徒|せいと}が {主体|しゅたい}の {活動|かつどう}。|Una actividad protagonizada por los alumnos.
守備|しゅび|defensa (deporte, plaza)|チームの {守備|しゅび}が {固|かた}い。|La defensa del equipo es sólida.
充実|じゅうじつ|plenitud, enriquecer|{充実|じゅうじつ}した {日々|ひび}を {送|おく}る。|Paso unos días muy plenos.
商社|しょうしゃ|empresa comercial|{商社|しょうしゃ}で {貿易|ぼうえき}を {担当|たんとう}する。|Llevo el comercio exterior en una compañía.
振興|しんこう|promoción, fomento|{観光|かんこう}を {振興|しんこう}する。|Fomentan el turismo.
人材|じんざい|personal capacitado, talento|{優秀|ゆうしゅう}な {人材|じんざい}を {育|そだ}てる。|Formar personal excelente.
制定|せいてい|promulgación|{新|あたら}しい {法|ほう}を {制定|せいてい}する。|Promulgan una ley nueva.
占領|せんりょう|ocupación|^武装
体質|たいしつ|constitución física|{薬|くすり}が {体質|たいしつ}に {合|あ}わない。|La medicina no va con mi constitución.
退職|たいしょく|jubilación, dejar el empleo|^決断
代行|だいこう|actuar en nombre de|{父|ちち}の {仕事|しごと}を {代行|だいこう}する。|Hago el trabajo de mi padre en su lugar.
大戦|たいせん|gran guerra|{大戦|たいせん}の {記録|きろく}を {残|のこ}す。|Conservar la memoria de la Gran Guerra.
担保|たんぽ|garantía, aval|{家|いえ}を {担保|たんぽ}に {金|きん}を {借|か}りる。|Pido un préstamo con la casa como garantía.
中堅|ちゅうけん|cuadro medio, pilar|{中堅|ちゅうけん}の {社員|しゃいん}が {支|ささ}える。|Los empleados de nivel medio son el sostén.
庁|ちょう|agencia gubernamental|{庁|ちょう}の {建物|たてもの}が {新|あたら}しい。|El edificio de la agencia es nuevo.
定員|ていいん|aforo, plazas|{定員|ていいん}は {四十|よんじゅう}{名|めい}だ。|El aforo es de cuarenta personas.
答弁|とうべん|réplica (en el parlamento)|{大臣|だいじん}が {国会|こっかい}で {答弁|とうべん}する。|El ministro responde en el Parlamento.
統治|とうち|gobierno, dominio|{王|おう}が {国|くに}を {統治|とうち}する。|El rey gobierna el país.
闘争|とうそう|lucha, combate|{権力|けんりょく}の {闘争|とうそう}が {続|つづ}く。|Sigue la lucha por el poder.
同期|どうき|misma promoción, mismo periodo|{彼|かれ}とは {入社|にゅうしゃ}の {同期|どうき}だ。|Entramos el mismo año en la empresa.
配分|はいぶん|reparto|{時間|じかん}の {配分|はいぶん}を {考|かんが}える。|Pienso el reparto del tiempo.
博士|はかせ|sabio, doctor|{博士|はかせ}の {学位|がくい}を {取|と}る。|Obtengo el doctorado.
犯行|はんこう|acto delictivo|{男|おとこ}が {犯行|はんこう}を {認|みと}めた。|El hombre reconoció el crimen.
不振|ふしん|bajón, estancamiento|{営業|えいぎょう}の {不振|ふしん}で {閉店|へいてん}する。|Cierra por malas ventas.
不透明|ふとうめい|opaco, incierto|{先行|さきゆ}きは {不透明|ふとうめい}だ。|El futuro es incierto.
復帰|ふっき|regreso (al puesto)|けがから {復帰|ふっき}する。|Vuelvo tras la lesión.
物資|ぶっし|suministros, provisiones|{被災地|ひさいち}に {物資|ぶっし}を {運|はこ}ぶ。|Llevan suministros a la zona afectada.
分離|ぶんり|separación|{水|みず}と {油|あぶら}が {分離|ぶんり}する。|El agua y el aceite se separan.
返済|へんさい|devolución (de dinero)|{借金|しゃっきん}の {返済|へんさい}が {終|お}わる。|Termino de pagar la deuda.
保健|ほけん|cuidado de la salud|{学校|がっこう}の {保健|ほけん}の {授業|じゅぎょう}。|La clase de salud del colegio.
法廷|ほうてい|sala del tribunal|^検事
法的|ほうてき|legal, jurídico|{法的|ほうてき}な {手段|しゅだん}を {取|と}る。|Tomo medidas legales.
冒頭|ぼうとう|comienzo, encabezamiento|{物語|ものがたり}の {冒頭|ぼうとう}を {読|よ}む。|Leo el principio del relato.
麻薬|まやく|droga, estupefaciente|^摘発
無職|むしょく|sin empleo|{無職|むしょく}の {男|おとこ}が {逮捕|たいほ}された。|Detuvieron a un hombre sin empleo.
警視庁|けいしちょう|Policía Metropolitana de Tokio|{警視庁|けいしちょう}の {刑事|けいじ}が {来|き}た。|Vino un detective de la policía metropolitana.
立候補|りっこうほ|candidatura|{市長選|しちょうせん}に {立候補|りっこうほ}する。|Me presento a la alcaldía.
立法|りっぽう|legislación|{国会|こっかい}は {立法|りっぽう}の {機関|きかん}だ。|El Parlamento es el órgano legislativo.
了承|りょうしょう|visto bueno|{部長|ぶちょう}の {了承|りょうしょう}を {得|え}た。|Obtuve la aprobación del director.
日韓|にっかん|Japón y Corea|^深まる
医薬品|いやくひん|medicamento|^保管
革新|かくしん|innovación, progresista|^保守
官庁|かんちょう|organismo gubernamental|{官庁|かんちょう}の {街|まち}を {歩|ある}く。|Camino por el barrio de los ministerios.
偽造|ぎぞう|falsificación|お{札|さつ}を {偽造|ぎぞう}する。|Falsifica billetes.
急性|きゅうせい|agudo (enfermedad)|{急性|きゅうせい}の {肺炎|はいえん}に かかる。|Coge una neumonía aguda.
競馬|けいば|carreras de caballos|{父|ちち}は {競馬|けいば}が {好|す}きだ。|A mi padre le gustan las carreras de caballos.
空軍|くうぐん|fuerza aérea|{空軍|くうぐん}の {飛行機|ひこうき}が {飛|と}ぶ。|Vuelan aviones de la fuerza aérea.
元首|げんしゅ|jefe de Estado|{国|くに}の {元首|げんしゅ}を {迎|むか}える。|Reciben al jefe de Estado.
原点|げんてん|punto de partida, origen|{問題|もんだい}の {原点|げんてん}に {戻|もど}る。|Vuelvo al origen del problema.
原爆|げんばく|bomba atómica|^世界遺産
現役|げんえき|en activo|{彼|かれ}は まだ {現役|げんえき}だ。|Él sigue en activo.
公約|こうやく|promesa electoral|{選挙|せんきょ}の {公約|こうやく}を {守|まも}る。|Cumple sus promesas electorales.
左翼|さよく|izquierda (política)|^右翼
酸化|さんか|oxidación|{鉄|てつ}が {酸化|さんか}する。|El hierro se oxida.
死刑|しけい|pena de muerte|{死刑|しけい}を めぐる {論争|ろんそう}。|La polémica sobre la pena de muerte.
視野|しや|campo visual, horizonte|{旅|たび}で {視野|しや}が {広|ひろ}がる。|Viajar amplía los horizontes.
執行|しっこう|ejecución (de una orden)|{計画|けいかく}を {執行|しっこう}する。|Ejecutan el plan.
主任|しゅにん|jefe, responsable|{主任|しゅにん}に {書類|しょるい}を {渡|わた}す。|Entrego los papeles al encargado.
終戦|しゅうせん|fin de la guerra|{終戦|しゅうせん}の {日|ひ}に {祈|いの}る。|Rezo el día del fin de la guerra.
譲歩|じょうほ|concesión, ceder|{互|たが}いに {譲歩|じょうほ}する。|Hacemos concesiones mutuas.
新規|しんき|nuevo (cliente, trámite)|{新規|しんき}の {客|きゃく}を {集|あつ}める。|Capto nuevos clientes.
真相|しんそう|la verdad (de un caso)|{事件|じけん}の {真相|しんそう}に {迫|せま}る。|Se acercan a la verdad del caso.
診療|しんりょう|consulta médica|^医師
推定|すいてい|estimación|{年齢|ねんれい}を {推定|すいてい}する。|Estimo la edad.
西欧|せいおう|Europa occidental|{西欧|せいおう}の {文化|ぶんか}に {触|ふ}れる。|Entro en contacto con la cultura occidental.
繊維|せんい|fibra|{食物|しょくもつ}の {繊維|せんい}を とる。|Tomo fibra.
選出|せんしゅつ|elección (de un cargo)|{代表|だいひょう}を {選出|せんしゅつ}する。|Eligen al representante.
捜索|そうさく|búsqueda, registro|{海|うみ}で {行方不明者|ゆくえふめいしゃ}を {捜索|そうさく}する。|Buscan a los desaparecidos en el mar.
脱税|だつぜい|evasión fiscal|{脱税|だつぜい}で {社長|しゃちょう}が {捕|つか}まる。|Detienen al presidente por evasión fiscal.
短大|たんだい|universidad de ciclo corto|{短大|たんだい}を {卒業|そつぎょう}する。|Me gradúo en un colegio universitario.
仲介|ちゅうかい|mediación|{住宅|じゅうたく}の {売買|ばいばい}を {仲介|ちゅうかい}する。|Hago de intermediario en la compraventa.
追い込む|おいこむ|acorralar, llevar al límite|{敵|てき}を {崖|がけ}に {追い込|おいこ}む。|Acorralan al enemigo en el precipicio.
追及|ついきゅう|exigir responsabilidades|{責任|せきにん}を {追及|ついきゅう}する。|Exigen responsabilidades.
定年|ていねん|edad de jubilación|{父|ちち}は {来年|らいねん} {定年|ていねん}だ。|Mi padre se jubila el año que viene.
展望|てんぼう|vista, perspectiva|{塔|とう}から {町|まち}を {展望|てんぼう}する。|Contemplo la ciudad desde la torre.
凍結|とうけつ|congelación|{水道管|すいどうかん}が {凍結|とうけつ}した。|Se congeló la tubería.
当事者|とうじしゃ|interesado, parte implicada|{当事者|とうじしゃ}から {話|はなし}を {聞|き}く。|Escucho a los implicados.
入賞|にゅうしょう|obtener un premio|{作文|さくぶん}が {入賞|にゅうしょう}した。|Mi redacción fue premiada.
認可|にんか|autorización|{薬|くすり}の {販売|はんばい}を {認可|にんか}する。|Autorizan la venta del fármaco.
配当|はいとう|dividendo|{株主|かぶぬし}に {配当|はいとう}を {払|はら}う。|Pagan dividendos a los accionistas.
買収|ばいしゅう|adquisición, soborno|{役人|やくにん}を {買収|ばいしゅう}する。|Soborna a un funcionario.
半面|はんめん|la otra cara|{彼|かれ}は {厳|きび}しい {半面|はんめん}、{優|やさ}しい。|Es severo, pero por otra parte amable.
尾|お|cola|{犬|いぬ}が {尾|お}を {振|ふ}る。|El perro mueve la cola.
不十分|ふじゅうぶん|insuficiente|{証拠|しょうこ}が {不十分|ふじゅうぶん}だ。|Las pruebas son insuficientes.
不法|ふほう|ilícito|ごみの {不法|ふほう} {投棄|とうき}。|Vertido ilegal de basura.
文庫|ぶんこ|libro de bolsillo, colección|{文庫|ぶんこ}の {本|ほん}を かばんに {入|い}れる。|Meto un libro de bolsillo en el bolso.
弁護|べんご|defensa (de un acusado)|{法廷|ほうてい}で {友|とも}を {弁護|べんご}する。|Defiendo a mi amigo en el juicio.
保安|ほあん|seguridad (instalaciones)|{工場|こうじょう}の {保安|ほあん}を {担当|たんとう}する。|Me encargo de la seguridad de la fábrica.
本体|ほんたい|cuerpo principal, unidad|{機械|きかい}の {本体|ほんたい}を {買|か}う。|Compro la unidad principal de la máquina.
名義|めいぎ|titularidad, a nombre de|{妻|つま}の {名義|めいぎ}で {借|か}りる。|Lo alquilo a nombre de mi mujer.
要旨|ようし|resumen, idea principal|^段落
論争|ろんそう|polémica, controversia|^死刑
論理|ろんり|lógica|^誤る
移民|いみん|inmigrante, emigrante|{移民|いみん}を {受け入|うけい}れる {国|くに}。|Un país que acepta inmigrantes.
演習|えんしゅう|maniobras, seminario|{軍|ぐん}が {演習|えんしゅう}を {行|おこな}う。|El ejército hace maniobras.
開設|かいせつ|apertura (de cuenta, centro)|{口座|こうざ}を {開設|かいせつ}する。|Abro una cuenta.
外貨|がいか|divisas|{外貨|がいか}を {両替|りょうがえ}する。|Cambio divisas.
肝臓|かんぞう|hígado|{酒|さけ}で {肝臓|かんぞう}を {悪|わる}くする。|El alcohol daña el hígado.
議題|ぎだい|orden del día|{会議|かいぎ}の {議題|ぎだい}を {決|き}める。|Se fija el orden del día.
強気|つよき|actitud firme, seguro de sí|{強気|つよき}な {発言|はつげん}を する。|Hace declaraciones atrevidas.
欠陥|けっかん|defecto|{製品|せいひん}に {欠陥|けっかん}が あった。|El producto tenía un defecto.
権威|けんい|autoridad, prestigio|{彼|かれ}は {医学|いがく}の {権威|けんい}だ。|Es una autoridad en medicina.
原作|げんさく|obra original|{映画|えいが}の {原作|げんさく}を {読|よ}む。|Leo la obra original de la película.
交付|こうふ|expedición, entrega oficial|{証明書|しょうめいしょ}を {交付|こうふ}する。|Expiden el certificado.
工学|こうがく|ingeniería|{大学|だいがく}で {工学|こうがく}を {学|まな}ぶ。|Estudio ingeniería en la universidad.
合理化|ごうりか|racionalización|{作業|さぎょう}を {合理化|ごうりか}する。|Racionalizan el trabajo.
参議院|さんぎいん|Cámara de Consejeros|{参議院|さんぎいん}の {選挙|せんきょ}が ある。|Hay elecciones a la Cámara Alta.
残高|ざんだか|saldo|{口座|こうざ}の {残高|ざんだか}を {見|み}る。|Miro el saldo de la cuenta.
視察|しさつ|visita de inspección|{大臣|だいじん}が {工場|こうじょう}を {視察|しさつ}する。|El ministro inspecciona la fábrica.
歯止め|はどめ|freno, tope|{物価高|ぶっかだか}に {歯止|はど}めを かける。|Ponen freno a la carestía.
自国|じこく|el propio país|^誇る
主演|しゅえん|papel protagonista|{人気|にんき}{俳優|はいゆう}が {主演|しゅえん}する。|Protagoniza un actor popular.
出荷|しゅっか|envío de mercancías|{野菜|やさい}を {市場|しじょう}へ {出荷|しゅっか}する。|Envían la verdura al mercado.
条例|じょうれい|ordenanza|{県|けん}の {条例|じょうれい}を {定|さだ}める。|Se dicta una ordenanza prefectural.
正当|せいとう|legítimo, justo|{正当|せいとう}な {理由|りゆう}が ある。|Hay una razón legítima.
西部|せいぶ|parte oeste|{西部|せいぶ}と {東部|とうぶ}で {天気|てんき}が {違|ちが}う。|El tiempo es distinto en el oeste y el este.
東部|とうぶ|parte este|^西部
戦車|せんしゃ|tanque|{戦車|せんしゃ}が {道|みち}を {進|すす}む。|El tanque avanza por el camino.
創立|そうりつ|fundación (escuela, empresa)|{学校|がっこう}の {創立|そうりつ}を {祝|いわ}う。|Celebran la fundación de la escuela.
操縦|そうじゅう|pilotaje, manejo|{飛行機|ひこうき}を {操縦|そうじゅう}する。|Piloto un avión.
調停|ちょうてい|arbitraje, mediación legal|{国連|こくれん}が {争|あらそ}いを {調停|ちょうてい}する。|La ONU media en el conflicto.
追放|ついほう|expulsión, destierro|{独裁者|どくさいしゃ}を {国|くに}から {追放|ついほう}する。|Expulsan del país al dictador.
討議|とうぎ|discusión, deliberación|{代表|だいひょう}が {討議|とうぎ}を {重|かさ}ねる。|Los delegados debaten una y otra vez.
独裁|どくさい|dictadura|{独裁|どくさい}の {政治|せいじ}が {終|お}わる。|Termina la dictadura.
念頭|ねんとう|en mente|{安全|あんぜん}を {念頭|ねんとう}に {置|お}く。|Tengo presente la seguridad.
敗戦|はいせん|derrota en la guerra|{敗戦|はいせん}から {国|くに}を {立て直|たてなお}す。|Reconstruyen el país tras la derrota.
肺炎|はいえん|neumonía|^急性
爆撃|ばくげき|bombardeo|{町|まち}が {爆撃|ばくげき}を {受|う}けた。|La ciudad fue bombardeada.
判事|はんじ|juez|{判事|はんじ}が {判決|はんけつ}を {読|よ}む。|El juez lee la sentencia.
繁栄|はんえい|prosperidad|{貿易|ぼうえき}で {町|まち}が {繁栄|はんえい}する。|La ciudad prospera con el comercio.
票|ひょう|voto|{候補者|こうほしゃ}が {票|ひょう}を {集|あつ}める。|El candidato reúne votos.
不在|ふざい|ausencia|{父|ちち}は {今|いま} {不在|ふざい}です。|Mi padre no está ahora.
文芸|ぶんげい|arte literario|{文芸|ぶんげい}の {雑誌|ざっし}を {作|つく}る。|Hago una revista literaria.
法学|ほうがく|derecho (estudios)|{法学|ほうがく}を {専攻|せんこう}する。|Me especializo en Derecho.
有罪|ゆうざい|culpable|{裁判|さいばん}で {有罪|ゆうざい}に なった。|Lo declararon culpable.
陸軍|りくぐん|ejército de tierra|{陸軍|りくぐん}の {兵士|へいし}が {並|なら}ぶ。|Los soldados del ejército forman.
施行|しこう|entrada en vigor|{新|あたら}しい {法|ほう}が {施行|しこう}される。|Entra en vigor la nueva ley.
中核|ちゅうかく|núcleo, parte central|{彼|かれ}は チームの {中核|ちゅうかく}だ。|Él es el núcleo del equipo.
貯蓄|ちょちく|ahorro|{老後|ろうご}の ために {貯蓄|ちょちく}する。|Ahorro para la vejez.
取り扱い|とりあつかい|manejo, trato|{荷物|にもつ}の {取り扱|とりあつか}いに {注意|ちゅうい}する。|Cuidado con la manipulación del paquete.
補佐|ほさ|asistencia, ayudante|{大臣|だいじん}を {補佐|ほさ}する。|Asisto al ministro.
末期|まっき|fase terminal|がんの {末期|まっき}だった。|Era un cáncer terminal.
世|よ|mundo, época|^夢想
陽|ひ|sol, luz del sol|{陽|ひ}の {当|あ}たる {部屋|へや}。|Una habitación soleada.
安易|あんい|fácil, a la ligera|{安易|あんい}な {方法|ほうほう}に {頼|たよ}る。|Recurre a un método fácil.
暗殺|あんさつ|asesinato político|{大統領|だいとうりょう}が {暗殺|あんさつ}された。|Asesinaron al presidente.
遺産|いさん|herencia, patrimonio|^もめる
一員|いちいん|miembro|{私|わたし}も {家族|かぞく}の {一員|いちいん}だ。|Yo también soy miembro de la familia.
架空|かくう|ficticio, imaginario|{架空|かくう}の {町|まち}の {物語|ものがたり}。|La historia de una ciudad imaginaria.
河川|かせん|ríos|{河川|かせん}の {工事|こうじ}を する。|Hacen obras en el río.
巻き込む|まきこむ|involucrar, arrastrar|{友|とも}を {事件|じけん}に {巻き込|まきこ}む。|Involucro a un amigo en el caso.
鑑定|かんてい|peritaje|{古|ふる}い {皿|さら}を {鑑定|かんてい}する。|Tasan un plato antiguo.
既成|きせい|ya establecido|{既成|きせい}の {概念|がいねん}を {壊|こわ}す。|Romper con las ideas establecidas.
喫煙|きつえん|fumar|^公共
虐殺|ぎゃくさつ|masacre|{市民|しみん}の {虐殺|ぎゃくさつ}を {許|ゆる}すな。|No consintamos la matanza de civiles.
急遽|きゅうきょ|a toda prisa, de improviso|{急遽|きゅうきょ} {予定|よてい}を {変|か}えた。|Cambié el plan a toda prisa.
究明|きゅうめい|esclarecimiento|^徹底的
共産主義|きょうさんしゅぎ|comunismo|{共産主義|きょうさんしゅぎ}の {国|くに}を {旅|たび}する。|Viajo por un país comunista.
軍備|ぐんび|armamento, preparativos militares|{軍備|ぐんび}を {縮小|しゅくしょう}する。|Reducen el armamento.
検定|けんてい|examen de certificación|^力試し
公団|こうだん|corporación pública|{公団|こうだん}の {住宅|じゅうたく}に {住|す}む。|Vivo en una vivienda pública.
控訴|こうそ|apelación|{判決|はんけつ}に {控訴|こうそ}する。|Apelan la sentencia.
再三|さいさん|repetidamente|{再三|さいさん} {注意|ちゅうい}したのに。|Con las veces que se lo advertí…
自衛|じえい|autodefensa|{自衛|じえい}の {手段|しゅだん}を とる。|Toma medidas de autodefensa.
実家|じっか|casa de los padres|{正月|しょうがつ}は {実家|じっか}に {帰|かえ}る。|En Año Nuevo vuelvo a casa de mis padres.
昇進|しょうしん|ascenso (laboral)|^副
上映|じょうえい|proyección (de una película)|{名画|めいが}を {上映|じょうえい}する。|Proyectan una gran película.
植民地|しょくみんち|colonia|{昔|むかし}は {植民地|しょくみんち}だった。|Antes era una colonia.
心境|しんきょう|estado de ánimo|{今|いま}の {心境|しんきょう}を {語|かた}る。|Cuento mi estado de ánimo.
人質|ひとじち|rehén|{犯人|はんにん}は {人質|ひとじち}を {取|と}った。|El criminal tomó rehenes.
水田|すいでん|arrozal|{水田|すいでん}に {稲|いね}の {苗|なえ}を {植|う}える。|Planto arroz en el arrozal.
制約|せいやく|restricción|{時間|じかん}の {制約|せいやく}を {受|う}ける。|Estoy limitado por el tiempo.
創刊|そうかん|lanzamiento de una revista|{雑誌|ざっし}を {創刊|そうかん}する。|Lanzan una revista.
大正|たいしょう|era Taishō (1912-1926)|{曽祖父|そうそふ}は {大正|たいしょう}に {生|う}まれた。|Mi bisabuelo nació en la era Taishō.
脱退|だったい|retirada (de una organización)|{会|かい}から {脱退|だったい}する。|Me doy de baja de la asociación.
短歌|たんか|tanka (poema de 31 sílabas)|^創作
中絶|ちゅうぜつ|interrupción, aborto|{雪|ゆき}で {工事|こうじ}を {中絶|ちゅうぜつ}する。|Se interrumpen las obras por la nieve.
通達|つうたつ|circular, comunicación oficial|{役所|やくしょ}から {通達|つうたつ}が {来|き}た。|Llegó una notificación oficial.
摘発|てきはつ|destapar, denuncia|{麻薬|まやく}の {密輸|みつゆ}を {摘発|てきはつ}する。|Destapan un contrabando de drogas.
同志|どうし|camarada|{同志|どうし}が {集|あつ}まって {語|かた}る。|Se reúnen los camaradas a hablar.
年収|ねんしゅう|ingresos anuales|{年収|ねんしゅう}は {五百万|ごひゃくまん}{円|えん}だ。|Gano cinco millones al año.
農地|のうち|tierra de cultivo|{農地|のうち}を {売|う}り、{宅地|たくち}に する。|Venden tierra agrícola para edificar.
反響|はんきょう|eco, repercusión|{大|おお}きな {反響|はんきょう}を {呼|よ}ぶ。|Tiene mucha repercusión.
反撃|はんげき|contraataque|{後半|こうはん}に {反撃|はんげき}する。|Contraatacamos en la segunda parte.
放射能|ほうしゃのう|radiactividad|{放射能|ほうしゃのう}を {測|はか}る。|Miden la radiactividad.
邦人|ほうじん|japonés en el extranjero|{海外|かいがい}の {邦人|ほうじん}を {保護|ほご}する。|Protegen a los japoneses en el extranjero.
亡命|ぼうめい|exilio|{作家|さっか}が {外国|がいこく}へ {亡命|ぼうめい}する。|El escritor se exilia.
暴動|ぼうどう|motín, revuelta|{市民|しみん}が {暴動|ぼうどう}を {起|お}こす。|Los ciudadanos provocan disturbios.
防御|ぼうぎょ|defensa, protección|{攻撃|こうげき}より {防御|ぼうぎょ}が {得意|とくい}だ。|Se me da mejor defender que atacar.
未遂|みすい|tentativa|{殺人|さつじん} {未遂|みすい}で {捕|つか}まる。|Lo detienen por intento de asesinato.
無効|むこう|nulo, sin validez|この {切符|きっぷ}は {無効|むこう}だ。|Este billete no es válido.
癒着|ゆちゃく|adherencia, connivencia|{政治家|せいじか}と {企業|きぎょう}の {癒着|ゆちゃく}。|La connivencia entre políticos y empresas.
様相|ようそう|aspecto, cariz|{町|まち}は {異様|いよう}な {様相|ようそう}を {見|み}せる。|La ciudad muestra un aspecto extraño.
連帯|れんたい|solidaridad|^強める
方々|かたがた|señores, las personas (respetuoso)|お{世話|せわ}に なった {方々|かたがた}へ。|A quienes tanto me ayudaron.
消印|けしいん|matasellos|{切手|きって}に {消印|けしいん}が ある。|El sello lleva matasellos.
偏差値|へんさち|puntuación tipificada|{偏差値|へんさち}の {高|たか}い {大学|だいがく}。|Una universidad de nota de corte alta.
課|か|sección, lección|{総務|そうむ}の {課|か}に {移|うつ}る。|Paso a la sección de asuntos generales.
解雇|かいこ|despido|^楯突く
刊行|かんこう|publicación (de libros)|{雑誌|ざっし}を {毎月|まいつき} {刊行|かんこう}する。|Publican la revista cada mes.
言論|げんろん|expresión, opinión pública|{言論|げんろん}の {自由|じゆう}を {守|まも}る。|Defender la libertad de expresión.
後方|こうほう|parte trasera|{後方|こうほう}に {注意|ちゅうい}して ください。|Cuidado con la parte de atrás.
厚生|こうせい|bienestar social|{福利|ふくり} {厚生|こうせい}が いい {会社|かいしゃ}。|Una empresa con buenas prestaciones.
混迷|こんめい|confusión, caos|^政局
採算|さいさん|rentabilidad|この {事業|じぎょう}は {採算|さいさん}が {合|あ}わない。|Este negocio no es rentable.
参照|さんしょう|consulta, referencia|{三|さん}ページの {図|ず}を {参照|さんしょう}する。|Consulto la figura de la página 3.
賛否|さんぴ|a favor y en contra|{案|あん}への {賛否|さんぴ}を {問|と}う。|Preguntan si están a favor o en contra.
酸性|さんせい|ácido|{酸性|さんせい}の {雨|あめ}が {降|ふ}る。|Cae lluvia ácida.
支社|ししゃ|sucursal, delegación|{大阪|おおさか}の {支社|ししゃ}に {勤|つと}める。|Trabajo en la sucursal de Osaka.
紙面|しめん|página (de periódico)|{新聞|しんぶん}の {紙面|しめん}を {飾|かざ}る。|Ocupa las páginas del periódico.
資本主義|しほんしゅぎ|capitalismo|{資本主義|しほんしゅぎ}の {社会|しゃかい}に {生|い}きる。|Vivimos en una sociedad capitalista.
飼育|しいく|cría de animales|{動物園|どうぶつえん}で {熊|くま}を {飼育|しいく}する。|Crían osos en el zoo.
持続|じぞく|continuidad, durar|{努力|どりょく}を {持続|じぞく}する。|Mantengo el esfuerzo.
収容|しゅうよう|alojar, dar cabida|{死体|したい}を {病院|びょういん}に {収容|しゅうよう}する。|Trasladan el cadáver al hospital.
襲撃|しゅうげき|asalto|{敵|てき}の {襲撃|しゅうげき}を {受|う}ける。|Sufren un ataque enemigo.
出力|しゅつりょく|salida (de datos), potencia|データを {紙|かみ}に {出力|しゅつりょく}する。|Imprimo los datos.
奨励|しょうれい|fomento, incentivo|{早起|はやお}きを {奨励|しょうれい}する。|Fomentan madrugar.
正規|せいき|regular, oficial|{正規|せいき}の {社員|しゃいん}に なる。|Paso a ser empleado fijo.
清算|せいさん|liquidación, saldar|{過去|かこ}を {清算|せいさん}する。|Saldo cuentas con el pasado.
潜在|せんざい|latente, potencial|{潜在|せんざい} {能力|のうりょく}を {引き出|ひきだ}す。|Saco el potencial oculto.
選定|せんてい|selección|{候補者|こうほしゃ}を {選定|せんてい}する。|Seleccionan a los candidatos.
前夜|ぜんや|víspera|^戦い
造船|ぞうせん|construcción naval|{港|みなと}で {造船|ぞうせん}が {盛|さか}んだ。|En el puerto florece la construcción naval.
宅地|たくち|terreno urbanizable|^農地
殿|どの|señor (tratamiento escrito)|{手紙|てがみ}に「{山田|やまだ} {殿|どの}」と {書|か}く。|En la carta escribo «Sr. Yamada».
棟|むね|edificio, contador de edificios|この {棟|むね}には {店|みせ}が ない。|En este bloque no hay tiendas.
統制|とうせい|control, regulación|{物価|ぶっか}を {統制|とうせい}する。|Controlan los precios.
特許|とっきょ|patente|{発明|はつめい}の {特許|とっきょ}を {取|と}る。|Patento un invento.
入選|にゅうせん|ser seleccionado (concurso)|{絵|え}が {展覧会|てんらんかい}に {入選|にゅうせん}した。|Seleccionaron mi cuadro para la exposición.
任意|にんい|voluntario, opcional|{任意|にんい}の {数|かず}を {選|えら}ぶ。|Elijo un número cualquiera.
納税|のうぜい|pago de impuestos|{納税|のうぜい}は {国民|こくみん}の {義務|ぎむ}だ。|Pagar impuestos es un deber ciudadano.
白紙|はくし|papel en blanco, partir de cero|{白紙|はくし}の {答案|とうあん}を {出|だ}す。|Entrego el examen en blanco.
罰則|ばっそく|penalización|{破|やぶ}った {者|もの}には {罰則|ばっそく}が ある。|Hay sanción para quien lo incumpla.
平年|へいねん|año normal|{平年|へいねん}より {暖|あたた}かい。|Hace más calor que en un año normal.
穂|ほ|espiga|{稲|いね}の {穂|ほ}が {垂|た}れる。|Las espigas de arroz se inclinan.
法務|ほうむ|asuntos jurídicos|{法務|ほうむ}の {仕事|しごと}に {就|つ}く。|Trabajo en asuntos jurídicos.
密接|みっせつ|estrecho (vínculo)|{二|ふた}つは {密接|みっせつ}に {関係|かんけい}する。|Ambas cosas están estrechamente ligadas.
無縁|むえん|sin relación, ajeno|{私|わたし}は {政治|せいじ}とは {無縁|むえん}だ。|Soy ajeno a la política.
油田|ゆでん|yacimiento petrolífero|{海底|かいてい}の {油田|ゆでん}を {掘|ほ}る。|Perforan un yacimiento submarino.
誘導|ゆうどう|guía, conducir|{客|きゃく}を {出口|でぐち}へ {誘導|ゆうどう}する。|Conducen al público a la salida.
利害|りがい|intereses|{利害|りがい}が {一致|いっち}する。|Los intereses coinciden.
立体|りったい|tridimensional, sólido|{立体|りったい}の {絵|え}が {飛び出|とびだ}す。|La imagen en relieve sobresale.
旅客|りょかく|viajero, pasajero|{旅客|りょかく}を {運|はこ}ぶ {船|ふね}。|Un barco de pasajeros.
河口|かこう|desembocadura|{河口|かこう}に {鳥|とり}が {集|あつ}まる。|Las aves se reúnen en el estuario.
代替|だいたい|sustitución, alternativa|{代替|だいたい}の エネルギーを {探|さが}す。|Buscan energías alternativas.
運送|うんそう|transporte, mudanza|{荷物|にもつ}の {運送|うんそう}を {頼|たの}む。|Encargo el transporte de los bultos.
押さえる|おさえる|sujetar, presionar|^押し入れ
取り締まり|とりしまり|control policial|{駐車違反|ちゅうしゃいはん}の {取り締|とりし}まり。|El control del mal aparcamiento.
取り調べ|とりしらべ|interrogatorio|{警察|けいさつ}の {取り調|とりしら}べを {受|う}ける。|La policía me interroga.
覚醒剤|かくせいざい|metanfetamina|{覚醒剤|かくせいざい}は {体|からだ}を {壊|こわ}す。|Los estimulantes destruyen el cuerpo.
水産|すいさん|productos del mar|{水産|すいさん}の {研究所|けんきゅうじょ}で {働|はたら}く。|Trabajo en un centro de investigación pesquera.
現れ|あらわれ|manifestación, muestra|^現れる
悪質|あくしつ|malicioso, grave|{悪質|あくしつ}な いたずら。|Una broma de mal gusto.
王者|おうじゃ|campeón, rey|{将棋|しょうぎ}の {王者|おうじゃ}に なる。|Se proclama campeón de shōgi.
穏健|おんけん|moderado|{穏健|おんけん}な {考|かんが}えの {人|ひと}。|Una persona de ideas moderadas.
瓦|かわら|teja|{屋根|やね}の {瓦|かわら}が {落|お}ちる。|Se caen las tejas.
干渉|かんしょう|injerencia|{他人|たにん}の {生活|せいかつ}に {干渉|かんしょう}する。|Se entromete en la vida ajena.
寄せる|よせる|acercar, enviar|^居酒屋
棄権|きけん|abstención|けがで {試合|しあい}を {棄権|きけん}する。|Abandono el partido por lesión.
機体|きたい|fuselaje|{飛行機|ひこうき}の {機体|きたい}が {揺|ゆ}れる。|Se sacude el fuselaje del avión.
技能|ぎのう|destreza técnica|{高|たか}い {技能|ぎのう}を {身|み}に つける。|Adquiero una gran destreza.
議決|ぎけつ|acuerdo, decisión por voto|{議会|ぎかい}で {予算|よさん}を {議決|ぎけつ}する。|El parlamento aprueba el presupuesto.
経理|けいり|contabilidad|{経理|けいり}の {仕事|しごと}の {経歴|けいれき}が ある。|Tengo experiencia en contabilidad.
経歴|けいれき|trayectoria, currículum|^経理
幻想|げんそう|fantasía, ilusión|{幻想|げんそう}を {抱|いだ}く。|Me hago ilusiones.
言動|げんどう|palabras y actos|{言動|げんどう}に {気|き}を つける。|Cuido lo que digo y hago.
固有|こゆう|propio, inherente|{日本|にほん} {固有|こゆう}の {植物|しょくぶつ}。|Una planta autóctona de Japón.
在学|ざいがく|estar matriculado|{大学|だいがく}に {在学|ざいがく} {中|ちゅう}だ。|Estoy matriculado en la universidad.
作用|さよう|acción, efecto|{薬|くすり}の {作用|さよう}で {眠|ねむ}い。|Tengo sueño por efecto de la medicina.
私鉄|してつ|ferrocarril privado|{私鉄|してつ}に {乗り換|のりか}える。|Hago transbordo a un tren privado.
自主的|じしゅてき|voluntario, por iniciativa propia|{自主的|じしゅてき}に {掃除|そうじ}を する。|Limpian por iniciativa propia.
釈放|しゃくほう|puesta en libertad|{人質|ひとじち}が {釈放|しゃくほう}された。|Liberaron a los rehenes.
終始|しゅうし|de principio a fin|{彼|かれ}は {終始|しゅうし} {黙|だま}って いた。|Estuvo callado de principio a fin.
終止符|しゅうしふ|punto final|{争|あらそ}いに {終止符|しゅうしふ}を {打|う}つ。|Pongo punto final a la disputa.
乗組員|のりくみいん|tripulante|{船|ふね}の {乗組員|のりくみいん}が {手|て}を {振|ふ}る。|La tripulación saluda con la mano.
真意|しんい|verdadera intención|{彼|かれ}の {真意|しんい}が {分|わ}からない。|No entiendo su verdadera intención.
親善|しんぜん|buenas relaciones, amistad|{親善|しんぜん}の {試合|しあい}を する。|Juegan un partido amistoso.
石炭|せきたん|carbón|^貨車
折|おり|ocasión|お{会|あ}いした {折|おり}に {話|はな}す。|Se lo diré cuando nos veamos.
戦場|せんじょう|campo de batalla|{兵士|へいし}が {戦場|せんじょう}へ {向|む}かう。|Los soldados van al campo de batalla.
前例|ぜんれい|precedente|{前例|ぜんれい}の ない {事件|じけん}だ。|Es un caso sin precedentes.
組閣|そかく|formación de gobierno|{首相|しゅしょう}が {組閣|そかく}する。|El primer ministro forma gabinete.
特有|とくゆう|característico, peculiar|にんにく {特有|とくゆう}の におい。|El olor característico del ajo.
南極|なんきょく|Polo Sur, Antártida|{南極|なんきょく}で ペンギンを {見|み}る。|Veo pingüinos en la Antártida.
肉親|にくしん|familiar de sangre|{肉親|にくしん}を {失|うしな}う。|Pierdo a un familiar cercano.
乳|ちち|leche, pecho|{牛|うし}の {乳|ちち}を しぼる。|Ordeño la vaca.
粘り|ねばり|viscosidad, tenacidad|^粘る
排水|はいすい|drenaje|{台所|だいどころ}の {排水|はいすい}が {悪|わる}い。|El desagüe de la cocina va mal.
発端|ほったん|origen, comienzo|{争|あらそ}いの {発端|ほったん}を {探|さぐ}る。|Indago el origen del conflicto.
反戦|はんせん|antibelicista|{反戦|はんせん}の {歌|うた}を {歌|うた}う。|Canto una canción contra la guerra.
反乱|はんらん|rebelión|{兵士|へいし}が {反乱|はんらん}を {起|お}こす。|Los soldados se rebelan.
飛躍|ひやく|salto, gran avance|チームが {大|おお}きく {飛躍|ひやく}する。|El equipo da un gran salto.
赴任|ふにん|incorporarse a un destino|{海外|かいがい}の {支社|ししゃ}に {赴任|ふにん}する。|Me destinan a la filial del extranjero.
風速|ふうそく|velocidad del viento|{風速|ふうそく} {二十|にじゅう} メートルの {風|かぜ}。|Un viento de veinte metros por segundo.
歩調|ほちょう|paso, ritmo|{二人|ふたり}の {歩調|ほちょう}が {合|あ}う。|Los dos van al mismo paso.
放火|ほうか|incendio provocado|{放火|ほうか}の {犯人|はんにん}を {追|お}う。|Persiguen al pirómano.
放棄|ほうき|abandono, renuncia|{権利|けんり}を {放棄|ほうき}する。|Renuncio al derecho.
密輸|みつゆ|contrabando|^摘発
名門|めいもん|familia o escuela ilustre|{名門|めいもん}の {学校|がっこう}に {入|はい}る。|Entro en una escuela de prestigio.
有害|ゆうがい|nocivo|{有害|ゆうがい}な {物質|ぶっしつ}が {出|で}る。|Salen sustancias nocivas.
予知|よち|predicción|{地震|じしん}を {予知|よち}する。|Predecir terremotos.
利子|りし|interés, rédito|{高|たか}い {利子|りし}を {払|はら}う。|Pago intereses altos.
療養|りょうよう|convalecencia|{温泉|おんせん}で {療養|りょうよう}する。|Me recupero en un balneario.
紅|べに|carmín, rojo|{唇|くちびる}に {紅|べに}を さす。|Me pinto los labios.
灯|ともしび|llama, luz de una lámpara|{港|みなと}の {灯|ともしび}が {見|み}える。|Se ven las luces del puerto.
波乱|はらん|agitación, altibajos|{波乱|はらん}の {人生|じんせい}を {送|おく}る。|Lleva una vida agitada.
引き金|ひきがね|gatillo, detonante|{引き金|ひきがね}を {引|ひ}く。|Aprieto el gatillo.
明白|めいはく|evidente|{答|こた}えは {明白|めいはく}だ。|La respuesta es evidente.
維新|いしん|restauración (Meiji)|^明治
簡易|かんい|simple, simplificado|{簡易|かんい}な ベッドで {寝|ね}る。|Duermo en una cama sencilla.
間近|まぢか|muy cercano, inminente|{完成|かんせい}が {間近|まぢか}に {迫|せま}る。|La finalización está cerca.
顔ぶれ|かおぶれ|componentes, reparto|^顔
機長|きちょう|comandante de vuelo|{機長|きちょう}が {乗客|じょうきゃく}に {話|はな}す。|El comandante habla a los pasajeros.
勤労|きんろう|trabajo, labor|{勤労|きんろう}に {感謝|かんしゃ}する {日|ひ}。|El día de dar gracias por el trabajo.
苦悩|くのう|angustia|{彼|かれ}の {苦悩|くのう}は {深|ふか}い。|Su angustia es profunda.
系統|けいとう|sistema, linaje|{指示|しじ}の {系統|けいとう}が {乱|みだ}れる。|Falla la cadena de mando.
劇的|げきてき|dramático, espectacular|{劇的|げきてき}な {結末|けつまつ}を {迎|むか}える。|Llega a un final dramático.
激動|げきどう|convulsión, turbulencia|{激動|げきどう}の {時代|じだい}を {生|い}きる。|Vive una época convulsa.
結核|けっかく|tuberculosis|{昔|むかし}は {結核|けっかく}で {死|し}んだ。|Antes se moría de tuberculosis.
血管|けっかん|vaso sanguíneo|^詰まる
県庁|けんちょう|sede de la prefectura|{県庁|けんちょう}に {用|よう}が ある。|Tengo un asunto en la prefectura.
後者|こうしゃ|el segundo (de dos)|{前者|ぜんしゃ}より {後者|こうしゃ}が いい。|Prefiero lo segundo a lo primero.
前者|ぜんしゃ|el primero (de dos)|^後者
校則|こうそく|reglamento escolar|{学校|がっこう}の {校則|こうそく}を {守|まも}る。|Cumplo las normas del colegio.
合法|ごうほう|legal|その {商売|しょうばい}は {合法|ごうほう}だ。|Ese negocio es legal.
在留|ざいりゅう|residir (en el extranjero)|{在留|ざいりゅう}の {資格|しかく}を {申請|しんせい}する。|Solicito el permiso de residencia.
手形|てがた|letra de cambio, huella de la mano|{手形|てがた}で {支払|しはら}う。|Pago con letra de cambio.
収拾|しゅうしゅう|controlar la situación|{混乱|こんらん}を {収拾|しゅうしゅう}する。|Controlan el caos.
傷害|しょうがい|lesiones|{傷害|しょうがい}の {罪|つみ}に {問|と}われる。|Lo acusan de lesiones.
小切手|こぎって|cheque|{小切手|こぎって}に {署名|しょめい}する。|Firmo un cheque.
新興|しんこう|emergente|{新興|しんこう}の {住宅地|じゅうたくち}に {住|す}む。|Vivo en una urbanización nueva.
新築|しんちく|de nueva construcción|{新築|しんちく}の {家|いえ}に {移|うつ}る。|Me mudo a una casa nueva.
親族|しんぞく|familiares|{結婚式|けっこんしき}に {親族|しんぞく}が {集|あつ}まる。|Los familiares acuden a la boda.
人道的|じんどうてき|humanitario|{人道的|じんどうてき}な {支援|しえん}を {行|おこな}う。|Prestan ayuda humanitaria.
製薬|せいやく|industria farmacéutica|{製薬|せいやく}{会社|がいしゃ}の {株|かぶ}を {買|か}う。|Compro acciones de una farmacéutica.
誠意|せいい|buena fe, sinceridad|{誠意|せいい}を もって {話|はな}す。|Hablo con sinceridad.
接待|せったい|agasajo, atender clientes|{客|きゃく}を {料亭|りょうてい}で {接待|せったい}する。|Agasajo al cliente en un restaurante.
潜水艦|せんすいかん|submarino|{潜水艦|せんすいかん}が {海|うみ}に {潜|もぐ}る。|El submarino se sumerge.
前途|ぜんと|futuro, porvenir|{前途|ぜんと}の {明|あか}るい {若者|わかもの}。|Un joven con un futuro brillante.
他方|たほう|por otro lado|{他方|たほう}の {言|い}い{分|ぶん}も {聞|き}く。|Escucho también a la otra parte.
対処|たいしょ|hacer frente|{問題|もんだい}に {冷静|れいせい}に {対処|たいしょ}する。|Afronto el problema con calma.
中世|ちゅうせい|Edad Media|{中世|ちゅうせい}の {城|しろ}が {残|のこ}る。|Queda un castillo medieval.
中退|ちゅうたい|abandono de los estudios|{高校|こうこう}を {中退|ちゅうたい}した。|Dejé el instituto.
停滞|ていたい|estancamiento|{景気|けいき}が {停滞|ていたい}する。|La economía se estanca.
鉄骨|てっこつ|estructura de acero|{鉄骨|てっこつ}を {組み立|くみた}てる。|Montan la estructura de acero.
投書|とうしょ|carta al director|{新聞|しんぶん}に {投書|とうしょ}する。|Escribo una carta al periódico.
到来|とうらい|llegada (de una época)|{好機|こうき}の {到来|とうらい}を {待|ま}つ。|Espero que llegue la ocasión.
動員|どういん|movilización|{多|おお}くの {人|ひと}を {動員|どういん}する。|Movilizan a mucha gente.
難航|なんこう|dificultades en el avance|{交渉|こうしょう}が {難航|なんこう}する。|Las negociaciones se complican.
任命|にんめい|nombramiento|{大使|たいし}に {任命|にんめい}される。|Lo nombran embajador.
配偶者|はいぐうしゃ|cónyuge|{配偶者|はいぐうしゃ}の {名|な}を {書|か}く。|Escribo el nombre de mi cónyuge.
倍率|ばいりつ|factor de aumento, ratio|{入試|にゅうし}の {倍率|ばいりつ}が {高|たか}い。|Hay muchos aspirantes por plaza.
発覚|はっかく|salir a la luz|{不正|ふせい}が {発覚|はっかく}した。|Se descubrió el fraude.
発作|ほっさ|ataque, crisis|{突然|とつぜん} {発作|ほっさ}が {起|お}きる。|Sufre un ataque repentino.
発信|はっしん|emisión, envío|{情報|じょうほう}を {世界|せかい}へ {発信|はっしん}する。|Difundo información al mundo.
繁殖|はんしょく|reproducción, cría|{菌|きん}が {繁殖|はんしょく}する。|Las bacterias proliferan.
匹敵|ひってき|equipararse|プロに {匹敵|ひってき}する {腕前|うでまえ}。|Una destreza comparable a la de un profesional.
不審|ふしん|sospechoso|{不審|ふしん}な {男|おとこ}を {見|み}た。|Vi a un hombre sospechoso.
不服|ふふく|disconformidad|{決定|けってい}に {不服|ふふく}を {言|い}う。|Expresa su desacuerdo con la decisión.
風俗|ふうぞく|costumbres|{江戸|えど}の {風俗|ふうぞく}を {描|えが}く。|Pinta las costumbres de Edo.
物語る|ものがたる|narrar, revelar|この {傷|きず}が {戦争|せんそう}を {物語|ものがた}る。|Esta cicatriz habla de la guerra.
補強|ほきょう|refuerzo (estructura)|{壁|かべ}を {補強|ほきょう}する。|Refuerzo la pared.
慢性|まんせい|crónico|{慢性|まんせい}の {頭痛|ずつう}に {悩|なや}む。|Sufro dolor de cabeza crónico.
民法|みんぽう|código civil|{民法|みんぽう}を {改|あらた}める。|Reforman el Código Civil.
予断|よだん|prejuzgar, predicción|{病状|びょうじょう}は {予断|よだん}を {許|ゆる}さない。|Su estado no permite pronósticos.
要する|ようする|requerir|^要するに
利率|りりつ|tasa de interés|{利率|りりつ}が {上|あ}がる。|Sube el tipo de interés.
円滑|えんかつ|fluido, sin roces|{円滑|えんかつ}に {会議|かいぎ}を {進|すす}める。|Llevo la reunión con fluidez.
肩書き|かたがき|título, cargo|{名刺|めいし}に {肩書|かたが}きを {入|い}れる。|Pongo el cargo en la tarjeta.
画期的|かっきてき|revolucionario, que hace época|{画期的|かっきてき}な {発明|はつめい}だ。|Es un invento revolucionario.
建前|たてまえ|postura oficial, fachada|{建前|たてまえ}と {本音|ほんね}は {違|ちが}う。|Lo que se dice y lo que se piensa difieren.
引き締め|ひきしめ|ajuste, austeridad|^引き締める
異動|いどう|cambio de puesto|^人事
可決|かけつ|aprobación (de una moción)|{案|あん}が {可決|かけつ}され、{反対|はんたい}{案|あん}は {否決|ひけつ}された。|Se aprobó la propuesta y se rechazó la contraria.
否決|ひけつ|rechazo (de una moción)|^可決
家屋|かおく|casa, edificio|{台風|たいふう}で {家屋|かおく}が {倒|たお}れる。|Las casas caen con el tifón.
核心|かくしん|meollo|{話|はなし}の {核心|かくしん}に {触|ふ}れる。|Toca el meollo del asunto.
換算|かんさん|conversión|ドルを {円|えん}に {換算|かんさん}する。|Convierto dólares a yenes.
観衆|かんしゅう|espectadores|{観衆|かんしゅう}が {総立|そうだ}ちに なる。|El público se pone en pie.
極秘|ごくひ|alto secreto|{極秘|ごくひ}の {書類|しょるい}を {盗|ぬす}む。|Roban documentos secretos.
厳格|げんかく|riguroso, severo|{父|ちち}は {厳格|げんかく}だった。|Mi padre era estricto.
碁|ご|go (juego)|{祖父|そふ}と {碁|ご}を {打|う}つ。|Juego al go con mi abuelo.
交響曲|こうきょうきょく|sinfonía|{交響曲|こうきょうきょく}の {演奏|えんそう}を {聞|き}く。|Escucho una sinfonía.
公務|こうむ|función pública|{公務|こうむ}で {海外|かいがい}へ {行|い}く。|Viajo al extranjero en acto oficial.
好感|こうかん|buena impresión|^持てる
綱|つな|cuerda, maroma|{綱|つな}を {引|ひ}き{合|あ}う。|Tiran de la soga.
告訴|こくそ|denuncia, querella|{会社|かいしゃ}を {告訴|こくそ}する。|Denuncio a la empresa.
国税|こくぜい|impuesto nacional|{国税|こくぜい}を {納|おさ}める。|Pago impuestos nacionales.
国有|こくゆう|propiedad del Estado|{国有|こくゆう}の {林|はやし}を {守|まも}る。|Protegen el bosque estatal.
根回し|ねまわし|preparar el terreno|{会議|かいぎ}の {前|まえ}に {根回|ねまわ}しを する。|Preparo el terreno antes de la reunión.
最強|さいきょう|el más fuerte|{彼|かれ}は {史上|しじょう} {最強|さいきょう}の {選手|せんしゅ}だ。|Es el jugador más fuerte de la historia.
最先端|さいせんたん|vanguardia|{最先端|さいせんたん}の {技術|ぎじゅつ}を {使|つか}う。|Usan tecnología punta.
財閥|ざいばつ|zaibatsu, gran conglomerado|{財閥|ざいばつ}が {会社|かいしゃ}を {支配|しはい}する。|Un gran grupo financiero controla la empresa.
使節|しせつ|enviado, delegación|{外国|がいこく}の {使節|しせつ}を もてなす。|Agasajan a la misión extranjera.
自白|じはく|confesión|{犯人|はんにん}が {罪|つみ}を {自白|じはく}した。|El culpable confesó.
執念|しゅうねん|tenacidad, obsesión|{勝利|しょうり}への {執念|しゅうねん}を {見|み}せる。|Muestra su obsesión por ganar.
社説|しゃせつ|editorial (de periódico)|{新聞|しんぶん}の {社説|しゃせつ}を {読|よ}む。|Leo el editorial del periódico.
修了|しゅうりょう|finalización de un curso|^課程
出品|しゅっぴん|presentar a una exposición|{展覧会|てんらんかい}に {絵|え}を {出品|しゅっぴん}する。|Presento un cuadro a la exposición.
信者|しんじゃ|creyente|{寺|てら}に {信者|しんじゃ}が {集|あつ}まる。|Los fieles acuden al templo.
性的|せいてき|sexual|{性的|せいてき}な {差別|さべつ}を なくす。|Eliminar la discriminación sexual.
税関|ぜいかん|aduana|{空港|くうこう}の {税関|ぜいかん}を {通|とお}る。|Paso la aduana del aeropuerto.
妥結|だけつ|llegar a un acuerdo|{交渉|こうしょう}が {妥結|だけつ}した。|Se cerró el acuerdo.
代議士|だいぎし|diputado|{代議士|だいぎし}の {秘書|ひしょ}を する。|Soy secretario de un diputado.
中毒|ちゅうどく|intoxicación, adicción|ガスの {中毒|ちゅうどく}で {倒|たお}れる。|Se desmaya intoxicado por gas.
鉄筋|てっきん|varilla de acero, hormigón armado|{鉄筋|てっきん}の アパートに {住|す}む。|Vivo en un piso de hormigón armado.
動揺|どうよう|perturbación, nerviosismo|{知|し}らせに {動揺|どうよう}する。|Me altera la noticia.
特異|とくい|singular|{特異|とくい}な {才能|さいのう}を {持|も}つ。|Tiene un talento singular.
特権|とっけん|privilegio|{貴族|きぞく}の {特権|とっけん}を なくす。|Suprimen los privilegios de los nobles.
濃厚|のうこう|denso, intenso|{濃厚|のうこう}な {味|あじ}の スープ。|Una sopa de sabor intenso.
抜群|ばつぐん|sobresaliente|{彼|かれ}は {抜群|ばつぐん}に {足|あし}が {速|はや}い。|Es rapidísimo.
反動|はんどう|reacción, rebote|{急|きゅう}に {止|と}まった {反動|はんどう}で {倒|たお}れる。|Me caigo por la inercia del frenazo.
病状|びょうじょう|estado del enfermo|^急変
分散|ぶんさん|dispersión|{人口|じんこう}を {地方|ちほう}へ {分散|ぶんさん}する。|Repartir la población por las regiones.
文献|ぶんけん|bibliografía, documentos|^必読
閉会|へいかい|clausura (de un acto)|{大会|たいかい}は {今日|きょう} {閉会|へいかい}する。|El congreso se clausura hoy.
募る|つのる|reclutar, intensificarse|{会員|かいいん}を {募|つの}る。|Buscan socios.
包囲|ほうい|cerco, asedio|{警官|けいかん}が {建物|たてもの}を {包囲|ほうい}した。|La policía rodeó el edificio.
法規|ほうき|normativa|{交通|こうつう} {法規|ほうき}を {学|まな}ぶ。|Estudio las normas de tráfico.
優勢|ゆうせい|superioridad, ventaja|{試合|しあい}を {優勢|ゆうせい}に {進|すす}める。|Dominan el partido.
大河|たいが|gran río|{大河|たいが}の ほとりに {立|た}つ。|Estoy a orillas de un gran río.
保育所|ほいくしょ|guardería|{子|こ}を {保育所|ほいくしょ}に {預|あず}ける。|Dejo al niño en la guardería.
売春|ばいしゅん|prostitución|{売春|ばいしゅん}を {法|ほう}で {禁|きん}じる。|La ley prohíbe la prostitución.
引き換え|ひきかえ|canje, a cambio de|{券|けん}と {引き換|ひきか}えに {品|しな}を {渡|わた}す。|Entrego el artículo a cambio del cupón.
据え置き|すえおき|dejar sin cambios|{料金|りょうきん}は {据え置|すえお}きだ。|Las tarifas se mantienen.
府立|ふりつ|de la prefectura (Osaka, Kioto)|{大阪|おおさか}の {府立|ふりつ}の {高校|こうこう}。|Un instituto prefectural de Osaka.
激励|げきれい|dar ánimos|{友|とも}の {激励|げきれい}を {受|う}ける。|Mis amigos me dan ánimos.
機動隊|きどうたい|policía antidisturbios|{機動隊|きどうたい}が デモを {止|と}める。|Los antidisturbios paran la manifestación.
偽|にせ|falso, falsificado|{偽|にせ}の パスポートを {使|つか}う。|Usa un pasaporte falso.
義父|ぎふ|suegro|{母|はは}の {再婚|さいこん}で {義父|ぎふ}が できた。|Tengo padrastro porque mi madre se volvió a casar.
究極|きゅうきょく|supremo, definitivo|{究極|きゅうきょく}の ラーメンを {求|もと}める。|Busco el ramen definitivo.
緊迫|きんぱく|tensión|^情勢
公営|こうえい|gestión pública|{公営|こうえい}の プールは {安|やす}い。|La piscina pública es barata.
恒久|こうきゅう|perpetuo|{恒久|こうきゅう}の {平和|へいわ}を {誓|ちか}う。|Juran una paz permanente.
紅白|こうはく|rojo y blanco|^分かれる
航路|こうろ|ruta marítima|{船|ふね}が {航路|こうろ}を {外|はず}れる。|El barco se desvía de su ruta.
合成|ごうせい|síntesis, composición|{二枚|にまい}の {写真|しゃしん}を {合成|ごうせい}する。|Hago un montaje con dos fotos.
国名|こくめい|nombre del país|{紙|かみ}に {国名|こくめい}を {書|か}く。|Escribo el nombre del país en el papel.
参政権|さんせいけん|derecho al voto|{女性|じょせい}が {参政権|さんせいけん}を {得|え}た。|Las mujeres obtuvieron el derecho al voto.
山林|さんりん|monte, bosque|{山林|さんりん}を {切|き}り{開|ひら}く。|Desbrozan el bosque.
仕入れ|しいれ|aprovisionamiento|{問屋|とんや}から {仕入|しい}れて {小売|こうり}の {店|みせ}で {売|う}る。|Compro al mayorista y vendo al por menor.
時限|じげん|límite de tiempo|{時限|じげん} {爆弾|ばくだん}を {発見|はっけん}する。|Descubren una bomba de relojería.
時効|じこう|prescripción (legal)|{事件|じけん}は {時効|じこう}に なった。|El caso prescribió.
商談|しょうだん|negociación comercial|{商談|しょうだん}が {成立|せいりつ}した。|Se cerró el negocio.
食い違い|くいちがい|discrepancia|{二人|ふたり}の {意見|いけん}に {食い違|くいちが}いが ある。|Hay discrepancias entre los dos.
切実|せつじつ|acuciante|{切実|せつじつ}な {願|ねが}いを {聞|き}く。|Escucho una súplica apremiante.
素顔|すがお|cara sin maquillar, el verdadero yo|{女優|じょゆう}が {素顔|すがお}を {見|み}せる。|La actriz muestra su cara sin maquillar.
組み込む|くみこむ|incorporar, integrar|{予定|よてい}に {会議|かいぎ}を {組み込|くみこ}む。|Incluyo la reunión en el programa.
多大|ただい|enorme, cuantioso|{多大|ただい}な {迷惑|めいわく}を かける。|Causo enormes molestias.
対談|たいだん|entrevista, diálogo|{作家|さっか}と {対談|たいだん}する。|Converso con un escritor.
徴収|ちょうしゅう|recaudación|{会費|かいひ}を {徴収|ちょうしゅう}する。|Recaudan la cuota.
追跡|ついせき|persecución, seguimiento|{警察|けいさつ}が {車|くるま}を {追跡|ついせき}する。|La policía persigue el coche.
偵察|ていさつ|reconocimiento, exploración militar|{敵|てき}の {動|うご}きを {偵察|ていさつ}する。|Espían los movimientos del enemigo.
天下|てんか|el mundo, todo el país|^統一
内陸|ないりく|interior (de un país)|{内陸|ないりく}の {都市|とし}は {雨|あめ}が {少|すく}ない。|En las ciudades del interior llueve poco.
年配|ねんぱい|de edad avanzada|{年配|ねんぱい}の {客|きゃく}に {席|せき}を {譲|ゆず}る。|Cedo el sitio a un pasajero mayor.
濃縮|のうしゅく|concentrado|{果汁|かじゅう}を {濃縮|のうしゅく}する。|Concentran el zumo.
納入|のうにゅう|entrega, pago|{税金|ぜいきん}を {納入|のうにゅう}する。|Abono los impuestos.
背広|せびろ|traje de chaqueta|^紺
博覧会|はくらんかい|exposición universal, feria|{万国|ばんこく}の {博覧会|はくらんかい}を {見|み}る。|Visito la exposición universal.
発着|はっちゃく|salidas y llegadas|{電車|でんしゃ}の {発着|はっちゃく}の {時刻|じこく}。|Las horas de llegada y salida de los trenes.
晩年|ばんねん|últimos años de vida|{画家|がか}は {晩年|ばんねん} {病|やまい}に {苦|くる}しんだ。|El pintor enfermó en sus últimos años.
肥満|ひまん|obesidad|{肥満|ひまん}は {病気|びょうき}の もとだ。|La obesidad causa enfermedades.
避妊|ひにん|anticoncepción|{避妊|ひにん}の {方法|ほうほう}を {教|おし}える。|Enseñan métodos anticonceptivos.
必着|ひっちゃく|con llegada obligatoria antes de|{書類|しょるい}は {十日|とおか} {必着|ひっちゃく}だ。|Los documentos deben llegar antes del día 10.
表記|ひょうき|notación, escritura|{漢字|かんじ}の {表記|ひょうき}を {確|たし}かめる。|Compruebo la escritura en kanji.
補正|ほせい|corrección, rectificación|{予算|よさん}を {補正|ほせい}する。|Corrigen el presupuesto.
法令|ほうれい|leyes y decretos|{法令|ほうれい}に {従|したが}う。|Cumplo la ley.
傍聴|ぼうちょう|asistir como público|{裁判|さいばん}を {傍聴|ぼうちょう}する。|Asisto como público al juicio.
暴落|ぼうらく|desplome (de precios)|{株価|かぶか}が {暴落|ぼうらく}した。|Se desplomó la bolsa.
膨張|ぼうちょう|expansión, dilatación|{空気|くうき}が {膨張|ぼうちょう}する。|El aire se dilata.
末端|まったん|extremo, base (organización)|{組織|そしき}の {末端|まったん}まで {伝|つた}わる。|Llega hasta la base de la organización.
民謡|みんよう|canción folclórica|{村|むら}の {民謡|みんよう}を {歌|うた}う。|Canto una canción folclórica del pueblo.
無条件|むじょうけん|incondicional|{条件|じょうけん}を {無条件|むじょうけん}で のむ。|Acepto sin condiciones.
明暗|めいあん|luces y sombras|その {一|いっ}{球|きゅう}が {明暗|めいあん}を {分|わ}けた。|Aquella bola decidió la suerte.
猛烈|もうれつ|feroz, intenso|{猛烈|もうれつ}な {台風|たいふう}が {近|ちか}づく。|Se acerca un tifón violento.
有望|ゆうぼう|prometedor|{彼|かれ}は {将来|しょうらい} {有望|ゆうぼう}だ。|Es un joven prometedor.
用具|ようぐ|equipo, utensilios|{掃除|そうじ}の {用具|ようぐ}を しまう。|Guardo los útiles de limpieza.
要項|ようこう|puntos esenciales, bases|{募集|ぼしゅう}の {要項|ようこう}を {読|よ}む。|Leo las bases de la convocatoria.
抑止|よくし|disuasión|{核|かく}の {使用|しよう}を {抑止|よくし}する。|Disuadir del uso nuclear.
落札|らくさつ|adjudicarse una subasta|{絵|え}を {一億|いちおく}{円|えん}で {落札|らくさつ}する。|Se adjudica el cuadro por cien millones.
林業|りんぎょう|silvicultura|{林業|りんぎょう}で {栄|さか}えた {村|むら}。|Un pueblo que prosperó con la silvicultura.
河原|かわら|ribera|{河原|かわら}で {石|いし}を {拾|ひろ}う。|Cojo piedras en la ribera seca.
区画|くかく|parcela, sector|^四つ
重体|じゅうたい|estado crítico|けが{人|にん}は {重体|じゅうたい}だ。|El herido está crítico.
兆候|ちょうこう|síntoma, indicio|{回復|かいふく}の {兆候|ちょうこう}が {見|み}える。|Se ven señales de mejoría.
取り決め|とりきめ|acuerdo, arreglo|{会|かい}の {取り決|とりき}めを {守|まも}る。|Respeto lo acordado.
冷ややか|ひややか|frío, distante|{冷|ひ}ややかな {目|め}で {見|み}る。|Me mira con frialdad.
一向に|いっこうに|en absoluto, ni lo más mínimo|{雨|あめ}が {一向|いっこう}に やまない。|No para de llover en absoluto.
闇|やみ|oscuridad|{深|ふか}い {闇|やみ}に {包|つつ}まれる。|Queda envuelto en una profunda oscuridad.
一段落|いちだんらく|fin de una etapa|{仕事|しごと}が {一段落|いちだんらく}した。|El trabajo ha llegado a una pausa.
一様|いちよう|uniforme|{皆|みな} {一様|いちよう}に {驚|おどろ}いた。|Todos se sorprendieron por igual.
運行|うんこう|circulación (de trenes)|バスが {運行|うんこう}を {始|はじ}める。|El autobús empieza a circular.
鉛|なまり|plomo|{鉛|なまり}は {重|おも}い {金属|きんぞく}だ。|El plomo es un metal pesado.
監禁|かんきん|encierro, detención|^地下
関節|かんせつ|articulación|{寒|さむ}いと {関節|かんせつ}が {痛|いた}む。|Con el frío me duelen las articulaciones.
強行|きょうこう|imponer, llevar a cabo a la fuerza|{反対|はんたい}の {中|なか}、{採決|さいけつ}を {強行|きょうこう}した。|Forzaron la votación pese a la oposición.
掲示|けいじ|anuncio, aviso expuesto|{壁|かべ}に ポスターを {掲示|けいじ}する。|Coloco un cartel en la pared.
厳密|げんみつ|estricto, exacto|{厳密|げんみつ}に {言|い}えば {違|ちが}う。|Estrictamente hablando, no es así.
孝行|こうこう|amor filial|{親|おや} {孝行|こうこう}な {娘|むすめ}だ。|Es una hija que cuida de sus padres.
工程|こうてい|fase del proceso|^減らす
採点|さいてん|puntuación, corrección|{先生|せんせい}が {答案|とうあん}を {採点|さいてん}する。|El profesor corrige los exámenes.
歳月|さいげつ|el paso de los años|{十年|じゅうねん}の {歳月|さいげつ}が {流|なが}れた。|Pasaron diez años.
産婦人科|さんふじんか|ginecología y obstetricia|{産婦人科|さんふじんか}で {子|こ}を {産|う}む。|Doy a luz en la maternidad.
実名|じつめい|nombre real|^載る
重症|じゅうしょう|estado grave|{重症|じゅうしょう}の {患者|かんじゃ}を {運|はこ}ぶ。|Trasladan a un enfermo grave.
出願|しゅつがん|solicitud (de admisión, patente)|{大学|だいがく}に {出願|しゅつがん}する。|Presento la solicitud a la universidad.
巡回|じゅんかい|ronda, patrulla|{看護師|かんごし}が {病室|びょうしつ}を {巡回|じゅんかい}する。|La enfermera hace la ronda.
神父|しんぷ|sacerdote católico|{教会|きょうかい}の {神父|しんぷ}に {話|はな}す。|Hablo con el cura de la iglesia.
成熟|せいじゅく|madurez|{果実|かじつ}が {成熟|せいじゅく}する。|El fruto madura.
生誕|せいたん|nacimiento (de un personaje)|{作家|さっか}の {生誕|せいたん} {百年|ひゃくねん}を {祝|いわ}う。|Celebran el centenario del nacimiento del autor.
先決|せんけつ|prioridad, lo primero|{安全|あんぜん}の {確保|かくほ}が {先決|せんけつ}だ。|Lo primero es garantizar la seguridad.
阻む|はばむ|impedir, obstruir|{雪|ゆき}が {行|ゆ}く{手|て}を {阻|はば}む。|La nieve nos cierra el paso.
相対的|そうたいてき|relativo|{相対的|そうたいてき}に {見|み}て {安|やす}い。|En términos relativos es barato.
待望|たいぼう|muy esperado|{待望|たいぼう}の {新作|しんさく}が {出|で}た。|Salió la esperada nueva obra.
単行本|たんこうぼん|libro (no seriado)|{漫画|まんが}の {単行本|たんこうぼん}を {集|あつ}める。|Colecciono tomos de manga.
段取り|だんどり|organización, pasos|{結婚式|けっこんしき}の {段取|だんど}りを {決|き}める。|Organizo los pasos de la boda.
提起|ていき|plantear (un problema)|{会議|かいぎ}で {問題|もんだい}を {提起|ていき}する。|Planteo un problema en la reunión.
伝達|でんたつ|transmisión|{命令|めいれい}を {伝達|でんたつ}する。|Transmito la orden.
登記|とうき|registro (de la propiedad)|^法人
盗難|とうなん|robo|{自転車|じてんしゃ}の {盗難|とうなん}に あう。|Me roban la bicicleta.
特産|とくさん|especialidad de la zona|{青森|あおもり} {特産|とくさん}の りんご。|Manzanas típicas de Aomori.
内面|ないめん|interior, mundo interno|{人|ひと}の {内面|ないめん}を {見|み}る。|Miro el interior de las personas.
入場券|にゅうじょうけん|entrada, boleto|{入場券|にゅうじょうけん}を {二枚|にまい} {買|か}う。|Compro dos entradas.
版|はん|edición (de un libro)|{木|き}の {版|はん}に {絵|え}を {彫|ほ}る。|Grabo un dibujo en la plancha.
別個|べっこ|separado, distinto|それは {別個|べっこ}の {問題|もんだい}だ。|Eso es otra cuestión.
変身|へんしん|transformación|{主人公|しゅじんこう}が {変身|へんしん}する。|El protagonista se transforma.
補欠|ほけつ|suplente|{補欠|ほけつ}で {合格|ごうかく}した。|Entré desde la lista de espera.
無用|むよう|innecesario, inútil|{心配|しんぱい}は {無用|むよう}だ。|No hace falta preocuparse.
旅客機|りょかくき|avión de pasajeros|{旅客機|りょかくき}が {着陸|ちゃくりく}する。|Aterriza el avión de pasajeros.
旅券|りょけん|pasaporte|{旅券|りょけん}を {見|み}せて ください。|Enséñeme el pasaporte.
露骨|ろこつ|descarado, crudo|{露骨|ろこつ}に {嫌|いや}な {顔|かお}を する。|Pone mala cara sin disimulo.
控え室|ひかえしつ|sala de espera, camerino|{控え室|ひかえしつ}で {出番|でばん}を {待|ま}つ。|Espero mi turno en el camerino.
発起人|ほっきにん|promotor, fundador|{会|かい}の {発起人|ほっきにん}に なる。|Soy promotor de la asociación.
領海|りょうかい|aguas territoriales|{領海|りょうかい}に {船|ふね}が {入|はい}る。|Un barco entra en aguas territoriales.
愛しい|いとしい|querido, amado|{愛|いと}しい {我|わ}が {子|こ}を {抱|だ}く。|Abrazo a mi querido hijo.
悪循環|あくじゅんかん|círculo vicioso|{悪循環|あくじゅんかん}を {断|た}つ。|Romper el círculo vicioso.
営利|えいり|ánimo de lucro|{営利|えいり}を {目的|もくてき}と しない。|Sin ánimo de lucro.
栄光|えいこう|gloria|{優勝|ゆうしょう}の {栄光|えいこう}を つかむ。|Alcanza la gloria de la victoria.
加害者|かがいしゃ|agresor, autor del daño|{加害者|かがいしゃ}が {謝罪|しゃざい}した。|El agresor pidió perdón.
回帰|かいき|regreso, retorno|{鳥|とり}が {巣|す}に {回帰|かいき}する。|El ave regresa al nido.
垣根|かきね|seto, valla|{竹|たけ}の {垣根|かきね}を {作|つく}る。|Hago un seto de bambú.
許容|きょよう|tolerancia, permitir|{許容|きょよう}の {範囲|はんい}を {超|こ}える。|Supera lo admisible.
検閲|けんえつ|censura|{手紙|てがみ}が {検閲|けんえつ}される。|Censuran las cartas.
見地|けんち|punto de vista|{教育|きょういく}の {見地|けんち}から {話|はな}す。|Hablo desde el punto de vista educativo.
賢明|けんめい|sensato, prudente|{賢明|けんめい}な {選択|せんたく}だ。|Es una decisión sensata.
公使|こうし|ministro (diplomático)|{公使|こうし}が {大使|たいし}を {助|たす}ける。|El ministro plenipotenciario ayuda al embajador.
構う|かまう|importar, ocuparse de|{記者|きしゃ}が {外|そと}で {待ち構|まちかま}える。|Los periodistas aguardan fuera.
細工|さいく|artesanía, artimaña|{細|こま}かい {細工|さいく}を {施|ほどこ}す。|Hace un trabajo artesanal minucioso.
自発的|じはつてき|espontáneo, voluntario|{自発的|じはつてき}に {参加|さんか}する。|Participo voluntariamente.
実例|じつれい|ejemplo real|{実例|じつれい}を あげて {話|はな}す。|Hablo con ejemplos reales.
従事|じゅうじ|dedicarse a|{農業|のうぎょう}に {従事|じゅうじ}する。|Se dedica a la agricultura.
宿命|しゅくめい|destino, sino|これも {宿命|しゅくめい}だ。|Esto también es el destino.
処罰|しょばつ|castigo, sanción|{違反者|いはんしゃ}を {処罰|しょばつ}する。|Castigan al infractor.
新婚|しんこん|recién casado|{新婚|しんこん}の {二人|ふたり}が {旅|たび}に {出|で}る。|Los recién casados se van de viaje.
人間性|にんげんせい|humanidad, calidad humana|{彼|かれ}は {人間性|にんげんせい}が {豊|ゆた}かだ。|Tiene una gran calidad humana.
聖書|せいしょ|Biblia|{枕元|まくらもと}に {聖書|せいしょ}を {置|お}く。|Tengo la Biblia junto a la cama.
宣告|せんこく|sentencia, veredicto|{医者|いしゃ}に がんを {宣告|せんこく}された。|El médico me comunicó que tenía cáncer.
地主|じぬし|terrateniente|{地主|じぬし}から {土地|とち}を {借|か}りる。|Arriendo tierra al propietario.
中継ぎ|なかつぎ|relevo, intermediario|{電話|でんわ}の {中継|なかつ}ぎを する。|Hago de enlace en la llamada.
徴兵|ちょうへい|servicio militar obligatorio|{若者|わかもの}が {徴兵|ちょうへい}される。|Reclutan a los jóvenes.
追求|ついきゅう|búsqueda, perseguir (un ideal)|{利益|りえき}を {追求|ついきゅう}する。|Buscan el beneficio.
敵対|てきたい|hostilidad|{二|ふた}つの {国|くに}が {敵対|てきたい}する。|Los dos países son hostiles.
難関|なんかん|barrera, prueba difícil|^受かる
日刊|にっかん|diario (publicación)|{日刊|にっかん}の {新聞|しんぶん}を {取|と}る。|Estoy suscrito a un diario.
迫害|はくがい|persecución|{宗教|しゅうきょう}を {迫害|はくがい}する。|Persiguen una religión.
判明|はんめい|quedar claro|{原因|げんいん}が {判明|はんめい}した。|Se aclaró la causa.
平穏|へいおん|tranquilo, apacible|{平穏|へいおん}な {日々|ひび}が {続|つづ}く。|Siguen los días tranquilos.
別居|べっきょ|vivir separados|{夫婦|ふうふ}は {別居|べっきょ}している。|El matrimonio vive separado.
保留|ほりゅう|aplazar, en suspenso|{返事|へんじ}を {保留|ほりゅう}する。|Me reservo la respuesta.
無名|むめい|desconocido, sin fama|{無名|むめい}の {画家|がか}の {作品|さくひん}。|La obra de un pintor desconocido.
明記|めいき|indicar claramente|{契約|けいやく}に {条件|じょうけん}を {明記|めいき}する。|Se especifican las condiciones en el contrato.
野心|やしん|ambición|{大|おお}きな {野心|やしん}を {抱|いだ}く。|Alberga una gran ambición.
抑圧|よくあつ|opresión, represión|{自由|じゆう}を {抑圧|よくあつ}する。|Reprimen la libertad.
欲望|よくぼう|deseo, apetito|^限り
和歌|わか|waka, poesía clásica|{平安|へいあん}の {和歌|わか}を {味|あじ}わう。|Saboreo la poesía waka de Heian.
惨敗|ざんぱい|derrota aplastante|{決勝|けっしょう}で {惨敗|ざんぱい}した。|Sufrimos una derrota aplastante en la final.
派出所|はしゅつじょ|puesto de policía|{派出所|はしゅつじょ}で {道|みち}を {聞|き}く。|Pregunto el camino en el puesto de policía.
問屋|とんや|mayorista|^仕入れ
規範|きはん|norma, modelo|{社会|しゃかい}の {規範|きはん}に {従|したが}う。|Sigo las normas sociales.
小売|こうり|venta al por menor|^仕入れ
要|かなめ|clave, lo esencial|{守|まも}りの {要|かなめ}は {彼|かれ}だ。|Él es la clave de la defensa.
見どころ|みどころ|lo más destacado|^富士山
無期限|むきげん|indefinido|{無期限|むきげん}の ストに {入|はい}る。|Empiezan una huelga indefinida.
気配り|きくばり|atención a los demás|{店員|てんいん}の {気配|きくば}りに {感心|かんしん}する。|Me admira la atención del personal.
圧迫|あっぱく|opresión, presión|{胸|むね}に {圧迫|あっぱく}を {感|かん}じる。|Siento opresión en el pecho.
遺言|ゆいごん|testamento|{祖父|そふ}の {遺言|ゆいごん}を {読|よ}む。|Leo el testamento de mi abuelo.
印鑑|いんかん|sello personal|{印鑑|いんかん}を {押|お}す。|Pongo mi sello.
下敷き|したじき|quedar debajo, carpeta de apoyo|{倒|たお}れた {棚|たな}の {下敷|したじ}きに なる。|Queda atrapado bajo el estante.
会心|かいしん|satisfacción plena|{会心|かいしん}の {笑|え}みを {浮|う}かべる。|Sonríe satisfecho.
悔い|くい|arrepentimiento|^たとえ
懐疑|かいぎ|escepticismo|{懐疑|かいぎ}の {目|め}で {見|み}る。|Me mira con escepticismo.
釜|かま|olla, caldero|{釜|かま}で {飯|めし}を {炊|た}く。|Cuezo arroz en el caldero.
間際|まぎわ|justo antes de|{出発|しゅっぱつ}の {間際|まぎわ}に {電話|でんわ}が {鳴|な}る。|Suena el teléfono justo antes de salir.
極限|きょくげん|límite extremo|{体力|たいりょく}の {極限|きょくげん}に {挑|いど}む。|Desafía los límites físicos.
公言|こうげん|declarar abiertamente|{優勝|ゆうしょう}すると {公言|こうげん}した。|Declaró en público que ganaría.
巧妙|こうみょう|ingenioso, hábil|{巧妙|こうみょう}な {手口|てぐち}で だます。|Engaña con un truco hábil.
克明|こくめい|minucioso|{様子|ようす}を {克明|こくめい}に {記録|きろく}する。|Registra la situación con todo detalle.
座談会|ざだんかい|mesa redonda|{作家|さっか}たちの {座談会|ざだんかい}。|Una tertulia de escritores.
採取|さいしゅ|recogida, extracción (muestras)|{指紋|しもん}を {採取|さいしゅ}する。|Toman las huellas dactilares.
処刑|しょけい|ejecución (de un reo)|{罪人|ざいにん}を {処刑|しょけい}する。|Ejecutan al reo.
心中|しんちゅう|para sus adentros, en su interior|{心中|しんちゅう} {穏|おだ}やかで ない。|Por dentro no está tranquilo.
親密|しんみつ|íntimo, estrecho|{彼|かれ}とは {親密|しんみつ}な {仲|なか}だ。|Tengo una relación íntima con él.
世相|せそう|la sociedad del momento|^映す
税務署|ぜいむしょ|oficina de Hacienda|{税務署|ぜいむしょ}で {相談|そうだん}する。|Consulto en la oficina de Hacienda.
測量|そくりょう|medición topográfica|{土地|とち}を {測量|そくりょう}する。|Miden el terreno.
代償|だいしょう|precio a pagar, compensación|{成功|せいこう}の {代償|だいしょう}は {大|おお}きい。|El precio del éxito es alto.
直撃|ちょくげき|impacto directo|{台風|たいふう}が {島|しま}を {直撃|ちょくげき}した。|El tifón golpeó de lleno la isla.
途上|とじょう|en camino, en vías de|{開発|かいはつ}の {途上|とじょう}に ある。|Está en vías de desarrollo.
逃走|とうそう|huida|{犯人|はんにん}は {車|くるま}で {逃走|とうそう}した。|El culpable huyó en coche.
道場|どうじょう|sala de artes marciales|{道場|どうじょう}で {柔道|じゅうどう}の {稽古|けいこ}を する。|Entreno judo en el dōjō.
内心|ないしん|en el fondo|{内心|ないしん}は {不安|ふあん}だった。|Por dentro estaba inquieto.
乳児|にゅうじ|lactante|{乳児|にゅうじ}に ミルクを {飲|の}ませる。|Le doy leche al lactante.
燃費|ねんぴ|consumo de combustible|この {車|くるま}は {燃費|ねんぴ}が いい。|Este coche consume poco.
発病|はつびょう|enfermar|{感染|かんせん}して {三日|みっか}{後|ご}に {発病|はつびょう}した。|Enfermó tres días después del contagio.
判例|はんれい|jurisprudencia|{過去|かこ}の {判例|はんれい}を {調|しら}べる。|Consulto la jurisprudencia.
不作|ふさく|mala cosecha|{今年|ことし}は {米|こめ}が {不作|ふさく}だ。|Este año es mala la cosecha de arroz.
不必要|ふひつよう|innecesario|{不必要|ふひつよう}な {物|もの}を {捨|す}てる。|Tiro lo innecesario.
文学者|ぶんがくしゃ|literato|{彼|かれ}は {有名|ゆうめい}な {文学者|ぶんがくしゃ}だ。|Es un literato famoso.
平常|へいじょう|normalidad|{電車|でんしゃ}は {平常|へいじょう} どおり {動|うご}く。|Los trenes circulan con normalidad.
弁論|べんろん|alegato, oratoria|{弁論|べんろん}の {大会|たいかい}に {出|で}る。|Participo en un concurso de oratoria.
補充|ほじゅう|reposición, suplir|{用紙|ようし}を {補充|ほじゅう}する。|Repongo el papel.
本線|ほんせん|línea principal|{高速道路|こうそくどうろ}の {本線|ほんせん}に {入|はい}る。|Entro en el carril principal de la autopista.
本日|ほんじつ|hoy (formal)|{本日|ほんじつ}を もって {閉店|へいてん}します。|Cerramos definitivamente hoy.
密売|みつばい|venta clandestina|{麻薬|まやく}を {密売|みつばい}する。|Trafican con drogas.
無難|ぶなん|sin riesgos, aceptable|{黙|だま}って いる ほうが {無難|ぶなん}だ。|Es más prudente callar.
浪人|ろうにん|estudiante que repite el examen, samurái sin señor|{受験|じゅけん}に {落|お}ちて {浪人|ろうにん}する。|Suspendo y paso un año preparándome.
下半身|かはんしん|parte inferior del cuerpo|{下半身|かはんしん}を {鍛|きた}える。|Fortalezco las piernas.
修業|しゅうぎょう|aprendizaje, formación|{寺|てら}で {修業|しゅうぎょう}を {積|つ}む。|Me formo en un templo.
買い手|かいて|comprador|^売り手
総論|そうろん|exposición general|{本|ほん}の {初|はじ}めに {総論|そうろん}が ある。|Al principio del libro hay una introducción general.
要所|ようしょ|punto clave|{要所|ようしょ}に {警官|けいかん}が {立|た}つ。|Hay policías en los puntos clave.
義母|ぎぼ|suegra|{義母|ぎぼ}に {料理|りょうり}を {習|なら}う。|Mi suegra me enseña a cocinar.
つくづく||profundamente, de veras|{自分|じぶん}が つくづく {嫌|いや}に なる。|Me harto de verdad de mí mismo.
沿線|えんせん|a lo largo de la vía|{沿線|えんせん}に {桜|さくら}が {咲|さ}く。|Florecen los cerezos junto a la vía.
棄却|ききゃく|desestimar, rechazar (un recurso)|{裁判所|さいばんしょ}が {訴|うった}えを {棄却|ききゃく}した。|El tribunal desestimó la demanda.
儀礼|ぎれい|ceremonia, etiqueta|{王室|おうしつ}の {儀礼|ぎれい}に {従|したが}う。|Sigue el protocolo real.
軍国主義|ぐんこくしゅぎ|militarismo|{軍国主義|ぐんこくしゅぎ}の {時代|じだい}を {語|かた}る。|Habla de la época militarista.
権|けん|derecho, poder (en compuestos)|{政治|せいじ}の {権|けん}を {握|にぎ}る。|Se hace con el poder político.
献血|けんけつ|donación de sangre|{駅前|えきまえ}で {献血|けんけつ}を する。|Dono sangre ante la estación.
見極める|みきわめる|discernir, comprobar a fondo|{真実|しんじつ}を {見極|みきわ}める。|Discierno la verdad.
姑|しゅうとめ|suegra (madre del marido)|^嫁
鉱業|こうぎょう|minería|{昔|むかし}は {鉱業|こうぎょう}で {栄|さか}えた。|Antes prosperó con la minería.
最期|さいご|los últimos momentos, muerte|{父|ちち}の {最期|さいご}を {見届|みとど}ける。|Acompaño a mi padre hasta el final.
妻子|さいし|mujer e hijos|{妻子|さいし}を {残|のこ}して {旅立|たびだ}つ。|Parte dejando a su mujer e hijos.
裁決|さいけつ|resolución, fallo|{大臣|だいじん}の {裁決|さいけつ}を {待|ま}つ。|Esperan la resolución del ministro.
試行錯誤|しこうさくご|ensayo y error|{試行錯誤|しこうさくご}を {重|かさ}ねて {完成|かんせい}させる。|Lo termino tras mucho ensayo y error.
持参|じさん|traer consigo|^筆記用具
時給|じきゅう|paga por hora|バイトの {時給|じきゅう}が {上|あ}がる。|Me suben la paga por hora.
次ぐ|つぐ|seguir a, ir después de|^次いで
初任給|しょにんきゅう|primer sueldo|{初任給|しょにんきゅう}で {親|おや}に {贈り物|おくりもの}を する。|Con mi primer sueldo hago un regalo a mis padres.
諸君|しょくん|señores, caballeros|{諸君|しょくん}の {活躍|かつやく}を {期待|きたい}する。|Señores, espero mucho de ustedes.
新米|しんまい|arroz nuevo, novato|{新米|しんまい}の {記者|きしゃ}が {真価|しんか}を {示|しめ}す。|El reportero novato demuestra su valía.
真価|しんか|auténtico valor|^新米
親指|おやゆび|pulgar|{親指|おやゆび}に けがを する。|Me hago daño en el pulgar.
水増し|みずまし|inflar (cifras), aguar|{費用|ひよう}を {水増|みずま}しして {請求|せいきゅう}する。|Infla los gastos en la factura.
製鉄|せいてつ|siderurgia|{製鉄|せいてつ}の {町|まち}で {育|そだ}つ。|Crecí en una ciudad siderúrgica.
損益|そんえき|pérdidas y ganancias|{会社|かいしゃ}の {損益|そんえき}を {計算|けいさん}する。|Calculo las pérdidas y ganancias.
打破|だは|romper con, superar|{現状|げんじょう}を {打破|だは}する。|Romper con la situación actual.
端的|たんてき|directo, conciso|{要点|ようてん}を {端的|たんてき}に {話|はな}す。|Voy directo al grano.
仲裁|ちゅうさい|arbitraje, mediar en una pelea|{二人|ふたり}の けんかを {仲裁|ちゅうさい}する。|Medio en la pelea.
痛烈|つうれつ|mordaz, duro|{政府|せいふ}を {痛烈|つうれつ}に {批判|ひはん}する。|Critica duramente al Gobierno.
田畑|たはた|campos de cultivo|{田畑|たはた}を {耕|たがや}す。|Labro los campos.
難解|なんかい|difícil de entender|{難解|なんかい}な {本|ほん}に {挑|いど}む。|Me atrevo con un libro difícil.
難点|なんてん|punto débil, inconveniente|{夜|よる} うるさいのが {難点|なんてん}だ。|La pega es el ruido nocturno.
倍増|ばいぞう|duplicación|{予算|よさん}が {倍増|ばいぞう}した。|El presupuesto se duplicó.
鉢|はち|maceta, cuenco|{鉢|はち}に {花|はな}を {植|う}える。|Planto flores en una maceta.
半端|はんぱ|incompleto, a medias|{半端|はんぱ}な {気持|きも}ちで やるな。|No lo hagas a medias.
非行|ひこう|delincuencia juvenil|{少年|しょうねん}の {非行|ひこう}を {防|ふせ}ぐ。|Prevenir la delincuencia juvenil.
不平等|ふびょうどう|desigualdad|{不平等|ふびょうどう}な {条約|じょうやく}を {改|あらた}める。|Revisan un tratado desigual.
不本意|ふほんい|contra la propia voluntad|{不本意|ふほんい}な {結果|けっか}に {終|お}わる。|Acaba con un resultado decepcionante.
舞踏|ぶとう|danza|{宮殿|きゅうでん}で {舞踏|ぶとう}の {会|かい}が ある。|Hay un baile en el palacio.
返上|へんじょう|renunciar a, devolver|{賞|しょう}を {返上|へんじょう}する。|Devuelve el premio.
未然|みぜん|antes de que ocurra|{事故|じこ}を {未然|みぜん}に {防|ふせ}ぐ。|Evito el accidente antes de que ocurra.
明朗|めいろう|alegre, transparente|{明朗|めいろう}な {性格|せいかく}の {青年|せいねん}。|Un joven de carácter alegre.
免税|めんぜい|libre de impuestos|{空港|くうこう}で {免税|めんぜい}の {酒|さけ}を {買|か}う。|Compro licor libre de impuestos en el aeropuerto.
面目|めんぼく|honor, reputación|{勝|か}って {面目|めんぼく}を {保|たも}つ。|Gana y salva su honor.
有意義|ゆういぎ|con sentido, provechoso|{夏|なつ}を {有意義|ゆういぎ}に {過|す}ごす。|Paso un verano provechoso.
有益|ゆうえき|beneficioso, útil|{有益|ゆうえき}な {情報|じょうほう}を {得|え}る。|Obtengo información útil.
徹する|てっする|dedicarse por entero|{脇役|わきやく}に {徹|てっ}する。|Se entrega a su papel secundario.
登用|とうよう|promoción a un cargo|{若|わか}い {人材|じんざい}を {登用|とうよう}する。|Promueven a gente joven.
領空|りょうくう|espacio aéreo|{他国|たこく}の {領空|りょうくう}を {侵|おか}す。|Violan el espacio aéreo de otro país.
歌謡曲|かようきょく|canción popular (pop antiguo)|{昭和|しょうわ}の {歌謡曲|かようきょく}を {聞|き}く。|Escucho canciones populares de Shōwa.
過渡期|かとき|periodo de transición|{今|いま}は {過渡期|かとき}に ある。|Estamos en un periodo de transición.
回顧|かいこ|retrospectiva|{青春|せいしゅん}を {回顧|かいこ}する。|Recuerdo mi juventud.
格闘|かくとう|lucha cuerpo a cuerpo|{警官|けいかん}が {男|おとこ}と {格闘|かくとう}する。|El policía forcejea con el hombre.
学界|がっかい|mundo académico|{学界|がっかい}の {注目|ちゅうもく}を {集|あつ}める。|Llama la atención del mundo académico.
軽視|けいし|menosprecio, no dar importancia|{安全|あんぜん}を {軽視|けいし}するな。|No menosprecies la seguridad.
血縁|けつえん|parentesco de sangre|{彼|かれ}とは {血縁|けつえん}が ない。|No tenemos lazos de sangre.
故意|こい|a propósito, intencionado|{故意|こい}に {物|もの}を {壊|こわ}す。|Rompe cosas a propósito.
公然|こうぜん|abiertamente, público|{公然|こうぜん}と {反対|はんたい}する。|Se opone abiertamente.
好転|こうてん|mejoría, giro a mejor|{病状|びょうじょう}が {好転|こうてん}する。|El enfermo mejora.
識別|しきべつ|identificación|{色|いろ}を {識別|しきべつ}する。|Distingo los colores.
失格|しっかく|descalificación|{反則|はんそく}で {失格|しっかく}に なる。|Lo descalifican por una falta.
実況|じっきょう|retransmisión en directo|{試合|しあい}を {実況|じっきょう}で {伝|つた}える。|Retransmiten el partido en directo.
重役|じゅうやく|alto directivo|{重役|じゅうやく}が {会議|かいぎ}に {集|あつ}まる。|Los directivos se reúnen.
侵す|おかす|invadir, violar (un derecho)|^領空
請願|せいがん|petición oficial|{国会|こっかい}に {請願|せいがん}を {出|だ}す。|Presentan una petición al Parlamento.
積雪|せきせつ|nieve acumulada|{積雪|せきせつ}で {道|みち}が {通|とお}れない。|La nieve acumulada corta el camino.
禅|ぜん|zen|{寺|てら}で {禅|ぜん}を {学|まな}ぶ。|Estudio zen en el templo.
憎悪|ぞうお|odio, aborrecimiento|{敵|てき}を {憎悪|ぞうお}する。|Odia al enemigo.
足踏み|あしぶみ|estancarse, marcar el paso|{交渉|こうしょう}が {足踏|あしぶ}みする。|Las negociaciones se estancan.
壇|だん|estrado, plataforma|{壇|だん}に {上|あ}がって {話|はな}す。|Subo al estrado a hablar.
中流|ちゅうりゅう|clase media, curso medio|{中流|ちゅうりゅう}の {家庭|かてい}で {育|そだ}つ。|Crecí en una familia de clase media.
聴覚|ちょうかく|oído (sentido)|{犬|いぬ}は {聴覚|ちょうかく}が {鋭|するど}い。|El perro tiene el oído fino.
転覆|てんぷく|vuelco, derrocamiento|{船|ふね}が {波|なみ}で {転覆|てんぷく}した。|El barco volcó por las olas.
動脈|どうみゃく|arteria|{動脈|どうみゃく}は {心臓|しんぞう}から {血|ち}を {運|はこ}ぶ。|Las arterias llevan la sangre del corazón.
同等|どうとう|equivalente|{両者|りょうしゃ}を {同等|どうとう}に {扱|あつか}う。|Trato a ambos por igual.
独断|どくだん|decisión unilateral|{部長|ぶちょう}の {独断|どくだん}で {決|き}まった。|Lo decidió el director por su cuenta.
必然的|ひつぜんてき|inevitable|{必然的|ひつぜんてき}に {値段|ねだん}は {上|あ}がる。|Inevitablemente sube el precio.
不可避|ふかひ|ineludible|{対立|たいりつ}は {不可避|ふかひ}だ。|El choque es inevitable.
不備|ふび|deficiencia, defecto|{書類|しょるい}に {不備|ふび}が ある。|Hay defectos en los documentos.
防火|ぼうか|prevención de incendios|{防火|ぼうか}の {訓練|くんれん}を する。|Hacemos un simulacro contra incendios.
密集|みっしゅう|aglomeración|{家|いえ}が {密集|みっしゅう}した {地区|ちく}。|Una zona de casas apiñadas.
無残|むざん|cruel, lastimoso|{夢|ゆめ}は {無残|むざん}に {破|やぶ}れた。|El sueño se rompió cruelmente.
容積|ようせき|capacidad, volumen|タンクの {容積|ようせき}を {測|はか}る。|Mido la capacidad del depósito.
浴槽|よくそう|bañera|{浴槽|よくそう}に {湯|ゆ}を {張|は}る。|Lleno la bañera.
鋼板|こうはん|chapa de acero|{鋼板|こうはん}で {船|ふね}を {造|つく}る。|Construyen barcos con planchas de acero.
埋め立て|うめたて|ganar terreno al mar, relleno|{海|うみ}の {埋め立|うめた}てが {進|すす}む。|Avanza el relleno del mar.
大前提|だいぜんてい|premisa mayor|{安全|あんぜん}が {大前提|だいぜんてい}だ。|La seguridad es la premisa principal.
漢方薬|かんぽうやく|medicina tradicional china|{漢方薬|かんぽうやく}を {煎|せん}じて {飲|の}む。|Tomo una infusión de medicina china.
関門|かんもん|barrera, prueba|{試験|しけん}の {最初|さいしょ}の {関門|かんもん}。|El primer obstáculo del examen.
強いる|しいる|forzar, imponer|{我慢|がまん}を {強|し}いる。|Obliga a tener paciencia.
近世|きんせい|Edad Moderna (Japón, siglos XVI-XIX)|{近世|きんせい}の {町人|ちょうにん}の {文化|ぶんか}。|La cultura urbana de la Edad Moderna temprana.
形式的|けいしきてき|formal, de mero trámite|{形式的|けいしきてき}な {挨拶|あいさつ}を する。|Hago un saludo formal.
作動|さどう|funcionamiento, activarse|{警報|けいほう}が {作動|さどう}した。|Se activó la alarma.
社会科学|しゃかいかがく|ciencias sociales|{自然科学|しぜんかがく}と {社会科学|しゃかいかがく}を {学|まな}ぶ。|Estudio ciencias naturales y sociales.
自然科学|しぜんかがく|ciencias naturales|^社会科学
先例|せんれい|precedente|{先例|せんれい}に ならう。|Sigo el precedente.
相応|そうおう|adecuado, acorde|{能力|のうりょく}に {相応|そうおう}の {給料|きゅうりょう}。|Un sueldo acorde a la capacidad.
滞納|たいのう|impago, retraso en el pago|{家賃|やちん}を {滞納|たいのう}する。|Me atraso con el alquiler.
大別|たいべつ|clasificar a grandes rasgos|{生物|せいぶつ}を {二|ふた}つに {大別|たいべつ}する。|Los seres vivos se dividen en dos grandes grupos.
知性|ちせい|intelecto|{知性|ちせい}の ある {顔|かお}。|Un rostro inteligente.
着手|ちゃくしゅ|emprender, ponerse a|{開発|かいはつ}に {着手|ちゃくしゅ}する。|Inician el desarrollo.
動乱|どうらん|disturbios, revuelta|{幕末|ばくまつ}の {動乱|どうらん}を {生|い}きる。|Vive los disturbios del final del shogunato.
氷山|ひょうざん|iceberg|それは {氷山|ひょうざん}の {一角|いっかく}だ。|Es la punta del iceberg.
扶助|ふじょ|ayuda, asistencia|{互|たが}いに {扶助|ふじょ}する。|Se ayudan mutuamente.
分業|ぶんぎょう|división del trabajo|{家事|かじ}を {分業|ぶんぎょう}で する。|Nos dividimos las tareas domésticas.
兵役|へいえき|servicio militar|{若者|わかもの}が {兵役|へいえき}に つく。|Los jóvenes hacen el servicio militar.
撲滅|ぼくめつ|erradicación|{暴力|ぼうりょく}を {撲滅|ぼくめつ}する。|Erradicar la violencia.
未熟|みじゅく|inmaduro, inexperto|{私|わたし}は まだ {未熟|みじゅく}だ。|Todavía me falta madurez.
無実|むじつ|inocente (de un delito)|{無実|むじつ}を {訴|うった}える。|Proclama su inocencia.
優等生|ゆうとうせい|alumno brillante|{姉|あね}は {優等生|ゆうとうせい}だった。|Mi hermana era una alumna modelo.
領事館|りょうじかん|consulado|{領事館|りょうじかん}で ビザを {取|と}る。|Obtengo el visado en el consulado.
年頭|ねんとう|comienzos de año|{社長|しゃちょう}が {年頭|ねんとう}の {挨拶|あいさつ}を する。|El presidente da el saludo de Año Nuevo.
雨季|うき|estación lluviosa|{雨季|うき}は {川|かわ}が あふれる。|En la estación de lluvias el río se desborda.
探し回る|さがしまわる|buscar por todas partes|{鍵|かぎ}を あちこち {探し回|さがしまわ}る。|Busco las llaves por todas partes.
断つ|たつ|cortar, dejar (un hábito)|^悪循環
梅雨明け|つゆあけ|fin de la época de lluvias|{梅雨明|つゆあ}けの {空|そら}が {青|あお}い。|El cielo está azul al acabar las lluvias.
揺るがす|ゆるがす|sacudir, hacer temblar|^旗
安否|あんぴ|si está a salvo|{家族|かぞく}の {安否|あんぴ}を {気遣|きづか}う。|Me preocupa si mi familia está a salvo.
暗黙|あんもく|tácito|{暗黙|あんもく}の {了解|りょうかい}が ある。|Hay un acuerdo tácito.
印紙|いんし|timbre fiscal|{契約書|けいやくしょ}に {印紙|いんし}を はる。|Pego el timbre fiscal en el contrato.
引き継ぐ|ひきつぐ|tomar el relevo|{仕事|しごと}の {引き継|ひきつ}ぎを {終|お}え、{後輩|こうはい}が {引き継|ひきつ}ぐ。|Termino el traspaso y mi compañero toma el relevo.
引き継ぎ|ひきつぎ|traspaso de funciones|^引き継ぐ
観賞|かんしょう|contemplación, admirar|{庭園|ていえん}の {花|はな}を {観賞|かんしょう}する。|Contemplo las flores del jardín.
季語|きご|palabra de estación (haiku)|{俳句|はいく}には {季語|きご}が {要|い}る。|El haiku necesita una palabra de estación.
供|とも|acompañante, séquito|{供|とも}を {連|つ}れて {旅|たび}を する。|Viaja con su séquito.
均一|きんいつ|uniforme, precio único|{均一|きんいつ}の {料金|りょうきん}で {乗|の}れる。|Se viaja a tarifa única.
敬遠|けいえん|mantener a distancia, evitar|{難|むずか}しい {上司|じょうし}を {敬遠|けいえん}する。|Evito al jefe difícil.
軽率|けいそつ|imprudente, a la ligera|{軽率|けいそつ}な {発言|はつげん}を わびる。|Pide perdón por sus palabras imprudentes.
混血|こんけつ|mestizo|{混血|こんけつ}の {俳優|はいゆう}が {人気|にんき}だ。|Es popular un actor de ascendencia mixta.
市外|しがい|fuera de la ciudad|{市外|しがい}へ {電話|でんわ}を かける。|Llamo fuera de la ciudad.
処女|しょじょ|virgen|{処女|しょじょ} {作|さく}で {賞|しょう}を {取|と}る。|Gana un premio con su primera obra.
照会|しょうかい|consulta, petición de informes|{電話|でんわ}で {残高|ざんだか}を {照会|しょうかい}する。|Consulto el saldo por teléfono.
神道|しんとう|sintoísmo|{神道|しんとう}の {儀式|ぎしき}を {見|み}る。|Veo una ceremonia sintoísta.
戦死|せんし|muerte en combate|{祖父|そふ}の {兄|あに}は {戦死|せんし}した。|El hermano de mi abuelo murió en la guerra.
贈与|ぞうよ|donación, cesión|{財産|ざいさん}を {子|こ}に {贈与|ぞうよ}する。|Dona sus bienes a sus hijos.
待ち受ける|まちうける|aguardar, esperar|{困難|こんなん}が {待ち受|まちう}ける。|Nos aguardan dificultades.
中傷|ちゅうしょう|difamación|{人|ひと}を {中傷|ちゅうしょう}する {書|か}き{込|こ}み。|Un comentario difamatorio.
投じる|とうじる|lanzar, invertir|{事業|じぎょう}に {大金|たいきん}を {投|とう}じる。|Invierte una fortuna en el negocio.
破局|はきょく|ruptura, catástrofe|{二人|ふたり}の {恋|こい}は {破局|はきょく}を {迎|むか}えた。|Su amor terminó en ruptura.
破滅|はめつ|ruina|{酒|さけ}で {身|み}を {破滅|はめつ}させる。|Se arruina la vida con el alcohol.
不変|ふへん|inmutable|{不変|ふへん}の {真理|しんり}を {探|さが}す。|Busca una verdad inmutable.
分立|ぶんりつ|separación (de poderes)|{三権|さんけん}の {分立|ぶんりつ}を {学|まな}ぶ。|Estudio la separación de poderes.
文体|ぶんたい|estilo literario|{作家|さっか}の {文体|ぶんたい}を まねる。|Imito el estilo de un autor.
変容|へんよう|transformación, metamorfosis|{街|まち}の {姿|すがた}が {変容|へんよう}する。|La ciudad se transforma.
編入|へんにゅう|incorporación, traslado (escuela)|{途中|とちゅう}から {学校|がっこう}に {編入|へんにゅう}する。|Me incorporo a la escuela a mitad de curso.
弁明|べんめい|justificación, explicación|{弁明|べんめい}の {機会|きかい}を {与|あた}える。|Le dan ocasión de explicarse.
没頭|ぼっとう|enfrascarse|{研究|けんきゅう}に {没頭|ぼっとう}する。|Me enfrasco en la investigación.
無制限|むせいげん|sin límite|{無制限|むせいげん}に {使|つか}える {券|けん}。|Un pase de uso ilimitado.
隣家|りんか|casa vecina|{隣家|りんか}の {犬|いぬ}が ほえる。|Ladra el perro de la casa vecina.
別名|べつめい|otro nombre, alias|この {花|はな}には {別名|べつめい}が ある。|Esta flor tiene otro nombre.
延滞|えんたい|demora en el pago|{支払|しはら}いを {延滞|えんたい}する。|Me retraso en el pago.
格子|こうし|celosía, cuadros|{窓|まど}に {格子|こうし}が ある。|La ventana tiene rejas.
学説|がくせつ|teoría|{新|あたら}しい {学説|がくせつ}が {出|で}る。|Surge una nueva teoría.
割り出す|わりだす|calcular, deducir|{犯人|はんにん}を {割り出|わりだ}す。|Averiguan quién es el culpable.
虚構|きょこう|ficción|{虚構|きょこう}の {世界|せかい}を {描|えが}く。|Describe un mundo ficticio.
軍拡|ぐんかく|expansión armamentística|{軍拡|ぐんかく}に {反対|はんたい}する。|Me opongo a la carrera armamentística.
懸賞|けんしょう|premio, concurso con premio|{雑誌|ざっし}の {懸賞|けんしょう}に {当|あ}たる。|Gano el concurso de la revista.
後始末|あとしまつ|recoger, arreglar lo que queda|{宴会|えんかい}の {後始末|あとしまつ}を する。|Recojo después del banquete.
行楽|こうらく|excursión, salir de paseo|{秋|あき}の {行楽|こうらく}に {山|やま}へ {行|い}く。|En otoño voy de excursión al monte.
国費|こくひ|fondos del Estado|{国費|こくひ}で {留学|りゅうがく}する。|Estudio fuera con beca del Estado.
鎖国|さこく|aislamiento del país|{江戸時代|えどじだい}は {鎖国|さこく}だった。|En la era Edo el país estaba cerrado.
再起|さいき|recuperación, volver a levantarse|^不能
際立つ|きわだつ|destacar|{彼女|かのじょ}の {声|こえ}が {際立|きわだ}つ。|Su voz destaca.
在籍|ざいせき|estar inscrito|{学生|がくせい}が {千|せん}{人|にん} {在籍|ざいせき}する。|Hay mil alumnos matriculados.
索引|さくいん|índice alfabético|{本|ほん}の {索引|さくいん}で {調|しら}べる。|Lo busco en el índice del libro.
事務員|じむいん|oficinista|{役所|やくしょ}の {事務員|じむいん}に {聞|き}く。|Pregunto al administrativo.
釈迦|しゃか|Buda (Sakyamuni)|{釈迦|しゃか}の {教|おし}えを {聞|き}く。|Escucho las enseñanzas de Buda.
出前|でまえ|comida a domicilio|{寿司|すし}の {出前|でまえ}を {取|と}る。|Pido sushi a domicilio.
心得る|こころえる|entender, saber|^心得
真偽|しんぎ|verdadero o falso|{情報|じょうほう}の {真偽|しんぎ}を {確|たし}かめる。|Compruebo si la información es cierta.
戦災|せんさい|daños de la guerra|{戦災|せんさい}で {家|いえ}を {失|うしな}う。|Pierde su casa en la guerra.
染色|せんしょく|teñido|{糸|いと}を {青|あお}く {染色|せんしょく}する。|Tiño el hilo de azul.
送付|そうふ|remisión, envío|{請求書|せいきゅうしょ}を {送付|そうふ}する。|Envío la factura.
入念|にゅうねん|esmerado, minucioso|{入念|にゅうねん}に {準備|じゅんび}を する。|Lo preparo con esmero.
破損|はそん|daño, rotura|{輸送|ゆそう}{中|ちゅう}に {破損|はそん}した。|Se rompió durante el transporte.
評|ひょう|crítica, reseña|^凡庸
病死|びょうし|muerte por enfermedad|{王|おう}は {若|わか}くして {病死|びょうし}した。|El rey murió joven de enfermedad.
服飾|ふくしょく|indumentaria y complementos|{服飾|ふくしょく}の {専門学校|せんもんがっこう}に {通|かよ}う。|Voy a una escuela de moda.
閉店|へいてん|cierre de la tienda|^本日
別問題|べつもんだい|otra cuestión|それとこれとは {別問題|べつもんだい}だ。|Eso es otro asunto.
保証人|ほしょうにん|avalista|{友|とも}の {保証人|ほしょうにん}に なる。|Soy avalista de un amigo.
無力|むりょく|impotente, sin fuerza|{自分|じぶん}の {無力|むりょく}を {感|かん}じる。|Siento mi impotencia.
命日|めいにち|aniversario de una muerte|{母|はは}の {命日|めいにち}に {花|はな}を {供|そな}える。|Ofrezco flores en el aniversario de la muerte de mi madre.
明細|めいさい|desglose, detalle|{請求|せいきゅう}の {明細|めいさい}を {見|み}る。|Miro el detalle de la factura.
容赦|ようしゃ|perdón, piedad|{敵|てき}を {容赦|ようしゃ}なく {攻|せ}める。|Ataca al enemigo sin piedad.
揺らぐ|ゆらぐ|tambalearse, vacilar|{信念|しんねん}が {揺|ゆ}らぐ。|Mi convicción se tambalea.
欲する|ほっする|desear (formal)|{平和|へいわ}を {欲|ほっ}する {民|たみ}。|Un pueblo que ansía la paz.
詩歌|しいか|poesía|{古|ふる}い {詩歌|しいか}を {朗読|ろうどく}する。|Recito poesía antigua.
肩代わり|かたがわり|hacerse cargo de la deuda de otro|{友|とも}の {借金|しゃっきん}を {肩代|かたが}わりする。|Asumo la deuda de un amigo.
偽装|ぎそう|camuflaje, simulación|{事故|じこ}に {偽装|ぎそう}する。|Lo disfraza de accidente.
買い占める|かいしめる|acaparar|{米|こめ}を {買い占|かいし}める。|Acapara el arroz.
国力|こくりょく|poder nacional|{国力|こくりょく}が {衰|おとろ}える。|Se debilita el poder del país.
日増しに|ひましに|cada día más|{日増|ひま}しに {暖|あたた}かく なる。|Cada día hace más calor.
講和|こうわ|paz, tratado de paz|{敵国|てきこく}と {講和|こうわ}を {結|むす}ぶ。|Firman la paz con el enemigo.
家系|かけい|linaje|{家系|かけい}の {図|ず}を {作|つく}る。|Hago el árbol genealógico.
冠婚葬祭|かんこんそうさい|ceremonias familiares|{冠婚葬祭|かんこんそうさい}の {作法|さほう}を {学|まな}ぶ。|Aprendo la etiqueta de bodas y funerales.
感受性|かんじゅせい|sensibilidad|{感受性|かんじゅせい}の {豊|ゆた}かな {子|こ}。|Un niño muy sensible.
期末|きまつ|fin de trimestre o periodo|{期末|きまつ}の {試験|しけん}が {近|ちか}い。|Se acercan los exámenes finales.
帰化|きか|naturalización|{日本|にほん}に {帰化|きか}する。|Me nacionalizo japonés.
共用|きょうよう|uso común|{台所|だいどころ}は {共用|きょうよう}だ。|La cocina es compartida.
強要|きょうよう|coacción, exigir|{寄付|きふ}を {強要|きょうよう}する。|Obliga a hacer donativos.
恐慌|きょうこう|pánico, crisis económica|{世界|せかい} {恐慌|きょうこう}が {起|お}きた。|Estalló la crisis mundial.
公定|こうてい|fijado oficialmente|{公定|こうてい}の {価格|かかく}で {売|う}る。|Se vende a precio oficial.
綱渡り|つなわたり|cuerda floja|{綱渡|つなわた}りの ような {経営|けいえい}。|Una gestión en la cuerda floja.
授与|じゅよ|concesión, entrega (premio)|{学位|がくい}を {授与|じゅよ}する。|Otorgan el título universitario.
めぐり合う|めぐりあう|encontrarse por azar|いい {師|し}に めぐり{合|あ}う。|Doy con un buen maestro.
初心|しょしん|propósito inicial, principiante|{初心|しょしん}に {返|かえ}って {学|まな}ぶ。|Aprendo volviendo al espíritu inicial.
称する|しょうする|llamarse, hacerse pasar por|{医者|いしゃ}と {称|しょう}する {男|おとこ}。|Un hombre que se hace llamar médico.
精通|せいつう|conocer a fondo|{彼|かれ}は {中国史|ちゅうごくし}に {精通|せいつう}している。|Es un experto en historia china.
争議|そうぎ|conflicto laboral|{賃上|ちんあ}げの {争議|そうぎ}が {起|お}こる。|Surge un conflicto laboral por los salarios.
待ち構える|まちかまえる|estar al acecho|^構う
特訓|とっくん|entrenamiento intensivo|{試合|しあい}の {前|まえ}に {特訓|とっくん}を する。|Entrenamos duro antes del partido.
軟化|なんか|ablandamiento|{相手|あいて}の {態度|たいど}が {軟化|なんか}した。|Se suavizó la actitud del otro.
農耕|のうこう|agricultura, labranza|{農耕|のうこう}の {生活|せいかつ}が {始|はじ}まる。|Empieza la vida agrícola.
破棄|はき|anulación, destrucción|{契約|けいやく}を {破棄|はき}する。|Anulan el contrato.
秒読み|びょうよみ|cuenta atrás|{発射|はっしゃ}の {秒読|びょうよ}みが {始|はじ}まる。|Empieza la cuenta atrás del lanzamiento.
不利益|ふりえき|perjuicio|{不利益|ふりえき}を こうむる。|Sale perjudicado.
弁解|べんかい|excusa, justificación|{弁解|べんかい}の {余地|よち}も ない。|No hay excusa posible.
防音|ぼうおん|insonorizado|{防音|ぼうおん}の {部屋|へや}で {歌|うた}う。|Canto en una sala insonorizada.
無休|むきゅう|sin descanso, abierto siempre|{年中|ねんじゅう} {無休|むきゅう}で {営業|えいぎょう}する。|Abre todo el año sin descanso.
労力|ろうりょく|mano de obra, trabajo|{労力|ろうりょく}を {省|はぶ}く。|Ahorro esfuerzo.
打ち込む|うちこむ|volcarse en, clavar|{仕事|しごと}に {打ち込|うちこ}む。|Me vuelco en el trabajo.
賓客|ひんきゃく|huésped de honor|{賓客|ひんきゃく}を {宮殿|きゅうでん}に {迎|むか}える。|Reciben al huésped de honor en el palacio.
反逆|はんぎゃく|traición, rebeldía|{主君|しゅくん}に {反逆|はんぎゃく}する。|Se rebela contra su señor.
乱獲|らんかく|caza o pesca abusiva|{動物|どうぶつ}の {乱獲|らんかく}を {禁|きん}じる。|Prohíben la caza abusiva de animales.
見放す|みはなす|abandonar, dar por perdido|{医者|いしゃ}に {見放|みはな}される。|El médico lo da por perdido.
食中毒|しょくちゅうどく|intoxicación alimentaria|{食中毒|しょくちゅうどく}で {入院|にゅういん}する。|Ingreso por intoxicación alimentaria.
委任|いにん|delegación, poder|{全権|ぜんけん}を {委任|いにん}する。|Delego plenos poderes.
異端|いたん|herejía|{異端|いたん}の {説|せつ}を {唱|とな}える。|Defiende una teoría herética.
祈願|きがん|ruego (a los dioses)|{合格|ごうかく}を {祈願|きがん}する。|Rezo para aprobar.
勤め先|つとめさき|lugar de trabajo|{勤め先|つとめさき}の {電話番号|でんわばんごう}。|El teléfono de mi trabajo.
敬老|けいろう|respeto a los mayores|{敬老|けいろう}の {日|ひ}に {祖父母|そふぼ}を {訪|たず}ねる。|Visito a mis abuelos el Día de los Mayores.
潔白|けっぱく|inocencia, pureza|{身|み}の {潔白|けっぱく}を {証明|しょうめい}する。|Demuestra su inocencia.
実在|じつざい|existencia real|{実在|じつざい}の {人物|じんぶつ}の {話|はなし}。|La historia de una persona real.
手錠|てじょう|esposas (de policía)|{犯人|はんにん}に {手錠|てじょう}を かける。|Esposan al criminal.
渚|なぎさ|orilla del mar (poético)|{渚|なぎさ}を {裸足|はだし}で {歩|ある}く。|Camino descalzo por la orilla.
生い立ち|おいたち|infancia, origen|{自分|じぶん}の {生い立|おいた}ちを {語|かた}る。|Cuento mi infancia.
雪解け|ゆきどけ|deshielo|{雪解|ゆきど}けの {水|みず}が {流|なが}れる。|Corre el agua del deshielo.
舵|かじ|timón|{船|ふね}の {舵|かじ}を {取|と}る。|Llevo el timón del barco.
断絶|だんぜつ|ruptura, extinción|{国交|こっこう}を {断絶|だんぜつ}する。|Rompen relaciones diplomáticas.
漠然|ばくぜん|vago, impreciso|{漠然|ばくぜん}と した {不安|ふあん}。|Una vaga inquietud.
否認|ひにん|negación (de un cargo)|{容疑|ようぎ}を {否認|ひにん}する。|Niega los cargos.
補足|ほそく|complemento, añadir|{説明|せつめい}を {補足|ほそく}する。|Completo la explicación.
報じる|ほうじる|informar, dar la noticia|{新聞|しんぶん}が {事件|じけん}を {報|ほう}じる。|El periódico informa del caso.
無謀|むぼう|temerario|{一人|ひとり}で {登|のぼ}るのは {無謀|むぼう}だ。|Subir solo es una temeridad.
浴びせる|あびせる|echar encima, acribillar|^脚光
内幕|うちまく|entresijos|{政界|せいかい}の {内幕|うちまく}を {暴露|ばくろ}する。|Destapa los entresijos de la política.
密入国|みつにゅうこく|entrada ilegal en un país|{船|ふね}で {密入国|みつにゅうこく}する。|Entra ilegalmente en barco.
餓死|がし|muerte por hambre|{飢饉|ききん}で {餓死|がし}する {者|もの}が {出|で}た。|Hubo muertos de hambre.
遮断機|しゃだんき|barrera (de paso a nivel)|{踏切|ふみきり}の {遮断機|しゃだんき}が {下|お}りる。|Baja la barrera del paso a nivel.
執着|しゅうちゃく|apego, obsesión|{金|きん}に {執着|しゅうちゃく}する。|Se aferra al dinero.
備わる|そなわる|estar dotado de|^訓練
定形|ていけい|forma fija|{定形|ていけい}の {封筒|ふうとう}を {使|つか}う。|Uso un sobre de tamaño estándar.
暴露|ばくろ|revelar, destapar|^内幕
甘味|かんみ|dulzor, dulce|{甘味|かんみ}を おさえた {菓子|かし}。|Un dulce con poco azúcar.
防戦|ぼうせん|defenderse, batalla defensiva|{前半|ぜんはん}は {防戦|ぼうせん} {一方|いっぽう}だった。|En la primera parte solo defendimos.
満面|まんめん|toda la cara|{満面|まんめん}の {笑|え}みで {迎|むか}える。|Me recibe con una gran sonrisa.
有機物|ゆうきぶつ|materia orgánica|{土|つち}の {中|なか}の {有機物|ゆうきぶつ}。|La materia orgánica del suelo.
岸辺|きしべ|orilla, ribera|{川|かわ}の {岸辺|きしべ}に {座|すわ}る。|Me siento en la orilla del río.
極楽|ごくらく|paraíso budista|{温泉|おんせん}は {極楽|ごくらく}だ。|El balneario es el paraíso.
嫌悪|けんお|repugnancia, aversión|うそに {嫌悪|けんお}を {感|かん}じる。|Siento repugnancia por la mentira.
口先|くちさき|de boquilla, labia|{口先|くちさき}だけの {約束|やくそく}。|Una promesa de boquilla.
際限|さいげん|fin, límite|^欲
慈善|じぜん|caridad, beneficencia|{慈善|じぜん}の {団体|だんたい}に {寄付|きふ}する。|Dono a una entidad benéfica.
自我|じが|el yo, ego|{子|こ}どもに {自我|じが}が {芽生|めば}える。|En el niño despierta el yo.
食い込む|くいこむ|clavarse, meterse en|{縄|なわ}が {腕|うで}に {食い込|くいこ}む。|La cuerda se me clava en el brazo.
親日|しんにち|projaponés|{親日|しんにち}の {国|くに}を {訪|おとず}れる。|Visito un país projaponés.
進入|しんにゅう|entrada, acceso (vehículos)|{車|くるま}の {進入|しんにゅう}を {禁止|きんし}する。|Prohíben la entrada de vehículos.
他殺|たさつ|homicidio|{自殺|じさつ}か {他殺|たさつ}か {調|しら}べる。|Investigan si fue suicidio u homicidio.
待ち望む|まちのぞむ|esperar con ansia|{春|はる}を {待ち望|まちのぞ}む。|Espero con ansia la primavera.
脱落|だつらく|quedarse atrás, omisión|{競走|きょうそう}の {途中|とちゅう}で {脱落|だつらく}する。|Me quedo atrás en plena carrera.
短期大学|たんきだいがく|universidad de dos años|{母|はは}は {短期大学|たんきだいがく}を {出|で}た。|Mi madre fue a un colegio universitario.
男前|おとこまえ|hombre apuesto|{彼|かれ}は なかなかの {男前|おとこまえ}だ。|Es bastante guapo.
陳列|ちんれつ|exposición, exhibir|{店|みせ}に {商品|しょうひん}を {陳列|ちんれつ}する。|Exponen los artículos en la tienda.
定まる|さだまる|quedar fijado|{目標|もくひょう}が {定|さだ}まる。|El objetivo queda fijado.
適性|てきせい|aptitud|{仕事|しごと}の {適性|てきせい}を {調|しら}べる。|Evalúan la aptitud para el trabajo.
踏ん張る|ふんばる|aguantar firme|{足|あし}を {踏ん張|ふんば}って {押|お}す。|Empujo afianzando los pies.
同伴|どうはん|acompañar|{子|こ}どもを {同伴|どうはん}する。|Voy acompañado de mis hijos.
波長|はちょう|longitud de onda, sintonía|{光|ひかり}の {波長|はちょう}を {測|はか}る。|Miden la longitud de onda de la luz.
発火|はっか|ignición|{油|あぶら}が {突然|とつぜん} {発火|はっか}した。|El aceite se inflamó de repente.
発声|はっせい|vocalización|{歌|うた}の {前|まえ}に {発声|はっせい}の {練習|れんしゅう}を する。|Hago ejercicios de voz antes de cantar.
半身|はんしん|medio cuerpo|{窓|まど}から {半身|はんしん}を {出|だ}す。|Saco medio cuerpo por la ventana.
不眠|ふみん|insomnio|{不眠|ふみん}に {悩|なや}む。|Sufro insomnio.
覆面|ふくめん|máscara, encapuchado|{覆面|ふくめん}を した {男|おとこ}。|Un hombre enmascarado.
飽和|ほうわ|saturación|{人口|じんこう}が {飽和|ほうわ}に {達|たっ}する。|La población llega a la saturación.
未練|みれん|apego a lo perdido|{昔|むかし}の {恋|こい}に {未練|みれん}が ある。|Aún siento algo por un antiguo amor.
立脚|りっきゃく|basarse en|{事実|じじつ}に {立脚|りっきゃく}した {議論|ぎろん}。|Un debate fundado en hechos.
冷淡|れいたん|frío, indiferente|{冷淡|れいたん}な {態度|たいど}を とる。|Se muestra indiferente.
綴り|つづり|ortografía, deletreo|{英語|えいご}の {綴|つづ}りを まちがえる。|Me equivoco en la ortografía inglesa.
時機|じき|momento oportuno|{話|はな}す {時機|じき}を {待|ま}つ。|Espero el momento oportuno de hablar.
水爆|すいばく|bomba de hidrógeno|{水爆|すいばく}の {実験|じっけん}に {反対|はんたい}する。|Me opongo a las pruebas de la bomba de hidrógeno.
無風|むふう|sin viento|{今日|きょう}は {無風|むふう}だ。|Hoy no hay viento.
呼び名|よびな|nombre, apodo|{山|やま}の {呼び名|よびな}が {変|か}わる。|Cambia el nombre de la montaña.
一握り|ひとにぎり|un puñado|{成功|せいこう}するのは {一握|ひとにぎ}りだ。|Solo un puñado tiene éxito.
一概に|いちがいに|de manera general, sin más|{一概|いちがい}に {悪|わる}いとは {言|い}えない。|No se puede decir sin más que sea malo.
一部分|いちぶぶん|una parte pequeña|まだ {一部分|いちぶぶん}しか {読|よ}んでいない。|Solo he leído una parte.
快楽|かいらく|placer|{快楽|かいらく}に おぼれる。|Se entrega al placer.
学位|がくい|título académico|^授与
旧式|きゅうしき|anticuado, modelo antiguo|{旧式|きゅうしき}の {電話|でんわ}を {使|つか}う。|Uso un teléfono anticuado.
固形|こけい|en estado sólido|{固形|こけい}の {石|せっ}けんで {洗|あら}う。|Me lavo con jabón en pastilla.
公布|こうふ|promulgación oficial|{憲法|けんぽう}を {公布|こうふ}する。|Promulgan la Constitución.
行程|こうてい|itinerario, recorrido|{一日|いちにち}の {行程|こうてい}を {決|き}める。|Decido la jornada de viaje.
似通う|にかよう|parecerse|{二人|ふたり}は {考|かんが}えが {似通|にかよ}う。|Los dos piensan de forma parecida.
手探り|てさぐり|a tientas|^明かり
出納|すいとう|cobros y pagos, caja|{銀行|ぎんこう}の {出納|すいとう}の {係|かかり}。|El cajero del banco.
潤い|うるおい|humedad, frescura|^潤う
乗り気|のりき|entusiasmo, ganas|{彼|かれ}は その {話|はなし}に {乗り気|のりき}だ。|Está entusiasmado con la idea.
跳躍|ちょうやく|salto|{選手|せんしゅ}が {高|たか}く {跳躍|ちょうやく}する。|El atleta salta alto.
的中|てきちゅう|acertar de lleno|{予想|よそう}が {的中|てきちゅう}した。|La predicción acertó.
胴上げ|どうあげ|mantear a alguien|{監督|かんとく}を {胴上|どうあ}げする。|Mantean al entrenador.
入荷|にゅうか|llegada de mercancía|{新商品|しんしょうひん}が {入荷|にゅうか}した。|Llegó mercancía nueva.
病弱|びょうじゃく|enfermizo|{病弱|びょうじゃく}な {子|こ}どもだった。|Era un niño enfermizo.
貧弱|ひんじゃく|pobre, endeble|{貧弱|ひんじゃく}な {体|からだ}を {鍛|きた}える。|Fortalezco mi cuerpo endeble.
不断|ふだん|constante, incesante|^実る
便乗|びんじょう|aprovecharse, subirse al carro|{友|とも}の {車|くるま}に {便乗|びんじょう}する。|Aprovecho el coche de un amigo.
保温|ほおん|conservar el calor|お{茶|ちゃ}を {保温|ほおん}する。|Mantengo caliente el té.
無造作|むぞうさ|con descuido, sin esfuerzo|{髪|かみ}を {無造作|むぞうさ}に {束|たば}ねる。|Me recojo el pelo de cualquier manera.
猟|りょう|caza|{冬|ふゆ}は {山|やま}で {猟|りょう}を する。|En invierno cazan en el monte.
甲板|かんぱん|cubierta (de barco)|{船|ふね}の {甲板|かんぱん}に {出|で}る。|Salgo a la cubierta del barco.
合板|ごうはん|contrachapado|{合板|ごうはん}で {棚|たな}を {作|つく}る。|Hago un estante de contrachapado.
手引き|てびき|guía, manual|{初心者|しょしんしゃ} {向|む}けの {手引|てび}き。|Una guía para principiantes.
動静|どうせい|movimientos, novedades|{敵|てき}の {動静|どうせい}を {探|さぐ}る。|Espían los movimientos del enemigo.
認め|みとめ|reconocimiento, sello|^潔い
帰京|ききょう|regreso a Tokio|{旅|たび}を {終|お}えて {帰京|ききょう}する。|Termino el viaje y vuelvo a Tokio.
脚色|きゃくしょく|adaptación, dramatización|{小説|しょうせつ}を {劇|げき}に {脚色|きゃくしょく}する。|Adaptan la novela al teatro.
逆境|ぎゃっきょう|adversidad|{逆境|ぎゃっきょう}に {負|ま}けない。|No me rindo ante la adversidad.
後戻り|あともどり|marcha atrás, retroceso|もう {後戻|あともど}りは できない。|Ya no hay vuelta atrás.
指図|さしず|instrucciones, mandar|{人|ひと}に {指図|さしず}するな。|No des órdenes a la gente.
自明|じめい|obvio|それは {自明|じめい}の ことだ。|Eso es evidente.
真髄|しんずい|esencia|{茶道|さどう}の {真髄|しんずい}に {触|ふ}れる。|Conozco la esencia de la ceremonia del té.
疎遠|そえん|distanciado|{友|とも}と {疎遠|そえん}に なる。|Me distancio de un amigo.
足る|たる|bastar|^留年
貸借|たいしゃく|préstamo, debe y haber|{本|ほん}の {貸借|たいしゃく}の {記録|きろく}。|El registro de préstamos de libros.
中産階級|ちゅうさんかいきゅう|clase media|{中産階級|ちゅうさんかいきゅう}が {増|ふ}える。|Crece la clase media.
昼下がり|ひるさがり|primera hora de la tarde (literario)|{昼下|ひるさ}がりの {公園|こうえん}で {眠|ねむ}る。|Duermo en el parque a primera hora de la tarde.
添加|てんか|aditivo, añadir|{食品|しょくひん}に {色素|しきそ}を {添加|てんか}する。|Añaden colorante a los alimentos.
転嫁|てんか|echar la culpa a otro|{責任|せきにん}を {部下|ぶか}に {転嫁|てんか}する。|Echa la culpa a su subordinado.
同封|どうふう|incluir en el sobre|{手紙|てがみ}に {写真|しゃしん}を {同封|どうふう}する。|Adjunto una foto en la carta.
年号|ねんごう|nombre de la era|{年号|ねんごう}が {令和|れいわ}に {変|か}わる。|La era pasa a llamarse Reiwa.
白熱|はくねつ|al rojo vivo, reñido|{議論|ぎろん}が {白熱|はくねつ}する。|El debate se acalora.
罰する|ばっする|castigar|{罪人|ざいにん}を {罰|ばっ}する。|Castigan al culpable.
卑劣|ひれつ|ruin, vil|{卑劣|ひれつ}な {手段|しゅだん}を {使|つか}う。|Usa medios ruines.
品名|ひんめい|nombre del artículo|{箱|はこ}に {品名|ひんめい}を {書|か}く。|Escribo el nombre del artículo en la caja.
無法|むほう|sin ley, desmanes|{無法|むほう}な {行|おこな}いを {許|ゆる}さない。|No tolero actos ilegales.
有する|ゆうする|poseer|{広|ひろ}い {土地|とち}を {有|ゆう}する。|Posee un gran terreno.
連ねる|つらねる|poner en fila|{通|とお}りに {店|みせ}が {軒|のき}を {連|つら}ねる。|Las tiendas se alinean en la calle.
乾季|かんき|estación seca|{乾季|かんき}は {草|くさ}が {枯|か}れる。|En la estación seca la hierba se seca.
元素|げんそ|elemento químico|{元素|げんそ}の {記号|きごう}を {覚|おぼ}える。|Memorizo los símbolos de los elementos.
山積|さんせき|acumularse (asuntos)|{問題|もんだい}が {山積|さんせき}している。|Se amontonan los problemas.
立て続け|たてつづけ|uno tras otro, sin pausa|{立て続|たてつづ}けに {事故|じこ}が {起|お}きる。|Hay accidentes uno tras otro.
長大|ちょうだい|muy largo, colosal|{長大|ちょうだい}な {小説|しょうせつ}を {読|よ}み{切|き}る。|Termino una novela larguísima.
言いなり|いいなり|someterse a lo que otro dice|^いただきます
巻き添え|まきぞえ|verse involucrado, víctima colateral|{事故|じこ}の {巻き添|まきぞ}えに なる。|Me veo envuelto en un accidente.
自滅|じめつ|autodestrucción|ミスで {自滅|じめつ}する。|Se hunde por sus propios errores.
従属|じゅうぞく|subordinación|{大国|たいこく}に {従属|じゅうぞく}する。|Está subordinado a una gran potencia.
葬る|ほうむる|enterrar|{死者|ししゃ}を {手厚|てあつ}く {葬|ほうむ}る。|Entierran al difunto con respeto.
炭酸|たんさん|ácido carbónico, gas (bebida)|{炭酸|たんさん}の {飲み物|のみもの}を {飲|の}む。|Tomo una bebida con gas.
逃避|とうひ|evasión|{現実|げんじつ}から {逃避|とうひ}する。|Huye de la realidad.
熱する|ねっする|calentar|{鉄|てつ}を {赤|あか}く {熱|ねっ}する。|Caliento el hierro al rojo.
年輪|ねんりん|anillo de árbol|{木|き}の {年輪|ねんりん}を {数|かぞ}える。|Cuento los anillos del árbol.
不毛|ふもう|estéril, infructuoso|{不毛|ふもう}な {議論|ぎろん}が {続|つづ}く。|Sigue una discusión estéril.
魔術|まじゅつ|magia, brujería|^驚かす
悠々|ゆうゆう|con calma, holgadamente|{悠々|ゆうゆう}と {泳|およ}ぐ {鯉|こい}。|Una carpa que nada tranquila.
応ずる|おうずる|responder, acceder (formal)|{客|きゃく}の {求|もと}めに {応|おう}ずる。|Atiendo la petición del cliente.
患う|わずらう|padecer (enfermedad)|{胸|むね}を {患|わずら}う。|Padece del pecho.
故事|こじ|hecho histórico, leyenda antigua|{中国|ちゅうごく}の {故事|こじ}に {由来|ゆらい}する。|Procede de una anécdota china.
積立|つみたて|ahorro a plazos|{旅行|りょこう}の {積立|つみたて}を する。|Ahorro para el viaje.
先だって|せんだって|hace poco, el otro día|{先|せん}だって お{会|あ}いしましたね。|Nos vimos el otro día.
僧侶|そうりょ|sacerdote budista|{僧侶|そうりょ}が {経|きょう}を {読|よ}む。|El monje lee los sutras.
知覚|ちかく|percepción|{痛|いた}みを {知覚|ちかく}する。|Percibo el dolor.
同列|どうれつ|mismo rango|{二人|ふたり}を {同列|どうれつ}に {置|お}く。|Pongo a los dos al mismo nivel.
特売|とくばい|oferta especial|{特売|とくばい}の {卵|たまご}を {買|か}う。|Compro huevos en oferta.
並列|へいれつ|en paralelo, yuxtaposición|{電池|でんち}を {並列|へいれつ}に つなぐ。|Conecto las pilas en paralelo.
まかなう||costear, cubrir gastos|{学費|がくひ}を バイトで まかなう。|Pago los estudios trabajando.
老若|ろうにゃく|jóvenes y viejos|{老若|ろうにゃく} {男女|なんにょ}が {集|あつ}まる。|Se reúnen personas de toda edad.
退廃|たいはい|decadencia|{退廃|たいはい}した {都市|とし}の {絵|え}。|Un cuadro de una ciudad decadente.
脈拍|みゃくはく|pulsaciones|{脈拍|みゃくはく}が {速|はや}く なる。|El pulso se acelera.
目玉商品|めだましょうひん|artículo estrella|{店|みせ}の {目玉商品|めだましょうひん}が {売り切|うりき}れる。|Se agota la oferta estrella.
留年|りゅうねん|repetir curso|{単位|たんい}が {足|た}りず {留年|りゅうねん}する。|Repito curso por falta de créditos.
延べ|のべ|total acumulado|{延|の}べ {千|せん}{人|にん}が {参加|さんか}した。|Participaron mil personas en total.
気性|きしょう|temperamento|{気性|きしょう}の {激|はげ}しい {馬|うま}。|Un caballo de carácter fogoso.
見聞|けんぶん|experiencia, lo visto y oído|{旅|たび}で {見聞|けんぶん}を {広|ひろ}める。|Viajando amplío mis conocimientos.
硬化|こうか|endurecimiento|{態度|たいど}を {硬化|こうか}させる。|Endurece su postura.
作製|さくせい|confección, elaboración|{地図|ちず}を {作製|さくせい}する。|Elaboran un mapa.
私費|しひ|a expensas propias|{私費|しひ}で {留学|りゅうがく}する。|Estudio fuera por mi cuenta.
水洗|すいせん|con agua corriente|{水洗|すいせん}の トイレに {変|か}える。|Cambio a un inodoro con cisterna.
洗面|せんめん|lavarse la cara|{朝|あさ} {起|お}きて {洗面|せんめん}する。|Me levanto y me lavo la cara.
粗大|そだい|voluminoso, grueso|{粗大|そだい}な ごみを {出|だ}す。|Saco trastos voluminosos.
退避|たいひ|ponerse a salvo|{安全|あんぜん}な {場所|ばしょ}へ {退避|たいひ}する。|Me pongo a salvo.
配属|はいぞく|destino, asignación a un puesto|{新人|しんじん}を {営業|えいぎょう}に {配属|はいぞく}する。|Destinan al nuevo a ventas.
不条理|ふじょうり|absurdo, irracional|{不条理|ふじょうり}な {世の中|よのなか}だ。|Es un mundo absurdo.
無形|むけい|intangible|{無形|むけい}の {文化財|ぶんかざい}。|Patrimonio cultural inmaterial.
無地|むじ|liso, sin estampado|{無地|むじ}の シャツを {着|き}る。|Llevo una camisa lisa.
無欲|むよく|desinteresado|{彼|かれ}は {無欲|むよく}な {人|ひと}だ。|Es una persona desinteresada.
食い下がる|くいさがる|insistir, no ceder|{最後|さいご}まで {食い下|くいさ}がる。|Insiste hasta el final.
悪女|あくじょ|mala mujer|{映画|えいが}で {悪女|あくじょ}を {演|えん}じる。|Hace de mujer malvada en la película.
運休|うんきゅう|suspensión del servicio|{台風|たいふう}で {電車|でんしゃ}が {運休|うんきゅう}する。|Los trenes se suspenden por el tifón.
画する|かくする|trazar, marcar|{時代|じだい}を {画|かく}する {発明|はつめい}。|Un invento que marca época.
海抜|かいばつ|altitud sobre el nivel del mar|{海抜|かいばつ} {二|に}{千|せん} メートルの {山|やま}。|Un monte de dos mil metros sobre el mar.
寒冷|かんれい|frío (clima)|{寒冷|かんれい}な {地方|ちほう}で {暮|く}らす。|Vivo en una región fría.
気心|きごころ|carácter, forma de ser|^知れる
啓蒙|けいもう|ilustración, divulgar|{民衆|みんしゅう}を {啓蒙|けいもう}する。|Ilustrar al pueblo.
ゆえに||por lo tanto|{我|われ} {思|おも}う、ゆえに {我|われ} あり。|Pienso, luego existo.
使用人|しようにん|criado, sirviente|{屋敷|やしき}の {使用人|しようにん}に なる。|Entro de criado en la mansión.
重工業|じゅうこうぎょう|industria pesada|{重工業|じゅうこうぎょう}が {発展|はってん}する。|Se desarrolla la industria pesada.
人文科学|じんぶんかがく|humanidades|{人文科学|じんぶんかがく}の {本|ほん}を {読|よ}む。|Leo libros de humanidades.
中和|ちゅうわ|neutralización|^酸
同化|どうか|asimilación|{町|まち}の {文化|ぶんか}に {同化|どうか}する。|Se asimila a la cultura local.
美化|びか|embellecimiento, idealizar|{町|まち}を {美化|びか}する {運動|うんどう}。|Una campaña para embellecer la ciudad.
不慮|ふりょ|imprevisto, accidental|{不慮|ふりょ}の {事故|じこ}で {亡|な}くなる。|Muere en un accidente imprevisto.
変貌|へんぼう|transformación, cambio de aspecto|{町|まち}が すっかり {変貌|へんぼう}した。|La ciudad cambió por completo.
風上|かざかみ|barlovento|{風上|かざかみ}から {風下|かざしも}へ {煙|けむり}が {流|なが}れる。|El humo va de barlovento a sotavento.
風下|かざしも|sotavento|^風上
寒波|かんぱ|ola de frío|{寒波|かんぱ}が {日本|にほん}を {襲|おそ}う。|Una ola de frío azota Japón.
幻覚|げんかく|alucinación|{熱|ねつ}で {幻覚|げんかく}を {見|み}る。|Tengo alucinaciones por la fiebre.
鯉|こい|carpa|^悠々
乗っ取る|のっとる|secuestrar, apoderarse de|{飛行機|ひこうき}を {乗っ取|のっと}る。|Secuestran un avión.
身寄り|みより|parientes, familia|{身寄|みよ}りの ない {老人|ろうじん}。|Un anciano sin familia.
疎外|そがい|marginación|{仲間|なかま}から {疎外|そがい}される。|Lo marginan sus compañeros.
体得|たいとく|asimilar por experiencia|{技|わざ}を {体得|たいとく}する。|Domino la técnica con la práctica.
タイ||besugo|タイの {刺身|さしみ}を {食|た}べる。|Como sashimi de besugo.
大脳|だいのう|cerebro|{大脳|だいのう}の {働|はたら}きを {調|しら}べる。|Estudio el funcionamiento del cerebro.
張り出す|はりだす|sobresalir, colgar (un aviso)|{枝|えだ}が {道|みち}に {張り出|はりだ}す。|La rama sobresale al camino.
白菜|はくさい|col china|^漬ける
法外|ほうがい|exorbitante|{法外|ほうがい}な {値段|ねだん}を {取|と}られる。|Me cobran un precio desorbitado.
傍観|ぼうかん|mirar sin intervenir|{黙|だま}って {傍観|ぼうかん}する。|Me quedo mirando sin hacer nada.
抹消|まっしょう|borrar, tachar|{名簿|めいぼ}から {名|な}を {抹消|まっしょう}する。|Tachan su nombre de la lista.
脈絡|みゃくらく|coherencia, hilo|{話|はなし}に {脈絡|みゃくらく}が ない。|La historia no tiene hilo.
礼状|れいじょう|carta de agradecimiento|{先生|せんせい}に {礼状|れいじょう}を {書|か}く。|Escribo una carta de agradecimiento al profesor.
高名|こうめい|renombrado|{高名|こうめい}な {学者|がくしゃ}を {招|まね}く。|Invitan a un sabio renombrado.
自問|じもん|preguntarse a uno mismo|これで いいのかと {自問|じもん}する。|Me pregunto si esto está bien.
張本人|ちょうほんにん|el causante|うわさの {張本人|ちょうほんにん}は {彼|かれ}だ。|El autor del rumor es él.
一風|いっぷう|un tanto (peculiar)|{一風|いっぷう} {変|か}わった {店|みせ}。|Una tienda un tanto peculiar.
縁談|えんだん|propuesta de matrimonio|{娘|むすめ}に {縁談|えんだん}が ある。|Hay una propuesta de matrimonio para mi hija.
拒む|こばむ|negarse, rehusar|{参加|さんか}を {拒|こば}む。|Rechaza participar.
軒並み|のきなみ|todos por igual, hilera de casas|{物価|ぶっか}が {軒並|のきな}み {上|あ}がる。|Suben todos los precios.
親愛|しんあい|querido, afecto|{親愛|しんあい}の {情|じょう}を {示|しめ}す。|Muestra su afecto.
人相|にんそう|fisonomía|{人相|にんそう}の {悪|わる}い {男|おとこ}。|Un hombre con mala cara.
大麦|おおむぎ|cebada|{大麦|おおむぎ}から ビールを {作|つく}る。|Se hace cerveza de cebada.
土間|どま|suelo de tierra|{土間|どま}で {靴|くつ}を {脱|ぬ}ぐ。|Me descalzo en la entrada de tierra.
報いる|むくいる|recompensar, corresponder|^報われる
冒す|おかす|desafiar, atacar (enfermedad)|{危険|きけん}を {冒|おか}して {登|のぼ}る。|Subo arriesgándome.
牧畜|ぼくちく|ganadería|{草原|そうげん}で {牧畜|ぼくちく}を {営|いとな}む。|Se dedican a la ganadería en la pradera.
没落|ぼつらく|ruina, decadencia|{貴族|きぞく}が {没落|ぼつらく}する。|La nobleza decae.
洋裁|ようさい|costura occidental|{母|はは}は {洋裁|ようさい}が {得意|とくい}だ。|A mi madre se le da bien la costura.
戒め|いましめ|advertencia, amonestación|^戒める
落ちこぼれ|おちこぼれ|alumno rezagado|^葉
羽織|はおり|chaqueta corta sobre el kimono|{着物|きもの}の {上|うえ}に {羽織|はおり}を {着|き}る。|Llevo un haori sobre el kimono.
月謝|げっしゃ|cuota mensual de clases|{塾|じゅく}の {月謝|げっしゃ}を {払|はら}う。|Pago la mensualidad de la academia.
策略|さくりゃく|artimaña, estratagema|{敵|てき}の {策略|さくりゃく}に はまる。|Caigo en la trampa del enemigo.
伸びやか|のびやか|relajado, holgado|^努力
人道主義|じんどうしゅぎ|humanitarismo|{人道主義|じんどうしゅぎ}の {立場|たちば}で {助|たす}ける。|Ayudo por humanitarismo.
正装|せいそう|traje de gala|{正装|せいそう}で {式|しき}に {出|で}る。|Asisto a la ceremonia de etiqueta.
西洋人|せいようじん|occidental (persona)|{昔|むかし} {来|き}た {西洋人|せいようじん}の {記録|きろく}。|El registro de los occidentales que vinieron.
通用|つうよう|ser válido, estar en uso|この {札|さつ}は まだ {通用|つうよう}する。|Este billete aún es válido.
停学|ていがく|expulsión temporal|{暴力|ぼうりょく}で {停学|ていがく}に なる。|Lo expulsan temporalmente por violencia.
等価|とうか|equivalente en valor|{金|きん}と {等価|とうか}の {品|しな}。|Un artículo equivalente al oro.
同|どう|el mismo (prefijo)|{同|どう} {大学|だいがく}の {教授|きょうじゅ}が {語|かた}る。|Habla un profesor de la misma universidad.
内職|ないしょく|trabajo extra en casa|{家|いえ}で {内職|ないしょく}を する。|Hago trabajillos en casa.
博愛|はくあい|filantropía|{博愛|はくあい}の {精神|せいしん}を {学|まな}ぶ。|Aprendo el espíritu de la filantropía.
付着|ふちゃく|adherirse|{服|ふく}に {油|あぶら}が {付着|ふちゃく}する。|La grasa se adhiere a la ropa.
暴騰|ぼうとう|subida brusca (de precios)|{地価|ちか}が {暴騰|ぼうとう}する。|El precio del suelo se dispara.
夢想|むそう|ensoñación|{平和|へいわ}な {世|よ}を {夢想|むそう}する。|Sueño con un mundo en paz.
無情|むじょう|despiadado|{無情|むじょう}にも {雨|あめ}が {降|ふ}る。|Llueve sin piedad.
領収|りょうしゅう|recibir un pago|{代金|だいきん}を {領収|りょうしゅう}する。|Recibo el importe.
抜粋|ばっすい|extracto, selección|{本|ほん}から {一部|いちぶ}を {抜粋|ばっすい}する。|Extraigo un fragmento del libro.
資本家|しほんか|capitalista|{資本家|しほんか}と {労働者|ろうどうしゃ}が {争|あらそ}う。|Se enfrentan capitalistas y obreros.
握力|あくりょく|fuerza de agarre|{右手|みぎて}の {握力|あくりょく}を {測|はか}る。|Mido la fuerza de la mano derecha.
桶|おけ|cubo de madera|{桶|おけ}に {水|みず}を {入|い}れる。|Lleno el cubo de agua.
寄生|きせい|parasitismo|{虫|むし}が {猫|ねこ}に {寄生|きせい}する。|El parásito vive en el gato.
客車|きゃくしゃ|coche de viajeros|{客車|きゃくしゃ}を {三|さん}{両|りょう} つなぐ。|Enganchan tres vagones de pasajeros.
屈折|くっせつ|refracción, retorcido|{光|ひかり}が {水|みず}で {屈折|くっせつ}する。|La luz se refracta en el agua.
軽薄|けいはく|frívolo|{軽薄|けいはく}な {男|おとこ}は {嫌|きら}いだ。|No me gustan los hombres frívolos.
原書|げんしょ|libro original|{原書|げんしょ}で {小説|しょうせつ}を {読|よ}む。|Leo la novela en su idioma original.
催促|さいそく|reclamar, apremiar|{支払|しはら}いを {催促|さいそく}する。|Apremio el pago.
持ち直す|もちなおす|recuperarse, mejorar|{天気|てんき}が {持ち直|もちなお}す。|El tiempo mejora.
時雨|しぐれ|llovizna de otoño|{晩秋|ばんしゅう}に {時雨|しぐれ}が {降|ふ}る。|A finales de otoño caen chubascos.
制止|せいし|contener, detener|けんかを {制止|せいし}する。|Paro la pelea.
点滅|てんめつ|parpadeo (luz)|{信号|しんごう}が {点滅|てんめつ}する。|El semáforo parpadea.
等分|とうぶん|dividir en partes iguales|ケーキを {八|やっ}つに {等分|とうぶん}する。|Divido la tarta en ocho partes iguales.
動じる|どうじる|alterarse, inmutarse|{何|なに}が あっても {動|どう}じない。|Pase lo que pase no se inmuta.
忍ぶ|しのぶ|soportar, ocultarse|{人目|ひとめ}を {忍|しの}んで {会|あ}う。|Se ven a escondidas.
不確か|ふたしか|incierto, poco fiable|{不確|ふたし}かな {記憶|きおく}に {頼|たよ}る。|Me fío de un recuerdo incierto.
閉口|へいこう|quedarse sin saber qué hacer, harto|{彼|かれ}の {長話|ながばなし}には {閉口|へいこう}する。|Su cháchara me agota.
食う|くう|comer (vulgar)|^朝飯
不始末|ふしまつ|negligencia, mala gestión|{火|ひ}の {不始末|ふしまつ}で {火事|かじ}に なる。|Hay un incendio por descuidar el fuego.
突っ張る|つっぱる|ponerse rígido, plantarse|{皮膚|ひふ}が {突っ張|つっぱ}る。|Me tira la piel.
怪奇|かいき|misterioso, grotesco|{怪奇|かいき}な {事件|じけん}が {続|つづ}く。|Se suceden casos misteriosos.
寄せ集め|よせあつめ|mezcolanza|{寄せ集|よせあつ}めの {楽団|がくだん}。|Una banda improvisada.
虚無|きょむ|nada, nihilismo|{心|こころ}が {虚無|きょむ}に おおわれる。|El vacío invade su corazón.
降水|こうすい|precipitación|{降水|こうすい} {量|りょう}を {記録|きろく}する。|Registran la precipitación.
相関|そうかん|correlación|{二|ふた}つの {数|かず}に {相関|そうかん}が ある。|Hay correlación entre las dos cifras.
添削|てんさく|corrección (de un texto)|{作文|さくぶん}を {添削|てんさく}して もらう。|Me corrigen la redacción.
内向|ないこう|introvertido|{彼|かれ}は {内向|ないこう}の {性格|せいかく}だ。|Es introvertido.
頻発|ひんぱつ|ocurrir con frecuencia|{地震|じしん}が {頻発|ひんぱつ}する。|Los terremotos son frecuentes.
奮う|ふるう|animarse, armarse de valor|{勇気|ゆうき}を {奮|ふる}って {話|はな}す。|Me armo de valor y hablo.
弁済|べんさい|reembolso|{借金|しゃっきん}を {弁済|べんさい}する。|Liquido la deuda.
蜂|はち|abeja, avispa|{蜂|はち}が {花|はな}の {蜜|みつ}を {集|あつ}める。|Las abejas recogen néctar.
網羅|もうら|abarcar todo|{要点|ようてん}を {網羅|もうら}した {本|ほん}。|Un libro que abarca todos los puntos.
約|やく|aproximadamente|{駅|えき}まで {約|やく} {十分|じゅっぷん} かかる。|Se tarda unos diez minutos hasta la estación.
礼服|れいふく|traje de etiqueta|{黒|くろ}い {礼服|れいふく}を {着|き}る。|Me pongo el traje de ceremonia negro.
まぐれ||casualidad, pura suerte|まぐれで {勝|か}った。|Gané de chiripa.
無心|むしん|inocente, absorto|{無心|むしん}に {絵|え}を {描|えが}く。|Pinto absorto.
気兼ね|きがね|reparo, cohibirse|{隣|となり}に {気兼|きが}ねする。|Me cohíben los vecinos.
空虚|くうきょ|vacío, hueco|{空虚|くうきょ}な {気持|きも}ちに なる。|Siento un vacío.
承る|うけたまわる|escuchar, recibir (humilde)|ご{注文|ちゅうもん}を {承|うけたまわ}ります。|Le tomo nota.
人造|じんぞう|artificial, sintético|^釣り
丹精|たんせい|esmero|{丹精|たんせい} {込|こ}めて {育|そだ}てた {花|はな}。|Flores cultivadas con esmero.
兆|ちょう|billón, indicio|{国|くに}の {借金|しゃっきん}は {一|いっ}{兆|ちょう}{円|えん}だ。|La deuda es de un billón de yenes.
歩合|ぶあい|porcentaje, comisión|{売り上|うりあ}げの {歩合|ぶあい}を もらう。|Cobro comisión de las ventas.
割に|わりに|para lo que es|この {店|みせ}は {割|わり}に {安|やす}い。|Esta tienda es bastante barata.
投射|とうしゃ|proyección|{壁|かべ}に {映像|えいぞう}を {投射|とうしゃ}する。|Proyecto la imagen en la pared.
卸す|おろす|vender al por mayor|{問屋|とんや}が {店|みせ}に {商品|しょうひん}を {卸|おろ}す。|El mayorista abastece a la tienda.
感嘆|かんたん|admiración, exclamación|{見事|みごと}な {技|わざ}に {感嘆|かんたん}する。|Me admiro de su magnífica técnica.
間一髪|かんいっぱつ|por un pelo|{間一髪|かんいっぱつ}で {助|たす}かった。|Me salvé por los pelos.
休学|きゅうがく|excedencia de estudios|{病気|びょうき}で {休学|きゅうがく}する。|Dejo temporalmente los estudios por enfermedad.
携える|たずさえる|llevar consigo|{傘|かさ}を {携|たずさ}えて {出|で}かける。|Salgo llevando el paraguas.
賛美|さんび|alabanza|{自然|しぜん}の {美|び}を {賛美|さんび}する。|Alabo la belleza natural.
乗じる|じょうじる|aprovecharse, multiplicar|{混乱|こんらん}に {乗|じょう}じて {逃|に}げる。|Huye aprovechando la confusión.
相殺|そうさい|compensación mutua|{貸|か}し{借|か}りを {相殺|そうさい}する。|Compensan deudas y créditos.
即死|そくし|muerte instantánea|{運転手|うんてんしゅ}は {即死|そくし}だった。|El conductor murió en el acto.
直視|ちょくし|mirar de frente|{現実|げんじつ}を {直視|ちょくし}する。|Miro la realidad de frente.
督促|とくそく|requerimiento (de pago)|{家賃|やちん}の {支払|しはら}いを {督促|とくそく}する。|Reclaman el pago del alquiler.
白バイ|しろバイ|moto de la policía|{白|しろ}バイが {車|くるま}を {追|お}う。|La moto de la policía sigue al coche.
発散|はっさん|desahogo, emanación|{運動|うんどう}で ストレスを {発散|はっさん}する。|Libero el estrés con ejercicio.
盲腸|もうちょう|apéndice, apendicitis|{盲腸|もうちょう}の {手術|しゅじゅつ}を {受|う}ける。|Me operan de apendicitis.
臨終|りんじゅう|lecho de muerte|{祖父|そふ}の {臨終|りんじゅう}に {間に合|まにあ}う。|Llego a tiempo a la muerte de mi abuelo.
舅|しゅうと|suegro|{舅|しゅうと}と {同居|どうきょ}する。|Vivo con mi suegro.
憂える|うれえる|preocuparse por, lamentar|{国|くに}の {将来|しょうらい}を {憂|うれ}える。|Me preocupa el futuro del país.
薄まる|うすまる|diluirse|^味付け
家柄|いえがら|abolengo|{家柄|いえがら}の いい {家|か}に {嫁|とつ}ぐ。|Se casa con alguien de buena familia.
興す|おこす|levantar, fundar|{新|あたら}しい {会社|かいしゃ}を {興|おこ}す。|Funda una empresa nueva.
偶像|ぐうぞう|ídolo|{偶像|ぐうぞう}を {拝|おが}む。|Adoran a un ídolo.
乞食|こじき|mendigo|{昔|むかし}は {橋|はし}の {下|した}に {乞食|こじき}が いた。|Antes había mendigos bajo el puente.
私用|しよう|asunto privado|{私用|しよう}で {会社|かいしゃ}を {休|やす}む。|Falto por asuntos personales.
多湿|たしつ|alta humedad|{日本|にほん}の {夏|なつ}は {高温|こうおん} {多湿|たしつ}だ。|El verano japonés es cálido y húmedo.
大水|おおみず|inundación|{大水|おおみず}で {橋|はし}が {流|なが}される。|La riada se lleva el puente.
陶酔|とうすい|embriaguez, éxtasis|{美|うつく}しい {音楽|おんがく}に {陶酔|とうすい}する。|Me embriaga la bella música.
婦女|ふじょ|mujeres (formal)|{婦女|ふじょ}に {乱暴|らんぼう}を する。|Agrede a mujeres.
未納|みのう|impagado|{会費|かいひ}が {未納|みのう}だ。|La cuota está sin pagar.
類推|るいすい|analogía|{文脈|ぶんみゃく}から {類推|るいすい}する。|Lo deduzco por el contexto.
乾物|かんぶつ|alimentos secos|{乾物|かんぶつ}の {店|みせ}で {昆布|こんぶ}を {買|か}う。|Compro alga kombu en la tienda de secos.
雇い主|やといぬし|patrón, empleador|{雇い主|やといぬし}と {話し合|はなしあ}う。|Hablo con mi patrón.
露見|ろけん|quedar al descubierto|{不正|ふせい}が {露見|ろけん}する。|Se descubre el fraude.
封建的|ほうけんてき|feudal|{封建的|ほうけんてき}な {考|かんが}えが {残|のこ}る。|Quedan ideas feudales.
錯誤|さくご|error, equivocación|^気づく
神主|かんぬし|sacerdote sintoísta|^祈り
直列|ちょくれつ|en serie|{電池|でんち}を {直列|ちょくれつ}に つなぐ。|Conecto las pilas en serie.
踏み切る|ふみきる|decidirse a dar el paso|{結婚|けっこん}に {踏み切|ふみき}る。|Me decido a casarme.
白状|はくじょう|confesar|{罪|つみ}を {白状|はくじょう}する。|Confiesa su culpa.
翻す|ひるがえす|ondear, cambiar (de opinión)|{身|み}を {翻|ひるがえ}して {逃|に}げる。|Se da la vuelta y huye.
掟|おきて|ley, código de conducta|{仲間|なかま}の {掟|おきて}を {守|まも}る。|Respeto la ley del grupo.
螺旋|らせん|espiral|{螺旋|らせん}の {階段|かいだん}を {上|のぼ}る。|Subo por la escalera de caracol.
ならう||imitar, seguir el ejemplo|{新|あたら}しい {言葉|ことば}を ならう。|Aprendo palabras nuevas.
日給|にっきゅう|jornal|{日給|にっきゅう}で {働|はたら}く。|Trabajo a jornal.
下す|くだす|dictar (una orden), emitir|^判定
概論|がいろん|introducción general|{経済|けいざい}の {概論|がいろん}を {学|まな}ぶ。|Estudio introducción a la economía.
元号|げんごう|nombre oficial de una era|{新|あたら}しい {元号|げんごう}が {決|き}まる。|Se decide el nombre de la nueva era.
歯がゆい|はがゆい|exasperante, dar rabia|^歯
拾得|しゅうとく|hallazgo|{駅|えき}で {財布|さいふ}を {拾得|しゅうとく}する。|Encuentro una cartera en la estación.
先天的|せんてんてき|congénito, innato|{先天的|せんてんてき}な {才能|さいのう}が ある。|Tiene un talento innato.
入籍|にゅうせき|registrar el matrimonio|{二人|ふたり}は {先月|せんげつ} {入籍|にゅうせき}した。|Registraron su matrimonio el mes pasado.
粘着|ねんちゃく|adhesión|{粘着|ねんちゃく}の テープで とめる。|Lo sujeto con cinta adhesiva.
不可解|ふかかい|incomprensible|{不可解|ふかかい}な {事件|じけん}が {起|お}こる。|Ocurre un caso incomprensible.
浮浪者|ふろうしゃ|vagabundo|{公園|こうえん}に {浮浪者|ふろうしゃ}が いる。|Hay un vagabundo en el parque.
分からず屋|わからずや|cabezota|{父|ちち}は {分からず屋|わからずや}だ。|Mi padre es un cabezón.
分岐|ぶんき|bifurcación|{道|みち}が {二|ふた}つに {分岐|ぶんき}する。|El camino se bifurca.
未開|みかい|sin civilizar, inexplorado|{未開|みかい}の {土地|とち}を {探検|たんけん}する。|Exploro tierras vírgenes.
把|わ|manojo (contador)|{稲|いね}を {一|いち} {把|わ} {持|も}つ。|Llevo un manojo de arroz.
押し問答|おしもんどう|tira y afloja|{門前|もんぜん}で {押し問答|おしもんどう}に なる。|Hay un tira y afloja ante la puerta.
急所|きゅうしょ|punto vital|{敵|てき}の {急所|きゅうしょ}を {突|つ}く。|Golpeo el punto débil del enemigo.
空車|くうしゃ|libre (taxi), plazas libres|{空車|くうしゃ}の タクシーを {止|と}める。|Paro un taxi libre.
洗練|せんれん|refinamiento|{洗練|せんれん}された {服|ふく}を {着|き}る。|Viste ropa refinada.
妥当|だとう|adecuado, razonable|{妥当|だとう}な {判断|はんだん}だ。|Es una decisión adecuada.
超越|ちょうえつ|trascendencia|{人知|じんち}を {超越|ちょうえつ}した {力|ちから}。|Un poder que trasciende lo humano.
追究|ついきゅう|investigación a fondo|{真理|しんり}を {追究|ついきゅう}する。|Indaga la verdad.
投影|とうえい|proyección (imagen)|{影|かげ}を {壁|かべ}に {投影|とうえい}する。|Proyecto la sombra en la pared.
同棲|どうせい|vivir en pareja sin casarse|{二人|ふたり}は {同棲|どうせい}している。|Viven juntos sin casarse.
売り込む|うりこむ|promocionar, vender|{新商品|しんしょうひん}を {店|みせ}に {売り込|うりこ}む。|Promociono el producto en las tiendas.
抑揚|よくよう|entonación|{抑揚|よくよう}の ない {声|こえ}。|Una voz sin entonación.
炊き出し|たきだし|reparto de comida caliente|{避難所|ひなんじょ}で {炊き出|たきだ}しを する。|Reparten comida en el refugio.
利己主義|りこしゅぎ|egoísmo|{利己主義|りこしゅぎ}な {人|ひと}は {嫌|きら}われる。|La gente egoísta cae mal.
架橋|かきょう|construcción de un puente|{川|かわ}に {架橋|かきょう}する {工事|こうじ}。|Las obras para tender un puente.
斡旋|あっせん|mediación, buscar (trabajo)|{仕事|しごと}を {斡旋|あっせん}する。|Ayudan a encontrar empleo.
企てる|くわだてる|tramar, planear|{反乱|はんらん}を {企|くわだ}てる。|Planean una rebelión.
共稼ぎ|ともかせぎ|matrimonio con dos sueldos|{夫婦|ふうふ}で {共稼|ともかせ}ぎを する。|Trabajan los dos cónyuges.
刻一刻|こくいっこく|a cada momento|{刻一刻|こくいっこく}と {時|とき}が {過|す}ぎる。|El tiempo pasa segundo a segundo.
菜食|さいしょく|vegetarianismo|{私|わたし}は {菜食|さいしょく}を {続|つづ}けて いる。|Sigo una dieta vegetariana.
弟子入り|でしいり|hacerse discípulo|{落語家|らくごか}に {弟子入|でしい}りする。|Entro de discípulo de un narrador de rakugo.
滴|しずく|gota|{窓|まど}に {雨|あめ}の {滴|しずく}が つく。|Hay gotas de lluvia en la ventana.
拝啓|はいけい|estimado señor (carta)|{手紙|てがみ}を「{拝啓|はいけい}」で {始|はじ}める。|Empiezo la carta con «haikei».
反射的|はんしゃてき|por reflejo|^閉じる
風流|ふうりゅう|elegante, refinado|{風流|ふうりゅう}な {庭|にわ}を {眺|なが}める。|Contemplo un jardín elegante.
払い込む|はらいこむ|ingresar (dinero)|{銀行|ぎんこう}で {税金|ぜいきん}を {払い込|はらいこ}む。|Ingreso los impuestos en el banco.
褒美|ほうび|recompensa|{働|はたら}いた {褒美|ほうび}を もらう。|Recibo un premio por mi trabajo.
無益|むえき|inútil, vano|{無益|むえき}な {殺生|せっしょう}を するな。|No mates en vano.
率先|そっせん|tomar la iniciativa|{率先|そっせん}して {掃除|そうじ}を する。|Tomo la iniciativa de limpiar.
見届ける|みとどける|ver hasta el final|{作業|さぎょう}の {完了|かんりょう}を {見届|みとど}ける。|Me aseguro de que acabe el trabajo.
往生|おうじょう|morir en paz, estar en apuros|{祖母|そぼ}は {九十|きゅうじゅう}で {往生|おうじょう}した。|Mi abuela falleció a los noventa.
灌漑|かんがい|irrigación|{砂漠|さばく}を {灌漑|かんがい}する。|Riegan el desierto.
既製|きせい|prefabricado, confección|{既製|きせい}の {服|ふく}を {買|か}う。|Compro ropa de confección.
月並み|つきなみ|trillado, corriente|{月並|つきな}みな {言葉|ことば}で ほめる。|Elogia con tópicos.
顧みる|かえりみる|reflexionar, mirar atrás|{過去|かこ}を {顧|かえり}みる。|Vuelvo la vista al pasado.
差し伸べる|さしのべる|tender (la mano)|{困|こま}った {人|ひと}に {手|て}を {差し伸|さしの}べる。|Tiendo la mano a quien tiene problemas.
思い上がる|おもいあがる|creerse mucho|{少|すこ}し {勝|か}った ぐらいで {思い上|おもいあ}がるな。|No te engrías por ganar un poco.
取り次ぐ|とりつぐ|pasar (un recado), hacer de intermediario|{電話|でんわ}を {部長|ぶちょう}に {取り次|とりつ}ぐ。|Paso la llamada al director.
反作用|はんさよう|reacción (física)|{作用|さよう}と {反作用|はんさよう}の {法則|ほうそく}。|La ley de acción y reacción.
府庁|ふちょう|sede del gobierno de Osaka o Kioto|{京都|きょうと}の {府庁|ふちょう}を {訪|たず}ねる。|Visito la sede prefectural de Kioto.
力む|りきむ|hacer fuerza, tensarse|{肩|かた}に {力|ちから}が {入|はい}って {力|りき}む。|Me tenso y cargo los hombros.
和む|なごむ|suavizarse, relajarse|{音楽|おんがく}を {聞|き}くと {心|こころ}が {和|なご}む。|La música me serena.
蚊帳|かや|mosquitera|{蚊帳|かや}を つって {寝|ね}る。|Duermo con mosquitera.
女性的|じょせいてき|femenino|{男性的|だんせいてき}な {声|こえ}と {女性的|じょせいてき}な {声|こえ}。|Una voz masculina y otra femenina.
男性的|だんせいてき|masculino|^女性的
嫁ぐ|とつぐ|casarse (la mujer)|^家柄
改まる|あらたまる|renovarse, ponerse formal|^怠惰
左遷|させん|degradación, traslado a peor puesto|{失敗|しっぱい}して {地方|ちほう}に {左遷|させん}される。|Lo degradan a provincias por fallar.
自活|じかつ|mantenerse por uno mismo|{十八|じゅうはち}で {自活|じかつ}を {始|はじ}める。|Me independizo a los dieciocho.
失敬|しっけい|falta de respeto|^先に
不相応|ふそうおう|impropio|{収入|しゅうにゅう}に {不相応|ふそうおう}な {車|くるま}。|Un coche impropio de sus ingresos.
忘却|ぼうきゃく|olvido|{過去|かこ}を {忘却|ぼうきゃく}する。|Olvida el pasado.
満場|まんじょう|toda la sala|{満場|まんじょう}の {拍手|はくしゅ}を {浴|あ}びる。|Recibe el aplauso de toda la sala.
零下|れいか|bajo cero|{気温|きおん}が {零下|れいか}に なる。|La temperatura baja de cero.
捕らわれる|とらわれる|ser atrapado, obsesionarse|{先入観|せんにゅうかん}に {捕|と}らわれる。|Es preso de sus prejuicios.
解熱|げねつ|bajar la fiebre|{解熱|げねつ}の {薬|くすり}を {飲|の}む。|Tomo un antipirético.
幾何|きか|geometría|{学校|がっこう}で {幾何|きか}を {習|なら}う。|Estudio geometría en la escuela.
戯れ|たわむれ|juego, broma|{子犬|こいぬ}が {蝶|ちょう}と {戯|たわむ}れる。|El cachorro juega con una mariposa.
均整|きんせい|proporción, simetría|{均整|きんせい}の とれた {体|からだ}。|Un cuerpo bien proporcionado.
修める|おさめる|estudiar, dominar|{学問|がくもん}を {修|おさ}める。|Me formo en los estudios.
乗り回す|のりまわす|pasearse en coche|{新車|しんしゃ}を {乗り回|のりまわ}す。|Doy vueltas con el coche nuevo.
静粛|せいしゅく|silencio|{会場|かいじょう}では {静粛|せいしゅく}に。|Silencio en la sala.
早熟|そうじゅく|precoz|{早熟|そうじゅく}な {少年|しょうねん}が {詩|し}を {書|か}く。|Un chico precoz escribe poesía.
同上|どうじょう|ídem|{住所|じゅうしょ}の {欄|らん}に「{同上|どうじょう}」と {書|か}く。|En la dirección escribo «ídem».
不時着|ふじちゃく|aterrizaje forzoso|{飛行機|ひこうき}が {海|うみ}に {不時着|ふじちゃく}した。|El avión hizo un aterrizaje forzoso en el mar.
放任|ほうにん|dejar hacer|{子|こ}どもを {放任|ほうにん}する。|Deja a su aire a los hijos.
卵形|たまごがた|forma de huevo|{卵形|たまごがた}の {顔|かお}。|Una cara ovalada.
主唱|しゅしょう|abogar por, promover|{平和|へいわ} {運動|うんどう}を {主唱|しゅしょう}する。|Encabeza el movimiento por la paz.
寡婦|かふ|viuda|{寡婦|かふ}が {一人|ひとり}で {子|こ}を {育|そだ}てる。|Una viuda cría sola a su hijo.
蘇る|よみがえる|resucitar, revivir|{記憶|きおく}が {蘇|よみがえ}る。|Los recuerdos reviven.
店開き|みせびらき|abrir la tienda|{新|あたら}しい {店|みせ}の {店開|みせびら}きだ。|Es la inauguración de la tienda.
可燃物|かねんぶつ|material inflamable|^近づける
損ねる|そこねる|estropear, dañar|{上司|じょうし}の {機嫌|きげん}を {損|そこ}ねる。|Disgusto a mi jefe.
択一|たくいつ|elegir uno|{答|こた}えは {二者|にしゃ} {択一|たくいつ}だ。|Hay que elegir una de dos.
超特急|ちょうとっきゅう|tren superexprés|{超特急|ちょうとっきゅう}で {仕上|しあ}げる。|Lo termino a toda prisa.
薄弱|はくじゃく|débil, endeble|{意志|いし}の {薄弱|はくじゃく}な {男|おとこ}。|Un hombre de voluntad débil.
極まる|きわまる|llegar al extremo|^極める
手落ち|ておち|omisión, fallo|こちらの {手落|てお}ちです。|Es un descuido nuestro.
無精|ぶしょう|perezoso, descuidado|{無精|ぶしょう}して ひげを {剃|そ}らない。|No me afeito por pereza.
通俗的|つうぞくてき|popular, vulgar|{通俗的|つうぞくてき}な {小説|しょうせつ}を {読|よ}む。|Leo una novela popular.
取り違え|とりちがえ|confusión, tomar uno por otro|{靴|くつ}の {取り違|とりちが}えが {起|お}きた。|Alguien se llevó los zapatos equivocados.
派生|はせい|derivación|この {語|ご}は {英語|えいご}から {派生|はせい}した。|Esta palabra deriva del inglés.
夜学|やがく|escuela nocturna|{働|はたら}きながら {夜学|やがく}に {通|かよ}う。|Trabajo y voy a clases nocturnas.
固執|こしつ|obstinación, aferrarse|{自説|じせつ}に {固執|こしつ}する。|Se obstina en su teoría.
脱衣|だつい|desvestirse|{風呂|ふろ}{場|ば}で {脱衣|だつい}する。|Me desvisto en el baño.
見限る|みかぎる|dar por perdido|だめな {会社|かいしゃ}を {見限|みかぎ}る。|Abandono una empresa sin futuro.
引け目|ひけめ|complejo, sentirse inferior|{学歴|がくれき}に {引け目|ひけめ}を {感|かん}じる。|Me siento inferior por mis estudios.
間借り|まがり|alquilar una habitación|{友|とも}の {家|いえ}に {間借|まが}りする。|Alquilo un cuarto en casa de un amigo.
仲買|なかがい|corredor, intermediario|{魚|さかな}の {仲買|なかがい}を {営|いとな}む。|Es corredor de pescado.
雅致|がち|elegancia, refinamiento|{雅致|がち}の ある {茶室|ちゃしつ}。|Una sala de té con encanto refinado.
あしからず||sin rencor, disculpe|{欠席|けっせき}します。あしからず。|No asistiré. Espero que lo comprenda.
いろは||abecé, nociones básicas|^教わる
員|いん|miembro (sufijo)|{銀行|ぎんこう} {員|いん}に なる。|Me hago empleado de banca.
英気|えいき|vigor, energías|{英気|えいき}を {養|やしな}う。|Recupero energías.
下等|かとう|inferior, de baja calidad|{下等|かとう}な {動物|どうぶつ}の {仕組|しく}み。|El organismo de los animales inferiores.
化合|かごう|combinación química|{酸素|さんそ}と {水素|すいそ}が {化合|かごう}する。|El oxígeno y el hidrógeno se combinan.
化繊|かせん|fibra sintética|{化繊|かせん}の {服|ふく}は すぐ {乾|かわ}く。|La ropa sintética se seca pronto.
何卒|なにとぞ|se lo ruego (formal)|{何卒|なにとぞ} よろしく お{願|ねが}いします。|Se lo ruego encarecidamente.
荷札|にふだ|etiqueta de equipaje|かばんに {荷札|にふだ}を つける。|Pongo una etiqueta en la maleta.
画|が|cuadro, pintura (en compuestos)|{壁|かべ}に {日本|にほん} {画|が}を {飾|かざ}る。|Cuelgo una pintura japonesa.
なおざり||negligente, dejado|{仕事|しごと}を なおざりに する。|Descuida el trabajo.
アルカリ||álcali|アルカリ {性|せい}の {水|みず}。|Agua alcalina.
アベック||pareja (anticuado)|{公園|こうえん}に アベックが {多|おお}い。|En el parque hay muchas parejas.
イデオロギー||ideología|イデオロギーの {違|ちが}いで {争|あらそ}う。|Se enfrentan por ideología.
インテリ||intelectual|{彼|かれ}は インテリだ。|Es un intelectual.
ブル||burgués; bulldog|{丘|おか}の {上|うえ}の ブルジョアの {家|いえ}。|La casa de un burgués en la colina.
看る|みる|cuidar (a un enfermo)|{祖母|そぼ}を {家|いえ}で {看|み}る。|Cuido a mi abuela en casa.
丸め込む|まるめこむ|engatusar|^丸める
願わくは|ねがわくは|ojalá|^願い
寄り集まる|よりあつまる|congregarse|{鳥|とり}が {池|いけ}に {寄り集|よりあつ}まる。|Los pájaros se reúnen en el estanque.
きざ||cursi, pretencioso|きざな {男|おとこ}が {花|はな}を {出|だ}す。|Un hombre cursi ofrece una flor.
戯れる|たわむれる|juguetear|それは ただの {戯|たわむ}れだ。|Solo es un juego.
どもる||tartamudear|{緊張|きんちょう}して どもる。|Tartamudeo de los nervios.
汲み取る|くみとる|captar, comprender|{相手|あいて}の {気持|きも}ちを {汲み取|くみと}る。|Capto los sentimientos ajenos.
巨視的|きょしてき|macroscópico|{巨視的|きょしてき}に {経済|けいざい}を {見|み}る。|Miro la economía a gran escala.
ども||sufijo plural humilde|{子|こ}どもの {声|こえ}が する。|Se oyen voces de niños.
襟巻き|えりまき|bufanda, estola|{寒|さむ}くて {襟巻|えりま}きを する。|Me pongo una bufanda por el frío.
謹賀新年|きんがしんねん|feliz Año Nuevo (tarjetas)|{年賀状|ねんがじょう}に「{謹賀新年|きんがしんねん}」と {書|か}く。|En la tarjeta escribo «Feliz Año Nuevo».
つぎはぎ||remiendo|つぎはぎの {服|ふく}を {着|き}る。|Llevo ropa llena de remiendos.
健気|けなげ|admirable, valeroso (niño)|{健気|けなげ}に {母|はは}を {助|たす}ける {少女|しょうじょ}。|Una niña que ayuda a su madre con valentía.
後天的|こうてんてき|adquirido|{後天的|こうてんてき}に {身|み}に ついた {癖|くせ}。|Un hábito adquirido.
公|おおやけ|lo público, oficial|{公|おおやけ}の {場|ば}で {話|はな}す。|Hablo en público.
厚意|こうい|amabilidad, favor|ご{厚意|こうい}に {感謝|かんしゃ}します。|Agradezco su amabilidad.
根掘り葉掘り|ねほりはほり|con pelos y señales|{私生活|しせいかつ}を {根掘り葉掘|ねほりはほ}り {聞|き}く。|Pregunta con pelos y señales sobre su vida.
ことによる||depender de, según el caso|ことによると {雪|ゆき}に なる。|Puede que nieve.
持ちこたえる|もちこたえる|resistir, aguantar|^傘
式|しき|ceremonia, fórmula|{卒業|そつぎょう}の {式|しき}に {出|で}る。|Asisto a la ceremonia de graduación.
社交的|しゃこうてき|sociable|{姉|あね}は {社交的|しゃこうてき}だ。|Mi hermana es sociable.
受動的|じゅどうてき|pasivo|{受動的|じゅどうてき}より {能動的|のうどうてき}に {学|まな}ぶ。|Aprender de forma activa mejor que pasiva.
能動的|のうどうてき|activo|^受動的
術語|じゅつご|término técnico|{医学|いがく}の {術語|じゅつご}を {覚|おぼ}える。|Memorizo términos médicos.
なぞらえる||comparar con, imitar|{人生|じんせい}を {旅|たび}に なぞらえる。|Comparo la vida con un viaje.
賞罰|しょうばつ|premios y castigos|{履歴書|りれきしょ}に {賞罰|しょうばつ}を {書|か}く。|En el currículum pongo premios y sanciones.
乗ずる|じょうずる|aprovecharse de (formal)|{三|さん}に {四|よん}を {乗|じょう}ずる。|Multiplico tres por cuatro.
蝕む|むしばむ|carcomer, minar|{酒|さけ}が {体|からだ}を {蝕|むしば}む。|El alcohol corroe el cuerpo.
寝息|ねいき|respiración al dormir|{赤ん坊|あかんぼう}の {寝息|ねいき}が {聞|き}こえる。|Se oye respirar al bebé dormido.
寝返る|ねがえる|cambiar de bando|^寝返り
身投げ|みなげ|suicidio arrojándose|{川|かわ}に {身投|みな}げする。|Se tira al río.
推敲|すいこう|pulir un texto|{文章|ぶんしょう}を {何度|なんど}も {推敲|すいこう}する。|Pulo el texto muchas veces.
生ずる|しょうずる|producirse (formal)|^摩擦
製図|せいず|dibujo técnico|{工場|こうじょう}で {製図|せいず}の {仕事|しごと}を する。|Trabajo de delineante en la fábrica.
前借り|まえがり|anticipo de sueldo|{給料|きゅうりょう}を {前借|まえが}りする。|Pido un anticipo del sueldo.
繕う|つくろう|remendar, guardar (apariencias)|{破|やぶ}れた {服|ふく}を {繕|つくろ}う。|Remiendo la ropa rota.
促成|そくせい|cultivo acelerado|{野菜|やさい}を {促成|そくせい}で {育|そだ}てる。|Cultivan verdura forzada.
他者|たしゃ|los otros|{他者|たしゃ}の {意見|いけん}を {尊重|そんちょう}する。|Respeto la opinión ajena.
他面|ためん|por otro lado|{怖|こわ}い {他面|ためん}、おもしろい。|Da miedo, pero por otro lado es divertido.
打算的|ださんてき|calculador, interesado|{打算的|ださんてき}な {人|ひと}は {信用|しんよう}できない。|No me fío de la gente interesada.
帯|おび|faja del kimono|{着物|きもの}の {帯|おび}を しめる。|Me ato el obi del kimono.
第一|だいいち|primero, número uno|^印象
適齢期|てきれいき|edad casadera|{結婚|けっこん}の {適齢期|てきれいき}を {過|す}ぎる。|Pasa la edad de casarse.
ずさん||chapucero, negligente|ずさんな {工事|こうじ}で {壁|かべ}が {落|お}ちる。|La pared cae por una obra chapucera.
倒置|とうち|inversión (sintáctica)|{語順|ごじゅん}を {倒置|とうち}する。|Invierto el orden de las palabras.
騰貴|とうき|alza de precios|{物価|ぶっか}が {騰貴|とうき}する。|Los precios se encarecen.
如し|ごとし|como, igual que (clásico)|{時間|じかん}は {矢|や}の {如|ごと}し。|El tiempo vuela como una flecha.
念力|ねんりき|telequinesia, fuerza mental|{念力|ねんりき}で スプーンを {曲|ま}げる。|Dobla la cuchara con la mente.
ないし||o, de… a|{三日|みっか} ないし {四日|よっか} かかる。|Tarda tres o cuatro días.
排日|はいにち|antijaponés (movimiento)|{反日|はんにち}と {排日|はいにち}の {運動|うんどう}の {歴史|れきし}。|Historia de los movimientos antijaponeses.
反日|はんにち|antijaponés|^排日
品詞|ひんし|categoría gramatical|{単語|たんご}の {品詞|ひんし}を {調|しら}べる。|Busco la categoría gramatical de la palabra.
不孝|ふこう|falta de piedad filial|{親|おや}に {不孝|ふこう}を する。|Falta a sus deberes de hijo.
侮蔑|ぶべつ|desprecio, desdén|{人|ひと}を {侮蔑|ぶべつ}する {言葉|ことば}。|Palabras que ultrajan.
奮発|ふんぱつ|hacer un esfuerzo, darse un lujo|{奮発|ふんぱつ}して いい {酒|さけ}を {買|か}う。|Hago un exceso y compro buen sake.
蔑む|さげすむ|despreciar|{貧|まず}しい {者|もの}を {蔑|さげす}む。|Desprecia a los pobres.
変移|へんい|cambio, transición|{時代|じだい}の {変移|へんい}を たどる。|Sigo los cambios de los tiempos.
あっけ||estupefacción|あっけない {最後|さいご}だった。|Fue un final decepcionante.
亡骸|なきがら|restos mortales|{兵士|へいし}の {亡骸|なきがら}を {葬|ほうむ}る。|Entierran los restos del soldado.
野暮|やぼ|basto, sin gracia|{野暮|やぼ}な ことを {聞|き}くな。|No preguntes cosas de mal gusto.
養老院|ようろういん|asilo de ancianos|{祖父|そふ}は {養老院|ようろういん}で {暮|く}らす。|Mi abuelo vive en un asilo.
和語|わご|palabra de origen japonés|{和語|わご}と {漢語|かんご}を {使|つか}い{分|わ}ける。|Distingo palabras nativas y sinojaponesas.
婉曲|えんきょく|eufemístico, indirecto|{婉曲|えんきょく}に {断|ことわ}る。|Lo rechazo con rodeos.
きらびやか||deslumbrante, suntuoso|きらびやかな {衣装|いしょう}。|Un vestuario deslumbrante.
贔屓|ひいき|favoritismo|{先生|せんせい}は {妹|いもうと}を {贔屓|ひいき}する。|El profesor favorece a mi hermana.
鬼神|きじん|dios feroz, demonio|{鬼神|きじん}も {驚|おどろ}く {強|つよ}さ。|Una fuerza que asombra a los dioses.
寂然|じゃくねん|silencioso, desolado|{寺|てら}は {寂然|じゃくねん}と している。|El templo está en silencio.
醜女|しこめ|mujer fea|{能|のう}の {醜女|しこめ}の {面|めん}。|La máscara nō de mujer fea.
渋面|じゅうめん|mueca de disgusto|{父|ちち}は {渋面|じゅうめん}を {作|つく}った。|Mi padre frunció el ceño.
誠|まこと|sinceridad, verdad|^遺憾
富者|ふしゃ|persona rica|{富者|ふしゃ}と {貧者|ひんじゃ}の {差|さ}。|La diferencia entre ricos y pobres.
保養所|ほようじょ|residencia de descanso|{海辺|うみべ}の {保養所|ほようじょ}に {泊|と}まる。|Me alojo en una residencia de descanso en la costa.
療養所|りょうようじょ|sanatorio|{結核|けっかく}の {療養所|りょうようじょ}に {入|はい}る。|Ingresa en un sanatorio.
万人|ばんにん|todo el mundo|この {味|あじ}は {万人|ばんにん}に {好|す}かれる。|Este sabor gusta a todos.
塩梅|あんばい|punto (de sal), estado|{塩|しお}の {塩梅|あんばい}が いい。|Está en su punto de sal.
群集|ぐんしゅう|aglomeración de gente|{群集|ぐんしゅう}が {道|みち}を {埋|う}める。|La muchedumbre llena la calle.
子羊|こひつじ|cordero|{牧場|ぼくじょう}で {子羊|こひつじ}が {跳|は}ねる。|Los corderos brincan en el prado.
潤色|じゅんしょく|adornar (un relato)|{話|はなし}を {潤色|じゅんしょく}する。|Adorna la historia.
僻み|ひがみ|resentimiento|それは {僻|ひが}みに すぎない。|Eso no es más que resentimiento.
必至|ひっし|inevitable, seguro|{対立|たいりつ}は {必至|ひっし}だ。|El enfrentamiento es inevitable.
一重|ひとえ|una sola capa|{一重|ひとえ}の {花|はな}が {咲|さ}く。|Se abre una flor sencilla.
養護|ようご|cuidado, protección|{養護|ようご}の {施設|しせつ}で {働|はたら}く。|Trabajo en un centro de acogida.
白粉|おしろい|polvos de maquillaje|{白粉|おしろい}を {顔|かお}に {塗|ぬ}る。|Se pone polvos blancos en la cara.
恐るべき|おそるべき|temible, formidable|^窒息
虚栄心|きょえいしん|vanidad|{虚栄心|きょえいしん}の {強|つよ}い {女優|じょゆう}。|Una actriz muy vanidosa.
禁欲的|きんよくてき|ascético|{僧|そう}は {禁欲的|きんよくてき}な {生活|せいかつ}を {送|おく}る。|El monje lleva una vida ascética.
退廃的|たいはいてき|decadente|{退廃的|たいはいてき}な {音楽|おんがく}が {流行|はや}る。|Se pone de moda la música decadente.
ただす||indagar, preguntar|^凡人
内向的|ないこうてき|introvertido (carácter)|{内向的|ないこうてき}な {少年|しょうねん}。|Un chico introvertido.
排他主義|はいたしゅぎ|exclusivismo|{排他主義|はいたしゅぎ}に {反対|はんたい}する。|Me opongo al exclusivismo.
恥さらし|はじさらし|deshonra pública|{一家|いっか}の {恥|はじ}さらしだ。|Es la vergüenza de la familia.
ばってん||aspa, marca de error|まちがいに ばってんを つける。|Marco los errores con una equis.
吹き溜まり|ふきだまり|lugar donde se amontona (nieve)|{雪|ゆき}の {吹き溜|ふきだ}まりに はまる。|Me hundo en un ventisquero.
封建主義|ほうけんしゅぎ|feudalismo|{封建主義|ほうけんしゅぎ}の {社会|しゃかい}は {終|お}わった。|Terminó la sociedad feudal.
末期的|まっきてき|terminal, en las últimas|{末期的|まっきてき}な {症状|しょうじょう}を {示|しめ}す。|Muestra síntomas terminales.
認め印|みとめいん|sello de uso corriente|{書類|しょるい}に {認め印|みとめいん}を {押|お}す。|Pongo mi sello personal en el papel.
無機物|むきぶつ|materia inorgánica|{石|いし}は {無機物|むきぶつ}で {無生物|むせいぶつ}だ。|La piedra es inorgánica e inanimada.
無生物|むせいぶつ|ser inanimado|^無機物
無恥|むち|desvergüenza|{厚顔|こうがん} {無恥|むち}な {男|おとこ}。|Un hombre descarado.
老眼|ろうがん|vista cansada|{老眼|ろうがん}で {字|じ}が {見|み}えない。|No veo las letras por la presbicia.
とめどなく||sin fin, a raudales|とめどなく {涙|なみだ}が {流|なが}れる。|Las lágrimas caen sin parar.
難なく|なんなく|sin dificultad|{難|なん}なく {試験|しけん}に {通|とお}る。|Apruebo sin dificultad.
よどむ||estancarse (agua)|{言葉|ことば}が よどむ。|Se le traban las palabras.
シャンソン||canción francesa|パリの シャンソンを {聞|き}く。|Escucho una canción francesa.
セ氏|セし|escala Celsius|{水|みず}は セ{氏|し} {百度|ひゃくど}で {沸|わ}く。|El agua hierve a 100 °C.
いやおうなし||quieras o no|いやおうなしに {連|つ}れて {行|い}かれる。|Me llevan quiera o no.
感化|かんか|influencia moral|{友|とも}の {感化|かんか}を {受|う}ける。|Recibo la influencia de un amigo.
強いて|しいて|a la fuerza, si acaso|^青
改築|かいちく|reforma de un edificio|{古|ふる}い {駅|えき}を {改築|かいちく}する。|Remodelan la vieja estación.
答申|とうしん|dictamen, informe consultivo|{委員会|いいんかい}が {答申|とうしん}を {出|だ}す。|El comité presenta su informe.
脳死|のうし|muerte cerebral|{脳死|のうし}を {人|ひと}の {死|し}と {認|みと}める。|Reconocen la muerte cerebral como muerte.
調印|ちょういん|firma (de un tratado)|{条約|じょうやく}に {調印|ちょういん}する。|Firman el tratado.
助教授|じょきょうじゅ|profesor adjunto|{大学|だいがく}の {助教授|じょきょうじゅ}に なる。|Me nombran profesor adjunto.
肝|きも|hígado, valor|{鶏|にわとり}の {肝|きも}を {焼|や}く。|Aso hígado de pollo.
工作|こうさく|manualidad, maniobra|{工作|こうさく}の {時間|じかん}に {箱|はこ}を {作|つく}る。|Hago una caja en manualidades.
農林|のうりん|agricultura y silvicultura|{農林|のうりん}の {仕事|しごと}に {就|つ}く。|Trabajo en agricultura y silvicultura.
房|ふさ|racimo, borla|ぶどうの {房|ふさ}を {切|き}る。|Corto un racimo de uvas.
中道|ちゅうどう|vía intermedia, centro político|{中道|ちゅうどう}の {政党|せいとう}を {選|えら}ぶ。|Elijo un partido de centro.
席上|せきじょう|en la reunión, durante el acto|{会議|かいぎ}の {席上|せきじょう}で {発言|はつげん}する。|Hablo en el transcurso de la reunión.
米価|べいか|precio del arroz|{米価|べいか}が {上|あ}がり {続|つづ}ける。|El precio del arroz sigue subiendo.
原稿用紙|げんこうようし|papel cuadriculado para redactar|{原稿用紙|げんこうようし}に {作文|さくぶん}を {書|か}く。|Escribo la redacción en papel cuadriculado.
見なし|みなし|consideración, presunción|^富士山
賞品|しょうひん|premio (objeto)|{大会|たいかい}で {賞品|しょうひん}を もらう。|Me dan un premio en el torneo.
吸い殻|すいがら|colilla|{吸い殻|すいがら}を {道|みち}に {捨|す}てるな。|No tires colillas a la calle.
成算|せいさん|posibilidades de éxito|{勝|か}つ {成算|せいさん}が ある。|Hay posibilidades de ganar.
紺屋|こうや|tintorería|{紺屋|こうや}で {布|ぬの}を {染|そ}める。|Tiñen la tela en la tintorería.
`;
