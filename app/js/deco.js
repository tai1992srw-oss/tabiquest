// デコ（K-34、2026-12-10 くりた「チェキに落書きとかする感じ」「カードのほうがメインでデコりたい」「デコなんていつでも消せるでいい」）
//   カードをチェキ（instax mini：フィルム 54×86mm、写真の窓 46×62mm）にして、ペン・文字・旅のデータ・シールで飾る
//   ボードで決めた形（案A）：道具はいつも下（撮影の画面と同じ）。チェキの窓の中の写真は、指で動かす・2本指で大きさ（くりた「中の写真サイズもズームしたりいじれるといいね」）
//   元のカードはそのまま。デコは card.deco に別に残す（1つずつでも、ぜんぶでも消せる。ぜんぶ消すと、ふつうのカードにもどる）
//   card.deco = { v:1, crop:{ s, x, y }, items:[...] }
//     crop：窓の中の写真の大きさ（s：1＝カードのはば が 窓のはば）と、窓のまん中に来るカードの場所（x・y：0〜1）
//     items：下から順。位置と大きさは、チェキのはばを 1 とした数（たては 0〜86/54）。r は回転（ラジアン）
//       ペン    { t:'pen', pen:'n'|'o'|'m'|'e', c, w, p:[x,y,...]（1000倍の整数）}   ペンはいつもシールの下。けしゴムはペンだけ消す
//       文字    { t:'text', s, f, c, bg:'s'|'o'|'g'|'b'|'n', x, y, k, r }   k：文字の大きさ。bg：かげ・ふちどり・ネオン・帯・なし
//       データ  { t:'data', d, f, x, y, k, r }   d：date・time・place・weather・temp・all、f：形（たたくと変わる）
//       推しの顔 { t:'face', face, x, y, k, r }   k：はば
//       シール  { t:'st', id, x, y, k, r }   k：はば
//       らくがき { t:'ln', id, c, fl, s, x, y, k, r }   線だけの絵。c：線の色、fl：中をぬる、s：吹き出し・帯の中の字
//   シールの絵は Codex で描いた物（assets/deco/、design/deco-stickers/）。顔は、そのカードのキャラの表情の絵に白いふちをつけた物
//   ペンの線・文字・データの文字だけ、コードで描く（くりたの書く物と、記録のデータのため）
import { LABEL } from './places.js';
import { setDeco, setTemp } from './store.js';
import { snapshot } from './card.js';
import { loadParts, lookOf, lookReady, drawLook, facesOf } from './chara2.js';
import { esc, fmtDate, fmtTime, toast, icon } from './ui.js';

// ---- チェキの形 ----
const CW = 54, CH = 86;
export const RATIO = CH / CW;
const WX = 4 / CW, WY = 6.5 / CW, WW = 46 / CW, WH = 62 / CW;   // 写真の窓（チェキのはばを 1 とした数）
const RAD = 2 / CW;   // フィルムの角の丸み
const DEF_CROP = { s: 1, x: .5, y: .55 };   // はじめは、図鑑の小さな絵と同じくらい（キャラが入るよう少し下め）
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const rrect = (g, x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2)); else g.rect(x, y, w, h); };
const loadImg = src => new Promise((ok, ng) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ng; i.src = src; });

// 窓の中の写真の場所（チェキの数）。A：カードの たて÷よこ。はみ出さないように、まん中と大きさをおさえる
export function cropBox(crop, A) {
  const s = clamp(+crop?.s || 1, Math.max(1, WH / (WW * A)), 4), pw = WW * s, ph = pw * A;
  const hx = WW / 2 / pw, hy = WH / 2 / ph, x = clamp(crop?.x ?? DEF_CROP.x, hx, 1 - hx), y = clamp(crop?.y ?? DEF_CROP.y, hy, 1 - hy);
  return { s, x, y, l: WX + WW / 2 - x * pw, t: WY + WH / 2 - y * ph, w: pw, h: ph };
}
const plainCrop = c => !c || (Math.abs((c.s || 1) - 1) < .01 && Math.abs((c.x ?? .5) - DEF_CROP.x) < .005 && Math.abs((c.y ?? .55) - DEF_CROP.y) < .005);

// ---- ペン ----
export const PEN_COLORS = ['#2B2A4C', '#FFFDF8', '#ff8fb1', '#E2667A', '#ff9f43', '#FFD66B', '#7ed6a0', '#6ec6ff', '#8A6CE0'];
const PEN_W = [.006, .012, .022];   // 細・中・太
const PENS = [['n', 'ふつう'], ['o', 'ふちどり'], ['w', '2じゅう'], ['g', 'ネオン'], ['d', '点々'], ['r', 'にじ'], ['k', 'キラキラ'], ['s', 'スタンプ'], ['m', 'マーカー'], ['e', 'けしゴム']];
const STAMPS = ['heart_pink', 'star', 'sakura', 'onpu', 'clover', 'ashiato'];   // スタンプのペン（線にそってシールの絵がならぶ）
// 手ブレ補正（1€ フィルター：ゆっくりは強く・速いと弱く）。段階：なし・弱・中・強。min：Hz、beta：速さで弱める量、sig：はなしたあとのならし（px）
const STAB = [null, { min: 4, beta: .05, sig: 0 }, { min: 2, beta: .02, sig: 2 }, { min: .8, beta: .008, sig: 5 }], STAB_N = ['なし', '弱', '中', '強'];
function oneEuro(minCut, beta, dCut = 1) {
  let x, y, dx = 0, dy = 0, tp = null; const A = (fc, te) => 1 / (1 + 1 / (2 * Math.PI * fc * te));
  return (rx, ry, t) => {
    if (tp === null) { x = rx; y = ry; tp = t; return [x, y]; }
    const te = Math.max(t - tp, .001); tp = Math.max(tp, t); const ad = A(dCut, te);
    dx += ad * ((rx - x) / te - dx); dy += ad * ((ry - y) / te - dy);
    const a = A(minCut + beta * Math.hypot(dx, dy), te); x += a * (rx - x); y += a * (ry - y); return [x, y];
  };
}
// 線を h px ごとに打ち直す・はなしたあとのならし（両がわの点を使うので、おくれない。はしは動かさない）
function resample(P, h) {
  if (P.length < 2) return P.slice(); const out = [P[0]]; let acc = 0;
  for (let i = 1; i < P.length; i++) { let [ax, ay] = P[i - 1]; const [bx, by] = P[i]; let d = Math.hypot(bx - ax, by - ay);
    while (acc + d >= h) { const t = (h - acc) / d; ax += (bx - ax) * t; ay += (by - ay) * t; out.push([ax, ay]); d = Math.hypot(bx - ax, by - ay); acc = 0; }
    acc += d; }
  const L = P[P.length - 1], q = out[out.length - 1]; if (Math.hypot(L[0] - q[0], L[1] - q[1]) > h * .3) out.push(L); return out;
}
function afterSmooth(P, sig, h = 1) {
  const Q = resample(P, h), n = Q.length; if (!sig || n < 3) return P;
  const R = Math.ceil(3 * sig / h), out = [Q[0]];
  for (let i = 1; i < n - 1; i++) { const r = Math.min(R, i, n - 1 - i); let sx = 0, sy = 0, sw = 0;
    for (let k = -r; k <= r; k++) { const w = Math.exp(-((k * h) ** 2) / (2 * sig * sig)); sx += w * Q[i + k][0]; sy += w * Q[i + k][1]; sw += w; }
    out.push([sx / sw, sy / sw]); }
  out.push(Q[n - 1]); return out;
}
// 線の種（たね）からの乱数：見るたびに同じキラキラ・スタンプになる
const rnd = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
// 描いた形（中点の2次ベジェ）の上の点を、step px ごとに。[x, y, 向き]
function along(p, u, step) {
  const n = p.length >> 1, X = i => p[i * 2] / 1000 * u, Y = i => p[i * 2 + 1] / 1000 * u, pts = [];
  if (n === 1) return [[X(0), Y(0), 0]];
  let px = X(0), py = Y(0); pts.push([px, py]);
  const seg = (x0, y0, cx, cy, x1, y1) => { const L = Math.hypot(cx - x0, cy - y0) + Math.hypot(x1 - cx, y1 - cy), k = Math.max(2, Math.ceil(L / 2));
    for (let j = 1; j <= k; j++) { const t = j / k, m = 1 - t; pts.push([m * m * x0 + 2 * m * t * cx + t * t * x1, m * m * y0 + 2 * m * t * cy + t * t * y1]); } };
  for (let i = 1; i < n - 1; i++) { const ex = (X(i) + X(i + 1)) / 2, ey = (Y(i) + Y(i + 1)) / 2; seg(px, py, X(i), Y(i), ex, ey); px = ex; py = ey; }
  seg(px, py, (px + X(n - 1)) / 2, (py + Y(n - 1)) / 2, X(n - 1), Y(n - 1));
  const out = []; let acc = step;   // 最初の点にも置く
  for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], d = Math.hypot(bx - ax, by - ay), ang = Math.atan2(by - ay, bx - ax); let s0 = 0;
    while (acc + (d - s0) >= step) { s0 += step - acc; acc = 0; const t = s0 / (d || 1); out.push([ax + (bx - ax) * t, ay + (by - ay) * t, ang]); }
    acc += d - s0; }
  if (!out.length) out.push([pts[0][0], pts[0][1], 0]); return out;
}
const hexRgb = c => { const n = parseInt(String(c).slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const light = c => { const n = parseInt(String(c).slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) > 170; };
function strokePath(g, p, u) {
  const n = p.length >> 1, X = i => p[i * 2] / 1000 * u, Y = i => p[i * 2 + 1] / 1000 * u;
  g.beginPath(); g.moveTo(X(0), Y(0));
  if (n === 1) { g.lineTo(X(0) + .01, Y(0)); return; }
  for (let i = 1; i < n - 1; i++) g.quadraticCurveTo(X(i), Y(i), (X(i) + X(i + 1)) / 2, (Y(i) + Y(i + 1)) / 2);
  g.lineTo(X(n - 1), Y(n - 1));
}
function drawPen(g, it, u, env) {
  if (!it.p?.length) return;
  const w = (it.w || PEN_W[1]) * u, c = it.c || '#2B2A4C', P = it.pen; g.save(); g.lineCap = g.lineJoin = 'round';
  if (P === 'r') {   // にじ：線にそった長さで色がまわる（チェキのはばの半分で1しゅう）
    const q = along(it.p, u, Math.max(1.5, w * .3)); g.lineWidth = w * 1.3;
    for (let i = 1; i < q.length; i++) { g.strokeStyle = `hsl(${(i * Math.max(1.5, w * .3) / (u * .5) * 360) % 360},88%,70%)`; g.beginPath(); g.moveTo(q[i - 1][0], q[i - 1][1]); g.lineTo(q[i][0], q[i][1]); g.stroke(); }
    if (q.length === 1) { g.fillStyle = 'hsl(0,88%,70%)'; g.beginPath(); g.arc(q[0][0], q[0][1], w * .65, 0, 7); g.fill(); }
  } else if (P === 's') {   // スタンプ：線にそってシールの絵をならべる（足あとは進む向きへ）
    const im = env?.img.get(it.id || STAMPS[0]); if (im) { const R = rnd(it.s || 1), sz = w * 3.2 + u * .03, H = sz * im.height / im.width;
      const foot = it.id === 'ashiato';
      for (const [x, y, a] of along(it.p, u, foot ? H * 1.3 : sz * 1.12)) { const k = foot ? 1 : .85 + R() * .3;
        g.save(); g.translate(x, y); g.rotate(foot ? a + Math.PI / 2 : (R() - .5) * .7); g.imageSmoothingQuality = 'high'; g.drawImage(im, -sz * k / 2, -H * k / 2, sz * k, H * k); g.restore(); } }
  } else if (P === 'k') {   // キラキラ：小さな粒（えらんだ色を明るく・暗くゆらす）と、ときどき きらきらのシール
    const R = rnd(it.s || 1), [r0, g0, b0] = hexRgb(c), im = env?.img.get('kirakira'); let n = 0;
    for (const [x, y] of along(it.p, u, Math.max(1, w * .32))) {   // 粒は明るめ（暗くするのは少しだけ）
      for (let j = 0; j < 3; j++) { const a = R() * 6.283, d = Math.sqrt(R()) * w * 1.15, sz = w * (.13 + R() * .3), m = R() * .9 - .22, mix = v => Math.round(m > 0 ? v + (255 - v) * m : v * (1 + m));
        g.fillStyle = `rgb(${mix(r0)},${mix(g0)},${mix(b0)})`; g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, sz, 0, 6.283); g.fill(); }
      if (im && ++n % 10 === 5) { const sz = w * 3.4 * (.7 + R() * .6); g.drawImage(im, x - sz / 2 + (R() - .5) * w, y - sz / 2 + (R() - .5) * w, sz, sz); }
    }
  } else {
    strokePath(g, it.p, u);
    if (P === 'e') { g.globalCompositeOperation = 'destination-out'; g.lineWidth = w * 2.4; g.strokeStyle = '#000'; g.stroke(); }
    else if (P === 'm') { g.globalAlpha = .45; g.lineWidth = w * 2.6; g.strokeStyle = c; g.stroke(); }
    else if (P === 'o') { g.lineWidth = w * 2.7; g.strokeStyle = light(c) ? '#2B2A4C' : '#FFFDF8'; g.stroke(); g.lineWidth = w; g.strokeStyle = c; g.stroke(); }
    else if (P === 'w') { g.lineWidth = w * 4.2; g.strokeStyle = c; g.stroke(); g.lineWidth = w * 2.8; g.strokeStyle = light(c) ? '#2B2A4C' : '#FFFDF8'; g.stroke(); g.lineWidth = w; g.strokeStyle = c; g.stroke(); }
    else if (P === 'g') { g.shadowColor = c; g.shadowBlur = w * 2.4 + u * .006; g.lineWidth = w * 1.5; g.strokeStyle = c; g.stroke(); g.stroke(); g.shadowBlur = w * .6; g.shadowColor = '#FFFDF8'; g.lineWidth = w * .55; g.strokeStyle = '#FFFDF8'; g.stroke(); }
    else if (P === 'd') { g.setLineDash([0, w * 2.3]); g.lineWidth = w * 1.4; g.strokeStyle = c; g.stroke(); }
    else { g.lineWidth = w; g.strokeStyle = c; g.stroke(); }
  }
  g.restore();
}
function renderPens(c, items, u, env) {
  const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height);
  for (const it of items) if (it.t === 'pen') drawPen(g, it, u, env);
  return c;
}
// 線をへらす（ほとんどまっすぐな所の点を消す）。記録が大きくならないように
function simplify(p, eps) {
  const n = p.length >> 1; if (n < 3) return p;
  const keep = new Uint8Array(n); keep[0] = keep[n - 1] = 1; const st = [[0, n - 1]];
  while (st.length) {
    const [a, b] = st.pop(); let md = 0, mi = -1; const ax = p[a * 2], ay = p[a * 2 + 1], bx = p[b * 2], by = p[b * 2 + 1], L = Math.hypot(bx - ax, by - ay) || 1;
    for (let i = a + 1; i < b; i++) { const d = Math.abs((bx - ax) * (ay - p[i * 2 + 1]) - (ax - p[i * 2]) * (by - ay)) / L; if (d > md) { md = d; mi = i; } }
    if (md > eps) { keep[mi] = 1; st.push([a, mi], [mi, b]); }
  }
  const out = []; for (let i = 0; i < n; i++) if (keep[i]) out.push(p[i * 2], p[i * 2 + 1]); return out;
}

