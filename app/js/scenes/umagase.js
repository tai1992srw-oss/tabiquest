// 馬ヶ背（2026-12-01）：馬ヶ背の展望台から、70mのがけにはさまれた谷と海を見下ろす。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：谷の奥まで波が寄せて、がけの下で白くくだける。ウミネコが谷の上を飛ぶ・海のきらめき・草木のゆれ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/umagase/', ground: { base: 1.02, top: 0.82, hz: 0.5, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['splash'], from: [62, 268], to: [62, 268], s: [.55, .55], once: true, dur: 30, gap: 70, t0: 0 }, { sprites: ['umineko'], from: [-16, 186], to: [246, 186], s: [.34, .34], dur: 230, gap: 380, t0: 0, day: true }, { sprites: ['umineko'], from: [246, 240], to: [-16, 240], s: [.3, .3], dur: 260, gap: 420, t0: 190, day: true }] });
