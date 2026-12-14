// 青葉おでん街（2026-12-15、静岡）：赤いちょうちんと黒いおでんの鍋がならぶ、青葉おでん街の横丁。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：黒いおでんの鍋から湯気が上がる。赤いちょうちんとのれんが風にゆれる。夕暮れからちょうちんが灯って、石だたみが赤く照らされる。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/aobaoden/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true, steam: [[34, 238], [200, 238]] });
