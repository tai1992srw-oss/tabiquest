// 熱海温泉（熱海サンビーチ）（2026-12-15、静岡）：ヤシの並木と砂浜、山の斜面にホテルがならぶ熱海の海。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遊覧船が湾を真横に進む。砂浜に小さな波が寄せる。ヤシの葉のゆれ・カモメ・雲。夜はホテルの灯りが海にうつり、砂浜が青白くライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/atami/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['yuransen'], from: [-50, 232], to: [280, 232], s: [1, 1], dur: 560, gap: 1720, t0: 0, day: true, clip: 'water' }, { sprites: ['yuransen'], from: [280, 232], to: [-50, 232], s: [1, 1], dur: 560, gap: 1720, t0: 860, day: true, clip: 'water' }] });
