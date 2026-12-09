// 小倉駅（2026-12-09、福岡）：デッキから横に見た小倉駅と、駅ビルへ入るモノレール。絵は Antigravity のナノバナナ3（昼の絵を10の層（空・遠くのビル・駅ビル・線路・電車・床・手すり・木・街灯など）に分けてもらい、夜・雪・夜の空は編集で作った。電車は別に両はしまで描かせた）
// 動き・季節：モノレールが線路を真横に走って、右の駅ビルの入口へ入っていく。
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kokuraeki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['kokura_mono'], from: [-80, 230], to: [280, 230], s: [1, 1], dur: 720, gap: 900, t0: 100, day: true }] });
