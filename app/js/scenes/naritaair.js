// 成田空港（展望デッキ）（2026-12-05、千葉）：空港の展望デッキから見る、滑走路と旅客機。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：空を旅客機が真横に飛んでいく。滑走路を雲の影が流れる。植えこみのゆれ・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/naritaair/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['jet_r'], from: [-80, 78], to: [310, 78], s: [1, 1], dur: 700, gap: 1300, t0: 120, day: true }] });
