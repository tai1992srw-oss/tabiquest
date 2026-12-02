// 高尾山（山頂）（2026-12-02、東京）：高尾山の山頂から見る山なみと富士山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：山なみを雲の影が流れ、杉ともみじがゆれる。秋はもみじが赤くなって落ち葉が舞う。冬は富士山がまっ白。とんび・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/takao/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, hazeY: 122 });
