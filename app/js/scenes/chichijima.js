// 小笠原（父島）（2026-12-02、東京）：父島の展望台から見るボニンブルーの海。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：冬から春（12〜5月）はザトウクジラが潮をふき、しっぽを上げる。海のきらめき・木のゆれ・雲。晴れた夜は満天の星
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/chichijima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, swayAll: true, clouds: true, stars: true, movers: [{ sprites: ['kujira'], from: [150, 188], to: [150, 188], s: [1, 1], dur: 150, gap: 700, t0: 120, day: true, seasons: ['winter', 'spring'], fr: 12, seq: [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2] }] });
