'use strict';
// ============================================================
//  PRÁCTICA: ejercicios en los que se construye la respuesta
//  (ordenar, partículas, conjugar, contar, parejas de verbos, dictado),
//  sus reglas, la práctica del día y «¿Qué hago ahora?»
//  S.prac[id] = { n, ok, r: últimos 20 (1/0) } · S.day = { d, n, best }
// ============================================================

// ---------- Conjugación ----------
const KROW = { う: 'わいえお', く: 'かきけこ', ぐ: 'がぎげご', す: 'さしせそ', つ: 'たちてと', ぬ: 'なにねの', ぶ: 'ばびべぼ', む: 'まみめも', る: 'らりれろ' };
const ONBIN = { う: 'って', つ: 'って', る: 'って', む: 'んで', ぶ: 'んで', ぬ: 'んで', く: 'いて', ぐ: 'いで', す: 'して' };
const FORMS = [
  ['masu', 'ます', 1, 'forma cortés', '〜ます'],
  ['te', 'て', 1, 'forma て', 'para pedir o enlazar: 〜てください'],
  ['ta', 'た', 1, 'pasado informal', '〜た'],
  ['nai', 'ない', 1, 'negativo informal', '«no…»: 〜ない'],
  ['tai', 'たい', 1, 'deseo', '«quiero…»: 〜たい'],
  ['nakatta', 'なかった', 1, 'pasado negativo informal', '«no…» en pasado'],
  ['pot', 'potencial', 2, 'forma potencial', '«poder…»'],
  ['vol', 'volitiva', 2, 'forma volitiva', '«vamos a…», «voy a…»: 〜ようと思う'],
  ['ba', 'ば', 2, 'condicional 〜ば', '«si…»'],
  ['pas', 'pasiva', 2, 'forma pasiva', '«ser…» (lo hace otro)'],
  ['cau', 'causativa', 2, 'forma causativa', '«hacer o dejar que alguien…»'],
  ['imp', 'imperativo', 3, 'imperativo', 'orden seca, señales y ánimos'],
];
// 1 = godan (五段), 2 = ichidan (一段), 3 = irregulares
const VERBS = [
  [1, '書く 聞く 歩く 働く 泳ぐ 急ぐ 飲む 読む 住む 休む 呼ぶ 遊ぶ 飛ぶ 選ぶ 待つ 持つ 立つ 買う 会う 使う 洗う 歌う 習う 手伝う 笑う 話す 出す 貸す 返す 消す 押す 探す 直す 乗る 作る 帰る 入る 走る 切る 座る 撮る 売る 送る 登る 渡る 行く 頼む 学ぶ 拾う 配る 脱ぐ 戦う 動く'],
  [2, '食べる 見る 起きる 寝る 出る 開ける 閉める 教える 覚える 着る 借りる 見せる 降りる 忘れる 考える 調べる 始める 決める 集める 助ける 迎える 逃げる 数える 受ける 伝える'],
  [3, 'する 来る']].flatMap(([g, l]) => l.split(' ').map(jp => { const e = VOCAB.find(v => v.jp === jp && v.lvl <= 3); return e && { g, e, jp, kana: e.kana }; })).filter(Boolean);
const IRREG = {
  する: { masu: 'します', te: 'して', ta: 'した', nai: 'しない', tai: 'したい', nakatta: 'しなかった', pot: 'できる', vol: 'しよう', ba: 'すれば', pas: 'される', cau: 'させる', imp: 'しろ' },
  くる: { masu: 'きます', te: 'きて', ta: 'きた', nai: 'こない', tai: 'きたい', nakatta: 'こなかった', pot: 'こられる', vol: 'こよう', ba: 'くれば', pas: 'こられる', cau: 'こさせる', imp: 'こい' } };
// solo la terminación: conj('く', 1, 'te') → 'いて'
function conjEnd(last, g, f) {
  const [a, i, e, o] = KROW[last] || KROW.る;
  if (g === 2) return { masu: 'ます', te: 'て', ta: 'た', nai: 'ない', tai: 'たい', nakatta: 'なかった', pot: 'られる', vol: 'よう', ba: 'れば', pas: 'られる', cau: 'させる', imp: 'ろ' }[f];
  const te = ONBIN[last];
  return { masu: i + 'ます', te, ta: te.slice(0, -1) + (te.endsWith('で') ? 'だ' : 'た'), nai: a + 'ない', tai: i + 'たい', nakatta: a + 'なかった', pot: e + 'る', vol: o + 'う', ba: e + 'ば', pas: a + 'れる', cau: a + 'せる', imp: e }[f];
}
function conj(v, f) {
  if (v.g === 3) return IRREG[v.kana][f];
  const last = v.kana.slice(-1), st = v.kana.slice(0, -1);
  if (v.jp === '行く' && (f === 'te' || f === 'ta')) return st + (f === 'te' ? 'って' : 'った');
  return st + conjEnd(last, v.g, f);
}
// kana conjugado → con su kanji: かいて → {書|か}いて
function withKanji(v, kana) {
  if (v.jp === '来る') return `{来|${kana[0]}}${kana.slice(1)}`;
  if (v.jp === v.kana) return kana;
  let n = 0; while (n < v.jp.length - 1 && v.jp.slice(-1 - n) === v.kana.slice(-1 - n)) n++;
  const k = v.jp.slice(0, v.jp.length - n), r = v.kana.slice(0, v.kana.length - n);
  return k ? `{${k}|${r}}${kana.slice(r.length)}` : kana;
}
const TE_RULE = { う: 'う, つ, る → って', つ: 'う, つ, る → って', る: 'う, つ, る → って', む: 'む, ぶ, ぬ → んで', ぶ: 'む, ぶ, ぬ → んで', ぬ: 'む, ぶ, ぬ → んで', く: 'く → いて', ぐ: 'ぐ → いで', す: 'す → して' };
function conjRule(v, f) {
  if (v.g === 3) return 'Es irregular: hay que aprenderlo de memoria.';
  if (v.jp === '行く' && (f === 'te' || f === 'ta')) return '行く es la excepción: って, no いて.';
  if (v.g === 2) return `Grupo 2 (一段): se quita る y se añade ${conjEnd('る', 2, f)}.`;
  const last = v.kana.slice(-1);
  if (f === 'te' || f === 'ta') return `Grupo 1 (五段): ${TE_RULE[last]}${f === 'ta' ? ' (y て pasa a た, で a だ)' : ''}.`;
  return `Grupo 1 (五段): ${last} → ${conjEnd(last, 1, f)}.${last === 'う' && /^(nai|nakatta|pas|cau)$/.test(f) ? ' Ojo: う pasa a わ, no a あ.' : ''}`;
}
function conjWrong(v, f) {
  const ok = conj(v, f), out = [], st = v.kana.slice(0, -1), last = v.kana.slice(-1);
  const add = x => { if (x !== ok && !out.includes(x)) out.push(x); };
  if (v.g === 3) { for (const [k, x] of Object.entries(IRREG[v.kana])) if (k !== f) add(x); return shuffle(out).slice(0, 3); }
  if (f === 'te' || f === 'ta') {
    const t = f === 'te' ? ['て', 'で'] : ['た', 'だ'];
    for (const x of shuffle(['っ' + t[0], 'ん' + t[1], 'い' + t[0], 'い' + t[1], 'し' + t[0], ...(v.g === 1 ? [t[0]] : ['り' + t[0]])])) add(st + x);
    return out.slice(0, 3);
  }
  add(st + (v.g === 1 ? conjEnd('る', 2, f) : conjEnd('る', 1, f)));     // la terminación del otro grupo
  if (v.g === 1 && last === 'う' && /^(nai|nakatta|pas|cau)$/.test(f)) add(st + 'あ' + conjEnd('う', 1, f).slice(1));
  // 食べれる (sin ら) se oye mucho en la calle: no se da por mala
  const bad = out.filter(x => !(v.g === 2 && f === 'pot' && x === st + 'れる'));
  const same = { nai: ['nakatta', 'tai', 'pot'], masu: ['nai', 'tai', 'ba'], tai: ['masu', 'nai', 'vol'], nakatta: ['nai', 'ta', 'tai'] }[f] || ['pot', 'vol', 'ba', 'pas', 'cau'];
  for (const k of shuffle(same)) { const x = conj(v, k); if (x !== ok && !bad.includes(x)) bad.push(x); }
  return bad.slice(0, 3);
}
const ADJS = '大きい 小さい 古い 高い 安い 暑い 寒い 近い 遠い 白い 新しい 長い 短い 難しい 面白い 楽しい 忙しい 痛い 明るい 暗い 甘い 重い 軽い 強い 早い いい 広い 美しい 嬉しい 怖い'.split(' ').map(jp => { const e = VOCAB.find(v => v.jp === jp); return e && { a: 1, e, jp, kana: e.kana }; }).filter(Boolean);
const AFORMS = [['くない', 'negativo', '«no es…»'], ['かった', 'pasado', '«era…»'], ['くなかった', 'pasado negativo', '«no era…»'], ['くて', 'forma て', 'para enlazar: «es… y…»']];
const adj = (v, end) => (v.jp === 'いい' ? 'よ' : v.kana.slice(0, -1)) + end;
const adjJp = (v, end) => (v.jp === 'いい' ? adj(v, end) : withKanji(v, adj(v, end)));

