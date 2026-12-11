// 生田神社（2026-12-11、兵庫）：三宮の街なかの、生田神社の朱色の楼門と生田の森。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：生田の森がゆれ、参道に木もれ日がゆらぐ。夕暮れから灯籠が灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ikuta/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
