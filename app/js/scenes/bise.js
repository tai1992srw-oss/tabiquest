// 備瀬のフクギ並木（2026-12-13、沖縄）：海までつづく備瀬のフクギ並木と、白い砂の道。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：フクギの葉がさわさわゆれ、白い砂の道に木もれ日がゆらぐ。白い大きなチョウが真横に飛ぶ。道の先の海が光る・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/bise/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true, movers: [{ sprites: ['ogomadara'], from: [-20, 236], to: [248, 236], s: [1, 1], dur: 900, gap: 2800, t0: 100, day: true, fr: 5 }, { sprites: ['ogomadara'], from: [248, 236], to: [-20, 236], s: [1, 1], dur: 900, gap: 2800, t0: 1500, day: true, fr: 5 }] });
