// 首里金城町石畳道（2026-12-13、沖縄）：琉球石灰岩の石がきにはさまれた、首里金城町の石だたみ道。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：石だたみに木もれ日がゆらぐ。木とブーゲンビリアが風にゆれる。白い大きなチョウが真横に飛ぶ。雲。夕暮れから街灯が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kinjo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['ogomadara'], from: [-20, 178], to: [248, 178], s: [1, 1], dur: 900, gap: 2800, t0: 100, day: true, fr: 5 }, { sprites: ['ogomadara'], from: [248, 178], to: [-20, 178], s: [1, 1], dur: 900, gap: 2800, t0: 1500, day: true, fr: 5 }] });
