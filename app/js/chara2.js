// 新しいキャラ（2026-11-26 作り替え）：正面向きの立ち1つを、部品とアンカーで組み立てる
//   部品：輪郭（頭）・目・まゆ・口（鼻つき）・ほお・前髪・後ろ髪・服。体は共通。絵とアンカーは assets/chara2/（元は dot/chara_parts/。キャラのセッションが書き出す）
//   絵は描き足さない。部品を、アンカーが決まった位置に来るように置いて重ねるだけ
//   見た目（look）：{ top・bottom・feet：服（上下バラ）の番号, rin, eye, brow, mouth, cheek, hairF, hairB, wear：部品の出どころの id（'c1' など。cheek・wear は '' ＝ なし）,
//                    v：{ eyeGap 目のはば, eyeY 目の高さ, browDy 目からまゆまで, mouthY 口の高さ, cheekGap・cheekDy ほお, hairS・hairDy・hairDx 髪の大きさ（％）・高さ・横の位置 } }
//                    colors：{ hair, skin, eye }（色変え。'#rrggbb'。ないときは元の色） }
//   v は、キャラ1を ±0 とした差（ドット）。はじめの値は、輪郭ごとのプリセット（parts.json の preset を、キャラ1との差に直した物）
//   前のキャラ（ななめ向き・6ポーズ・色変え）は archive/chara-v1/ と、git のタグ chara-v1
import { settings } from './store.js';
import { LOOK_CFG, prepLook, lookPose, px32, toCanvas } from './look2d.js';
const THREE = window.THREE;
const BASE = 'assets/chara2/';
export const SLOTS = [['rin', '輪郭'], ['eye', '目'], ['brow', 'まゆ'], ['mouth', '口'], ['cheek', 'ほお'], ['hairF', '前髪'], ['hairB', '後ろ髪'], ['wear', '服']];
// 服（上下バラ。parts.json の wears）：look の top・bottom・feet に、服の番号を入れる（'' ＝ なし）。どれか入っているときは、キャラの服（look.wear）は使わない
//   kind：'separate'＝トップスとボトムスを別の服と組み合わせてよい／'onepiece'＝上下つながった服（top に服ぜんぶ。着るとボトムスをはずす）
export const WEAR_PARTS = ['top', 'bottom', 'feet'];
export const WEAR_NAMES = { set: 'セット', top: 'トップス', bottom: 'ボトムス', feet: '足もと' };
const wearOf = (P, id) => P.J.wears.find(w => w.id === id);
// 服をえらぶ。kind：'set'（ひとそろい。v：'' ＝ インナー、キャラの id ＝ そのキャラの服、服の番号）／'top'・'bottom'・'feet'（その部分だけ。v：服の番号、'' ＝ なし）
export function pickWear(P, L, kind, v) {
  if (kind === 'set') { const w = wearOf(P, v); L.wear = w || !v ? '' : v; for (const k of WEAR_PARTS) L[k] = w && w.layers[k] ? v : ''; return; }
  if (L.wear) { L.wear = ''; for (const k of WEAR_PARTS) L[k] = ''; }   // キャラの服は分けられないので、ほかの部分はインナーから
  L[kind] = v;
  if (kind === 'top' && wearOf(P, v)?.kind === 'onepiece') L.bottom = '';
  if (kind === 'bottom' && v && wearOf(P, L.top)?.kind === 'onepiece') L.top = '';
}
export function wearOn(P, L, kind, v) {   // えらんでいるか
  if (kind !== 'set') return !L.wear && (L[kind] || '') === v;
  const w = wearOf(P, v); if (!w) return (L.wear || '') === v && (v || !WEAR_PARTS.some(k => L[k]));
  return !L.wear && WEAR_PARTS.every(k => (L[k] || '') === (w.layers[k] ? v : ''));
}
export const wearItems = (P, kind) => kind === 'set' ? ['', ...P.ids, ...P.J.wears.map(w => w.id)] : ['', ...P.J.wears.filter(w => w.layers[kind]).map(w => w.id)];
export const wearName = (P, kind, v) => (v === '' ? (kind === 'set' ? 'インナー' : 'なし') : P.J.chars[v] ? P.J.chars[v].wear : wearOf(P, v)?.name || v);
// 表情：口・まゆ・目の組み合わせ（2026-11-26 くりた：口とまゆは全キャラ共有、目はキャラごと）。look.face に id を入れる（'' ＝ ふだん）
//   eye：そのキャラの目の差分（chars.<c>.eyes の id）、brow：まゆの差分（chars.<c>.brows）、mouth：共有の口（shared.mouths）。ないキャラは、ふだんの物のまま
export const FACES = [
  ['', 'ふだん', {}], ['smile', '笑顔', { brow: 'gentle', mouth: 'smile' }], ['grin', 'にっこり', { eye: 'smile', brow: 'gentle', mouth: 'grin' }],
  ['close', '目をとじる', { eye: 'close', mouth: 'smile' }], ['wink', 'ウインク', { eye: 'wink', mouth: 'smirk' }], ['wow', 'おどろき', { brow: 'up', mouth: 'o' }],
  ['komari', '困り', { brow: 'trouble', mouth: 'wave' }], ['shy', '照れ', { eye: 'smile', brow: 'trouble', mouth: 'shy' }], ['smug', 'ニヤリ', { eye: 'smug', mouth: 'nyari' }],
  ['muu', 'むっ', { brow: 'angry', mouth: 'he' }], ['jito', 'ジト目', { eye: 'jito', mouth: 'flat' }],   // ジト目：目は黒目・白目のある絵（2026-11-27）
];
const FACE = Object.fromEntries(FACES.map(([id, , f]) => [id, f]));
// ふだんの10この表情のほかの表情（1-1 の「おいしい」「かんぱい」など。2026-12-02）：faceParts.uniqueExprs。look.face は 'u:<表情>'。その表情がないキャラでは、ふだんの顔
//   前の「キャラだけの表情（固有）」のしくみは、2026-12-02 くりた「固有ってシステム消そう」でなくした（manifest の unique を消した。固有ポーズはそのまま）
const D2_BASE_FACES = ['normal', 'egao', 'smile', 'close', 'wink', 'surprise', 'trouble', 'shy', 'angry', 'jito'];
const d2ExtraFaces = G => (G.faces || []).filter(e => !D2_BASE_FACES.includes(e));
export const isFace = id => !id || !!FACE[id] || /^u:[a-z0-9_]+$/.test(id);
export const facesOf = (P, L) => { const C = L?.big && P.big?.J.chars[L.big], F = C?.faceParts; return [...FACES, ...(F?.uniqueExprs || []).filter(e => F.exprs.includes(e)).map(e => [`u:${e}`, C.faceNames?.[e] || e, {}])]; };
// 持ち物・かざり：look.items に、物の番号をならべる。同じ所（attach）に付く物は1つだけ（紙袋とぬいぐるみは、どちらも右手）
//   置き方：そのキャラの attach の点 + (絵の位置 − キャラ1での付く点)。頭に付く物（head）は、頭の大きさ（headW）に合わせて伸び縮みさせ、かしげ・向きでも頭といっしょに動く
export const itemList = P => P.J.items;
export function toggleItem(P, L, id) {
  const it = P.J.items.find(q => q.id === id); if (!it) return; const cur = L.items || [];
  L.items = cur.includes(id) ? cur.filter(q => q !== id) : [...cur.filter(q => P.J.items.find(r => r.id === q)?.attach !== it.attach), id];
  if (!L.items.length) delete L.items;
}
export const NONE = { cheek: 'なし', wear: 'インナー' };   // 「なし」をえらべる部品
// 動かせる値：[名前, 画面の名前, 下限, 上限, 説明]
// 値はどれも「キャラ1（1つめの輪郭）を ±0 とした差」で持つ（2026-11-26 くりた：キャラごとにすてきなバランスを作り、入れるときはキャラ1を ±0 の基準にする）
//   絵から測った数字（parts.json の preset）は、読みこむときにキャラ1との差に直す（chars.<id>.rel）。組み立てるときに、キャラ1の数字を足して元にもどす
export const VALS = [
  ['eyeGap', '目のはば', -12, 18, '左右の目の間。＋で広く'], ['eyeY', '目の高さ', -13, 13, '＋で下へ'], ['browDy', 'まゆの高さ', -11, 7, '＋で目に近く'],
  ['mouthY', '口の高さ', -8, 12, '＋で下へ'], ['cheekGap', 'ほおのはば', -15, 27, '左右のほおの赤みの間。＋で広く'], ['cheekDy', 'ほおの高さ', -7, 11, '＋で下へ'],
];
const FACE_KEYS = VALS.map(q => q[0]);
// 髪の調整（お着替えの「髪」のタブに出す）。輪郭に合わせた大きさ・位置から、どれだけ変えるか。0 ＝ 合わせたまま
export const HAIR_VALS = [
  ['hairS', '髪の大きさ', -12, 12, '％。輪郭に合わせた大きさから'], ['hairDy', '髪の高さ', -12, 12, 'ドット。小さいほど上'], ['hairDx', '髪の横の位置', -8, 8, 'ドット。小さいほど左'],
];
const WEAR_COL = ['#f4efe4', '#e8e0d0', '#d8c3a5', '#c99a6a', '#8a5a3c', '#5a4636', '#33363d', '#6a6f78', '#3d4f80', '#7a9ad0', '#8fae8b', '#4f7a5a', '#f2a7b6', '#c2405a', '#7a2a3a', '#b8a0d8', '#e8c860'];
export const COLORS = { hair: { name: '髪の色', list: ['#a8643c', '#6b4226', '#2b2224', '#e6c070', '#f4e2a8', '#b8a898', '#f09ab8', '#e2667a', '#c8ccd8', '#8a6ce0', '#3b5fb8', '#5fb8c8', '#6fbf8a'] },
  eye: { name: '目の色', list: ['#3a6fd8', '#5fb8e8', '#2f8c5a', '#8a4cbc', '#c23a52', '#e08a2a', '#d4a22a', '#7a4a2a', '#e2667a', '#3ed6c4', '#6a7088'] },
  skin: { name: '肌の色', list: ['#fff4e9', '#ffeddd', '#ffe6d2', '#fde0c8', '#fbd9bf', '#f6ceb0', '#f1c4a0', '#eaba94', '#e4b088', '#dea87e', '#d9a074'] },   // 2026-12-01 くりた「一番薄いの一番濃いのはこのまま、間にもう一段階ずつ」（間は、となりの2色のまん中）。2026-12-14 くりた「ｂでいい…いまの１との間もあれば他と同じくらいの感覚で」＝白い肌 #fff4e9 と、前のいちばん明るい色 #ffe6d2 とのまん中 #ffeddd を先頭に足した
  top: { name: 'トップスの色', list: WEAR_COL }, bottom: { name: 'ボトムスの色', list: WEAR_COL },   // 服の色（2026-12-01 くりた「服の色変更機能っていける？」→ ボード「A」→「入れて」）。いちばん多い色の系統だけをかえる（d2WearCol）
  lash: { name: 'まつげの色', list: ['#000000', '#3a2418', '#5a3524', '#7a4a2c', '#a8643c', '#7a2a3a', '#6a4a8a', '#3b4a7a', '#2f5a4a'] },   // まつげの色（2026-12-04）
  brow: { name: 'まゆの色', list: ['#3a2418', '#5a3524', '#7a4a2c', '#a8643c', '#c99a5a', '#e0bf7a', '#9a8a80', '#d0607a', '#6a4a8a', '#3b4a7a'] } };   // まゆの色（2026-12-01 くりた「眉毛の色も変えれる機能欲しい」）   // 濃い方の4つ（#c08458・#a86c48・#8a5638・#6b4330）はやめた（2026-12-01 くりた「そこまでいくと粗がでます」「４つ減らそう」）
const HAIR0 = { hairS: 0, hairDy: 0, hairDx: 0 };
// 輪郭のプリセット（顔のバランス）に替える。髪の調整は、そのまま残す
export const presetOf = (P, rin, v = {}) => ({ ...P.J.chars[rin].rel, ...Object.fromEntries(Object.keys(HAIR0).map(k => [k, v[k] ?? 0])) });
// カードの中のコマ：前のキャラと同じ 272×376（足もとが下から1行め）。新しい絵（256×384・足もと 371 行）を、足もとをそろえて入れる
export const FRAME = [272, 376], OFF = [8, 4];

let parts = null;
// まとめファイル（packs/p_….bin。フォルダごとの png のつなぎ合わせ）から1まい取り出す（2026-12-03 アプリで読みこみが遅い：1まいずつ読むと、保存からでも1まい 0.3秒以上）
//   index に入っていない絵（手もとの開発中など）は、いままでどおり1まいずつ読む
const PACKS = new Map();
const packOf = name => PACKS.get(name) || (PACKS.set(name, fetch('packs/' + name).then(r => { if (!r.ok) throw new Error(name); return r.blob(); }).then(async b => {   // 'TQP1' ＋ 目次の長さ ＋ 目次 ＋ png
  const h = new DataView(await b.slice(0, 8).arrayBuffer()); if (h.getUint32(0) !== 0x54515031) throw new Error(name); const n = h.getUint32(4, true), list = JSON.parse(await b.slice(8, 8 + n).text()), map = {}; let off = 8 + n;
  for (const [f, len] of list) { map[f] = [off, len]; off += len; } return { b, map }; }).catch(e => { PACKS.delete(name); throw e; })), PACKS.get(name));
function packImage(dirs, src) {
  const i = src.lastIndexOf('/'), name = dirs && dirs[src.slice(0, i)], f = src.slice(i + 1).replace(/\.png$/, ''); if (!name) return image(src);
  return packOf(name).then(({ b, map }) => { const e = map[f]; if (!e) return image(src); return new Promise((ok, ng) => { const u = URL.createObjectURL(b.slice(e[0], e[0] + e[1], 'image/png')), im = new Image(); im.onload = () => ok(im); im.onerror = () => { URL.revokeObjectURL(u); ng(new Error(src)); }; im.src = u; }); }).catch(() => image(src));   // 切りわけはコピーしない（blob.slice）。URL は消さない（あとで絵を描きなおすことがあるため）
}
const image = (src, retry = 1) => new Promise((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => retry > 0 ? setTimeout(() => image(src, retry - 1).then(ok, ng), 400) : ng(new Error(src)); i.src = src; });   // 読みそこねたら1回だけ読みなおす（2026-12-02：いちどに何百まいも読むと、たまに1まい落ちて、うでが欠けたままになった）
// 2026-11-27 くりた：前の版のキャラ（256×384 の部品で組むキャラ1〜4）は外して、b版（1.5倍のキャラ1b・キャラ0）だけにする。
//   前の版は git のタグ chara2-small（絵は dot/chara_parts/）。下の組み立ては残してあるが、SMALL が false のあいだは読みこまない
const SMALL = false;
// ぜんぶの絵を読み終えてから（お着替え・写真・見本帳など、ほかの子や服も出す所）
// その見た目に要る絵だけ、すぐ読む（2026-12-02 くりた「髪が読み込まなくなった」：お着替えを先に出すようにしたら、ぜんぶの絵がそろう前にえらんだ髪などが出なかった）。
//   新しく読んだ物があれば true（組んだ絵の覚えも消すので、もう一度 compose すれば出る）
export async function loadLook(P, L) {
  const D2 = P.big?.D2; if (!D2) return false; let k = null; try { k = d2KeysForLook(P, fixLook(P, L)); } catch { k = null; } if (!k) return false;
  const need = [...k].filter(n => D2._names.has(n) && !D2._loaded.has(n)); if (!need.length) return false;
  await D2._load(need); P.cache.clear(); P.gen = (P.gen | 0) + 1; return true; }
export const loadPartsFull = () => loadParts().then(P => (P.big?.full || Promise.resolve()).then(() => { if (!P._fullDone) { P._fullDone = true; P.cache.clear(); P.gen = (P.gen | 0) + 1; } return P; }));   // 全部そろったら、それまでに組んだ絵の覚え（足りない絵のまま組んだかもしれない）を消す
// その見た目に使う絵の名前（デバッグ2版の子のときだけ。ほかの子は null ＝ ぜんぶ読む）
function d2KeysForLook(P, L) {
  const D2 = P.big.D2, N = D2._names, cfg = D2.cfg, G = cfg[L.big]; if (!G) return null;
  const own = new Set(), pre = new Set(['sotai/']), keys = new Set(), addChar = c => { const g = cfg[c]; if (!g) return; own.add(g.dir); if (g.sotaiDir) pre.add(g.sotaiDir.replace(/\/?$/, '/')); };
  addChar(L.big);
  { const E = L.eyes && (G.eyes || []).find(q => q.id === L.eyes && q.dir); if (E) pre.add(`${G.dir}/${E.dir}/`); }   // 目の種類の顔の絵
  { const E = L.brows && (G.brows || []).find(q => q.id === L.brows && q.dir); if (E) pre.add(`${G.dir}/${E.dir}/`); }   // 眉の種類の眉の絵
  if (L.hair15) { if (D2.hairs[L.hair15]) pre.add(D2.hairs[L.hair15].dir + '/'); else addChar(L.hair15); }
  for (const v of Object.values(L.p15 || {})) { if (!v) continue; const [c, w] = String(v).split('.'), g = cfg[c]; if (!g) continue; if (w === 'uniform') addChar(c); else { const O = g.outfits && !Array.isArray(g.outfits) ? g.outfits[w] : null; if (O) pre.add(O.dir + '/'); else addChar(c); } }
  if (L.w15 === 'design') for (const v of Object.values(G.wear || {})) { const [c] = String(v).split('.'); addChar(c); }
  for (const id of itemsOn15(P, L)) { const q = P.big.J.items.find(x => x.id === id)?.d2; if (!q) continue; if (q.catalog) { keys.add(q.file); if (q.back) keys.add(q.back); } else { const g = cfg[q.owner]; if (g) keys.add(`${g.dir}/${q.file}`); } }
  for (const n of N) { const i = n.indexOf('/'); if (own.has(n.slice(0, i)) && n.indexOf('/', i + 1) < 0) keys.add(n); else for (const p of pre) if (n.startsWith(p)) { keys.add(n); break; } }
  return keys; }
export function loadParts() {
  return parts || (parts = (async () => {
    if (!SMALL) {   // b版だけ：前の版の絵は読まない（大きさの目もり J.size だけ持つ）
      const big = await loadBig(), J = { size: [256, 384], chars: {}, wears: [], items: [], shared: {}, wearOrder: WEAR_PARTS };
      const P = { J, IM: {}, ids: [], base: {}, big, bigIds: big.ids, cache: new Map(), tex: new Map(), hair: new Map(), tint: new Map() };
      let first = null; try { first = big.D2 ? d2KeysForLook(P, homeLook(P)) : null; } catch { first = null; }   // ホームの見た目の絵（その子・髪型・服・小物）だけ先に読む。わからないときは、ぜんぶ読んでから
      if (first) await big.D2._load(first);
      big.full = (async () => { if (big.D2) await big.D2._load(big.D2._names, first ? 48 : 0); await big.loadIM(); })();   // のこり（ほかの子・髪型・服・小物・前の版の絵）はうしろで
      if (!first) await big.full;
      return P;
    }
    const J = await (await fetch(BASE + 'parts.json')).json(), IM = { body: await image(BASE + J.body), w: {} }, ids = Object.keys(J.chars);
    J.wears = J.wears || []; J.wearOrder = J.wearOrder || WEAR_PARTS;
    // 表情の差分：キャラごとの目（eyes）・まゆ（brows）、共有の口（shared.mouths）
    J.shared = J.shared || {}; IM.mouths = {}; for (const c of ids) IM[c] = {};
    await Promise.all([...ids.flatMap(c => [...(J.chars[c].eyes || []).flatMap(e => ['L', 'R'].filter(q => e[q]).map(async q => { IM[c][`eye${q}_${e.id}`] = await image(`${BASE}${c}/eye${q}_${e.id}.png`); if (e[q].x2) IM[c][`eye${q}_${e.id}@2x`] = await image(`${BASE}${c}/eye${q}_${e.id}@2x.png`); })),
      ...(J.chars[c].brows || []).flatMap(e => ['L', 'R'].filter(q => e[q]).map(async q => { IM[c][`brow${q}_${e.id}`] = await image(`${BASE}${c}/brow${q}_${e.id}.png`); if (e[q].x2) IM[c][`brow${q}_${e.id}@2x`] = await image(`${BASE}${c}/brow${q}_${e.id}@2x.png`); }))]),   // 差分の2倍（<部品>_<id>@2x.png・L.x2／R.x2）もあれば読む
      ...(J.shared.mouths || []).map(async m => { IM.mouths[m.id] = await image(`${BASE}shared/mouth_${m.id}.png`); if (m.x2) IM.mouths[m.id + '@2x'] = await image(`${BASE}shared/mouth_${m.id}@2x.png`); })]);
    // 持ち物・かざり（items）：<id>_front.png・<id>_back.png
    J.items = J.items || []; IM.items = {};
    await Promise.all(J.items.flatMap(it => { IM.items[it.id] = {}; return ['front', 'back'].filter(k => it[k]).map(async k => { IM.items[it.id][k] = await image(BASE + it[k].file); }); }));
    await Promise.all(J.wears.flatMap(w => { IM.w[w.id] = {}; return Object.entries(w.layers).map(async ([k, f]) => { IM.w[w.id][k] = await image(BASE + f); }); }));   // 服（上下バラ）：wear/<番号>/{top,bottom,feet}.png
    await Promise.all(ids.flatMap(c => { return ['rinkaku', 'hair_front', 'hair_back', 'wear', 'wear_hide', ...Object.keys(J.chars[c].pieces)].map(async n => { IM[c][n] = await image(`${BASE}${c}/${n}.png`); }); }));
    // 顔の部品の2倍（pieces.<部品>.x2 がある物）：<c>/<部品>@2x.png（くりた決定「顔のパーツは2倍の細かさ」。体・髪・服は 256×384 のまま）
    await Promise.all(ids.flatMap(c => Object.entries(J.chars[c].pieces).filter(([, q]) => q.x2).map(async ([n]) => { IM[c][n + '@2x'] = await image(`${BASE}${c}/${n}@2x.png`); })));
    const base = J.chars[ids[0]].preset; for (const c of ids) J.chars[c].rel = Object.fromEntries(FACE_KEYS.map(k => [k, (J.chars[c].preset[k] ?? base[k]) - base[k]]));   // キャラ1との差
    const big = await loadBig().catch(e => { console.warn('1.5倍のキャラを読みこめませんでした', e); return null; });
    return { J, IM, ids, base, big, bigIds: big ? big.ids : [], cache: new Map(), tex: new Map(), hair: new Map(), tint: new Map() };
  })().catch(e => { parts = null; throw e; }));
}
// キャラのプリセット：そのキャラの部品とバランスを、ひとそろい（色は元の色、髪の調整は 0）。名前は、ならび順に「キャラ1」「キャラ2」…
export const charaLook = (P, id) => isBig(P, id) ? bigLook(P, id) : ({ ...Object.fromEntries(SLOTS.map(([k]) => [k, k === 'cheek' && !P.J.chars[id].pieces.cheekL ? '' : id])), v: presetOf(P, id) });
// 同じ番号の作り直し（c0n など）は「（新）」をつける
// 新しい id（c5_2 など）は「5-2」の名前のまま（2026-11-30 出席番号をなくした）
export const charaName = (P, id) => isBig(P, id) ? (/^c\d+_\d+$/.test(id) ? P.big.J.chars[id].name || id : P.big.J.chars[id].number != null ? `${P.big.J.chars[id].number}番${id.endsWith('n') && P.big.ids.some(c => c !== id && P.big.J.chars[c].number === P.big.J.chars[id].number) ? '（新）' : ''}` : P.big.J.chars[id].name) : `キャラ${P.ids.indexOf(id) + 1}`;
// はじめの見た目：最初の子（1つめの id）の部品とバランス
export const firstLook = P => !SMALL ? bigLook(P, P.big.ids[0]) : ({ ...Object.fromEntries(SLOTS.map(([k]) => [k, P.ids[0]])), v: presetOf(P, P.ids[0]) });
// 見た目をととのえる（前のキャラの見た目や、欠けた項目は、はじめの見た目で埋める）
// id の切りかえ（2026-11-30 くりた「出席番号はなくす。コンペの番号-その中の番号で呼ぶ」）：前の id で残っている見た目（ホーム・カード・コーデ）を、新しい id に読みかえる
const RENAME15 = { c31n: 'c5_1', c32n: 'c5_2', c33n: 'c5_3' };
const BOTSU15 = 'c5_2';   // ボツにして部品ごと消した子（2026-11-30 くりた「部品ごと消す」）の見た目・カードは、この子にかえて出す
const RENAME15_HAIR = { '31番のデザイン': '5-1のデザイン', '32番のデザイン': '5-2のデザイン', '33番のデザイン': '5-3のデザイン' };
const RENAME15_WEAR = { 'c1_1.knit2A': 'c1_1.knit_waffle_sax', 'c1_1.KnitF2': 'c1_1.knit_border_navy', 'c1_1.KnitC': 'c1_1.knit_fairisle_red', 'c1_1.KnitE': 'c1_1.knit_offshoulder_pink', 'c1_1.Knit2D': 'c1_1.knit_argyle_green', 'c1_1.miyazakiH': 'c1_1.coat_down_charcoal', 'c1_1.miyaC': 'c1_1.coat_camel' };   // 服の名前をジャンルでそろえた（2026-12-01）：前の名前で残っている見た目の服・小物を読みかえる
const renWear = s => { const m = String(s).match(/^(c1_1)[._]([A-Za-z0-9]+)(?=$|[._])/); const n = m && RENAME15_WEAR[`${m[1]}.${m[2]}`]; return n ? n.replace('.', String(s)[4]) + String(s).slice(m[0].length) : s; };
const ren = s => { const m = String(s).match(/^(c\d+n)(?=$|[._])/); return m && RENAME15[m[1]] ? RENAME15[m[1]] + String(s).slice(m[1].length) : s; };   // 'c31n' 'c31n.uniform.top' 'c31n_AF' → c5_1…
function renameLook(L) {
  if (!L || typeof L !== 'object') return L; const o = { ...L };
  for (const k of ['big', 'hair15']) if (o[k]) o[k] = ren(o[k]);
  if (RENAME15_HAIR[o.h15]) o.h15 = RENAME15_HAIR[o.h15];
  if (o.p15) o.p15 = Object.fromEntries(Object.entries(o.p15).map(([k, v]) => [k, v ? renWear(ren(v)) : v]));
  if (Array.isArray(o.items15)) o.items15 = o.items15.map(q => renWear(ren(q)));
  if (o.big === 'c1_1' && o.w15 && RENAME15_WEAR['c1_1.' + o.w15]) o.w15 = RENAME15_WEAR['c1_1.' + o.w15].slice(5);
  return o;
}
export function fixLook(P, L) {
  L = renameLook(L);
  if (L?.big) return isBig(P, L.big) ? fixBig(P, L) : isBig(P, BOTSU15) ? fixBig(P, { ...L, big: BOTSU15, hair15: undefined }) : firstLook(P);   // 1.5倍のキャラ。消した子（ボツ）の見た目は 5-2 に
  if (!SMALL) return firstLook(P);   // 前の版のキャラの見た目は、b版のはじめの見た目（キャラ1b）に
  const d = firstLook(P); if (!L || !P.J.chars[L.rin]) return d;
  const o = { v: { ...HAIR0, ...P.J.chars[L.rin].rel, ...(L.v || {}) } };
  if (o.v.eyeY > 40) for (const k of FACE_KEYS) o.v[k] -= P.base[k];   // 前の形（絵の中の行・はばそのもの）で残した見た目は、キャラ1との差に直す
  for (const [k] of SLOTS) o[k] = P.J.chars[L[k]] ? L[k] : (NONE[k] && L[k] === '' ? '' : d[k]);
  if (o.cheek && !P.J.chars[o.cheek].pieces.cheekL) o.cheek = '';
  for (const k of WEAR_PARTS) { const w = wearOf(P, L[k]); o[k] = w && w.layers[k] ? w.id : ''; }
  if (WEAR_PARTS.some(k => o[k])) o.wear = '';
  const its = (L.items || []).filter(id => P.J.items?.some(q => q.id === id)); if (its.length) o.items = its;
  const col = Object.fromEntries(['hair', 'skin', 'eye'].filter(k => /^#[0-9a-f]{6}$/i.test(L.colors?.[k] || '')).map(k => [k, L.colors[k]])); if (Object.keys(col).length) o.colors = col;
  return o;
}
// ふだんの見た目（ホームのお着替え）と、そのカードの見た目（カードに残してあればそれ）
export const homeLook = P => fixLook(P, settings.chara2);
export const lookOf = (P, st) => { const L = st?.look?.rin || st?.look?.big ? fixLook(P, st.look) : homeLook(P), o = {}; for (const k of ['tilt', 'lean', 'wind']) if (+st?.photo?.[k]) o[k] = +st.photo[k]; if (st?.photo?.face && isFace(st.photo.face)) o.face = st.photo.face; if (L.big && typeof st?.photo?.pose15 === 'string' && st.photo.pose15) o.pose15 = st.photo.pose15; if (Array.isArray(st?.photo?.look) && (+st.photo.look[0] || +st.photo.look[1])) o.look = [+st.photo.look[0] || 0, +st.photo.look[1] || 0]; return Object.keys(o).length ? { ...L, ...o } : L; };   // 首のかしげ・腰・風・頭の向き（photo.look＝[横, 上下]。2026-12-10 くりた「撮影にもこの機能」）は、撮影の設定（photo）から
export const has = (P, k, c) => k !== 'cheek' || !!P.J.chars[c].pieces.cheekL;
export const itemName = (P, k, c) => (c === '' ? NONE[k] : k === 'wear' ? P.J.chars[c].wear : k === 'rin' ? `${P.J.chars[c].name}（${P.J.chars[c].rin}）` : P.J.chars[c].name);

// ---- 色変え（髪・肌）：絵の色を、えらんだ色に置きかえる。明るさの段（影・光）と、色あいの小さな差は、元の絵のまま残す ----
//   look.colors：{ hair:'#rrggbb', skin:'#rrggbb', eye:'#rrggbb' }（ない部位は、元の色のまま）
//   髪：その髪の絵で、いちばん多い色を「基準の色」とする。基準と色あいが大きくちがう所（リボンなどの飾り）は変えない
//   肌：輪郭の絵で、いちばん多い色が基準。体・輪郭の中の肌の色と、服の絵にまざっている「まったく同じ肌の色」だけを変える（インナーの白は変えない）
const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function rgb2hsl(r, g, b) {
  r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn), h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}
function hsl2rgb(h, s, l) {
  if (s === 0) return [l * 255, l * 255, l * 255];
  const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
}
const hueGap = (a, b) => { const d = Math.abs(a - b) % 1; return Math.min(d, 1 - d); };
const pixels = im => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); return [c, x, x.getImageData(0, 0, c.width, c.height)]; };
// 絵の中で、いちばん多い色（まっ黒に近い線と、only に入らない色はのぞく）
function mainColor(d, only = null) {
  const n = new Map(); for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128 || d[i] + d[i + 1] + d[i + 2] < 150) continue; const k = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; if (only && !only(d[i], d[i + 1], d[i + 2])) continue; n.set(k, (n.get(k) || 0) + 1); }
  let best = 0, bn = 0; for (const [k, v] of n) if (v > bn) { bn = v; best = k; } return [best >> 16, (best >> 8) & 255, best & 255];
}
const skinLike = (r, g, b) => { const [h, s, l] = rgb2hsl(r, g, b); return (h < .12 || h > .97) && s > .25 && l > .45 && l < .93; };
// 色の置きかえの式を作る。ref：基準の色、hex：えらんだ色、hi：その絵の中でいちばん明るい色の明るさ
function mapper(ref, hex, hi) {
  const R = rgb2hsl(...ref), T = rgb2hsl(...hex2rgb(hex)), rl = Math.min(.98, Math.max(.02, R[2])), gap = Math.min(.3, Math.max(0, hi - rl) * 1.15), base = Math.min(T[2], .95 - gap);
  return (r, g, b) => {
    const o = rgb2hsl(r, g, b), lit = o[2] > rl;
    const l = Math.max(0, Math.min(1, lit ? base + (o[2] - rl) * 1.15 : o[2] * base / rl));      // 影は同じ割合で暗く、光は元と同じ差だけ明るく（明るすぎる色は、土台を少し下げて差を守る）
    const s = T[1] < .08 ? T[1] + (lit ? .05 : 0) : Math.max(0, Math.min(1, R[1] > .15 ? o[1] * T[1] / R[1] : T[1]));
    let dh = o[0] - R[0]; dh -= Math.round(dh);
    return hsl2rgb((T[0] + dh + 1) % 1, s, l);
  };
}
// 絵 im の色を置きかえた絵を返す（同じ頼みは使い回す）。kind：'hair'／'skin'／'skinIn'（服の中の肌）
function tint(P, im, kind, hex, key) {
  if (!hex || !/^#[0-9a-f]{6}$/i.test(hex)) return im;
  const ck = `${key}/${kind}/${hex}`; if (P.tint.has(ck)) return P.tint.get(ck);
  const [c, x, D] = pixels(im), d = D.data, cache = new Map();
  if (!P.skin) { const [, , B] = pixels(P.IM[P.ids[0]].rinkaku); P.skin = { ref: mainColor(B.data, skinLike), set: new Set() };   // 肌の基準の色と、体・輪郭に出てくる肌の色の一覧
    for (const src of [P.IM.body, ...P.ids.map(i => P.IM[i].rinkaku)]) { const q = pixels(src)[2].data; for (let i = 0; i < q.length; i += 4) if (q[i + 3] > 127 && skinLike(q[i], q[i + 1], q[i + 2])) P.skin.set.add((q[i] << 16) | (q[i + 1] << 8) | q[i + 2]); } }
  // 目：色のついた所（黒目）だけ。白目・光・まつ毛・まぶたの線は変えない。基準は、黒目の色のうち、明るさがまん中に近い色
  const vivid = (r, g, b) => Math.max(r, g, b) - Math.min(r, g, b) >= 40;
  const eyeRef = () => { const n = new Map(); for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 127 && Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) >= 60) { const k = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; n.set(k, (n.get(k) || 0) + 1); }
    let best = [128, 128, 128], bd = 9; for (const [k, v] of n) { if (v < 3) continue; const c = [k >> 16, (k >> 8) & 255, k & 255], e = Math.abs(rgb2hsl(...c)[2] - .5); if (e < bd) { bd = e; best = c; } } return best; };
  const ref = kind === 'hair' ? mainColor(d) : kind === 'eye' ? eyeRef() : P.skin.ref, rh = rgb2hsl(...ref)[0];
  const use = kind === 'eye' ? (r, g, b) => vivid(r, g, b) && hueGap(rgb2hsl(r, g, b)[0], rh) < .15
    : kind === 'hair' ? (r, g, b) => { const [h, s] = rgb2hsl(r, g, b); return s < .22 || hueGap(h, rh) < .14; }      // 髪：色あいが近い所と、色みのうすい所（線・白っぽい光）。リボンなどは変えない
    : (r, g, b) => P.skin.set.has((r << 16) | (g << 8) | b) || (kind === 'skin' && (() => { const [h, s, l] = rgb2hsl(r, g, b); return hueGap(h, rh) < .08 && s > .2 && l < .93; })());   // 肌：肌の色と、同じ色あいのこい線（輪郭の線）
  let hi = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 127 && use(d[i], d[i + 1], d[i + 2])) hi = Math.max(hi, rgb2hsl(d[i], d[i + 1], d[i + 2])[2]);
  const f = mapper(ref, hex, kind === 'skin' || kind === 'skinIn' ? rgb2hsl(...ref)[2] + .04 : hi);
  for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; const k = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; let v = cache.get(k);
    if (v === undefined) { v = use(d[i], d[i + 1], d[i + 2]) ? f(d[i], d[i + 1], d[i + 2]).map(Math.round) : null; cache.set(k, v); }
    if (v) { d[i] = v[0]; d[i + 1] = v[1]; d[i + 2] = v[2]; } }
  x.putImageData(D, 0, 0); if (P.tint.size > 40) P.tint.delete(P.tint.keys().next().value); P.tint.set(ck, c); return c;
}

