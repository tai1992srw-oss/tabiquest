// 野間埼灯台（2026-12-15、愛知）：伊勢湾の岸にたつ、白い野間埼灯台。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：浜に小さな波が寄せてはかえす。貨物船が沖を真横に進む。海のきらめき・カモメ・雲。夜は灯台に灯りがともり、晴れると満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nomasaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], clouds: true, stars: true, movers: [{ sprites: ['kamotsusen_r'], from: [-50, 204], to: [280, 204], s: [1, 1], dur: 2400, gap: 6600, t0: 700, day: true, clip: 'water' }, { sprites: ['kamotsusen_r'], from: [280, 204], to: [-50, 204], s: [1, 1], dur: 2400, gap: 6600, t0: 4000, day: true, clip: 'water' }], hazeY: 95 });
