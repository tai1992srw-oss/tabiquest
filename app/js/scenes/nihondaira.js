// 日本平夢テラス（2026-12-15、静岡）：木組みの八角形の展望台と回廊、清水港ごしの富士山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：駿河湾を貨物船が真横に進む。港の水面がきらめき、街と芝生を雲の影が流れる。夜は港の街の灯りがまたたく。とび・木のゆれ・雲。富士山は冬と春だけ雪をかぶる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nihondaira/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['kamotsusen_r'], from: [-50, 196], to: [280, 196], s: [1, 1], dur: 700, gap: 2400, t0: 0, day: true, clip: 'water' }, { sprites: ['kamotsusen_r'], from: [280, 196], to: [-50, 196], s: [1, 1], dur: 700, gap: 2400, t0: 1200, day: true, clip: 'water' }] });
