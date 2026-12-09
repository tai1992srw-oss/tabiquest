// 造幣局（桜の通り抜け）（2026-12-10、大阪）：造幣局の桜の通り抜けの並木と、れんがの古い建物。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：並木がゆれる（4月は桜が満開になって花びらが舞う）。れんがの道の木もれ日・鳩・雲。夕暮れから街灯が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/zoheikyoku/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 } });
