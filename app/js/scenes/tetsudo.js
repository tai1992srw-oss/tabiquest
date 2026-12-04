// 鉄道博物館（2026-12-04、埼玉）：鉄道博物館の建物と蒸気機関車、うしろの新幹線の高架。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：新幹線が高架を真横に走りぬける。木のゆれ・鳩・雲。夕暮れから建物が灯る。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tetsudo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['shinkansen'], from: [-80, 156], to: [310, 156], s: [1, 1], dur: 200, gap: 620, t0: 60 }, { sprites: ['shinkansen'], from: [310, 156], to: [-80, 156], s: [1, 1], dur: 200, gap: 620, t0: 370 }] });
