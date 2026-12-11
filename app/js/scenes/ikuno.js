// 生野銀山（2026-12-11、兵庫）：生野銀山の、石づくりの坑道の入口。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：坑道の中の灯りがゆらぐ。山の木ともみじがゆれる（秋は紅葉して葉が舞う）。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ikuno/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
