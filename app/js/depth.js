// 実写の奥行き：写真1枚から「どこが手前で、どこが奥か」を当てる AI を、ブラウザの中だけで動かす。
//   写真は、スマホの外に送らない。読みこむのは AI のファイルだけ（vendor/ort/ と assets/depth/。sw.js の CORE には入れない）。
//   AI：Depth Anything V2 Small（Apache-2.0）、動かす部品：onnxruntime-web 1.31.1（MIT）。
//   2026-12-02 の試作（design/depth-shisaku/）で、くりたのスマホ（WebGPU）で1枚1秒より短いことを確かめてから入れた。
//
//   使い方：
//     const d = await estimateDepth(photoCanvas, onProg);   // d.near[y * d.W + x]＝0〜1（1がいちばん手前）。d.fit＝AI がえらんだ合わせ方
//     const c = fitDepth('sit', d, box);                    // 推しの奥行き（0〜1）。near がこれより大きい所が、推しの前に出る
//
//   動かし方は2つ。自動でえらぶ：
//     gpu：WebGPU が使えて、半分の細かさの計算（shader-f16）もできるスマホ。モデル 49.6MB＋部品 28.9MB
//     cpu：そのほか。モデル 27.3MB＋部品 14.9MB。おそい（スレッドなしで、PC でも1枚3秒くらい）
//     公開サイト（GitHub Pages）は、ファイルを gzip でちぢめて送る。じっさいに流れる量は、gpu 約53MB・cpu 約26MB。
//   GPU で用意に失敗したとき・数字がくずれたときは、1回だけ CPU に切りかえてやりなおす。

const ORT = new URL('../vendor/ort/', import.meta.url).href, MODEL = new URL('../assets/depth/', import.meta.url).href;
const KINDS = {
  // wasmB・modelB：ファイルそのままの大きさ（バイト）。進みぐあいの全体に使う（ちぢめて送られると、Content-Length は小さい数になって合わないので、ここに持つ）
  // mb：はじめの読みこみで、じっさいに流れる量（公開サイトが gzip でちぢめたとき）。「約○MB」と出すのに使う
  gpu: { ep: 'webgpu', entry: 'ort.webgpu.min.mjs', wasm: 'ort-wasm-simd-threaded.asyncify.wasm', model: 'model_fp16.onnx', wasmB: 28747738, modelB: 49642442, mb: 53 },
  cpu: { ep: 'wasm', entry: 'ort.wasm.min.mjs', wasm: 'ort-wasm-simd-threaded.wasm', model: 'model_quantized.onnx', wasmB: 14848852, modelB: 27258801, mb: 26 },
};
const SIZE = 518;                 // AI に入れる写真の短い辺（14 の倍数。Depth Anything の学習のときの大きさ）
const CACHE = 'tabidepth-1';   // AI のファイルの保存場所。アプリ本体の保存（sw.js の tabiquest-〜）とは別の名前にして、版を上げても消えないようにする（sw.js は、この2つのフォルダを保存しない）

let eng = null, pending = null, fellBack = false;

// このスマホで、どちらの動かし方になるか（'gpu' か 'cpu'）
let kindP = null;
export function depthKind() {
  return kindP || (kindP = (async () => {
    try {
      if (!navigator.gpu) return 'cpu';
      const ad = await navigator.gpu.requestAdapter();
      return ad && ad.features.has('shader-f16') ? 'gpu' : 'cpu';
    } catch (e) { return 'cpu'; }
  })());
}
// はじめの読みこみの大きさ（MB）。「○MB 読みこみます」と出すのに使う
export const depthSizeMB = async () => KINDS[await depthKind()].mb;
// もう読みこんであるか（すぐ使えるか）
export const depthReady = () => !!eng;
// AI のファイルが、もうスマホに保存してあるか（「○MB 読みこみます」と聞かなくてよいか）
export async function depthCached() {
  if (eng) return true;
  try { const K = KINDS[await depthKind()], c = await caches.open(CACHE); return !!(await c.match(ORT + K.wasm)) && !!(await c.match(MODEL + K.model)); } catch (e) { return false; }
}

