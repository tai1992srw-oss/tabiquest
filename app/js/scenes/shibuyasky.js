// 渋谷の屋上展望台（2026-11-27）：渋谷駅の上の高層ビルの屋上から、スクランブル交差点を見下ろす。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は夜景の絵
// 動き（2026-12-01）：はるか下の交差点をバス・車が通る（大きな動き。道の上だけに出る）、下のビルの画面の色が変わる、雲がゆっくり流れる、夜は羽田へ向かう飛行機の灯りが横切る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shibuyasky/', ground: { base: 1.02, top: 0.8, hz: 0.45, s: 2, x: -0.24 }, leaves: true, clouds: true, planes: [58, 34], movers: [{ sprites: ['bus_top', 'car_top', 'car_top'], from: [52, 221], to: [160, 214], dur: 90, gap: 130 }, { sprites: ['car_top', 'bus_top', 'car_top'], from: [160, 233], to: [52, 238], dur: 80, gap: 120, t0: 60 }].map(m => ({ ...m, clip: true })) });
