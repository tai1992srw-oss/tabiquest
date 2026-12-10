// 八坂の塔（法観寺）（2026-12-10、京都）：石だたみの坂の上に立つ、八坂の塔（法観寺の五重塔）。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：のれんがゆれ、夕暮れから町家の灯りと塔のライトアップ。木のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yasakanoto/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
