// 寸又峡（夢の吊橋）（2026-12-15、静岡）：エメラルド色の湖にかかる、寸又峡の細い夢の吊橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：エメラルド色の湖がゆらいできらめく。秋は谷の木が赤やだいだいに色づいて葉が舞う。山を雲の影が流れる。とび・木のゆれ・雲。晴れた夜は星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sumatakyo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, stars: true });
