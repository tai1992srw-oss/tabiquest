// 熊野古道 馬越峠（2026-12-15、三重）：苔むした石だたみが、ひのきの森をのぼる馬越峠。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：黒いあげはちょうが道を横切る（春から秋）。石だたみに木もれ日がゆらぎ、しだとひのきがゆれる。雲。朝はうすい霧が流れる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/magose/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, clouds: true, movers: [{ sprites: ['ageha'], from: [-20, 236], to: [250, 236], s: [1, 1], dur: 620, gap: 2240, t0: 60, day: true, fr: 4, seasons: ['spring', 'summer', 'autumn'] }, { sprites: ['ageha'], from: [250, 236], to: [-20, 236], s: [1, 1], dur: 620, gap: 2240, t0: 1180, day: true, fr: 4, seasons: ['spring', 'summer', 'autumn'] }] });
