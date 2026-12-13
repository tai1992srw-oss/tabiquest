// 藻岩山（山頂展望台）（2026-12-13、北海道）：藻岩山の山頂の「幸せの鐘」と、見下ろす札幌の街。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は街の灯りが星のようにまたたく。昼は街を雲の影が流れる。山の木のゆれ（秋は色づく）・とびが空をまう・雲。冬は雪景色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/moiwayama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
