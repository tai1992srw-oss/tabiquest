// 竈門神社（2026-12-02、福岡）：竈門神社の鳥居と石段、もみじと楠の大木。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：もみじが風にゆれ、石段に木もれ日がゆらぐ。秋は紅葉して落ち葉が舞う。石灯籠に灯り・鳩・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kamado/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
