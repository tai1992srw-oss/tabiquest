// 法隆寺（2026-12-11、奈良）：法隆寺の西院伽藍の、五重塔と金堂。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：松がゆれ、砂利の庭を雲の影が流れる。鳩・雲。夕暮れから塔と金堂がやわらかく灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/horyuji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
