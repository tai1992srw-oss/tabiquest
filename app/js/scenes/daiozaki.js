// 大王埼灯台（2026-12-15、三重）：がけの上に白い大王埼灯台が立つ、波切の岬。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：岩に大きな波がくだける。貨物船が沖を真横に進む。海のきらめき・木と草のゆれ・カモメ・雲。夜は灯台が灯り、星がまたたく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/daiozaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['kamotsusen_r'], from: [-50, 193], to: [280, 193], s: [1, 1], dur: 2400, gap: 6600, t0: 200, day: true, clip: 'water' }, { sprites: ['kamotsusen_r'], from: [280, 193], to: [-50, 193], s: [1, 1], dur: 2400, gap: 6600, t0: 3500, day: true, clip: 'water' }] });
