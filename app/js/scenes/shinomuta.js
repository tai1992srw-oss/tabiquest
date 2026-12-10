// 新大牟田駅（2026-12-10、福岡）：新大牟田駅の白い波のもようのかべと、上の階の新幹線のホーム、うしろの山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：上の階のホームのガラスの向こうを、九州新幹線が真横に走る。ガラスにいまの空が映り、夜は窓が灯る。植えこみと木のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shinomuta/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['sakura8'], from: [-160, 196], to: [390, 196], s: [1, 1], dur: 180, gap: 600, t0: 40, clip: true }, { sprites: ['tsubame800'], from: [390, 196], to: [-160, 196], s: [1, 1], dur: 180, gap: 600, t0: 430, clip: true }] });
