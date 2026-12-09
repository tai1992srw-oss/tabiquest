// 頭の向き（横・上下・ナナメ）：今ある点を動かすだけで、頭を球としてまわす（新しい絵は描かない）
//   研究：design/live2d-study（tools/sphere_G.py＝横、sphere_YZ.py＝上下、look_xy_I.py＝ナナメ）。数はそこと同じ
//   横は行ごとに x' = 中心 + dx*cos + z*sin、上下は列ごとに y' = 中心 + dy*cos + z*sin。ちぢむ所は線の色（こい点）を残す
//   tx：横（−1〜1、＋で画面の右を向く）、ty：上下（＋で下を向く）。0,0 のときは使わない（いまの絵のまま）
// 2026-12-09 くりた「シームレスに右上とか左下とか、いろいろ向けると嬉しい」「タップした方を見る」→「いれてみて」

const W = 512, H = 768;
// 1-1 の頭の形（head_nokubi は headOffset でずらした後の位置）。ほかの子は、まだ向きを変えない
export const LOOK_CFG = {
  c1_1: { fcx: 257, ear: { y0: 161, y1: 191, l0: 209, l1: 225, r0: 301, r1: 286 }, brow: 146, eye: 177, nose: 184 },
};

// ---------- 横 ----------
const SIN1 = 0.30, RX_FACE = 56, YC_HEAD = 150, RX_HEADFACE = 76, CHIN_TAPER = 0.25;
const HAIR_Z0 = 10, HAIR_RY = 125, HAIR_RZ = 65, LINE_LUM = 200, NOLUM = 1e9;
const EXTRA = { brow: 8, eye: 8, mouth: 18, nose: 34, ck: 5 }, K_EYE = .5, K_BROW = .15, K_MOUTH = 1.2;
const EAR_NEAR = .3, EAR_FAR = 2.6, CHEEK_B = 10, CHEEK_Y = 185, CHEEK_DX = 46;
const HB_Y0 = 160, HB_Y1 = 220, HF_W0 = 240, HF_W1 = 330, YC_CLIP = 205;
// ---------- 上下 ----------
const SIN_Y = .30, EAR_BACK_V = 32, YCV = 160, HEAD_UP_DOWN = 5, HEAD_DROP = 3;
const EXTRA_V = { brow: 22, eye: 8, mouth: 14, nose: 22, ck: 5 };

// 四捨五入は Python と同じ（.5 は偶数へ）。研究の絵と点までそろえる
const rnd = v => { const f = Math.floor(v), d = v - f; return d > .5 ? f + 1 : d < .5 ? f : (f % 2 === 0 ? f : f + 1); };
const clip01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const lum = v => (v & 255) + ((v >>> 8) & 255) + ((v >>> 16) & 255);
const alpha = v => v >>> 24;

// 画像 → 32bit の点（ABGR）
export function px32(im) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(im, 0, 0); return new Uint32Array(x.getImageData(0, 0, W, H).data.buffer.slice(0));
}
export function toCanvas(a) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(a.buffer.slice(0)), W, H), 0, 0); return c;
}
const empty = () => new Uint32Array(W * H);
const rowsOf = a => { const r = []; for (let y = 0; y < H; y++) { const o = y * W; for (let x = 0; x < W; x++) if (a[o + x] >>> 24) { r.push(y); break; } } return r; };
const colsOf = a => { const has = new Uint8Array(W); for (let i = 0; i < a.length; i++) if (a[i] >>> 24) has[i % W] = 1; const r = []; for (let x = 0; x < W; x++) if (has[x]) r.push(x); return r; };
function bbox(a) { let x0 = W, x1 = -1, y0 = H, y1 = -1, sx = 0, sy = 0, n = 0; for (let i = 0; i < a.length; i++) if (a[i] >>> 24) { const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; y1 = y; sx += x; sy += y; n++; } return n ? { x0, x1, y0, y1, mx: sx / n, my: sy / n, n } : null; }

