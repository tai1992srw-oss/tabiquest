// 新横浜のラーメンの博物館（2026-12-09、神奈川）：新横浜のラーメンの博物館の中の、昭和の夕暮れの町なみ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：赤いのれんとつるした旗がゆれ、店から湯気が上がる。街灯と窓の灯りがゆらぐ（屋内なので、時間と天気は変わらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ramen/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, indoor: true, steam: [[48, 238], [205, 245]] });
