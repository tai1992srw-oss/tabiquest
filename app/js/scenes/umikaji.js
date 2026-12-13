// 瀬長島の白いテラス（2026-12-13、沖縄）：海をのぞむ丘に、白い店が段々にかさなる瀬長島。絵は Codex（昼・夜の2枚。夜は昼の絵と同じ位置。雪はふらないので雪の絵はなし。実物の写真を形の見本にした）
// 動き・季節：空港へ向かう飛行機が、空を真横に横切る。海がゆらいできらめく。ヤシのゆれ・白いかべを雲の影が流れる・雲。夕暮れから白いテラスの灯りがともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/umikaji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, sway: true, swayAll: true, clouds: true, planes: [40, 60], movers: [{ sprites: ['jet_r'], from: [275, 66], to: [-45, 66], s: [1, 1], dur: 420, gap: 900, t0: 60, day: true }] });
