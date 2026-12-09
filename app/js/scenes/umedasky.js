// 梅田スカイビル（空中庭園）（2026-12-10、大阪）：梅田スカイビルの、上でつながった2つの塔と空中庭園。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ガラスの塔を雲の影が流れ、夜は窓と空中庭園の輪が灯る。庭の小川がゆらぎ、木がゆれる。空港へ向かう飛行機・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/umedasky/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, planes: [14, 50] });
