// 香取神宮（2026-12-05、千葉）：香取神宮の黒うるしの拝殿と、杉の森。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：杉の森が風にゆれ、玉砂利に木もれ日がゆらぐ。拝殿の白い幕がゆれる。鳩・雲。夕暮れから石灯籠が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/katori/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
