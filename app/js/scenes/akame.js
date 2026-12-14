// 赤目四十八滝（2026-12-15、三重）：白い布のようにまっすぐ落ちる、赤目四十八滝の布曳滝。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：滝がまっすぐ流れ落ち、滝つぼの水面がゆらぐ。もみじがゆれる（秋は紅葉して葉が舞う）。とび・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/akame/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
