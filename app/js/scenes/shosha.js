// 書写山圓教寺（2026-12-11、兵庫）：書写山圓教寺の、木の柱にささえられた摩尼殿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：もみじと杉がゆれる（秋は紅葉して葉が舞い、冬は葉を落とす）。石の道に木もれ日がゆらぐ。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shosha/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
