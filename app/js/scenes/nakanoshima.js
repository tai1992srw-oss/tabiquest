// 中之島（中央公会堂）（2026-12-10、大阪）：土佐堀川ごしに見る、中之島の赤れんがの中央公会堂。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：水上バスが川を真横に進む。川のきらめきと水面のゆらぎ・公園の木のゆれ・カモメ・雲。夕暮れから公会堂がライトアップされる
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/nakanoshima/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['yuransen'], from: [-50, 268], to: [280, 268], s: [1, 1], dur: 1300, gap: 900, t0: 0, day: true, clip: 'water' }, { sprites: ['yuransen'], from: [280, 268], to: [-50, 268], s: [1, 1], dur: 1300, gap: 900, t0: 1100, day: true, clip: 'water' }] });
