// 高千穂峡（2026-12-01）：高千穂峡の遊歩道から、真名井の滝と柱のような岩の谷を見る。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：真名井の滝がたえず流れ落ち、滝つぼにしぶき。川面のきらめき・木の葉のゆれ。秋は色づいて落ち葉。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/takachiho/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.26 }, leaves: true, sway: true, swayAll: true, movers: [{ sprites: ['splash'], from: [84, 216], to: [84, 216], s: [.42, .42], once: true, dur: 24, gap: 40, t0: 0 }] });
