// 図鑑：名所ごとのアルバム。カードは到着ごとの1枚で、時間帯や天気をあとから変えることはできない
import { PLACES, placeById, LABEL, TIMES, WEATHERS, PLAIN_BG } from './places.js';
// キャラのポーズ（コマの順。assets の data.json の charaPoses と同じ）
//   体は1つで、腕を差し替える（2026-11-26）。番号は前の13ポーズのまま。なくなったポーズ（ジャンプ・撮る・ながめる・歩く・ハート・地図・自撮り）のカードは、立ちで出る
const POSES = [[0, '立ち'], [1, 'ばんざい'], [2, 'ピース'], [3, '指さし'], [4, '手をふる'], [7, '持つ']];
import { loadPartsFull as loadChara2, FACES, facesOf, fixLook as fixLook2, drawLook, bigPoses, bigArmAngles, armsOfPose, handsOfPose, poseStr, bigHands, UNIQUE_POSE, bigLegs, poseLeg, poseUpper, poseWithLeg } from './chara2.js';
import { book, cardsOf, cardById, setPhoto, defaultLook, shown, setFav, settings, savedOk } from './store.js';
import { openDress } from './dress.js';
import { engine, snapshot, clearSnaps, RS, reduceMotion } from './card.js';
// 撮影でえらぶもの（下の列に出す。着替えは、お着替えの画面をひらく）。顔の向き（photo.turn）は、2026-11-27 くりた「うまくいってないのでナシに」でえらべなくした（前のカードも正面で出る）
const MODES = [['pose', 'ポーズ'], ['face', '表情'], ['look', '向き'], ['tilt', 'かしげ'], ['wind', '風'], ['light', '光']];   // 向き：頭をその方へ向ける（photo.look＝[横, 上下]。四角の中をタップ・なぞる。2026-12-10 くりた「撮影にもこの機能入れたいね」。1-1 だけ）   // 腰（photo.lean）は、えらべなくした（前に残したカードは、そのまま出る）   // かしげ：首をかしげる（photo.tilt）。ポーズと表情は、新しいキャラではまだない
const LOOK_MAX = .5;   // 向きのいちばん大きい所（ホームの「タップした方を見る」と同じ）
const TURNS = [[-1, '左を向く', 'u-2'], [0, '正面', 'u0'], [1, '右を向く', 'u2']];   // 1段だけ
const LEANS = [[-8, '左に大きく', 't-2'], [-4, '左に', 't-1'], [0, 'まっすぐ', 't0'], [4, '右に', 't1'], [8, '右に大きく', 't2']];
const WINDS = [[-2, '←強い', 'w-2'], [-1, '←弱い', 'w-1'], [0, 'なし', 'w0'], [1, '弱い→', 'w1'], [2, '強い→', 'w2']];
const TILTS = [[-10, '左に大きく', 't-2'], [-5, '左に', 't-1'], [0, 'まっすぐ', 't0'], [5, '右に', 't1'], [10, '右に大きく', 't2']];   // 新しいキャラは立ち1つ・表情1つなので、ポーズと表情はまだない（前のキャラにはあった）
import { cardEl, img, esc, fmtDate, fmtTime, cardNo, toast, icon, drawHud } from './ui.js';
import { openDeco, chekiView, cardArt, chekiImage } from './deco.js';

// 図鑑・旅の記録・称号の上に出す切り替え（同じ図鑑タブの中の3つの見方）
export function zukanTabs(on) {
  return `<div class="utabs" role="tablist">${[['zukan', 'カード'], ['timeline', '旅の記録'], ['goals', '称号']].map(([k, l]) =>
    `<a role="tab" href="#/${k}" aria-selected="${k === on}">${l}</a>`).join('')}</div>`;
}
// 図鑑の見出し：画面の名前と、全体の進みぐあい（輪）
export function zukanHead(sub, ratio) {
  const c = 2 * Math.PI * 24, d = Math.max(ratio > 0 ? 3 : 0, Math.round(c * ratio * 10) / 10);
  return `<div class="zhead"><div><h1>旅の図鑑</h1><span class="prog">${sub}</span></div>
    <div class="ring" role="img" aria-label="${Math.round(ratio * 100)}%"><svg width="58" height="58" viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="24" fill="none" stroke="var(--line)" stroke-width="7"/><circle cx="29" cy="29" r="24" fill="none" stroke="var(--teal)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${d} ${c}" transform="rotate(-90 29 29)"/></svg><span>${Math.round(ratio * 100)}%</span></div></div>`;
}

// カードの小さな絵（文字は重ねない。名前などは下に帯で出す）。デコのあるカードは、チェキの絵（2026-12-10）
function art(p, c, cls = '') {
  const el = document.createElement('div'); el.className = 'pic ' + cls + (c.deco ? ' dc' : '');
  cardArt(p, c).then(u => el.prepend(img(u, p.alt))); return el;
}
const ROT = [-3, 2, -1, 3, -2, 1], TAPE = ['rgba(255,182,206,.8)', 'rgba(150,200,255,.75)', 'rgba(255,214,107,.8)', 'rgba(190,170,255,.75)'];

// 図鑑の絞り込み（エリア・集めたものだけ）。この端末に覚えておく
const zf = (() => { try { return Object.assign({ pref: 'all', city: 'all', got: false }, JSON.parse(localStorage.getItem('tabiquest:zukan') || '{}')); } catch (e) { return { pref: 'all', city: 'all', got: false }; } })();
const saveZf = () => { try { localStorage.setItem('tabiquest:zukan', JSON.stringify(zf)); } catch (e) {} };
const cityOf = p => p.city.replace(/[^市]*$/, '') || p.city;   // 横浜市西区 → 横浜市、千代田区はそのまま

