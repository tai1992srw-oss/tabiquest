// ホームで推しが、前の旅の写真を1枚持ってくる（2026-12-13 くりた「まだ飾っていない1枚」「a にする」）
//   おさそい（deco）：まだ飾っていない写真を「チェキにしてみる？」。旅の次の日から
//   思い出（memory）：前の旅の1枚を見せるだけ
//   1日に出すのは、どちらか1枚だけ。ホームをその日はじめて開いたときに1回。その日に名所のカードを手に入れたあとは出さない
//   「きょうはやめる」を3回つづけたら、次の日から7日間、おさそいはお休み（思い出は出る。図鑑からはいつでもデコできる）
//   履歴はこの端末だけ（カードには何も足さない）。通常版とデバッグ版は分ける
import { PLACES } from './places.js';
import { book, mode } from './store.js';

const KEY = () => `tabiquest:memory:${mode()}:v1`;
const read = () => { try { return JSON.parse(localStorage.getItem(KEY())) || {}; } catch (e) { return {}; } };
const write = s => { try { localStorage.setItem(KEY(), JSON.stringify(s)); } catch (e) {} };

// 日付は、端末の現地の日で数える（card.at の先頭を切ると、日本の朝に前の日になる）
export const dayNo = d => { const t = new Date(d); return Math.round(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 86400000); };
const RECENT = 7, REST_AFTER = 3, REST_DAYS = 7;
export const placeOf = c => PLACES.find(p => p.id === c.placeId);

// いまの履歴（古い「さいきん見せた」を捨て、お休みが明けていたら断った回数を0に）
function state(today) {
  const s = read();
  s.recent = (s.recent || []).filter(r => today - r.day < RECENT && today >= r.day);
  if (s.restUntil && today > s.restUntil) { delete s.restUntil; s.declines = 0; }
  return s;
}

// 候補：この7日に見せた物は出さない（カードが少ないときに、同じ写真が毎日のように出ないように。候補がなくなった日は、何も出さない）
const order = (list, s) => list.filter(c => !s.recent.some(r => r.id === c.id));

// きょう見せる1枚を決める。なければ null。{ kind:'deco'|'memory', card, place, more:[ほかの候補] }
export function pickToday(now = new Date()) {
  const today = dayNo(now), s = state(today);
  if (s.shownDay === today) return null;   // きょうは、もう出した
  if (book().cards.some(c => dayNo(c.at) === today)) return null;   // きょう名所のカードを手に入れたあとは出さない（次の日のお楽しみ）
  const cards = book().cards.filter(c => placeOf(c)?.scene);   // 絵のある名所のカードだけ（デコできる物）
  if (!cards.length) return null;   
  const past = cards.filter(c => dayNo(c.at) < today).sort((a, z) => new Date(z.at) - new Date(a.at));   // 新しい順
  // おさそい：まだ飾っていない写真。撮影ずみ（置き場所を残した物）を先に
  const und = past.filter(c => !c.deco), resting = !!s.restUntil;
  const decoList = resting ? [] : order([...und.filter(c => c.photo), ...und.filter(c => !c.photo)], s);
  // 思い出：前の日より前の旅。同じ月日（ちがう年）の物を先に
  const n = new Date(now), old = past.filter(c => dayNo(c.at) < today - 1);
  const same = c => { const d = new Date(c.at); return d.getMonth() === n.getMonth() && d.getDate() === n.getDate() && d.getFullYear() !== n.getFullYear(); };
  const memList = order([...old.filter(same), ...old.filter(c => !same(c))], s);
  const D = decoList.length > 0, M = memList.length > 0;
  let kind = null;
  if (D && decoList[0].photo && dayNo(decoList[0].at) === today - 1) kind = 'deco';   // きのう撮って、まだ飾っていない
  else if (M && same(memList[0])) kind = 'memory';
  else if (D && M) kind = s.shownKind === 'deco' ? 'memory' : 'deco';   // かわりばんこ
  else kind = D ? 'deco' : M ? 'memory' : null;
  if (!kind) return null;
  const L = kind === 'deco' ? decoList : memList;
  return { kind, card: L[0], place: placeOf(L[0]), more: L.slice(1) };
}

// 写真が本当に出たときに呼ぶ：きょうの1回として残す
export function markShown(kind, card, now = new Date()) {
  const today = dayNo(now), s = state(today);
  s.shownDay = today; s.shownKind = kind; s.shownCardId = card.id;
  s.recent = [...s.recent.filter(r => r.id !== card.id), { id: card.id, day: today }];
  write(s);
}
// 「別の1枚」で見せた物も、さいきん見せた物に入れる
export function markSeen(card, now = new Date()) {
  const today = dayNo(now), s = state(today);
  s.shownCardId = card.id; s.recent = [...s.recent.filter(r => r.id !== card.id), { id: card.id, day: today }]; write(s);
}
// 「きょうはやめる」：3回つづいたら、次の日から7日間お休み
export function decline(now = new Date()) {
  const today = dayNo(now), s = state(today);
  s.declines = (s.declines || 0) + 1;
  if (s.declines >= REST_AFTER) { s.restUntil = today + REST_DAYS; s.declines = 0; }
  write(s);
}
// デコを始めた：断った回数を0に
export function accepted(now = new Date()) { const s = state(dayNo(now)); s.declines = 0; write(s); }

// セリフと題：記録にあること（きのう・日付）だけを言う
const md = at => { const d = new Date(at); return `${d.getMonth() + 1}月${d.getDate()}日`; };
export function words(kind, card, now = new Date()) {
  const y = dayNo(card.at) === dayNo(now) - 1, day = md(card.at);
  return {
    say: kind === 'deco' ? `${y ? 'きのう' : day}の写真、チェキにしてみる？` : `${day}の1枚だよ。`,
    title: `${y ? 'きのう' : day}の1枚`,
    done: `できたね！ ${day}の1枚だよ。`,
  };
}
