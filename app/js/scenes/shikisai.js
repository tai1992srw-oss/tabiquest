// 美瑛の丘の花畑（2026-12-13、北海道）：美瑛の丘に花の帯がつづく、広い花畑。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夏と秋は、色とりどりの花の帯が丘いちめんに咲いて風にゆれる。丘を雲の影が流れる。とびが空をまう・雲。冬はまっ白な雪の丘。夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shikisai/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, hazeY: 158 });
