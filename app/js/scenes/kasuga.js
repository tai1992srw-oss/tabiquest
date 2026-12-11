// 春日大社（2026-12-11、奈良）：春日大社の朱色の南門と、苔むした石灯籠の並び。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：しかが参道で首を上げ下げして草を食べる。杉と森がゆれ、参道に木もれ日がゆらぐ。夕暮れから石灯籠が灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kasuga/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['shika'], from: [18, 330], to: [18, 330], s: [1, 1], dur: 99999, gap: 100000, t0: 0, day: true, fr: 20, seq: [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1] }] });
