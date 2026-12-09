// タイムライン：手に入れたカードと、ためた実写を、新しい順に、日ごとにまとめて縦に並べる（#/timeline）
// 旅は毎日あるわけではなく、1日に何か所も回ることもあるので、カレンダーのマスではなく「旅をした日」だけを並べる
// 実写（2026-12-02。design/ゲームの構成.md の K-15、ボードの案C＋札3）：カードとまぜて時間の順に出す。
//   カードとカードの間に続けて撮った実写は、1本の帯に横にならべる。名所の中で撮った1枚だけ、写真の角に名所の名前の荷札がつく。
//   名所に行かず実写だけ撮った日も、日として並べる。見出しの「旅をした日 ○日」には数えない（到着のあった日だけ）
import { placeById, LABEL, PLACES } from './places.js';
import { book, shopsOf, addShop, updateShop, removeShop, SHOP_KINDS } from './store.js';
import { locate, current } from './geo.js';
import { skyAt, timeAt } from './conditions.js';
import { snapshot } from './card.js';
import { img, esc, fmtTime, fmtDate, prefCity, icon, toast } from './ui.js';
import { zukanTabs, zukanHead } from './zukan.js';
import { listShots, shotImages, deleteShot, bufUrl, toPhone, shotName } from './shots.js';
import { searchWord, searchUrl, safeUrl, isMapsUrl, parseShare } from './shoplink.js';

const pad = n => String(n).padStart(2, '0');
const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const WD = ['日', '月', '火', '水', '木', '金', '土'];
const IC_TRASH = '<svg class="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';

// 前の旅からの間：「3日ぶり」「2か月ぶり」など
function gap(newer, older) {
  const days = Math.round((new Date(newer.getFullYear(), newer.getMonth(), newer.getDate()) - new Date(older.getFullYear(), older.getMonth(), older.getDate())) / 864e5);
  if (days < 1) return '';
  if (days === 1) return 'つぎの日も';
  if (days < 30) return `${days}日ぶり`;
  if (days < 365) return `${Math.round(days / 30)}か月ぶり`;
  return `${Math.round(days / 365)}年ぶり`;
}
// 実写の札の文字：時間帯と空（空が分からないときは、時間帯だけ）。アプリが確かめた物だけ（K-14）
const skyText = s => [LABEL.time[s.timeReal], s.weather && s.weather !== 'unknown' ? LABEL.weather[s.weather] : ''].filter(Boolean).join('・');
const onTimeline = () => /^#\/(timeline|calendar)(\/|$)/.test(location.hash);

let urls = [];   // 実写の小さい絵の住所（出しなおすときに捨てる）
let known = [];  // 前に読んだ実写の一覧（すぐ出すのに使う。そのあと読みなおして、変わっていたら出しなおす）
const sig = list => list.map(s => `${s.id}|${s.at}|${s.placeId || ''}|${s.timeReal}|${s.weather}`).join(',');

export function renderTimeline(view) {
  const cards = book().cards.slice().sort((a, z) => a.at < z.at ? 1 : -1);   // 新しい順
  const shown = known; draw(view, cards, shown);   // 先に、カードと、前に読んだ実写で出す
  listShots().then(shots => { known = shots; if (sig(shots) !== sig(shown) && onTimeline() && view.querySelector('.utabs')) draw(view, cards, shots); }).catch(e => console.warn('[timeline] 実写が読めませんでした', e));
}

