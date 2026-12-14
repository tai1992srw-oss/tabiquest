// 浜松城（2026-12-15、静岡）：自然の石を積んだ石垣の上に立つ、浜松城の天守と天守門。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春は桜が咲いて花びらが舞う。石垣と天守を雲の影が流れる。秋は木が色づいて葉が舞う。木のゆれ・木もれ日・鳩・雲。夜は天守がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hamamatsujo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 60 }, leaves: true });
