// 成田山新勝寺（2026-12-05、千葉）：成田山新勝寺の大本堂と三重塔、香炉。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：香炉からお線香のけむりが立ちのぼる。松ともみじがゆれ（秋はもみじが赤くなって葉が舞う）、石だたみに木もれ日がゆらぐ。鳩・雲。夕暮れから大本堂と塔が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/naritasan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true, smoke: [[112, 246]], smokeCol: '118,116,126' });
