// 平和祈念公園（平和の礎）（2026-12-13、沖縄）：黒い石の礎と平和の火、そのむこうに広がる海。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：平和の火がしずかにゆらぐ。海と泉の水面がゆらいで光る。木のゆれ・道の木もれ日・雲。夜は小さな灯りだけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/heiwakinen/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true });
