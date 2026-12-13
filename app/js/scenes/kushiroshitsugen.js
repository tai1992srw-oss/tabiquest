// 釧路湿原（釧路市湿原展望台）（2026-12-13、北海道）：どこまでもつづく釧路湿原と、まがりくねる川。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：タンチョウが湿原の上を真横に飛んでいく。川の水面がきらめき、湿原を雲の影が流れる。秋はヨシが黄金色、冬は枯れたヨシに雪。木のゆれ・とび・雲。夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kushiroshitsugen/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['tancho'], from: [-50, 152], to: [280, 152], s: [1, 1], dur: 700, gap: 2400, t0: 80, day: true, fr: 6 }, { sprites: ['tancho'], from: [280, 152], to: [-50, 152], s: [1, 1], dur: 700, gap: 2400, t0: 1280, day: true, fr: 6 }] });
