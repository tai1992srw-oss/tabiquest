// 天保山大観覧車（2026-12-10、大阪）：天保山の大観覧車と、海遊館の建物、港。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：帆船の形の観光船が港を真横に進む。夜は観覧車のゴンドラの灯りの色が順に回る。港のきらめき・木のゆれ・カモメ・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/tempozan/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, movers: [{ sprites: ['santamaria'], from: [-60, 266], to: [290, 266], s: [1, 1], dur: 2400, gap: 900, t0: 0, day: true, clip: 'water' }, { sprites: ['santamaria'], from: [290, 266], to: [-60, 266], s: [1, 1], dur: 2400, gap: 900, t0: 1650, day: true, clip: 'water' }] });