// ---------- Contadores ----------
// [id, contador, qué cuenta, lecturas del 1 al 10, otras lecturas válidas, objetos, nivel]
const COUNTERS = [
  ['tsu', 'つ', 'cosas en general', 'ひとつ ふたつ みっつ よっつ いつつ むっつ ななつ やっつ ここのつ とお', '', 'caramelos|cosas|pasteles', 1],
  ['nin', '人', 'personas', 'ひとり ふたり さんにん よにん ごにん ろくにん しちにん はちにん きゅうにん じゅうにん', 'ななにん くにん', 'personas|estudiantes|niños', 1],
  ['hon', '本', 'cosas alargadas', 'いっぽん にほん さんぼん よんほん ごほん ろっぽん ななほん はっぽん きゅうほん じゅっぽん', 'じっぽん はちほん しちほん', 'lápices|botellas|paraguas', 1],
  ['mai', '枚', 'cosas planas', 'いちまい にまい さんまい よんまい ごまい ろくまい ななまい はちまい きゅうまい じゅうまい', 'しちまい', 'entradas|camisetas|hojas de papel', 1],
  ['satsu', '冊', 'libros y cuadernos', 'いっさつ にさつ さんさつ よんさつ ごさつ ろくさつ ななさつ はっさつ きゅうさつ じゅっさつ', 'じっさつ はちさつ しちさつ', 'libros|cuadernos|revistas', 1],
  ['hiki', '匹', 'animales pequeños', 'いっぴき にひき さんびき よんひき ごひき ろっぴき ななひき はっぴき きゅうひき じゅっぴき', 'じっぴき はちひき しちひき', 'gatos|perros|peces', 1],
  ['hai', '杯', 'vasos y tazones', 'いっぱい にはい さんばい よんはい ごはい ろっぱい ななはい はっぱい きゅうはい じゅっぱい', 'じっぱい はちはい しちはい', 'tazas de té|vasos de agua|cuencos de ramen', 1],
  ['ko', '個', 'cosas pequeñas', 'いっこ にこ さんこ よんこ ごこ ろっこ ななこ はっこ きゅうこ じゅっこ', 'じっこ はちこ しちこ', 'huevos|manzanas|bolas de arroz', 1],
  ['kai', '回', 'veces', 'いっかい にかい さんかい よんかい ごかい ろっかい ななかい はっかい きゅうかい じゅっかい', 'じっかい はちかい しちかい', 'veces', 1],
  ['kaip', '階', 'pisos', 'いっかい にかい さんがい よんかい ごかい ろっかい ななかい はちかい きゅうかい じゅっかい', 'さんかい はっかい じっかい しちかい', 'piso', 1],
  ['sai', '歳', 'edad', 'いっさい にさい さんさい よんさい ごさい ろくさい ななさい はっさい きゅうさい じゅっさい', 'じっさい はちさい しちさい', 'años de edad', 1],
  ['ji', '時', 'horas del reloj', 'いちじ にじ さんじ よじ ごじ ろくじ しちじ はちじ くじ じゅうじ', 'ななじ', 'hora', 1],
  ['fun', '分', 'minutos', 'いっぷん にふん さんぷん よんぷん ごふん ろっぷん ななふん はっぷん きゅうふん じゅっぷん', 'じっぷん はちふん しちふん よんふん', 'minutos', 1],
  ['gatsu', '月', 'meses del año', 'いちがつ にがつ さんがつ しがつ ごがつ ろくがつ しちがつ はちがつ くがつ じゅうがつ', 'なながつ', 'mes', 1],
  ['nichi', '日', 'días del mes', 'ついたち ふつか みっか よっか いつか むいか なのか ようか ここのか とおか', '', 'día', 1],
  ['dai', '台', 'máquinas y vehículos', 'いちだい にだい さんだい よんだい ごだい ろくだい ななだい はちだい きゅうだい じゅうだい', 'しちだい', 'coches|bicicletas|ordenadores', 2],
  ['ken', '軒', 'casas y tiendas', 'いっけん にけん さんげん よんけん ごけん ろっけん ななけん はっけん きゅうけん じゅっけん', 'さんけん じっけん はちけん しちけん', 'casas|tiendas', 3],
  ['too', '頭', 'animales grandes', 'いっとう にとう さんとう よんとう ごとう ろくとう ななとう はっとう きゅうとう じゅっとう', 'じっとう はちとう しちとう', 'caballos|vacas|elefantes', 3],
].map(([id, k, es, r, alt, ob, lvl]) => ({ id, k, es, r: r.split(' '), alt: alt.split(' '), ob: ob.split('|'), lvl }));
const KNUM = '一二三四五六七八九十', NUMK = ['いち いっ', 'に', 'さん', 'よん し よ', 'ご', 'ろく ろっ', 'なな しち', 'はち はっ', 'きゅう く', 'じゅう じゅっ'];
const MONTHS = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre'.split(' ');
const ONE_OF = { caramelos: 'caramelo', cosas: 'cosa', pasteles: 'pastel', personas: 'persona', estudiantes: 'estudiante', niños: 'niño', lápices: 'lápiz', botellas: 'botella', paraguas: 'paraguas', entradas: 'entrada', camisetas: 'camiseta', 'hojas de papel': 'hoja de papel', libros: 'libro', cuadernos: 'cuaderno', revistas: 'revista', gatos: 'gato', perros: 'perro', peces: 'pez', 'tazas de té': 'taza de té', 'vasos de agua': 'vaso de agua', 'cuencos de ramen': 'cuenco de ramen', huevos: 'huevo', manzanas: 'manzana', 'bolas de arroz': 'bola de arroz', veces: 'vez', 'años de edad': 'año de edad', minutos: 'minuto', coches: 'coche', bicicletas: 'bicicleta', ordenadores: 'ordenador', casas: 'casa', tiendas: 'tienda', caballos: 'caballo', vacas: 'vaca', elefantes: 'elefante' };
const countEs = (c, n, o) => c.id === 'kaip' ? `planta ${n} (contando la calle como 1)` : c.id === 'ji' ? (n === 1 ? 'la 1 en punto' : `las ${n} en punto`) : c.id === 'gatsu' ? MONTHS[n - 1] : c.id === 'nichi' ? `día ${n} del mes` : `${n} ${n === 1 ? ONE_OF[o] || o : o}`;
const countJp = (c, n) => `{${c.id === 'tsu' && n === 10 ? '十' : KNUM[n - 1] + c.k}|${c.r[n - 1]}}`;

