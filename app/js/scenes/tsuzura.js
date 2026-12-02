// つづら棚田（2026-12-02、福岡）：石積みの棚田が谷に重なる、つづら棚田。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：棚田の稲が風にゆれ、棚田を雲の影が流れる。秋は稲が黄金色にみのり、あぜにひがん花が咲く（9月下旬）。とんび・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tsuzura/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
