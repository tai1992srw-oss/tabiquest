// 余部橋梁（空の駅）（2026-12-11、兵庫）：谷の上を高くわたる余部橋梁と、下の村と日本海。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：山陰本線の列車が高い橋の上を真横にわたる。川と海の水面のゆらぎ・山の木のゆれ・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/amarube/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['kiha47'], from: [-40, 128], to: [270, 128], s: [1, 1], dur: 520, gap: 1400, t0: 0 }, { sprites: ['kiha47'], from: [270, 128], to: [-40, 128], s: [1, 1], dur: 520, gap: 1400, t0: 700 }] });
