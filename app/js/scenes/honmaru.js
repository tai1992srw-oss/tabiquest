// 川越城本丸御殿（2026-12-04、埼玉）：川越城本丸御殿の大きな唐破風の玄関。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：松が風にゆれ、玉砂利に木もれ日がゆらぐ。夕暮れから玄関が灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/honmaru/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
