// 実写で推しと撮る（R2）のはじめの形（2026-12-02）。
//   ホームの「実写」→ カメラがそのまま画面に映る → 推しを置いて「撮影」→ すぐ調整の画面（合わせ方・奥行きなど）→ そこで「保存する」。
//   スマホのアルバムの写真を入れて、その上に推しを置くこともできる（編集）。
//   決まっていること（design/ゲームの構成.md の K-12〜K-27、2026-12-02 のボードとくりたの言葉）
//     ・置く操作は、いまの撮影（カメラの形）と同じ見た目。まん中の丸いボタンはシャッター（「撮影」）。押したあとに、保存するかをえらぶ
//     ・撮影したら、すぐ調整の画面に入り、そこで保存する（2026-12-02 夜 くりた：「撮影したらすぐそのまま調整画面に入っていい。で、その後保存」。
//       前は「この1枚を保存しますか？」の画面をはさんで「直す」で調整に入っていた。「直す」は分かりにくかった）
//     ・「合わせ方・奥行き」の列は、カメラが映っている間も出す。合わせ方は、撮る前にえらべる（えらばなければ AI がえらぶ）。
//       テーブルや人の向こうに回るのと、奥行きを動かすのは、撮ったあと（2026-12-02 夜 くりたがえらんだ：「撮る前からえらべる」）
//     ・インカメ・外カメの切りかえボタンと、外から写真を入れるボタンを置く
//     ・使い方は3つ：立つ（置く）・すわる（ごはん）・肩ごし（自撮り）。はじめの合わせ方は AI がえらぶ（ボードの案3）。下の「合わせ方」で変えられる
//     ・AI がえらんだ知らせは、写真にかぶらない所（下の列の上）に小さく出す
//     ・推しの奥行き（前後）は、下の列の「奥行き」で動かす（ボードの案A）。はじめは自動
//     ・推しの色は明るいまま（K-26）、大きさは指で自由（K-27）、白いふちなし（K-21）
//   画面のようす（phase）
//     live  ：カメラが映っている。推しは写真の前に置くだけ（奥行きは、撮ってから当てる）。合わせ方は、先にえらんでおける
//     edit  ：調整。止まった1枚（撮った1枚・入れた写真）の上で、合わせ方や奥行きを合わせて、「保存する」
//     nocam ：カメラがひらけなかった。写真を入れるか、スマホのカメラアプリで撮る
//   ためる（2026-12-02。K-13・K-14・K-16）：「保存する」で、その場でカメラで撮った1枚を、アプリの中（js/shots.js。IndexedDB）にためて、旅の記録に出す。
//     いっしょに、推しを置く前の写真と、置き方（位置・大きさ・角度・ポーズ・表情・奥行き）・この1枚の見た目もためる（あとで置き直せるように）。スマホへも、これまでどおり出す
//     「写真を入れる」で入れた前の写真と、カメラがひらけないときの「カメラアプリで撮る」の1枚は、写真に撮った日時（Exif）が入っていれば、その日時の1枚としてためる。
//       入っていなければ、スマホに出すだけ（アプリの中にも、旅の記録にも入れない）。名所と空の札は、いま撮った1枚（5分以内）だけにつける
//       （2026-12-02 くりた：カメラアプリの1枚は「日付のメタ情報があれば入れてもよい。旅の記録として残すアプリになればうれしいので」、
//         「写真を入れる」の写真も「日付があれば入れる」。K-16 の「前の写真は記録に入れない」は、ここで変わった）
//     札：位置を取るのは、この画面をひらいたときの1回だけ。名所の中なら名所の名前、時間帯は時計、空は天気。取れなければ、名所の外としてあつかう
//       ひらいたまま10分より長くはなれて戻ったときは、取りなおす（2026-12-02 くりた「取りなおす」）
//   まだ入れていない物（決まってはいる。名所のページをのぞく）：ためた1枚の置き直し・
//     見た目のドットと雰囲気（K-20）・「置く」の影（K-22）・線でかくす形（K-23 の D1）・光と風
//   入れないと決めた物（2026-12-02 夜 くりた。ためる所のセッションが直接聞いて、知らせてくれた）：名所のページの「実写」の欄と「ここで実写を撮る」の入口。
//     「実写の入り口を、名称のページにはいらないや」「名所の欄に実写、これ並べるのもいらないや」「タイムラインにだけ載ってりゃ十分」。
//     入口はホームだけ、出す所は旅の記録だけ（K-15・K-17 は、ここで変わった）
//   写真は、スマホの外に送らない。奥行きの AI は js/depth.js（使うときだけ読みこむ）
import { loadPartsFull, fixLook, compose, drawLook, bigPoses, facesOf, bigLegs, poseLeg, poseUpper, poseWithLeg } from './chara2.js';
import { settings, defaultLook } from './store.js';
import { icon, toast, esc } from './ui.js';
import { openDress } from './dress.js';
import { estimateDepth, loadDepth, fitDepth, cutFront, frontCenterX, farEdgeY, personCenterX, depthSizeMB, depthCached } from './depth.js';
import { addShot, updateShot, whereNow, tagOf, toPhone, shotName, photoDate } from './shots.js';
import { placeById } from './places.js';
import { FILMS, ADJ, ADJ0, isPlain, toneOf, gradedCopy, filmThumb, svgFilter, setFilter } from './tone.js';

const WORK = 1920;      // 写真の長い辺（K-13 の「小さく」の目安と同じ）
const SOFT = 0.01;      // 手前の物のふちのやわらかさ
// 「色」の調整は、バーをたてにぜんぶならべる（2026-12-02 夜 くりたがボードでえらんだ：案B。名前をえらんでバーを1本だけ出す案A は、えらばれなかった）
const LOOK_MAX = .5;   // 向きのいちばん大きい所（ホームの「タップした方を見る」と同じ）
const MODES = [['fit', '合わせ方'], ['depth', '奥行き'], ['color', '色'], ['pose', 'ポーズ'], ['face', '表情'], ['look', '向き'], ['tilt', 'かしげ']];   // 向き：頭をその方へ向ける（st.look＝[横, 上下]。四角の中をタップ・なぞる。2026-12-10 くりた「撮影にもこの機能」。1-1 だけ）
// 奥のぼかしのバーは、「奥行き」の中の2本め（2026-12-02 夜 くりたがボードでえらんだ：案A。列に「ぼかし」を足す案B は、えらばれなかった）
const BLUR_ROW = '<label class="jz-blur"><span>奥のぼかし</span><input type="range" data-blur min="0" max="100" step="1" aria-label="奥のぼかし（右ほど強い）"></label>';
const line = (d, s = 30, w = 1.9) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const FITS = [   // 合わせ方の絵（線だけ）：立つ＝人と地面／すわる＝人とテーブル／肩ごし＝手前の人と、その後ろの人
  ['stand', '立つ', line('<circle cx="12" cy="6" r="2.6"/><path d="M12 8.6v7.4M12 16l-2.6 4M12 16l2.6 4M8.6 11.6h6.8"/><path d="M4 21.4h16"/>')],
  ['sit', 'すわる', line('<circle cx="12" cy="6.4" r="2.6"/><path d="M12 9v4.2M8.6 11.4h6.8"/><path d="M3 14.4h18M5.6 14.4v6.2M18.4 14.4v6.2"/>')],
  ['kata', '肩ごし', line('<circle cx="15.6" cy="6" r="2.4"/><path d="M15.6 8.4v3.4"/><circle cx="9" cy="11.4" r="4"/><path d="M2.6 21.4c.6-3.6 3-5.6 6.4-5.6s5.8 2 6.4 5.6"/>')],
];
const IC_FLIP = line('<path d="M4.5 9.5a8 8 0 0 1 13.6-3.2L20 8"/><path d="M20 4v4h-4"/><path d="M19.5 14.5a8 8 0 0 1-13.6 3.2L4 16"/><path d="M4 20v-4h4"/>', 21, 2.1);
const TILTS = [[-10, '左に大きく', 't-2'], [-5, '左に', 't-1'], [0, 'まっすぐ', 't0'], [5, '右に', 't1'], [10, '右に大きく', 't2']];
const WHY = { kata: '人が大きく写っているので「肩ごし」にしました', sit: 'テーブルが見えたので「すわる」にしました', stand: '「立つ」にしました' };
const AI_OK = 'tabiquest:depthOk';   // 「奥行きの AI を読みこんでよい」と答えたか（スマホに覚えておく）

