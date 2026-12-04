// 美の山公園（2026-12-05、埼玉）：美の山公園の山の上から見下ろす秩父の盆地と武甲山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：盆地を雲の影が流れ、遠くの山なみはかすむ。手前の木のゆれ（秋は色づく）・とびが空をまう・雲。春は桜、夏はあじさいが咲く。夜は盆地の町の灯り
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/minoyama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, leaves: true, hazeY: 192 });
