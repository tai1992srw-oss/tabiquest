// 城ヶ崎海岸（門脇吊橋）（2026-12-15、静岡）：黒い溶岩のがけのあいだにかかる、城ヶ崎海岸の門脇つり橋と灯台。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：入り江の岩に波がくだけて白いあわになる。貨物船が沖を真横に進む。海がゆらいできらめく。松のゆれ・とび・雲。夜は灯台の灯りがともり、晴れた夜は星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/jogasaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, leaves: true, stars: true, movers: [{ sprites: ['kamotsusen_r'], from: [30, 201], to: [220, 201], s: [1, 1], dur: 560, gap: 1840, t0: 0, day: true, clip: 'water' }, { sprites: ['kamotsusen_r'], from: [220, 201], to: [30, 201], s: [1, 1], dur: 560, gap: 1840, t0: 920, day: true, clip: 'water' }] });
