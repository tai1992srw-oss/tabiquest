// お台場海浜公園（2026-12-02、東京）：お台場の砂浜と自由の女神の像、レインボーブリッジ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：屋形船が湾を真横に横切る。浜に寄せる波・沖のきらめき・カモメ・雲。夜は橋のライトアップ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/odaiba/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, boat: true, boatDay: true, planes: [14, 50] });
