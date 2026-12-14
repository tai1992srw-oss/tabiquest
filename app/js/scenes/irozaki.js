// 石廊崎（2026-12-15、静岡）：伊豆のいちばん南の石廊崎の岩の岬と、白い灯台、がけの小さなお社。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：岬の岩に波がくだけて白いあわになる。遊覧船が沖を真横に進む。海がゆらいできらめく。松と草のゆれ・カモメ・雲。夜は灯台とお社の灯りがともり、晴れた夜は星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/irozaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, movers: [{ sprites: ['yuransen'], from: [-30, 182], to: [90, 182], s: [1, 1], dur: 420, gap: 1440, t0: 0, day: true, clip: 'water' }, { sprites: ['yuransen'], from: [90, 182], to: [-30, 182], s: [1, 1], dur: 420, gap: 1440, t0: 720, day: true, clip: 'water' }] });
