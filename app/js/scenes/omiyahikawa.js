// 武蔵一宮 氷川神社（2026-12-04、埼玉）：武蔵一宮 氷川神社の朱色の楼門と、神池にかかる神橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：神池の水面がゆらぎ、楼門と橋の映りこみがゆれる。木のゆれ・鳩・雲。夕暮れから石灯籠が灯る。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/omiyahikawa/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
