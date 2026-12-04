// 吉見百穴（2026-12-04、埼玉）：吉見百穴の、横穴がたくさんあいた岩山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：丘の上の木と桜がゆれ、砂利に木もれ日がゆらぐ。とびが空をまう・雲。春は桜が咲いて花びらが舞う。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yoshimi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 } });
