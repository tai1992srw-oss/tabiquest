// 明治神宮（2026-12-02、東京）：明治神宮の森の参道と、白木の大鳥居。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：神宮の森が風にゆれ、玉砂利に木もれ日がゆらぐ。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/meijijingu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true });
