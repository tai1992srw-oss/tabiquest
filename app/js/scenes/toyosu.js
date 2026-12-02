// 豊洲市場（2026-12-02、東京）：豊洲市場の屋上から見る運河と、晴海・月島の高いビル。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：屋形船が運河を真横に横切る。水面のゆらぎ・カモメ・木のゆれ・雲。夜はむこう岸の夜景がまたたく。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/toyosu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, boat: true, boatDay: true, planes: [14, 50] });
