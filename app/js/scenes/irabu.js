// 伊良部大橋（2026-12-13、沖縄）：青い海の上をゆるやかにのびる、伊良部大橋。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：船が橋の前の海を真横に進む。なぎさに波が寄せ、青い海がゆらいできらめく。海べの草のゆれ・海鳥・雲。夜は橋の灯りがならび、星がまたたく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/irabu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, movers: [{ sprites: ['yuransen'], from: [-50, 205], to: [280, 205], s: [1, 1], dur: 1700, gap: 4800, t0: 200, day: true, clip: 'water' }, { sprites: ['yuransen'], from: [280, 205], to: [-50, 205], s: [1, 1], dur: 1700, gap: 4800, t0: 2600, day: true, clip: 'water' }] });
