// 大阪天満宮（天神橋筋商店街）（2026-12-10、大阪）：大阪天満宮の朱色の表大門と、方位の干支の円盤。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：門の赤いちょうちんがゆれて夕暮れから灯る。まわりの木のゆれ（冬は梅が咲く）・木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tenmangu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
