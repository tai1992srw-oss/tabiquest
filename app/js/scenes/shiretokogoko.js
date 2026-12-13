// 知床五湖（2026-12-13、北海道）：知床連山をうつす知床五湖の一湖と、高架木道。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：エゾシカが湖のほとりを真横に歩いていく。水面がゆらいで山の映りこみがゆれる。森と草のゆれ（秋は色づく）・とび・雲。冬は湖がこおって雪景色。夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shiretokogoko/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['shika_walk'], from: [-50, 286], to: [280, 286], s: [1, 1], dur: 1300, gap: 4000, t0: 100, day: true, clip: 'water', fr: 6 }, { sprites: ['shika_walk'], from: [280, 286], to: [-50, 286], s: [1, 1], dur: 1300, gap: 4000, t0: 2100, day: true, clip: 'water', fr: 6 }] });
