// 瀧原宮（2026-12-15、三重）：杉の大木の参道と、白木の鳥居の瀧原宮。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：参道わきの小川がさらさら流れる。木の間からの光と、玉砂利の木もれ日がゆらぐ。杉の森のゆれ・とび・雲。静かな森のお宮
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/takihara/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.06 }, gulls: [40, 70], sway: true, clouds: true });
