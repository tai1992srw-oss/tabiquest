// 奈良公園（浮見堂）（2026-12-11、奈良）：奈良公園の鷺池にうかぶ六角形のお堂、浮見堂。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：しかが池のほとりを真横に歩いていく。池の水面がゆらいで浮見堂の映りこみがゆれる。春（4月）は桜が咲いて、花びらが舞う。木のゆれ・鳩・雲。夕暮れから浮見堂が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ukimido/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 228], y: 30 }, movers: [{ sprites: ['shika_walk'], from: [-34, 338], to: [262, 338], s: [1, 1], dur: 1200, gap: 3600, t0: 0, day: true, fr: 6 }, { sprites: ['shika_walk'], from: [262, 338], to: [-34, 338], s: [1, 1], dur: 1200, gap: 3600, t0: 1800, day: true, fr: 6 }] });