// ---- 文字 ----
// 字の形：[名前, 太さ, ボタンの字, 線を太らせる量, いつも太らせるか]。ペンは いつも一番太く（2026-12-11 くりた「字は一番太く」）。思い出系の「ペンで書いた字」を先に（2026-12-11 くりた「基本は手書きとかボールペンとかかな」。細い字は太いペンで書いた感じに、線を少し太らせる）
const FONTS = { pen: ['Yomogi', 400, 'ペン', .09, 1], hoso: ['"Zen Kurenaido"', 400, '細ペン', .035], enp: ['"Klee One"', 600, 'えんぴつ', 0], fude: ['"Yuji Syuku"', 400, '筆ペン', 0], maru: ['"Zen Maru Gothic"', 900, 'まる'], pop: ['"Hachi Maru Pop"', 400, 'ポップ'], magic: ['"Yusei Magic"', 400, 'マジック'], dot: ['DotGothic16', 400, 'ドット'] };
const font = (f, px) => { const F = FONTS[f] || FONTS.maru; return `${F[1]} ${px}px ${F[0]}, "Zen Maru Gothic", sans-serif`; };
const loadFont = (f, s) => (document.fonts?.load ? document.fonts.load(font(f, 40), s || 'あ').catch(() => {}) : Promise.resolve());
const MC = mk(4, 4).getContext('2d');
const measure = (f, px, s) => { MC.font = font(f, px); return MC.measureText(s).width; };
const TEXT_BG = [['s', 'かげ'], ['o', 'ふちどり'], ['g', 'ネオン'], ['b', '帯'], ['n', 'なし']];   // かげ：白ペンで写真に書いた感じ。ネオン：夜の写真に

// ---- 旅のデータ ----
const DATA = [['date', '日付'], ['time', '時刻'], ['place', '場所'], ['weather', '天気'], ['temp', '気温'], ['all', 'ぜんぶ']];
const DSTYLE = ['label', 'badge', 'film', 'hand'];   // ラベル・まるいバッジ・フィルムの日付・手書き風
const DFONT = { label: 'maru', badge: 'maru', film: 'dot', hand: 'pen' };
const pad2 = n => String(n).padStart(2, '0');
function dataLines(it, card, place) {
  const d = new Date(card.at), film = it.f === 'film';
  const date = film ? `'${String(d.getFullYear()).slice(2)} ${d.getMonth() + 1} ${d.getDate()}` : `${d.getFullYear()}.${pad2(d.getMonth() + 1)}.${pad2(d.getDate())}`;
  const time = fmtTime(card.at), w = card.weather && card.weather !== 'unknown' ? LABEL.weather[card.weather] || '' : '';
  const temp = card.temp != null ? `${Math.round(card.temp)}℃` : '';
  switch (it.d) {
    case 'date': return [date];
    case 'time': return [time];
    case 'place': return [place?.name || ''];
    case 'weather': return [w || '天気不明'];
    case 'temp': return [temp || '気温不明'];
    default: return [`${date}${film ? '  ' : ' '}${time}`, place?.name || '', [w, temp].filter(Boolean).join(' ')].filter(Boolean);
  }
}
// 天気のアイコン（アプリの線のアイコンと同じ絵）
const ICON_C = new Map();
const WICON = { clear: 'sun', cloudy: 'cloud', rain: 'rain', snow: 'snow' };
function wIcon(weather, color) {
  const k = weather + color; if (!WICON[weather]) return Promise.resolve(null);
  if (!ICON_C.has(k)) ICON_C.set(k, loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(icon(WICON[weather], 48).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/currentColor/g, color))).catch(() => null));
  return ICON_C.get(k);
}
const DCOL = { label: '#FFFDF8', badge: '#2B2A4C', film: '#FF9A3C', hand: '#2B2A4C' };

// ---- シール（Codex の絵） ----
const SMALL = [['heart_red', 'ハート'], ['heart_pink', 'ピンクのハート'], ['star', '星'], ['kirakira', 'きらきら'], ['sakura', '桜'], ['onpu', '音符'], ['ribbon', 'リボン'], ['crown', '王冠'], ['clover', 'クローバー'], ['niji', 'にじ'], ['kumo', '雲'], ['ashiato', '足あと']];
const TAPES = [['tape_sakura', '桜のテープ'], ['tape_mizu_dot', '水玉のテープ'], ['tape_kiiro_stripe', 'しまのテープ'], ['tape_sumire_check', 'チェックのテープ'], ['tape_seigaiha', '青海波のテープ'], ['tape_mint_flower', '花のテープ']];
const FRAMES = [['fr_stamp', 'スタンプ'], ['fr_kitte', '切手'], ['fr_nifuda', '荷札']];
const DEF_K = id => id.startsWith('tape_') ? .5 : id === 'fr_stamp' ? .42 : id === 'fr_kitte' ? .3 : id === 'fr_nifuda' ? .56 : .22;
// わくの中の文字：[まん中x, まん中y, はば, 高さ]（絵の大きさを 1 とした数）・色・字の形
const FRAME_TEXT = {
  fr_stamp: { box: [.5, .5, .5, .34], col: '#1F2A86', f: 'maru', alpha: .92 },
  fr_kitte: { box: [.5, .47, .66, .5], col: '#2B2A4C', f: 'maru' },
  fr_nifuda: { box: [.6, .5, .6, .56], col: '#5A3A1E', f: 'magic' },
};
const frameLines = (card, place) => [place?.name || '', fmtDate(card.at)];
// ---- らくがき（Codex の線だけの絵。design/deco-doodles/・線の太さは「細く」＝out_t2）：線をペンの色にぬりかえる。とじた形は中をぬれる。吹き出し・帯には字が入る ----
//   らくがき { t:'ln', id, c, fl（中をぬるか）, s（中の字）, x, y, k, r, fx }
const LN = [['吹き出し', 'fk', ['maru', 'moko', 'toge', 'kaku', 'kangae', 'tate', 'yoko', 'heart', 'wa', 'nijuu', 'ue', 'giza']],
  ['わく', 'wk', ['ribbon', 'ribbon2', 'nifuda', 'tape', 'tensen', 'fusen', 'hata', 'kagi', 'kasen', 'nami', 'keshiin', 'gekkei']],
  ['しるし', 'km', ['kira', 'shuuchuu', 'heart', 'hoshi', 'onpu', 'ya_magari', 'ya_loop', 'guru', 'ase', 'hana', 'niko', 'kanmuri', 'heart3', 'clover', 'kaminari']],
  ['旅', 'tb', ['densha', 'shinkansen', 'bus', 'kuruma', 'hikouki', 'fune', 'kaban', 'camera', 'pin', 'torii', 'shiro', 'fuji', 'onsen', 'chizu', 'omiyage']],
  ['天気と食べ物', 'tk', ['hare', 'kumo', 'ame', 'kasa', 'yukidaruma', 'yuki', 'niji', 'tsuki', 'sakura', 'momiji', 'soft', 'coffee', 'beer', 'ramen', 'onigiri']]];
