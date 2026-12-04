// 巾着田（2026-12-04、埼玉）：巾着田の高麗川と、あいあい橋、遠くの日和田山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：高麗川が流れ、川ぞいの木がゆれる。遠くの山はかすむ。とびが空をまう・雲。秋は曼珠沙華が咲く
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kinchakuda/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, hazeY: 136 });
