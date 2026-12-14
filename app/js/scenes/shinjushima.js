// 鳥羽の真珠の島（2026-12-15、三重）：鳥羽の海にうかぶ真珠の島と、島へわたる橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遊覧船が島の前を真横に進む。海がゆらいで島の映りこみがゆれる。松のゆれ・カモメ・雲。夕暮れから橋と建物が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shinjushima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['yuransen_b'], from: [-50, 258], to: [280, 258], s: [1, 1], dur: 1700, gap: 4800, t0: 200, day: true, clip: 'water' }, { sprites: ['yuransen_b'], from: [280, 258], to: [-50, 258], s: [1, 1], dur: 1700, gap: 4800, t0: 2600, day: true, clip: 'water' }] });
