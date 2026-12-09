// 金剛山（山頂）（2026-12-10、大阪）：金剛山の山頂の広場から見る、大阪平野と山なみ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：山なみと大阪平野を雲の影が流れる。杉のゆれ・木もれ日・とびが空をまう・雲。夕暮れから灯ろうが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kongosan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
