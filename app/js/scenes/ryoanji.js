// 龍安寺（2026-12-10、京都）：龍安寺の、白い砂に石を置いた石庭と土塀。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：土塀のむこうの木がゆれる（春は桜が咲く）。石庭を雲の影がゆっくり流れる。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ryoanji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
