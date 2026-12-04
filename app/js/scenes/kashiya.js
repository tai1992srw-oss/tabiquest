// 菓子屋横丁（川越）（2026-12-04、埼玉）：川越の菓子屋横丁の、駄菓子屋がならぶ細い路地。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：のれん・のぼり・ちょうちんがゆれ、焼きだんごの店から湯気が上がる。奥の木のゆれ（秋は色づく）・鳩・雲。夕暮れから店が灯る。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kashiya/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, steam: [[40, 222]] });
