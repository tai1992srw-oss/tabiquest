// 河内藤園（2026-12-02、福岡）：河内藤園の藤のトンネル（4月下旬〜5月上旬に満開）。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春は藤の花房が風にゆれて、花びらが舞う（咲くのは春だけ）。道の木もれ日のゆらぎ。秋は葉が色づいて落ち葉
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kawachi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, leaves: true, petals: { seasons: ['spring'], cols: ['#b79be0', '#e6dcf6', '#9a7cc9'], n: 18, x: [0, 228], y: 20 } });
