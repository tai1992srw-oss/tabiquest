// 東福寺（通天橋）（2026-12-10、京都）：臥雲橋から見る、もみじの谷にかかる東福寺の通天橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：もみじの谷がゆれる（秋はまっ赤に紅葉、冬は葉を落とす）。谷を雲の影が流れ、葉が舞う。とび・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tofukuji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
