// 地球岬（2026-12-13、北海道）：高いがけの先に白い灯台が立つ、室蘭の地球岬。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：大きな貨物船が沖を真横に進む。海がゆらいできらめく。草と木のゆれ・カモメ・雲。夜は灯台の灯りがともり、星がまたたく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/chikyumisaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['kamotsusen_r'], from: [-50, 130], to: [280, 130], s: [1, 1], dur: 2400, gap: 6600, t0: 200, day: true, clip: 'water' }, { sprites: ['kamotsusen_r'], from: [280, 130], to: [-50, 130], s: [1, 1], dur: 2400, gap: 6600, t0: 3500, day: true, clip: 'water' }] });
