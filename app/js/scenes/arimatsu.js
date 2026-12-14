// 有松の町並み（2026-12-15、愛知）：白いしっくいと格子の商家がならぶ、絞り染めの町・有松。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：絞り染めの藍の布とのれんが風にゆれる。つばめが通りを真横に飛ぶ（春と夏）。道を雲の影が流れる。鳩・雲。夕暮れから格子の窓が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/arimatsu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['tsubame'], from: [-50, 284], to: [280, 284], s: [1, 1], dur: 260, gap: 1120, t0: 60, day: true, fr: 3, seasons: ['spring', 'summer'] }, { sprites: ['tsubame'], from: [280, 284], to: [-50, 284], s: [1, 1], dur: 260, gap: 1120, t0: 620, day: true, fr: 3, seasons: ['spring', 'summer'] }] });
