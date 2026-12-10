// 平安神宮（2026-12-10、京都）：平安神宮の、朱と緑の大極殿と左右の楼。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：砂利の広場を雲の影が流れる。木のゆれ・鳩・雲。夕暮れから大極殿と回廊がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/heianjingu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
