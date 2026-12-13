// 今帰仁城跡（2026-12-13、沖縄）：丘の上をうねる今帰仁城跡の長い石がきと、東シナ海。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：冬（1月末から2月）は、濃いピンクの寒緋桜が咲く。石がきと芝生を雲の影が流れる。海のきらめき・木のゆれ・鳩・雲。晴れた夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nakijin/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true, stars: true });
