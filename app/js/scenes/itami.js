// 大阪国際空港（伊丹空港）（2026-12-10、大阪）：伊丹空港の展望デッキから見る、滑走路と旅客機、奥の山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：奥の滑走路を旅客機が真横に走って飛び立つ。滑走路のかげろう・空を飛行機が横切る・とびが空をまう・雲。夜は空港の灯り
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/itami/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, planes: [14, 60], movers: [{ sprites: ['jet_r'], from: [-60, 184], to: [290, 184], s: [.45, .45], dur: 900, gap: 1300, t0: 120, day: true }] });