// 1本の線（長さ N）を、点 i → pp[i] に動かす。逆に引いていちばん近い点、ちぢむ所はこい点（線）を残す
//   pp は単調にする（大きく曲がっても折り返さない）
const PP = new Float64Array(1024), SRC = new Float64Array(1024 * 3);
function moveLine(get, set, N, pp, ll) {
  for (let i = 1; i < N; i++) if (pp[i] < pp[i - 1]) pp[i] = pp[i - 1];
  const lo0 = pp[0] - .5, hi0 = pp[N - 1] + .5;
  // pos（0..N-1）と、その ±0.5 の所が、もとのどこから来るか（np.interp と同じ：外は両はしの値）
  let j = 0;
  const inv = q => { if (q <= pp[0]) return 0; if (q >= pp[N - 1]) return N - 1; while (j < N - 2 && pp[j + 1] <= q) j++; while (j > 0 && pp[j] > q) j--; const d = pp[j + 1] - pp[j]; return d > 1e-9 ? j + (q - pp[j]) / d : j; };
  for (let k = 0; k < N; k++) { SRC[k * 3] = inv(k - .5); SRC[k * 3 + 1] = inv(k); SRC[k * 3 + 2] = inv(k + .5); }
  for (let k = 0; k < N; k++) {
    if (k < lo0 || k > hi0) { set(k, 0); continue; }
    const s = Math.min(N - 1, Math.max(0, rnd(SRC[k * 3 + 1]))); let v = get(s);
    const lo = SRC[k * 3], hi = SRC[k * 3 + 2];
    if (hi - lo > 1.05) {
      const a = Math.max(0, Math.floor(lo + .5)), b = Math.min(N - 1, Math.ceil(hi - .5)); let best = -1, bl = NOLUM;
      for (let i = a; i <= b; i++) { const q = get(i); if (!(q >>> 24)) continue; const l = lum(q); if (l < bl) { bl = l; best = q; } }
      if (best !== -1 && (bl < ll || !(v >>> 24))) v = best;
    }
    set(k, v);
  }
}
// 行ごと：xp(x) = 中心 + dx*(1 - k(1-c)) + z*s*k + follow
function rotRows(src, fcx, zf, s, o = {}) {
  const c = Math.sqrt(1 - s * s), out = empty(), sz = o.signZ ?? 1, ll = o.lineLum ?? LINE_LUM;
  for (const y of rowsOf(src)) {
    const k = o.wrow ? o.wrow(y) : 1, fo = o.follow ? o.follow(y) : 0, base = y * W;
    for (let x = 0; x < W; x++) { const dx = x - fcx; PP[x] = fcx + dx * (1 - k * (1 - c)) + sz * zf(y, dx) * s * k + fo; }
    moveLine(i => src[base + i], (i, v) => { out[base + i] = v; }, W, PP, ll);
  }
  return out;
}
// 列ごと（上下）：yp(y) = YCV + (y-YCV)*c + z*s。hang＝[y0, y1, k]：y0 より下にたれた所は y0 のずれで丸ごと（y1 で k 倍）
function rotCols(src, fcx, zf, s, hang) {
  const c = Math.sqrt(1 - s * s), out = empty();
  for (const x of colsOf(src)) {
    const dx = x - fcx;
    for (let y = 0; y < H; y++) PP[y] = YCV + (y - YCV) * c + zf(dx, y) * s;
    if (hang) { const [y0, y1, k] = hang, d0 = PP[y0] - y0; for (let y = y0 + 1; y < H; y++) { const f = clip01((y - y0) / Math.max(y1 - y0, 1)); PP[y] = y + d0 * (1 - f + f * k); } }
    moveLine(i => src[i * W + x], (i, v) => { out[i * W + x] = v; }, H, PP, NOLUM);
  }
  return out;
}
const roll = (a, dx, dy) => { dx = rnd(dx) | 0; dy = rnd(dy) | 0; if (!dx && !dy) return a; const o = empty(); for (let y = 0; y < H; y++) { const sy = y - dy; if (sy < 0 || sy >= H) continue; for (let x = 0; x < W; x++) { const sx = x - dx; if (sx >= 0 && sx < W) o[y * W + x] = a[sy * W + sx]; } } return o; };
const over = (a, b) => { const o = a.slice(); for (let i = 0; i < o.length; i++) if (b[i] >>> 24) o[i] = b[i]; return o; };
const cut = (a, f) => { const o = empty(); for (let i = 0; i < a.length; i++) if ((a[i] >>> 24) && f(i % W, (i / W) | 0)) o[i] = a[i]; return o; };
// 部品のまん中を中心に、たてに k 倍
function squashV(a, k) {
  const b = bbox(a); if (!b || Math.abs(k - 1) < 1e-3) return a; const cy = (b.y0 + b.y1) / 2, out = empty();
  for (const x of colsOf(a)) { for (let y = 0; y < H; y++) PP[y] = cy + (y - cy) * k; moveLine(i => a[i * W + x], (i, v) => { out[i * W + x] = v; }, H, PP, k < 1 ? NOLUM : -1); }
  return out;
}
// 行ごとに、外の2点をもとの絵の外の2点の色にする（奥でつぶれたふちの線が点線にならない。正面では何も変わらない）
function keepOutline(out, src) {
  out = out.slice();
  for (let y = 0; y < H; y++) {
    const b = y * W; let s0 = -1, s1 = -1, o0 = -1, o1 = -1, ns = 0, no = 0;
    for (let x = 0; x < W; x++) { if (src[b + x] >>> 24) { if (s0 < 0) s0 = x; s1 = x; ns++; } if (out[b + x] >>> 24) { if (o0 < 0) o0 = x; o1 = x; no++; } }
    if (ns < 4 || no < 4) continue;
    const sxs = [], oxs = []; for (let x = s0; x < W && sxs.length < 2; x++) if (src[b + x] >>> 24) sxs.push(x); for (let x = o0; x < W && oxs.length < 2; x++) if (out[b + x] >>> 24) oxs.push(x);
    const sxe = [], oxe = []; for (let x = s1; x >= 0 && sxe.length < 2; x--) if (src[b + x] >>> 24) sxe.push(x); for (let x = o1; x >= 0 && oxe.length < 2; x--) if (out[b + x] >>> 24) oxe.push(x);
    out[b + oxs[0]] = src[b + sxs[0]]; out[b + oxs[1]] = src[b + sxs[1]]; out[b + oxe[0]] = src[b + sxe[0]]; out[b + oxe[1]] = src[b + sxe[1]];
  }
  return out;
}

