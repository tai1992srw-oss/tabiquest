// 狭山湖（2026-12-05、埼玉）：狭山湖（山口貯水池）と、ドーム屋根の取水塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：湖の水面がゆらぎ、取水塔の映りこみがゆれる。むこう岸の丘はかすむ。木のゆれ（秋は色づく）・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sayamako/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
