// 東山動植物園（2026-12-15、愛知）：コアラと、丘の上のスカイタワー、植物園の古い温室。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：コアラが枝の上でユーカリの葉を食べる。ガラスに空が映る。木のゆれ・鳩・雲。夕暮れから温室とタワーが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/higashiyamazoo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [52, 84], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['koala'], from: [118, 236], to: [118, 236], s: [1, 1], dur: 99999, gap: 100000, t0: 0, day: true, fr: 14, seq: [0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 0, 0] }] });
