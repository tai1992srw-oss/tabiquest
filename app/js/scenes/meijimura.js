// 博物館明治村（2026-12-15、愛知）：池に映る、帝国ホテルの中央玄関（明治村）。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：明治の小さな汽車が、線路を真横に走る。池のゆらぎと建物の映りこみ・木のゆれ・鳩・雲。春は桜が咲く。夕暮れから石の灯りが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/meijimura/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, movers: [{ sprites: ['meijisl'], from: [-130, 303], to: [360, 303], s: [1, 1], dur: 620, gap: 1040, t0: 250, day: true }] });
