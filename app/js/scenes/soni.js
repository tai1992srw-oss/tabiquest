// 曽爾高原（2026-12-11、奈良）：曽爾高原の、山いちめんのすすきとお亀池。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：すすきの原が風にゆれる（秋は金色の穂、冬は枯れ色）。くぼ地のお亀池の水面がゆらぐ。山を雲の影が流れる。とびが空をまう・雲。晴れた夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/soni/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true });
