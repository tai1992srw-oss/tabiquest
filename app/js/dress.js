// お着替え（キャラクリ）の画面（2026-11-26 作り替え）。ホームと撮影で同じ部品を使う。ちがうのは保存先だけ（ホーム＝ふだんの見た目、撮影＝そのカードだけ）
//   上＝キャラ（いつも見える）／下＝ふだんは「服・髪・コーデ」のタブ → 絵つきの一覧。「顔をつくる」で、輪郭・目・まゆ・口・ほおと、「バランス」→ 1ドットずつ動かすスライダー、「コーデ」→ 残した組み合わせ
//   見た目（look）と、絵の組み立ては chara2.js。絵は描き足さない
//   輪郭を替えると、バランスはその輪郭のプリセットになる（そこから自由に動かせる）
import { settings, saveSettings, hasItem } from './store.js';
import { compose, loadParts, loadPartsFull, loadLook, itemList, toggleItem, WEAR_PARTS, WEAR_NAMES, pickWear, wearOn, wearItems, wearName, SLOTS, NONE, VALS, HAIR_VALS, COLORS, presetOf, charaLook, charaName, fixLook, has, itemName, drawLook, cropOf, bigWears, bigWearGroups, bigHairs, bigParts, bigWearOn, bigPickWear, bigHairStyles, bigHairCats, bigHairCatalog, WEAR15_PARTS, HAIR15_VALS, HAT15_VALS, GLASS15_VALS, eyesOf, browsOf, FACE15_VALS, adjKind15, bigItems, toggleItem15, itemsOn15, BW15_MAX, zOf15, tuckable15 } from './chara2.js';
import { esc, toast } from './ui.js';

