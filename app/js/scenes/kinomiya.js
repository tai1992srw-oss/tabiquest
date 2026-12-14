// 來宮神社（2026-12-15、静岡）：樹齢二千年をこえる、來宮神社のとても大きなくすの木。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：大楠の枝がいっせいに風にゆれる。しめなわの紙垂と千羽づるがゆれる。デッキの木もれ日・鳩・雲。夜は大楠が下から金色にライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kinomiya/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, swayAll: true, clouds: true });
