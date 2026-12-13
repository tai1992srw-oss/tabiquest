// オシンコシンの滝（2026-12-13、北海道）：2すじにわかれて落ちる、知床のオシンコシンの滝。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：2すじの滝がいきおいよく流れ落ちる（冬もまんなかは流れる）。滝つぼの水面がゆらぐ。森のゆれ（秋は紅葉して葉が舞う）・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/oshinkoshin/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
