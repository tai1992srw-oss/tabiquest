// 三嶋大社（2026-12-15、静岡）：ほりものの美しい三嶋大社の社殿と、金木犀の大きな木。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：秋は金木犀の大きな木が、だいだい色の小さな花をつける。春は桜が咲いて花びらが舞う。しめなわの紙垂・木のゆれ・参道の木もれ日・鳩・雲。夕暮れから社殿の灯りがともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/mishimataisha/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 130], y: 40 }, leaves: true });
