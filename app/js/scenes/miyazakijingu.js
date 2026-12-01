// 宮崎神宮（2026-12-01）：神宮の森にかこまれた宮崎神宮の社殿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：雲の影が社殿と参道をゆっくり流れる。神宮の森のゆれ・鳩が飛ぶ。夕暮れに軒の灯りがともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/miyazakijingu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true });
