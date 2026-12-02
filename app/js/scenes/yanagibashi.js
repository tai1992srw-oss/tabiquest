// 柳橋連合市場（2026-12-02、福岡）：「博多の台所」柳橋連合市場の、魚屋のならぶ通り。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：三角の旗とのぼりがゆれ、大なべから湯気が上がる。魚の氷がきらめく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yanagibashi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, steam: [[40, 198], [46, 200]] });
