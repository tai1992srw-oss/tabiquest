// 札幌市時計台（2026-12-13、北海道）：木にかこまれた、白い板かべと赤い屋根の札幌市時計台。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：にれの木がゆれ、石だたみに木もれ日がゆらぐ（秋は色づいて葉が舞い、冬は雪景色）。夕暮れから時計の文字盤と窓が灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tokeidai/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
