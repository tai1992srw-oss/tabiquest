// 富津の山の牧場（2026-12-05、千葉）：山の上の牧場の、広い牧草地と赤い屋根の小屋、遠くの東京湾。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：羊がさくのむこうの牧草地を真横に歩いていく。牧草と木のゆれ・遠くの海のきらめき・とびが空をまう・雲。春は斜面が菜の花でいっぱいになる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/motherfarm/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['hitsuji'], from: [-20, 214], to: [250, 214], s: [1, 1], dur: 2400, gap: 900, t0: 60, day: true, fr: 16 }] });
