// すすきの（すすきの交差点）（2026-12-13、北海道）：色とりどりのネオンの看板がかさなる、すすきの交差点。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：札幌の路面電車が通りを真横に走る。夜はネオンの看板が点いたり消えたりして、街が色づく。鳩・雲。冬は雪景色
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/susukino/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['shiden_sp'], from: [-70, 285], to: [300, 285], s: [1, 1], dur: 420, gap: 1840, t0: 60, clip: true }, { sprites: ['shiden_sp'], from: [300, 285], to: [-70, 285], s: [1, 1], dur: 420, gap: 1840, t0: 980, clip: true }] });
