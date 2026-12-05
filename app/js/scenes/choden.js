// 犬吠駅と小さな電車（2026-12-05、千葉）：犬吠駅の白い駅舎と、小さな電車の線路。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：電車が駅舎のうらの線路を真横に走りぬける。ヤシと木のゆれ・木もれ日・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/choden/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['choden'], from: [-140, 221], to: [215, 221], s: [1, 1], dur: 760, gap: 1600, t0: 80, clip: true }, { sprites: ['choden'], from: [215, 221], to: [-140, 221], s: [1, 1], dur: 760, gap: 1600, t0: 900, clip: true }] });
