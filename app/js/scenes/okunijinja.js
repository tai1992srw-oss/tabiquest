// 小國神社（2026-12-15、静岡）：宮川にかかる赤い橋と、杉の森の小國神社。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：秋は川の上のもみじが真っ赤に色づいて葉が舞う。すんだ川が流れてきらめき、赤い橋の映りこみがゆれる。しめなわのゆれ・木もれ日・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/okunijinja/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true, leaves: true });
