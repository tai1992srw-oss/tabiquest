// 貴船神社（2026-12-10、京都）：貴船神社の、朱色の灯籠がならぶ石段。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：朱色の灯籠が夕暮れから灯る。杉ともみじがゆれる（秋は紅葉）。石段の木もれ日・とび・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/kifune/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true, leaves: true });
