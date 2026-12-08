// 青雲橋（道の駅青雲橋）（2026-12-08、宮崎）：道の駅から見る、深い谷にかかる白いアーチの青雲橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：朝と昼は、谷に白い霧がただよう（こさがゆっくり変わる）。谷底の川が流れ、森と手前の木がゆれる。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/seiunkyo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, haze: { times: ['morning', 'day'], per: 260, lo: .35, hi: 1 } });
