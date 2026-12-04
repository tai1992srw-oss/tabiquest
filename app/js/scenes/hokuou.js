// 飯能の北欧の森のテーマパーク（2026-12-05、埼玉）：宮沢湖のほとりの北欧風の木の家と、白樺の森。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：カヌーが湖を真横に進む。湖の水面のゆらぎと映りこみ・白樺のゆれ（秋は黄、冬は枝）・鳩・雲。夕暮れから家の窓が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hokuou/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['canoe'], from: [240, 224], to: [70, 224], s: [1, 1], dur: 900, gap: 900, t0: 60, clip: true, day: true }] });
