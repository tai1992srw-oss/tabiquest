// 出石（辰鼓楼）（2026-12-11、兵庫）：出石の、時計のついた辰鼓楼と城下町。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：辰鼓楼の下の堀の水面がゆらぐ。山の木のゆれ・鳩・雲。夕暮れから辰鼓楼と町の灯りが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/izushi/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
