// 西本願寺（2026-12-10、京都）：西本願寺の大きな御影堂と、大いちょう。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：大いちょうがゆれる（秋は黄色、冬は葉を落とす）。砂利を雲の影が流れる。夕暮れから灯ろうが灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nishihonganji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
