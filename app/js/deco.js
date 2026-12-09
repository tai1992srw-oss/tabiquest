// デコ（K-34、2026-12-10 くりた「チェキに落書きとかする感じ」「カードのほうがメインでデコりたい」「デコなんていつでも消せるでいい」）
//   カードをチェキ（instax mini：フィルム 54×86mm、写真の窓 46×62mm）にして、ペン・文字・旅のデータ・シールで飾る
//   ボードで決めた形（案A）：道具はいつも下（撮影の画面と同じ）。チェキの窓の中の写真は、指で動かす・2本指で大きさ（くりた「中の写真サイズもズームしたりいじれるといいね」）
//   元のカードはそのまま。デコは card.deco に別に残す（1つずつでも、ぜんぶでも消せる。ぜんぶ消すと、ふつうのカードにもどる）
//   card.deco = { v:1, crop:{ s, x, y }, items:[...] }
//     crop：窓の中の写真の大きさ（s：1＝カードのはば が 窓のはば）と、窓のまん中に来るカードの場所（x・y：0〜1）
//     items：下から順。位置と大きさは、チェキのはばを 1 とした数（たては 0〜86/54）。r は回転（ラジアン）
//       ペン    { t:'pen', pen:'n'|'o'|'m'|'e', c, w, p:[x,y,...]（1000倍の整数）}   ペンはいつもシールの下。けしゴムはペンだけ消す
//       文字    { t:'text', s, f, c, bg:'n'|'o'|'b', x, y, k, r }   k：文字の大きさ
//       データ  { t:'data', d, f, x, y, k, r }   d：date・time・place・weather・temp・all、f：形（たたくと変わる）
//       推しの顔 { t:'face', face, x, y, k, r }   k：はば
//       シール  { t:'st', id, x, y, k, r }   k：はば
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
const PENS = [['n', 'ふつう'], ['o', 'ふちどり'], ['m', 'マーカー'], ['e', 'けしゴム']];
const light = c => { const n = parseInt(String(c).slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) > 170; };
function strokePath(g, p, u) {
  const n = p.length >> 1, X = i => p[i * 2] / 1000 * u, Y = i => p[i * 2 + 1] / 1000 * u;
  g.beginPath(); g.moveTo(X(0), Y(0));
  if (n === 1) { g.lineTo(X(0) + .01, Y(0)); return; }
  for (let i = 1; i < n - 1; i++) g.quadraticCurveTo(X(i), Y(i), (X(i) + X(i + 1)) / 2, (Y(i) + Y(i + 1)) / 2);
  g.lineTo(X(n - 1), Y(n - 1));
}
function drawPen(g, it, u) {
  if (!it.p?.length) return;
  const w = (it.w || PEN_W[1]) * u; g.save(); g.lineCap = g.lineJoin = 'round'; strokePath(g, it.p, u);
  if (it.pen === 'e') { g.globalCompositeOperation = 'destination-out'; g.lineWidth = w * 2.4; g.strokeStyle = '#000'; g.stroke(); }
  else if (it.pen === 'm') { g.globalAlpha = .45; g.lineWidth = w * 2.6; g.strokeStyle = it.c; g.stroke(); }
  else if (it.pen === 'o') { g.lineWidth = w * 2.7; g.strokeStyle = light(it.c) ? '#2B2A4C' : '#FFFDF8'; g.stroke(); g.lineWidth = w; g.strokeStyle = it.c; g.stroke(); }
  else { g.lineWidth = w; g.strokeStyle = it.c; g.stroke(); }
  g.restore();
}
function renderPens(c, items, u, extra) {
  const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height);
  for (const it of items) if (it.t === 'pen') drawPen(g, it, u);
  if (extra) drawPen(g, extra, u);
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
const FONTS = { maru: ['"Zen Maru Gothic"', 900, 'まる'], pop: ['"Hachi Maru Pop"', 400, 'ポップ'], magic: ['"Yusei Magic"', 400, 'マジック'], dot: ['DotGothic16', 400, 'ドット'] };
const font = (f, px) => { const F = FONTS[f] || FONTS.maru; return `${F[1]} ${px}px ${F[0]}, "Zen Maru Gothic", sans-serif`; };
const loadFont = (f, s) => (document.fonts?.load ? document.fonts.load(font(f, 40), s || 'あ').catch(() => {}) : Promise.resolve());
const MC = mk(4, 4).getContext('2d');
const measure = (f, px, s) => { MC.font = font(f, px); return MC.measureText(s).width; };
const TEXT_BG = [['n', 'なし'], ['o', 'ふちどり'], ['b', '帯']];

