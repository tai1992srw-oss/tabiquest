// 長島の大きな遊園地（2026-12-15、三重）：川ごしに見る、大きなコースターと観覧車の遊園地。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：白い遊覧船が川を真横に進む。水面がゆらいで観覧車の映りこみがゆれる。木のゆれ・カモメ・雲。夜は観覧車とコースの灯りがともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nagashimapark/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['yuransen_b'], from: [-50, 252], to: [280, 252], s: [1, 1], dur: 1500, gap: 4400, t0: 200, day: true, clip: 'water' }, { sprites: ['yuransen_b'], from: [280, 252], to: [-50, 252], s: [1, 1], dur: 1500, gap: 4400, t0: 2400, day: true, clip: 'water' }] });
