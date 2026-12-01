// 鶴岡八幡宮（2026-11-26）：舞殿・大石段・本宮を正面から。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夕暮れに舞殿と本宮の中が灯る、秋の落ち葉
// 動き（2026-12-01）：鳩の群れが飛ぶ（大きな動き）、参道の木もれ日の影と木の葉がゆれる、雲が流れる、夕暮れに舞殿と本宮が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tsurugaoka/', ground: { base: 1.02, top: 0.78, hz: 0.6, s: 2, x: 0.24 }, leaves: true, sway: true, clouds: true, gulls: [28, 40, 52, 64, 76] });
