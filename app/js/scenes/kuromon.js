// 黒門市場（2026-12-10、大阪）：黒門市場の、魚屋と果物屋がならぶアーケード。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：つるした布の旗がゆれ、焼き台から湯気が上がる。灯りがゆらぐ（屋根の下なので、時間と天気は変わらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kuromon/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, indoor: true, steam: [[203, 250]] });
