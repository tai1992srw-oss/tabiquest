// 関西国際空港（2026-12-10、大阪）：海の上の関西空港の、長いターミナルと滑走路、大阪湾。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：滑走路を旅客機が真横に走って飛び立つ。大阪湾のきらめき・ターミナルを雲の影が流れる・空を飛行機が横切る・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kix/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, planes: [14, 60], movers: [{ sprites: ['jet_r'], from: [-60, 238], to: [290, 238], s: [.6, .6], dur: 800, gap: 1300, t0: 300, day: true }] });
