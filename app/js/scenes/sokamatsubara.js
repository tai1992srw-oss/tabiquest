// 草加松原（2026-12-04、埼玉）：草加松原の松並木と、綾瀬川にかかる矢立橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：綾瀬川の水面がゆらぎ、松がゆれる。遊歩道の木もれ日・鳩・雲。夕暮れから灯籠が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sokamatsubara/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
