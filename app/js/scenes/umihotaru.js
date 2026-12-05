// 海ほたる（2026-12-05、千葉）：東京湾のまん中の海ほたるから見る、海へのびるアクアラインの橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遠くの海を大きな貨物船が真横に進む。東京湾のきらめき・カモメ・雲。夜は橋の街灯がつらなって灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/umihotaru/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['kamotsusen_r'], from: [-40, 182], to: [270, 182], s: [1, 1], dur: 3000, gap: 900, t0: 100, day: true, clip: 'water' }] });
