// 思い出横丁（2026-12-02、東京）：新宿の思い出横丁の、焼き鳥の小さな店がならぶ路地。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：焼き鳥のけむりが立ちのぼり、赤ちょうちんとのれんがゆれる。夕方から灯る。鳩
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/omoide/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], clouds: true, sway: true, smoke: [[70, 245], [160, 245]], smokeCol: '150,146,150' });
