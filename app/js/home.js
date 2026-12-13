// ホーム：アプリを開いて最初に出る画面。キャラが主役（2026-11-26、くりたが案B2「景色をぼかす」に決定）
//   後ろ：きょうの名所のドット絵（近くの名所、なければ日がわり）。時間帯・天気・季節で変わり、ぼかして敷く（白くはしない）
//   まん中：分身キャラを大きく（1ドット＝2マス。入らない画面では少し小さく）。押すと喜ぶ、ときどき手をふる
//   キャラは案内役：ふきだしで次にやることを話す。右にお着替え（いちばん大きく）・ポーズ・図鑑・目標、下に「近くの名所へ」
//   ポーズ（2026-11-30 くりた「ホーム画面でポーズ変更できるメニュー」「撮影ボタンはいらない」）：ホームのキャラのうでのポーズ。settings.homePose に覚える（カードには使わない）
//   ぼかし具合は「ぼかし」ボタンで変えて、この端末に覚えておく（くりたが画面でいじって決めるため）
//   前のボクセルのマイルーム（模様がえ・写真・家具・ショップ）はやめた。アプリの外 archive/home-room-voxel/ に保管
import { PLACES, LABEL, seasonOf } from './places.js';
import { book, mode, settings, saveBook, saveSettings, defaultLook, cardById } from './store.js';
import { openDress } from './dress.js';
import { engine, clearSnaps, reduceMotion } from './card.js';
import { loadParts, homeLook, frameCanvas, FACES, facesOf, drawLook, bigPoses, bigArmAngles, bigHands, armsOfPose, handsOfPose, poseStr, bigLegs, poseLeg, poseUpper, poseWithLeg } from './chara2.js';
import { current, distance } from './geo.js';
import { conditionsAt, renderTime, timeOfDay } from './conditions.js';
import { esc, toast, icon } from './ui.js';
import { loadSerifu, pick, fill } from './serifu.js';
import { pickToday, markShown, markSeen, decline, accepted, words, placeOf } from './memory.js';

const DOTS = PLACES.filter(p => p.kind === 'dot');
const dayNo = d => Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);

// ---- ログインボーナス ----
const dayKey = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const bonusOf = streak => (streak % 7 === 0 ? 100 : 20);   // 7日つづけるごとに大きく
function loginState(b, now) {
  const L = b.login || { last: null, streak: 0, days: 0 };
  const y = new Date(now); y.setDate(y.getDate() - 1);
  const got = L.last === dayKey(now), next = got ? L.streak : L.last === dayKey(y) ? L.streak + 1 : 1;
  return { L, got, next };
}
function claimLogin(b, now) {
  const { L, got, next } = loginState(b, now); if (got) return 0;
  const pts = bonusOf(next); b.login = { last: dayKey(now), streak: next, days: (L.days || 0) + 1 }; b.points += pts; saveBook(); return pts;
}

// 後ろの景色に使うドット絵の名所：近くにあればそこ、なければ日がわりで
function homeScene(now) {
  const pos = current();
  if (pos) { const n = [...DOTS].sort((a, z) => distance(pos, a) - distance(pos, z))[0]; if (distance(pos, n) < 30000) return n; }
  return DOTS[dayNo(now) % DOTS.length];
}

// ぼかし具合（px）。この端末に覚えておく
const BLUR_MAX = 24;
const getBlur = () => { try { const v = localStorage.getItem('tabiquest:homeblur'); return v === null ? 6 : Math.max(0, Math.min(BLUR_MAX, +v || 0)); } catch (e) { return 6; } };
const setBlur = v => { try { localStorage.setItem('tabiquest:homeblur', String(v)); } catch (e) {} };

