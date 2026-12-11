// 十津川温泉（2026-12-11、奈良）：十津川温泉の足湯と、エメラルド色の湖。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：足湯から湯気が立ちのぼる。湖の水面がゆらぎ、きらめく。山の森がゆれる。とびが空をまう・雲。夜は対岸の宿の窓が湖に映る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/totsukawa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, steam: [[34, 258], [52, 260]] });
