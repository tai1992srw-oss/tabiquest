// 北海道神宮（2026-12-13、北海道）：円山の森にかこまれた、木のつくりの北海道神宮。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春（5月）は桜と梅がいっしょに咲いて、花びらが舞う。拝殿の白い幕がゆれる。森のゆれ・参道の木もれ日・鳩・雲。夕暮れから灯りがともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hokkaidojingu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, leaves: true });
