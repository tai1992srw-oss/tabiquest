// 道明寺天満宮（2026-12-10、大阪）：道明寺天満宮の石の鳥居と本殿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：本殿のしめなわの紙垂が風にゆれる。境内の木のゆれ・木もれ日・鳩・雲。夕暮れから石灯ろうが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/domyoji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
