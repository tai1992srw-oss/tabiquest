// 夫婦岩（二見興玉神社）（2026-12-15、三重）：太いしめなわで結ばれた大小2つの夫婦岩と、伊勢湾。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：岩に波が寄せ、しめなわの房がゆれる。海がゆらいできらめく。漁船が沖を真横に進む。カモメ・雲。夜は星がまたたく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/meotoiwa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.155 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['gyosen'], from: [-50, 186], to: [280, 186], s: [1, 1], dur: 2300, gap: 6400, t0: 200, day: true, clip: 'water' }, { sprites: ['gyosen'], from: [280, 186], to: [-50, 186], s: [1, 1], dur: 2300, gap: 6400, t0: 3400, day: true, clip: 'water' }] });
