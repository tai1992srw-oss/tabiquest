// 芥屋の大門（2026-12-02、福岡）：玄武岩の柱がならぶ芥屋の大門の海の洞くつ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遊覧船が洞くつの前を真横に進む。岩に波が寄せ、沖がきらめく。カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/keya/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, boat: true, boatDay: true });
