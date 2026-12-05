// 大山千枚田（2026-12-05、千葉）：大山千枚田の、山の斜面にかさなる棚田。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：棚田の稲が風にゆれる。夏は緑、秋は黄金色、冬は枯れ色。遠くの山はかすむ。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/senmaida/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, hazeY: 140 });
