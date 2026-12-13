// 斎場御嶽（2026-12-13、沖縄）：2つの大きな岩が寄りかかる、斎場御嶽の三庫理。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：しずかな森の道に木もれ日がゆらぐ。木とつるが風にゆれる。白い大きなチョウがゆっくり真横に飛ぶ。雲。夜は星明かりだけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sefa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['ogomadara'], from: [-20, 240], to: [248, 240], s: [1, 1], dur: 1200, gap: 4000, t0: 100, day: true, fr: 5 }, { sprites: ['ogomadara'], from: [248, 240], to: [-20, 240], s: [1, 1], dur: 1200, gap: 4000, t0: 2100, day: true, fr: 5 }] });
