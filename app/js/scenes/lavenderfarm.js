// 中富良野のラベンダー農園（2026-12-13、北海道）：中富良野の丘のラベンダー畑と、十勝岳の山なみ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夏（7月）はラベンダーで丘がむらさき色になり、花が風にゆれる。春と秋は別の花が咲く。畑を雲の影が流れる・森のゆれ・とび・雲。冬は雪の丘
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/lavenderfarm/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, hazeY: 162 });