const LN_NOFILL = new Set(['km_guru', 'km_shuuchuu', 'km_ya_magari', 'tb_onsen', 'tk_yuki', 'wk_kagi', 'wk_kasen', 'wk_nami', 'wk_tensen']);   // とじた形がない絵
// 字が入る所：[まん中x, まん中y, はば, 高さ]（絵の大きさを 1 とした数。しっぽをよける）
const LN_BOX = { fk_maru: [.52, .44, .66, .5], fk_moko: [.5, .46, .62, .48], fk_toge: [.5, .5, .5, .42], fk_kaku: [.5, .42, .78, .5], fk_kangae: [.56, .38, .62, .42], fk_tate: [.47, .46, .5, .66],
  fk_yoko: [.48, .45, .7, .5], fk_heart: [.48, .4, .6, .4], fk_wa: [.5, .5, .68, .62], fk_nijuu: [.5, .42, .7, .44], fk_ue: [.5, .6, .7, .5], fk_giza: [.5, .5, .6, .46],
  wk_ribbon: [.5, .4, .48, .5], wk_ribbon2: [.5, .42, .46, .42], wk_nifuda: [.42, .6, .56, .45], wk_tape: [.5, .5, .76, .6], wk_tensen: [.5, .5, .8, .7], wk_fusen: [.46, .45, .72, .62], wk_keshiin: [.36, .5, .36, .36] };
const LN_K = id => id.startsWith('fk_') ? .44 : id === 'wk_kasen' || id === 'wk_nami' ? .36 : id.startsWith('wk_') ? .42 : .16;
// 絵を1色にぬる（線・ぬりの絵は白い絵＋アルファ）
const TINT = new Map();
function tint(im, col) {
  let m = TINT.get(im); if (!m) TINT.set(im, m = new Map());
  if (!m.has(col)) { const c = mk(im.width, im.height), g = c.getContext('2d'); g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); m.set(col, c); }
  return m.get(col);
}
const IMG = new Map();
const stImg = id => { if (!IMG.has(id)) IMG.set(id, loadImg(`assets/deco/${id}.png`)); return IMG.get(id); };

// 推しの顔：そのカードの見た目のまま、表情の絵（顔のあたり）に白いふち（2026-12-10、ボードの絵と同じ作り方）
const FACE_C = new Map();
function dieCut(src, padR = .045) {
  const k = Math.max(1, Math.round(420 / src.width)), w = src.width * k, h = src.height * k, pad = Math.round(w * padR);
  const big = mk(w, h), bg = big.getContext('2d'); bg.imageSmoothingEnabled = false; bg.drawImage(src, 0, 0, w, h);
  const sil = mk(w + pad * 2, h + pad * 2), sg = sil.getContext('2d'); sg.drawImage(big, pad, pad); sg.globalCompositeOperation = 'source-in'; sg.fillStyle = '#fff'; sg.fillRect(0, 0, sil.width, sil.height);
  const out = mk(w + pad * 2, h + pad * 2), g = out.getContext('2d');
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; g.drawImage(sil, Math.cos(a) * pad, Math.sin(a) * pad); }
  g.drawImage(sil, 0, 0); g.drawImage(big, pad, pad);
  return out;
}
function faceCanvas(card, face) {
  const k = JSON.stringify(card.look || null) + '|' + (face || '');
  if (!FACE_C.has(k)) FACE_C.set(k, (async () => {
    const P = await loadParts(); await lookReady(P, { look: card.look, photo: face ? { face } : undefined });   // ぜんぶの部品（loadPartsFull）は10秒ほどかかるので、その見た目と表情の絵だけ読む（カードの絵と同じ）
    const c = mk(4, 4); drawLook(c, P, { ...lookOf(P, { look: card.look }), face: face || undefined }, 'face'); return dieCut(c);
  })().catch(e => { FACE_C.delete(k); throw e; }));
  return FACE_C.get(k);
}
async function faceList(card) {
  const P = await loadParts(); return facesOf(P, lookOf(P, { look: card.look }));
}

// ---- 描くための用意（絵・字の形を読む） ----
async function need(env, it) {
  const { card, place } = env, jobs = [];
  if (it.t === 'st') {
    jobs.push(stImg(it.id).then(i => env.img.set(it.id, i)).catch(() => {}));
    if (FRAME_TEXT[it.id]) jobs.push(loadFont(FRAME_TEXT[it.id].f, frameLines(card, place).join('')));
  } else if (it.t === 'pen') { const id = it.pen === 's' ? it.id || STAMPS[0] : it.pen === 'k' ? 'kirakira' : null; if (id) jobs.push(stImg(id).then(i => env.img.set(id, i)).catch(() => {})); }
  else if (it.t === 'ln') { for (const k of LN_NOFILL.has(it.id) ? [''] : ['', '_f']) jobs.push(stImg(`ln/ln_${it.id}${k}`).then(i => env.img.set(`ln_${it.id}${k}`, i)).catch(() => {})); if (it.s) jobs.push(loadFont('pen', it.s)); }
  else if (it.t === 'face') jobs.push(faceCanvas(card, it.face).then(c => env.face.set(it.face || '', c)).catch(() => {}));
  else if (it.t === 'text') jobs.push(loadFont(it.f, it.s));
  else if (it.t === 'data') {
    for (const f of DSTYLE) jobs.push(loadFont(DFONT[f], dataLines({ ...it, f }, card, place).join('')));   // 形を変えたときに、すぐ描けるように
    if (it.d === 'weather' || it.d === 'all') for (const f of DSTYLE) jobs.push(wIcon(card.weather, DCOL[f]).then(i => { if (i) env.icon.set(card.weather + DCOL[f], i); }));
  }
  await Promise.all(jobs);
}
async function prepare(deco, card, place) {
  const env = { img: new Map(), face: new Map(), icon: new Map(), card, place };
  await Promise.all((deco?.items || []).map(it => need(env, it)));
  return env;
}

