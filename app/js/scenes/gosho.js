// 京都御所（2026-12-10、京都）：京都御所の建礼門と、五本線の白い築地塀。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：松と木のゆれ・広い砂利道を雲の影が流れる・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/gosho/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
