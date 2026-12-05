// 江川海岸（2026-12-05、千葉）：江川海岸の、浅い海にどこまでもならぶ電柱。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：空を映す浅い海がゆらぎ、電柱と雲の映りこみがゆれる。カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/egawa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
