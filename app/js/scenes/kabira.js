// 川平湾（2026-12-13、沖縄）：白い砂浜とエメラルドの海、小さな島がならぶ川平湾。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：グラスボートが湾を真横に進む。明るい青の海がゆらいできらめく。ヤシと木のゆれ・地面の木もれ日・海鳥・雲。晴れた夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kabira/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, hazeY: 126, movers: [{ sprites: ['gurabo'], from: [-50, 168], to: [280, 168], s: [1, 1], dur: 1300, gap: 3600, t0: 430, day: true, clip: 'water' }, { sprites: ['gurabo'], from: [280, 168], to: [-50, 168], s: [1, 1], dur: 1300, gap: 3600, t0: 2230, day: true, clip: 'water' }] });
