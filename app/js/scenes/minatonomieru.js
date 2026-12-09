// 港の見える丘公園（2026-12-09、神奈川）：港の見える丘公園から見る、横浜の港とベイブリッジ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：港の海を遊覧船が真横に進む。海のきらめき・木と花だんのゆれ・カモメ・雲。夜は港とベイブリッジが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/minatonomieru/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['yuransen'], from: [-30, 207], to: [260, 207], s: [1, 1], dur: 2200, gap: 1200, t0: 200, day: true, clip: 'water' }] });
