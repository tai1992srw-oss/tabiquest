// 四天王寺（2026-12-10、大阪）：四天王寺の五重塔と金堂、青銅の香炉。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：香炉からお線香のけむりが立ちのぼる。木のゆれ・砂利の木もれ日・鳩・雲。夕暮れから回廊の灯りがともる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shitennoji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, smoke: [[204, 262]], smokeCol: '118,116,126' });
