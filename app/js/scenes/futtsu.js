// 富津岬（展望塔）（2026-12-05、千葉）：富津岬の、五葉松の形の白い展望塔と、東京湾。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遠くの海を大きな貨物船が真横に進む。砂浜に寄せる波・海のきらめき・松林のゆれ・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/futtsu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['kamotsusen_r'], from: [110, 244], to: [250, 244], s: [1, 1], dur: 2600, gap: 1200, t0: 200, day: true, clip: 'water' }] });