// 髪を、輪郭の大きさに合わせる：その髪が描かれたときの頭（横はば headW・てっぺん〜あご）と、えらんだ輪郭の頭をくらべて、
//   頭のてっぺんのまん中（アンカー）を軸に、横とたてを伸び縮みさせる。ドット絵なので、1マスを 3×3 に見て、多い色を取る（こい線は 4つ以上あれば優先）
//   同じ大きさ（同じ輪郭用の髪）のときは、元の絵のまま。返り値：256×384 のキャンバス（アンカーの位置は元のまま）
function fitHair(P, id, name, rin, adj = 0, hex = '') {
  const C = P.J.chars[id], R = P.J.chars[rin], a = C.hair?.[name] || { ax: C.headCx ?? C.cx, ay: C.headTop, headW: C.headW }, im = tint(P, P.IM[id][name], 'hair', hex, `${id}/${name}`);
  const k = 1 + adj / 100, sx = R.headW / (a.headW || C.headW) * k, sy = (R.chin - R.headTop) / (C.chin - C.headTop) * k;   // adj：髪の大きさの調整（％）
  if (Math.abs(sx - 1) < .02 && Math.abs(sy - 1) < .02) return im;
  const key = `${id}/${name}/${rin}/${adj}/${hex}`; if (P.hair.has(key)) return P.hair.get(key);
  const [W, H] = P.J.size, t = document.createElement('canvas'); t.width = W; t.height = H; const tx = t.getContext('2d', { willReadFrequently: true }); tx.drawImage(im, 0, 0);
  const src = new Uint32Array(tx.getImageData(0, 0, W, H).data.buffer), out = new ImageData(W, H), dst = new Uint32Array(out.data.buffer), OF = [1 / 6, .5, 5 / 6], cnt = new Map();
  const dark = v => (v & 255) + ((v >> 8) & 255) + ((v >> 16) & 255) < 300;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    cnt.clear(); let solid = 0;
    for (const oy of OF) { const yy = Math.floor((y + oy - a.ay) / sy + a.ay); if (yy < 0 || yy >= H) continue;
      for (const ox of OF) { const xx = Math.floor((x + ox - a.ax - .5) / sx + a.ax + .5); if (xx < 0 || xx >= W) continue; const v = src[yy * W + xx]; if ((v >>> 24) < 128) continue; solid++; cnt.set(v, (cnt.get(v) || 0) + 1); } }
    if (solid < 5) continue;
    let best = 0, bn = 0, bd = 0, dn = 0; for (const [v, n] of cnt) { if (n > bn) { bn = n; best = v; } if (n >= 4 && dark(v) && n > dn) { dn = n; bd = v; } }
    dst[y * W + x] = dn ? bd : best;
  }
  tx.putImageData(out, 0, 0); if (P.hair.size > 24) P.hair.delete(P.hair.keys().next().value); P.hair.set(key, t); return t;
}

// 首のかしげ：頭（後ろ髪・輪郭・顔・前髪）を、あごの下のまん中を軸に deg 度まわす（＋で、見て右に倒れる）
//   ドット絵なので、1マスを 3×3 に見て、多い色を取る（こい線は 4つ以上あれば優先）。y0〜y1 の行だけ見る（頭のあたり）
// 腰からかたむける：腰（py の行）より上を、腰のまん中を軸に deg 度まわす。まわす角度は、腰から band 行かけて 0 → deg へなめらかに（体が折れずに、しなる）
//   腰より下（脚）は動かさない
function bend(src, deg, px, py, band) {
  const W = src.width, H = src.height, sx = src.getContext('2d', { willReadFrequently: true });
  const S = new Uint32Array(sx.getImageData(0, 0, W, H).data.buffer), out = new ImageData(W, H), D = new Uint32Array(out.data.buffer), OF = [1 / 6, .5, 5 / 6], cnt = new Map();
  const dark = v => (v & 255) + ((v >> 8) & 255) + ((v >> 16) & 255) < 300;
  for (let y = 0; y < H; y++) {
    if (y >= py) { D.set(S.subarray(y * W, y * W + W), y * W); continue; }
    let t = Math.min(1, (py - y) / band); t = t * t * (3 - 2 * t); const a = deg * t * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a);
    for (let x = 0; x < W; x++) {
      cnt.clear(); let solid = 0;
      for (const oy of OF) for (const ox of OF) {
        const dx = x + ox - px, dy = y + oy - py, u = Math.floor(cs * dx + sn * dy + px), w = Math.floor(-sn * dx + cs * dy + py);
        if (u < 0 || u >= W || w < 0 || w >= H) continue; const v = S[w * W + u]; if ((v >>> 24) < 128) continue; solid++; cnt.set(v, (cnt.get(v) || 0) + 1);
      }
      if (solid < 5) continue;
      let best = 0, bn = 0, bd = 0, dn = 0; for (const [v, n] of cnt) { if (n > bn) { bn = n; best = v; } if (n >= 4 && dark(v) && n > dn) { dn = n; bd = v; } }
      D[y * W + x] = dn ? bd : best;
    }
  }
  const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(out, 0, 0); return c;
}
// 風：髪を、風下へなびかせる。頭のてっぺんから下へ行くほど、横に大きくずらす（行ごとに、まるごと横へ）。f：ずらす量（＋で右へ）。top：頭のてっぺんの行、span：ずらしが f になるまでの行数
function blow(src, f, top, span) {
  const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const x = c.getContext('2d');
  for (let y = 0; y < src.height; y++) { const t = Math.max(0, (y - top) / span); x.drawImage(src, 0, y, src.width, 1, Math.round(f * Math.min(1.2, t ** 1.4)), y, src.width, 1); }
  return c;
}
// 顔の向きの数字（キャラ＝輪郭ごと・左右ごと）。くりたさんと見本帳の「向きの調整」で決めていく
//   move：顔の部品を向いた側へ、near・far：手前の目・奥の目だけ さらに、eyeCut・browCut：奥の目・まゆを細くする列の数、mouth：口・鼻だけ さらに、hair：前髪（てっぺんで）、jaw：あご
//   決まった値は parts.json の chars.<id>.turn.{L,R} に入れる。見本帳でいじった値は、その端末の localStorage（tabiquest:turnTune）に入り、そちらが先
export const TURN_KEYS = [['head', '頭ぜんたい', 0, 4], ['cheekNear', '手前のほお（外へ）', 0, 5], ['cheekFar', '奥のほお（内へ）', 0, 5], ['move', '顔の部品', 0, 5], ['near', '手前の目', -3, 3], ['far', '奥の目', -3, 4], ['eyeCut', '奥の目を細く（列）', 0, 6], ['browCut', '奥のまゆを細く（列）', 0, 5], ['mouth', '口・鼻', -3, 3], ['hair', '前髪', 0, 5], ['jaw', 'あご', 0, 5]];
// 初めの値は、Codex の「少しだけ横向き」の見本（research/style/turn/）と正面をくらべて測った動きから（頭ぜんたいからの差で：目・まゆ +2、口 +1、前髪のまん中 +2・横 0、
//   手前のほおは外へ、奥のほおは内へ、あご +1〜4）
// 2026-11-26 くりたと見くらべで決めた値（キャラ1の右向き → 3キャラとも同じでよい）：口 +3・奥の目 −1（細く3列）・手前の目 +2・前髪 1・あご 3。頭ぜんたい・ほおは使わない
export const TURN_DEF = { head: 0, cheekNear: 0, cheekFar: 0, move: 2, near: 2, far: -1, eyeCut: 3, browCut: 2, mouth: 3, hair: 1, jaw: 3 };
// いちばん横を向いたとき（turn＝±1）は、上の値の 6/8 で止める（くりた「6/8で実装しよう」）
export const TURN_MAX = .75;
export const turnTune = () => { try { return JSON.parse(localStorage.getItem('tabiquest:turnTune') || '{}') || {}; } catch (e) { return {}; } };
export function turnOf(P, rin, dir) { return { ...TURN_DEF, ...(P.J.chars[rin]?.turn?.[dir] || {}), ...(turnTune()[rin]?.[dir] || {}) }; }
// 行ごとに、まるごと横へずらす（線の太さは変わらない）。f(y)：その行のずらし量（ドット）
function rowShift(src, f) {
  const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const x = c.getContext('2d');
  for (let y = 0; y < src.height; y++) x.drawImage(src, 0, y, src.width, 1, Math.round(f(y)), y, src.width, 1);
  return c;
}
// 輪郭を、まん中の列で左右に分けて、左半分を dl、右半分を dr ずらす（行ごと。f(y) → [dl, dr]）。分かれてあいた所は、まん中の列（はだ）でうめる
//   向き：手前のほおは外へ広がり、奥のほおは内へ寄る（顔が回って見える）。線はずらすだけなので、太さは変わらない
function splitRows(src, cx, f) {
  const W = src.width, H = src.height, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  for (let y = 0; y < H; y++) {
    const [dl, dr] = f(y).map(Math.round);
    if (!dl && !dr) { x.drawImage(src, 0, y, W, 1, 0, y, W, 1); continue; }
    x.drawImage(src, 0, y, cx, 1, dl, y, cx, 1); x.drawImage(src, cx, y, W - cx, 1, cx + dr, y, W - cx, 1);
    for (let g = cx + dl; g < cx + dr; g++) x.drawImage(src, cx, y, 1, 1, g, y, 1, 1);   // あいた所
  }
  return c;
}
// 細くする：絵を縮めず、列をぬく（線の太さが変わらない）。ぬくのは、はしの2列をのぞいた内がわで、こい線の少ない列から n 列（となりあわないように）
function narrow(im, n) {
  const [c0, x0, D] = pixels(im), d = D.data, W = D.width, H = D.height, score = [];
  for (let x = 2; x < W - 2; x++) { let k = 0; for (let y = 0; y < H; y++) { const q = (y * W + x) * 4; if (d[q + 3] > 127) k += d[q] + d[q + 1] + d[q + 2] < 300 ? 10 : 1; } score.push([k, x]); }
  score.sort((a, b) => a[0] - b[0]); const cut = new Set();
  for (const [, x] of score) { if (cut.size >= n) break; if (!cut.has(x - 1) && !cut.has(x + 1)) cut.add(x); }
  const c = document.createElement('canvas'); c.width = W - cut.size; c.height = H; const cx = c.getContext('2d'); let o = 0;
  for (let x = 0; x < W; x++) { if (cut.has(x)) continue; cx.drawImage(c0, x, 0, 1, H, o++, 0, 1, H); }
  return c;
}
function rotate(src, deg, px, py, y1) {
  const W = src.width, H = src.height, a = deg * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a), sx = src.getContext('2d', { willReadFrequently: true });
  const S = new Uint32Array(sx.getImageData(0, 0, W, H).data.buffer), out = new ImageData(W, H), D = new Uint32Array(out.data.buffer), OF = [1 / 6, .5, 5 / 6], cnt = new Map();
  const dark = v => (v & 255) + ((v >> 8) & 255) + ((v >> 16) & 255) < 300;
  for (let y = 0; y < Math.min(H, y1); y++) for (let x = 0; x < W; x++) {
    cnt.clear(); let solid = 0;
    for (const oy of OF) for (const ox of OF) {
      const dx = x + ox - px, dy = y + oy - py, u = Math.floor(cs * dx + sn * dy + px), w = Math.floor(-sn * dx + cs * dy + py);   // 逆にまわして、元の絵のどこかを見る
      if (u < 0 || u >= W || w < 0 || w >= H) continue; const v = S[w * W + u]; if ((v >>> 24) < 128) continue; solid++; cnt.set(v, (cnt.get(v) || 0) + 1);
    }
    if (solid < 5) continue;
    let best = 0, bn = 0, bd = 0, dn = 0; for (const [v, n] of cnt) { if (n > bn) { bn = n; best = v; } if (n >= 4 && dark(v) && n > dn) { dn = n; bd = v; } }
    D[y * W + x] = dn ? bd : best;
  }
  const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(out, 0, 0); return c;
}

// 見た目 L の立ち絵（256×384 のキャンバス）。同じ見た目は使い回す
//   L.tilt：首のかしげ（度。−12〜12）、L.turn：顔の向き（−1〜1。小数も可）、L.lean：腰からかたむける（度。−10〜10。いまは撮影でえらべない）、L.wind：風（−2〜2。＋で右へなびく）。どれも撮影でえらぶ。0 ＝ なし
export function compose(P, L) {
  const key = JSON.stringify(L); if (P.cache.has(key)) return P.cache.get(key);
  if (L.big && isBig(P, L.big)) { const b = composeBig(P, L); if (L.look) return b; if (P.cache.size > 40) P.cache.delete(P.cache.keys().next().value); P.cache.set(key, b); return b; }   // 頭の向き（look）の絵は数が多いのでここにはためない（3倍の絵は大きい。ホームが1倍の絵をためる）
  const { J, IM } = P, [W, H] = J.size, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d', { willReadFrequently: true }), R = J.chars[L.rin], col = L.colors || {};
  const v = { ...L.v }; for (const k of FACE_KEYS) v[k] = P.base[k] + (L.v[k] | 0);   // キャラ1の数字を足して、絵の中の行・はばにもどす
  // 首をかしげるときは、頭の部品を別のキャンバス（hd）に描いて、あとでまわして重ねる
  // 顔の向き（turn：−1・0・1。＋で見て右を向く）とかしげのときは、頭の部品（輪郭・前髪・顔）を別のキャンバスに描いて、ずらし・まわしてから重ねる
  const tilt = Math.max(-12, Math.min(12, +L.tilt || 0)), tv = Math.round(Math.max(-1, Math.min(1, +L.turn || 0)) * TURN_MAX * 8) / 8, turn = Math.sign(tv), ta = Math.abs(tv), sep = !!(tilt || turn);
  //   顔の向きは1段まで（くりた「横向きは1段階でいい」）。−1〜1 の間の小数もとれて、ぬるっと動かすときは 1/8 ずつ（tv）。前の ±2 は ±1 として出す
  const mk = () => { const q = document.createElement('canvas'); q.width = W; q.height = H; return q; };
  const back = sep ? mk() : c, rinC = sep ? mk() : null, hfC = sep ? mk() : c, head = sep ? mk() : c, bk = back.getContext('2d'), hd = head.getContext('2d');
  // 持ち物・かざりの層を描く（side：'back'／'front'、head：頭に付く物か）。頭の物は、キャラ1の頭はばとの比で伸び縮み（付く点を軸に）
  const items = (L.items || []).map(id => J.items.find(q => q.id === id)).filter(Boolean), c1 = J.chars[P.ids[0]];
  const drawItems = (g, side, head) => { for (const it of items) { if (!!it.head !== head || !it[side]) continue; const im = IM.items[it.id][side];
    const at = head ? (R.anchors?.[it.attach] || (it.attach === 'headTop' ? [R.cx, R.headTop] : [it.ax, it.ay])) : (J.anchors?.[it.attach] || [it.ax, it.ay]);
    const k = head ? R.headW / (it.refHeadW || c1.headW) : 1,   // refHeadW：その物を描いたときの頭のはば
      ox = at[0] + (head ? (v.hairDx | 0) : 0), oy = at[1] + (head ? (v.hairDy | 0) : 0);
    const dx = Math.round(ox + (it[side].x - it.ax) * k), dy = Math.round(oy + (it[side].y - it.ay) * k);
    g.imageSmoothingEnabled = false; if (k === 1) g.drawImage(im, dx, dy); else g.drawImage(im, dx, dy, Math.max(1, Math.round(im.width * k)), Math.max(1, Math.round(im.height * k))); } };
  const mean = (Q, k) => (Q[k + 'L'].ay + Q[k + 'R'].ay) / 2;
  // 髪：輪郭の大きさに合わせて伸び縮みさせ（fitHair）、その髪が描かれたときの頭のてっぺんを、えらんだ輪郭のてっぺんに合わせる
  const hy = (k, n) => R.headTop - (J.chars[L[k]].hair?.[n]?.ay ?? J.chars[L[k]].headTop) + (v.hairDy | 0);
  const hx = (k, n) => { const O = J.chars[L[k]]; return Math.round((R.headCx ?? R.cx) - (O.hair?.[n]?.ax ?? O.headCx ?? O.cx)) + (v.hairDx | 0); };   // 横は、頭の形のまん中（headCx）を合わせる（2026-11-27。前は顔の部品のまん中 cx）
  // 重ねる順：後ろ髪 → 体・輪郭（服でかくす所をのぞく）→ 服 → 前髪 → ほお → 目 → まゆ → 鼻・口
  const wind = Math.max(-2, Math.min(2, +L.wind || 0)), hairOf = (k, n, f) => { const im = fitHair(P, L[k], n, L.rin, v.hairS | 0, col.hair); return wind ? blow(im, wind * f, R.headTop - hy(k, n) + 14, 110) : im; };   // 風：後ろ髪は大きく、前髪は少しだけ
  bk.drawImage(hairOf('hairB', 'hair_back', 7), hx('hairB', 'hair_back'), hy('hairB', 'hair_back'));
  drawItems(bk, 'back', true);   // 頭の物のうしろ側（帽子のつばのうしろなど）：後ろ髪のすぐ上   // 後ろ髪は、向きでは動かさない（正面より外へはみ出さないように）   // 後ろ髪は、向く側と反対へ少し（奥にあるので）
  if (sep) x.drawImage(tilt ? rotate(back, tilt, R.cx + .5, R.chin, H) : back, Math.round(tv * (turn ? turnOf(P, L.rin, turn > 0 ? 'R' : 'L').head : 0)), 0);
  drawItems(x, 'back', false);   // 体の物のうしろ側（手にかくれた持ち手、うしろのひも）：頭・体より後ろ
  const b = document.createElement('canvas'); b.width = W; b.height = H; const bx = b.getContext('2d'); bx.drawImage(tint(P, IM.body, 'skin', col.skin, 'body'), 0, 0); (sep ? rinC.getContext('2d') : bx).drawImage(tint(P, IM[L.rin].rinkaku, 'skin', col.skin, `${L.rin}/rin`), 0, 0);   // かしげ・向きのときは、輪郭は頭の側に描く（体といっしょに動かさない）
  if (L.wear) { bx.globalCompositeOperation = 'destination-out'; bx.drawImage(IM[L.wear].wear_hide, 0, 0); }
  x.drawImage(b, 0, 0); if (L.wear) x.drawImage(tint(P, IM[L.wear].wear, 'skinIn', col.skin, `${L.wear}/wear`), 0, 0);
  else for (const k of J.wearOrder) if (L[k]) x.drawImage(tint(P, IM.w[L[k]][k], 'skinIn', col.skin, `w/${L[k]}/${k}`), 0, 0);   // 服（上下バラ）：ボトムス → 足もと → トップス
  drawItems(x, 'front', false);   // 体の物（紙袋・ポーチなど）：服の上
  hfC.getContext('2d').drawImage(hairOf('hairF', 'hair_front', 3.5), hx('hairF', 'hair_front'), hy('hairF', 'hair_front'));
  drawItems(hfC.getContext('2d'), 'front', true);   // 頭の物：前髪の上・顔の部品の下（前髪といっしょに、かしげ・向きで動く）
  // 顔の部品は、輪郭のまん中から左右に同じだけはなす。左右の高さのちがい（元の絵のかたむき）は残す
  // 向き：顔の部品を向いた側へ2ドット（左右の間はせまくしない＝目が寄って詰まらないように）。
  //   向いた側の目とまゆは、内がわ（鼻の側）から細くする（外がわのはしは輪郭に寄せたまま＝奥へ回りこんで見える）
  const T = turn ? turnOf(P, L.rin, turn > 0 ? 'R' : 'L') : TURN_DEF;
  const cx = Math.round(R.cx) + Math.round(tv * T.move), half = g => { const l = cx - Math.floor(g / 2); return { L: l, R: l + g }; };
  const far = s => (turn > 0 && s === 'R') || (turn < 0 && s === 'L');
  // 顔の部品の細かさ：使う顔の部品に2倍の絵（x2）があれば、顔の部品だけ2倍のキャンバス（fd）に描き、さいごに 2倍に広げた体・髪の上に重ねる
  const uses = [L.eye, L.brow, L.mouth, L.cheek].filter(Boolean), fk = uses.some(c => Object.values(J.chars[c].pieces).some(q => q.x2)) ? 2 : 1;
  const featC = fk === 2 ? (() => { const q = document.createElement('canvas'); q.width = W * 2; q.height = H * 2; return q; })() : head, fd = featC.getContext('2d'); fd.imageSmoothingEnabled = false;
  // 部品 p を、アンカーが (tx, ty)（256×384 での位置）に来るように置く。n：細くする列（1倍での数）、im2・p2：2倍の絵とその位置（あれば）
  const putK = (im, p, tx, ty, n = 0, dx = 0, im2 = null, p2 = null) => {
    if (fk === 1) { if (!n) return fd.drawImage(im, p.x + Math.round(tx + dx - p.ax), p.y + Math.round(ty - p.ay)); return fd.drawImage(narrow(im, n), p.x + Math.round(tx + dx - p.ax) + (turn > 0 ? n : 0), p.y + Math.round(ty - p.ay)); }
    if (im2 && p2) { const g = n ? narrow(im2, n * 2) : im2; return fd.drawImage(g, p2.x + Math.round((tx + dx) * 2 - p2.ax) + (n && turn > 0 ? n * 2 : 0), p2.y + Math.round(ty * 2 - p2.ay)); }
    const g = n ? narrow(im, n) : im; fd.drawImage(g, (p.x + Math.round(tx + dx - p.ax) + (n && turn > 0 ? n : 0)) * 2, (p.y + Math.round(ty - p.ay)) * 2, g.width * 2, g.height * 2);   // 2倍の絵がない部品（表情の差分など）は、1倍の絵を2倍に広げる
  };
  const put = (im, p, tx, ty, im2, p2) => putK(im, p, tx, ty, 0, 0, im2, p2);
  const x2 = (c, k) => (J.chars[c].pieces[k]?.x2 ? [IM[c][k + '@2x'], J.chars[c].pieces[k].x2] : [null, null]);   // n 列ぬいて、外がわのはしをそろえて置く
  if (L.cheek) { const Q = J.chars[L.cheek].pieces, X = half(v.cheekGap); for (const s of ['L', 'R']) put(IM[L.cheek]['cheek' + s], Q['cheek' + s], X[s], v.eyeY + v.cheekDy + (Q['cheek' + s].ay - mean(Q, 'cheek')), ...x2(L.cheek, 'cheek' + s)); }
  const E = J.chars[L.eye].pieces, EX = half(v.eyeGap), B = J.chars[L.brow].pieces;
  // 表情：目・まゆの差分（アンカーは、ふだんの目・まゆと同じ）。まばたき（L.blink）は「閉じる」の目
  const F = FACE[L.face] || {}, eid = L.blink && !['close', 'smile'].includes(F.eye) ? 'close' : F.eye, ev = eid && (J.chars[L.eye].eyes || []).find(q => q.id === eid), bv = F.brow && (J.chars[L.brow].brows || []).find(q => q.id === F.brow);
  for (const s of ['L', 'R']) {
    const ep = ev?.[s] ? ev[s] : E['eye' + s], ei = ev?.[s] ? IM[L.eye][`eye${s}_${eid}`] : IM[L.eye]['eye' + s];
    const [e2, ep2] = ev?.[s] ? (ev[s].x2 ? [IM[L.eye][`eye${s}_${eid}@2x`], ev[s].x2] : [null, null]) : x2(L.eye, 'eye' + s);
    putK(tint(P, ei, 'eye', col.eye, `${L.eye}/eye${s}/${ev?.[s] ? eid : ''}`), ep, EX[s], v.eyeY + (ep.ay - mean(E, 'eye')), far(s) ? Math.round(T.eyeCut * ta) : 0, Math.round(tv * (far(s) ? T.far : T.near)), e2 && tint(P, e2, 'eye', col.eye, `${L.eye}/eye${s}@2x/${ev?.[s] ? eid : ''}`), ep2);
    const bp = bv?.[s] ? bv[s] : B['brow' + s], bi = bv?.[s] ? IM[L.brow][`brow${s}_${F.brow}`] : IM[L.brow]['brow' + s];
    putK(bi, bp, EX[s] + (B['brow' + s].ax - B['eye' + s].ax), v.eyeY + v.browDy + (bp.ay - mean(B, 'brow')), far(s) ? Math.round(T.browCut * ta) : 0, Math.round(tv * (far(s) ? T.far : T.near)), ...(bv?.[s] ? (bv[s].x2 ? [IM[L.brow][`brow${s}_${F.brow}@2x`], bv[s].x2] : [null, null]) : x2(L.brow, 'brow' + s)));
  }
  const M = J.chars[L.mouth], MP = M.pieces;
  const mx = cx + Math.round(tv * T.mouth);
  if (MP.nose) put(IM[L.mouth].nose, MP.nose, mx + (MP.nose.ax - M.cx), MP.nose.ay + ((v.eyeY - M.preset.eyeY) + (v.mouthY - M.preset.mouthY)) / 2, ...x2(L.mouth, 'nose'));   // 鼻は、目と口のあいだに付いて動く
  const mv = F.mouth && (J.shared.mouths || []).find(q => q.id === F.mouth);   // 共有の口：キャラ1の絵での位置。キャラ1のふだんの口からのずれを保って置く
  if (mv && fk === 2 && mv.x2) put(null, null, mx + (MP.mouth.ax - M.cx), v.mouthY, IM.mouths[mv.id + '@2x'], mv.x2);   // 2倍の口：mouths.x2 のアンカーを、その子のふだんの口（x2）のアンカーに重ねる（refMouthAy は使わない）
  else if (mv) put(IM.mouths[mv.id], mv, mx + (mv.ax - J.shared.cx), v.mouthY + (mv.ay - (J.shared.refMouthAy ?? J.chars[P.ids[0]].pieces.mouth.ay)));   // refMouthAy：共有の口を描いたときのキャラ1の口の高さ
  else put(IM[L.mouth].mouth, MP.mouth, mx + (MP.mouth.ax - M.cx), v.mouthY, ...x2(L.mouth, 'mouth'));
  if (sep) {   // 頭をまとめる：輪郭 → 前髪 → 顔の部品（向きのときは、それぞれを円柱として回す。前髪は顔より少し外にある）
    const all = mk(), ax = all.getContext('2d');
    // 向き：輪郭は、目の高さから下を、あごに向かって向いた側へ（あごで2ドット）。前髪は、てっぺんで2ドット、目の少し下で 0（横の毛は、あごのあたりで後ろ髪とずれないように）
    const ramp = (y, y0, y1) => Math.max(0, Math.min(1, (y - y0) / (y1 - y0)));
    const cheek = y => { const w = ramp(y, v.eyeY - 14, v.eyeY) * (1 - .5 * ramp(y, R.chin - 6, R.chin + 2)); const n = T.cheekNear * w * ta, f = T.cheekFar * w * ta; return turn > 0 ? [-n, -f] : [f, n]; };   // 目の少し上から下で、あごの先では半分
    ax.drawImage(turn ? rowShift(splitRows(rinC, Math.round(R.cx), cheek), y => tv * T.jaw * ramp(y, v.eyeY, R.chin + 2) ** 2) : rinC, 0, 0);
    ax.drawImage(turn ? rowShift(hfC, y => tv * T.hair * (1 - ramp(y, v.eyeY - 10, v.eyeY + 12))) : hfC, 0, 0); ax.drawImage(head, 0, 0);
    x.drawImage(tilt ? rotate(all, tilt, R.cx + .5, R.chin, R.chin + 40) : all, Math.round(tv * T.head), 0);   // 頭ぜんたい（輪郭・前髪・顔）を、向いた側へ
  }
  let out = c;
  if (fk === 2) {   // 顔の部品が2倍：体・髪・服（256×384）を2倍に広げ、その上に2倍の顔の部品を、頭と同じ動き（向き・かしげ）で重ねる
    out = document.createElement('canvas'); out.width = W * 2; out.height = H * 2; const o = out.getContext('2d'); o.imageSmoothingEnabled = false; o.drawImage(c, 0, 0, W * 2, H * 2);
    o.drawImage(tilt ? rotate(featC, tilt, (R.cx + .5) * 2, R.chin * 2, (R.chin + 40) * 2) : featC, Math.round(tv * T.head) * 2, 0);
  }
  const lean = Math.max(-10, Math.min(10, +L.lean || 0));
  if (lean) { const k = out.width / W, o = bend(out, lean, 128 * k, 214 * k, 40 * k), g = out.getContext('2d'); g.clearRect(0, 0, out.width, out.height); g.drawImage(o, 0, 0); }   // 腰（214 行・体のまん中）から上を、かたむける
  if (P.cache.size > 60) P.cache.delete(P.cache.keys().next().value);
  P.cache.set(key, out); return out;   // 顔の部品が2倍のときは 512×768（それ以外は 256×384）。使う側は、幅÷256 を倍率として使う
}
// 切り出す場所：顔（輪郭のまわり）と全身。[x, y, w, h]（立ち絵の中で）
export const cropOf = (P, L, kind) => { if (L.big && isBig(P, L.big)) { const B = P.big.chars[L.big]; return kind === 'face' ? [B.cx - 48, Math.max(0, B.headTop - 26), 96, 108] : kind === 'bust' ? [B.cx - 64, Math.max(0, B.headTop - 30), 128, 128] : [56, 0, 144, 376]; }   // bust：顔と上げた手（撮影のポーズの列）
  const R = P.J.chars[L.rin]; return kind === 'face' ? [R.cx - 48, Math.max(0, R.headTop - 26), 96, 108] : [56, 0, 144, 376]; };
// 立ち絵を cv に描く（kind：'face'／'body'）
//   tall：上にはみ出す持つ品（傘。compose の絵の top）のぶん、cv を上にのばす（お着替えの上のキャラ）。ふだんは、いつもの枠で切る
export function drawLook(cv, P, L, kind = 'body', tall = false) {
  let [x, y, w, h] = cropOf(P, L, kind); const im = compose(P, L), k = im.width / P.J.size[0], t = im.top || 0, e = tall ? t : 0; if (e) { x = 0; w = P.J.size[0]; }   // 傘のかさは横にも広いので、絵のはばいっぱいに
  cv.width = w * k; cv.height = h * k + e; cv.getContext('2d').drawImage(im, -x * k, -y * k - t + e); return [x, y - e / k, w, h + e / k];
}
// ホーム用：色のついたコマの絵（1コマ。fw・fh つき）
export function frameCanvas(P, L) {
  const im = compose(P, L), dv = im.d2 || 1, k = im.width / dv / P.J.size[0], c = document.createElement('canvas'); const E = (im.top || 0) / dv; c.width = FRAME[0] * k; c.height = FRAME[1] * k + E;   // E：上にはみ出す持つ品（傘）のぶん、コマを上にのばす（ext）   // dv：デバッグ2版の32番は3倍の絵なので、もとの 512×768 にもどしてわたす（大きすぎると撮影画面でちぢめたときにドットがとんで、砂あらしのようになる）
  const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(im, OFF[0] * k, OFF[1] * k, im.width / dv, im.height / dv);
  return Object.assign(c, { fw: c.width, fh: c.height, frames: 1, k, ext: E, kasa: !!im.kasa });   // 顔が2倍のときは 544×752
}
// カード用：色番号の絵（R＝番号、A＝ある・なし）と、その色の表。コマは frames 個ならべる（ポーズは1つなので、どのコマも同じ絵）
function indexed(P, L, frames) {
  const key = JSON.stringify(L) + '|' + frames; if (P.tex.has(key)) return P.tex.get(key);
  // コマ：前半＝ふだん、後半＝まばたき（目を閉じた絵）。card.js の makeChara の blink（コマの半分）と同じならび
  const half = frames > 1 ? frames >> 1 : frames, cvs = [frameCanvas(P, L), frames > 1 ? frameCanvas(P, { ...L, blink: 1 }) : null].filter(Boolean), fw = cvs[0].width, fh = cvs[0].height;
  const srcs = cvs.map(q => { if (q.width === fw) return q.getContext('2d').getImageData(0, 0, fw, fh).data; const t = document.createElement('canvas'); t.width = fw; t.height = fh; const g = t.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(q, 0, 0, fw, fh); return g.getImageData(0, 0, fw, fh).data; });
  const d = new Uint8ClampedArray(fw * fh * 4 * srcs.length); srcs.forEach((q, i) => d.set(q, i * fw * fh * 4));
  // 色の表は 256 色まで。色が多いとき（髪の色を変えた・キャラ3のように色の多い絵）は、多く使われている色から 256 色をえらび、残りはいちばん近い色にまとめる
  //   （前は、上から見つかった順に 256 色を取っていたので、髪の色ばかりで表が埋まり、肌や服が髪の色に寄って青くなった）
  const n = new Map(); for (let q = 0; q < d.length; q += 4) if (d[q + 3] >= 128) { const k = (d[q] << 16) | (d[q + 1] << 8) | d[q + 2]; n.set(k, (n.get(k) || 0) + 1); }
  //   256色をこえるとき（デバッグ2版の32番は500色くらい）は、多い順だけでなく、表の色とはっきりちがう色を先に入れる（黒目のピンクなど、ドットは少ないが目立つ色が消えないように。2026-11-29 くりた「撮影のところ変わってなくない？」）
  const dist = (a, b) => 2 * ((a >> 16) - (b >> 16)) ** 2 + 4 * (((a >> 8) & 255) - ((b >> 8) & 255)) ** 2 + 3 * ((a & 255) - (b & 255)) ** 2;
  //   頭の向き（L.look）だけちがう絵は、色がほぼ同じ（ちがうのは数色）なので、向きのない絵の色の表を使い回す（256色をえらぶのが1秒ちかくかかり、撮影の「向き」をなぞると重かった。2026-12-10）
  const pk = JSON.stringify({ ...L, look: undefined }) + '|' + frames, PC = P.palc || (P.palc = new Map()), hit = L.look && PC.get(pk);
  const fin = r => Object.assign(r, { ext: (cvs[0].ext || 0) / (fh - (cvs[0].ext || 0)), kasa: !!cvs[0].kasa });   // ext：傘で上にのびた割合（scenes/look.js の placeChara が、足もとをそのままに上へのばす）。kasa：傘をさしている
  if (hit) return fin(texOf(P, key, d, fw, fh, frames, half, srcs.length, hit.pal, hit.ids, n));
  const keys0 = [...n.keys()].sort((a, b) => n.get(b) - n.get(a)); let keys = keys0;
  if (keys0.length > 256) { const pick = [], used = new Set();
    for (let T = 2400; pick.length < 256 && T >= 1; T >>= 1) for (const k of keys0) { if (pick.length >= 256) break; if (used.has(k)) continue; if (pick.every(p => dist(p, k) >= T)) { pick.push(k); used.add(k); } }
    keys = [...pick, ...keys0.filter(k => !used.has(k))]; }
  const pal = keys.slice(0, 256).map(k => [k >> 16, (k >> 8) & 255, k & 255]), ids = new Map(keys.slice(0, 256).map((k, i) => [k, i]));
  for (const k of keys.slice(256)) ids.set(k, nearPal(pal, k));
  if (PC.size > 8) PC.delete(PC.keys().next().value); PC.set(pk, { pal, ids });
  return fin(texOf(P, key, d, fw, fh, frames, half, srcs.length, pal, ids, n));
}
const nearPal = (pal, k) => { const r = k >> 16, g = (k >> 8) & 255, b = k & 255; let best = 0, bd = 1e9; pal.forEach((c, j) => { const e = 2 * (c[0] - r) ** 2 + 4 * (c[1] - g) ** 2 + 3 * (c[2] - b) ** 2; if (e < bd) { bd = e; best = j; } }); return best; };
function texOf(P, key, d, fw, fh, frames, half, ns, pal, ids, n) {
  for (const k of n.keys()) if (!ids.has(k)) ids.set(k, nearPal(pal, k));   // 使い回した表にない色は、いちばん近い色に
  const out = new ImageData(fw * frames, fh), o = out.data, N = fw * fh * 4;
  for (let f = 0; f < frames; f++) { const off = (ns > 1 && f >= half ? 1 : 0) * N;
    for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) {
      const q = off + (y * fw + x) * 4; if (d[q + 3] < 128) continue; const t = (y * fw * frames + f * fw + x) * 4;
      o[t] = ids.get((d[q] << 16) | (d[q + 1] << 8) | d[q + 2]); o[t + 3] = 255;
    } }
  const c = document.createElement('canvas'); c.width = fw * frames; c.height = fh; c.getContext('2d').putImageData(out, 0, 0);
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  if (P.tex.size > 12) { const k0 = P.tex.keys().next().value; P.tex.get(k0).tex.dispose(); P.tex.delete(k0); }
  const r = { tex: t, pal, size: [fw, fh] }; P.tex.set(key, r); return r;
}
// カードのキャラに、その見た目の絵を入れる。返り値：その絵の色の表（名所ごとの色づけは、呼ぶ側でかける）。ch：card.js の makeChara の返り値
// 2026-12-08 くりた「撮影などで、ちょいちょい服が消える」：絵がそろう前に組んだ見た目（服の絵がなくて素体のまま）を、絵を読んだあとも同じ見た目として使いまわしていた。
//   絵を読むたびに P.gen を1つ進めて、組み直す目じるしに入れる。その見た目の絵がまだなければ、すぐ読みはじめて、読めたら ch.onParts（場面の apply しなおし）を呼ぶ
export const lookReady = (P, st) => loadLook(P, lookOf(P, st)).catch(() => false);   // その見た目の絵を読む（新しく読んだら true）
export function applyParts(P, ch, st) {
  const L = lookOf(P, st), key = JSON.stringify(L) + '|' + (P.gen | 0);
  if (!P._fullDone && L.big) loadLook(P, L).then(n => { if (n) ch.onParts?.(); }).catch(() => {});
  if (ch.partsKey !== key) { ch.partsKey = key; const r = indexed(P, L, ch.frames || 1); ch.pal2 = r.pal; ch.ext = r.ext || 0; ch.kasa = !!r.kasa; ch.setLods([{ s: 2, tex: r.tex, size: r.size }]); }
  return ch.pal2;
}

