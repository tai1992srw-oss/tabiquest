// 三室戸寺（2026-12-10、京都）：三室戸寺の、つつじとあじさいの大きな庭園と杉の山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春（4月下旬〜5月）はつつじ、夏（6月）はあじさいが咲く。木のゆれ・庭園の木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/mimurotoji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
