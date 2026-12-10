// 醍醐寺（2026-12-10、京都）：醍醐寺の古い五重塔と、まわりの桜ともみじ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：木がゆれる（春は桜が満開になって花びらが舞い、秋は紅葉）。境内の木もれ日・鳩・雲。夕暮れから塔がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/daigoji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, leaves: true });
