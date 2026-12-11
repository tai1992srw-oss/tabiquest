// 郡山城跡（2026-12-11、奈良）：郡山城跡の堀と石垣、追手門と追手向櫓。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春（4月）は桜が咲いて、花びらが舞う。堀の水面がゆらいで櫓の映りこみがゆれる。木のゆれ・鳩・雲。夕暮れから櫓がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/koriyama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 } });