// 頭の形の準備（髪・顔が変わったときだけ作りなおす）
//   S：もとの部品（32bit）。head（耳つき）、hf、hb、face（顔の部品）、ck（ほお）
export function prepLook(cfg, S) {
  const F = cfg.fcx, E = cfg.ear, R = {};
  // 耳を顔から分ける（顔の後ろへ）。付け根には、顔の輪郭と同じ2段の線（耳の上の行の輪郭の色）をつなぐ
  const face = S.head.slice(), ear = empty(), top = (E.y0 - 1) * W;
  let lx = 0, rx = W - 1; while (lx < W && !(S.head[top + lx] >>> 24)) lx++; while (rx > 0 && !(S.head[top + rx] >>> 24)) rx--;
  const LD = S.head[top + lx], LM = S.head[top + lx + 1], RD = LD, RM = LM;   // 色は左の輪郭（こい線・中くらいの線）を左右に使う（研究の 65,46,44・144,85,77 と同じ。肌の色をかえても合う）
  for (let y = E.y0; y <= E.y1; y++) {
    const f = (y - E.y0) / (E.y1 - E.y0), l = rnd(E.l0 + f * (E.l1 - E.l0)), r = rnd(E.r0 + f * (E.r1 - E.r0)), b = y * W;
    for (let x = 0; x < W; x++) if (x < l || x > r) { ear[b + x] = S.head[b + x]; face[b + x] = 0; }
    face[b + l] = LD; face[b + l + 1] = LM; face[b + r] = RD; face[b + r - 1] = RM;
  }
  R.FACE = face; R.EAR = ear;
  R.EAR_ROOT = new Map(); for (let y = 0; y < H; y++) { let any = false; for (let x = 0; x < W; x++) if (ear[y * W + x] >>> 24) { any = true; break; } if (any) { const f = clip01((y - 161) / 30); R.EAR_ROOT.set(y, [209 + f * 16 - F, 301 - f * 15 - F]); } }
  // 髪の行ごとのはば（左右べつ）。てっぺん（110 より上）は本当のはばより広くしない
  const wl = new Float64Array(H), wr = new Float64Array(H);
  for (let y = 0; y < H; y++) { let a = -1, b = -1; for (let x = 0; x < W; x++) if ((S.hf[y * W + x] | S.hb[y * W + x]) >>> 24) { if (a < 0) a = x; b = x; } if (a >= 0) { wl[y] = Math.max(F - a, 1); wr[y] = Math.max(b - F, 1); } }
  const sm = a => { const o = new Float64Array(H); for (let y = 0; y < H; y++) { let s = 0; for (let k = -7; k <= 7; k++) s += a[Math.min(H - 1, Math.max(0, y + k))]; o[y] = s / 15; } return o; };
  const sl = sm(wl), sr = sm(wr); R.WL = new Float64Array(H); R.WR = new Float64Array(H);
  for (let y = 0; y < H; y++) { R.WL[y] = Math.max(y < 110 ? Math.min(sl[y], wl[y]) : sl[y], 1); R.WR[y] = Math.max(y < 110 ? Math.min(sr[y], wr[y]) : sr[y], 1); }
  // 正面で、後ろ髪が前髪の外に出ている幅（行ごと）と、前髪のはばより外の後ろ髪（テール・長い髪の横。切らない所）
  R.MARGIN = new Map(); R.HB_OUT = empty();
  for (let y = 0; y < H; y++) {
    let f0 = -1, f1 = -1, b0 = -1, b1 = -1; for (let x = 0; x < W; x++) { if (S.hf[y * W + x] >>> 24) { if (f0 < 0) f0 = x; f1 = x; } if (S.hb[y * W + x] >>> 24) { if (b0 < 0) b0 = x; b1 = x; } }
    if (y < 205 && f0 >= 0 && b0 >= 0) R.MARGIN.set(y, [Math.max(0, f0 - b0), Math.max(0, b1 - f1)]);
    if (b0 < 0) continue;
    for (let x = b0; x <= b1; x++) if ((S.hb[y * W + x] >>> 24) && (f0 < 0 || x < f0 - 6 || x > f1 + 6)) R.HB_OUT[y * W + x] = 0xffffffff;
  }
  return R;
}

