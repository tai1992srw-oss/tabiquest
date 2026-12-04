// あしがくぼの氷柱（2026-12-05、埼玉）：あしがくぼの沢と斜面、斜面の下を通る西武秩父線。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：電車が線路を真横に走りぬける。冬は斜面が氷柱でおおわれ、冬の夜は氷柱がライトアップされる。沢の流れ・木のゆれ（秋は色づく）・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/ashigakubo/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, movers: [{ sprites: ['chichibu_train'], from: [-160, 213], to: [390, 213], s: [1, 1], dur: 260, gap: 700, t0: 80 }, { sprites: ['chichibu_train'], from: [390, 213], to: [-160, 213], s: [1, 1], dur: 260, gap: 700, t0: 430 }] });
