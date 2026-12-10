// 将軍塚青龍殿（2026-12-10、京都）：将軍塚青龍殿の大舞台から見下ろす京都の街。絵は Codex（昼・夜・雪の3枚。夜と雪は昼の絵と同じ位置。実物の写真を形の見本にした）
// 動き・季節：京都の街を雲の影が流れる。夜は街の灯りがまたたき、京都タワーが灯る。手前の木のゆれ・とびが空をまう・雲
import { buildDot } from './dotscene.js';
export const build = () => buildDot({ base: 'assets/shogunzuka/', ground: { base: 1.02, top: 0.82, hz: 0.55, s: 2, x: 0.24 }, gulls: [40, 70], sway: true, clouds: true });