// ---- 1つの飾りの形（はば・高さはチェキの数。draw は、まん中を 0,0 にして px で描く） ----
function lay(it, u, env) {
  if (it.t === 'text') {
    const fs = it.k * u, lines = String(it.s || '').split('\n'), lh = fs * 1.3, tw = Math.max(fs * .5, ...lines.map(l => measure(it.f, fs, l)));
    const px = it.bg === 'b' ? fs * .5 : fs * .2, py = it.bg === 'b' ? fs * .28 : fs * .12, W = tw + px * 2, H = lines.length * lh + py * 2;
    return { w: W / u, h: H / u, draw(g) {
      g.font = font(it.f, fs); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
      const y0 = -H / 2 + py + lh / 2;
      if (it.bg === 'b') { g.fillStyle = light(it.c) ? '#2B2A4C' : '#FFFDF8'; rrect(g, -W / 2, -H / 2, W, H, fs * .45); g.fill(); }
      if (it.bg === 'o') { g.lineWidth = fs * .26; g.strokeStyle = light(it.c) ? '#2B2A4C' : '#FFFDF8'; lines.forEach((l, i) => g.strokeText(l, 0, y0 + i * lh)); }
      if (it.bg === 'n' || !it.bg) { g.shadowColor = light(it.c) ? 'rgba(20,19,41,.45)' : 'rgba(255,253,248,.5)'; g.shadowBlur = fs * .18; }
      const F0 = FONTS[it.f] || [], fat = !F0[4] && (it.bg === 'n' || it.bg === 'b' || !it.bg) ? 0 : F0[3] || 0, put = col => { g.fillStyle = col; lines.forEach((l, i) => g.fillText(l, 0, y0 + i * lh)); if (fat) { g.lineWidth = fs * fat; g.strokeStyle = col; lines.forEach((l, i) => g.strokeText(l, 0, y0 + i * lh)); } };
      if (it.bg === 's') { g.shadowColor = light(it.c) ? 'rgba(20,19,41,.62)' : 'rgba(255,253,248,.85)'; g.shadowBlur = fs * .24; g.shadowOffsetY = fs * .05; put(it.c); g.shadowOffsetY = 0; g.shadowBlur = fs * .1; }
      if (it.bg === 'g') { g.shadowColor = it.c; g.shadowBlur = fs * .5; put(it.c); put(it.c); g.shadowBlur = fs * .16; put('#FFFDF8'); return; }
      put(it.c);
    } };
  }
  if (it.t === 'data') {
    const { card, place } = env, f = DSTYLE.includes(it.f) ? it.f : 'label', fs = it.k * u, lines = dataLines(it, card, place), col = DCOL[f];
    const ic = (it.d === 'weather' || it.d === 'all') && f !== 'film' ? env.icon.get(card.weather + col) : null, icW = fs * 1.05, gap = fs * .25;
    const lh = fs * 1.3, ws = lines.map((l, i) => measure(DFONT[f], fs, l) + (ic && i === lines.length - 1 ? icW + gap : 0)), tw = Math.max(...ws);
    const px = f === 'label' || f === 'badge' ? fs * .55 : fs * .2, py = f === 'label' || f === 'badge' ? fs * .32 : fs * .12, W = tw + px * 2, H = lines.length * lh + py * 2;
    return { w: W / u, h: H / u, draw(g) {
      g.font = font(DFONT[f], fs); g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round';
      if (f === 'label') { g.fillStyle = '#2B2A4C'; rrect(g, -W / 2, -H / 2, W, H, fs * .4); g.fill(); }
      if (f === 'badge') { g.fillStyle = '#FFFDF8'; rrect(g, -W / 2, -H / 2, W, H, lines.length > 1 ? fs * .7 : H / 2); g.fill(); g.lineWidth = fs * .14; g.strokeStyle = '#8A6CE0'; g.stroke(); }
      const y0 = -H / 2 + py + lh / 2;
      lines.forEach((l, i) => {
        const y = y0 + i * lh, withIc = ic && i === lines.length - 1; let x = -ws[i] / 2;
        if (withIc) { g.drawImage(ic, x, y - icW / 2, icW, icW); x += icW + gap; }
        if (f === 'hand') { g.lineWidth = fs * .26; g.strokeStyle = '#FFFDF8'; g.strokeText(l, x, y); }
        if (f === 'film') { g.shadowColor = 'rgba(255,110,30,.9)'; g.shadowBlur = fs * .5; g.fillStyle = col; g.fillText(l, x, y); g.shadowBlur = fs * .15; }
        g.fillStyle = col; g.fillText(l, x, y); g.shadowBlur = 0;
        if (f === 'hand') { g.lineWidth = fs * FONTS.pen[3]; g.strokeStyle = col; g.strokeText(l, x, y); }
      });
    } };
  }
  if (it.t === 'face') {
    const c = env.face.get(it.face || ''); if (!c) return null;
    const W = it.k * u, H = W * c.height / c.width;
    return { w: it.k, h: H / u, draw(g) { g.imageSmoothingQuality = 'high'; g.drawImage(c, -W / 2, -H / 2, W, H); } };
  }
  if (it.t === 'ln') {
    const im = env.img.get('ln_' + it.id); if (!im) return null;
    const W = it.k * u, H = W * im.height / im.width, fi = it.fl ? env.img.get(`ln_${it.id}_f`) : null, box = LN_BOX[it.id];
    return { w: it.k, h: H / u, draw(g) {
      g.imageSmoothingQuality = 'high';
      if (fi) g.drawImage(tint(fi, light(it.c) ? '#2B2A4C' : '#FFFDF8'), -W / 2, -H / 2, W, H);
      g.save(); if (light(it.c) && !fi) { g.shadowColor = 'rgba(20,19,41,.5)'; g.shadowBlur = W * .035; g.shadowOffsetY = W * .008; }   // 白い線は、写真の上で読めるように うすいかげ
      g.drawImage(tint(im, it.c), -W / 2, -H / 2, W, H); g.restore();
      if (!box || !it.s) return;
      const lines = String(it.s).split('\n'), mw = Math.max(1, ...lines.map(l => measure('pen', 100, l))), fs = Math.min(box[2] * W / mw * 100, box[3] * H / (lines.length * 1.22)), lh = fs * 1.22;
      let cx = (box[0] - .5) * W; const cy = (box[1] - .5) * H; if (it.fx) { g.scale(-1, 1); cx = -cx; }   // 反転しても字は読める向き
      g.font = font('pen', fs); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.fillStyle = g.strokeStyle = it.c; g.lineWidth = fs * FONTS.pen[3];
      lines.forEach((l, i) => { const y = cy + (i - (lines.length - 1) / 2) * lh; g.fillText(l, cx, y); g.strokeText(l, cx, y); });
    } };
  }
  if (it.t === 'st') {
    const im = env.img.get(it.id); if (!im) return null;
    const W = it.k * u, H = W * im.height / im.width, ft = FRAME_TEXT[it.id];
    return { w: it.k, h: H / u, draw(g) {
      g.imageSmoothingQuality = 'high'; if (it.id.startsWith('tape_')) g.globalAlpha *= .9;   // テープは少しすける
      g.drawImage(im, -W / 2, -H / 2, W, H);
      if (!ft) return;
      const [bx, by, bw, bh] = ft.box, lines = frameLines(env.card, env.place), rel = [1, .62];
      const k100 = Math.min(...lines.map((l, i) => bw * W / Math.max(1, measure(ft.f, 100 * rel[i], l)))), fs = Math.min(100 * k100, bh * H / (rel[0] + rel[1]) / 1.2);
      g.globalAlpha *= ft.alpha || 1; g.fillStyle = ft.col; g.textAlign = 'center'; g.textBaseline = 'middle';
      const cx = (bx - .5) * W, cy = (by - .5) * H, tot = (rel[0] + rel[1]) * fs * 1.2;
      let y = cy - tot / 2;
      lines.forEach((l, i) => { const s = fs * rel[i]; g.font = font(ft.f, s); g.fillText(l, cx, y + s * .6); y += s * 1.2; });
    } };
  }
  return null;
}
function drawItem(g, it, u, env) {
  const L = lay(it, u, env); if (!L) return;
  g.save(); g.translate(it.x * u, it.y * u); g.rotate(it.r || 0); if (it.fx) g.scale(-1, 1); L.draw(g); g.restore();
}

// チェキを描く。u：チェキのはば（px）。photo：カードの絵（canvas・img）、A：その たて÷よこ。paper：フィルムの紙も描くか
export function drawCheki(g, u, deco, env, { photo = null, A = 16 / 9, paper = true, pens = null, ghost = -1 } = {}) {
  const H = u * RATIO;
  if (paper) { g.save(); g.fillStyle = '#FFFDF8'; rrect(g, 0, 0, u, H, RAD * u); g.fill(); g.restore(); }
  if (photo) {
    const b = cropBox(deco.crop, A); g.save(); g.beginPath(); g.rect(WX * u, WY * u, WW * u, WH * u); g.clip(); g.imageSmoothingEnabled = false;
    g.drawImage(photo, b.l * u, b.t * u, b.w * u, b.h * u); g.restore();
    g.save(); g.strokeStyle = 'rgba(43,42,76,.14)'; g.lineWidth = Math.max(1, u * .003); g.strokeRect(WX * u, WY * u, WW * u, WH * u); g.restore();
  }
  const items = deco?.items || [];
  if (pens) g.drawImage(pens, 0, 0);
  else if (items.some(it => it.t === 'pen')) g.drawImage(renderPens(mk(u, H), items, u, env), 0, 0);
  items.forEach((it, i) => { if (it.t === 'pen') return; g.save(); if (i === ghost) g.globalAlpha = .4; drawItem(g, it, u, env); g.restore(); });
}

// ---- カードの画面：デコのあるカードはチェキで出す（写真の窓に、動くカードの絵を入れる） ----
export function chekiView(el, card, place) {
  el.classList.add('dc');
  el.insertAdjacentHTML('afterbegin', '<div class="ck-bg" aria-hidden="true"></div><div class="ck"><div class="win"></div><canvas class="dk" aria-hidden="true"></canvas></div>');
  const ck = el.querySelector('.ck'), win = ck.querySelector('.win'), cv = ck.querySelector('.dk');
  snapshot(place.scene, card).then(u => { el.querySelector('.ck-bg').style.backgroundImage = `url("${u}")`; }).catch(() => {});
  const fit = A => { const b = cropBox(card.deco.crop, A), pc = v => (v * 100).toFixed(3) + '%';
    win.style.setProperty('--l', pc((b.l - WX) / WW)); win.style.setProperty('--t', pc((b.t - WY) / WH)); win.style.setProperty('--w', pc(b.w / WW)); win.style.setProperty('--h', pc(b.h / WH)); };
  let tries = 0;
  const paint = async () => {
    const env = await prepare(card.deco, card, place), w = ck.clientWidth;
    if (!w) { if (tries++ < 30) requestAnimationFrame(paint); return; }
    const dpr = Math.min(3, devicePixelRatio || 1); cv.width = Math.round(w * dpr); cv.height = Math.round(w * RATIO * dpr);
    const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height); drawCheki(g, cv.width, card.deco, env, { paper: false });
  };
  fit(16 / 9); paint();
  return { win, fit, paint };
}

// ---- 一覧の小さな絵（図鑑・名所のページ・旅の記録）：デコのあるカードは、チェキの絵 ----
const THUMBS = new Map();
export function decoArt(place, card, w = 360) {
  const k = card.id + '|' + JSON.stringify([card.deco, card.photo, card.look, card.time, card.weather, card.season, card.temp]);
  if (!THUMBS.has(k)) {
    if (THUMBS.size > 80) THUMBS.delete(THUMBS.keys().next().value);
    THUMBS.set(k, (async () => {
      const [u, env] = await Promise.all([snapshot(place.scene, card), prepare(card.deco, card, place)]);
      const im = await loadImg(u), c = mk(w, w * RATIO); drawCheki(c.getContext('2d'), w, card.deco, env, { photo: im, A: im.height / im.width });
      return c.toDataURL('image/png');
    })().catch(() => { THUMBS.delete(k); return snapshot(place.scene, card); }));
  }
  return THUMBS.get(k);
}
export const cardArt = (place, card) => (card?.deco ? decoArt(place, card) : snapshot(place.scene, card));

// 保存用の大きなチェキ（チェキのはば 1080 ＋まわりの余白）。photo：いま動いているカードの絵（engine.canvas）
export async function chekiImage(place, card, photo, w = 1080) {
  // まわりに少し余白をとる（チェキからはみ出したテープなども切れないように）。余白はうすい藤色、チェキには、うすいかげ
  const M = Math.round(w * .07), env = await prepare(card.deco, card, place), c = mk(w + M * 2, w * RATIO + M * 2), g = c.getContext('2d');
  g.fillStyle = '#ECE7F6'; g.fillRect(0, 0, c.width, c.height); g.translate(M, M);
  g.save(); g.shadowColor = 'rgba(43,42,76,.22)'; g.shadowBlur = w * .03; g.shadowOffsetY = w * .01; g.fillStyle = '#FFFDF8'; rrect(g, 0, 0, w, w * RATIO, RAD * w); g.fill(); g.restore();
  drawCheki(g, w, card.deco, env, { photo, A: photo.height / photo.width }); return c;
}

// ---- 気温：前のカードは、その日・その時刻の気温をあとから調べる（Open-Meteo。位置は小数2けたにまるめる） ----
async function fetchTemp(card, place) {
  const lat = card.lat ?? place?.lat, lng = card.lng ?? place?.lng; if (lat == null || lng == null) return null;
  const d = new Date(card.at), day = fmtDate(card.at, '-'), old = (Date.now() - d) / 864e5 > 60;
  const u = `https://${old ? 'archive-api' : 'api'}.open-meteo.com/v1/${old ? 'archive' : 'forecast'}?latitude=${(+lat).toFixed(2)}&longitude=${(+lng).toFixed(2)}&hourly=temperature_2m&start_date=${day}&end_date=${day}&timezone=auto`;
  const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 8000);
  try { const r = await fetch(u, { signal: ctl.signal }); if (!r.ok) return null; const j = await r.json(); return j.hourly?.temperature_2m?.[d.getHours()] ?? null; }
  catch (e) { return null; } finally { clearTimeout(to); }
}

