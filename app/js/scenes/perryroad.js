// 下田 ペリーロード（2026-12-15、静岡）：柳のゆれる小さな川と、なまこ壁の家がならぶ下田のペリーロード。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：柳の枝が川の上でゆれる。川の水がゆらいで、橋と家の映りこみがゆれる。春と夏はつばめが真横に飛ぶ。石だたみの木もれ日・鳩・雲。夕暮れからガス灯がともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/perryroad/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['tsubame'], from: [-20, 196], to: [248, 196], s: [1, 1], dur: 60, gap: 600, t0: 0, day: true, fr: 2, seasons: ['spring', 'summer'] }, { sprites: ['tsubame'], from: [248, 196], to: [-20, 196], s: [1, 1], dur: 60, gap: 600, t0: 300, day: true, fr: 2, seasons: ['spring', 'summer'] }] });
