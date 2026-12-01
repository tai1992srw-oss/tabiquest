// 建長寺（2026-11-26）：建長寺の三門を正面から。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夕暮れに門の下が灯る、秋の紅葉と落ち葉
// 動き（2026-12-01）：境内の木もれ日の影がゆれる（大きな動き）、木の葉がゆれる、とんびが飛ぶ、雲が流れる、夕暮れに門の下が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kenchoji/', ground: { base: 1.02, top: 0.78, hz: 0.65, s: 2, x: 0.24 }, leaves: true, sway: true, clouds: true, gulls: [30, 60] });
