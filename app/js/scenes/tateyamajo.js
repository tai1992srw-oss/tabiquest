// 館山城（城山公園）（2026-12-05、千葉）：城山の上の館山城と、館山湾。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：湾を白いヨットが真横に進む。湾のきらめき・木と植えこみのゆれ・木もれ日・鳩・雲。春は城山の桜が咲く
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tateyamajo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['yacht'], from: [175, 214], to: [250, 214], s: [1, 1], dur: 2400, gap: 1200, t0: 300, day: true, clip: 'water' }] });
