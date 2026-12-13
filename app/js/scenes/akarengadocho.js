// 北海道庁旧本庁舎（赤れんが庁舎）（2026-12-13、北海道）：赤れんがの北海道庁旧本庁舎と、前庭の池。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の水面がゆらぐ。春（5月）は前庭の八重桜が咲いて花びらが舞う。木のゆれ（秋は色づく）・鳩・雲。夕暮れから赤れんががライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/akarengadocho/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, leaves: true });
