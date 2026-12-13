// 旭岳（ロープウェイ姿見駅）（2026-12-13、北海道）：北海道でいちばん高い旭岳と、山をうつす姿見の池。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：山はだの噴気孔から白い噴気が上がる。池の水面がゆらいで旭岳の映りこみがゆれる。夏（7月）はチングルマの白い花、秋（9月）は草もみじ。冬と春は深い雪。雲の影・とび・雲。夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/asahidake/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, stars: true, smoke: [[50, 137], [60, 141], [73, 144]], smokeCol: '205,210,222' });
