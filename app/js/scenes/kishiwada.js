// 岸和田城（2026-12-10、大阪）：岸和田城の白い天守と石垣、手前の堀。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：堀の水面がゆらいできらめき、天守の映りこみがゆれる。松のゆれ・木もれ日・カモメ・雲。夕暮れから天守がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kishiwada/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