// ファイルを読む（進みぐあいつき）。2回めからは、スマホに保存した物を使う
async function getBytes(url, onGot) {
  let cache = null;
  try { if (self.caches) cache = await caches.open(CACHE); } catch (e) { cache = null; }
  if (cache) { try { const hit = await cache.match(url); if (hit) { const b = await hit.arrayBuffer(); onGot && onGot(b.byteLength); return b; } } catch (e) { /* 読めなければ取りなおす */ } }
  const res = await fetch(url);
  if (!res.ok) throw new Error('AI のファイルが読めません（' + res.status + '）');
  let u8;
  if (res.body && res.body.getReader) {
    const rd = res.body.getReader(), chunks = []; let got = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; chunks.push(value); got += value.length; onGot && onGot(got); }   // got は、ちぢめる前（もとの大きさ）のバイト数
    u8 = new Uint8Array(got); let o = 0; for (const c of chunks) { u8.set(c, o); o += c.length; }
  } else u8 = new Uint8Array(await res.arrayBuffer());
  if (cache) { try { await cache.put(url, new Response(u8.slice().buffer, { headers: { 'content-type': 'application/octet-stream' } })); } catch (e) { /* 保存できなくても動く */ } }
  return u8.buffer;
}

async function create(kind, onProg) {
  const K = KINDS[kind], say = (text, frac) => onProg && onProg({ text, frac });
  say('AI を読みこんでいます…', 0);
  const ort = await import(ORT + K.entry);
  // 部品（.wasm）とモデルを、進みぐあいを出しながら読む。進みぐあいは、2つを合わせた大きさに対する割合（％）で出す
  const all = K.wasmB + K.modelB;
  const step = base => g => { const f = Math.min(1, (base + g) / all); say('AI を読みこんでいます… ' + Math.round(f * 100) + '%', f * 0.9); };
  const wb = await getBytes(ORT + K.wasm, step(0));
  const mb = await getBytes(MODEL + K.model, step(K.wasmB));
  say('AI を用意しています…', 0.93);
  ort.env.wasm.wasmPaths = ORT;
  ort.env.wasm.wasmBinary = wb;
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
  ort.env.wasm.proxy = K.ep === 'wasm';      // CPU で動かすときは、画面が固まらないように裏（ワーカー）で動かす
  const session = await ort.InferenceSession.create(new Uint8Array(mb), { executionProviders: [K.ep], graphOptimizationLevel: 'all' });
  return { kind, ort, session, seg: null };
}

// AI を読みこんで用意する（1回だけ。2回めからは、同じ物を返す）。onProg({ text, frac })
export function loadDepth(onProg) {
  if (eng) return Promise.resolve(eng);
  return pending || (pending = (async () => {
    const kind = await depthKind();
    try { eng = await create(kind, onProg); }
    catch (e) {
      if (kind !== 'gpu') throw e;
      console.warn('[depth] GPU で用意できなかったので、CPU に切りかえます', e);
      fellBack = true; eng = await create('cpu', onProg);
    }
    return eng;
  })().finally(() => { pending = null; }));
}

// 小さくする（半分ずつ小さくしてから合わせる。ぎざぎざを少なくする）
function scaled(src, sw, sh, w, h) {
  let cur = src, cw = sw, ch = sh;
  while (cw / 2 >= w && ch / 2 >= h) {
    const c = document.createElement('canvas'); c.width = Math.round(cw / 2); c.height = Math.round(ch / 2);
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(cur, 0, 0, cw, ch, 0, 0, c.width, c.height);
    cur = c; cw = c.width; ch = c.height;
  }
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(cur, 0, 0, cw, ch, 0, 0, w, h);
  return x.getImageData(0, 0, w, h).data;
}
// なめらかにのばす（AI の出した大きさ → 写真の大きさ）
function upsample(src, sw, sh, dw, dh) {
  const out = new Float32Array(dw * dh), x0s = new Int32Array(dw), x1s = new Int32Array(dw), xf = new Float32Array(dw);
  for (let x = 0; x < dw; x++) { let f = (x + 0.5) * sw / dw - 0.5; if (f < 0) f = 0; if (f > sw - 1) f = sw - 1; const a = Math.floor(f); x0s[x] = a; x1s[x] = Math.min(sw - 1, a + 1); xf[x] = f - a; }
  for (let y = 0; y < dh; y++) {
    let f = (y + 0.5) * sh / dh - 0.5; if (f < 0) f = 0; if (f > sh - 1) f = sh - 1;
    const y0 = Math.floor(f), y1 = Math.min(sh - 1, y0 + 1), wy = f - y0, r0 = y0 * sw, r1 = y1 * sw, o = y * dw;
    for (let x = 0; x < dw; x++) { const a = src[r0 + x0s[x]], b = src[r0 + x1s[x]], c = src[r1 + x0s[x]], d = src[r1 + x1s[x]], wx = xf[x]; out[o + x] = (a + (b - a) * wx) * (1 - wy) + (c + (d - c) * wx) * wy; }
  }
  return out;
}

