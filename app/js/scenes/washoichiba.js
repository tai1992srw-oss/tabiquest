// 和商市場（2026-12-13、北海道）：魚やいくらがならぶ、釧路の和商市場と勝手丼。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：つるした布の旗がゆれ、ガラスのケースと天井の灯りがゆらぐ（屋内なので、時間と天気は変わらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/washoichiba/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, indoor: true, sway: true });
