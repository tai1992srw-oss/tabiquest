// 掃部山公園（2026-12-09、神奈川）：掃部山公園の井伊直弼の銅像と、うしろのランドマークタワー。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の小さな滝が流れ落ち、水面がゆらぐ。木と植えこみのゆれ（春は桜が咲いて花びらが舞う）・道の木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kamonyama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 } });
