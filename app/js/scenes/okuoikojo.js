// 奥大井湖上駅（2026-12-15、静岡）：みどり色の湖をわたる赤い鉄橋と、森の中の奥大井湖上駅。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：赤い小さな列車が、赤い鉄橋の上を真横にわたる。湖がゆらいで、鉄橋の映りこみがゆれる。秋は山の木が色づいて葉が舞う。とび・雲。晴れた夜は星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/okuoikojo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, stars: true, movers: [{ sprites: ['ikawa'], from: [-60, 180], to: [270, 180], s: [1, 1], dur: 300, gap: 1120, t0: 0, clip: true }, { sprites: ['ikawa'], from: [270, 180], to: [-60, 180], s: [1, 1], dur: 300, gap: 1120, t0: 560, clip: true }] });
