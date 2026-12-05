// 銚子漁港（ウオッセ21）（2026-12-05、千葉）：銚子漁港の、ならんだ漁船と大きな市場の屋根。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：漁船が港を真横に出ていく。大漁旗がゆれ、港の水面がゆらぐ。カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/choshiko/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['gyosen'], from: [-30, 244], to: [260, 244], s: [1, 1], dur: 2000, gap: 1200, t0: 150, day: true, clip: 'water' }] });
