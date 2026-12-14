// 大井川のSLの駅（新金谷駅）（2026-12-15、静岡）：大井川ぞいのローカル線の、木の駅舎の新金谷駅と茶畑の丘。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：電気機関車にひかれた昔の客車が、線路を真横に走りぬける。茶畑の丘を雲の影が流れる。とび・木のゆれ・雲。夕暮れから駅の灯りがともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shinkanaya/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, leaves: true, movers: [{ sprites: ['oigawa_el'], from: [-150, 303], to: [378, 303], s: [1, 1], dur: 170, gap: 720, t0: 0, clip: true }, { sprites: ['oigawa_el'], from: [378, 303], to: [-150, 303], s: [1, 1], dur: 170, gap: 720, t0: 360, clip: true }] });