// ---- デコの画面 ----
//   上：×（やめる）・もどす・ぜんぶ消す・できた。まん中：チェキ。下：写真・ペン・文字・データ・シール
//   指：シールは動かす・2本指で大きさと角度・下のごみ箱へ持っていくと消す・たたくと前へ（文字はなおす、データは形が変わる）
const TABS = [['photo', '写真'], ['pen', 'ペン'], ['text', '文字'], ['data', 'データ'], ['sticker', 'シール'], ['doodle', 'らくがき']];
// えらんだ飾りのボタン（画面の部品の小さなしるし）
const sic = d => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const SELB = [['del', '消す', '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'], ['dup', 'ふやす', '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a1 1 0 0 1 1-1h9"/>'],
  ['flip', '反転', '<path d="M12 3.5v17"/><path d="M8.5 7.5L4 12l4.5 4.5z"/><path d="M15.5 7.5L20 12l-4.5 4.5z" fill="currentColor"/>'],
  ['fill', 'ぬり', '<path d="M12 3.5c3.5 4.2 5.5 7 5.5 9.8a5.5 5.5 0 0 1-11 0c0-2.8 2-5.6 5.5-9.8z" fill="currentColor"/>'],
  ['fwd', '前へ', '<rect x="4" y="4" width="11" height="11" rx="2" fill="currentColor"/><path d="M19 10v8a1 1 0 0 1-1 1h-8"/>'], ['back', '後ろへ', '<path d="M15 5H6a1 1 0 0 0-1 1v9"/><rect x="9" y="9" width="11" height="11" rx="2" fill="currentColor"/>']];

