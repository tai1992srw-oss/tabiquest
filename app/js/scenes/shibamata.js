// 柴又帝釈天（題経寺）（2026-12-02、東京）：柴又帝釈天の二天門と、門のむこうの松。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：門の両わきののぼりがゆれる。松と木のゆれ・参道の木もれ日・鳩・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shibamata/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true });
