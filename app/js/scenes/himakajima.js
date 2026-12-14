// 日間賀島（2026-12-15、愛知）：たこのモニュメントと干しだこの、日間賀島の港。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：干しだこが風にゆれる。漁船が港を真横に進む。海のゆらぎときらめき・木のゆれ・カモメ・雲。夕暮れから港の灯りが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/himakajima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['gyosen'], from: [-50, 203], to: [280, 203], s: [1, 1], dur: 1700, gap: 4800, t0: 400, day: true, clip: 'water' }, { sprites: ['gyosen'], from: [280, 203], to: [-50, 203], s: [1, 1], dur: 1700, gap: 4800, t0: 2800, day: true, clip: 'water' }], hazeY: 95 });
