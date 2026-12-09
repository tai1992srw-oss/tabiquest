// 海遊館（2026-12-10、大阪）：海遊館の太平洋の大水そう（屋内）。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ジンベエザメが大水そうを真横にゆっくり泳ぐ。水そうの光がゆらめく（屋内なので、時間と天気は変わらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kaiyukan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, indoor: true, movers: [{ sprites: ['jinbei'], from: [-70, 190], to: [300, 190], s: [1, 1], dur: 1500, gap: 500, t0: 0, fr: 10, clip: true }, { sprites: ['jinbei'], from: [300, 140], to: [-70, 140], s: [1, 1], dur: 1700, gap: 500, t0: 1000, fr: 10, clip: true }] });
