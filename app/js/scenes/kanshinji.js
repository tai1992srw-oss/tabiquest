// 観心寺（2026-12-10、大阪）：観心寺の朱色の金堂と香炉、まわりの杉の森。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：香炉からお線香のけむりが立ちのぼる。杉と木のゆれ・境内の木もれ日・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kanshinji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, smoke: [[76, 246]], smokeCol: '118,116,126' });
