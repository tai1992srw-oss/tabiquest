// 綾の照葉大吊橋（2026-12-01）：照葉樹林の深い谷にかかる綾の照葉大吊橋。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：谷底の川が流れ、朝は谷の霧が濃くなったり薄くなったりする。照葉樹林のゆれ・雲・とんび。あじさいは夏だけ
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/aya/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [36, 62], sway: true, swayAll: true, clouds: true, haze: { times: ['morning', 'day'], per: 260, lo: .35, hi: 1 } });
