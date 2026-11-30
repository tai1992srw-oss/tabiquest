// 天岩戸神社（2026-12-01）：天岩戸神社の天安河原。積み石の並ぶ大きな洞くつと、手前の岩戸川。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：岩戸川がたえず流れる。木の葉のゆれ。秋は色づいて落ち葉。夜は洞くつの灯籠がともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/amanoiwato/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.26 }, leaves: true, sway: true, swayAll: true });
