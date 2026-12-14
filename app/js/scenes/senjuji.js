// 高田本山専修寺（2026-12-15、三重）：大きな屋根の御影堂と如来堂がならぶ、専修寺の境内。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：お線香のけむりが立ちのぼる。夏は蓮の花が咲き、葉が風にゆれる。松のゆれ・境内を流れる雲の影・鳩・雲。夕暮れから御堂の灯りがともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/senjuji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: -0.2 }, gulls: [52, 84], sway: true, clouds: true, smoke: [[147, 228], [150, 227], [153, 228], [147, 228]] });
