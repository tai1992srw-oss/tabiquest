// 相島（2026-12-02、福岡）：ねこの島・相島の漁港と漁船。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：岸でねこがしっぽをふり、うとうとする。港の水面のゆらぎ・カモメ・雲。夜は灯台の灯り
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ainoshima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['neko'], from: [24, 306], to: [24, 306], s: [1, 1], dur: 99999, gap: 100000, t0: 0, day: true, fr: 18, seq: [0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0] }, { sprites: ['neko2'], from: [206, 304], to: [206, 304], s: [1, 1], dur: 99999, gap: 100000, t0: 0, day: true, fr: 24, seq: [0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 1] }] });
