// 実写の記録：カメラで撮った1枚（と、撮った日時の入った写真）を、アプリの中（IndexedDB）にためる（design/ゲームの構成.md の K-13・K-14・K-16）。
//   写真は、スマホの外に送らない。ブラウザのデータを消すと、ここの写真も消える。いまの「記録の書き出し」には入らない。
//   本番とデバッグ（?debug）は、別の入れ物にためる（本当の旅の記録を汚さない）。
//
//   入れ物は2つ（一覧を出すときに、大きい絵まで読まないように分ける）
//     meta：1枚ごとの記録と、一覧用の小さい絵（thumb）
//       { id, v, at, src（'live'＝アプリのカメラ、'pick'＝入れた写真、'app'＝カメラアプリ）, w, h, thumb, thumbType, tw, th,
//         placeId（名所の中で撮ったとき。外は null）, timeReal, weather, weatherSrc, season, tagged（位置と空を確かめおわったか）,
//         st（推しの置き方：x・y・size・r・pose15・face・tilt・fit・c・auto）, look（この1枚の見た目）, facing, ai: { used, kind },
//         style（写真の見た目：'plain'＝そのまま）, mood（雰囲気：'none'＝なし） }
//     img ：{ id, view（見られる大きさにした1枚。JPEG）, raw（推しを置く前の写真。色づけ前。JPEG）, type }
//   絵は ArrayBuffer で入れる（Blob のままだと、iPhone やアプリの中のブラウザで入らないことがあるため）。
//   奥行きの地図そのものは、ためない（大きいので）。置き直すときは、raw から AI で当てなおす。
import { mode } from './store.js';
import { PLACES, seasonOf } from './places.js';
import { locate, here, current, distance } from './geo.js';
import { skyAt, timeAt } from './conditions.js';

const NAME = () => `tabiquest-jissha-${mode()}`;
let dbP = null;
function open() {
  return dbP || (dbP = new Promise((ok, ng) => {
    let rq; try { rq = indexedDB.open(NAME(), 1); } catch (e) { return ng(e); }
    rq.onupgradeneeded = () => { const db = rq.result; if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'id' }); if (!db.objectStoreNames.contains('img')) db.createObjectStore('img', { keyPath: 'id' }); };
    rq.onsuccess = () => { const db = rq.result; db.onversionchange = () => { db.close(); dbP = null; }; db.onclose = () => { dbP = null; }; ok(db); };   // 切れたら、次に使うときにひらきなおす
    rq.onerror = () => ng(rq.error || new Error('IndexedDB がひらけません'));
    rq.onblocked = () => ng(new Error('IndexedDB がひらけません（ほかのタブが使っています）'));
  }).catch(e => { dbP = null; throw e; }));
}
// 1回の書きこみ・読みこみ。fn(それぞれの入れ物) の中で頼んだことが、ぜんぶ終わったら返る
async function tx(names, rw, fn, again = true) {
  const db = await open(); let t;
  try { t = db.transaction(names, rw ? 'readwrite' : 'readonly'); }
  catch (e) { dbP = null; if (again) return tx(names, rw, fn, false); throw e; }   // 切れた接続をつかんでいた（スマホで長く裏に置いたあとなど）：ひらきなおして、1回だけやりなおす
  return new Promise((ok, ng) => {
    let out; t.oncomplete = () => ok(out); t.onerror = t.onabort = () => ng(t.error || new Error('IndexedDB の書きこみに失敗しました'));
    out = fn(...names.map(n => t.objectStore(n)));
  });
}