export function openDeco({ card, place, onDone = () => {} }) {
  const orig = JSON.stringify(card.deco || null);
  let deco = card.deco ? JSON.parse(orig) : { v: 1, crop: { ...DEF_CROP }, items: [] };
  const hist = [], env = { img: new Map(), face: new Map(), icon: new Map(), card, place };
  let tab = 'sticker', pen = { c: '#2B2A4C', w: 1, pen: 'n', st: 2, sp: STAMPS[0], ...(() => { try { return JSON.parse(localStorage.getItem('tq.decoPen')) || {}; } catch (e) { return {}; } })() }, txt = { f: 'pen', c: '#FFFDF8', bg: 's' }, lnc = null, photo = null, A = 16 / 9;
  const root = document.createElement('div'); root.className = 'deco'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'カードをデコる');
  root.innerHTML = `<div class="dk-bg" aria-hidden="true"></div>
    <div class="dk-top"><button class="dk-x" data-a="x" aria-label="やめる">${icon('close', 20)}</button>
      <button class="dk-tb" data-a="clear">ぜんぶ消す</button><span class="dk-gap"></span>
      <button class="dk-ib" data-a="undo" aria-label="ひとつもどす" disabled>${icon('undo', 20)}</button><button class="dk-ib" data-a="redo" aria-label="やりなおす" disabled><span class="dk-flip">${icon('undo', 20)}</span></button>
      <button class="dk-ok" data-a="done">できた</button></div>
    <div class="dk-stage"><div class="dk-ck"><canvas class="dk-cv" role="img" aria-label="デコ中のチェキ"></canvas>
      <div class="dk-selbar" role="toolbar" aria-label="えらんだ飾り" hidden>${SELB.map(([k, n, d]) => `<button data-s="${k}" aria-label="${n}">${sic(d)}<small>${n}</small></button>`).join('')}</div></div></div>
    <div class="dk-panel"><div class="dk-opts"></div><div class="dk-tabs" role="tablist">${TABS.map(([k, n]) => `<button role="tab" data-tab="${k}" aria-selected="false">${n}</button>`).join('')}</div></div>
    <div class="dk-trash" aria-hidden="true">${icon('trash', 24)}</div>`;   // ごみ箱は下の道具の上（チェキの白い所とかさならないように）
  document.body.append(root);
  const stage = root.querySelector('.dk-stage'), ckEl = root.querySelector('.dk-ck'), cv = root.querySelector('.dk-cv'), opts = root.querySelector('.dk-opts'), trash = root.querySelector('.dk-trash'), undoB = root.querySelector('[data-a="undo"]'), redoB = root.querySelector('[data-a="redo"]'), selBar = root.querySelector('.dk-selbar');
  const fut = []; let sel = null, pop = null;   // sel：えらんでいる飾り、pop：置いたばかりの飾り（少しはずむ）
  const push = () => { hist.push(JSON.stringify(deco)); if (hist.length > 60) hist.shift(); fut.length = 0; undoB.disabled = false; redoB.disabled = true; };
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let penC = null, liveC = null, penDirty = true, cur = null, stroke = null, raf = 0;
  const redraw = () => { if (!raf) raf = requestAnimationFrame(paint); };
  function paint() {
    raf = 0; const u = cv.width; if (!u) return; const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height);
    if (!penC || penC.width !== cv.width || penC.height !== cv.height) { penC = mk(cv.width, cv.height); penDirty = true; }
    if (penDirty) { renderPens(penC, deco.items, u, env); penDirty = false; }
    let pens = penC; if (cur) { if (!liveC || liveC.width !== cv.width || liveC.height !== cv.height) liveC = mk(cv.width, cv.height); pens = liveC; const pg = pens.getContext('2d'); pg.clearRect(0, 0, pens.width, pens.height); pg.drawImage(penC, 0, 0); drawPen(pg, cur, u, env); }
    if (sel && !deco.items.includes(sel)) sel = null;
    let k0 = 0; if (pop) { const q = (performance.now() - pop.t) / 280; if (q >= 1 || !deco.items.includes(pop.it)) pop = null; else { k0 = pop.it.k; pop.it.k = k0 * (1 + .16 * Math.sin(Math.PI * q)); } }
    drawCheki(g, u, deco, env, { photo, A, pens, ghost: drag?.overTrash ? drag.i : -1 });
    if (pop) { pop.it.k = k0; redraw(); }
    const SL = sel && !cur && (tab !== 'pen' && tab !== 'photo') ? lay(sel, u, env) : null;
    if (SL) {   // えらんだ飾りのうすいわく
      const m = u * .014, w = SL.w * u + m * 2, h = SL.h * u + m * 2;
      g.save(); g.translate(sel.x * u, sel.y * u); g.rotate(sel.r || 0); g.setLineDash([u / 55, u / 80]); g.lineWidth = Math.max(1.5, u / 220);
      g.strokeStyle = 'rgba(20,19,41,.55)'; rrect(g, -w / 2, -h / 2 + g.lineWidth * .6, w, h, u * .012); g.stroke();
      g.strokeStyle = '#FFFDF8'; rrect(g, -w / 2, -h / 2, w, h, u * .012); g.stroke(); g.restore();
    }
    const show = !!SL && !root.classList.contains('dragging') && !pinch; if (selBar.hidden === show) selBar.hidden = !show;
    if (show) {   // ボタンは飾りのすぐ下（下に入らないときは上）
      const W = ckEl.clientWidth, c = Math.abs(Math.cos(sel.r || 0)), sn = Math.abs(Math.sin(sel.r || 0)), hy = (SL.w * sn + SL.h * c) / 2 * W + 14, bw = selBar.offsetWidth, bh = selBar.offsetHeight;
      let top = sel.y * W + hy; if (top + bh > W * RATIO + 6) top = sel.y * W - hy - bh; top = clamp(top, -bh - 4, W * RATIO + 6);
      selBar.style.left = clamp(sel.x * W - bw / 2, -10, W - bw + 10) + 'px'; selBar.style.top = top + 'px';
      const ix = deco.items.indexOf(sel), np = deco.items.map((it, i) => it.t !== 'pen' ? i : -1).filter(i => i >= 0), canFlip = sel.t === 'face' || sel.t === 'ln' || (sel.t === 'st' && !FRAME_TEXT[sel.id]);
      selBar.querySelector('[data-s="fill"]').hidden = !(sel.t === 'ln' && !LN_NOFILL.has(sel.id));
      selBar.querySelector('[data-s="flip"]').hidden = !canFlip; selBar.querySelector('[data-s="fwd"]').disabled = ix === np[np.length - 1]; selBar.querySelector('[data-s="back"]').disabled = ix === np[0];
    }
    if (guide.x !== undefined || guide.y !== undefined || guide.r) {   // ガイドの線
      g.save(); g.strokeStyle = '#FFD66B'; g.lineWidth = Math.max(1, u / 300); g.setLineDash([u / 60, u / 90]); g.shadowColor = 'rgba(20,19,41,.6)'; g.shadowBlur = u / 200; g.beginPath();
      if (guide.x !== undefined) { g.moveTo(guide.x * u, 0); g.lineTo(guide.x * u, RATIO * u); }
      if (guide.y !== undefined) { g.moveTo(0, guide.y * u); g.lineTo(u, guide.y * u); }
      const it = guide.r && deco.items[pinch?.i]; if (it) { g.moveTo((it.x - .45) * u, it.y * u); g.lineTo((it.x + .45) * u, it.y * u); }
      g.stroke(); g.restore(); }
  }
  function fitCk() {
    const r = stage.getBoundingClientRect(), w = Math.max(120, Math.min(r.width - 28, (r.height - 20) / RATIO)), dpr = Math.min(3, devicePixelRatio || 1);
    ckEl.style.width = w + 'px'; ckEl.style.height = w * RATIO + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(w * RATIO * dpr); redraw();
  }
  snapshot(place.scene, card).then(async u => { root.querySelector('.dk-bg').style.backgroundImage = `url("${u}")`; photo = await loadImg(u); A = photo.height / photo.width; redraw(); }).catch(() => {});
  prepare(deco, card, place).then(e => { for (const k of ['img', 'face', 'icon']) e[k].forEach((v, kk) => env[k].set(kk, v)); redraw(); });
  const ro = new ResizeObserver(fitCk); ro.observe(stage);

  // 下の道具
  const sw = (attr, list, on) => list.map(c => `<button class="dk-sw" data-${attr}="${c}" aria-label="${c}" aria-pressed="${c === on}" style="--c:${c}"></button>`).join('');
  function fillOpts() {
    root.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
    stage.dataset.tab = tab;
    if (tab === 'photo') opts.innerHTML = `<p class="dk-hint">指で写真を動かす ・ 2本指で大きさ</p><div class="dk-row c"><button class="dk-btn" data-a="crop0">${icon('undo', 16)}元の画角にもどす</button></div>`;
    else if (tab === 'pen') {
      const top = pen.pen === 's' ? `<div class="dk-row sws">${STAMPS.map(id => `<button class="dk-sp" data-sp="${id}" aria-label="${(SMALL.find(x => x[0] === id) || [, id])[1]}" aria-pressed="${pen.sp === id}"><img src="assets/deco/${id}.png" alt=""></button>`).join('')}</div>`
        : pen.pen === 'r' ? '<p class="dk-hint dk-rh">にじ色のペン（色はえらばなくて大丈夫）</p>' : `<div class="dk-row sws">${sw('pc', PEN_COLORS, pen.c)}</div>`;
      opts.innerHTML = `${top}
      <div class="dk-row"><span class="dk-ws"><button class="dk-w" data-pw="${(pen.w + 1) % 3}" aria-label="線の太さ：${['細い', 'ふつう', '太い'][pen.w]}（たたくと変わる）"><i style="--d:${[5, 9, 15][pen.w]}px"></i><small>${['細', '中', '太'][pen.w]}</small></button>
        <button class="dk-w dk-stab" data-ps="${(pen.st + 1) % 4}" aria-label="手ブレ補正：${STAB_N[pen.st]}（たたくと変わる）"><small>補正</small><b>${STAB_N[pen.st]}</b></button></span>
      <span class="dk-pens">${PENS.map(([k, n]) => `<button class="dk-pb" data-pen="${k}" aria-pressed="${pen.pen === k}" aria-label="${n}"><canvas width="96" height="40"></canvas><small>${n}</small></button>`).join('')}</span></div>`;
      // ペンの見本（本物の描き方で、いまの色と太さの波線）
      const wave = []; for (let i = 0; i <= 24; i++) { const x = .08 + i / 24 * .84; wave.push(Math.round(x * 1000), Math.round((.2 + Math.sin(i / 24 * 6.283) * .09) * 1000)); }
      const ids = [...STAMPS, 'kirakira'];
      Promise.all(ids.map(id => stImg(id).then(i => env.img.set(id, i)).catch(() => {}))).then(() => opts.querySelectorAll('.dk-pb').forEach(b => {
        const cvs = b.querySelector('canvas'), g = cvs.getContext('2d'), k = b.dataset.pen; g.clearRect(0, 0, 96, 40);
        if (k === 'e') { g.fillStyle = 'rgba(255,253,248,.35)'; g.fillRect(8, 12, 80, 16); g.globalCompositeOperation = 'destination-out'; }
        drawPen(g, { t: 'pen', pen: k === 'e' ? 'n' : k, c: pen.c === '#2B2A4C' ? '#FFFDF8' : pen.c, w: k === 's' ? .004 : k === 'k' ? .03 : .026, p: wave, id: pen.sp, s: 7 }, 96, env); g.globalCompositeOperation = 'source-over';
      }));
    }
    else if (tab === 'text') opts.innerHTML = `<div class="dk-row c"><button class="dk-btn big" data-a="text">＋ 文字を入れる</button></div><p class="dk-hint">チェキをたたいても入れられます ・ えらんだ文字をもう1回たたくと、なおせます</p>`;
    else if (tab === 'doodle') {
      opts.innerHTML = `<div class="dk-row c dk-jump">${LN.map(([n], i) => `<button class="dk-chip" data-jump="${i}" aria-pressed="${i === 0}">${n}</button>`).join('')}</div>
        <div class="dk-strip" role="group" aria-label="らくがき">${LN.map(([n, p, ids]) => `<span class="dk-gl">${n}</span>` + ids.map(id => `<button class="dk-st ln" data-ln="${p}_${id}" aria-label="${n}"><img src="assets/deco/ln/ln_${p}_${id}.png" alt="" loading="lazy"></button>`).join('')).join('')}</div>
        <div class="dk-row sws">${sw('lc', PEN_COLORS, lnc)}</div><p class="dk-hint">吹き出しと帯は、えらんでもう1回たたくと字が書けます ・ 色は、えらんだ絵にも つきます</p>`;
      const strip = opts.querySelector('.dk-strip'), gl = [...strip.querySelectorAll('.dk-gl')], jb = [...opts.querySelectorAll('[data-jump]')];
      const mark = k => jb.forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
      let jumping = 0;
      jb.forEach(b => b.onclick = () => { const k = +b.dataset.jump; mark(k); jumping = Date.now(); strip.scrollLeft = gl[k].offsetLeft - strip.offsetLeft - 14; });
      strip.addEventListener('scroll', () => { if (Date.now() - jumping < 300) return; const x = strip.scrollLeft + 40; let k = 0; gl.forEach((g, i) => { if (g.offsetLeft - strip.offsetLeft <= x) k = i; });
        if (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2) k = gl.length - 1; mark(k); }, { passive: true });
    }
    else if (tab === 'data') opts.innerHTML = `<div class="dk-row c wrap">${DATA.map(([k, n]) => `<button class="dk-chip big" data-data="${k}">${n}</button>`).join('')}</div><p class="dk-hint">えらんだデータをもう1回たたくと、形が変わります</p>`;
    else {
      const G = ['推し', 'シール', 'テープ', 'わく'];
      opts.innerHTML = `<div class="dk-row c dk-jump">${G.map((n, i) => `<button class="dk-chip" data-jump="${i}" aria-pressed="${i === 0}">${n}</button>`).join('')}</div>
        <div class="dk-strip" role="group" aria-label="シール"><span class="dk-gl">推し</span><span class="dk-faces"></span>
        <span class="dk-gl">シール</span>${SMALL.map(([id, n]) => `<button class="dk-st" data-st="${id}" aria-label="${n}"><img src="assets/deco/${id}.png" alt=""></button>`).join('')}
        <span class="dk-gl">テープ</span>${TAPES.map(([id, n]) => `<button class="dk-st tape" data-st="${id}" aria-label="${n}"><img src="assets/deco/${id}.png" alt=""></button>`).join('')}
        <span class="dk-gl">わく</span>${FRAMES.map(([id, n]) => `<button class="dk-st" data-st="${id}" aria-label="${n}"><img src="assets/deco/${id}.png" alt=""></button>`).join('')}</div>`;
      // 上の「推し・シール・テープ・わく」で、その列へ飛ぶ（顔が20こあるので、シールまで遠い）
      const strip = opts.querySelector('.dk-strip'), gl = [...strip.querySelectorAll('.dk-gl')], jb = [...opts.querySelectorAll('[data-jump]')];
      const mark = k => jb.forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
      let jumping = 0;
      jb.forEach(b => b.onclick = () => { const k = +b.dataset.jump; mark(k); jumping = Date.now(); strip.scrollLeft = gl[k].offsetLeft - strip.offsetLeft - 14; });
      strip.addEventListener('scroll', () => { if (Date.now() - jumping < 300) return; const x = strip.scrollLeft + 40; let k = 0; gl.forEach((g, i) => { if (g.offsetLeft - strip.offsetLeft <= x) k = i; });
        if (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2) k = gl.length - 1; mark(k); }, { passive: true });
      faceList(card).then(list => { const box = opts.querySelector('.dk-faces'); if (!box) return;
        box.innerHTML = list.map(([id, n]) => `<button class="dk-st face" data-face="${esc(id)}" aria-label="推しの顔（${esc(n)}）"><canvas></canvas></button>`).join('');
        box.querySelectorAll('[data-face]').forEach(b => faceCanvas(card, b.dataset.face).then(c => { const t = b.querySelector('canvas'); t.width = c.width; t.height = c.height; t.getContext('2d').drawImage(c, 0, 0); }).catch(() => b.remove()));
      }).catch(() => {});
    }
  }
  // 新しい飾りの場所：シールは写真の窓の中を順に（重ならないように）、文字とデータはチェキの下の白い所から
  const SPOTS = [[.5, .5], [.27, .25], [.73, .25], [.27, .75], [.73, .75], [.5, .17], [.5, .85], [.22, .5], [.78, .5]];   // 窓の中の場所（0〜1）
  const spot = kind => { const n = deco.items.filter(i => i.t !== 'pen').length;
    if (kind === 'photo') return { x: .5, y: WY + WH * [.14, .3, .46][n % 3] };   // 文字：写真の上のほう（空）に出す。キャラは下にいるので
    if (kind === 'text') { const y0 = (WY + WH + RATIO) / 2, k = n % 4; return { x: [.5, .5, .3, .7][k], y: [y0, WY + WH * .82, y0, y0][k] }; }
    const [x, y] = SPOTS[n % SPOTS.length]; return { x: WX + x * WW, y: WY + y * WH }; };
  const need2 = () => Promise.all(deco.items.map(it => need(env, it))).catch(() => {});   // もどす・やりなおすで出てきた飾りの絵を読む
  async function add(it) { await need(env, it); push(); deco.items.push(it); sel = it; if (!calm) pop = { it, t: performance.now() }; redraw(); }   // 置いた物はえらんだ状態で、少しはずむ

  // 文字を入れる・なおす（ストーリーズのように、画面の上で打つ）
  // 吹き出し・帯の中の字（字の形はペン。大きさは、形に合わせて自動）
  function openSay(item) {
    if (!item) return; const t = document.createElement('div'); t.className = 'dk-text';
    t.innerHTML = `<div class="dk-tbar"><button data-t="cancel">やめる</button><span class="dk-fonts"></span><button data-t="ok" class="dk-ok">OK</button></div>
      <div class="dk-tin"><textarea rows="2" maxlength="40" aria-label="中に書く字" placeholder="中に書く字"></textarea></div>`;
    root.append(t);
    const ta = t.querySelector('textarea'); ta.value = item.s || ''; ta.style.fontFamily = FONTS.pen[0]; ta.style.color = '#FFFDF8'; setTimeout(() => ta.focus(), 50);
    t.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.t === 'cancel') t.remove();
      else if (b.dataset.t === 'ok') { const s = ta.value.replace(/\s+$/, ''); t.remove(); if (deco.items.indexOf(item) < 0 || s === (item.s || '')) return; push(); if (s) item.s = s; else delete item.s; await need(env, item); redraw(); }
    });
  }
  function openText(item, at) {
    const t = document.createElement('div'); t.className = 'dk-text';
    let st = item ? { f: item.f, c: item.c, bg: item.bg } : { ...txt };
    t.innerHTML = `<div class="dk-tbar"><button data-t="cancel">やめる</button><span class="dk-fonts">${Object.entries(FONTS).map(([k, F]) => `<button data-tf="${k}" style="font-family:${F[0].replace(/"/g, "'")};font-weight:${F[1]}">${F[2]}</button>`).join('')}</span><button data-t="ok" class="dk-ok">OK</button></div>
      <div class="dk-tin"><textarea rows="2" maxlength="60" aria-label="入れる文字" placeholder="文字を入れる"></textarea></div>
      <div class="dk-trow"><span class="dk-bgs">${TEXT_BG.map(([k, n]) => `<button class="dk-chip" data-tb="${k}">${n}</button>`).join('')}</span><span class="dk-row sws">${sw('tc', PEN_COLORS, st.c)}</span></div>`;
    root.append(t);
    const ta = t.querySelector('textarea'); ta.value = item?.s || '';
    const look = () => {
      const F = FONTS[st.f]; ta.style.fontFamily = F[0]; ta.style.fontWeight = F[1]; ta.style.color = st.c;
      const o = light(st.c) ? '#2B2A4C' : '#FFFDF8';
      ta.style.background = st.bg === 'b' ? o : 'transparent'; ta.style.textShadow = st.bg === 'o' ? [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].map(([x, y]) => `${x * 2.5}px ${y * 2.5}px 0 ${o}`).join(',') : st.bg === 's' ? `0 2px 7px ${light(st.c) ? 'rgba(20,19,41,.75)' : 'rgba(255,253,248,.9)'}` : st.bg === 'g' ? `0 0 6px ${st.c},0 0 14px ${st.c}` : 'none';
      t.querySelectorAll('[data-tf]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tf === st.f)));
      t.querySelectorAll('[data-tb]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tb === st.bg)));
      t.querySelectorAll('[data-tc]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tc === st.c)));
      ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px';
    };
    look(); setTimeout(() => ta.focus(), 50);
    ta.addEventListener('input', look);
    t.addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.tf) { st.f = d.tf; look(); } else if (d.tb) { st.bg = d.tb; look(); } else if (d.tc) { st.c = d.tc; look(); }
      else if (d.t === 'cancel') t.remove();
      else if (d.t === 'ok') {
        const s = ta.value.replace(/\s+$/, ''); txt = { ...st }; t.remove();
        if (item) { const i = deco.items.indexOf(item); if (i < 0) return; push(); if (!s) deco.items.splice(i, 1); else { Object.assign(item, st, { s }); await need(env, item); } redraw(); }
        else if (s) { const p = at || spot('photo'); add({ t: 'text', s, ...st, x: p.x, y: p.y, k: Math.min(.11, .8 / Math.max(1, ...s.split(String.fromCharCode(10)).map(l => l.length))), r: at ? 0 : -.07 }); /* 写真の上に大きく・少し右上がりで出す（2026-12-11 くりた「写真の上にもでっかく書きたい」。前は下の白い所に .075） */ }
      }
    });
  }

  // 指の操作
  const pts = new Map(); let drag = null, pinch = null, crop0 = null, guide = {};
  // ペン：指の点 → 手ブレ補正 → 線へ。止まっていても毎フレーム最後の位置を入れて、線が指に追いつく
  const emit = q => { const L = stroke.sp[stroke.sp.length - 1]; if (L && Math.hypot(q[0] - L[0], q[1] - L[1]) < .75) return; stroke.sp.push(q);
    const R = stroke.r; cur.p.push(Math.round((q[0] - R.left) / R.width * 1000), Math.round((q[1] - R.top) / R.width * 1000)); redraw(); };
  const feed = (x, y, t) => { stroke.raw = { x, y, t }; emit(stroke.f ? stroke.f(x, y, t) : [x, y]); };
  const tick = () => { if (!stroke) return; const now = performance.now() / 1000, r = stroke.raw; if (stroke.f && r && now - r.t > .03) emit(stroke.f(r.x, r.y, now)); requestAnimationFrame(tick); };
  function finish() {
    const r = stroke.raw; if (stroke.f && r) { let t = Math.max(r.t, performance.now() / 1000); for (let i = 0; i < 40; i++) { t += 1 / 60; const q = stroke.f(r.x, r.y, t); emit(q); if (Math.hypot(q[0] - r.x, q[1] - r.y) < .5) break; } }
    if (stroke.sig && stroke.sp.length > 2) { const R = stroke.r; cur.p = afterSmooth(stroke.sp, stroke.sig).flatMap(([x, y]) => [Math.round((x - R.left) / R.width * 1000), Math.round((y - R.top) / R.width * 1000)]); }
    if (!cur.p.length) return; cur.p = simplify(cur.p, 1.2); push(); deco.items.push(cur); penDirty = true;
  }
  //   吸いついたときに、ごく短くふるえる（ふるえられるスマホだけ）
  const snapNow = n => { const was = guide; guide = { ...guide, ...n }; if ((n.x !== undefined && was.x === undefined) || (n.y !== undefined && was.y === undefined) || (n.r && !was.r)) navigator.vibrate?.(8); };
  const toCk = (x, y) => { const r = cv.getBoundingClientRect(); return [(x - r.left) / r.width, (y - r.top) / r.width]; };
  //   あたり：まず見た目（まわり 2.5%）に当たる前の物。なければ、指のまわり 22px（44px の四角）に入る物の中で、いちばん近い物
  const hit = (x, y) => { const h = 22 / (cv.getBoundingClientRect().width || 300); let best = -1, bd = 1e9;
    for (let i = deco.items.length - 1; i >= 0; i--) { const it = deco.items[i]; if (it.t === 'pen') continue; const L = lay(it, 1000, env); if (!L) continue;
      const dx = x - it.x, dy = y - it.y, c = Math.cos(-(it.r || 0)), s = Math.sin(-(it.r || 0)), lx = dx * c - dy * s, ly = dx * s + dy * c, m = .025;
      if (Math.abs(lx) <= L.w / 2 + m && Math.abs(ly) <= L.h / 2 + m) return i;
      const ex = Math.max(0, Math.abs(lx) - L.w / 2), ey = Math.max(0, Math.abs(ly) - L.h / 2);
      if (ex <= h && ey <= h) { const d = Math.hypot(ex, ey); if (d < bd) { bd = d; best = i; } } }
    return best; };
  //   2本指の相手：指の下の物 → 2本の指のまん中にいちばん近い物（チェキのはばの 30% まで）
  const near = (x, y) => { let best = -1, bd = .3; deco.items.forEach((it, i) => { if (it.t === 'pen') return; const d = Math.hypot(it.x - x, it.y - y); if (d < bd) { bd = d; best = i; } }); return best; };
  const two = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, a: Math.atan2(b[1] - a[1], b[0] - a[0]), mx: (a[0] + b[0]) / 2, my: (a[1] + b[1]) / 2 }; };
  const overTrash = (x, y) => { const r = trash.getBoundingClientRect(); return Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2)) < r.width / 2 + 16; };
  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('.dk-trash,.dk-selbar')) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]); try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    const [x, y] = toCk(e.clientX, e.clientY);
    if (pts.size === 2) {   // 2本目の指：シールの大きさ・角度、または写真の大きさ
      cur = null; stroke = null; const g = two();
      if (tab === 'photo') pinch = { ...g, s: deco.crop.s, cx: deco.crop.x, cy: deco.crop.y };
      else if (tab !== 'pen') {
        let i = drag && drag.i >= 0 ? drag.i : hit(x, y); if (i < 0) { const [mx, my] = toCk(g.mx, g.my); i = near(mx, my); }
        if (i >= 0) { if (!drag) drag = { i, sx: e.clientX, sy: e.clientY, x0: deco.items[i].x, y0: deco.items[i].y, moved: 99, t: performance.now(), x, y, pushed: false };
          drag.i = i; const it = deco.items[i]; sel = it; pinch = { ...g, k: it.k, r: it.r || 0, i }; if (!drag.pushed) { push(); drag.pushed = true; } } }
      redraw(); return;
    }
    if (pts.size > 2) return;
    if (tab === 'pen') {   // 描きはじめ。点は手ブレ補正を通してから、画面の px → チェキの数（×1000）
      const P = pen.pen === 'e' ? STAB[1] : STAB[pen.st];
      cur = { t: 'pen', pen: pen.pen, c: pen.c, w: PEN_W[pen.w], p: [] }; if (pen.pen === 's') cur.id = pen.sp; if (pen.pen === 's' || pen.pen === 'k') cur.s = 1 + Math.floor(Math.random() * 1e9);
      stroke = { f: P ? oneEuro(P.min, P.beta) : null, sig: P?.sig || 0, r: cv.getBoundingClientRect(), raw: null, sp: [] };
      feed(e.clientX, e.clientY, e.timeStamp / 1000); drag = null; requestAnimationFrame(tick); return; }
    if (tab === 'photo') { crop0 = { ...cropBox(deco.crop, A), px: e.clientX, py: e.clientY, pushed: false }; return; }
    const i = hit(x, y);
    drag = { i, sx: e.clientX, sy: e.clientY, x0: i >= 0 ? deco.items[i].x : 0, y0: i >= 0 ? deco.items[i].y : 0, moved: 0, t: performance.now(), x, y, pushed: false };
  });
  stage.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
    const W = cv.getBoundingClientRect().width || 1;
    if (pinch && pts.size === 2) {
      const g = two();
      if (tab === 'photo') { const s = pinch.s * g.d / pinch.d, b = cropBox({ s, x: pinch.cx - (g.mx - pinch.mx) / W / (WW * s), y: pinch.cy - (g.my - pinch.my) / W / (WW * s * A) }, A); if (!pinch.pushed) { push(); pinch.pushed = true; } deco.crop = { s: b.s, x: b.x, y: b.y }; }
      else { const it = deco.items[pinch.i]; if (it) { it.k = clamp(pinch.k * g.d / pinch.d, it.t === 'text' || it.t === 'data' ? .025 : .05, it.t === 'text' || it.t === 'data' ? .4 : 1.6); let r = pinch.r + (g.a - pinch.a); const r0 = Math.round(r / (Math.PI * 2)) * Math.PI * 2; snapNow({ r: Math.abs(r - r0) < .052 }); it.r = guide.r ? r0 : r; } }
      redraw(); return;
    }
    if (pts.size !== 1) return;
    if (cur) { const list = e.getCoalescedEvents ? e.getCoalescedEvents() : []; for (const ev of (list.length ? list : [e])) feed(ev.clientX, ev.clientY, ev.timeStamp / 1000); return; }
    if (crop0) { const dx = (e.clientX - crop0.px) / W, dy = (e.clientY - crop0.py) / W; if (!crop0.pushed && Math.hypot(dx, dy) > .005) { push(); crop0.pushed = true; }
      const b = cropBox({ s: crop0.s, x: crop0.x - dx / crop0.w, y: crop0.y - dy / crop0.h }, A); deco.crop = { s: b.s, x: b.x, y: b.y }; redraw(); return; }
    if (!drag || drag.i < 0) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy; drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
    if (drag.moved < 6) return;
    if (!drag.pushed) { push(); drag.pushed = true; sel = deco.items[drag.i]; }   // 動かした物をえらぶ（重ね順は「前へ・後ろへ」のボタンで）
    const it = deco.items[drag.i]; let nx = clamp(drag.x0 + dx / W, -.1, 1.1), ny = clamp(drag.y0 + dy / W, -.1, RATIO + .1);
    const sn = 6 / W, gy = [WY + WH / 2, RATIO / 2, (WY + WH + RATIO) / 2].find(v => Math.abs(ny - v) < sn), gx = Math.abs(nx - .5) < sn ? .5 : undefined;
    snapNow({ x: gx, y: gy }); it.x = gx ?? nx; it.y = gy ?? ny;
    root.classList.add('dragging'); drag.overTrash = overTrash(e.clientX, e.clientY); trash.classList.toggle('on', drag.overTrash); redraw();
  });
  const end = e => {
    if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId);
    if (pinch) { if (pts.size < 2) { pinch = null; guide.r = false; if (drag) { drag.moved = 99; const it = deco.items[drag.i], [px, py] = [...pts.values()][0] || [0, 0]; if (it) { drag.x0 = it.x; drag.y0 = it.y; drag.sx = px; drag.sy = py; } } } if (pts.size) return; }
    if (cur) { if (e.type !== 'pointercancel') finish(); cur = null; stroke = null; redraw(); return; }
    if (crop0) { crop0 = null; return; }
    const d = drag; drag = null; guide = {}; root.classList.remove('dragging'); trash.classList.remove('on');
    if (!d || e.type === 'pointercancel') { redraw(); return; }
    if (d.overTrash && d.i >= 0) { deco.items.splice(d.i, 1); redraw(); return; }   // ごみ箱で消す（push は動かしはじめにした）
    if (d.moved < 8) {   // たたいた：1回目はえらぶ。えらんだ物をもう1回たたくと、文字はなおす・データは形が変わる
      if (d.i >= 0) { const it = deco.items[d.i];
        if (sel !== it) sel = it;
        else if (it.t === 'text') openText(it);
        else if (it.t === 'ln' && LN_BOX[it.id]) openSay(it);
        else if (it.t === 'data') { push(); it.f = DSTYLE[(DSTYLE.indexOf(it.f) + 1) % DSTYLE.length]; }
      } else if (sel) sel = null;   // 何もない所をたたくと、えらぶのをやめる
      else if (tab === 'text') openText(null, { x: clamp(d.x, .1, .9), y: clamp(d.y, .1, RATIO - .1) });
    }
    redraw();
  };
  stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
  // パソコン：ホイールで大きさ、Shift＋ホイールで角度（写真のタブでは写真の大きさ）
  stage.addEventListener('wheel', e => {
    e.preventDefault(); const f = e.deltaY < 0 ? 1.08 : 1 / 1.08;
    if (tab === 'photo') { const b = cropBox({ ...deco.crop, s: deco.crop.s * f }, A); deco.crop = { s: b.s, x: b.x, y: b.y }; redraw(); return; }
    const [x, y] = toCk(e.clientX, e.clientY), i = hit(x, y); if (i < 0) return; const it = deco.items[i];
    if (e.shiftKey) it.r = (it.r || 0) + (e.deltaY < 0 ? 1 : -1) * .06; else it.k = clamp(it.k * f, .025, 1.6); redraw();
  }, { passive: false });

  const changed = () => JSON.stringify(deco) !== (orig === 'null' ? JSON.stringify({ v: 1, crop: { ...DEF_CROP }, items: [] }) : orig);
  const close = () => { ro.disconnect(); document.removeEventListener('keydown', onKey); root.remove(); document.querySelector('.savepick')?.remove(); };
  function done() {
    const empty = !deco.items.length && plainCrop(deco.crop);
    if (!changed()) { close(); return; }
    if (!setDeco(card.id, empty ? null : deco)) { saveFailed(empty); return; }   // 保存できなかった：画面は閉じない（デコを消さない）
    close(); onDone();
    toast(empty ? 'デコを消しました（元のカードにもどりました）' : 'デコを残しました。いつでもなおせます');
  }
  // 保存できなかったときの知らせ（2026-12-14 くりた「保存のあやうい所」）。デコの画面はそのまま。「チェキで保存」で、いまの絵をスマホに残せる
  function saveFailed(empty) {
    const s = document.createElement('div'); s.className = 'savepick'; s.setAttribute('role', 'alertdialog'); s.setAttribute('aria-label', '保存できませんでした');
    s.innerHTML = `<div class="sp-box"><b>保存できませんでした</b><p class="sp-note">スマホの中の、このアプリの置き場所が いっぱいのようです。${empty ? '' : 'デコは、まだ消えていません。<br>「チェキで保存」で、いまの絵をスマホに残せます。'}</p>
      ${empty || !photo ? '' : '<button data-s="cheki">チェキで保存<small>いまのデコを、絵にしてスマホに残す</small></button>'}<button data-s="" class="sp-x">デコの画面にもどる</button></div>`;
    s.addEventListener('click', async e => { const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.s !== 'cheki') { s.remove(); return; }
      b.disabled = true;
      try {
        const c = await chekiImage(place, { ...card, deco }, photo), blob = await new Promise(r => c.toBlob(r, 'image/png')), name = `tabiquest-${place.id}-${fmtDate(card.at, '')}-c.png`;
        const file = new File([blob], name, { type: 'image/png' });
        if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: place.name }); return; } catch (err) { if (err.name === 'AbortError') return; } }
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      } catch (err) { alert('絵を作れませんでした。画面を撮って（スクリーンショット）残してください'); } finally { b.disabled = false; }
    });
    document.body.append(s);
  }
  const quit = () => { if (changed() && !confirm('デコをやめて、とじますか？（なおした所は残りません）')) return; close(); };
  const onKey = e => {
    if (document.querySelector('.savepick')) { if (e.key === 'Escape') document.querySelector('.savepick').remove(); return; }
    if (root.querySelector('.dk-text')) { if (e.key === 'Escape') root.querySelector('.dk-text').remove(); return; }
    if (e.key === 'Escape') quit(); else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))) redoB.click(); else if ((e.ctrlKey || e.metaKey) && e.key === 'z') undoB.click();
    else if ((e.key === 'Delete' || e.key === 'Backspace') && sel) selBar.querySelector('[data-s="del"]').click();
  };
  document.addEventListener('keydown', onKey);
  root.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b || b.closest('.dk-text')) return; const d = b.dataset;
    if (d.tab) { tab = d.tab; fillOpts(); redraw(); return; }
    if (d.s) {   // えらんだ飾りのボタン
      const i = deco.items.indexOf(sel); if (i < 0) return; const L = deco.items;
      if (d.s === 'del') { push(); L.splice(i, 1); sel = null; }
      else if (d.s === 'dup') { push(); const c = JSON.parse(JSON.stringify(sel)); c.x = clamp(c.x + .07, .05, .95); c.y = clamp(c.y + .07, .05, RATIO - .05); L.push(c); sel = c; if (!calm) pop = { it: c, t: performance.now() }; }
      else if (d.s === 'flip') { push(); if (sel.fx) delete sel.fx; else sel.fx = 1; }
      else if (d.s === 'fill') { push(); sel.fl = sel.fl ? 0 : 1; }
      else { const up = d.s === 'fwd'; let j = i + (up ? 1 : -1); while (L[j] && L[j].t === 'pen') j += up ? 1 : -1; if (!L[j]) return; push(); L.splice(i, 1); L.splice(j, 0, sel); }
      redraw(); return;
    }
    if (d.a === 'x') quit();
    else if (d.a === 'done') done();
    else if (d.a === 'undo' || d.a === 'redo') { const from = d.a === 'undo' ? hist : fut, to = d.a === 'undo' ? fut : hist; if (!from.length) return;
      to.push(JSON.stringify(deco)); deco = JSON.parse(from.pop()); sel = null; penDirty = true; undoB.disabled = !hist.length; redoB.disabled = !fut.length; await need2(); redraw(); }
    else if (d.a === 'clear') { if (!deco.items.length && plainCrop(deco.crop)) return; if (!confirm('デコをぜんぶ消しますか？（チェキのわくもなくなり、元のカードにもどります）')) return; push(); deco = { v: 1, crop: { ...DEF_CROP }, items: [] }; penDirty = true; redraw(); }
    else if (d.a === 'crop0') { if (plainCrop(deco.crop)) return; push(); deco.crop = { ...DEF_CROP }; redraw(); }
    else if (d.a === 'text') openText(null);
    else if (d.pc || d.pw || d.pen || d.ps || d.sp) {
      if (d.pc) { pen.c = d.pc; if (pen.pen === 'e') pen.pen = 'n'; } else if (d.pw) pen.w = +d.pw; else if (d.pen) pen.pen = d.pen; else if (d.ps) pen.st = +d.ps; else pen.sp = d.sp;
      try { localStorage.setItem('tq.decoPen', JSON.stringify(pen)); } catch (err) {} fillOpts();
    }
    else if (d.data) {
      if ((d.data === 'temp' || d.data === 'all') && card.temp == null) {
        toast('その日の気温を調べています…'); const t = await fetchTemp(card, place);
        if (t != null) setTemp(card.id, t), card.temp = Math.round(t * 10) / 10;
        else if (d.data === 'temp') { toast('この日の気温は、わかりませんでした'); return; }
      }
      const p = spot('text'); add({ t: 'data', d: d.data, f: 'label', x: p.x, y: p.y, k: .055, r: 0 });
    }
    else if (d.ln) { const p = spot(), bub = !!LN_BOX[d.ln];   // 吹き出し・帯：はじめは こい線＋中は白。ほかは白い線（写真の上）。色をえらんでいたら その色
      await add({ t: 'ln', id: d.ln, c: lnc || (bub ? '#2B2A4C' : '#FFFDF8'), fl: bub && !LN_NOFILL.has(d.ln) ? 1 : 0, x: p.x, y: p.y, k: LN_K(d.ln), r: 0 }); if (d.ln.startsWith('fk_')) openSay(sel); }
    else if (d.lc) { lnc = d.lc; if (sel?.t === 'ln') { push(); sel.c = lnc; } fillOpts(); redraw(); }
    else if (d.st) { const p = spot(); add({ t: 'st', id: d.st, x: p.x, y: p.y, k: DEF_K(d.st), r: d.st.startsWith('tape_') ? -.12 : 0 }); }
    else if (d.face !== undefined) { const p = spot(); add({ t: 'face', face: d.face, x: p.x, y: p.y, k: .26, r: 0 }); }
  });
  fillOpts(); requestAnimationFrame(fitCk);
  return close;
}

// ためし・ボードの見本を作るため（手ブレ補正とペンの描き方を、そのまま外から使う）
export const penLab = { oneEuro, afterSmooth, simplify, drawPen, STAB, PEN_W, stImg };
