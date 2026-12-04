// 角川武蔵野ミュージアム（2026-12-04、埼玉）：角川武蔵野ミュージアムの岩のような建物と、水盤。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：水盤の水面がゆらぎ、建物の映りこみがゆれる。旗のゆれ・木のゆれ・鳩・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kadokawa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
