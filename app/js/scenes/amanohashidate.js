// 天橋立（2026-12-10、京都）：傘松公園から見下ろす、海を分ける松の砂州（天橋立）。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：観光船が湾を真横に進む。湾のきらめきと水面のゆらぎ・手前の松のゆれ・カモメ・雲。夜は対岸の町が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/amanohashidate/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['yuransen'], from: [-50, 161], to: [280, 161], s: [1, 1], dur: 1800, gap: 900, t0: 0, day: true, clip: 'water' }, { sprites: ['yuransen'], from: [280, 161], to: [-50, 161], s: [1, 1], dur: 1800, gap: 900, t0: 1350, day: true, clip: 'water' }] });
