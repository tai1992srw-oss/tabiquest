// 薬師寺（2026-12-11、奈良）：薬師寺の金堂と、東塔・西塔の2つの三重塔。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：砂利の庭を雲の影が流れ、松がゆれる。鳩・雲。夕暮れから金堂と2つの塔がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yakushiji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
