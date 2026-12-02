// 秋葉原電気街（2026-12-02、東京）：秋葉原の中央通りと、色とりどりの看板のビル、総武線の高架。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：総武線の電車が高架を真横に通る。夕方から看板がまたたく。街路樹のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/akiba/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['sobu'], from: [40, 222], to: [242, 222], s: [1, 1], dur: 200, gap: 460, t0: 0, clip: true }, { sprites: ['sobu'], from: [242, 222], to: [40, 222], s: [1, 1], dur: 200, gap: 460, t0: 230, clip: true }] });
