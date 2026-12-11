// 甲子園の野球場（2026-12-11、兵庫）：つたにおおわれた、甲子園の古い野球場。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：つたのかべが風にゆれる（夏は緑、秋は赤く色づき、冬は葉を落とす）。旗がゆれる。夜は照明塔が明るく灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/koshien/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
