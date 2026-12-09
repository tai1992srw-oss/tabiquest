// 今宮戎神社（2026-12-10、大阪）：今宮戎神社の朱色の表門と、両わきの赤いちょうちん。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：赤いちょうちんがゆれて夕暮れから灯る。木のゆれ・木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/imamiya/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
