// 成田山久留米分院（2026-12-02、福岡）：救世慈母大観音像と、龍の柱の開運門。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：観音像と門の上を雲の影が流れる。木のゆれ・鳩・雲。夜は観音像のライトアップ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/narita/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