function draw(view, cards, shots) {
  urls.forEach(u => URL.revokeObjectURL(u)); urls = [];
  const shops = shopsOf();
  const items = [...cards.map(c => ({ at: c.at, c })), ...shots.map(s => ({ at: s.at, s })), ...shops.map(h => ({ at: h.at, h }))].sort((a, z) => a.at < z.at ? 1 : -1);
  const days = [];
  for (const it of items) { const d = new Date(it.at), k = dayKey(d); if (days.at(-1)?.k !== k) days.push({ k, d, its: [] }); days.at(-1).its.push(it); }
  const places = new Set(cards.map(c => c.placeId)).size, cardDays = new Set(cards.map(c => dayKey(new Date(c.at)))).size;
  view.innerHTML = `${zukanHead(`旅をした日 <b>${cardDays}</b> 日 ・ ${places} か所 ・ ${cards.length} まい${shots.length ? `<br>実写 ${shots.length} まい` : ''}${shops.length ? `${shots.length ? ' ・ ' : '<br>'}お店 ${shops.length} けん` : ''}`, places / PLACES.length)}
    ${zukanTabs('timeline')}
    <button class="tl-shopin" data-a="shopin">${icon('place', 18)}お店にチェックイン</button>
    ${days.length ? '<ol class="tl"></ol>' : '<p class="note empty">まだ到着していません。<br>名所で「到着する」を押すと、ここに旅の記録が並びます。</p>'}`;
  view.querySelector('[data-a=shopin]').onclick = () => openShopForm(null, { onDone: redraw });
  function redraw() { if (!onTimeline()) return; const y = scrollY; draw(view, cards, shots); scrollTo(0, y); }
  const ol = view.querySelector('.tl'); if (!ol) return;
  let month = '';
  days.forEach((day, i) => {
    const { d, its } = day, ym = `${d.getFullYear()}年${d.getMonth() + 1}月`, cs = its.filter(x => x.c).map(x => x.c), nShop = its.filter(x => x.h).length, nShot = its.length - cs.length - nShop;
    if (ym !== month) { month = ym; ol.insertAdjacentHTML('beforeend', `<li class="tl-month">${ym}</li>`); }
    const n = new Set(cs.map(c => c.placeId)).size, g = days[i + 1] ? gap(d, days[i + 1].d) : '';
    const head = [cs.length ? (n > 1 ? `この日 ${n} か所` : '1 か所') : '', nShop ? `お店 ${nShop} けん` : '', nShot ? `実写 ${nShot} まい` : ''].filter(Boolean).join(' ・ ');
    const li = document.createElement('li'); li.className = 'tl-day';
    li.innerHTML = `<div class="tl-date"><b>${d.getDate()}</b><span class="${d.getDay() === 0 ? 'sun' : d.getDay() === 6 ? 'sat' : ''}">${WD[d.getDay()]}</span></div>
      <div class="tl-body"><p class="tl-head">${head}${g ? `<span class="gap">${g}</span>` : ''}</p></div>`;
    const body = li.querySelector('.tl-body'); let strip = null;
    for (const { c, s, h } of its) {
      if (h) { strip = null; body.append(shopEl(h, redraw)); continue; }   // 1日の中も、新しい物が上（2026-11-26 くりた「時間も最新が上がいい」）
      if (s) {   // 実写：続いている間は、同じ帯に足す（新しい物が左）
        if (!strip) { const box = document.createElement('div'); box.className = 'tl-shots'; box.innerHTML = `<span class="tl-jz">${icon('camera', 11)}実写</span><div class="tl-strip"></div>`; body.append(box); strip = box.querySelector('.tl-strip'); }
        strip.append(shotEl(s)); continue;
      }
      strip = null;
      const p = placeById(c.placeId); if (!p) continue;
      const a = document.createElement('a'); a.href = `#/card/${c.id}`; a.className = 'tl-card'; a.setAttribute('aria-label', `${p.name}のカードを開く`);
      a.innerHTML = `<div class="art"></div><div class="t"><span class="tm">${fmtTime(c.at)}</span><b>${esc(p.name)}</b><small>${LABEL.time[c.time] || ''}・${LABEL.weather[c.weather] || ''} ・ ${esc(prefCity(p))}</small></div>`;
      a.dataset.scene = p.scene; a.dataset.id = c.id; body.append(a);
    }
    ol.append(li);
  });
  // 絵は、画面に入ったものから作る（カードが多くても重くならないように）
  const byId = new Map(cards.map(c => [c.id, c]));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const a = e.target, c = byId.get(a.dataset.id), p = placeById(c.placeId);
    snapshot(a.dataset.scene, c).then(u => a.querySelector('.art').append(img(u, p.alt)));
  }), { rootMargin: '300px' });
  ol.querySelectorAll('a.tl-card').forEach(a => io.observe(a));
  // 実写を押したら、1枚を大きく見る。消したら、いまの場所のまま出しなおす
  const shotById = new Map(shots.map(s => [s.id, s]));
  ol.addEventListener('click', e => {
    const b = e.target.closest('.tl-shot'), s = b && shotById.get(b.dataset.shot); if (!s) return;
    openShot(s, { onGone: () => listShots().then(list => { known = list; if (!onTimeline()) return; const y = scrollY; draw(view, cards, list); scrollTo(0, y); }).catch(() => {}) });
  });
}

