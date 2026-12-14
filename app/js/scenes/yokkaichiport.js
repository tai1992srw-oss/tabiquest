// 四日市港ポートビル（うみてらす14）（2026-12-15、三重）：展望室の大きな窓から見下ろす、四日市の港とコンビナート。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：えんとつから白いけむりが上がる。貨物船が港を真横に進む。水面がゆらいできらめき、工場を雲の影が流れる・カモメ・雲。夜は工場の灯りがいちめんにまたたく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yokkaichiport/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['kamotsusen_b'], from: [-50, 270], to: [280, 270], s: [1, 1], dur: 1900, gap: 5400, t0: 200, day: true, clip: 'water' }, { sprites: ['kamotsusen_b'], from: [280, 270], to: [-50, 270], s: [1, 1], dur: 1900, gap: 5400, t0: 2900, day: true, clip: 'water' }], smoke: [[182, 104], [183, 103], [196, 105], [197, 104], [140, 131], [20, 136]], smokeCol: '196,203,214' });
