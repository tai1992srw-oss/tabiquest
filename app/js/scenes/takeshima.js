// 竹島（2026-12-15、愛知）：長い橋でつながる、緑の森の竹島。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遠浅の浜に小さな波が寄せる。ヨットが沖を真横に進む。三河湾のゆらぎときらめき・カモメ・雲。夕暮れから橋の灯籠が灯り、海に映る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/takeshima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], clouds: true, movers: [{ sprites: ['yacht'], from: [-50, 246], to: [280, 246], s: [1, 1], dur: 2200, gap: 6000, t0: 400, day: true, clip: 'water' }, { sprites: ['yacht'], from: [280, 246], to: [-50, 246], s: [1, 1], dur: 2200, gap: 6000, t0: 3400, day: true, clip: 'water' }], hazeY: 95 });
