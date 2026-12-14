// 御前崎灯台（2026-12-15、静岡）：太平洋をのぞむ岬に立つ、白い御前崎灯台。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：岩に波がくだける。貨物船が沖を真横に進む。海がゆらいできらめく。松と草のゆれ・カモメ・雲。夜は灯台の灯りがともり、晴れた夜は星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/omaezaki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, movers: [{ sprites: ['kamotsusen_r'], from: [-20, 221], to: [120, 221], s: [1, 1], dur: 560, gap: 1960, t0: 0, day: true, clip: 'water' }, { sprites: ['kamotsusen_r'], from: [120, 221], to: [-20, 221], s: [1, 1], dur: 560, gap: 1960, t0: 980, day: true, clip: 'water' }] });
