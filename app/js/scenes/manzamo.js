// 万座毛（2026-12-13、沖縄）：象の鼻の形をした、万座毛のがけと青い海。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：がけの下に波が寄せ、海がゆらいできらめく。遊覧船が沖を真横に進む。草地を雲の影が流れる。アダンのゆれ・海鳥・雲。晴れた夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/manzamo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, movers: [{ sprites: ['yuransen'], from: [-50, 148], to: [280, 148], s: [1, 1], dur: 2200, gap: 6200, t0: 200, day: true, clip: 'water' }, { sprites: ['yuransen'], from: [280, 148], to: [-50, 148], s: [1, 1], dur: 2200, gap: 6200, t0: 3300, day: true, clip: 'water' }] });
