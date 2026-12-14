// 徳川園（徳川美術館）（2026-12-15、愛知）：大きな池と岩と滝の、尾張徳川家の庭・徳川園。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池のにしきごいが真横に泳ぎ、滝が落ちる。水面のゆらぎ・松と木のゆれ・鳩・雲。春はぼたん、初夏は花しょうぶが咲き、秋は紅葉して葉が舞う
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tokugawaen/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['koi'], from: [30, 252], to: [200, 252], s: [1, 1], dur: 1500, gap: 4000, t0: 300, day: true, clip: 'water', fr: 9 }, { sprites: ['koi'], from: [200, 252], to: [30, 252], s: [1, 1], dur: 1500, gap: 4000, t0: 2300, day: true, clip: 'water', fr: 9 }] });
