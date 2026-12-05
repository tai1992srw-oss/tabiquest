// 千葉ポートタワー（2026-12-05、千葉）：千葉ポートタワーと、千葉港。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：港の海を貨物船が真横に進み、タワーのガラスに光が走る。海のきらめき・木のゆれ・カモメ・雲。夜はタワーが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/chibaport/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['kamotsusen_r'], from: [-50, 255], to: [280, 255], s: [1, 1], dur: 3000, gap: 900, t0: 400, day: true, clip: 'water' }] });
