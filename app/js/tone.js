// 実写の色：フィルム風の色（プリセット）と、露光・コントラストなどの調整（2026-12-02 くりた：
//   「フィルムシミュレーションみたいなのがあって、その下に露光とかシャドウとか彩度とか、Lightroomてきなことができると嬉しい」）。
//   しくみは3段：①色ごとの表（R・G・B それぞれ 256 この数）→ ②彩度（3×3 の行列）→ ③色ごとの表（モノクロに色をのせるときだけ）
//   ・画面で見るときは、同じ3段を SVG のフィルターにして canvas にかける（スマホの GPU が計算する。カメラが映っている間も重くない）
//   ・保存するときは、同じ計算を JS で1回かける（grade）。2つが同じ色になるように、どちらも sRGB の数字のまま計算する
//   色は、写真にも推しにも、同じようにかける（design/ゲームの構成.md の K-20「どちらにもかける」）
//   フィルム風の色の名前と数字は、ここで作った物（どこかの会社のフィルムの名前は使わない）

// 調整（下のバー）。数字はどれも −1〜1（0＝そのまま）
export const ADJ = [['exp', '露光'], ['con', 'コントラスト'], ['hi', 'ハイライト'], ['sh', 'シャドウ'], ['sat', '彩度'], ['temp', '色温度']];
export const ADJ0 = () => ({ exp: 0, con: 0, hi: 0, sh: 0, sat: 0, temp: 0 });

// フィルム風の色。con＝コントラスト、sat＝彩度（1＝そのまま）、gamma＝中間の明るさ（1より大きいと明るい）、
//   gain＝色ごとの強さ、sTint・hTint＝暗い所・明るい所にのせる色、fade＝黒をうかせる、white＝白をおさえる、mono＝色をぬく、post＝色をぬいたあとにのせる色
export const FILMS = [
  { id: '', name: 'そのまま' },
  { id: 'vivid', name: 'あざやか', con: 0.2, sat: 1.3, sTint: [0, 0, 0.01] },
  { id: 'soft', name: 'やわらか', con: -0.14, sat: 0.9, gamma: 1.06, fade: 0.04, gain: [1.03, 1, 0.97] },
  { id: 'classic', name: 'クラシック', con: 0.18, sat: 0.72, gamma: 0.97, sTint: [-0.01, 0.005, 0.02], hTint: [0.015, 0.01, -0.01] },
  { id: 'nega', name: 'ネガ', con: 0.1, sat: 0.95, fade: 0.02, sTint: [-0.02, 0.015, 0.02], hTint: [0.03, 0.015, -0.02] },
  { id: 'cinema', name: 'シネマ', con: -0.1, sat: 0.82, fade: 0.05, white: 0.04, sTint: [-0.025, 0.005, 0.03], hTint: [0.025, 0.01, -0.02] },
  { id: 'fade', name: '色あせ', con: -0.2, sat: 0.7, fade: 0.1, white: 0.03, gain: [1.02, 1, 0.98] },
  { id: 'warm', name: 'ゆうやけ', con: 0.05, sat: 1.08, gain: [1.1, 1, 0.86], hTint: [0.02, 0, -0.02] },
  { id: 'cool', name: 'すずしい', con: 0.05, sat: 0.95, gain: [0.93, 1, 1.1] },
  { id: 'mono', name: 'モノクロ', con: 0.25, mono: true },
  { id: 'sepia', name: 'セピア', con: 0.08, fade: 0.03, mono: true, post: [1.07, 0.98, 0.84] },
];
export const filmById = id => FILMS.find(f => f.id === (id || '')) || FILMS[0];
// 何もかけないか（フィルムなし・調整がぜんぶ 0）
export const isPlain = (film, adj) => !filmById(film).id && ADJ.every(([k]) => !(adj && adj[k]));

