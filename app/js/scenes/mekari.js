// 和布刈公園（関門海峡）（2026-12-02、福岡）：和布刈公園から見下ろす関門海峡と関門橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：大きな貨物船が関門海峡を真横に進み、速い潮が流れる。木のゆれ・カモメ・雲。夜は関門橋の灯り
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/mekari/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, boat: true });
