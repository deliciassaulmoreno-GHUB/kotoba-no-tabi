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
@2
以|イ|もっ.て|a partir de
屋|オク|や|tienda, casa, tejado
間|カン, ケン|ま, あいだ|intervalo, espacio
急|キュウ|いそ.ぎ, いそ.ぐ|prisa, urgente
区|ク||distrito
県|ケン||prefectura
元|ゲン, ガン|もと|origen
好|コウ|この.む|gustar
合|ゴウ, カッ|あい, あ.わす|juntar, encajar
首|シュ|くび|cuello
低|テイ|ひく.い, ひく.める|bajo
田|デン|た|arrozal
堂|ドウ||salón, edificio público
便|ビン, ベン|たよ.り|comodidad; correo
曜|ヨウ||día de la semana
@3
案|アン||idea, plan
位|イ|くらい|rango, posición
依|イ||depender de
囲|イ|かこ.む, かこ.う|rodear
委|イ|ゆだ.ねる|encomendar, delegar
易|イ, エキ|やさ.しい, やす.い|fácil; adivinación
衣|イ|ころも|vestimenta
違|イ|ちが.い, ちが.う|diferir
宇|ウ||cielo, universo
羽|ウ|はね, わ|pluma, ala
雲|ウン|くも|nube
園|エン|その|jardín, parque
塩|エン|しお|sal
押|オウ|お.し, お.さえる|empujar
横|オウ|よこ|lado, horizontal
欧|オウ||Europa
億|オク||cien millones
科|カ||asignatura, sección
河|カ|かわ|río grande
荷|カ|に|carga, equipaje
改|カイ|あらた.める, あらた.まる|reformar
貝||かい|concha, molusco
拡|カク||ampliar
革|カク|かわ|cuero; renovar
活|カツ||vida, actividad
刊|カン||publicar
完|カン||completo
官|カン||funcionario, gobierno
管|カン|くだ|tubo; administrar
簡|カン||sencillo
丸|ガン|まる, まる.める|redondo
含|ガン|ふく.む, ふく.める|contener
願|ガン|ねが.う|deseo, ruego
危|キ|あぶ.ない, あや.うい|peligro
喜|キ|よろこ.ばす, よろこ.ぶ|alegrarse
季|キ||estación del año
規|キ||norma, regla
疑|ギ|うたが.う|dudar
逆|ギャク|さか.さ, さか.らう|inverso
久|キュウ|ひさ.しい|largo tiempo
泣|キュウ|な.く|llorar
級|キュウ||grado, clase
旧|キュウ||antiguo, anterior
巨|キョ||gigante
恐|キョウ|おそ.れる, おそ.ろしい|temer
橋|キョウ|はし|puente
局|キョク||oficina
曲|キョク|ま.がる, ま.げる|curva; melodía
勤|キン|つと.める|trabajar, empleo
均|キン||uniforme, igual
君|クン|きみ|tú; señor
係|ケイ|かかり, かか.わる|encargado, relación
型|ケイ|かた|molde, modelo
恵|エ, ケイ|めぐ.む, めぐ.み|favor, bendición
警|ケイ||advertir
迎|ゲイ|むか.える|recibir (a alguien)
劇|ゲキ||drama, teatro
血|ケツ|ち|sangre
限|ゲン|かぎ.り, かぎ.る|límite
個|コ||unidad, individuo
呼|コ|よ.ぶ|llamar
戸|コ|と|puerta (de casa)
湖|コ|みずうみ|lago
雇|コ|やと.う|emplear
互|ゴ|たが.い|mutuo
公|コウ|おおやけ|público
効|コウ|き.く|efecto
厚|コウ|あつ.い|grueso (plano)
更|コウ|さら.に, ふ.ける|además; renovar
号|ゴウ||número, señal
骨|コツ|ほね|hueso
婚|コン||matrimonio
座|ザ|すわ.る|sentarse; asiento
採|サイ|と.る|recolectar, adoptar
歳|サイ||años de edad
済|サイ|す.まない, す.ます|terminar, saldar
坂|ハン|さか|cuesta
昨|サク||ayer, pasado
刷|サツ|す.る|imprimir
札|サツ|ふだ|billete, tarjeta
殺|サツ|ころ.す|matar
皿||さら|plato
散|サン|ち.らす, ち.らかす|esparcir
算|サン||calcular
司|シ|つかさど.る|dirigir, administrar
史|シ||crónica, historia
糸|シ|いと|hilo
誌|シ||revista
歯|シ|は|diente
似|ジ|に.る|parecerse
児|ジ, ニ|こ|niño pequeño
寺|ジ|てら|templo budista
辞|ジ|や.める|palabra; dimitir
実|ジツ, シツ|み, みの.る|realidad; fruto
守|シュ|まも.り, まも.る|proteger, guardar
酒|シュ|さけ|alcohol, sake
授|ジュ|さず.ける, さず.かる|conceder, instruir
州|シュウ||provincia, estado
拾|シュウ|ひろ.う|recoger
祝|シュク|いわ.う|celebrar
述|ジュツ|の.べる|exponer, relatar
準|ジュン|じゅん.じる, じゅん.ずる|nivel, conforme
処|ショ||tratar, disponer
初|ショ|はつ, はじ.め|primera vez
署|ショ||comisaría, firmar
諸|ショ||varios
除|ジ, ジョ|のぞ.く|excluir, quitar
勝|ショウ|か.つ, まさ.る|ganar
招|ショウ|まね.く|invitar
昇|ショウ|のぼ.る|ascender
照|ショウ|て.らす, て.れる|iluminar
省|ショウ, セイ|かえり.みる, はぶ.く|ministerio; omitir
紹|ショウ||presentar
賞|ショウ||premio
触|ショク|ふ.れる, さわ.る|tocar
伸|シン|の.びる, の.ばす|estirar
深|シン|ふか.い, ふか.まる|profundo
臣|シン, ジン||súbdito, ministro
身|シン|み|cuerpo, uno mismo
針|シン|はり|aguja
数|ス, スウ|かず, かぞ.える|número, contar
制|セイ||sistema, control
勢|セイ|いきお.い|fuerza, ímpetu
昔||むかし|antaño
績|セキ||logro; hilar
接|セツ||contactar, unir
折|セツ|おり, お.る|doblar, romper
浅|セン|あさ.い|poco profundo
善|ゼン||bien, bondad
組|ソ|くみ, く.む|grupo; ensamblar
捜|ソウ|さが.す|rastrear, buscar
総|ソウ||total, conjunto
草|ソウ|くさ|hierba
臓|ゾウ||víscera
蔵|ゾウ, ソウ|くら|almacén, bodega
則|ソク||ley, regla
束|ソク|たば, たば.ねる|haz, manojo
続|ゾク|つづ.く, つづ.ける|continuar
卒|ソツ||graduarse
孫|ソン|まご|nieto
帯|タイ|おび, お.びる|faja, zona
替|タイ|か.える, か.え|reemplazar, relevar
退|タイ|しりぞ.く, の.ける|retroceder
宅|タク||vivienda
探|タン|さぐ.る, さが.す|buscar
炭|タン|すみ|carbón
団|ダン||grupo, asociación
置|チ|お.く|poner, colocar
遅|チ|おく.れる, おく.らす|tarde, lento
虫|チュウ|むし|insecto
駐|チュウ||estacionar
超|チョウ|こ.える, こ.す|sobrepasar
痛|ツウ|いた.い, いた.む|dolor
停|テイ||parar, detener
庭|テイ|にわ|jardín (de casa)
適|テキ||adecuado
鉄|テツ||hierro
徒|ト|あだ|a pie; discípulo
渡|ト|わた.る, わた.す|cruzar; entregar
党|トウ||partido político
湯|トウ|ゆ|agua caliente
当|トウ|あ.たる, あ.たり|acertar, corresponder
童|ドウ||niño
届||とど.ける, とど.く|entregar, llegar
脳|ノウ||cerebro
背|ハイ|せ, そむ.く|espalda
倍|バイ||doble
麦|バク|むぎ|trigo, cebada
箱||はこ|caja
畑||はたけ|campo de cultivo
板|ハン, バン|いた|tabla
版|ハン||edición, plancha
犯|ハン|おか.す|cometer un delito
般|ハン||general, clase
販|ハン||vender (comercio)
番|バン||turno, número de orden
否|ヒ|いな|negar
彼|ヒ|かれ, かの|él
非|ヒ||no, in-
美|ビ|うつく.しい|belleza
鼻|ビ|はな|nariz
必|ヒツ|かなら.ず|sin falta
筆|ヒツ|ふで|pincel
秒|ビョウ||segundo (tiempo)
婦|フ||señora, mujer casada
富|フ|と.む, とみ|riqueza, abundar
普|フ||universal, corriente
浮|フ|う.かれる, う.かぶ|flotar
部|ブ||sección, parte
副|フク||secundario, vice-
幅|フク|はば|anchura
複|フク||duplicado, compuesto
払|フツ|はら.い, はら.う|pagar
米|ベイ, マイ|こめ|arroz (grano)
辺|ヘン|あた.り|alrededores, borde
捕|ホ|と.らえる, と.らわれる|capturar
暮|ボ|く.らす, く.れる|vivir; anochecer
暴|ボウ|あば.れる|violento
貿|ボウ||comerciar
枚|マイ||hoja (contador)
末|マツ|すえ|final, extremo
未|ミ|ま.だ, ひつじ|aún no
鳴|メイ|な.く, な.る|sonar, piar
毛|モウ|け|pelo
戻|レイ|もど.す, もど.る|volver, devolver
役|ヤク, エキ||papel, servicio
遊|ユ, ユウ|あそ.ぶ, あそ.ばす|jugar
郵|ユウ||correo postal
与|ヨ|あた.える|dar, otorgar
預|ヨ|あず.かる, あず.ける|depositar
様|ヨウ|さま|manera; señor/a (cortés)
葉|ヨウ|は|hoja
頼|ライ|たの.む, たの.もしい|pedir, confiar
絡|ラク|から.む, から.まる|enlazar
裏|リ|うら|reverso
陸|リク||tierra firme
留|リュウ, ル|と.まる, とど.める|quedarse, retener
良|リョウ|よ.い|bueno
量|リョウ|はか.る|cantidad
緑|リョク|みどり|verde
輪|リン|わ|rueda, anillo
類|ルイ||clase, especie
例|レイ|たと.える|ejemplo
冷|レイ|ひ.や, ひ.ややか|frío (al tacto)
齢|レイ|よわい|edad
歴|レキ||transcurso, historial
連|レン|つ.れる, つら.なる|llevar consigo, serie
@4
偉|イ|えら.い|grandioso, admirable
胃|イ||estómago
井|ショウ, セイ|い|pozo
茨||いばら|espino
衛|エ, エイ||defender
液|エキ||líquido
援|エン||auxilio
岡||おか|colina (en nombres)
俺||おれ|yo (informal)
菓|カ||dulce, pastel
貨|カ||mercancía, moneda
我|ガ|わ.が, われ|yo, uno mismo
芽|ガ|め|brote
賀|ガ||felicitar
灰|カイ|はい|ceniza
皆|カイ|みな|todos
閣|カク||torre; gabinete
潟||かた|laguna, marisma
乾|カン|かわ.く, かわ.かす|secarse
幹|カン|みき|tronco
汗|カン|あせ|sudor
甘|カン|あま.える, あま.い|dulce (sabor)
監|カン||supervisar
韓|カン||Corea
岐|キ||bifurcación
机|キ|つくえ|escritorio
旗|キ|はた|bandera
祈|キ|いの.る|rezar
喫|キツ||tomar, fumar
詰|キツ|つ.める, つ.まる|llenar, apretar
吸|キュウ|す.う|aspirar
弓|キュウ|ゆみ|arco (arma)
叫|キョウ|さけ.ぶ|gritar
挟|キョウ|はさ.む|poner entre
狭|キョウ|せま.い, せば.める|estrecho
胸|キョウ|むね|pecho
興|コウ, キョウ|おこ.す|interés; prosperar
鏡|キョウ|かがみ|espejo
玉|ギョク|たま|joya, bola
筋|キン|すじ|músculo, fibra
偶|グウ||pareja; casual
隅|グウ|すみ|rincón
靴|カ|くつ|zapato
熊||くま|oso
郡|グン||distrito rural
径|ケイ||sendero, diámetro
肩|ケン|かた|hombro
賢|ケン|かしこ.い|sabio, listo
軒|ケン|のき|alero; casa (contador)
鍵|ケン|かぎ|llave
御|ゴ, ギョ|お|prefijo honorífico
誤|ゴ|あやま.る|errar
喉|コウ|のど|garganta
硬|コウ|かた.い|duro
紅|コウ, ク|くれない|carmesí
肯|コウ||asentir
郊|コウ||afueras
鉱|コウ||mineral
腰|ヨウ|こし|cintura
頃||ころ|época, momento
佐|サ||ayudar, asistir
裁|サイ|た.つ, さば.く|juzgar; cortar tela
阪|ハン||cuesta (Ōsaka)
咲||さ.く|florecer
崎||さき|cabo, saliente
埼||さい|cabo (Saitama)
冊|サツ, サク||tomo, libro (contador)
伺|シ|うかが.う|preguntar, visitar (humilde)
氏|シ||apellido, clan
脂|シ|あぶら|grasa
視|シ||mirar, vista
詞|シ||palabra, letra
詩|シ||poesía
滋|ジ, シ||nutritivo
鹿||しか|ciervo
湿|シツ|しめ.る|húmedo
舟|シュウ||barca
衆|シュウ, シュ||multitud
従|ジュウ, ジュ|したが.う, したが.える|seguir, obedecer
柔|ジュウ, ニュウ|やわ.らか, やわ.らかい|blando
純|ジュン||puro
召|ショウ|め.す|llamar (honorífico), tomar
唱|ショウ|とな.える|recitar, cantar
床|ショウ|とこ, ゆか|suelo, lecho
昭|ショウ||luminoso (era Shōwa)
松|ショウ|まつ|pino
畳|ジョウ|たたみ, たた.む|tatami; plegar
蒸|ジョウ|む.す|cocer al vapor
拭|ショク|ぬぐ.う, ふ.く|limpiar con paño
寝|シン|ね.かす, ね.る|dormir, acostarse
審|シン||examinar, juzgar
推|スイ|お.す|deducir, recomendar
姓|セイ, ショウ||nombre de familia
宣|セン||proclamar
祖|ソ||antepasado
訴|ソ|うった.える|demandar, apelar
双|ソウ||par, gemelo
倉|ソウ|くら|depósito, granero
掃|ソウ|は.く|barrer
操|ソウ|あやつ.る, みさお|manejar
巣|ソウ|す, す.くう|nido
燥|ソウ||reseco
窓|ソウ|まど|ventana
憎|ゾウ|にく.む, にく.い|odiar
贈|ゾウ, ソウ|おく.る|regalar
袖||そで|manga
沢|タク|さわ|ciénaga; abundancia
濯|タク||lavar (ropa)
誰||だれ|quién
暖|ダン|あたた.かい, あたた.まる|cálido
恥|チ|はじ, は.じる|vergüenza
畜|チク||ganado
宙|チュウ||espacio, aire
貯|チョ||ahorrar
丁|チョウ, チ||manzana (de calles), exacto
帳|チョウ||cuaderno, cortina
庁|チョウ||oficina gubernamental
腸|チョウ||intestino
沈|チン|しず.む, しず.める|hundirse
珍|チン|めずら.しい|raro, curioso
爪||つめ|uña
泥|デイ, デ|どろ|barro
滴|テキ|しずく|gota
怒|ド|おこ.る|ira
刀|トウ|かたな|espada, sable
盗|トウ|ぬす.む, ぬす.み|robar
筒|トウ|つつ|cilindro, tubo
到|トウ||llegar, alcanzar
藤|トウ|ふじ|glicinia
討|トウ|う.つ|atacar; debatir
豆|トウ, ズ|まめ|legumbre
銅|ドウ||cobre
徳|トク||virtud
毒|ドク||veneno
栃||とち|castaño de Indias
曇|ドン|くも.る|nublado
鈍|ドン|にぶ.い, にぶ.る|romo, torpe
奈|ナ||Nara (fonético)
鍋||なべ|olla
縄|ジョウ|なわ|cuerda
軟|ナン|やわ.らか, やわ.らかい|flexible, blando
乳|ニュウ|ちち|leche
猫|ビョウ|ねこ|gato
拝|ハイ|おが.む|venerar
杯|ハイ|さかずき|copa
梅|バイ|うめ|ciruelo
博|ハク, バク||extenso, erudito
箸||はし|palillos
肌||はだ|piel
髪|ハツ|かみ|cabello
晩|バン||noche, tarde
眉|ビ, ミ|まゆ|ceja
匹|ヒツ|ひき|animal (contador)
膝||ひざ|rodilla
肘||ひじ|codo
媛|エン||dama, princesa
氷|ヒョウ|こおり|hielo
票|ヒョウ||voto, papeleta
貧|ヒン, ビン|まず.しい|pobre
怖|フ|こわ.い, こわ.がる|miedo
符|フ||ficha, signo
膚|フ||cutis
阜|フ||montículo
封|フウ, ホウ||sellar
沸|フツ|わ.く, わ.かす|hervir
壁|ヘキ|かべ|pared
片|ヘン|かた|una de dos partes
弁|ベン, ヘン|わきま.える|elocuencia; pétalo
蜂|ホウ|はち|abeja
訪|ホウ|おとず.れる, たず.ねる|visitar
豊|ホウ|ゆた.か|abundante
坊|ボウ, ボッ||monje; niño
帽|ボウ||gorro, sombrero
忘|ボウ|わす.れる|olvidar
忙|ボウ|いそが.しい|ocupado
棒|ボウ||palo
牧|ボク||pasto, pastorear
磨|マ|みが.く|pulir, cepillar
枕||まくら|almohada
密|ミツ|ひそ.か|secreto, denso
綿|メン|わた|algodón
模|モ, ボ||modelo, imitar
矢|シ|や|flecha
幼|ヨウ|おさな.い|corta edad
羊|ヨウ|ひつじ|oveja
踊|ヨウ|おど.る|bailar
翌|ヨク||siguiente (día)
卵|ラン|たまご|huevo
梨|リ|なし|pera
里|リ|さと|aldea, tierra natal
粒|リュウ|つぶ|grano
涼|リョウ|すず.しい, すず.む|fresco
零|レイ||cero
列|レツ, レ||fila
恋|レン|こい, こい.しい|amor (romántico)
腕|ワン|うで|brazo
丼||どんぶり, どん|bol grande
@5
亜|ア||sub-, Asia
哀|アイ|あわ.れ, あわ.れむ|compasión, pena
挨|アイ||acercarse (en 挨拶)
扱||あつか.い, あつか.う|tratar, manejar
宛||あ.てる, あ.て|destinado a
威|イ||autoridad, imponer
尉|イ||oficial militar
椅|イ||silla
為|イ||hacer, propósito
畏|イ||venerar, temer
維|イ||cuerda, mantener
緯|イ||trama; latitud
萎|イ|しお.れる, しぼ.む|marchitarse, encogerse
壱|イチ||uno (documentos)
逸|イツ|そ.れる, そ.らす|desviarse, escapar
芋||いも|tubérculo
咽|イン||garganta, tragar
姻|イン||casamiento
淫|イン|みだ.ら|lascivo
陰|イン|かげ|sombra, yin
臼|キュウ|うす|mortero
唄||うた|canción tradicional
浦||うら|bahía, ensenada
餌||えさ|cebo, pienso
詠|エイ|よ.む|componer versos
疫|エキ||epidemia
悦|エツ||gozo
謁|エツ||audiencia (con un superior)
閲|エツ||revisar, hojear
宴|エン|うたげ|banquete
怨|エン, オン||resentimiento
炎|エン|ほのお|llama; inflamación
猿|エン|さる|mono
縁|エン|ふち|vínculo; borde
鉛|エン|なまり|plomo
凹|オウ|へこ.む|cóncavo
旺|オウ||vigoroso
殴|オウ|なぐ.る|pegar, apalear
翁|オウ||anciano venerable
臆|オク||timidez, conjetura
乙|オツ||segundo; peculiar
卸||おろ.す, おろし|vender al por mayor
恩|オン||gratitud
佳|カ||excelente
嫁|カ|よめ, とつ.ぐ|novia, nuera
寡|カ||pocos; viudo
暇|カ|ひま|tiempo libre
箇|カ||lugar, unidad
苛|カ||atormentar, severo
蚊||か|mosquito
牙|ガ, ゲ|きば|colmillo
餓|ガ||morir de hambre
塊|カイ|かたまり|masa, terrón
怪|カイ, ケ|あや.しい, あや.しむ|sospechoso, misterioso
悔|カイ|くや.しい, く.いる|arrepentirse
懐|カイ|なつ.かしい, なつ.かしむ|añorar; seno
拐|カイ||raptar
劾|ガイ||acusar (cargo público)
崖|ガイ|がけ|precipicio
涯|ガイ||orilla, límite
蓋|ガイ|ふた|tapa
該|ガイ||en cuestión, dicho
骸|ガイ, カイ||restos, cadáver
垣||かき|seto, cerca
柿||かき|caqui
嚇|カク||amedrentar
殻|カク|から|cáscara
獲|カク||cazar, conseguir
郭|カク||recinto amurallado
隔|カク|へだ.てる, へだ.たる|separar, distanciar
岳|ガク|たけ|pico, monte alto
顎|ガク|あご|mandíbula
掛||か.ける, か.かる|colgar, enganchar
喝|カツ||gritar, reñir
括|カツ|くく.る|atar, agrupar
渇|カツ|かわ.く|sed
葛|カツ, カチ|くず|kudzu, enredadera
褐|カツ||marrón
轄|カツ||jurisdicción
且||か.つ|además
釜||かま|olla de hierro
鎌||かま|hoz
刈||か.る|segar
冠|カン|かんむり|corona
勘|カン||intuición
勧|カン|すす.める|aconsejar
喚|カン|わめ.く|convocar a voces
憾|カン||lamentar
敢|カン|あ.えて|osar
棺|カン||ataúd
款|カン||cláusula, fondos
歓|カン||júbilo
緩|カン|ゆる.い, ゆる.やか|flojo, aflojar
缶|カン||lata
肝|カン|きも|hígado; esencial
艦|カン||buque de guerra
貫|カン|つらぬ.く|atravesar
還|カン||regresar, devolver
鑑|カン||modelo; examinar
閑|カン||ocio, calma
玩|ガン||jugar con
眼|ガン|まなこ, め|ojo, visión
伎|キ||arte, destreza
奇|キ||extraño
幾|キ|いく, いく.つ|cuántos
忌|キ|い.まわしい|aborrecer, luto
揮|キ||blandir, mostrar
既|キ|すで.に|ya
棋|キ||ajedrez japonés, go
棄|キ||desechar
畿|キ||la capital y su región
軌|キ||rodada, órbita
輝|キ|かがや.く|brillar
飢|キ|う.える|pasar hambre
騎|キ||montar a caballo
鬼|キ|おに|demonio, ogro
亀|キ|かめ|tortuga
宜|ギ|よろ.しい, よろ.しく|apropiado
戯|ギ|たわむ.れる|bromear
擬|ギ||imitar, simular
欺|ギ|あざむ.く|engañar
菊|キク||crisantemo
吉|キチ, キツ||buena suerte
却|キャク|かえ.って|retirar; al contrario
虐|ギャク|しいた.げる|cruel, maltratar
丘|キュウ|おか|loma
及|キュウ|およ.び, およ.ぶ|alcanzar, extenderse
朽|キュウ||pudrirse (madera)
窮|キュウ||extremo, apuro
糾|キュウ||indagar; enredar
拒|キョ|こば.む|rechazar
虚|キョ|むな.しい|vacío
距|キョ||distar
享|キョウ||gozar de
凶|キョウ||funesto
恭|キョウ|うやうや.しい|respetuoso
狂|キョウ|くる.う|locura
矯|キョウ||enderezar
脅|キョウ|おど.かす, おびや.かす|amenazar
驚|キョウ|おどろ.く, おどろ.かす|asombrarse
凝|ギョウ|こ.る, こ.らす|solidificar; esmerarse
僅|キン|わず.か|apenas
巾|キン||paño
錦|キン|にしき|brocado
斤|キン||kin (600 g); hacha
琴||こと|koto (arpa)
緊|キン||tenso
菌|キン||bacteria, hongo
襟|キン|えり|cuello (de prenda)
謹|キン|つつし.む|respetuosamente
吟|ギン||recitar versos
句|ク||frase, verso
駆|ク|か.ける, か.る|galopar
駒||こま|potro; pieza de juego
愚|グ|おろ.か|necio
虞||おそれ|riesgo, recelo
遇|グウ||encontrarse; tratar
串||くし|brocheta
屈|クツ||doblegarse
窟|クツ||cueva, guarida
桑|ソウ|くわ|morera
勲|クン||mérito
薫|クン|かお.る|aroma, fragancia
刑|ケイ||pena, castigo
啓|ケイ||abrir, iluminar
慶|ケイ||celebración, dicha
憩|ケイ|いこ.い, いこ.う|descansar, reposo
掲|ケイ|かか.げる|alzar, exhibir
携|ケイ|たずさ.える, たずさ.わる|llevar consigo, participar
稽|ケイ||considerar, ensayar
茎|ケイ|くき|tallo
蛍|ケイ|ほたる|luciérnaga
詣|ケイ|もう.でる|peregrinar
鶏|ケイ|にわとり|gallina
鯨|ゲイ|くじら|ballena
隙|ゲキ|すき|rendija
桁|コウ|けた|dígito; viga
傑|ケツ||eminente
潔|ケツ|いさぎよ.い|inmaculado
穴|ケツ|あな|agujero
倹|ケン||frugal
兼|ケン|か.ねる|combinar, a la vez
剣|ケン|つるぎ|espada, sable de doble filo
圏|ケン||esfera, zona
堅|ケン|かた.い|sólido, tenaz
嫌|ケン, ゲン|いや, きら.う|aborrecer
懸|ケン, ケ|か.ける|colgar; empeñarse
拳|ケン, ゲン|こぶし|puño
絹|ケン|きぬ|seda
謙|ケン||modesto
遣|ケン|つか.う|enviar; usar
顕|ケン||manifiesto
弦|ゲン|つる|cuerda (de arco o instrumento)
玄|ゲン||oscuro, misterioso
舷|ゲン||borda (de barco)
孤|コ||aislado, huérfano
己|コ, キ|おのれ|uno mismo, ego
弧|コ||arco (curva)
股|コ|また|entrepierna
虎|コ|とら|tigre
誇|コ|ほこ.る|enorgullecerse
顧|コ|かえり.みる|volver la vista, cliente
鼓|コ|つづみ|tambor
呉|ゴ||reino de Wu
娯|ゴ||diversión
碁|ゴ||go (juego)
乞||こ.う|mendigar, suplicar
侯|コウ||marqués, señor
勾|コウ||inclinación; gancho
后|コウ, ゴ|きさき|emperatriz
坑|コウ||pozo, galería
孔|コウ, ク||orificio; Confucio
孝|コウ||piedad filial
恒|コウ||constante, siempre
慌|コウ|あわ.てる, あわ.ただしい|aturdirse
抗|コウ||resistir
拘|コウ||detener; aferrarse
控|コウ|ひか.える, ひか.え|abstenerse; anotar
梗|コウ||obstruir; tallo
溝|コウ|みぞ|zanja
甲|コウ, カン||caparazón; primero
稿|コウ||manuscrito
絞|コウ|しぼ.る, し.める|estrujar
綱|コウ|つな|soga, maroma
衡|コウ||balanza
購|コウ||adquirir, comprar
酵|コウ||fermento
鋼|コウ|はがね|acero
項|コウ||cláusula, punto
剛|ゴウ||robusto, recio
拷|ゴウ||torturar
穀|コク||cereal
獄|ゴク||prisión
墾|コン||roturar
恨|コン|うら.む|rencor
懇|コン||cordial, afable
昆|コン||descendencia; insecto
痕|コン|あと|marca, cicatriz
紺|コン||azul marino
魂|コン|たましい|alma
唆|サ|そそのか.す|insinuar, incitar
沙|サ||arena fina
詐|サ||fingir, engañar
鎖|サ|くさり|cadena
挫|ザ, サ||quebrar, desalentar
塞|ソク, サイ|ふさ.ぐ|cerrar, tapar
宰|サイ||gobernar
彩|サイ|いろど.る|colorido
栽|サイ||cultivar plantas
采|サイ||dado; aspecto
砕|サイ|くだ.く, くだ.ける|hacer añicos
斎|サイ||purificación; estudio
載|サイ|の.る|cargar; publicar
剤|ザイ||fármaco
削|サク|けず.る|recortar, raspar
搾|サク|しぼ.る|exprimir, ordeñar
柵|サク||valla
索|サク||buscar; soga
桜|オウ|さくら|cerezo
拶|サツ||apretar (en 挨拶)
撮|サツ|と.る|fotografiar
擦|サツ|す.る, こす.る|frotar, rozar
傘|サン|かさ|paraguas
桟|サン||puente de tablas
蚕|サン|かいこ|gusano de seda
酸|サン||ácido
暫|ザン||un momento, provisional
嗣|シ||sucesor
旨|シ|むね|propósito; sabroso
祉|シ||bienestar
紫|シ|むらさき|morado
肢|シ||miembro, extremidad
至|シ|いた.る|llegar hasta, sumo
諮|シ|はか.る|consultar
賜|シ||otorgar (superior)
雌|シ|めす|hembra
侍|ジ, シ|さむらい|samurái; servir
璽|ジ||sello imperial
磁|ジ||magnetismo; porcelana
軸|ジク||eje; rollo
執|シツ, シュウ|と.る|ejecutar, aferrarse
嫉|シツ||celos
疾|シツ||enfermedad; veloz
舎|シャ||edificio, cabaña
赦|シャ||perdonar, indultar
煮|シャ|に.える, に.る|cocer, guisar
蛇|ジャ, ダ|へび|serpiente
邪|ジャ||maldad, siniestro
尺|シャク||medida, shaku
爵|シャク||título nobiliario
酌|シャク||servir sake
殊|シュ||especial, singular
狩|シュ|か.り|cazar
珠|シュ||perla
腫|シュ|は.れる|hinchazón
儒|ジュ||Confucio, letrado
呪|ジュ, シュ|のろ.い, のろ.う|maldecir
寿|ジュ, ス|ことぶき|longevidad
樹|ジュ||árbol en pie
囚|シュウ||preso
臭|シュウ|くさ.い, にお.う|mal olor
襲|シュウ|おそ.う|asaltar; heredar
蹴|シュウ|け.る|dar patadas
酬|シュウ, シュ||recompensar
醜|シュウ|みにく.い|feo
充|ジュウ|あ.てる|llenar, colmar
渋|ジュウ, シュウ|しぶ.い, しぶ.る|áspero, amargo
獣|ジュウ|けもの|bestia
縦|ジュウ|たて|vertical
銃|ジュウ||fusil, pistola
叔|シュク||tío (menor que el padre)
淑|シュク||refinada, virtuosa
塾|ジュク||academia privada
俊|シュン||talentoso, ágil
准|ジュン||semi-, ratificar
循|ジュン||circular, seguir
旬|ジュン, シュン||diez días; temporada
殉|ジュン||morir por una causa
潤|ジュン|うるお.う, うるお.す|humedecer; lucro
遵|ジュン||acatar
叙|ジョ||narrar, describir
序|ジョ||orden, prefacio
徐|ジョ||despacio
匠|ショウ|たくみ|artesano maestro
升|ショウ|ます|medida (1,8 l)
奨|ショウ||alentar, fomentar
宵|ショウ|よい|anochecer
尚|ショウ||todavía; respetar
彰|ショウ||manifestar, honrar
承|ショウ|うけたまわ.る|aceptar, recibir
抄|ショウ||extractar
掌|ショウ|てのひら|palma de la mano
晶|ショウ||cristal
沼|ショウ|ぬま|pantano
焦|ショウ|こ.げる, こ.がす|quemarse; impacientarse
硝|ショウ||salitre
礁|ショウ||arrecife
祥|ショウ||buen augurio
称|ショウ||llamarse, alabar
粧|ショウ||maquillarse
肖|ショウ||semejanza
衝|ショウ||chocar, embestir
訟|ショウ||litigio
詔|ショウ|みことのり|rescripto imperial
詳|ショウ|くわ.しい|detallado
冗|ジョウ||superfluo
剰|ジョウ||sobrante
壌|ジョウ||tierra fértil
嬢|ジョウ||señorita
浄|ジョウ||purificar, limpio
譲|ジョウ|ゆず.る|ceder
醸|ジョウ||elaborar (sake)
錠|ジョウ||pastilla; cerradura
嘱|ショク||encargar, encomendar
辱|ジョク||humillar
尻||しり|nalgas
唇|シン|くちびる|labio
娠|シン||embarazo
紳|シン||caballero
芯|シン||núcleo, mecha
薪|シン|たきぎ|leña
診|シン|み.る|examinar (médico)
仁|ジン||benevolencia
刃|ニン|は|filo
尋|ジン|たず.ねる|preguntar, indagar
甚|ジン|はなは.だ, はなは.だしい|sumamente
尽|ジン|つ.きる, つ.くす|agotar, consumirse
腎|ジン||riñón
迅|ジン||veloz
陣|ジン||campamento militar
須|ス||imprescindible
酢|サク|す|vinagre
垂|スイ|た.れる, た.らす|colgar, pender
帥|スイ||comandante supremo
炊|スイ|た.く|cocer arroz
睡|スイ||sueño, dormitar
酔|スイ|よ.う, よ.い|emborracharse
随|ズイ||seguir, a merced de
髄|ズイ||médula
枢|スウ||eje, pivote
据||す.える|asentar, instalar
杉||すぎ|cedro japonés
瀬||せ|rápido (de río), bajío
畝||うね|caballón
凄|セイ||espantoso, tremendo
征|セイ||conquistar, expedición
聖|セイ||sagrado
誠|セイ|まこと|sinceridad
逝|セイ||fallecer, irse
醒|セイ||despertar
斉|セイ||a la par
隻|セキ||barco (contador)
戚|セキ||pariente
斥|セキ||repeler
析|セキ||dividir, analizar
籍|セキ||registro, matrícula
脊|セキ||columna vertebral
拙|セツ||torpe
摂|セツ|と.る|tomar, ingerir
窃|セツ||hurtar
舌|ゼツ|した|lengua
仙|セン||ermitaño inmortal
扇|セン|おうぎ|abanico
栓|セン||tapón
潜|セン|ひそ.む, くぐ.る|sumergirse, ocultarse
煎|セン|い.る|tostar
旋|セン||girar
羨|セン|うらや.む|envidiar
腺|セン||glándula
薦|セン|すす.める|recomendar
詮|セン||explicar; al cabo
践|セン||llevar a la práctica
銭|セン|ぜに|moneda antigua
漸|ゼン||gradual
禅|ゼン, セン||zen
繕|ゼン|つくろ.う|remendar
膳|ゼン||mesita de comida
塑|ソ||modelar (arcilla)
措|ソ||dejar, disponer
曽|ソウ, ソ||ex, anterior
狙|ソ|ねら.う|apuntar
租|ソ||tributo, arriendo
粗|ソ|あら.い|tosco
阻|ソ|はば.む|impedir, obstruir
遡|ソ|さかのぼ.る|remontar
僧|ソウ||sacerdote budista
喪|ソウ|も|luto; perder
爽|ソウ|さわ.やか|refrescante
挿|ソウ||insertar
曹|ソウ, ゾウ||funcionario judicial
槽|ソウ||cuba, tanque
痩|ソウ|や.せる|adelgazar
葬|ソウ|ほうむ.る|enterrar, funeral
藻|ソウ|も|alga
遭|ソウ|あ.う|toparse con (algo malo)
霜|ソウ|しも|escarcha
即|ソク||inmediato
捉|ソク|とら.える|atrapar
俗|ゾク||vulgar, mundano
属|ゾク||pertenecer
賊|ゾク||bandido
遜|ソン||humildad
汰|タ||cribar, seleccionar
唾|ダ|つば|saliva
堕|ダ||caer, degenerar
惰|ダ||holgazán
駄|タ, ダ||inútil; animal de carga
堆|タイ||amontonarse
耐|タイ|た.える|aguantar
戴|タイ|いただ.く|recibir (en la cabeza)
泰|タイ||calma, paz
胎|タイ||útero
逮|タイ||apresar
卓|タク||mesa; sobresaliente
択|タク||escoger
諾|ダク||consentir
但|タン|ただ.し|pero, salvo que
奪|ダツ|うば.う|arrebatar
脱|ダツ|ぬ.ぐ|quitarse; escapar
丹|タン||rojo; elixir
嘆|タン|なげ.く, なげ.かわしい|lamentarse
旦|タン, ダン||amanecer
淡|タン|あわ.い|tenue, pálido
端|タン|はし|borde, punta
綻|タン|ほころ.びる|descoserse, abrirse
誕|タン||nacimiento
鍛|タン|きた.える|forjar
壇|タン, ダン||tarima, estrado
痴|チ||estúpido
稚|チ||pueril
致|チ|いた.す|causar, hacer (humilde)
蓄|チク|たくわ.える|almacenar, acumular
逐|チク||perseguir; uno a uno
秩|チツ||orden, rango
窒|チツ||obstruir; nitrógeno
嫡|チャク||heredero legítimo
忠|チュウ||lealtad
衷|チュウ||sentir íntimo; término medio
酎|チュウ||licor destilado
鋳|チュウ|い.る|fundir metal
懲|チョウ|こ.りる|escarmentar, castigar
眺|チョウ|なが.める|contemplar
聴|チョウ|き.く|escuchar con atención
跳|チョウ|は.ねる, と.ぶ|dar saltos
勅|チョク||edicto imperial
捗|チョク||avanzar (trabajo)
朕|チン||Nos (emperador)
鎮|チン|しず.める, しず.まる|apaciguar
墜|ツイ||caer, desplomarse
椎|ツイ||vértebra
塚||つか|túmulo, montículo
漬||つ.ける, つ.かる|encurtir, remojar
潰|カイ|つぶ.す, つぶ.れる|aplastar
坪||つぼ|tsubo (3,3 m²)
釣|チョウ|つ.り, つ.る|pescar con caña
鶴||つる|grulla
亭|テイ||quiosco, posada
偵|テイ||espiar
貞|テイ||casto, fiel
呈|テイ||presentar, ofrecer
堤|テイ|つつみ|dique
帝|テイ|みかど|emperador, soberano
抵|テイ||resistir, equivaler
締|テイ|し.める, し.め|atar, apretar
艇|テイ||bote, lancha
訂|テイ||corregir (texto)
諦|テイ|あきら.める|resignarse
逓|テイ||por turnos, gradual
邸|テイ|やしき|mansión
摘|テキ|つ.む|pellizcar, señalar
敵|テキ||enemigo
溺|デキ|おぼ.れる|ahogarse
哲|テツ||filosofía
徹|テツ||penetrar, llegar a fondo
撤|テツ||retirar, revocar
迭|テツ||alternarse
添|テン|そ.える, そ.う|añadir, acompañar
貼|チョウ|は.る|pegar
吐|ト|は.く, つ.く|vomitar, exhalar
妬|ト|ねた.む|envidia
斗|ト||cucharón; medida
賭|ト|か.ける|apostar
奴|ド||siervo, tipo
唐|トウ||dinastía Tang; súbito
搭|トウ||subir a bordo
桃|トウ|もも|melocotón
棟|トウ|むね|ala de edificio; caballete
痘|トウ||viruela
糖|トウ||azúcar
謄|トウ||copiar
透|トウ||transparentar
闘|トウ|たたか.う|combatir
導|ドウ|みちび.く|guiar
憧|ショウ, ドウ|あこが.れる|anhelar
瞳|ドウ|ひとみ|pupila
胴|ドウ||tronco (cuerpo)
匿|トク||ocultar
督|トク||dirigir, vigilar
篤|トク||cordial; grave
凸|トツ||convexo
屯|トン||acuartelarse
豚|トン|ぶた|cerdo
頓|トン||de repente; ordenar
那|ナ||qué (fonético, 旦那)
謎||なぞ|enigma
尼|ニ|あま|monja
弐|ニ||dos (documentos)
匂||にお.う, にお.い|olor
虹||にじ|arcoíris
如|ジョ, ニョ|ごと.し|como, igual que
尿|ニョウ||orina
妊|ニン||quedar encinta
忍|ニン|しの.ぶ|soportar; sigilo
寧|ネイ||tranquilo, cortés
捻|ネン|ひね.る|retorcer
粘|ネン|ねば.る|pegajoso
納|ノウ, ナ|おさ.める, おさ.まる|pagar; guardar
把|ハ||asir
覇|ハ||supremacía
婆|バ|ばば|anciana
罵|バ|ののし.る|insultar
俳|ハイ||actor; haiku
排|ハイ||expulsar, excluir
肺|ハイ||pulmón
輩|ハイ||compañero, generación
培|バイ|つちか.う|cultivar
媒|バイ||mediar, intermediario
賠|バイ||indemnizar
陪|バイ||asistir, acompañar
伯|ハク||conde; hermano mayor
拍|ハク, ヒョウ||palmada, compás
舶|ハク||navío
迫|ハク|せま.る|apremiar, acercarse
漠|バク||desierto; vago
縛|バク|しば.る|amarrar
鉢|ハチ, ハツ||cuenco, tiesto
伐|バツ, ハツ||talar
罰|バツ, バチ||sanción
閥|バツ||clan, facción
伴|ハン, バン|ともな.う|acompañar
帆|ハン|ほ|vela (de barco)
搬|ハン||acarrear
斑|ハン||mota, mancha
氾|ハン||inundar
汎|ハン||amplio, pan-
班|ハン||escuadra, equipo
畔|ハン||orilla, ribera
繁|ハン||frondoso, próspero
藩|ハン||dominio feudal
範|ハン||patrón, pauta
頒|ハン||repartir, distribuir
盤|バン||tablero, disco
蛮|バン||bárbaro
卑|ヒ|いや.しい|bajo, vil
妃|ヒ||consorte real
扉|ヒ|とびら|hoja de puerta
泌|ヒ, ヒツ||segregar
罷|ヒ||cesar (de un cargo)
尾|ビ|お|cola, rabo
微|ビ|かす.か|diminuto, sutil
姫||ひめ|princesa
俵|ヒョウ|たわら|saco de paja
苗|ビョウ, ミョウ|なえ|plantón
浜|ヒン|はま|playa
賓|ヒン||huésped de honor
頻|ヒン||frecuente
敏|ビン||sensible, rápido
瓶|ビン||botella
扶|フ||ayudar, sostener
敷|フ|し.く|extender (en el suelo)
譜|フ||notación, genealogía
賦|フ||tributo; repartir
附|フ||adjuntar
侮|ブ|あなど.る|despreciar
墳|フン||túmulo funerario
憤|フン|いきどお.る|indignación
奮|フン|ふる.う|animarse, esforzarse
雰|フン||atmósfera
丙|ヘイ||tercero (orden)
併|ヘイ||unir, juntar
塀|ヘイ, ベイ||tapia
幣|ヘイ||dinero, ofrenda
弊|ヘイ||abuso, perjuicio
柄|ヘイ|がら, え|mango; carácter
蔽|ヘイ||cubrir, encubrir
陛|ヘイ||trono (majestad)
癖|ヘキ|くせ|manía
蔑|ベツ|さげす.む|menospreciar
遍|ヘン||por todas partes
穂|スイ|ほ|espiga
墓|ボ|はか|tumba
慕|ボ|した.う|añorar, admirar
簿|ボ||registro, libro de cuentas
倣|ホウ|なら.う|imitar, seguir
俸|ホウ||salario
奉|ホウ, ブ||ofrendar, servir
峰|ホウ|みね|cumbre
泡|ホウ|あわ|burbuja
砲|ホウ||cañón
縫|ホウ|ぬ.う|coser
胞|ホウ||célula; placenta
芳|ホウ|かんば.しい|fragante
褒|ホウ|ほ.める|elogiar
邦|ホウ||país, nación
飽|ホウ|あ.きる|saciarse
乏|ボウ|とぼ.しい|escaso
傍|ボウ|かたわ.ら|lado, cercanía
剖|ボウ||diseccionar
房|ボウ|ふさ|borla; cuarto
某|ボウ||cierto, tal
冒|ボウ|おか.す|arriesgar, desafiar
紡|ボウ|つむ.ぐ|hilar
肪|ボウ||tejido graso
膨|ボウ|ふく.らむ, ふく.れる|hincharse, inflar
謀|ボウ, ム|はか.る|tramar
貌|ボウ||semblante
僕|ボク||yo (masculino); sirviente
墨|ボク|すみ|tinta china
撲|ボク||golpear, abatir
睦|ボク||armonía, amistad
勃|ボツ, ホツ||brotar, estallar
堀||ほり|foso
奔|ホン||correr, huir
翻|ホン|ひるがえ.る, ひるがえ.す|ondear; traducir
凡|ボン|およ.そ|mediocre, ordinario
盆|ボン||bandeja; Obon
摩|マ|さす.る|frotar
魔|マ||demonio, magia
麻|マ|あさ|cáñamo
昧|マイ||tenue, ignorante
膜|マク||membrana
又||また|además, otra vez
抹|マツ||frotar, espolvorear
繭|ケン|まゆ|capullo de seda
慢|マン||lento; soberbia
漫|マン||sin rumbo; cómic
岬||みさき|promontorio
蜜|ミツ||miel, néctar
妙|ミョウ||extraño, exquisito
霧|ム|きり|niebla
婿|セイ|むこ|yerno, novio
銘|メイ||inscripción
免|メン|まぬが.れる|eximir
麺|メン||fideos
茂|モ|しげ.る|crecer frondoso
妄|モウ||insensato, delirio
猛|モウ||feroz
盲|モウ||ciego
網|モウ|あみ|red
耗|モウ, コウ||desgastar
餅||もち|mochi
紋|モン||blasón, dibujo
冶|ヤ||fundir, metalurgia
弥||や|más y más
厄|ヤク||desgracia
訳|ヤク|わけ|traducción; motivo
躍|ヤク|おど.る|saltar, brincar
柳|リュウ|やなぎ|sauce
癒|ユ||sanar
諭|ユ|さと.す|amonestar, instruir
唯|ユイ, イ||solo, únicamente
幽|ユウ||tenue; fantasma
悠|ユウ||sosegado, eterno
憂|ユウ|うれ.える, うれ.い|pesar, inquietud
湧|ユウ, ユ|わ.く|manar
猶|ユウ, ユ||aún más; vacilar
雄|ユウ|おす|macho; heroico
誉|ヨ|ほま.れ|honra, fama
妖|ヨウ|あや.しい|sobrenatural, hechizante
庸|ヨウ||mediocre, común
揚|ヨウ|あ.げ|izar; freír
揺|ヨウ|ゆ.らぐ, ゆ.る|sacudir, mecer
擁|ヨウ||abrazar, defender
窯|ヨウ|かま|horno de cerámica
謡|ヨウ||canto tradicional
抑|ヨク|おさ.える|reprimir
沃|ヨク||fértil
翼|ヨク|つばさ|ala
羅|ラ||gasa; red
裸|ラ|はだか|desnudo
雷|ライ|かみなり|trueno
酪|ラク||lácteo
嵐|ラン|あらし|tormenta
欄|ラン||columna, casilla
濫|ラン||excederse, desbordar
藍|ラン|あい|índigo
覧|ラン||ver, panorámica
吏|リ||funcionario menor
履|リ|は.く|calzar; cumplir
璃|リ||cristal, vidrio
痢|リ||diarrea
硫|リュウ||azufre
隆|リュウ||elevarse, prosperar
竜|リュウ||dragón
侶|リョ||compañero
慮|リョ||considerar, ponderar
虜|リョ||cautivo
僚|リョウ||colega
寮|リョウ||residencia, dormitorio
猟|リョウ||caza (con armas)
瞭|リョウ||evidente
糧|リョウ, ロウ||provisiones
陵|リョウ|みささぎ|mausoleo; loma
倫|リン||moral
厘|リン||milésima, ínfimo
隣|リン|となり|vecino
瑠|ル||lapislázuli
塁|ルイ||base, baluarte
累|ルイ||acumularse
鈴|リン|すず|campanilla
隷|レイ||esclavizar
麗|レイ||bella, elegante
暦|レキ|こよみ|calendario
劣|レツ|おと.る|inferior
烈|レツ||violento, intenso
裂|レツ|さ.ける, さ.く|rasgar
廉|レン||barato; íntegro
錬|レン||templar, adiestrar
呂|ロ||baño (en 風呂); tono
炉|ロ||fogón, horno
賂|ロ||cohecho
廊|ロウ||corredor
弄|ロウ|もてあそ.ぶ|juguetear, manipular
朗|ロウ|ほが.らか|alegre, claro
楼|ロウ||torre, edificio alto
浪|ロウ||ola, vagar
漏|ロウ|も.る, も.れる|filtrarse, gotear
老|ロウ|お.いる, ふ.ける|vejez
郎|ロウ||mozo, hombre joven
賄|ワイ|まかな.う|soborno; costear
脇||わき|costado, axila
惑|ワク||desconcertar, extravío
枠||わく|marco
傲|ゴウ||arrogante
刹|セツ||templo; instante
哺|ホ||amamantar
喩|ユ||comparar, metáfora
嗅|キュウ|か.ぐ|olfatear
嘲|チョウ|あざけ.る|burlarse
毀|キ||dañar, destruir
恣|シ||arbitrario, caprichoso
惧|ク, グ||temor
慄|リツ||temblar de miedo
憬|ケイ||suspirar por
拉|ラ||arrastrar
摯|シ||serio, sincero
曖|アイ||turbio, vago
楷|カイ||estilo regular (caligrafía)
鬱|ウツ||melancolía, abatimiento
璧|ヘキ||joya perfecta
瘍|ヨウ||llaga
箋|セン||papel, etiqueta
籠|ロウ|かご, こも.る|cesta; encerrarse
緻|チ||fino, minucioso
羞|シュウ||sentir vergüenza
訃|フ||noticia de muerte
諧|カイ||armonía; broma
踪|ソウ||huella, rastro
辣|ラツ||picante, severo
錮|コ||encarcelar
填|テン||rellenar
叱|シツ|しか.る|regañar
剥|ハク|は.がす, は.がれる|pelar, despegar
`;
