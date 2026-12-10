// 光明寺（長岡京）（2026-12-10、京都）：光明寺の、もみじのトンネルの参道。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：もみじのトンネルがゆれる（秋はまっ赤に紅葉、冬は葉を落とす）。参道の木もれ日がゆらぎ、葉が舞う。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/komyoji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
