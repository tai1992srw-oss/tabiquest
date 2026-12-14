// 名古屋港水族館（2026-12-15、愛知）：大きなプールと港をのぞむ、名古屋港水族館。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：イルカがプールから大きくジャンプする。シャチもときどきジャンプする。プールと港の海のゆらぎ・カモメ・雲。夜はプールが青く光る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nagoyaminato/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['iruka'], from: [78, 276], to: [78, 276], s: [1, 1], dur: 150, gap: 420, t0: 300, day: true, clip: 'water', fr: 12, seq: [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2] }, { sprites: ['shachi'], from: [70, 272], to: [70, 272], s: [1, 1], dur: 150, gap: 1260, t0: 100, day: true, clip: 'water', fr: 12, seq: [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2] }], hazeY: 95 });
