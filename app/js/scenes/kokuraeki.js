// 小倉駅（2026-12-09、福岡）：モノレールが駅ビルの中へ入っていく小倉駅。絵はナノバナナ3（昼の絵から、けしきの層（透明）・空の層（建物のうしろまで続く空）・夜・雪を編集で作った。実物の写真を形の見本にした）
// 動き・季節：モノレールが駅ビルのガラスのかべの下から出てきて、線路を左上へ走っていく。
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kokuraeki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['kokura_mono'], from: [152, 301], to: [-90, 108], s: [1, 1], dur: 620, gap: 900, t0: 100, day: true }] });