// 分身キャラ：寄り（360ドット）の層を、いまの髪型・衣装で重ね、ふつうの色にもどした絵（横にポーズのコマが並ぶ）
let charaImg = null;
function loadChara() {
  return charaImg || (charaImg = (async () => {
    const P = await loadParts(), L = homePoseLook(P), im = frameCanvas(P, L), c = im;   // ふだんの見た目の立ち絵（色つき・1コマ）
    const ref = L.pose15 ? frameCanvas(P, { ...L, pose15: undefined }) : c;   // 大きさと足もとは、立ちの絵で決める（バンザイで手が上に出ても、キャラの大きさと位置を変えない。2026-12-01 くりた「バンザイしたときに位置ズレるの嫌だ」）
    const d = ref.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, ref.width, ref.height);
    // 足もと：立ちのコマで、いちばん下のドットの行
    let bot = 0; for (let y = 0; y < im.fh; y++) for (let i = 0; i < im.fw; i++) if (d.data[(y * c.width + i) * 4 + 3]) { bot = y; break; }
    let top = im.fh; for (let y = 0; y < im.fh && top === im.fh; y++) for (let i = 0; i < im.fw; i++) if (d.data[(y * c.width + i) * 4 + 3]) { top = y; break; }
    { const E = (c.ext || 0) - (ref.ext || 0); bot += E; top += E; }   // 傘で上にのびたコマ：足もとと頭の行を、のびたぶん下へ
    // 表情ごとの絵は、はじめて使うときに作る（get('grin') など。'blink' ＝ まばたき）
    const cache = new Map([['|0|', c]]);
    // 表情 f と顔の向き t（−1〜1、1/8 ずつ）の絵。'blink' ＝ まばたき
    //   lk：頭の向き [横, 上下]（タップした方を見る。js/look2d.js）。向きの絵はたくさんできるので、古い物から捨てる
    const get = (f, t = 0, lk = null) => { const look = lk && (lk[0] || lk[1]) ? lk : undefined, k = f + '|' + t + '|' + (look || ''); if (!cache.has(k)) { if (cache.size > 60) for (const q of cache.keys()) if (q !== '|0||') { cache.delete(q); break; } cache.set(k, frameCanvas(P, { ...(f === 'blink' ? { ...L, blink: 1 } : { ...L, face: f || undefined }), turn: t || undefined, look })); } return cache.get(k); };
    return Object.assign(c, { poses: ['立ち'], top, bot: bot + 1, get });
  })().catch(e => { charaImg = null; throw e; }));
}

// ホームのキャラの見た目：ふだんの見た目に、ホームでえらんだポーズ（settings.homePose）
const homePoseLook = P => { const L = homeLook(P); return L.big && settings.homePose ? { ...L, pose15: settings.homePose } : L; };
const homeFace = () => settings.homeFace || '';   // ホームでえらんだ表情（2026-12-01 くりた「ホームに表情変更も入れて欲しい」）。'' ＝ ふだん

