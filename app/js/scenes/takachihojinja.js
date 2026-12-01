// 高千穂神社（2026-12-01）：杉の大木にかこまれた高千穂神社の社殿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：杉の木もれ日が参道でゆらぐ。夕暮れ・夜は灯籠の灯りがゆらぐ。葉のゆれ。秋は落ち葉
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/takachihojinja/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, leaves: true, sway: true, swayAll: true });
