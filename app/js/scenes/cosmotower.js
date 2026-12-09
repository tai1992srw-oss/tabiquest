// さきしまコスモタワー展望台（2026-12-10、大阪）：さきしまコスモタワーの展望台から見る、大阪湾と港の街。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：大阪湾を貨物船が真横に進む。海のきらめき・街を雲の影が流れる・まどの外を雲が流れる・空港へ向かう飛行機・カモメ。夜は港の街が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/cosmotower/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, planes: [14, 60], movers: [{ sprites: ['kamotsusen_r'], from: [-40, 215], to: [270, 215], s: [1, 1], dur: 3000, gap: 900, t0: 0, day: true, clip: 'water' }, { sprites: ['kamotsusen_r'], from: [270, 215], to: [-40, 215], s: [1, 1], dur: 3000, gap: 900, t0: 1950, day: true, clip: 'water' }] });
