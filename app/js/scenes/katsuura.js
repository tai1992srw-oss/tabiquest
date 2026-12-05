// 勝浦朝市（2026-12-05、千葉）：勝浦朝市の、パラソルの下に魚や野菜の店がならぶ通り。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：パラソルが風にゆれ、通りを雲の影が流れる。木のゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/katsuura/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
