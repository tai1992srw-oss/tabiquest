// 西宮神社（2026-12-11、兵庫）：西宮神社の朱色の表大門と、長い大練塀。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：森がゆれ、参道に木もれ日がゆらぐ。夕暮れから門が灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nishinomiya/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
