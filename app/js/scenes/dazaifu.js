// 太宰府天満宮（2026-12-02、福岡）：太宰府天満宮の本殿。檜皮ぶきの大屋根と朱塗りの正面、右に飛梅、うしろに楠の大木。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：冬（1〜2月）だけ飛梅が咲き、花びらが舞う。楠の大木のゆれ・玉砂利の木もれ日・鳩が飛ぶ・雲。夕暮れから軒の提灯がともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/dazaifu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true, petals: { seasons: ['winter'], cols: ['#f8d4de', '#ffffff', '#f2b8c8'], n: 16, x: [0, 228], y: 195 } });
