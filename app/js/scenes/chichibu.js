// 秩父神社（2026-11-26）：極彩色の彫刻のある社殿を正面から。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置）
// 動き：夕暮れに入口の中が灯る、夜は灯りのついた絵、秋の落ち葉。彫刻の緑は秋も変えない（data.json の kinds）
// 動き（2026-12-01）：参道の木もれ日の影がゆれる（大きな動き）、杉と木の葉がゆれる、鳩が飛ぶ、雲が流れる、夕暮れに入口が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/chichibu/', ground: { base: 1.02, top: .74, hz: .62, s: 2, x: .24 }, leaves: true, sway: true, swayAll: true, clouds: true, gulls: [30, 60] });
