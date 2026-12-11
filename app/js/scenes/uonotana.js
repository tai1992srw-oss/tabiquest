// 魚の棚商店街（2026-12-11、兵庫）：明石の魚の棚商店街の、魚の店がならぶ屋根つきの通り。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：タコや魚の絵の旗とのれんがゆれ、店先の灯りがゆらぐ（屋根の下なので、時間と天気は変わらない）
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/uonotana/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, indoor: true, sway: true });
