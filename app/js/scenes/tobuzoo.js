// 東武動物公園（2026-12-04、埼玉）：東武動物公園の大観覧車と遊園地、手前の池。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：夜は大観覧車の灯りの色が順に回る。池の水面のゆらぎ・木のゆれ・鳩・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tobuzoo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
