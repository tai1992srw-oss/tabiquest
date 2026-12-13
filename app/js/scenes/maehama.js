// 与那覇前浜（2026-12-13、沖縄）：まっ白な砂浜がどこまでもつづく、宮古島の与那覇前浜。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：白い砂浜に波が寄せてはかえす。帆の船が青い海を真横に進む。アダンのゆれ・海鳥・雲。夜は橋の灯りと満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/maehama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, movers: [{ sprites: ['yacht'], from: [-50, 198], to: [280, 198], s: [1, 1], dur: 1800, gap: 5200, t0: 200, day: true, clip: 'water' }, { sprites: ['yacht'], from: [280, 198], to: [-50, 198], s: [1, 1], dur: 1800, gap: 5200, t0: 2800, day: true, clip: 'water' }] });