const ICON = { rin: '◯', eye: '◉', brow: '⌒', mouth: '◡', cheek: '❀', hairF: '✂', hairB: '≋', wear: '♥' };
const slot = id => ({ id, name: SLOTS.find(q => q[0] === id)[1], icon: ICON[id], kind: 'slot', focus: id === 'wear' ? 'body' : 'face' });
// ふだんのお着替え：服・髪・コーデ。顔（輪郭・目・まゆ・口・ほお・バランス）は、ふだんはさわらないので、「顔をつくる」を押したときだけ出す
// 髪は、前髪と後ろ髪をセットでえらぶ（look の hairF と hairB に、同じ物を入れる）
// 服のタブ：上の絞りこみ（セット・トップス・ボトムス・足もと）で、ひとそろいと部分を切りかえる
const DRESS = [{ id: 'wear', name: '服', icon: ICON.wear, kind: 'wear', focus: 'body' }, { id: 'hair', name: '髪', icon: ICON.hairF, kind: 'slot', focus: 'face' }, { id: 'items', name: '小物', icon: '✿', kind: 'items', focus: 'body' }, { id: 'coord', name: 'コーデ', icon: '★', kind: 'coord', focus: 'body' }];
const FACE = [{ id: 'chara', name: 'キャラ', icon: '☻', kind: 'chara', focus: 'body' }, slot('rin'), slot('eye'), slot('brow'), slot('mouth'), slot('cheek'), { id: 'bal', name: 'バランス', icon: '⇔', kind: 'bal', focus: 'face' }];
// 1.5倍のキャラ（キャラ1b・キャラ0）：服（Tシャツ・デザインの服・素体）と髪の色だけえらべる。顔の部品・バランス・小物は、まだ合わない
const DRESS15 = [{ id: 'w15', name: '服', icon: ICON.wear, kind: 'w15', focus: 'body' }, { id: 'h15', name: '髪', icon: ICON.hairF, kind: 'h15', focus: 'face' }, { id: 'items15', name: '小物', icon: '✿', kind: 'items15', focus: 'face' }, DRESS[3]];
const FACE15 = [FACE[0], { id: 'skin15', name: '肌の色', icon: '◯', kind: 'skin15', focus: 'body' }];
// 目の種類があるキャラ（1-1）は「目」のタブも（2026-12-02 くりた「お着替えじゃなくて、キャラを作るの方かな」）
const FP15 = { id: 'fp15', name: 'パーツ', icon: '⇕', kind: 'fp15', focus: 'face' };   // 顔のパーツの位置（2026-12-02 くりた「パーツの位置変更いれたい」→「これで入れて」）
const EYES15 = { id: 'eyes15', name: '目', icon: '◉', kind: 'eyes15', focus: 'face' }, BROWS15 = { id: 'brows15', name: '眉', icon: '〰', kind: 'brows15', focus: 'face' };   // 眉の種類（2026-12-03 くりた）
const FACE15E = [FACE15[0], EYES15, FP15, FACE15[1]], FACE15EB = [FACE15[0], EYES15, BROWS15, FP15, FACE15[1]], FACE15B = [FACE15[0], BROWS15, FP15, FACE15[1]];
const FACE15P = [FACE15[0], FP15, FACE15[1]];
const clone = L => JSON.parse(JSON.stringify(L));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// お着替えの画面をひらく
//   look：はじめの見た目（空なら、はじめの見た目）。home：ふだんの見た目（「ホームに合わせる」ボタン用。ホームからひらくときは渡さない）
//   title・note：上に出す言葉。onChange(look)：えらぶたび。onSave(look)：決定。onClose()：とじたとき（決定でも取り消しでも）
// 服だけの絵（一覧の小さな絵）は、一度作ったら覚えておく（2026-12-02 くりた「お着替えにはいるの動作重いね」：開くたびに37着ぶん作り直して、約5秒かかっていた）
const WEAR_THUMBS = new Map();
// 髪・小物の一覧も、その物だけの絵にする（2026-12-03 くりた「一覧は髪だけとか服だけとかの一番軽いサムネイルに。重ね合わせるのは上の自分のキャラだけでいい」）
const PART_THUMBS = new Map();
export function openDress({ look, home = null, title = 'お着替え', note = '', onChange, onSave, onClose } = {}) {
  document.querySelector('.dressup')?.remove();
  let wf = 'set';   // 服の絞りこみ
  let wg = '', wc = null, wo = null;   // 服のジャンルの絞りこみ（'' ＝ すべて）・「キャラの服」をひらいているか（null ＝ えらんでいる服があればひらく）
  let hatOpen = false, glassOpen = false;   // glassOpen：メガネの位置と大きさの欄（2026-12-02 くりた「眼鏡もサイズと位置変えられるようにした方が良さそうだね」）   // 帽子の位置と大きさの欄をひらいているか（2026-12-02 くりた「Aなんだけど、プルダウン的に閉じれるようにしたい」）
  let hc = '';   // 髪型の絞りこみ（'' ＝ キャラの髪。ほかは髪型カタログのカテゴリの字 S・B・M・L・T・A）
  let P = null, first = null, L = null, homeL = null, TABS = DRESS, tab = TABS[0], hist = [], whole = false, faceMode = false;
  // タブの組：ふつうのキャラか 1.5倍のキャラか、「顔をつくる」か で変わる
  const syncTabs = () => { const T = L?.big ? (faceMode ? ((e, b) => e && b ? FACE15EB : e ? FACE15E : b ? FACE15B : FACE15P)(eyesOf(P, L.big).length > 1, browsOf(P, L.big).length > 1) : DRESS15) : (faceMode ? FACE : DRESS); if (T !== TABS) { TABS = T; if (!TABS.includes(tab)) tab = TABS[0]; renderTabs(); return true; } return false; };
  const root = document.createElement('div'); root.className = 'dressup'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', title);
  root.innerHTML = `
    <div class="du-top"><button class="du-x" data-a="cancel" aria-label="やめてとじる">×</button><div class="du-ttl"><b>${esc(title)}</b>${note ? `<small>${esc(note)}</small>` : ''}</div><button class="du-ok" data-a="save">決定</button></div>
    <div class="du-stage"><canvas class="du-chara" aria-label="いまの見た目"></canvas>
      <div class="du-tools"><button data-a="undo" disabled>1つ戻す</button>${home ? '<button data-a="home">ホームに合わせる</button>' : ''}<button data-a="zoom" aria-pressed="false">全身</button><button data-a="face" aria-pressed="false">顔をつくる</button><button data-a="tuck15" data-tk="1" aria-pressed="false" hidden></button><button data-a="cpanel" aria-pressed="false" hidden>色</button></div></div>
    <div class="du-panel"><div class="du-cpanel" hidden></div>
      <div class="du-tabs" role="tablist"></div>
      <div class="du-body"><p class="du-load">読みこみ中…</p></div>
    </div>`;
  document.body.append(root); document.body.classList.add('du-open');
  const tabsEl = root.querySelector('.du-tabs');
  const renderTabs = () => { tabsEl.innerHTML = TABS.map(t => `<button role="tab" data-tab="${t.id}" aria-selected="${t === tab}"><i aria-hidden="true">${t.icon}</i><span>${t.name}</span></button>`).join(''); };
  renderTabs();
  const stage = root.querySelector('.du-stage'), cv = root.querySelector('.du-chara'), body = root.querySelector('.du-body'), panel = root.querySelector('.du-panel');
  // 上のキャラを描く。入りきる大きさで、いちばん大きく（ドットが割り切れる倍率で）
  const paint = () => {
    if (!P) return; const kind = whole || tab.focus === 'body' ? 'body' : 'face', crop = drawLook(cv, P, L, kind, kind === 'body');   // 全身のときは、傘が上にはみ出すぶん上にのばす
    const free = root.clientHeight - root.querySelector('.du-top').offsetHeight, max = Math.min(free * .56, 470), min = Math.min(max, 300);
    panel.style.height = Math.round(Math.max(min, Math.min(max, free - crop[3] * (kind === 'body' ? 1 : 2) - 22))) + 'px';
    const z = Math.max(.5, Math.floor(Math.min((stage.clientHeight - 20) / crop[3], (stage.clientWidth - 16) / crop[2]) * 2) / 2);
    cv.style.width = crop[2] * z + 'px'; cv.style.height = crop[3] * z + 'px';
  };
  // 絵がまだそろっていないときは、えらんだ物の絵だけ先に読んで出しなおす（loadLook）
  const change = (fn, keep = true) => { if (keep) { hist.push(clone(L)); if (hist.length > 40) hist.shift(); } fn(L); root.querySelector('[data-a=undo]').disabled = !hist.length; const sw = syncTabs(); paint(); renderBody(sw); cpanel(); if (!fullReady && L?.big) loadLook(P, L).then(n => { if (n && root.isConnected) paint(); }).catch(() => {}); onChange?.(clone(L)); };
  const coords = () => (settings.chara2Coords || []).filter(c => c.look?.rin || c.look?.big);
  // 下の一覧を描く。full＝タブを切りかえたとき（絵から作り直す）。そうでなければ、えらんだ印と数字だけ直す
  function renderBody(full = true) {
    if (!P) return;
    if (tab.kind === 'w15') {   // b版の服：上の絞りこみ（セット・トップス・ボトムス・くつ）で、ひとそろいと部分を切りかえる。部分は、キャラをこえて組み合わせられる
      const f = wf, G = bigWearGroups(P, L.big, f), genres = G.main.map(([g]) => g).filter(Boolean), item = ([k, n]) => `<button class="du-item" data-w15="${esc(k)}"><canvas></canvas><span class="du-nm">${esc(n)}</span></button>`;   // 1-1 の服はジャンルごと、ほかのキャラの服は下にたたむ（2026-12-01）
      if (wg && !genres.includes(wg)) wg = '';
      const open = wc ?? G.chara.some(([k]) => bigWearOn(P, L, f, k));
      const mainHtml = G.main.filter(([g]) => !wg || !g || g === wg).map(([g, l]) => `${g && !wg ? `<div class="du-gh">${esc(g)}</div>` : ''}<div class="du-grid body">${l.map(item).join('')}</div>`).join('');
      const charaHtml = G.chara.length ? `<button class="du-fold" data-a="wfold" aria-expanded="${open}"><b>${open ? '▾' : '▸'} キャラの服</b><span>${G.chara.length}${f === 'set' ? '着' : 'こ'}</span></button>${open ? `<div class="du-grid body">${G.chara.map(item).join('')}</div>` : ''}` : '';
      const openO = wo ?? G.old.some(([k]) => bigWearOn(P, L, f, k));   // しまった服（前の素体の形のまま。2026-12-09）：いちばん下にたたむ
      const oldHtml = G.old.length ? `<button class="du-fold" data-a="wofold" aria-expanded="${openO}"><b>${openO ? '▾' : '▸'} 前の服（前の素体の形）</b><span>${G.old.length}${f === 'set' ? '着' : 'こ'}</span></button>${openO ? `<div class="du-grid body">${G.old.map(item).join('')}</div>` : ''}` : '';
      if (full) body.innerHTML = `<div class="du-chips">${[['set', 'セット'], ...WEAR15_PARTS.filter(([k]) => bigParts(P, k).length)].map(([k, n]) => `<button data-wf="${k}" aria-pressed="${k === f}">${n}</button>`).join('')}</div>${genres.length ? `<div class="du-chips du-genre">${[['', 'すべて'], ...genres.map(g => [g, g])].map(([k, n]) => `<button data-wg="${esc(k)}" aria-pressed="${k === wg}">${esc(n)}</button>`).join('')}</div>` : ''}${mainHtml}${charaHtml}${oldHtml}`;
      cpanel();   // 服の色・トップスを中に入れる・ボトムスのはば は、上のキャラの横の「色」の板（2026-12-01 くりた「服の色設定、一番上にあると邪魔」→ 案A）
      const jobs = [];
      body.querySelectorAll('[data-w15]').forEach(b => { const v = b.dataset.w15; b.setAttribute('aria-pressed', String(bigWearOn(P, L, f, v))); if (!full) return; const t = f === 'set' ? clone(L) : { big: L.big, w15: 'parts', p15: v ? { [f]: v } : {} }; if (f === 'set') bigPickWear(P, t, f, v); delete t.colors; jobs.push([b, t, `${L.big}|${f}|${v}|${f === 'set' ? `${L.tuck15 ? 1 : 0}|${L.bw15 || 0}` : ''}`]); });
      if (full && !fullReady) { const my = ++thumbRun; for (const [b, t, k] of jobs) loadLook(P, t).then(() => { if (my === thumbRun && b.isConnected) wearThumb(b, t, k); }).catch(() => {}); }   // 絵がそろう前は、1つずつ要る絵を読んでから描く（アプリで、そろうまで一覧がからっぽ・はげ頭だった）
      if (full && fullReady) { const my = ++thumbRun; const step = () => { if (my !== thumbRun) return; const t0 = performance.now(); while (jobs.length && performance.now() - t0 < 12) { const [b, t, k] = jobs.shift(); if (b.isConnected) wearThumb(b, t, k); } if (jobs.length) requestAnimationFrame(step); }; step(); }   // 絵は少しずつ描く（画面を先に出す）   // 服の一覧は服だけの絵（2026-12-01 くりた「服一覧、キャラクターいらない」）
    } else if (tab.kind === 'h15') {   // b版の髪：髪型（みんなの髪）と、髪の色（プリセット）
      if (full) body.innerHTML = `<div class="du-colors"><span class="du-lab">髪の色</span><div class="du-sws"><button class="du-sw none" data-h15="" aria-label="髪の色を元の色に">元</button>${bigHairs(P).map(([k, c]) => `<button class="du-sw" data-h15="${esc(k)}" style="background:${c}" aria-label="${esc(k)}" title="${esc(k)}"></button>`).join('')}</div></div>${bigHairCats(P).length ? `<div class="du-chips">${[['', 'キャラの髪'], ...bigHairCats(P)].map(([k, n]) => `<button data-hc="${k}" aria-pressed="${k === hc}">${esc(n)}</button>`).join('')}</div>` : ''}<div class="du-grid face">${(hc ? bigHairCatalog(P, hc).map(([c, no, n]) => [c, `${no} ${n}`]) : bigHairStyles(P)).map(([c, n]) => `<button class="du-item" data-hs15="${c}"><canvas></canvas><span class="du-nm">${esc(n)}</span></button>`).join('')}</div>`;   // 髪型カタログ（2026-12-01）：カテゴリで絞りこむ。名前の前に番号（B-01 など）
      if (full) body.insertAdjacentHTML('beforeend', swatches('brow'));   // まゆの色（2026-12-01）
      if (full && eyesOf(P, L.big).length < 2) body.insertAdjacentHTML('beforeend', eyeColUi());   // 目の色・まつげの色：目のタブがない子は、ここに（2026-12-04）
      if (full) body.insertAdjacentHTML('beforeend', `<div class="du-shape"><button data-a="browZ15"></button><button data-a="eyeZ15"></button></div>`);   // まゆ・目を髪の上か下か（2026-12-01）
      for (const [k, n] of [['browZ15', 'まゆ'], ['eyeZ15', '目']]) { const b = body.querySelector(`[data-a=${k}]`), un = zOf15(P, L, k) === 'under'; if (b) { b.setAttribute('aria-pressed', String(un)); b.textContent = un ? `${n}：髪の下（押すと上に出す）` : `${n}：髪の上（押すと下に置く）`; } }
      if (full) body.insertAdjacentHTML('beforeend', `<p class="du-hint">髪は、頭の大きさに合わせて置きます。合わないときは、ここで直せます（±0＝頭に合わせた所）</p>${sliders(HAIR15_VALS)}<div class="du-shape"><button data-a="hair15_0">髪の大きさと位置をもどす</button></div>`);
      setSliders();
      body.querySelectorAll('[data-h15]').forEach(b => b.setAttribute('aria-pressed', String((L.h15 || '') === b.dataset.h15))); markColors('brow'); markColors('eye'); markColors('lash');
      body.querySelectorAll('[data-hs15]').forEach(b => { const c = b.dataset.hs15; b.setAttribute('aria-pressed', String((L.hair15 || L.big) === c)); partThumb(b, hairKeys(c), 'h|' + c); });
    } else if (tab.kind === 'items15') {   // b版の小物・装飾品：押すと付ける・はずす
      if (full) { const its = bigItems(P).filter(q => !q[3] || hasItem('r_' + q[3])), slots = [...new Set(its.map(q => q[2]))], cell = ([id, n]) => `<button class="du-item" data-it15="${esc(id)}"><canvas></canvas><span class="du-nm">${esc(n)}</span></button>`;   // 付ける場所ごとに分ける（2026-12-01 くりた「小物はつける場所によってカテゴリ分け」）
        body.innerHTML = `<p class="du-hint">押すと付けたり、はずしたりできます。同じ所に付く物は入れかわります</p><div class="du-grid face"><button class="du-item" data-it15=""><canvas></canvas><span class="du-nm">ぜんぶはずす</span></button></div>`
          + slots.map(sl => `${sl ? `<p class="du-lab du-slot">${esc(sl)}</p>` : ''}${sl === '頭' ? '<div class="du-hatadj" data-kind="hat"></div>' : sl === '顔' ? '<div class="du-hatadj" data-kind="glasses"></div>' : ''}<div class="du-grid ${sl === '頭' || sl === '顔' ? 'face' : 'body'}">${its.filter(q => q[2] === sl).map(cell).join('')}</div>`).join(''); }
      hatAdjUi();   // 帽子の位置と大きさ（かぶっているときだけ。たためる）
      const on15 = itemsOn15(P, L); body.querySelectorAll('[data-it15]').forEach(b => { const id = b.dataset.it15, on = id ? on15.includes(id) : !on15.length; b.setAttribute('aria-pressed', String(on)); const t = clone(L); if (id) { if (!on) toggleItem15(P, t, id); } else t.items15 = []; if (id) partThumb(b, itemKeys(id), 'i|' + id); else whenReady(t, () => drawLook(b.querySelector('canvas'), P, t, 'face'), b); });
    } else if (tab.kind === 'eyes15') {   // 目の種類：えらぶと、どの表情もその目の顔になる（look.eyes）
      if (full) body.innerHTML = `<p class="du-hint">目の形をえらびます。表情はみんな、えらんだ目の顔になります</p><div class="du-grid face">${eyesOf(P, L.big).map(([id, n]) => `<button class="du-item" data-eye="${esc(id)}"><canvas></canvas><span class="du-nm">${esc(n)}</span></button>`).join('')}</div>`;
      body.querySelectorAll('[data-eye]').forEach(b => { const id = b.dataset.eye; b.setAttribute('aria-pressed', String((L.eyes || '') === id)); const t = clone(L); if (id) t.eyes = id; else delete t.eyes; whenReady(t, () => drawLook(b.querySelector('canvas'), P, t, 'face'), b); });
      if (full) body.insertAdjacentHTML('beforeend', eyeColUi());   // 目の色・まつげの色（2026-12-04）
      markColors('eye'); markColors('lash');
    } else if (tab.kind === 'brows15') {   // 眉の種類：えらぶと、どの表情もその眉の形になる（look.brows）
      if (full) body.innerHTML = `<p class="du-hint">眉の形をえらびます。表情はみんな、えらんだ眉になります</p><div class="du-grid face">${browsOf(P, L.big).map(([id, n]) => `<button class="du-item" data-brow="${esc(id)}"><canvas></canvas><span class="du-nm">${esc(n)}</span></button>`).join('')}</div>`;
      body.querySelectorAll('[data-brow]').forEach(b => { const id = b.dataset.brow; b.setAttribute('aria-pressed', String((L.brows || '') === id)); const t = clone(L); if (id) t.brows = id; else delete t.brows; whenReady(t, () => drawLook(b.querySelector('canvas'), P, t, 'face'), b); });
    } else if (tab.kind === 'fp15') {   // 顔のパーツの位置：まゆ・目・目のはば・鼻・口を1マスずつ（look.fp15）
      if (full) body.innerHTML = `<p class="du-hint">顔のパーツを1マスずつ動かせます（±0＝もとの所）。どの表情でも同じだけ動きます</p>${sliders(FACE15_VALS.map(([k, nm, mn, mx, h]) => [`fp:${k}`, nm, mn, mx, h]))}<div class="du-shape"><button data-a="fp15_0">パーツの位置をもどす</button></div>`;
      setSliders();
    } else if (tab.kind === 'skin15') {   // b版の肌の色：体と頭の肌を、えらんだ色に寄せる
      if (full) body.innerHTML = `${swatches('skin')}<p class="du-hint">体と顔の肌の色が変わります。服の色は変わりません</p>`;
      markColors('skin');
    } else if (tab.kind === 'items') {   // 持ち物・かざり：押すと付ける・はずす（同じ所に付く物は入れかわる）。いくつでも組み合わせられる
      if (full) body.innerHTML = `<p class="du-hint">押すと付けたり、はずしたりできます。同じ所に付く物（右手の紙袋とぬいぐるみなど）は、入れかわります</p><div class="du-grid body"><button class="du-item" data-it=""><canvas></canvas><span class="du-nm">ぜんぶはずす</span></button>${itemList(P).map(it => `<button class="du-item" data-it="${it.id}"><canvas></canvas><span class="du-nm">${esc(it.name)}</span></button>`).join('')}</div>`;
      body.querySelectorAll('[data-it]').forEach(b => { const id = b.dataset.it, on = id ? (L.items || []).includes(id) : !(L.items || []).length; b.setAttribute('aria-pressed', String(on)); const t = clone(L); if (id) { if (!on) toggleItem(P, t, id); } else delete t.items; drawLook(b.querySelector('canvas'), P, t, 'body'); });
    } else if (tab.kind === 'wear') {
      const f = wf; if (full) body.innerHTML = `<div class="du-chips">${['set', ...WEAR_PARTS].map(k => `<button data-wf="${k}" aria-pressed="${k === f}">${WEAR_NAMES[k]}</button>`).join('')}</div><div class="du-grid body">${wearItems(P, f).map(v => `<button class="du-item" data-w="${v}"><canvas></canvas><span class="du-nm">${esc(wearName(P, f, v))}</span></button>`).join('')}</div>${f === 'set' ? '' : '<p class="du-hint">上下つながった服（ワンピースなど）を着ているときにボトムスをえらぶと、トップスはインナーになります</p>'}`;
      body.querySelectorAll('[data-w]').forEach(b => { b.setAttribute('aria-pressed', String(wearOn(P, L, f, b.dataset.w))); const t = clone(L); pickWear(P, t, f, b.dataset.w); drawLook(b.querySelector('canvas'), P, t, 'body'); });
    } else if (tab.kind === 'slot') {
      const ids = P.ids.filter(c => has(P, tab.id, c)).concat(NONE[tab.id] ? [''] : []);
      // 髪のタブには、髪の大きさ・位置の調整も出す（輪郭に合わせた所から、どれだけ変えるか）
      const adj = tab.id === 'hair' ? `<p class="du-hint">髪は、輪郭の大きさに合わせて置きます。合わないときは、ここで直せます</p>${sliders(HAIR_VALS)}<div class="du-shape"><button data-a="hair0">髪の大きさと位置をもどす</button></div>` : '';
      const ck = { hair: 'hair', rin: 'skin', eye: 'eye' }[tab.id] || '';   // 色をえらべるタブ：髪＝髪の色、輪郭＝肌の色、目＝目の色
      if (full) body.innerHTML = `${ck ? swatches(ck) : ''}<div class="du-grid ${tab.focus}">${ids.map(c => `<button class="du-item" data-v="${c}"><canvas></canvas><span class="du-nm">${esc(itemName(P, tab.id, c))}</span></button>`).join('')}</div>${tab.id === 'rin' ? '<p class="du-hint">輪郭を替えると、顔のバランスは、その輪郭に合う値になります</p>' : ''}${adj}`;
      setSliders(); if (ck) markColors(ck);
      body.querySelectorAll('.du-item').forEach(b => { b.setAttribute('aria-pressed', String(cur(L, tab.id) === b.dataset.v)); const t = clone(L); pick(t, tab.id, b.dataset.v); drawLook(b.querySelector('canvas'), P, t, tab.focus); });
    } else if (tab.kind === 'chara') {   // キャラのプリセット：部品とバランスを、そのキャラのひとそろいにする
      if (full) body.innerHTML = `<p class="du-hint">キャラをえらぶと、顔・髪・服・バランスが、そのキャラのひとそろいになります。そこから自由に変えられます</p><div class="du-grid coord">${[...P.ids, ...P.bigIds].map(c => `<button class="du-item" data-chara="${c}"><canvas></canvas><span class="du-nm">${esc(charaName(P, c))}</span></button>`).join('')}</div>`;
      body.querySelectorAll('[data-chara]').forEach(b => { const t = fixLook(P, charaLook(P, b.dataset.chara)); b.setAttribute('aria-pressed', String(same(t, fixLook(P, L)))); drawLook(b.querySelector('canvas'), P, t, 'body'); });
    } else if (tab.kind === 'bal') {
      if (full) body.innerHTML = `<p class="du-hint">1ドットずつ動かせます。数字は、キャラ1の顔を ±0 とした差です。「もどす」で、いまの輪郭に合う値にもどります</p>${sliders(VALS)}<div class="du-shape"><button data-a="preset">輪郭に合う値にもどす</button></div>`;
      setSliders();
    } else {
      const cs = coords();
      body.innerHTML = `<p class="du-hint">気に入った組み合わせを残して、1回で着替えられます（${cs.length}／12）</p><div class="du-grid coord"><button class="du-item add" data-a="addcoord" ${cs.length >= 12 ? 'disabled' : ''}><span class="du-plus" aria-hidden="true">＋</span><span class="du-nm">いまの見た目を残す</span></button>${cs.map((c, i) => `<div class="du-cell"><button class="du-item" data-coord="${i}" aria-pressed="${same(fixLook(P, c.look), L)}"><canvas></canvas><span class="du-nm">${esc(c.name)}</span></button><button class="du-del" data-del="${i}" aria-label="${esc(c.name)}を消す">×</button></div>`).join('')}</div>`;
      body.querySelectorAll('[data-coord]').forEach(b => drawLook(b.querySelector('canvas'), P, fixLook(P, cs[+b.dataset.coord].look), 'body'));
    }
  }
  // 帽子の位置と大きさの欄（案A：小物のタブの「頭」の列の上。たためる）。かぶっている帽子ごとに、大きさ・高さ・横の位置（look.hat15）
  //   メガネ（顔の AG）も同じ形で「顔」の列の上に。値は look.hat15 に小物の id ごとに入れる（帽子と同じ入れ物）
  const hatAdjUi = () => { for (const box of body.querySelectorAll('.du-hatadj')) { const g = box.dataset.kind === 'glasses', nm0 = g ? 'メガネ' : '帽子', open = g ? glassOpen : hatOpen, V = g ? GLASS15_VALS : HAT15_VALS, on = itemsOn15(P, L), hats = bigItems(P).filter(([id]) => on.includes(id) && adjKind15(P.big.J.items.find(q => q.id === id)) === (g ? 'glasses' : 'hat'));
    const sig = hats.map(([id]) => id).join(',') + '|' + open; if (box.dataset.sig !== sig) { box.dataset.sig = sig;
      box.innerHTML = hats.length ? `<button class="du-fold" data-a="${g ? 'glassfold' : 'hatfold'}" aria-expanded="${open}"><b>${open ? '▾' : '▸'} ${nm0}の位置と大きさ</b><span>${open ? 'たたむ' : 'ひらく'}</span></button>${open ? hats.map(([id, n]) => `<div class="du-hatbox">${hats.length > 1 ? `<p class="du-hint">${esc(n)}</p>` : ''}${sliders(V.map(([k, nm, mn, mx, h]) => [`hat:${id}:${k}`, nm.replace(nm0 + 'の', ''), mn, mx, h]))}<div class="du-shape"><button data-a="hat15_0" data-id="${esc(id)}">${nm0}の大きさと位置をもどす</button></div></div>`).join('') + `<p class="du-hint">${nm0}ごとに覚えます（±0＝そのままの所）</p>` : ''}` : ''; } }
    setSliders(); };
  // 色の列：元の色・候補・自由にえらぶ
  // 服だけの絵：体・頭をぬいて組み、服のあるはんいだけを切りぬいてカードいっぱいに。なにもない（服なし・なし）ときは ✕
  let thumbRun = 0, fullReady = false;
  // その物だけの絵：髪（後ろ髪・前髪・結び目）や小物の絵を重ねて、絵のある所だけを切りぬく。キャラとは重ねない
  const hairKeys = c => { const D2 = P.big?.D2, h = D2?.hairs?.[c]; if (h) return [`${h.dir}/hair_back`, `${h.dir}/hair_front`, ...(h.ties || []).map(n => `${h.dir}/${n}`)]; const g = D2?.cfg?.[c]; return g ? [`${g.dir}/hair_back`, `${g.dir}/hair_front`] : []; };
  const itemKeys = id => { const q = P.big.J.items.find(x => x.id === id)?.d2; if (!q) return []; if (q.catalog) return q.back ? [q.file, q.back] : [q.file]; const g = P.big.D2?.cfg?.[q.owner]; return g ? [`${g.dir}/${q.file}`] : []; };
  const showThumb = (b, c) => { const cv = b.querySelector('canvas'); b.classList.toggle('wnone', !c); if (!c) { cv.width = cv.height = 1; return; } cv.width = c.width; cv.height = c.height; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0); };
  const partThumb = (b, keys, ck) => { if (PART_THUMBS.has(ck)) return showThumb(b, PART_THUMBS.get(ck)); const D2 = P.big?.D2; if (!D2) return; const ks = keys.filter(k => D2._names.has(k));
    D2._load(ks.filter(k => !D2._loaded.has(k))).then(() => { const ims = ks.map(k => D2[k]).filter(im => im && im.width); if (!ims.length) { PART_THUMBS.set(ck, null); if (b.isConnected) showThumb(b, null); return; }
      const W = ims[0].width, H = ims[0].height, a = document.createElement('canvas'); a.width = W; a.height = H; const ag = a.getContext('2d', { willReadFrequently: true }); for (const im of ims) ag.drawImage(im, 0, 0);
      const d = ag.getImageData(0, 0, W, H).data; let x0 = W, y0 = H, x1 = -1, y1 = -1; for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 < 0) { PART_THUMBS.set(ck, null); if (b.isConnected) showThumb(b, null); return; }
      x0 = Math.max(0, x0 - 3); y0 = Math.max(0, y0 - 3); x1 = Math.min(W - 1, x1 + 3); y1 = Math.min(H - 1, y1 + 3); const c = document.createElement('canvas'); c.width = x1 - x0 + 1; c.height = y1 - y0 + 1; c.getContext('2d').drawImage(a, x0, y0, c.width, c.height, 0, 0, c.width, c.height);
      PART_THUMBS.set(ck, c); if (b.isConnected) showThumb(b, c); }).catch(() => { if (b.isConnected) showThumb(b, null); }); };
  const whenReady = (t, fn, b) => { if (fullReady) return fn(); loadLook(P, t).then(() => { if (!b || b.isConnected) fn(); }).catch(() => {}); };   // 絵がそろう前は、その見た目の絵を読んでから描く
  const wearThumb = (b, t, key) => { const cv = b.querySelector('canvas'), hit = key && WEAR_THUMBS.get(key);
    if (hit !== undefined && hit !== false) { b.classList.toggle('wnone', !hit); if (!hit) { cv.width = cv.height = 1; return; } cv.width = hit.width; cv.height = hit.height; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(hit, 0, 0); return; }
    let im = null; try { im = compose(P, { ...fixLook(P, t), wearOnly: true }); } catch { im = null; }
    const s = document.createElement('canvas'), q = 8; if (im) { s.width = Math.ceil(im.width / q); s.height = Math.ceil(im.height / q); s.getContext('2d').drawImage(im, 0, 0, s.width, s.height); }
    let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; if (im) { const d = s.getContext('2d').getImageData(0, 0, s.width, s.height).data; for (let y = 0; y < s.height; y++) for (let x = 0; x < s.width; x++) if (d[(y * s.width + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    b.classList.toggle('wnone', x1 < 0); if (x1 < 0) { if (key) WEAR_THUMBS.set(key, null); cv.width = cv.height = 1; return; }
    const sx = Math.max(0, (x0 - 1) * q), sy = Math.max(0, (y0 - 1) * q), sw = Math.min(im.width - sx, (x1 - x0 + 3) * q), sh = Math.min(im.height - sy, (y1 - y0 + 3) * q), k = im.d2 || 1;
    cv.width = Math.round(sw / k); cv.height = Math.round(sh / k); const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(im, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
    if (key) { const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0); WEAR_THUMBS.set(key, c); } };
  // 色の板（上のキャラの横の「色」）：服の色・トップスを中に入れる・ボトムスのはば。下の服の一覧の所に重ねて出す（2026-12-05 くりた「窓が大きすぎてキャラクターが見えない」→ 案C）
  const cpEl = root.querySelector('.du-cpanel'), cpBtn = root.querySelector('[data-a=cpanel]'); let cpOpen = false;
  const cpanel = (build = false) => { const tk = root.querySelector('[data-tk]'); if (tk) { const ok = !!L?.big && !faceMode && tuckable15(P, L); tk.hidden = !ok; tk.setAttribute('aria-pressed', String(!!L?.tuck15)); tk.textContent = L?.tuck15 ? '外に出す' : '中に入れる'; }   // 案A（2026-12-05 くりた）：シャツを入れるデザインの服のときだけ、キャラの横に「外に出す／中に入れる」
    const on = !!L?.big && !faceMode; cpBtn.hidden = !on; if (!on) cpOpen = false; cpBtn.setAttribute('aria-pressed', String(cpOpen)); cpEl.hidden = !cpOpen; if (!cpOpen) return;
    if (build || !cpEl.firstChild) cpEl.innerHTML = `<div class="du-cphead"><b>服の色</b><button data-a="cpanel">とじる</button></div>${swatches('top')}${swatches('bottom')}<div class="du-shape"><button data-a="tuck15"></button></div>${sliders([['bw15', 'ボトムスのはば', 0, BW15_MAX, '中に入れたトップスが横から出るときに広げる']])}`;
    markColors('top'); markColors('bottom'); setSliders();
    const hasT = L.w15 === 'parts' && L.p15?.top, hasB = L.w15 === 'parts' && L.p15?.bottom;
    cpEl.querySelectorAll('.du-colors[data-k=top] button, .du-colors[data-k=top] input').forEach(e => { e.disabled = !hasT; }); cpEl.querySelectorAll('.du-colors[data-k=bottom] button, .du-colors[data-k=bottom] input').forEach(e => { e.disabled = !hasB; });
    cpEl.querySelectorAll('.du-sl[data-k=bw15] button, .du-sl[data-k=bw15] input').forEach(e => { e.disabled = !hasB; });
    const tb = cpEl.querySelector('[data-a=tuck15]'); if (tb) { const ok = hasT && hasB; tb.disabled = !ok; tb.setAttribute('aria-pressed', String(!!L.tuck15)); tb.textContent = L.tuck15 ? 'トップス：中に入れている（押すと外に出す）' : 'トップス：外に出している（押すと中に入れる）'; } };
  const swatches = k => `<div class="du-colors" data-k="${k}"><span class="du-lab">${COLORS[k].name}</span><div class="du-sws"><button class="du-sw none" data-c="" aria-label="${COLORS[k].name}を元の色に">元</button>${k === 'brow' || k === 'lash' ? `<button class="du-sw none" data-c="hair" aria-label="${COLORS[k].name}を髪に合わせる">髪</button>` : ''}${COLORS[k].list.map(h => `<button class="du-sw" data-c="${h}" style="background:${h}" aria-label="${h}"></button>`).join('')}<label class="du-sw pick" aria-label="${COLORS[k].name}を自由にえらぶ"><input type="color" value="${COLORS[k].list[0]}"><span>＋</span></label></div></div>`;
  const eyeColUi = () => (P.big?.D2?.cfg?.[L.big]?.irisHue ? swatches('eye') : '') + swatches('lash');   // 目の色は、色をかえる所（manifest の irisHue）を決めた子だけ
  const markColors = k => { const cur = L.colors?.[k] || '', box = root.querySelector(`.du-colors[data-k="${k}"]`); if (!box) return; let hit = false;
    box.querySelectorAll('button.du-sw').forEach(b => { const on = b.dataset.c.toLowerCase() === cur.toLowerCase(); hit = hit || on; b.setAttribute('aria-pressed', String(on)); });
    const pk = box.querySelector('.pick'); pk.classList.toggle('on', !!cur && !hit); pk.style.background = cur && !hit ? cur : ''; if (/^#[0-9a-f]{6}$/i.test(cur)) pk.querySelector('input').value = cur; };
  const setColor = (x, k, hex) => { const c = { ...(x.colors || {}) }; if (hex) c[k] = hex; else delete c[k]; if (Object.keys(c).length) x.colors = c; else delete x.colors; };
  const sliders = list => list.map(([k, nm, mn, mx, hint]) => `<div class="du-sl" data-k="${k}"><b>${nm}</b><button data-d="-1" aria-label="${nm}を1へらす">−</button><input type="range" min="${mn}" max="${mx}" step="1" aria-label="${nm}"><button data-d="1" aria-label="${nm}を1ふやす">＋</button><output></output><small>${hint}</small></div>`).join('');
  const sg = n => (n > 0 ? '+' + n : n === 0 ? '±0' : String(n));   // どの値も、キャラ1（髪は、輪郭に合わせた所）を ±0 として見せる
  // スライダーの値：b版は髪の調整（look.hv15）、前の版は look.v
  const vGet = (x, k) => (k.startsWith('fp:') ? +(x.fp15?.[k.slice(3)] || 0) : k.startsWith('hat:') ? (([, id, q]) => +(x.hat15?.[id]?.[q] || 0))(k.split(':')) : k === 'bw15' ? +(x.bw15 || 0) : x.big ? +(x.hv15?.[k] || 0) : x.v[k]);
  const vSet = (x, k, n) => { if (k.startsWith('fp:')) { const f = { ...(x.fp15 || {}) }; if (n) f[k.slice(3)] = n; else delete f[k.slice(3)]; if (Object.keys(f).length) x.fp15 = f; else delete x.fp15; return; } if (k.startsWith('hat:')) { const [, id, q] = k.split(':'), H = { ...(x.hat15 || {}) }, h = { ...(H[id] || {}) }; if (n) h[q] = n; else delete h[q]; if (Object.keys(h).length) H[id] = h; else delete H[id]; if (Object.keys(H).length) x.hat15 = H; else delete x.hat15; return; } if (k === 'bw15') { if (n > 0) x.bw15 = n; else delete x.bw15; return; } if (!x.big) { x.v[k] = n; return; } const h = { ...(x.hv15 || {}) }; if (n) h[k] = n; else delete h[k]; if (Object.keys(h).length) x.hv15 = h; else delete x.hv15; };
  const setSliders = () => root.querySelectorAll('.du-sl').forEach(s => { s.querySelector('input').value = vGet(L, s.dataset.k); s.querySelector('output').textContent = sg(vGet(L, s.dataset.k)); });
  // 部品を替える。輪郭を替えたら、バランスをその輪郭のプリセットにする
  const pick = (t, k, c) => { if (k === 'hair') { t.hairF = c; t.hairB = c; } else t[k] = c; if (k === 'rin') t.v = presetOf(P, c, t.v); };
  const cur = (t, k) => (k === 'hair' ? (t.hairF === t.hairB ? t.hairF : null) : t[k]);   // 前髪と後ろ髪がちがう見た目（前に残した物）は、どれにも印を付けない
  const close = () => { root.remove(); document.body.classList.remove('du-open'); removeEventListener('resize', paint); document.removeEventListener('keydown', onKey); onClose?.(); };
  const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); root.querySelector('[data-a=cancel]').click(); } };
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !P) { if (b?.dataset.a === 'cancel') close(); return; } const a = b.dataset.a;
    if (b.dataset.tab) { tab = TABS.find(t => t.id === b.dataset.tab); root.querySelectorAll('[data-tab]').forEach(x => x.setAttribute('aria-selected', String(x === b))); paint(); renderBody(); }
    else if (b.dataset.w15 !== undefined) { const v = b.dataset.w15; if (!bigWearOn(P, L, wf, v)) change(x => { bigPickWear(P, x, wf, v); Object.assign(x, fixLook(P, x)); }); }
    else if (b.dataset.it15 !== undefined) { const id = b.dataset.it15; if (id) change(x => toggleItem15(P, x, id)); else if (itemsOn15(P, L).length) change(x => { x.items15 = []; }); }
    else if (b.dataset.eye !== undefined) { const id = b.dataset.eye; if ((L.eyes || '') !== id) change(x => { if (id) x.eyes = id; else delete x.eyes; }); }
    else if (b.dataset.brow !== undefined) { const id = b.dataset.brow; if ((L.brows || '') !== id) change(x => { if (id) x.brows = id; else delete x.brows; }); }
    else if (b.dataset.hs15) { const c = b.dataset.hs15; if ((L.hair15 || L.big) !== c) change(x => { if (c === x.big) delete x.hair15; else x.hair15 = c; }); }
    else if (b.dataset.h15 !== undefined) { if ((L.h15 || '') !== b.dataset.h15) change(x => { x.h15 = b.dataset.h15; }); }
    else if (b.dataset.chara) { const t = fixLook(P, charaLook(P, b.dataset.chara)); if (!same(t, fixLook(P, L))) change(x => { for (const k of Object.keys(x)) delete x[k]; Object.assign(x, t); }); }
    else if (b.dataset.c !== undefined) { const k = b.closest('.du-colors').dataset.k; if ((L.colors?.[k] || '') !== b.dataset.c) change(x => setColor(x, k, b.dataset.c)); }
    else if (b.dataset.it !== undefined) { const id = b.dataset.it; if (id) change(x => toggleItem(P, x, id)); else if ((L.items || []).length) change(x => { delete x.items; }); }
    else if (b.dataset.wf) { wf = b.dataset.wf; wg = ''; wc = null; wo = null; renderBody(); }
    else if (b.dataset.wg !== undefined) { wg = b.dataset.wg; renderBody(); }
    else if (a === 'wfold') { wc = b.getAttribute('aria-expanded') !== 'true'; renderBody(); }
    else if (a === 'wofold') { wo = b.getAttribute('aria-expanded') !== 'true'; renderBody(); }
    else if (b.dataset.hc !== undefined) { hc = b.dataset.hc; renderBody(); }
    else if (b.dataset.w !== undefined) { if (!wearOn(P, L, wf, b.dataset.w)) change(x => pickWear(P, x, wf, b.dataset.w)); }
    else if (b.dataset.v !== undefined) { if (cur(L, tab.id) !== b.dataset.v) change(x => pick(x, tab.id, b.dataset.v)); }
    else if (b.dataset.d) { const s = b.closest('.du-sl'), r = s.querySelector('input'), k = s.dataset.k, nv = Math.max(+r.min, Math.min(+r.max, vGet(L, k) + +b.dataset.d)); if (nv !== vGet(L, k)) change(x => vSet(x, k, nv)); }
    else if (a === 'tuck15') change(x => { if (x.tuck15) delete x.tuck15; else x.tuck15 = true; });
    else if (a === 'browZ15' || a === 'eyeZ15') change(x => { x[a] = zOf15(P, x, a) === 'under' ? 'over' : 'under'; });
    else if (a === 'hatfold') { hatOpen = !hatOpen; hatAdjUi(); }
    else if (a === 'glassfold') { glassOpen = !glassOpen; hatAdjUi(); }
    else if (a === 'hat15_0') { const id = b.dataset.id; if (L.hat15?.[id]) change(x => { const H = { ...x.hat15 }; delete H[id]; if (Object.keys(H).length) x.hat15 = H; else delete x.hat15; }); }
    else if (a === 'fp15_0') { if (L.fp15) change(x => { delete x.fp15; }); }
    else if (a === 'hair15_0') { if (L.hv15) change(x => { delete x.hv15; }); }
    else if (a === 'preset') { const pv = presetOf(P, L.rin, L.v); if (!same(pv, L.v)) change(x => { x.v = pv; }); }
    else if (a === 'hair0') { if (HAIR_VALS.some(([k]) => L.v[k])) change(x => { for (const [k] of HAIR_VALS) x.v[k] = 0; }); }
    else if (b.dataset.coord !== undefined) { const c = coords()[+b.dataset.coord]; if (c) { change(x => { for (const k of Object.keys(x)) delete x[k]; Object.assign(x, fixLook(P, c.look)); }); renderBody(); } }
    else if (b.dataset.del !== undefined) { const cs = coords().slice(), c = cs[+b.dataset.del]; if (c && confirm(`「${c.name}」を消しますか？`)) { cs.splice(+b.dataset.del, 1); settings.chara2Coords = cs; saveSettings(); renderBody(); } }
    else if (a === 'addcoord') { const cs = coords().slice(), name = (prompt('コーデの名前', `コーデ${cs.length + 1}`) || '').trim().slice(0, 12); if (!name) return; cs.push({ name, look: clone(L) }); settings.chara2Coords = cs; saveSettings(); renderBody(); toast(`「${name}」を残しました`); }
    else if (a === 'undo') { const p = hist.pop(); if (p) { L = p; b.disabled = !hist.length; syncTabs(); paint(); renderBody(); cpanel(); onChange?.(clone(L)); } }
    else if (a === 'home' && homeL) { if (!same(L, homeL)) { change(x => { for (const k of Object.keys(x)) delete x[k]; Object.assign(x, clone(homeL)); }); renderBody(); } }
    else if (a === 'face') {   // 「顔をつくる」の入り切り：下のタブを、顔の部品とバランスに切りかえる
      faceMode = !faceMode; syncTabs(); tab = TABS[0]; renderTabs(); b.setAttribute('aria-pressed', String(faceMode)); b.textContent = faceMode ? 'お着替えにもどる' : '顔をつくる'; paint(); renderBody(); cpanel();
    }
    else if (a === 'cpanel') { cpOpen = !cpOpen; cpanel(true); }
    else if (a === 'zoom') { whole = !whole; b.setAttribute('aria-pressed', String(whole)); paint(); }
    else if (a === 'save') { onSave?.(clone(L)); close(); }
    else if (a === 'cancel') { if (!same(L, first)) { if (!confirm('えらんだお着替えをやめて、とじますか？')) return; onChange?.(clone(first)); } close(); }
  });
  // スライダー：動かしている間はキャラだけ描き直し、はなしたら1回ぶんとして残す
  let sliding = null;
  root.addEventListener('input', e => {
    if (!P) return;
    if (e.target.type === 'color') { const k = e.target.closest('.du-colors').dataset.k; if (!sliding) sliding = clone(L); setColor(L, k, e.target.value); markColors(k); paint(); onChange?.(clone(L)); return; }   // 色を自由にえらぶ
    const s = e.target.closest('.du-sl'); if (!s) return; if (!sliding) sliding = clone(L); vSet(L, s.dataset.k, +e.target.value); s.querySelector('output').textContent = sg(+e.target.value); paint(); onChange?.(clone(L));
  });
  root.addEventListener('change', e => { if (!(e.target.closest('.du-sl') || e.target.type === 'color') || !sliding) return; hist.push(sliding); sliding = null; root.querySelector('[data-a=undo]').disabled = false; renderBody(false); });
  // 上のキャラをピンチでズーム（2026-12-01 くりた「ピンチでズームできた方がうれしい 回転はいらない」）：2本指で大きく・小さく（1〜4倍）、大きいときは1本指でうごかす、2回たたくと元に。パソコンは ctrl＋ホイール
  let zs = 1, zx = 0, zy = 0, pinch = null, lastTap = 0; const pts = new Map();
  const applyZ = () => { if (zs <= 1.001) { zs = 1; zx = zy = 0; } const mx = (cv.offsetWidth * (zs - 1)) / 2 + 20, my = (cv.offsetHeight * (zs - 1)) / 2 + 20; zx = Math.max(-mx, Math.min(mx, zx)); zy = Math.max(-my, Math.min(my, zy)); cv.style.transform = zs === 1 ? '' : `translate(${zx}px,${zy}px) scale(${zs})`; };
  const pd = () => { const [p1, p2] = [...pts.values()]; return Math.hypot(p1.x - p2.x, p1.y - p2.y) || 1; };
  stage.addEventListener('pointerdown', e => { if (e.target.closest('button,.du-cpanel,input,label')) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { stage.setPointerCapture(e.pointerId); } catch {}
    if (pts.size === 2) pinch = { d: pd(), s: zs }; else if (pts.size === 1) { const now = Date.now(); if (now - lastTap < 300) { zs = 1; applyZ(); lastTap = 0; } else lastTap = now; } });
  stage.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (pinch && pts.size === 2) { zs = Math.max(1, Math.min(4, pinch.s * pd() / pinch.d)); applyZ(); } else if (pts.size === 1 && zs > 1) { zx += dx; zy += dy; applyZ(); } });
  const pu = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; }; stage.addEventListener('pointerup', pu); stage.addEventListener('pointercancel', pu);
  stage.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); zs = Math.max(1, Math.min(4, zs * Math.exp(-e.deltaY * .01))); applyZ(); }, { passive: false });
  addEventListener('resize', paint); document.addEventListener('keydown', onKey);
  // 開くのを速く（2026-12-02）：いまの見た目の絵だけで先に画面を出し、ぜんぶの絵がそろったら、一覧の絵を描きなおす
  loadParts().then(v => { P = v; L = fixLook(P, look); first = clone(L); homeL = home ? fixLook(P, home) : null; syncTabs(); paint(); renderBody(); cpanel(); return loadPartsFull(); }).then(() => { fullReady = true; if (root.isConnected) { paint(); renderBody(); } }).catch(() => { body.innerHTML = '<p class="du-load">キャラの絵を読みこめませんでした</p>'; });
  root.querySelector('.du-ok').focus({ preventScroll: true });
  return close;
}