// この画面だけのスタイル（ほかは css/app.css の撮影のスタイルをそのまま使う）
function css() {
  if (document.getElementById('jissha-css')) return;
  const s = document.createElement('style'); s.id = 'jissha-css';
  s.textContent = `
.viewer.story.jissha .stage canvas{position:absolute;display:block;touch-action:none}
.viewer.jissha [hidden]{display:none!important}
.viewer.jissha .jz-msg,.viewer.jissha .jz-ask{position:absolute;inset:0;z-index:8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;color:#FFFDF8;text-align:center;font-family:var(--sans)}
.viewer.jissha .jz-ask{z-index:10;background:rgba(20,19,41,.78)}
.viewer.jissha .jz-msg b,.viewer.jissha .jz-ask b{font:900 20px var(--sans)}
.viewer.jissha .jz-msg p,.viewer.jissha .jz-ask p{margin:0;max-width:21em;font:500 13px/1.7 var(--sans);opacity:.9}
.viewer.jissha .jz-msg button,.viewer.jissha .jz-ask button{min-height:50px;padding:0 22px;border:0;border-radius:16px;font:900 15px var(--sans);display:inline-flex;align-items:center;justify-content:center;gap:8px}
.viewer.jissha .go{background:#FFFDF8;color:#2B2A4C}
.viewer.jissha .sub{background:rgba(255,253,248,.16);color:#FFFDF8;box-shadow:0 0 0 1px rgba(255,253,248,.35);font-weight:700}
.viewer.jissha .cam .jz-line{min-height:18px;margin:-6px 16px -2px;text-align:center;font:700 12px/1.5 var(--sans);color:rgba(255,253,248,.9)}
.viewer.jissha .cam .jz-line i{display:block;height:3px;margin:5px auto 0;max-width:220px;border-radius:2px;background:rgba(255,253,248,.25);overflow:hidden}
.viewer.jissha .cam .jz-line i b{display:block;height:100%;width:0;background:#FFD66B;transition:width .15s}
.viewer.jissha .cam .modes{gap:0}
.viewer.jissha .cam .modes button{padding:0 8px;white-space:nowrap}
.viewer.jissha .cam .strip.mid{justify-content:center;gap:22px}
.viewer.jissha .cam .opt.fit{width:60px}
.viewer.jissha .cam .opt.fit i{display:grid;place-items:center;width:56px;height:56px;color:#FFFDF8;background:rgba(255,253,248,.16)}
.viewer.jissha .cam .opt.fit[aria-pressed="true"] i{background:rgba(255,253,248,.92);color:#2B2A4C}
.viewer.jissha .cam .jz-note{align-self:center;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:8px;font:700 12px var(--sans);color:rgba(255,253,248,.85)}
.viewer.jissha .cam .jz-note button,.viewer.jissha .cam .jz-depth button{min-height:28px;padding:0 12px;border-radius:999px;background:#FFD66B;color:#2B2A4C;text-shadow:none;font:900 12px var(--sans)}
.viewer.jissha .cam .jz-depth{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;padding:4px 6px 0}
.viewer.jissha .cam .jz-depth input{width:100%;height:36px;margin:0;accent-color:#FFD66B;touch-action:none}
.viewer.jissha .cam .jz-depth div{display:flex;justify-content:space-between;align-items:center;font:700 12px var(--sans);color:rgba(255,253,248,.85)}
.viewer.jissha .cam .jz-depth button[disabled]{opacity:.45}
.viewer.jissha .cam .jz-depth .jz-blur{display:flex;align-items:center;gap:10px;margin-top:2px;font:700 12px var(--sans);color:rgba(255,253,248,.85);white-space:nowrap}
.viewer.jissha .cam .jz-depth .jz-blur input{flex:1;min-width:0;width:auto}
.viewer.jissha .stage .jz-focus{position:absolute;z-index:2;width:68px;height:68px;margin:-34px 0 0 -34px;border:2px solid #FFD66B;border-radius:50%;box-shadow:0 0 0 1px rgba(20,19,41,.35);pointer-events:none;opacity:0}
.viewer.jissha .stage .jz-focus.on{animation:jzfocus 1.2s ease-out}
.viewer.jissha .cam .strip.col{display:block;overflow:visible;padding:0;min-height:0}
.viewer.jissha .cam .jz-films{display:flex;gap:10px;padding:3px 18px 6px;overflow-x:auto;scrollbar-width:none;touch-action:pan-x}
.viewer.jissha .cam .jz-films::-webkit-scrollbar{display:none}
.viewer.jissha .cam .opt.film{flex:none;width:58px}
.viewer.jissha .cam .opt.film i{width:54px;height:54px;border-radius:12px;overflow:hidden;padding:0}
.viewer.jissha .cam .opt.film i canvas{display:block;width:100%;height:100%}
.viewer.jissha .cam .jz-adj{display:flex;align-items:center;gap:8px;padding:2px 18px 0;font:700 12px var(--sans);color:rgba(255,253,248,.85)}
.viewer.jissha .cam .jz-adj input{flex:1;min-width:0;height:34px;margin:0;accent-color:#FFD66B;touch-action:none}
.viewer.jissha .cam .jz-adj b{width:2.6em;text-align:right;font-weight:900;font-variant-numeric:tabular-nums}
.viewer.jissha .cam .jz-adj span{width:5.4em;white-space:nowrap}
.viewer.jissha .cam .jz-all button{min-height:26px;padding:0 10px;border-radius:999px;background:#FFD66B;color:#2B2A4C;text-shadow:none;font:900 11px var(--sans);white-space:nowrap}
.viewer.jissha .cam .jz-all button[disabled]{opacity:.4}
.viewer.jissha .cam .jz-adjs{max-height:106px;overflow-y:auto;scrollbar-width:thin;touch-action:pan-y}
.viewer.jissha .cam .jz-adjs .jz-adj input{height:30px}
.viewer.jissha .cam .jz-adjs .jz-all{display:flex;justify-content:flex-end;padding:2px 18px 4px}
@keyframes jzfocus{0%{opacity:1;transform:scale(1.5)}25%{opacity:1;transform:scale(1)}70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1)}}
.viewer.jissha .cam.wait .strip,.viewer.jissha .cam.wait .modes,.viewer.jissha .cam.wait .cbar{opacity:.4;pointer-events:none}
.viewer.jissha .cam .cbar.edit{align-items:center;gap:18px}
.viewer.jissha .cam .jz-save{min-height:56px;min-width:150px;padding:0 24px;border-radius:999px;background:#FFFDF8;color:#2B2A4C;text-shadow:none;font:900 16px var(--sans);display:inline-flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 0 0 3px rgba(255,253,248,.3)}
.viewer.jissha .cam .jz-save:active{transform:scale(.96)}
`;
  document.head.append(s);
}

// 画面をかきかえるタイミング（画面がかくれていて rAF が来ないときも、0.15秒で進む）
const raf = fn => { let done = false; const go = () => { if (!done) { done = true; fn(); } }; requestAnimationFrame(go); setTimeout(go, 150); };

// 写真（File）を読む（向きは、ブラウザが写真の情報を見て直す）
async function loadImage(file) {
  const url = URL.createObjectURL(file), img = new Image();
  try { await new Promise((ok, ng) => { img.onload = ok; img.onerror = () => ng(new Error('この写真は開けませんでした')); img.src = url; }); }
  finally { setTimeout(() => URL.revokeObjectURL(url), 5000); }
  return img;
}

