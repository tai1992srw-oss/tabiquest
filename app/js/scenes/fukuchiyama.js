// 福知山城（2026-12-10、京都）：福知山城の天守と石垣。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：木がゆれる（春は桜が咲く）。石垣の木もれ日・とびが空をまう・雲。夕暮れから天守がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/fukuchiyama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 } });
