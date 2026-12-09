// お店のチェックイン（design/ゲームの構成.md の K-33。2026-12-10 くりた「マップ共有で一度試しに使うね」）：Google マップから店を入れる。
//   API は使わない（お金0・登録0・キー0）。店の名前は、本人が貼った文から読む＝本人の入力として残す。
//   ・近くの店を Google マップで開く：Maps URLs の検索（https://developers.google.com/maps/documentation/urls）。
//     場所を入れないと、押した人の近くでさがしてくれる。アンドロイド版では、外の住所は Google マップのアプリに渡る（Capacitor）
//   ・Google マップの「共有」→「コピー」した文を貼ると、店の名前・住所・リンクを読みとる。スマホの中で読むだけで、どこにも送らない
//     リンクだけ（maps.app.goo.gl の短いリンク）のときは、名前はわからない（短いリンクの先を読むには、外に問い合わせが要るので、しない）

const KIND_Q = { izakaya: '居酒屋', bar: 'バー', food: 'レストラン', cafe: 'カフェ', other: 'お店' };
export const searchWord = kind => KIND_Q[kind] || 'お店';
export const searchUrl = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// http(s) のリンクだけ通す（ほかの形は、記録にもボタンにも入れない）
export function safeUrl(u) { try { const x = new URL(String(u || '').trim()); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } }
// Google マップのリンクか（ボタンの文を「Google マップで開く」にするか「リンクを開く」にするか）
export function isMapsUrl(u) {
  try {
    const x = new URL(u), h = x.hostname.toLowerCase();
    if (h === 'maps.app.goo.gl') return true;
    if (h === 'goo.gl') return x.pathname.startsWith('/maps');
    if (/^maps\.google\./.test(h)) return true;
    return /^(www\.)?google\.[a-z.]+$/.test(h) && x.pathname.startsWith('/maps');
  } catch { return false; }
}

