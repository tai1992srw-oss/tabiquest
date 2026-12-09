// 伊勢山皇大神宮（2026-12-09、神奈川）：伊勢山皇大神宮の大きな白木の鳥居と石段、神明造りの社殿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：社殿の紙垂が風にゆれる。社の森のゆれ・石だたみの木もれ日・鳩・雲。夕暮れから灯籠と社殿が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/iseyama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
