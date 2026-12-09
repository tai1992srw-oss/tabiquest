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

// 長いリンクの中にある店の名前（/maps/place/<名前>/… や ?q=<名前>）。なければ ''
function nameInUrl(u) {
  try {
    const x = new URL(u);
    const m = x.pathname.match(/\/maps\/place\/([^/]+)/);
    if (m) { const n = decodeURIComponent(m[1].replace(/\+/g, ' ')).trim(); if (n && !COORD.test(n) && !n.startsWith('@')) return n; }
    const q = (x.searchParams.get('query') || x.searchParams.get('q') || '').trim();
    if (q && !COORD.test(q) && !/^place_id:/.test(q)) return q;
  } catch { /* 読めないリンク */ }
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
  if (!name && url) name = nameInUrl(url);
  return { name: name.slice(0, 60), addr: addr.slice(0, 120), url, maps: !!url && isMapsUrl(url) };
}
