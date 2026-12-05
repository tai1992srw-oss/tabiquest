// 大福寺の崖観音（2026-12-05、千葉）：大福寺の崖観音。岩がけにはりつくように建つ朱ぬりのお堂。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：松とソテツが風にゆれ、石段に木もれ日がゆらぐ。鳩・雲。夕暮れからお堂が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/gakekannon/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
