// 鴨川の海の水族館（2026-12-05、千葉）：海の前の水族館の、シャチのプールと太平洋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：シャチがプールから大きくジャンプして、水しぶきが上がる。プールの水のゆらぎ・奥の海の波・ヤシのゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kamogawasw/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['shachi'], from: [100, 232], to: [100, 232], s: [1, 1], dur: 150, gap: 600, t0: 90, day: true, clip: 'water', fr: 12, seq: [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2] }] });
