// 東京ビッグサイト（2026-12-02、東京）：東京ビッグサイトの逆さピラミッド。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：逆さピラミッドのガラスを雲の影が流れる。夜はライトアップ。木のゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/bigsight/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, planes: [14, 50] });
