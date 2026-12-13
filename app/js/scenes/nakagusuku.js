// 中城城跡（2026-12-13、沖縄）：曲線の石がきとアーチの門、海をのぞむ中城城跡。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：芝生と石がきを雲の影が流れる。帆の船が遠くの海を真横に進む。海のきらめき・木のゆれ・海鳥・雲。晴れた夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nakagusuku/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, movers: [{ sprites: ['yacht'], from: [-50, 181], to: [280, 181], s: [1, 1], dur: 2200, gap: 6000, t0: 200, day: true, clip: 'water' }, { sprites: ['yacht'], from: [280, 181], to: [-50, 181], s: [1, 1], dur: 2200, gap: 6000, t0: 3200, day: true, clip: 'water' }] });
