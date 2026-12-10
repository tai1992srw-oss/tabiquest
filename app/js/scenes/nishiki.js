// 錦市場（2026-12-10、京都）：錦市場の、色ガラスの屋根の下の細い市場の通り。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：つるした旗と布がゆれ、焼き物の店から湯気が上がる。灯りがゆらぐ（屋根の下なので、時間と天気は変わらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nishiki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, indoor: true, sway: true, steam: [[40, 236]] });
