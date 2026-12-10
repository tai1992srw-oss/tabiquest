// 福岡空港（2026-12-10、福岡）：福岡空港の展望デッキから見る、滑走路と旅客機、すぐむこうの福岡の街。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：滑走路を旅客機が真横に走って飛び立つ。滑走路のかげろう・空を飛行機が横切る・街を雲の影が流れ、夜は街の窓がまたたく。からす・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/fukuokaap/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, planes: [14, 60], movers: [{ sprites: ['jet_r'], from: [-60, 210], to: [290, 210], s: [0.45, 0.45], dur: 400, gap: 1000, t0: 60, day: true, clip: true }] });
