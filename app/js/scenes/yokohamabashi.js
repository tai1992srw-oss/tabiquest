// 横浜橋通商店街（2026-12-09、神奈川）：横浜橋通商店街のアーケードと、ならぶ八百屋・魚屋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：つるした赤い幕とのぼりがゆれ、ちょうちんの灯りがゆらぐ。ガラスの屋根ごしに雲が流れる。鳩
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yokohamabashi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
