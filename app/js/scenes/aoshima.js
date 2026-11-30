// 青島神社（2026-12-01）：砂の道の先に青島の赤い鳥居、両わきに鬼の洗濯板。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：鬼の洗濯板に波が寄せては返す。ビロウ樹のゆれ・海のきらめき・とんび。夕暮れに鳥居の灯りがともる。ビロウ樹は一年じゅう緑
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/aoshima/', ground: { base: 1.02, top: 0.8, hz: 0.55, s: 2, x: 0.26 }, gulls: [38, 70], sway: true, swayAll: true, clouds: true });