// 1枚をためる。meta：上の形（id はここでつける）。thumb・view・raw：Blob。戻り値：ためた記録（meta）
export async function addShot(meta, { thumb, view, raw }) {
  const at = meta.at || new Date().toISOString(), id = `j${Date.parse(at).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const [tb, vb, rb] = await Promise.all([thumb.arrayBuffer(), view.arrayBuffer(), raw ? raw.arrayBuffer() : null]);
  const m = { ...meta, id, v: 1, at, thumb: tb, thumbType: thumb.type || 'image/jpeg' };
  await tx(['meta', 'img'], true, (ms, is) => { ms.put(m); is.put({ id, view: vb, raw: rb, type: view.type || 'image/jpeg' }); });
  return m;
}
// ためた実写の一覧（新しい順）。小さい絵つき
export async function listShots() {
  let list = []; await tx(['meta'], false, ms => { const rq = ms.getAll(); rq.onsuccess = () => { list = rq.result || []; }; });
  return list.sort((a, z) => (a.at < z.at ? 1 : -1));
}
// 1枚の大きい絵：{ view, raw, type }（ArrayBuffer）。なければ null
export async function shotImages(id) {
  let r = null; await tx(['img'], false, is => { const rq = is.get(id); rq.onsuccess = () => { r = rq.result || null; }; });
  return r;
}
// 記録の一部を書きかえる（あとから札が分かったときなど）
export async function updateShot(id, patch) {
  await tx(['meta'], true, ms => { const rq = ms.get(id); rq.onsuccess = () => { if (rq.result) ms.put({ ...rq.result, ...patch }); }; });
}
export async function deleteShot(id) { await tx(['meta', 'img'], true, (ms, is) => { ms.delete(id); is.delete(id); }); }
// ArrayBuffer の絵を、<img> で出せる住所にする（使いおわったら URL.revokeObjectURL）
export const bufUrl = (buf, type = 'image/jpeg') => URL.createObjectURL(new Blob([buf], { type }));

// スマホに出す（共有できれば共有、できなければダウンロード。いまの撮影と同じ）。戻り値：出せたか（共有をやめたら false）
export async function toPhone(blob, name, title = '実写') {
  const file = new File([blob], name, { type: blob.type || 'image/jpeg' });
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title }); return true; } catch (e) { if (e.name === 'AbortError') return false; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return true;
}
// スマホに出すときのファイルの名前（撮った日時）
export const shotName = at => { const t = new Date(at), z = n => String(n).padStart(2, '0'); return `tabiquest-jissha-${t.getFullYear()}${z(t.getMonth() + 1)}${z(t.getDate())}-${z(t.getHours())}${z(t.getMinutes())}${z(t.getSeconds())}.jpg`; };

// ---- 札（K-14）：アプリが確かめた物だけをのせる。名所＝GPS、日付と時間帯＝時計、空＝天気。ポイントは出さない ----
// 位置を取るのは、「実写」の入口を押したときの1回だけ。取れなければ、名所の外としてあつかう。
//   戻り値：{ placeId（名所の中にいれば、いちばん近い名所。いなければ null）, sun, weather, weatherSrc }
//   天気は、到着のときと同じく、だいたいの位置（約1km）を Open-Meteo に送って調べる（写真は送らない）
export async function whereNow() {
  let pos = current();                                   // デバッグ版で場所を上書きしているときは、その場所
  if (!pos?.fake) { const h = await locate(); pos = h.error ? null : h.pos; }
  let placeId = null;
  if (pos) {
    let best = Infinity;
    for (const p of PLACES) { const d = distance(pos, p); if (d <= p.radius + Math.min(pos.acc || 0, 100) && d < best) { best = d; placeId = p.id; } }
  }
  const sky = await skyAt(pos);
  return { placeId, ...sky };
}
// 撮ったとき（at）の札。w：whereNow の答え（まだ分からない・取れなかったときは null）
export function tagOf(w, at = new Date()) {
  return { placeId: w?.placeId ?? null, timeReal: timeAt(at, w?.sun || null), weather: w?.weather || 'unknown', weatherSrc: w?.weatherSrc || 'none', season: seasonOf(at), tagged: !!w };
}

// ---- 写真に入っている撮影の日時（2026-12-02 くりた：カメラアプリで撮った1枚は「日付のメタ情報があれば入れてもよい」、「写真を入れる」の写真も「日付があれば入れる」） ----
// JPEG の Exif の「撮った日時」（DateTimeOriginal。なければ DateTimeDigitized）を読む。なければ null。
//   写真の中の時刻には時間帯が入っていないことが多いので、このスマホの時間帯の時刻として読む。写真は、スマホの中で読むだけ
export async function photoDate(file) {
  try {
    const v = new DataView(await file.slice(0, 262144).arrayBuffer());   // Exif は、ファイルのはじめのほうにある
    if (v.byteLength < 4 || v.getUint16(0) !== 0xFFD8) return null;
    for (let o = 2; o + 4 <= v.byteLength;) {
      const mk = v.getUint16(o), len = v.getUint16(o + 2);
      if ((mk & 0xFF00) !== 0xFF00 || mk === 0xFFDA) break;   // 絵の中身がはじまったら、おわり
      if (mk === 0xFFE1 && o + 10 <= v.byteLength && v.getUint32(o + 4) === 0x45786966 && v.getUint16(o + 8) === 0) return exifDate(v, o + 10, Math.min(v.byteLength, o + 2 + len));
      o += 2 + len;
    }
  } catch (e) { /* 読めなければ、日付なし */ }
  return null;
}
function exifDate(v, t, end) {   // t：Exif の中身（TIFF）のはじまり
  const le = v.getUint16(t) === 0x4949, u16 = p => v.getUint16(p, le), u32 = p => v.getUint32(p, le);
  if (u16(t + 2) !== 42) return null;
  const find = (ifd, tag) => { if (ifd + 2 > end) return null; const n = u16(ifd); for (let i = 0; i < n; i++) { const e = ifd + 2 + i * 12; if (e + 12 > end) return null; if (u16(e) === tag) return e; } return null; };
  const ex = find(t + u32(t + 4), 0x8769); if (ex == null) return null;
  const sub = t + u32(ex + 8), e = find(sub, 0x9003) ?? find(sub, 0x9004); if (e == null) return null;
  const n = u32(e + 4), p = n <= 4 ? e + 8 : t + u32(e + 8); let s = '';
  for (let i = 0; i < n && p + i < end; i++) { const c = v.getUint8(p + i); if (!c) break; s += String.fromCharCode(c); }
  const m = s.match(/^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):(\d{2})/); if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]);
  return isNaN(d) || d.getFullYear() < 2000 || d.getTime() > Date.now() + 864e5 ? null : d;   // ありえない日付（時計が合っていないカメラなど）は、日付なしとしてあつかう
}
