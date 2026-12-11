// 平城宮跡（大極殿）（2026-12-11、奈良）：平城宮跡の広い原っぱと、復元された朱色の大極殿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：近鉄の電車が、大極殿の前の原っぱを真横に通りぬける。原っぱを雲の影が流れ、草と木がゆれる。とびが空をまう・雲。夕暮れから大極殿がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/heijokyu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['kintetsu'], from: [-120, 265], to: [240, 265], s: [1, 1], dur: 100, gap: 960, t0: 0, day: true }, { sprites: ['kintetsu'], from: [240, 265], to: [-120, 265], s: [1, 1], dur: 100, gap: 960, t0: 480, day: true }] });
