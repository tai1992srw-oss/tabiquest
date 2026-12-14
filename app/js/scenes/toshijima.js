// 答志島（2026-12-15、三重）：漁師の家がぎっしりならぶ、答志島の港。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：漁船が港を真横に進む。水面がゆらいで家の映りこみがゆれる。山の木のゆれ・カモメ・雲。夕暮れから家の灯りがともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/toshijima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['gyosen_b'], from: [-50, 272], to: [280, 272], s: [1, 1], dur: 1500, gap: 4400, t0: 200, day: true, clip: 'water' }, { sprites: ['gyosen_b'], from: [280, 272], to: [-50, 272], s: [1, 1], dur: 1500, gap: 4400, t0: 2400, day: true, clip: 'water' }] });