async function runDepth(photo) {
  const W0 = photo.width, H0 = photo.height, k = SIZE / Math.min(W0, H0), cap = Math.round(SIZE * 2 / 14) * 14;
  const W = Math.min(cap, Math.max(14, Math.round(W0 * k / 14) * 14)), H = Math.min(cap, Math.max(14, Math.round(H0 * k / 14) * 14));
  const px = scaled(photo, W0, H0, W, H), n = W * H, f = new Float32Array(3 * n);
  for (let i = 0; i < n; i++) { f[i] = (px[4 * i] / 255 - 0.485) / 0.229; f[n + i] = (px[4 * i + 1] / 255 - 0.456) / 0.224; f[2 * n + i] = (px[4 * i + 2] / 255 - 0.406) / 0.225; }
  const { ort, session } = eng;
  const out = await session.run({ [session.inputNames[0]]: new ort.Tensor('float32', f, [1, 3, H, W]) });
  const o = out[session.outputNames[0]], d = o.data, oh = o.dims[o.dims.length - 2], ow = o.dims[o.dims.length - 1];
  let lo = Infinity, hi = -Infinity, bad = 0;
  for (let i = 0; i < d.length; i++) { const v = d[i]; if (v !== v || v === Infinity || v === -Infinity) { bad++; continue; } if (v < lo) lo = v; if (v > hi) hi = v; }
  if (bad > 0 || !(hi > lo)) throw new Error('奥行きの数字がおかしい（数字でない所 ' + bad + ' こ）');
  const raw = new Float32Array(d.length), inv = 1 / (hi - lo);
  for (let i = 0; i < d.length; i++) raw[i] = (d[i] - lo) * inv;      // 1＝いちばん手前
  return upsample(raw, ow, oh, W0, H0);
}

// 人が大きく写っているか（自撮りか）を見るための、人の形。0〜1 の 256×256。うまくいかなければ null（合わせ方は奥行きだけでえらぶ）
async function runPerson(photo) {
  try {
    const { ort } = eng;
    if (!eng.seg) eng.seg = await ort.InferenceSession.create(new Uint8Array(await getBytes(MODEL + 'selfie_seg.onnx')), { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });   // 小さい AI（0.5MB）。いつも CPU で動かす
    const S = 256, px = scaled(photo, photo.width, photo.height, S, S), n = S * S, f = new Float32Array(3 * n);
    for (let i = 0; i < n; i++) { f[i] = px[4 * i] / 255; f[n + i] = px[4 * i + 1] / 255; f[2 * n + i] = px[4 * i + 2] / 255; }
    const out = await eng.seg.run({ [eng.seg.inputNames[0]]: new ort.Tensor('float32', f, [1, 3, S, S]) });
    return { a: new Float32Array(out[eng.seg.outputNames[0]].data), S };
  } catch (e) { console.warn('[depth] 人の形は取れませんでした', e); return null; }
}

// 写真（canvas）の奥行きを当てる。戻り値：{ near, W, H, fit, kind }
export async function estimateDepth(photo, onProg) {
  await loadDepth(onProg);
  onProg && onProg({ text: '奥行きを当てています…', frac: 0.97 });
  let near;
  try { near = await runDepth(photo); }
  catch (e) {
    if (eng.kind !== 'gpu' || fellBack) throw e;
    console.warn('[depth] GPU でうまく当てられなかったので、CPU に切りかえます', e);
    fellBack = true; eng = null; eng = await create('cpu', onProg); near = await runDepth(photo);
  }
  const d = { near, W: photo.width, H: photo.height, kind: eng.kind };
  d.person = await runPerson(photo);
  d.fit = guessFit(d);
  return d;
}

