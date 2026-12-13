// 真栄田岬（2026-12-13、沖縄）：がけの下に青の洞窟が光る、真栄田岬とサンゴの海。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：洞くつの中の水が青くゆらぐ。船が沖を真横に進む。岩に波が寄せる。木のゆれ・海鳥・雲。晴れた夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/maeda/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, movers: [{ sprites: ['yuransen'], from: [-50, 108], to: [280, 108], s: [1, 1], dur: 2000, gap: 5600, t0: 200, day: true, clip: 'water' }, { sprites: ['yuransen'], from: [280, 108], to: [-50, 108], s: [1, 1], dur: 2000, gap: 5600, t0: 3000, day: true, clip: 'water' }] });
