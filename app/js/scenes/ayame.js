// 水郷佐原あやめパーク（2026-12-05、千葉）：水郷のあやめパークの、花しょうぶの田と水路、太鼓橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：柳と花しょうぶの葉が風にゆれ、水路の水面がゆらぐ。鳩・雲。夏（6月）は花しょうぶが咲く。柳は秋に黄ばみ、冬は葉を落とす
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ayame/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
