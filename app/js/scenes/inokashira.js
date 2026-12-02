// 井の頭恩賜公園（2026-12-02、東京）：井の頭池と七井橋、池にかかる桜の木。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：スワンボートが池を真横に進む。池の水面のゆらぎ・木のゆれ・鳩・雲。春は桜が満開になって花びらが舞う
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/inokashira/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, boat: true, boatDay: true });
