// 舘山寺温泉（2026-12-15、静岡）：山とホテルにかこまれた、舘山寺温泉の浜名湖。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遊覧船が湖を真横に進む。湖がゆらいできらめく。木のゆれ・遊歩道の木もれ日・カモメ・雲。夜は宿の灯りが湖にうつる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kanzanji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['yuransen'], from: [-50, 236], to: [280, 236], s: [1, 1], dur: 640, gap: 1880, t0: 0, day: true, clip: 'water' }, { sprites: ['yuransen'], from: [280, 236], to: [-50, 236], s: [1, 1], dur: 640, gap: 1880, t0: 940, day: true, clip: 'water' }] });
