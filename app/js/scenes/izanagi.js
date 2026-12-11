// 伊弉諾神宮（2026-12-11、兵庫）：伊弉諾神宮の本殿と、夫婦大楠。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夫婦大楠と森がゆれ、参道に木もれ日がゆらぐ。夕暮れから灯籠が灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/izanagi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
