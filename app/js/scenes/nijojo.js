// 二条城（2026-12-10、京都）：二条城の東大手門と隅櫓、石垣と外堀。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：堀の水面がゆらいで石垣の映りこみがゆれ、きらめく。松のゆれ・鳩・雲。夕暮れから門と櫓がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nijojo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
