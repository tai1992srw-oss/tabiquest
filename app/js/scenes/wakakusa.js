// 若草山（山頂）（2026-12-11、奈良）：若草山の山頂から見下ろす、大仏殿の屋根と奈良の街。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：しかが芝生の上を真横に歩いていく。芝生（冬は枯れ色）と街を雲の影が流れる。夜は奈良の街の灯りがまたたく。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/wakakusa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['shika_walk'], from: [-34, 318], to: [262, 318], s: [1, 1], dur: 1400, gap: 4000, t0: 0, day: true, fr: 6 }, { sprites: ['shika_walk'], from: [262, 318], to: [-34, 318], s: [1, 1], dur: 1400, gap: 4000, t0: 2000, day: true, fr: 6 }] });
