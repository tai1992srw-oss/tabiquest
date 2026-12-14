// 韮山反射炉（2026-12-15、静岡）：鉄の枠を組んだ韮山反射炉の煙突と、茶畑。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：茶畑と芝生を雲の影が流れる。春と夏はつばめが真横に飛ぶ。とび・木のゆれ・雲。夜は煙突がライトアップされる。富士山は冬と春だけ雪をかぶる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nirayama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, leaves: true, movers: [{ sprites: ['tsubame'], from: [-20, 236], to: [248, 236], s: [1, 1], dur: 60, gap: 600, t0: 0, day: true, fr: 2, seasons: ['spring', 'summer'] }, { sprites: ['tsubame'], from: [248, 236], to: [-20, 236], s: [1, 1], dur: 60, gap: 600, t0: 300, day: true, fr: 2, seasons: ['spring', 'summer'] }] });
