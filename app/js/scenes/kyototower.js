// 京都タワー（2026-12-10、京都）：京都駅の前に立つ、ろうそくのような白い京都タワー。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：市バスが駅前の通りを真横に走る。夜はタワーが白く灯る。街路樹のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kyototower/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['kyotobus'], from: [-40, 289], to: [268, 289], s: [1, 1], dur: 330, gap: 700, t0: 0 }, { sprites: ['kyotobus'], from: [268, 289], to: [-40, 289], s: [1, 1], dur: 330, gap: 700, t0: 515 }] });
