// 牛島の藤（2026-12-05、埼玉）：牛島の藤の大きな藤棚と古い幹、池。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春は藤が咲いて花びらが舞う。池の水面のゆらぎ・藤棚の葉のゆれ（冬は枝）・木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ushijima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#c9a6e4', '#e2cdf2', '#a985cf'], n: 14, x: [0, 210], y: 120 } });
