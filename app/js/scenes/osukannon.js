// 大須観音（大須商店街）（2026-12-15、愛知）：朱色の柱と大きな赤いちょうちんの大須観音。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：香炉からお線香のけむりが立ちのぼる。幕とのぼりが風にゆれる。広場を雲の影が流れる。鳩・雲。夕暮れから大ちょうちんが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/osukannon/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, smoke: [[51, 304], [53, 303]], smokeCol: '232,230,236' });