// 顔の部品を分ける（まゆ・目・鼻・口、左右）
function faceParts(cfg, a) {
  const F = cfg.fcx;
  return { brow_L: cut(a, (x, y) => y < cfg.brow && x < F), brow_R: cut(a, (x, y) => y < cfg.brow && x >= F), eye_L: cut(a, (x, y) => y >= cfg.brow && y < cfg.eye && x < F), eye_R: cut(a, (x, y) => y >= cfg.brow && y < cfg.eye && x >= F), nose: cut(a, (x, y) => y >= cfg.eye && y < cfg.nose), mouth: cut(a, (x, y) => y >= cfg.nose) };
}

// 横を向く（G28）。返すのは部品ごとの 32bit の点
function poseX(cfg, R, S, t) {
  const F = cfg.fcx, s = SIN1 * t, c = Math.sqrt(1 - s * s), sg = s >= 0 ? 1 : -1, o = {};
  const zEll = (y, dx, rx, ry, rz) => { const dy = Math.min(y - YC_HEAD, 0); return rz * clip01(1 - (dx / rx) ** 2 - (dy / ry) ** 2); };
  const zFace = (y, dx) => zEll(y, dx, RX_HEADFACE, 80, RX_FACE) * (1 - CHIN_TAPER * clip01((y - 185) / 30));
  const zFaceG = (y, dx) => { let z = zFace(y, dx); if (s) z += CHEEK_B * Math.exp(-(((y - CHEEK_Y) / 14) ** 2)) * clip01(1 - ((dx - sg * CHEEK_DX) / 18) ** 2); return z; };
  const shell = (y, dx, rz) => { const w = dx < 0 ? R.WL[y] : R.WR[y], dy = Math.min(y - YC_HEAD, 0), vf = 1 - .5 * Math.min((dy / HAIR_RY) ** 2, 1); return rz * vf * clip01(1 - (dx / w) ** 2); };
  const zHair = (y, dx) => { const f = clip01((y - 110) / 80); return HAIR_Z0 + shell(y, dx, HAIR_RZ) * (1 - f) + zFace(y, dx) * f; };
  const zHairBack = (y, dx) => { const f = clip01((y - 110) / 80); return shell(y, dx, 40) - HAIR_Z0 - f * zFace(y, dx); };
  const wrF = y => 1 - clip01((y - HF_W0) / (HF_W1 - HF_W0)), wrB = y => 1 - clip01((y - HB_Y0) / (HB_Y1 - HB_Y0)) ** .8;
  const centerDx = a => { const b = bbox(a); return b ? (b.x0 + b.x1) / 2 - F : 0; };
  const partZ = (extra, sd, k, a, flat) => { const cx = a && k ? centerDx(a) : 0, rs = flat && a ? rowsOf(a) : [], cy = rs.length ? rs.reduce((p, q) => p + q, 0) / rs.length : null;
    return (y, dx) => zFaceG(cy ?? y, dx) + extra - (k ? k * sd * (dx - cx) : 0); };
  o.hf = keepOutline(rotRows(S.hf, F, zHair, s, { wrow: wrF }), S.hf);
  o.hb = keepOutline(rotRows(S.hb, F, zHairBack, s, { signZ: -1, wrow: wrB }), S.hb);
  o.face = rotRows(R.FACE, F, zFaceG, s);
  const ckL = cut(S.ck, x => x < F), ckR = cut(S.ck, x => x >= F);
  o.ck = over(rotRows(ckL, F, partZ(EXTRA.ck, -1, K_EYE * 1.4, ckL), s), rotRows(ckR, F, partZ(EXTRA.ck, 1, K_EYE * 1.4, ckR), s));
  const fp = S.fp;
  o.nose = rotRows(fp.nose, F, partZ(EXTRA.nose), s, { lineLum: NOLUM });
  const mc = centerDx(fp.mouth);
  o.mouth = rotRows(fp.mouth, F, (y, dx) => { const u = dx - mc; return zFaceG(y, dx) + EXTRA.mouth - K_MOUTH * sg * (u * sg > 0 ? u : .5 * u); }, s, { lineLum: NOLUM });
  for (const [side, sd] of [['L', -1], ['R', 1]]) {
    o['eye_' + side] = rotRows(fp['eye_' + side], F, partZ(EXTRA.eye, sd, K_EYE, fp['eye_' + side], true), s, { lineLum: NOLUM });
    o['brow_' + side] = rotRows(fp['brow_' + side], F, partZ(EXTRA.brow, sd, K_BROW, fp['brow_' + side], true), s, { lineLum: NOLUM });
  }
  // 耳：見える側は付け根から外へのばし、奥はちぢめて顔の後ろへ
  const nearL = s > 0, kl = nearL ? EAR_NEAR : -EAR_FAR, kr = nearL ? -EAR_FAR : EAR_NEAR;
  o.ear = rotRows(R.EAR, F, (y, dx) => { const [l, r] = R.EAR_ROOT.get(y) || [-45, 45]; return dx < 0 ? zFace(y, l) - 2 + kl * sg * (dx - l) : zFace(y, r) - 2 + kr * sg * (dx - r); }, s);
  // 奥の目・まゆは輪郭の内がわにおさめる
  if (s) {
    const side = s > 0 ? 'R' : 'L';
    for (const k of ['eye_' + side, 'brow_' + side]) {
      let ov = 0;
      for (const y of rowsOf(o[k])) { let f0 = -1, f1 = -1, a0 = -1, a1 = -1; for (let x = 0; x < W; x++) { if (o.face[y * W + x] >>> 24) { if (f0 < 0) f0 = x; f1 = x; } if (o[k][y * W + x] >>> 24) { if (a0 < 0) a0 = x; a1 = x; } } if (f0 < 0) continue; ov = Math.max(ov, s > 0 ? a1 - (f1 - 4) : (f0 + 4) - a0); }
      if (ov > 0) o[k] = roll(o[k], s > 0 ? -ov : ov, 0);
    }
  }
  // 頭の上では後ろ髪を前髪の外に出さない（正面で外に出ている分と、テールなど前髪の外の所はそのまま）
  const outm = rotRows(R.HB_OUT, F, zHairBack, s, { signZ: -1, wrow: wrB }), hb = o.hb;
  let hfTop = H; for (let i = 0; i < o.hf.length; i++) if (o.hf[i] >>> 24) { hfTop = (i / W) | 0; break; }
  for (let y = 0; y < YC_CLIP; y++) {
    const b = y * W; let f0 = -1, f1 = -1; for (let x = 0; x < W; x++) if (o.hf[b + x] >>> 24) { if (f0 < 0) f0 = x; f1 = x; }
    if (f0 < 0) { if (y < hfTop) hb.fill(0, b, b + W); continue; }
    const [ml, mr] = R.MARGIN.get(y) || [0, 0], ex = Math.max(0, y - 190);
    for (let x = 0; x < W; x++) if ((x < f0 - ml - ex || x > f1 + mr + ex) && !(outm[b + x] >>> 24)) hb[b + x] = 0;
  }
  // 頭の小物（ヘアピンなど）：まん中の点の動き。外へ動くときは外のはしの動きまで（髪からはみ出さない）
  o.itemDx = a => { const bb = bbox(a); if (!bb) return 0; const cy = Math.floor(bb.my), dxo = (bb.mx > F ? bb.x1 : bb.x0) - F, dxc = bb.mx - F;
    const mvC = dxc * c + (zHair(cy, dxc) + 3) * s - dxc, mvO = dxo * c + zHair(cy, dxo) * s - dxo, sd = dxo > 0 ? 1 : -1;
    return mvC * sd <= 0 ? mvC : sd * Math.min(mvC * sd, Math.max(mvO * sd, 0)); };
  return o;
}

