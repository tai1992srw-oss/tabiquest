// 赤穂城跡（大石神社）（2026-12-11、兵庫）：赤穂城跡の大手門と隅櫓、石垣と堀。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：堀の水面がゆらいで櫓の映りこみがゆれる。春は桜が咲いて花びらが舞う。松のゆれ・鳩・雲。夕暮れから門と櫓がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ako/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 } });
