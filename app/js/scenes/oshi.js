// 忍城（2026-12-04、埼玉）：忍城の御三階櫓と、お堀にかかる橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：お堀の水面がゆらぎ、櫓と桜の映りこみがゆれる。松と桜のゆれ・鳩・雲。春は桜が咲いて花びらが舞う
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/oshi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 } });