// ---------- Parejas de verbos (自動詞 / 他動詞) ----------
// nombre | lectura | pasa solo | alguien lo hace | «pasa solo» en español | «alguien lo hace»
const PAIRS = `
ドア||{閉|し}まります|{閉|し}めます|La puerta se cierra|Cierro la puerta
電気|でんき|{消|き}えます|{消|け}します|La luz se apaga|Apago la luz
電気|でんき|つきます|つけます|La luz se enciende|Enciendo la luz
授業|じゅぎょう|{始|はじ}まります|{始|はじ}めます|La clase empieza|Empiezo la clase
車|くるま|{止|と}まります|{止|と}めます|El coche se para|Paro el coche
財布|さいふ|{落|お}ちます|{落|お}とします|La cartera se cae|Dejo caer la cartera
時計|とけい|{壊|こわ}れます|{壊|こわ}します|El reloj se rompe|Rompo el reloj
コップ||{割|わ}れます|{割|わ}ります|El vaso se rompe|Rompo el vaso
水|みず|{入|はい}ります|{入|い}れます|El agua entra|Echo agua dentro
人|ひと|{集|あつ}まります|{集|あつ}めます|La gente se reúne|Reúno a la gente
日|ひ|{決|き}まります|{決|き}めます|El día queda decidido|Decido el día
予定|よてい|{変|か}わります|{変|か}えます|El plan cambia|Cambio el plan
話|はなし|{続|つづ}きます|{続|つづ}けます|La conversación sigue|Sigo la conversación
荷物|にもつ|{増|ふ}えます|{増|ふ}やします|El equipaje aumenta|Aumento el equipaje
ごみ||{減|へ}ります|{減|へ}らします|La basura disminuye|Reduzco la basura
鍵|かぎ|{見|み}つかります|{見|み}つけます|La llave aparece|Encuentro la llave
子ども|こども|{起|お}きます|{起|お}こします|El niño se despierta|Despierto al niño
車|くるま|{直|なお}ります|{直|なお}します|El coche queda arreglado|Arreglo el coche
服|ふく|{汚|よご}れます|{汚|よご}します|La ropa se ensucia|Ensucio la ropa
髪|かみ|{乾|かわ}きます|{乾|かわ}かします|El pelo se seca|Me seco el pelo
紙|かみ|{燃|も}えます|{燃|も}やします|El papel arde|Quemo el papel
木|き|{倒|たお}れます|{倒|たお}します|El árbol se cae|Derribo el árbol
ビール||{冷|ひ}えます|{冷|ひ}やします|La cerveza se enfría|Enfrío la cerveza
荷物|にもつ|{届|とど}きます|{届|とど}けます|El paquete llega|Entrego el paquete
ご飯|ごはん|{残|のこ}ります|{残|のこ}します|Sobra arroz|Dejo arroz sin comer
値段|ねだん|{上|あ}がります|{上|あ}げます|El precio sube|Subo el precio
値段|ねだん|{下|さ}がります|{下|さ}げます|El precio baja|Bajo el precio
`.trim().split('\n').map(l => { const [k, r, i, t, ei, et] = l.split('|').length === 6 ? l.split('|') : splitPair(l); const n = r ? `{${k}|${r}}` : k; return { n, i, t, ei, et }; });

// ---------- Todo lo que hay que grabar ----------
function pracLines() {
  const out = [];
  for (const v of VERBS) for (const [f, , l] of FORMS) out.push([withKanji(v, conj(v, f)), Math.max(l, v.e.lvl)]);
  for (const v of ADJS) for (const [end] of AFORMS) out.push([adjJp(v, end), v.e.lvl]);
  for (const c of COUNTERS) for (let n = 1; n <= 10; n++) out.push([countJp(c, n), c.lvl]);
  for (const p of PAIRS) out.push([`${p.n}が ${p.i}。`, 2], [`${p.n}を ${p.t}。`, 2]);
  out.push(...nivelLines());
  return out;
}

// ---------- Frases: ordenar y partículas ----------
const chunksOf = ex => ex.trim().split(/[ 　]+/);
const bare = t => reading(t).replace(/[。、！？「」]/g, '');
const FREE_W = new Set('まいにち まいあさ まいばん まいしゅう あした きのう きょう こんばん けさ いつも よく ときどき'.split(' '));
const isArg = t => FREE_W.has(bare(t)) || (!/、/.test(t) && /(\}|[ァ-ヶー])(は|が|を|に|で|へ|から|まで)$/.test(t));   // nombre + partícula
// complementos justo antes del verbo: en japonés pueden cambiar de sitio sin que la frase deje de ser correcta
function freeSlots(ch) {
  const out = []; let i = ch.length - 2;
  while (i >= 0 && isArg(ch[i])) out.unshift(i--);
  if (i >= 0 && out.length) out.shift();              // el primero puede ir pegado a lo que lo describe
  return out;
}
function orderOK(ch, got) {
  if (got.length !== ch.length) return false;
  if (got.every((t, i) => t === ch[i])) return true;
  const fr = freeSlots(ch);
  if (!ch.every((t, i) => fr.includes(i) || got[i] === t)) return false;
  return fr.map(i => ch[i]).sort().join() === fr.map(i => got[i]).sort().join() ? 'alt' : false;
}
let orderPool = null, partPool = null;
const drillLvl = () => Math.max(1, Math.min(5, S.level));
// primero lo que ya se conoce del nivel; si hay poco, cualquier frase del nivel
function fromPool(pool) {
  const L = drillLvl(), at = pool.filter(x => x.e.lvl <= L && x.e.lvl >= L - 1), kn = at.filter(x => S.known[x.e.id]);
  return pick(kn.length >= 12 ? kn : at.filter(x => x.e.lvl <= Math.max(1, L - 1) || S.known[x.e.id]).concat(kn));
}
function orderQ(e, listen) {
  if (!orderPool) orderPool = sentences.filter(x => x.lvl > 0).map(x => ({ e: x, ch: chunksOf(x.ex) })).filter(x => x.ch.length >= 3 && x.ch.length <= 8 && !/[！？「。]/.test(x.e.ex.trim().slice(0, -1)));
  const it = e ? { e, ch: chunksOf(e.ex) } : fromPool(S.level >= 2 && Math.random() < .7 ? orderPool.filter(x => x.ch.length >= 4) : orderPool), ch = it.ch.map(t => t.replace(/。$/, ''));
  let mix = shuffle(ch); for (let k = 0; k < 5 && mix.join() === ch.join(); k++) mix = shuffle(ch);
  return { build: true, prompt: listen ? '🎧 Escucha y ordena la frase' : 'Ordena la frase', big: listen ? '' : `<span class="tes">${esc(it.e.exEs)}</span>`, speak: listen ? it.e.ex : null, auto: listen, tiles: mix, sep: ' ',
    check: got => orderOK(ch, got), entry: it.e, speakAfter: it.e.ex, explain: `${jpHTML(it.e.ex)}<br>${esc(it.e.exEs)}` };
}
// partícula → [opciones falsas, frases que admitirían más de una, explicación]
const PARTS = {
  を: [['に', 'で', 'へ'], /[登会触乗頼出通渡歩走行離降飛旅曲寝上勝過]/, 'を marca aquello sobre lo que recae la acción'],
  に: [['を', 'で', 'が'], /[登触頼旅集寝咲輝光響売干並習借教叱休座分働]|ま[くいき]|でき|わか|もら|られ|れる|れた/, 'に marca el destino, el lugar donde algo está, el momento o a quién va dirigida la acción'],
  で: [['に', 'を', 'へ'], /[並寝咲泊売住座止生休暮]|ある|あり|いる|います|でき/, 'で marca el lugar donde ocurre la acción o el medio con que se hace'],
  が: [['を', 'に', 'で'], /[好嫌欲分怖得苦要]|ほし|たい|たく|わか|でき|れる|れた|れな|れま|える|えな|えま|上手|下手|てある|けて|げて|べて|めて|せて/, 'が marca quién hace la acción o qué es lo que existe, ocurre o se describe'],
};
function partQ() {
  if (!partPool) {
    partPool = [];
    for (const e of sentences) {
      if (e.lvl < 1 || e.lvl > 3 || /。./.test(e.ex.trim())) continue;
      const ch = chunksOf(e.ex), hit = ch.map((c, i) => [i, (c.match(/\}(を|に|で|が)$/) || [])[1]]).filter(x => x[1] && x[0] < ch.length - 1);
      for (const [i, p] of hit) if (!PARTS[p][1].test(e.ex.replace(RUBY_RE, '$1')) && !(p === 'に' && /\{(本当|特別|自由|親切|静|簡単|大切|元気|上手|丁寧|急|次|一緒|無事|別|非常|実際|確|安全|必死|熱心|真剣)\|/.test(ch[i]))) partPool.push({ e, ch, i, p });
    }
  }
  const p = pick(['を', 'に', 'で', 'が']), it = fromPool(partPool.filter(x => x.p === p)) || pick(partPool), d = PARTS[it.p];
  const ch = it.ch.map((c, j) => (j === it.i ? c.slice(0, -1) + '＿' : c));
  return finalizeQ({ prompt: `Elige la partícula · «${esc(it.e.exEs)}»`, big: jpHTML(ch.join(' ')).replace('＿', '<span class="gap">＿</span>'), opts: [it.p, ...d[0]].map(o => `<span class="kopt">${o}</span>`), entry: it.e, speakAfter: it.e.ex, explain: `${jpHTML(it.e.ex)}<br>${d[2]}.` });
}

