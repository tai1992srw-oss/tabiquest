// 摩耶山（掬星台）（2026-12-11、兵庫）：摩耶山の掬星台から見下ろす、神戸の街と港。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は街の灯りが星のようにまたたく。昼は街を雲の影が流れる。松のゆれ・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/maya/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
