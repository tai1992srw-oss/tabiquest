// 函館港の赤レンガ倉庫（2026-12-13、北海道）：函館の港にならぶ赤レンガ倉庫と、うしろの函館山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遊覧船が港を真横に進む。水面がゆらいで赤レンガの映りこみがゆれる。夕暮れから倉庫がライトアップされて海に映る。カモメ・雲。冬は雪景色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kanemori/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['yuransen'], from: [-50, 296], to: [280, 296], s: [1, 1], dur: 1300, gap: 4000, t0: 200, day: true, clip: 'water' }, { sprites: ['yuransen'], from: [280, 296], to: [-50, 296], s: [1, 1], dur: 1300, gap: 4000, t0: 2200, day: true, clip: 'water' }] });
