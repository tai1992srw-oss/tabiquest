// 国営武蔵丘陵森林公園（2026-12-04、埼玉）：武蔵丘陵森林公園の広い芝生と、雑木林。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：木がゆれ、芝生に木もれ日がゆらぐ。遠くの丘はかすむ。とびが空をまう・雲。秋は葉が色づいて舞う
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shinrin/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, hazeY: 168 });
