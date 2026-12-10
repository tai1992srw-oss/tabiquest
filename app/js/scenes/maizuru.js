// 舞鶴赤れんがパーク（2026-12-10、京都）：舞鶴の、赤れんがの倉庫がならぶ港。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：れんがの広場を雲の影が流れ、奥の舞鶴湾がきらめく。木のゆれ・カモメ・雲。夜は倉庫がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/maizuru/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
