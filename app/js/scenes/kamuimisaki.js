// 神威岬（2026-12-13、北海道）：海に長くつき出た積丹の神威岬と、神威岩。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：青い海がゆらいできらめく。船が沖を真横に進む。夏（6〜7月）はエゾカンゾウの黄色い花が咲く。尾根の草を雲の影が流れる。カモメ・雲。夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kamuimisaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['kamotsusen_r'], from: [-50, 137], to: [280, 137], s: [1, 1], dur: 2400, gap: 6600, t0: 200, day: true, clip: 'water' }, { sprites: ['kamotsusen_r'], from: [280, 137], to: [-50, 137], s: [1, 1], dur: 2400, gap: 6600, t0: 3500, day: true, clip: 'water' }] });
