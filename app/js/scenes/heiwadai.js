// 平和台公園（2026-12-01）：平和台公園の石の塔と大階段。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：雲の影が塔と階段を流れる。木々のゆれ・鳩が飛ぶ。夜は塔のライトアップ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/heiwadai/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [58, 92], sway: true, swayAll: true, clouds: true });