// ---- 1.5倍のキャラ（2026-11-27。キャラ1b・キャラ0）：384×576・全身の枠の絵を、そのまま重ねる（dot/chara15/ → assets/chara15/。README のとおり） ----
//   見た目（look）：{ big：キャラ（顔・頭）, hair15：髪型（どのキャラの髪か。'' ＝ そのキャラ）, h15：髪の色のプリセットの名前（'' ＝ その髪の元の色）,
//                    w15：'parts'（服を上下・くつで組む）・'tshirt'（Tシャツのひとそろい）・'design'（そのキャラの絵の体ごとの服）, p15：{ top, bottom, shoes }（服の部分の番号。'' ＝ なし）, face・blink }
//   2026-11-27 くりた「前のようにお着替えできるように」：素体はみんな同じなので、服（上下・くつ）と髪型は、キャラをこえて組み合わせられる
//   返す絵は 384×576（使う側は、はばの比 1.5 で合わせる）。顔の向き・かしげ・風・小物・顔のバランスは、まだない
//   重ねる順：後ろ髪 → 素体の体 → 頭 → 服（ボトムス → くつ → トップス）→ 前髪 → ほお（全キャラ共通）→ 目 → まゆ → 口
const BASE15 = 'assets/chara15/';
const DEBUG2 = typeof location !== 'undefined' && (new URLSearchParams(location.search).has('debug2') || new URLSearchParams(location.search).has('app'));   // ?app：アンドロイド版。新しいキャラ・服だけ使い、デバッグの機能は出さない（2026-12-02 くりた）   // デバッグ2版：新しい頭身の素体のためし（32番だけ）
const D2_FACES = ['normal', 'smile', 'egao', 'close', 'wink', 'surprise', 'trouble', 'shy', 'angry', 'jito', 'moji'];   // egao：目を開いた笑顔（表情えらびの「笑顔」smile。「にっこり」grin は smile の絵）
const D2_HANDS = { down: ['open'], up: ['gu', 'peace', 'wave', 'jokki'], front: ['gu', 'coffee'], banzai: ['open'] };   // coffee：両手で紙コップを包む手（両手首＋コップで1まい sotai/hand_front_RL_coffee。2026-12-01 くりた「取りこんでOK」）。両うでがむねの前のときだけ   // banzai：両うでを肩からまっすぐ上げるバンザイ（2026-11-30 くりた OK。手はパーだけ）
const D2_HAND_NAMES = { coffee: 'コーヒー', jokki: 'ジョッキ' };   // jokki：ビールのジョッキを持つ手（上げるの右・左。2026-12-02 くりた「取りこんでOK」）
//   // 手の名前（デバッグ2版だけの手）
const D2_PRESETS = [['up.peace-down', 'ピース'], ['up.wave-down', 'はーい'], ['banzai-banzai', 'バンザイ'], ['front-front', 'わくわく'], ['front.coffee-front.coffee', 'コーヒー'], ['back-back', 'おすまし'], ['up.peace-front', 'ピース＋むねの前'], ['up-down', 'ガッツポーズ'], ['up.jokki-down', 'かんぱい']];   // よく使うポーズを、この順に（2026-11-30 くりた OK。案_ポーズの並び.png、両手でピースはぬく）。ほかは「細かく変える」で作る
const D2_BANZAI = false;   // バンザイ（2026-12-01 くりた「バンザイさ、あんまかわいくないしフローの邪魔でもあるから廃止しようかぁ」）。false：えらべない・読まない・前にバンザイにした見た目は両手を上げる（グー）に。部品はのこしてある
const D2_HOFF = { up_R: [-1, -3], up_L: [-1, 2], front_R: [-6, -2], front_L: [-5, 0], banzai_R: [0, -12], banzai_L: [1, 11] };   // 32番の服のときの手のずらし [dy, dx]（512×768 の目もり）
// デバッグ2版の32番：512×768 の絵を3倍（1536×2304＝いまの枠の4倍）にして返す。ちょうどの倍数なのでドットはにじまない。drawLook などは絵のはばから倍率を出すので、そのまま使える
//   うでのポーズ（look.pose15 '<右>[.<手>]-<左>[.<手>]'）と手も、manifest.json のとおりに重ねる。服を1つでも着ていれば32番の服、なにも着ていなければ素体
// デバッグ2版のキャラ（2026-11-30 1-1 を足した）：dir＝部品のフォルダ（assets/sotai2/d2/<dir>/）、hoff＝その子の服のときの手のずらし、blink＝目の帯（512×768 の行 [上, 下+1]）
//   部品の名前はどの子も同じ形（hair_back・head_nokubi・face_<表情>・arm_<角度>_<R|L> …）。服の部品は、その服の持ち主の子の物を使う（5-2 の服を 1-1 が着る、もできる）
const D2C = {
  c5_2: { dir: 'c32n', faces: D2_FACES, hoff: D2_HOFF, blink: [148, 183], banzai: true, wear: { top: 'c5_2.uniform.top', bottom: 'c5_2.uniform.bottom', socks: 'c5_2.uniform.socks', shoes: 'c5_2.uniform.shoes' } },
  c1_1: { dir: 'c1_1', manifest: true, hairBehind: 210, headLift: 4, outfits: ['wear_knit_waffle_sax', 'wear_knit_border_navy', 'wear_knit_fairisle_red', 'wear_knit_offshoulder_pink', 'wear_knit_argyle_green', 'wear_coat_down_charcoal', 'wear_coat_camel', 'wear_duffle_white', 'wear_rider_punk', 'wear_down_short_cream', 'wear_windbreaker_lavender', 'wear_mountain_parka_red', 'wear_mountain_parka_long_beige', 'wear_yukata_navy_haori', 'wear_anorak_khaki', 'wear_boa_fleece_ivory', 'wear_tee_over_white_denim', 'wear_tee_white_denim', 'wear_tee_gray_skinny', 'wear_tee_pink_wide', 'wear_tee_blue_pleats', 'wear_tee_over_beige_baggy', 'wear_tee_over_black_wide', 'wear_onepiece_shirt_blue', 'wear_dress_g_floral', 'wear_onepiece_sailor_navy', 'wear_dress_o_gingham', 'wear_yukata_white_haori', 'wear_onepiece_tiered_white', 'wear_onepiece_frill_white', 'wear_onepiece_stripe_white', 'wear_ryokan_modern_green', 'wear_stajan_navy', 'wear_coat_nocollar_camel', 'wear_riders_tee', 'wear_checkjk_red', 'wear_ma1_olive', 'wear_onepiece_stripe_blue', 'wear_boa_leather_camel', 'wear_rugger_green', 'wear_onepiece_jumper_bordeaux', 'wear_shell_black', 'wear_boa_pullover_beige', 'wear_hoodie_gray', 'wear_miko_e_red', 'wear_onepiece_santa_red', 'wear_onepiece_maid_french', 'wear_miko_f_red', 'wear_coat_santa_red', 'wear_onepiece_maid_lolita', 'wear_onepiece_china_long_red', 'wear_onepiece_china_red', 'wear_china_set_black', 'wear_jeans_straight_blue', 'wear_jeans_flare_blue', 'wear_pants_gingham_black', 'wear_jogger_sweat_gray', 'wear_longtee_mustard_carpenter', 'wear_longtee_black_cargo', 'wear_sweat_gray_jeans', 'wear_sweat_green_painter', 'wear_jeans_kickflare_blue', 'wear_pants_tartan_redgreen', 'wear_jersey_black', 'wear_shirt_white_slacks_gray', 'wear_shirt_white_boyfriend_blue', 'wear_shirt_white_skinny_black', 'wear_onepiece_lavender_frill', 'wear_onepiece_jirai_black', 'wear_onepiece_jirai_shirring_black', 'wear_vest_check_navy', 'wear_onepiece_jirai_ribbon_black', 'wear_jirai_black_tartan', 'wear_onepiece_jirai_pink', 'wear_onepiece_laceup_pink', 'wear_onepiece_sax_collar', 'wear_blouse_pink_skirt_black', 'wear_onepiece_jirai_check_pink', 'wear_onepiece_knit_black_turquoise', 'wear_onepiece_knit_flare_white', 'wear_coat_pink_fur', 'wear_vest_blue_cable', 'wear_turtle_cream_pencil_black', 'wear_coat_long_brown', 'wear_knit_rib_mustard_cord', 'wear_cardigan_cable_ivory', 'wear_blouse_ribbon_pink_suspender_shorts', 'wear_knit_cable_bluegray', 'wear_turtle_rib_white_wide_greige', 'wear_coat_teddy_white', 'wear_onepiece_sailor_gray'], wear: { top: 'c1_1.uniform.top', bottom: 'c1_1.uniform.bottom', socks: 'c1_1.uniform.socks', shoes: 'c1_1.uniform.shoes' } },   // 1-1 v2（2026-12-01 作り直し）：服のうでの下に素体のうで（sotaiArms）
  c1_2: { dir: 'c1_2', manifest: true, hairBehind: 207, cutAll: true, wear: { top: 'c1_2.uniform.top', bottom: 'c1_2.uniform.bottom', socks: 'c1_2.uniform.socks', shoes: 'c1_2.uniform.shoes' } },   // 1-2 v2（2026-12-01 主人公コンペ3回戦の H。前の 1-2 の入れかえ）：胴は outer 1つ（ブレザーとワイシャツ。inner なし＝noInner）
  c1_3: { dir: 'c1_3', manifest: true, hairBehind: 203, wear: { top: 'c1_3.uniform.top', bottom: 'c1_3.uniform.bottom', socks: 'c1_3.uniform.socks', shoes: 'c1_3.uniform.shoes' } },   // 1-3（2026-12-01 主人公コンペ3回戦のポニーテールの子 F に入れかえ）：服のうでの下に素体のうで（sotaiArms）
  c2_1: { dir: 'c2_1', manifest: true, hairBehind: 206, wear: { top: 'c2_1.uniform.top', bottom: 'c2_1.uniform.bottom', socks: 'c2_1.uniform.socks', shoes: 'c2_1.uniform.shoes' } },
  c2_2: { dir: 'c2_2', manifest: true, hairBehind: 210, cutAll: true, wear: { top: 'c2_2.uniform.top', bottom: 'c2_2.uniform.bottom', socks: 'c2_2.uniform.socks', shoes: 'c2_2.uniform.shoes' } },   // 2-2（2026-12-01 ショートカット女子コンペ 1C に入れかえ）：胴は outer 1つ（パーカーとTシャツ。inner なし）・パンツ pants・くつ下・小物なし
  c2_3: { dir: 'c2_3', manifest: true, hairBehind: 210, cutAll: true, wear: { top: 'c2_3.uniform.top', bottom: 'c2_3.uniform.bottom', shoes: 'c2_3.uniform.shoes' } },   // 2-3（2026-12-01 ショートカット女子コンペ 2B。新しく足した子）：胴は outer 1つ（パーカー。inner なし）・パンツ pants・くつ下と小物なし
  c5_1: { dir: 'c5_1', manifest: true, hairBehind: 213, replace: true, cutAll: true, wear: { top: 'c5_1.uniform.top', bottom: 'c5_1.uniform.bottom', socks: 'c5_1.uniform.socks', shoes: 'c5_1.uniform.shoes' } },   // 5-1 を作り直した物（2026-11-30）。前の 4px の 5-1（parts15.json の c5_1）は、デバッグ2版ではこれに入れかえる。cutAll：sotai_cut（足もとの脚のはし）を、うでのポーズによらず消す
  c5_3: { dir: 'c5_3', manifest: true, hairBehind: 216, replace: true, wear: { top: 'c5_3.uniform.top', bottom: 'c5_3.uniform.bottom', socks: 'c5_3.uniform.socks', shoes: 'c5_3.uniform.shoes' } },   // 5-3 を作り直した物（2026-11-30）。前の 33番（c5_3）は、デバッグ2版ではこれに入れかえる
  c4_1: { dir: 'c4_1', manifest: true, hairBehind: 215, wear: { top: 'c4_1.uniform.top', bottom: 'c4_1.uniform.bottom', socks: 'c4_1.uniform.socks', shoes: 'c4_1.uniform.shoes' } },   // 4-1（2026-12-01 内気女子コンペ 内1H。新しく足した子）：胴は outer 1つ（inner なし）
  c4_2: { dir: 'c4_2', manifest: true, hairBehind: 210, eyeUnder: true, browUnder: true, wear: { top: 'c4_2.uniform.top', bottom: 'c4_2.uniform.bottom', socks: 'c4_2.uniform.socks', shoes: 'c4_2.uniform.shoes' } },   // 4-2（2026-12-01 内気女子コンペ 内2A。新しく足した子）：胴は outer 1つ（カーディガン＋ブラウス＋リボン。inner なし）・めがね acc_AG（11.97。小物の「顔」）・目とまゆは前髪の下
  c4_3: { dir: 'c4_3', manifest: true, hairBehind: 209, wear: { top: 'c4_3.uniform.top', bottom: 'c4_3.uniform.bottom', socks: 'c4_3.uniform.socks', shoes: 'c4_3.uniform.shoes' } },   // 4-3（2026-12-01 内気女子コンペ シ1F。新しく足した子）：胴は outer 1つ（ニットベスト＋ブラウス。inner なし）・肩かけバッグ acc_AB（9.9）
  c3_3: { dir: 'c3_3', manifest: true, wear: { top: 'c3_3.uniform.top', bottom: 'c3_3.uniform.bottom' } },   // 3-3（ビキニのギャル、2026-11-30）。くつ下・くつなし（はだし）。前髪はいつも前（hairBehind なし）
  c3_2: { dir: 'c3_2', manifest: true, hairBehind: 210, wear: { top: 'c3_2.uniform.top', bottom: 'c3_2.uniform.bottom' } },   // 3-2（ビキニのギャル、2026-11-30）。そでのない水着（wear.bareArms）：服を着ていても素体のうでと手
};
const d2Of = (P, id) => P.big?.D2?.cfg?.[id] || null;
const d2HairOf = (P, id) => d2Of(P, id) || P.big?.D2?.hairs?.[id] || null;   // 髪型：キャラの髪か、髪型カタログ（hair/catalog.json）の髪
// 子ごとの素体（sotaiDir）の体を、上の服の sotai_cut で消した物（はじめて使うときに作って、D にしまう）
function d2Body(D, SD, cutDir, bz) {
  const b = D[`${SD}/body`]; if (!cutDir || !b) return b; const k = `${SD}|${cutDir}|${bz ? 'bz' : ''}`; if (D[k]) return D[k];
  const cut = D[`${cutDir}/${bz ? 'sotai_cut_banzai' : 'sotai_cut'}`], c = document.createElement('canvas'); c.width = b.width; c.height = b.height; const x = c.getContext('2d'); x.drawImage(b, 0, 0);
  if (cut) { x.globalCompositeOperation = 'destination-out'; x.drawImage(cut, 0, 0); } return D[k] = c;
}
function d2Band(n, c) {   // まばたきの目の帯：ふだんと「目を閉じる」でちがう行のうち、いちばん多い行から、2マス以上ちがう行が続く所（まゆはふくめない）。上下に1行ずつ広げる
  if (!n || !c) return [0, 0]; const w = n.width, h = n.height, g = im => { const x = document.createElement('canvas'); x.width = w; x.height = h; const q = x.getContext('2d', { willReadFrequently: true }); q.drawImage(im, 0, 0); return q.getImageData(0, 0, w, h).data; };
  const A = g(n), B = g(c), cnt = new Array(h).fill(0); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (A[i] !== B[i] || A[i + 1] !== B[i + 1] || A[i + 2] !== B[i + 2] || A[i + 3] !== B[i + 3]) cnt[y]++; }
  let pk = 0; for (let y = 1; y < h; y++) if (cnt[y] > cnt[pk]) pk = y; let y0 = pk, y1 = pk; while (y0 > 0 && cnt[y0 - 1] >= 2) y0--; while (y1 < h - 1 && cnt[y1 + 1] >= 2) y1++;
  return [y0 - 1, y1 + 2]; }
// 肌の色（3px のデバッグ2版。2026-11-30 くりた「そもそも肌の色を変える機能が欲しい」「このキャラの基本は固有ポーズの色」）
//   色：お着替えでえらんだ色（look.colors.skin）→ その子の基本の肌（manifest の skin.default）。どちらもない子は今のまま
//   肌の点を「えらんだ色 × その点の色 ÷ もとの肌の地 #FCD9C9」で寄せる（影の段はそのまま。線は肌らしい色に入らないので変わらない）
//   素体の体・うで・手と、頭（head_nokubi）＝肌らしい色（R>170・R−B 12〜110・G>120）。服の部品と表情＝その子の肌の色の表とぴったり同じ点だけ（服のベージュ・口の中を変えない）
//   ほお・髪・小物・固有ポーズ・胴の足し・くつ下・くつは変えない。見本：research/style/chara3_3/tools/skin_preview.py
const D2_SKIN_DEFAULT = '#FBD9BF';   // みんなの肌の色（2026-12-01 くりた「素体も…肌色#fbd9bfに変えておこう」）。部品の肌は #FCD9C9 で作ってあるので、しくみでこの色に寄せる。その子の skin.default・お着替えの肌の色があれば、そちら
const D2_SKIN_BASE = [0xFC, 0xD9, 0xC9], skinLike3 = (r, g, b) => r > 170 && r - b > 12 && r - b < 110 && g > 120;
const D2_SKIN_EXACT = /^(inner|inner_bust|outer|inner_banzai|outer_banzai|torso|torso_banzai|pants|skirt|pants_over\w*|arm_(down|up|front|back|banzai)_[RL](_fore)?|face_\w+)$/;
// 素体の肌の色の表にのこす色（320色）：素体の肌を3色にそろえた（v0.10.637）ときに素体の絵からなくなった肌の色。服の中の肌・持つ品の手・顔は「表とぴったり同じ色の点だけ」色をかえるので、表から消すと肌の色かえが効かなくなる（2026-12-14）
const D2_SKIN_TAB_KEEP = [0xc99c8b,0xd19e8a,0xd29880,0xd7a184,0xd99f87,0xdb9d7e,0xdd9880,0xdda791,0xdea288,0xdeb19d,0xdfa58e,0xdfae9a,0xe0a689,0xe1a081,0xe1a58b,0xe2a991,0xe2b6a2,0xe3b5a0,0xe4a085,0xe4a790,0xe4a991,0xe5a587,0xe5a78a,0xe5aa93,0xe5af98,0xe5b9a6,0xe6a68d,0xe6ad93,0xe6ae96,0xe7ab90,0xe7b9a3,0xe8a891,0xe8b19c,0xe8c8b9,0xe8cbbf,0xe9af95,0xe9b59e,0xe9b7a1,0xe9bfab,0xe9cdc0,0xebab94,0xebae96,0xebbfab,0xecbca7,0xedb09a,0xedcfc0,0xedd1c5,0xeebca4,0xeec1ae,0xeec8b7,0xeecfc1,0xefd0c4,0xefd7cb,0xf0c3ae,0xf0cbba,0xf0d6c9,0xf1b7a0,0xf1cab8,0xf1cfbe,0xf1cfc0,0xf1d1c2,0xf1dfcf,0xf2c4b1,0xf2c5b1,0xf2d4c5,0xf2ded2,0xf3baa4,0xf4c3aa,0xf4d6ca,0xf5cab9,0xf5d1bf,0xf5d3c4,0xf5d5c7,0xf5d6c9,0xf5d7cb,0xf5dbd1,0xf6c8af,0xf6ceba,0xf6d3c2,0xf6d4c5,0xf6d5c5,0xf6d6c7,0xf6d6c8,0xf6d7ca,0xf6dacd,0xf6dcd2,0xf7cab2,0xf7cdba,0xf7d0bc,0xf7d3c3,0xf7d9cb,0xf7d9ce,0xf7dcd1,0xf7e0d7,0xf8cfbc,0xf8d0be,0xf8d2c5,0xf8d5c6,0xf8d7c7,0xf8d7c9,0xf8ddd2,0xf9c9b1,0xf9cbb7,0xf9d0bd,0xf9d3c1,0xf9d4c1,0xf9d6c7,0xf9d7c8,0xf9d9cb,0xf9dacb,0xf9dacd,0xf9dbcd,0xf9dccb,0xfaceb8,0xfacebb,0xfad4c3,0xfad8c8,0xfadcd0,0xfaded3,0xfae1d7,0xfae2d8,0xfae3d9,0xfae5de,0xfbd1be,0xfbd3c1,0xfbd4c1,0xfbd5c3,0xfbd7c7,0xfbd7c8,0xfbd8c8,0xfbd8c9,0xfbd9c8,0xfbd9c9,0xfbd9ca,0xfbd9cc,0xfbddcd,0xfbdfd4,0xfbe0d2,0xfbe1d6,0xfbe8e1,0xfcceba,0xfccfb9,0xfcd0bd,0xfcd0be,0xfcd1b8,0xfcd2be,0xfcd3c1,0xfcd5bf,0xfcd5c4,0xfcd6c3,0xfcd6c5,0xfcd6c6,0xfcd7c6,0xfcd7c7,0xfcd8c4,0xfcd8c6,0xfcd8c7,0xfcd8c8,0xfcd8c9,0xfcd8ca,0xfcd9c7,0xfcd9c8,0xfcd9ca,0xfcd9cb,0xfcdac6,0xfcdac8,0xfcdac9,0xfcdaca,0xfcdacb,0xfcdacc,0xfcdace,0xfcdbc9,0xfcdbca,0xfcdbcb,0xfcdbcc,0xfcdccc,0xfcdccd,0xfcdcd0,0xfcddcf,0xfcdece,0xfcded1,0xfcdfd5,0xfce0d1,0xfce1d0,0xfce5d6,0xfce7da,0xfceadc,0xfceadd,0xfcede0,0xfdd2bd,0xfdd2c0,0xfdd3bd,0xfdd3c1,0xfdd4bd,0xfdd5c0,0xfdd5c4,0xfdd6c1,0xfdd6c7,0xfdd7c4,0xfdd7c5,0xfdd7c6,0xfdd7c7,0xfdd7c8,0xfdd8c8,0xfdd8c9,0xfdd8ca,0xfdd9c7,0xfdd9c8,0xfdd9c9,0xfdd9ca,0xfdd9cb,0xfddac6,0xfddac8,0xfddac9,0xfddaca,0xfddacb,0xfddacc,0xfddbc9,0xfddbca,0xfddbcb,0xfddbcc,0xfddbcd,0xfddcc9,0xfddccc,0xfddcce,0xfddfcc,0xfde0cf,0xfde0d4,0xfde1d3,0xfde2d3,0xfde2d7,0xfde3d5,0xfde5d7,0xfed4c1,0xfed4c4,0xfed5c2,0xfed5c3,0xfed6c1,0xfed6c3,0xfed6c6,0xfed6c7,0xfed7c4,0xfed7c5,0xfed7c8,0xfed7c9,0xfed8c2,0xfed8c6,0xfed8c7,0xfed8c8,0xfed8c9,0xfed9c5,0xfed9c7,0xfed9c8,0xfed9c9,0xfed9ca,0xfedac7,0xfedac8,0xfedac9,0xfedaca,0xfedacb,0xfedbc8,0xfedbc9,0xfedbca,0xfedbcb,0xfedbcc,0xfedbcd,0xfedcc9,0xfedcca,0xfedccc,0xfedccf,0xfeddcb,0xfeddcc,0xfeddcd,0xfeddce,0xfeddcf,0xfeddd0,0xfedecb,0xfedece,0xfeded0,0xfedfd1,0xffd6c6,0xffd7c2,0xffd7c7,0xffd7c8,0xffd8c6,0xffd8c7,0xffd8c8,0xffd8c9,0xffd8ca,0xffd8cb,0xffd9c5,0xffd9c6,0xffd9c7,0xffd9c8,0xffd9c9,0xffd9ca,0xffd9cb,0xffd9cc,0xffdac7,0xffdac8,0xffdac9,0xffdaca,0xffdacb,0xffdacc,0xffdbc8,0xffdbc9,0xffdbca,0xffdbcb,0xffdbcc,0xffdbcd,0xffdccb,0xffdccc,0xffdccd,0xffdcce,0xffddce,0xffddcf,0xffdecd,0xffdfd0,0xffe0d3,0xffe3d2];
function d2SkinD(P, G, hex) {
  const D = P.big.D2; if (!/^#[0-9a-f]{6}$/i.test(hex || '') || hex.toUpperCase() === '#FCD9C9') return D;
  const to = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)), SK = D._skin || (D._skin = new Map()), key = `${hex}|${G.dir}`, C = SK.get(key) || new Map(); SK.set(key, C);
  const tab = () => {   // 肌の色の表：素体（sotai/）の体・うで・手ぜんぶと、その子の頭の、肌らしい色
    if (G._skinTab) return G._skinTab; const t = new Set();
    for (const [k, im] of Object.entries(D)) if (im && ((k.startsWith('sotai/') && !k.endsWith('_coffee')) || k === `${G.dir}/head_nokubi`) && im.width) { const q = d2px(im); for (let i = 0; i < q.length; i += 4) if (q[i + 3] > 0 && skinLike3(q[i], q[i + 1], q[i + 2])) t.add((q[i] << 16) | (q[i + 1] << 8) | q[i + 2]); }
    for (const v of D2_SKIN_TAB_KEEP) t.add(v);
    return G._skinTab = t; };
  const rec = (im, exact, cup) => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height), q = d.data, T = exact ? tab() : null;
    for (let i = 0; i < q.length; i += 4) { if (!q[i + 3]) continue; const r = q[i], g = q[i + 1], b = q[i + 2]; if (exact ? !T.has((r << 16) | (g << 8) | b) : !skinLike3(r, g, b) || cup && g - b >= 32) continue;
      q[i] = Math.min(255, Math.round(r * to[0] / D2_SKIN_BASE[0])); q[i + 1] = Math.min(255, Math.round(g * to[1] / D2_SKIN_BASE[1])); q[i + 2] = Math.min(255, Math.round(b * to[2] / D2_SKIN_BASE[2])); }
    x.putImageData(d, 0, 0); return c; };
  // コーヒーの手（_coffee）は、コップ（茶色・g−b が 32 以上）の色を変えない。肌の色の表にも入れない
  return new Proxy(D, { get(t, k) {
    if (typeof k !== 'string') return t[k]; if (C.has(k)) return C.get(k); const im = t[k]; if (!im || !im.width) return im;
    const n = k.slice(k.lastIndexOf('/') + 1), soft = k.startsWith('sotai/') || /\/sotai\//.test(k) || n === 'head_nokubi' || n === 'bodyCut' || n === 'bodyCutBanzai';
    const held = k.startsWith('acc/') && n.startsWith('hand_');   // 持つ品の手（acc/<id>/hand_…）：肌の表にある色（手の所）だけ変える。品の色は変えない
    if (!soft && !held && !D2_SKIN_EXACT.test(n)) return im; const r = rec(im, !soft || held, n.endsWith('_coffee')); C.set(k, r); return r; },
    set(t, k, v) { C.set(k, v); return true; } });
}
function d2Tint(D, im, hex) {   // 絵ぜんたいの色を「えらんだ肌の色 ÷ もとの肌の地 #FCD9C9」の割合でかける（ほおのためし）
  const TC = D._tint || (D._tint = new Map()), k = hex + '|' + (im.src || im.width + 'x' + im.height + (im._id || (im._id = Math.random()))); if (TC.has(k)) return TC.get(k);
  const to = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)), c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), q = d.data; for (let i = 0; i < q.length; i += 4) if (q[i + 3]) for (let j = 0; j < 3; j++) q[i + j] = Math.min(255, Math.round(q[i + j] * to[j] / D2_SKIN_BASE[j]));
  x.putImageData(d, 0, 0); TC.set(k, c); return c;
}
const d2px = im => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); return x.getImageData(0, 0, c.width, c.height).data; };
// まゆの色（look.colors.brow）：顔の部品の中の、線の色 #211012 のかたまりのうち、目の帯（G.blink）より上にある物（＝まゆ）だけを、えらんだ色にする。
//   まゆは、どの子もドットのあとに #211012 の1色でぬってある（スキルの工程5）。まつげ・目の線は目の帯にかかるので変えない
// まゆ・目を、前髪の上に出すか下に置くか（2026-12-01 くりた「眉と目、それぞれ髪より上に出すか下に置くか設定できるようにしたい」）
//   顔の絵を、まばたきの帯（G.blink＝目の上と下の行）で3つに切る：上＝まゆ、帯＝目、下＝鼻・口。鼻・口はいつも顔の z（13）
//   look.browZ15・eyeZ15：'over'＝髪の上（いままで）、'under'＝髪の下（ほおの上）。ないときは、その子の決め（D2C の browUnder・eyeUnder）→ 上
export const zOf15 = (P, L, k) => { const G = d2Of(P, L.big), n = k.replace('Z15', ''), H = n === 'eye' && L.hair15 ? P.big?.D2?.hairs?.[L.hair15] : null; return L[k] || ((H?.eyeUnder ?? G?.[`${n}Under`]) ? 'under' : 'over'); };   // 目かくれの髪型（髪型カタログの eyeUnder。2026-12-01 くりた「自動で下にする」「眉は上でいいや」）：えらんでいなければ、まず髪型、なければその子
function d2FaceZ(D, G, L, im, put, HG) {
  const zo = n => L[`${n}Z15`] || (((n === 'eye' && HG?.catalog ? HG.eyeUnder : undefined) ?? G[`${n}Under`]) ? 'under' : 'over'), zb = zo('brow'), ze = zo('eye');
  if (!im || !G.blink || (zb === 'over' && ze === 'over')) return put(D2Z.face, im);
  const band = (y0, y1) => { const k = `fz|${y0}|${y1}|${im._k || (im._k = Math.random())}`; if (D[k]) return D[k]; const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.beginPath(); x.rect(0, y0, c.width, y1 - y0); x.clip(); x.drawImage(im, 0, 0); return D[k] = c; };
  const [b0, b1] = G.blink, zz = v => v === 'under' ? D2Z.hairFront - .05 : D2Z.face;
  put(zz(zb), band(0, b0)); put(zz(ze), band(b0, b1)); put(D2Z.face, band(b1, im.height));
}
//   層の版の顔（2026-12-14。まゆが茶色の線で、#211012 ではない）：まゆの形の絵（brow_<表情>.png＝mask）のある所だけを塗る。線の主な色より暗い点がえらんだ色、明るい点（線のふちのぼかし）は元の色に近いまま
function d2Brow(D, G, im, hex, mask, sk, rim) {
  if (!/^#[0-9a-f]{6}$/i.test(hex || '')) hex = '';
  if (!im || !G.blink || (!hex && !(mask && sk?.changed))) return im;
  if (mask) { const k = `browm|${hex}|${rim || ''}|${sk?.changed ? sk.hex : ''}|${d2Key(im)}|${d2Key(mask)}`; if (D[k]) return D[k];
    const W = im.width, H = im.height, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, W, H), q = d.data, m = d2px(mask), lum = i => q[i] * .299 + q[i + 1] * .587 + q[i + 2] * .114;
    const ls = []; for (let i = 0; i < q.length; i += 4) if (m[i + 3] && q[i + 3]) ls.push([lum(i), i]); if (!ls.length) return D[k] = im; ls.sort((p, r) => p[0] - r[0]);
    const [lo, mi] = ls[ls.length >> 1], main = [q[mi], q[mi + 1], q[mi + 2]], to = hex ? [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)) : main;   // まん中の明るさの点＝線の主な色
    const Ls = Math.max(lo + 1, D2_SKIN_BASE[0] * .299 + D2_SKIN_BASE[1] * .587 + D2_SKIN_BASE[2] * .114), skc = sk?.rgb || D2_SKIN_BASE;
    // 線のふち（線と肌のまざった点）：線のこさ a を明るさから出して、「いまの肌の色 ×(1−a) ＋ えらんだ色 × a」にぬり直す（2026-12-14 くりた「端に塗りのこしのような肌色」＝ふちが元の線の茶色と元の肌の色のままだった）
    // フチ取り（内がわ1マス。2026-12-14 くりた「眉のフチ取り…内側に1段」。見本 layer_normal2_agy/フチ取りの見本.png の4）：まゆの形（こさ 0.5 以上の点）のうち、上下左右のどれかが形の外の点＝フチを、1段こい色（rim）に
    const A = new Float32Array(W * H), rm = hex && rim ? [1, 3, 5].map(i => parseInt(rim.slice(i, i + 2), 16)) : null; for (const [l, i] of ls) A[i >> 2] = Math.max(0, Math.min(1, (Ls - l) / (Ls - lo)));
    const solid = p => A[p] >= .5, isRim = p => { const X = p % W, Y = (p / W) | 0; return solid(p) && !(X > 0 && solid(p - 1) && X < W - 1 && solid(p + 1) && Y > 0 && solid(p - W) && Y < H - 1 && solid(p + W)); };
    for (const [l, i] of ls) { if (!hex && l <= lo) continue; const a = A[i >> 2], t = rm && isRim(i >> 2) ? rm : to; for (let j = 0; j < 3; j++) q[i + j] = Math.round(skc[j] * (1 - a) + t[j] * a); }
    x.putImageData(d, 0, 0); return D[k] = c; }
  if (!hex) return im;
  const k = `brow|${hex}|${G.dir}|${im._k || (im._k = Math.random())}`; if (D[k]) return D[k];
  const W = im.width, H = im.height, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, W, H), q = d.data, line = i => q[i + 3] && q[i] === 0x21 && q[i + 1] === 0x10 && q[i + 2] === 0x12, seen = new Uint8Array(W * H), to = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  for (let p = 0; p < W * H; p++) { if (seen[p] || !line(p * 4)) continue; const st = [p], comp = []; seen[p] = 1; let sy = 0;
    while (st.length) { const r = st.pop(); comp.push(r); sy += (r / W) | 0; const rx = r % W, ry = (r / W) | 0; for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = rx + ax, ny = ry + ay; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const n = ny * W + nx; if (!seen[n] && line(n * 4)) { seen[n] = 1; st.push(n); } } }
    if (comp.length >= 8 && comp.every(r => ((r / W) | 0) < G.blink[0])) for (const r of comp) { q[r * 4] = to[0]; q[r * 4 + 1] = to[1]; q[r * 4 + 2] = to[2]; } }
  x.putImageData(d, 0, 0); return D[k] = c;
}
// 目の種類（2026-12-02 たれ目。くりた「顔をつくるの方」）：manifest の eyes = [{ id, name, dir, faces }]、look.eyes。その種類の顔の絵があれば使い、なければいまの face_<表情>
function d2FaceKey(D, G, L) { const E = L.eyes && (G.eyes || []).find(q => q.id === L.eyes && q.dir); return e => (E && D[`${G.dir}/${E.dir}/face_${e}`] ? `${G.dir}/${E.dir}/face_${e}` : `${G.dir}/face_${e}`); }
export const eyesOf = (P, big) => { const G = P.big?.D2?.cfg?.[big]; return (G?.eyes || []).map(q => [q.id || '', q.name || q.id]); };
// 眉の種類（2026-12-03 くりた：ふつう・つり眉・水平眉・太眉、「同じ色でいいよ」）：manifest の brows = [{ id, name, dir, faces }]、look.brows。
//   顔の絵から眉（つながったかたまりで、上のはしが 141 より上・下のはしが 150 以下の物。絵のファイルの行で、アプリでは頭のずらし headOffset.dy のぶん下）を消して、brow_<表情>（ない表情は brow_normal）を
//   目の種類の browDy（たれ目・お姉さんは眉が1マス下）だけ下げて重ねる。眉の色（look.colors.brow）は、ここで眉の絵に塗る
export const browsOf = (P, big) => { const G = P.big?.D2?.cfg?.[big]; return (G?.brows || []).map(q => [q.id || '', q.name || q.id]); };
// 目の色・まつげの色（2026-12-04 くりた「目の色や、まつげの色も変えられるようにしたい」）：look.colors.eye・lash。眉の種類を重ねる前の顔の絵にかける
//   目：まばたきの帯（G.blink）の中の、色あい（hue）が manifest の irisHue [下, 上] の間で、あざやかな点（黒目の緑）を、えらんだ色の色あい・あざやかさにする。明るさは、えらんだ色にあわせて同じ割合で変える
//   まつげ：線の色 #211012 のかたまり（8方向）のうち、眉（上のはしが 141 より上・下のはしが 150 以下）でなく、まばたきの帯にかかる物
function d2EyeCol(D, G, L, im, lmask, sk) {
  const okH = h => /^#[0-9a-f]{6}$/i.test(h || ''), eh = G.irisHue && okH(L.colors?.eye) ? L.colors.eye : '', lh = okH(L.colors?.lash) ? L.colors.lash : '';
  const edge = !!lmask && (!!lh || !!sk?.changed);   // まつげの線のふちも、ぬり直す
  if (!im || !G.blink || (!eh && !lh && !edge)) return im;
  const k = `ecol|${eh}|${lh}|${edge ? sk.hex + d2Key(lmask) : ''}|${d2Key(im)}`; if (D[k]) return D[k];
  const W = im.width, H = im.height, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, W, H), q = d.data, [b0, b1] = G.blink, hy = G.headOffset?.dy | 0, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; if (mx === mn) return [0, 0, l]; const dd = mx - mn, s = l > .5 ? dd / (2 - mx - mn) : dd / (mx + mn); const h = mx === r ? (g - b) / dd + (g < b ? 6 : 0) : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4; return [h * 60, s, l]; };
  const fromHsl = (h, s, l) => { const f = n => { const kk = (n + h / 30) % 12, a = s * Math.min(l, 1 - l); return Math.round(255 * (l - a * Math.max(-1, Math.min(kk - 3, 9 - kk, 1)))); }; return [f(0), f(8), f(4)]; };
  // 目の中（ひとみ・ひとみのふち）は、まつげの色をかえない：色をかえる前の、ひとみの色のマスをおぼえておく
  const iris = new Uint8Array(W * H), top = new Int32Array(W).fill(1e9), isI = i => { if (q[i + 3] < 16 || !G.irisHue) return false; const [h, s] = hsl(q[i], q[i + 1], q[i + 2]); return s >= .2 && h >= G.irisHue[0] && h <= G.irisHue[1]; };
  if (lh || edge) for (let y = Math.max(0, b0); y < Math.min(H, b1); y++) for (let X = 0; X < W; X++) if (isI((y * W + X) * 4)) { iris[y * W + X] = 1; if (y < top[X]) top[X] = y; }
  // ひとみの四角（目ごと）：ひとみのある列を、いちばん大きいすきまで左右に分ける
  const box = []; if (lh || edge) { const cols = []; for (let X = 0; X < W; X++) if (top[X] < 1e9) cols.push(X);
    if (cols.length) { let gi = -1, gw = 4; for (let j = 1; j < cols.length; j++) if (cols[j] - cols[j - 1] > gw) { gw = cols[j] - cols[j - 1]; gi = j; }
      for (const cs of gi < 0 ? [cols] : [cols.slice(0, gi), cols.slice(gi)]) { let y0 = 1e9, y1 = 0; for (const X of cs) for (let y = Math.max(0, b0); y < Math.min(H, b1); y++) if (iris[y * W + X]) { if (y < y0) y0 = y; if (y > y1) y1 = y; }
        box.push([cs[0], cs[cs.length - 1], y0, y1]); } } }
  // 黒目の丸（ひとみの外わくの楕円）の中は黒のまま。目の横・上のまつげは色をかえる（2026-12-04 くりた）
  const inEye = (X, Y) => box.some(([x0, x1, y0, y1]) => { const rx = (x1 - x0) / 2 + 2.5, ry = (y1 - y0) / 2 + 3.5, dx = (X - (x0 + x1) / 2) / rx, dy = (Y - (y0 + y1) / 2) / ry; return dx * dx + dy * dy <= 1; });
  const LA = edge ? new Float32Array(W * H) : null;   // まつげの形の絵の点ごとの、線のこさ（色をかえる前の明るさから）
  if (edge) { const m = d2px(lmask), Ll = 0x21 * .299 + 0x10 * .587 + 0x12 * .114, Ls = D2_SKIN_BASE[0] * .299 + D2_SKIN_BASE[1] * .587 + D2_SKIN_BASE[2] * .114; for (let p = 0; p < W * H; p++) { const i = p * 4; if (m[i + 3] && q[i + 3] >= 16) LA[p] = Math.max(.001, Math.min(1, (Ls - (q[i] * .299 + q[i + 1] * .587 + q[i + 2] * .114)) / (Ls - Ll))); } }
  if (eh) { const [th, ts, tl] = hsl(...rgb(eh)), [lo, hi] = G.irisHue, bl = G.irisBaseL || .565;
    for (let y = Math.max(0, b0); y < Math.min(H, b1); y++) for (let X = 0; X < W; X++) { const i = (y * W + X) * 4; if (q[i + 3] < 16) continue; const [h, s, l] = hsl(q[i], q[i + 1], q[i + 2]); if (s < .2 || h < lo || h > hi) continue;
      const [r, g, b] = fromHsl(th, ts, Math.max(0, Math.min(.97, l * tl / bl))); q[i] = r; q[i + 1] = g; q[i + 2] = b; } }
  if (lh) { const to = rgb(lh), line = p => q[p * 4 + 3] >= 16 && q[p * 4] === 0x21 && q[p * 4 + 1] === 0x10 && q[p * 4 + 2] === 0x12, seen = new Uint8Array(W * H);
    for (let p = W * Math.max(0, b0 - 20); p < W * Math.min(H, b1); p++) { if (seen[p] || !line(p)) continue; const st = [p], pts = []; seen[p] = 1; let y0 = H, y1 = 0;
      while (st.length) { const r = st.pop(); pts.push(r); const rx = r % W, ry = (r / W) | 0; if (ry < y0) y0 = ry; if (ry > y1) y1 = ry; for (let ay = -1; ay <= 1; ay++) for (let ax = -1; ax <= 1; ax++) { const X = rx + ax, Y = ry + ay; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const n = Y * W + X; if (!seen[n] && line(n)) { seen[n] = 1; st.push(n); } } }
      if ((y0 < 141 + hy && y1 <= 150 + hy) || y0 >= b1 || y1 < b0) continue; for (const r of pts) { if (inEye(r % W, (r / W) | 0)) continue; q[r * 4] = to[0]; q[r * 4 + 1] = to[1]; q[r * 4 + 2] = to[2]; } } }
  // まつげの形の絵（lash_<表情>.png）のある所：線のこさ a を明るさから出して、「いまの肌の色 ×(1−a) ＋ まつげの色 × a」にぬり直す（線のふち・線の先の赤みの点も。2026-12-14 くりた「端に塗りのこしのような肌色」）。黒目の丸の中はそのまま
  //   フチ取り（内がわ1マス。くりた「眉もまつ毛もだ」）：まつげの色をえらんだとき、形（こさ 0.5 以上）のうち、上下左右のどれかが形の外の点＝フチを、0.72倍にこくした色に
  if (edge) { const tl = lh ? rgb(lh) : [0x21, 0x10, 0x12], rm = lh ? tl.map(v => Math.round(v * .72)) : null, skc = sk.rgb, solid = p => LA[p] >= .5, isRim = p => { const X = p % W, Y = (p / W) | 0; return solid(p) && !(X > 0 && solid(p - 1) && X < W - 1 && solid(p + 1) && Y > 0 && solid(p - W) && Y < H - 1 && solid(p + W)); };
    for (let p = 0; p < W * H; p++) { const a = LA[p]; if (!a || (!lh && a >= 1) || inEye(p % W, (p / W) | 0)) continue; const i = p * 4, t = rm && isRim(p) ? rm : tl; for (let j = 0; j < 3; j++) q[i + j] = Math.round(skc[j] * (1 - a) + t[j] * a); } }
  x.putImageData(d, 0, 0); return D[k] = c;
}
function d2BrowKind(D, G, L, e, im) {
  const B = L.brows && (G.brows || []).find(q => q.id === L.brows && q.dir); if (!im || !B) return im;
  const bi = D[`${G.dir}/${B.dir}/brow_${e}`] || D[`${G.dir}/${B.dir}/brow_normal`]; if (!bi) return im;
  const E = L.eyes && (G.eyes || []).find(q => q.id === L.eyes), dy = E?.browDy | 0, hex = /^#[0-9a-f]{6}$/i.test(L.colors?.brow || '') ? L.colors.brow : '';
  const k = `bkind|${B.id}|${dy}|${hex}|${e}|${d2Key(im)}|${d2Key(bi)}`; if (D[k]) return D[k];
  const W = im.width, H = im.height, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  const id = x.getImageData(0, 0, W, H), S = new Uint32Array(id.data.buffer), seen = new Uint8Array(W * H), st = [], hy = G.headOffset?.dy | 0;   // 頭のずらしのぶん下
  for (let i = 0; i < W * (141 + hy); i++) { if (seen[i] || (S[i] >>> 24) < 16) continue; const pts = []; let y1 = 0; seen[i] = 1; st.push(i);
    while (st.length) { const p = st.pop(); pts.push(p); const px = p % W, py = (p / W) | 0; if (py > y1) y1 = py; for (let ay = -1; ay <= 1; ay++) for (let ax = -1; ax <= 1; ax++) { const X = px + ax, Y = py + ay; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const q = Y * W + X; if (!seen[q] && (S[q] >>> 24) >= 16) { seen[q] = 1; st.push(q); } } }
    if (y1 <= 150 + hy) for (const p of pts) S[p] = 0; }
  x.putImageData(id, 0, 0);
  let b = bi; if (hex) { b = document.createElement('canvas'); b.width = bi.width; b.height = bi.height; const g = b.getContext('2d'); g.drawImage(bi, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = hex; g.fillRect(0, 0, b.width, b.height); }
  x.drawImage(b, 0, dy); return D[k] = c;
}
// 顔のパーツの位置（look.fp15 = { by, ey, ew, ny, my }。2026-12-02 くりた「パーツの位置変更いれたい」）：顔の絵を、つながった点のかたまりごとに
//   まゆ・目・鼻・口に分けて（かたまりのまん中の高さで分ける。左右は顔のまん中で分ける）、ずらすだけ（描き足さない）
export const FACE15_VALS = [['by', 'まゆの高さ', -6, 6, 'マス。小さいほど上'], ['ey', '目の高さ', -6, 6, 'マス。小さいほど上'], ['ew', '目のはば', -4, 4, 'マス。大きいほど目がはなれる'], ['ny', '鼻の高さ', -4, 4, 'マス。小さいほど上'], ['my', '口の高さ', -6, 6, 'マス。小さいほど上']];
export const faceAdj = L => { const a = L.fp15 || {}; return { by: a.by | 0, ey: a.ey | 0, ew: a.ew | 0, ny: a.ny | 0, my: a.my | 0 }; };
const D2_FACE_BANDS = [141, 173, 179];   // まゆ｜目｜鼻｜口 の分かれ目（512×768 の行。1-1 の顔の絵：まゆ 125〜139・目 140〜172・鼻 174〜177・口 181〜）
function d2FaceAdj(D, im, a) {
  if (!im || (!a.by && !a.ey && !a.ew && !a.ny && !a.my)) return im;
  const k = `fadj|${a.by}|${a.ey}|${a.ew}|${a.ny}|${a.my}|${d2Key(im)}`; if (D[k]) return D[k];
  const c = d2Cv(im), W = c.width, H = c.height, S = new Uint32Array(c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data.buffer), lab = new Int32Array(W * H).fill(-1), out = new ImageData(W, H), O = new Uint32Array(out.data.buffer), cx = W / 2;
  let n = 0; const st = [];
  for (let i = 0; i < W * H; i++) { if (lab[i] >= 0 || (S[i] >>> 24) < 16) continue; const pts = []; lab[i] = n; st.push(i);
    while (st.length) { const p = st.pop(); pts.push(p); const x = p % W, y = (p / W) | 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const q = Y * W + X; if (lab[q] < 0 && (S[q] >>> 24) >= 16) { lab[q] = n; st.push(q); } } }
    let sy = 0, sx = 0; for (const p of pts) { sy += (p / W) | 0; sx += p % W; } const my = sy / pts.length, mx = sx / pts.length, side = mx < cx ? -1 : 1;
    const [b0, b1, b2] = D2_FACE_BANDS, part = my < b0 ? 'b' : my < b1 ? 'e' : my < b2 ? 'n' : 'm';
    const dx = part === 'e' ? side * a.ew : 0, dy = part === 'b' ? a.by + a.ey : part === 'e' ? a.ey : part === 'n' ? a.ny : a.my;   // まゆは目といっしょに動き、そこからさらに動かせる
    for (const p of pts) { const X = p % W + dx, Y = ((p / W) | 0) + dy; if (X >= 0 && Y >= 0 && X < W && Y < H && !O[Y * W + X]) O[Y * W + X] = S[p]; }
    n++; }
  const t = document.createElement('canvas'); t.width = W; t.height = H; t.getContext('2d').putImageData(out, 0, 0); return D[k] = t;
}
function d2Blink(D, G, e, fk = x => `${G.dir}/face_${x}`) {   // いまの顔の目の帯だけを「目を閉じる」の顔に入れかえた絵（顔ごとに1回だけ作る）
  const k = fk(e) + '|blink'; if (D[k]) return D[k];
  const f = D[fk(e)], cl = D[fk('close')]; if (!f || !cl || e === 'close' || e === 'smile') return f || cl;   // もう目を閉じている顔（目をとじる・にっこり）はそのまま
  const c = document.createElement('canvas'); c.width = f.width; c.height = f.height; const x = c.getContext('2d'), [y0, y1] = G.blink;
  x.drawImage(f, 0, 0); x.clearRect(0, y0, c.width, y1 - y0); x.drawImage(cl, 0, y0, c.width, y1 - y0, 0, y0, c.width, y1 - y0);
  return (D[k] = c); }