// 実写の画面をひらく。戻り値：とじる関数
export function openJissha({ onClose } = {}) {
  css();
  document.querySelector('.viewer.jissha')?.remove();
  const root = document.createElement('div'); root.className = 'viewer story jissha posing'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', '実写で撮る');
  const sb = (a, ic, name) => `<button class="sb" data-a="${a}"><i aria-hidden="true">${ic}</i>${name}</button>`;
  root.innerHTML = `<div class="bgblur"></div><div class="frame">
      <div class="stage"><canvas hidden></canvas><i class="jz-focus"></i></div>
      <div class="camf">
        <i class="mk tl"></i><i class="mk tr"></i><i class="mk bl"></i><i class="mk br"></i>
        <button class="cx" data-a="quit" aria-label="実写をとじる">${icon('close', 20)}</button>
      </div>
      <div class="jz-msg" hidden>
        <b>カメラをひらけませんでした</b>
        <p>カメラを使うことを、ゆるしてください。写真を入れて、推しを置くこともできます。</p>
        <button class="go" data-a="pick">${icon('photo', 20)}写真を入れる</button>
        <button class="sub" data-a="shootapp">${icon('camera', 20)}カメラアプリで撮る</button>
        <button class="sub" data-a="retry">もう一度カメラをひらく</button>
      </div>
      <div class="jz-ask" hidden role="alertdialog" aria-label="奥行きの AI を読みこみます">
        <b>奥行きの AI を読みこみます</b>
        <p class="jz-size">はじめの1回だけです。Wi-Fi がおすすめです。<br>テーブルや人の向こうに、推しを置けるようになります。写真は、このスマホの外に送りません。</p>
        <button class="go" data-ai="yes">読みこむ</button>
        <button class="sub" data-ai="no">AI なしで続ける</button>
      </div>
    </div>
    <div class="cam" hidden>
      <p class="jz-line" role="status"><span></span><i hidden><b></b></i></p>
      <div class="strip" role="group"></div>
      <div class="modes" role="group" aria-label="えらぶもの"></div>
      <div class="cbar"></div>
    </div>
    <div class="cflash"></div>
    ${svgFilter('jz-tone')}
    <video playsinline muted hidden></video>
    <input type="file" accept="image/*" hidden data-in="pick"><input type="file" accept="image/*" capture="environment" hidden data-in="shootapp">`;
  document.body.append(root);
  const $ = q => root.querySelector(q);
  const frame = $('.frame'), stage = $('.stage'), cv = $('.stage canvas'), g = cv.getContext('2d'), cam = $('.cam'), strip = $('.strip'), modes = $('.modes'), cbar = $('.cbar'), msg = $('.jz-msg'), ask = $('.jz-ask'), lineEl = $('.jz-line'), video = $('video');
  const photo = document.createElement('canvas'), pg = photo.getContext('2d', { willReadFrequently: true });   // いまの写真（カメラが映っている間は、毎コマ書きかえる）
  const layer = document.createElement('canvas'), lg = layer.getContext('2d'), mc = document.createElement('canvas'), mg = mc.getContext('2d');

  let alive = true, P = null, cur = null, mask = null, d = null, depthErr = false, busy = false, mode = 'fit', lineT = 0, drawQ = false;
  let pre = null, by = 'ai';   // pre：撮る前にえらんだ合わせ方（えらんでいなければ null＝AI がえらぶ）。by：いまの合わせ方を決めたのは（'ai'＝AI、'pre'＝撮る前にえらんだ、'hand'＝調整でえらんだ）
  let phase = '', stream = null, facing = 'environment', liveId = 0, hasPhoto = false, fromLive = false, via = '', photoAt = null, bgT = 0;   // via：止まった1枚の入れ方（'pick'＝写真を入れる、'app'＝カメラアプリで撮る）。photoAt：その写真に入っていた撮影の日時（あれば、旅の記録に入れる）
  // st：推しの置き方。x・y＝絵のまん中（写真の中の割合）、size＝絵の高さ（写真の高さの割合）、r＝かたむき（ラジアン）、c＝奥行き（0〜1。1が手前）、auto＝奥行きを自動で合わせるか、moved＝指で動かしたか
  //   blur＝奥のぼかしの強さ（0〜1。0＝なし）。推しより奥の所を、遠いほど強くぼかす（撮ったあとの調整で）
  const st = { x: 0.5, y: 0.5, size: 0.6, r: 0, pose15: settings.homePose || '', face: settings.homeFace || '', tilt: 0, fit: 'stand', c: 1, auto: true, moved: false, blur: 0, film: '', adj: ADJ0() };
  //   film＝フィルム風の色（''＝そのまま）、adj＝色の調整（露光・コントラスト・ハイライト・シャドウ・彩度・色温度。どれも −1〜1）。写真にも推しにも、同じようにかかる
  let tone = null, toneQ = false;   // tone：いまの色の計算（何もかけないときは null）
  let track = null, focusModes = [], focusT = 0, toldFocus = false;   // ピント：いまのカメラと、そのカメラでえらべるピントの合わせ方（なければ空）
  const blurCv = document.createElement('canvas'), bokeh = document.createElement('canvas'), mk = document.createElement('canvas');   // 奥のぼかし：ぼかした写真・奥だけ残した層・その型
  let photoV = 0, blurKey = '';   // photoV：止まった1枚が変わるたびに1つ増える
  const partsP = loadPartsFull().then(p => { P = p; return p; });   // キャラは、ひらいたらすぐ読みはじめる
  partsP.then(() => { if (alive && hasPhoto) { if (!st.moved) place(pre || 'stand'); fillStrip(); redraw(); } }).catch(() => { if (alive) toast('キャラを読みこめませんでした'); });
  depthCached().then(ok => { if (ok && alive) loadDepth().catch(() => {}); });   // AI がもうスマホにあれば、裏で用意しておく（撮ってすぐ当てられるように）
  // 札（K-14）：位置を取るのは、ひらいたときの1回だけ。名所の中か・空を調べておく。取れなければ、名所の外としてあつかう
  //   where：分かったこと（まだ・取れなかったときは null）。waitTag：分かる前にためた1枚（分かったら、札を足す）
  //   画面をひらいたまま長く（10分より長く）はなれて戻ったときは、入口を押しなおしたのと同じあつかいで、取りなおす（前の場所の札が、ちがう場所の1枚につかないように）
  let where = null, whereId = 0, hidAt = 0; const waitTag = [];
  function findWhere() {
    const id = ++whereId; where = null;
    whereNow().then(w => { if (id !== whereId) return; where = w; for (const [sid, at] of waitTag.splice(0)) updateShot(sid, tagOf(w, new Date(at))).catch(() => {}); })
      .catch(e => { console.warn('[jissha] 位置と空が分かりませんでした', e); });
  }
  findWhere();

  // いまの見た目（ホームの服のまま。「着替え」で、この1枚だけ変えられる）
  const look = () => ({ ...fixLook(P, cur && Object.keys(cur).length ? cur : settings.chara2), pose15: st.pose15 || undefined, face: st.face || undefined, tilt: st.tilt || undefined, look: st.look || undefined });
  // 絵の中で、キャラのいる所（0〜1）。小さくして、すけていない所をさがす
  const boxes = new WeakMap();
  function boxOf(im) {
    let b = boxes.get(im); if (b) return b;
    const w = 64, h = Math.round(64 * im.height / im.width), c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, w, h);
    const a = x.getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = 0, y1 = 0;
    for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) if (a[(yy * w + xx) * 4 + 3] > 40) { if (xx < x0) x0 = xx; if (xx > x1) x1 = xx; if (yy < y0) y0 = yy; if (yy > y1) y1 = yy; }
    b = x1 >= x0 ? { x0: x0 / w, y0: y0 / h, x1: (x1 + 1) / w, y1: (y1 + 1) / h } : { x0: 0.3, y0: 0.05, x1: 0.7, y1: 0.98 };
    boxes.set(im, b); return b;
  }
  // 推しの絵と、写真の中での大きさ・場所
  function chara() {
    const im = compose(P, look()), W = cv.width, H = cv.height, dh0 = st.size * H, dh = dh0 * im.height / (im.height - (im.top || 0)), dw = dh * im.width / im.height, b = boxOf(im);   // im.top：傘で上にのびたぶん（キャラの大きさと場所は変えない）
    const dx = st.x * W - dw / 2, dy = st.y * H - dh0 / 2 - (dh - dh0);
    return { im, b, dw, dh, dx, dy, box: { x0: dx + b.x0 * dw, y0: dy + b.y0 * dh, x1: dx + b.x1 * dw, y1: dy + b.y1 * dh } };
  }

  // ---- 絵を作る ----
  function draw() {
    drawQ = false; if (!alive || !hasPhoto) return;
    const W = cv.width, H = cv.height;
    g.globalCompositeOperation = 'source-over'; g.drawImage(photo, 0, 0);
    if (phase === 'edit') { const bl = bokehLayer(); if (bl) g.drawImage(bl, 0, 0); }   // 奥のぼかし（推しより奥の所だけ）
    if (!P) return;
    const { im, dw, dh } = chara(), cx = st.x * W, cy = st.y * H, cs = Math.abs(Math.cos(st.r)), sn = Math.abs(Math.sin(st.r)), bw = dw * cs + dh * sn, bh = dw * sn + dh * cs;
    const rx = Math.max(0, Math.floor(cx - bw / 2)), ry = Math.max(0, Math.floor(cy - bh / 2)), rw = Math.min(W, Math.ceil(cx + bw / 2)) - rx, rh = Math.min(H, Math.ceil(cy + bh / 2)) - ry;
    if (rw <= 0 || rh <= 0) return;
    lg.setTransform(1, 0, 0, 1, 0, 0); lg.globalCompositeOperation = 'source-over'; lg.clearRect(0, 0, W, H);
    lg.imageSmoothingEnabled = dh < im.height; lg.imageSmoothingQuality = 'high';   // 大きくするときは、ドットをくっきり。小さくするときは、なめらかに（ドットがとばないように）
    lg.translate(cx, cy); lg.rotate(st.r); lg.drawImage(im, -dw / 2, -dh / 2, dw, dh); lg.setTransform(1, 0, 0, 1, 0, 0);
    if (d) {   // 推しより手前の所を、推しからけずる
      cutFront(d, st.c, mask.data, rx, ry, rw, rh, SOFT); mg.putImageData(mask, 0, 0, rx, ry, rw, rh);
      lg.globalCompositeOperation = 'destination-out'; lg.drawImage(mc, rx, ry, rw, rh, rx, ry, rw, rh); lg.globalCompositeOperation = 'source-over';
    }
    g.drawImage(layer, rx, ry, rw, rh, rx, ry, rw, rh);
  }
  // 奥のぼかしの層：ぼかした写真から、推しより奥の所だけを残した物。遠いほど濃く残る（＝強くぼける）。使わないときは null
  //   ピントは、推しの奥行き（st.c）。推しと同じくらいの所と、それより手前は、くっきりのまま
  function bokehLayer() {
    if (!d || !(st.blur > 0) || !photo.width) return null;
    const W = photo.width, H = photo.height, R = Math.round(st.blur * 0.011 * Math.max(W, H) * 2) / 2;   // ぼかしの強さ。いちばん強くて、長い辺の 1.1%（1920 で 約21px）
    if (R < 0.5) return null;
    const key = photoV + '|' + W + 'x' + H + '|' + R + '|' + Math.round(st.c * 500);
    if (key !== blurKey) {   // 作りなおす（写真・強さ・推しの奥行きの、どれかが変わったとき）
      blurKey = key;
      // ① 型：推しより奥の所（遠いほど濃い）。3分の1の細かさで作って、なめらかにのばす
      //    c0：ここより奥から、ぼけはじめる（推しのすぐ後ろ）。そこから、いちばん奥までの6わりの所で、いちばん強くなる
      //    （AI の奥行きは、遠い所ほど数字の差が小さい。決まったはばにすると、推しが奥にいるとき、後ろのかべがほとんどぼけない）
      const q = 3, mw = Math.ceil(W / q), mh = Math.ceil(H / q); mk.width = mw; mk.height = mh;
      const x = mk.getContext('2d'), im = x.createImageData(mw, mh), a = im.data, near = d.near, c0 = st.c - Math.min(0.03, st.c * 0.25), k = 1 / Math.max(0.04, c0 * 0.6);
      for (let j = 0; j < mh; j++) { const row = Math.min(H - 1, j * q + 1) * W; for (let i = 0; i < mw; i++) { let t = (c0 - near[row + Math.min(W - 1, i * q + 1)]) * k; t = t < 0 ? 0 : t > 1 ? 1 : t; a[(j * mw + i) * 4 + 3] = t * t * (3 - 2 * t) * 255; } }
      x.putImageData(im, 0, 0);
      const cut = o => { o.globalCompositeOperation = 'destination-in'; o.imageSmoothingQuality = 'high'; o.drawImage(mk, 0, 0, W, H); o.globalCompositeOperation = 'source-over'; };
      // ② 写真から、奥の所だけを残して、ぼかす（手前の人や物の色が、ぼかしの中ににじんで、まわりが光って見えるのをふせぐ）
      bokeh.width = W; bokeh.height = H; const o = bokeh.getContext('2d'); o.drawImage(photo, 0, 0); cut(o);
      blurCv.width = W; blurCv.height = H; const b = blurCv.getContext('2d');
      if (typeof b.filter === 'string') { b.filter = `blur(${R}px)`; b.drawImage(bokeh, 0, 0); b.filter = 'none'; }
      else {   // ぼかしのフィルターがないブラウザ（古い iPhone など）：小さくしてから、大きくもどす
        const f = Math.max(2, R / 1.5), t = document.createElement('canvas'); t.width = Math.max(1, Math.round(W / f)); t.height = Math.max(1, Math.round(H / f));
        const tx = t.getContext('2d'); tx.imageSmoothingQuality = 'high'; tx.drawImage(bokeh, 0, 0, t.width, t.height);
        b.imageSmoothingQuality = 'high'; b.drawImage(t, 0, 0, W, H);
      }
      // ③ ぼかすと、ふちの所がうすくなる。何回か重ねて濃さをもどしてから、もう一度、型で切る
      o.clearRect(0, 0, W, H); for (let i = 0; i < 5; i++) o.drawImage(blurCv, 0, 0); cut(o);
    }
    return bokeh;
  }
  const redraw = () => { if (phase === 'live') return; if (!drawQ) { drawQ = true; raf(draw); } };   // カメラが映っている間は、毎コマかいている
  // 色：画面では、canvas に SVG のフィルターをかけて見せる（絵そのものは、色をかける前のまま）。保存のときに、同じ計算を絵にかける
  function applyTone() {
    toneQ = false; if (!alive) return;
    tone = isPlain(st.film, st.adj) ? null : toneOf(st.film, st.adj);
    if (tone) { setFilter($('#jz-tone'), tone); cv.style.filter = 'url(#jz-tone)'; } else cv.style.filter = '';
  }
  const toneSoon = () => { if (!toneQ) { toneQ = true; raf(applyTone); } };
  // 写真の大きさを決める（canvas をそろえる）。変わったときだけ作りなおす
  function sizeTo(w, h) {
    if (photo.width === w && photo.height === h && mask) return;
    for (const c of [photo, cv, layer, mc]) { c.width = w; c.height = h; }
    mask = mg.createImageData(w, h); layout();
  }
  // 写真を、わくの中にぴったり入れる。たてが短い写真は、操作の上のあいた所のまん中に
  function layout() {
    if (!photo.width) return;
    const f = frame.getBoundingClientRect(), k = Math.min(f.width / photo.width, f.height / photo.height), w = photo.width * k, h = photo.height * k, free = f.height - 190;
    cv.style.width = w + 'px'; cv.style.height = h + 'px'; cv.style.left = (f.width - w) / 2 + 'px'; cv.style.top = (h < free ? (free - h) / 2 : 0) + 'px';
  }
  function blurBg() {   // まわりの色（写真をぼかした物）
    const t = document.createElement('canvas'), k = 96 / Math.max(photo.width, photo.height); t.width = Math.max(1, Math.round(photo.width * k)); t.height = Math.max(1, Math.round(photo.height * k));
    t.getContext('2d').drawImage(photo, 0, 0, t.width, t.height); $('.bgblur').style.backgroundImage = `url(${t.toDataURL('image/jpeg', 0.7)})`;
  }

  // ---- 下の列の上の、小さい知らせ（AI がえらんだ合わせ方・読みこみの進みぐあい）。写真にはかぶせない ----
  function say(text, ms = 6000) { clearTimeout(lineT); lineEl.querySelector('span').textContent = text || ''; lineEl.querySelector('i').hidden = true; if (text && ms) lineT = setTimeout(() => { if (alive) lineEl.querySelector('span').textContent = ''; }, ms); }
  function progress(text, frac) { clearTimeout(lineT); lineEl.querySelector('span').textContent = text || ''; const i = lineEl.querySelector('i'); i.hidden = !text; i.querySelector('b').style.width = Math.round((frac || 0) * 100) + '%'; }

  // ---- 画面のようすを切りかえる ----
  function show(p) {
    phase = p; root.classList.remove('camhide');
    msg.hidden = p !== 'nocam'; cam.hidden = !(p === 'live' || p === 'edit'); cv.hidden = !hasPhoto || p === 'nocam';
    if (p === 'live' || p === 'edit') {
      // 列は、どちらの画面でも同じ6つ（合わせ方・奥行き・ポーズ・表情・かしげ・着替え）
      modes.innerHTML = MODES.map(([k, n]) => `<button data-mode="${k}" aria-pressed="false">${n}</button>`).join('') + '<button data-a="dress">着替え</button>';
      // 下のボタン。カメラが映っている間：まん中は丸いシャッター（撮影）。調整：まん中は「保存する」（丸いシャッターの形にしない）
      cbar.classList.toggle('edit', p === 'edit');
      cbar.innerHTML = p === 'live'
        ? sb('pick', icon('photo', 21), '写真を入れる') + `<button class="shut" data-a="shot" aria-label="撮影する"><span>撮影</span></button>` + sb('flip', IC_FLIP, '切りかえ')
        : sb(fromLive ? 'redo' : 'live', icon('camera', 21), fromLive ? '撮りなおす' : 'カメラへ') + `<button class="jz-save" data-a="keep">${icon('down', 20)}保存する</button>` + sb('center', icon('undo', 21), '位置を戻す');
      fillStrip();
    }
  }
  // 合わせ方の名前と、下の列の上に出す知らせ
  const fitName = f => FITS.find(x => x[0] === f)[1];
  const why = () => by === 'pre' ? `えらんだ「${fitName(st.fit)}」で置きました` : by === 'ai' ? WHY[st.fit] : '';
  const preHint = () => pre ? `撮ると、「${fitName(pre)}」で置きます` : '合わせ方は、えらばなければ、撮ったときに AI がえらびます';

  // ---- カメラ（画面にそのまま映す） ----
  function stopCam() { liveId++; clearTimeout(focusT); track = null; focusModes = []; if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; } video.srcObject = null; }
  // ピント：写真の上をたたいた所に、ピントと明るさを合わせる（スマホのカメラができるときだけ。できないときは false）。x・y：写真の中の割合（0〜1）
  //   1回ピントを合わせて（single-shot）、4秒たったら、その場所を見たまま、合わせつづける形（continuous）にもどす
  function focusAt(x, y) {
    if (!track || !focusModes.length) return false;
    const poi = [{ x: Math.min(1, Math.max(0, facing === 'user' ? 1 - x : x)), y: Math.min(1, Math.max(0, y)) }];   // インカメは鏡にして見せているので、元の向きにもどす
    const set = (m, t = track) => t.applyConstraints({ advanced: [{ focusMode: m, pointsOfInterest: poi }] }).catch(() => t.applyConstraints({ advanced: [{ focusMode: m }] })).catch(e => { console.warn('[jissha] ピントを合わせられませんでした', e); });
    clearTimeout(focusT);
    if (focusModes.includes('single-shot')) { set('single-shot'); if (focusModes.includes('continuous')) focusT = setTimeout(() => { if (track) set('continuous'); }, 4000); }
    else if (focusModes.includes('continuous')) set('continuous');
    else return false;
    return true;
  }
  async function startCam() {
    if (busy || !alive) return; stopCam(); d = null; depthErr = false; fromLive = false; via = ''; photoAt = null; say('');
    if (!navigator.mediaDevices?.getUserMedia) { show('nocam'); return; }
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: facing }, width: { ideal: 1920 }, height: { ideal: 1440 } } }); }
    catch (e) { console.warn('[jissha] カメラがひらけません', e); if (alive) show('nocam'); return; }
    if (!alive) { stream.getTracks().forEach(t => t.stop()); return; }
    video.srcObject = stream; try { await video.play(); } catch (e) {}
    if (!alive || !stream) return;
    track = stream.getVideoTracks?.()[0] || null; focusModes = [];
    try { const fm = track?.getCapabilities?.().focusMode; if (Array.isArray(fm)) focusModes = fm.filter(m => m === 'single-shot' || m === 'continuous'); } catch (e) {}
    st.auto = true; st.c = 1; if (!st.moved && P) place(pre || 'stand');
    if (mode === 'depth') mode = 'fit';   // 奥行きとぼかしは、撮ったあとの物なので、カメラにもどったら「合わせ方」を出す
    show('live');
    if (focusModes.length && !toldFocus) { toldFocus = true; say('写真の上をたたくと、そこにピントが合います'); }   // はじめの1回だけ知らせる
    else if (mode === 'fit') say(preHint());
    const id = ++liveId; raf(() => tick(id));
  }
  function tick(id) {   // カメラの絵を、毎コマ写真にうつして、推しを重ねる。インカメは、鏡のように左右を返す（見たままが撮れるように）
    if (!alive || phase !== 'live' || id !== liveId) return;
    const vw = video.videoWidth, vh = video.videoHeight;
    if (vw && vh && video.readyState >= 2) {
      const k = Math.min(1, WORK / Math.max(vw, vh)), w = Math.round(vw * k), h = Math.round(vh * k), first = !hasPhoto || photo.width !== w || photo.height !== h;
      sizeTo(w, h);
      if (facing === 'user') { pg.setTransform(-1, 0, 0, 1, w, 0); pg.drawImage(video, 0, 0, w, h); pg.setTransform(1, 0, 0, 1, 0, 0); } else pg.drawImage(video, 0, 0, w, h);
      if (first) { hasPhoto = true; cv.hidden = false; if (P && !st.moved) place(pre || 'stand'); if (mode === 'color') { draw(); fillStrip(); } }
      const now = performance.now(); if (now - bgT > 1500) { bgT = now; blurBg(); }
      draw();
    }
    raf(() => tick(id));
  }

  // ---- 合わせ方と置き場所 ----
  function applyFit() {   // 推しの奥行きを、置いた所に合わせる（自動のときだけ）
    if (!d || !P || !st.auto) return;
    const c = fitDepth(st.fit, d, chara().box); if (c != null) st.c = c;
    syncDepth();
  }
  function place(fit) {   // はじめの置き場所。立つ：足を下のほうに／すわる：こしをテーブルのふちに／肩ごし：大きくして、下を画面の外に
    if (!P || !cv.width) return;
    const { b } = chara(), W = cv.width, H = cv.height, tall = H >= W;
    st.r = 0;
    // 奥行きがまだないとき（カメラが映っている間に、先にえらんだとき・AI を使わないとき）は、だいたいの場所に置く。撮ったあとに、奥行きで合わせなおす
    if (fit === 'kata') {
      st.size = 1.25;
      if (d) { const fx = frontCenterX(d, fitDepth('kata', d, null)); st.x = fx < 0.5 ? Math.min(0.88, fx + 0.35) : Math.max(0.12, fx - 0.35); }
      else st.x = 0.74;                                           // まだ分からない：右がわに
      st.y = 0.09 + st.size / 2 - b.y0 * st.size;                 // 頭のてっぺんを、上から 9% の所に
    } else if (fit === 'sit') {
      st.size = tall ? 0.7 : 1.0; const px = d ? personCenterX(d) : null;     // 向かいに人がいたら、そのとなりに
      st.x = px == null ? 0.5 : px < 0.5 ? Math.min(0.85, px + 0.33) : Math.max(0.15, px - 0.33);
      const ey = d ? farEdgeY(d, st.x) : 0.55, waist = b.y0 + (b.y1 - b.y0) * 0.48;   // こしの高さ（絵の中の割合）。まだ分からないときは、テーブルのふちを、写真のまん中より少し下とみる
      st.y = ey != null ? ey - (waist - 0.5) * st.size : 0.06 + st.size / 2 - b.y0 * st.size;
    } else {
      st.size = tall ? 0.55 : 0.75; st.x = 0.5; st.y = 0.93 - (b.y1 - 0.5) * st.size;   // 足を、下から 7% の所に
    }
  }
  // 「奥行きの AI を読みこんでよいか」を聞く（はじめの1回だけ。もうスマホにあれば聞かない）
  async function askAI() {
    if (await depthCached()) return true;
    try { if (localStorage.getItem(AI_OK) === '1') return true; } catch (e) {}
    depthSizeMB().then(mb => { const p = $('.jz-size'); if (p) p.innerHTML = `はじめの1回だけ、約${Math.round(mb)}MB。Wi-Fi がおすすめです。<br>テーブルや人の向こうに、推しを置けるようになります。写真は、このスマホの外に送りません。`; }).catch(() => {});
    ask.hidden = false;
    const yes = await new Promise(r => { ask.onclick = e => { const b = e.target.closest('button[data-ai]'); if (b) r(b.dataset.ai === 'yes'); }; });
    ask.hidden = true; ask.onclick = null;
    if (yes) { try { localStorage.setItem(AI_OK, '1'); } catch (e) {} }
    return yes;
  }
  // 止まった1枚の奥行きを当てて、合わせ方をえらぶ。keep：推しの置き場所は変えない（カメラで自分で置いたとき）。pick：撮る前にえらんであった合わせ方（あれば、AI のえらびより先）
  async function analyze(keep, pick) {
    d = null; depthErr = false; st.auto = true; st.c = 1; by = pick ? 'pre' : 'ai'; if (pick) st.fit = pick;
    cam.classList.add('wait');
    try {
      await partsP; if (!alive) return;
      if (!(await askAI())) { depthErr = true; return; }
      d = await estimateDepth(photo, p => { if (alive) progress(p.text, p.frac); });
      if (!alive) return;
      st.fit = pick || d.fit; if (!keep) place(st.fit); applyFit();
    } catch (e) { console.warn('[jissha] 奥行きが使えません', e); d = null; depthErr = true; if (alive) toast('奥行きの AI が使えませんでした。かくさずに置きます', 4200); }
    finally { cam.classList.remove('wait'); progress(''); }
  }

  // ---- 撮影：シャッター。カメラの1枚を止めて、すぐ調整の画面へ。奥行きを当てて、合わせ方を決める（保存は、調整の画面の「保存する」） ----
  async function shot() {
    if (busy || !hasPhoto || phase !== 'live') return; busy = true;
    try {
      const fl = $('.cflash'); fl.classList.remove('on'); void fl.offsetWidth; fl.classList.add('on'); setTimeout(() => fl.classList.remove('on'), 400);
      stopCam(); fromLive = true; photoV++; blurBg(); draw();          // いま映っている1枚で止める
      mode = 'fit'; show('edit');                              // 奥行きを当てている間は、下の列がうすくなって待つ
      await analyze(st.moved, pre); if (!alive) return;       // キャラの絵がまだ読みこみ中でも、ここで待つ
      say(d ? why() : '');
      fillStrip(); draw();
    } finally { busy = false; }
  }
  // ---- 外から写真を入れる（編集） ----
  async function usePhoto(file, how = 'pick') {
    if (busy || !alive) return; busy = true;
    try {
      const img = await loadImage(file); if (!alive) return;
      const when = await photoDate(file); if (!alive) return;   // 写真に入っている撮影の日時（なければ null）
      stopCam(); fromLive = false; via = how; photoAt = when; cur = cur || null;
      const k = Math.min(1, WORK / Math.max(img.naturalWidth, img.naturalHeight));
      sizeTo(Math.round(img.naturalWidth * k), Math.round(img.naturalHeight * k));
      pg.imageSmoothingQuality = 'high'; pg.drawImage(img, 0, 0, photo.width, photo.height);
      hasPhoto = true; d = null; st.moved = false; photoV++; blurBg();
      await partsP; if (!alive) return;
      place('stand'); mode = 'fit'; show('edit'); draw();
      await analyze(false); if (!alive) return;
      if (d) say(why());
      fillStrip(); draw();
    } catch (e) { toast(e.message || '写真を開けませんでした'); if (!hasPhoto) show('nocam'); }
    finally { busy = false; }
  }

  // ---- 下の列 ----
  const opt = (attr, v, name, inner, cls = '') => `<button class="opt ${cls}" data-${attr}="${esc(v)}" aria-pressed="false"><i aria-hidden="true">${inner}</i>${esc(name)}</button>`;
  function fillStrip() {
    modes.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    strip.setAttribute('aria-label', MODES.find(m => m[0] === mode)[1]); strip.classList.toggle('mid', mode === 'fit'); strip.classList.toggle('col', mode === 'color');
    if (mode === 'color') {   // 色：上にフィルム風の色、下に調整。カメラが映っている間も、撮ったあとも使える
      const row = ([k, n]) => `<label class="jz-adj"><span>${n}</span><input type="range" data-adj="${k}" min="-100" max="100" step="1" aria-label="${n}"><b></b></label>`;
      strip.innerHTML = `<div class="jz-films" role="group" aria-label="フィルム風の色">${FILMS.map(f => opt('film', f.id, f.name, '<canvas></canvas>', 'film')).join('')}</div>`
        + `<div class="jz-adjs">${ADJ.map(row).join('')}<div class="jz-all"><button data-a="adj0all">調整をぜんぶ 0 に戻す</button></div></div>`;
      strip.querySelectorAll('.opt.film').forEach(b => { try { filmThumb(b.querySelector('canvas'), hasPhoto ? cv : null, b.dataset.film); } catch (e) {} });
      marks(); syncColor(); return;
    }
    if (!P) { strip.innerHTML = '<span class="jz-note">読みこみ中…</span>'; return; }
    if (phase === 'live' && mode === 'fit') { strip.innerHTML = FITS.map(([v, n, s]) => opt('fit', v, n, s, 'fit')).join(''); marks(); return; }   // カメラが映っている間：先にえらんでおける（もう一度押すと、えらびを外す）
    if (phase === 'live' && mode === 'depth') { strip.innerHTML = '<span class="jz-note">奥行きと、奥のぼかしは、撮ったあとに動かせます</span>'; return; }
    if ((mode === 'fit' || mode === 'depth') && !d) { strip.innerHTML = `<span class="jz-note">${depthErr ? '奥行きの AI を使っていません<button data-a="ai">奥行きの AI を使う</button>' : '奥行きを当てています…'}</span>`; return; }
    const base = look();
    if (mode === 'fit') strip.innerHTML = FITS.map(([v, n, s]) => opt('fit', v, n, s, 'fit')).join('');
    else if (mode === 'depth') strip.innerHTML = `<div class="jz-depth"><input type="range" data-c min="0" max="1000" step="1" aria-label="推しの奥行き（左が手前、右が奥）"><div><span>← 手前</span><button data-a="auto">自動に戻す</button><span>奥 →</span></div>${BLUR_ROW}</div>`;
    else if (mode === 'pose') {
      const list = bigPoses(P, base);
      const legs = bigLegs(P, base), lg = poseLeg(st.pose15);   // 足（下半身のポーズ。2026-12-11 上下べつ）
      strip.innerHTML = list.length ? list.map(([v, n]) => opt('pose15', v, n, '<canvas></canvas>', 'pose')).join('') + (legs.length ? [['', '立ち'], ...legs].map(([v, n]) => opt('leg', v, '足：' + n, '<canvas></canvas>', 'pose leg')).join('') : '') : '<span class="jz-note">この服では、ポーズはまだえらべません</span>';
      strip.querySelectorAll('.opt.pose').forEach(b => { try { if (b.dataset.leg !== undefined) drawLook(b.querySelector('canvas'), P, { ...base, pose15: poseWithLeg(st.pose15, b.dataset.leg) || undefined }, 'body'); else drawLook(b.querySelector('canvas'), P, { ...base, pose15: poseWithLeg(b.dataset.pose15, lg) || undefined }, 'bust'); } catch (e) {} });
    } else if (mode === 'face') {
      strip.innerHTML = facesOf(P, base).map(([id, n]) => opt('face', id, n, '<canvas></canvas>', 'face')).join('');
      strip.querySelectorAll('.opt.face').forEach(b => { try { drawLook(b.querySelector('canvas'), P, { ...base, face: b.dataset.face || undefined }, 'face'); } catch (e) {} });
    } else if (mode === 'look') strip.innerHTML = `<span class="gl">向き</span><div class="lpad" role="slider" aria-label="頭の向き（四角の中をタップ・なぞる）" aria-valuetext="正面"><s></s><b></b></div>${opt('lk', '0', '正面', '<b class="orb turn"></b>')}`;
    else strip.innerHTML = `<span class="gl">首</span>${TILTS.map(([v, n, c]) => opt('tilt', v, n, `<b class="orb tilt ${c}"></b>`)).join('')}`;
    strip.scrollLeft = 0; marks(); syncDepth();
  }
  function syncColor() {   // 色のバーと名前を、いまの数字に合わせる
    strip.querySelectorAll('.jz-adj input').forEach(r => { const v = Math.round((st.adj[r.dataset.adj] || 0) * 100); r.value = v; const b = r.parentElement.querySelector('b'); if (b) b.textContent = (v > 0 ? '+' : '') + v; });
    const za = strip.querySelector('[data-a="adj0all"]'); if (za) za.disabled = ADJ.every(([k]) => !st.adj[k]);
  }
  function marks() {   // えらんでいるものに印
    const on = (sel, f) => strip.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', String(f(b.dataset))));
    on('[data-fit]', q => q.fit === (phase === 'live' ? pre : st.fit)); on('[data-pose15]', q => q.pose15 === poseUpper(st.pose15)); on('[data-leg]', q => q.leg === poseLeg(st.pose15)); on('[data-face]', q => q.face === (st.face || '')); on('[data-tilt]', q => +q.tilt === (+st.tilt || 0)); on('[data-film]', q => q.film === (st.film || ''));
    const [lx, ly] = st.look || [0, 0], pad = strip.querySelector('.lpad'); on('[data-lk]', () => !lx && !ly);
    if (pad) { const dot = pad.querySelector('b'); dot.style.left = `calc(9px + ${(lx / LOOK_MAX + 1) / 2} * (100% - 18px))`; dot.style.top = `calc(9px + ${(ly / LOOK_MAX + 1) / 2} * (100% - 18px))`;   // 点は四角の中におさめる
      pad.setAttribute('aria-valuetext', !lx && !ly ? '正面' : `${lx < 0 ? '左' : lx > 0 ? '右' : ''}${ly < 0 ? '上' : ly > 0 ? '下' : ''}`); }
  }
  // 向きの四角：指の所へ頭を向ける。1/8 きざみで、変わったときだけ描き直す（zukan.js の撮影と同じ）
  const setLookAt = (pad, e) => { const r = pad.getBoundingClientRect(), q = v => Math.round(Math.max(-1, Math.min(1, v)) * LOOK_MAX * 8) / 8;
    const v = [q(((e.clientX - r.left) / r.width) * 2 - 1), q(((e.clientY - r.top) / r.height) * 2 - 1)], o = st.look || [0, 0];
    if (v[0] === o[0] && v[1] === o[1]) return; if (v[0] || v[1]) st.look = v; else delete st.look; marks(); redraw(); };
  strip.addEventListener('pointerdown', e => { const pad = e.target.closest('.lpad'); if (!pad) return; e.preventDefault(); try { pad.setPointerCapture(e.pointerId); } catch (err) {} pad.dataset.on = '1'; setLookAt(pad, e); });
  strip.addEventListener('pointermove', e => { const pad = e.target.closest('.lpad'); if (pad?.dataset.on) setLookAt(pad, e); });
  const padUp = e => { const pad = e.target.closest?.('.lpad'); if (pad) delete pad.dataset.on; };
  strip.addEventListener('pointerup', padUp); strip.addEventListener('pointercancel', padUp);
  function syncDepth() {   // 奥行きのスライダーを、いまの数字に合わせる（左＝手前、右＝奥）
    const r = strip.querySelector('.jz-depth input[data-c]'), b = strip.querySelector('.jz-depth input[data-blur]');
    if (r) { r.value = Math.round((1 - st.c) * 1000); strip.querySelector('[data-a="auto"]').disabled = st.auto; }
    if (b) b.value = Math.round(st.blur * 100);
  }
  strip.addEventListener('input', e => {
    const t = e.target;
    if (t.matches('.jz-adj input')) { st.adj[t.dataset.adj] = t.value / 100; syncColor(); toneSoon(); return; }   // 色の調整
    if (!t.matches('.jz-depth input')) return;
    if (t.dataset.blur !== undefined) { st.blur = t.value / 100; redraw(); return; }   // 奥のぼかし
    st.c = 1 - t.value / 1000; st.auto = false; strip.querySelector('[data-a="auto"]').disabled = false; redraw();
  });

  // ---- 指の操作：一本指で動かす、二本指で大きさとかたむき。動かさずにたたくと、操作をかくす ----
  //   カメラが映っている間で、ピントを合わせられるカメラのとき：短くたたくと、そこにピント。長く押すと、操作をかくす（かくれているときは、たたくと出る）
  const pts = new Map(); let pinch = null, moved = 0, downAt = 0;
  const pos = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, cx: e.clientX, cy: e.clientY }; };
  stage.addEventListener('pointerdown', e => { if (!hasPhoto || !P || cam.hidden) return; stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, pos(e)); pinch = null; if (pts.size === 1) { moved = 0; downAt = performance.now(); } e.preventDefault(); });
  stage.addEventListener('pointermove', e => {
    const prev = pts.get(e.pointerId); if (!prev) return; const now = pos(e);
    moved += Math.hypot(now.cx - prev.cx, now.cy - prev.cy);
    if (pts.size === 1) { st.x += now.x - prev.x; st.y += now.y - prev.y; pts.set(e.pointerId, now); }
    else if (pts.size === 2) {
      pts.set(e.pointerId, now); const [a, b] = [...pts.values()], dist = Math.hypot(a.cx - b.cx, a.cy - b.cy), ang = Math.atan2(b.cy - a.cy, b.cx - a.cx), mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      if (pinch) { st.size = Math.min(3, Math.max(0.08, st.size * dist / pinch.dist)); st.r += ang - pinch.ang; st.x += mid.x - pinch.mid.x; st.y += mid.y - pinch.mid.y; }
      pinch = { dist, ang, mid };
    }
    st.x = Math.min(1.4, Math.max(-0.4, st.x)); st.y = Math.min(1.8, Math.max(-0.8, st.y)); if (moved >= 8) st.moved = true; redraw();
  });
  const up = e => {
    const tap = pts.get(e.pointerId); if (!pts.delete(e.pointerId)) return; pinch = null; if (pts.size) return;
    if (moved < 8) {
      if (root.classList.contains('camhide')) { root.classList.remove('camhide'); return; }
      if (phase === 'live' && focusModes.length && e.type === 'pointerup' && performance.now() - downAt < 450 && tap.x >= 0 && tap.x <= 1 && tap.y >= 0 && tap.y <= 1 && focusAt(tap.x, tap.y)) {
        const fr = $('.jz-focus'), sr = stage.getBoundingClientRect();   // ピントの輪を、たたいた所に出す
        fr.style.left = tap.cx - sr.left + 'px'; fr.style.top = tap.cy - sr.top + 'px'; fr.classList.remove('on'); void fr.offsetWidth; fr.classList.add('on');
        return;
      }
      root.classList.add('camhide'); return;
    }
    applyFit(); redraw();
  };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  stage.addEventListener('wheel', e => { if (!hasPhoto || !P || cam.hidden) return; e.preventDefault(); st.moved = true; if (e.shiftKey) st.r += e.deltaY < 0 ? 0.04 : -0.04; else st.size = Math.min(3, Math.max(0.08, st.size * (e.deltaY < 0 ? 1.06 : 1 / 1.06))); applyFit(); redraw(); }, { passive: false });

  // ---- 保存：アプリの中にためて（カメラで撮った1枚と、撮った日時の入った写真。K-13・K-16）、スマホにも出す（共有できれば共有、できなければダウンロード） ----
  const toBlob = (c, q) => new Promise(r => c.toBlob(r, 'image/jpeg', q));
  // アプリの中にためる。view：推しを置いた1枚（スマホに出すのと同じ物）。いっしょに、置く前の写真（photo）・置き方・見た目・札もためる
  async function keepInApp(view, at, out) {   // out：保存する絵（色をかけたあとの canvas）
    const W = cv.width, H = cv.height, k = Math.min(1, 432 / H), t = document.createElement('canvas');   // 一覧用の小さい絵（高さ 432）
    t.width = Math.max(1, Math.round(W * k)); t.height = Math.max(1, Math.round(H * k));
    const x = t.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(out, 0, 0, t.width, t.height);
    const [thumb, raw] = await Promise.all([toBlob(t, 0.82), toBlob(photo, 0.9)]);
    if (!thumb) throw new Error('小さい絵が作れませんでした');
    // 名所と空の札は、いま撮った1枚だけ（入れた写真は、入っていた日時が5分以内のとき）。前の写真は、時間帯だけ（名所と空は確かめられないので）
    const fresh = fromLive || Math.abs(Date.now() - at.getTime()) <= 5 * 60000, { moved, ...put } = st, w = fresh ? where : null;
    const m = await addShot({ at: at.toISOString(), src: fromLive ? 'live' : via || 'pick', w: W, h: H, tw: t.width, th: t.height, ...(fresh ? tagOf(w, at) : { ...tagOf(null, at), tagged: true }), st: put,
      look: JSON.parse(JSON.stringify(cur && Object.keys(cur).length ? cur : settings.chara2 || {})), facing: fromLive ? facing : null, ai: { used: !!d, kind: d?.kind || null }, style: 'plain', mood: st.film || 'none' }, { thumb, view, raw });
    if (fresh && !w) { if (where) updateShot(m.id, tagOf(where, at)).catch(() => {}); else waitTag.push([m.id, m.at]); }   // 札が分かる前にためた：ためている間に分かっていたら、すぐ足す。まだなら、分かったときに足す
    return m;
  }
  // 戻り値：{ phone：スマホに出せたか（共有をやめたら false）, kept：アプリの中にためた記録（ためていなければ null） }。絵が作れなかったら null
  async function save() {
    draw();
    const out = tone ? gradedCopy(cv, tone) : cv;   // 色をかけるのは、ここで1回（画面では、フィルターで見せているだけ）
    const blob = await toBlob(out, 0.92); if (!blob) { toast('保存できませんでした'); return null; }
    const now = new Date(), at = fromLive ? now : photoAt;   // ためるのは、カメラで撮った1枚と、撮った日時の入った写真（入れた写真・カメラアプリの1枚）
    const keepP = at ? keepInApp(blob, at, out).catch(e => { console.warn('[jissha] アプリの中に残せませんでした', e); return null; }) : Promise.resolve(null);   // 待たずに始める（共有は、押してすぐでないとひらけないことがあるので）
    const phone = await toPhone(blob, shotName(now));
    return { phone, kept: await keepP };
  }

  // ---- 押したとき ----
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.dataset.ai) return; const q = b.dataset;
    if (q.a === 'quit') { close(); onClose?.(); }
    else if (q.a === 'pick' || q.a === 'shootapp') root.querySelector(`input[data-in="${q.a}"]`).click();
    else if (q.a === 'retry' || q.a === 'live' || q.a === 'redo') startCam();
    else if (q.a === 'flip') { facing = facing === 'user' ? 'environment' : 'user'; startCam(); }
    else if (q.a === 'shot') shot().catch(err => { console.warn(err); toast('撮れませんでした'); });
    else if (q.a === 'keep') {
      if (busy || phase !== 'edit') return; busy = true;
      save().then(r => {
        busy = false; if (!r || !alive) return;
        const rec = fromLive || !!photoAt;   // 旅の記録に入れる1枚か
        if (!r.phone && !r.kept) { if (rec) toast('アプリの中に残せませんでした。もう一度「保存する」を押すと、スマホに保存できます', 4200); return; }   // スマホへ出すのをやめて、アプリにも入っていない：この1枚のまま
        const pl = r.kept?.placeId && placeById(r.kept.placeId), fuda = pl ? `（「${pl.name}」の札つき）` : '';   // 名所の中で撮った1枚
        toast(!rec ? 'スマホに保存しました（写真に日付がないので、旅の記録には入りません）'
          : !r.kept ? 'スマホに保存しました（アプリの中には残せませんでした）'
          : r.phone ? `保存しました。旅の記録にも入れました${fuda}` : `旅の記録に入れました${fuda}（スマホへの保存はやめました）`, 3600);
        startCam();
      }).catch(e => { busy = false; console.warn(e); toast('保存できませんでした'); });
    }
    else if (q.a === 'center') { place(st.fit); st.moved = false; st.auto = true; applyFit(); redraw(); }
    else if (q.a === 'auto') { st.auto = true; applyFit(); redraw(); }
    else if (q.a === 'ai') { if (busy) return; busy = true; try { localStorage.removeItem(AI_OK); } catch (err) {} analyze(false, fromLive ? pre : null).then(() => { busy = false; if (alive) { if (d) say(why()); fillStrip(); redraw(); } }); }
    else if (q.a === 'dress') {   // この1枚だけのお着替え
      openDress({ look: cur && Object.keys(cur).length ? cur : defaultLook(), home: defaultLook(), title: 'お着替え', note: 'この1枚だけの見た目です',
        onSave: L => { cur = L; if (st.pose15 && !bigPoses(P, look()).some(([v]) => v === poseUpper(st.pose15))) st.pose15 = poseWithLeg('', poseLeg(st.pose15)); if (poseLeg(st.pose15) && !bigLegs(P, look()).some(([v]) => v === poseLeg(st.pose15))) st.pose15 = poseUpper(st.pose15); fillStrip(); applyFit(); redraw(); } });
    }
    else if (q.mode) { mode = q.mode; fillStrip(); if (phase === 'live' && mode === 'fit') say(preHint()); }
    else if (q.fit !== undefined && phase === 'live') { pre = pre === q.fit ? null : q.fit; st.moved = false; place(pre || 'stand'); marks(); say(preHint()); }   // 撮る前にえらぶ（同じ物をもう一度押すと、AI にまかせる）
    else if (q.fit !== undefined) { st.fit = q.fit; by = 'hand'; st.auto = true; st.moved = false; place(st.fit); applyFit(); marks(); say(''); redraw(); }
    else if (q.pose15 !== undefined) { st.pose15 = poseWithLeg(q.pose15, poseLeg(st.pose15)); marks(); applyFit(); redraw(); }
    else if (q.leg !== undefined) { st.pose15 = poseWithLeg(st.pose15, q.leg); marks(); applyFit(); redraw(); }
    else if (q.face !== undefined) { st.face = q.face; marks(); redraw(); }
    else if (q.tilt !== undefined) { st.tilt = +q.tilt; marks(); redraw(); }
    else if (q.lk !== undefined) { delete st.look; marks(); redraw(); }   // 向き：正面にもどす
    else if (q.film !== undefined) { st.film = q.film; marks(); applyTone(); }
    else if (q.a === 'adj0all') { st.adj = ADJ0(); syncColor(); applyTone(); }
  });
  root.querySelectorAll('input[type=file]').forEach(i => i.addEventListener('change', () => { const f = i.files[0]; i.value = ''; if (f) usePhoto(f, i.dataset.in === 'shootapp' ? 'app' : 'pick'); }));
  const onKey = e => { if (e.key === 'Escape' && !document.querySelector('.dressup')) { close(); onClose?.(); } };
  const onResize = () => { layout(); };
  const onHide = () => {   // ほかのアプリに移ったら、カメラを止める。戻ったら、また映す
    if (document.hidden) { hidAt = Date.now(); if (phase === 'live') stopCam(); return; }
    if (hidAt && Date.now() - hidAt > 10 * 60000) findWhere();   // 長くはなれて戻った：位置と空を取りなおす
    hidAt = 0;
    if (phase === 'live' && !stream && !busy) startCam();
  };
  document.addEventListener('keydown', onKey); addEventListener('resize', onResize); document.addEventListener('visibilitychange', onHide);

  function close() {
    if (!alive) return; alive = false; clearTimeout(lineT); stopCam();
    document.removeEventListener('keydown', onKey); removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onHide); root.remove();
  }
  // 確かめ用（?debug のときだけ）：外から写真をわたす・中の数字を見る
  if (new URLSearchParams(location.search).has('debug') || new URLSearchParams(location.search).has('debug2')) root._jz = { usePhoto, st, get d() { return d; }, get phase() { return phase; }, get where() { return where; }, redraw, cv };
  startCam();   // ひらいたら、すぐカメラ
  return close;
}
