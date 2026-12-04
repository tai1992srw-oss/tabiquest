// 所沢の屋根つき球場（2026-12-05、埼玉）：所沢の山の中の屋根つき球場。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ドームの屋根を雲の影が流れ、夜は灯りがまたたく。木のゆれ（秋は色づく）・歩道の木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/dome/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
