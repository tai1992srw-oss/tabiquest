// 小石川後楽園（2026-12-02、東京）：小石川後楽園の円月橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：水面がゆらぎ、円月橋の映りこみがゆれる。もみじのゆれ（秋は紅葉して落ち葉）・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/koishikawa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