const PREF = '(北海道|東京都|京都府|大阪府|(青森|岩手|宮城|秋田|山形|福島|茨城|栃木|群馬|埼玉|千葉|神奈川|新潟|富山|石川|福井|山梨|長野|岐阜|静岡|愛知|三重|滋賀|兵庫|奈良|和歌山|鳥取|島根|岡山|広島|山口|徳島|香川|愛媛|高知|福岡|佐賀|長崎|熊本|大分|宮崎|鹿児島|沖縄)県)';
const RE_ADDR = new RegExp(`^(日本[、,]\\s*)?(〒\\s*\\d{3}-?\\d{4}\\s*)?${PREF}`);
const isAddr = s => /〒\s*\d{3}[-‐－ー]?\d{4}/.test(s) || RE_ADDR.test(s) || (/Japan$/i.test(s) && /\d/.test(s));
// 店の名前でも住所でもない行（星の数・クチコミの数・営業中・「Google マップで見る」など）
const isNoise = s => /[★☆]/.test(s) || /^[\d.,]+\s*([(（·]|$)/.test(s) || /^[(（]?\d[\d,]*[)）]?$/.test(s)
  || /クチコミ|件の評価|営業中|営業時間外|まもなく(営業|閉店)|閉店|^(Google\s*マップ|Google\s*Maps)/i.test(s);
const cleanAddr = s => s.replace(/^日本[、,]\s*/, '').trim();
const COORD = /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/;

// 「〒882-0815 宮崎県延岡市柳沢町１丁目４−１ 地鶏ももやき専門（炭火焼） 鳥の屋」のように、住所と名前がつながった文を分ける
//   （2026-12-10、くりたのスマホの Google マップの「コピー」は短いリンクだけで、そのリンクの行き先がこの形だった）。
//   はじめの「〒」と、住所らしいかたまり（都道府県ではじまる・番地の数字や丁目・〇F）を住所に、のこりを名前にする
const ADDR_TAIL = /^([0-9０-９]+[-−‐－ー]?)+([0-9０-９]+)?$|^[0-9０-９]+[FＦ階]$|丁目|番地/;
export function splitPlace(text) {
  const t = String(text || '').trim().split(/\s+/).filter(Boolean); let i = 0;
  if (/^〒?\s*\d{3}-?\d{4}$/.test(t[0] || '') || /^〒$/.test(t[0] || '')) i++;
  if (i < t.length && RE_ADDR.test(t[i])) { i++; while (i < t.length - 1 && ADDR_TAIL.test(t[i])) i++; }
  else if (i === 0) return { name: t.join(' '), addr: '' };
  return { name: t.slice(i).join(' '), addr: cleanAddr(t.slice(0, i).join(' ')) };
}
// 長いリンクの中にある店の名前と住所（/maps/place/<名前>/… や ?q=<名前>）。なければ ''
function placeInUrl(u) {
  try {
    const x = new URL(u);
    const m = x.pathname.match(/\/maps\/place\/([^/]+)/);
    if (m) { const n = decodeURIComponent(m[1].replace(/\+/g, ' ')).trim(); if (n && !COORD.test(n) && !n.startsWith('@')) return splitPlace(n); }
    const q = (x.searchParams.get('query') || x.searchParams.get('q') || '').trim();
    if (q && !COORD.test(q) && !/^place_id:/.test(q)) return splitPlace(q);
  } catch { /* 読めないリンク */ }
  return { name: '', addr: '' };
}
// 短いリンク（maps.app.goo.gl・goo.gl/maps）か。短いリンクだけでは、店の名前はわからない
export const isShortMaps = u => { try { const h = new URL(u).hostname; return h === 'maps.app.goo.gl' || h === 'goo.gl'; } catch { return false; } };
// 短いリンクの行き先（長いリンク）を読めるか：アンドロイド版のアプリの中だけ（Capacitor のネイティブの HTTP を使う。お金0・API なし）。
//   ブラウザでは、よそのサイトの行き先は読めない（CORS）ので、店の名前は手で打つ
const capNative = () => { const c = globalThis.Capacitor; return c && typeof c.nativePromise === 'function' && c.getPlatform?.() === 'android' ? c : null; };
export const canExpandShort = () => !!capNative();
// 短いリンクの行き先を読む（2026-12-10 くりたのスマホの「コピー」は短いリンクだけ。行き先の長いリンクに「〒・住所・店の名前」が入っている）。
//   行き先へは進まず、返事の Location だけを読む（3回まで）。読めなければ ''
export async function expandShort(u, ms = 6000) {
  const cap = capNative(); if (!cap || !isShortMaps(u)) return '';
  let cur = u;
  for (let hop = 0; hop < 3; hop++) {
    const r = await Promise.race([
      cap.nativePromise('CapacitorHttp', 'request', { url: cur, method: 'GET', headers: {}, params: {}, disableRedirects: true, connectTimeout: ms, readTimeout: ms }),
      new Promise((_, no) => setTimeout(() => no(new Error('時間切れ')), ms + 500)),
    ]);
    const hd = r?.headers || {}, k = Object.keys(hd).find(x => x && x.toLowerCase() === 'location');
    if (!k) return '';
    let next; try { next = safeUrl(new URL(String(hd[k]).split(',')[0].trim(), cur).href); } catch { return ''; }
    if (!next || !isMapsUrl(next)) return '';
    if (!isShortMaps(next)) return next;
    cur = next;
  }
  return '';
}

// 貼った文を読む。戻り値：{ name, addr, url, maps（Google マップのリンクか） }。読めた物がなければ、それぞれ ''
export function parseShare(text) {
  const t = String(text || '').replace(/\r/g, '').trim();
  const urls = (t.match(/https?:\/\/[\x21-\x7e]+/g) || []).map(u => safeUrl(u.replace(/[)\]}>.,;:!?'"]+$/, ''))).filter(Boolean);
  const url = urls.find(isMapsUrl) || urls[0] || '';
  let rest = t; for (const u of t.match(/https?:\/\/[\x21-\x7e]+/g) || []) rest = rest.replace(u, '\n');
  // 1行に「名前 · 住所」のように並んでいるときは、分けて読む（日本語の「・」は、店の名前に入っていることがあるので分けない）
  const lines = rest.split(/\n|\s·\s/).map(s => s.trim()).filter(Boolean);
  let name = '', addr = '';
  for (const s0 of lines) {
    const q = s0.match(/[「『](.+?)[」』]/), s = /Google/i.test(s0) && q ? q[1].trim() : s0;   // 「〇〇」を Google マップで見る、のような行は「」の中
    if (!addr && isAddr(s)) { addr = cleanAddr(s); continue; }
    if (isNoise(s) || isAddr(s)) continue;
    if (!name) name = s;
  }
  if (url && (!name || !addr)) { const p = placeInUrl(url); name ||= p.name; addr ||= p.addr; }
  return { name: name.slice(0, 60), addr: addr.slice(0, 120), url, maps: !!url && isMapsUrl(url) };
}
