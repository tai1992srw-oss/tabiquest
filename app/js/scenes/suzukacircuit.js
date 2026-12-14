// 鈴鹿の国際レースコース（2026-12-15、三重）：長い直線コースとピットの建物、うしろに白い観覧車。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：青と赤のレーシングカーが、直線コースを真横に走りぬける。旗が風にゆれる。木のゆれ・とび・雲。夜はコースの照明と観覧車が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/suzukacircuit/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['racecar'], from: [-90, 268], to: [320, 268], s: [1, 1], dur: 75, gap: 280, t0: 130, day: true }, { sprites: ['racecar2'], from: [-90, 280], to: [320, 280], s: [1, 1], dur: 70, gap: 280, t0: 40, day: true }] });
