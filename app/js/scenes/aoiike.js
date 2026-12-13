// 青い池（白金青い池）（2026-12-13、北海道）：青い水の中に枯れた木が立つ、美瑛の青い池。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：青い水面がゆらいで、立ち枯れの木の映りこみがゆれる。秋はからまつとしらかばが黄色くなる。冬は池がこおって雪におおわれ、夜はライトアップされる。とび・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/aoiike/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
