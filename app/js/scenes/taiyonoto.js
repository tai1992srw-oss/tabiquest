// 太陽の塔（万博記念公園）（2026-12-10、大阪）：万博記念公園の太陽の塔（金色の顔・白い体・赤いすじ）。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夕暮れから黄金の顔の目が光る。公園の木のゆれ・芝生と広場を雲の影が流れる・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/taiyonoto/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
