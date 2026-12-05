// 野島埼灯台（2026-12-05、千葉）：房総半島の南のはしの野島埼灯台と、岩の岬。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：岩にくだける白い波。海のゆらぎ・ヤシと木のゆれ・カモメ・雲。夜は灯台が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nojima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
