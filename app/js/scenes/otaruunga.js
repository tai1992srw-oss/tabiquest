// 小樽運河（2026-12-13、北海道）：石づくりの倉庫がならぶ小樽運河と、ガス灯の遊歩道。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：運河をめぐる船が真横に進む。水面がゆらいで倉庫の映りこみがゆれる。夕暮れからガス灯が灯って水に映る。木のゆれ・カモメ・雲。冬は雪景色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/otaruunga/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['ungabune'], from: [-50, 262], to: [280, 262], s: [1, 1], dur: 1500, gap: 4400, t0: 200, day: true, clip: 'water' }, { sprites: ['ungabune'], from: [280, 262], to: [-50, 262], s: [1, 1], dur: 1500, gap: 4400, t0: 2400, day: true, clip: 'water' }] });
