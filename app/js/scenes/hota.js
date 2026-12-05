// 保田漁港（ばんや）（2026-12-05、千葉）：保田漁港の、漁船と港の食堂、うしろの鋸山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：漁船が港を真横に出ていく。大漁旗がゆれ、港の水面がゆらぐ。山の木のゆれ・遠くの山はかすむ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hota/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, hazeY: 165, movers: [{ sprites: ['gyosen'], from: [-30, 240], to: [260, 240], s: [1, 1], dur: 2000, gap: 1200, t0: 150, day: true, clip: 'water' }] });
