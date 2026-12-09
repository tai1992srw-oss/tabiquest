// 仁徳天皇陵（大仙陵古墳）（2026-12-10、大阪）：仁徳天皇陵古墳の拝所の鳥居と濠、森におおわれた大きな古墳。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：濠の水面がゆらいできらめく。古墳の森を雲の影が流れ、からすが空を横切る。木のゆれ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nintoku/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
