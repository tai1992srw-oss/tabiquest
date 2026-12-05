// 房総のむら（2026-12-05、千葉）：房総のむらの、江戸のころの商家がならぶ町並み。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：紺ののれんが風にゆれる。木のゆれ・土の道の木もれ日・鳩・雲。夕暮れから店が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/bosonomura/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
