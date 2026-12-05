// 原岡桟橋（2026-12-05、千葉）：原岡海岸の、海へのびる木の桟橋と街灯。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：砂浜に波が寄せる。海のきらめき・カモメ・雲。夕暮れは桟橋の先に夕日、夜は街灯が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/haraoka/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
