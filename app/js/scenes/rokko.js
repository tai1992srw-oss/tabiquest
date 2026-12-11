// 六甲ガーデンテラス（2026-12-11、兵庫）：六甲山の上の、石の館と、見下ろす神戸の街と大阪湾。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：街と湾を雲の影が流れる。夜は街の灯りがまたたく。山の木のゆれ・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/rokko/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
