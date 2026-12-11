// 須磨の海の水族館（2026-12-11、兵庫）：須磨の海の水族館の、海の前のシャチのプール。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：シャチがプールから大きくジャンプする。プールと海の水面のゆらぎときらめき・ヤシのゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sumasea/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['shachi'], from: [115, 240], to: [115, 240], s: [1, 1], dur: 150, gap: 360, t0: 300, day: true, clip: 'water', fr: 12, seq: [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2] }] });