// ---- お店の記録（2026-12-07 くりた「今日来た居酒屋にログインしてみたい」。本番の形はあとで。まずは記録だけ残せる形） ----
const kindName = k => (SHOP_KINDS.find(x => x[0] === k) || SHOP_KINDS.at(-1))[1];
function shopEl(h, redraw) {
  const b = document.createElement('button'); b.className = 'tl-card tl-shop'; b.setAttribute('aria-label', `${h.name}の記録を開く`);
  const sky = skyText(h);
  b.innerHTML = `<div class="art"><span class="tl-shopk">${esc(kindName(h.kind))}</span></div><div class="t"><span class="tm">${fmtTime(h.at)}</span><b>${esc(h.name)}</b><small>${esc([sky, h.lat != null ? '位置あり' : ''].filter(Boolean).join(' ・ '))}</small>${h.memo ? `<small class="memo">${esc(h.memo)}</small>` : ''}</div>`;
  b.onclick = () => openShopForm(h, { onDone: redraw });
  return b;
}
// datetime-local の値（このスマホの時刻）
const localVal = iso => { const d = new Date(iso); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };
// お店のチェックイン（h が null）と、記録の直し（h あり）。位置は「チェックイン」を押したときに1回だけ取る。天気は、到着と同じく Open-Meteo で調べる
//   Google マップから入れる（2026-12-10、K-33。API なし）：「近くの○○を Google マップで開く」→ 店をえらんで「共有」→「コピー」→ ここに貼ると、
//   名前の欄に店の名前が入り、住所とリンクも記録に残る（js/shoplink.js）。名前は本人がなおせる。貼らずに手で打つのも、いままでどおり
export function openShopForm(h, { onDone } = {}) {
  document.querySelector('.shopf')?.remove();
  const now = new Date().toISOString(), edit = !!h;
  const link = { url: safeUrl(h?.url), addr: h?.addr || '' };   // 貼った文から読んだ住所とリンク（貼りなおすと入れかわる）
  const root = document.createElement('div'); root.className = 'shopf'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'お店の記録');
  const nameF = `<label>お店の名前<input name="name" required maxlength="60" autocomplete="off" placeholder="例：〇〇屋 宮崎店" value="${esc(h?.name || '')}"></label>`;
  const kindF = `<label>しゅるい<select name="kind">${SHOP_KINDS.map(([k, n]) => `<option value="${k}"${(h?.kind || 'izakaya') === k ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`;
  const paste = `<p class="shopf-lbl">マップのリンクを貼る<small>Google マップで店をひらいて「共有」→「コピー」</small></p>
      <div class="shopf-paste"><textarea name="paste" rows="2" aria-label="マップのリンクを貼る" placeholder="ここを長押しして「貼り付け」"></textarea><button type="button" data-a="paste">貼る</button></div>
      <p class="shopf-msg" role="status" aria-live="polite" hidden></p>`;
  const mapF = `<div class="shopf-map"><a class="shopf-go" target="_blank" rel="noopener">${icon('map', 18)}<span></span></a>
      ${edit ? `<details class="shopf-pd"><summary>マップのリンクを貼りなおす</summary>${paste}</details>` : paste}
      <p class="shopf-got" hidden></p></div>`;
  root.innerHTML = `<form class="shopf-box">
    <h2>${edit ? 'お店の記録' : 'お店にチェックイン'}</h2>
    ${edit ? nameF + kindF + mapF : kindF + mapF + nameF}
    <label>日時<input name="at" type="datetime-local" value="${localVal(h?.at || now)}"></label>
    <label>メモ（食べた物・飲んだ物など）<textarea name="memo" rows="3" maxlength="400">${esc(h?.memo || '')}</textarea></label>
    ${edit ? `<p class="shopf-note">${esc([skyText(h), h.lat != null ? '位置を記録ずみ' : '位置なし'].filter(Boolean).join(' ・ '))}</p>`
      : `<label class="shopf-chk"><input name="pos" type="checkbox" checked>いまの場所と空（天気）も残す</label>`}
    <div class="shopf-btns">${edit ? `<button type="button" data-a="del">消す</button>` : ''}<button type="button" data-a="close">やめる</button><button type="submit" class="pri">${edit ? 'なおす' : 'チェックイン'}</button></div>
  </form>`;
  document.body.append(root);
  const f = root.querySelector('form'), E = n => f.elements.namedItem(n); let busy = false;
  const shut = () => root.remove();
  // Google マップのボタン：記録にリンクがあれば、その店を開く。チェックインのときは、えらんだしゅるいを近くでさがす。リンクのない記録は、名前でさがす
  const go = root.querySelector('.shopf-go'), got = root.querySelector('.shopf-got');
  function setGo() {
    let href, text;
    if (edit && link.url) { href = link.url; text = isMapsUrl(link.url) ? 'Google マップで店を開く' : 'リンクを開く'; }
    else if (edit) { href = searchUrl([E('name').value.trim() || h.name, link.addr].filter(Boolean).join(' ')); text = 'Google マップで店をさがす'; }
    else { const w = searchWord(E('kind').value); href = searchUrl(w); text = `近くの${w}を Google マップで開く`; }
    go.href = href; go.querySelector('span').textContent = text;
  }
  function showGot() {
    got.hidden = !link.url && !link.addr;
    got.innerHTML = `${link.addr ? `<span>${icon('place', 14)}${esc(link.addr)}</span>` : ''}${link.url ? `<span>${icon('map', 14)}${isMapsUrl(link.url) ? 'Google マップのリンクあり' : 'リンクあり'}</span>` : ''}<button type="button" data-a="unlink">はずす</button>`;
    setGo();
  }
  // 貼った結果やヒントは、フォームの中に出す（下に出るお知らせ（toast）は、このフォームの後ろにかくれて見えないので。2026-12-10 くりた「欄に貼れないかも」）
  const msg = root.querySelector('.shopf-msg');
  const say = (text, warn = false) => { msg.textContent = text; msg.hidden = !text; msg.classList.toggle('warn', warn); };
  // 貼った文を読む。リンクも住所もなければ、読まない（false）
  function take(text) {
    const r = parseShare(text); if (!r.url && !r.addr) return false;
    link.url = r.url; link.addr = r.addr; E('paste').value = '';
    if (r.name) { E('name').value = r.name; E('paste').blur(); E('name').classList.remove('hit'); void E('name').offsetWidth; E('name').classList.add('hit'); }
    showGot();
    say(r.name ? `「${r.name}」を、お店の名前に入れました（なおせます）` : 'リンクを入れました。店の名前がわからなかったので、お店の名前の欄に打ってください');
    if (!r.name) E('name').focus();
    return true;
  }
  // 貼ったらすぐ読む（Google マップのリンクが入っているときだけ。ほかのリンクは、欄からはなれたときに読む）
  E('paste').addEventListener('input', () => { const t = E('paste').value; if (/https?:\/\//.test(t) && parseShare(t).maps) take(t); });
  E('paste').addEventListener('blur', () => { const t = E('paste').value.trim(); if (t && !take(t)) say('マップのリンクが見つかりませんでした。Google マップで店をひらいて「共有」→「コピー」した文を貼ってください', true); });
  E('kind').addEventListener('change', setGo);
  E('name').addEventListener('input', () => { if (edit && !link.url) setGo(); });
  showGot();
  root.addEventListener('click', async e => {
    if (e.target === root) return shut();
    const a = e.target.closest('button')?.dataset.a;
    if (a === 'close') shut();
    else if (a === 'del' && confirm(`「${h.name}」の記録を消しますか？`)) { removeShop(h.id); toast('お店の記録を消しました'); shut(); onDone?.(); }
    else if (a === 'unlink') { link.url = ''; link.addr = ''; showGot(); say(''); }
    else if (a === 'paste') {   // コピーした文を読む。読めないとき（許可がない・アプリの中など。返事がないこともあるので2秒で見切る）は、欄を長押しして貼ってもらう
      try {
        const t = await Promise.race([navigator.clipboard.readText(), new Promise((_, ng) => setTimeout(() => ng(new Error('返事がない')), 2000))]);
        if (t) { if (!take(t)) say('コピーした文に、マップのリンクがありませんでした', true); return; }
      } catch (err) { /* 読めない */ }
      E('paste').focus(); say('「貼る」ではコピーした文を読めませんでした。上の欄を長押しして「貼り付け」をえらんでください', true);
    }
  });
  f.onsubmit = async e => {
    e.preventDefault(); if (busy) return;
    const name = E('name').value.trim(); if (!name) return;
    const at = E('at').value ? new Date(E('at').value).toISOString() : now;
    const v = { name, kind: E('kind').value, memo: E('memo').value.trim(), at, addr: link.addr, url: link.url };
    if (edit) { updateShop(h.id, v); toast('なおしました'); shut(); onDone?.(); return; }
    busy = true; f.querySelector('.pri').textContent = '場所をたしかめています…';
    if (E('pos').checked) {
      let pos = current(); if (!pos?.fake) { const r = await locate(); pos = r.error ? null : r.pos; }
      if (pos) Object.assign(v, { lat: pos.lat, lng: pos.lng, acc: Math.round(pos.acc || 0) });
      const sky = await skyAt(pos).catch(() => null);
      Object.assign(v, { timeReal: timeAt(new Date(at), sky?.sun || null), weather: sky?.weather || 'unknown', weatherSrc: sky?.weatherSrc || 'none' });
      if (!pos) toast('場所がわからなかったので、名前と日時だけ残します', 3200);
    } else v.timeReal = timeAt(new Date(at), null);
    addShop(v); toast(`${name}にチェックインしました`); shut(); onDone?.();
  };
  setTimeout(() => (edit ? null : E('name').focus()), 50);
}

// 帯の中の実写1枚（小さい絵・時刻・時間帯と空。名所の中で撮った1枚には、名所の名前の荷札。荷札はせまいので、名前の（ ）の中ははぶく）
function shotEl(s) {
  const p = s.placeId && placeById(s.placeId), u = bufUrl(s.thumb, s.thumbType); urls.push(u);
  const b = document.createElement('button'); b.className = 'tl-shot'; b.dataset.shot = s.id;
  b.setAttribute('aria-label', `${fmtTime(s.at)} の実写${p ? `（${p.name}）` : ''}を開く`);
  b.innerHTML = `<span class="ph" style="aspect-ratio:${s.tw || s.w || 3} / ${s.th || s.h || 4}"><img src="${u}" alt="" decoding="async">${p ? `<span class="tl-fuda"><i></i><span>${esc(p.name.replace(/（.+）$/, ''))}</span></span>` : ''}</span>
    <span class="tm">${fmtTime(s.at)}</span><small>${esc(skyText(s))}</small>`;
  return b;
}

// 実写の1枚を大きく見る（旅の記録から）。下に札（名所の名前・時間帯と空）、「スマホに保存」「消す」。
//   とじる：×・Esc・スマホの「戻る」。戻るでとじられるように、ひらくときに履歴を1つ足す（住所は変えない＝画面は出しなおさない）
export function openShot(s, { onGone } = {}) {
  document.querySelector('.viewer.shotv')?.remove();
  const p = s.placeId && placeById(s.placeId), sky = skyText(s);
  const root = document.createElement('div'); root.className = 'viewer shotv'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', '実写');
  root.innerHTML = `<div class="sv-bg"></div>
    <div class="sv-top"><div><b>実写</b><span>${fmtDate(s.at)} ${fmtTime(s.at)}</span></div><button class="sv-x" data-a="close" aria-label="とじる">${icon('close', 20)}</button></div>
    <div class="sv-pic"><img alt="${p ? esc(p.name) + 'で撮った' : ''}実写"></div>
    <div class="sv-bot">${p ? `<b>${icon('place', 16)}${esc(p.name)}</b>` : ''}${sky ? `<span>${esc(sky)}</span>` : ''}
      <div><button data-a="save">${icon('down', 20)}スマホに保存</button><button data-a="del">${IC_TRASH}消す</button></div></div>`;
  document.body.append(root);
  const pic = root.querySelector('.sv-pic img'), bg = root.querySelector('.sv-bg');
  const small = bufUrl(s.thumb, s.thumbType); let big = '', view = null, type = 'image/jpeg', open = true, busy = false;
  pic.src = small; bg.style.backgroundImage = `url(${small})`;   // 先に小さい絵で出して、大きい絵が読めたら入れかえる
  shotImages(s.id).then(r => { if (!open || !r?.view) return; view = r.view; type = r.type || type; big = bufUrl(view, type); pic.src = big; }).catch(e => console.warn('[timeline] 実写の絵が読めませんでした', e));

  function shut() {
    if (!open) return; open = false;
    removeEventListener('popstate', shut); removeEventListener('hashchange', shut); document.removeEventListener('keydown', onKey);
    root.remove(); URL.revokeObjectURL(small); if (big) URL.revokeObjectURL(big);
  }
  let leaving = false;
  const leave = () => { if (open && !leaving) { leaving = true; history.back(); } };   // 足した履歴を1つ戻る → popstate で shut（2回は戻らない）
  const onKey = e => { if (e.key === 'Escape') leave(); };
  history.pushState({ shot: s.id }, '');
  addEventListener('popstate', shut); addEventListener('hashchange', shut); document.addEventListener('keydown', onKey);

  root.addEventListener('click', async e => {
    const a = e.target.closest('button')?.dataset.a; if (!a || busy) return;
    if (a === 'close') leave();
    else if (a === 'save') {
      if (!view) { toast('写真を読みこんでいます。少し待って、もう一度押してください'); return; }
      busy = true;
      try { if (await toPhone(new Blob([view], { type }), shotName(s.at))) toast('スマホに保存しました'); } catch (err) { console.warn(err); toast('保存できませんでした'); }
      busy = false;
    } else if (a === 'del') {
      if (!confirm('この実写を、アプリの中から消しますか？\n（スマホに保存した写真は、消えません）')) return;
      busy = true;
      try { await deleteShot(s.id); toast('実写を消しました'); leave(); onGone?.(); } catch (err) { console.warn(err); toast('消せませんでした'); busy = false; }
    }
  });
  return shut;
}
