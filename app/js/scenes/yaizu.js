// 焼津の魚の市場（2026-12-15、静岡）：まぐろ・かつお・桜えびがならぶ、焼津の魚の市場の中。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：鯛と波の大漁旗と、のれんがゆれる。水そうの水がゆらいで、あわが上がる。電球の灯りと、ぬれた床の映りこみがゆらぐ（屋内なので空と天気は変わらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yaizu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, indoor: true, bubbles: [8, 50, 176, 178, 212] });
