// 旭山動物園（2026-12-13、北海道）：旭山動物園のぺんぎん館と、ペンギンのプール。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：冬はペンギンの散歩：キングペンギンの列が道を真横に歩いていく。プールの水面がゆらぐ。木のゆれ（秋は色づいて葉が舞う）・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/asahiyamazoo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['penguin_walk'], from: [-130, 330], to: [360, 330], s: [1, 1], dur: 900, gap: 2600, t0: 100, day: true, fr: 7, seasons: ['winter'] }, { sprites: ['penguin_walk'], from: [360, 330], to: [-130, 330], s: [1, 1], dur: 900, gap: 2600, t0: 1400, day: true, fr: 7, seasons: ['winter'] }] });
