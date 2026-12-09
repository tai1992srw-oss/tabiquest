// うめきた公園（大阪駅前）（2026-12-10、大阪）：うめきた公園（大阪駅前）の芝生と大屋根、まわりのガラスのビル。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ガラスのビルを雲の影が流れ、夜は窓が灯る。芝生を雲の影が流れる。木のゆれ・木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/umekita/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
