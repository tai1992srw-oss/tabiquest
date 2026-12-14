// 堂ヶ島（天窓洞）（2026-12-15、静岡）：天井の大きな穴から光がさしこむ、堂ヶ島の天窓洞。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遊覧船が洞くつの中を真横に進む。光のあたった青い水がゆらいできらめく。天井の穴のふちの木とつるがゆれる。穴の上を雲が流れる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/dogashima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['yuransen_l'], from: [-50, 309], to: [280, 309], s: [1, 1], dur: 520, gap: 1560, t0: 60, day: true, clip: 'water' }, { sprites: ['yuransen_l'], from: [280, 309], to: [-50, 309], s: [1, 1], dur: 520, gap: 1560, t0: 840, day: true, clip: 'water' }] });
