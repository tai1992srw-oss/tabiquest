// 香嵐渓（2026-12-15、愛知）：もみじの山と巴川にかかる、赤い待月橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：巴川が流れてきらめき、橋がうつってゆれる。秋は山がもみじで赤くそまり、落ち葉が舞って川を流れていく。春は山すそにカタクリの花。夜は木と橋がやわらかく照らされる。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/korankei/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['momiji_ha'], from: [-50, 282], to: [280, 282], s: [1, 1], dur: 900, gap: 960, t0: 300, day: true, clip: 'water', seasons: ['autumn'] }, { sprites: ['momiji_ha'], from: [-50, 262], to: [280, 262], s: [1, 1], dur: 1100, gap: 1160, t0: 700, day: true, clip: 'water', seasons: ['autumn'] }] });
