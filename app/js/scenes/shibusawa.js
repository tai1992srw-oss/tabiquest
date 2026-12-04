// 渋沢栄一の生家「中の家」（2026-12-05、埼玉）：渋沢栄一の生家「中の家」の大きな養蚕農家の主屋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：二階のガラス窓に雲の影が流れ、夜は障子と窓が灯る。庭木と松のゆれ・前庭の木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shibusawa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
