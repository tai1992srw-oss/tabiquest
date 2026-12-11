// メリケンパーク（神戸ポートタワー）（2026-12-11、兵庫）：メリケンパークの、赤い神戸ポートタワーと白い海洋博物館。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：遊覧船が神戸港を真横に進む。港の水面のゆらぎときらめき・木のゆれ・カモメ・雲。夜はタワーが赤く灯って海に映る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/meriken/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['yuransen_kobe'], from: [-50, 266], to: [280, 266], s: [1, 1], dur: 1500, gap: 2200, t0: 300, day: true, clip: 'water' }, { sprites: ['yuransen_kobe'], from: [280, 266], to: [-50, 266], s: [1, 1], dur: 1500, gap: 2200, t0: 2150, day: true, clip: 'water' }] });
