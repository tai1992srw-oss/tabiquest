// 築地場外市場（2026-12-02、東京）：築地場外市場の、小さな店がならぶ細い通り。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ちょうちんとのれんがゆれ、店から湯気が上がる。カモメ・雲。夕方から灯り
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tsukiji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], clouds: true, sway: true, steam: [[40, 236], [192, 238]] });
