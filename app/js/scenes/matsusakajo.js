// 松坂城跡（御城番屋敷）（2026-12-15、三重）：槇垣と武士の長屋がつづく御城番屋敷と、松坂城跡の石垣。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：長い槇垣が風にゆれる。春は石垣の上の桜が咲いて花びらが舞う。石だたみの木もれ日・鳩・雲。夕暮れから道の灯りと障子が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/matsusakajo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 } });
