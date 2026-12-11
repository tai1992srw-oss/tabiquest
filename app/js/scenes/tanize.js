// 谷瀬の吊り橋（2026-12-11、奈良）：十津川の谷にかかる、長い谷瀬の吊り橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：十津川の流れがゆらぎ、きらめく。山の森がゆれ、谷を雲の影が流れる。秋は山が色づく。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tanize/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