// デバッグ2版の髪の色（2026-11-30 くりた OK：案_髪の色を変える_2.png）：髪の部品だけ、線（こい色）はそのまま、ほかは明るさで、プリセットの5色＋ハイライトを白へ7割寄せた色の帯に置きかえる
const HAIR_EXTRA = { '水色': ['#2A4A63', '#3A6283', '#6FA8D6', '#9CCBF0', '#CBE7FF'], 'ミント': ['#22504A', '#2F6B62', '#5FB3A4', '#8ED8C9', '#C4F5EA'], 'ラベンダー': ['#4A3F66', '#5F5283', '#9C8CCB', '#C2B4EC', '#E6DDFF'], 'ミルクティー': ['#5A4234', '#735644', '#B8977E', '#D8BBA2', '#F2DFCC'],
  'オレンジ': ['#5E2A12', '#7A3818', '#D06A2E', '#F29550', '#FFC48F'], 'ワイン': ['#3A0F1C', '#4E1526', '#82283F', '#A8435C', '#D98096'], 'ネイビー': ['#121A33', '#1A2546', '#2E3F73', '#465C9C', '#7F93CC'], 'グレージュ': ['#47413C', '#5C5550', '#958C84', '#BDB4AB', '#E2DAD2'],
  'プラチナベージュ': ['#9A8E82', '#C6BAAE', '#EADED2', '#F6EADE', '#FFF8F0'] };   // 白っぽいベージュ（2026-12-14 くりた「髪の色も足して」。見本の絵から測った色。ボード iro_board_1214/2）
// まゆ・まつげを「髪に合わせる」（look.colors.brow・lash ＝ 'hair'。2026-12-14 くりた：ボード iro_board_1214 の「まゆ：かげの色・まつげ：もう1段こい色」）
//   髪の色をえらんでいるとき：その色のかげ（まゆ＝shadow1、まつげ＝shadow2）。えらんでいないとき：その子の前髪の絵から、線をのぞいた点を明るさの順にならべて、暗い方から 22% の所の色（まゆ）、それを 0.72倍にこくした色（まつげ）
function d2HairTone(P, D, G, L, t) {
  const pre = P.big.J.hairRaw?.[L.h15]; if (pre?.[t]) return pre[t];
  const k = `htone|${G.dir}|${t}`; if (D[k] !== undefined) return D[k]; const im = D[`${G.dir}/hair_front`]; if (!im) return '';
  const q = d2px(im), a = []; for (let i = 0; i < q.length; i += 4) if (q[i + 3] >= 200) { const l = q[i] * .299 + q[i + 1] * .587 + q[i + 2] * .114; if (l >= 70) a.push([l, q[i], q[i + 1], q[i + 2]]); }
  if (!a.length) return D[k] = ''; a.sort((x, y) => x[0] - y[0]); const c = a[Math.min(a.length - 1, Math.floor(a.length * .22))], f = t === 'shadow2' ? .72 : 1;   // まつげは、まゆの色を 0.72倍にこくした色（暗い方の点は、線のぼかしの灰色がまざるので使わない）
  return D[k] = '#' + c.slice(1).map(v => Math.round(v * f).toString(16).padStart(2, '0')).join(''); }
function d2Hair(P, D, n, preset) {
  const pre = P.big.J.hairRaw?.[preset]; if (!pre) return D[n];
  const rgb = h => [1, 3, 5].map(j => parseInt(h.slice(j, j + 2), 16)); return d2HairPal(D, n, ['shadow2', 'shadow1', 'base', 'light', 'highlight'].map(t => rgb(pre[t])), preset); }
// 髪型カタログの髪の色（2026-12-01 くりた「案A その子の色」）：髪の色をえらんでいないときは、かぶる子の自分の髪（前髪・後ろ髪）の色にそろえる。
//   2つめ（2026-12-01 くりた「線が薄くなってぼやけた」）：1つめは、その子の髪の明るさの順の5色にぬりかえていて、いちばんこい色が明るく、髪の中のこい線（明るさ 45〜90）がうすくなった。
//   → Lab で、もとのドットの明るさの差をのこして、明るさの中ほどと色みだけその子の髪に寄せる（ためし：research/style/hair_1_1/work/iro2.py）
//     明るさ L' ＝ その子の L の中央値 ＋（L − 髪型の L の中央値）× s（s ＝ 10%〜90% のはばの比、0.85〜1.25）。色み a・b ＝ その子の髪を L で12に分けた所ごとの中央値を L' でなかだち。明るさ 45 より下（線）はかえない
const d2lab = (r, g, b) => { const f = v => { v /= 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; }, R = f(r), G = f(g), B = f(b), h = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  const x = h((.4124 * R + .3576 * G + .1805 * B) / .95047), y = h(.2126 * R + .7152 * G + .0722 * B), z = h((.0193 * R + .1192 * G + .9505 * B) / 1.08883); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const d2rgb = (L, A, Bb) => { const fy = (L + 16) / 116, fx = fy + A / 500, fz = fy - Bb / 200, g = t => t ** 3 > .008856 ? t ** 3 : (t - 16 / 116) / 7.787, X = g(fx) * .95047, Y = g(fy), Z = g(fz) * 1.08883;
  const c = v => { v = v > .0031308 ? 1.055 * Math.max(v, 0) ** (1 / 2.4) - .055 : 12.92 * v; return Math.max(0, Math.min(255, Math.round(v * 255))); };
  return [c(3.2406 * X - 1.5372 * Y - .4986 * Z), c(-.9689 * X + 1.8758 * Y + .0415 * Z), c(.0557 * X - .2040 * Y + 1.0570 * Z)]; };
function d2HairStats(D, dir) {   // その髪（前髪・後ろ髪）の Lab：L の中央値・10%・90%・L で12に分けた所ごとの [L, a, b] の中央値
  const k = dir + '|labStats'; D._hair = D._hair || {}; if (k in D._hair) return D._hair[k]; const px = [];
  for (const f of ['hair_front', 'hair_back']) { const im = D[`${dir}/${f}`]; if (!im) continue; const q = d2px(im); for (let i = 0; i < q.length; i += 4) { if (!q[i + 3] || q[i] * .299 + q[i + 1] * .587 + q[i + 2] * .114 < 45) continue; px.push(d2lab(q[i], q[i + 1], q[i + 2])); } }
  if (px.length < 50) return (D._hair[k] = null); px.sort((a, b) => a[0] - b[0]); const n = px.length, at = t => px[Math.min(n - 1, Math.floor(n * t))][0], med = (a, j) => a.map(p => p[j]).sort((x, y) => x - y)[a.length >> 1];
  const bins = []; for (let i = 0; i < 12; i++) { const s = px.slice(Math.floor(i * n / 12), Math.max(Math.floor((i + 1) * n / 12), Math.floor(i * n / 12) + 1)); bins.push([med(s, 0), med(s, 1), med(s, 2)]); }
  return (D._hair[k] = { med: at(.5), p10: at(.1), p90: at(.9), bins }); }
function d2HairLike(D, n, src, dst, tag) {   // 髪の絵 n（統計 src）を、その子の髪（統計 dst）の色に寄せる
  const im = D[n]; if (!im || !src || !dst) return im; const k = n + '|' + tag; D._hair = D._hair || {}; if (D._hair[k]) return D._hair[k];
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), u = d.data, s = Math.min(1.25, Math.max(.85, (dst.p90 - dst.p10) / Math.max(src.p90 - src.p10, 1))), B = dst.bins;
  const lerp = (L, j) => { if (L <= B[0][0]) return B[0][j]; for (let i = 1; i < B.length; i++) if (L <= B[i][0]) { const t = (L - B[i - 1][0]) / Math.max(B[i][0] - B[i - 1][0], 1e-6); return B[i - 1][j] + (B[i][j] - B[i - 1][j]) * t; } return B[B.length - 1][j]; };
  const memo = new Map();
  for (let i = 0; i < u.length; i += 4) { if (!u[i + 3] || u[i] * .299 + u[i + 1] * .587 + u[i + 2] * .114 < 45) continue; const key = (u[i] << 16) | (u[i + 1] << 8) | u[i + 2]; let o = memo.get(key);
    if (!o) { const L = Math.max(4, Math.min(99, dst.med + (d2lab(u[i], u[i + 1], u[i + 2])[0] - src.med) * s)); o = d2rgb(L, lerp(L, 1), lerp(L, 2)); memo.set(key, o); }
    u[i] = o[0]; u[i + 1] = o[1]; u[i + 2] = o[2]; }
  x.putImageData(d, 0, 0); return (D._hair[k] = c); }
function d2HairPal(D, n, cols, tag) {
  const im = D[n]; if (!im || !cols) return im;
  const k = n + '|' + tag; D._hair = D._hair || {}; if (D._hair[k]) return D._hair[k];
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height), u = d.data, lum = i => u[i] * .299 + u[i + 1] * .587 + u[i + 2] * .114, hist = new Uint32Array(256); let cnt = 0;
  for (let i = 0; i < u.length; i += 4) if (u[i + 3] && lum(i) >= 45) { hist[Math.round(lum(i))]++; cnt++; }
  if (!cnt) return (D._hair[k] = im);
  const dir = n.slice(0, n.lastIndexOf('/'));
  if (dir.startsWith('hair/')) for (const o of ['hair_front', 'hair_back']) { const m = D[`${dir}/${o}`]; if (!m || `${dir}/${o}` === n) continue; const q = d2px(m); for (let i = 0; i < q.length; i += 4) { if (!q[i + 3]) continue; const v = q[i] * .299 + q[i + 1] * .587 + q[i + 2] * .114; if (v >= 45) { hist[Math.round(v)]++; cnt++; } } }   // 髪型カタログの髪：明るさのはば（lo・hi）は前髪と後ろ髪あわせて測る（ポニーテールだけの後ろ髪が、前髪より明るくなった。5-3 の T-01）
  const pct = q => { let a = 0; for (let v = 0; v < 256; v++) { a += hist[v]; if (a >= cnt * q) return v; } return 255; }, lo = pct(.01), hi = pct(.995);
  const st = cols.map(v => [...v]).sort((a, b) => (a[0] * .299 + a[1] * .587 + a[2] * .114) - (b[0] * .299 + b[1] * .587 + b[2] * .114));
  st.push(st[4].map(v => v + (255 - v) * .7)); const pos = [0, .25, .5, .75, .9, 1];
  for (let i = 0; i < u.length; i += 4) { if (!u[i + 3]) continue; const L0 = lum(i); if (L0 < 45) continue;
    const t = Math.min(1, Math.max(0, (L0 - lo) / Math.max(hi - lo, 1))); let j = 0; while (j < 4 && t > pos[j + 1]) j++; const f = (t - pos[j]) / (pos[j + 1] - pos[j]);
    for (let ch = 0; ch < 3; ch++) u[i + ch] = Math.round(st[j][ch] + (st[j + 1][ch] - st[j][ch]) * f); }
  x.putImageData(d, 0, 0); return (D._hair[k] = c); }
// 結ぶ物（シュシュ・リボン・ピン。髪型カタログの tie_front・tie_back）を、色をかえた髪の上にのせる（結ぶ物の色はかえない）
function d2Tie(D, im, tie, key) {
  if (!im || !tie) return im || tie; const k = key + '|tie'; D._hair = D._hair || {}; if (D._hair[k]) return D._hair[k];
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.drawImage(tie, 0, 0); return (D._hair[k] = c); }
// 重ね順の強さ（z）の表。大きいほど手前。小数は「となりの物のすぐ下・すぐ上にもぐる」ときだけ（−0.1・＋0.1）。服の部品は wear の z・zTuck で上書きできるようにする（1-1 から）
const D2_HOLD = { H1: { a: 'up', s: 'R', pose: 'up' }, H2: { a: 'front', s: 'RL', pose: 'front-front' } };   // 持つ品（2026-12-02 くりた 案A）：着けると、うでがその持ち方になる（片手＝右手を上げる・両手＝両うでをむねの前）。ほかのポーズにすると品はかくれる。絵は手首から先＋品（acc/<id>/hand_up_R・hand_front_RL）
const D2_SLOT = { AF: ['頭', true], AP: ['頭', true], AG: ['顔', true], AN: ['首', false], AB: ['体', false], AW: ['手首', false], H1: ['片手に持つ', false], H2: ['両手に持つ', false] };   // H1・H2：名所の報酬の持つ物（2026-12-01 ジャンルの一覧で足した場所。まだ物はない）   // 小物の付ける場所（ファイル名 acc_<code>）：[一覧の名前, 頭に付く（頭のずらしで動かす）]
const D2Z = { hairBack: 1, armBack: 2, body: 3, head: 4, socks: 5, bottom: 6, shoes: 7, inner: 8, outer: 9, arm: 10, cheek: 11, hairFront: 12, face: 13, headItem: 14, hand: 15, fore: 16 };
// 頭の形（head_nokubi の不透明の枠）：cx＝まん中、top＝てっぺん、chin＝あごの下（512×768 の中）
function d2HeadGeo(D, G) {
  if (G._hgeo) return G._hgeo; const im = D[`${G.dir}/head_nokubi`]; if (!im) return G._hgeo = { cx: 256, top: 80, chin: 210 };
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); const q = x.getImageData(0, 0, c.width, c.height).data;
  let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1; for (let y = 0; y < c.height; y++) for (let k = 0; k < c.width; k++) if (q[(y * c.width + k) * 4 + 3] > 127) { if (k < x0) x0 = k; if (k > x1) x1 = k; if (y < y0) y0 = y; y1 = y; }
  const hy = G.headOffset?.dy || 0, hx = G.headOffset?.dx || 0;   // head_nokubi は読みこみのときに headOffset でずらしてある（そのまま使う）
  return G._hgeo = x1 < 0 ? { cx: 256 + hx, top: 80 + hy, chin: 210 + hy } : { cx: (x0 + x1 + 1) / 2, top: y0, chin: y1 + 1 };
}
const d2Key = im => im._k || (im._k = Math.random());
const d2Cv = im => { if (im.getContext) return im; const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); return c; };
// かしげ：あごの下のまん中を軸にまわす（ドットは、まわりの多い色をとる。b版の rotate と同じ）
function d2Rot(D, im, deg, g) { const k = `rot|${deg}|${d2Key(im)}`; return D[k] || (D[k] = rotate(d2Cv(im), deg, g.cx, g.chin, im.height)); }
// 髪の大きさ・位置（hv15）と風（wind）。風は b版の数（前の版の 272 はばの絵で、後ろ髪 7・前髪 3.5）を 512 はばにのばす
function d2HairFx(D, im, a, g, wind, f) {
  if (!im || (!a.s && !a.dx && !a.dy && !wind)) return im;
  const k = `hfx|${a.s}|${a.dx}|${a.dy}|${wind}|${f}|${d2Key(im)}`; if (D[k]) return D[k];
  let c = d2Cv(im);
  if (a.s) { const sc = 1 + a.s / 100, W = c.width, H = c.height, S = new Uint32Array(c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data.buffer), out = new ImageData(W, H), O = new Uint32Array(out.data.buffer), OF = [1 / 6, .5, 5 / 6], cnt = new Map();
    const dark = v => (v & 255) + ((v >> 8) & 255) + ((v >> 16) & 255) < 300;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { cnt.clear(); let solid = 0;
      for (const oy of OF) for (const ox of OF) { const u = Math.floor((x + ox - g.cx) / sc + g.cx), w = Math.floor((y + oy - g.top) / sc + g.top); if (u < 0 || u >= W || w < 0 || w >= H) continue; const v = S[w * W + u]; if ((v >>> 24) < 128) continue; solid++; cnt.set(v, (cnt.get(v) || 0) + 1); }
      if (solid < 5) continue; let best = 0, bn = 0, bd = 0, dn = 0; for (const [v, n] of cnt) { if (n > bn) { bn = n; best = v; } if (n >= 4 && dark(v) && n > dn) { dn = n; bd = v; } } O[y * W + x] = dn ? bd : best; }
    const t = document.createElement('canvas'); t.width = W; t.height = H; t.getContext('2d').putImageData(out, 0, 0); c = t; }
  if (a.dx || a.dy) { const t = document.createElement('canvas'); t.width = c.width; t.height = c.height; t.getContext('2d').drawImage(c, a.dx | 0, a.dy | 0); c = t; }
  const K = 512 / 272; if (wind) c = blow(c, wind * f * K, g.top + 26, 207);
  return D[k] = c;
}
// ボトムスのはば（bw15）：b版の widenBottom（1行ずつ、まん中から左右へのばす）
function d2Wide(D, im, name, n) { if (!im || !(n > 0)) return im; n = Math.min(BW15_MAX, n); const k = `wide|${name}|${n}|${d2Key(im)}`; return D[k] || (D[k] = widenBottom({}, Object.assign(d2Cv(im), { src: k }), n)); }
// 服の色（2026-12-01）：部品のむれ（トップス・ボトムス）の中で、いちばん多い色の系統（色み＝r:g:b の割合が近い）だけを、えらんだ色にぬりかえる（明るさの割合はそのまま）。
//   線（#211012 に近い色）・ふち・ボタン・柄など、ほかの色はそのまま。暗い影は色みの見分けをゆるく、線とのきわは「地より暗い点」だけ2マス広げる（ボード research/style/wear_color/ボード_服の色かえ_2.png）
const D2_WEAR_TOP = /^(inner|outer|torso|torso_banzai|inner_banzai|outer_banzai|inner_bust|torso_extra_\w+|arm_\w+|up\d+(_over)?|dress_l\d+)$/, D2_WEAR_BOT = /^(skirt|pants|skirt_\w+|pants_l\d+)$/;
const d2Line = (r, g, b) => Math.hypot(r - 33, g - 16, b - 18) < 28;
function d2WearDom(P, dir, re) {   // そのむれの、いちばん多い色の系統（もとの絵で数える）
  const B = P.big.D2, W = B._wcDom || (B._wcDom = new Map()), key = dir + '|' + re.source; if (W.has(key)) return W.get(key);
  const H = new Map();
  for (const [k, im] of Object.entries(B)) { if (!im?.width || !k.startsWith(dir + '/') || !re.test(k.slice(dir.length + 1))) continue; const q = d2px(im);
    for (let i = 0; i < q.length; i += 4) { if (q[i + 3] < 200) continue; const r = q[i], g = q[i + 1], b = q[i + 2], s = r + g + b; if (s < 90 || d2Line(r, g, b)) continue; const cr = r / s, cg = g / s, ch = Math.max(r, g, b) - Math.min(r, g, b) > 20, h = Math.round(cr * 60) + '_' + Math.round(cg * 60), e = H.get(h) || { n: 0, cr: 0, cg: 0, l: 0, ch: 0 }; e.n++; e.cr += cr; e.cg += cg; e.l += s; e.ch += ch; H.set(h, e); } }
  let b = null, tot = 0, chT = 0; for (const e of H.values()) { tot += e.n; chT += e.ch; } const chroma = chT > tot * .25;   // 白と色の柄（ボーダー）は、色のほうを「多い色」に（色のついた所が 1/4 より多いとき）
  for (const e of H.values()) if ((!chroma || e.ch > e.n / 2) && (!b || e.n > b.n)) b = e; const v = b ? { cr: b.cr / b.n, cg: b.cg / b.n, l: b.l / b.n } : null; W.set(key, v); return v; }