// ---------- Fichas de sílabas ----------
const moras = k => k.match(/.[ゃゅょぁぃぅぇぉャュョァィゥェォ]?/g) || [];
const VOICED = [...'かがきぎくぐけげこごさざしじすずせぜそぞただちぢつづてでとどはばひびふぶへべほぼカガキギクグケゲコゴサザシジスズセゼソゾタダチヂツヅテデトドハバヒビフブヘベホボ'];
function moraTiles(kana, n = 3) {
  const ms = moras(kana), kata = /[ァ-ヶ]/.test(kana), extra = [];
  const add = x => { if (x && !ms.includes(x) && !extra.includes(x)) extra.push(x); };
  for (const m of shuffle(ms)) { const i = VOICED.indexOf(m[0]); if (i >= 0) add(VOICED[i ^ 1] + m.slice(1)); if (m.length > 1) add(m[0]); }
  add(kata ? 'ー' : 'う'); add(kata ? 'ッ' : 'っ');
  const fill = shuffle([...(kata ? 'アイクストナリルンマ' : 'あいくすとなりるんま')]);
  return shuffle([...ms, ...shuffle(extra).slice(0, 2), ...fill.filter(x => !ms.includes(x) && !extra.includes(x))].slice(0, ms.length + n));
}
const kanaBuild = (kana, o) => ({ build: true, kana: true, tiles: moraTiles(kana), sep: '', check: got => got.join('') === kana, ...o });
const spellable = e => e.cat === 'word' && /^[ぁ-んァ-ヶー]+$/.test(e.kana) && moras(e.kana).length >= 2 && moras(e.kana).length <= 7;
function spellQ(e, listen) {
  return kanaBuild(e.kana, { prompt: listen ? '🎧 Escribe lo que oyes' : 'Escríbelo en japonés', big: listen ? '' : `<span class="tes">${esc(e.es)}</span>`, speak: listen ? sayOf(e) : null, auto: listen, entry: e, speakAfter: sayOf(e),
    explain: `${wordHTML(e)}${e.jp !== e.kana ? ` ${e.kana}` : ''} <span class="ro">(${esc(e.romaji)})</span> = ${esc(e.es)}` });
}
function dictQ() {
  const L = S.level;
  if (L >= 1 && Math.random() < .4) return orderQ(null, canHear());
  const kn = knownList(e => spellable(e) && e.lvl >= L - 1 && (canHear() || e.es));
  if (L === 0) {   // solo palabras cuyas sílabas ya se han visto
    const sy = new Set(knownList(e => e.cat === 'kana').map(e => e.kana)), base = VOCAB.filter(e => e.lvl <= 1 && spellable(e) && moras(e.kana).every(m => sy.has(m)));
    return base.length >= 5 ? spellQ(pick(base), canHear()) : null;
  }
  return spellQ(pick(kn.length >= 10 ? kn : VOCAB.filter(e => spellable(e) && e.lvl <= Math.max(1, L - 1) && e.lvl >= L - 1)), canHear());
}
function conjQ() {
  const L = drillLvl();
  if (Math.random() < .22) {
    const v = pick(ADJS.filter(x => x.e.lvl <= L)), [end, name, use] = pick(AFORMS), ok = adj(v, end), o = x => jpHTML(x);
    const st = v.kana.slice(0, -1), wrong = { くない: [v.kana + 'じゃない', st + 'かない', st + 'くてない'], かった: [v.kana + 'でした', st + 'くた', v.kana + 'だった'], くなかった: [v.kana + 'じゃなかった', st + 'くないかった', st + 'かったない'], くて: [v.kana + 'で', st + 'いて', st + 'って'] }[end];
    return finalizeQ({ prompt: `${name} · ${use}`, big: `${wordHTML(v.e)} <span class="tes">${esc(v.e.es)}</span>`, opts: [ok, ...wrong].map(o), entry: null, speakAfter: adjJp(v, end),
      explain: `${jpHTML(adjJp(v, end))}. ${v.jp === 'いい' ? 'いい es irregular: se conjuga a partir de よい.' : `Adjetivo en い: se quita い y se añade ${end}.`}` });
  }
  const v = Math.random() < .15 ? pick(VERBS.filter(x => x.g === 3)) : pick(VERBS.filter(x => x.e.lvl <= Math.max(1, L)));
  const news = FORMS.filter(f => f[2] === Math.min(3, L)), f = pick(news.length && Math.random() < .6 ? news : FORMS.filter(f => f[2] <= L)), ok = conj(v, f[0]);
  const base = { prompt: `${f[3]} · ${f[4]}`, big: `${wordHTML(v.e)} <span class="tes">${esc(v.e.es)}</span>`, entry: v.e, speakAfter: withKanji(v, ok), explain: `${jpHTML(withKanji(v, ok))}. ${conjRule(v, f[0])}` };
  if (Math.random() < .4) return kanaBuild(ok, base);
  return finalizeQ({ ...base, opts: [ok, ...conjWrong(v, f[0])] });
}
function countQ() {
  const c = pick(COUNTERS.filter(x => x.lvl <= drillLvl())), n = 1 + rnd(10), ob = pick(c.ob), ok = c.r[n - 1], jp = countJp(c, n), why = `${jpHTML(jp)} · <b>${c.k}</b> cuenta ${c.es}.`;
  const base = { entry: null, speakAfter: jp, explain: why };
  if (!/^(ji|fun|gatsu|nichi|sai|kai|kaip|tsu|ko)$/.test(c.id) && Math.random() < .35) {
    const ds = shuffle(COUNTERS.filter(x => x.id !== c.id && !/^(ji|fun|gatsu|nichi|sai|kai|kaip|tsu|ko)$/.test(x.id) && !(/^(hiki|too)$/.test(c.id) && /^(hiki|too)$/.test(x.id)))).slice(0, 3);
    return finalizeQ({ ...base, prompt: '¿Qué contador se usa?', big: `<span class="tes">${esc(countEs(c, n, ob))}</span>`, opts: [c, ...ds].map(x => `<span class="kopt">${x.k}</span><small>${x.r[1]}</small>`) });
  }
  const suf = c.id === 'tsu' ? [] : [...new Set(c.r.map(r => NUMK.flatMap(x => x.split(' ')).sort((a, b) => b.length - a.length).reduce((s, p) => (s === r && r.startsWith(p) ? r.slice(p.length) : s), r)))].filter(x => x && x !== 'り');
  let ds = c.id === 'tsu' || c.id === 'nichi' ? c.r.filter(x => x !== ok) : NUMK[n - 1].split(' ').flatMap(p => suf.map(s => p + s)).filter(x => x !== ok && !c.alt.includes(x) && !c.r.includes(x));
  if (ds.length < 3) ds = [...ds, ...shuffle(c.r.filter(x => x !== ok && !ds.includes(x)))];
  ds = c.id === 'tsu' || c.id === 'nichi' ? shuffle(ds) : ds;
  return finalizeQ({ ...base, prompt: '¿Cómo se dice?', big: `<span class="cnt">${jp.slice(1).split('|')[0]}</span> <span class="tes">${esc(countEs(c, n, ob))}</span>`, opts: [ok, ...ds.slice(0, 3)] });
}
function pairQ() {
  const p = pick(PAIRS), auto = Math.random() < .5, J = (pt, v) => `${p.n}${pt} ${v}`, ok = auto ? J('が', p.i) : J('を', p.t);
  const ds = [J('が', p.i), J('を', p.t), J('を', p.i), J('が', p.t)].filter(x => x !== ok);
  return finalizeQ({ prompt: '¿Cómo se dice?', big: `<span class="tes">${auto ? p.ei : p.et}</span>`, opts: [ok, ...ds].map(jpHTML), entry: null, speakAfter: ok + '。',
    explain: `${jpHTML(ok)}。 ${auto ? 'Pasa solo: が + 自動詞' : 'Alguien lo hace: を + 他動詞'}. La pareja es ${jpHTML(auto ? J('を', p.t) : J('が', p.i))} (${auto ? p.et : p.ei}).` });
}

