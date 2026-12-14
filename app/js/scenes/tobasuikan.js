// 鳥羽の水族館（2026-12-15、三重）：海草の水そうを、ジュゴンが泳ぐ鳥羽の水族館。絵は Codex（1枚）
// 動き・季節：ジュゴンがゆっくり真横に泳ぐ。海草がゆれ、水の中の光がゆらぎ、あわが上がる（屋内なので、時間と天気は変わらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tobasuikan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, indoor: true, sway: true, movers: [{ sprites: ['jugon'], from: [-45, 196], to: [275, 196], s: [1, 1], dur: 1000, gap: 2240, t0: 0, day: true, clip: 'water', fr: 10 }, { sprites: ['jugon'], from: [275, 196], to: [-45, 196], s: [1, 1], dur: 1000, gap: 2240, t0: 1120, day: true, clip: 'water', fr: 10 }], bubbles: [26, 122, 30, 30, 262] });