const d2Hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, dd = mx - mn; if (!dd) return [0, 0, l]; const s = dd / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g - b) / dd) % 6 : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4; return [(h * 60 + 360) % 360, s, l]; };
const d2Rgb = (h, s, l) => { const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x]; return [(r + m) * 255, (g + m) * 255, (b + m) * 255]; };
function d2WearCol(P, D, k, dir, re, hex, mode = 'dom', base = '') {   // mode：'dom'＝いちばん多い色の系統だけかえる。'hue'＝それに加えて、ほかの色つきの所も同じだけ色相を回す（柄の服。白・黒・灰はそのまま）
  const im = D[k]; if (!im || !/^#[0-9a-f]{6}$/i.test(hex || '')) return im; const ck = `${k}|wc|${hex}|${mode}|${base}`; if (D[ck]) return D[ck];
  const bs = /^#[0-9a-f]{6}$/i.test(base) ? [1, 3, 5].map(i => parseInt(base.slice(i, i + 2), 16)) : null, bl = bs && bs[0] + bs[1] + bs[2], dm = bs ? { cr: bs[0] / bl, cg: bs[1] / bl, l: bl } : d2WearDom(P, dir, re); if (!dm) return im; const t = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));   // base：服ごとに「かえる色」を決めておく（wear.json の colorBase。ボーダーの紺など、いちばん多い色が白のとき）
  const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const id = x.getImageData(0, 0, c.width, c.height), d = id.data, W = c.width, H = c.height, on = new Uint8Array(W * H);
  const lum = i => d[i] + d[i + 1] + d[i + 2], dist = i => { const s = lum(i) || 1; return Math.hypot(d[i] / s - dm.cr, d[i + 1] / s - dm.cg); }, ok = i => d[i + 3] && !d2Line(d[i], d[i + 1], d[i + 2]);
  for (let p = 0; p < W * H; p++) { const i = p * 4; if (!ok(i)) continue; const L = lum(i); if (L > dm.l * 1.6) continue; if (dist(i) <= .035 * (L < dm.l ? 1 + 1.5 * (1 - L / dm.l) : 1)) on[p] = 1; }
  for (let g = 0; g < 2; g++) { const add = []; for (let p = 0; p < W * H; p++) { if (on[p]) continue; const i = p * 4; if (!ok(i) || lum(i) > dm.l * 1.02) continue; const y = (p / W) | 0, xx = p % W; if (!((xx > 0 && on[p - 1]) || (xx < W - 1 && on[p + 1]) || (y > 0 && on[p - W]) || (y < H - 1 && on[p + W]))) continue; if (dist(i) <= .09) add.push(p); } for (const p of add) on[p] = 1; }
  if (mode === 'hue') { const h0 = d2Hsl(dm.cr * dm.l, dm.cg * dm.l, (1 - dm.cr - dm.cg) * dm.l), ht = d2Hsl(...t), dh = ht[0] - h0[0], sr = ht[1] < .12 ? .12 : h0[1] > .05 ? Math.min(1.8, ht[1] / h0[1]) : 1, ga = Math.log(Math.min(.97, Math.max(.03, ht[2]))) / Math.log(Math.min(.97, Math.max(.03, h0[2])));   // 柄の服：色のついた所を全部、同じだけ回す（色相を回す・あざやかさを合わせる・明るさは多い色が目の色になる曲線）。白・黒・灰・線はそのまま
    for (let p = 0; p < W * H; p++) { const i = p * 4; if (!ok(i)) continue; const q = d2Hsl(d[i], d[i + 1], d[i + 2]); if (q[1] < .12 || q[2] < .06 || q[2] > .95) continue; const o = d2Rgb((q[0] + dh + 360) % 360, Math.min(1, q[1] * sr), Math.pow(q[2], ga)); d[i] = o[0]; d[i + 1] = o[1]; d[i + 2] = o[2]; }
    x.putImageData(id, 0, 0); return D[ck] = c; }
  for (let p = 0; p < W * H; p++) { if (!on[p]) continue; const i = p * 4, f = lum(i) / dm.l; d[i] = Math.min(255, t[0] * f); d[i + 1] = Math.min(255, t[1] * f); d[i + 2] = Math.min(255, t[2] * f); }
  x.putImageData(id, 0, 0); return D[ck] = c; }
function composeD2(P, L) {
  { const raw = String(L.pose15 || ''), fm = poseUpper(raw).match(FP_RE); let lg = poseLeg(raw), up = poseUpper(raw);
    if (fm && d2UpperOutfit(P, L)) { if (!LEG_RE.test(raw)) lg = fm[1]; if (fm[1] === '2') up = 'up-up'; else if (fm[1] === '3') up = 'back-back'; }   // 前の全身ポーズ fp:<n>（'|l' なし）は、上半身＋同じ番号の下半身に読みかえる。はね上げ＝両手を上げる、足クロス＝おすまし
    L = { ...L, pose15: up || undefined, _leg: lg }; }
  const G = d2Of(P, L.big), D = d2SkinD(P, G, L.colors?.skin || G.skinDefault || D2_SKIN_DEFAULT), dir = G.dir, ux = String(L.face || '').startsWith('u:') ? L.face.slice(2) : '', ex = EXPR15[L.face] || {};
  let browRim = /^#[0-9a-f]{6}$/i.test(L.colors?.brow || '') ? '#' + [1, 3, 5].map(i => Math.round(parseInt(L.colors.brow.slice(i, i + 2), 16) * .72).toString(16).padStart(2, '0')).join('') : '';   // まゆのフチの色：えらんだ色を 0.72倍にこくした色。髪に合わせるときは、髪のもう1段こい色
  if (L.colors?.brow === 'hair' || L.colors?.lash === 'hair') { const c = { ...L.colors }; if (c.brow === 'hair') { c.brow = d2HairTone(P, D, G, L, 'shadow1'); browRim = d2HairTone(P, D, G, L, 'shadow2'); } if (c.lash === 'hair') c.lash = d2HairTone(P, D, G, L, 'shadow2'); L = { ...L, colors: c }; }   // 髪に合わせる（2026-12-14 くりた「まつげは1段こく」）
  let e = ux || (L.face === 'smile' ? 'egao' : '') || ex.e || ex.m || 'normal'; if (!D[`${dir}/face_${e}`]) e = 'normal';
  const fk = d2FaceKey(D, G, L), skH = (L.colors?.skin || G.skinDefault || D2_SKIN_DEFAULT).toLowerCase(), skR = [1, 3, 5].map(i => parseInt(skH.slice(i, i + 2), 16)), sk = { hex: skH, rgb: skR, changed: skH !== (G.skinDefault || D2_SKIN_DEFAULT).toLowerCase() }, mk = (n, f) => D[fk(f).replace(/face_(\w+)$/, n + '_$1')];   // まゆ・まつげの形の絵（層の版の顔）。まばたきのときのまつげは「目を閉じる」の形
  const faceImg = d2FaceAdj(D, d2Brow(D, G, d2BrowKind(D, G, L, e, d2EyeCol(D, G, L, L.blink ? d2Blink(D, G, e, fk) : D[fk(e)], mk('lash', L.blink && e !== 'smile' ? 'close' : e), sk)), L.colors?.brow, mk('brow', e), sk, browRim), faceAdj(L));   // 眉の種類（look.brows）   // 顔のパーツの位置（look.fp15）   // 目の種類（look.eyes）があれば、その顔の絵（ない表情はいまの絵）   // まばたき：目の帯だけ「目を閉じる」に（口・まゆはいまの顔のまま。2026-11-30 くりた OK）
  const ag = [...(ARMS15(L.pose15) || ['down', 'down'])], hs = handsOfPose(L.pose15), side = {}, ok = ['down', 'up', 'front', 'back', 'banzai'];
  const FPD = d2FullPose(P, L); if (FPD) for (let i = 0; i < 2; i++) ag[i] = FPD.fp.arms?.[i] || 'down';   // 全身ポーズ：髪（あごより下の前髪）・小物は、このうでの角度のあつかい
  const UPD = !FPD && (() => { const m = String(L.pose15 || '').match(FP_RE), O = m && d2UpperOutfit(P, L), up = O?.upperPoses.find(q => String(q.id) === m[1]); return up ? { O, up } : null; })(), LEG = !FPD && L._leg && d2LegIds(P, L).includes(L._leg) ? L._leg : '', FPU = FPD || UPD; if (UPD) for (let i = 0; i < 2; i++) ag[i] = UPD.up.arms?.[i] || 'front';   // UPD：上半身のポーズ（胴＋そでが1まい）。LEG：下半身のポーズの番号
  if (!D2_BANZAI) ag.forEach((a, i) => { if (a === 'banzai') ag[i] = 'up'; });
  if ((ag[0] === 'banzai') !== (ag[1] === 'banzai')) ag.forEach((a, i) => { if (a === 'banzai') ag[i] = 'up'; });   // バンザイは両うでいっしょのときだけ（胴が両うで用）
  ['R', 'L'].forEach((s, i) => { const a = ok.includes(ag[i]) ? ag[i] : 'down', h = D2_HANDS[a]?.includes(hs[i]) ? hs[i] : (D2_HANDS[a] || [''])[0]; side[s] = [a, h]; });
  { const cf = side.R[1] === 'coffee' || side.L[1] === 'coffee', both = side.R[0] === 'front' && side.L[0] === 'front'; for (const s of 'RL') if (side[s][0] === 'front') side[s][1] = cf && both ? 'coffee' : side[s][1] === 'coffee' ? 'gu' : side[s][1]; }   // コーヒーは両うでがむねの前のときだけ（両手いっしょ）。片うでだけのときはグー
  // 着ている部品（2026-11-30 くりた OK：部品ごとに）。デバッグ2版の子の服の部品（<子>.uniform.<部分>）だけを、その服の持ち主の子の 3px の部品で出す
  const p = L.w15 === 'parts' ? L.p15 || {} : L.w15 === 'design' ? G.wear : {}, own = k => { const v = p[k]; if (!v) return null; const [c, w] = String(v).split('.'), H0 = d2Of(P, c), H = H0 && w !== 'uniform' ? H0.outfits?.[w] : H0; return H && H.wear[k] === v ? H : null; };   // 2着目からの服（outfits）は '<子>.<服の id>.<部分>'
  const T = own('top'), Bt = own('bottom'), So = own('socks'), Sh = own('shoes'), Lg = own('legs'), Co = own('coat'), CoS = !!Co?.coatSleeves;   // Co：アウター（2026-12-05 くりた OK。前あきの上着を別の部品に。トップスの上に重ねる。ブレザーなど上着つきの服の上にもOK）。CoS：そでつきのアウター（中の服のそでは描かない）
  const TC = T && L.colors?.top, BC = Bt && L.colors?.bottom, wcOf = (dir, re, hex) => k => typeof k === 'string' && k.startsWith(dir + '/') && re.test(k.slice(dir.length + 1)) ? hex : '';   // 服の色（L.colors.top・bottom）
  const tcK = TC ? wcOf(T.dir, D2_WEAR_TOP, TC) : () => '', bcK = BC ? wcOf(Bt.dir, D2_WEAR_BOT, BC) : () => '';
  const DW = TC || BC ? new Proxy(D, { get(t, k) { const h = tcK(k), b = !h && bcK(k); return h ? d2WearCol(P, t, k, T.dir, D2_WEAR_TOP, h, L.cmTest || T.colorMode?.top || 'dom', L.cbTest ?? T.colorBase?.top ?? '') : b ? d2WearCol(P, t, k, Bt.dir, D2_WEAR_BOT, b, L.cmTest || Bt.colorMode?.bottom || 'dom', Bt.colorBase?.bottom ?? '') : t[k]; } }) : D;
  let bz = side.R[0] === 'banzai'; if (bz && (Co || T && !T.banzai && !T.bareArms)) { side.R[0] = side.L[0] = 'up'; side.R[1] = side.L[1] = 'gu'; bz = false; }   // バンザイの服がない上着は、両手を上げるに
  const HG = (L.hair15 && L.hair15 !== L.big && d2HairOf(P, L.hair15)) || G, hd = HG.dir, hdy = (G.headOffset?.dy || 0) - (HG.headOffset?.dy || 0), hdx = (G.headOffset?.dx || 0) - (HG.headOffset?.dx || 0);   // 髪型（hair15）：ほかの子の髪をかぶる（2026-12-01 くりた「髪型変更機能なくなってるね」）。頭のずらし（headOffset）のちがいの分だけ動かす
  const hsh = im => { if (!im || (!hdy && !hdx)) return im; const k = `${hd}|${dir}|hsh|${im._k || (im._k = Math.random())}`; if (D[k]) return D[k]; const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, hdx, hdy); return D[k] = c; };
  const hp = L.h15 && L.h15 !== P.big.J.chars[HG === G ? L.big : L.hair15]?.hairPreset ? L.h15 : '', hOwn = !hp && HG.catalog ? d2HairStats(D, dir) : null;   // 髪型カタログの髪で、色をえらんでいないとき：かぶる子の髪の色（案A）
  const hcol = f => hp ? d2Hair(P, D, `${hd}/${f}`, hp) : hOwn ? d2HairLike(D, `${hd}/${f}`, d2HairStats(D, hd), hOwn, 'own2:' + dir) : D[`${hd}/${f}`];
  const HB0 = hsh(d2Tie(D, hcol('hair_back'), D[`${hd}/tie_back`], `${hd}/hair_back|${hp || 'own2:' + dir}`)), HF0 = hsh(d2Tie(D, hcol('hair_front'), D[`${hd}/tie_front`], `${hd}/hair_front|${hp || 'own2:' + dir}`));   // 髪の色（えらんでいないとき・デザインの色のときは、そのまま）。結ぶ物は色をかえずに上にのせる   // 髪の色（えらんでいないとき・デザインの色のときは、そのまま）
  // 首のかしげ・風・髪の調整（2026-12-01 くりた「バージョン変更で消えた機能を取り戻したい」。b版の compose15 と同じ考え方）
  //   L.tilt：頭（後ろ髪・頭・ほお・前髪・顔・頭の小物）を、あごの下のまん中を軸にまわす（度。−12〜12）。体と服はそのまま
  //   L.wind：髪を、下ほど風下へ（−2〜2。後ろ髪は大きく、前髪は少し）。L.hv15：髪の大きさ（％）・高さ・横（ドット）。頭のてっぺんのまん中を軸に
  const HGEO = d2HeadGeo(D, G), tilt = Math.max(-12, Math.min(12, +L.tilt || 0)), wind = Math.max(-2, Math.min(2, +L.wind || 0)), ha = hairAdj(L);
  const HB = d2HairFx(D, HB0, ha, HGEO, wind, 7), HF = d2HairFx(D, HF0, ha, HGEO, wind, 3.5);
  // 重ね順は「強さ」z（小さい数から順に重ねる。research/style/重ね順_強さ.md、2026-11-30 くりた）。同じ数は入れた順
  const ROLE = new Map(), WO = !!L.wearOnly, Z = [], put = (z, im, o) => { if (im) Z.push([z, Z.length, im, o]); }, HEADS = new Set(), hput = (z, im, o) => { if (im && !WO) { HEADS.add(im); put(z, im, o); } }, SD = G.sotaiDir || 'sotai';   // wearOnly：服だけ（お着替えの服の一覧の絵。体・頭・髪・顔・素体のうで・小物を出さない。2026-12-01 くりた「服一覧、キャラクターいらない」）
  const HOLD = WO ? null : itemsOn15(P, L).map(q => P.big.J.items.find(x => x.id === q)).find(q => q?.d2?.hold), HD = HOLD?.d2.hold, HB2 = HD?.s === 'RL' && side.R[0] === 'front' && side.L[0] === 'front';   // 持つ品：片手はその手の絵を品の手に、両手（両うでがむねの前）は両手の絵をかくして、品の手をそでの前（16.1）に
  if (HB2) for (const s of 'RL') side[s][1] = 'gu';
  const noTie = !WO && itemsOn15(P, L).some(q => P.big.J.items.find(x => x.id === q)?.d2?.tie);   // 首の品（蝶ネクタイ・マフラー、catalog の tie）を着けたら、服のリボンタイ（acc_AN）を描かない（2026-12-05 牧野の蝶ネクタイ）
  const hIm0 = (a, s, h) => h === 'coffee' ? (s === 'R' ? D[`${SD}/hand_front_RL_coffee`] || D['sotai/hand_front_RL_coffee'] : null) : D[`${SD}/hand_${a}_${s}_${h}`];   // コーヒーの手は1まいで両手（右手の所に1回だけ出す）   // SD：素体の体・うで・手のフォルダ（manifest の wear.sotaiDir。いまは使う子なし。肌の色は d2SkinD）
  const hIm = (a, s, h) => HB2 && a === 'front' ? null : HD && HD.s === s && HD.a === a ? (HOLD.d2.zFront != null ? null : D[HOLD.d2.file]) : hIm0(a, s, h); if (HB2) put(D2Z.fore + .1, D[HOLD.d2.file]);
  const HON = !!HD && !FPU && (HB2 || HD.s.length === 1 && side[HD.s][0] === HD.a);   // 持つ品を、いま手に持っているか（そのポーズのとき）
  if (HON && HOLD.d2.back) put(HOLD.d2.zBack, D[HOLD.d2.back]);   // 持つ品の後ろの層（傘のかさの布）：キャラのいちばん奥（後ろ髪 1・ボトムスの後ろ 0.9 より後ろ）。2026-12-10 くりた「本体はキャラの前と後ろでレイヤーを分ける」
  const TALL = new Set(); let EXT = 0; if (HON) for (const k of [HOLD.d2.file, HOLD.d2.back]) { const im = k && D[k]; if (im && im.height > 768) { TALL.add(im); EXT = Math.max(EXT, im.height - 768); } }   // 上にはみ出す持つ品（傘。絵が 512×838＝上に70ドット長い）：絵ぜんたいを EXT ドット上にのばして、キャラは EXT ドット下に描く。返す絵の top に、のばした高さ（3倍の目もり）。2026-12-10 くりた「いれちゃって！」
  if (HON && !HB2 && HOLD.d2.zFront != null) put(HOLD.d2.zFront, D[HOLD.d2.file]);   // zFront：手首から先＋品を、そでより前のいちばん前に（傘のこぶし＋柄）
  hput(D2Z.hairBack, HB);
  const OH = !!L.armOverHair, zUp = z => OH ? D2Z.hairFront + .1 : z;   // armOverHair（ためし。2026-12-01 くりた「長い髪の子でその見た目だけみてみたい」）：上げたうでをまるごと髪の上にして、前髪は切らない
  const hB = HG.hairBehind ? HG.hairBehind + hdy : 0;   // 前髪を切る高さは、髪の持ち主の物
  let HFT = HF; if (!OH && hB && HF && !['R', 'L'].every(s => ['down', 'back'].includes(side[s][0]))) {   // 2-1：上げる・むねの前・バンザイのときは、あごより下の前髪を体の後ろに（2026-11-30 くりた。立ちと後ろ手は前のまま）
    const cut = (y0, y1) => { const c = document.createElement('canvas'); c.width = HF.width; c.height = HF.height; const x = c.getContext('2d'); x.beginPath(); x.rect(0, y0, c.width, y1 - y0); x.clip(); x.drawImage(HF, 0, 0); return c; };
    HFT = cut(0, hB); const lo = cut(hB, HF.height); ROLE.set(HFT, { k: 'hf', y1: hB }); ROLE.set(lo, { k: 'hf', y0: hB }); hput(D2Z.hairBack + .1, lo); }
  const OS = T?.outSwap && !(L.w15 === 'design' ? T.tuckDefault : L.tuck15) ? T.outSwap : null, osw = n => OS?.[n] || n;   // outSwap：外に出した形のときだけ、後ろのそで・胴の足し・素体のうでの切りを _out の物に（2026-12-05 ストライプシャツ）
  const AT = CoS ? Co : T, SA = !AT || AT.bareArms || AT.sotaiArms, AZ = AT?.sotaiArms ? AT.sotaiArmsZ || {} : {};   // AT：うでの持ち主（そでつきのアウターを着たら、アウター）   // 素体のうでを出すか（服なし・そでなしの水着・sotaiArms＝服のうでの下に素体のうで。1-1 v2 など）。AZ：sotaiArms の子の素体のうでの z（manifest の wear.sotaiArmsZ）
  const ac = (n, a) => { const im = D[`${SD}/${n}`]; if (!im || !AT?.sotaiArms || !AT.armCut) return im; const cn0 = AT.armCut.replace('<角度>', a), cn = AT === T ? osw(cn0) : cn0, cut = D[`${AT.dir}/${cn}`]; if (!cut) return im; const k = `${AT.dir}|armcut|${cn}|${SD}/${n}`; if (D[k]) return D[k];   // sotaiArmCut：服を着ているとき、素体のうで（手はのぞく）から、服の目じるしの所を消す
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'destination-out'; x.drawImage(cut, 0, 0); return D[k] = c; };
  if (SA && !WO && !FPU) for (const s of 'RL') if (side[s][0] === 'back') put(AZ.back ?? D2Z.armBack, ac(`arm_back_${s}`, 'back'));
  const cutK = T && bz ? 'bodyCutBanzai' : T && (T.cutAll || side.R[0] === 'down' && side.L[0] === 'down') ? 'bodyCut' : '';
  let BD = SD === 'sotai' ? (cutK ? D[`${T.dir}/${cutK}`] : D['sotai/body']) : d2Body(D, SD, cutK && T.dir, cutK === 'bodyCutBanzai');
  let coK = ''; if (BD && Co && !bz && (Co.cutAll || side.R[0] === 'down' && side.L[0] === 'down')) { const cc = D[`${Co.dir}/sotai_cut`]; if (cc) { const k = `${Co.dir}|coatcut|${SD}|${cutK && T.dir}|${cutK}`; if (!D[k]) { const c = document.createElement('canvas'); c.width = BD.width; c.height = BD.height; const x = c.getContext('2d'); x.drawImage(BD, 0, 0); x.globalCompositeOperation = 'destination-out'; x.drawImage(cc, 0, 0, BD.width, BD.height); D[k] = c; } BD = D[k]; coK = Co.dir; } }   // アウターの sotai_cut も消す（中の服の切りとあわせる）
  const LC = [Lg?.legsCut && D[`${Lg.dir}/${Lg.legsCut}`], Bt?.pantsCut && D[`${Bt.dir}/${Bt.pantsCut}`], So?.socksCut && D[`${So.dir}/${So.socksCut}`]].filter(Boolean);   // タイツ・パンツの外に出る素体の脚・こし（宮崎の冬服 H の sotai_cut_legs、ニット F2 の sotai_cut_pants、ニット E の sotai_cut_socks）：着ているときは、トップスがなくても、どのポーズでも消す（2026-12-01 くりた「タイツのしたみえてるよ」）
  if (BD && LC.length) { const k = `${Lg?.legsCut ? Lg.dir : ''}|${Bt?.pantsCut ? Bt.dir : ''}|${So?.socksCut ? So.dir : ''}|legcut|${SD}|${cutK && T.dir}|${cutK}|${coK}`; if (!D[k]) { const c = document.createElement('canvas'); c.width = BD.width; c.height = BD.height; const x = c.getContext('2d'); x.drawImage(BD, 0, 0); x.globalCompositeOperation = 'destination-out'; for (const m of LC) x.drawImage(m, 0, 0); D[k] = c; } BD = D[k]; }
  if (FPD) { const od = FPD.O.dir, id = FPD.fp.id, sb = D[`sotai/fp${id}`], msk = (k, m, op) => { if (!sb) return null; if (D[k]) return D[k]; const c = document.createElement('canvas'); c.width = sb.width; c.height = sb.height; const x = c.getContext('2d'); x.drawImage(sb, 0, 0); if (m) { x.globalCompositeOperation = op; x.drawImage(m, 0, 0); } return D[k] = c; };   // 全身ポーズ：素体（服のふちからはみ出す所を消す）→ 服の1まい → 服より前の素体（胴の前のうで・ほおの手）
    if (!WO) { put(D2Z.body, msk(`${od}|fpbody|${id}`, D[`${od}/fp${id}_cut`], 'destination-out')); const fm = D[`${od}/fp${id}_front`]; if (fm) put(D2Z.hand, msk(`${od}|fpfront|${id}`, fm, 'destination-in')); } const fo = !WO && D[`${od}/fp${id}_over`]; if (fo) put(D2Z.hand + .5, fo);
    put(D2Z.outer, D[`${od}/fp${id}`]); }
  const rows = (im, top) => { if (!im) return im; const k = `${d2Key(im)}|rows|${top}`; if (!D[k]) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'), y = Math.round(D2_WAIST * im.height / 768); x.beginPath(); x.rect(0, top ? 0 : y, c.width, top ? y : c.height - y); x.clip(); x.drawImage(im, 0, 0); D[k] = c; } return D[k]; };   // 体を、こしの切れ目で上・下に切る
  if (UPD) { const od = UPD.O.dir, id = UPD.up.id, sb = D[`sotai/up${id}`], msk = (k, m, op) => { if (!sb) return null; if (D[k]) return D[k]; const c = document.createElement('canvas'); c.width = sb.width; c.height = sb.height; const x = c.getContext('2d'); x.drawImage(sb, 0, 0); if (m) { x.globalCompositeOperation = op; x.drawImage(m, 0, 0); } return D[k] = c; };   // 上半身のポーズ：素体の上半身（服のふちからはみ出す所を消す）→ 服（胴＋そで）→ 服より前の素体（ほおの手）
    if (!WO) { put(D2Z.body, msk(`${od}|upbody|${id}`, D[`${od}/up${id}_cut`], 'destination-out')); const fm = D[`${od}/up${id}_front`]; if (fm) put(D2Z.hand, msk(`${od}|upfront|${id}`, fm, 'destination-in')); const fo = DW[`${od}/up${id}_over`]; if (fo) put(D2Z.hand + .5, fo); }   // 手より前のそで（up<n>_over）も、トップスの色で
    put(D2Z.outer, DW[`${od}/up${id}`]); }
  if (LEG && !WO) { const sb = D[`sotai/leg${LEG}`], ds = [...new Set([Bt, So, Sh, Lg].filter(Boolean).map(o => o.dir))].filter(d => D[`${d}/l${LEG}_cut`]), k = `legbody|${LEG}|${ds.join('|')}`; if (sb && !D[k]) { const c = document.createElement('canvas'); c.width = sb.width; c.height = sb.height; const x = c.getContext('2d'); x.drawImage(sb, 0, 0); x.globalCompositeOperation = 'destination-out'; for (const d of ds) x.drawImage(D[`${d}/l${LEG}_cut`], 0, 0); D[k] = c; } if (sb) put(D2Z.body, D[k]); }   // 下半身のポーズ：素体のこし＋足（服のふちからはみ出す所を消す）
  if (!WO && !FPD && !(UPD && LEG)) put(D2Z.body, UPD ? rows(BD, false) : LEG ? rows(BD, true) : BD);   // 上を着て両うでが立ちのときは、こしの横のはみ出しを消した体
  let BtIm = null; if (!FPD) { const lf = LEG ? `_l${LEG}` : '';   // lf：下半身のポーズの部品（<部品>_l<n>）
  if (Lg) put(Lg.zLegs ?? D2Z.socks, D[`${Lg.dir}/legs${lf}`]);   // タイツ（宮崎の冬服 H）
  if (So) put(So.zSocks ?? D2Z.socks, D[`${So.dir}/socks${lf}`]);
  BtIm = Bt ? d2Wide(D, DW[`${Bt.dir}/${Bt.bottomFile || 'skirt'}${lf}`], `${Bt.dir}/${Bt.bottomFile || 'skirt'}${lf}`, Math.round(+L.bw15 || 0)) : null; if (Bt) put(Bt.zBottom ?? D2Z.bottom, BtIm); if (Bt?.bottomBack) put(Bt.bottomBack.z, DW[`${Bt.dir}/${Bt.bottomBack.file}`]);   // ボトムスの2まいめ（5-3 の背中のリボン、z 0.9＝いちばんうしろ）   // スカート（2-1 はパンツ pants）
  if (Sh) put(Sh.zShoes ?? D2Z.shoes, D[`${Sh.dir}/${Sh.shoesFile || 'shoes'}${lf}`]);
  if (Bt?.pantsOver) { const v = Bt.pantsOver, bd = Bt.dir; put(v.z, D[`${bd}/${v.file}`]);   // pants.over（量産型 P のサスペンダー・肩のレース）：ボトムスをはいているときだけ。ポーズごとの重ね poses[角度] は、うでの左右べつに絵の半分ずつ（左半分＝右うで R）
    const half = (im, s) => { if (!im) return null; const k = `${d2Key(im)}|half|${s}`; if (!D[k]) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const w = im.width / 2; c.getContext('2d').drawImage(im, s === 'R' ? 0 : w, 0, w, im.height, s === 'R' ? 0 : w, 0, w, im.height); D[k] = c; } return D[k]; };
    if (UPD) { const q = v.upper?.[UPD.up.id]; if (q) { put(q.z, D[`${bd}/${q.file}`]); if (q.over) put(q.over.z, D[`${bd}/${q.over.file}`]); } }   // 上半身のポーズ（ほっぺに手・さしだす）：その番号の重ね upper[番号]（2026-12-12 量産型 P の作り直し）
    else if (!bz) for (const s of 'RL') { const q = v.poses?.[side[s][0]]; if (!q) continue; put(q.z, half(D[`${bd}/${q.file}`], s)); if (q.under) put(q.under.z, half(D[`${bd}/${q.under.file}`], s)); } }
  }   // 全身ポーズでないとき
  if (SA && !WO && !FPU) for (const s of 'RL') { const [a, h] = side[s];   // 上を着ていないとき：素体のうでと手。立ちはうで（10）、上げる・むねの前の二のうでは頭のすぐ下（3.9）、ひじから先と手は顔より上
    if (a === 'banzai') { const zb = AZ.banzai ?? T?.bareArmsZ?.banzai ?? D2Z.hand; put(zb, ac(`arm_banzai_${s}_upper`, 'banzai')); put(zb, ac(`arm_banzai_${s}_fore`, 'banzai')); put(zb, D[`${SD}/hand_banzai_${s}_${h}`]); }   // bareArmsZ（3-2）：そでのない水着のバンザイのうでは胴の下 7.9
    else if (a === 'down') { const zd = AZ.down ?? D2Z.arm; put(zd, ac(`arm_down_${s}_upper`, 'down')); put(zd, ac(`arm_down_${s}_fore`, 'down')); put(zd, D[`${SD}/hand_down_${s}_${h}`]); }
    else if (a !== 'back') { put(zUp(AZ.upper ?? D2Z.head - .1), ac(`arm_${a}_${s}_upper`, a)); put(AZ.fore ?? D2Z.hand, ac(`arm_${a}_${s}_fore`, a)); put(AZ.fore ?? D2Z.hand, hIm(a, s, h)); } }
  const hdir = (() => { const E = L.eyes && (G.eyes || []).find(q => q.id === L.eyes && q.dir && q.head); return E && D[`${dir}/${E.dir}/head_nokubi`] ? `${dir}/${E.dir}` : dir; })();   // 目の種類が頭（輪郭）とほおも持つとき（manifest の eyes の head: true。2026-12-14 きつね顔 J「輪郭もつくりたい」）：その頭とほおにさしかえる
  hput(D2Z.head, D[`${hdir}/head_nokubi`]);
  const CW = Co?.coatWin && D[`${Co.dir}/coat_window`], cw = im => { if (!CW || !im) return im; const k = `${Co.dir}|win|${d2Key(im)}`; if (!D[k]) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'destination-in'; x.drawImage(CW, 0, 0, im.width, im.height); D[k] = c; } return D[k]; };   // アウターの前あき（coat_window）：中の服の胴は、前あき＋すそより下の所だけ（アウターの外へはみ出さない）
  if (T?.dress && !FPD && (LEG || UPD)) put((T.zOuter ?? D2Z.outer) - .01, LEG ? DW[`${T.dir}/dress_l${LEG}`] : rows(DW[`${T.dir}/outer`], false));   // ワンピースのスカート：下半身のポーズの絵（dress_l<n>）。上半身だけポーズのときは、立ちの胴のこしから下
  if (T && !FPU) { const DR = T.dress && LEG, tput = (z, im, o) => put(z, cw(DR ? rows(im, true) : im), o), td = T.dir, tuck = T.zTuck != null && (L.w15 === 'design' ? T.tuckDefault : !!L.tuck15);   // 上の服。インナー・アウターに分かれた子（1-1）は、それぞれの z（シャツを入れるときは zTuck）
    if (bz && T.split) { tput(tuck ? T.zTuck : T.zInner, DW[`${td}/${T.bzInner || 'inner_banzai'}`]); tput(T.zOuter, DW[`${td}/outer_banzai`]); if (T.zAN != null && !noTie) tput(T.zAN, DW[`${td}/acc_AN`]); }   // バンザイの胴（インナー・アウター。リボンタイは立ちと同じ物）
    else if (bz) tput(D2Z.inner, DW[`${td}/torso_banzai`]);
    else if (T.split) { tput(tuck ? T.zTuck : T.zInner, DW[`${td}/inner`]); const tw = T.tuckF && L.w15 === 'parts' && L.tuck15 && Bt ? T.tuckF[d2WaistOf(P, Bt)] : null, TI = tw && DW[`${td}/${tw}`];   // すそを入れた胴（tuckF）：ボトムスのウエストの高さの胴を z はそのまま、ボトムスのうち胴と重なる所だけを胴のすぐ上（+0.05）にもう一度（白いTのためしの取りこみメモ）
      if (TI) { tput(T.zOuter, TI); if (BtIm) { const k = `${td}/${tw}|tuckov|${d2Key(BtIm)}`; if (!D[k]) { const c = document.createElement('canvas'); c.width = BtIm.width; c.height = BtIm.height; const x = c.getContext('2d'); x.drawImage(BtIm, 0, 0); x.globalCompositeOperation = 'destination-in'; x.drawImage(TI, 0, 0, BtIm.width, BtIm.height); D[k] = c; } tput(T.zOuter + .05, D[k]); } }
      else { const oOut = T.outFile && !(L.w15 === 'design' ? T.tuckDefault : L.tuck15); tput(T.outFile && !oOut && T.zOuterTuck != null ? T.zOuterTuck : T.zOuter, DW[`${td}/${oOut ? T.outFile : 'outer'}`]); } if (T.zAN != null && !noTie) tput(T.zAN, DW[`${td}/acc_AN`]); }   // 入れるデザインの服（outFile あり）は、look.tuck15 がないとき外に出した胴   // zOuterTuck：入れた形が本体の服で、入れた胴をズボンの下に（2026-12-05 黒いハイネックニット 5.9）
    else tput(D2Z.inner, DW[`${td}/torso`]);   // 上（リボンまでの胴。アウターがないので インナー 8）
    if (T.bust) tput(T.bust.z, DW[`${td}/${T.bust.file}`]);   // inner_bust（3-2）：下ろしたうでにかくれるむねの横を、うでの上に出す部品（どのポーズでも上の服といっしょ）
    if (!T.bareArms) { const ext = [...new Set([side.R[0], side.L[0]])]; if (T.manifest) ext.sort();   // 胴の足しの順：1-1 などは名前の順（check_c1_1.py）、5-2 は右・左の順（いままでどおり）
    if (!bz) for (const a of ext) if (a !== 'down') tput(T.zExtra ?? D2Z.outer, DW[`${td}/${osw('torso_extra_' + a)}`]);
    if (!T.sotaiArms && !CoS) for (const s of 'RL') { const [a, h] = side[s], o = T.hoff[`${a}_${s}`]; if (h === 'coffee') { const r = T.hoff.front_R, l = T.hoff.front_L; if (s === 'R') put(D2Z.hand, hIm(a, s, h), r || l ? [Math.round(((r?.[0] || 0) + (l?.[0] || 0)) / 2), Math.round(((r?.[1] || 0) + (l?.[1] || 0)) / 2)] : undefined); } else if (bz || a === 'up' || a === 'front') put(D2Z.hand, hIm(a, s, h), o); }   // コーヒーの手のずらしは、左右の handOffset の平均   // sotaiArms の子は、手も素体のうでといっしょに上で出した   // 手は、その服の handOffset でずらした素体の手（そでの下）
    if (!CoS) for (const s of 'RL') { const a = side[s][0]; if (bz) put(T.zBzArm ?? D2Z.fore, DW[`${td}/arm_banzai_${s}`]); else { put(a === 'up' || a === 'front' ? zUp(D2Z.arm) : D2Z.arm, DW[`${td}/${osw(`arm_${a}_${s}`)}`]); if (a === 'up' || a === 'front') put(D2Z.fore, DW[`${td}/arm_${a}_${s}_fore`]); } } }   // bareArms（そでのない水着）は、服のうで・胴の足し・手のずらしがない
  }
  if (Co && !FPU) { const cd = Co.dir; put(Co.zCoat, D[`${cd}/coat`]); if (Co.zCoatBack != null) { const ba = [side.R[0], side.L[0]].find(x => x !== 'down' && D[`${cd}/coat_back_${x}`]); put(Co.zCoatBack, D[`${cd}/coat_back${ba ? '_' + ba : ''}`]); }   // コートの後ろ（首の後ろの弧＋前あきの中の裏地）：中の服より奥（2026-12-10 白いテディ）
      // アウター：胴（9.5）→ 胴の足し → そで（10.5、上げる・むねの前のひじから先は 16.5）
    if (CoS) { for (const a of [...new Set([side.R[0], side.L[0]])].sort()) if (a !== 'down') put(Co.zCoatExtra ?? Co.zCoat, D[`${cd}/torso_extra_${a}`]);
      for (const s of 'RL') { const a = side[s][0]; put(a === 'up' || a === 'front' ? zUp(Co.zCoatArm) : Co.zCoatArm, D[`${cd}/arm_${a}_${s}`]); if (a === 'up' || a === 'front') put(Co.zCoatFore, D[`${cd}/arm_${a}_${s}_fore`]); } } }
  const chk = D[`${hdir}/` + ((G.shyFor || ['shy', 'moji']).includes(e) ? 'cheek_shy' : 'cheek_normal')], skHex = L.colors?.skin || G.skinDefault || D2_SKIN_DEFAULT;
  const CK = L.cheekSkin !== false && chk && /^#[0-9a-f]{6}$/i.test(skHex || '') && skHex.toUpperCase() !== '#FCD9C9' ? d2Tint(D, chk, skHex) : chk; hput(D2Z.cheek, CK); hput(D2Z.hairFront, HFT); { let bi = 0; d2FaceZ(D, G, L, faceImg, (z, im, o) => { if (im !== faceImg) ROLE.set(im, { k: 'face', band: bi }); bi++; hput(z, im, o); }, HG); }   // 帯に切ったときは、帯の番号（0 まゆ・1 目・2 鼻と口）を覚えておく（頭の向きで、その帯の部品を出す。目かくれの髪で顔が動かなかった 2026-12-09）   // ほおも肌と同じ割合で色をかえる（2026-12-01 くりた「頬の色も一緒に変わるといいのかな？」→「この案で入れる」。cheekSkin: false で前のピンクのまま）：ほおも肌と同じ割合で色をかえる put(D2Z.hairFront, HFT); put(D2Z.face, faceImg);   // ほおは前髪の下（照れ・もじもじは照れのほお）
  const WOI = WO ? new Set((L.w15 === 'parts' && P.big.wears.sets.find(s => s.items?.length && WEAR15_PARTS.every(([k]) => (L.p15?.[k] || '') === (s.parts[k] || '')))?.items) || []) : null;   // 服だけの絵（お着替えの一覧）：セットの絵には、そのセットの装飾品（setItems）だけ出す（2026-12-12 くりた「書き換えたいな」）。部品ごとの絵・自分で着けた小物は出さない
  if (!WO || WOI.size) for (const it of itemsOn15(P, L).map(q => P.big.J.items.find(x => x.id === q)).filter(q => q?.d2 && !q.d2.hold && (!WOI || WOI.has(q.id)))) {   // 小物（look.items15。ないときはその子のふだんの小物）
    const q = it.d2, OG = q.catalog ? { dir: '', headOffset: { dy: 0 } } : d2Of(P, q.owner); if (!OG || (q.standOnly && !(side.R[0] === 'down' && side.L[0] === 'down'))) continue;   // standOnly（手首の小物）：両うでが立ちのときだけ。catalog：小物カタログの物（1-1 の場所で作ってある）
    let im = q.catalog ? D[q.file] : D[`${OG.dir}/${q.file}`]; const dy = q.head ? (G.headOffset?.dy || 0) - (OG.headOffset?.dy || 0) : 0, dx = q.head ? (G.headOffset?.dx || 0) - (OG.headOffset?.dx || 0) : 0;
    if (im && (dy || dx)) { const k = `${OG.dir}|${dir}|item|${q.file}`; if (!D[k]) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, dx, dy); D[k] = c; } im = D[k]; }
    if (q.hat) im = d2HairFx(D, im, hatAdj(L, it.id), HGEO, 0, 0);
    else if (adjKind15(it) === 'glasses') im = d2LineFx(D, im, hatAdj(L, it.id), d2CenterGeo(D, im));   // メガネの位置・大きさ（look.hat15 に入れる。2026-12-02 くりた「眼鏡もサイズと位置変えられるようにした方が良さそうだね」）：メガネのまん中（ブリッジ）を軸に   // 帽子の位置・大きさ（look.hat15。2026-12-02 くりた「帽子は位置とサイズ変更できるようにしておいた方がよさそう」）：髪の調整と同じく、頭のてっぺんのまん中を軸に、ドットがくずれないようにのばす。かしげは頭といっしょ
    if (q.head && im) ROLE.set(im, { k: adjKind15(it) === 'glasses' || /(^|\/)acc_AG$/.test(q.file) ? 'glasses' : 'item' });
    (q.head && !WO ? hput : put)(/(^|\/)acc_AG$/.test(q.file) && zOf15(P, L, 'eyeZ15') !== 'under' ? D2Z.face + .1 : q.z, im); }   // めがね（acc_AG、4-2 は 11.97＝目と前髪のあいだ）：目が前髪の上の子がかけるときは、顔の上（13.1）にして目でふちが切れないように
  const c = document.createElement('canvas'); c.width = 1536; c.height = 2304 + EXT * 3; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  // 頭の向き（L.look＝[横, 上下]。−1〜1、＋で画面の右・下）：頭の部品を球としてまわす（js/look2d.js。2026-12-09 くりた「タップした方を見る」）
  const LKV = Array.isArray(L.look) ? L.look.map(v => Math.max(-1, Math.min(1, +v || 0))) : null, LKC = !WO && LKV && (LKV[0] || LKV[1]) && LOOK_CFG[dir];
  let LKW = null;
  if (LKC) {
    ROLE.set(HB, { k: 'hb' }); ROLE.set(D[`${hdir}/head_nokubi`], { k: 'head' }); ROLE.set(CK, { k: 'ck' }); ROLE.set(faceImg, { k: 'face' }); if (!ROLE.has(HFT)) ROLE.set(HFT, { k: 'hf' });
    const pk = im => im ? d2Key(im) : 0, P32 = im => { if (!im) return new Uint32Array(512 * 768); const k = `px32|${d2Key(im)}`; return D[k] || (D[k] = px32(im)); };
    const S = { head: P32(D[`${hdir}/head_nokubi`]), hf: P32(HF), hb: P32(HB), face: P32(faceImg), ck: P32(CK) };
    const rk = `lookR|${pk(D[`${hdir}/head_nokubi`])}|${pk(HF)}|${pk(HB)}`, R = D[rk] || (D[rk] = prepLook(LKC, S)), O = lookPose(LKC, R, S, LKV[0], LKV[1]), done = new Map();
    LKW = (r, im) => {
      const k = r.k + '|' + (r.y0 ?? '') + '|' + (r.y1 ?? '') + '|' + (r.band ?? '') + '|' + d2Key(im); if (done.has(k)) return done.get(k);
      let a = r.k === 'hb' ? O.hb : r.k === 'head' ? O.head : r.k === 'ck' ? O.ck : r.k === 'face' ? (r.band != null ? O.band(r.band) : O.parts) : r.k === 'hf' ? O.hf : r.k === 'item' ? O.item(P32(im)) : null, c;
      if (a && r.k === 'hf' && (r.y0 != null || r.y1 != null)) { a = a.slice(); if (r.y1 != null) a.fill(0, r.y1 * 512); if (r.y0 != null) a.fill(0, 0, r.y0 * 512); }
      if (a) c = toCanvas(a); else { c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, Math.round(O.eyeShift[0]), Math.round(O.eyeShift[1])); }   // めがねは目といっしょに
      done.set(k, c); return c; };
  }
  for (let [, , im, o] of Z.sort((a, b) => a[0] - b[0] || a[1] - b[1])) { const hd0 = HEADS.has(im), th = TALL.has(im) ? im.height - 768 : 0; if (LKW && ROLE.has(im)) im = LKW(ROLE.get(im), im); if (tilt && hd0) im = d2Rot(D, im, tilt, HGEO);
    x.drawImage(im, (o ? o[1] : 0) * 3, ((o ? o[0] : 0) - (hd0 ? G.headLift || 0 : 0) + EXT - th) * 3, 1536, 2304 + th * 3); }   // headLift：頭まわり（後ろ髪・頭・ほお・前髪・顔・頭の小物）をまとめて上げるドット数（1-1 は 4（D2C）。新しい素体で、頭の絵に焼きこんだ4ドット下げ（コンペの絵の首の短さに合わせた物）を打ち消して、白T・ニットの最初の絵とあごの高さ 206 をそろえる。2026-12-09 くりた「プラマイゼロ」）
  c.d2 = 3; c.top = EXT * 3; c.kasa = HON && !!HOLD.d2.kasa; return c;   // kasa：傘をさしている（カードの雨をキャラの後ろにする）   // 3倍の絵のしるし（frameCanvas がもとの大きさにもどす）
}
const isBig = (P, id) => !!P.big?.J.chars[id];
export const WEAR15_PARTS = [['top', 'トップス'], ['coat', 'アウター'], ['bottom', 'ボトムス'], ['shoes', 'くつ'], ['socks', 'くつ下'], ['legs', 'タイツ']];   // coat：アウター（2026-12-05 くりた OK。前あきの上着。トップスの上に重ねる）。legs：タイツ（2026-11-28 くりた。新しい部品。体のすぐ上）。socks：くつ下（2026-11-28 くりた「靴と靴下、別にしない？」。足の先まで描いた物。タイツの上・くつの下）
const DRAW15 = ['legs', 'socks', 'bottom', 'shoes', 'top'], DRAW15_TUCK = ['legs', 'socks', 'top', 'bottom', 'shoes'];   // ふだん＝トップスを外に出す。look.tuck15 ＝ トップスをボトムスの中に入れる（2026-11-27 くりた「重ね順を変えられるように」）
// 服の一覧：みんなの「素体に合わせた服」（chars.<c>.wears）を、部分（top・bottom・shoes）ごとに。番号は '<キャラ>.<服>.<部分>'
// 服の一覧の分け方（2026-12-01 くりた「服のジャンルで分けたい」「キャラ固有服はキャラ固有で奥まったとこに」「1-1でつくった服をメインに」）：1-1 の服はジャンル（wear.json の genre）ごとに、ほかのキャラの服は「キャラの服」にたたむ。見える名前は短く（label。なければ（…）の前まで）
const MAIN_WEAR = 'c1_1';
// ジャンルの一覧（2026-12-01 くりた「ジャンルをあらかじめ作っておきたい」→ ボード research/style/wear_name/ボード_ジャンル一覧.html を「このまま入れて」）：[id, 名前]。ならび順もこの順。wear.json の genre（セット＝トップス）と parts.<部品>.genre に id を書く。物が1つもないジャンルは出さない
export const WEAR_GENRES = {
  top: [['uniform', '制服'], ['blouse', 'シャツ・ブラウス'], ['tee', 'Tシャツ'], ['knit', 'ニット'], ['hoodie', 'パーカー'], ['jacket', 'ジャケット'], ['coat', 'コート'], ['onepiece', 'ワンピース'], ['wafuku', '和服'], ['sport', 'スポーツ・外あそび'], ['swim', '水着']],
  bottom: [['skirt', 'スカート'], ['pants', 'パンツ'], ['shorts', 'ショートパンツ'], ['onepiece', 'ワンピース'], ['wafuku', '和服'], ['swim', '水着']],
  shoes: [['loafer', 'ローファー'], ['sneaker', 'スニーカー'], ['boots', 'ブーツ'], ['sandal', 'サンダル'], ['geta', 'げた・ぞうり']],
  socks: [['short', 'ショート'], ['high', 'ハイソックス'], ['knee', 'ニーハイ']],
  legs: [['tights', 'タイツ']],
  coat: [['cardigan', 'カーディガン'], ['jacket', 'ジャケット'], ['coat', 'コート'], ['vest', 'ベスト']] };