// ---------- Panel de fichas: se toca o se elige con las flechas ----------
function askBuild(q, o = {}) {
  return new Promise(res => {
    const el = $('#quiz'), got = []; let i = 0, answered = false;
    el.className = 'box build' + (q.kana ? ' kb' : '');
    const N = q.tiles.length, show = t => (q.kana ? t : jpHTML(t) + (S.opts.romaji ? `<small>${esc(romaji(t))}</small>` : ''));
    const render = () => {
      el.innerHTML = `${o.header || ''}<div class="qp">${q.prompt}</div><div class="bline">${q.speak ? spkBtn(q.speak) : ''}${q.big ? `<span class="qb">${q.big}</span>` : ''}</div>
        <div class="slot">${got.map((t, k) => `<button class="tile" data-g="${k}">${show(q.tiles[t])}</button>`).join('') || '<span class="ph">…</span>'}</div>
        <div class="bank">${q.tiles.map((t, k) => `<button class="tile ${got.includes(k) ? 'used' : ''} ${k === i ? 'sel' : ''}" data-i="${k}">${show(t)}</button>`).join('')}</div>
        <div class="bgo"><button class="btn ${i === N ? 'sel' : ''}" data-i="${N}">⌫ Borrar</button><button class="btn ${i === N + 1 ? 'sel' : ''}" data-i="${N + 1}">✔ Comprobar</button></div>`;
    };
    // al colocar una ficha, el cursor pasa a la siguiente libre; con todas puestas, a «Comprobar»
    const put = k => { if (got.includes(k)) return; got.push(k); const left = q.tiles.map((_, j) => j).filter(j => !got.includes(j)); if (!q.kana && !left.length) i = N + 1; else i = left.find(j => j > k) ?? left[0] ?? N + 1; sfx('sel'); render(); };
    const undo = () => { if (got.length) { got.pop(); sfx('sel'); render(); } };
    const act = k => (k < N ? put(k) : k === N ? undo() : got.length && finish());
    const move = d => {
      const all = [...el.querySelectorAll('[data-i]')], me = all[i].getBoundingClientRect(), cx = me.left + me.width / 2;
      const rows = all.map((b, j) => ({ j, r: b.getBoundingClientRect() })).filter(x => (d > 0 ? x.r.top > me.top + 8 : x.r.top < me.top - 8));
      if (!rows.length) return;
      const y = d > 0 ? Math.min(...rows.map(x => x.r.top)) : Math.max(...rows.map(x => x.r.top));
      i = rows.filter(x => Math.abs(x.r.top - y) < 8).sort((a, b) => Math.abs(a.r.left + a.r.width / 2 - cx) - Math.abs(b.r.left + b.r.width / 2 - cx))[0].j;
    };
    const m = { key(k) {
      if (answered) return;
      if (k === 'a') return act(i);
      if (k === 'b') return undo();
      if (k === 'left') i = (i + N + 1) % (N + 2); else if (k === 'right') i = (i + 1) % (N + 2); else if (k === 'up') move(-1); else if (k === 'down') move(1); else return;
      sfx('sel'); render();
    } };
    async function finish() {
      answered = true; popModal(m); hush();
      const ok = q.check(got.map(k => q.tiles[k]));
      el.querySelector('.slot').classList.add(ok ? 'good' : 'bad'); sfx(ok ? 'ok' : 'ko');
      if (S.opts.voice && q.speakAfter) speak(q.speakAfter);
      const fb = document.createElement('div'); fb.className = 'fb ' + (ok ? 'ok' : 'ko');
      fb.innerHTML = (ok === 'alt' ? '<b>¡También vale! ○</b> Lo más habitual es: ' : ok ? '<b>¡Correcto! ○</b> ' : '<b>¡Casi! ×</b> La respuesta era: ') + q.explain + (q.speakAfter ? ' ' + spkBtn(q.speakAfter) : '') + '<span class="next">▼</span>';
      el.querySelector('.bank').remove(); el.querySelector('.bgo').remove(); el.appendChild(fb);
      await waitKey(); el.classList.add('hidden'); res({ ok: !!ok });
    }
    el.onclick = e => {
      if (e.target.closest('.spk')) return;
      if (answered) return press('a');
      const g = e.target.closest('[data-g]'), b = e.target.closest('[data-i]');
      if (g) { got.splice(+g.dataset.g, 1); sfx('sel'); render(); } else if (b) { i = +b.dataset.i; act(i); }
    };
    render(); el.classList.remove('hidden'); pushModal(m); if (q.auto) speak(q.speak);
  });
}
const askAny = (q, o) => (q.write ? askWrite(q, o) : q.build ? askBuild(q, o) : askQuestion(q, o));

// ---------- Tandas ----------
const DRILLS = [
  ['order', '🧩', 'Ordenar frases', () => orderQ(null, false)],
  ['part', '🔤', 'Partículas', partQ],
  ['conj', '🔧', 'Conjugar', conjQ],
  ['count', '🔢', 'Contar', countQ],
  ['pair', '🔀', 'Parejas de verbos', pairQ],
  ['matiz', '🎭', 'Matices', () => matizQ()],
  ['star', '⭐', 'La estrella ★', () => starQ()],
  ['resp', '💬', 'Respuesta rápida', () => respQ()],
  ['para', '♻️', 'Decirlo de otra manera', () => paraQ()],
  ['uso', '🎯', 'Uso de palabras', () => usoQ()],
  ['pieza', '🧱', 'Formar palabras', () => piezaQ()],
  ['cloze', '📄', 'Texto con huecos', () => clozeQ()],
  ['sit', '🙋', 'Qué decir', () => sitQ()],
  ['dict', '👂', 'Dictado', dictQ],
  ['write', '⌨️', 'Escribir palabras', () => writeDrill()],
];
const drillLabel = d => { const p = drillPct(d[0]); return `${drillOpen(d[0]) ? d[1] : '🔒'} ${d[2]}${p === null ? '' : ` · ${p}%`}`; };
const tryDrill = async d => (drillOpen(d[0]) ? drillMenu(d) : say({ who: 'Sakura', es: `Este ejercicio se abre al llegar a <b>${LEVELS[drillMin(d[0])].tag}</b>.` }));
const DRILL_MIN = { pair: 2, uso: 2, pieza: 4, dict: 0, write: 0 }, drillMin = id => DRILL_MIN[id] ?? 1;
const drillOpen = id => S.level >= drillMin(id);
const drillPct = id => { const r = ((S.prac || {})[id] || {}).r || []; return r.length ? Math.round(r.filter(Boolean).length / r.length * 100) : null; };
function noteDrill(id, ok) {
  const all = S.prac = S.prac || {}, p = all[id] || (all[id] = { n: 0, ok: 0, r: [] });
  p.n++; if (ok) { p.ok++; S.xp += 3; } p.r.push(ok ? 1 : 0); if (p.r.length > 20) p.r.shift(); planNote(id);
}
// list: [{ q: () => pregunta, id?, e? }]. Lo fallado se puede repetir al terminar.
async function runSet(title, list, again, bad) {
  const miss = []; let hit = 0;
  for (let i = 0; i < list.length; i++) {
    const it = list[i], q = it.last || it.q(); if (!q) continue;
    const header = `<div class="prog">${title} · ${i + 1} de ${list.length}<div class="pbar"><i style="width:${i / list.length * 100}%"></i></div></div>`;
    const { ok, idx } = await askAny(q, { feedback: true, header });
    if (!again) { if (it.id) noteDrill(it.id, ok); const e = it.e || q.entry; if (e && S.known[e.id]) { record(e, ok, !!q.write); const x = !ok && !q.write && q.src && q.src[idx]; if (x && x.id && x.id !== e.id) S.known[e.id].cf = x.id; if (!ok && bad) bad.add(e.id); } }
    if (ok) hit++; else miss.push({ ...it, last: q.build ? { ...q, tiles: shuffle(q.tiles) } : q });
  }
  save(); checkRank();
  if (miss.length) await showOverlay('panel', `<h2>📝 ${title}: ${hit} de ${list.length}</h2><div class="small">Mira con calma lo que has fallado:</div>${miss.map(x => `<div class="pcard">${x.last.explain}${x.last.speakAfter ? ' ' + spkBtn(x.last.speakAfter) : ''}</div>`).join('')}<button class="close">✖</button>`);
  if (miss.length && await choose([`🔁 Repetir ${miss.length === 1 ? 'el fallo' : `los ${miss.length} fallos`}`, 'Terminar'], { prompt: { es: `<b>${hit} de ${list.length}</b>. ¿Repites ahora lo que has fallado? Es lo que más ayuda a recordarlo.` } }) === 0) await runSet(title, miss, true);
  if (!again && !bad) for (const e of [...new Set(miss.map(x => x.e || x.last.entry))].filter(e => e && isStuck(e.id)).slice(0, 2)) await stuckCard(e);   // lo que se olvida una y otra vez se mira despacio
  return { hit, total: list.length };
}
// lo que ya se empieza a saber también se pide sin opciones: escribirlo u ordenarlo
function reviewQ(e) {
  const m = mastery(e.id);
  if (m >= 3 && writeOn() && Math.random() < .35) { const q = writeReviewQ(e); if (q) return q; }
  if (isStuck(e.id) && Math.random() < .5) { const q = versusQ(e); if (q) return q; }
  if (m >= 2 && Math.random() < .35) {
    const n = e.ex && !e.lent ? chunksOf(e.ex).length : 0;
    if (S.level >= 1 && e.exEs && n >= 3 && n <= 7 && Math.random() < .5) return orderQ(e, false);
    if (spellable(e)) return spellQ(e, canHear() && Math.random() < .5);
  }
  return makeQuestion(e);
}

