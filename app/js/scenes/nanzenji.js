// 南禅寺（2026-12-10、京都）：南禅寺の、れんがのアーチがならぶ水路閣。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：もみじと松がゆれる（秋は紅葉）。アーチの下の道に木もれ日がゆらぐ。鳩・雲。夕暮れからアーチが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nanzenji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