// 上下を向く（横を向いたあとの部品に）。fcx は横を向いたあとの顔のまん中
function poseY(F, R, o, v) {
  const s = SIN_Y * v, c = Math.sqrt(1 - s * s), r = {};
  const ellV = (dx, y, rx, ry, rz, ybot) => { const yy = ybot == null ? y : Math.min(y, ybot); return rz * clip01(1 - (dx / rx) ** 2 - ((yy - YCV) / ry) ** 2); };
  const zvFace = (dx, y) => ellV(dx, y, 76, 70, RX_FACE);
  const zvHair = (dx, y) => ellV(dx, y, 100, 95, 70, 200);
  const zvHairBack = (dx, y) => -ellV(dx, y, 100, 95, 20, 200);
  r.face = rotCols(o.face, F, zvFace, s);
  const [el, er] = R.EAR_ROOT.get(175) || [-45, 45];
  r.ear = rotCols(o.ear, F, (dx, y) => zvFace(dx < 0 ? el : er, y) - (s > 0 ? EAR_BACK_V : 4), s);
  const move = (a, extra) => { const b = bbox(a); if (!b) return a; const z = zvFace(b.mx - F, b.my) + extra; return roll(a, 0, (b.my - YCV) * (c - 1) + z * s); };
  for (const [k, ek] of [['brow_L', 'brow'], ['brow_R', 'brow'], ['eye_L', 'eye'], ['eye_R', 'eye'], ['nose', 'nose'], ['mouth', 'mouth']]) r[k] = move(o[k], EXTRA_V[ek]);
  r.ck = rotCols(o.ck, F, (dx, y) => zvFace(dx, y) + EXTRA_V.ck, s);
  for (const k of ['eye_L', 'eye_R']) r[k] = squashV(r[k], 1 - .3 * Math.max(s, 0));
  r.mouth = squashV(r.mouth, 1 - .3 * s);
  r.hf = rotCols(o.hf, F, zvHair, s, [200, 290, .25]);
  r.hb = rotCols(o.hb, F, (dx, y) => { const f = clip01((y - 170) / 30); return zvHairBack(dx, y) * (1 - f) + zvHair(dx, y) * f; }, s, [200, 290, .25]);
  r.itemDy = a => { const b = bbox(a); if (!b) return 0; return YCV + (b.my - YCV) * c + (zvHair(b.mx - F, b.my) + 3) * s - b.my; };
  r.drop = v >= 0 ? rnd(HEAD_DROP * v) : rnd(HEAD_UP_DOWN * -v);
  return r;
}

