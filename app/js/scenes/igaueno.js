// 伊賀上野城（2026-12-15、三重）：内堀から見上げる、高い石垣の上の白い伊賀上野城。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：堀の水面がゆらいで、石垣の映りこみがゆれる。春は桜が咲いて花びらが舞う。木のゆれ・とび・雲。夕暮れから天守がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/igaueno/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 } });
