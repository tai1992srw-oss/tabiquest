// 多摩のキャラクターのテーマパーク（2026-12-02、東京）：多摩の丘の、虹色のアーチの入口の白いお城のような建物。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は虹のアーチの灯りの色が順にめぐる。木のゆれ・鳩・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/puro/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
