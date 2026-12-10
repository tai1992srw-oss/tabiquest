// 先斗町（2026-12-10、京都）：先斗町の、ちょうちんがならぶ細い石だたみの路地。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：のれんとすだれがゆれる。夕暮れからちょうちんが灯ってゆれ、石だたみに映る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/pontocho/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
