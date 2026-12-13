// 美浜アメリカンビレッジ（2026-12-13、沖縄）：色とりどりの建物がならぶ、海ぞいの美浜アメリカンビレッジ。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：色とりどりの三角の旗とヤシが風にゆれる。帆の船が海を真横に進む。砂浜に波が寄せる。海鳥・雲。夕暮れから電球のかざりと窓がいっせいに灯って、海に映る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/mihama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['yacht'], from: [-50, 240], to: [280, 240], s: [1, 1], dur: 1500, gap: 4600, t0: 200, day: true, clip: 'water' }, { sprites: ['yacht'], from: [280, 240], to: [-50, 240], s: [1, 1], dur: 1500, gap: 4600, t0: 2500, day: true, clip: 'water' }] });
