// 宗谷岬（2026-12-13、北海道）：日本のいちばん北の、宗谷岬の三角の碑。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：船が沖を真横に進む。岩に波が寄せ、海がゆらいできらめく。広場を雲の影が流れる・カモメ・雲。夕暮れから碑が灯る。夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/soyamisaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['kamotsusen_r'], from: [-50, 197], to: [280, 197], s: [1, 1], dur: 2400, gap: 6600, t0: 200, day: true, clip: 'water' }, { sprites: ['kamotsusen_r'], from: [280, 197], to: [-50, 197], s: [1, 1], dur: 2400, gap: 6600, t0: 3500, day: true, clip: 'water' }] });
