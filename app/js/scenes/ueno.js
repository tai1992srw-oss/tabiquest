// 上野恩賜公園（2026-12-02、東京）：上野公園の不忍池の蓮と、島の弁天堂。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：蓮の葉と柳が風にゆれ、池の水面がゆらぐ。夏（7〜8月）は蓮の花が咲き、秋は葉が枯れ色に。カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ueno/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