const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
const dayDone = () => (S.day || {}).d === dayKey();
const streak = () => (S.day && (dayDone() || S.day.d === yesterday()) ? S.day.n : 0);
async function dailySet() {
  const due = dueBatch(S.level ? 4 : 7, S.level ? 3 : 5).map(e => ({ e, q: () => reviewQ(e) }));
  const open = DRILLS.filter(d => drillOpen(d[0]) && (d[0] !== 'write' || writeOn())).sort((a, b) => (drillPct(a[0]) ?? 50) - (drillPct(b[0]) ?? 50));   // más de lo que peor va
  const list = [...due]; for (let i = 0; list.length < 10 && i < 40; i++) { const d = open[i % open.length], q = d[3](); if (q) list.push({ id: d[0], q: () => q }); }
  if (list.length < 5) return say({ who: 'Sakura', es: 'Aprende unas cuantas sílabas más hablando con la gente y tendrás práctica para hoy.' });
  const { hit, total } = await runSet('Práctica del día', list);
  if (!dayDone()) {
    const n = streak() + 1; S.day = { d: dayKey(), n, best: Math.max(n, (S.day || {}).best || 0) }; S.xp += 30; save(); sfx('learn'); checkRank();
    await showOverlay('card', `<div class="ctitle">🌅 ¡Práctica del día completada!</div><div class="goukaku">${n}</div><div class="mean">${n === 1 ? 'día' : 'días seguidos'}</div><div class="small">${hit} de ${total} aciertos · +30 XP${S.day.best > n ? ` · tu mejor racha: ${S.day.best}` : ''}</div><div class="hint">Z o toca para continuar</div>`);
  }
}

