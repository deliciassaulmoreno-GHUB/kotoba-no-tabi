'use strict';
// ============================================================
//  KANJI N5 a N1
//  @nivel (1 = N5, 2 = N4, 3 = N3, 4 = N2, 5 = N1)
//  kanji|on|kun|significado   (el punto separa el okurigana: た.べる)
//  La región y las palabras de ejemplo salen solas del vocabulario.
// ============================================================
const KANJI_TEXT = `
@1
一|イチ|ひと.つ|uno
二|ニ|ふた.つ|dos
三|サン|みっ.つ|tres
四|シ|よん, よっ.つ|cuatro
五|ゴ|いつ.つ|cinco
六|ロク|むっ.つ|seis
七|シチ|なな.つ|siete
八|ハチ|やっ.つ|ocho
九|キュウ, ク|ここの.つ|nueve
十|ジュウ|とお|diez
百|ヒャク||cien
千|セン|ち|mil
万|マン||diez mil
円|エン|まる.い|yen; círculo
日|ニチ, ジツ|ひ|sol, día
月|ゲツ, ガツ|つき|luna, mes
火|カ|ひ|fuego
水|スイ|みず|agua
木|モク|き|árbol, madera
金|キン|かね|oro, dinero
土|ド|つち|tierra, suelo
年|ネン|とし|año
時|ジ|とき|hora, tiempo
分|フン, ブン|わ.かる|minuto; dividir, entender
半|ハン||mitad
今|コン|いま|ahora
前|ゼン|まえ|delante, antes
後|ゴ|うし.ろ, あと|detrás, después
午|ゴ||mediodía
毎|マイ||cada
週|シュウ||semana
何|カ|なに, なん|qué
人|ジン, ニン|ひと|persona
男|ダン|おとこ|hombre
女|ジョ|おんな|mujer
子|シ|こ|niño, hijo
父|フ|ちち|padre
母|ボ|はは|madre
友|ユウ|とも|amigo
先|セン|さき|previo, punta
生|セイ|い.きる, う.まれる|vida, nacer
学|ガク|まな.ぶ|estudio, aprender
校|コウ||escuela
名|メイ|な|nombre
私|シ|わたし|yo; privado
本|ホン|もと|libro; origen
語|ゴ|かた.る|idioma, palabra
読|ドク|よ.む|leer
書|ショ|か.く|escribir
話|ワ|はな.す|hablar
聞|ブン|き.く|escuchar, preguntar
言|ゲン|い.う|decir
見|ケン|み.る|ver
行|コウ|い.く|ir
来|ライ|く.る|venir
出|シュツ|で.る, だ.す|salir
入|ニュウ|はい.る, い.れる|entrar
立|リツ|た.つ|estar de pie
休|キュウ|やす.む|descansar
食|ショク|た.べる|comer
飲|イン|の.む|beber
買|バイ|か.う|comprar
上|ジョウ|うえ|arriba
下|カ, ゲ|した|abajo
中|チュウ|なか|dentro, medio
外|ガイ|そと|fuera
左|サ|ひだり|izquierda
右|ウ, ユウ|みぎ|derecha
東|トウ|ひがし|este
西|セイ, サイ|にし|oeste
南|ナン|みなみ|sur
北|ホク|きた|norte
国|コク|くに|país
大|ダイ, タイ|おお.きい|grande
小|ショウ|ちい.さい|pequeño
高|コウ|たか.い|alto, caro
安|アン|やす.い|barato; tranquilidad
新|シン|あたら.しい|nuevo
古|コ|ふる.い|viejo, antiguo
長|チョウ|なが.い|largo; jefe
多|タ|おお.い|numeroso
少|ショウ|すこ.し, すく.ない|poco
白|ハク|しろ.い|blanco
赤|セキ|あか.い|rojo
青|セイ|あお.い|azul
黒|コク|くろ.い|negro
山|サン|やま|montaña
川|セン|かわ|río
天|テン|あめ|cielo (celestial)
気|キ||energía, espíritu
雨|ウ|あめ|lluvia
花|カ|はな|flor
魚|ギョ|さかな|pez
空|クウ|そら, から|cielo (firmamento), vacío
車|シャ|くるま|coche, rueda
電|デン||electricidad
駅|エキ||estación (de tren)
道|ドウ|みち|camino
店|テン|みせ|tienda
会|カイ|あ.う|encontrarse, reunión
社|シャ|やしろ|empresa; santuario
手|シュ|て|mano
足|ソク|あし, た.りる|pie; bastar
目|モク|め|ojo
耳|ジ|みみ|oreja
口|コウ|くち|boca
@2
朝|チョウ|あさ|mañana (parte del día)
昼|チュウ|ひる|mediodía, día
夜|ヤ|よる|noche
夕|セキ|ゆう|atardecer
春|シュン|はる|primavera
夏|カ|なつ|verano
秋|シュウ|あき|otoño
冬|トウ|ふゆ|invierno
家|カ|いえ|casa, hogar
族|ゾク||clan, familia
兄|ケイ, キョウ|あに|hermano mayor
弟|テイ, ダイ|おとうと|hermano menor
姉|シ|あね|hermana mayor
妹|マイ|いもうと|hermana menor
親|シン|おや|padres; íntimo
犬|ケン|いぬ|perro
牛|ギュウ|うし|vaca
馬|バ|うま|caballo
鳥|チョウ|とり|pájaro
肉|ニク||carne
野|ヤ|の|campo, llanura
菜|サイ|な|verdura
茶|チャ, サ||té
飯|ハン|めし|arroz cocido, comida
料|リョウ||materiales; tarifa
理|リ||razón, lógica
味|ミ|あじ|sabor
色|ショク|いろ|color
音|オン|おと|sonido
楽|ガク, ラク|たの.しい|música; disfrute
歌|カ|うた|canción
声|セイ|こえ|voz
絵|カイ, エ||dibujo
映|エイ|うつ.る|reflejar, proyectar
画|ガ, カク||imagen, trazo
写|シャ|うつ.す|copiar, fotografiar
真|シン|ま|verdad
字|ジ||letra, carácter
文|ブン|ふみ|texto, frase
英|エイ||inglés; brillante
漢|カン||China (dinastía Han)
紙|シ|かみ|papel
質|シツ||calidad, naturaleza
問|モン|と.う|preguntar, cuestión
題|ダイ||tema, título
答|トウ|こた.える|responder
教|キョウ|おし.える|enseñar
習|シュウ|なら.う|aprender (de alguien)
勉|ベン||esfuerzo
強|キョウ|つよ.い|fuerte
弱|ジャク|よわ.い|débil
研|ケン|と.ぐ|pulir
究|キュウ|きわ.める|investigar a fondo
試|シ|ため.す|probar
験|ケン||prueba, verificación
図|ズ, ト||mapa, diagrama
館|カン||edificio público
室|シツ||sala
院|イン||institución
病|ビョウ|やまい|enfermedad
医|イ||medicina
者|シャ|もの|persona que hace algo
薬|ヤク|くすり|medicamento
銀|ギン||plata
場|ジョウ|ば|lugar
所|ショ|ところ|sitio
町|チョウ|まち|barrio, ciudad pequeña
市|シ|いち|ciudad; mercado
村|ソン|むら|aldea
京|キョウ, ケイ|みやこ|capital
都|ト|みやこ|metrópoli
地|チ, ジ||terreno
海|カイ|うみ|mar
池|チ|いけ|estanque
森|シン|もり|bosque
林|リン|はやし|arboleda
石|セキ|いし|piedra
風|フウ|かぜ|viento
雪|セツ|ゆき|nieve
星|セイ|ほし|estrella
光|コウ|ひか.る|luz, brillar
晴|セイ|は.れる|despejado
暑|ショ|あつ.い|caluroso
寒|カン|さむ.い|frío
近|キン|ちか.い|cercano
遠|エン|とお.い|lejano
早|ソウ|はや.い|temprano
速|ソク|はや.い|rápido
重|ジュウ|おも.い|pesado
軽|ケイ|かる.い|ligero
太|タイ|ふと.い|grueso
短|タン|みじか.い|corto
明|メイ|あか.るい|claro, luminoso
暗|アン|くら.い|oscuro
正|セイ|ただ.しい|correcto
悪|アク|わる.い|malo
同|ドウ|おな.じ|mismo
思|シ|おも.う|pensar, sentir
考|コウ|かんが.える|reflexionar
知|チ|し.る|saber
使|シ|つか.う|usar
作|サク|つく.る|hacer, fabricar
待|タイ|ま.つ|esperar
持|ジ|も.つ|sostener, tener
始|シ|はじ.まる|empezar
終|シュウ|お.わる|terminar
開|カイ|あ.ける, ひら.く|abrir
閉|ヘイ|し.める, と.じる|cerrar
歩|ホ|ある.く|caminar
走|ソウ|はし.る|correr
止|シ|と.まる|detenerse
起|キ|お.きる|levantarse
着|チャク|き.る, つ.く|ponerse ropa; llegar
乗|ジョウ|の.る|montar, subir a un vehículo
帰|キ|かえ.る|regresar
送|ソウ|おく.る|enviar
働|ドウ|はたら.く|trabajar
借|シャク|か.りる|tomar prestado
貸|タイ|か.す|prestar
売|バイ|う.る|vender
切|セツ|き.る|cortar
洗|セン|あら.う|lavar
住|ジュウ|す.む|residir
集|シュウ|あつ.まる|reunir
運|ウン|はこ.ぶ|transportar; suerte
転|テン|ころ.ぶ|girar, caer rodando
動|ドウ|うご.く|moverse
泳|エイ|およ.ぐ|nadar
旅|リョ|たび|viaje
船|セン|ふね|barco
自|ジ|みずか.ら|uno mismo
度|ド||grado, vez
回|カイ|まわ.る|vuelta, vez
頭|トウ|あたま|cabeza
顔|ガン|かお|cara
心|シン|こころ|corazón, mente
体|タイ|からだ|cuerpo
服|フク||ropa
世|セ, セイ|よ|mundo, época
界|カイ||ámbito, límite
有|ユウ|あ.る|existir, poseer
不|フ||no, in- (negación)
事|ジ|こと|asunto
仕|シ|つか.える|servir
物|ブツ|もの|cosa
品|ヒン|しな|artículo
意|イ||intención, sentido
注|チュウ|そそ.ぐ|verter; atención
特|トク||especial
別|ベツ|わか.れる|separar, distinto
@3
職|ショク||empleo, oficio
芸|ゲイ||arte, habilidad artística
術|ジュツ||técnica
才|サイ||talento; años de edad
能|ノウ||capacidad
客|キャク||cliente, invitado
舞|ブ|ま.う|danza
台|ダイ, タイ||plataforma, soporte
参|サン|まい.る|participar; ir (humilde)
加|カ|くわ.える|añadir
民|ミン|たみ|pueblo, gente
通|ツウ|とお.る, かよ.う|pasar por, circular
単|タン||simple, único
表|ヒョウ|おもて, あらわ.す|superficie, expresar; tabla
現|ゲン|あらわ.れる|aparecer, actual
章|ショウ||capítulo, sección
識|シキ||conocimiento, discernir
育|イク|そだ.つ|criar, crecer
標|ヒョウ||señal, marca
努|ド|つと.める|esforzarse
力|リョク, リキ|ちから|fuerza
成|セイ|な.る|convertirse, lograr
功|コウ||mérito, logro
失|シツ|うしな.う|perder
敗|ハイ|やぶ.れる|ser derrotado
信|シン||creer, confianza
記|キ|しる.す|anotar
憶|オク||recordar
解|カイ|と.く|resolver, desatar
想|ソウ||idea, concepto
像|ゾウ||estatua, imagen
相|ソウ, ショウ|あい|mutuo; aspecto
談|ダン||charla
指|シ|ゆび, さ.す|dedo; señalar
示|ジ|しめ.す|mostrar
許|キョ|ゆる.す|permitir
可|カ||posible, aceptable
禁|キン||prohibir
無|ム|な.い|nada, sin
受|ジュ|う.ける|recibir
付|フ|つ.ける|adherir, pegar
申|シン|もう.す|decir (humilde)
込||こ.む|meterse, estar lleno
認|ニン|みと.める|reconocer, admitir
陽|ヨウ||sol, positivo
球|キュウ|たま|esfera, pelota
環|カン||anillo, ciclo
境|キョウ|さかい|frontera
温|オン|あたた.かい|templado (al tacto)
種|シュ|たね|semilla; tipo
農|ノウ||agricultura
業|ギョウ|わざ|negocio, industria
広|コウ|ひろ.い|amplio
景|ケイ||escena, vista
方|ホウ|かた|dirección; manera
向|コウ|む.く|orientarse hacia
反|ハン||contra, opuesto
対|タイ||frente a, oposición
進|シン|すす.む|avanzar
確|カク|たし.か|seguro, certeza
登|ト, トウ|のぼ.る|escalar
疲|ヒ|つか.れる|cansarse
最|サイ|もっと.も|el más, máximo
宿|シュク|やど|alojamiento
迷|メイ|まよ.う|perderse, dudar
避|ヒ|さ.ける|evitar
越|エツ|こ.える|traspasar, cruzar
離|リ|はな.れる|separarse, alejarse
激|ゲキ|はげ.しい|intenso
仏|ブツ|ほとけ|Buda
宗|シュウ||secta, religión
代|ダイ|か.わる|generación; sustituir
紀|キ||era, crónica
残|ザン|のこ.る|quedar, permanecer
城|ジョウ|しろ|castillo
王|オウ||rey
命|メイ|いのち|vida, orden
令|レイ||mandato
貴|キ||noble, valioso
描|ビョウ|えが.く|dibujar, retratar
布|フ|ぬの|tela
具|グ||utensilio
材|ザイ||material
造|ゾウ|つく.る|construir, elaborar
根|コン|ね|raíz
積|セキ|つ.む|acumular
柱|チュウ|はしら|columna
支|シ|ささ.える|sostener
階|カイ||piso, planta
段|ダン||escalón, nivel
関|カン||relación, barrera
内|ナイ|うち|interior
側|ソク|がわ|lado
央|オウ||centro
周|シュウ|まわ.り|alrededor, perímetro
香|コウ|かお.り|aroma
伝|デン|つた.える|transmitir
説|セツ|と.く|teoría, explicar
幸|コウ|しあわ.せ|felicidad
感|カン||sensación, emoción
謝|シャ|あやま.る|agradecer; disculparse
尊|ソン||respetar, venerar
敬|ケイ|うやま.う|reverenciar, honrar
平|ヘイ, ビョウ|たい.ら|plano, igualado
等|トウ|ひと.しい|igual; etcétera
落|ラク|お.ちる|caer
眠|ミン|ねむ.る|sueño, dormir
隠|イン|かく.れる|esconder
枯|コ|か.れる|marchitarse
細|サイ|ほそ.い, こま.かい|fino, menudo
商|ショウ||comercio
価|カ|あたい|valor, precio
格|カク||rango, norma
税|ゼイ||impuesto
給|キュウ||suministrar, sueldo
財|ザイ||riqueza
産|サン|う.む|producir, dar a luz
告|コク|つ.げる|anunciar
流|リュウ|なが.れる|corriente, fluir
営|エイ|いとな.む|gestionar
満|マン|み.ちる|llenar, pleno
員|イン||miembro
欲|ヨク|ほ.しい|deseo
油|ユ|あぶら|aceite
粉|フン|こな|polvo, harina
混|コン|ま.ぜる|mezclar
腹|フク|はら|vientre
減|ゲン|へ.る|disminuir
増|ゾウ|ふ.える|aumentar
観|カン||observar
笑|ショウ|わら.う|reír
性|セイ||sexo, naturaleza de algo
仲|チュウ|なか|relación entre personas
情|ジョウ|なさ.け|sentimiento
交|コウ|まじ.わる|cruzarse, intercambiar
換|カン|か.える|reemplazar
配|ハイ|くば.る|repartir
包|ホウ|つつ.む|envolver
得|トク|え.る|obtener
苦|ク|くる.しい, にが.い|sufrimiento; amargo
爆|バク||explosión
弾|ダン|たま|bala
害|ガイ||daño
破|ハ|やぶ.る|romper, rasgar
死|シ|し.ぬ|muerte
亡|ボウ|な.くなる|fallecer
息|ソク|いき|aliento
涙|ルイ|なみだ|lágrima
悲|ヒ|かな.しい|triste
希|キ||raro; desear
望|ボウ|のぞ.む|esperar, anhelar
協|キョウ||cooperar
責|セキ|せ.める|culpar, responsabilidad
任|ニン|まか.せる|encargar
利|リ||beneficio, ventaja
法|ホウ||ley, método
律|リツ||reglamento
政|セイ||política, gobernar
府|フ||prefectura, sede de gobierno
選|セン|えら.ぶ|elegir
統|トウ||unificar
決|ケツ|き.める|decidir
演|エン||actuar, interpretar
報|ホウ||informar, noticia
件|ケン||caso, asunto concreto
状|ジョウ||estado, condición
況|キョウ||situación
影|エイ|かげ|sombra
響|キョウ|ひび.く|resonar
結|ケツ|むす.ぶ|atar, unir
果|カ|は.たす|fruto, resultado
的|テキ|まと|blanco, objetivo
機|キ||máquina; ocasión
械|カイ||aparato
発|ハツ||salir, emitir
展|テン||desplegar
資|シ||recursos
若|ジャク|わか.い|joven
差|サ|さ.す|diferencia
点|テン||punto
移|イ|うつ.る|trasladar
燃|ネン|も.える|arder
争|ソウ|あらそ.う|conflicto
救|キュウ|すく.う|salvar
沖|チュウ|おき|mar adentro
砂|サ|すな|arena
底|テイ|そこ|fondo
漁|リョウ, ギョ||pesca
往|オウ||ir (a un destino)
復|フク||volver, repetir
刻|コク|きざ.む|tallar; instante
泊|ハク|と.まる|pernoctar
滞|タイ||estancarse
在|ザイ|あ.る|existir, hallarse
印|イン|しるし|sello, marca
象|ショウ, ゾウ||fenómeno; elefante
議|ギ||deliberar
角|カク|つの, かど|cuerno; esquina
追|ツイ|お.う|perseguir
逃|トウ|に.げる|huir
枝|シ|えだ|rama
消|ショウ|き.える, け.す|apagar, borrar
過|カ|す.ごす|pasar, exceder
鮮|セン|あざ.やか|fresco, vívido
再|サイ|ふたた.び|de nuevo
突|トツ|つ.く|embestir, clavar
然|ゼン||así, en ese estado
次|ジ|つぎ|siguiente
第|ダイ||número de orden
永|エイ|なが.い|eterno
@4
工|コウ, ク||obra, manufactura
彫|チョウ|ほ.る|esculpir
技|ギ|わざ|destreza
優|ユウ|すぐ.れる, やさ.しい|superior; amable
評|ヒョウ||evaluar, criticar
判|ハン||juzgar; sello personal
批|ヒ||criticar
厳|ゲン|きび.しい|severo
講|コウ||disertar, dar clase
義|ギ||deber, justicia
席|セキ||asiento
欠|ケツ|か.ける|faltar, carecer
論|ロン||argumento, teoría
提|テイ||presentar, proponer
課|カ||lección, sección
基|キ|もと|base, fundamento
礎|ソ|いしずえ|piedra angular
応|オウ|こた.える|responder a, corresponder
用|ヨウ|もち.いる|uso
要|ヨウ|い.る|necesario, esencial
約|ヤク||acuerdo; aproximadamente
比|ヒ|くら.べる|comparar
較|カク||contrastar
徴|チョウ||rasgo, indicio
傾|ケイ|かたむ.く|inclinarse
専|セン|もっぱ.ら|exclusivo
門|モン|かど|puerta, portal
訓|クン||instruir; lectura japonesa
練|レン|ね.る|ejercitar, amasar
備|ビ|そな.える|prever, equipar
熱|ネツ|あつ.い|calor, fiebre
秀|シュウ|ひい.でる|sobresalir
率|リツ, ソツ|ひき.いる|proporción; liderar
直|チョク|なお.す|directo; reparar
返|ヘン|かえ.す|devolver
握|アク|にぎ.る|agarrar
雑|ザツ||mezclado, tosco
難|ナン|むずか.しい|difícil; calamidad
策|サク||plan, estrategia
域|イキ||zona, límites
層|ソウ||capa, estrato
賛|サン||aprobar, elogiar
抱|ホウ|だ.く|abrazar
励|レイ|はげ.む|animar, aplicarse
催|サイ|もよお.す|organizar (un acto)
候|コウ||clima, síntoma; candidato
変|ヘン|か.わる|cambiar, extraño
化|カ|ば.ける|transformarse
測|ソク|はか.る|medir
災|サイ|わざわ.い|desastre
洪|コウ||inundación
津|シン|つ|puerto, vado
波|ハ|なみ|ola
脈|ミャク||pulso, vena
斜|シャ|なな.め|oblicuo
面|メン|おも|cara, superficie
泉|セン|いずみ|manantial
奥|オウ|おく|fondo, interior
滝||たき|cascada
耕|コウ|たがや.す|labrar
収|シュウ|おさ.める|recaudar, ingresar
穫|カク||cosechar
肥|ヒ|こ.える|fértil, engordar
源|ゲン|みなもと|origen, fuente
震|シン|ふる.える|temblar
計|ケイ|はか.る|calcular, plan
路|ロ|じ|ruta
街|ガイ|まち|avenida, zona urbana
程|テイ|ほど|grado, medida
経|ケイ|へ.る, た.つ|transcurrir, gestionar
由|ユ, ユウ|よし|motivo, procedencia
故|コ|ゆえ|causa; difunto
障|ショウ|さわ.る|obstáculo
補|ホ|おぎな.う|suplir, complementar
助|ジョ|たす.ける|auxiliar
装|ソウ|よそお.う|vestir, equipar
整|セイ|ととの.える|poner en orden
慎|シン|つつし.む|prudencia
断|ダン|ことわ.る, た.つ|cortar, rechazar
挑|チョウ|いど.む|desafiar
戦|セン|たたか.う|guerra, combatir
達|タツ||alcanzar; plural de personas
引|イン|ひ.く|tirar, arrastrar
崩|ホウ|くず.れる|derrumbarse
凍|トウ|こお.る|congelar
溶|ヨウ|と.ける|derretir, disolver
鋭|エイ|するど.い|afilado
皇|コウ, オウ||emperador
居|キョ|い.る|estar, habitar
武|ブ||militar, marcial
士|シ||guerrero, caballero
儀|ギ||rito, protocolo
式|シキ||ceremonia; fórmula
仰|コウ, ギョウ|あお.ぐ|mirar hacia arriba, venerar
修|シュウ, シュ|おさ.める|perfeccionarse, reparar
供|キョウ|そな.える, とも|ofrecer; acompañante
宝|ホウ|たから|tesoro
定|テイ|さだ.める|fijar, determinar
保|ホ|たも.つ|mantener
護|ゴ||proteger
存|ゾン, ソン||existir, conservar
並|ヘイ|なら.ぶ|ponerse en fila
建|ケン|た.てる|edificar
築|チク|きず.く|construir, erigir
構|コウ|かま.える|estructura, disponer
塔|トウ||torre, pagoda
飾|ショク|かざ.る|decorar
織|ショク|お.る|tejer
陶|トウ||cerámica
器|キ|うつわ|recipiente; aparato
和|ワ|やわ.らぐ|armonía; japonés
洋|ヨウ||océano; occidental
竹|チク|たけ|bambú
抜|バツ|ぬ.く|extraer, omitir
覆|フク|おお.う|cubrir, volcar
静|セイ|しず.か|tranquilo
精|セイ||espíritu, refinado
神|シン, ジン|かみ|dios
礼|レイ||cortesía, gratitud
素|ソ, ス||elemento, simple
朴|ボク||sencillo, natural
華|カ|はな|esplendor; China
著|チョ|いちじる.しい|notable; escribir (un libro)
継|ケイ|つ.ぐ|heredar, suceder
途|ト||camino, medio
絶|ゼツ|た.える|cesar, extinguir
企|キ|くわだ.てる|proyectar, tramar
就|シュウ|つ.く|ocupar un puesto
契|ケイ|ちぎ.る|pacto, juramento
取|シュ|と.る|tomar, coger
益|エキ||ganancia, provecho
損|ソン|そこ.なう|pérdida, perjudicar
庫|コ||almacén
需|ジュ||demanda
費|ヒ|つい.やす|gasto
節|セツ|ふし|nudo, temporada; moderación
請|セイ|う.ける|solicitar
求|キュウ|もと.める|pedir, buscar
領|リョウ||dominio, territorio
割|カツ|わ.る|dividir, partir
券|ケン||billete, vale
偽|ギ|にせ|falso
調|チョウ|しら.べる|investigar; tono
順|ジュン||orden, secuencia
薄|ハク|うす.い|delgado, tenue
濃|ノウ|こ.い|denso, intenso
愉|ユ||placer, alegría
快|カイ|こころよ.い|agradable
困|コン|こま.る|estar en apuros
値|チ|ね, あたい|precio, mérito
稼|カ|かせ.ぐ|ganarse el sueldo
賑||にぎ.わう|bullicio
原|ゲン|はら|original; pradera
核|カク||núcleo
兵|ヘイ||soldado
放|ホウ|はな.す|soltar, emitir
射|シャ|い.る|disparar
線|セン||línea
軍|グン||ejército
隊|タイ||tropa, equipo
攻|コウ|せ.める|atacar
撃|ゲキ|う.つ|golpear, disparar con fuerza
降|コウ|お.りる, ふ.る|bajar; llover
伏|フク|ふ.せる|postrarse
条|ジョウ||artículo, cláusula
盟|メイ||alianza
憲|ケン||constitución
権|ケン||derecho, autoridad
主|シュ|おも, ぬし|principal, dueño
張|チョウ|は.る|tensar, extender
渉|ショウ||negociar, vadear
証|ショウ||demostrar
拠|キョ, コ||apoyarse en, fundamento
録|ロク||grabar, registrar
査|サ||inspeccionar
遺|イ||legar, dejar atrás
負|フ|ま.ける, お.う|perder; cargar con
傷|ショウ|きず|herida
治|チ, ジ|なお.る|curar, gobernar
療|リョウ||terapia
看|カン||vigilar, cuidar
患|カン|わずら.う|padecer
症|ショウ||síntoma, dolencia
健|ケン|すこ.やか|saludable
康|コウ||paz, bienestar
労|ロウ||labor, fatiga
勇|ユウ|いさ.む|valiente
貢|コウ|みつ.ぐ|tributo
献|ケン||dedicar, ofrendar
寄|キ|よ.る|acercarse, donar
募|ボ|つの.る|reclutar, recaudar
設|セツ|もう.ける|instalar, establecer
製|セイ||fabricar
輸|ユ||transporte de mercancías
償|ショウ|つぐな.う|compensar
罪|ザイ|つみ|delito
滅|メツ|ほろ.びる|perecer
繰||く.る|devanar, repetir
峡|キョウ||garganta, estrecho
湾|ワン||bahía
航|コウ||navegar
港|コウ|みなと|puerto
賃|チン||tarifa, alquiler
灯|トウ|ひ|lámpara, luz
盛|セイ|も.る, さか.ん|próspero; amontonar
養|ヨウ|やしな.う|mantener, nutrir
殖|ショク|ふ.える|multiplicarse
察|サツ||percibir, inferir
植|ショク|う.える|plantar
態|タイ||actitud, estado
群|グン|む.れ|grupo, rebaño
飼|シ|か.う|criar animales
袋|タイ|ふくろ|bolsa
没|ボツ||hundirse, desaparecer
殿|デン|との|palacio; señor
塗|ト|ぬ.る|pintar, untar
腐|フ|くさ.る|pudrirse
丈|ジョウ|たけ|estatura, longitud
夫|フ|おっと|marido
幻|ゲン|まぼろし|ilusión, fantasma
壮|ソウ||grandioso, vigoroso
余|ヨ|あま.る|sobrar
裕|ユウ||abundancia, holgura
予|ヨ||de antemano
延|エン|の.びる|prolongar
期|キ||período, plazo
振|シン|ふ.る|agitar
吹|スイ|ふ.く|soplar
穏|オン|おだ.やか|apacible
@5
緒|ショ, チョ|お|cordel; comienzo
巧|コウ|たく.み|destreza, ingenio
編|ヘン|あ.む|trenzar, compilar
熟|ジュク|う.れる|madurar
披|ヒ||abrir, revelar
露|ロ|つゆ|rocío; al descubierto
脚|キャク|あし|pierna, pata
芝||しば|césped
娘|ジョウ|むすめ|hija, muchacha
浴|ヨク|あ.びる|bañarse
斬|ザン|き.る|cortar con espada
陳|チン||exponer, declarar
独|ドク|ひと.り|solo, independiente
創|ソウ|つく.る|crear
洞|ドウ|ほら|cueva
概|ガイ||en general, aproximado
念|ネン||pensamiento, deseo
抽|チュウ||extraer
挙|キョ|あ.げる|alzar, enumerar
矛|ム|ほこ|lanza
盾|ジュン|たて|escudo
仮|カ|かり|provisional
検|ケン||examinar
釈|シャク||explicar, liberar
彙|イ||recopilación, léxico
錯|サク||confundirse, mezclar
覚|カク|おぼ.える, さ.める|recordar; percibir, despertar
陥|カン|おちい.る|caer en, hundirse
怠|タイ|おこた.る|holgazanear, descuidar
遂|スイ|と.げる|llevar a término
克|コク||vencer, dominar
峠||とうげ|puerto de montaña
栄|エイ|さか.える|prosperidad, gloria
飛|ヒ|と.ぶ|volar
裾||すそ|bajo de la ropa, falda de monte
噴|フン|ふ.く|brotar con fuerza
煙|エン|けむり|humo
岩|ガン|いわ|roca
埋|マイ|う.める|enterrar
形|ケイ|かたち|forma
渓|ケイ||arroyo de montaña
谷|コク|たに|valle
架|カ|か.ける|tender (un puente)
清|セイ|きよ.い|puro, limpio
澄|チョウ|す.む|límpido
濁|ダク|にご.る|turbio
霞||かす.む|bruma
稲|トウ|いね|planta de arroz
妻|サイ|つま|esposa
豪|ゴウ||magnífico, potente
寸|スン||medida pequeña
干|カン|ほ.す|secar
棚||たな|estante
拓|タク||abrir terreno
荒|コウ|あ.れる|agitado, salvaje
疎|ソ|うと.い|escaso, distante
系|ケイ||sistema, linaje
乱|ラン|みだ.れる|desorden, revuelta
汚|オ|きたな.い, よご.す|sucio
染|セン|そ.める|teñir
防|ボウ|ふせ.ぐ|defender, prevenir
兆|チョウ|きざ.し|presagio; billón
酷|コク|ひど.い|cruel
険|ケン|けわ.しい|escarpado, arriesgado
赴|フ|おもむ.く|acudir a un destino
臨|リン|のぞ.む|estar frente a
頂|チョウ|いただ.く|cima; recibir (humilde)
寂|ジャク|さび.しい|soledad, quietud
雅|ガ|みやび|elegancia
繊|セン||fibra, fino
施|シ, セ|ほどこ.す|aplicar, dar limosna
屏|ビョウ||mampara
漆|シツ|うるし|laca
宮|キュウ|みや|palacio, santuario
廷|テイ||corte, tribunal
跡|セキ|あと|huella
掘|クツ|ほ.る|cavar
遷|セン||trasladar de sede
幕|マク, バク||telón, cortina
将|ショウ||general militar; futuro
衰|スイ|おとろ.える|decaer
派|ハ||facción, escuela
極|キョク|きわ.める|extremo, polo
慣|カン|な.れる|acostumbrarse
戒|カイ|いまし.める|advertencia, precepto
師|シ||maestro
悟|ゴ|さと.る|iluminación
常|ジョウ|つね|habitual, constante
煩|ハン, ボン|わずら.う|molestia
悩|ノウ|なや.む|preocuparse
鐘|ショウ|かね|campana
慈|ジ|いつく.しむ|misericordia
捧|ホウ|ささ.げる|ofrendar
艶|エン|つや, あで.やか|lustre, seducción
姿|シ|すがた|figura, apariencia
倒|トウ|たお.れる|desplomarse
融|ユウ||fundir; financiar
債|サイ||deuda
額|ガク|ひたい|importe; frente
投|トウ|な.げる|lanzar
株||かぶ|acción de bolsa; cepa
騰|トウ||subir de golpe (precios)
占|セン|し.める, うらな.う|ocupar; adivinar
競|キョウ|きそ.う|competir
妥|ダ||apropiado, conciliar
愛|アイ||amor
介|カイ||mediar
辛|シン|から.い, つら.い|picante; penoso
頑|ガン||obstinado
固|コ|かた.い|sólido, firme
胆|タン||vesícula biliar; agallas
皮|ヒ|かわ|piel, corteza
黙|モク|だま.る|callar
刺|シ|さ.す|pinchar
汁|ジュウ|しる|jugo, caldo
堪|カン, タン|た.える|soportar
貪|ドン|むさぼ.る|codicia
夢|ム|ゆめ|sueño (al dormir)
踏|トウ|ふ.む|pisar
騒|ソウ|さわ.ぐ|alboroto
惨|サン|みじ.め|atroz, miserable
被|ヒ|こうむ.る|sufrir (un daño)
壊|カイ|こわ.す|destrozar
瞬|シュン|またた.く|parpadeo, instante
閃|セン|ひらめ.く|destello
焼|ショウ|や.く|quemar, asar
瓦|ガ|かわら|teja
弔|チョウ|とむら.う|condolencia
慰|イ|なぐさ.める|consolar
霊|レイ|たま|alma, espíritu de un muerto
碑|ヒ||monumento de piedra, lápida
冥|メイ||más allá, tinieblas
福|フク||buena fortuna
犠|ギ||sacrificio
牲|セイ||animal ofrendado
廃|ハイ|すた.れる|abolir, en desuso
縮|シュク|ちぢ.む|encoger
紛|フン|まぎ.れる|confundirse, enredo
各|カク|おのおの|cada uno
侵|シン|おか.す|invadir
略|リャク||abreviar; estratagema
圧|アツ||presión
偏|ヘン|かたよ.る|parcial, sesgado
捨|シャ|す.てる|tirar, abandonar
妨|ボウ|さまた.げる|estorbar
因|イン|よ.る|causa, origen
促|ソク|うなが.す|instar, apremiar
両|リョウ||ambos
共|キョウ|とも|juntos, en común
異|イ|こと.なる|diferente
寛|カン||generoso, tolerante
容|ヨウ||contenido; admitir
他|タ|ほか|otro
絆||きずな|vínculo, lazo
志|シ|こころざし|voluntad, propósito
担|タン|にな.う|cargar al hombro, asumir
務|ム|つと.める|cumplir una función
是|ゼ||lo justo, lo correcto
全|ゼン|すべ.て|todo, completo
朱|シュ||bermellón
祀|シ|まつ.る|consagrar a un dios
祭|サイ|まつ.り|festividad
典|テン||texto clásico; ceremonia
奏|ソウ|かな.でる|interpretar música
粛|シュク||solemne, contenido
潮|チョウ|しお|marea
浸|シン|ひた.る|empapar
韻|イン||rima, resonancia
打|ダ|う.つ|golpear
際|サイ|きわ|borde; ocasión
頬||ほお|mejilla
渦|カ|うず|remolino
巻|カン|ま.く|enrollar; tomo
江|コウ|え|ensenada, gran río
島|トウ|しま|isla
沿|エン|そ.う|ir a lo largo de
岸|ガン|きし|orilla
巡|ジュン|めぐ.る|recorrer
黄|コウ, オウ|き|amarillo
暁|ギョウ|あかつき|alba
闇||やみ|oscuridad total
煌|コウ|きら.めく|centelleo
魅|ミ||hechizar, atraer
了|リョウ||concluir, comprender
惹|ジャク|ひ.かれる|cautivar
郷|キョウ|さと|tierra natal
愁|シュウ|うれ.い|melancolía
汽|キ||vapor
笛|テキ|ふえ|flauta, silbato
誘|ユウ|さそ.う|invitar, tentar
惜|セキ|お.しい|lamentable, valioso
去|キョ|さ.る|marcharse, pasado
慨|ガイ||lamentarse, emocionarse
託|タク||encomendar
麓|ロク|ふもと|pie de una montaña
遮|シャ|さえぎ.る|interceptar, tapar
趣|シュ|おもむき|gusto, encanto
粋|スイ|いき|chic; pureza
舗|ホ||tienda; pavimentar
禍|カ|わざわい|calamidad
墟|キョ||ruinas
悼|トウ|いた.む|llorar a un difunto
誓|セイ|ちか.う|jurar
秘|ヒ|ひ.める|secreto
崇|スウ|あが.める|adorar, reverenciar
漂|ヒョウ|ただよ.う|flotar a la deriva
荘|ソウ||majestuoso; villa
滑|カツ|すべ.る, なめ.らか|resbalar, liso
庶|ショ||común, del pueblo
`;
