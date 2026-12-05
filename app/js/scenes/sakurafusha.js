// 佐倉ふるさと広場（風車）（2026-12-05、千葉）：印旛沼のほとりの、オランダ風の風車と畑。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：風車の羽根がゆっくり回る。印旛沼のきらめき・木と畑のゆれ・とびが空をまう・雲。畑は春チューリップ、夏ひまわり、秋コスモスが咲く
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sakurafusha/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['wm_sakura'], from: [116, 197], to: [116, 197], s: [1, 1], spin: 900, dur: 900, gap: 900, z: 2 }] });
