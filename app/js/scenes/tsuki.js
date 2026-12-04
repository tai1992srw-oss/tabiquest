// 調神社（2026-12-04、埼玉）：調神社の拝殿と、狛犬のかわりのうさぎの像。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：鈴がゆれ、うさぎの手水の水がゆらぐ。大きな木のゆれ・石だたみの木もれ日・鳩・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tsuki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
