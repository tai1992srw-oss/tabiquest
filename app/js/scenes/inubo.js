// 犬吠埼灯台（2026-12-05、千葉）：犬吠埼の白い灯台と、太平洋の荒波。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：太平洋の大きな波が岩にくだける。海のゆらぎ・岬の草のゆれ・カモメ・雲。夜は灯台が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/inubo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
