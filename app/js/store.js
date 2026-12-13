// 記録の保存（端末の中）。本番とデバッグは別の場所に保存し、本当の旅の記録を汚さない
// v2：カードは「到着ごとに撮る1枚」。そのときの時間帯・天気・季節・日時・位置を固定して持つ
// デバッグ版：アドレスの最後に ?debug を付けて開いたときだけ（例：…/tabiquest/?debug）。ふつうに開いた通常版には、デバッグの物は何も出ない
//   記録（カード・ポイント）も設定（お着替え・時間帯の上書きなど）も、通常版とは別の場所に保存する。おたがいに影響しない
import { PLACES } from './places.js';
export const DEBUG = new URLSearchParams(location.search).has('debug') || new URLSearchParams(location.search).has('debug2');   // ?debug2（デバッグ2版：新しい頭身の素体のためし）も、デバッグ用の記録を使う
const KEY = { real: 'tabiquest:real:v1', debug: 'tabiquest:debug:v1', settings: DEBUG ? 'tabiquest:settings:debug:v1' : 'tabiquest:settings:v1' };
const POINTS = { first: 300, revisit: 10 };
export const VERSION_DATA = 2;

const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
// 保存できたら true。いっぱいで入らないなど、保存できなかったら false（2026-12-14 くりた「保存のあやうい所」。前は失敗をだまって捨てていた）
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const empty = () => ({ v: VERSION_DATA, cards: [], items: {}, points: 0, seq: {}, goals: {}, shops: [] });

// v1（名所ごとに visits と variants を持つ形）から v2 へ移す
export function migrate(b) {
  if (!b || typeof b !== 'object') return empty();
  if (b.v === VERSION_DATA && Array.isArray(b.cards)) return Object.assign(empty(), b);
  const out = empty(); out.items = b.items || {}; out.points = b.points || 0;
  for (const [placeId, c] of Object.entries(b.cards || {})) {
    const visits = (c.visits && c.visits.length) ? c.visits : (c.variants || []).map(x => ({ at: x.at || c.first, time: x.time, weather: x.weather, season: x.season }));
    visits.sort((a, z) => (a.at < z.at ? -1 : 1)).forEach(x => {
      const n = (out.seq[placeId] || 0) + 1; out.seq[placeId] = n;
      out.cards.push({ id: `${placeId}-${n}`, placeId, n, at: x.at || c.first, time: x.time || 'evening', timeReal: x.time || null, weather: x.weather || 'clear', weatherSrc: 'v1', season: x.season || null, lat: x.lat ?? null, lng: x.lng ?? null, pose: null, friends: [] });
    });
  }
  return out;
}

// デバッグ版をはじめて開いたときは、通常版の設定を写してはじめる
export const settings = Object.assign({ loc: 'none', time: 'auto', weather: 'auto', season: 'auto' }, read(KEY.settings) || (DEBUG ? read('tabiquest:settings:v1') : null) || {});
if (!DEBUG) Object.assign(settings, { loc: 'none', time: 'auto', weather: 'auto', season: 'auto' });   // 通常版では、場所・時間帯・天気・季節の上書きは使わない
export const saveSettings = () => write(KEY.settings, settings);

const books = { real: migrate(read(KEY.real)), debug: migrate(read(KEY.debug)) };
// 前の「○○のおみやげ（仮）」（'<名所>-omiyage' など）を、到着ボーナスの品（'r_<名所>'）に読みかえる（2026-12-02）
for (const b of Object.values(books)) for (const p of PLACES) { const o = p.item.oldId; if (o && o !== p.item.id && b.items[o]) { b.items[p.item.id] = (b.items[p.item.id] || 0) + b.items[o]; delete b.items[o]; } }
// お着替え（キャラの見た目）：ホームで決めたものが「ふだんの見た目」（settings.charaColors など）。カードには、できたときの見た目を look として残す
//   look：{ colors: { skin, cloth, eye, hair } }（髪型・衣装が入ったら、ここに足す）。前に作ったカードには、いまの見た目を1回だけ写して、これ以上変わらないようにする
//   hair：髪型の番号（'' ＝ 元のごく短い髪）、outfit：衣装の番号（'' ＝ 元のインナー）。charaparts.js
export const defaultLook = () => JSON.parse(JSON.stringify(settings.chara2 || {}));   // ふだんの見た目（新しいキャラ。chara2.js の look。まだ決めていなければ空＝はじめの見た目）
for (const b of Object.values(books)) for (const c of b.cards) if (!c.look) c.look = defaultLook();
write(KEY.real, books.real); write(KEY.debug, books.debug);
export const mode = () => (DEBUG ? 'debug' : 'real');
export const hasItem = (id, m = mode()) => !!books[m].items[id];   // 持ち物にあるか（到着ボーナスの品など）
export const book = (m = mode()) => books[m];
// 記録（カード・お店・ポイント）の保存。できなかったら、画面で知らせる（main.js が onSaveFail で知らせの出し方を入れる）。quiet：呼んだ側が自分で知らせるとき
//   savedOk()：いちばん最後の保存ができたか（「残しました」の知らせを出す前に見る）
let failCb = null, lastOk = true;
export const onSaveFail = f => { failCb = f; };
export const savedOk = () => lastOk;
const save = (m, quiet) => { lastOk = write(KEY[m], books[m]); if (!lastOk && !quiet) failCb?.(); return lastOk; };
// ほかのファイルで記録を書きかえたあとに呼ぶ（ログインボーナスなど）
export const saveBook = (m = mode()) => save(m);

