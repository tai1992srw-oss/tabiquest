// 古代蓮の里（2026-12-04、埼玉）：古代蓮の里の蓮池と、展望タワー。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：蓮の葉が風にゆれ、蓮池の水がゆらぐ。奥の木のゆれ・鳩・雲。夏は古代蓮の花が咲く
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kodaihasu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
