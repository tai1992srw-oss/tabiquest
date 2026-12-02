// 下北線路街 BONUS TRACK（2026-12-02、東京）：線路のあとにできた、低い建物と緑の商店街 BONUS TRACK。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜はひもにつるした電球がまたたく。つり下げの看板のゆれ・木のゆれ・鳩・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/bonustrack/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