// 部品をまとめて向ける。S＝{ head, hf, hb, face, ck }（32bit）。返すのは { head（耳＋顔）, faceMask, hf, hb, ck, face（顔の部品をまとめた物）, item(a) }
export function lookPose(cfg, R, S, tx, ty) {
  if (!S.fp) S.fp = faceParts(cfg, S.face);
  const F0 = cfg.fcx, o = poseX(cfg, R, S, tx);
  const eyeMid = q => { let a = W, b = -1; for (const k of ['eye_L', 'eye_R']) for (let y = 150; y < 200; y++) for (let x = 0; x < W; x++) if (q[k][y * W + x] >>> 24) { if (x < a) a = x; if (x > b) b = x; } return b < 0 ? F0 : (a + b) / 2; };
  let out = o, itemD = a => [o.itemDx(a), 0], drop = 0;
  if (Math.abs(ty) > 1e-6) {
    const F = F0 + rnd(eyeMid(o) - eyeMid(S.fp)), r = poseY(F, R, o, ty);
    out = r; drop = r.drop;
    itemD = a => { const dx = rnd(o.itemDx(a)); const m = roll(a, dx, 0); return [dx, r.itemDy(m)]; };
  }
  const d = a => roll(a, 0, drop);
  const face = d(out.face), parts = ['brow_L', 'brow_R', 'eye_L', 'eye_R', 'nose', 'mouth'].reduce((p, k) => over(p, d(out[k])), empty());
  // ほおは顔の輪郭線の内がわだけ（2回けずる）
  let inner = new Uint8Array(W * H); for (let i = 0; i < face.length; i++) inner[i] = face[i] >>> 24 ? 1 : 0;
  for (let it = 0; it < 2; it++) { const n = new Uint8Array(W * H); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; n[i] = inner[i] && inner[i - 1] && inner[i + 1] && inner[i - W] && inner[i + W] ? 1 : 0; } inner = n; }
  const ck = d(out.ck); for (let i = 0; i < ck.length; i++) if (!inner[i]) ck[i] = 0;
  // 顔を帯に切って重ねる子（目を前髪の下に置くとき。d2FaceZ）は、帯ごとに部品をえらぶ：0＝まゆ、1＝目、2＝鼻・口
  const BANDS = [['brow_L', 'brow_R'], ['eye_L', 'eye_R'], ['nose', 'mouth']], band = i => BANDS[i].reduce((p, k) => over(p, d(out[k])), empty());
  return { head: over(d(out.ear), face), hf: d(out.hf), hb: d(out.hb), ck, parts, band, item: a => { const [dx, dy] = itemD(a); return roll(a, dx, dy + drop); }, eyeShift: (() => { const b0 = bbox(over(S.fp.eye_L, S.fp.eye_R)), b1 = bbox(over(d(out.eye_L), d(out.eye_R))); return b0 && b1 ? [b1.mx - b0.mx, b1.my - b0.my] : [0, 0]; })() };
}
