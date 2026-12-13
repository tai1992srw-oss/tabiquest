// 礼文島（香深港）（2026-12-13、北海道）：花の島・礼文島の丘と、海のむこうの利尻山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夏（6〜7月）はレブンウスユキソウなどの高山の花が咲く。白いフェリーが海を真横に進む。海がゆらいできらめく。丘の草を雲の影が流れる・カモメ・雲。夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/rebun/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['ferry_s'], from: [-50, 176], to: [280, 176], s: [1, 1], dur: 2000, gap: 5800, t0: 200, day: true, clip: 'water' }, { sprites: ['ferry_s'], from: [280, 176], to: [-50, 176], s: [1, 1], dur: 2000, gap: 5800, t0: 3100, day: true, clip: 'water' }] });
