// 名古屋城（2026-12-15、愛知）：金のしゃちほこがかがやく、緑の銅の屋根の名古屋城。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：金のしゃちほこがきらりと光る。広場と石垣を雲の影が流れる。松のゆれ・鳩・雲。春は桜が咲いて花びらが舞い、夜は天守がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nagoyajo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 } });
