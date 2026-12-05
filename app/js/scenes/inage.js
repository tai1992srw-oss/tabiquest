// 稲毛海浜公園（いなげの浜）（2026-12-05、千葉）：いなげの浜の白い砂浜と、海へのびる桟橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：沖を白いヨットが真横に進む。砂浜に寄せる波・ヤシと松のゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/inage/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['yacht'], from: [-20, 204], to: [250, 204], s: [1, 1], dur: 2600, gap: 1200, t0: 250, day: true, clip: 'water' }] });