// view：表示する場所、header：上のポイント表示を新しくする関数。返す関数で、絵の動きを止める
export function renderHome(view, { header } = {}) {
  const now = new Date(), b = book(), dbg = mode() === 'debug';
  const scene = homeScene(now);
  const timeReal = dbg && settings.time !== 'auto' ? settings.time : timeOfDay(now);
  let wx = dbg && settings.weather !== 'auto' ? settings.weather : null;   // わかるまでは天気を書かない
  // キャラは絵の外へ出して、景色だけにする（photo.x を大きく）
  let st = { time: renderTime(scene, timeReal), timeReal, weather: wx || 'clear',
    season: dbg && settings.season && settings.season !== 'auto' ? settings.season : seasonOf(now), at: now.toISOString(), photo: { x: 9 } };
  const lg = loginState(b, now);
  const cond = () => [LABEL.time[timeReal], wx && LABEL.weather[wx], LABEL.season[st.season]].filter(Boolean).join('・');

  view.classList.add('homemode');
  view.innerHTML = `
    <div class="hh" style="--blur:${getBlur()}px">
      <div class="hh-bg" aria-hidden="true"></div>
      <button class="hh-me" aria-label="分身キャラ（押すと喜びます）"><canvas></canvas></button>
      <div class="hh-tk"><div><small>きょうの景色</small><b>${esc(scene.name)}</b></div><span class="cond">${esc(cond())}</span></div>
      ${lg.got ? '' : `<button class="hh-bonus" data-a="login">${icon('gift', 18)}ログボ<span class="n">+${bonusOf(lg.next)}</span></button>`}
      <p class="bubble hh-say" aria-live="polite"></p>
      <div class="hh-menu">
        <button class="big" data-a="dress"><i>${icon('hanger', 30)}</i><span>お着替え</span></button>
        <button data-a="pose"><i>${icon('pose', 22)}</i><span>ポーズ</span></button>
        <button data-a="face"><i>${icon('face', 22)}</i><span>表情</span></button>
        <a href="#/zukan"><i>${icon('book', 22)}</i><span>図鑑</span></a>
        <a href="#/goals"><i>${icon('star', 22)}</i><span>目標</span></a>
        <button data-a="blur"><i>${icon('drop', 22)}</i><span>ぼかし</span></button>
      </div>
      <a class="hh-jz" href="#/jissha"><i>${icon('camera', 22)}</i><span>実写</span></a>
      <a class="cta hh-go" href="#/">${icon('place', 22)}近くの名所へ</a>
    </div>`;
  const root = view.querySelector('.hh'), meEl = view.querySelector('.hh-me'), cv = meEl.querySelector('canvas'), say = view.querySelector('.hh-say');

  // 景色：名所のカードの絵を後ろで動かす（キャラなし）
  const bg = view.querySelector('.hh-bg');
  engine.show(bg, scene.scene, st);
  if (!wx) conditionsAt(scene, null).then(v => {   // 天気は名所の位置で調べる（現在地は送らない）
    if (!view.contains(bg)) return;
    wx = v.weather === 'unknown' ? null : v.weather; st = { ...st, time: v.time, timeReal: v.timeReal, weather: v.weather }; engine.setState(st);
    view.querySelector('.hh-tk .cond').textContent = cond();
  }).catch(() => {});

  // ふきだし：次にやることを話す（キャラの性格ごとのセリフ。serifu.js）
  let S = null;
  const lines = () => {
    const pos = current(), L = [], when = { time: timeReal, season: st.season }, C = S.common;
    let near = null;
    if (pos) { near = [...PLACES].sort((a, z) => distance(pos, a) - distance(pos, z))[0]; const m = distance(pos, near);
      L.push(fill(m < 1000 ? C.nearClose : C.near, { name: near.name, km: (m / 1000).toFixed(m < 10000 ? 1 : 0) })); }
    L.push(...pick(S.places[scene.id], when));   // 後ろの景色の名所のセリフ
    if (near && near.id !== scene.id) L.push(...pick(S.places[near.id], when));   // いちばん近い名所のセリフ
    if (!b.cards.length) L.push(C.firstCard); else L.push(C.zukan, C.dress);
    if (!lg.got) L.push(fill(C.login, { n: lg.next }));
    L.push(...pick(S.extra, when));   // その性格らしい一言
    return L.filter(Boolean);
  };
  let li = 0; const talk = () => { if (!S) return; endInvite(); const L = lines(); say.textContent = (li === 0 ? S.greet[timeReal] : '') + L[li % L.length]; li++; };

  // 推しが、前の旅の写真を1枚持ってくる（memory.js。2026-12-13 くりた「a にする」＝ふきだしの中に、字と小さな写真）
  //   その日はじめてホームを開いたときに1回だけ、ふだんのセリフのかわりに出す。ふきだしを押すと、下から写真が出る。推しを押すと、ふだんのセリフにもどる
  //   おさそい（deco）の小さな写真は、まだ何も描いていないチェキ。思い出（memory）は、カードそのまま（デコずみならチェキ）
  let inv = null;
  const endInvite = () => { if (!inv) return; inv = null; say.classList.remove('inv'); say.removeAttribute('role'); say.removeAttribute('tabindex'); };
  const BLANK = { v: 1, crop: { s: 1, x: 0, y: 0 }, items: [] };
  const CHEV = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  const pk = (() => { try { return pickToday(now); } catch (e) { return null; } })();
  const mini = pk ? import('./deco.js').then(D => (pk.kind === 'deco' ? D.decoArt(pk.place, { ...pk.card, deco: BLANK }, 240) : D.cardArt(pk.place, pk.card))).catch(() => null) : Promise.resolve(null);
  const showInvite = u => {
    inv = pk; say.classList.add('inv'); say.setAttribute('role', 'button'); say.tabIndex = 0;
    say.innerHTML = `${esc(words(pk.kind, pk.card, now).say)}<span class="ir"><img class="mini${pk.kind === 'deco' || pk.card.deco ? '' : ' card'}" src="${u}" alt=""><span class="more">見てみる${CHEV}</span></span>`;
    markShown(pk.kind, pk.card, now);   // 写真が出たので、きょうの1回として残す
  };
  say.addEventListener('keydown', e => { if (inv && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openMem(); } });
  // 保存できたか：端末の記録を読み直して、そのカードのデコが いまの物と同じかを見る（保存に失敗したときは、できあがりを祝わない）
  const kept = c => { try { const d = JSON.parse(localStorage.getItem(`tabiquest:${mode()}:v1`)).cards.find(x => x.id === c.id)?.deco; return !!d && JSON.stringify(d) === JSON.stringify(c.deco); } catch (e) { return false; } };
  const decoFrom = (card, place) => import('./deco.js').then(D => D.openDeco({ card, place, onDone: () => { const c = cardById(card.id); if (alive && c?.deco && kept(c)) { showDone(c, place); setTimeout(() => document.getElementById('toast')?.classList.remove('on'), 0); } } })).catch(() => toast('デコをひらけませんでした'));   // できあがりの画面が出るので、「デコを残しました」の知らせは重ねない（推しのひとことにかぶる）
  // 下から出る画面：写真を大きく1枚・名所の名前・日付。おさそいは「デコする・別の1枚・きょうはやめる」、思い出は「デコする（まだの時）・とじる」
  function openMem() {
    if (!inv) return; const { kind } = inv; let card = inv.card, rest = inv.more.slice(), shut = null;
    const show = () => {
      const place = placeOf(card), W = words(kind, card, now), d = new Date(card.at), bx = document.createElement('div'); bx.className = 'om';
      bx.innerHTML = `<img class="pic${card.deco ? ' ck' : ''}" alt="${esc(place.name)}の写真"><div class="cap"><b>${esc(place.name)}</b><span>${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}</span></div>`
        + (kind === 'deco' ? `<button class="cta" data-m="deco">デコする</button><div class="two${rest.length ? '' : ' one'}">${rest.length ? '<button data-m="next">別の1枚</button>' : ''}<button data-m="no">きょうはやめる</button></div>`
          : `<div class="two${card.deco ? ' one' : ''}">${card.deco ? '' : '<button data-m="deco">デコする</button>'}<button class="primary" data-m="shut">とじる</button></div>`);
      import('./deco.js').then(D => D.cardArt(place, card)).then(u => { bx.querySelector('.pic').src = u; }).catch(() => {});
      bx.onclick = e => { const m = e.target.closest('button[data-m]')?.dataset.m; if (!m) return;
        if (m === 'next') { card = rest.shift(); inv.card = card; inv.more = rest.slice(); markSeen(card, now); show(); return; }   // とじて開き直しても、進んだ所から
        shut?.();
        if (m === 'deco') { if (kind === 'deco') accepted(); talk(); decoFrom(card, place); }
        else if (m === 'no') { decline(); talk(); } };
      shut = sheet(W.title, bx);
    };
    show();
  }
  // デコのあと：できたチェキを大きく、推しのひとこと（ポイントは配らない。ごほうびは、できた1枚）
  function showDone(card, place) {
    const bx = document.createElement('div'); bx.className = 'om';
    bx.innerHTML = `<img class="pic ck" alt="できたチェキ"><div class="hito"><canvas width="96" height="96" aria-hidden="true"></canvas><p>${esc(words('deco', card, now).done)}</p></div>
      <div class="two"><button data-m="again">もう一度デコする</button><button class="primary" data-m="shut">ホームにもどる</button></div>`;
    import('./deco.js').then(D => D.decoArt(place, card, 720)).then(u => { bx.querySelector('.pic').src = u; }).catch(() => {});
    loadParts().then(P => drawLook(bx.querySelector('canvas'), P, { ...homePoseLook(P), face: 'grin' }, 'face')).catch(() => {});
    face = 'grin'; joyUntil = performance.now() + 2600;   // 後ろの推しも、にっこり
    const shut = sheet('チェキができたよ', bx);
    bx.onclick = e => { const m = e.target.closest('button[data-m]')?.dataset.m; if (!m) return; shut(); if (m === 'again') decoFrom(card, place); };
  }
  loadSerifu().then(async d => { S = d; const u = await mini; if (!alive) return; if (u && li === 0) showInvite(u); else talk(); }).catch(() => { say.hidden = true; });

  // キャラ：2倍（1ドット＝2マス）。入らない画面だけ小さく。足もとをナビの上にそろえる
  // 表情：押すとよろこぶ（にっこり・ウインク）、話すと笑顔、ときどき別の表情、数秒に1回まばたき（動きを減らす設定のときは、まばたきだけしない）
  let C = null, face = '', joyUntil = 0, moodUntil = 0, mood = '', nextMood = performance.now() + 6000, nextBlink = performance.now() + 2500, blinkUntil = 0, raf = 0, alive = true;
  const MOODS = ['smile', 'smile', 'close', 'smug', 'wow'];
  // ときどき、ぬるっと横を向いて、しばらくしてもどる（きょろきょろ）。look：いまの向き、lookTo：向かう先
  const LOOK_AROUND = false;   // 2026-11-27 くりた「顔の向きはナシに」：きょろきょろはしない（もどすときは true）
  let look = 0, lookTo = 0, nextLook = performance.now() + 5000, lookBack = 0;
  // タップした方を見る（2026-12-09 くりた「シームレスに右上とか左下とか、いろいろ向けると嬉しい」「タップした方を見る」）
  //   頭のまん中からタップした所への向きで、横・上下の向き（いちばん大きくて 0.5＝研究の「半分の量」）。1コマに 1/16 ずつ近づき、しばらくしたら正面へ
  const GAZE_MAX = .5, GAZE_STEP = 1 / 8, HEAD_AT = [257, 165];   // HEAD_AT：512×768 の絵の中の頭のまん中（1-1）
  let gaze = [0, 0], gazeTo = [0, 0], gazeBack = 0;
  const gazeAt = (cx, cy) => {
    if (!C) return; const r = cv.getBoundingClientRect(), k = C.k || 2;   // frameCanvas：512×768 の絵をそのまま、OFF（8, 4）の k 倍ずらして入れる
    const hx = r.left + (8 * k + HEAD_AT[0]) * r.width / C.fw, hy = r.top + (4 * k + HEAD_AT[1] + (C.ext || 0)) * r.height / C.fh;
    //   頭から少しはなれた所（約 90px より外）は、その向きにいちばん大きく向く（はなれ具合で量を決めると、スマホではほとんど向かなかった。2026-12-09 くりた「目線が動かない」）
    const q = v => Math.round(v / GAZE_STEP) * GAZE_STEP, vx = cx - hx, vy = cy - hy, d = Math.hypot(vx, vy) || 1, m = GAZE_MAX * Math.min(1, d / 90);
    gazeTo = [q(vx / d * m), q(vy / d * m)]; gazeBack = performance.now() + 4000;
  };
  const fit = () => {
    if (!C) return;
    const room = root.clientHeight - 96 - 110, s = Math.min(2, room / (C.bot - C.top));   // 上の札と、下のナビのぶんを空ける
    Object.assign(cv.style, { width: C.fw * s + 'px', height: C.fh * s + 'px', marginBottom: -(C.fh - C.bot) * s + 'px' });
  };
  const draw = (f, t, g) => { const im = C.get(f, t, g && (g[0] || g[1]) ? g.slice() : null), x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(im, 0, 0); };
  const tick = t => {
    if (!alive) return; raf = requestAnimationFrame(tick);
    const rm = reduceMotion();
    if (t > nextMood && t > joyUntil) { mood = MOODS[Math.floor(Math.random() * MOODS.length)]; moodUntil = t + 2200; nextMood = t + 8000 + Math.random() * 9000; }
    if (!rm && t > nextBlink) { blinkUntil = t + 140; nextBlink = t + 2600 + Math.random() * 3200; if (Math.random() < .2) nextBlink = t + 320; }   // ときどき2回つづけて
    const base = t < joyUntil ? face : homeFace() ? homeFace() : t < moodUntil ? mood : '';   // 表情をえらんでいるときは、ときどきの気分の顔は出さない
    const f = t < blinkUntil && !['close', 'grin', 'shy'].includes(base) ? 'blink' : base;
    if (LOOK_AROUND && !rm && t > nextLook) { lookTo = Math.random() < .5 ? -1 : 1; lookBack = t + 2200 + Math.random() * 1800; nextLook = t + 11000 + Math.random() * 9000; }
    if (lookBack && t > lookBack) { lookTo = 0; lookBack = 0; }
    if (look !== lookTo) look = Math.round((look + Math.sign(lookTo - look) / 8) * 8) / 8;   // 1コマに 1/8 ずつ（約 0.13 秒で向く）
    if (gazeBack && t > gazeBack) { gazeTo = [0, 0]; gazeBack = 0; }
    if (rm) gaze = gazeTo.slice(); else gaze = gaze.map((v, i) => Math.abs(gazeTo[i] - v) < 1e-6 ? gazeTo[i] : Math.round((v + Math.sign(gazeTo[i] - v) * GAZE_STEP) / GAZE_STEP) * GAZE_STEP);
    const key = f + '|' + look + '|' + gaze;
    if (key !== cv.dataset.p) { cv.dataset.p = key; draw(f, look, gaze); }
  };
  // 向きの絵は1まい作るのに時間がかかる（スマホでは数百ミリ秒）。ひまな時に、よく使う向き（いちばん外の8方向と、そのとちゅう）を先に作っておく
  const warm = () => { const L = []; for (const m of [GAZE_MAX, GAZE_MAX / 2]) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, g = [Math.round(Math.cos(a) * m / GAZE_STEP) * GAZE_STEP, Math.round(Math.sin(a) * m / GAZE_STEP) * GAZE_STEP]; if (!L.some(q => q[0] === g[0] && q[1] === g[1])) L.push(g); }
    const idle = window.requestIdleCallback || (f => setTimeout(f, 200)), next = () => { if (!alive || !C || !L.length) return; idle(() => { if (!alive || !C) return; try { C.get(homeFace(), 0, L.shift()); } catch (e) {} next(); }); }; next(); };
  const showChara = () => loadChara().then(c => {
    if (!alive) return; C = c; warm(); cv.width = c.fw; cv.height = c.fh; fit(); cv.dataset.p = ''; meEl.classList.add('on');
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }).catch(() => { meEl.hidden = true; });
  showChara();
  const ro = new ResizeObserver(fit); ro.observe(root);

  // キャラを押すと喜ぶ（ばんざい・ピース、ぴょんと跳ねる）。ふきだしも次の話に
  const JOYS = ['grin', 'wink', 'shy'];
  meEl.addEventListener('click', e => {
    if (!C) return;
    // キャラの絵のない所（ボタンの中のすき間）をタップしたときは、喜ばずにそっちを見る（キャラのボタンは大きいので、景色のつもりのタップがよく当たった。2026-12-09 くりた「ジャンプしちゃう」）
    { const r = cv.getBoundingClientRect(), px = Math.floor((e.clientX - r.left) / r.width * cv.width), py = Math.floor((e.clientY - r.top) / r.height * cv.height);
      let hit = false; if (px >= 0 && py >= 0 && px < cv.width && py < cv.height) { const d = cv.getContext('2d').getImageData(Math.max(0, px - 2), Math.max(0, py - 2), 5, 5).data; for (let i = 3; i < d.length; i += 4) if (d[i]) { hit = true; break; } }
      if (!hit) { gazeAt(e.clientX, e.clientY); return; } } face = JOYS[Math.floor(Math.random() * JOYS.length)]; joyUntil = performance.now() + 1800;
    if (!reduceMotion()) { meEl.classList.remove('hop'); void meEl.offsetWidth; meEl.classList.add('hop'); }
    talk();
  });

  view.onclick = e => {
    if (inv && e.target.closest('.hh-say')) { openMem(); return; }   // おさそいのふきだしを押す → 写真を見る
    if (root.contains(e.target) && !e.target.closest('button, a, .hp, .hm-pick, .bubble')) gazeAt(e.clientX, e.clientY);   // 景色をタップ → そっちを見る
    const t = e.target.closest('button[data-a]'); if (!t) return;
    const a = t.dataset.a;
    if (a === 'login') { const pts = claimLogin(b, new Date()); if (pts) { toast(`ログインボーナス +${pts}pt`); header?.(); } t.remove(); }
    else if (a === 'pose') {   // ホームのキャラのポーズをえらぶ（後ろのキャラがすぐ変わるように、暗くしないシート）
      const bx = document.createElement('div'); bx.className = 'hp'; bx.textContent = '読みこみ中…';
      let more = false;
      const set = v => { if (v) settings.homePose = v; else delete settings.homePose; saveSettings(); charaImg = null; showChara(); paintPose(); };
      const paintPose = () => loadParts().then(P => {
        const base = homeLook(P), cur = settings.homePose || '', cu = poseUpper(cur), lg = poseLeg(cur), legs = bigLegs(P, base), list = bigPoses(P, base);   // cu：上半身のポーズ、lg：下半身のポーズ（2026-12-11 上下べつ）
        if (!list.length) { bx.innerHTML = '<p class="note">いまの服では、ポーズはまだえらべません。</p>'; return; }
        const ang = bigArmAngles(P, base), [r, l] = armsOfPose(cur), [hr, hl] = handsOfPose(cur), now = { ...base, pose15: cur || undefined }, hR = bigHands(P, now, 'R'), hL = bigHands(P, now, 'L');
        const chip = (k, v, n, on) => `<button class="hp-chip" data-${k}="${esc(v)}" aria-pressed="${on}">${esc(n)}</button>`;
        const open = more || !list.some(([v]) => v === cu);   // プリセットにないポーズのときは、はじめから開く
        bx.innerHTML = `<div class="hp-grid">${list.map(([v, n]) => `<button class="hp-opt" data-pose="${esc(v)}" aria-pressed="${v === cu}"><canvas></canvas><span>${esc(n)}</span></button>`).join('')}</div>`
          + (legs.length ? `<div class="hp-row"><span>足</span>${[['', '立ち'], ...legs].map(([v, n]) => chip('leg', v, n, v === lg)).join('')}</div>` : '')
          + ((ang.length || hR.length || hL.length) ? `<button class="hp-more" data-more aria-expanded="${open}">${open ? '細かく変える ▾' : '細かく変える ▸'}</button>` : '')
          + (open ? [['右うで', ang.map(([v, n]) => chip('armr', v, n, v === r))], ['左うで', ang.map(([v, n]) => chip('arml', v, n, v === l))], ['右手', hR.map(([v, n]) => chip('handr', v, n, v === (hr || 'gu')))], ['左手', hL.map(([v, n]) => chip('handl', v, n, v === (hl || 'gu')))]]
            .filter(([, c]) => c.length).map(([t, c]) => `<div class="hp-row"><span>${t}</span>${c.join('')}</div>`).join('') : '');
        bx.querySelectorAll('.hp-opt').forEach(o => { try { drawLook(o.querySelector('canvas'), P, { ...base, pose15: o.dataset.pose || undefined }, 'bust'); } catch (err) {} });
      }).catch(() => { bx.textContent = 'キャラを読みこめませんでした'; });
      bx.onclick = ev => { const q = ev.target.closest('button'); if (!q) return; const d = q.dataset, cur = settings.homePose || '', lg = poseLeg(cur), [r, l] = armsOfPose(cur), [hr, hl] = handsOfPose(cur);
        if (d.more !== undefined) { more = !more; paintPose(); }
        else if (d.pose !== undefined) set(poseWithLeg(d.pose, lg));
        else if (d.leg !== undefined) set(poseWithLeg(cur, d.leg));   // 足（下半身のポーズ）だけ変える
        else { const rr = d.armr ?? (l === 'banzai' && d.arml ? 'down' : r), ll = d.arml ?? (r === 'banzai' && d.armr ? 'down' : l);   // バンザイは両うでいっしょ：片うでを変えたら、もう片方は下ろす
          set(poseWithLeg(poseStr(rr, ll, d.armr !== undefined ? '' : d.handr ?? hr, d.arml !== undefined ? '' : d.handl ?? hl), lg)); } };   // うでの角度を変えたら、その側の手ははじめの手に
      paintPose(); sheet('ポーズ', bx, null, true); document.querySelector('.hm-pick')?.classList.add('pose');   // キャラが見えるように、低いシート
    }
    else if (a === 'face') {   // ホームのキャラの表情をえらぶ（ポーズと同じ、暗くしないシート）
      const bx = document.createElement('div'); bx.className = 'hp'; bx.textContent = '読みこみ中…';
      const paintFace = () => loadParts().then(P => {
        const base = homePoseLook(P), cur = homeFace(), list = facesOf(P, base);
        bx.innerHTML = `<div class="hp-grid">${list.map(([v, n]) => `<button class="hp-opt" data-face="${esc(v)}" aria-pressed="${v === cur}"><canvas></canvas><span>${esc(n)}</span></button>`).join('')}</div>`;
        bx.querySelectorAll('.hp-opt').forEach(o => { try { drawLook(o.querySelector('canvas'), P, { ...base, face: o.dataset.face || undefined }, 'face'); } catch (err) {} });
      }).catch(() => { bx.textContent = 'キャラを読みこめませんでした'; });
      bx.onclick = ev => { const q = ev.target.closest('button[data-face]'); if (!q) return; const v = q.dataset.face; if (v) settings.homeFace = v; else delete settings.homeFace; saveSettings(); joyUntil = 0; moodUntil = 0; if (C) { cv.dataset.p = ''; } paintFace(); };
      paintFace(); sheet('表情', bx, null, true); document.querySelector('.hm-pick')?.classList.add('pose');
    }
    else if (a === 'dress') {   // ホームのお着替え＝ふだんの見た目。これから作るカードと、ホームのキャラに使う（前に撮ったカードは変わらない）
      openDress({ look: defaultLook(), title: 'お着替え', note: 'ふだんの見た目。これからのカードにも使います',
        onSave: L => { settings.chara2 = L;
          saveSettings(); clearSnaps(); charaImg = null; showChara(); toast('お着替えを保存しました'); } });
    }
    else if (a === 'blur') {   // ぼかし具合を動かして見る（後ろが見えるシート）
      const bx = document.createElement('div'); bx.className = 'hh-blur';
      bx.innerHTML = `<label><span>ぼかし</span><input type="range" min="0" max="${BLUR_MAX}" step="1" value="${getBlur()}"><b class="v"></b></label>
        <p class="note">後ろの景色のぼかし具合です。この端末に覚えておきます。</p>`;
      const r = bx.querySelector('input'), v = bx.querySelector('.v');
      const upd = () => { v.textContent = r.value + 'px'; root.style.setProperty('--blur', r.value + 'px'); setBlur(+r.value); };
      r.oninput = upd; upd(); sheet('景色のぼかし', bx, null, true);
    }
  };
  return () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); engine.stop(); view.classList.remove('homemode'); view.onclick = null; document.querySelector('.hm-pick')?.remove(); };
}

// 下から出るシート。light：後ろが見えるように、暗くしない
function sheet(title, body, onClose, light = false) {
  document.querySelector('.hm-pick')?.remove();
  const el = document.createElement('div'); el.className = 'hm-pick' + (light ? ' light' : ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', title);
  el.innerHTML = `<div class="in"><div class="hd"><b>${esc(title)}</b><button class="x" data-a="close" aria-label="とじる">×</button></div><div class="bd"></div></div>`;
  el.querySelector('.bd').append(body);
  const close = () => { el.remove(); onClose?.(); };
  el.addEventListener('click', e => { if (e.target === el || e.target.closest('[data-a=close]')) close(); });
  document.body.append(el); el.querySelector('.x').focus({ preventScroll: true });
  return close;
}
