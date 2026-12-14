// 三保の松原（2026-12-15、静岡）：黒い砂の浜に松がつづく三保の松原と、海ごしの富士山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：浜に波が寄せてはかえす。貨物船が沖を真横に進む。海がゆらいできらめく。松のゆれ・カモメ・雲。富士山は冬と春だけ雪をかぶる。晴れた夜は星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/miho/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, movers: [{ sprites: ['kamotsusen_r'], from: [-50, 211], to: [280, 211], s: [1, 1], dur: 800, gap: 2440, t0: 0, day: true, clip: 'water' }, { sprites: ['kamotsusen_r'], from: [280, 211], to: [-50, 211], s: [1, 1], dur: 800, gap: 2440, t0: 1220, day: true, clip: 'water' }] });
