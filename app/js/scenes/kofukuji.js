// 洪福寺松原商店街（2026-12-09、神奈川）：洪福寺松原商店街の、三角の旗がつらなる道と、ならぶ店。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：三角の旗とのぼり・のれんが風にゆれる。道の木もれ日・鳩・雲。夕暮れから店が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kofukuji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
