// 西武園ゆうえんち（2026-12-04、埼玉）：西武園ゆうえんちの昭和の町なみと観覧車。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は観覧車の灯りの色が順に回る。のぼりと木のゆれ・鳩・雲。夕暮れから店と街灯が灯る。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/seibuen/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
