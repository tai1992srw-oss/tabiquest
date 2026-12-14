// 駿府城公園（2026-12-15、静岡）：お堀の石垣の上に白い巽櫓と東御門がならぶ駿府城公園。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：屋根つきの木の舟（葵舟）がお堀を真横に進む。水面がゆらいで、櫓の映りこみがゆれる。春は桜が咲いて花びらが舞う。木のゆれ・鳩・雲。夜は石垣がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sunpujo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['spring'], cols: ['#f6c6d6', '#fbe4ec', '#eaa3bd'], n: 16, x: [0, 140], y: 40 }, leaves: true, movers: [{ sprites: ['aoibune'], from: [-50, 290], to: [280, 290], s: [1, 1], dur: 620, gap: 1720, t0: 120, day: true, clip: 'water' }, { sprites: ['aoibune'], from: [280, 290], to: [-50, 290], s: [1, 1], dur: 620, gap: 1720, t0: 980, day: true, clip: 'water' }] });
