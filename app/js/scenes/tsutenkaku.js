// 通天閣（2026-12-10、大阪）：新世界の串かつの店がならぶ通りと、そのおくの通天閣。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は通天閣のライトアップの色がゆっくり変わる。赤いちょうちんがゆれて夕暮れから灯り、のぼりとのれんがゆれる。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tsutenkaku/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
