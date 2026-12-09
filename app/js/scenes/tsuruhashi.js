// 鶴橋（焼肉と市場の町）（2026-12-10、大阪）：鶴橋の高架の駅と、その下の焼肉の店と市場の入口。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：高架の上を環状線の電車が真横に走る。焼肉の店からけむりが上がり、のれんと赤ちょうちんがゆれる。鳩・雲。夕暮れから店が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tsuruhashi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, smoke: [[12, 262], [214, 262]], smokeCol: '150,146,150', movers: [{ sprites: ['loop'], from: [-70, 121], to: [300, 121], s: [1, 1], dur: 230, gap: 520, t0: 0 }, { sprites: ['loop'], from: [300, 121], to: [-70, 121], s: [1, 1], dur: 230, gap: 520, t0: 375 }] });
