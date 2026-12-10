// 永観堂（禅林寺）（2026-12-10、京都）：永観堂の、もみじの山の上の多宝塔と放生池。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の水面がゆらぎ、映りこみがゆれる。もみじがゆれて（秋はまっ赤に紅葉）葉が舞う。鳩・雲。夜はもみじのライトアップ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/eikando/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
