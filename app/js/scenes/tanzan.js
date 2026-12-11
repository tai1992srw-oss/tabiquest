// 談山神社（2026-12-11、奈良）：談山神社の、もみじにかこまれた木の十三重塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：もみじがゆれる（秋はまっ赤に紅葉、冬は葉を落とす）。石だたみの木もれ日・葉が舞う・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tanzan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
