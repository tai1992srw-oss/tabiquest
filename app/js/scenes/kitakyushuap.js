// 北九州空港（2026-12-10、福岡）：海の上の北九州空港の、滑走路と旅客機、むこうの海と山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：滑走路を旅客機が真横に走って飛び立つ。海のきらめきと水面のゆらぎ・滑走路のかげろう・空を飛行機が横切る・カモメ・雲。夜も空港の灯り（24時間あいている）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kitakyushuap/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, planes: [14, 60], movers: [{ sprites: ['jet_r'], from: [-60, 211], to: [290, 211], s: [0.45, 0.45], dur: 400, gap: 1000, t0: 60, day: true, clip: true }] });
