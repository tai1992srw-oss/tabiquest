// 月島もんじゃストリート（2026-12-02、東京）：月島のもんじゃストリートと、うしろの高い塔のマンション。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：のれんとのぼりがゆれ、夕方から店が灯る。高い塔のマンションの窓が灯る。鳩・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tsukishima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
