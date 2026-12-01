// 円覚寺（2026-11-26）：石段の上の山門を木立の中から見上げる。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夕暮れに門の下が灯る、秋の紅葉と落ち葉
// 動き（2026-12-01）：石段の木もれ日の影がゆれる（大きな動き）、もみじと杉の葉がゆれる、とんびが飛ぶ、雲が流れる、夕暮れに門の下が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/engakuji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.2 }, leaves: true, sway: true, clouds: true, gulls: [40, 62] });
