// 大阪の映画のテーマパーク（2026-12-10、大阪）：大阪の映画のテーマパークの、ラグーンとジェットコースター、古い町なみ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：ラグーンの水面がゆらいできらめき、町の映りこみがゆれる。旗とヤシの木がゆれる・カモメ・雲。夕暮れから街灯が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/usj/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
