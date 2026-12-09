// 岡村天満宮（2026-12-09、神奈川）：岡村天満宮の朱ぬりの社殿と朱の灯籠、牛の像。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：松とイチョウがゆれ（冬は梅が咲く）、参道に木もれ日がゆらぐ。夜は朱の灯籠が灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/okamura/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