WEAR_GENRES.set = WEAR_GENRES.top;
const GENRE_FLAT = new Set(['socks', 'legs']);   // くつ下・タイツは数が少ないので、ジャンルのボタンと見出しを出さない（ジャンルの順にならべるだけ）
const SAME_GENRE = new Set(['onepiece', 'wafuku', 'swim']);   // 上と下が同じジャンルの服
const shortName = s => String(s || '').split('（')[0].trim();
function d2PartInfo(W, key) { const o = {}, top = W.outer || W.inner || W.torso, bt = W.skirt || W.pants; if (top?.[key]) o.top = top[key]; if (bt?.[key]) o.bottom = bt[key]; for (const k of ['socks', 'shoes', 'legs', 'coat']) if ((k === 'shoes' ? W.legwear || W.shoes : W[k])?.[key]) o[k] = (k === 'shoes' ? W.legwear || W.shoes : W[k])[key]; return o; }
// しまった服（2026-12-09 くりた「全部素体からずれてしまうので、すべての洋服を…しまっちゃって」「表には今は、素体と T シャツしかない状態に」）：
//   新しい素体（v0.10.552）に合わせて作り直した服だけを、お着替えの一覧に出す。ほかの服のファイルはそのまま（もどすときは WEAR_SHOW を null に。前の版は git のタグ wear-old-sotai）
//   作り直したら、ここに '<キャラ>.<服>' を足す
const WEAR_SHOW = ['c1_1.tee_white_denim', 'c1_1.onepiece_knit_black_turquoise', 'c1_1.hoodie_gray', 'c1_1.onepiece_shirt_blue', 'c1_1.vest_blue_cable', 'c1_1.mountain_parka_red', 'c1_1.duffle_white', 'c1_1.knit_cable_bluegray', 'c1_1.onepiece_knit_flare_white', 'c1_1.turtle_rib_white_wide_greige', 'c1_1.coat_teddy_white', 'c1_1.knit_rib_mustard_cord', 'c1_1.cardigan_cable_ivory', 'c1_1.down_short_cream', 'c1_1.turtle_cream_pencil_black', 'c1_1.coat_long_brown', 'c1_1.knit_fairisle_red', 'c1_1.boa_fleece_ivory', 'c1_1.coat_nocollar_camel', 'c1_1.knit_border_navy', 'c1_1.knit_argyle_green', 'c1_1.anorak_khaki', 'c1_1.knit_waffle_sax', 'c1_1.ma1_olive', 'c1_1.onepiece_jirai_check_pink', 'c1_1.blouse_ribbon_pink_suspender_shorts', 'c1_1.jirai_black_tartan', 'c1_1.onepiece_jirai_shirring_black', 'c1_1.rider_punk', 'c1_1.onepiece_jirai_pink', 'c1_1.blouse_pink_skirt_black', 'c1_1.onepiece_jirai_black', 'c1_1.onepiece_jirai_ribbon_black', 'c1_1.coat_down_charcoal', 'c1_1.yukata_navy_haori', 'c1_1.miko_e_red'];
const wearShown = id => !WEAR_SHOW || WEAR_SHOW.some(w => id === w || String(id).startsWith(w + '.'));
function wearCatalog(J) {
  const parts = [], sets = [];
  for (const [c, C] of Object.entries(J.chars)) for (const [w, W] of Object.entries(C.wears || {})) {
    if (oldWearHidden(J, c)) continue;   // 差し替えた前の子の服は、新しい子に服があれば出さない
    const old = !wearShown(`${c}.${w}`);   // しまった服（前の素体の形のまま）：一覧のいちばん下の「前の服」にたたむ（2026-12-09 くりた「前のバージョンとして一番下にしまっといて」）
    const ps = {}; for (const [k, f] of Object.entries(W.parts || {})) { if (k === 'topTuck') continue; const id = `${c}.${w}.${k}`; ps[k] = id; const pn = W.partNames?.[k] || WEAR15_PARTS.find(q => q[0] === k)?.[1] || k, main = c === MAIN_WEAR; parts.push({ old, id, kind: k, file: f, name: main ? W.partLabels?.[k] || shortName(pn) : `${/^c\d+_\d+$/.test(c) && C.name || shortName(W.name || w)} の${shortName(pn)}`, main, genre: main ? (W.partGenres?.[k] || (k === 'top' || k === 'bottom' && SAME_GENRE.has(W.genre) ? W.genre : '')) || '' : '', owner: c, arms: k === 'top' ? W.arms || null : null, ...(k === 'top' && (W.tuckable || W.tuckWaist?.length) ? { tuckable: true, ...(W.tuckWaist ? { tuckWaist: W.tuckWaist } : {}) } : {}), ...(k === 'top' && W.parts.topTuck ? { tuckFile: W.parts.topTuck } : {}) }); }   // arms：うでのポーズの部品（トップスの胴と、うで 角度×右左）。tuckFile：中に入れたとき用の短い胴（topTuck。6番〜）
    if (W.pairTop && !ps.top) ps.top = W.pairTop;   // ボトムスだけの服：セットでは、合わせるトップス（pairTop）も着る
    if (W.pairWear && ps.coat) for (const [k, v] of Object.entries(W.pairWear)) if (!ps[k]) ps[k] = v;   // アウターだけの服（w10I のテディのコート）：セットでは、合わせる服のボトムス・くつなども着る（2026-12-05）
    sets.push({ old, id: `${c}.${w}`, name: c === MAIN_WEAR ? W.label || shortName(W.name || w) : shortName(W.name || w), main: c === MAIN_WEAR, genre: c === MAIN_WEAR ? W.genre || '' : '', parts: ps, owner: c, tuck: !!W.tuckDefault, items: Array.isArray(W.setItems) ? W.setItems : [] });   // tuck：もとのデザインはトップスを中に入れる服
  }
  return { parts, sets };
}
// 服のひとそろいの一覧（お着替えの「セット」）：[番号, 名前]。'tshirt'・そのキャラのデザインの服・みんなの服・'sotai'（素体＝なにも着ない）
const TSHIRT_SET = 'c0.tshirt';   // 分けたTシャツ（2026-11-27）。あれば、前の1枚の Tシャツ（wear/tshirt.png）のかわりに使う
export const bigWears = (P, id) => { const C = P.big.J.chars[id]; return [...(WEAR_SHOW || P.big.wears.sets.some(q => q.id === TSHIRT_SET) ? [] : [['tshirt', 'Tシャツ']]), ...P.big.wears.sets.map(s => [s.id, s.name]), ...(C.design && !C.wears ? [['design', 'デザインの服']] : []), ['sotai', '素体']]; };
// お着替えの一覧を、メイン（ジャンルごと）とキャラの服に分ける：{ main: [[ジャンル, [[番号, 名前]…]]…], chara: [[番号, 名前]…] }。kind ＝ 'set' か部分
export const bigWearGroups = (P, id, kind) => {
  const B = P.big.wears, src = kind === 'set' ? B.sets : B.parts.filter(q => q.kind === kind), GL = WEAR_GENRES[kind] || [], gi = g => { const i = GL.findIndex(([k, n]) => k === g || n === g); return i < 0 ? GL.length : i; }, gn = g => GL.find(([k, n]) => k === g || n === g)?.[1] || g, flat = GENRE_FLAT.has(kind);
  const main = new Map(), chara = [];
  const DEF = `${MAIN_WEAR}.uniform`, defQ = kind === 'set' ? B.sets.find(q => q.id === DEF && !q.old) : B.parts.find(q => q.id === `${DEF}.${kind}` && !q.old);   // 1行目：服なし と いつもの服（1-1 の制服。2026-12-01 くりた「服なしとデフォルトは同じ行でいいよ」）
  main.set('', [kind === 'set' ? ['sotai', '服なし'] : ['', 'なし'], ...(defQ ? [[defQ.id, kind === 'set' ? 'いつもの服' : defQ.name]] : [])]);
  const mine = src.filter(q => q.main && !q.old && q !== defQ).map((q, i) => [q, i]).sort((a, b) => gi(a[0].genre) - gi(b[0].genre) || a[1] - b[1]).map(([q]) => q);   // ジャンルの順（同じジャンルの中は作った順）
  for (const q of mine) { const g = flat || !q.genre ? '' : gn(q.genre); if (!main.has(g)) main.set(g, []); main.get(g).push([q.id, q.name]); }
  for (const q of src) if (!q.main && !q.old) chara.push([q.id, q.name]);
  const old = src.filter(q => q.old).map((q, i) => [q, i]).sort((a, b) => (b[0].main - a[0].main) || gi(a[0].genre) - gi(b[0].genre) || a[1] - b[1]).map(([q]) => [q.id, q.name]);   // しまった服（前の素体の形）：1-1 の服をジャンルの順に、そのあとほかの子の服
  if (kind === 'set' && !WEAR_SHOW && !B.sets.some(q => q.id === TSHIRT_SET)) chara.unshift(['tshirt', 'Tシャツ']);
  return { main: [...main].filter(([, l]) => l.length), chara, old }; };
export const bigParts = (P, kind) => P.big.wears.parts.filter(q => q.kind === kind).map(q => [q.id, q.name]);   // 部分ごとの一覧
// えらんでいるか・えらぶ（kind：'set' か 部分。v：番号）
export function bigWearOn(P, L, kind, v) {
  if (kind !== 'set') return L.w15 === 'parts' && (L.p15?.[kind] || '') === v;
  if (v === 'tshirt' || v === 'design') return L.w15 === v;
  if (v === 'sotai') return L.w15 === 'parts' && !WEAR15_PARTS.some(([k]) => L.p15?.[k]);
  const s = P.big.wears.sets.find(q => q.id === v); return !!s && L.w15 === 'parts' && WEAR15_PARTS.every(([k]) => (L.p15?.[k] || '') === (s.parts[k] || ''));
}
export const tuckable15 = (P, L) => { if (L?.w15 !== 'parts' || !L.p15?.bottom) return false; const t = P.big?.wears?.parts.find(q => q.id === L.p15?.top); if (!t?.tuckable) return false; return !t.tuckWaist || t.tuckWaist.includes(d2WaistOf(P, d2OwnOf(P, L.p15.bottom, 'bottom')));   // 入れた胴が本体と別の服（tuckWaist）は、はいているボトムスのウエストの高さに合う胴があるときだけ
};
const d2OwnOf = (P, v, k) => { if (!v) return null; const [c, w] = String(v).split('.'), H0 = d2Of(P, c), H = H0 && w !== 'uniform' ? H0.outfits?.[w] : H0; return H && H.wear?.[k] === v ? H : null; };
// ボトムスのウエストの高さ：wear.json の waist（high・normal）。ないときは絵の上はし（はばが 20 ドット以上の最初の行）で、y341 まで＝high・y342〜375＝normal・それより下＝なし（入れられない）
function d2WaistOf(P, B) { if (!B) return null; if (B.waist) return B.waist; if (B._waist !== undefined) return B._waist; const im = P.big?.D2?.[`${B.dir}/${B.bottomFile || 'skirt'}`]; if (!im?.width) return null;
  const c = d2Cv(im), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let top = -1;
  for (let y = 0; y < c.height && top < 0; y++) { let l = -1, r = -1; for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 0) { if (l < 0) l = x; r = x; } if (l >= 0 && r - l + 1 >= 20) top = y; }
  return B._waist = top < 0 ? null : top <= 341 ? 'high' : top <= 375 ? 'normal' : null; }   // 「外に出す／入れる」のボタンを出す服（シャツを入れるデザインで、外に出した胴もある服）
export function bigPickWear(P, L, kind, v) {
  if (kind === 'set') { if (v === 'tshirt' || v === 'design') { L.w15 = v; delete L.p15; return; } const s = P.big.wears.sets.find(q => q.id === v); L.w15 = 'parts'; L.p15 = s ? { ...s.parts } : {}; if (s?.tuck) L.tuck15 = true; else delete L.tuck15; setItems15(P, L, s); return; }
  if (L.w15 !== 'parts') { L.w15 = 'parts'; L.p15 = {}; }   // Tシャツ・デザインの服は分けられないので、ほかの部分は素体から
  L.p15 = { ...(L.p15 || {}), [kind]: v }; if (!v) delete L.p15[kind];
}
// 髪型の一覧：みんなの髪（[キャラ, 名前]）と、髪の色のプリセット
export const bigHairStyles = P => P.big.ids.map(c => [c, P.big.J.chars[c].name + 'の髪']);
// 髪型カタログ（2026-12-01）：カテゴリ [字, 名前]（髪型のあるカテゴリだけ）と、カテゴリの中の髪型 [id, 番号, 名前]
export const bigHairCats = P => { const H = Object.values(P.big?.D2?.hairs || {}); return (P.big?.D2?.hairCats || []).filter(([k]) => H.some(h => h.cat === k)); };
export const bigHairCatalog = (P, cat) => Object.values(P.big?.D2?.hairs || {}).filter(h => h.cat === cat).map(h => [h.id, h.no, h.name]);
export const bigItems = P => P.big.J.items.filter(it => oldItem(P.big.J, it.id) === undefined).map(it => [it.id, it.name || it.id, it.slot || '', it.reward || '']);   // 4つめ：到着ボーナスの品なら名所の id   // 差し替えた前の子のふだんの小物は出さない
export const itemsOn15 = (P, L) => Array.isArray(L?.items15) ? L.items15 : (P.big?.J.chars[L?.big]?.items || []);   // いま付いている小物（items15 がないときは、その子のふだんの小物）
function setItems15(P, L, s) { const I = P.big.J.items, mine = (s?.items || []).filter(id => I.some(q => q.id === id && !q.d2?.hold)), other = new Set(P.big.wears.sets.flatMap(q => q.items || []).filter(id => !mine.includes(id))); const on = itemsOn15(P, L); if (on.some(id => other.has(id))) L.items15 = on.filter(id => !other.has(id)); for (const id of mine) if (!itemsOn15(P, L).includes(id)) toggleItem15(P, L, id); }   // セットの装飾品（wear.json の setItems。2026-12-12 くりた「着せ替えで装飾品ふくめたセットにして」）：セットを着ると、その装飾品も着ける。ほかのセットの装飾品ははずす（自分で着けたふつうの小物はそのまま）。手に持つ品（H1・H2）はセットに入れない：ポーズが変わるため（2026-12-12 くりた「肩掛けのバッグはいいけど、手持ちのバッグはいれないようにしようか」）。書いてあっても着けない
export function toggleItem15(P, L, id) { const s = new Set(itemsOn15(P, L)), I = P.big.J.items, it = I.find(q => q.id === id); if (s.has(id)) s.delete(id); else { if (it?.overFace) for (const q of I) if (q.overFace) s.delete(q.id); if (it?.d2) for (const q of I) if (q.d2 && q.slot === it.slot && q.d2.file === it.d2.file) s.delete(q.id); if (it?.d2?.hold) { for (const q of I) if (q.d2?.hold) s.delete(q.id); holdPose(L, it.d2.hold); } if (it?.d2?.clear?.length) for (const q of I) if (q.id !== id && it.d2.clear.includes(q.slot)) s.delete(q.id); s.add(id); } if (s.size) L.items15 = [...s]; else L.items15 = []; }   // [] ＝ ぜんぶはずした（ふだんの装飾品も付けない）。メガネ（overFace）は1つだけ：ほかのをかけたら、前のは外す   // clear：顔までおおう物（熊本城のかぶと）は、着けると頭・顔の小物（ヘアピンなど）をはずす
function holdPose(L, h) { const [, l] = ARMS15(L.pose15) || ['down', 'down'], [, hl] = handsOfPose(L.pose15), lg = poseLeg(L.pose15); L.pose15 = poseWithLeg(h.pose.includes('-') ? h.pose : `${h.pose}-${l === 'banzai' ? 'down' : l}${hl && l !== 'banzai' ? '.' + hl : ''}`, lg); }   // 持つ品を着けたとき：その持ち方のポーズに（片手は、もう片方のうではそのまま）
export const bigHairs = P => Object.entries(P.big.J.hairPresets).filter(([k]) => !k.startsWith('_')).map(([k, h]) => [k, h.base]);
// 髪の色（2026-11-27 くりた「髪の色がパッとしない」→ 案A）：あざやかさを上げ、影はむらさき寄り・光は黄色寄りに少しずらす。
//   灰色に近い色（黒・銀）は色みを動かさない。絵は描き足さず、プリセットの6色だけを変える（parts15.json はそのまま、読みこむときにかける）
const hsl = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); return [(mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6, s, l]; };
const hex = ([h, s, l]) => { const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q, f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return '#' + (s ? [f(h + 1 / 3), f(h), f(h - 1 / 3)] : [l, l, l]).map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join(''); };
const toHue = (h, to, a) => { const d = ((to - h + 1.5) % 1) - .5; return (h + Math.sign(d) * Math.min(Math.abs(d), a) + 1) % 1; };
function vividHair(pre) {
  const o = { ...pre };
  for (const t of ['shadow2', 'shadow1', 'base', 'light', 'highlight']) { if (!pre[t]) continue; let [h, s, l] = hsl(pre[t]); const grey = s < .12;
    if (t === 'base') s = Math.min(1, s * 1.25);
    if (t === 'light') { s = Math.min(1, s * 1.2); l = Math.min(.9, l + .03); if (!grey) h = toHue(h, 50 / 360, .02); }
    if (t === 'highlight') { l = Math.min(.93, l + .04); if (!grey) h = toHue(h, 50 / 360, .03); }
    if (t.startsWith('shadow')) { if (!grey) h = toHue(h, 265 / 360, t === 'shadow2' ? .05 : .035); s = Math.min(1, s * 1.3 + .04); l *= .94; }
    o[t] = hex([h, s, l]); }
  return o;
}
// うでのポーズ（2026-11-27 くりた「服okなんで全部実装しといて」）：look.pose15 ＝ '<右うでの角度>-<左うでの角度>'（角度は J.arms.angles：down・up・front・back。右＝キャラ本人の右）
//   トップスを「胴」と「うで（そでを着たうで＋手）」に分けて重ねる。うでの部品があるトップスを着ているときだけ（ないとき・Tシャツ1枚・デザインの服は立ちのまま）
//   前の形 'r_up.<手>'（右手を上げる）は 'up-down' として読む
//   手（2026-11-27 くりた「ポーズが実装された衣装には勝手に入って欲しい」）：'<右の角度>[.<手>]-<左の角度>[.<手>]'（例 'up.peace-front'）。手は J.arms.hands の物。
//   服の arms.wrist（手首までのうで）があるときだけ、手首のうでに共通の手（J.arms.handPath）を handOffset だけずらしてのせる。ないとき・グーのときは、手つきのうでのまま
const POSE15_RE = /^(\w+)(?:\.(\w+))?-(\w+)(?:\.(\w+))?$/;
const LEG_RE = /\|l(\w+)$/;   // 下半身のポーズ（2026-12-11 くりた「上下で別のポーズさせれるように」）：look.pose15 の後ろに '|l<番号>'（例 'up.peace-down|l2'・'fp:4|l3'・'|l5'）。'|l0' は立ち
export const poseLeg = v => { const m = String(v || '').match(LEG_RE); return m && m[1] !== '0' ? m[1] : ''; };
export const poseUpper = v => String(v || '').replace(LEG_RE, '');
export const poseWithLeg = (v, n) => { const u = poseUpper(v); return u === 'unique' ? u : n ? `${u}|l${n}` : /^fp:/.test(u) ? `${u}|l0` : u; };
const ARMS15 = v => { v = poseUpper(v); if (v.startsWith('r_up')) return ['up', 'down']; const m = v.match(POSE15_RE); return m ? [m[1], m[3]] : null; };
export const handsOfPose = v => { const m = poseUpper(v).match(POSE15_RE); return m ? [m[2] || '', m[4] || ''] : ['', '']; };
export const poseStr = (r, l, hr = '', hl = '') => (r === 'down' && l === 'down' ? '' : `${r}${hr ? '.' + hr : ''}-${l}${hl ? '.' + hl : ''}`);
const handOk = (J, A, a, s, h) => !!(h && h !== 'gu' && A.wrist?.[`${a}_${s}`] && J.arms.hands?.[a]?.includes(h));
function poseOf(P, L) {
  const J = P.big.J, ag = ARMS15(L.pose15); if (!J.arms || !ag || !ag.every(a => J.arms.angles.includes(a)) || (ag[0] === 'down' && ag[1] === 'down')) return null;
  if (L.w15 !== 'parts' || !L.p15?.top) return null;
  const top = P.big.wears.parts.find(q => q.id === L.p15.top), A = top?.arms; if (!A?.torso) return null;
  if (!ag.every((a, i) => A[`${a}_${'RL'[i]}`])) return null;
  const [hr, hl] = handsOfPose(L.pose15);
  return { r: ag[0], l: ag[1], A, h: { R: handOk(J, A, ag[0], 'R', hr) ? hr : '', L: handOk(J, A, ag[1], 'L', hl) ? hl : '' } };
}
// えらべる手：[手, 名前]（その角度で、いまの服で手をかえられるときだけ。はじめのグーもふくむ）
const isD2 = (P, L) => !!d2Of(P, L?.big);   // デバッグ2版の32番：手とポーズは D2_HANDS のとおり（服のデータを見ない）
export const bigHands = (P, L, side) => { const J = P.big?.J;
  if (isD2(P, L)) { const a = (ARMS15(L.pose15) || ['down', 'down'])[side === 'R' ? 0 : 1], hs = D2_HANDS[a] || []; return hs.length > 1 ? hs.map(h => [h, D2_HAND_NAMES[h] || J.arms?.handNames?.[h] || h]) : []; }
  const PZ = J?.arms && poseOf(P, L); if (!PZ) return []; const a = side === 'R' ? PZ.r : PZ.l;
  const hs = (J.arms.hands?.[a] || []).filter(h => h === 'gu' || handOk(J, PZ.A, a, side, h)); return hs.length > 1 ? hs.map(h => [h, J.arms.handNames?.[h] || h]) : []; };
// えらべるポーズ：[番号, 名前]（プリセット。いまの服で着られる物だけ）。はじめは「立ち」（''）
export const bigPoses = (P, L) => { const J = P.big?.J; if (!J) return []; const out = [];
  if (isD2(P, L)) { out.push(...D2_PRESETS.filter(([v]) => v !== 'banzai-banzai' || D2_BANZAI && d2Of(P, L.big).banzai)); { const U = d2UpperOutfit(P, L); for (const q of U ? U.upperPoses : d2FPOutfit(P, L)?.fullPoses || []) out.push([`fp:${q.id}`, q.name]); } }   // バンザイは、バンザイの服がある子だけ   // 全身ポーズ（その服をそろえて着ているとき）
  else for (const [v, n] of J.arms?.presets || []) { if (v === 'down-down') continue; if (poseOf(P, { ...L, pose15: v })) out.push([v, n]); }   // デバッグ2版の32番：ピース・はーいの入ったポーズ（2026-11-29 くりた「パーもチョキも実装されてない」）
  const U = J.chars[L.big]?.uniquePose; if (U?.img && P.big.IM[U.img]) out.push([UNIQUE_POSE, U.name || 'とくべつなポーズ']);   // そのキャラだけのポーズ（1まい絵）
  return out.length ? [['', '立ち'], ...out] : []; };
// そのキャラだけのポーズ（2026-11-28。31番〜）：chars.<c>.uniquePose ＝ { img, name }。384×576 の1まい絵で、着せかえ・表情・髪の色はなし（絵のまま）。look.pose15 ＝ 'unique' のとき、体・服・頭・顔のかわりに、この1まいだけをかく
export const UNIQUE_POSE = 'unique';
// 全身ポーズ（2026-12-09 くりた「胴ごと作ってみよう」「実装まで」）：look.pose15 ＝ 'fp:<n>'。服の wear.json の fullPoses（{ id, name, arms }）にある物だけ。
//   その服の上・下・くつ下・くつを、そろえて着ているときだけえらべる（アウター・タイツなしで）。arms は髪・小物のあつかいを決めるうでの角度（絵はその服の1まい）
const FP_RE = /^fp:(\w+)$/;
function d2FPOutfit(P, L) { if (L?.w15 !== 'parts') return null; const p = L.p15 || {}, [c, w] = String(p.top || '').split('.'), G = d2Of(P, c), O = G && w && w !== 'uniform' && G.outfits && !Array.isArray(G.outfits) ? G.outfits[w] : null;
  if (!O?.fullPoses || p.coat) return null; for (const k of ['top', 'bottom', 'socks', 'shoes', 'legs']) if ((p[k] || null) !== (O.wear[k] || null)) return null; return O; }
