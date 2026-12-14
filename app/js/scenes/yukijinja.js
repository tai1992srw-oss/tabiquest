// 結城神社（2026-12-15、三重）：しだれ梅がならぶ、結城神社の庭と拝殿。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：長くたれた枝が風にゆれる。冬のおわりから春のはじめは、しだれ梅が咲いて花びらが舞う。庭の木もれ日・鳩・雲。夕暮れから石灯籠が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/yukijinja/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, petals: { seasons: ['winter'], cols: ['#f3b6cc', '#fbe0ea', '#e58fb0'], n: 14, x: [0, 228], y: 60 } });
