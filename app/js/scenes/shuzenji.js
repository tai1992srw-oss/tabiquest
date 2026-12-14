// 修善寺温泉（2026-12-15、静岡）：桂川の中の独鈷の湯と、赤い橋、竹の林の修善寺温泉。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：独鈷の湯から湯気が上がる。桂川の流れがきらめく。竹とかえでのゆれ（秋は真っ赤に色づいて葉が舞う）・石だたみの木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shuzenji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true, leaves: true, fume: [[100, 198]] });
