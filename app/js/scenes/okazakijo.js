// 岡崎城（2026-12-15、愛知）：赤い神橋とお堀の上にたつ岡崎城。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：かるがもがお堀を真横に泳ぐ。水面のゆらぎと橋の映りこみ・木のゆれ・鳩・雲。春は桜が満開になって花びらが舞う。夜は天守がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/okazakijo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, leaves: true, movers: [{ sprites: ['kamo'], from: [50, 300], to: [180, 300], s: [.56, .56], dur: 1800, gap: 4600, t0: 500, day: true, clip: 'water', fr: 16 }, { sprites: ['kamo'], from: [180, 300], to: [50, 300], s: [.56, .56], dur: 1800, gap: 4600, t0: 2800, day: true, clip: 'water', fr: 16 }] });
