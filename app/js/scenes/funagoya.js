// 筑後船小屋駅（2026-12-10、福岡）：筑後広域公園の芝生から見る、筑後船小屋駅の長い高架と九州芸文館のとがった屋根。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遠くの高架を九州新幹線が真横に走る。芝生を雲の影が流れ、大きな楠がゆれる。とびが空をまう・雲。秋は芝生が黄ばみ、冬は枯れ色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/funagoya/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['sakura8'], from: [-80, 220], to: [310, 220], s: [0.5, 0.5], dur: 200, gap: 600, t0: 40, clip: true }, { sprites: ['tsubame800'], from: [310, 220], to: [-80, 220], s: [0.5, 0.5], dur: 200, gap: 600, t0: 440, clip: true }] });