// 図鑑：ノートのページに、撮った名所はポラロイドを貼る。まだの名所は点線のわくに番号だけ
export function renderZukan(view) {
  const b = book(), prefs = [...new Set(PLACES.map(p => p.pref))];
  if (zf.pref !== 'all' && !prefs.includes(zf.pref)) { zf.pref = 'all'; zf.city = 'all'; }
  const inPref = PLACES.filter(p => zf.pref === 'all' || p.pref === zf.pref);
  const cities = zf.pref === 'all' ? [] : [...new Set(inPref.map(cityOf))];
  if (!cities.includes(zf.city)) zf.city = 'all';
  const area = inPref.filter(p => zf.city === 'all' || cityOf(p) === zf.city);
  const got = area.filter(p => cardsOf(p.id).length), allGot = PLACES.filter(p => cardsOf(p.id).length).length;
  const areaName = zf.city !== 'all' ? zf.city : zf.pref !== 'all' ? zf.pref : 'ぜんぶ', rest = area.length - got.length;
  const chip = (k, v, l, on) => `<button data-${k}="${esc(v)}" aria-pressed="${on}">${esc(l)}</button>`;
  const peek = !area.length ? '' : rest === 0 ? `${areaName === 'ぜんぶ' ? 'ぜんぶ' : areaName + 'は'}コンプリート！` : got.length ? `あと${rest}か所で<br>${areaName === 'ぜんぶ' ? 'ぜんぶ' : areaName}コンプ！` : '最初の1枚を<br>撮りに行こう！';
  view.innerHTML = `${zukanHead(`集めた名所 <b>${allGot}</b> / ${PLACES.length} ・ ${b.cards.length} まい`, allGot / PLACES.length)}
    ${zukanTabs('zukan')}
    <div class="filters">
      <div class="chips-row" role="group" aria-label="エリア">${chip('pref', 'all', 'ぜんぶ', zf.pref === 'all')}${prefs.map(x => chip('pref', x, x, zf.pref === x)).join('')}<span class="sep"></span>${chip('got', '1', '集めたものだけ', zf.got)}</div>
      ${cities.length > 1 ? `<div class="chips-row sub" role="group" aria-label="市区町村">${chip('city', 'all', '市区町村ぜんぶ', zf.city === 'all')}${cities.map(x => chip('city', x, x, zf.city === x)).join('')}</div>` : ''}
    </div>
    <section class="nbook"><div class="nb-h"><span class="nb-tag">${esc(areaName)}</span><span class="nb-n">${got.length} / ${area.length}</span></div><div class="shelf"></div>
      ${peek ? `<div class="nb-peek"><p class="bubble">${peek}</p><img src="ui/chara_heart.png" alt=""></div>` : ''}</section>`;
  view.querySelector('.filters').onclick = e => {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
    if (d.pref) { zf.pref = d.pref; zf.city = 'all'; } else if (d.city) zf.city = d.city; else if (d.got) zf.got = !zf.got;
    saveZf(); renderZukan(view);
  };
  const grid = view.querySelector('.shelf');
  // 手に入れた名所を先に（新しく到着した順）、まだの名所はあとに番号順で
  const order = [...got.sort((a, z) => cardsOf(z.id)[0].at.localeCompare(cardsOf(a.id)[0].at)), ...(zf.got ? [] : area.filter(p => !cardsOf(p.id).length))];
  if (!order.length) grid.outerHTML = `<p class="note empty">${zf.got ? 'このエリアで集めたカードはまだありません。' : 'このエリアの名所はありません。'}</p>`;
  order.forEach((p, i) => {
    const cs = cardsOf(p.id);
    if (!cs.length) {
      grid.insertAdjacentHTML('beforeend', `<div class="yetslot" role="img" aria-label="まだ手に入れていないカード No.${esc(p.no)}"><span class="q" aria-hidden="true">?</span><span class="no">${esc(p.no)}</span></div>`);
      return;
    }
    const a = document.createElement('a'); a.href = `#/place/${p.id}`; a.className = 'pola'; a.style.setProperty('--rot', ROT[i % ROT.length] + 'deg'); a.style.setProperty('--tape', TAPE[i % TAPE.length]);
    a.setAttribute('aria-label', `${p.name}のアルバムを開く（${cs.length}まい）`);
    const top = cs.find(c => c.fav) || cs[0];   // お気に入りのカードがあればそれ、なければいちばん新しいカード
    a.append(art(p, top)); if (top.fav) a.insertAdjacentHTML('beforeend', '<span class="favm" aria-hidden="true">★</span>');
    a.insertAdjacentHTML('afterbegin', '<span class="tape" aria-hidden="true"></span>');
    a.insertAdjacentHTML('beforeend', `${cs.length > 1 ? `<span class="cnt">×${cs.length}</span>` : ''}<span class="cap">${esc(p.name)}</span>`);
    grid.append(a);
  });
}