const dayKey = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export const cardsOf = (placeId, m = mode()) => books[m].cards.filter(c => c.placeId === placeId).sort((a, z) => z.n - a.n);
export const cardById = (id, m = mode()) => books[m].cards.find(c => c.id === id);
// お気に入り：名所ごとに1枚だけ（card.fav）。その名所の「いちばん上」に出すカード（図鑑・名所のページ・一覧の絵）。なければ、いちばん新しいカード
//   shown：お気に入りを先頭にした並び（のこりは新しい順）。cover：いちばん上に出す1枚
export const shown = (placeId, m = mode()) => { const cs = cardsOf(placeId, m), f = cs.find(c => c.fav); return f ? [f, ...cs.filter(c => c !== f)] : cs; };
export const cover = (placeId, m = mode()) => shown(placeId, m)[0] || null;
export function setFav(cardId, on, m = mode()) {
  const c = books[m].cards.find(x => x.id === cardId); if (!c) return false;
  for (const x of books[m].cards) if (x.placeId === c.placeId) delete x.fav;
  if (on) c.fav = true; save(m); return true;
}
export const visited = (placeId, m = mode()) => books[m].cards.some(c => c.placeId === placeId);

// 到着を記録して、新しいカードを1枚つくる。v：時間帯・天気・季節・位置
export function arrive(place, v, m = mode()) {
  const b = books[m], now = new Date(), at = now.toISOString();
  const before = b.cards.filter(c => c.placeId === place.id), first = !before.length;
  let points = 0, item = null;
  if (first) { points = POINTS.first; item = place.item; b.items[item.id] = (b.items[item.id] || 0) + 1; }
  else if (!before.some(c => dayKey(new Date(c.at)) === dayKey(now))) points = POINTS.revisit;
  const n = (b.seq[place.id] || 0) + 1; b.seq[place.id] = n;
  const card = { id: `${place.id}-${n}`, placeId: place.id, n, at, time: v.time, timeReal: v.timeReal ?? v.time, weather: v.weather, weatherSrc: v.weatherSrc || null, season: v.season,
    lat: v.lat ?? null, lng: v.lng ?? null, pose: null, friends: [], look: defaultLook() };
  if (v.temp != null) card.temp = Math.round(v.temp * 10) / 10;   // 気温（℃）。わからないときは入れない
  b.cards.push(card); b.points += points; const saved = save(m);   // saved：端末に保存できたか（できなかったら、到着の演出のあとにもう一度知らせる）
  return { first, count: before.length + 1, points, item, card, saved };
}

// 撮影で決めたキャラの置き場所・明るさ・ポーズを、カードに残す（{ x, y, light, pose }。null で元に戻す）
//   look を渡すと、その撮影のお着替え（このカードだけの見た目）も残す
export function setPhoto(cardId, photo, look, m = mode()) {
  const c = books[m].cards.find(x => x.id === cardId); if (!c) return false;
  c.photo = photo; if (look) c.look = look; return save(m);   // 保存できなかったら false（知らせは save が出す）
}

