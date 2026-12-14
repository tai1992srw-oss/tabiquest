// 赤レンガの織機と車の博物館（2026-12-15、愛知）：赤レンガの紡績工場のあとにならぶ、木と鉄の古い織機。絵は Codex（昼だけ。屋内。実物の写真を形の見本にした）
// 動き・季節：木のシャトルが、織機の上を真横に行ったり来たりする。たて糸がきらめき、天窓の光がゆらぐ（屋内なので空と天気は変わらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sangyokan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, indoor: true, movers: [{ sprites: ['shuttle'], from: [62, 264], to: [164, 264], s: [1, 1], dur: 46, gap: 172, t0: 0 }, { sprites: ['shuttle'], from: [164, 264], to: [62, 264], s: [1, 1], dur: 46, gap: 172, t0: 86 }] });
