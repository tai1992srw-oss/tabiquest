// サンメッセ日南（2026-12-01）：太平洋を背に7体のモアイ像がならぶ丘。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：海の光の帯がきらめき、岸で波がくだける。ヤシと草のゆれ・とんび。ハイビスカスは夏だけ咲く
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/sunmesse/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true });
