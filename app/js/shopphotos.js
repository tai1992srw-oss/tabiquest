// お店の写真（design/ゲームの構成.md の K-33。2026-12-10 くりた：ボードの「A 表紙 ＋ 4まい」に「作ってよいよ」）：
//   お店のチェックインに入れた写真を、アプリの中（IndexedDB）にためる。localStorage には入れない（大きいので）。
//   写真は、スマホの外に送らない。いまの「記録の書き出し」には入らない（実写と同じ）。ブラウザのデータを消すと、ここの写真も消える。
//   本番とデバッグ（?debug）は、別の入れ物にためる。実写（js/shots.js）とも別の入れ物。
//
//   入れ物は2つ（一覧や旅の記録の札を出すときに、大きい絵まで読まないように分ける）
//     meta：{ id, shopId, at, src（'pick'＝スマホの写真・カメラ、'shot'＝実写からえらんだ写し）, w, h, thumb, thumbType, tw, th }
//     img ：{ id, view（大きく見る1まい。JPEG）, type }
//   どの写真が、どの店の何まい目かは、店の記録（book.shops の photos：[id…]。js/store.js）がもつ。
//   絵は ArrayBuffer で入れる（Blob のままだと、iPhone やアプリの中のブラウザで入らないことがあるため。実写と同じ）。
import { mode } from './store.js';

export const SHOP_PHOTO_MAX = 4;            // 1けんに4まいまで（くりたがボードでえらんだ）
const VIEW_MAX = 1600, THUMB_MAX = 320;     // 大きい絵は長い辺 1600、札と一覧の小さい絵は 320（札は 84px の幅。3倍の画面でもぼけない大きさ）

const NAME = () => `tabiquest-shopphoto-${mode()}`;
let dbP = null, dbName = '';
function open() {
  if (dbP && dbName === NAME()) return dbP;
  dbName = NAME();
  return (dbP = new Promise((ok, ng) => {
    let rq; try { rq = indexedDB.open(dbName, 1); } catch (e) { return ng(e); }
    rq.onupgradeneeded = () => { const db = rq.result; if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'id' }); if (!db.objectStoreNames.contains('img')) db.createObjectStore('img', { keyPath: 'id' }); };
    rq.onsuccess = () => { const db = rq.result; db.onversionchange = () => { db.close(); dbP = null; }; db.onclose = () => { dbP = null; }; ok(db); };
    rq.onerror = () => ng(rq.error || new Error('IndexedDB がひらけません'));
    rq.onblocked = () => ng(new Error('IndexedDB がひらけません（ほかのタブが使っています）'));
  }).catch(e => { dbP = null; throw e; }));
}
// 1回の書きこみ・読みこみ。fn(それぞれの入れ物) の中で頼んだことが、ぜんぶ終わったら返る
async function tx(names, rw, fn, again = true) {
  const db = await open(); let t;
  try { t = db.transaction(names, rw ? 'readwrite' : 'readonly'); }
  catch (e) { dbP = null; if (again) return tx(names, rw, fn, false); throw e; }   // 切れた接続をつかんでいた：ひらきなおして、1回だけやりなおす
  return new Promise((ok, ng) => {
    let out; t.oncomplete = () => ok(out); t.onerror = t.onabort = () => ng(t.error || new Error('IndexedDB の書きこみに失敗しました'));
    out = fn(...names.map(n => t.objectStore(n)));
  });
}

// 写真（File・Blob）を読む（向きは、ブラウザが写真の情報を見て直す）
async function loadImage(blob) {
  const url = URL.createObjectURL(blob), img = new Image();
  try { await new Promise((ok, ng) => { img.onload = ok; img.onerror = () => ng(new Error('この写真は開けませんでした')); img.src = url; }); }
  finally { setTimeout(() => URL.revokeObjectURL(url), 5000); }
  return img;
}
// ためる大きさにちぢめる。戻り値：{ view, thumb（どちらも JPEG の Blob）, w, h, tw, th }
export async function shrinkPhoto(blob) {
  const img = await loadImage(blob), W = img.naturalWidth, H = img.naturalHeight;
  if (!W || !H) throw new Error('この写真は開けませんでした');
  const draw = (max, q) => new Promise(res => {
    const k = Math.min(1, max / Math.max(W, H)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(W * k)); c.height = Math.max(1, Math.round(H * k));
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);   // すけている絵（スクショなど）は白の上に
    g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height);
    c.toBlob(b => res({ b, w: c.width, h: c.height }), 'image/jpeg', q);
  });
  const v = await draw(VIEW_MAX, 0.86), t = await draw(THUMB_MAX, 0.8);
  if (!v.b || !t.b) throw new Error('写真を小さくできませんでした');
  return { view: v.b, thumb: t.b, w: v.w, h: v.h, tw: t.w, th: t.h };
}

// 1まいためる。p：shrinkPhoto の答え。戻り値：ためた記録（meta）
export async function addShopPhoto(shopId, p, src = 'pick') {
  const id = `sp${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const [tb, vb] = await Promise.all([p.thumb.arrayBuffer(), p.view.arrayBuffer()]);
  const m = { id, shopId, at: new Date().toISOString(), src, w: p.w, h: p.h, thumb: tb, thumbType: p.thumb.type || 'image/jpeg', tw: p.tw, th: p.th };
  await tx(['meta', 'img'], true, (ms, is) => { ms.put(m); is.put({ id, view: vb, type: p.view.type || 'image/jpeg' }); });
  return m;
}
// いくつかの写真の記録（小さい絵つき）。戻り値：Map(id → meta)。ない物は入らない
export async function shopPhotoMetas(ids) {
  const out = new Map(); if (!ids?.length) return out;
  await tx(['meta'], false, ms => { for (const id of ids) { const rq = ms.get(id); rq.onsuccess = () => { if (rq.result) out.set(id, rq.result); }; } });
  return out;
}
// 1まいの大きい絵：{ view（ArrayBuffer）, type }。なければ null
export async function shopPhotoView(id) {
  let r = null; await tx(['img'], false, is => { const rq = is.get(id); rq.onsuccess = () => { r = rq.result || null; }; });
  return r;
}
export async function deleteShopPhotos(ids) {
  if (!ids?.length) return;
  await tx(['meta', 'img'], true, (ms, is) => { for (const id of ids) { ms.delete(id); is.delete(id); } });
}
