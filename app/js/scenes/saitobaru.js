// 西都原古墳群（2026-12-01）：草原に古墳がならぶ西都原古墳群。春は桜と菜の花。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：草原と古墳の上を雲の影が流れる。木と生けがきのゆれ・雲・とんび。桜は春だけ咲く
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/saitobaru/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 72], sway: true, swayAll: true, clouds: true });
