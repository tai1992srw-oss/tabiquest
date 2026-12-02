// 海の中道海浜公園（2026-12-02、福岡）：海の中道海浜公園の花畑と大観覧車。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：春はネモフィラ、夏はひまわり、秋はコスモスが咲く（咲く季節だけ）。花畑のゆれ・芝生を流れる雲の影・とんび・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/uminonakamichi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true });