// 名所のページ：上に絵を大きく（カードの中にキャラが立っている）、下から重なるシートに名前・集めたカード・時間と天気のスタンプ
const WICON = { clear: 'sun', cloudy: 'cloud', rain: 'rain', snow: 'snow' };
export function renderPlace(view, id) {
  const p = placeById(id); if (!p) { location.hash = '#/zukan'; return; }
  const all = cardsOf(p.id), cs = shown(p.id), have = new Set(cs.map(c => c.time + '|' + c.weather)),   // cs：お気に入りを先頭にした並び（上の大きな絵は cs[0]）。all：新しい順
        times = TIMES.filter(t => p.times.includes(t));
  const total = times.length * WEATHERS.length, n = times.reduce((s, t) => s + WEATHERS.filter(w => have.has(t + '|' + w)).length, 0);
  const stamps = `<div class="stamps" style="--cols:${times.length}" role="table" aria-label="集めた時間帯と天気">
    <span role="columnheader"></span>${times.map(t => `<span class="th" role="columnheader">${LABEL.time[t]}</span>`).join('')}
    ${WEATHERS.map(w => `<span class="wi" role="rowheader" aria-label="${LABEL.weather[w]}" title="${LABEL.weather[w]}">${icon(WICON[w], 22)}</span>${times.map((t, i) => have.has(t + '|' + w)
      ? `<span class="sp got t-${t}" style="--r:${[-6, 5, -3, 4][i]}deg" role="cell" aria-label="${LABEL.time[t]}・${LABEL.weather[w]} あり">✓</span>`
      : `<span class="sp" role="cell" aria-label="${LABEL.time[t]}・${LABEL.weather[w]} まだ"></span>`).join('')}`).join('')}</div>`;
  const tags = [cityOf(p) === p.city ? p.city : p.city, ...p.categories];
  view.innerHTML = `<div class="pview">
    <div class="pv-hero${cs.length ? '' : ' yet'}">
      <a class="pv-back" href="#/zukan" aria-label="図鑑にもどる">${icon('back', 20)}</a>
      ${cs.length ? `<span class="pv-when">${cs[0].fav ? '★ ' : ''}${LABEL.time[cs[0].time] || ''}・${LABEL.weather[cs[0].weather] || ''}　${fmtDate(cs[0].at, '/').slice(5)}</span>
        <a class="pv-big" href="#/card/${cs[0].id}">${icon('expand', 16)}大きく見る</a>` : '<span class="pv-when">まだ到着していません</span>'}
    </div>
    <section class="pv-sheet">
      <div class="pv-top"><div class="pv-t"><span class="no">No.${esc(p.no)}</span><h1>${esc(p.name)}</h1>
        <div class="pv-tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div></div>
        ${cs.length ? `<a class="pv-stack" href="#/card/${cs[0].id}" aria-label="集めたカード ${cs.length}まい"><span class="n">${cs.length}まい</span></a>` : ''}</div>
      ${p.blurb ? `<p class="note blurb">${esc(p.blurb)}</p>` : ''}
      ${cs.length ? `<div class="lhead"><h2>集めたカード</h2><span class="prog">はじめての到着 ${fmtDate(all.at(-1).at)}</span></div><div class="shelf three"></div>` : ''}
      <div class="lhead"><h2>時間と天気のスタンプ</h2><span class="prog"><b>${n}</b> / ${total}</span></div>
      ${stamps}
      <p class="note tip">ちがう時間帯や天気の日に来ると、ちがうカードが手に入ります。</p>
      ${p.kind === 'photo' ? `<p class="note">仮の写真：${esc(p.photo.author)}（<a href="${esc(p.photo.page)}" target="_blank" rel="noopener">Wikimedia Commons</a>、${esc(p.photo.license)}）</p>` : ''}
    </section></div>`;
  const hero = view.querySelector('.pv-hero');
  if (cs.length) snapshot(p.scene, cs[0]).then(u => hero.prepend(img(u, p.alt)));
  else if (p.kind === 'photo') hero.prepend(img(p.photo.src, ''));
  else if (p.kind === 'plain') hero.prepend(img(PLAIN_BG, ''));
  else snapshot(p.scene, { time: 'day', weather: 'clear' }).then(u => hero.prepend(img(u, '')));
  const stack = view.querySelector('.pv-stack');
  if (stack) cs.slice(0, 3).reverse().forEach((c, i, arr) => cardArt(p, c).then(u => { const im = img(u, ''); if (c.deco) im.classList.add('dc'); im.style.setProperty('--i', arr.length - 1 - i); stack.prepend(im); }));
  const grid = view.querySelector('.shelf');
  cs.forEach((c, i) => {
    const a = document.createElement('a'); a.href = `#/card/${c.id}`; a.className = 'pola sm'; a.style.setProperty('--rot', ROT[i % ROT.length] * .6 + 'deg'); a.setAttribute('aria-label', `${cardNo(p, c)}${c.fav ? '（お気に入り）' : ''} を開く`);
    a.append(art(p, c)); a.insertAdjacentHTML('beforeend', `${c.fav ? '<span class="favm" aria-hidden="true">★</span>' : ''}<span class="cap">${LABEL.time[c.time] || ''}・${LABEL.weather[c.weather] || ''}<br>${fmtDate(c.at, '/').slice(5)}</span>`); grid.append(a);
  });
}

