// 亀山湖（2026-12-05、千葉）：亀山湖の、山にかこまれた湖と赤いつり橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：カヌーが湖を真横に進む。湖の水面のゆらぎ（山と橋の映りこみがゆれる）・山の木のゆれ・とびが空をまう・雲。秋は山が紅葉して葉が舞う
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kameyama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['canoe'], from: [240, 236], to: [70, 236], s: [1, 1], dur: 1000, gap: 1000, t0: 60, clip: 'water', day: true }] });
