// 相差（石神さん）（2026-12-15、三重）：海女の町・相差の、森の中の小さな石神さん。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：鳥居の紙垂がそっとゆれる。森のゆれ・石だたみの木もれ日・鳩・雲。夕暮れから石灯籠が灯る。静かなお宮
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ishigami/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