const c01 = x => (x < 0 ? 0 : x > 1 ? 1 : x);
// 3段の中身を作る。戻り値：{ l1：[R, G, B の表], s：彩度, l2：[R, G, B の表] か null }
export function toneOf(film, adj) {
  const F = filmById(film), A = { ...ADJ0(), ...(adj || {}) };
  const k = Math.pow(2, 1.3 * A.exp), knee = k > 1 ? 1 / Math.sqrt(k) : 1;   // 露光：光の量を k 倍。明るい所は、白にむかってゆるやかに（白とびしにくく）
  const con = A.con * 0.6 + (F.con || 0), gam = F.gamma || 1, fade = F.fade || 0, white = F.white || 0;
  const gain = [1 + 0.14 * A.temp, 1 + 0.02 * A.temp, 1 - 0.14 * A.temp].map((g, c) => g * (F.gain ? F.gain[c] : 1));   // 色温度：右で赤っぽく、左で青っぽく
  const l1 = [0, 1, 2].map(c => {
    const t = new Uint8ClampedArray(256), sT = F.sTint ? F.sTint[c] : 0, hT = F.hTint ? F.hTint[c] : 0;
    for (let v = 0; v < 256; v++) {
      let x = v / 255;
      if (A.exp) { let lin = Math.pow(x, 2.2) * k; if (lin > knee) lin = knee + (1 - knee) * (1 - Math.exp(-(lin - knee) / (1 - knee))); x = Math.pow(lin, 1 / 2.2); }
      x = c01(x * gain[c]);
      if (A.sh || A.hi) x = c01(x + (A.sh * x * Math.pow(1 - x, 3) + A.hi * Math.pow(x, 3) * (1 - x)) * (0.22 / 0.10547));   // シャドウは暗い所だけ、ハイライトは明るい所だけを動かす（まっ黒・まっ白は動かない）
      if (con) x = c01(0.5 + (x - 0.5) * (1 + con));
      if (gam !== 1) x = Math.pow(x, 1 / gam);
      if (sT || hT) x = c01(x + sT * (1 - x) * (1 - x) + hT * x * x);
      t[v] = Math.round(c01(fade + x * (1 - fade - white)) * 255);
    }
    return t;
  });
  const s = Math.max(0, (1 + A.sat) * (F.mono ? 0 : F.sat == null ? 1 : F.sat));
  const l2 = F.post ? [0, 1, 2].map(c => { const t = new Uint8ClampedArray(256); for (let v = 0; v < 256; v++) t[v] = Math.round(v * F.post[c]); return t; }) : null;
  return { l1, s, l2 };
}

// 絵（RGBA のならび）に、色をかける（その場で書きかえる）
export function grade(a, tone) {
  const r1 = tone.l1[0], g1 = tone.l1[1], b1 = tone.l1[2], s = tone.s, l2 = tone.l2, u = v => (v < 0 ? 0 : v > 255 ? 255 : (v + 0.5) | 0);
  for (let i = 0, n = a.length; i < n; i += 4) {
    let r = r1[a[i]], g = g1[a[i + 1]], b = b1[a[i + 2]];
    if (s !== 1) { const l = 0.299 * r + 0.587 * g + 0.114 * b; r = l + (r - l) * s; g = l + (g - l) * s; b = l + (b - l) * s; }
    if (l2) { r = l2[0][u(r)]; g = l2[1][u(g)]; b = l2[2][u(b)]; }
    a[i] = r; a[i + 1] = g; a[i + 2] = b;
  }
}
// canvas に色をかけた写しを作る（保存するとき）
export function gradedCopy(src, tone) {
  const c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0);
  const im = x.getImageData(0, 0, c.width, c.height); grade(im.data, tone); x.putImageData(im, 0, 0);
  return c;
}
// 小さい見本（フィルムをえらぶ列）：src のまん中を四角く切って、そのフィルムの色をかける
export function filmThumb(cv, src, film) {
  const S = 112; cv.width = S; cv.height = S; const x = cv.getContext('2d', { willReadFrequently: true });
  if (!src || !src.width || !src.height) { x.fillStyle = '#3a3950'; x.fillRect(0, 0, S, S); return; }
  const m = Math.min(src.width, src.height); x.imageSmoothingQuality = 'high';
  x.drawImage(src, (src.width - m) / 2, (src.height - m) * 0.42, m, m, 0, 0, S, S);
  if (film) { const im = x.getImageData(0, 0, S, S); grade(im.data, toneOf(film, null)); x.putImageData(im, 0, 0); }
}

// ---- 画面で見るときの SVG フィルター（同じ3段） ----
const tbl = t => { let o = ''; for (let v = 0; v < 256; v++) o += (v ? ' ' : '') + (t[v] / 255).toFixed(4); return o; };
const IDENT = '0 1';
// フィルターの入れ物（1回だけ画面に入れる）。id：フィルターの名前
export const svgFilter = id => `<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true" focusable="false"><filter id="${id}" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
<feComponentTransfer><feFuncR type="table" tableValues="${IDENT}"/><feFuncG type="table" tableValues="${IDENT}"/><feFuncB type="table" tableValues="${IDENT}"/></feComponentTransfer>
<feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/>
<feComponentTransfer><feFuncR type="table" tableValues="${IDENT}"/><feFuncG type="table" tableValues="${IDENT}"/><feFuncB type="table" tableValues="${IDENT}"/></feComponentTransfer></filter></svg>`;
// フィルターの中身を、tone に合わせる。el：<filter>
export function setFilter(el, tone) {
  const ct = el.querySelectorAll('feComponentTransfer'), f = (n, ch) => ct[n].querySelector('feFunc' + ch), s = tone.s, r = 0.299, g = 0.587, b = 0.114, k = 1 - s;
  ['R', 'G', 'B'].forEach((ch, c) => { f(0, ch).setAttribute('tableValues', tbl(tone.l1[c])); f(1, ch).setAttribute('tableValues', tone.l2 ? tbl(tone.l2[c]) : IDENT); });
  el.querySelector('feColorMatrix').setAttribute('values', [r * k + s, g * k, b * k, 0, 0, r * k, g * k + s, b * k, 0, 0, r * k, g * k, b * k + s, 0, 0, 0, 0, 0, 1, 0].map(v => +v.toFixed(5)).join(' '));
}
