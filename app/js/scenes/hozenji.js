// 法善寺横丁（2026-12-10、大阪）：法善寺横丁の、苔におおわれた水かけ不動と、ちょうちん。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ちょうちんがゆれて夕暮れから灯り、のれんと幕がゆれる。ろうそくの火がゆらぐ。植えこみのゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hozenji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
