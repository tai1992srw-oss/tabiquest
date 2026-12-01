// 都井岬（2026-12-01）：都井岬の草原と白い灯台。野生の御崎馬。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：野生の御崎馬が草を食み、ときどき首を上げる。海のきらめき・草木のゆれ。夜は灯台に灯りがともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/toimisaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['uma'], from: [84, 300], to: [84, 300], s: [1.2, 1.2], dur: 99999, gap: 100000, t0: 0, day: true, fr: 22, seq: [1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 0] }, { sprites: ['uma'], from: [30, 268], to: [29, 268], s: [.8, .8], dur: 99999, gap: 100000, t0: 0, day: true, fr: 26, seq: [1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1] }] });