function d2FullPose(P, L) { const m = poseUpper(L?.pose15).match(FP_RE), O = m && d2FPOutfit(P, L), fp = O?.fullPoses.find(q => String(q.id) === m[1]); return fp ? { O, fp } : null; }
// 上半身のポーズ・下半身のポーズ（2026-12-11 くりた「全身ポーズというつもりがなかった」「上下で別のポーズ」）：全身ポーズの絵を、上半身（胴＋そで＝トップスの up<n>・素体 sotai/up<n>）と下半身（ボトムス・くつ下・くつの <部品>_l<n>・素体 sotai/leg<n>）に分けた物。
//   上半身 look.pose15 ＝ 'fp:<n>'（トップスの wear.json の upperPoses。アウターなしで）。下半身は pose15 の後ろの '|l<n>'（着ている下半身の部品ぜんぶの legPoses にある番号だけ）。こしの切れ目は y＝D2_WAIST
const D2_WAIST = 350, LEG_NAMES = { 2: '片足はね上げ', 3: '足クロス', 4: '内また', 5: '片足を横に' };
const d2OutOf = (P, v) => { const [c, w] = String(v || '').split('.'), G = d2Of(P, c); return G && w && w !== 'uniform' && G.outfits && !Array.isArray(G.outfits) ? G.outfits[w] : null; };
function d2UpperOutfit(P, L) { if (L?.w15 !== 'parts') return null; const p = L.p15 || {}, O = d2OutOf(P, p.top); return O?.upperPoses && !p.coat && O.wear.top === p.top ? O : null; }
function d2LegIds(P, L) { if (L?.w15 !== 'parts') return []; const p = L.p15 || {}; if (p.coat) return []; let ids = null; { const TO = d2OutOf(P, p.top); if (TO?.dress && TO.wear.top === p.top) ids = [...TO.legPoses]; }   // ワンピース（dress）：スカートもポーズごとの絵（dress_l<n>）
  for (const k of ['bottom', 'socks', 'shoes', 'legs']) { if (!p[k]) continue; const O = d2OutOf(P, p[k]); if (!O?.legPoses || O.wear[k] !== p[k]) return []; ids = ids ? ids.filter(n => O.legPoses.includes(n)) : [...O.legPoses]; } return ids || []; }
export const bigLegs = (P, L) => isD2(P, L) ? d2LegIds(P, L).map(n => [n, LEG_NAMES[n] || n]) : [];   // えらべる下半身のポーズ：[番号, 名前]（立ちは ''）
// うでの角度の一覧（細かくえらぶ欄）：[角度, 名前]。いまの服で着られないときは []
export const bigArmAngles = (P, L) => { const J = P.big?.J; if (!J?.arms || !(isD2(P, L) || poseOf(P, { ...L, pose15: 'up-up' }))) return []; return J.arms.angles.filter(a => a !== 'banzai' || D2_BANZAI || !isD2(P, L)).map(a => [a, J.arms.names?.[a] || a]); };
export const armsOfPose = v => ARMS15(v) || ['down', 'down'];
// 表情（FACES の id）を、顔の部品ごとの表情（faceParts.exprs）にする。e：目、b：まゆ、m：口（ないときは ふだん）
const EXPR15 = { smile: { m: 'smile' }, grin: { e: 'smile', b: 'smile', m: 'smile' }, close: { e: 'close', b: 'close', m: 'close' }, wink: { e: 'wink', b: 'wink', m: 'wink' },
  wow: { e: 'surprise', b: 'surprise', m: 'surprise' }, komari: { e: 'trouble', b: 'trouble', m: 'trouble' }, shy: { e: 'shy', b: 'shy', m: 'shy' }, smug: { e: 'jito', m: 'wink' },
  muu: { e: 'angry', b: 'angry', m: 'angry' }, jito: { e: 'jito', b: 'jito' } };
