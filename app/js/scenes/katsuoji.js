// 勝尾寺（2026-12-10、大阪）：勝尾寺の朱色の本堂へのぼる石段と、ならんだ小さなだるま、池。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の水面がゆらいできらめく。もみじがゆれ（秋は紅葉）、葉が舞う。木もれ日・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/katsuoji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
