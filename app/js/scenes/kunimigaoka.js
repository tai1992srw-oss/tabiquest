// 国見ヶ丘（2026-12-01）：国見ヶ丘から、高千穂の盆地と阿蘇の山なみを見わたす。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：秋と冬の朝は谷に雲海が出て、その場で濃くなったり薄くなったりする。谷を雲の影が流れる・草のゆれ・とんび。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kunimigaoka/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [30, 58], sway: true, swayAll: true, clouds: true, haze: { times: ['morning'], seasons: ['autumn', 'winter'], per: 300, lo: .55, hi: 1 } });