async function loadBig() {
  const J = await (await fetch(BASE15 + 'parts15.json')).json(), IM = {}, files = new Set([J.sotaiBody, ...Object.values(J.wear)]);
  let D2 = null;   // デバッグ2版（?debug2。2026-11-28 くりた「今回の頭身で素体を作る→32番を入れてみる」「3px・しきい値100で進めて」）：32番だけ、新しい頭身の素体の 512×768（3px）の絵で、立ちだけ。色はデザインのまま
  if (DEBUG2 && J.chars.c5_2) {   // 組み方は research/style/sotai2/debug2/manifest.json と check_debug2.py の build() のとおり（1-1 は chara1_1/check_c1_1.py）
    const cfg = {}, names = new Set(['sotai/body']);
    for (const s of 'RL') { names.add(`sotai/arm_back_${s}`); names.add(`sotai/hand_down_${s}_open`);   // 素体のうでと手（みんな同じ）
      for (const a of ['down', 'up', 'front', 'banzai']) { names.add(`sotai/arm_${a}_${s}_upper`); names.add(`sotai/arm_${a}_${s}_fore`); }
      for (const h of D2_HANDS.up) names.add(`sotai/hand_up_${s}_${h}`); names.add(`sotai/hand_front_${s}_gu`); names.add('sotai/hand_front_RL_coffee'); names.add(`sotai/hand_banzai_${s}_open`); }
    // JSON はいっせいに読みはじめる（2026-12-02 アンドロイド版：1つずつ読んで13秒かかっていた）
    // 設定（manifest・wear.json・カタログ）は、まとめ（packs/j_….json）があれば、そこから1回で読む（2026-12-03 アプリで40こ近くを1つずつ読むと遅い）
    const IX = fetch('packs/index.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(ix => (ix?.dirs ? ix : null)).catch(() => null), JB = IX.then(ix => ix?.json ? fetch('packs/' + ix.json).then(r => r.ok ? r.json() : null).catch(() => null) : null);
    const pre = new Map(), fj = u => { if (!pre.has(u)) pre.set(u, JB.then(J => (J && J[u] !== undefined ? J[u] : fetch(u).then(r => r.ok ? r.json() : null).catch(() => null)))); return pre.get(u); };
    for (const G0 of Object.values(D2C)) { if (G0.manifest) fj(`assets/sotai2/d2/${G0.dir}/manifest.json`); for (const f of G0.outfits || []) fj(`assets/sotai2/d2/${G0.dir}/${f}/wear.json`); }
    fj('assets/sotai2/d2/hair/catalog.json'); fj('assets/sotai2/d2/acc/catalog.json');
    for (const [id, G0] of Object.entries(D2C)) {
      const G = { ...G0 };
      if (G.manifest) {   // 1-1 など：manifest.json（表情・ほお・手のずらし・服の z）
        const M = await fj(`assets/sotai2/d2/${G.dir}/manifest.json`); if (!M) continue;
        const W = M.wear?.parts || {}, ho = M.wear?.hands?.handOffset || {};
        Object.assign(G, { eyes: Array.isArray(M.eyes) ? M.eyes : null, brows: Array.isArray(M.brows) ? M.brows : null, irisHue: Array.isArray(M.irisHue) ? M.irisHue : null, browMask: !!M.browMask, banzai: !!(M.wear?.banzai || W.inner?.banzai), zBzArm: M.wear?.banzai ? M.wear.banzai.arms?.z ?? D2Z.fore : M.wear?.arms?.z ?? D2Z.fore, bottomFile: W.pants ? 'pants' : 'skirt', bzInner: typeof W.inner?.banzai === 'string' ? W.inner.banzai : M.wear?.banzai?.inner?.file || (M.wear?.bareArms ? 'inner' : 'inner_banzai'), bareArms: !!M.wear?.bareArms, sotaiArms: !!M.wear?.sotaiArms, sotaiArmsZ: M.wear?.sotaiArmsZ || null, armCut: M.wear?.sotaiArmCut?.file || null, skinDefault: M.skin?.default, sotaiDir: M.wear?.sotaiDir, bareArmsZ: M.wear?.bareArmsZ, zBottom: (W.pants || W.skirt)?.z, bottomBack: (W.pants || W.skirt)?.back, bust: W.inner_bust, faces: M.faces, faceNames: M.faceNames, unique: M.unique, name: M.name, uniqueName: M.uniquePose?.name, shyFor: M.cheek?.shyFor, af: () => true, split: !!(W.inner || W.outer), noInner: !W.inner && !!W.outer, hasOuter: !!W.outer, zAB: W.acc_AB?.z, abStandOnly: !!W.acc_AB?.standOnly, abName: W.acc_AB?.name, acc: M.acc || [], headOffset: M.headOffset, zInner: W.inner?.z ?? D2Z.inner, zTuck: W.inner?.zTuck, tuckDefault: !!W.inner?.tuckDefault,
          zOuter: W.outer?.z ?? D2Z.outer, zExtra: W.outer?.extra_z ?? W.inner?.extra_z, zAN: W.acc_AN?.z, zShoes: W.legwear?.z ?? W.shoes?.z, zSocks: W.socks?.z, shoesFile: W.legwear ? 'legwear' : 'shoes', hoff: Object.fromEntries(Object.entries(ho).map(([k, v]) => [k, [v.dy, v.dx]])), wearName: M.wear?.name, wearLabel: M.wear?.label, genre: M.wear?.genre, colorMode: M.wear?.colorMode || null, colorBase: M.wear?.colorBase || null, partLabels: d2PartInfo(W, 'label'), partGenres: d2PartInfo(W, 'genre'),
          partNames: { top: [W.outer?.name, W.inner?.name].filter(Boolean).join('・'), bottom: (W.skirt || W.pants)?.name, socks: W.socks?.name, shoes: (W.legwear || W.shoes)?.name } });
      }
      const d = G.dir, add = n => names.add(`${d}/${n}`);
      for (const E of G.eyes || []) if (E.dir) for (const f of E.faces || []) { add(`${E.dir}/face_${f}`); if (E.browMask) { add(`${E.dir}/brow_${f}`); add(`${E.dir}/lash_${f}`); } } for (const E of G.eyes || []) if (E.dir && E.head) for (const n of ['head_nokubi', 'cheek_normal', 'cheek_shy']) add(`${E.dir}/${n}`);   // 目の種類（たれ目など）の顔の絵
      for (const E of G.brows || []) if (E.dir) for (const f of E.faces || []) add(`${E.dir}/brow_${f}`);   // 眉の種類の眉の絵
      if (G.browMask) for (const f of G.faces || []) { add(`brow_${f}`); add(`lash_${f}`); }   // まゆの形（まゆの色を塗る所。2026-12-14 層の版の顔）
      if (G.sotaiDir) for (const n of [...names].filter(n => n.startsWith('sotai/'))) names.add(G.sotaiDir + n.slice(5));   // その子の素体の写し（3-2）
      ['sotai_cut', 'cheek_normal', 'cheek_shy', 'pose_unique', 'hair_back', 'head_nokubi', 'hair_front', 'acc_AF', G.bottomFile || 'skirt', ...G.faces.map(e => 'face_' + e)].forEach(add);
      if (G.split) [...(G.noInner ? [] : ['inner']), ...(G.hasOuter ? ['outer'] : []), ...(G.zAN != null ? ['acc_AN'] : [])].forEach(add); else add('torso');   // アウターのない服（1-3）は、インナーだけ
      if (G.armCut) for (const a of ['down', 'up', 'front', 'back', 'banzai']) add(G.armCut.replace('<角度>', a));
      if (G.bottomBack) add(G.bottomBack.file); if (G.bust) add(G.bust.file); if (G.zAB != null) add('acc_AB'); for (const q of G.acc || []) add(q.file);   // その子の小物（1-2 の金のヘアピン acc_AP など。manifest の acc）   // かばん（装飾品。いつも付けている）
      if (G.wear.socks) add('socks'); if (G.wear.shoes) add(G.shoesFile || 'shoes');   // くつのない子（3-3 ははだし）は読まない
      if (G.banzai && D2_BANZAI) [...(G.split ? (G.noInner ? [] : [G.bzInner || 'inner_banzai']) : ['torso_banzai']), ...(G.split && G.hasOuter ? ['outer_banzai'] : []), 'sotai_cut_banzai', 'arm_banzai_R', 'arm_banzai_L'].forEach(add);   // バンザイの胴：1-1 などはインナー・アウターに分かれている
      if (!G.bareArms) for (const a of ['up', 'front', 'back']) add('torso_extra_' + a);
      if (!G.bareArms) for (const s of 'RL') { for (const a of ['down', 'up', 'front', 'back']) add(`arm_${a}_${s}`); for (const a of ['up', 'front']) add(`arm_${a}_${s}_fore`); }
      cfg[id] = G;
      // 2着目からの服（2026-12-01 宮崎の冬服 H）：<子>/<フォルダ>/wear.json（manifest の wear と同じ形）。服の部品だけを読む。番号は '<子>.<wear.json の id>.<部分>'
      for (const f of G0.outfits || []) { const Wj = await fj(`assets/sotai2/d2/${G.dir}/${f}/wear.json`); if (!Wj) continue;
        const W = Wj.parts || {}, od = `${G.dir}/${f}`, oid = Wj.id || f, bt = W.skirt || W.pants, oadd = n => names.add(`${od}/${n}`), noTop = !(W.inner || W.outer || W.torso);   // noTop：ボトムスだけの服（2026-12-05 ジーンズ2・ギンガム・ジョガー）。トップスは作らず、セットでは pairTop の服のトップスを着る
        const O = { dir: od, manifest: true, sotaiArms: !!Wj.sotaiArms, sotaiArmsZ: Wj.sotaiArmsZ || null, armCut: Wj.sotaiArmCut?.file || null, bareArms: !!Wj.bareArms, cutAll: !!Wj.sotai_cut?.allPoses, legsCut: W.legs && Wj.sotai_cut_legs?.file || null, pantsCut: W.pants && Wj.sotai_cut_pants?.file || null, socksCut: W.socks && Wj.sotai_cut_socks?.file || null, banzai: false,
          split: !!(W.inner || W.outer), noInner: !W.inner && !!W.outer, hasOuter: !!W.outer, zInner: W.inner?.z ?? D2Z.inner, zTuck: W.inner?.zTuck, zOuter: W.outer?.z ?? D2Z.outer, zExtra: W.outer?.extra_z ?? W.inner?.extra_z, zAN: null,
          items: W.acc_AN ? [{ file: `${f}/acc_AN`, z: W.acc_AN.z ?? 9.1, name: String(W.acc_AN.name || '').split('（')[0] }] : [],   // マフラー（首の小物）はトップスに入れず、小物の「首」でえらぶ（2026-12-01 くりた「マフラーはトップスじゃなくてマフラーの項目か装飾品の項目にいれて」）
          zCoat: W.coat?.z ?? 9.5, zCoatExtra: W.coat?.extra_z ?? null, zCoatArm: W.coat?.arm_z ?? 10.5, zCoatFore: W.coat?.fore_z ?? 16.5, coatSleeves: !!W.coat && W.coat.sleeves !== false, coatWin: !!W.coat && W.coat.window !== false, zCoatBack: W.coat?.back ? W.coat.back.z ?? 2.5 : null,   // アウター（coat）：胴 coat・前あきのマスク coat_window・そで arm_*（中の服のそでのかわり）
          bottomFile: W.pants ? 'pants' : 'skirt', zBottom: bt?.z, zShoes: W.shoes?.z, zSocks: W.socks?.z, zLegs: W.legs?.z, shoesFile: 'shoes', hoff: {}, wearName: Wj.name || oid, wearLabel: Wj.label, genre: Wj.genre, setItems: Array.isArray(Wj.setItems) ? Wj.setItems : null, colorMode: Wj.colorMode || null, colorBase: Wj.colorBase || null, partLabels: d2PartInfo(W, 'label'), partGenres: d2PartInfo(W, 'genre'),
          partNames: { top: [W.outer?.name, W.inner?.name].filter(Boolean).join('・'), bottom: bt?.name, socks: W.socks?.name, shoes: W.shoes?.name, legs: W.legs?.name, coat: W.coat?.name }, wear: {}, pairTop: noTop && Wj.pairTop || null, outFile: W.outer?.outFile || null, outSwap: W.outer?.outFile && W.outer.outSwap || null, tuckDesign: !!W.outer?.tuckDesign || noTop && !!Wj.tuckDefault, zOuterTuck: W.outer?.outFile ? W.outer.zTuck ?? null : null, tuckF: W.outer?.tuck ? { normal: W.outer.tuck.normal || null, high: W.outer.tuck.high || null } : null, waist: bt?.waist || null, pantsOver: W.pants?.over || null };   // tuckF：外に出した胴が本体の服の、すそを入れた胴（ボトムスのウエストの高さ waist ごと。2026-12-05 長そでT）   // outFile：シャツを入れるデザインの服の、外に出した胴（2026-12-05 案A の「外に出す」）
        for (const [k, on] of [['top', O.split || W.torso], ['bottom', bt], ['socks', W.socks], ['shoes', W.shoes], ['legs', W.legs], ['coat', W.coat]]) if (on) O.wear[k] = `${id}.${oid}.${k}`;
        if (!noTop || W.coat) oadd('sotai_cut'); if (W.coat) oadd('coat'); if (W.coat?.back) { const bf = W.coat.back.file || 'coat_back'; oadd(bf); for (const x of W.coat.back.poses || []) oadd(`${bf}_${x}`); } if (O.coatWin) oadd('coat_window'); if (W.acc_AN) oadd('acc_AN'); if (O.outFile) oadd(O.outFile); if (O.outSwap) Object.values(O.outSwap).forEach(oadd); if (O.tuckF) Object.values(O.tuckF).filter(Boolean).forEach(oadd); if (O.split) [...(O.noInner ? [] : ['inner']), ...(O.hasOuter ? ['outer'] : []), ...(O.zAN != null ? ['acc_AN'] : [])].forEach(oadd); else if (W.torso) oadd('torso');
        if (bt) oadd(O.bottomFile); for (const k of ['socks', 'shoes', 'legs']) if (W[k]) oadd(k); if (O.legsCut) oadd(O.legsCut); if (O.pantsCut) oadd(O.pantsCut); if (O.pantsOver) { const v = O.pantsOver; oadd(v.file); for (const q of Object.values(v.poses || {})) { oadd(q.file); if (q.under) oadd(q.under.file); } for (const q of Object.values(v.upper || {})) { oadd(q.file); if (q.over) oadd(q.over.file); } } if (O.socksCut) oadd(O.socksCut);   // pants.over：ショートパンツをはいているときだけ重ねるサスペンダーなど（2026-12-05 量産型 P）。socksCut はレッグウォーマーの内がわの素体の脚を消す絵（2026-12-09 コメントの中に入っていて読まれていなかった）
        if (O.armCut) for (const a of ['down', 'up', 'front', 'back']) oadd(O.armCut.replace('<角度>', a));
        if (Array.isArray(Wj.fullPoses)) { O.fullPoses = Wj.fullPoses; for (const q of Wj.fullPoses) { for (const f of ['', '_cut', '_front', '_over']) oadd(`fp${q.id}${f}`); names.add(`sotai/fp${q.id}`); } }   // 全身ポーズ（2026-12-09 白いT）：うでと足がいっしょのポーズ。服の絵 fp<n>・素体から消す所 fp<n>_cut・服より前の素体 fp<n>_front、素体は sotai/fp<n>
        if (Array.isArray(Wj.upperPoses)) { O.upperPoses = Wj.upperPoses; for (const q of Wj.upperPoses) { for (const f of ['', '_cut', '_front', '_over']) oadd(`up${q.id}${f}`); names.add(`sotai/up${q.id}`); } }   // 上半身のポーズ（2026-12-11）：服（胴＋そで）up<n>・素体から消す所 up<n>_cut・服より前の素体 up<n>_front、素体は sotai/up<n>
        if (Array.isArray(Wj.legPoses)) { O.legPoses = Wj.legPoses.map(String); for (const n of O.legPoses) { if (bt) oadd(`${O.bottomFile}_l${n}`); for (const k of ['socks', 'shoes', 'legs']) if (W[k]) oadd(`${k}_l${n}`); oadd(`l${n}_cut`); names.add(`sotai/leg${n}`); if (Wj.dress) oadd(`dress_l${n}`); } O.dress = !!Wj.dress; }   // 下半身のポーズ（2026-12-11）：部品ごとの <部品>_l<n>・素体から消す所 l<n>_cut、素体は sotai/leg<n>
        if (!O.bareArms && (!noTop || O.coatSleeves)) { for (const a of ['up', 'front', 'back']) oadd('torso_extra_' + a); for (const s of 'RL') { for (const a of ['down', 'up', 'front', 'back']) oadd(`arm_${a}_${s}`); for (const a of ['up', 'front']) oadd(`arm_${a}_${s}_fore`); } }
        (G.outfits = G.outfits && !Array.isArray(G.outfits) ? G.outfits : {})[oid] = O; }
      for (const O of Object.values(G.outfits && !Array.isArray(G.outfits) ? G.outfits : {})) if (O.pairTop) { const Q = Object.values(G.outfits).find(q => q.dir === `${G.dir}/${O.pairTop}`); O.pairTop = Q?.wear.top || null; O.pairWear = Q?.wear || null; }   // pairTop（フォルダの名前）を、その服のトップスの番号に
    }
    const HCat = await fj('assets/sotai2/d2/hair/catalog.json'), hairs = {};   // 髪型カタログ（2026-12-01 くりた「髪型全部つくろう」）：キャラから切りはなした髪型。1-1 の頭の場所（headOffset 0）で作ってある
    for (const h of HCat?.hairs || []) { const d = `hair/${h.id}`; hairs[h.id] = { ...h, dir: d, headOffset: { dy: 0 }, catalog: true }; for (const n of ['hair_front', 'hair_back', ...(h.ties || [])]) names.add(`${d}/${n}`); }
    const ACat = await fj('assets/sotai2/d2/acc/catalog.json'), accs = [];   // 小物カタログ（2026-12-02 くりた「カタログを作る」）：キャラからはなした小物。1-1 の場所（headOffset 0）で作ってある。首の小物は体に付くので、どの子もずらさない
    for (const a of ACat?.items || []) { if (!D2_SLOT[a.slot]) continue; const f = `acc/${a.id}/${a.file || 'acc_' + a.slot}`, fb = a.back ? `acc/${a.id}/${a.back}` : null; accs.push({ ...a, path: f, ...(fb ? { backPath: fb } : {}) }); names.add(f); if (fb) names.add(fb); }   // back：持つ品の後ろの層（傘のかさ。キャラのいちばん奥に出す。2026-12-10）
    // 絵は、いるときに読む（2026-12-02 アンドロイド版で、ホームのキャラが出るまで30秒かかった：14人・髪型97こ・服・小物を、ぜんぶ読み終えてから出していた）。
    //   D2._load(keys)：絵を読んで D2[key] に入れ、そのあとの手当て（頭のずらし・服を着た体・まばたきの帯）をする。同じ絵を2回読まない・2回ずらさない
    const PI = (await IX)?.dirs || null;   // 絵のまとめファイル（フォルダ → まとめの名前。公開のときに作る。手もとの開発サーバーにはない → 1まいずつ読む）
    D2 = { cfg, hairs, hairCats: HCat?.cats || [], accs, _names: names, _loaded: new Set(), _ing: new Map(), _posted: new Set(), _packs: PI };
    { const D = D2, HEADRE = /^(hair_back|head_nokubi|hair_front|acc_AF|acc_AP|acc_AG|cheek_normal|cheek_shy|face_\w+|brow_\w+|lash_\w+)$/, done = k => !names.has(k) || D._loaded.has(k);
      const cutBody = cut => { const b = D['sotai/body']; if (!b) return null; const c = document.createElement('canvas'); c.width = b.width; c.height = b.height; const x = c.getContext('2d'); x.drawImage(b, 0, 0); if (cut) { x.globalCompositeOperation = 'destination-out'; x.drawImage(cut, 0, 0); } return c; };   // 服を着たときの体：両うでが立ち＝sotai_cut、バンザイ＝sotai_cut_banzai の所を消す
      const post = keys => {
        for (const n of keys) { if (D._posted.has(n)) continue; D._posted.add(n);
          for (const G of Object.values(cfg)) { const d = G.dir, ho = G.headOffset; if (!ho || !(ho.dy || ho.dx) || !n.startsWith(d + '/') || !HEADRE.test(n.slice(d.length + 1).replace(/^(eyes|brows)\/[^/]+\//, ''))) continue;   // 頭身の調整（headOffset）：後ろ髪・頭・顔・ほお・前髪・頭の小物だけ、下（右）へずらす
            const im = D[n]; if (!im) continue; const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, ho.dx || 0, ho.dy || 0); D[n] = c; } }
        if (!D._loaded.has('sotai/body')) return;
        for (const G of Object.values(cfg)) { const d = G.dir;
          for (const O of Object.values(G.outfits && !Array.isArray(G.outfits) ? G.outfits : {})) if (!D[`${O.dir}/bodyCut`] && done(`${O.dir}/sotai_cut`)) D[`${O.dir}/bodyCut`] = cutBody(D[`${O.dir}/sotai_cut`]);
          if (!D[`${d}/bodyCut`] && done(`${d}/sotai_cut`)) D[`${d}/bodyCut`] = cutBody(D[`${d}/sotai_cut`]);
          if (!D[`${d}/bodyCutBanzai`] && done(`${d}/sotai_cut_banzai`)) D[`${d}/bodyCutBanzai`] = cutBody(D[`${d}/sotai_cut_banzai`]);
          if (!G.blink && done(`${d}/face_normal`) && done(`${d}/face_close`) && D[`${d}/face_normal`]) G.blink = d2Band(D[`${d}/face_normal`], D[`${d}/face_close`]); } };
      const one = n => D._ing.get(n) || (D._ing.set(n, packImage(D._packs, `assets/sotai2/d2/${n}.png`).catch(() => null).then(im => { D[n] = im; D._loaded.add(n); })), D._ing.get(n));
      D._load = async (keys, chunk = 0) => { const todo = [...keys].filter(n => names.has(n));
        if (!chunk) await Promise.all(todo.map(one)); else for (let i = 0; i < todo.length; i += chunk) await Promise.all(todo.slice(i, i + chunk).map(one));   // chunk：うしろで読むときは少しずつ
        post(todo); }; }
    const C2 = J.chars.c5_2;   // デバッグ2版だけの子（1-1）：アプリのキャラの一覧に入れる。4px の部品はないので、4px でしか使わない所（layers など）は 5-2 の物を借りる（絵には使わない）
    for (const [id, G] of Object.entries(cfg)) { if (J.chars[id] && !G.replace) continue;   // replace：前の子（5-1）を、デバッグ2版の子に入れかえる
      const FP = C2.faceParts ? { ...C2.faceParts, exprs: [...new Set([...C2.faceParts.exprs, ...d2ExtraFaces(G)])], uniqueExprs: d2ExtraFaces(G) } : C2.faceParts;
      J.chars[id] = { ...C2, name: G.name || id, number: 1, items: [], hairPreset: undefined, hairNoVivid: undefined, faceNames: { ...(C2.faceNames || {}), ...(G.faceNames || {}) }, faceParts: FP,
        uniquePose: G.uniqueName ? { ...C2.uniquePose, name: G.uniqueName } : undefined, wears: { uniform: { name: G.wearName || '制服', label: G.wearLabel, genre: G.genre, partLabels: G.partLabels, partGenres: G.partGenres, parts: Object.fromEntries(Object.keys(G.wear).map(k => [k, `d2only/${id}_${k}.png`])), partNames: G.partNames, tuckDefault: G.tuckDefault },
          ...Object.fromEntries(Object.entries(G.outfits && !Array.isArray(G.outfits) ? G.outfits : {}).map(([w, O]) => [w, { name: O.wearName, label: O.wearLabel, genre: O.genre, partLabels: O.partLabels, partGenres: O.partGenres, parts: Object.fromEntries(Object.keys(O.wear).map(k => [k, `d2only/${id}_${w}_${k}.png`])), partNames: O.partNames, pairTop: O.pairTop, pairWear: O.pairWear, setItems: O.setItems, tuckDefault: O.tuckDesign, tuckable: !!O.outFile, tuckWaist: O.tuckF ? Object.keys(O.tuckF).filter(k => O.tuckF[k]) : null }])) } }; }
    // 小物（2026-12-01 くりた「小物付け替えの機能もいま機能してない」「つける場所によってカテゴリ分け」）：みんなの子の小物を、付ける場所（D2_SLOT）ごとの一覧にする。
    //   はじめはその子の小物をぜんぶ付ける（chars.<c>.items）。ほかの子の小物も付けられる（頭の小物は、頭のずらしのちがいの分だけ動かす）
    const old = J.items || [], d2items = [];
    for (const [id, G] of Object.entries(cfg)) {
      // 立ちだけの小物（standOnly）は手首の物（5-3 のシュシュは acc_AB）
      const add = (file, z, x = {}) => { const code = (String(file).split('/').pop().match(/^acc_([A-Z][A-Z0-9]*)$/) || [])[1], sl = x.standOnly ? D2_SLOT.AW : D2_SLOT[code]; if (!sl || !names.has(`${G.dir}/${file}`)) return; const iid = x.iid || `${id}_${code}`; if (d2items.some(q => q.id === iid)) return;
        d2items.push({ id: iid, ...(x.outfit ? { outfit: true } : {}), name: x.name || old.find(q => q.id === iid)?.name || `${J.chars[id]?.name || G.name || id}の${sl[0]}の小物`, slot: sl[0], ...(x.standOnly ? { standOnly: true } : {}), d2: { owner: id, file, z, head: sl[1], standOnly: !!x.standOnly } }); };
      add('acc_AF', D2Z.headItem); if (G.zAB != null) add('acc_AB', G.zAB, { standOnly: G.abStandOnly, name: G.abName }); for (const q of G.acc || []) add(q.file, q.z, q);
      for (const [w, O] of Object.entries(G.outfits && !Array.isArray(G.outfits) ? G.outfits : {})) for (const q of O.items || []) add(q.file, q.z, { ...q, iid: `${id}_${w}_${q.file.split('_').pop()}`, outfit: true });   // 2着目からの服の小物（宮崎の冬服 H のマフラー）。はじめは付けない
    }
    for (const a of D2.accs || []) { if (!names.has(a.path) || d2items.some(q => q.id === a.id)) continue; const sl = D2_SLOT[a.slot]; d2items.push({ id: a.id, name: a.name || a.id, slot: sl[0], catalog: true, ...(a.reward ? { reward: a.reward } : {}), d2: { owner: '', catalog: true, file: a.path, z: a.z ?? 9.2, head: !!(sl[1] && a.head !== false && a.slot !== 'AN'), hat: a.slot === 'AF', standOnly: false, hold: D2_HOLD[a.slot] || null, ...(a.backPath ? { back: a.backPath, zBack: a.zBack ?? .5 } : {}), ...(a.zFront != null ? { zFront: a.zFront } : {}), ...(a.kasa ? { kasa: true } : {}), clear: (a.clear || []).map(k => D2_SLOT[k]?.[0]).filter(Boolean), tie: !!a.tie } }); }   // reward：名所の到着ボーナスの品（持っている人だけお着替えに出す）。hold：持つ品（片手 H1・両手 H2）。clear：着けるとはずす頭・顔の小物   // hat：頭にかぶる物（帽子）。look.hat15 で位置・大きさを直せる   // 小物カタログの物：はじめはだれにも付けない
    J.items = d2items; for (const id of Object.keys(cfg)) if (J.chars[id]) J.chars[id].items = d2items.filter(q => q.d2.owner === id && !q.outfit).map(q => q.id); }
  const SC = J.shared?.cheek; if (SC) for (const k of Object.keys(SC.kinds)) files.add(SC.path.replace('{kind}', k));
  J.items = J.items || []; for (const it of J.items) for (const k of ['front', 'back']) if (it[k]) files.add(it[k]);   // 小物・装飾品
  for (const [k, v] of Object.entries(HAIR_EXTRA)) if (!J.hairPresets[k]) J.hairPresets[k] = { line: '#211012', shadow2: v[0], shadow1: v[1], base: v[2], light: v[3], highlight: v[4] };   // 足した髪の色（2026-11-30 くりた「色数もっと増やしたい」）
  J.hairRaw = JSON.parse(JSON.stringify(J.hairPresets));   // あざやかにする前の色（デバッグ2版の髪は、こちらで染める）
  const noVivid = new Set(['プラチナベージュ', ...Object.values(J.chars).filter(C => C.hairNoVivid && C.hairPreset).map(C => C.hairPreset)]);   // デザインの色のままにする髪（chars.<c>.hairNoVivid。32番の白い髪 2026-11-28 くりた「コンペ時の白髪が理想」）
  for (const k of Object.keys(J.hairPresets || {})) if (!noVivid.has(k)) J.hairPresets[k] = vividHair(J.hairPresets[k]);   // 髪の色を案A（あざやか）に
  J.hairPresets._base = vividHair(J.colors.hair);   // プリセットのない子（キャラ0）の元の色も、案A に
  if (J.arms?.body) files.add(J.arms.body);   // うでのポーズ：うでのない体
  if (J.arms?.handPath) for (const [a, hs] of Object.entries(J.arms.hands || {})) for (const s of 'RL') for (const h of hs) files.add(J.arms.handPath.replace('{a}', a).replace('{s}', s).replace('{h}', h));   // 共通の手
  const chars = {};
  for (const [c, C] of Object.entries(J.chars)) {
    Object.values(C.layers).forEach(f => files.add(f)); for (const w of Object.values(C.wears || {})) { Object.values(w.parts).forEach(f => files.add(f)); Object.values(w.arms || {}).forEach(f => typeof f === 'string' && f.endsWith('.png') && files.add(f)); Object.values(w.arms?.wrist || {}).forEach(f => files.add(f)); }   // うでのポーズの部品
    if (C.design && !C.wears) { files.add(C.design.body); files.add(C.design.wear); }
    if (C.uniquePose?.img) files.add(C.uniquePose.img);   // そのキャラだけのポーズ（1まい絵）
    for (const f of Object.values(C.cheeks || {})) if (typeof f === 'string' && f.endsWith('.png')) files.add(f);   // キャラだけのほお
    const F = C.faceParts; if (F) { for (const k of F.order) if (k !== 'cheek' || !SC) for (const e of F.exprs) files.add(F.path.replace('{part}', k).replace('{expr}', e)); }
    else files.add(C.faceNoCheek || C.faces.normal.replace('face.png', 'face_nocheek.png'));
    const o = C.offset || [0, 0]; chars[c] = { cx: Math.round(J.size[0] / 2 / 1.5), headTop: Math.round((57 + o[1]) / 1.5) };   // 顔の寄りの切りぬき（256×384 の目もり）
  }
  const loadIM = async () => { const fs = [...files]; for (let i = 0; i < fs.length; i += 32) await Promise.all(fs.slice(i, i + 32).map(async f => { IM[f] = await image(BASE15 + f).catch(() => null); }));   // 前の版の絵（4px の子など）：うしろで読む
    for (const [c, C] of Object.entries(J.chars)) chars[c].head = bbox(IM[C.layers.head]); };   // 頭の大きさ（頭の絵の、ドットのある所。offset をかける前）
  const ids = Object.keys(J.chars).filter(c => !REPLACED15[c] || !J.chars[REPLACED15[c]]).sort((a, b) => ((J.chars[a].number ?? 99) || 99) - ((J.chars[b].number ?? 99) || 99) || (a.endsWith('n') - b.endsWith('n')) || a.localeCompare(b));   // 出席番号の順（1番・2番…、0番は最後）
  return { J, IM, ids, chars, wears: wearCatalog(J), tint: new Map(), fit: new Map(), D2, loadIM };
}
// そのキャラのはじめの見た目：素体に合わせた服があればそれ、なければデザインの服、それもなければ Tシャツ
function bigLook(P, id) {
  const C = P.big.J.chars[id], w = Object.keys(C.wears || {})[0], its = (C.items || []).filter(q => P.big.J.items.some(x => x.id === q));
  const old = !w && Object.keys(REPLACED15).find(k => REPLACED15[k] === id), ow = old && Object.keys(P.big.J.chars[old]?.wears || {})[0];   // 差し替えた子で服がまだないときは、前の子の服（0番＝Tシャツ）
  const s = (w && P.big.wears.sets.find(q => q.id === `${id}.${w}` && !q.old)) || (ow && P.big.wears.sets.find(q => q.id === `${old}.${ow}` && !q.old)), s1 = s || (WEAR_SHOW && P.big.wears.sets.find(q => q.id === WEAR_SHOW[0])), o = s1 ? { big: id, w15: 'parts', p15: { ...s1.parts }, ...(s1.tuck ? { tuck15: true } : {}) } : { big: id, w15: C.design ? 'design' : 'tshirt' };   // しまった服のときは、出している服（白T）
  if (its.length) o.items15 = its; return o;   // その子のふだんの装飾品（chars.<c>.items）
}
// 作り直して差し替えたキャラ（2026-11-27 くりた「0番も差し替え」）：前の子はえらべる一覧から外し、前の子の見た目は新しい子で読む。
//   前の子の部品（c0 の素体の色・Tシャツの服など）はそのまま使う
//   2026-11-28 くりた「もろもろ旧版と入れ替えでいいよ」：作り直した5人も差し替え。前の子の服・ふだんの小物は、新しい子の物に読みかえる
const REPLACED15 = { c0: 'c0n', c1b: 'c1n', c2b: 'c2n', c4b: 'c4n', c6b: 'c6n', c3b: 'c12n' };
const oldWearHidden = (J, c) => { const n = REPLACED15[c]; return !!(n && J.chars[n] && Object.keys(J.chars[n].wears || {}).length); };
const oldItem = (J, id) => { for (const [o, n] of Object.entries(REPLACED15)) { if (!J.chars[n]) continue; const i = (J.chars[o]?.items || []).indexOf(id); if (i >= 0) return (J.chars[n].items || [])[i] || null; } return undefined; };   // 前の子のふだんの小物 → 新しい子の同じ番の小物（ない＝null。前の子の物でない＝undefined）
function fixBig(P, L) {
  const RB = REPLACED15[L.big] && P.big.J.chars[REPLACED15[L.big]]; if (RB) L = { ...L, big: REPLACED15[L.big] };
  if (REPLACED15[L.hair15] && P.big.J.chars[REPLACED15[L.hair15]]) L = { ...L, hair15: REPLACED15[L.hair15] };
  if (L.p15) { const q = { ...L.p15 }; for (const k of Object.keys(q)) { const [c] = String(q[k]).split('.'), n = REPLACED15[c]; if (oldWearHidden(P.big.J, c)) q[k] = `${n}.${Object.keys(P.big.J.chars[n].wears)[0]}.${k}`; } L = { ...L, p15: q }; }   // 前の子の服 → 新しい子の服
  if (Array.isArray(L.items15)) L = { ...L, items15: [...new Set(L.items15.map(q => { const r = oldItem(P.big.J, q); return r === undefined ? q : r; }).filter(Boolean))] };
  const B = P.big, C = B.J.chars[L.big], o = { big: L.big };
  if ((isBig(P, L.hair15) || P.big.D2?.hairs?.[L.hair15]) && L.hair15 !== L.big) o.hair15 = L.hair15;   // 髪型カタログの髪（h_B01 など）も
  if (B.J.hairPresets[L.h15]) o.h15 = L.h15;
  if (L.eyes && (B.D2?.cfg?.[L.big]?.eyes || []).some(q => q.id === L.eyes)) o.eyes = L.eyes;   // 目の種類
  if (L.brows && (B.D2?.cfg?.[L.big]?.brows || []).some(q => q.id === L.brows)) o.brows = L.brows;   // 眉の種類
  if (L.fp15 && typeof L.fp15 === 'object') { const f = {}; for (const [k, , mn, mx] of FACE15_VALS) { const v = Math.round(+L.fp15[k] || 0); if (v) f[k] = Math.max(mn, Math.min(mx, v)); } if (Object.keys(f).length) o.fp15 = f; }   // 顔のパーツの位置
  if (/^#[0-9a-f]{6}$/i.test(L.colors?.skin || '')) o.colors = { skin: L.colors.skin };   // 肌の色
  if (/^#[0-9a-f]{6}$/i.test(L.colors?.brow || '') || L.colors?.brow === 'hair') o.colors = { ...(o.colors || {}), brow: L.colors.brow };   // まゆの色（'hair'＝髪に合わせる）
  for (const k of ['eye', 'lash']) if (/^#[0-9a-f]{6}$/i.test(L.colors?.[k] || '') || (k === 'lash' && L.colors?.lash === 'hair')) o.colors = { ...(o.colors || {}), [k]: L.colors[k] };   // 目の色・まつげの色（2026-12-04）
  for (const k of ['top', 'bottom']) if (/^#[0-9a-f]{6}$/i.test(L.colors?.[k] || '')) o.colors = { ...(o.colors || {}), [k]: L.colors[k] };   // 服の色
  for (const k of ['browZ15', 'eyeZ15']) if (L[k] === 'over' || L[k] === 'under') o[k] = L[k];   // まゆ・目を髪の上に出すか下に置くか
  // 前の形（w15 にそのキャラの服の名前・off15＝ぬいでいる部分）は、部分の組み合わせに直す
  let w = L.w15, p15 = L.p15;
  if (w === 'tshirt' && B.wears.sets.some(q => q.id === TSHIRT_SET)) { w = 'parts'; p15 = { ...B.wears.sets.find(q => q.id === TSHIRT_SET).parts }; }   // 前の1枚の Tシャツは、分けた Tシャツに
  if (C.wears?.[w]) { const s = B.wears.sets.find(q => q.id === `${L.big}.${w}`); if (s) { p15 = { ...s.parts }; for (const k of L.off15 || []) delete p15[k]; w = 'parts'; } else w = ''; }   // しまった服 → はじめの見た目
  if (w === 'sotai') { w = 'parts'; p15 = {}; }
  if (w === 'design' && !(C.design && !C.wears)) w = '';
  if (WEAR_SHOW && (w === 'tshirt' || w === 'design')) w = '';   // しまった服（前の1枚の Tシャツ・デザインの服）→ はじめの見た目
  if (w === 'parts' && Object.values(p15 || {}).some(v => v && !B.wears.parts.some(x => x.id === v))) { const d = bigLook(P, L.big); w = d.w15; p15 = d.p15; }   // 消した子の服を着ていた見た目は、そのキャラのはじめの服に（2026-11-30 ボツの子を部品ごと消した）
  if (w === 'tshirt' || w === 'design') o.w15 = w;
  else if (w === 'parts') { o.w15 = 'parts'; const q = {}; for (const [k] of WEAR15_PARTS) if (B.wears.parts.some(x => x.id === p15?.[k] && x.kind === k)) q[k] = p15[k]; o.p15 = q; }
  else Object.assign(o, bigLook(P, L.big));
  if (L.tuck15 && o.w15 === 'parts' && o.p15?.top && o.p15?.bottom) o.tuck15 = true;   // トップスを中に入れる（上下がそろっているときだけ）
  { const bw = Math.round(+L.bw15 || 0); if (bw > 0 && o.p15?.bottom) o.bw15 = Math.min(BW15_MAX, bw); }   // ボトムスのはば（左右に何ドット広げるか）
  if (Array.isArray(L.items15)) { let its = L.items15.filter(q => B.J.items.some(x => x.id === q)); const of = its.filter(q => B.J.items.find(x => x.id === q).overFace); if (of.length > 1) its = its.filter(q => !of.includes(q) || q === of[of.length - 1]); o.items15 = its; }   // 小物（はずした物は入らない。メガネは1つだけ）
  const hv = {}; for (const [k, , mn, mx] of HAIR15_VALS) { const v = Math.round(+L.hv15?.[k] || 0); if (v) hv[k] = Math.max(mn, Math.min(mx, v)); } if (Object.keys(hv).length) o.hv15 = hv;   // 髪の調整
  if (L.hat15 && typeof L.hat15 === 'object') { const ht = {}; for (const [id, v] of Object.entries(L.hat15)) { const kd = adjKind15(B.J.items.find(x => x.id === id)); if (!kd) continue; const h = {}; for (const [k, , mn, mx] of kd === 'glasses' ? GLASS15_VALS : HAT15_VALS) { const n = Math.round(+v?.[k] || 0); if (n) h[k] = Math.max(mn, Math.min(mx, n)); } if (Object.keys(h).length) ht[id] = h; } if (Object.keys(ht).length) o.hat15 = ht; }   // 帽子の位置・大きさ（帽子ごと。はずしても残す）
  for (const k of ['face', 'blink']) if (L[k]) o[k] = L[k];
  return o;
}
function bbox(im) {
  if (!im) return null; const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height).data; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let y = 0; y < c.height; y++) for (let q = 0; q < c.width; q++) if (d[(y * c.width + q) * 4 + 3] > 127) { if (q < x0) x0 = q; if (q > x1) x1 = q; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { x0, y0, x1, y1, w: x1 - x0 + 1, h: y1 - y0 + 1, cx: (x0 + x1 + 1) / 2 };
}
// 髪の合わせ（2026-11-27 くりた「髪のサイズを頭に合わせる」）：ほかの子の髪は、その髪の持ち主の頭と、かぶる子の頭の大きさ（はば・てっぺん〜あご）をくらべて、
//   頭のてっぺんのまん中を軸に、横とたてをのばしちぢみさせる。さらに、かぶる子ごとのプリセット（HAIR15）と、お着替えでの調整（look.hv15：大きさ％・高さ・横、ドット）を足す
//   プリセットは「その子に、どの髪をかぶせても、こう直す」値。ここに数字を書く
export const HAIR15 = { c1b: { s: 0, dy: 0, dx: 0 }, c2b: { s: 0, dy: 0, dx: 0 }, c0: { s: 0, dy: 0, dx: 0 } };
export const HAIR15_VALS = [['s', '髪の大きさ', -15, 15, '％。頭に合わせた大きさから'], ['dy', '髪の高さ', -12, 12, 'ドット。小さいほど上'], ['dx', '髪の横の位置', -8, 8, 'ドット。小さいほど左']];
// 帽子の位置・大きさ（look.hat15 = { <小物の id>: { s, dy, dx } }。帽子ごと）
export const HAT15_VALS = [['s', '帽子の大きさ', -15, 15, '％。頭のてっぺんのまん中を軸に'], ['dy', '帽子の高さ', -12, 12, 'ドット。小さいほど上'], ['dx', '帽子の横の位置', -8, 8, 'ドット。小さいほど左']];
export const GLASS15_VALS = [['s', 'メガネの大きさ', -15, 15, '％。メガネのまん中を軸に'], ['dy', 'メガネの高さ', -6, 6, 'ドット。小さいほど上'], ['dx', 'メガネの横の位置', -6, 6, 'ドット。小さいほど左']];
// 位置と大きさを変えられる小物か：'hat'（帽子）・'glasses'（顔のメガネ acc_AG。カタログの物も 4-2 の物も）・null
export const adjKind15 = it => (it?.d2?.hat ? 'hat' : /(^|\/)acc_AG$/.test(it?.d2?.file || '') ? 'glasses' : null);
// 細い線の物（メガネ）の大きさ・位置：1マスの線が、のばしてもふくらまず、ちぢめてもとぎれないように、
//   点を1つずつ新しい場所へ写し、となりあう点どうしを線でつなぐ（d2HairFx のやり方だと、±15％ で線が2マスになったり点々になったりした）
function d2LineFx(D, im, a, g) {
  if (!im || (!a.s && !a.dx && !a.dy)) return im;
  const k = `lfx|${a.s}|${a.dx}|${a.dy}|${d2Key(im)}`; if (D[k]) return D[k];
  const c = d2Cv(im), W = c.width, H = c.height, S = new Uint32Array(c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data.buffer), out = new ImageData(W, H), O = new Uint32Array(out.data.buffer), sc = 1 + (a.s || 0) / 100, dx = a.dx | 0, dy = a.dy | 0;
  const mx = x => Math.round((x + .5 - g.cx) * sc + g.cx - .5) + dx, my = y => Math.round((y + .5 - g.top) * sc + g.top - .5) + dy;
  const set = (x, y, v) => { if (x >= 0 && x < W && y >= 0 && y < H) O[y * W + x] = v; };
  const line = (x0, y0, x1, y1, v) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) set(Math.round(x0 + (x1 - x0) * i / (n || 1)), Math.round(y0 + (y1 - y0) * i / (n || 1)), v); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = S[y * W + x]; if ((v >>> 24) < 128) continue; const X = mx(x), Y = my(y); set(X, Y, v);
    if (sc > 1) for (const [ox, oy] of [[1, 0], [0, 1], [1, 1], [-1, 1]]) { const u = x + ox, w = y + oy; if (u < 0 || u >= W || w >= H || (S[w * W + u] >>> 24) < 128) continue; line(X, Y, mx(u), my(w), v); } }
  const t = document.createElement('canvas'); t.width = W; t.height = H; t.getContext('2d').putImageData(out, 0, 0); return D[k] = t;
}
// 絵の中の物の外わくのまん中（メガネの軸）。絵ごとに1回だけはかる
function d2CenterGeo(D, im) { const k = `cgeo|${d2Key(im)}`; if (D[k]) return D[k]; const c = d2Cv(im), W = c.width, H = c.height, q = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data; let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (q[(y * W + x) * 4 + 3] > 127) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; y1 = y; }
  return D[k] = x1 < 0 ? { cx: W / 2, top: H / 2 } : { cx: (x0 + x1 + 1) / 2, top: (y0 + y1 + 1) / 2 }; }
export const hatAdj = (L, id) => { const a = L.hat15?.[id] || {}; return { s: a.s || 0, dy: a.dy || 0, dx: a.dx || 0 }; };
export const hairAdj = L => { const p = HAIR15[L.big] || {}, a = L.hv15 || {}; return { s: (p.s || 0) + (a.s || 0), dy: (p.dy || 0) + (a.dy || 0), dx: (p.dx || 0) + (a.dx || 0) }; };
// 髪の絵（持ち主の頭の位置 oO で描かれた物）を、かぶる子の頭（oW の位置）に合わせる。返り値：[絵, 置く位置]
function fitHair15(P, img, owner, wearer, oO, oW, adj, key) {
  const B = P.big, HO = B.chars[owner].head, HW = B.chars[wearer].head; if (!img || !HO || !HW) return [img, oW];
  const k = 1 + adj.s / 100, sx = HW.w / HO.w * k, sy = HW.h / HO.h * k;
  if (Math.abs(sx - 1) < .01 && Math.abs(sy - 1) < .01) return [img, [oW[0] - oO[0] + Math.round(HW.cx - HO.cx) + adj.dx + oO[0], oW[1] + (HW.y0 - HO.y0) + adj.dy]];   // 同じ大きさなら、ずらすだけ（絵は頭の枠の中の物なので、置く位置＝かぶる子の offset ＋ 頭のずれ）
  if (B.fit.has(key)) return [B.fit.get(key), [0, 0]];
  const [W, H] = B.J.size, t = document.createElement('canvas'); t.width = W; t.height = H; const tx = t.getContext('2d', { willReadFrequently: true }); tx.drawImage(img, 0, 0);
  const src = new Uint32Array(tx.getImageData(0, 0, W, H).data.buffer), out = new ImageData(W, H), dst = new Uint32Array(out.data.buffer), OF = [1 / 6, .5, 5 / 6], cnt = new Map();
  const ax = HO.cx, ay = HO.y0, bx = HW.cx + oW[0] + adj.dx, by = HW.y0 + oW[1] + adj.dy;   // 軸：持ち主の頭のてっぺんのまん中（絵の中）→ かぶる子の頭のてっぺんのまん中（体の上）
  const dark = v => (v & 255) + ((v >> 8) & 255) + ((v >> 16) & 255) < 300;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    cnt.clear(); let solid = 0;
    for (const oy of OF) { const yy = Math.floor((y + oy - by) / sy + ay); if (yy < 0 || yy >= H) continue;
      for (const ox of OF) { const xx = Math.floor((x + ox - bx) / sx + ax); if (xx < 0 || xx >= W) continue; const v = src[yy * W + xx]; if ((v >>> 24) < 128) continue; solid++; cnt.set(v, (cnt.get(v) || 0) + 1); } }
    if (solid < 5) continue;
    let best = 0, bn = 0, bd = 0, dn = 0; for (const [v, n] of cnt) { if (n > bn) { bn = n; best = v; } if (n >= 4 && dark(v) && n > dn) { dn = n; bd = v; } }
    dst[y * W + x] = dn ? bd : best;
  }
  tx.putImageData(out, 0, 0); if (B.fit.size > 24) B.fit.delete(B.fit.keys().next().value); B.fit.set(key, t); return [t, [0, 0]];
}
// 肌の色（2026-11-27）：体（素体）と頭の絵の、肌に近い色（colors.skin の base・shadow1・shadow2・edge から RGB で 34 以内）を、えらんだ色に寄せる。
//   色ごとに「えらんだ色 × その色 ÷ 元の肌の色（base）」で、影の段は元のまま残す。線（#211012）は変えない。服・顔の部品は変えない（服のベージュや口の中が肌に近いので）
function skin15(P, f, hex, exact) {   // exact：肌の色とぴったり同じドットだけ（うでの部品。2b のベージュのそでが肌に近いので）
  const B = P.big, im = B.IM[f]; if (!im || !/^#[0-9a-f]{6}$/i.test(hex || '')) return im;
  const key = f + '|skin|' + hex + (exact ? '|x' : ''); if (B.tint.has(key)) return B.tint.get(key);
  const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), S = B.J.colors.skin, base = hx(S.base), refs = ['base', 'shadow1', 'shadow2', 'edge'].filter(k => S[k]).map(k => hx(S[k])), to = hx(hex);
  const [W, H] = B.J.size, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, W, H), u = d.data;
  for (let i = 0; i < u.length; i += 4) {
    if (u[i + 3] < 128) continue; const r = u[i], g = u[i + 1], b = u[i + 2];
    if (!refs.some(q => (q[0] - r) ** 2 + (q[1] - g) ** 2 + (q[2] - b) ** 2 < (exact ? 1 : 34 * 34))) continue;
    u[i] = Math.min(255, Math.round(to[0] * r / base[0])); u[i + 1] = Math.min(255, Math.round(to[1] * g / base[1])); u[i + 2] = Math.min(255, Math.round(to[2] * b / base[2]));
  }
  x.putImageData(d, 0, 0); B.tint.set(key, c); return c;
}
// 髪の色：キャラ0の6色（colors.hair）で描いた髪を、プリセットの同じ番の色に置きかえる（色がぴったり同じドットだけ）
function hair15(P, f, preset) {
  const B = P.big, im = B.IM[f], to = B.J.hairPresets[preset]; if (!im || !to) return im;
  const key = f + '|' + preset; if (B.tint.has(key)) return B.tint.get(key);
  const [W, H] = B.J.size, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, W, H), u = d.data, map = new Map(), hx = h => parseInt(h.slice(1), 16);
  for (const [k, v] of Object.entries(B.J.colors.hair)) if (to[k]) map.set(hx(v), hx(to[k]));
  for (let i = 0; i < u.length; i += 4) { if (!u[i + 3]) continue; const t = map.get((u[i] << 16) | (u[i + 1] << 8) | u[i + 2]); if (t !== undefined) { u[i] = t >> 16; u[i + 1] = (t >> 8) & 255; u[i + 2] = t & 255; } }
  x.putImageData(d, 0, 0); B.tint.set(key, c); return c;
}
// 撮影・ホームの動き（2026-11-27 b版にもどす）：L.tilt 首のかしげ（度）・L.turn 顔の向き（−1〜1）・L.wind 風（−2〜2）。前の版と同じ考え方で、数字は絵が 1.5倍なので 1.5倍
//   向き：顔の部品を向いた側へ（move）、手前の目・まゆはさらに（near）、奥の目・まゆは少しもどして（far）列をぬいて細く（eyeCut・browCut）、口はさらに（mouth）、
//         前髪はてっぺんほど向いた側へ（hair）、頭（輪郭）は目の高さからあごへ向かって向いた側へ（jaw）。後ろ髪は動かさない
//   かしげ：頭（後ろ髪・頭・前髪・顔）を、あごの下のまん中を軸にまわす。体と服はそのまま。風：髪を、下ほど風下へ（後ろ髪は大きく、前髪は少し）
const K15 = 1.5;
// ボトムスのはば（2026-11-28 くりた「各自が調整できるように」）：look.bw15 ＝ 左右それぞれ何ドット広げるか（0〜BW15_MAX）
//   中に入れたトップスがボトムスの横から出るのを、ボトムス全体を左右に広げてかくす（2026-11-28 くりた「全体的に広がるでいい」）
//   1行ずつ、まんなかから左右へ引きのばす（絵は描き足さない。ドットを横にのばすだけ）
export const BW15_MAX = 14;
function widenBottom(B, im, n) {
  B.wide = B.wide || new Map(); const key = `${im.src}|${n}`; if (B.wide.has(key)) return B.wide.get(key);
  const w = im.width, h = im.height, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
  const s = g.getImageData(0, 0, w, h), d = g.createImageData(w, h), S = s.data, D = d.data;
  for (let y = 0; y < h; y++) {
    let l = -1, r = -1; for (let x = 0; x < w; x++) if (S[(y * w + x) * 4 + 3] > 128) { if (l < 0) l = x; r = x; }
    const dl = n, cx = (l + r) / 2;
    for (let x = 0; x < w; x++) {
      let src = x;
      if (l >= 0 && dl) { if (x < cx) src = x < l - dl ? -1 : cx - (cx - x) * (cx - l) / (cx - l + dl); else src = x > r + dl ? -1 : cx + (x - cx) * (r - cx) / (r - cx + dl); }
      const sx = Math.round(src), o = (y * w + x) * 4; if (sx < 0 || sx >= w) continue; const i = (y * w + sx) * 4;
      D[o] = S[i]; D[o + 1] = S[i + 1]; D[o + 2] = S[i + 2]; D[o + 3] = S[i + 3];
    }
  }
  g.putImageData(d, 0, 0); B.wide.set(key, c); return c;
}
const bbOf = (B, im) => { if (!im) return null; B.bb = B.bb || new Map(); if (!B.bb.has(im)) B.bb.set(im, bbox(im)); return B.bb.get(im); };
function composeBig(P, L) {
  if (d2Of(P, L.big)) {   // デバッグ2版の子（うでのポーズと手も）。固有ポーズは 512×768 の新しい1まい絵を3倍で
    if (L.pose15 !== UNIQUE_POSE) return composeD2(P, L);
    const u = P.big.D2[d2Of(P, L.big).dir + '/pose_unique']; if (u) { const c = document.createElement('canvas'); c.width = 1536; c.height = 2304; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(u, 0, 0, 1536, 2304); c.d2 = 3; return c; } }
  { const U = P.big.J.chars[L.big]?.uniquePose, im = U?.img && L.pose15 === UNIQUE_POSE && P.big.IM[U.img];   // そのキャラだけのポーズ：1まい絵だけ
    if (im) { const [w, h] = P.big.J.size, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(im, 0, 0); return c; } }
  const B = P.big, J = B.J, C = J.chars[L.big], [W, H] = J.size, o = C.offset || [0, 0], design = L.w15 === 'design' && C.design && !C.wears, fo = design ? [0, 0] : o;
  const hid = J.chars[L.hair15] ? L.hair15 : L.big, HC = J.chars[hid], preset = L.h15 || HC.hairPreset || '_base', Hy = HC.layers, ux = String(L.face || '').startsWith('u:') ? L.face.slice(2) : '', ex = ux ? (C.faceParts?.exprs.includes(ux) ? { e: ux, b: ux, m: ux } : {}) : EXPR15[L.face] || {}, SC = J.shared?.cheek, F = C.faceParts;   // 髪型は、ほかのキャラの髪でもよい（その子の頭の位置 offset に置く）
  const eye = L.blink ? 'close' : ex.e || 'normal', part = k => (k.startsWith('eye') ? eye : k.startsWith('brow') ? ex.b || 'normal' : k === 'mouth' ? ex.m || 'normal' : 'normal');
  const tilt = design ? 0 : Math.max(-12, Math.min(12, +L.tilt || 0)), tv = Math.round(Math.max(-1, Math.min(1, +L.turn || 0)) * TURN_MAX * 8) / 8, turn = Math.sign(tv), ta = Math.abs(tv), wind = Math.max(-2, Math.min(2, +L.wind || 0));   // デザインの服（頭が体の絵の中）は、かしげない
  const T = TURN_DEF, far = s => (turn > 0 && s === 'R') || (turn < 0 && s === 'L');
  const HD = B.chars[L.big].head, hb = design ? [0, 0] : o, chinY = (HD ? HD.y1 : 166) + hb[1], hcx = (HD ? HD.cx : W / 2) + hb[0];
  const eyeBB = F ? bbOf(B, B.IM[F.path.replace('{part}', 'eyeL').replace('{expr}', 'normal')]) : null, eyeY = eyeBB ? (eyeBB.y0 + eyeBB.y1) / 2 + fo[1] : chinY - 50;
  const mk = () => { const q = document.createElement('canvas'); q.width = W; q.height = H; const g = q.getContext('2d', { willReadFrequently: true }); g.imageSmoothingEnabled = false; return [q, g]; };
  const ramp = (y, y0, y1) => Math.max(0, Math.min(1, (y - y0) / (y1 - y0)));
  // 層：後ろ髪（back）・体と服（body）・頭（head）・服（wear）・前髪と顔（top）。動かすときは層ごとに別のキャンバス
  const [backC, bk] = mk(), [headC, hg] = mk(), [topC, tg] = mk(), body = [], wear = [];
  const adj = hairAdj(L), hairIm = (n, at) => { const [im, xy] = fitHair15(P, hair15(P, Hy[n], preset), hid, L.big, [0, 0], at, adj, `${hid}/${n}/${L.big}/${preset}/${at}/${adj.s},${adj.dy},${adj.dx}`); return [im, xy]; };   // 髪：頭の大きさに合わせる
  const hairTo = (g, n, at, f) => { const [im, xy] = hairIm(n, at); if (!im) return; if (!wind) return g.drawImage(im, ...xy);
    const [q, qg] = mk(); qg.drawImage(im, ...xy); g.drawImage(blow(q, wind * f * K15, (HD ? HD.y0 : 57) + hb[1] + 21, 165), 0, 0); };   // 風：後ろ髪は大きく、前髪は少しだけ
  const sk = L.colors?.skin || C.skin, PZ = design ? null : poseOf(P, L);   // 肌：お着替えでえらんだ色 → キャラのはじめの肌の色（chars.<c>.skin。32番 2026-11-28 くりた「肌の色もなおして」）
  if (design) { hairTo(bk, 'hair_back', [0, 0], 7); body.push([B.IM[C.design.body], 0, 0]); wear.push([B.IM[C.design.wear], 0, 0]); }   // デザインの服：そのキャラの絵の体ごと、offset なし
  else {
    hairTo(bk, 'hair_back', o, 7); body.push([skin15(P, PZ ? J.arms.body : J.sotaiBody, sk), 0, 0]); hg.drawImage(skin15(P, C.layers.head, sk), ...o);   // 肌の色（look.colors.skin）。ポーズのときは、ポーズの体
    if (L.w15 === 'tshirt') wear.push([B.IM[J.wear.tshirt], 0, 0]);
    else for (const k of L.tuck15 ? DRAW15_TUCK : DRAW15) { const it = B.wears.parts.find(q => q.id === L.p15?.[k]); if (!it) continue;   // 服は offset なし
      if (k === 'bottom' && L.bw15 > 0) { wear.push([widenBottom(B, B.IM[it.file], L.bw15), 0, 0]); continue; }   // ボトムスのはば：全体を左右に広げる
      if (k !== 'top' || !PZ) { wear.push([B.IM[(L.tuck15 && it.tuckFile) || it.file], 0, 0]); continue; }   // 中に入れたときは、短い胴があればそれ
      // うでのポーズ：トップスのかわりに、後ろのうで → トップスの胴 → ほかのうで（backOver の服は、後ろのうでも胴より前）
      const A = PZ.A, arm = (a, s) => skin15(P, PZ.h[s] ? A.wrist[`${a}_${s}`] : A[`${a}_${s}`], sk, true), sides = [['R', PZ.r], ['L', PZ.l]];
      for (const [s, a] of sides) if (a === 'back' && !A.backOver) wear.push([arm(a, s), 0, 0]);
      wear.push([B.IM[(L.tuck15 && A.torsoTuck) || A.torso], 0, 0]);
      for (const [s, a] of sides) if (a !== 'back' || A.backOver) wear.push([arm(a, s), 0, 0]);
    }
  }
  // 小物・装飾品（look.items15）：頭に付く物は headOf のキャラの頭の位置（offset）に置いて、頭といっしょにかしげる。後ろの層は後ろ髪のあと、前の層は前髪のあと
  const its = (L.items15 || []).map(id => J.items.find(q => q.id === id)).filter(it => it && !(PZ && it.standOnly)), itAt = it => (design ? [0, 0] : it.head ? (J.chars[it.headOf]?.offset || o) : [0, 0]);   // standOnly：立ちのうでの位置に描いた物（手首のシュシュなど）。うでのポーズのときは出さない
  for (const it of its) {
    if (it.back && B.IM[it.back]) { if (it.head) bk.drawImage(B.IM[it.back], ...itAt(it)); else body.unshift([B.IM[it.back], ...itAt(it)]); }   // 後ろの層：頭の物は後ろ髪の上、ほかは体の下
    if (!it.head && it.front && B.IM[it.front]) wear.push([B.IM[it.front], ...itAt(it)]);   // 頭でない物（手に持つ物など）の前の層は、服の上
  }
  // 前髪：向きのときは、てっぺんほど向いた側へ（頭に付く装飾品も、前髪といっしょに）
  { const [q, qg] = mk(); hairTo(qg, 'hair_front', design ? [0, 0] : o, 3.5); for (const it of its) if (it.head && !it.overFace && it.front && B.IM[it.front]) qg.drawImage(B.IM[it.front], ...itAt(it));
    tg.drawImage(turn ? rowShift(q, y => tv * T.hair * K15 * (1 - ramp(y, eyeY - 15, eyeY + 18))) : q, 0, 0); }
  // 顔の部品：向きのときは、部品ごとにずらし、奥の目・まゆは列をぬいて細く（はしをそろえる）
  const mv = Math.round(tv * T.move * K15);
  const putPart = (im, dx, dy, cut = 0) => {
    if (!im) return; if (!cut) return tg.drawImage(im, dx, dy);
    const b = bbOf(B, im); if (!b || b.x1 < 0) return; const [q] = [document.createElement('canvas')]; q.width = b.w; q.height = b.h; q.getContext('2d').drawImage(im, -b.x0, -b.y0);
    const nq = narrow(q, cut); tg.drawImage(nq, b.x0 + dx + (turn > 0 ? cut : 0), b.y0 + dy);   // 細くした分、向いた側のはしをそろえる
  };
  const shyCheek = L.face === 'shy' || (!!ux && (C.cheeks?.shyFor || []).includes(ux));   // 照れのほお：照れの表情と、固有の表情のうち cheeks.shyFor に入っている物（32番のもじもじ など）
  if (C.cheeks) { const f = C.cheeks[shyCheek ? 'shy' : 'normal']; f && putPart(B.IM[f], fo[0] + mv, fo[1]); }   // キャラだけのほお（5番〜。顔と同じ枠・offset）
  else if (SC) { const a = C.cheekAnchor || SC.ref; putPart(B.IM[SC.path.replace('{kind}', L.face === 'shy' ? 'shy' : 'normal')], fo[0] + a[0] - SC.ref[0] + mv, fo[1] + a[1] - SC.ref[1]); }   // ほお（共通）は顔の部品のいちばん下
  if (F) for (const k of F.order) {
    if (k === 'cheek' && SC) continue; const im = B.IM[F.path.replace('{part}', k).replace('{expr}', part(k))], s = k.slice(-1);
    if (k.startsWith('eye') || k.startsWith('brow')) putPart(im, fo[0] + mv + Math.round(tv * (far(s) ? T.far : T.near) * K15), fo[1], far(s) ? Math.round((k.startsWith('eye') ? T.eyeCut : T.browCut) * ta * K15) : 0);
    else putPart(im, fo[0] + mv + (k === 'mouth' ? Math.round(tv * T.mouth * K15) : 0), fo[1]);
  }
  else putPart(B.IM[SC ? C.faceNoCheek || C.faces.normal.replace('face.png', 'face_nocheek.png') : C.faces.normal], fo[0] + mv, fo[1]);
  // 顔の上にかける物（メガネなど。overFace）：顔の部品のあと。向きのときは顔の部品といっしょにずらす
  //   メガネは、かける子の目に合わせる（2026-11-27）：headOf の子の目のまん中と、かける子の目のまん中の差だけずらす（目は faceParts の eyeL・eyeR の normal のドットから測る）
  const eyeC = c => { const Q = J.chars[c]?.faceParts; if (!Q) return null; const bs = ['eyeL', 'eyeR'].map(k => bbOf(B, B.IM[Q.path.replace('{part}', k).replace('{expr}', 'normal')])).filter(b => b && b.x1 >= 0); if (!bs.length) return null;
    const x0 = Math.min(...bs.map(b => b.x0)), x1 = Math.max(...bs.map(b => b.x1)), y0 = Math.min(...bs.map(b => b.y0)), y1 = Math.max(...bs.map(b => b.y1)); return [(x0 + x1) / 2, (y0 + y1) / 2]; };
  for (const it of its) if (it.head && it.overFace && it.front && B.IM[it.front]) {
    const eW = eyeC(L.big), eO = eyeC(it.headOf || L.big), a = eW && eO ? [fo[0] + Math.round(eW[0] - eO[0]), fo[1] + Math.round(eW[1] - eO[1])] : itAt(it);
    tg.drawImage(B.IM[it.front], a[0] + mv, a[1]); }
  // 頭（輪郭）：向きのときは、目の高さから下を、あごに向かって向いた側へ
  const headF = turn ? rowShift(headC, y => tv * T.jaw * K15 * ramp(y, eyeY, chinY + 3) ** 2) : headC;
  const rot = q => (tilt ? rotate(q, tilt, hcx, chinY, H) : q);   // かしげ：あごの下のまん中を軸に
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingEnabled = false;
  x.drawImage(rot(backC), 0, 0); for (const [im, dx, dy] of body) im && x.drawImage(im, dx, dy); if (!design) x.drawImage(rot(headF), 0, 0);
  for (const [im, dx, dy] of wear) im && x.drawImage(im, dx, dy);
  x.drawImage(rot(topC), 0, 0);
  if (PZ) for (const [s, a] of [['R', PZ.r], ['L', PZ.l]]) { const h = PZ.h[s], f = h ? PZ.A.wrist[`${a}_${s}_fore`] : PZ.A[`${a}_${s}_fore`];
    const foreIm = () => { if (f) { const im = skin15(P, f, sk, true); im && x.drawImage(im, 0, 0); } };
    const handIm = () => { if (h) { const hi = skin15(P, J.arms.handPath.replace('{a}', a).replace('{s}', s).replace('{h}', h), sk, true), d = PZ.A.handOffset?.[`${a}_${s}`] || [0, 0]; hi && x.drawImage(hi, d[0], d[1]); } };   // えらんだ手（共通の手）を、手首のうでの先に
    if (h && PZ.A.sleeveOverHand) { handIm(); foreIm(); } else { foreIm(); handIm(); } }   // 長そで（arms.sleeveOverHand）は、そで口が手首の上（手を先に）。2026-11-27 くりた   // うでのポーズ：上げる・むねの前のうでの、前髪より前の所（前髪・顔より前）
  return c;
}
