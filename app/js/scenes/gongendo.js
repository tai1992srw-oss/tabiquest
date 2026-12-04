// 権現堂桜堤（2026-12-04、埼玉）：権現堂桜堤の、長くつづく桜並木。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：桜並木が風にゆれる。堤のずっと先はかすむ。とびが空をまう・雲。春は桜と菜の花が咲いて花びらが舞う。秋は色づいて葉が舞う
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/gongendo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, leaves: true, hazeY: 226 });
