// 喜多院（2026-12-04、埼玉）：喜多院の慈恵堂と、両わきのしだれ桜。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：香炉からお線香のけむりが立ちのぼる。しだれ桜と五色の幕がゆれる（春は桜が咲いて花びらが舞い、秋は色づく）。木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kitain/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, leaves: true, smoke: [[108, 208]], smokeCol: '118,116,126' });
