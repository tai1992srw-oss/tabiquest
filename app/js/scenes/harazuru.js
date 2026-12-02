// 原鶴温泉（2026-12-02、福岡）：筑後川と原鶴温泉の宿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：筑後川がたえず流れる。柳のゆれ・とんび・雲。夜は宿の窓に灯り
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/harazuru/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
