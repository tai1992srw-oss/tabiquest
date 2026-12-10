// 美山かやぶきの里（2026-12-10、京都）：美山の、かやぶき屋根の家がならぶ山里。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：山を雲の影が流れ、木と草がゆれる（秋は紅葉）。家のいろりのけむりが上がる。とびが空をまう・雲。夕暮れから窓が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/miyama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
