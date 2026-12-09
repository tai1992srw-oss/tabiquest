// 新大阪駅（2026-12-10、大阪）：新大阪駅のガラスの駅舎と、まわりのビル。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：駅のホームのガラスの向こうを新幹線が真横に走りぬける。ガラスを雲の影が流れ、夜は窓が灯る。木のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shinosaka/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['n700'], from: [-160, 207], to: [390, 207], s: [1, 1], dur: 300, gap: 900, t0: 100, clip: true }, { sprites: ['n700'], from: [390, 207], to: [-160, 207], s: [1, 1], dur: 300, gap: 900, t0: 700, clip: true }] });
