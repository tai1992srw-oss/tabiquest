// 東平安名崎（2026-12-13、沖縄）：海に細長くのびる東平安名崎と、白い灯台。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：春（4月ごろ）は、白いテッポウユリが咲く。貨物船が沖を真横に進む。岩場に波が寄せ、草地を雲の影が流れる。海鳥・雲。夜は灯台が灯って、星がまたたく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/higashihenna/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, movers: [{ sprites: ['kamotsusen_r'], from: [-50, 181], to: [280, 181], s: [1, 1], dur: 2400, gap: 6600, t0: 200, day: true, clip: 'water' }, { sprites: ['kamotsusen_r'], from: [280, 181], to: [-50, 181], s: [1, 1], dur: 2400, gap: 6600, t0: 3500, day: true, clip: 'water' }] });
