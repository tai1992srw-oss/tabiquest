// 鴻巣のポピー畑（馬室）（2026-12-05、埼玉）：鴻巣の荒川の河川敷に広がる畑と、遠くの長い橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：畑の草が風に波打ち、河川敷を雲の影が流れる。遠くはかすむ。とびが空をまう・雲。春はポピー、秋はコスモスが一面に咲く
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/konosu/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, hazeY: 184 });
