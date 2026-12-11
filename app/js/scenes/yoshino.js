// 吉野山（金峯山寺）（2026-12-11、奈良）：吉野山の尾根の上の、金峯山寺の蔵王堂と山いちめんの木。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春（4月）は山いちめんの桜が咲いて、花びらが舞う。秋は山が色づく。山を雲の影が流れ、木がゆれる。とびが空をまう・雲。夕暮れから尾根の町が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yoshino/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, leaves: true });
