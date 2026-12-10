// 清水寺（2026-12-10、京都）：奥の院から見る、清水の舞台と本堂、もみじの谷。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：もみじの谷が風にゆれる（秋は紅葉、冬は葉を落とす）。谷を雲の影が流れ、とびが空をまう・雲。夕暮れから本堂と舞台がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kiyomizu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
