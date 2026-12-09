// 弘明寺（2026-12-09、神奈川）：弘明寺の、緑の銅板の屋根の本堂と山門、石段。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：香炉からお線香のけむりが立ちのぼる。森のゆれ・木もれ日・鳩・雲。夕暮れから灯籠が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/gumyoji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, smoke: [[114, 248]], smokeCol: '118,116,126' });
