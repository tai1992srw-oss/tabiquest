// 辺戸岬（2026-12-13、沖縄）：沖縄本島のいちばん北、太平洋と東シナ海が出会う辺戸岬。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：がけに大きな波が打ち寄せる。船が沖を真横に進む。草と岩を雲の影が流れる。草のゆれ・海鳥・雲。晴れた夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hedo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, movers: [{ sprites: ['kamotsusen_r'], from: [-50, 169], to: [280, 169], s: [1, 1], dur: 2400, gap: 6600, t0: 200, day: true, clip: 'water' }, { sprites: ['kamotsusen_r'], from: [280, 169], to: [-50, 169], s: [1, 1], dur: 2400, gap: 6600, t0: 3500, day: true, clip: 'water' }] });
