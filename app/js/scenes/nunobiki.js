// 布引の滝（2026-12-11、兵庫）：布引の滝（雄滝）と、滝つぼ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：滝が流れ落ち、滝つぼの水面がゆらぐ。もみじがゆれる（秋は紅葉して葉が舞う）。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nunobiki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
