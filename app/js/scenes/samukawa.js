// 寒川神社（2026-12-09、神奈川）：寒川神社の大きな神門と、門のむこうの御社殿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：神門の紙垂が風にゆれる。社の森のゆれ・参道の木もれ日・鳩・雲。夕暮れから灯籠と神門が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/samukawa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
