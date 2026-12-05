// 屏風ケ浦（2026-12-05、千葉）：屏風ケ浦の、海にそそり立つ白い崖。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：崖にそって波が寄せ、消波ブロックにくだける。がけの上の草木のゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/byobu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