// ---------- Reglas ----------
const tbl = (h, rows) => `<table class="rt">${h ? `<tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
function ruleHTML(id) {
  const jw = (jp, f) => { const v = VERBS.find(x => x.jp === jp); return jpHTML(withKanji(v, conj(v, f))); };
  if (id === 'conj') return `<h2>🔧 Conjugar</h2><div class="small"><b>Grupo 2</b> (一段): acaba en る con sonido «i» o «e» antes, como ${jpHTML('{食|た}べる')}. <b>Grupo 1</b> (五段): todos los demás, y algunos que engañan: ${jpHTML('{帰|かえ}る、{入|はい}る、{走|はし}る、{切|き}る')}.</div>
    ${tbl(['', '書く · G1', '食べる · G2', 'する', '来る'], FORMS.filter(f => f[2] <= Math.max(2, S.level)).map(f => [`<b>${f[1]}</b>`, ...['書く', '食べる', 'する', '来る'].map(v => jw(v, f[0]))]))}
    <h3>La forma て del grupo 1</h3>${tbl(null, [['う・つ・る → って', jw('買う', 'te') + ' · ' + jw('待つ', 'te') + ' · ' + jw('乗る', 'te')], ['む・ぶ・ぬ → んで', jw('飲む', 'te') + ' · ' + jw('遊ぶ', 'te')], ['く → いて', jw('書く', 'te') + ` (pero ${jw('行く', 'te')})`], ['ぐ → いで', jw('泳ぐ', 'te')], ['す → して', jw('話す', 'te')]])}
    <h3>Adjetivos en い</h3>${tbl(null, AFORMS.map(([end, n]) => [n, jpHTML(adjJp(ADJS[0], end)), jpHTML(adj(ADJS.find(a => a.jp === 'いい'), end)) + ' (いい)']))}`;
  if (id === 'count') return `<h2>🔢 Contar</h2><div class="small">Cada tipo de cosa lleva su contador, y el sonido cambia con 1, 3, 6, 8 y 10. En rojo, los que no son regulares.</div>
    ${COUNTERS.filter(c => c.lvl <= Math.max(2, S.level)).map(c => `<div class="pcard"><b>${c.k}</b> · ${c.es}<div class="cr">${c.r.map((r, i) => { const reg = NUMK[i].split(' ')[0] + c.r[1].slice(1); return `<span class="${r === reg ? '' : 'ir'}">${i + 1} ${r}</span>`; }).join('')}</div></div>`).join('')}`;
  if (id === 'part') return `<h2>🔤 Partículas</h2>${[['は', 'el tema: de qué estamos hablando', '{私|わたし}<b>は</b> {学生|がくせい}です。', 'Yo soy estudiante.'], ['が', 'quién lo hace, o qué existe u ocurre', '{猫|ねこ}<b>が</b> います。', 'Hay un gato.'], ['を', 'sobre qué recae la acción', '{水|みず}<b>を</b> {飲|の}みます。', 'Bebo agua.'], ['に', 'destino, momento, lugar donde algo está, a quién', '{七時|しちじ}<b>に</b> {起|お}きます。', 'Me levanto a las siete.'], ['で', 'dónde ocurre la acción, o con qué', '{電車|でんしゃ}<b>で</b> {行|い}きます。', 'Voy en tren.'], ['へ', 'hacia dónde (se lee «e»)', '{京都|きょうと}<b>へ</b> {行|い}きます。', 'Voy a Kioto.'], ['と', 'con quién; «y» entre nombres', '{友|とも}だち<b>と</b> {話|はな}します。', 'Hablo con un amigo.'], ['から・まで', 'desde y hasta', '{九時|くじ}<b>から</b> {五時|ごじ}<b>まで</b>', 'De nueve a cinco.']].map(([p, u, x, s]) => `<div class="pcard"><b class="kopt">${p}</b> ${u}<div class="ljp">${jpHTML(x)}</div><div class="exe">${s}</div></div>`).join('')}
    <div class="pcard">⚖️ <b>に o で</b>: ${jpHTML('{公園|こうえん}<b>に</b> います')} (estoy, sin más) · ${jpHTML('{公園|こうえん}<b>で</b> {遊|あそ}びます')} (allí hago algo).</div>`;
  if (id === 'pair') return `<h2>🔀 Parejas de verbos</h2><div class="small">Muchos verbos van de dos en dos: uno para lo que <b>pasa solo</b> (con が) y otro para lo que <b>alguien hace</b> (con を).</div>${tbl(['Pasa solo · が', 'Alguien lo hace · を'], PAIRS.map(p => [`${jpHTML(p.n + 'が ' + p.i)}<br><small>${p.ei}</small>`, `${jpHTML(p.n + 'を ' + p.t)}<br><small>${p.et}</small>`]))}`;
  if (id === 'order') return `<h2>🧩 El orden de la frase</h2><div class="pcard">1. <b>El verbo va al final</b>. Es la regla que nunca falla.</div><div class="pcard">2. Lo que describe va <b>delante</b> de lo descrito: ${jpHTML('{赤|あか}い {花|はな}')}, ${jpHTML('{昨日|きのう} {買|か}った {本|ほん}')}.</div><div class="pcard">3. La partícula va <b>pegada detrás</b> de su palabra.</div><div class="pcard">4. El orden más habitual: <b>tema は · cuándo · dónde · a quién に · qué を · verbo</b>. Los complementos pueden cambiar de sitio; si tu frase también es correcta, el juego te la da por buena.</div>`;
  if (id === 'matiz') return `<h2>🎭 Matices</h2><div class="small">Formas y palabras que en español se parecen mucho. Lee primero la traducción: es la que decide.</div>${MATICES.filter(x => x.lvl === drillLvl()).map(x => `<div class="pcard">${jpHTML(x.q.replace('＿', '<b>' + x.o[0] + '</b>'))}<div class="small">${esc(x.es)}<br>${jpHTML(x.why)}</div></div>`).join('')}`;
  if (id === 'star') return `<h2>⭐ La estrella ★</h2><div class="pcard">Es un ejercicio del examen: hay cuatro huecos y cuatro trozos. Ordena la frase en la cabeza y di cuál cae en la <b>★</b>.</div><div class="pcard">1. Mira el <b>final</b>: ¿qué forma pide lo que viene detrás del último hueco?</div><div class="pcard">2. Une las <b>parejas fijas</b>: raíz + ながら, verbo + ことが, nombre + より…</div><div class="pcard">3. Lo que <b>describe</b> va justo delante de lo descrito: ${jpHTML('{昨日|きのう} {買|か}った → {靴|くつ}')}.</div>`;
  if (id === 'resp') return `<h2>💬 Respuesta rápida</h2><div class="pcard">Oyes una frase y eliges la contestación natural. En el examen no se puede repetir; aquí sí, las veces que quieras.</div><div class="pcard"><b>Cuidado con las palabras repetidas</b>: la respuesta que copia la palabra que acabas de oír suele ser la trampa.</div><div class="pcard"><b>¿Quién lo hace?</b> Si te piden ${jpHTML('{手伝|てつだ}って もらえない？')}, ayudas tú: ${jpHTML('いいよ。{何時|なんじ}に {行|い}けば いい？')}</div><div class="pcard"><b>¿Qué quiere de verdad?</b> ${jpHTML('{窓|まど}、{開|あ}いて いますよ。')} no informa: avisa de que hay que cerrarla.</div>`;
  if (id === 'para') return `<h2>♻️ Decirlo de otra manera</h2><div class="pcard">Busca la opción que se puede poner en lugar de lo subrayado <b>sin cambiar la frase</b>.</div><div class="pcard">Cuidado con las que encajan bien en la frase, pero dicen otra cosa.</div><div class="pcard">Al aprender una palabra, apunta también su pareja: ${jpHTML('{危険|きけん} = {危|あぶ}ない')}, ${jpHTML('いきなり = {突然|とつぜん}')}.</div>`;
  if (id === 'uso') return `<h2>🎯 Uso de palabras</h2><div class="pcard">Saber la traducción no basta: hay que saber <b>con qué se usa</b>. Las frases falsas suelen salir de traducir del español palabra por palabra.</div><div class="pcard">Pregúntate: ¿va con personas o con cosas?, ¿con qué partícula?, ¿es algo bueno o malo?</div>`;
  if (id === 'pieza') return `<h2>🧱 Formar palabras</h2>${tbl(['Pieza', 'Idea', 'Ejemplo'], [['不', 'no es', '不十分'], ['未', 'todavía no', '未完成'], ['無', 'no tiene', '無責任'], ['非', 'fuera de', '非公式'], ['諸', 'varios', '諸問題'], ['副', 'segundo', '副校長'], ['〜的', 'adjetivo', '現実的'], ['〜費', 'gasto', '交通費'], ['〜込み', 'incluido', '税込み'], ['〜沿い', 'a lo largo de', '線路沿い'], ['〜連れ', 'acompañado de', '家族連れ'], ['〜向け', 'pensado para', '子ども向け']])}`;
  if (id === 'cloze') return `<h2>📄 Texto con huecos</h2><div class="pcard">Lee el texto <b>entero</b> antes de contestar: la pista suele estar en la frase de después.</div><div class="pcard"><b>Conectores</b>: ¿lo que sigue continúa, contradice o explica lo anterior?</div><div class="pcard"><b>Final de frase</b>: ¿es pasado, plan, suposición o petición?</div>`;
  if (id === 'sit') return `<h2>🙋 Qué decir</h2><div class="pcard">Oyes una situación y tres frases, y eliges la que dirías <b>tú</b>. En el examen solo tienes un dibujo: las frases no están escritas. Sale en N5, N4 y N3.</div><div class="pcard"><b>¿Quién lo hace?</b> Es la trampa de siempre: ${jpHTML('{撮|と}って ください')} (hazme la foto) · ${jpHTML('{撮|と}りましょうか')} (¿te la hago yo?).</div><div class="pcard"><b>¿Pides permiso o pides un favor?</b> ${jpHTML('{開|あ}けても いいですか')} (¿puedo abrir?) · ${jpHTML('{開|あ}けて いただけますか')} (¿me abre?).</div><div class="pcard"><b>Dar y recibir</b>: ${jpHTML('{借|か}りる')} (tomar prestado) / ${jpHTML('{貸|か}す')} (prestar); ${jpHTML('{預|あず}かる')} (quedarse algo para cuidarlo) / ${jpHTML('{預|あず}ける')} (dejarlo a otro).</div>`;
  if (id === 'write') return `<h2>⌨️ Escribir</h2><div class="pcard">Reconocer una palabra es la mitad del camino. Escribirla <b>sin opciones delante</b> es lo que la deja lista para hablar.</div><div class="pcard"><b>Tocando</b>: elige las sílabas. ゛ y ゜ cambian la última (か → が, は → ぱ) y 小 la hace pequeña (や → ゃ, つ → っ).</div><div class="pcard"><b>Con teclado</b>: escribe en romaji y se convierte solo. <b>n'</b> para ん delante de vocal o «y» (<b>hon'ya</b> → ほんや), consonante doble para っ (<b>kitte</b> → きって) y guion para ー.</div><div class="pcard">Si te quedas cerca, te dice en qué fijarte y puedes corregirlo una vez. Fallar aquí <b>no quita estrellas</b>.</div>`;
  return `<h2>👂 Dictado</h2><div class="pcard"><b>Vocales largas</b>: duran el doble y cambian el significado. おばさん (tía) / おばあさん (abuela). La «o» larga se escribe casi siempre おう, y la «e» larga, えい.</div><div class="pcard"><b>っ pequeña</b>: una pausa corta. きて (ven) / きって (sello).</div><div class="pcard"><b>Con o sin ゛</b>: か / が, た / だ. ${jpHTML('{柿|かき}')} (caqui) / ${jpHTML('{鍵|かぎ}')} (llave).</div><div class="pcard"><b>ん</b> cuenta como una sílaba entera: ほん son dos.</div><div class="small">Puedes repetir el audio con 🔊 todas las veces que quieras.</div>`;
}
async function drillMenu(d) {
  for (;;) {
    const pc = drillPct(d[0]), c = await choose(['▶️ Empezar (10)', '📘 Ver la regla', 'Volver'], { cls: 'menu', prompt: { es: `${d[1]} <b>${d[2]}</b>${pc === null ? '' : `<br>Últimas respuestas: ${pc}% de aciertos`}` } });
    if (c === 0) { const list = []; for (let k = 0; k < 10; k++) { const q = d[3](); if (q) list.push({ id: d[0], q: () => q }); } if (!list.length) { await say({ who: 'Sakura', es: 'Aprende unas cuantas sílabas más hablando con la gente y vuelve a probar.' }); continue; } await runSet(d[2], list); }
    else if (c === 1) await showOverlay('panel lread rule', ruleHTML(d[0]) + '<button class="close">✖</button>');
    else return;
  }
}
// Menú Practicar: arriba lo de cada día y debajo un grupo por habilidad. Cada ejercicio está en un solo grupo.
// [icono, nombre, qué hay dentro, [ejercicios: id de DRILLS o [nombre, explicación, función]]]
const PRACTICE = [
  ['📖', 'Leer', 'Textos, historias y cosas reales', [
    ['📖 Textos de lectura', 'Cortos y largos, con preguntas', () => showTexts(S.level, ['L'])], ['📗 Historias cortas', 'Con palabras que ya conoces; tócalas para ver qué significan', () => storyMenu()], ['🪧 Cosas reales', 'Cartas, carteles, horarios, formularios…', () => papelMenu()]]],
  ['🎧', 'Escuchar', 'Diálogos, la calle y dictado', [
    ['🎧 Diálogos y avisos', 'Con preguntas, como en el examen', () => showTexts(S.level, ['E', 'G', 'C'])], ['🏙️ Escucha real', 'A velocidad natural y con ruido', () => realMenu()], 'resp', 'sit', 'dict']],
  ['🗣️', 'Hablar', 'Conversaciones y voz alta', [
    ['💬 Conversaciones', 'Contestas escribiendo lo que quieras', () => charlaMenu()], ['🗣️ Hablar en voz alta', 'Repetir, hablar a la vez y hacer un papel', () => speakMenu()]]],
  ['✍️', 'Escribir', 'Textos, palabras y trazos', [
    ['📝 Escribir un texto', 'Mensajes, notas, diario…, con corrección', () => textMenu()], 'write', ['✍️ Escribir a mano', 'Kanji y kana, trazo a trazo', () => drawMenu()]]],
  ['🧩', 'Gramática', 'Ordenar, partículas, conjugar…', ['order', 'part', 'conj', 'matiz', 'star', 'cloze']],
  ['🔤', 'Palabras', 'Contar, usos y significados', ['count', 'pair', 'para', 'uso', 'pieza']],
];
const DRILL_INFO = { resp: '¿Qué contestas?', sit: 'La frase para cada situación', dict: 'Escribe lo que oyes', write: 'Sin opciones, letra a letra', order: 'Coloca las piezas', part: 'は, が, を, に…', conj: 'Verbos y adjetivos', matiz: 'Estructuras que se parecen', star: 'Ordenar, como en el JLPT', cloze: 'Un texto entero, como en el JLPT', count: '一本, 二匹, 三枚…', pair: '開ける / 開く', para: 'Dos formas de decir lo mismo', uso: '¿En qué frase está bien?', pieza: 'Prefijos y sufijos' };
async function practiceGroup([icon, name, , list]) {
  for (let i = 0;;) {
    const c = await choose([...list.map(x => { if (typeof x !== 'string') return `${x[0]}<small>${x[1]}</small>`; return `${drillLabel(DRILLS.find(d => d[0] === x))}<small>${DRILL_INFO[x]}</small>`; }), 'Volver'], { cls: 'menu texts', start: i, prompt: { es: `${icon} <b>${name}</b>` } }), x = list[c];
    if (!x) return; i = c; if (typeof x === 'string') await tryDrill(DRILLS.find(d => d[0] === x)); else await x[2]();
  }
}
async function practice() {
  for (let i = 0;;) {
    const stuck = stuckList().length, c = await choose([`🔁 Repasar (${dueList().length})<small>Lo que estás a punto de olvidar</small>`, `🌅 Práctica del día ${dayDone() ? '✅' : ''}<small>10 ejercicios variados</small>`, `🪢 Lo que se me resiste (${stuck})<small>Lo que has olvidado varias veces</small>`, ...PRACTICE.map(g => `${g[0]} ${g[1]}<small>${g[2]}</small>`), 'Volver'], { cls: 'menu texts', start: i });
    if (c >= 0) i = c; if (c === 0) await review(); else if (c === 1) await dailySet(); else if (c === 2) await stuckSet(); else if (PRACTICE[c - 3]) await practiceGroup(PRACTICE[c - 3]); else return;
  }
}

