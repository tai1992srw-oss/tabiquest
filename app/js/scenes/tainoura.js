// 鯛の浦（2026-12-05、千葉）：鯛の浦の、岩にかこまれた澄んだ入り江と、水の中の鯛の群れ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遊覧船が入り江を真横に進む。澄んだ海がゆらぎ、水の中の鯛の群れがゆらめく。松のゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tainoura/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['yuransen'], from: [-30, 205], to: [260, 205], s: [1, 1], dur: 2200, gap: 1200, t0: 200, clip: 'water', day: true }] });
