// 鬼ヶ城（2026-12-15、三重）：波と風がけずった大きな岩のくぼみの鬼ヶ城と、熊野の海。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：岩に波がくだけてしぶきが上がる。漁船が沖を真横に進む。海のきらめき・がけの松のゆれ・カモメ・雲。夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/onigajo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['gyosen'], from: [-50, 246], to: [280, 246], s: [1, 1], dur: 2200, gap: 6200, t0: 200, day: true, clip: 'water' }, { sprites: ['gyosen'], from: [280, 246], to: [-50, 246], s: [1, 1], dur: 2200, gap: 6200, t0: 3300, day: true, clip: 'water' }] });
