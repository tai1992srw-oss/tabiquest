// 箕面大滝（2026-12-10、大阪）：箕面大滝と滝つぼ、まわりのもみじの山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：大滝の白い水が流れ落ち、滝つぼがゆらぐ。もみじと杉のゆれ（秋は紅葉）・木もれ日・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/minoo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
