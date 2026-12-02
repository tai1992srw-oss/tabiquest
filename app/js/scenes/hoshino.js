// 星野村（星の文化館）（2026-12-02、福岡）：星の文化館の白いドームと、山の茶畑。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：晴れた夜は満天の星がまたたく。茶畑と山を雲の影が流れ、のぼりがゆれる。とんび・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hoshino/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true });
