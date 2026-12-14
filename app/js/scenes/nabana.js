// 長島の花と光の庭（2026-12-15、三重）：池のほとりの2つの白いチャペルと、広い花畑。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は花畑いちめんがイルミネーションになり、光の川がまたたく。春はチューリップ、秋はコスモスとダリアが咲く。池の水面のゆらぎ・木のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nabana/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
