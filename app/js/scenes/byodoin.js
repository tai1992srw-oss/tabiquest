// 平等院（2026-12-10、京都）：阿字池にうつる平等院鳳凰堂。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の水面がゆらいで鳳凰堂の映りこみがゆれ、きらめく。木のゆれ・鳩・雲。夕暮れから鳳凰堂がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/byodoin/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
