// 本牧山頂公園（2026-12-09、神奈川）：本牧山頂公園の丘から見る、横浜の港とベイブリッジ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遠くの海を貨物船が真横に進む。海のきらめき・木のゆれ（春は桜が咲いて花びらが舞う）・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/honmoku/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, movers: [{ sprites: ['kamotsusen_r'], from: [-40, 210], to: [270, 210], s: [1, 1], dur: 3000, gap: 900, t0: 200, day: true, clip: 'water' }] });
