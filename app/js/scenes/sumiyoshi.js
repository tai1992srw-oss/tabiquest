// 住吉大社（2026-12-10、大阪）：住吉大社の、半円のように高くそった朱色の反橋と池、奥の本殿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の水面がゆらいできらめき、反橋の映りこみがゆれる。楠と木のゆれ・木もれ日・鳩・雲。夕暮れから灯ろうが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sumiyoshi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
