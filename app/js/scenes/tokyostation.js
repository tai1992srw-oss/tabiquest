// 東京駅丸の内駅舎（2026-12-02、東京）：赤れんがの東京駅丸の内駅舎と両はしの南北のドーム、うしろの高いビル。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：駅前の道をタクシーが真横に通る。ガラスのビルを雲の影が流れ、夜は駅舎のライトアップとビルの窓の灯り。イチョウのゆれ（秋は黄葉）・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tokyostation/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['taxi_tokyo'], from: [-20, 259], to: [248, 259], s: [1, 1], dur: 240, gap: 520, t0: 0 }, { sprites: ['taxi_tokyo'], from: [248, 255], to: [-20, 255], s: [1, 1], dur: 260, gap: 520, t0: 260 }] });
