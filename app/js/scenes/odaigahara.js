// 大台ケ原（2026-12-11、奈良）：大台ケ原の、深い谷につき出た大蛇嵓の岩。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：谷を雲の影が流れ、森がゆれる（秋は色づく）。とびが空をまう・雲。晴れた夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/odaigahara/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, leaves: true });
