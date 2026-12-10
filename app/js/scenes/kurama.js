// 鞍馬寺（2026-12-10、京都）：鞍馬山の、鞍馬寺の朱色の仁王門と石段。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：杉ともみじがゆれる（秋は紅葉）。石だたみの木もれ日・とびが空をまう・雲。夕暮れから灯籠が灯る
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kurama/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
