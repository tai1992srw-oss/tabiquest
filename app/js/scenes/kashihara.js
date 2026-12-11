// 橿原神宮（2026-12-11、奈良）：橿原神宮の外拝殿と、うしろの畝傍山。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：砂利の広場を雲の影が流れ、山の森がゆれる。鳩・雲。夕暮れから軒の灯籠が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kashihara/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
