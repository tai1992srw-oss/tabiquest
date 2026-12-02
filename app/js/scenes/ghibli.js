// 三鷹の森のアニメの美術館（2026-12-02、東京）：井の頭公園の森の中の、ツタのからむ色とりどりの美術館。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：木とツタが風にゆれ、小道に木もれ日がゆらぐ。夕暮れから色ガラスの窓が灯る。鳩・雲。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ghibli/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