// ---- 旅のデータ ----
const DATA = [['date', '日付'], ['time', '時刻'], ['place', '場所'], ['weather', '天気'], ['temp', '気温'], ['all', 'ぜんぶ']];
const DSTYLE = ['label', 'badge', 'film', 'hand'];   // ラベル・まるいバッジ・フィルムの日付・手書き風
const DFONT = { label: 'maru', badge: 'maru', film: 'dot', hand: 'magic' };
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
  } else if (it.t === 'face') jobs.push(faceCanvas(card, it.face).then(c => env.face.set(it.face || '', c)).catch(() => {}));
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
      g.fillStyle = it.c; lines.forEach((l, i) => g.fillText(l, 0, y0 + i * lh));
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
      });
    } };
  }
  if (it.t === 'face') {
    const c = env.face.get(it.face || ''); if (!c) return null;
    const W = it.k * u, H = W * c.height / c.width;
    return { w: it.k, h: H / u, draw(g) { g.imageSmoothingQuality = 'high'; g.drawImage(c, -W / 2, -H / 2, W, H); } };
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
  g.save(); g.translate(it.x * u, it.y * u); g.rotate(it.r || 0); L.draw(g); g.restore();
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
  else if (items.some(it => it.t === 'pen')) g.drawImage(renderPens(mk(u, H), items, u), 0, 0);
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
const TABS = [['photo', '写真'], ['pen', 'ペン'], ['text', '文字'], ['data', 'データ'], ['sticker', 'シール']];
export function openDeco({ card, place, onDone = () => {} }) {
  const orig = JSON.stringify(card.deco || null);
  let deco = card.deco ? JSON.parse(orig) : { v: 1, crop: { ...DEF_CROP }, items: [] };
  const hist = [], env = { img: new Map(), face: new Map(), icon: new Map(), card, place };
  let tab = 'sticker', pen = { c: '#2B2A4C', w: 1, pen: 'n' }, txt = { f: 'maru', c: '#FFFDF8', bg: 'o' }, photo = null, A = 16 / 9;
  const root = document.createElement('div'); root.className = 'deco'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'カードをデコる');
  root.innerHTML = `<div class="dk-bg" aria-hidden="true"></div>
    <div class="dk-top"><button class="dk-x" data-a="x" aria-label="やめる">${icon('close', 20)}</button>
      <button class="dk-tb" data-a="undo" aria-label="ひとつもどす" disabled>${icon('undo', 18)}<span>もどす</span></button>
      <button class="dk-tb" data-a="clear">ぜんぶ消す</button><button class="dk-ok" data-a="done">できた</button></div>
    <div class="dk-stage"><div class="dk-ck"><canvas class="dk-cv" role="img" aria-label="デコ中のチェキ"></canvas></div></div>
    <div class="dk-panel"><div class="dk-opts"></div><div class="dk-tabs" role="tablist">${TABS.map(([k, n]) => `<button role="tab" data-tab="${k}" aria-selected="false">${n}</button>`).join('')}</div></div>
    <div class="dk-trash" aria-hidden="true">${icon('trash', 24)}</div>`;   // ごみ箱は下の道具の上（チェキの白い所とかさならないように）
  document.body.append(root);
  const stage = root.querySelector('.dk-stage'), ckEl = root.querySelector('.dk-ck'), cv = root.querySelector('.dk-cv'), opts = root.querySelector('.dk-opts'), trash = root.querySelector('.dk-trash'), undoB = root.querySelector('[data-a="undo"]');
  const push = () => { hist.push(JSON.stringify(deco)); if (hist.length > 60) hist.shift(); undoB.disabled = false; };
  let penC = null, penDirty = true, cur = null, raf = 0;
  const redraw = () => { if (!raf) raf = requestAnimationFrame(paint); };
  function paint() {
    raf = 0; const u = cv.width; if (!u) return; const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height);
    if (!penC || penC.width !== cv.width || penC.height !== cv.height) { penC = mk(cv.width, cv.height); penDirty = true; }
    if (penDirty) { renderPens(penC, deco.items, u); penDirty = false; }
    let pens = penC; if (cur) { pens = mk(cv.width, cv.height); const pg = pens.getContext('2d'); pg.drawImage(penC, 0, 0); drawPen(pg, cur, u); }
    drawCheki(g, u, deco, env, { photo, A, pens, ghost: drag?.overTrash ? drag.i : -1 });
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
    else if (tab === 'pen') opts.innerHTML = `<div class="dk-row sws">${sw('pc', PEN_COLORS, pen.c)}</div>
      <div class="dk-row c"><span class="dk-ws"><button class="dk-w" data-pw="${(pen.w + 1) % 3}" aria-label="線の太さ：${['細い', 'ふつう', '太い'][pen.w]}（たたくと変わる）"><i style="--d:${[5, 9, 15][pen.w]}px"></i><small>${['細', '中', '太'][pen.w]}</small></button></span>
      <span class="dk-pens">${PENS.map(([k, n]) => `<button class="dk-chip" data-pen="${k}" aria-pressed="${pen.pen === k}">${n}</button>`).join('')}</span></div>`;
    else if (tab === 'text') opts.innerHTML = `<div class="dk-row c"><button class="dk-btn big" data-a="text">＋ 文字を入れる</button></div><p class="dk-hint">チェキをたたいても入れられます ・ 文字をたたくと、なおせます</p>`;
    else if (tab === 'data') opts.innerHTML = `<div class="dk-row c wrap">${DATA.map(([k, n]) => `<button class="dk-chip big" data-data="${k}">${n}</button>`).join('')}</div><p class="dk-hint">入れたデータをたたくと、形が変わります</p>`;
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
    if (kind === 'text') { const y0 = (WY + WH + RATIO) / 2, k = n % 4; return { x: [.5, .5, .3, .7][k], y: [y0, WY + WH * .82, y0, y0][k] }; }
    const [x, y] = SPOTS[n % SPOTS.length]; return { x: WX + x * WW, y: WY + y * WH }; };
  async function add(it) { await need(env, it); push(); deco.items.push(it); redraw(); }

  // 文字を入れる・なおす（ストーリーズのように、画面の上で打つ）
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
      ta.style.background = st.bg === 'b' ? o : 'transparent'; ta.style.textShadow = st.bg === 'o' ? [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].map(([x, y]) => `${x * 2.5}px ${y * 2.5}px 0 ${o}`).join(',') : 'none';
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
        else if (s) { const p = at || spot('text'); add({ t: 'text', s, ...st, x: p.x, y: p.y, k: .075, r: 0 }); }
      }
    });
  }

  // 指の操作
  const pts = new Map(); let drag = null, pinch = null, crop0 = null;
  const toCk = (x, y) => { const r = cv.getBoundingClientRect(); return [(x - r.left) / r.width, (y - r.top) / r.width]; };
  const hit = (x, y) => { for (let i = deco.items.length - 1; i >= 0; i--) { const it = deco.items[i]; if (it.t === 'pen') continue; const L = lay(it, 1000, env); if (!L) continue;
    const dx = x - it.x, dy = y - it.y, c = Math.cos(-(it.r || 0)), s = Math.sin(-(it.r || 0)), lx = dx * c - dy * s, ly = dx * s + dy * c, m = .025;
    if (Math.abs(lx) <= L.w / 2 + m && Math.abs(ly) <= L.h / 2 + m) return i; } return -1; };
  const two = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, a: Math.atan2(b[1] - a[1], b[0] - a[0]), mx: (a[0] + b[0]) / 2, my: (a[1] + b[1]) / 2 }; };
  const overTrash = (x, y) => { const r = trash.getBoundingClientRect(); return Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2)) < r.width / 2 + 16; };
  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('.dk-trash')) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]); try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    const [x, y] = toCk(e.clientX, e.clientY);
    if (pts.size === 2) {   // 2本目の指：シールの大きさ・角度、または写真の大きさ
      cur = null; const g = two();
      if (tab === 'photo') pinch = { ...g, s: deco.crop.s, cx: deco.crop.x, cy: deco.crop.y };
      else if (drag && drag.i >= 0) { const it = deco.items[drag.i]; pinch = { ...g, k: it.k, r: it.r || 0, i: drag.i }; if (!drag.pushed) { push(); drag.pushed = true; } }
      redraw(); return;
    }
    if (pts.size > 2) return;
    if (tab === 'pen') { cur = { t: 'pen', pen: pen.pen, c: pen.c, w: PEN_W[pen.w], p: [Math.round(x * 1000), Math.round(y * 1000)] }; drag = null; redraw(); return; }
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
      else { const it = deco.items[pinch.i]; if (it) { it.k = clamp(pinch.k * g.d / pinch.d, it.t === 'text' || it.t === 'data' ? .025 : .05, it.t === 'text' || it.t === 'data' ? .4 : 1.6); it.r = pinch.r + (g.a - pinch.a); } }
      redraw(); return;
    }
    if (pts.size !== 1) return;
    if (cur) { const [x, y] = toCk(e.clientX, e.clientY), p = cur.p, X = Math.round(x * 1000), Y = Math.round(y * 1000);
      if (Math.hypot(X - p[p.length - 2], Y - p[p.length - 1]) >= 4) { p.push(X, Y); redraw(); } return; }
    if (crop0) { const dx = (e.clientX - crop0.px) / W, dy = (e.clientY - crop0.py) / W; if (!crop0.pushed && Math.hypot(dx, dy) > .005) { push(); crop0.pushed = true; }
      const b = cropBox({ s: crop0.s, x: crop0.x - dx / crop0.w, y: crop0.y - dy / crop0.h }, A); deco.crop = { s: b.s, x: b.x, y: b.y }; redraw(); return; }
    if (!drag || drag.i < 0) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy; drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
    if (drag.moved < 6) return;
    if (!drag.pushed) { push(); drag.pushed = true; const it = deco.items.splice(drag.i, 1)[0]; deco.items.push(it); drag.i = deco.items.length - 1; }   // 動かすと、いちばん前へ
    const it = deco.items[drag.i]; it.x = clamp(drag.x0 + dx / W, -.1, 1.1); it.y = clamp(drag.y0 + dy / W, -.1, RATIO + .1);
    root.classList.add('dragging'); drag.overTrash = overTrash(e.clientX, e.clientY); trash.classList.toggle('on', drag.overTrash); redraw();
  });
  const end = e => {
    if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId);
    if (pinch) { if (pts.size < 2) { pinch = null; if (drag) drag.moved = 99; } if (pts.size) return; }
    if (cur) { if (e.type !== 'pointercancel') { cur.p = simplify(cur.p, 1.2); push(); deco.items.push(cur); penDirty = true; } cur = null; redraw(); return; }
    if (crop0) { crop0 = null; return; }
    const d = drag; drag = null; root.classList.remove('dragging'); trash.classList.remove('on');
    if (!d || e.type === 'pointercancel') { redraw(); return; }
    if (d.overTrash && d.i >= 0) { deco.items.splice(d.i, 1); redraw(); return; }   // ごみ箱で消す（push は動かしはじめにした）
    if (d.moved < 8) {   // たたいた
      if (d.i >= 0) { const it = deco.items[d.i];
        if (it.t === 'text') openText(it);
        else if (it.t === 'data') { push(); it.f = DSTYLE[(DSTYLE.indexOf(it.f) + 1) % DSTYLE.length]; }
        else if (d.i !== deco.items.length - 1) { push(); deco.items.push(deco.items.splice(d.i, 1)[0]); }   // 前へ
      } else if (tab === 'text') openText(null, { x: clamp(d.x, .1, .9), y: clamp(d.y, .1, RATIO - .1) });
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
  const close = () => { ro.disconnect(); document.removeEventListener('keydown', onKey); root.remove(); };
  function done() {
    const empty = !deco.items.length && plainCrop(deco.crop);
    if (!changed()) { close(); return; }
    setDeco(card.id, empty ? null : deco); close(); onDone();
    toast(empty ? 'デコを消しました（元のカードにもどりました）' : 'デコを残しました。いつでもなおせます');
  }
  const quit = () => { if (changed() && !confirm('デコをやめて、とじますか？（なおした所は残りません）')) return; close(); };
  const onKey = e => {
    if (root.querySelector('.dk-text')) { if (e.key === 'Escape') root.querySelector('.dk-text').remove(); return; }
    if (e.key === 'Escape') quit(); else if ((e.ctrlKey || e.metaKey) && e.key === 'z') root.querySelector('[data-a="undo"]').click();
  };
  document.addEventListener('keydown', onKey);
  root.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b || b.closest('.dk-text')) return; const d = b.dataset;
    if (d.tab) { tab = d.tab; fillOpts(); return; }
    if (d.a === 'x') quit();
    else if (d.a === 'done') done();
    else if (d.a === 'undo') { if (!hist.length) return; deco = JSON.parse(hist.pop()); penDirty = true; undoB.disabled = !hist.length; redraw(); }
    else if (d.a === 'clear') { if (!deco.items.length && plainCrop(deco.crop)) return; if (!confirm('デコをぜんぶ消しますか？（チェキのわくもなくなり、元のカードにもどります）')) return; push(); deco = { v: 1, crop: { ...DEF_CROP }, items: [] }; penDirty = true; redraw(); }
    else if (d.a === 'crop0') { if (plainCrop(deco.crop)) return; push(); deco.crop = { ...DEF_CROP }; redraw(); }
    else if (d.a === 'text') openText(null);
    else if (d.pc) { pen.c = d.pc; if (pen.pen === 'e') pen.pen = 'n'; fillOpts(); }
    else if (d.pw) { pen.w = +d.pw; fillOpts(); }
    else if (d.pen) { pen.pen = d.pen; fillOpts(); }
    else if (d.data) {
      if ((d.data === 'temp' || d.data === 'all') && card.temp == null) {
        toast('その日の気温を調べています…'); const t = await fetchTemp(card, place);
        if (t != null) setTemp(card.id, t), card.temp = Math.round(t * 10) / 10;
        else if (d.data === 'temp') { toast('この日の気温は、わかりませんでした'); return; }
      }
      const p = spot('text'); add({ t: 'data', d: d.data, f: 'label', x: p.x, y: p.y, k: .055, r: 0 });
    }
    else if (d.st) { const p = spot(); add({ t: 'st', id: d.st, x: p.x, y: p.y, k: DEF_K(d.st), r: d.st.startsWith('tape_') ? -.12 : 0 }); }
    else if (d.face !== undefined) { const p = spot(); add({ t: 'face', face: d.face, x: p.x, y: p.y, k: .26, r: 0 }); }
  });
  fillOpts(); requestAnimationFrame(fitCk);
  return close;
}
