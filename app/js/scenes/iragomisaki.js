// 伊良湖岬（恋路ヶ浜）（2026-12-15、愛知）：波うちぎわの白い伊良湖岬灯台と、長い恋路ヶ浜、沖の神島。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：浜に太平洋の波が寄せてはかえす。フェリーが伊良湖水道を真横に進む。海のきらめき・丘の木のゆれ・とび・雲。夜は灯台が灯り、晴れると満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/iragomisaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['ferry_w'], from: [112, 191], to: [270, 191], s: [1, 1], dur: 1500, gap: 3600, t0: 500, day: true, clip: 'water' }, { sprites: ['ferry_w'], from: [270, 191], to: [112, 191], s: [1, 1], dur: 1500, gap: 3600, t0: 2300, day: true, clip: 'water' }], hazeY: 95 });
