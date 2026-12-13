// 利尻島（鴛泊港）（2026-12-13、北海道）：海からそびえる利尻山と、鴛泊の港・ペシ岬。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：白いフェリーが港を真横に進む。水面がゆらいで利尻山の映りこみがゆれる。山を雲の影が流れる・カモメ・雲。夕暮れから町の灯りがともる。夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/rishiri/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, movers: [{ sprites: ['ferry_w'], from: [-50, 262], to: [280, 262], s: [1, 1], dur: 1500, gap: 4600, t0: 200, day: true, clip: 'water' }, { sprites: ['ferry_w'], from: [280, 262], to: [-50, 262], s: [1, 1], dur: 1500, gap: 4600, t0: 2500, day: true, clip: 'water' }] });
