// 小原の四季桜（2026-12-15、愛知）：秋に咲く四季桜と、もみじの里・小原。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：秋（11月ごろ）は白い桜ともみじがいっしょに色づき、花びらと落ち葉が舞う。春も少し咲く。里山を雲の影が流れる。木のゆれ・とび・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shikizakura/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, petals: { seasons: ['autumn'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, leaves: true, hazeY: 95 });
