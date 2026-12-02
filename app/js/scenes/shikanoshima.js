// 志賀島（金印公園）（2026-12-02、福岡）：志賀島の金印公園。金印の記念碑と、博多湾と能古島。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：金印がきらりと光る。フェリーが博多湾を真横に横切る。水面のゆらぎ・松のゆれ・とんび・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shikanoshima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, boat: true, boatDay: true });
