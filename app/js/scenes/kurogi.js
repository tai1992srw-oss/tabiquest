// 黒木の大藤（2026-12-02、福岡）：素盞嗚神社の、樹齢600年の黒木の大藤。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春は藤の花房が風にゆれて、花びらが舞う（咲くのは4月だけ）。藤棚の下の木もれ日のゆらぎ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kurogi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#c9b3ea', '#efe6fa', '#a48ad4'], n: 18, x: [0, 228], y: 40 } });
