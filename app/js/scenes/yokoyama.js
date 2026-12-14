// 横山展望台（英虞湾）（2026-12-15、三重）：横山展望台から見下ろす、島と真珠いかだの英虞湾。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：雲の影が、湾と島々の上を流れる。海がゆらいできらめく。下の森のゆれ・とびが空をまう・雲。夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yokoyama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true });
