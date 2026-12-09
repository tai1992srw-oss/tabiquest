// 心斎橋・アメリカ村（2026-12-10、大阪）：アメリカ村の、カラフルな店と三角公園、ビルの上の自由の女神。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：店先につるした服がゆれる。夕暮れから看板が灯る。街路樹のゆれ・木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shinsaibashi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
