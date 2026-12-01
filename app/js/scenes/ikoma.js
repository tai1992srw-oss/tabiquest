// 生駒高原（2026-12-01）：生駒高原の花畑と霧島の山なみ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春はポピー、秋はコスモスの花畑（咲く季節だけ）。花畑の上を雲の影が流れ、畑と木が風にゆれる。雲・とんび
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ikoma/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true });
