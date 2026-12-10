// 博多駅（2026-12-10、福岡）：筑紫口から見る博多駅の大きな駅ビルと、上の階の新幹線のホーム。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：上の階のホームのガラスの向こうを、新幹線（のぞみ・さくら）が真横に走る。ガラスにいまの空が映り、夜は窓が灯る。木のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hakataeki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['n700'], from: [-160, 180], to: [390, 180], s: [1, 1], dur: 180, gap: 600, t0: 40, clip: true }, { sprites: ['sakura8'], from: [390, 180], to: [-160, 180], s: [1, 1], dur: 180, gap: 600, t0: 430, clip: true }] });
