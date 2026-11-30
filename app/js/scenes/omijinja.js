// 大御神社（2026-12-01）：海べの柱のような岩の上に立つ大御神社を、下の岩場から見上げる。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：岩に波が打ちつけて、しぶきが上がる。寄せる波・海のきらめき・松のゆれ・とんび
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/omijinja/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: -0.22 }, gulls: [40, 64], sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['splash'], from: [194, 238], to: [194, 238], s: [1.15, 1.15], once: true, dur: 36, gap: 66, t0: 0 }, { sprites: ['splash'], from: [128, 262], to: [128, 262], s: [.7, .7], once: true, dur: 30, gap: 90, t0: 40 }] });
