// 姫路城（2026-12-11、兵庫）：三の丸広場から見上げる、白い姫路城の大天守と小天守。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春は桜が咲いて花びらが舞う。広場の芝生を雲の影が流れる。松と木のゆれ・鳩・雲。夕暮れから天守が白くライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/himeji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 } });
