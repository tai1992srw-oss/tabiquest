// 東京国立博物館（2026-12-02、東京）：東京国立博物館の本館と前の池、大きなユリノキ。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：池の噴水が上がり、水面がゆらぐ。ユリノキのゆれ（秋は黄葉、冬は葉を落とす）・鳩・雲。夜は本館の灯り。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tohaku/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true });
