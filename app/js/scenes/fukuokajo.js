// 福岡城跡（舞鶴公園）（2026-12-02、福岡）：福岡城跡（舞鶴公園）。高い石垣と白い櫓、お堀。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春は桜が咲いて花びらが舞う。お堀の水面のゆらぎ・桜と松のゆれ・とんび・雲。夜は石垣と櫓のライトアップ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/fukuokajo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 72], sway: true, clouds: true, leaves: true, petals: { seasons: ['spring'], cols: ['#f9d6e0', '#ffffff', '#f4bfd0'], n: 18, x: [0, 228], y: 60 } });
