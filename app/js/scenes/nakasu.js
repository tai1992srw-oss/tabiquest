// 中洲の屋台（2026-12-02、福岡）：那珂川ぞいの中洲の歩道。夜は屋台がならび、ネオンが川に映る。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は屋台がならんで湯気が上がり、看板がまたたいて、川に映るネオンがゆらぐ。川面のゆらぎ・街路樹のゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nakasu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40], sway: true, clouds: true, steam: [[190, 222], [213, 226], [167, 228]], steamNight: true });
