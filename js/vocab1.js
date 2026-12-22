'use strict';
// ============================================================
//  VOCABULARIO N1 (mismo formato que vocab.js; nivel 5 = N1)
// ============================================================
const VOCAB_TEXT_1 = `
@asakusa 5
下町|したまち|barrio popular tradicional|{浅草|あさくさ}は {下町|したまち}の {情緒|じょうちょ}に {溢|あふ}れている。|Asakusa rebosa el encanto de los barrios populares.
情緒|じょうちょ|encanto, atmósfera emotiva
人情|にんじょう|calor humano|{下町|したまち}には {人情|にんじょう}が {残|のこ}っている。|En los barrios populares se conserva el calor humano.
巧み|たくみ|diestro, ingenioso|{職人|しょくにん}が {巧|たく}みに {竹|たけ}を {編|あ}む。|El artesano trenza el bambú con destreza.
編む|あむ|trenzar, tejer a punto
熟練|じゅくれん|maestría, pericia|{熟練|じゅくれん}した {職人|しょくにん}の {技|わざ}|La técnica de un artesano consumado
披露|ひろう|mostrar en público|{観客|かんきゃく}に {踊|おど}りを {披露|ひろう}する。|Mostrar una danza al público.
脚本|きゃくほん|guion|{芝居|しばい}の {脚本|きゃくほん}を {書|か}く。|Escribir el guion de una obra de teatro.
芝居|しばい|obra de teatro
娘心|むすめごころ|sentimientos de una joven|{歌|うた}に {娘心|むすめごころ}を {込|こ}める。|Poner en la canción los sentimientos de una joven.
込める|こめる|poner, cargar (de sentimiento)|{心|こころ}を {込|こ}めて {歌|うた}う。|Cantar poniendo el corazón.
喝采|かっさい|ovación|{会場|かいじょう}は {喝采|かっさい}に {包|つつ}まれた。|La sala se llenó de ovaciones.
脚光|きゃっこう|atención pública, candilejas|{若|わか}い {作家|さっか}が {脚光|きゃっこう}を {浴|あ}びる。|Un joven escritor acapara la atención.
浴びる|あびる|recibir de lleno, ducharse
斬新|ざんしん|novedoso, original|{斬新|ざんしん}な {演出|えんしゅつ}が {話題|わだい}に なった。|La novedosa puesta en escena dio que hablar.
演出|えんしゅつ|puesta en escena
陳腐|ちんぷ|trillado, manido|{陳腐|ちんぷ}な {表現|ひょうげん}を {避|さ}ける。|Evitar las expresiones trilladas.
独創的|どくそうてき|original, creativo|{独創的|どくそうてき}な {作品|さくひん}を {作|つく}る。|Crear una obra original.
洞察|どうさつ|perspicacia|{鋭|するど}い {洞察|どうさつ}に {満|み}ちた {論文|ろんぶん}|Un artículo lleno de aguda perspicacia
概念|がいねん|concepto|{抽象的|ちゅうしょうてき}な {概念|がいねん}を {説明|せつめい}する。|Explicar un concepto abstracto.
抽象的|ちゅうしょうてき|abstracto
具体的|ぐたいてき|concreto|{具体的|ぐたいてき}な {例|れい}を {挙|あ}げる。|Poner ejemplos concretos.
挙げる|あげる|citar, enumerar
根拠|こんきょ|fundamento de una afirmación|{根拠|こんきょ}の ない {噂|うわさ}を {信|しん}じるな。|No creas rumores sin fundamento.
矛盾|むじゅん|contradicción|{話|はなし}の {矛盾|むじゅん}に {気|き}づく。|Darse cuenta de la contradicción de un relato.
仮説|かせつ|hipótesis|{仮説|かせつ}を {検証|けんしょう}する。|Verificar una hipótesis.
検証|けんしょう|verificación
解釈|かいしゃく|interpretación (de un texto)|この {詩|し}は {様々|さまざま}な {解釈|かいしゃく}が できる。|Este poema admite varias interpretaciones.
習得|しゅうとく|dominio, adquisición (de una habilidad)|{言語|げんご}の {習得|しゅうとく}には {時間|じかん}が かかる。|Adquirir un idioma lleva tiempo.
語彙|ごい|léxico, vocabulario|{読書|どくしょ}は {語彙|ごい}を {豊|ゆた}かに する。|La lectura enriquece el vocabulario.
流暢|りゅうちょう|fluido (al hablar)|{流暢|りゅうちょう}な {日本語|にほんご}で {挨拶|あいさつ}した。|Saludó en un japonés fluido.
錯覚|さっかく|ilusión, percepción falsa|{時間|じかん}が {止|と}まったような {錯覚|さっかく}に {陥|おちい}る。|Tener la ilusión de que el tiempo se ha detenido.
陥る|おちいる|caer en (un estado)
怠る|おこたる|descuidar, desatender|{準備|じゅんび}を {怠|おこた}って {失敗|しっぱい}した。|Fracasó por descuidar los preparativos.
励む|はげむ|dedicarse con empeño|{毎日|まいにち} {勉学|べんがく}に {励|はげ}む。|Dedicarse con empeño al estudio cada día.
勉学|べんがく|estudio (formal)
遂げる|とげる|lograr, consumar|{大|おお}きな {成長|せいちょう}を {遂|と}げた。|Logró un gran crecimiento.
成長|せいちょう|crecimiento, maduración
怯む|ひるむ|amedrentarse|{困難|こんなん}に {怯|ひる}まない。|No amedrentarse ante las dificultades.
困難|こんなん|dificultad
克服|こくふく|superación (de un obstáculo)|{弱点|じゃくてん}を {克服|こくふく}する。|Superar los puntos débiles.
弱点|じゃくてん|debilidad, flaqueza
@tokaido 5
峠|とうげ|puerto de montaña|{旅人|たびびと}は {箱根|はこね}の {峠|とうげ}を {越|こ}えた。|Los viajeros cruzaron el puerto de Hakone.
関所|せきしょ|puesto de control histórico|{箱根|はこね}には {関所|せきしょ}が {置|お}かれていた。|En Hakone había un puesto de control.
宿場|しゅくば|villa de postas|{街道|かいどう}に {沿|そ}って {宿場|しゅくば}が {栄|さか}えた。|A lo largo del camino florecieron las villas de postas.
栄える|さかえる|prosperar
飛脚|ひきゃく|mensajero a pie (época Edo)|{飛脚|ひきゃく}が {手紙|てがみ}を {運|はこ}んだ。|Los mensajeros llevaban las cartas a pie.
裾野|すその|falda de una montaña|{富士|ふじ}の {裾野|すその}に {森|もり}が {広|ひろ}がる。|En la falda del Fuji se extiende el bosque.
噴煙|ふんえん|humo volcánico|{火口|かこう}から {噴煙|ふんえん}が {上|あ}がる。|Sube humo del cráter.
火口|かこう|cráter
溶岩|ようがん|lava|{溶岩|ようがん}が {森|もり}を {埋|う}めた。|La lava sepultó el bosque.
埋める|うめる|enterrar, rellenar
地形|ちけい|relieve, topografía|{火山|かざん}が {独特|どくとく}の {地形|ちけい}を {作|つく}った。|El volcán formó un relieve peculiar.
独特|どくとく|peculiar, propio
渓谷|けいこく|garganta, cañón|{深|ふか}い {渓谷|けいこく}に {橋|はし}が {架|か}かる。|Un puente cruza la profunda garganta.
架かる|かかる|tenderse (un puente)
清流|せいりゅう|corriente de agua clara|{清流|せいりゅう}で {魚|さかな}が {泳|およ}ぐ。|Los peces nadan en la corriente cristalina.
澄む|すむ|estar límpido|{冬|ふゆ}の {空気|くうき}は {澄|す}んでいる。|El aire del invierno es límpido.
濁る|にごる|enturbiarse|{大雨|おおあめ}で {川|かわ}が {濁|にご}った。|El río se enturbió por las lluvias.
霞む|かすむ|verse borroso por la bruma|{山|やま}が {遠|とお}くに {霞|かす}んで {見|み}える。|La montaña se ve a lo lejos entre la bruma.
稲妻|いなずま|relámpago|{稲妻|いなずま}が {空|そら}を {走|はし}った。|Un relámpago recorrió el cielo.
豪雨|ごうう|aguacero torrencial|{豪雨|ごうう}で {道路|どうろ}が {寸断|すんだん}された。|El aguacero dejó la carretera cortada a tramos.
寸断|すんだん|cortado en muchos tramos
干ばつ|かんばつ|sequía|{干|かん}ばつで {稲|いね}が {枯|か}れた。|El arroz se secó por la sequía.
稲|いね|planta del arroz
棚田|たなだ|arrozal en terrazas|{斜面|しゃめん}に {棚田|たなだ}が {続|つづ}く。|En la ladera se suceden los arrozales en terrazas.
開拓|かいたく|roturación; abrir nuevos campos|{荒|あ}れた {土地|とち}を {開拓|かいたく}する。|Roturar tierras baldías.
荒れる|あれる|estar agitado; echarse a perder
過疎|かそ|despoblación|{山村|さんそん}の {過疎|かそ}が {進|すす}む。|Avanza la despoblación de las aldeas de montaña.
山村|さんそん|aldea de montaña
生態系|せいたいけい|ecosistema|{外来|がいらい}の {魚|さかな}が {生態系|せいたいけい}を {乱|みだ}す。|Los peces foráneos alteran el ecosistema.
乱す|みだす|desordenar, perturbar
汚染|おせん|contaminación|{水|みず}の {汚染|おせん}を {防|ふせ}ぐ。|Prevenir la contaminación del agua.
防ぐ|ふせぐ|prevenir, impedir
兆し|きざし|indicio, señal|{春|はる}の {兆|きざ}しが {見|み}える。|Se ven los primeros indicios de la primavera.
過酷|かこく|durísimo, extremo|{過酷|かこく}な {環境|かんきょう}で {生|い}きる。|Vivir en un entorno durísimo.
険悪|けんあく|tenso, amenazador|{険悪|けんあく}な {空|そら}を {見上|みあ}げる。|Alzar la vista a un cielo amenazador.
見上げる|みあげる|alzar la vista
辿る|たどる|seguir (un rastro, un camino)|{古|ふる}い {街道|かいどう}を {辿|たど}る。|Seguir el antiguo camino.
辿り着く|たどりつく|llegar por fin (tras penalidades)|やっと {宿|やど}に {辿|たど}り{着|つ}いた。|Por fin llegamos al alojamiento.
赴く|おもむく|encaminarse, acudir (formal)|{任地|にんち}へ {赴|おもむ}く。|Encaminarse al lugar de destino.
彷徨う|さまよう|vagar|{霧|きり}の {中|なか}を {彷徨|さまよ}う。|Vagar entre la niebla.
聳える|そびえる|alzarse, erguirse|{富士山|ふじさん}が {高|たか}く {聳|そび}えている。|El monte Fuji se yergue en lo alto.
臨む|のぞむ|dar a; afrontar|{海|うみ}に {臨|のぞ}む {宿|やど}に {泊|と}まる。|Alojarse en una posada que da al mar.
仰ぐ|あおぐ|mirar hacia arriba con reverencia|{山頂|さんちょう}を {仰|あお}ぐ。|Mirar con reverencia hacia la cumbre.
山頂|さんちょう|cumbre de una montaña
@kyoto 5
侘び寂び|わびさび|belleza de lo sencillo y lo gastado|{茶室|ちゃしつ}に {侘|わ}び{寂|さ}びを {感|かん}じる。|En la sala de té se siente el wabi-sabi.
茶室|ちゃしつ|sala de té
優雅|ゆうが|grácil, refinado|{優雅|ゆうが}な {舞|まい}に {見|み}とれる。|Quedarse embelesado con una danza grácil.
見とれる|みとれる|quedarse embelesado|{庭|にわ}の {美|うつく}しさに {見|み}とれる。|Quedarse embelesado con la belleza del jardín.
繊細|せんさい|delicado|{繊細|せんさい}な {味|あじ}を {楽|たの}しむ。|Disfrutar de un sabor delicado.
精巧|せいこう|de factura minuciosa|{精巧|せいこう}な {彫刻|ちょうこく}が {施|ほどこ}されている。|Está adornado con minuciosas esculturas.
施す|ほどこす|aplicar (adorno, tratamiento)
絢爛|けんらん|suntuoso, deslumbrante|{絢爛|けんらん}な {屏風|びょうぶ}が {飾|かざ}られている。|Hay expuesto un biombo suntuoso.
屏風|びょうぶ|biombo
漆|うるし|laca japonesa|{漆|うるし}を {塗|ぬ}った {器|うつわ}|Un recipiente lacado
宮廷|きゅうてい|corte imperial|{宮廷|きゅうてい}の {文化|ぶんか}が {花|はな}{開|ひら}いた。|Floreció la cultura cortesana.
貴重品|きちょうひん|objetos de valor|{貴重品|きちょうひん}は {金庫|きんこ}に {入|い}れて ください。|Guarde los objetos de valor en la caja fuerte.
金庫|きんこ|caja fuerte
遺跡|いせき|yacimiento, ruinas históricas|{地下|ちか}から {遺跡|いせき}が {見|み}つかった。|Se halló un yacimiento bajo tierra.
発掘|はっくつ|excavación arqueológica|{都|みやこ}の {跡|あと}を {発掘|はっくつ}する。|Excavar los restos de la antigua capital.
跡|あと|huella, restos
都|みやこ|capital antigua
遷都|せんと|traslado de la capital|{七九四年|ななひゃくきゅうじゅうよねん}に {京都|きょうと}へ {遷都|せんと}した。|En 794 se trasladó la capital a Kioto.
幕府|ばくふ|sogunato|{幕府|ばくふ}が {江戸|えど}に {開|ひら}かれた。|El sogunato se estableció en Edo.
将軍|しょうぐん|sogún; general|{将軍|しょうぐん}が {寺|てら}を {建|た}てた。|El sogún mandó construir un templo.
権力|けんりょく|poder|{権力|けんりょく}を {握|にぎ}る。|Hacerse con el poder.
握る|にぎる|agarrar, empuñar
衰える|おとろえる|decaer, debilitarse|{貴族|きぞく}の {力|ちから}が {衰|おとろ}えた。|El poder de la nobleza decayó.
滅亡|めつぼう|caída, extinción (de un clan, un país)|{一族|いちぞく}は {滅亡|めつぼう}した。|El clan se extinguió.
一族|いちぞく|clan, linaje
流派|りゅうは|escuela (de un arte)|{茶道|さどう}には {多|おお}くの {流派|りゅうは}が ある。|En la ceremonia del té hay muchas escuelas.
弟子|でし|discípulo|{弟子|でし}に {技|わざ}を {伝|つた}える。|Transmitir la técnica a un discípulo.
極める|きわめる|llevar a la perfección|{芸|げい}の {道|みち}を {極|きわ}める。|Llevar un arte a la perfección.
慣習|かんしゅう|usos y costumbres|{古|ふる}い {慣習|かんしゅう}に {従|したが}う。|Seguir los usos antiguos.
戒める|いましめる|amonestar, advertir|{師匠|ししょう}が {弟子|でし}を {戒|いまし}める。|El maestro amonesta al discípulo.
師匠|ししょう|maestro (de un arte)
悟る|さとる|comprender, alcanzar la iluminación|{僧|そう}は {世|よ}の {無常|むじょう}を {悟|さと}った。|El monje comprendió la impermanencia del mundo.
無常|むじょう|impermanencia
煩悩|ぼんのう|deseos mundanos (budismo)|{鐘|かね}の {音|おと}が {煩悩|ぼんのう}を {払|はら}う。|El son de la campana disipa los deseos mundanos.
鐘|かね|campana de templo
慈悲|じひ|compasión, misericordia|{仏|ほとけ}の {慈悲|じひ}に {縋|すが}る。|Aferrarse a la misericordia de Buda.
仏|ほとけ|Buda
縋る|すがる|aferrarse
敬虔|けいけん|devoto, piadoso|{敬虔|けいけん}な {祈|いの}りを {捧|ささ}げる。|Ofrecer una oración devota.
捧げる|ささげる|ofrecer, dedicar
佇む|たたずむ|quedarse de pie, inmóvil|{竹林|ちくりん}に {一人|ひとり} {佇|たたず}む。|Quedarse de pie, a solas, en el bosque de bambú.
竹林|ちくりん|bosque de bambú
儚い|はかない|efímero|{桜|さくら}の {命|いのち}は {儚|はかな}い。|La vida del cerezo es efímera.
艶やか|あでやか|encantador, seductor|{舞妓|まいこ}の {艶|あで}やかな {姿|すがた}|La encantadora figura de una maiko
姿|すがた|figura, aspecto
舞妓|まいこ|maiko, aprendiza de geisha
@osaka 5
商人|しょうにん|comerciante, mercader|{大阪|おおさか}は {商人|しょうにん}の {町|まち}として {栄|さか}えた。|Osaka prosperó como ciudad de mercaderes.
創業|そうぎょう|fundación de un negocio|この {店|みせ}は {明治|めいじ}に {創業|そうぎょう}した。|Esta tienda se fundó en la era Meiji.
倒産|とうさん|quiebra|{不況|ふきょう}で {会社|かいしゃ}が {倒産|とうさん}した。|La empresa quebró por la recesión.
不況|ふきょう|recesión económica
景気|けいき|situación económica|{景気|けいき}が {回復|かいふく}する {兆|きざ}しが ある。|Hay indicios de que la economía se recupera.
融資|ゆうし|financiación, préstamo|{銀行|ぎんこう}から {融資|ゆうし}を {受|う}ける。|Recibir un préstamo del banco.
負債|ふさい|deuda, pasivo|{多額|たがく}の {負債|ふさい}を {抱|かか}える。|Cargar con una enorme deuda.
多額|たがく|gran suma
抱える|かかえる|llevar en brazos; cargar con
赤字|あかじ|déficit, números rojos|{今月|こんげつ}も {赤字|あかじ}だ。|Este mes también hay números rojos.
黒字|くろじ|superávit|{三年|さんねん}ぶりに {黒字|くろじ}に なった。|Hubo superávit por primera vez en tres años.
収支|しゅうし|ingresos y gastos|{毎月|まいつき}の {収支|しゅうし}を {計算|けいさん}する。|Calcular los ingresos y gastos de cada mes.
投資|とうし|inversión|{新|あたら}しい {事業|じぎょう}に {投資|とうし}する。|Invertir en un nuevo negocio.
事業|じぎょう|proyecto empresarial
株式|かぶしき|acciones (bolsa)|{株式|かぶしき}の {価格|かかく}が {下落|げらく}した。|Cayó el precio de las acciones.
下落|げらく|caída (de precios)
高騰|こうとう|subida brusca (de precios)|{野菜|やさい}の {価格|かかく}が {高騰|こうとう}する。|Se dispara el precio de la verdura.
独占|どくせん|monopolio|{市場|しじょう}を {独占|どくせん}する。|Monopolizar el mercado.
競争|きょうそう|competencia, rivalidad|{激|はげ}しい {競争|きょうそう}を {勝|か}ち{抜|ぬ}く。|Imponerse en una dura competencia.
妥協|だきょう|transigencia, ceder|{品質|ひんしつ}には {妥協|だきょう}しない。|No transigir en la calidad.
交わす|かわす|intercambiar (palabras, saludos)|{店主|てんしゅ}と {言葉|ことば}を {交|か}わす。|Cruzar unas palabras con el tendero.
店主|てんしゅ|dueño de una tienda
愛想|あいそう|trato afable|あの {店主|てんしゅ}は {愛想|あいそう}が いい。|Ese tendero tiene un trato muy afable.
気さく|きさく|campechano, llano|{気|き}さくに {話|はな}し{掛|か}ける。|Dirigirse a alguien con llaneza.
お節介|おせっかい|entrometido|{近所|きんじょ}の お{節介|せっかい}な おばさん|La vecina entrometida
辛抱|しんぼう|paciencia, aguante|もう {少|すこ}しの {辛抱|しんぼう}だ。|Solo hay que aguantar un poco más.
頑固|がんこ|terco, obstinado|{頑固|がんこ}な {料理人|りょうりにん}が {味|あじ}を {守|まも}る。|Un cocinero terco mantiene el sabor de siempre.
料理人|りょうりにん|cocinero profesional
大胆|だいたん|audaz|{大胆|だいたん}な {値引|ねび}きで {客|きゃく}を {集|あつ}める。|Atraer clientes con rebajas audaces.
値引き|ねびき|rebaja
皮肉|ひにく|ironía, sarcasmo|{皮肉|ひにく}を {言|い}われて {黙|だま}った。|Se calló al oír el sarcasmo.
黙る|だまる|callarse
風刺|ふうし|sátira|{社会|しゃかい}を {風刺|ふうし}した {漫才|まんざい}|Un número cómico que satiriza la sociedad
機転|きてん|agudeza, reflejos mentales|{機転|きてん}を {利|き}かせて {答|こた}える。|Responder con agudeza.
醍醐味|だいごみ|el verdadero placer de algo|{食|た}べ{歩|ある}きは {旅|たび}の {醍醐味|だいごみ}だ。|Ir probando comida es el verdadero placer de viajar.
出汁|だし|caldo base japonés|{昆布|こんぶ}で {出汁|だし}を {取|と}る。|Hacer caldo con alga kombu.
昆布|こんぶ|alga kombu
下ごしらえ|したごしらえ|preparativos (de cocina)|{朝|あさ}から {下|した}ごしらえを する。|Hacer los preparativos desde la mañana.
香ばしい|こうばしい|de aroma tostado|ソースの {香|こう}ばしい {匂|にお}いが {漂|ただよ}う。|Flota el aroma tostado de la salsa.
食感|しょっかん|textura (al comer)|{蛸|たこ}の {食感|しょっかん}を {楽|たの}しむ。|Disfrutar de la textura del pulpo.
堪能|たんのう|disfrutar plenamente|{本場|ほんば}の {味|あじ}を {堪能|たんのう}する。|Disfrutar plenamente del sabor original.
本場|ほんば|lugar de origen, cuna
貪る|むさぼる|devorar, codiciar|{夢中|むちゅう}で {貪|むさぼ}るように {食|た}べた。|Comió absorto, como devorando.
夢中|むちゅう|absorto, entusiasmado
雑踏|ざっとう|gentío|{雑踏|ざっとう}の {中|なか}で {友|とも}だちを {見失|みうしな}った。|Perdí de vista a mi amigo entre el gentío.
見失う|みうしなう|perder de vista
喧騒|けんそう|bullicio, estruendo|{町|まち}の {喧騒|けんそう}から {離|はな}れる。|Alejarse del bullicio de la ciudad.
@hiroshima 5
惨状|さんじょう|estado atroz|{町|まち}の {惨状|さんじょう}を {目|め}に した。|Contempló el estado atroz de la ciudad.
悲惨|ひさん|trágico, espantoso|{悲惨|ひさん}な {歴史|れきし}を {忘|わす}れない。|No olvidar una historia trágica.
被爆者|ひばくしゃ|superviviente de la bomba atómica|{被爆者|ひばくしゃ}の {証言|しょうげん}を {聞|き}く。|Escuchar el testimonio de los supervivientes de la bomba.
壊滅|かいめつ|aniquilación|{町|まち}は {一瞬|いっしゅん}で {壊滅|かいめつ}した。|La ciudad quedó aniquilada en un instante.
一瞬|いっしゅん|un instante
閃光|せんこう|destello|{閃光|せんこう}が {空|そら}を {覆|おお}った。|Un destello cubrió el cielo.
焼け跡|やけあと|terreno arrasado por el fuego|{焼|や}け{跡|あと}に {草|くさ}が {生|は}えた。|En el terreno arrasado brotó la hierba.
瓦礫|がれき|escombros|{瓦礫|がれき}の {中|なか}から {人|ひと}を {救|すく}う。|Rescatar a personas de entre los escombros.
後遺症|こういしょう|secuelas|{長|なが}く {後遺症|こういしょう}に {苦|くる}しむ。|Padecer secuelas durante mucho tiempo.
苦しむ|くるしむ|padecer, sufrir|{多|おお}くの {人|ひと}が {病気|びょうき}に {苦|くる}しんだ。|Mucha gente padeció enfermedades.
弔う|とむらう|velar, honrar a los muertos|{死者|ししゃ}を {弔|とむら}う。|Honrar a los muertos.
死者|ししゃ|los muertos
慰霊碑|いれいひ|cenotafio|{慰霊碑|いれいひ}に {花|はな}を {捧|ささ}げる。|Ofrecer flores ante el cenotafio.
黙祷|もくとう|oración en silencio|{八時|はちじ}{十五分|じゅうごふん}に {黙祷|もくとう}する。|A las ocho y cuarto se guarda silencio y se ora.
冥福|めいふく|descanso eterno|{犠牲者|ぎせいしゃ}の {冥福|めいふく}を {祈|いの}る。|Orar por el descanso eterno de las víctimas.
犠牲者|ぎせいしゃ|víctima
廃絶|はいぜつ|abolición|{核兵器|かくへいき}の {廃絶|はいぜつ}を {求|もと}める。|Exigir la abolición de las armas nucleares.
求める|もとめる|pedir, buscar, exigir
軍縮|ぐんしゅく|desarme|{軍縮|ぐんしゅく}の {会議|かいぎ}が {開|ひら}かれる。|Se celebra una conferencia de desarme.
紛争|ふんそう|conflicto armado|{各地|かくち}で {紛争|ふんそう}が {続|つづ}いている。|Continúan los conflictos en muchos lugares.
各地|かくち|diversos lugares
侵略|しんりゃく|invasión|{侵略|しんりゃく}は {許|ゆる}されない。|La invasión no es admisible.
弾圧|だんあつ|represión|{政府|せいふ}が {運動|うんどう}を {弾圧|だんあつ}した。|El gobierno reprimió el movimiento.
差別|さべつ|discriminación|{差別|さべつ}の ない {社会|しゃかい}を {築|きず}く。|Construir una sociedad sin discriminación.
築く|きずく|construir, forjar
偏見|へんけん|prejuicio|{偏見|へんけん}を {捨|す}てる。|Abandonar los prejuicios.
捨てる|すてる|tirar, abandonar
妨げる|さまたげる|obstaculizar|{発展|はってん}を {妨|さまた}げる {要因|よういん}|Un factor que obstaculiza el desarrollo
要因|よういん|factor
促す|うながす|instar, fomentar|{対話|たいわ}を {促|うなが}す。|Fomentar el diálogo.
対話|たいわ|diálogo
和解|わかい|reconciliación|{両国|りょうこく}は {和解|わかい}した。|Ambos países se reconciliaron.
両国|りょうこく|ambos países
共存|きょうぞん|coexistencia|{異|こと}なる {文化|ぶんか}が {共存|きょうぞん}する。|Culturas distintas coexisten.
異なる|ことなる|diferir, ser distinto
寛容|かんよう|tolerante|{他人|たにん}に {寛容|かんよう}に なる。|Volverse tolerante con los demás.
他人|たにん|otra persona, extraño
絆|きずな|vínculo, lazo|{家族|かぞく}の {絆|きずな}が {深|ふか}まる。|Se estrechan los lazos familiares.
教訓|きょうくん|lección, moraleja|{歴史|れきし}から {教訓|きょうくん}を {得|え}る。|Extraer una lección de la historia.
風化|ふうか|desgaste; olvido con el tiempo|{記憶|きおく}の {風化|ふうか}を {防|ふせ}ぐ。|Impedir que la memoria se desvanezca.
語り継ぐ|かたりつぐ|transmitir oralmente a la posteridad|{体験|たいけん}を {次|つぎ}の {世代|せだい}に {語|かた}り{継|つ}ぐ。|Transmitir lo vivido a la próxima generación.
刻々|こっこく|a cada momento|{状況|じょうきょう}は {刻々|こっこく}と {変|か}わる。|La situación cambia a cada momento.
志|こころざし|aspiración, propósito firme|{平和|へいわ}への {志|こころざし}を {持|も}つ。|Tener un firme propósito de paz.
担う|になう|llevar sobre los hombros, asumir|{若者|わかもの}が {未来|みらい}を {担|にな}う。|Los jóvenes llevan el futuro sobre sus hombros.
若者|わかもの|los jóvenes
遂行|すいこう|ejecución (de una misión)|{任務|にんむ}を {遂行|すいこう}する。|Cumplir una misión.
任務|にんむ|misión, cometido
是正|ぜせい|corrección, rectificación|{格差|かくさ}を {是正|ぜせい}する。|Corregir la desigualdad.
格差|かくさ|desigualdad, brecha
@miyajima 5
神域|しんいき|recinto sagrado|{島|しま}{全体|ぜんたい}が {神域|しんいき}と されている。|Toda la isla se considera recinto sagrado.
全体|ぜんたい|totalidad, conjunto
朱色|しゅいろ|bermellón|{朱色|しゅいろ}の {鳥居|とりい}が {海|うみ}に {映|は}える。|El torii bermellón resalta sobre el mar.
社|やしろ|santuario (literario)|{森|もり}の {奥|おく}に {小|ちい}さな {社|やしろ}が ある。|En lo hondo del bosque hay un pequeño santuario.
祀る|まつる|venerar, consagrar (a un dios)|{海|うみ}の {女神|めがみ}を {祀|まつ}る。|Venerar a las diosas del mar.
女神|めがみ|diosa
祭典|さいてん|gran festividad|{夏|なつ}に {船|ふね}の {祭典|さいてん}が {行|おこな}われる。|En verano se celebra una gran fiesta de barcos.
雅楽|ががく|música cortesana antigua|{社殿|しゃでん}で {雅楽|ががく}が {奏|かな}でられる。|En el santuario se interpreta música cortesana.
奏でる|かなでる|tocar (música)
厳粛|げんしゅく|solemne, grave|{厳粛|げんしゅく}な {空気|くうき}に {包|つつ}まれる。|Quedar envuelto en un aire solemne.
満潮時|まんちょうじ|momento de pleamar|{満潮時|まんちょうじ}には {社殿|しゃでん}が {海|うみ}に {浮|う}かぶ。|Con la pleamar el santuario flota sobre el mar.
浸る|ひたる|sumergirse, empaparse de|{旅|たび}の {余韻|よいん}に {浸|ひた}る。|Dejarse llevar por el eco del viaje.
余韻|よいん|eco, sensación que perdura
波打ち際|なみうちぎわ|rompiente, orilla del agua|{波打|なみう}ち{際|ぎわ}を {歩|ある}く。|Caminar por donde rompen las olas.
潮風|しおかぜ|brisa marina|{潮風|しおかぜ}が {頬|ほお}を {撫|な}でる。|La brisa marina acaricia las mejillas.
頬|ほお|mejilla
凪|なぎ|calma del mar|{朝|あさ}の {凪|なぎ}の {海|うみ}は {鏡|かがみ}のようだ。|El mar en calma de la mañana parece un espejo.
渦|うず|remolino|{海峡|かいきょう}で {渦|うず}が {巻|ま}く。|En el estrecho se forman remolinos.
巻く|まく|enrollar, arremolinarse
入り江|いりえ|cala, ensenada|{静|しず}かな {入|い}り{江|え}に {船|ふね}が {泊|と}まる。|Un barco fondea en una cala tranquila.
群島|ぐんとう|archipiélago|{瀬戸内海|せとないかい}に {群島|ぐんとう}が {広|ひろ}がる。|En el mar Interior se extiende un archipiélago.
沿岸|えんがん|litoral|{沿岸|えんがん}の {漁村|ぎょそん}を {巡|めぐ}る。|Recorrer los pueblos pesqueros del litoral.
漁村|ぎょそん|pueblo pesquero
巡る|めぐる|recorrer, dar la vuelta por
黄昏|たそがれ|crepúsculo|{黄昏|たそがれ}の {海|うみ}を {眺|なが}める。|Contemplar el mar al crepúsculo.
暁|あかつき|alba (literario)|{暁|あかつき}の {空|そら}が {赤|あか}く {染|そ}まる。|El cielo del alba se tiñe de rojo.
染まる|そまる|teñirse|{夕日|ゆうひ}で {海|うみ}が {赤|あか}く {染|そ}まる。|El mar se tiñe de rojo con el sol poniente.
夕闇|ゆうやみ|penumbra del anochecer|{夕闇|ゆうやみ}が {島|しま}を {包|つつ}む。|La penumbra envuelve la isla.
仄か|ほのか|tenue, leve|{仄|ほの}かな {明|あ}かりが {灯|とも}る。|Se enciende una luz tenue.
灯る|ともる|encenderse (una luz)
煌めく|きらめく|centellear|{波|なみ}が {月明|つきあ}かりに {煌|きら}めく。|Las olas centellean a la luz de la luna.
月明かり|つきあかり|luz de la luna
鮮明|せんめい|nítido|{記憶|きおく}は {今|いま}も {鮮明|せんめい}だ。|El recuerdo sigue siendo nítido.
壮観|そうかん|vista imponente|{山|やま}の {上|うえ}からの {壮観|そうかん}に {息|いき}を {呑|の}む。|La imponente vista desde el monte corta la respiración.
圧倒|あっとう|abrumar|{自然|しぜん}の {力|ちから}に {圧倒|あっとう}される。|Quedar abrumado por la fuerza de la naturaleza.
魅了|みりょう|fascinar|{美|うつく}しさに {魅了|みりょう}される。|Quedar fascinado por la belleza.
惹かれる|ひかれる|sentirse atraído|{島|しま}の {魅力|みりょく}に {惹|ひ}かれる。|Sentirse atraído por el encanto de la isla.
魅力|みりょく|atractivo
郷愁|きょうしゅう|nostalgia, añoranza de la tierra|{船|ふね}の {汽笛|きてき}が {郷愁|きょうしゅう}を {誘|さそ}う。|La sirena del barco despierta la nostalgia.
汽笛|きてき|silbato, sirena de barco
誘う|さそう|invitar, provocar
故郷|ふるさと|tierra natal|{故郷|ふるさと}の {海|うみ}を {思|おも}い{出|だ}す。|Recordar el mar de la tierra natal.
名残|なごり|vestigio; pena de separarse|{名残|なごり}を {惜|お}しみながら {島|しま}を {去|さ}る。|Dejar la isla con pena.
惜しむ|おしむ|lamentar, escatimar
去る|さる|marcharse, dejar atrás
感慨|かんがい|honda emoción|{旅|たび}を {終|お}えて {感慨|かんがい}に {耽|ふけ}る。|Entregarse a la emoción al terminar el viaje.
耽る|ふける|abstraerse, entregarse a
成就|じょうじゅ|cumplimiento (de un deseo)|{願|ねが}いが {成就|じょうじゅ}した。|El deseo se cumplió.
報われる|むくわれる|verse recompensado|{長年|ながねん}の {努力|どりょく}が {報|むく}われた。|El esfuerzo de tantos años se vio recompensado.
長年|ながねん|largos años
節目|ふしめ|punto de inflexión, hito|{人生|じんせい}の {節目|ふしめ}を {迎|むか}える。|Llegar a un punto de inflexión en la vida.
人生|じんせい|la vida (humana)
歩む|あゆむ|andar (camino vital)|{自分|じぶん}の {道|みち}を {歩|あゆ}む。|Andar el propio camino.
託す|たくす|confiar, encomendar|{手紙|てがみ}に {思|おも}いを {託|たく}す。|Confiar los sentimientos a una carta.
`;
