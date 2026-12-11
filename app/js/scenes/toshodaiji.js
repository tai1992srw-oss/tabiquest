// 唐招提寺（2026-12-11、奈良）：唐招提寺の、太い柱がならぶ金堂。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：松と木がゆれ、砂利の道に木もれ日がゆらぐ。秋（9月）は道ばたの萩が咲く。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/toshodaiji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
