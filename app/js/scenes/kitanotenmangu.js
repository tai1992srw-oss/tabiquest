// 北野天満宮（2026-12-10、京都）：北野天満宮の三光門と、梅の木と牛の像。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：梅の木がゆれる（2月ごろは梅が咲く）。石灯籠が夕暮れから灯る。参道の木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kitanotenmangu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
