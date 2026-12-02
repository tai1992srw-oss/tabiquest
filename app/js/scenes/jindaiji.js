// 深大寺（2026-12-02、東京）：深大寺の茅ぶきの山門と、わき水の小川・そば屋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：わき水の小川が流れ、そば屋ののれんがゆれる。もみじとけやきのゆれ（秋は紅葉）・参道の木もれ日・鳩・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/jindaiji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
