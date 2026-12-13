// 大通公園（2026-12-13、北海道）：大通公園の噴水と花だん、さっぽろテレビ塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：噴水の水がゆらぐ。春（5月）はライラック、夏は花だんの花が咲く。冬の夜はイルミネーションがまたたく。木のゆれ（秋は色づく）・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/odorikoen/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
