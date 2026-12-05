// 燈籠坂大師の切通し（2026-12-05、千葉）：燈籠坂大師の切通し。高い岩かべにはさまれた細い道。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：岩かべのツタとシダが風にゆれ、切通しの道に木もれ日がゆらぐ。鳩・雲。秋は葉が舞う
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/toronzaka/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
