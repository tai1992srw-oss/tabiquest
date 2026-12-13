// 大沼公園（2026-12-13、北海道）：大沼の湖にうかぶ小さな島と、駒ヶ岳。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春から秋は遊覧船が湖を真横に進む。水面がゆらいで駒ヶ岳の映りこみがゆれる。夏はすいれんが咲く。秋は島の木が色づく。冬は湖がこおって雪原になる。とび・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/onumakoen/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['yuransen'], from: [-50, 222], to: [280, 222], s: [1, 1], dur: 1600, gap: 4600, t0: 200, day: true, clip: 'water', seasons: ['spring', 'summer', 'autumn'] }, { sprites: ['yuransen'], from: [280, 222], to: [-50, 222], s: [1, 1], dur: 1600, gap: 4600, t0: 2500, day: true, clip: 'water', seasons: ['spring', 'summer', 'autumn'] }] });
