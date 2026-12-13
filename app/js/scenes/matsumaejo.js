// 松前城（2026-12-13、北海道）：白いかべに銅の屋根の松前城と、石垣。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春（5月）は桜が咲いて花びらが舞う。公園の木のゆれ（秋は色づく）・道の木もれ日・カモメ・雲。夕暮れから天守がライトアップされる。冬は雪景色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/matsumaejo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, leaves: true });
