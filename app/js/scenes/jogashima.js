// 城ヶ島（2026-11-26）：城ヶ島の馬の背洞門。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：波の岩場。草は秋も変えない
// 動き（2026-12-01）：岩場に波が寄せては返す（大きな動き）、カモメが飛ぶ、雲が流れる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/jogashima/', ground: { base: 1.02, top: 0.78, hz: 0.46, s: 2, x: 0.2 }, leaves: true, clouds: true, gulls: [30, 70] });
