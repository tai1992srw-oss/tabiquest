// 大阪城（2026-12-10、大阪）：大阪城の内堀と高い石垣、その上の天守閣。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：御座船が内堀を真横に進む。堀の水面のゆらぎときらめき・松のゆれ・鳩・雲。夕暮れから天守がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/osakajo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['gozabune'], from: [-50, 296], to: [280, 296], s: [1, 1], dur: 1700, gap: 1100, t0: 0, day: true, clip: 'water' }, { sprites: ['gozabune'], from: [280, 296], to: [-50, 296], s: [1, 1], dur: 1700, gap: 1100, t0: 1400, day: true, clip: 'water' }] });
