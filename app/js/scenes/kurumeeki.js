// 久留米駅（2026-12-10、福岡）：久留米駅の赤れんがのアーチの入口と、からくり時計、大きなタイヤのモニュメント、上を通る新幹線の高架。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：高架の上を九州新幹線（さくら・つばめ）が真横に走る。アーチの窓とガラスのかべにいまの空が映り、夜は窓が灯る。街路樹のゆれ・鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kurumeeki/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, movers: [{ sprites: ['sakura8'], from: [-160, 118], to: [390, 118], s: [1, 1], dur: 180, gap: 600, t0: 40, clip: true }, { sprites: ['tsubame800'], from: [390, 118], to: [-160, 118], s: [1, 1], dur: 180, gap: 600, t0: 430, clip: true }] });
