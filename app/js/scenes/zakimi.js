// 座喜味城跡（2026-12-13、沖縄）：アーチの石門と、波のようにうねる座喜味城跡の石がき。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：石がきと芝生を雲の影が流れる。リュウキュウマツとソテツのゆれ・鳩・雲。夜はアーチの門がやわらかく照らされ、星がまたたく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/zakimi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true, stars: true });
