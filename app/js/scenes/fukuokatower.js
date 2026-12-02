// 福岡タワー（2026-12-02、福岡）：シーサイドももちの浜と、鏡ばりの福岡タワー。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜はタワーのライトアップの色がゆっくり変わり、飛行機の灯りが横切る。浜に寄せる波・沖のきらめき・ヤシのゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/fukuokatower/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, planes: [40, 62] });
