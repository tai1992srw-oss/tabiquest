// 八坂神社（2026-12-10、京都）：四条通の東のはしに立つ、八坂神社の朱色の西楼門。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：軒のちょうちんがゆれて夕暮れから灯る。木のゆれ・鳩・雲。夜は楼門がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yasakajinja/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
