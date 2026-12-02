// 靖国神社（2026-12-02、東京）：靖国神社の大きな鉄の鳥居と、参道のイチョウ並木。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：イチョウ並木が風にゆれる（秋は黄葉、冬は葉を落とす）。参道の木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yasukuni/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
