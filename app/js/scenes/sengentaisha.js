// 富士山本宮浅間大社（2026-12-15、静岡）：朱色の二階づくりの富士山本宮浅間大社の本殿と、わき水の湧玉池。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：湧玉池のわき水がゆらいで、社殿の朱色の映りこみがゆれる。かもが池を真横に泳ぐ。春は桜が咲いて花びらが舞う。紙垂・木のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sengentaisha/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 180], y: 40 }, leaves: true, movers: [{ sprites: ['kamo'], from: [-16, 286], to: [112, 286], s: [1, 1], dur: 420, gap: 1360, t0: 0, day: true, clip: 'water' }, { sprites: ['kamo'], from: [112, 286], to: [-16, 286], s: [1, 1], dur: 420, gap: 1360, t0: 680, day: true, clip: 'water' }] });
