// 名古屋のテレビ塔（2026-12-15、愛知）：久屋大通公園の水に映る、銀色の鉄骨の塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は塔のライトアップの色がゆっくり変わり、水に映る。水面のゆらぎ・けやきのゆれ（秋は色づき、冬は葉を落とす）・鳩・雲・夜の飛行機の灯り
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/miraitower/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, planes: [14, 50], leaves: true, hazeY: 95 });
