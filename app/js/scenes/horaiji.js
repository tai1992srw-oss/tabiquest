// 鳳来寺（鳳来寺山）（2026-12-15、愛知）：杉の大木にかこまれた鳳来寺山の石段と仁王門、うしろの鏡岩。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：枝の上で、小さなコノハズクがまばたきする（「ブッポウソウ」と鳴く、初夏から夏の鳥）。石段に木もれ日がゆらぎ、杉ともみじがゆれる。秋は紅葉して落ち葉が舞う。雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/horaiji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, clouds: true, leaves: true, movers: [{ sprites: ['konohazuku'], from: [170, 52], to: [170, 52], s: [1, 1], dur: 99999, gap: 100000, t0: 0, fr: 14, seq: [0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0], seasons: ['spring', 'summer'] }] });
