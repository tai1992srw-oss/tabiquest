// 中部国際空港 セントレア（2026-12-15、愛知）：海の上のまっすぐな滑走路と、伊勢湾のむこうの山なみ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：白い飛行機が滑走路を真横に走る。伊勢湾がゆらいできらめく。デッキを雲の影が流れる。カモメ・雲。夜は滑走路の灯りがまたたく
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/centrair/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], clouds: true, movers: [{ sprites: ['jet_r'], from: [-110, 222], to: [330, 222], s: [1, 1], dur: 700, gap: 1600, t0: 200, day: true }], hazeY: 95 });
