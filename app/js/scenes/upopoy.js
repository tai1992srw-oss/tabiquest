// ウポポイ（民族共生象徴空間）（2026-12-13、北海道）：ウポポイの、かやぶきのチセ（アイヌの家）とポロト湖。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ポロト湖の水面がゆらいできらめく。丘の森のゆれ（秋は色づいて葉が舞う）・草地を雲の影が流れる・とび・雲。夕暮れからチセの窓に灯りがともる。冬は湖がこおって雪景色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/upopoy/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
