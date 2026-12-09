// あべのハルカス（2026-12-10、大阪）：天王寺の駅前から見上げる、段々のガラスのあべのハルカス。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：阪堺電車の路面電車が通りを真横に走る。ガラスを雲の影が流れ、夜は窓がまたたく。街路樹のゆれ・鳩・雲・飛行機
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/harukas/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, planes: [14, 50], movers: [{ sprites: ['hankai'], from: [-30, 331], to: [258, 331], s: [1, 1], dur: 260, gap: 700, t0: 0 }, { sprites: ['hankai'], from: [258, 331], to: [-30, 331], s: [1, 1], dur: 260, gap: 700, t0: 480 }] });
