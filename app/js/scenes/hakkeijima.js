// 八景島の海の遊園地（2026-12-09、神奈川）：八景島の、ガラスのピラミッドの水族館とジェットコースター、海。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ジェットコースターが海ぞいのレールを真横に走りぬける。海のきらめき・カモメ・木のゆれ・雲。夜は島の乗り物とピラミッドが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hakkeijima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['coaster'], from: [-40, 189], to: [262, 189], s: [1, 1], dur: 170, gap: 520, t0: 60, day: true, clip: true }] });
