// 舞子公園（明石海峡大橋）（2026-12-11、兵庫）：舞子公園から見る、明石海峡大橋と淡路島。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：大きな貨物船が橋の下の海峡を真横に進む。海のきらめきと水面のゆらぎ・松のゆれ・カモメ・雲。夜は橋のケーブルが灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/maiko/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['kamotsusen_r'], from: [-50, 232], to: [280, 232], s: [1, 1], dur: 2400, gap: 3000, t0: 450, day: true, clip: 'water' }] });
