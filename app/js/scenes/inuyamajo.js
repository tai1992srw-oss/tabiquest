// 犬山城（2026-12-15、愛知）：木曽川のがけの上に小さくたつ、国宝の犬山城。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：木の屋根のついた遊覧船が、木曽川を真横に進む。川のゆらぎと城の映りこみ・山を流れる雲の影・とび・雲。春は桜が咲いて花びらが舞う
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/inuyamajo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, movers: [{ sprites: ['kisobune'], from: [-50, 296], to: [280, 296], s: [1, 1], dur: 1500, gap: 4400, t0: 400, day: true, clip: 'water' }, { sprites: ['kisobune'], from: [280, 296], to: [-50, 296], s: [1, 1], dur: 1500, gap: 4400, t0: 2600, day: true, clip: 'water' }], hazeY: 95 });
