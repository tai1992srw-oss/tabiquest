// 宗像大社（辺津宮）（2026-12-02、福岡）：世界遺産・宗像大社の辺津宮の拝殿と本殿、神宿る森。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：神宿る森が風にゆれ、玉砂利に木もれ日がゆらぐ。しめ縄の紙垂のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/munakata/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true });
