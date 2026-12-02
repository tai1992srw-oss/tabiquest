// 浅草花やしき（2026-12-02、東京）：浅草花やしきのレトロな乗り物と、遠くのスカイツリー。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：乗り物の電球がまたたき、旗がゆれる。夜は遠くのスカイツリーが灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hanayashiki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
