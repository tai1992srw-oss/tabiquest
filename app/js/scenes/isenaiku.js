// 伊勢神宮 内宮（2026-12-15、三重）：五十鈴川の岸から横に見る、内宮の白木の宇治橋と鳥居。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：五十鈴川の水面がゆらいで、橋の映りこみがゆれる。神宮の森のゆれ（秋はもみじが色づく）・岸の木もれ日・とびが空をまう・雲。静かな川べ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/isenaiku/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
