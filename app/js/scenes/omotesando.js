// 表参道（2026-11-27）：歩道橋の上から、表参道のけやき並木を見る。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：けやきは秋に黄色〜茶色に色づき、冬は葉を落とした色。夜は街灯の絵
// 動き（2026-12-01）：大通りを車が走る（大きな動き。左の車線は奥へ遠ざかり、右の車線は奥から近づいて歩道橋の下をくぐる）、けやきの葉がゆれる、冬の夜はイルミがまたたく、秋は落ち葉
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/omotesando/', ground: { base: 1.02, top: 0.82, hz: 0.48, s: 2, x: 0.22 }, leaves: true, sway: true, movers: [{ sprites: ['car_rear'], from: [62, 282], to: [101, 202], s: [1, .1], dur: 150, gap: 190, persp: true }, { sprites: ['car_rear'], from: [28, 282], to: [97, 202], s: [1, .1], dur: 170, gap: 260, t0: 120, persp: true }, { sprites: ['taxi_front'], from: [158, 284], to: [114, 202], s: [1, .1], dur: 150, gap: 200, t0: 60, persp: true, toward: true }, { sprites: ['taxi_front'], from: [195, 284], to: [118, 202], s: [1, .1], dur: 170, gap: 280, t0: 170, persp: true, toward: true }] });
