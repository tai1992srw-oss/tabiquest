// 石舞台古墳（2026-12-11、奈良）：大きな石を積んだ、飛鳥の石舞台古墳。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春（4月）はまわりの桜が咲いて、花びらが舞う。芝生と丘を雲の影が流れ、木がゆれる。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ishibutai/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 } });
