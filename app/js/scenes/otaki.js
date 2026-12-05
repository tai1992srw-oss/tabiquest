// 大多喜城（2026-12-05、千葉）：城山の上の大多喜城と、その下を通る黄色いローカル線。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：黄色い電車が線路を真横に走りぬける。森と草のゆれ・草はらを流れる雲の影・とびが空をまう・雲。春は線路ぞいに菜の花が咲く
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/otaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['isumi'], from: [-70, 260], to: [300, 260], s: [1, 1], dur: 520, gap: 1400, t0: 80 }, { sprites: ['isumi'], from: [300, 260], to: [-70, 260], s: [1, 1], dur: 520, gap: 1400, t0: 780 }] });
