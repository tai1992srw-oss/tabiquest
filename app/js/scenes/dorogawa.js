// 洞川温泉（2026-12-11、奈良）：洞川温泉の、ちょうちんがならぶ木造の宿の通り。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：宿の軒のちょうちんと紺ののれんがゆれて、ちょうちんは夕暮れから灯る。山の森がゆれる。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/dorogawa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