// ---------- ¿Qué hago ahora? ----------
function todo() {
  const out = [], due = dueList().length, L = S.level, add = (icon, t, s, go) => out.push({ icon, t, s, go });
  const h = HISTORIA.find(x => (S.hist[x.id] === 1 || S.hist[x.id] === 2)) || HISTORIA.find(x => !histDone(x.id) && isOpen(x.map) && histReady(x));
  if (due >= 10) add('🔁', `Repasar ${Math.min(10, due)} de ${due}`, 'Están a punto de olvidarse', review);
  const sim = simOpen(); if (sim && !sim.done) add('⏱️', `Seguir el simulacro de ${LEVELS[sim.L].tag}`, `Parte ${sim.i + 1} de ${sim.secs.length}`, simMenu);
  if (!dayDone()) add('🌅', 'Práctica del día', streak() ? `Llevas ${streak()} ${streak() === 1 ? 'día' : 'días seguidos'}` : '10 ejercicios variados', dailySet);
  if (!spokeToday()) add('🗣️', 'Hablar en voz alta', 'Unas frases, para soltarte', speakMenu);
  const ch = S.level >= 1 && charlasOf(Math.min(5, S.level)).find(x => !charlaDone(x.id)); if (ch) add('💬', `Conversar: ${esc(ch.es)}`, `Contestas con tus palabras${charlaPlace(ch) ? ` · también con ${esc(ch.who)}, en ${esc(charlaPlace(ch))}` : ''}`, () => doCharla(ch));
  const te = S.level >= 1 && (temasOf(Math.min(5, S.level)).find(t => S.borrador && S.borrador.id === t.id) || temasOf(Math.min(5, S.level)).find(t => !temaDone(t.id))); if (te) add('📝', `Escribir: ${esc(te.es)}`, S.borrador && S.borrador.id === te.id ? 'Tienes un borrador a medias' : `${te.min} frases o más, con tus palabras`, () => doTema(te));
  const pa = S.level >= 1 && papelesOf(Math.min(5, S.level)).find(t => papelHits(t) === undefined); if (pa) add(PICON[pa.fmt], `Leer: ${esc(pa.es)}`, 'Una cosa real: decide qué harías', () => doPapel(pa));
  const oi = S.level >= 1 && canHear() && oidoOf(Math.min(5, S.level)).find(t => !(t.id in (S.oido || {}))); if (oi) add('🏙️', `Escucha real: ${esc(oi.es)}`, `${LUGAR[oi.place][1]} · a velocidad natural`, () => doOido(oi));
  const fd = fallosDue().length; if (fd) add('🔁', `Frases que no te salieron (${Math.min(5, fd)})`, 'De tus conversaciones', falloSet);
  const cu = S.level >= 1 && storyList().find(x => !(x.t.id in (S.reads || {})) && x.pct >= .7); if (cu) add('📗', `Leer: ${esc(cu.t.es)}`, `Historia corta · conoces el ${Math.round(cu.pct * 100)}% de sus palabras`, () => doStory(cu.t));
  if (h) add('⭐', `Historia: ${esc(h.es)}`, placeName(h.map).replace('Tokio · ', ''), () => say(S.hist[h.id] === 1 ? h.step.hint : S.hist[h.id] === 2 ? h.end.hint : `Busca a <b>${h.who}</b> en <b>${placeName(h.map)}</b>: lleva un <b>!</b> rojo encima.`));
  const v = vidaNow(); if (v) add(vidaPart(v) === 2 ? '🏚️' : '🎒', `${vidaPart(v) === 2 ? 'Segundo año' : 'Un año en Japón'}: ${esc(v.title)}`, placeName(v.map).replace('Tokio · ', ''), () => say(vidaHint(v)));
  for (const m of arcsNow().slice(0, 1)) add(ARCS.find(a => a.lvl === m.lvl).icon, `Misión ${LEVELS[m.lvl].tag}: ${esc(m.title)}`, REGIONS[arcStep(m).map].name.replace('Tokio · ', ''), () => say(arcHint(m)));
  const re = recAct(), rp = re ? null : recPair(); if (re) add('🎐', `Llevar el recado: ${esc(recNpc(re.m, re.b).name)}`, `${placeName(re.m).replace('Tokio · ', '')} · solo hoy`, () => say(`Busca a <b>${esc(recNpc(re.m, re.b).name)}</b> en <b>${placeName(re.m)}</b>: lleva un <b>?</b> naranja encima.`)); else if (rp) add('🎐', 'El juego del recado', 'Con las palabras que se te resisten', () => say(`Habla con <b>${esc(recNpc(G.mapId, rp.a).name)}</b>, aquí mismo: lleva un <b>!</b> naranja encima.`));
  for (const q of openQuests().slice(0, 2)) add('📜', esc(q.title), REGIONS[q.map].name.replace('Tokio · ', ''), () => say(q.steps[questState(q.id)].hint));
  if (cert() < 6) { const r = readiness(L), n = S.stamps.length, w = STAMPS_FOR[L]; if (cert() <= L) add('🎓', r >= READY && n >= w ? `¡Ya puedes hacer el examen de ${LEVELS[L].tag}!` : `Examen de ${LEVELS[L].tag}`, r >= READY && n >= w ? 'Preséntate cuando quieras' : `${Math.min(100, Math.round(r / READY * 100))}% de preparación · ${Math.min(n, w)} de ${w} sellos`, roadToN1); }
  if (due && due < 10) add('🔁', `Repasar ${due}`, 'Repaso corto', review);
  return out;
}
async function whatNow() {
  const l = todo(), c = await choose([...l.map(x => `${x.icon} ${x.t}<small>${x.s}</small>`), 'Volver'], { cls: 'menu texts' });
  if (l[c]) await l[c].go();
}
