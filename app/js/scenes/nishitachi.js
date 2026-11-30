// ニシタチ（西橘通り）（2026-12-01）：宮崎の飲み屋街ニシタチの細い通り。看板とちょうちんが並ぶ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夕暮れから看板とちょうちんが灯り、夜は看板がまたたく。ちょうちんのゆれ・炭火焼きの煙・奥の大通りを横切るタクシー。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nishitachi/', ground: { base: 1.02, top: 0.8, hz: 0.52, s: 2, x: 0.24 }, smoke: [[40, 214]], movers: [{ sprites: ['taxi_side'], from: [96, 224], to: [168, 224], s: [.46, .46], clip: true, dur: 70, gap: 180, t0: 0 }, { sprites: ['taxi_side'], from: [168, 221], to: [96, 221], s: [.44, .44], clip: true, dur: 70, gap: 230, t0: 100 }] });
