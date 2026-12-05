// 濃溝の滝（亀岩の洞窟）（2026-12-05、千葉）：濃溝の滝の、亀岩の洞くつと、水面に映るハートの形の光。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：洞くつの奥の滝が流れ落ち、水面がゆらいでハートの形の光がゆれる。木とシダのゆれ・岩の木もれ日・とびが空をまう・雲。秋は葉が舞う
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nomizo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
