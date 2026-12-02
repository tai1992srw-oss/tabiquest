// 葛西臨海公園（2026-12-02、東京）：葛西臨海公園の大観覧車と東京湾。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は大観覧車の灯りの色が順にめぐる。芝生を雲の影が流れ、海がきらめく。松のゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kasai/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true });