// ---- 合わせ方 ----
// 奥行きの数字を、手前のかたまりと後ろのかたまりに分ける境目（大津の方法）
function otsu(v) {
  const B = 64, h = new Float64Array(B); for (let i = 0; i < v.length; i++) h[Math.min(B - 1, Math.max(0, Math.floor(v[i] * B)))]++;
  let all = 0; for (let i = 0; i < B; i++) all += i * h[i];
  let wB = 0, sB = 0, best = -1, bt = B / 2;
  for (let t = 0; t < B - 1; t++) { wB += h[t]; if (!wB) continue; const wF = v.length - wB; if (!wF) break; sB += t * h[t]; const m = sB / wB - (all - sB) / wF, s = wB * wF * m * m; if (s > best) { best = s; bt = t; } }
  return (bt + 1) / B;
}
const med = (a) => { a.sort((p, q) => p - q); return a[a.length >> 1]; };
// たての1列（x のあたり）を上から下へ見て、奥行きがはじめに大きく手前になる所をさがす。戻り値：{ jump, before, after, y }（before・after＝段の前と後の奥行き。y は 0〜1）
function edgeDown(d, x, y0, y1, half) {
  const { near, W, H } = d, prof = [], ys = [], step = Math.max(2, Math.round(H / 240));
  for (let y = Math.max(0, Math.round(y0)); y < Math.min(H, y1); y += step) {
    const row = []; for (let i = 0; i < 9; i++) { const xx = Math.round(x + half * 2 * (i / 8 - 0.5)); if (xx >= 0 && xx < W) row.push(near[y * W + xx]); }
    if (row.length) { prof.push(med(row)); ys.push(y / H); }
  }
  let big = 0; for (let k = 0; k + 2 < prof.length; k++) big = Math.max(big, prof[k + 2] - prof[k]);
  // 上から見て、はじめに出てくる大きな段（いちばん大きい段の半分より大きい物）＝テーブルの向こうのふち
  for (let k = 0; k + 2 < prof.length; k++) { const j = prof[k + 2] - prof[k]; if (j >= Math.max(0.04, big * 0.5)) return { jump: j, before: prof[k], after: prof[k + 2], y: ys[k + 1] }; }
  return { jump: 0, before: 0, after: 0, y: 0 };
}

// AI が、はじめの合わせ方をえらぶ（くりた 2026-12-02「案3 AI がえらぶ」）。まちがえることがあるので、画面で変えられるようにしておく
//   'kata'  ：人が大きく写っていて、その人がいちばん手前（自撮り）→ 肩ごし
//   'sit'   ：写真のまん中あたりに、奥行きの大きな段（テーブルの向こうのふち）がある → すわる
//   'stand' ：そのほか → 立つ
export function guessFit(d) {
  const { near, W, H, person } = d;
  if (person) {
    const S = person.S, a = person.a; let cnt = 0; const pv = [];
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) if (a[j * S + i] > 0.5) { cnt++; if ((i + j) % 3 === 0) pv.push(near[Math.min(H - 1, Math.floor((j + 0.5) * H / S)) * W + Math.min(W - 1, Math.floor((i + 0.5) * W / S))]); }
    const area = cnt / (S * S);
    if (area >= 0.18 && pv.length) {
      const np = med(pv); let front = 0, all = 0;       // 人より手前にある、人でない物（テーブルや料理）がどのくらいあるか
      for (let j = 0; j < S; j += 2) for (let i = 0; i < S; i += 2) { all++; if (a[j * S + i] < 0.3 && near[Math.min(H - 1, Math.floor((j + 0.5) * H / S)) * W + Math.min(W - 1, Math.floor((i + 0.5) * W / S))] > np + 0.05) front++; }
      if (front / all < 0.06) return 'kata';
    }
  }
  let hit = 0;
  for (const fx of [0.2, 0.35, 0.5, 0.65, 0.8]) { const e = edgeDown(d, fx * W, H * 0.12, H * 0.9, W * 0.03); if (e.jump >= 0.09 && e.y > 0.25 && e.y < 0.85) hit++; }
  return hit >= 3 ? 'sit' : 'stand';
}

