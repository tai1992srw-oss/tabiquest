// 宝山寺（2026-12-11、奈良）：宝山寺の、大きな岩山の前にたつお堂と石灯籠の石段。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：生駒山の岩山と森に霧が流れる。木がゆれる（秋はもみじが色づく）。夕暮れから石灯籠が灯る。とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/hozanji/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true, haze: { times: ['morning'], per: 300, lo: .7, hi: 1 } });
