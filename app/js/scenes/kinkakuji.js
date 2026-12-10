// 金閣寺（鹿苑寺）（2026-12-10、京都）：鏡湖池にうつる金閣（鹿苑寺の舎利殿）。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の水面がゆらいで金閣の映りこみがゆれ、きらめく。松と木のゆれ・鳩・雲。夕暮れから金閣がやわらかく光る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kinkakuji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