// 1枚のカードを全画面で見る（ストーリーズのような見せ方）
//   カードは画面いっぱい。上にバー（同じ名所のカードの何枚目か）と名前・×、右に縦のボタン（撮影・文字・保存）
//   左右のタップで前後のカード、下へのスワイプで閉じる
//   撮影（2026-11-26 案B「カメラ」）：カードを画面の上につめ、下に暗いすける操作を置く。下から「えらぶ列（絵つき）／ポーズ・表情・光・着替え／位置を戻す・残す（丸いボタン）・保存」
//     左上の × でやめる（変えていたら確かめてから元に戻す）。カードを1回たたくと、操作をかくす・出す
//   preview は デバッグの「試し見」（記録ではない仮のカード）
export function openViewer({ cardId, preview, onClose, posing = false }) {
  const first = preview ? { ...preview, at: new Date().toISOString(), n: 0 } : cardById(cardId);
  const p0 = first && placeById(first.placeId);
  if (!p0) { onClose(); return () => {}; }
  const list = preview ? [first] : cardsOf(p0.id).slice().reverse();   // 古い順
  let idx = Math.max(0, list.findIndex(c => c.id === first.id)), card = first, p = p0, el = null, ph = null, cur = null;   // cur：この撮影の見た目（chara2.js の look。null＝ふだんの見た目）
  const root = document.createElement('div'); root.className = 'viewer story'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true');
  root.innerHTML = `<div class="bgblur"></div><div class="frame">
      <div class="stage"></div>
      <button class="tap prev" aria-label="前のカード"></button><button class="tap next" aria-label="次のカード"></button>
      <div class="top"><div class="bars"></div><div class="who"><span class="nm"></span><span class="when"></span><button class="x" data-a="close" aria-label="とじる">×</button></div></div>
      <div class="side">
        <button data-a="photo" aria-pressed="false"><i aria-hidden="true">◎</i>撮影</button>
        <button data-a="dress"><i aria-hidden="true">♥</i>着替え</button>
        ${preview ? '' : '<button class="fav" data-a="fav" aria-pressed="false"><i aria-hidden="true">★</i>お気に入り</button>'}
        ${preview ? '' : '<button data-a="deco"><i aria-hidden="true">✎</i>デコ</button>'}
        <button data-a="clean" aria-pressed="false"><i aria-hidden="true">Aa</i>文字</button>
        <button data-a="save"><i aria-hidden="true">↓</i>保存</button>
      </div>
      <div class="camf" hidden>
        <i class="mk tl"></i><i class="mk tr"></i><i class="mk bl"></i><i class="mk br"></i>
        <button class="cx" data-a="quit" aria-label="撮影をやめる">${icon('close', 20)}</button>
        <p class="coach" role="status"><span>${matchMedia('(pointer:fine)').matches ? 'ドラッグで動かす ・ ホイールで大きさ' : '指で動かす ・ 2本指で大きさと角度'}</span></p>
      </div>
    </div>
    <div class="cam" hidden>
      <div class="strip" role="group"></div>
      <div class="modes" role="group" aria-label="えらぶもの">${MODES.map(([k, n]) => `<button data-mode="${k}" aria-pressed="false">${n}</button>`).join('')}<button data-a="dress">着替え</button></div>
      <div class="cbar">
        <button class="sb" data-a="center"><i aria-hidden="true">${icon('undo', 21)}</i>位置を戻す</button>
        <button class="shut" data-a="keep" aria-label="${preview ? '撮影をおわる（試し見なので、カードには残りません）' : 'この配置をカードに残す'}"><span>${preview ? 'OK' : '残す'}</span></button>
        <button class="sb" data-a="save"><i aria-hidden="true">${icon('down', 21)}</i>保存</button>
      </div>
    </div>
    <div class="cflash"></div>`;
  document.body.append(root);
  const stage = root.querySelector('.stage'), cam = root.querySelector('.cam'), camf = root.querySelector('.camf'), strip = cam.querySelector('.strip');
  let turnRaf = 0, mode = 'pose', snap0 = '', env = null, coachT = 0;
  const look = () => (cur ? JSON.parse(JSON.stringify(cur)) : defaultLook());
  // 下の列：ポーズと表情は、いまの見た目のままの小さな絵。光は記号（光・グロー・明るさを1列に並べる）
  const opt = (attr, v, name, inner, cls = '') => `<button class="opt ${cls}" data-${attr}="${v}" aria-pressed="false"><i aria-hidden="true">${inner}</i>${name}</button>`;
  const orbs = (attr, list) => list.map(([v, n, c]) => opt(attr, v, n, `<b class="orb ${c}"></b>`)).join('');
  let poseMore = false;   // ポーズの「細かく変える」（右うで・左うで・手）を開いているか（2026-11-30 くりた：よく使うポーズを先に、細かくはたたむ）
  function fillStrip() {
    strip.setAttribute('aria-label', MODES.find(m => m[0] === mode)[1]);
    cam.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    const row = (k, gl, list, cls) => `<span class="gl">${gl}</span>${list.map(([v, n, c]) => opt(k, v, n, `<b class="orb ${cls} ${c}"></b>`)).join('')}`;
    strip.innerHTML = mode === 'pose' ? '<span class="gl">読みこみ中</span>' : mode === 'face' ? FACES.map(([id, n]) => opt('face', id, n, '<canvas></canvas>', 'face')).join('') : mode === 'turn' ? row('turn', '顔', TURNS, 'turn') : mode === 'lean' ? row('lean', '腰', LEANS, 'lean') : mode === 'wind' ? row('wind', '風', WINDS, 'wind') : mode === 'look' ? `<span class="gl">向き</span><div class="lpad" role="slider" aria-label="頭の向き（四角の中をタップ・なぞる）" aria-valuetext="正面"><s></s><b></b></div>${opt('lk', '0', '正面', '<b class="orb turn"></b>')}` : mode === 'tilt' ? `<span class="gl">首</span>${TILTS.map(([v, n, c]) => opt('tilt', v, n, `<b class="orb tilt ${c}"></b>`)).join('')}` : `<span class="gl">光</span>${orbs('rim', [[0, '無光', 'r0'], [3, '順光', 'r3'], [4, '半順光', 'r4'], [1, '半逆光', 'r1'], [2, '逆光', 'r2']])}<span class="gl">グロー</span>${orbs('glow', [[0, 'なし', 'g0'], [1, '弱い', 'g1'], [2, '強い', 'g2']])}<span class="gl">明るさ</span>${orbs('light', [['bright', '明るいまま', 'lb'], ['blend', 'なじませる', 'ln']])}`;
    strip.scrollLeft = 0; paint(); marks();
  }
  function paint() {   // 表情の列：いまの見た目・向き・かしげのまま、顔のあたりの小さな絵
    if (mode === 'pose') {   // ポーズの列：いまの見た目のまま、全身の小さな絵。いまの服で着られるポーズだけ
      loadChara2().then(P => { if (mode !== 'pose') return; const base = { ...fixLook2(P, look()), face: ph.face || undefined, turn: +ph.turn || undefined, tilt: +ph.tilt || undefined }, list = bigPoses(P, base);
        // プリセットの欄（名前のついたポーズ）と、細かくいじれる欄（右うで・左うでの角度を、それぞれえらぶ）。2026-11-27 くりた
        const ang = bigArmAngles(P, base), [r, l] = armsOfPose(ph.pose15), [hr, hl] = handsOfPose(ph.pose15), lg = poseLeg(ph.pose15), legs = bigLegs(P, base), pv = (rr, ll, h1 = '', h2 = '') => poseWithLeg(poseStr(rr, ll, h1, h2), lg) || undefined;   // lg：下半身のポーズ（2026-12-11 上下べつ）
        const cur = { ...base, pose15: ph.pose15 }, hR = bigHands(P, cur, 'R'), hL = bigHands(P, cur, 'L');   // 手（グー・ピース・はーい）：手をかえられる服と角度のときだけ
        const uq = list.filter(([v]) => v === UNIQUE_POSE), ls = list.filter(([v]) => v !== UNIQUE_POSE), open = poseMore || !list.some(([v]) => v === poseUpper(ph.pose15));   // プリセットにないポーズのときは、はじめから開く   // そのキャラだけのポーズは「固有」の欄に（2026-11-28 くりた）
        strip.innerHTML = list.length ? `<span class="gl">ポーズ</span>${ls.map(([v, n]) => opt('pose15', v, n, '<canvas></canvas>', 'pose')).join('')}`
          + (uq.length ? `<span class="gl">固有</span>${uq.map(([v, n]) => opt('pose15', v, n, '<canvas></canvas>', 'pose')).join('')}` : '')
          + (legs.length ? `<span class="gl">足</span>${[['', '立ち'], ...legs].map(([v, n]) => opt('leg', v, n, '<canvas></canvas>', 'pose leg')).join('')}` : '')
          + ((ang.length || hR.length || hL.length) ? opt('more', '1', poseMore ? '細かく ▾' : '細かく ▸', '<b class="orb more">⋯</b>', 'more') : '')
          + (!open ? '' : (ang.length ? `<span class="gl">右うで</span>${ang.map(([a, n]) => opt('armr', a, n, '<canvas></canvas>', 'pose arm')).join('')}<span class="gl">左うで</span>${ang.map(([a, n]) => opt('arml', a, n, '<canvas></canvas>', 'pose arm')).join('')}` : '')
          + (hR.length ? `<span class="gl">右手</span>${hR.map(([h, n]) => opt('handr', h, n, '<canvas></canvas>', 'pose arm')).join('')}` : '')
          + (hL.length ? `<span class="gl">左手</span>${hL.map(([h, n]) => opt('handl', h, n, '<canvas></canvas>', 'pose arm')).join('')}` : ''))
          : '<span class="gl">この服では、ポーズはまだえらべません</span>';
        strip.querySelectorAll('.opt.pose').forEach(b => { const d = b.dataset; if (d.leg !== undefined) { drawLook(b.querySelector('canvas'), P, { ...base, pose15: poseWithLeg(ph.pose15, d.leg) || undefined }, 'body'); return; } const v = d.pose15 !== undefined ? poseWithLeg(d.pose15, lg) || undefined : d.armr ? pv(d.armr, l, '', hl) : d.arml ? pv(r, d.arml, hr, '') : d.handr ? pv(r, l, d.handr, hl) : pv(r, l, hr, d.handl); drawLook(b.querySelector('canvas'), P, { ...base, pose15: v }, 'bust'); }); marks(); }).catch(() => {});
      return;
    }
    if (mode !== 'face') return;
    loadChara2().then(P => { const base = fixLook2(P, look());
      if (mode !== 'face') return; strip.querySelectorAll('.opt.face.uniq, .gl.uniq').forEach(b => b.remove());   // ふだんの10こよりあとの表情（1-1 の「おいしい」など）を、列の終わりの「ほかの表情」の欄に足す
      const uf = facesOf(P, base).filter(([id]) => id.startsWith('u:'));
      if (uf.length) strip.insertAdjacentHTML('beforeend', `<span class="gl uniq">ほかの表情</span>${uf.map(([id, n]) => opt('face', id, n, '<canvas></canvas>', 'face uniq')).join('')}`); marks();
      strip.querySelectorAll('.opt.face').forEach(b => { const c = b.querySelector('canvas'); if (c) drawLook(c, P, { ...base, face: b.dataset.face || undefined, turn: +ph.turn || undefined, tilt: +ph.tilt || undefined }, 'face'); }); }).catch(() => {});
  }
  const marks = () => {   // えらんでいるものに印
    const on = (sel, f) => strip.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', String(f(b.dataset))));
    on('[data-pose15]', d => d.pose15 === poseUpper(ph.pose15)); on('[data-leg]', d => d.leg === poseLeg(ph.pose15)); { const [r, l] = armsOfPose(ph.pose15), [hr, hl] = handsOfPose(ph.pose15); on('[data-armr]', d => d.armr === r); on('[data-arml]', d => d.arml === l); on('[data-handr]', d => d.handr === (hr || 'gu')); on('[data-handl]', d => d.handl === (hl || 'gu')); } on('[data-face]', d => d.face === (ph.face || '')); on('[data-light]', d => d.light === ph.light);
    on('[data-face]', d => d.face === (ph.face || ''));
    on('[data-tilt]', d => +d.tilt === (+ph.tilt || 0)); on('[data-lean]', d => +d.lean === (+ph.lean || 0)); on('[data-turn]', d => +d.turn === Math.sign(+ph.turn || 0)); on('[data-wind]', d => +d.wind === (+ph.wind || 0));
    on('[data-rim]', d => +d.rim === (ph.rim | 0)); on('[data-glow]', d => +d.glow === (ph.glow | 0));
    const [lx, ly] = ph.look || [0, 0], pad = strip.querySelector('.lpad'); on('[data-lk]', () => !lx && !ly);
    if (pad) { const dot = pad.querySelector('b'); dot.style.left = `calc(9px + ${(lx / LOOK_MAX + 1) / 2} * (100% - 18px))`; dot.style.top = `calc(9px + ${(ly / LOOK_MAX + 1) / 2} * (100% - 18px))`;   // 点は四角の中におさめる
      pad.setAttribute('aria-valuetext', !lx && !ly ? '正面' : `${lx < 0 ? '左' : lx > 0 ? '右' : ''}${ly < 0 ? '上' : ly > 0 ? '下' : ''}`); }
  };
  // 向きの四角：指の所へ頭を向ける。1/8 きざみで、変わったときだけ描き直す（描くのが重いので、1コマに1回まで）
  let lookRaf = 0;
  const setLookAt = (pad, e) => { const r = pad.getBoundingClientRect(), q = v => Math.round(Math.max(-1, Math.min(1, v)) * LOOK_MAX * 8) / 8;
    const v = [q(((e.clientX - r.left) / r.width) * 2 - 1), q(((e.clientY - r.top) / r.height) * 2 - 1)], o = ph.look || [0, 0];
    if (v[0] === o[0] && v[1] === o[1]) return; if (v[0] || v[1]) ph.look = v; else delete ph.look; marks();
    if (!lookRaf) lookRaf = requestAnimationFrame(() => { lookRaf = 0; sync(); }); };
  strip.addEventListener('pointerdown', e => { const pad = e.target.closest('.lpad'); if (!pad) return; e.preventDefault(); try { pad.setPointerCapture(e.pointerId); } catch (err) {} pad.dataset.on = '1'; setLookAt(pad, e); });
  strip.addEventListener('pointermove', e => { const pad = e.target.closest('.lpad'); if (pad?.dataset.on) setLookAt(pad, e); });
  const padUp = e => { const pad = e.target.closest?.('.lpad'); if (pad) delete pad.dataset.on; };
  strip.addEventListener('pointerup', padUp); strip.addEventListener('pointercancel', padUp);
  const btn = a => root.querySelector(`.side [data-a="${a}"]`);

  function load(i) {
    idx = i; card = list[i]; p = placeById(card.placeId);
    ph = { x: 0, y: 0, s: 1, r: 0, light: 'bright', pose: 0, rim: 0, glow: 0, ...(card.photo || {}) };
    cur = card.look?.rin || card.look?.big ? JSON.parse(JSON.stringify(card.look)) : null;   // この撮影のお着替え。残すまではカードに書かない（前のキャラの見た目のカードは、ふだんの見た目で出る）
    mount(false);
    btn('fav')?.setAttribute('aria-pressed', String(!!card.fav));
    root.setAttribute('aria-label', `${p.name}のカード`);
    root.querySelector('.bars').innerHTML = list.map((_, j) => `<i class="${j < idx ? 'seen' : j === idx ? 'now' : ''}"></i>`).join('');
    root.querySelector('.nm').textContent = p.name;
    root.querySelector('.when').textContent = preview ? '試し見（記録には入りません）' : `${fmtDate(card.at)} ${fmtTime(card.at)}`;
    root.querySelector('.tap.prev').hidden = idx === 0; root.querySelector('.tap.next').hidden = idx === list.length - 1;
    if (!preview && location.hash !== `#/card/${card.id}`) history.replaceState(null, '', `#/card/${card.id}`);
    setPosing(false);
  }
  // カードを置く。デコのあるカードは、チェキで出す（撮影の間は、元のカードのまま。raw）
  function mount(raw) {
    stage.innerHTML = ''; el = cardEl(p, card); stage.append(el);
    const ck = !raw && card.deco ? chekiView(el, card, p) : null;
    if (!ck && btn('clean').getAttribute('aria-pressed') === 'true') el.classList.add('clean');
    btn('clean').hidden = !!ck;   // チェキには題字などの文字を出さないので、「文字」のボタンはいらない
    engine.show(ck ? ck.win : el, p.scene, card).then(() => { engine.canvas.setAttribute('role', 'img'); engine.canvas.setAttribute('aria-label', p.alt); if (ck) ck.fit(engine.canvas.height / engine.canvas.width); });
  }
  const sync = () => { engine.setState({ ...card, photo: { ...ph }, look: look() }); marks(); };
  const dirty = () => JSON.stringify([ph, cur]) !== snap0;
  function setPosing(on) {
    if (card.deco && el?.classList.contains('dc') === on) mount(on);   // 撮影に入るときは元のカードに、出るときはチェキにもどす
    cam.hidden = camf.hidden = !on; root.classList.toggle('posing', on); root.classList.remove('camhide'); btn('photo').setAttribute('aria-pressed', String(on));
    el?.classList.toggle('posing', on); clearTimeout(coachT);
    if (!on) return;
    snap0 = JSON.stringify([ph, cur]); fillStrip(); sync();   // snap0：入ったときの配置（× でやめたら、ここへ戻す）
    const c = camf.querySelector('.coach'); c.hidden = false; coachT = setTimeout(() => { c.hidden = true; }, 4200);   // 動かし方は、入ったときに数秒だけ出す
    snapshot(p.scene, { ...card, photo: { x: 9 } }).then(u => { root.querySelector('.bgblur').style.backgroundImage = `url("${u}")`; }).catch(() => {});   // カードの外は、景色をぼかした色でうめる
  }

  // 指の操作：撮影中は、一本指でキャラを動かし、二本指で大きさを変える。それ以外は、下へのスワイプで閉じる
  let drag = null, pinch = null; const pts = new Map();
  const pdist = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  const pang = () => { const [a, b] = [...pts.values()]; return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  stage.addEventListener('pointerdown', e => {
    pts.set(e.pointerId, [e.clientX, e.clientY]); try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    if (pts.size === 2 && root.classList.contains('posing')) { pinch = { d: pdist(), a: pang(), s: ph.s, r: ph.r }; drag = null; return; }
    drag = { x: e.clientX, y: e.clientY, px: ph.x, py: ph.y, moved: 0 };
  });
  stage.addEventListener('pointermove', e => {
    if (pts.has(e.pointerId)) pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pinch && pts.size === 2) {   // 二本指：広げる・つまむで大きさ、ひねると角度（画面で右回りにひねると、キャラも右回り）
      ph.s = Math.max(.4, Math.min(6, pinch.s * pdist() / pinch.d)); ph.r = pinch.r - (pang() - pinch.a);
      engine.setState({ ...card, photo: { ...ph }, look: look() }); return;
    }
    if (!drag) return; const r = stage.getBoundingClientRect(), dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
    if (root.classList.contains('posing')) {
      ph.x = Math.max(-.75, Math.min(.75, drag.px + dx / r.width));   // 左右も少しカードの外へはみ出せる
      ph.y = Math.max(-1.5, Math.min(.5, drag.py - dy / r.height));   // 指の動きどおり。下はカードの外まで
      engine.setState({ ...card, photo: { ...ph }, look: look() });
    } else if (dy > 0) root.style.setProperty('--pull', `${Math.min(dy, 200)}px`);
  });
  const endDrag = e => {
    pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
    if (!drag) return; const dy = e.clientY - drag.y, r = stage.getBoundingClientRect(), moved = drag.moved; drag = null; root.style.removeProperty('--pull');
    if (root.classList.contains('posing')) { if (moved < 8 && !pts.size) root.classList.toggle('camhide'); return; }   // 撮影中：動かさずにたたいたら、操作をかくす・出す
    if (dy > 90) { close(); onClose(); return; }
    if (moved < 10) { const x = (e.clientX - r.left) / r.width; if (x < .3 && idx > 0) load(idx - 1); else if (x > .7 && idx < list.length - 1) load(idx + 1); }
  };
  stage.addEventListener('pointerup', endDrag); stage.addEventListener('pointercancel', e => { pts.delete(e.pointerId); pinch = null; drag = null; root.style.removeProperty('--pull'); });
  // パソコンでは、ホイールで大きさ、Shift＋ホイールで角度を変える
  stage.addEventListener('wheel', e => { if (!root.classList.contains('posing')) return; e.preventDefault();
    if (e.shiftKey) ph.r += (e.deltaY < 0 ? 1 : -1) * .06; else ph.s = Math.max(.4, Math.min(6, ph.s * (e.deltaY < 0 ? 1.08 : 1 / 1.08)));
    engine.setState({ ...card, photo: { ...ph }, look: look() }); }, { passive: false });

  // 保存：文字あり（題字・県と番号・下の名前と札。ボタンなどは入れない）か、絵だけ（2026-11-27 くりた「2種類できるように」）
  function askSave() {
    const s = document.createElement('div'); s.className = 'savepick'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-label', '保存のしかた');
    const ck = card.deco && !root.classList.contains('posing');
    s.innerHTML = `<div class="sp-box"><b>保存のしかた</b>${ck ? '<button data-s="cheki">チェキで保存<small>デコもいっしょに入れる</small></button>' : ''}<button data-s="text">文字ありで保存<small>題字・名前・時間帯などの札も入れる${ck ? '（デコは入れない）' : ''}</small></button><button data-s="plain">絵だけで保存<small>文字はなにも入れない${ck ? '（デコも入れない）' : ''}</small></button><button data-s="" class="sp-x">やめる</button></div>`;
    s.addEventListener('click', e => { const b = e.target.closest('button'); if (!b && e.target !== s) return; s.remove(); if (b?.dataset.s) saveImage(b.dataset.s); });
    document.body.append(s);
  }
  async function saveImage(how = 'plain') {
    const withText = how === 'text';
    const src = engine.canvas, k = Math.max(1, Math.round(4 / RS)); let c = document.createElement('canvas'); c.width = src.width * k; c.height = src.height * k;
    const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(src, 0, 0, c.width, c.height);
    if (how === 'cheki') c = await chekiImage(p, card, src);
    else if (withText && el) { await document.fonts?.ready; el.classList.add('savehud'); try { const box = src.getBoundingClientRect(); drawHud(el, x, box, c.width / box.width); } finally { el.classList.remove('savehud'); } }
    const blob = await new Promise(r => c.toBlob(r, 'image/png')); const name = `tabiquest-${p.id}-${fmtDate(card.at, '')}${how === 'cheki' ? '-c' : withText ? '' : '-e'}.png`;
    const file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: p.name }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  // キー：お着替えの画面が出ている間は何もしない。撮影中の Esc は撮影をやめるだけ、左右のキーは使わない
  const onKey = e => { if (document.querySelector('.dressup, .deco')) return; const posingNow = root.classList.contains('posing');
    if (e.key === 'Escape') { if (posingNow) quit(); else { close(); onClose(); } } else if (posingNow) return;
    else if (e.key === 'ArrowLeft' && idx > 0) load(idx - 1); else if (e.key === 'ArrowRight' && idx < list.length - 1) load(idx + 1); };
  const close = () => { document.removeEventListener('keydown', onKey); clearTimeout(coachT); engine.stop(); root.remove(); };
  // 撮影をやめる：変えていたら確かめてから、入ったときの配置に戻す
  function quit() { if (dirty()) { if (!confirm('この配置をやめて、とじますか？')) return; [ph, cur] = JSON.parse(snap0); sync(); } setPosing(false); }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('tap')) { if (b.classList.contains('prev') && idx > 0) load(idx - 1); else if (b.classList.contains('next') && idx < list.length - 1) load(idx + 1); return; }
    const a = b.dataset.a;
    if (a === 'close') { close(); onClose(); }
    else if (a === 'clean') b.setAttribute('aria-pressed', String(el.classList.toggle('clean')));
    else if (a === 'photo') setPosing(cam.hidden);
    else if (a === 'quit') quit();
    else if (a === 'fav') {   // お気に入り：この名所で1枚だけ。図鑑・名所のページ・一覧で、いちばん上に出るカードになる
      const on = !card.fav; setFav(card.id, on); b.setAttribute('aria-pressed', String(on));
      if (savedOk()) toast(on ? 'お気に入りにしました。この名所のいちばん上に出ます' : 'お気に入りをはずしました');
    }
    else if (a === 'save') askSave();
    else if (a === 'deco') decoNow();
    else if (a === 'dress') {   // この撮影だけのお着替え。カードの画面からひらいたときは、決定でこのカードに残す。撮影の中からひらいたときは、「残す」を押すまで残さない（試し見は残さない）
      const inCam = root.classList.contains('posing'), before = look(), apply = L => { cur = L; sync(); paint(); };
      openDress({ look: before, home: defaultLook(), title: 'お着替え', note: preview ? '試し見なので、残りません' : inCam ? '「残す」を押すと、このカードに残ります' : 'この撮影だけ。ホームのお着替えは変わりません',
        onChange: apply, onSave: L => { apply(L); if (!preview && !inCam) { const k = look(), ok = setPhoto(card.id, card.photo ?? null, k); card.look = k; clearSnaps(); if (card.deco) mount(false); if (ok) toast('このカードのお着替えを残しました'); } } });   // チェキの推しの顔のシールも、新しい服で描きなおす
    }
    else if (b.dataset.mode) { mode = b.dataset.mode; fillStrip(); }
    else if (b.dataset.light) { ph.light = b.dataset.light; sync(); }
    else if (b.dataset.rim) { ph.rim = +b.dataset.rim; sync(); }
    else if (b.dataset.glow) { ph.glow = +b.dataset.glow; sync(); }
    else if (b.dataset.face !== undefined) { if (b.dataset.face) ph.face = b.dataset.face; else delete ph.face; sync(); }
    else if (b.dataset.turn !== undefined) {   // 顔の向き：パッと切りかえず、1/8 ずつ ぬるっと動かす（動きを減らす設定のときは、すぐ）
      const to = +b.dataset.turn, from = +ph.turn || 0; cancelAnimationFrame(turnRaf); if (to === from) return;
      if (reduceMotion()) { ph.turn = to; if (!to) delete ph.turn; sync(); paint(); return; }
      const t0 = performance.now(), dur = 260 * Math.abs(to - from);
      const step = t => { const k = Math.min(1, (t - t0) / dur), e = k * k * (3 - 2 * k); ph.turn = Math.round((from + (to - from) * e) * 8) / 8; if (!ph.turn) delete ph.turn; sync(); marks(); if (k < 1) turnRaf = requestAnimationFrame(step); else paint(); };
      turnRaf = requestAnimationFrame(step);
    }
    else if (['tilt', 'turn', 'lean', 'wind'].some(q => b.dataset[q] !== undefined)) { const k = ['tilt', 'turn', 'lean', 'wind'].find(q => b.dataset[q] !== undefined); ph[k] = +b.dataset[k]; if (!ph[k]) delete ph[k]; sync(); paint(); }
    else if (b.dataset.lk !== undefined) { delete ph.look; sync(); }   // 向き：正面にもどす
    else if (b.dataset.more !== undefined) { poseMore = !poseMore; paint(); }
    else if (b.dataset.pose15 !== undefined) { const v = poseWithLeg(b.dataset.pose15, poseLeg(ph.pose15)); if (v) ph.pose15 = v; else delete ph.pose15; sync(); paint(); }
    else if (b.dataset.leg !== undefined) { const v = poseWithLeg(ph.pose15, b.dataset.leg); if (v) ph.pose15 = v; else delete ph.pose15; sync(); paint(); }   // 足（下半身のポーズ）だけ変える
    else if (['armr', 'arml', 'handr', 'handl'].some(k => b.dataset[k] !== undefined)) {   // 細かくいじれる欄：片方のうで・手だけ変える（うでの角度を変えたら、その側の手はグーにもどす）
      const d = b.dataset, [r, l] = armsOfPose(ph.pose15), [hr, hl] = handsOfPose(ph.pose15);
      const v = poseWithLeg(poseStr(d.armr ?? r, d.arml ?? l, d.armr !== undefined ? '' : d.handr ?? hr, d.arml !== undefined ? '' : d.handl ?? hl), poseLeg(ph.pose15));
      if (v) ph.pose15 = v; else delete ph.pose15; sync(); paint(); }
    else if (b.dataset.face !== undefined) { ph.face = b.dataset.face; sync(); }
    else if (a === 'center') { ph.x = 0; ph.y = 0; ph.s = 1; ph.r = 0; sync(); }
    else if (a === 'keep') {   // まん中の丸いボタン：この配置（とお着替え）をカードに残して、撮影をおわる
      if (preview) toast('試し見なので、カードには残りません');
      else { const k = look(), ok = setPhoto(card.id, { ...ph }, k); card.photo = { ...ph }; card.look = k; clearSnaps(); if (ok) toast('この配置をカードに残しました'); }   // 保存できなかったときは、store.js の「保存できませんでした」の知らせが出る
      const f = root.querySelector('.cflash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); setPosing(false);
      if (!preview && !card.deco) setTimeout(askDeco, 450);   // 撮ったあと、そのままデコるか聞く（K-34。「あとで」なら、カードの画面の「デコ」からいつでも。もうデコのあるカードは聞かない）
    }
  });
  // デコ（K-34）：カードをチェキにして飾る。できたら、カードの画面もチェキにする
  const decoNow = () => openDeco({ card, place: p, onDone: () => mount(false) });
  function askDeco() {
    if (!root.isConnected) return;
    const s = document.createElement('div'); s.className = 'savepick'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-label', 'デコる？');
    s.innerHTML = `<div class="sp-box"><b>このカードをデコる？</b><button data-s="deco">デコる<small>チェキにして、ペン・文字・シールで飾る</small></button><button data-s="" class="sp-x">あとで</button></div>`;
    s.addEventListener('click', e => { const b = e.target.closest('button'); if (!b && e.target !== s) return; s.remove(); if (b?.dataset.s) decoNow(); });
    document.body.append(s);
  }
  document.addEventListener('keydown', onKey);
  load(idx);
  if (posing) setPosing(true);
  return close;
}
