// 国営昭和記念公園（2026-12-02、東京）：昭和記念公園のみんなの原っぱと、まん中の大ケヤキ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：大ケヤキが風にゆれ、原っぱを雲の影が流れる。とんび・雲。ケヤキは秋に色づき、冬は葉を落とす
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/showakinen/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, hazeY: 180 });
