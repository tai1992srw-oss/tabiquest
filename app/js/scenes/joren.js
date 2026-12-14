// 浄蓮の滝（2026-12-15、静岡）：しだのたれるがけをまっすぐ落ちる浄蓮の滝と、わさび田。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：白い滝がまっすぐ落ちつづける。滝つぼからわさび田のわきへ、川の水が流れてきらめく。秋は木が色づいて葉が舞う。木のゆれ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/joren/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, clouds: true, leaves: true });
