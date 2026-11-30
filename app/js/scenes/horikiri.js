// 堀切峠（道の駅フェニックス）（2026-12-01）：堀切峠の展望所から、日南海岸と国道220号・道の駅フェニックスを見下ろす。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：鬼の洗濯板に波が寄せては返す。海のきらめき・フェニックスのゆれ・とんび。花は夏だけ咲く
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/horikiri/', ground: { base: 1.02, top: 0.82, hz: 0.5, s: 2, x: 0.24 }, gulls: [50], sway: true, swayAll: true, clouds: true });