// 推しの奥行き（0〜1）を、合わせ方で決める。box：推しの絵のある所（写真の中のピクセル。{ x0, y0, x1, y1 }）
//   near がこの数字より大きい所（＝推しより手前）が、推しの前に出る
export function fitDepth(mode, d, box) {
  const { near, W, H } = d, vals = [];
  if (mode === 'kata') {        // 肩ごし：写真ぜんたいを、手前（人）と後ろに分ける境目に置く（box は使わない）
    for (let j = 0; j < 96; j++) for (let i = 0; i < 96; i++) vals.push(near[Math.floor((j + 0.5) * H / 96) * W + Math.floor((i + 0.5) * W / 96)]);
    return Math.min(1, Math.max(0, otsu(vals)));
  }
  const bw = box.x1 - box.x0, bh = box.y1 - box.y0, cx = (box.x0 + box.x1) / 2;
  const samp = (xa, xb, ya, yb, nx, ny) => { for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = Math.round(xa + (xb - xa) * (i + 0.5) / nx), y = Math.round(ya + (yb - ya) * (j + 0.5) / ny); if (x >= 0 && x < W && y >= 0 && y < H) vals.push(near[y * W + x]); } };
  if (mode === 'sit') {         // すわる：推しの下にあるテーブルのふちの、すぐ向こう。ふちが見つからなければ、顔の後ろにある物のすぐ前
    samp(cx - bw * 0.25, cx + bw * 0.25, box.y0 + bh * 0.03, box.y0 + bh * 0.28, 24, 24);
    if (!vals.length) return null;
    vals.sort((p, q) => p - q); const back = vals[Math.floor((vals.length - 1) * 0.9)] + 0.015;
    const e = edgeDown(d, cx, box.y0 + bh * 0.15, box.y1, bw * 0.15);
    if (!(e.jump > 0)) return Math.min(1, Math.max(0, back));
    // ふち（段）のすぐ上にある後ろの物より少し手前で、ふちより奥。テーブルの上に立っている物（コップなど）が先に見つかっても、テーブルぜんたいが推しの前に出るように、後ろの物の側に寄せる
    const lo = e.before + 0.015, hi = e.after - 0.012;
    return Math.min(1, Math.max(0, hi > lo ? Math.min(hi, Math.max(back, lo)) : (e.before + e.after) / 2));
  }
  // 立つ：足もとの所の奥行き（地面やテーブルの上に立たせる）
  const yb = Math.min(H - 1, box.y1); samp(cx - bw * 0.2, cx + bw * 0.2, yb - 3, yb + 1, 24, 3);
  if (!vals.length) return null;
  return Math.min(1, Math.max(0, med(vals) + 0.02));
}

// 人（手前のかたまり）が、写真の左右どちらにいるか（0〜1）。肩ごしで、推しを人のいない側に置くのに使う
export function frontCenterX(d, c) {
  const { near, W, H } = d; let sx = 0, sw = 0;
  for (let j = 0; j < 64; j++) for (let i = 0; i < 64; i++) if (near[Math.floor((j + 0.5) * H / 64) * W + Math.floor((i + 0.5) * W / 64)] > c) { sx += (i + 0.5) / 64; sw++; }
  return sw ? sx / sw : 0.5;
}

// テーブルの向こうのふちの高さ（0〜1。写真の上から）。fx：左右の場所（0〜1）。見つからなければ null
export function farEdgeY(d, fx) { const e = edgeDown(d, fx * d.W, d.H * 0.1, d.H * 0.92, d.W * 0.04); return e.jump >= 0.06 ? e.y : null; }
// 写っている人の、左右の場所（0〜1）。人が小さい・いないときは null
export function personCenterX(d) {
  if (!d.person) return null; const { a, S } = d.person; let sx = 0, sw = 0;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) if (a[j * S + i] > 0.5) { sx += (i + 0.5) / S; sw++; }
  return sw / (S * S) >= 0.04 ? sx / sw : null;
}

// 手前の物の所を、マスクに書く。md：写真と同じ大きさの RGBA（ImageData の data）。書くのは、(rx, ry) から rw×rh の所の A だけ
//   A＝255 の所が「推しより手前」。soft：ふちのやわらかさ（0.01 くらい）
export function cutFront(d, c, md, rx, ry, rw, rh, soft = 0.01) {
  const { near, W } = d, inv = 1 / Math.max(1e-4, soft);
  for (let y = 0; y < rh; y++) {
    let i = (ry + y) * W + rx, p = i * 4 + 3;
    for (let x = 0; x < rw; x++, i++, p += 4) { let t = (near[i] - c) * inv + 0.5; t = t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); md[p] = t * 255; }
  }
}
