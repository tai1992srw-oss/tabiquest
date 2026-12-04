// 嵐山渓谷（2026-12-05、埼玉）：嵐山渓谷の槻川と岩畳、両岸の木々。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：槻川の水面がゆらぐ。渓谷の木がゆれ、秋はもみじが赤くなって葉が舞う。岩畳の木もれ日・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ranzan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
