// 熱田神宮（2026-12-15、愛知）：深い森にかこまれた、白木づくりの熱田神宮の本宮と大きな楠。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：境内にくらす長い尾のにわとりが、玉砂利を真横に歩く。木もれ日がゆらぎ、森と紙垂が風にゆれる。雲。夕暮れから木の灯籠が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/atsuta/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, clouds: true, movers: [{ sprites: ['niwatori'], from: [-50, 331], to: [280, 331], s: [1, 1], dur: 1500, gap: 4000, t0: 300, day: true, fr: 9 }, { sprites: ['niwatori'], from: [280, 331], to: [-50, 331], s: [1, 1], dur: 1500, gap: 4000, t0: 2300, day: true, fr: 9 }] });
