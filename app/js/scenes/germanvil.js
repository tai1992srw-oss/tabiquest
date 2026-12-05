// 袖ケ浦のドイツ風の村（2026-12-05、千葉）：ドイツ風の村の、木組みの家と教会の塔、観覧車、花だん。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：旗が風にゆれ、木と花だんがゆれる。芝生の木もれ日・鳩・雲。夜は観覧車の灯りの色が順に回る。花だんは春は芝桜、夏は色とりどりの花
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/germanvil/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true });
