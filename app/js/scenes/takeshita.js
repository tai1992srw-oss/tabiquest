// 竹下通り（原宿）（2026-12-02、東京）：原宿の竹下通りの入口のアーチと、パステルの店。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：旗・のぼり・風船がゆれる。夕方から店の灯り。木のゆれ・鳩・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/takeshita/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
