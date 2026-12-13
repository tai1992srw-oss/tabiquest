// 勝連城跡（2026-12-13、沖縄）：丘の上に石がきが段々にかさなる勝連城跡と、海にうかぶ島。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：丘の草と石がきを雲の影が流れる。帆の船が海を真横に進む。海のきらめき・木のゆれ・海鳥・雲。夜は石がきがやわらかく照らされ、星がまたたく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/katsuren/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, movers: [{ sprites: ['yacht'], from: [-50, 199], to: [120, 199], s: [1, 1], dur: 1800, gap: 5200, t0: 200, day: true, clip: 'water' }, { sprites: ['yacht'], from: [120, 199], to: [-50, 199], s: [1, 1], dur: 1800, gap: 5200, t0: 2800, day: true, clip: 'water' }] });
