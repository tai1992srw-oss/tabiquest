// ならまち（2026-12-11、奈良）：格子の町家がならぶ、ならまちの細い通り。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：町家の紺ののれんが風にゆれる。夕暮れから格子の窓と軒の灯りがともる。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/naramachi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