// デコ（K-34、2026-12-10）：カードをチェキにして飾ったもの。元のカードはそのままで、デコだけ別に残す。null や空ならデコを消す（ふつうのカードにもどる）
export function setDeco(cardId, deco, m = mode()) {
  const c = books[m].cards.find(x => x.id === cardId); if (!c) return false;
  const had = 'deco' in c, old = c.deco;
  if (deco) c.deco = deco; else delete c.deco;
  if (save(m, true)) return true;
  if (had) c.deco = old; else delete c.deco; return false;   // 保存できなかった：前のデコにもどす（画面と、端末に残っている物をそろえる）。知らせはデコの画面が出す
}
// 前のカードの気温を、あとから調べて入れる（デコの「気温」のシール）
export function setTemp(cardId, temp, m = mode()) {
  const c = books[m].cards.find(x => x.id === cardId); if (!c || temp == null) return false;
  c.temp = Math.round(temp * 10) / 10; save(m, true); return true;   // 気温は小さな おまけ。保存できなくても知らせない
}

// ---- お店の記録（2026-12-07。居酒屋などの、名所ではないお店。まずはかんたんな形：名前・種類・メモ・日時・位置・空） ----
//   book.shops：[{ id, at, name, kind, memo, lat, lng, acc, timeReal, weather, weatherSrc, addr, url }]。ポイントや持ち物は、まだ出さない
//   addr・url（2026-12-10、K-33）：Google マップの「共有」で貼った文から読んだ住所と、店のリンク（なければ ''）
//   photos（2026-12-10、K-33）：写真の id の並び（4まいまで。絵そのものは js/shopphotos.js の IndexedDB。1まい目が旅の記録の札の表紙）
export const SHOP_KINDS = [['izakaya', '居酒屋'], ['bar', 'バー'], ['food', 'ごはん'], ['cafe', 'カフェ'], ['other', 'そのほか']];
export const shopsOf = (m = mode()) => (books[m].shops ||= []);
export function addShop(v, m = mode()) {
  const s = { id: `shop-${Date.now().toString(36)}`, at: v.at || new Date().toISOString(), name: v.name, kind: v.kind || 'izakaya', memo: v.memo || '',
    lat: v.lat ?? null, lng: v.lng ?? null, acc: v.acc ?? null, timeReal: v.timeReal || null, weather: v.weather || 'unknown', weatherSrc: v.weatherSrc || 'none',
    addr: v.addr || '', url: v.url || '', photos: v.photos || [] };
  shopsOf(m).push(s); save(m); return s;
}
export function updateShop(id, patch, m = mode()) { const s = shopsOf(m).find(x => x.id === id); if (!s) return null; Object.assign(s, patch); save(m); return s; }
export function removeShop(id, m = mode()) { const b = books[m]; b.shops = shopsOf(m).filter(x => x.id !== id); save(m); }

// アチーブメントの達成を記録する（1回だけ）。ポイントも足す
export function markGoal(id, pts, m = mode()) {
  const b = books[m]; if (b.goals[id]) return false;
  b.goals[id] = new Date().toISOString(); b.points += pts; save(m); return true;
}

// ---- 書き出しと読み込み ----
export function exportBook(m = mode()) {
  return JSON.stringify({ app: 'tabiquest', kind: m, exportedAt: new Date().toISOString(), book: books[m] }, null, 1);
}
export function importBook(text, m = mode()) {
  const j = JSON.parse(text);
  if (!j || j.app !== 'tabiquest' || !j.book) throw new Error('タビクエの記録のファイルではありません');
  const b = migrate(j.book); if (!Array.isArray(b.cards)) throw new Error('記録の中身が読めません');
  const old = books[m]; books[m] = b;
  if (!save(m, true)) { books[m] = old; throw new Error('この端末に保存できませんでした（空きが足りないようです）'); }
  return { kind: j.kind, cards: b.cards.length };
}

// ---- デバッグ用：いつもデバッグの記録だけを書き換える ----
export const dbg = {
  grant(place, v) { return arrive(place, v, 'debug'); },
  removeCards(placeId) { books.debug.cards = books.debug.cards.filter(c => c.placeId !== placeId); save('debug'); },
  item(id, n) { const it = books.debug.items; it[id] = Math.max(0, (it[id] || 0) + n); if (!it[id]) delete it[id]; save('debug'); },
  points(n) { books.debug.points = n === null ? 0 : Math.max(0, books.debug.points + n); save('debug'); },
  reset() { books.debug = empty(); save('debug'); },
};

// ブラウザに「この記録は消さないで」と頼む
export async function persist() {
  try { if (navigator.storage?.persisted && await navigator.storage.persisted()) return true; return navigator.storage?.persist ? await navigator.storage.persist() : false; } catch (e) { return false; }
}
