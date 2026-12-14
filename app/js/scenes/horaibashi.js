// 蓬莱橋（2026-12-15、静岡）：大井川をまっすぐわたる、世界一長い木の歩道橋の蓬莱橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：白さぎが川の上を真横に飛ぶ。大井川の流れがゆらいできらめく。茶畑の丘と橋の板を雲の影が流れる。河原の草のゆれ・雲。晴れた夜は星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/horaibashi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, clouds: true, stars: true, movers: [{ sprites: ['sagi'], from: [-24, 152], to: [252, 152], s: [1, 1], dur: 150, gap: 820, t0: 0, day: true, fr: 3 }, { sprites: ['sagi'], from: [252, 152], to: [-24, 152], s: [1, 1], dur: 150, gap: 820, t0: 410, day: true, fr: 3 }] });
