// 淡路夢舞台（2026-12-11、兵庫）：淡路夢舞台の、山の斜面にならぶ百の花壇「百段苑」。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：花壇の草花が風にゆれる（春は色とりどりの花が咲く）。斜面を雲の影が流れる。カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yumebutai/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
